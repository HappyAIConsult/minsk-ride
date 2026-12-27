(()=>{var Tu=0,Ph=1,wu=2;var Ih=1,Sl=2,Di=3,Yi=0,En=1,Jt=2,ji=0,Fs=1,Ko=2,Lh=3,Dh=4,Eu=5,ds=100,Au=101,Cu=102,Ru=103,Pu=104,Iu=200,Lu=201,Du=202,Uu=203,ja=204,Qa=205,Nu=206,Fu=207,Bu=208,Ou=209,ku=210,zu=211,Vu=212,Gu=213,Hu=214,Tl=0,wl=1,El=2,Bs=3,Al=4,Cl=5,Rl=6,Pl=7,jo=0,Il=1,Wu=2,Qi=0,Xu=1,qu=2,Yu=3,Zu=4,Ju=5,$u=6,Ku=7;var Uh=300,Js=301,$s=302,Ll=303,Dl=304,Qo=306,gi=1e3,us=1001,el=1002,jn=1003,ju=1004;var ea=1005;var ri=1006,Ul=1007;var Ei=1008;var Ui=1009,Nh=1010,Fh=1011,Qr=1012,Nl=1013,ys=1014,Ai=1015,eo=1016,Fl=1017,Bl=1018,Ks=1020,Bh=35902,Oh=1021,kh=1022,yi=1023,zh=1024,Vh=1025,Ns=1026,Os=1027,Ol=1028,kl=1029,Gh=1030,zl=1031;var Vl=1033,ta=33776,na=33777,ia=33778,sa=33779,Gl=35840,Hl=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,Jl=37808,$l=37809,Kl=37810,jl=37811,Ql=37812,ec=37813,tc=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,lc=37821,ra=36492,cc=36494,hc=36495,Hh=36283,fc=36284,uc=36285,dc=36286;var Co=2300,tl=2301,Ka=2302,gh=2400,_h=2401,xh=2402;var Qu=3200,ed=3201;var pc=0,td=1,es="",Yt="srgb",ks="srgb-linear",Ro="linear",kt="srgb";var Us=7680;var yh=519,nd=512,id=513,sd=514,Wh=515,rd=516,od=517,ad=518,ld=519,vh=35044,Xh=35048;var qh="300 es",Ii=2e3,Po=2001;var Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jf=1234567,To=Math.PI/180,Br=180/Math.PI;function js(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function Yh(n,e){return(n%e+e)%e}function Hp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Wp(n,e,t){return n!==e?(t-n)/(e-n):0}function wo(n,e,t){return(1-t)*n+t*e}function Xp(n,e,t,i){return wo(n,e,1-Math.exp(-t*i))}function qp(n,e=1){return e-Math.abs(Yh(n,e*2)-e)}function Yp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Jp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function $p(n,e){return n+Math.random()*(e-n)}function Kp(n){return n*(.5-Math.random())}function jp(n){n!==void 0&&(Jf=n);let e=Jf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qp(n){return n*To}function em(n){return n*Br}function tm(n){return(n&n-1)===0&&n!==0}function nm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function im(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),f=o((e+i)/2),h=r((e-i)/2),u=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*f,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*f,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*f,a*c);break;case"XZX":n.set(a*f,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*f,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*f,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Nn={DEG2RAD:To,RAD2DEG:Br,generateUUID:js,clamp:yt,euclideanModulo:Yh,mapLinear:Hp,inverseLerp:Wp,lerp:wo,damp:Xp,pingpong:qp,smoothstep:Yp,smootherstep:Zp,randInt:Jp,randFloat:$p,randFloatSpread:Kp,seededRandom:jp,degToRad:Qp,radToDeg:em,isPowerOfTwo:tm,ceilPowerOfTwo:nm,floorPowerOfTwo:im,setQuaternionFromProperEuler:sm,normalize:qn,denormalize:Dr},ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],y=s[0],g=s[3],p=s[6],T=s[1],x=s[4],_=s[7],P=s[2],v=s[5],C=s[8];return r[0]=o*y+a*T+l*P,r[3]=o*g+a*x+l*v,r[6]=o*p+a*_+l*C,r[1]=c*y+f*T+h*P,r[4]=c*g+f*x+h*v,r[7]=c*p+f*_+h*C,r[2]=u*y+d*T+m*P,r[5]=u*g+d*x+m*v,r[8]=u*p+d*_+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*r,d=c*r-o*l,m=t*h+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(s*c-f*i)*y,e[2]=(a*i-s*o)*y,e[3]=u*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new mt;function Zh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cd(){let n=Or("canvas");return n.style.display="block",n}var $f={};function vs(n){n in $f||($f[n]=!0,console.warn(n))}function hd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function fd(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ud(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Kf=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){let n={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Ro:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ks]:{primaries:e,whitePoint:i,transfer:Ro,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:Kf,fromXYZ:jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),n}var Pt=rm();function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vr,nl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vr===void 0&&(vr=Or("canvas")),vr.width=e.width,vr.height=e.height;let i=vr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=vr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qi(t[i]/255)*255):t[i]=qi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},om=0,kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=js(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qc(s[o].image)):r.push(qc(s[o]))}else r=qc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var am=0,wn=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=us,s=us,r=ri,o=Ei,a=yi,l=Ui,c=n.DEFAULT_ANISOTROPY,f=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=js(),this.name="",this.source=new kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Uh;wn.DEFAULT_ANISOTROPY=1;var Ot=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(d+1)/2,P=(p+1)/2,v=(f+u)/4,C=(h+y)/4,N=(m+g)/4;return x>_&&x>P?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=v/i,r=C/i):_>P?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=v/s,r=N/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=C/r,s=N/r),this.set(i,s,r,t),this}let T=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(u-f)*(u-f));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(h-y)/T,this.z=(u-f)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Zi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new wn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new kr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends il{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Io=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=y;return}if(h!==y||l!==u||c!==d||f!==m){let g=1-a,p=l*u+c*d+f*m+h*y,T=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let P=Math.sqrt(x),v=Math.atan2(P,p*T);g=Math.sin(g*v)/P,a=Math.sin(a*v)/P}let _=a*T;if(l=l*g+u*_,c=c*g+d*_,f=f*g+m*_,h=h*g+y*_,g===1-a){let P=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=P,c*=P,f*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+f*h+l*d-c*u,e[t+1]=l*m+f*u+c*h-a*d,e[t+2]=c*m+f*d+a*u-l*h,e[t+3]=f*m-a*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),h=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h+u*d*m;break;case"YZX":this._x=u*f*h+c*d*m,this._y=c*d*h+u*f*m,this._z=c*f*m-u*d*h,this._w=c*f*h-u*d*m;break;case"XZY":this._x=u*f*h-c*d*m,this._y=c*d*h-u*f*m,this._z=c*f*m+u*d*h,this._w=c*f*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,u=Math.sin(t*f)/c;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),f=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*f,this.y=i+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new G,Qf=new Zn,_i=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ra.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ra.copy(i.boundingBox)),Ra.applyMatrix4(e.matrixWorld),this.union(Ra)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),Pa.subVectors(this.max,_o),Mr.subVectors(e.a,_o),br.subVectors(e.b,_o),Sr.subVectors(e.c,_o),rs.subVectors(br,Mr),os.subVectors(Sr,br),Ps.subVectors(Mr,Sr);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ps.z,Ps.y,rs.z,0,-rs.x,os.z,0,-os.x,Ps.z,0,-Ps.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ps.y,Ps.x,0];return!Zc(t,Mr,br,Sr,Pa)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,Mr,br,Sr,Pa))?!1:(Ia.crossVectors(rs,os),t=[Ia.x,Ia.y,Ia.z],Zc(t,Mr,br,Sr,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vi=[new G,new G,new G,new G,new G,new G,new G,new G],Si=new G,Ra=new _i,Mr=new G,br=new G,Sr=new G,rs=new G,os=new G,Ps=new G,_o=new G,Pa=new G,Ia=new G,Is=new G;function Zc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Is.fromArray(n,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),f=i.dot(Is);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var lm=new _i,xo=new G,Jc=new G,ps=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(Jc)),this.expandByPoint(xo.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gi=new G,$c=new G,La=new G,as=new G,Kc=new G,Da=new G,jc=new G,Lo=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){$c.copy(e).add(t).multiplyScalar(.5),La.copy(t).sub(e).normalize(),as.copy(this.origin).sub($c);let r=e.distanceTo(t)*.5,o=-this.direction.dot(La),a=as.dot(this.direction),l=-as.dot(La),c=as.lengthSq(),f=Math.abs(1-o*o),h,u,d,m;if(f>0)if(h=o*l-a,u=o*a-l,m=r*f,h>=0)if(u>=-m)if(u<=m){let y=1/f;h*=y,u*=y,d=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($c).addScaledVector(La,u),d}intersectSphere(e,t){Gi.subVectors(e.center,this.origin);let i=Gi.dot(this.direction),s=Gi.dot(Gi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,i,s,r){Kc.subVectors(t,e),Da.subVectors(i,e),jc.crossVectors(Kc,Da);let o=this.direction.dot(jc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let l=a*this.direction.dot(Da.crossVectors(as,Da));if(l<0)return null;let c=a*this.direction.dot(Kc.cross(as));if(c<0||l+c>o)return null;let f=-a*as.dot(jc);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class n{constructor(e,t,i,s,r,o,a,l,c,f,h,u,d,m,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,f,h,u,d,m,y,g)}set(e,t,i,s,r,o,a,l,c,f,h,u,d,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=o*f,d=o*h,m=a*f,y=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*f,d=l*h,m=c*f,y=c*h;t[0]=u+y*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=d*a-m,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*f,d=l*h,m=c*f,y=c*h;t[0]=u-y*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*f,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*f,d=o*h,m=a*f,y=a*h;t[0]=l*f,t[4]=m*c-d,t[8]=u*c+y,t[1]=l*h,t[5]=y*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*f,t[4]=y-u*h,t[8]=m*h+d,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*h+m,t[10]=u-y*h}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,y=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=u*h+y,t[5]=o*f,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*f,t[10]=y*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cm,e,hm)}lookAt(e,t,i){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),ls.crossVectors(i,ii),ls.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),ls.crossVectors(i,ii)),ls.normalize(),Ua.crossVectors(ii,ls),s[0]=ls.x,s[4]=Ua.x,s[8]=ii.x,s[1]=ls.y,s[5]=Ua.y,s[9]=ii.y,s[2]=ls.z,s[6]=Ua.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],y=i[6],g=i[10],p=i[14],T=i[3],x=i[7],_=i[11],P=i[15],v=s[0],C=s[4],N=s[8],R=s[12],b=s[1],F=s[5],ie=s[9],ne=s[13],J=s[2],he=s[6],re=s[10],ge=s[14],ae=s[3],fe=s[7],Me=s[11],Ue=s[15];return r[0]=o*v+a*b+l*J+c*ae,r[4]=o*C+a*F+l*he+c*fe,r[8]=o*N+a*ie+l*re+c*Me,r[12]=o*R+a*ne+l*ge+c*Ue,r[1]=f*v+h*b+u*J+d*ae,r[5]=f*C+h*F+u*he+d*fe,r[9]=f*N+h*ie+u*re+d*Me,r[13]=f*R+h*ne+u*ge+d*Ue,r[2]=m*v+y*b+g*J+p*ae,r[6]=m*C+y*F+g*he+p*fe,r[10]=m*N+y*ie+g*re+p*Me,r[14]=m*R+y*ne+g*ge+p*Ue,r[3]=T*v+x*b+_*J+P*ae,r[7]=T*C+x*F+_*he+P*fe,r[11]=T*N+x*ie+_*re+P*Me,r[15]=T*R+x*ne+_*ge+P*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],m=e[3],y=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*u+i*c*u+s*a*d-i*l*d)+y*(+t*l*d-t*c*u+r*o*u-s*o*d+s*c*f-r*l*f)+g*(+t*c*h-t*a*d-r*o*h+i*o*d+r*a*f-i*c*f)+p*(-s*a*f-t*l*h+t*a*u+s*o*h-i*o*u+i*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],m=e[12],y=e[13],g=e[14],p=e[15],T=h*g*c-y*u*c+y*l*d-a*g*d-h*l*p+a*u*p,x=m*u*c-f*g*c-m*l*d+o*g*d+f*l*p-o*u*p,_=f*y*c-m*h*c+m*a*d-o*y*d-f*a*p+o*h*p,P=m*h*l-f*y*l-m*a*u+o*y*u+f*a*g-o*h*g,v=t*T+i*x+s*_+r*P;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/v;return e[0]=T*C,e[1]=(y*u*r-h*g*r-y*s*d+i*g*d+h*s*p-i*u*p)*C,e[2]=(a*g*r-y*l*r+y*s*c-i*g*c-a*s*p+i*l*p)*C,e[3]=(h*l*r-a*u*r-h*s*c+i*u*c+a*s*d-i*l*d)*C,e[4]=x*C,e[5]=(f*g*r-m*u*r+m*s*d-t*g*d-f*s*p+t*u*p)*C,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*C,e[7]=(o*u*r-f*l*r+f*s*c-t*u*c-o*s*d+t*l*d)*C,e[8]=_*C,e[9]=(m*h*r-f*y*r-m*i*d+t*y*d+f*i*p-t*h*p)*C,e[10]=(o*y*r-m*a*r+m*i*c-t*y*c-o*i*p+t*a*p)*C,e[11]=(f*a*r-o*h*r-f*i*c+t*h*c+o*i*d-t*a*d)*C,e[12]=P*C,e[13]=(f*y*s-m*h*s+m*i*u-t*y*u-f*i*g+t*h*g)*C,e[14]=(m*a*s-o*y*s-m*i*l+t*y*l+o*i*g-t*a*g)*C,e[15]=(o*h*s-f*a*s+f*i*l-t*h*l-o*i*u+t*a*u)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,h=a+a,u=r*c,d=r*f,m=r*h,y=o*f,g=o*h,p=a*h,T=l*c,x=l*f,_=l*h,P=i.x,v=i.y,C=i.z;return s[0]=(1-(y+p))*P,s[1]=(d+_)*P,s[2]=(m-x)*P,s[3]=0,s[4]=(d-_)*v,s[5]=(1-(u+p))*v,s[6]=(g+T)*v,s[7]=0,s[8]=(m+x)*C,s[9]=(g-T)*C,s[10]=(1-(u+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),a=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ti.copy(this);let c=1/r,f=1/o,h=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=f,Ti.elements[5]*=f,Ti.elements[6]*=f,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ii){let l=this.elements,c=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),u=(i+s)/(i-s),d,m;if(a===Ii)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Po)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ii){let l=this.elements,c=1/(t-e),f=1/(i-s),h=1/(o-r),u=(t+e)*c,d=(i+s)*f,m,y;if(a===Ii)m=(o+r)*h,y=-2*h;else if(a===Po)m=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tr=new G,Ti=new Ut,cm=new G(0,0,0),hm=new G(1,1,1),ls=new G,Ua=new G,ii=new G,eu=new Ut,tu=new Zn,zn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tu.setFromEuler(this),this.setFromQuaternion(tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fm=0,nu=new G,wr=new Zn,Hi=new Ut,Na=new G,yo=new G,um=new G,dm=new Zn,iu=new G(1,0,0),su=new G(0,1,0),ru=new G(0,0,1),ou={type:"added"},pm={type:"removed"},Er={type:"childadded",child:null},Qc={type:"childremoved",child:null},dn=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new zn,i=new Zn,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new mt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(iu,e)}rotateY(e){return this.rotateOnAxis(su,e)}rotateZ(e){return this.rotateOnAxis(ru,e)}translateOnAxis(e,t){return nu.copy(e).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(iu,e)}translateY(e){return this.translateOnAxis(su,e)}translateZ(e){return this.translateOnAxis(ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Na.copy(e):Na.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(yo,Na,this.up):Hi.lookAt(Na,yo,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Hi),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ou),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pm),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ou),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};dn.DEFAULT_UP=new G(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new G,Wi=new G,eh=new G,Xi=new G,Ar=new G,Cr=new G,au=new G,th=new G,nh=new G,ih=new G,sh=new Ot,rh=new Ot,oh=new Ot,fs=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wi.subVectors(s,t),Wi.subVectors(i,t),eh.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(Wi),l=wi.dot(eh),c=Wi.dot(Wi),f=Wi.dot(eh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-a*f)*u,m=(o*f-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,i),oh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sh,r.x),o.addScaledVector(rh,r.y),o.addScaledVector(oh,r.z),o}static isFrontFacing(e,t,i,s){return wi.subVectors(i,t),Wi.subVectors(e,t),wi.cross(Wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),wi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Cr.subVectors(r,i),th.subVectors(e,i);let l=Ar.dot(th),c=Cr.dot(th);if(l<=0&&c<=0)return t.copy(i);nh.subVectors(e,s);let f=Ar.dot(nh),h=Cr.dot(nh);if(f>=0&&h<=f)return t.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Ar,o);ih.subVectors(e,r);let d=Ar.dot(ih),m=Cr.dot(ih);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Cr,a);let g=f*m-d*h;if(g<=0&&h-f>=0&&d-m>=0)return au.subVectors(r,s),a=(h-f)/(h-f+(d-m)),t.copy(s).addScaledVector(au,a);let p=1/(g+y+u);return o=y*p,a=u*p,t.copy(i).addScaledVector(Ar,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function ah(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Pt.workingColorSpace){if(e=Yh(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ah(o,r,e+1/3),this.g=ah(o,r,e),this.b=ah(o,r,e-1/3)}return Pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Yt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let i=dd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Pt.fromWorkingColorSpace(kn.copy(this),e),Math.round(yt(kn.r*255,0,255))*65536+Math.round(yt(kn.g*255,0,255))*256+Math.round(yt(kn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.fromWorkingColorSpace(kn.copy(this),t);let i=kn.r,s=kn.g,r=kn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Yt){Pt.fromWorkingColorSpace(kn.copy(this),e);let t=kn.r,i=kn.g,s=kn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Fa);let i=wo(cs.h,Fa.h,t),s=wo(cs.s,Fa.s,t),r=wo(cs.l,Fa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new ct;ct.NAMES=dd;var mm=0,Ji=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Fs,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Qa&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_n=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var un=new G,Ba=new ze,gm=0,Tn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vh,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Dr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dr(t,this.array)),t}setX(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dr(t,this.array)),t}setY(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dr(t,this.array)),t}setW(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array),s=qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array),s=qn(s,this.array),r=qn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vh&&(e.usage=this.usage),e}};var Do=class extends Tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Uo=class extends Tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var wt=class extends Tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},_m=0,pi=new Ut,lh=new dn,Rr=new G,si=new _i,vo=new _i,Sn=new G,xn=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zh(e)?Uo:Do)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vo.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(si.min,vo.min),si.expandByPoint(Sn),Sn.addVectors(si.max,vo.max),si.expandByPoint(Sn)):(si.expandByPoint(vo.min),si.expandByPoint(vo.max))}si.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Sn.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),Sn.add(Rr)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<i.count;N++)a[N]=new G,l[N]=new G;let c=new G,f=new G,h=new G,u=new ze,d=new ze,m=new ze,y=new G,g=new G;function p(N,R,b){c.fromBufferAttribute(i,N),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(r,N),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),f.sub(c),h.sub(c),d.sub(u),m.sub(u);let F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(y.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(F),g.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(F),a[N].add(y),a[R].add(y),a[b].add(y),l[N].add(g),l[R].add(g),l[b].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,R=T.length;N<R;++N){let b=T[N],F=b.start,ie=b.count;for(let ne=F,J=F+ie;ne<J;ne+=3)p(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}let x=new G,_=new G,P=new G,v=new G;function C(N){P.fromBufferAttribute(s,N),v.copy(P);let R=a[N];x.copy(R),x.sub(P.multiplyScalar(P.dot(R))).normalize(),_.crossVectors(v,R);let F=_.dot(l[N])<0?-1:1;o.setXYZW(N,x.x,x.y,x.z,F)}for(let N=0,R=T.length;N<R;++N){let b=T[N],F=b.start,ie=b.count;for(let ne=F,J=F+ie;ne<J;ne+=3)C(e.getX(ne+0)),C(e.getX(ne+1)),C(e.getX(ne+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,f=new G,h=new G;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*f;for(let p=0;p<f;p++)u[m++]=c[d++]}return new Tn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lu=new Ut,Ls=new Lo,Oa=new ps,cu=new G,ka=new G,za=new G,Va=new G,ch=new G,Ga=new G,hu=new G,Ha=new G,pt=class extends dn{constructor(e=new xn,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(ch.fromBufferAttribute(h,e),o?Ga.addScaledVector(ch,f):Ga.addScaledVector(ch.sub(t),f))}t.add(Ga)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Oa.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Oa,cu)===null||Ls.origin.distanceToSquared(cu)>(e.far-e.near)**2))&&(lu.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(lu),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],T=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=T,P=x;_<P;_+=3){let v=a.getX(_),C=a.getX(_+1),N=a.getX(_+2);s=Wa(this,p,e,i,c,f,h,v,C,N),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let T=a.getX(g),x=a.getX(g+1),_=a.getX(g+2);s=Wa(this,o,e,i,c,f,h,T,x,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],p=o[g.materialIndex],T=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=T,P=x;_<P;_+=3){let v=_,C=_+1,N=_+2;s=Wa(this,p,e,i,c,f,h,v,C,N),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,p=y;g<p;g+=3){let T=g,x=g+1,_=g+2;s=Wa(this,o,e,i,c,f,h,T,x,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function xm(n,e,t,i,s,r,o,a){let l;if(e.side===En?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Yi,a),l===null)return null;Ha.copy(a),Ha.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:n}}function Wa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ka),n.getVertexPosition(l,za),n.getVertexPosition(c,Va);let f=xm(n,e,t,i,ka,za,Va,hu);if(f){let h=new G;fs.getBarycoord(hu,ka,za,Va,h),s&&(f.uv=fs.getInterpolatedAttribute(s,a,l,c,h,new ze)),r&&(f.uv1=fs.getInterpolatedAttribute(r,a,l,c,h,new ze)),o&&(f.normal=fs.getInterpolatedAttribute(o,a,l,c,h,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new G,materialIndex:0};fs.getNormal(ka,za,Va,u.normal),f.face=u,f.barycoord=h}return f}var ms=class n extends xn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(h,2));function m(y,g,p,T,x,_,P,v,C,N,R){let b=_/C,F=P/N,ie=_/2,ne=P/2,J=v/2,he=C+1,re=N+1,ge=0,ae=0,fe=new G;for(let Me=0;Me<re;Me++){let Ue=Me*F-ne;for(let He=0;He<he;He++){let Te=He*b-ie;fe[y]=Te*T,fe[g]=Ue*x,fe[p]=J,c.push(fe.x,fe.y,fe.z),fe[y]=0,fe[g]=0,fe[p]=v>0?1:-1,f.push(fe.x,fe.y,fe.z),h.push(He/C),h.push(1-Me/N),ge+=1}}for(let Me=0;Me<N;Me++)for(let Ue=0;Ue<C;Ue++){let He=u+Ue+he*Me,Te=u+Ue+he*(Me+1),ce=u+(Ue+1)+he*(Me+1),we=u+(Ue+1)+he*Me;l.push(He,Te,we),l.push(Te,ce,we),ae+=6}a.addGroup(d,ae,R),d+=ae,u+=ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Vn(n){let e={};for(let t=0;t<n.length;t++){let i=Qs(n[t]);for(let s in i)e[s]=i[s]}return e}function ym(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var pd={clone:Qs,merge:Vn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},No=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new G,fu=new ze,uu=new ze,gn=class extends No{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,fu,uu),t.subVectors(uu,fu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Ir=1,Vr=class extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Pr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new gn(Pr,Ir,e,t);r.layers=this.layers,this.add(r);let o=new gn(Pr,Ir,e,t);o.layers=this.layers,this.add(o);let a=new gn(Pr,Ir,e,t);a.layers=this.layers,this.add(a);let l=new gn(Pr,Ir,e,t);l.layers=this.layers,this.add(l);let c=new gn(Pr,Ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Fo=class extends wn{constructor(e,t,i,s,r,o,a,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:Js,super(e,t,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gr=class extends Li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:ji});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===Ei&&(t.minFilter=ri),new Vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},mi=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Bo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zs=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Wr=class extends wn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=jn,f=jn,h,u){super(null,o,a,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends Tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new Ut,du=new Ut,Xa=[],pu=new _i,Sm=new Ut,Mo=new pt,bo=new ps,$i=class extends pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Sm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),pu.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(pu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),bo.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(i),e.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),du.multiplyMatrices(i,Lr),Mo.matrixWorld=du,Mo.raycast(e,Xa);for(let o=0,a=Xa.length;o<a;o++){let l=Xa[o];l.instanceId=r,l.object=this,t.push(l)}Xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(s*this.count),s,this.count,Ol,Ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hh=new G,Tm=new G,wm=new mt,Yn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hh.subVectors(i,t).cross(Tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wm.getNormalMatrix(e),s=this.coplanarPoint(hh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new ps,qa=new G,qr=class{constructor(e=new Yn,t=new Yn,i=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],d=s[8],m=s[9],y=s[10],g=s[11],p=s[12],T=s[13],x=s[14],_=s[15];if(i[0].setComponents(l-r,u-c,g-d,_-p).normalize(),i[1].setComponents(l+r,u+c,g+d,_+p).normalize(),i[2].setComponents(l+o,u+f,g+m,_+T).normalize(),i[3].setComponents(l-o,u-f,g-m,_-T).normalize(),i[4].setComponents(l-a,u-h,g-y,_-x).normalize(),t===Ii)i[5].setComponents(l+a,u+h,g+y,_+x).normalize();else if(t===Po)i[5].setComponents(a,h,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){return Ds.center.set(0,0,0),Ds.radius=.7071067811865476,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(qa.x=s.normal.x>0?e.max.x:e.min.x,qa.y=s.normal.y>0?e.max.y:e.min.y,qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Un=class extends wn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Oo=class extends wn{constructor(e,t,i,s,r,o,a,l,c,f=Ns){if(f!==Ns&&f!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Ns&&(i=ys),i===void 0&&f===Os&&(i=Ks),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:jn,this.minFilter=l!==void 0?l:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ze:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new G,s=[],r=[],o=[],a=new G,l=new Ut;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends ai{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ze){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rl=class extends Yr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let u=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+h)+(l-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ya=new G,fh=new $h,uh=new $h,dh=new $h,Vs=class extends ai{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new G){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Ya.subVectors(s[0],s[1]).add(s[0]),c=Ya);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ya),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),y=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),fh.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,m,y,g),uh.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,m,y,g),dh.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,m,y,g)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),uh.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),dh.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(fh.calc(l),uh.calc(l),dh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mu(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Em(n,e){let t=1-n;return t*t*e}function Am(n,e){return 2*(1-n)*n*e}function Cm(n,e){return n*n*e}function Eo(n,e,t,i){return Em(n,e)+Am(n,t)+Cm(n,i)}function Rm(n,e){let t=1-n;return t*t*t*e}function Pm(n,e){let t=1-n;return 3*t*t*n*e}function Im(n,e){return 3*(1-n)*n*n*e}function Lm(n,e){return n*n*n*e}function Ao(n,e,t,i,s){return Rm(n,e)+Pm(n,t)+Im(n,i)+Lm(n,s)}var ko=class extends ai{constructor(e=new ze,t=new ze,i=new ze,s=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ze){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ao(e,s.x,r.x,o.x,a.x),Ao(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends ai{constructor(e=new G,t=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ao(e,s.x,r.x,o.x,a.x),Ao(e,s.y,r.y,o.y,a.y),Ao(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends ai{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends ai{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends ai{constructor(e=new ze,t=new ze,i=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ze){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends ai{constructor(e=new G,t=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Eo(e,s.x,r.x,o.x),Eo(e,s.y,r.y,o.y),Eo(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(mu(a,l.x,c.x,f.x,h.x),mu(a,l.y,c.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ze().fromArray(s))}return this}},Mh=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:Vs,CubicBezierCurve:ko,CubicBezierCurve3:Zr,EllipseCurve:Yr,LineCurve:zo,LineCurve3:ol,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:al,SplineCurve:Go}),ll=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Mh[s.type]().fromJSON(s))}return this}},Ho=class extends ll{constructor(e){super(),this.type="Path",this.currentPoint=new ze,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zo(this.currentPoint.clone(),new ze(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Vo(this.currentPoint.clone(),new ze(e,t),new ze(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ko(this.currentPoint.clone(),new ze(e,t),new ze(i,s),new ze(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Go(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Yr(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wo=class n extends xn{constructor(e=[new ze(0,-.5),new ze(.5,0),new ze(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/t,h=new G,u=new ze,d=new G,m=new G,y=new G,g=0,p=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:g=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-g,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let T=0;T<=t;T++){let x=i+T*f*s,_=Math.sin(x),P=Math.cos(x);for(let v=0;v<=e.length-1;v++){h.x=e[v].x*_,h.y=e[v].y,h.z=e[v].x*P,o.push(h.x,h.y,h.z),u.x=T/t,u.y=v/(e.length-1),a.push(u.x,u.y);let C=l[3*v+0]*_,N=l[3*v+1],R=l[3*v+0]*P;c.push(C,N,R)}}for(let T=0;T<t;T++)for(let x=0;x<e.length-1;x++){let _=x+T*e.length,P=_,v=_+e.length,C=_+e.length+1,N=_+1;r.push(P,v,N),r.push(C,N,v)}this.setIndex(r),this.setAttribute("position",new wt(o,3)),this.setAttribute("uv",new wt(a,2)),this.setAttribute("normal",new wt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ct=class n extends xn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],m=0,y=[],g=i/2,p=0;T(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function T(){let _=new G,P=new G,v=0,C=(t-e)/i;for(let N=0;N<=r;N++){let R=[],b=N/r,F=b*(t-e)+e;for(let ie=0;ie<=s;ie++){let ne=ie/s,J=ne*l+a,he=Math.sin(J),re=Math.cos(J);P.x=F*he,P.y=-b*i+g,P.z=F*re,h.push(P.x,P.y,P.z),_.set(he,C,re).normalize(),u.push(_.x,_.y,_.z),d.push(ne,1-b),R.push(m++)}y.push(R)}for(let N=0;N<s;N++)for(let R=0;R<r;R++){let b=y[R][N],F=y[R+1][N],ie=y[R+1][N+1],ne=y[R][N+1];(e>0||R!==0)&&(f.push(b,F,ne),v+=3),(t>0||R!==r-1)&&(f.push(F,ie,ne),v+=3)}c.addGroup(p,v,0),p+=v}function x(_){let P=m,v=new ze,C=new G,N=0,R=_===!0?e:t,b=_===!0?1:-1;for(let ie=1;ie<=s;ie++)h.push(0,g*b,0),u.push(0,b,0),d.push(.5,.5),m++;let F=m;for(let ie=0;ie<=s;ie++){let J=ie/s*l+a,he=Math.cos(J),re=Math.sin(J);C.x=R*re,C.y=g*b,C.z=R*he,h.push(C.x,C.y,C.z),u.push(0,b,0),v.x=he*.5+.5,v.y=re*.5*b+.5,d.push(v.x,v.y),m++}for(let ie=0;ie<s;ie++){let ne=P+ie,J=F+ie;_===!0?f.push(J,J+1,ne):f.push(J+1,J,ne),N+=3}c.addGroup(p,N,_===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gs=class n extends Ct{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cl=class n extends xn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let x=new G,_=new G,P=new G;for(let v=0;v<t.length;v+=3)d(t[v+0],x),d(t[v+1],_),d(t[v+2],P),l(x,_,P,T)}function l(T,x,_,P){let v=P+1,C=[];for(let N=0;N<=v;N++){C[N]=[];let R=T.clone().lerp(_,N/v),b=x.clone().lerp(_,N/v),F=v-N;for(let ie=0;ie<=F;ie++)ie===0&&N===v?C[N][ie]=R:C[N][ie]=R.clone().lerp(b,ie/F)}for(let N=0;N<v;N++)for(let R=0;R<2*(v-N)-1;R++){let b=Math.floor(R/2);R%2===0?(u(C[N][b+1]),u(C[N+1][b]),u(C[N][b])):(u(C[N][b+1]),u(C[N+1][b+1]),u(C[N+1][b]))}}function c(T){let x=new G;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(T),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function f(){let T=new G;for(let x=0;x<r.length;x+=3){T.x=r[x+0],T.y=r[x+1],T.z=r[x+2];let _=g(T)/2/Math.PI+.5,P=p(T)/Math.PI+.5;o.push(_,1-P)}m(),h()}function h(){for(let T=0;T<o.length;T+=6){let x=o[T+0],_=o[T+2],P=o[T+4],v=Math.max(x,_,P),C=Math.min(x,_,P);v>.9&&C<.1&&(x<.2&&(o[T+0]+=1),_<.2&&(o[T+2]+=1),P<.2&&(o[T+4]+=1))}}function u(T){r.push(T.x,T.y,T.z)}function d(T,x){let _=T*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function m(){let T=new G,x=new G,_=new G,P=new G,v=new ze,C=new ze,N=new ze;for(let R=0,b=0;R<r.length;R+=9,b+=6){T.set(r[R+0],r[R+1],r[R+2]),x.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),v.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),N.set(o[b+4],o[b+5]),P.copy(T).add(x).add(_).divideScalar(3);let F=g(P);y(v,b+0,T,F),y(C,b+2,x,F),y(N,b+4,_,F)}}function y(T,x,_,P){P<0&&T.x===1&&(o[x]=T.x-1),_.x===0&&_.z===0&&(o[x]=P/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Hs=class extends Ho{constructor(e){super(e),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ho().fromJSON(s))}return this}},bh=class{static triangulate(e,t,i=2){let s=t&&t.length,r=s?t[0]*i:e.length,o=md(e,0,r,i,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,f,h,u,d,m;if(s&&(o=Bm(e,t,o,i)),e.length>80*i){l=f=e[0],c=h=e[1];for(let y=i;y<r;y+=i)u=e[y],d=e[y+1],u<l&&(l=u),d<c&&(c=d),u>f&&(f=u),d>h&&(h=d);m=Math.max(f-l,h-c),m=m!==0?32767/m:0}return Xo(o,a,i,l,c,m,0),a}};function md(n,e,t,i,s){let r,o;if(s===Zm(n,e,t,i)>0)for(r=e;r<t;r+=i)o=gu(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=gu(r,n[r],n[r+1],o);return o&&mc(o,o.next)&&(Yo(o),o=o.next),o}function Ws(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(mc(t,t.next)||en(t.prev,t,t.next)===0)){if(Yo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Gm(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Um(n,i,s,r):Dm(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Yo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Nm(Ws(n),e,t),Xo(n,e,t,i,s,r,2)):o===2&&Fm(n,e,t,i,s,r):Xo(Ws(n),e,t,i,s,r,1);break}}}function Dm(n){let e=n.prev,t=n,i=n.next;if(en(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=u&&m.y>=h&&m.y<=d&&Ur(s,a,r,l,o,c,m.x,m.y)&&en(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Um(n,e,t,i){let s=n.prev,r=n,o=n.next;if(en(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,m=f<h?f<u?f:u:h<u?h:u,y=a>l?a>c?a:c:l>c?l:c,g=f>h?f>u?f:u:h>u?h:u,p=Sh(d,m,e,t,i),T=Sh(y,g,e,t,i),x=n.prevZ,_=n.nextZ;for(;x&&x.z>=p&&_&&_.z<=T;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ur(a,f,l,h,c,u,x.x,x.y)&&en(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ur(a,f,l,h,c,u,_.x,_.y)&&en(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ur(a,f,l,h,c,u,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=T;){if(_.x>=d&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ur(a,f,l,h,c,u,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Nm(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!mc(s,r)&&gd(s,i,i.next,r)&&qo(s,r)&&qo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Yo(i),Yo(i.next),i=n=r),i=i.next}while(i!==n);return Ws(i)}function Fm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xm(o,a)){let l=_d(o,a);o=Ws(o,o.next),l=Ws(l,l.next),Xo(o,e,t,i,s,r,0),Xo(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Bm(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=md(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Wm(c));for(s.sort(Om),r=0;r<s.length;r++)t=km(s[r],t);return t}function Om(n,e){return n.x-e.x}function km(n,e){let t=zm(n,e);if(!t)return e;let i=_d(t,n);return Ws(i,i.next),Ws(t,t.next)}function zm(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ur(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),qo(t,n)&&(h<f||h===f&&(t.x>s.x||t.x===s.x&&Vm(s,t)))&&(s=t,f=h)),t=t.next;while(t!==a);return s}function Vm(n,e){return en(n.prev,n,e.prev)<0&&en(e.next,n,n.next)<0}function Gm(n,e,t,i){let s=n;do s.z===0&&(s.z=Sh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Hm(s)}function Hm(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function Sh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Wm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ur(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Xm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!qm(n,e)&&(qo(n,e)&&qo(e,n)&&Ym(n,e)&&(en(n.prev,n,e.prev)||en(n,e.prev,e))||mc(n,e)&&en(n.prev,n,n.next)>0&&en(e.prev,e,e.next)>0)}function en(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function mc(n,e){return n.x===e.x&&n.y===e.y}function gd(n,e,t,i){let s=Ja(en(n,e,t)),r=Ja(en(n,e,i)),o=Ja(en(t,i,n)),a=Ja(en(t,i,e));return!!(s!==r&&o!==a||s===0&&Za(n,t,e)||r===0&&Za(n,i,e)||o===0&&Za(t,n,i)||a===0&&Za(t,e,i))}function Za(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ja(n){return n>0?1:n<0?-1:0}function qm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&gd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function qo(n,e){return en(n.prev,n,n.next)<0?en(n,e,n.next)>=0&&en(n,n.prev,e)>=0:en(n,e,n.prev)<0||en(n,n.next,e)<0}function Ym(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function _d(n,e){let t=new Th(n.i,n.x,n.y),i=new Th(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function gu(n,e,t,i){let s=new Th(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Yo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Th(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zm(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Fr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];_u(e),xu(i,e);let o=e.length;t.forEach(_u);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,xu(i,t[l]);let a=bh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _u(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function xu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Jr=class n extends xn{constructor(e=new Hs([new ze(.5,.5),new ze(-.5,.5),new ze(-.5,-.5),new ze(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Jm,x,_=!1,P,v,C,N;p&&(x=p.getSpacedPoints(f),_=!0,u=!1,P=p.computeFrenetFrames(f,!1),v=new G,C=new G,N=new G),u||(g=0,d=0,m=0,y=0);let R=a.extractPoints(c),b=R.shape,F=R.holes;if(!Fr.isClockWise(b)){b=b.reverse();for(let Se=0,be=F.length;Se<be;Se++){let D=F[Se];Fr.isClockWise(D)&&(F[Se]=D.reverse())}}let ne=Fr.triangulateShape(b,F),J=b;for(let Se=0,be=F.length;Se<be;Se++){let D=F[Se];b=b.concat(D)}function he(Se,be,D){return be||console.error("THREE.ExtrudeGeometry: vec does not exist"),Se.clone().addScaledVector(be,D)}let re=b.length,ge=ne.length;function ae(Se,be,D){let Ae,A,z,k=Se.x-be.x,Q=Se.y-be.y,X=D.x-Se.x,E=D.y-Se.y,w=k*k+Q*Q,K=k*E-Q*X;if(Math.abs(K)>Number.EPSILON){let le=Math.sqrt(w),ve=Math.sqrt(X*X+E*E),xe=be.x-Q/le,We=be.y+k/le,Ne=D.x-E/ve,S=D.y+X/ve,H=((Ne-xe)*E-(S-We)*X)/(k*E-Q*X);Ae=xe+k*H-Se.x,A=We+Q*H-Se.y;let V=Ae*Ae+A*A;if(V<=2)return new ze(Ae,A);z=Math.sqrt(V/2)}else{let le=!1;k>Number.EPSILON?X>Number.EPSILON&&(le=!0):k<-Number.EPSILON?X<-Number.EPSILON&&(le=!0):Math.sign(Q)===Math.sign(E)&&(le=!0),le?(Ae=-Q,A=k,z=Math.sqrt(w)):(Ae=k,A=Q,z=Math.sqrt(w/2))}return new ze(Ae/z,A/z)}let fe=[];for(let Se=0,be=J.length,D=be-1,Ae=Se+1;Se<be;Se++,D++,Ae++)D===be&&(D=0),Ae===be&&(Ae=0),fe[Se]=ae(J[Se],J[D],J[Ae]);let Me=[],Ue,He=fe.concat();for(let Se=0,be=F.length;Se<be;Se++){let D=F[Se];Ue=[];for(let Ae=0,A=D.length,z=A-1,k=Ae+1;Ae<A;Ae++,z++,k++)z===A&&(z=0),k===A&&(k=0),Ue[Ae]=ae(D[Ae],D[z],D[k]);Me.push(Ue),He=He.concat(Ue)}for(let Se=0;Se<g;Se++){let be=Se/g,D=d*Math.cos(be*Math.PI/2),Ae=m*Math.sin(be*Math.PI/2)+y;for(let A=0,z=J.length;A<z;A++){let k=he(J[A],fe[A],Ae);Ie(k.x,k.y,-D)}for(let A=0,z=F.length;A<z;A++){let k=F[A];Ue=Me[A];for(let Q=0,X=k.length;Q<X;Q++){let E=he(k[Q],Ue[Q],Ae);Ie(E.x,E.y,-D)}}}let Te=m+y;for(let Se=0;Se<re;Se++){let be=u?he(b[Se],He[Se],Te):b[Se];_?(C.copy(P.normals[0]).multiplyScalar(be.x),v.copy(P.binormals[0]).multiplyScalar(be.y),N.copy(x[0]).add(C).add(v),Ie(N.x,N.y,N.z)):Ie(be.x,be.y,0)}for(let Se=1;Se<=f;Se++)for(let be=0;be<re;be++){let D=u?he(b[be],He[be],Te):b[be];_?(C.copy(P.normals[Se]).multiplyScalar(D.x),v.copy(P.binormals[Se]).multiplyScalar(D.y),N.copy(x[Se]).add(C).add(v),Ie(N.x,N.y,N.z)):Ie(D.x,D.y,h/f*Se)}for(let Se=g-1;Se>=0;Se--){let be=Se/g,D=d*Math.cos(be*Math.PI/2),Ae=m*Math.sin(be*Math.PI/2)+y;for(let A=0,z=J.length;A<z;A++){let k=he(J[A],fe[A],Ae);Ie(k.x,k.y,h+D)}for(let A=0,z=F.length;A<z;A++){let k=F[A];Ue=Me[A];for(let Q=0,X=k.length;Q<X;Q++){let E=he(k[Q],Ue[Q],Ae);_?Ie(E.x,E.y+x[f-1].y,x[f-1].x+D):Ie(E.x,E.y,h+D)}}}ce(),we();function ce(){let Se=s.length/3;if(u){let be=0,D=re*be;for(let Ae=0;Ae<ge;Ae++){let A=ne[Ae];qe(A[2]+D,A[1]+D,A[0]+D)}be=f+g*2,D=re*be;for(let Ae=0;Ae<ge;Ae++){let A=ne[Ae];qe(A[0]+D,A[1]+D,A[2]+D)}}else{for(let be=0;be<ge;be++){let D=ne[be];qe(D[2],D[1],D[0])}for(let be=0;be<ge;be++){let D=ne[be];qe(D[0]+re*f,D[1]+re*f,D[2]+re*f)}}i.addGroup(Se,s.length/3-Se,0)}function we(){let Se=s.length/3,be=0;Xe(J,be),be+=J.length;for(let D=0,Ae=F.length;D<Ae;D++){let A=F[D];Xe(A,be),be+=A.length}i.addGroup(Se,s.length/3-Se,1)}function Xe(Se,be){let D=Se.length;for(;--D>=0;){let Ae=D,A=D-1;A<0&&(A=Se.length-1);for(let z=0,k=f+g*2;z<k;z++){let Q=re*z,X=re*(z+1),E=be+Ae+Q,w=be+A+Q,K=be+A+X,le=be+Ae+X;nt(E,w,K,le)}}}function Ie(Se,be,D){l.push(Se),l.push(be),l.push(D)}function qe(Se,be,D){$e(Se),$e(be),$e(D);let Ae=s.length/3,A=T.generateTopUV(i,s,Ae-3,Ae-2,Ae-1);De(A[0]),De(A[1]),De(A[2])}function nt(Se,be,D,Ae){$e(Se),$e(be),$e(Ae),$e(be),$e(D),$e(Ae);let A=s.length/3,z=T.generateSideWallUV(i,s,A-6,A-3,A-2,A-1);De(z[0]),De(z[1]),De(z[3]),De(z[1]),De(z[2]),De(z[3])}function $e(Se){s.push(l[Se*3+0]),s.push(l[Se*3+1]),s.push(l[Se*3+2])}function De(Se){r.push(Se.x),r.push(Se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $m(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Mh[s.type]().fromJSON(s)),new n(i,e.options)}},Jm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new ze(r,o),new ze(a,l),new ze(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],h=e[i*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new ze(o,1-l),new ze(c,1-h),new ze(u,1-m),new ze(y,1-p)]:[new ze(a,1-l),new ze(f,1-h),new ze(d,1-m),new ze(g,1-p)]}};function $m(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $r=class n extends cl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Zt=class n extends xn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,h=e/a,u=t/l,d=[],m=[],y=[],g=[];for(let p=0;p<f;p++){let T=p*u-o;for(let x=0;x<c;x++){let _=x*h-r;m.push(_,-T,0),y.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let x=T+c*p,_=T+c*(p+1),P=T+1+c*(p+1),v=T+1+c*p;d.push(x,_,v),d.push(_,P,v)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var yn=class n extends xn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new G,u=new G,d=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){let T=[],x=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){let v=P/t;h.x=-e*Math.cos(s+v*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(s+v*r)*Math.sin(o+x*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),g.push(v+_,1-x),T.push(c++)}f.push(T)}for(let p=0;p<i;p++)for(let T=0;T<t;T++){let x=f[p][T+1],_=f[p][T],P=f[p+1][T],v=f[p+1][T+1];(p!==0||o>0)&&d.push(x,_,v),(p!==i-1||l<Math.PI)&&d.push(_,P,v)}this.setIndex(d),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var li=class n extends xn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new G,h=new G,u=new G;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let y=m/s*r,g=d/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(y),h.y=(e+t*Math.cos(g))*Math.sin(y),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let y=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,T=(s+1)*d+m;o.push(y,g,T),o.push(g,p,T)}this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gs=class extends Ji{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ct(16777215),this.specular=new ct(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ht=class extends Ji{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $a(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Km(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ul=class extends Xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _h:r=e,a=2*t-i;break;case xh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:o=e,l=2*i-t;break;case xh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),y=m*m,g=y*m,p=-u*g+2*u*y-u*m,T=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,x=(-1-d)*g+(1.5+d)*y+.5*m,_=d*g-d*y;for(let P=0;P!==a;++P)r[P]=p*o[f+P]+T*o[c+P]+x*o[l+P]+_*o[h+P];return r}},dl=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(i-t)/(s-t),h=1-f;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[l+u]*f;return r}},pl=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Co:t=this.InterpolantFactoryMethodDiscrete;break;case tl:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Km(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ka,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,u=h-i,d=h+i;for(let m=0;m!==i;++m){let y=t[h+m];if(y!==t[u+m]||y!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=tl;var _s=class extends xi{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Co;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends xi{};ml.prototype.ValueTypeName="color";var gl=class extends xi{};gl.prototype.ValueTypeName="number";var _l=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)Zn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zo=class extends xi{InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends xi{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Co;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends xi{};xl.prototype.ValueTypeName="vector";var wh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},yl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null}}},xd=new yl,Kr=class{constructor(e){this.manager=e!==void 0?e:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var vl=class extends Kr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wh.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Or("img");function l(){f(),wh.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Jo=class extends Kr{constructor(e){super(e)}load(e,t,i,s){let r=new wn,o=new vl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},jr=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},qs=class extends jr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ph=new Ut,yu=new G,vu=new G,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(yu),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mu=new Ut,So=new G,mh=new G,Eh=class extends Ml{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),So.setFromMatrixPosition(e.matrixWorld),i.position.copy(So),mh.copy(i.position),mh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(mh),i.updateMatrixWorld(),s.makeTranslation(-So.x,-So.y,-So.z),Mu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu)}},Ys=class extends jr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$o=class extends No{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends Ml{constructor(){super(new $o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var bl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Kh="\\[\\]\\.:\\/",jm=new RegExp("["+Kh+"]","g"),jh="[^"+Kh+"]",Qm="[^"+Kh.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",jh),t0=/(WCOD+)?/.source.replace("WCOD",Qm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),s0=new RegExp("^"+e0+t0+n0+i0+"$"),r0=["material","materials","bones","map"],Ch=class{constructor(e,t,i){let s=i||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(e){let t=s0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);r0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Ch;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);var bu=new Ut,Ki=class{constructor(e,t,i=0,s=1/0){this.ray=new Lo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bu),this}intersectObject(e,t=!0,i=[]){return Rh(e,this,i,t),i.sort(Su),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Rh(e[s],this,i,t);return i.sort(Su),i}};function Su(n,e){return n.distance-e.distance}function Rh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Rh(r[o],e,t,!0)}}function Qh(n,e,t,i){let s=o0(i);switch(t){case Oh:return n*e;case zh:return n*e;case Vh:return n*e*2;case Ol:return n*e/s.components*s.byteLength;case kl:return n*e/s.components*s.byteLength;case Gh:return n*e*2/s.components*s.byteLength;case zl:return n*e*2/s.components*s.byteLength;case kh:return n*e*3/s.components*s.byteLength;case yi:return n*e*4/s.components*s.byteLength;case Vl:return n*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Xl:return Math.max(n,16)*Math.max(e,8)/4;case Gl:case Wl:return Math.max(n,8)*Math.max(e,8)/2;case ql:case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ra:case cc:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hh:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uc:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function o0(n){switch(n){case Ui:case Nh:return{byteLength:1,components:1};case Qr:case Fh:case eo:return{byteLength:2,components:1};case Fl:case Bl:return{byteLength:2,components:4};case ys:case Nl:case Ai:return{byteLength:4,components:1};case Bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Gd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function d0(n){let e=new WeakMap;function t(a,l){let c=a.array,f=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){let m=h[u],y=h[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,h[u]=y)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){let y=h[d];n.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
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
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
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
#endif`,u1=`struct PhysicalMaterial {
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
}`,d1=`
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S1=`#if defined( USE_POINTS_UV )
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
#endif`,T1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F1=`#ifdef USE_NORMALMAP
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
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j1=`float getShadowMask() {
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
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:x0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:S0,begin_vertex:T0,beginnormal_vertex:w0,bsdfs:E0,iridescence_fragment:A0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:U0,color_pars_vertex:N0,color_vertex:F0,common:B0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:k0,displacementmap_pars_vertex:z0,displacementmap_vertex:V0,emissivemap_fragment:G0,emissivemap_pars_fragment:H0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:Z0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:o1,envmap_vertex:$0,fog_vertex:K0,fog_pars_vertex:j0,fog_fragment:Q0,fog_pars_fragment:e1,gradientmap_pars_fragment:t1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:s1,lights_pars_begin:r1,lights_toon_fragment:a1,lights_toon_pars_fragment:l1,lights_phong_fragment:c1,lights_phong_pars_fragment:h1,lights_physical_fragment:f1,lights_physical_pars_fragment:u1,lights_fragment_begin:d1,lights_fragment_maps:p1,lights_fragment_end:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:x1,logdepthbuf_vertex:y1,map_fragment:v1,map_pars_fragment:M1,map_particle_fragment:b1,map_particle_pars_fragment:S1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:w1,morphinstance_vertex:E1,morphcolor_vertex:A1,morphnormal_vertex:C1,morphtarget_pars_vertex:R1,morphtarget_vertex:P1,normal_fragment_begin:I1,normal_fragment_maps:L1,normal_pars_fragment:D1,normal_pars_vertex:U1,normal_vertex:N1,normalmap_pars_fragment:F1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:k1,iridescence_pars_fragment:z1,opaque_fragment:V1,packing:G1,premultiplied_alpha_fragment:H1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:J1,shadowmap_pars_vertex:$1,shadowmap_vertex:K1,shadowmask_pars_fragment:j1,skinbase_vertex:Q1,skinning_pars_vertex:eg,skinning_vertex:tg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:fg,worldpos_vertex:ug,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:_g,cube_frag:xg,depth_vert:yg,depth_frag:vg,distanceRGBA_vert:Mg,distanceRGBA_frag:bg,equirect_vert:Sg,equirect_frag:Tg,linedashed_vert:wg,linedashed_frag:Eg,meshbasic_vert:Ag,meshbasic_frag:Cg,meshlambert_vert:Rg,meshlambert_frag:Pg,meshmatcap_vert:Ig,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Ug,meshphong_vert:Ng,meshphong_frag:Fg,meshphysical_vert:Bg,meshphysical_frag:Og,meshtoon_vert:kg,meshtoon_frag:zg,points_vert:Vg,points_frag:Gg,shadow_vert:Hg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},Ze={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Ni={basic:{uniforms:Vn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Vn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Vn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Vn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Vn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new ct(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Vn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Vn([Ze.points,Ze.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Vn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Vn([Ze.common,Ze.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Vn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Vn([Ze.sprite,Ze.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:Vn([Ze.common,Ze.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:Vn([Ze.lights,Ze.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ni.physical={uniforms:Vn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var gc={r:0,b:0,g:0},er=new zn,Yg=new Ut;function Zg(n,e,t,i,s,r,o){let a=new ct(0),l=r===!0?0:1,c,f,h=null,u=0,d=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function y(x){let _=!1,P=m(x);P===null?p(a,l):P&&P.isColor&&(p(P,1),_=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,_){let P=m(_);P&&(P.isCubeTexture||P.mapping===Qo)?(f===void 0&&(f=new pt(new ms(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Qs(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(v,C,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),er.copy(_.backgroundRotation),er.x*=-1,er.y*=-1,er.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),f.material.uniforms.envMap.value=P,f.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(er)),f.material.toneMapped=Pt.getTransfer(P.colorSpace)!==kt,(h!==P||u!==P.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=P,u=P.version,d=n.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new pt(new Zt(2,2),new oi({name:"BackgroundMaterial",uniforms:Qs(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(P.colorSpace)!==kt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||u!==P.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=P,u=P.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(gc,Jh(n)),i.buffers.color.setClear(gc.r,gc.g,gc.b,_,o)}function T(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:y,addToRenderList:g,dispose:T}}function Jg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(b,F,ie,ne,J){let he=!1,re=h(ne,ie,F);r!==re&&(r=re,c(r.object)),he=d(b,ne,ie,J),he&&m(b,ne,ie,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(he||o)&&(o=!1,_(b,F,ie,ne),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function h(b,F,ie){let ne=ie.wireframe===!0,J=i[b.id];J===void 0&&(J={},i[b.id]=J);let he=J[F.id];he===void 0&&(he={},J[F.id]=he);let re=he[ne];return re===void 0&&(re=u(l()),he[ne]=re),re}function u(b){let F=[],ie=[],ne=[];for(let J=0;J<t;J++)F[J]=0,ie[J]=0,ne[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ie,attributeDivisors:ne,object:b,attributes:{},index:null}}function d(b,F,ie,ne){let J=r.attributes,he=F.attributes,re=0,ge=ie.getAttributes();for(let ae in ge)if(ge[ae].location>=0){let Me=J[ae],Ue=he[ae];if(Ue===void 0&&(ae==="instanceMatrix"&&b.instanceMatrix&&(Ue=b.instanceMatrix),ae==="instanceColor"&&b.instanceColor&&(Ue=b.instanceColor)),Me===void 0||Me.attribute!==Ue||Ue&&Me.data!==Ue.data)return!0;re++}return r.attributesNum!==re||r.index!==ne}function m(b,F,ie,ne){let J={},he=F.attributes,re=0,ge=ie.getAttributes();for(let ae in ge)if(ge[ae].location>=0){let Me=he[ae];Me===void 0&&(ae==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),ae==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor));let Ue={};Ue.attribute=Me,Me&&Me.data&&(Ue.data=Me.data),J[ae]=Ue,re++}r.attributes=J,r.attributesNum=re,r.index=ne}function y(){let b=r.newAttributes;for(let F=0,ie=b.length;F<ie;F++)b[F]=0}function g(b){p(b,0)}function p(b,F){let ie=r.newAttributes,ne=r.enabledAttributes,J=r.attributeDivisors;ie[b]=1,ne[b]===0&&(n.enableVertexAttribArray(b),ne[b]=1),J[b]!==F&&(n.vertexAttribDivisor(b,F),J[b]=F)}function T(){let b=r.newAttributes,F=r.enabledAttributes;for(let ie=0,ne=F.length;ie<ne;ie++)F[ie]!==b[ie]&&(n.disableVertexAttribArray(ie),F[ie]=0)}function x(b,F,ie,ne,J,he,re){re===!0?n.vertexAttribIPointer(b,F,ie,J,he):n.vertexAttribPointer(b,F,ie,ne,J,he)}function _(b,F,ie,ne){y();let J=ne.attributes,he=ie.getAttributes(),re=F.defaultAttributeValues;for(let ge in he){let ae=he[ge];if(ae.location>=0){let fe=J[ge];if(fe===void 0&&(ge==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),ge==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),fe!==void 0){let Me=fe.normalized,Ue=fe.itemSize,He=e.get(fe);if(He===void 0)continue;let Te=He.buffer,ce=He.type,we=He.bytesPerElement,Xe=ce===n.INT||ce===n.UNSIGNED_INT||fe.gpuType===Nl;if(fe.isInterleavedBufferAttribute){let Ie=fe.data,qe=Ie.stride,nt=fe.offset;if(Ie.isInstancedInterleavedBuffer){for(let $e=0;$e<ae.locationSize;$e++)p(ae.location+$e,Ie.meshPerAttribute);b.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let $e=0;$e<ae.locationSize;$e++)g(ae.location+$e);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let $e=0;$e<ae.locationSize;$e++)x(ae.location+$e,Ue/ae.locationSize,ce,Me,qe*we,(nt+Ue/ae.locationSize*$e)*we,Xe)}else{if(fe.isInstancedBufferAttribute){for(let Ie=0;Ie<ae.locationSize;Ie++)p(ae.location+Ie,fe.meshPerAttribute);b.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ie=0;Ie<ae.locationSize;Ie++)g(ae.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let Ie=0;Ie<ae.locationSize;Ie++)x(ae.location+Ie,Ue/ae.locationSize,ce,Me,Ue*we,Ue/ae.locationSize*Ie*we,Xe)}}else if(re!==void 0){let Me=re[ge];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(ae.location,Me);break;case 3:n.vertexAttrib3fv(ae.location,Me);break;case 4:n.vertexAttrib4fv(ae.location,Me);break;default:n.vertexAttrib1fv(ae.location,Me)}}}}T()}function P(){N();for(let b in i){let F=i[b];for(let ie in F){let ne=F[ie];for(let J in ne)f(ne[J].object),delete ne[J];delete F[ie]}delete i[b]}}function v(b){if(i[b.id]===void 0)return;let F=i[b.id];for(let ie in F){let ne=F[ie];for(let J in ne)f(ne[J].object),delete ne[J];delete F[ie]}delete i[b.id]}function C(b){for(let F in i){let ie=i[F];if(ie[b.id]===void 0)continue;let ne=ie[b.id];for(let J in ne)f(ne[J].object),delete ne[J];delete ie[b.id]}}function N(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:R,dispose:P,releaseStatesOfGeometry:v,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:g,disableUnusedAttributes:T}}function $g(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),t.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];t.update(d,i,1)}function l(c,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let m=0;for(let y=0;y<h;y++)m+=f[y]*u[y];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Kg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==yi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let N=C===eo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ui&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ai&&!N)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:P,maxSamples:v}}function jg(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Yn,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):c();else{let T=r?0:i,x=T*4,_=p.clippingState||null;l.value=_,_=f(m,u,x,d);for(let P=0;P!==x;++P)_[P]=t[P];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=d+y*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=d;x!==y;++x,_+=4)o.copy(h[x]).applyMatrix4(T,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Qg(n){let e=new WeakMap;function t(o,a){return a===Ll?o.mapping=Js:a===Dl&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ll||a===Dl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Gr(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var no=4,yd=[.125,.215,.35,.446,.526,.582],ir=20,ef=new $o,vd=new ct,tf=null,nf=0,sf=0,rf=!1,nr=(1+Math.sqrt(5))/2,to=1/nr,Md=[new G(-nr,to,0),new G(nr,to,0),new G(-to,0,nr),new G(to,0,nr),new G(0,nr,-to),new G(0,nr,to),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],e2=new G,yc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=e2}=r;tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tf,nf,sf),this._renderer.xr.enabled=rf,e.scissorTest=!1,_c(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:eo,format:yi,colorSpace:ks,depthBuffer:!1},s=bd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t2(r)),this._blurMaterial=n2(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,ef)}_sceneToCubeUV(e,t,i,s,r){let l=new gn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vd),h.toneMapping=Qi,h.autoClear=!1;let m=new _n({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),y=new pt(new ms,m),g=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(vd),g=!0);for(let T=0;T<6;T++){let x=T%3;x===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[T],r.y,r.z)):x===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[T]));let _=this._cubeSize;_c(s,x*_,T>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(y,l),h.render(e,l)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Js||e.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;_c(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ef)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Md[(s-r-1)%Md.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new pt(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ir-1),y=r/m,g=isFinite(r)?1+Math.floor(f*y):ir;g>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ir}`);let p=[],T=0;for(let C=0;C<ir;++C){let N=C/y,R=Math.exp(-N*N/2);p.push(R),C===0?T+=R:C<g&&(T+=2*R)}for(let C=0;C<p.length;C++)p[C]=p[C]/T;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;let _=this._sizeLods[s],P=3*_*(s>x-no?s-x+no:0),v=4*(this._cubeSize-_);_c(t,P,v,3*_,2*_),l.setRenderTarget(t),l.render(h,ef)}};function t2(n){let e=[],t=[],i=[],s=n,r=n-no+1+yd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-no?l=yd[o-n+no-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,y=3,g=2,p=1,T=new Float32Array(y*m*d),x=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let v=0;v<d;v++){let C=v%3*2/3-1,N=v>2?0:-1,R=[C,N,0,C+2/3,N,0,C+2/3,N+1,0,C,N,0,C+2/3,N+1,0,C,N+1,0];T.set(R,y*m*v),x.set(u,g*m*v);let b=[v,v,v,v,v,v];_.set(b,p*m*v)}let P=new xn;P.setAttribute("position",new Tn(T,y)),P.setAttribute("uv",new Tn(x,g)),P.setAttribute("faceIndex",new Tn(_,p)),e.push(P),s>no&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bd(n,e,t){let i=new Li(n,e,t);return i.texture.mapping=Qo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _c(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function n2(n,e,t){let i=new Float32Array(ir),s=new G(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mf(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Sd(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Td(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function mf(){return`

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
	`}function i2(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ll||l===Dl,f=l===Js||l===$s;if(c||f){let h=e.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new yc(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new yc(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function s2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function r2(n,e,t,i){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(h){let u=h.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(h){let u=[],d=h.index,m=h.attributes.position,y=0;if(d!==null){let T=d.array;y=d.version;for(let x=0,_=T.length;x<_;x+=3){let P=T[x+0],v=T[x+1],C=T[x+2];u.push(P,v,v,C,C,P)}}else if(m!==void 0){let T=m.array;y=m.version;for(let x=0,_=T.length/3-1;x<_;x+=3){let P=x+0,v=x+1,C=x+2;u.push(P,v,v,C,C,P)}}else return;let g=new(Zh(u)?Uo:Do)(u,1);g.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function o2(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),t.update(d,i,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function h(u,d,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,y,0,m);let p=0;for(let T=0;T<m;T++)p+=d[T]*y[T];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function a2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function l2(n,e,t){let i=new WeakMap,s=new Ot;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let R=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),y===!0&&(x=3);let _=a.attributes.position.count*x,P=1;_>e.maxTextureSize&&(P=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let v=new Float32Array(_*P*4*h),C=new Io(v,_,P,h);C.type=Ai,C.needsUpdate=!0;let N=x*4;for(let b=0;b<h;b++){let F=g[b],ie=p[b],ne=T[b],J=_*P*4*b;for(let he=0;he<F.count;he++){let re=he*N;d===!0&&(s.fromBufferAttribute(F,he),v[J+re+0]=s.x,v[J+re+1]=s.y,v[J+re+2]=s.z,v[J+re+3]=0),m===!0&&(s.fromBufferAttribute(ie,he),v[J+re+4]=s.x,v[J+re+5]=s.y,v[J+re+6]=s.z,v[J+re+7]=0),y===!0&&(s.fromBufferAttribute(ne,he),v[J+re+8]=s.x,v[J+re+9]=s.y,v[J+re+10]=s.z,v[J+re+11]=ne.itemSize===4?s.w:1)}}u={count:h,texture:C,size:new ze(_,P)},i.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function c2(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Hd=new wn,wd=new Oo(1,1),Wd=new Io,Xd=new sl,qd=new Fo,Ed=[],Ad=[],Cd=new Float32Array(16),Rd=new Float32Array(9),Pd=new Float32Array(4);function so(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ed[s];if(r===void 0&&(r=new Float32Array(s),Ed[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mc(n,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function h2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function f2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function u2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function d2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function p2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,i))return;Pd.set(i),n.uniformMatrix2fv(this.addr,!1,Pd),Mn(t,i)}}function m2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,i))return;Rd.set(i),n.uniformMatrix3fv(this.addr,!1,Rd),Mn(t,i)}}function g2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(vn(t,i))return;Cd.set(i),n.uniformMatrix4fv(this.addr,!1,Cd),Mn(t,i)}}function _2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function y2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function v2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function M2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function b2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function S2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function T2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function w2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wd.compareFunction=Wh,r=wd):r=Hd,t.setTexture2D(e||r,s)}function E2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xd,s)}function A2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||qd,s)}function C2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wd,s)}function R2(n){switch(n){case 5126:return h2;case 35664:return f2;case 35665:return u2;case 35666:return d2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return _2;case 35667:case 35671:return x2;case 35668:case 35672:return y2;case 35669:case 35673:return v2;case 5125:return M2;case 36294:return b2;case 36295:return S2;case 36296:return T2;case 35678:case 36198:case 36298:case 36306:case 35682:return w2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return C2}}function P2(n,e){n.uniform1fv(this.addr,e)}function I2(n,e){let t=so(e,this.size,2);n.uniform2fv(this.addr,t)}function L2(n,e){let t=so(e,this.size,3);n.uniform3fv(this.addr,t)}function D2(n,e){let t=so(e,this.size,4);n.uniform4fv(this.addr,t)}function U2(n,e){let t=so(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function N2(n,e){let t=so(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function F2(n,e){let t=so(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B2(n,e){n.uniform1iv(this.addr,e)}function O2(n,e){n.uniform2iv(this.addr,e)}function k2(n,e){n.uniform3iv(this.addr,e)}function z2(n,e){n.uniform4iv(this.addr,e)}function V2(n,e){n.uniform1uiv(this.addr,e)}function G2(n,e){n.uniform2uiv(this.addr,e)}function H2(n,e){n.uniform3uiv(this.addr,e)}function W2(n,e){n.uniform4uiv(this.addr,e)}function X2(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Hd,r[o])}function q2(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xd,r[o])}function Y2(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qd,r[o])}function Z2(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);vn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wd,r[o])}function J2(n){switch(n){case 5126:return P2;case 35664:return I2;case 35665:return L2;case 35666:return D2;case 35674:return U2;case 35675:return N2;case 35676:return F2;case 5124:case 35670:return B2;case 35667:case 35671:return O2;case 35668:case 35672:return k2;case 35669:case 35673:return z2;case 5125:return V2;case 36294:return G2;case 36295:return H2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return Z2}}var af=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=R2(t.type)}},lf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J2(t.type)}},cf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},of=/(\w+)(\])?(\[|\.)?/g;function Id(n,e){n.seq.push(e),n.map[e.id]=e}function $2(n,e,t){let i=n.name,s=i.length;for(of.lastIndex=0;;){let r=of.exec(i),o=of.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Id(t,c===void 0?new af(a,n,e):new lf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new cf(a),Id(t,h)),t=h}}}var io=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);$2(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ld(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var K2=37297,j2=0;function Q2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Dd=new mt;function e_(n){Pt._getMatrix(Dd,Pt.workingColorSpace,n);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case Ro:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ud(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Q2(n.getShaderSource(e),o)}else return s}function t_(n,e){let t=e_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function n_(n,e){let t;switch(e){case Xu:t="Linear";break;case qu:t="Reinhard";break;case Yu:t="Cineon";break;case Zu:t="ACESFilmic";break;case $u:t="AgX";break;case Ku:t="Neutral";break;case Ju:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xc=new G;function i_(){Pt.getLuminanceCoefficients(xc);let n=xc.x.toFixed(4),e=xc.y.toFixed(4),t=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function r_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function o_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oa(n){return n!==""}function Nd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(n){return n.replace(a_,c_)}var l_=new Map;function c_(n,e){let t=xt[e];if(t===void 0){let i=l_.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return hf(t)}var h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(n){return n.replace(h_,f_)}function f_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function u_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ih?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function d_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case $s:e="ENVMAP_TYPE_CUBE";break;case Qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$s&&(e="ENVMAP_MODE_REFRACTION"),e}function m_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jo:e="ENVMAP_BLENDING_MULTIPLY";break;case Il:e="ENVMAP_BLENDING_MIX";break;case Wu:e="ENVMAP_BLENDING_ADD";break}return e}function g_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function __(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=u_(t),c=d_(t),f=p_(t),h=m_(t),u=g_(t),d=s_(t),m=r_(r),y=s.createProgram(),g,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(g=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?xt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?n_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,t_("linearToOutputTexel",t.outputColorSpace),i_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=hf(o),o=Nd(o,t),o=Fd(o,t),a=hf(a),a=Nd(a,t),a=Fd(a,t),o=Bd(o),a=Bd(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=T+g+o,_=T+p+a,P=Ld(s,s.VERTEX_SHADER,x),v=Ld(s,s.FRAGMENT_SHADER,_);s.attachShader(y,P),s.attachShader(y,v),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(F){if(n.debug.checkShaderErrors){let ie=s.getProgramInfoLog(y).trim(),ne=s.getShaderInfoLog(P).trim(),J=s.getShaderInfoLog(v).trim(),he=!0,re=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(he=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,P,v);else{let ge=Ud(s,P,"vertex"),ae=Ud(s,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ie+`
`+ge+`
`+ae)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(ne===""||J==="")&&(re=!1);re&&(F.diagnostics={runnable:he,programLog:ie,vertexShader:{log:ne,prefix:g},fragmentShader:{log:J,prefix:p}})}s.deleteShader(P),s.deleteShader(v),N=new io(s,y),R=o_(s,y)}let N;this.getUniforms=function(){return N===void 0&&C(this),N};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,K2)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=v,this}var x_=0,ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uf(e),t.set(e,i)),i}},uf=class{constructor(e){this.id=x_++,this.code=e,this.usedTimes=0}};function y_(n,e,t,i,s,r,o){let a=new zr,l=new ff,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(R){return c.add(R),R===0?"uv":`uv${R}`}function g(R,b,F,ie,ne){let J=ie.fog,he=ne.geometry,re=R.isMeshStandardMaterial?ie.environment:null,ge=(R.isMeshStandardMaterial?t:e).get(R.envMap||re),ae=ge&&ge.mapping===Qo?ge.image.height:null,fe=m[R.type];R.precision!==null&&(d=s.getMaxPrecision(R.precision),d!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",d,"instead."));let Me=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Ue=Me!==void 0?Me.length:0,He=0;he.morphAttributes.position!==void 0&&(He=1),he.morphAttributes.normal!==void 0&&(He=2),he.morphAttributes.color!==void 0&&(He=3);let Te,ce,we,Xe;if(fe){let pe=Ni[fe];Te=pe.vertexShader,ce=pe.fragmentShader}else Te=R.vertexShader,ce=R.fragmentShader,l.update(R),we=l.getVertexShaderID(R),Xe=l.getFragmentShaderID(R);let Ie=n.getRenderTarget(),qe=n.state.buffers.depth.getReversed(),nt=ne.isInstancedMesh===!0,$e=ne.isBatchedMesh===!0,De=!!R.map,Se=!!R.matcap,be=!!ge,D=!!R.aoMap,Ae=!!R.lightMap,A=!!R.bumpMap,z=!!R.normalMap,k=!!R.displacementMap,Q=!!R.emissiveMap,X=!!R.metalnessMap,E=!!R.roughnessMap,w=R.anisotropy>0,K=R.clearcoat>0,le=R.dispersion>0,ve=R.iridescence>0,xe=R.sheen>0,We=R.transmission>0,Ne=w&&!!R.anisotropyMap,S=K&&!!R.clearcoatMap,H=K&&!!R.clearcoatNormalMap,V=K&&!!R.clearcoatRoughnessMap,B=ve&&!!R.iridescenceMap,j=ve&&!!R.iridescenceThicknessMap,te=xe&&!!R.sheenColorMap,Y=xe&&!!R.sheenRoughnessMap,ue=!!R.specularMap,U=!!R.specularColorMap,Z=!!R.specularIntensityMap,I=We&&!!R.transmissionMap,$=We&&!!R.thicknessMap,W=!!R.gradientMap,M=!!R.alphaMap,O=R.alphaTest>0,q=!!R.alphaHash,ee=!!R.extensions,ye=Qi;R.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ye=n.toneMapping);let Ce={shaderID:fe,shaderType:R.type,shaderName:R.name,vertexShader:Te,fragmentShader:ce,defines:R.defines,customVertexShaderID:we,customFragmentShaderID:Xe,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:d,batching:$e,batchingColor:$e&&ne._colorsTexture!==null,instancing:nt,instancingColor:nt&&ne.instanceColor!==null,instancingMorph:nt&&ne.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:ks,alphaToCoverage:!!R.alphaToCoverage,map:De,matcap:Se,envMap:be,envMapMode:be&&ge.mapping,envMapCubeUVHeight:ae,aoMap:D,lightMap:Ae,bumpMap:A,normalMap:z,displacementMap:u&&k,emissiveMap:Q,normalMapObjectSpace:z&&R.normalMapType===td,normalMapTangentSpace:z&&R.normalMapType===pc,metalnessMap:X,roughnessMap:E,anisotropy:w,anisotropyMap:Ne,clearcoat:K,clearcoatMap:S,clearcoatNormalMap:H,clearcoatRoughnessMap:V,dispersion:le,iridescence:ve,iridescenceMap:B,iridescenceThicknessMap:j,sheen:xe,sheenColorMap:te,sheenRoughnessMap:Y,specularMap:ue,specularColorMap:U,specularIntensityMap:Z,transmission:We,transmissionMap:I,thicknessMap:$,gradientMap:W,opaque:R.transparent===!1&&R.blending===Fs&&R.alphaToCoverage===!1,alphaMap:M,alphaTest:O,alphaHash:q,combine:R.combine,mapUv:De&&y(R.map.channel),aoMapUv:D&&y(R.aoMap.channel),lightMapUv:Ae&&y(R.lightMap.channel),bumpMapUv:A&&y(R.bumpMap.channel),normalMapUv:z&&y(R.normalMap.channel),displacementMapUv:k&&y(R.displacementMap.channel),emissiveMapUv:Q&&y(R.emissiveMap.channel),metalnessMapUv:X&&y(R.metalnessMap.channel),roughnessMapUv:E&&y(R.roughnessMap.channel),anisotropyMapUv:Ne&&y(R.anisotropyMap.channel),clearcoatMapUv:S&&y(R.clearcoatMap.channel),clearcoatNormalMapUv:H&&y(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&y(R.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&y(R.iridescenceMap.channel),iridescenceThicknessMapUv:j&&y(R.iridescenceThicknessMap.channel),sheenColorMapUv:te&&y(R.sheenColorMap.channel),sheenRoughnessMapUv:Y&&y(R.sheenRoughnessMap.channel),specularMapUv:ue&&y(R.specularMap.channel),specularColorMapUv:U&&y(R.specularColorMap.channel),specularIntensityMapUv:Z&&y(R.specularIntensityMap.channel),transmissionMapUv:I&&y(R.transmissionMap.channel),thicknessMapUv:$&&y(R.thicknessMap.channel),alphaMapUv:M&&y(R.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(z||w),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:ne.isPoints===!0&&!!he.attributes.uv&&(De||M),fog:!!J,useFog:R.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:qe,skinning:ne.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:He,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:De&&R.map.isVideoTexture===!0&&Pt.getTransfer(R.map.colorSpace)===kt,decodeVideoTextureEmissive:Q&&R.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(R.emissiveMap.colorSpace)===kt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Jt,flipSided:R.side===En,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ee&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&R.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(R){let b=[];if(R.shaderID?b.push(R.shaderID):(b.push(R.customVertexShaderID),b.push(R.customFragmentShaderID)),R.defines!==void 0)for(let F in R.defines)b.push(F),b.push(R.defines[F]);return R.isRawShaderMaterial===!1&&(T(b,R),x(b,R),b.push(n.outputColorSpace)),b.push(R.customProgramCacheKey),b.join()}function T(R,b){R.push(b.precision),R.push(b.outputColorSpace),R.push(b.envMapMode),R.push(b.envMapCubeUVHeight),R.push(b.mapUv),R.push(b.alphaMapUv),R.push(b.lightMapUv),R.push(b.aoMapUv),R.push(b.bumpMapUv),R.push(b.normalMapUv),R.push(b.displacementMapUv),R.push(b.emissiveMapUv),R.push(b.metalnessMapUv),R.push(b.roughnessMapUv),R.push(b.anisotropyMapUv),R.push(b.clearcoatMapUv),R.push(b.clearcoatNormalMapUv),R.push(b.clearcoatRoughnessMapUv),R.push(b.iridescenceMapUv),R.push(b.iridescenceThicknessMapUv),R.push(b.sheenColorMapUv),R.push(b.sheenRoughnessMapUv),R.push(b.specularMapUv),R.push(b.specularColorMapUv),R.push(b.specularIntensityMapUv),R.push(b.transmissionMapUv),R.push(b.thicknessMapUv),R.push(b.combine),R.push(b.fogExp2),R.push(b.sizeAttenuation),R.push(b.morphTargetsCount),R.push(b.morphAttributeCount),R.push(b.numDirLights),R.push(b.numPointLights),R.push(b.numSpotLights),R.push(b.numSpotLightMaps),R.push(b.numHemiLights),R.push(b.numRectAreaLights),R.push(b.numDirLightShadows),R.push(b.numPointLightShadows),R.push(b.numSpotLightShadows),R.push(b.numSpotLightShadowsWithMaps),R.push(b.numLightProbes),R.push(b.shadowMapType),R.push(b.toneMapping),R.push(b.numClippingPlanes),R.push(b.numClipIntersection),R.push(b.depthPacking)}function x(R,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),R.push(a.mask)}function _(R){let b=m[R.type],F;if(b){let ie=Ni[b];F=pd.clone(ie.uniforms)}else F=R.uniforms;return F}function P(R,b){let F;for(let ie=0,ne=f.length;ie<ne;ie++){let J=f[ie];if(J.cacheKey===b){F=J,++F.usedTimes;break}}return F===void 0&&(F=new __(n,b,R,r),f.push(F)),F}function v(R){if(--R.usedTimes===0){let b=f.indexOf(R);f[b]=f[f.length-1],f.pop(),R.destroy()}}function C(R){l.remove(R)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:v,releaseShaderCache:C,programs:f,dispose:N}}function v_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function M_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function kd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,u,d,m,y,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:y,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=y,p.group=g),e++,p}function a(h,u,d,m,y,g){let p=o(h,u,d,m,y,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,u,d,m,y,g){let p=o(h,u,d,m,y,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||M_),i.length>1&&i.sort(u||kd),s.length>1&&s.sort(u||kd)}function f(){for(let h=e,u=n.length;h<u;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function b_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new zd,n.set(i,[o])):s>=r.length?(o=new zd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function S_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new ct};break;case"SpotLight":t={position:new G,direction:new G,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function T_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var w_=0;function E_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function A_(n){let e=new S_,t=T_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new Ut,o=new Ut;function a(c){let f=0,h=0,u=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,m=0,y=0,g=0,p=0,T=0,x=0,_=0,P=0,v=0,C=0;c.sort(E_);for(let R=0,b=c.length;R<b;R++){let F=c[R],ie=F.color,ne=F.intensity,J=F.distance,he=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)f+=ie.r*ne,h+=ie.g*ne,u+=ie.b*ne;else if(F.isLightProbe){for(let re=0;re<9;re++)i.probe[re].addScaledVector(F.sh.coefficients[re],ne);C++}else if(F.isDirectionalLight){let re=e.get(F);if(re.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ge=F.shadow,ae=t.get(F);ae.shadowIntensity=ge.intensity,ae.shadowBias=ge.bias,ae.shadowNormalBias=ge.normalBias,ae.shadowRadius=ge.radius,ae.shadowMapSize=ge.mapSize,i.directionalShadow[d]=ae,i.directionalShadowMap[d]=he,i.directionalShadowMatrix[d]=F.shadow.matrix,T++}i.directional[d]=re,d++}else if(F.isSpotLight){let re=e.get(F);re.position.setFromMatrixPosition(F.matrixWorld),re.color.copy(ie).multiplyScalar(ne),re.distance=J,re.coneCos=Math.cos(F.angle),re.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),re.decay=F.decay,i.spot[y]=re;let ge=F.shadow;if(F.map&&(i.spotLightMap[P]=F.map,P++,ge.updateMatrices(F),F.castShadow&&v++),i.spotLightMatrix[y]=ge.matrix,F.castShadow){let ae=t.get(F);ae.shadowIntensity=ge.intensity,ae.shadowBias=ge.bias,ae.shadowNormalBias=ge.normalBias,ae.shadowRadius=ge.radius,ae.shadowMapSize=ge.mapSize,i.spotShadow[y]=ae,i.spotShadowMap[y]=he,_++}y++}else if(F.isRectAreaLight){let re=e.get(F);re.color.copy(ie).multiplyScalar(ne),re.halfWidth.set(F.width*.5,0,0),re.halfHeight.set(0,F.height*.5,0),i.rectArea[g]=re,g++}else if(F.isPointLight){let re=e.get(F);if(re.color.copy(F.color).multiplyScalar(F.intensity),re.distance=F.distance,re.decay=F.decay,F.castShadow){let ge=F.shadow,ae=t.get(F);ae.shadowIntensity=ge.intensity,ae.shadowBias=ge.bias,ae.shadowNormalBias=ge.normalBias,ae.shadowRadius=ge.radius,ae.shadowMapSize=ge.mapSize,ae.shadowCameraNear=ge.camera.near,ae.shadowCameraFar=ge.camera.far,i.pointShadow[m]=ae,i.pointShadowMap[m]=he,i.pointShadowMatrix[m]=F.shadow.matrix,x++}i.point[m]=re,m++}else if(F.isHemisphereLight){let re=e.get(F);re.skyColor.copy(F.color).multiplyScalar(ne),re.groundColor.copy(F.groundColor).multiplyScalar(ne),i.hemi[p]=re,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ze.LTC_FLOAT_1,i.rectAreaLTC2=Ze.LTC_FLOAT_2):(i.rectAreaLTC1=Ze.LTC_HALF_1,i.rectAreaLTC2=Ze.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let N=i.hash;(N.directionalLength!==d||N.pointLength!==m||N.spotLength!==y||N.rectAreaLength!==g||N.hemiLength!==p||N.numDirectionalShadows!==T||N.numPointShadows!==x||N.numSpotShadows!==_||N.numSpotMaps!==P||N.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+P-v,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=C,N.directionalLength=d,N.pointLength=m,N.spotLength=y,N.rectAreaLength=g,N.hemiLength=p,N.numDirectionalShadows=T,N.numPointShadows=x,N.numSpotShadows=_,N.numSpotMaps=P,N.numLightProbes=C,i.version=w_++)}function l(c,f){let h=0,u=0,d=0,m=0,y=0,g=f.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let x=c[p];if(x.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(x.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let _=i.hemi[y];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function Vd(n){let e=new A_(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function C_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Vd(n),e.set(s,[a])):r>=o.length?(a=new Vd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`;function I_(n,e,t){let i=new qr,s=new ze,r=new ze,o=new Ot,a=new hl({depthPacking:ed}),l=new fl,c={},f=t.maxTextureSize,h={[Yi]:En,[En]:Yi,[Jt]:Jt},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:R_,fragmentShader:P_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new xn;m.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ih;let p=this.type;this.render=function(v,C,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;let R=n.getRenderTarget(),b=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),ie=n.state;ie.setBlending(ji),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);let ne=p!==Di&&this.type===Di,J=p===Di&&this.type!==Di;for(let he=0,re=v.length;he<re;he++){let ge=v[he],ae=ge.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;s.copy(ae.mapSize);let fe=ae.getFrameExtents();if(s.multiply(fe),r.copy(ae.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/fe.x),s.x=r.x*fe.x,ae.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/fe.y),s.y=r.y*fe.y,ae.mapSize.y=r.y)),ae.map===null||ne===!0||J===!0){let Ue=this.type!==Di?{minFilter:jn,magFilter:jn}:{};ae.map!==null&&ae.map.dispose(),ae.map=new Li(s.x,s.y,Ue),ae.map.texture.name=ge.name+".shadowMap",ae.camera.updateProjectionMatrix()}n.setRenderTarget(ae.map),n.clear();let Me=ae.getViewportCount();for(let Ue=0;Ue<Me;Ue++){let He=ae.getViewport(Ue);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),ie.viewport(o),ae.updateMatrices(ge,Ue),i=ae.getFrustum(),_(C,N,ae.camera,ge,this.type)}ae.isPointLightShadow!==!0&&this.type===Di&&T(ae,N),ae.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(R,b,F)};function T(v,C){let N=e.update(y);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Li(s.x,s.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(C,null,N,u,y,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(C,null,N,d,y,null)}function x(v,C,N,R){let b=null,F=N.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(F!==void 0)b=F;else if(b=N.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let ie=b.uuid,ne=C.uuid,J=c[ie];J===void 0&&(J={},c[ie]=J);let he=J[ne];he===void 0&&(he=b.clone(),J[ne]=he,C.addEventListener("dispose",P)),b=he}if(b.visible=C.visible,b.wireframe=C.wireframe,R===Di?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:h[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let ie=n.properties.get(b);ie.light=N}return b}function _(v,C,N,R,b){if(v.visible===!1)return;if(v.layers.test(C.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&b===Di)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,v.matrixWorld);let ne=e.update(v),J=v.material;if(Array.isArray(J)){let he=ne.groups;for(let re=0,ge=he.length;re<ge;re++){let ae=he[re],fe=J[ae.materialIndex];if(fe&&fe.visible){let Me=x(v,fe,R,b);v.onBeforeShadow(n,v,C,N,ne,Me,ae),n.renderBufferDirect(N,null,ne,Me,v,ae),v.onAfterShadow(n,v,C,N,ne,Me,ae)}}}else if(J.visible){let he=x(v,J,R,b);v.onBeforeShadow(n,v,C,N,ne,he,null),n.renderBufferDirect(N,null,ne,he,v,null),v.onAfterShadow(n,v,C,N,ne,he,null)}}let ie=v.children;for(let ne=0,J=ie.length;ne<J;ne++)_(ie[ne],C,N,R,b)}function P(v){v.target.removeEventListener("dispose",P);for(let N in c){let R=c[N],b=v.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}var L_={[Tl]:wl,[El]:Rl,[Al]:Pl,[Bs]:Cl,[wl]:Tl,[Rl]:El,[Pl]:Al,[Cl]:Bs};function D_(n,e){function t(){let I=!1,$=new Ot,W=null,M=new Ot(0,0,0,0);return{setMask:function(O){W!==O&&!I&&(n.colorMask(O,O,O,O),W=O)},setLocked:function(O){I=O},setClear:function(O,q,ee,ye,Ce){Ce===!0&&(O*=ye,q*=ye,ee*=ye),$.set(O,q,ee,ye),M.equals($)===!1&&(n.clearColor(O,q,ee,ye),M.copy($))},reset:function(){I=!1,W=null,M.set(-1,0,0,0)}}}function i(){let I=!1,$=!1,W=null,M=null,O=null;return{setReversed:function(q){if($!==q){let ee=e.get("EXT_clip_control");$?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let ye=O;O=null,this.setClear(ye)}$=q},getReversed:function(){return $},setTest:function(q){q?Ie(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(q){W!==q&&!I&&(n.depthMask(q),W=q)},setFunc:function(q){if($&&(q=L_[q]),M!==q){switch(q){case Tl:n.depthFunc(n.NEVER);break;case wl:n.depthFunc(n.ALWAYS);break;case El:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case Al:n.depthFunc(n.EQUAL);break;case Cl:n.depthFunc(n.GEQUAL);break;case Rl:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}M=q}},setLocked:function(q){I=q},setClear:function(q){O!==q&&($&&(q=1-q),n.clearDepth(q),O=q)},reset:function(){I=!1,W=null,M=null,O=null,$=!1}}}function s(){let I=!1,$=null,W=null,M=null,O=null,q=null,ee=null,ye=null,Ce=null;return{setTest:function(pe){I||(pe?Ie(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(pe){$!==pe&&!I&&(n.stencilMask(pe),$=pe)},setFunc:function(pe,Ge,Oe){(W!==pe||M!==Ge||O!==Oe)&&(n.stencilFunc(pe,Ge,Oe),W=pe,M=Ge,O=Oe)},setOp:function(pe,Ge,Oe){(q!==pe||ee!==Ge||ye!==Oe)&&(n.stencilOp(pe,Ge,Oe),q=pe,ee=Ge,ye=Oe)},setLocked:function(pe){I=pe},setClear:function(pe){Ce!==pe&&(n.clearStencil(pe),Ce=pe)},reset:function(){I=!1,$=null,W=null,M=null,O=null,q=null,ee=null,ye=null,Ce=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,d=[],m=null,y=!1,g=null,p=null,T=null,x=null,_=null,P=null,v=null,C=new ct(0,0,0),N=0,R=!1,b=null,F=null,ie=null,ne=null,J=null,he=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,ge=0,ae=n.getParameter(n.VERSION);ae.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(ae)[1]),re=ge>=1):ae.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),re=ge>=2);let fe=null,Me={},Ue=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),Te=new Ot().fromArray(Ue),ce=new Ot().fromArray(He);function we(I,$,W,M){let O=new Uint8Array(4),q=n.createTexture();n.bindTexture(I,q),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<W;ee++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,M,0,n.RGBA,n.UNSIGNED_BYTE,O):n.texImage2D($+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,O);return q}let Xe={};Xe[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Xe[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xe[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ie(n.DEPTH_TEST),o.setFunc(Bs),A(!1),z(Ph),Ie(n.CULL_FACE),D(ji);function Ie(I){f[I]!==!0&&(n.enable(I),f[I]=!0)}function qe(I){f[I]!==!1&&(n.disable(I),f[I]=!1)}function nt(I,$){return h[I]!==$?(n.bindFramebuffer(I,$),h[I]=$,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=$),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=$),!0):!1}function $e(I,$){let W=d,M=!1;if(I){W=u.get($),W===void 0&&(W=[],u.set($,W));let O=I.textures;if(W.length!==O.length||W[0]!==n.COLOR_ATTACHMENT0){for(let q=0,ee=O.length;q<ee;q++)W[q]=n.COLOR_ATTACHMENT0+q;W.length=O.length,M=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,M=!0);M&&n.drawBuffers(W)}function De(I){return m!==I?(n.useProgram(I),m=I,!0):!1}let Se={[ds]:n.FUNC_ADD,[Au]:n.FUNC_SUBTRACT,[Cu]:n.FUNC_REVERSE_SUBTRACT};Se[Ru]=n.MIN,Se[Pu]=n.MAX;let be={[Iu]:n.ZERO,[Lu]:n.ONE,[Du]:n.SRC_COLOR,[ja]:n.SRC_ALPHA,[ku]:n.SRC_ALPHA_SATURATE,[Bu]:n.DST_COLOR,[Nu]:n.DST_ALPHA,[Uu]:n.ONE_MINUS_SRC_COLOR,[Qa]:n.ONE_MINUS_SRC_ALPHA,[Ou]:n.ONE_MINUS_DST_COLOR,[Fu]:n.ONE_MINUS_DST_ALPHA,[zu]:n.CONSTANT_COLOR,[Vu]:n.ONE_MINUS_CONSTANT_COLOR,[Gu]:n.CONSTANT_ALPHA,[Hu]:n.ONE_MINUS_CONSTANT_ALPHA};function D(I,$,W,M,O,q,ee,ye,Ce,pe){if(I===ji){y===!0&&(qe(n.BLEND),y=!1);return}if(y===!1&&(Ie(n.BLEND),y=!0),I!==Eu){if(I!==g||pe!==R){if((p!==ds||_!==ds)&&(n.blendEquation(n.FUNC_ADD),p=ds,_=ds),pe)switch(I){case Fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ko:n.blendFunc(n.ONE,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ko:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,x=null,P=null,v=null,C.set(0,0,0),N=0,g=I,R=pe}return}O=O||$,q=q||W,ee=ee||M,($!==p||O!==_)&&(n.blendEquationSeparate(Se[$],Se[O]),p=$,_=O),(W!==T||M!==x||q!==P||ee!==v)&&(n.blendFuncSeparate(be[W],be[M],be[q],be[ee]),T=W,x=M,P=q,v=ee),(ye.equals(C)===!1||Ce!==N)&&(n.blendColor(ye.r,ye.g,ye.b,Ce),C.copy(ye),N=Ce),g=I,R=!1}function Ae(I,$){I.side===Jt?qe(n.CULL_FACE):Ie(n.CULL_FACE);let W=I.side===En;$&&(W=!W),A(W),I.blending===Fs&&I.transparent===!1?D(ji):D(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let M=I.stencilWrite;a.setTest(M),M&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Q(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ie(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function A(I){b!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),b=I)}function z(I){I!==Tu?(Ie(n.CULL_FACE),I!==F&&(I===Ph?n.cullFace(n.BACK):I===wu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),F=I}function k(I){I!==ie&&(re&&n.lineWidth(I),ie=I)}function Q(I,$,W){I?(Ie(n.POLYGON_OFFSET_FILL),(ne!==$||J!==W)&&(n.polygonOffset($,W),ne=$,J=W)):qe(n.POLYGON_OFFSET_FILL)}function X(I){I?Ie(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function E(I){I===void 0&&(I=n.TEXTURE0+he-1),fe!==I&&(n.activeTexture(I),fe=I)}function w(I,$,W){W===void 0&&(fe===null?W=n.TEXTURE0+he-1:W=fe);let M=Me[W];M===void 0&&(M={type:void 0,texture:void 0},Me[W]=M),(M.type!==I||M.texture!==$)&&(fe!==W&&(n.activeTexture(W),fe=W),n.bindTexture(I,$||Xe[I]),M.type=I,M.texture=$)}function K(){let I=Me[fe];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function le(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function We(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ne(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function S(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function H(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function V(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function B(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(I){Te.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Te.copy(I))}function Y(I){ce.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ce.copy(I))}function ue(I,$){let W=c.get($);W===void 0&&(W=new WeakMap,c.set($,W));let M=W.get(I);M===void 0&&(M=n.getUniformBlockIndex($,I.name),W.set(I,M))}function U(I,$){let M=c.get($).get(I);l.get($)!==M&&(n.uniformBlockBinding($,M,I.__bindingPointIndex),l.set($,M))}function Z(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},fe=null,Me={},h={},u=new WeakMap,d=[],m=null,y=!1,g=null,p=null,T=null,x=null,_=null,P=null,v=null,C=new ct(0,0,0),N=0,R=!1,b=null,F=null,ie=null,ne=null,J=null,Te.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ie,disable:qe,bindFramebuffer:nt,drawBuffers:$e,useProgram:De,setBlending:D,setMaterial:Ae,setFlipSided:A,setCullFace:z,setLineWidth:k,setPolygonOffset:Q,setScissorTest:X,activeTexture:E,bindTexture:w,unbindTexture:K,compressedTexImage2D:le,compressedTexImage3D:ve,texImage2D:B,texImage3D:j,updateUBOMapping:ue,uniformBlockBinding:U,texStorage2D:H,texStorage3D:V,texSubImage2D:xe,texSubImage3D:We,compressedTexSubImage2D:Ne,compressedTexSubImage3D:S,scissor:te,viewport:Y,reset:Z}}function U_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,w){return d?new OffscreenCanvas(E,w):Or("canvas")}function y(E,w,K){let le=1,ve=X(E);if((ve.width>K||ve.height>K)&&(le=K/Math.max(ve.width,ve.height)),le<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let xe=Math.floor(le*ve.width),We=Math.floor(le*ve.height);h===void 0&&(h=m(xe,We));let Ne=w?m(xe,We):h;return Ne.width=xe,Ne.height=We,Ne.getContext("2d").drawImage(E,0,0,xe,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+xe+"x"+We+")."),Ne}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(E,w,K,le,ve=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let xe=w;if(w===n.RED&&(K===n.FLOAT&&(xe=n.R32F),K===n.HALF_FLOAT&&(xe=n.R16F),K===n.UNSIGNED_BYTE&&(xe=n.R8)),w===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(xe=n.R8UI),K===n.UNSIGNED_SHORT&&(xe=n.R16UI),K===n.UNSIGNED_INT&&(xe=n.R32UI),K===n.BYTE&&(xe=n.R8I),K===n.SHORT&&(xe=n.R16I),K===n.INT&&(xe=n.R32I)),w===n.RG&&(K===n.FLOAT&&(xe=n.RG32F),K===n.HALF_FLOAT&&(xe=n.RG16F),K===n.UNSIGNED_BYTE&&(xe=n.RG8)),w===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(xe=n.RG8UI),K===n.UNSIGNED_SHORT&&(xe=n.RG16UI),K===n.UNSIGNED_INT&&(xe=n.RG32UI),K===n.BYTE&&(xe=n.RG8I),K===n.SHORT&&(xe=n.RG16I),K===n.INT&&(xe=n.RG32I)),w===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(xe=n.RGB8UI),K===n.UNSIGNED_SHORT&&(xe=n.RGB16UI),K===n.UNSIGNED_INT&&(xe=n.RGB32UI),K===n.BYTE&&(xe=n.RGB8I),K===n.SHORT&&(xe=n.RGB16I),K===n.INT&&(xe=n.RGB32I)),w===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(xe=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(xe=n.RGBA16UI),K===n.UNSIGNED_INT&&(xe=n.RGBA32UI),K===n.BYTE&&(xe=n.RGBA8I),K===n.SHORT&&(xe=n.RGBA16I),K===n.INT&&(xe=n.RGBA32I)),w===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(xe=n.RGB9_E5),w===n.RGBA){let We=ve?Ro:Pt.getTransfer(le);K===n.FLOAT&&(xe=n.RGBA32F),K===n.HALF_FLOAT&&(xe=n.RGBA16F),K===n.UNSIGNED_BYTE&&(xe=We===kt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(xe=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(xe=n.RGB5_A1)}return(xe===n.R16F||xe===n.R32F||xe===n.RG16F||xe===n.RG32F||xe===n.RGBA16F||xe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function _(E,w){let K;return E?w===null||w===ys||w===Ks?K=n.DEPTH24_STENCIL8:w===Ai?K=n.DEPTH32F_STENCIL8:w===Qr&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ys||w===Ks?K=n.DEPTH_COMPONENT24:w===Ai?K=n.DEPTH_COMPONENT32F:w===Qr&&(K=n.DEPTH_COMPONENT16),K}function P(E,w){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==jn&&E.minFilter!==ri?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function v(E){let w=E.target;w.removeEventListener("dispose",v),N(w),w.isVideoTexture&&f.delete(w)}function C(E){let w=E.target;w.removeEventListener("dispose",C),b(w)}function N(E){let w=i.get(E);if(w.__webglInit===void 0)return;let K=E.source,le=u.get(K);if(le){let ve=le[w.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&R(E),Object.keys(le).length===0&&u.delete(K)}i.remove(E)}function R(E){let w=i.get(E);n.deleteTexture(w.__webglTexture);let K=E.source,le=u.get(K);delete le[w.__cacheKey],o.memory.textures--}function b(E){let w=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let ve=0;ve<w.__webglFramebuffer[le].length;ve++)n.deleteFramebuffer(w.__webglFramebuffer[le][ve]);else n.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)n.deleteFramebuffer(w.__webglFramebuffer[le]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=E.textures;for(let le=0,ve=K.length;le<ve;le++){let xe=i.get(K[le]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(K[le])}i.remove(E)}let F=0;function ie(){F=0}function ne(){let E=F;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),F+=1,E}function J(E){let w=[];return w.push(E.wrapS),w.push(E.wrapT),w.push(E.wrapR||0),w.push(E.magFilter),w.push(E.minFilter),w.push(E.anisotropy),w.push(E.internalFormat),w.push(E.format),w.push(E.type),w.push(E.generateMipmaps),w.push(E.premultiplyAlpha),w.push(E.flipY),w.push(E.unpackAlignment),w.push(E.colorSpace),w.join()}function he(E,w){let K=i.get(E);if(E.isVideoTexture&&k(E),E.isRenderTargetTexture===!1&&E.version>0&&K.__version!==E.version){let le=E.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(K,E,w);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+w)}function re(E,w){let K=i.get(E);if(E.version>0&&K.__version!==E.version){ce(K,E,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+w)}function ge(E,w){let K=i.get(E);if(E.version>0&&K.__version!==E.version){ce(K,E,w);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+w)}function ae(E,w){let K=i.get(E);if(E.version>0&&K.__version!==E.version){we(K,E,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+w)}let fe={[gi]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},Me={[jn]:n.NEAREST,[ju]:n.NEAREST_MIPMAP_NEAREST,[ea]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[Ul]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},Ue={[nd]:n.NEVER,[ld]:n.ALWAYS,[id]:n.LESS,[Wh]:n.LEQUAL,[sd]:n.EQUAL,[ad]:n.GEQUAL,[rd]:n.GREATER,[od]:n.NOTEQUAL};function He(E,w){if(w.type===Ai&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ri||w.magFilter===Ul||w.magFilter===ea||w.magFilter===Ei||w.minFilter===ri||w.minFilter===Ul||w.minFilter===ea||w.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,fe[w.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,fe[w.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,fe[w.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Me[w.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Me[w.minFilter]),w.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ue[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===jn||w.minFilter!==ea&&w.minFilter!==Ei||w.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Te(E,w){let K=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",v));let le=w.source,ve=u.get(le);ve===void 0&&(ve={},u.set(le,ve));let xe=J(w);if(xe!==E.__cacheKey){ve[xe]===void 0&&(ve[xe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ve[xe].usedTimes++;let We=ve[E.__cacheKey];We!==void 0&&(ve[E.__cacheKey].usedTimes--,We.usedTimes===0&&R(w)),E.__cacheKey=xe,E.__webglTexture=ve[xe].texture}return K}function ce(E,w,K){let le=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=n.TEXTURE_3D);let ve=Te(E,w),xe=w.source;t.bindTexture(le,E.__webglTexture,n.TEXTURE0+K);let We=i.get(xe);if(xe.version!==We.__version||ve===!0){t.activeTexture(n.TEXTURE0+K);let Ne=Pt.getPrimaries(Pt.workingColorSpace),S=w.colorSpace===es?null:Pt.getPrimaries(w.colorSpace),H=w.colorSpace===es||Ne===S?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let V=y(w.image,!1,s.maxTextureSize);V=Q(w,V);let B=r.convert(w.format,w.colorSpace),j=r.convert(w.type),te=x(w.internalFormat,B,j,w.colorSpace,w.isVideoTexture);He(le,w);let Y,ue=w.mipmaps,U=w.isVideoTexture!==!0,Z=We.__version===void 0||ve===!0,I=xe.dataReady,$=P(w,V);if(w.isDepthTexture)te=_(w.format===Os,w.type),Z&&(U?t.texStorage2D(n.TEXTURE_2D,1,te,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,te,V.width,V.height,0,B,j,null));else if(w.isDataTexture)if(ue.length>0){U&&Z&&t.texStorage2D(n.TEXTURE_2D,$,te,ue[0].width,ue[0].height);for(let W=0,M=ue.length;W<M;W++)Y=ue[W],U?I&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,Y.width,Y.height,B,j,Y.data):t.texImage2D(n.TEXTURE_2D,W,te,Y.width,Y.height,0,B,j,Y.data);w.generateMipmaps=!1}else U?(Z&&t.texStorage2D(n.TEXTURE_2D,$,te,V.width,V.height),I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,V.width,V.height,B,j,V.data)):t.texImage2D(n.TEXTURE_2D,0,te,V.width,V.height,0,B,j,V.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$,te,ue[0].width,ue[0].height,V.depth);for(let W=0,M=ue.length;W<M;W++)if(Y=ue[W],w.format!==yi)if(B!==null)if(U){if(I)if(w.layerUpdates.size>0){let O=Qh(Y.width,Y.height,w.format,w.type);for(let q of w.layerUpdates){let ee=Y.data.subarray(q*O/Y.data.BYTES_PER_ELEMENT,(q+1)*O/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,q,Y.width,Y.height,1,B,ee)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,Y.width,Y.height,V.depth,B,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,te,Y.width,Y.height,V.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?I&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,Y.width,Y.height,V.depth,B,j,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,W,te,Y.width,Y.height,V.depth,0,B,j,Y.data)}else{U&&Z&&t.texStorage2D(n.TEXTURE_2D,$,te,ue[0].width,ue[0].height);for(let W=0,M=ue.length;W<M;W++)Y=ue[W],w.format!==yi?B!==null?U?I&&t.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,Y.width,Y.height,B,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,W,te,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?I&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,Y.width,Y.height,B,j,Y.data):t.texImage2D(n.TEXTURE_2D,W,te,Y.width,Y.height,0,B,j,Y.data)}else if(w.isDataArrayTexture)if(U){if(Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$,te,V.width,V.height,V.depth),I)if(w.layerUpdates.size>0){let W=Qh(V.width,V.height,w.format,w.type);for(let M of w.layerUpdates){let O=V.data.subarray(M*W/V.data.BYTES_PER_ELEMENT,(M+1)*W/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,M,V.width,V.height,1,B,j,O)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,B,j,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,V.width,V.height,V.depth,0,B,j,V.data);else if(w.isData3DTexture)U?(Z&&t.texStorage3D(n.TEXTURE_3D,$,te,V.width,V.height,V.depth),I&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,B,j,V.data)):t.texImage3D(n.TEXTURE_3D,0,te,V.width,V.height,V.depth,0,B,j,V.data);else if(w.isFramebufferTexture){if(Z)if(U)t.texStorage2D(n.TEXTURE_2D,$,te,V.width,V.height);else{let W=V.width,M=V.height;for(let O=0;O<$;O++)t.texImage2D(n.TEXTURE_2D,O,te,W,M,0,B,j,null),W>>=1,M>>=1}}else if(ue.length>0){if(U&&Z){let W=X(ue[0]);t.texStorage2D(n.TEXTURE_2D,$,te,W.width,W.height)}for(let W=0,M=ue.length;W<M;W++)Y=ue[W],U?I&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,B,j,Y):t.texImage2D(n.TEXTURE_2D,W,te,B,j,Y);w.generateMipmaps=!1}else if(U){if(Z){let W=X(V);t.texStorage2D(n.TEXTURE_2D,$,te,W.width,W.height)}I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,B,j,V)}else t.texImage2D(n.TEXTURE_2D,0,te,B,j,V);g(w)&&p(le),We.__version=xe.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function we(E,w,K){if(w.image.length!==6)return;let le=Te(E,w),ve=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+K);let xe=i.get(ve);if(ve.version!==xe.__version||le===!0){t.activeTexture(n.TEXTURE0+K);let We=Pt.getPrimaries(Pt.workingColorSpace),Ne=w.colorSpace===es?null:Pt.getPrimaries(w.colorSpace),S=w.colorSpace===es||We===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let H=w.isCompressedTexture||w.image[0].isCompressedTexture,V=w.image[0]&&w.image[0].isDataTexture,B=[];for(let M=0;M<6;M++)!H&&!V?B[M]=y(w.image[M],!0,s.maxCubemapSize):B[M]=V?w.image[M].image:w.image[M],B[M]=Q(w,B[M]);let j=B[0],te=r.convert(w.format,w.colorSpace),Y=r.convert(w.type),ue=x(w.internalFormat,te,Y,w.colorSpace),U=w.isVideoTexture!==!0,Z=xe.__version===void 0||le===!0,I=ve.dataReady,$=P(w,j);He(n.TEXTURE_CUBE_MAP,w);let W;if(H){U&&Z&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$,ue,j.width,j.height);for(let M=0;M<6;M++){W=B[M].mipmaps;for(let O=0;O<W.length;O++){let q=W[O];w.format!==yi?te!==null?U?I&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,O,0,0,q.width,q.height,te,q.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,O,ue,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,O,0,0,q.width,q.height,te,Y,q.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,O,ue,q.width,q.height,0,te,Y,q.data)}}}else{if(W=w.mipmaps,U&&Z){W.length>0&&$++;let M=X(B[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$,ue,M.width,M.height)}for(let M=0;M<6;M++)if(V){U?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,0,0,0,B[M].width,B[M].height,te,Y,B[M].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,0,ue,B[M].width,B[M].height,0,te,Y,B[M].data);for(let O=0;O<W.length;O++){let ee=W[O].image[M].image;U?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,O+1,0,0,ee.width,ee.height,te,Y,ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,O+1,ue,ee.width,ee.height,0,te,Y,ee.data)}}else{U?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,0,0,0,te,Y,B[M]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,0,ue,te,Y,B[M]);for(let O=0;O<W.length;O++){let q=W[O];U?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,O+1,0,0,te,Y,q.image[M]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+M,O+1,ue,te,Y,q.image[M])}}}g(w)&&p(n.TEXTURE_CUBE_MAP),xe.__version=ve.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function Xe(E,w,K,le,ve,xe){let We=r.convert(K.format,K.colorSpace),Ne=r.convert(K.type),S=x(K.internalFormat,We,Ne,K.colorSpace),H=i.get(w),V=i.get(K);if(V.__renderTarget=w,!H.__hasExternalTextures){let B=Math.max(1,w.width>>xe),j=Math.max(1,w.height>>xe);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,xe,S,B,j,w.depth,0,We,Ne,null):t.texImage2D(ve,xe,S,B,j,0,We,Ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),z(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ve,V.__webglTexture,0,A(w)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ve,V.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(E,w,K){if(n.bindRenderbuffer(n.RENDERBUFFER,E),w.depthBuffer){let le=w.depthTexture,ve=le&&le.isDepthTexture?le.type:null,xe=_(w.stencilBuffer,ve),We=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=A(w);z(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,xe,w.width,w.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,xe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,We,n.RENDERBUFFER,E)}else{let le=w.textures;for(let ve=0;ve<le.length;ve++){let xe=le[ve],We=r.convert(xe.format,xe.colorSpace),Ne=r.convert(xe.type),S=x(xe.internalFormat,We,Ne,xe.colorSpace),H=A(w);K&&z(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,S,w.width,w.height):z(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,S,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,S,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(E,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=i.get(w.depthTexture);le.__renderTarget=w,(!le.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),he(w.depthTexture,0);let ve=le.__webglTexture,xe=A(w);if(w.depthTexture.format===Ns)z(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(w.depthTexture.format===Os)z(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,xe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function nt(E){let w=i.get(E),K=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let le=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){let ve=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",ve)};le.addEventListener("dispose",ve),w.__depthDisposeCallback=ve}w.__boundDepthTexture=le}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");qe(w.__webglFramebuffer,E)}else if(K){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=n.createRenderbuffer(),Ie(w.__webglDepthbuffer[le],E,!1);else{let ve=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,xe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ie(w.__webglDepthbuffer,E,!1);else{let le=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(E,w,K){let le=i.get(E);w!==void 0&&Xe(le.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&nt(E)}function De(E){let w=E.texture,K=i.get(E),le=i.get(w);E.addEventListener("dispose",C);let ve=E.textures,xe=E.isWebGLCubeRenderTarget===!0,We=ve.length>1;if(We||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=w.version,o.memory.textures++),xe){K.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[Ne]=[];for(let S=0;S<w.mipmaps.length;S++)K.__webglFramebuffer[Ne][S]=n.createFramebuffer()}else K.__webglFramebuffer[Ne]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ne=0;Ne<w.mipmaps.length;Ne++)K.__webglFramebuffer[Ne]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(We)for(let Ne=0,S=ve.length;Ne<S;Ne++){let H=i.get(ve[Ne]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&z(E)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ne=0;Ne<ve.length;Ne++){let S=ve[Ne];K.__webglColorRenderbuffer[Ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Ne]);let H=r.convert(S.format,S.colorSpace),V=r.convert(S.type),B=x(S.internalFormat,H,V,S.colorSpace,E.isXRRenderTarget===!0),j=A(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,B,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,K.__webglColorRenderbuffer[Ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(K.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),He(n.TEXTURE_CUBE_MAP,w);for(let Ne=0;Ne<6;Ne++)if(w.mipmaps&&w.mipmaps.length>0)for(let S=0;S<w.mipmaps.length;S++)Xe(K.__webglFramebuffer[Ne][S],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,S);else Xe(K.__webglFramebuffer[Ne],E,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);g(w)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Ne=0,S=ve.length;Ne<S;Ne++){let H=ve[Ne],V=i.get(H);t.bindTexture(n.TEXTURE_2D,V.__webglTexture),He(n.TEXTURE_2D,H),Xe(K.__webglFramebuffer,E,H,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,0),g(H)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Ne=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ne=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,le.__webglTexture),He(Ne,w),w.mipmaps&&w.mipmaps.length>0)for(let S=0;S<w.mipmaps.length;S++)Xe(K.__webglFramebuffer[S],E,w,n.COLOR_ATTACHMENT0,Ne,S);else Xe(K.__webglFramebuffer,E,w,n.COLOR_ATTACHMENT0,Ne,0);g(w)&&p(Ne),t.unbindTexture()}E.depthBuffer&&nt(E)}function Se(E){let w=E.textures;for(let K=0,le=w.length;K<le;K++){let ve=w[K];if(g(ve)){let xe=T(E),We=i.get(ve).__webglTexture;t.bindTexture(xe,We),p(xe),t.unbindTexture()}}}let be=[],D=[];function Ae(E){if(E.samples>0){if(z(E)===!1){let w=E.textures,K=E.width,le=E.height,ve=n.COLOR_BUFFER_BIT,xe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=i.get(E),Ne=w.length>1;if(Ne)for(let S=0;S<w.length;S++)t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+S,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+S,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let S=0;S<w.length;S++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),Ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,We.__webglColorRenderbuffer[S]);let H=i.get(w[S]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,K,le,0,0,K,le,ve,n.NEAREST),l===!0&&(be.length=0,D.length=0,be.push(n.COLOR_ATTACHMENT0+S),E.depthBuffer&&E.resolveDepthBuffer===!1&&(be.push(xe),D.push(xe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ne)for(let S=0;S<w.length;S++){t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+S,n.RENDERBUFFER,We.__webglColorRenderbuffer[S]);let H=i.get(w[S]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+S,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let w=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function A(E){return Math.min(s.maxSamples,E.samples)}function z(E){let w=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function k(E){let w=o.render.frame;f.get(E)!==w&&(f.set(E,w),E.update())}function Q(E,w){let K=E.colorSpace,le=E.format,ve=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||K!==ks&&K!==es&&(Pt.getTransfer(K)===kt?(le!==yi||ve!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}function X(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=ie,this.setTexture2D=he,this.setTexture2DArray=re,this.setTexture3D=ge,this.setTextureCube=ae,this.rebindTextures=$e,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=z}function N_(n,e){function t(i,s=es){let r,o=Pt.getTransfer(s);if(i===Ui)return n.UNSIGNED_BYTE;if(i===Fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return n.BYTE;if(i===Fh)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===Nl)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===eo)return n.HALF_FLOAT;if(i===Oh)return n.ALPHA;if(i===kh)return n.RGB;if(i===yi)return n.RGBA;if(i===zh)return n.LUMINANCE;if(i===Vh)return n.LUMINANCE_ALPHA;if(i===Ns)return n.DEPTH_COMPONENT;if(i===Os)return n.DEPTH_STENCIL;if(i===Ol)return n.RED;if(i===kl)return n.RED_INTEGER;if(i===Gh)return n.RG;if(i===zl)return n.RG_INTEGER;if(i===Vl)return n.RGBA_INTEGER;if(i===ta||i===na||i===ia||i===sa)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Hl||i===Wl||i===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ql||i===Yl||i===Zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ql||i===Yl)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jl||i===$l||i===Kl||i===jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$l)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ql)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ec)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ic)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lc)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ra||i===cc||i===hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ra)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hh||i===fc||i===uc||i===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new wn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new oi({vertexShader:F_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends Zi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,m=null,y=new df,g=t.getContextAttributes(),p=null,T=null,x=[],_=[],P=new ze,v=null,C=new gn;C.viewport=new Ot;let N=new gn;N.viewport=new Ot;let R=[C,N],b=new bl,F=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let we=x[ce];return we===void 0&&(we=new Hr,x[ce]=we),we.getTargetRaySpace()},this.getControllerGrip=function(ce){let we=x[ce];return we===void 0&&(we=new Hr,x[ce]=we),we.getGripSpace()},this.getHand=function(ce){let we=x[ce];return we===void 0&&(we=new Hr,x[ce]=we),we.getHandSpace()};function ne(ce){let we=_.indexOf(ce.inputSource);if(we===-1)return;let Xe=x[we];Xe!==void 0&&(Xe.update(ce.inputSource,ce.frame,c||o),Xe.dispatchEvent({type:ce.type,data:ce.inputSource}))}function J(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",he);for(let ce=0;ce<x.length;ce++){let we=_[ce];we!==null&&(_[ce]=null,x[ce].disconnect(we))}F=null,ie=null,y.reset(),e.setRenderTarget(p),d=null,u=null,h=null,s=null,T=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",J),s.addEventListener("inputsourceschange",he),g.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xe=null,Ie=null,qe=null;g.depth&&(qe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Xe=g.stencil?Os:Ns,Ie=g.stencil?Ks:ys);let nt={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:r};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(nt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Li(u.textureWidth,u.textureHeight,{format:yi,type:Ui,depthTexture:new Oo(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Xe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Xe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Li(d.framebufferWidth,d.framebufferHeight,{format:yi,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function he(ce){for(let we=0;we<ce.removed.length;we++){let Xe=ce.removed[we],Ie=_.indexOf(Xe);Ie>=0&&(_[Ie]=null,x[Ie].disconnect(Xe))}for(let we=0;we<ce.added.length;we++){let Xe=ce.added[we],Ie=_.indexOf(Xe);if(Ie===-1){for(let nt=0;nt<x.length;nt++)if(nt>=_.length){_.push(Xe),Ie=nt;break}else if(_[nt]===null){_[nt]=Xe,Ie=nt;break}if(Ie===-1)break}let qe=x[Ie];qe&&qe.connect(Xe)}}let re=new G,ge=new G;function ae(ce,we,Xe){re.setFromMatrixPosition(we.matrixWorld),ge.setFromMatrixPosition(Xe.matrixWorld);let Ie=re.distanceTo(ge),qe=we.projectionMatrix.elements,nt=Xe.projectionMatrix.elements,$e=qe[14]/(qe[10]-1),De=qe[14]/(qe[10]+1),Se=(qe[9]+1)/qe[5],be=(qe[9]-1)/qe[5],D=(qe[8]-1)/qe[0],Ae=(nt[8]+1)/nt[0],A=$e*D,z=$e*Ae,k=Ie/(-D+Ae),Q=k*-D;if(we.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(Q),ce.translateZ(k),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),qe[10]===-1)ce.projectionMatrix.copy(we.projectionMatrix),ce.projectionMatrixInverse.copy(we.projectionMatrixInverse);else{let X=$e+k,E=De+k,w=A-Q,K=z+(Ie-Q),le=Se*De/E*X,ve=be*De/E*X;ce.projectionMatrix.makePerspective(w,K,le,ve,X,E),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function fe(ce,we){we===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(we.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let we=ce.near,Xe=ce.far;y.texture!==null&&(y.depthNear>0&&(we=y.depthNear),y.depthFar>0&&(Xe=y.depthFar)),b.near=N.near=C.near=we,b.far=N.far=C.far=Xe,(F!==b.near||ie!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,ie=b.far),C.layers.mask=ce.layers.mask|2,N.layers.mask=ce.layers.mask|4,b.layers.mask=C.layers.mask|N.layers.mask;let Ie=ce.parent,qe=b.cameras;fe(b,Ie);for(let nt=0;nt<qe.length;nt++)fe(qe[nt],Ie);qe.length===2?ae(b,C,N):b.projectionMatrix.copy(C.projectionMatrix),Me(ce,b,Ie)};function Me(ce,we,Xe){Xe===null?ce.matrix.copy(we.matrixWorld):(ce.matrix.copy(Xe.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(we.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(we.projectionMatrix),ce.projectionMatrixInverse.copy(we.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Br*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ce){l=ce,u!==null&&(u.fixedFoveation=ce),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ce)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let Ue=null;function He(ce,we){if(f=we.getViewerPose(c||o),m=we,f!==null){let Xe=f.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let Ie=!1;Xe.length!==b.cameras.length&&(b.cameras.length=0,Ie=!0);for(let $e=0;$e<Xe.length;$e++){let De=Xe[$e],Se=null;if(d!==null)Se=d.getViewport(De);else{let D=h.getViewSubImage(u,De);Se=D.viewport,$e===0&&(e.setRenderTargetTextures(T,D.colorTexture,u.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(T))}let be=R[$e];be===void 0&&(be=new gn,be.layers.enable($e),be.viewport=new Ot,R[$e]=be),be.matrix.fromArray(De.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(De.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Se.x,Se.y,Se.width,Se.height),$e===0&&(b.matrix.copy(be.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ie===!0&&b.cameras.push(be)}let qe=s.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let $e=h.getDepthInformation(Xe[0]);$e&&$e.isValid&&$e.texture&&y.init(e,$e,s.renderState)}}for(let Xe=0;Xe<x.length;Xe++){let Ie=_[Xe],qe=x[Xe];Ie!==null&&qe!==void 0&&qe.update(Ie,we,c||o)}Ue&&Ue(ce,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),m=null}let Te=new Gd;Te.setAnimationLoop(He),this.setAnimationLoop=function(ce){Ue=ce},this.dispose=function(){}}},tr=new zn,O_=new Ut;function k_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Jh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,T,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===En&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===En&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=e.get(p),x=T.envMap,_=T.envMapRotation;x&&(g.envMap.value=x,tr.copy(_),tr.x*=-1,tr.y*=-1,tr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),g.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(tr)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,T,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let T=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,x){let _=x.program;i.uniformBlockBinding(T,_)}function c(T,x){let _=s[T.id];_===void 0&&(m(T),_=f(T),s[T.id]=_,T.addEventListener("dispose",g));let P=x.program;i.updateUBOMapping(T,P);let v=e.render.frame;r[T.id]!==v&&(u(T),r[T.id]=v)}function f(T){let x=h();T.__bindingPointIndex=x;let _=n.createBuffer(),P=T.__size,v=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,P,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,_),_}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let x=s[T.id],_=T.uniforms,P=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let v=0,C=_.length;v<C;v++){let N=Array.isArray(_[v])?_[v]:[_[v]];for(let R=0,b=N.length;R<b;R++){let F=N[R];if(d(F,v,R,P)===!0){let ie=F.__offset,ne=Array.isArray(F.value)?F.value:[F.value],J=0;for(let he=0;he<ne.length;he++){let re=ne[he],ge=y(re);typeof re=="number"||typeof re=="boolean"?(F.__data[0]=re,n.bufferSubData(n.UNIFORM_BUFFER,ie+J,F.__data)):re.isMatrix3?(F.__data[0]=re.elements[0],F.__data[1]=re.elements[1],F.__data[2]=re.elements[2],F.__data[3]=0,F.__data[4]=re.elements[3],F.__data[5]=re.elements[4],F.__data[6]=re.elements[5],F.__data[7]=0,F.__data[8]=re.elements[6],F.__data[9]=re.elements[7],F.__data[10]=re.elements[8],F.__data[11]=0):(re.toArray(F.__data,J),J+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ie,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,x,_,P){let v=T.value,C=x+"_"+_;if(P[C]===void 0)return typeof v=="number"||typeof v=="boolean"?P[C]=v:P[C]=v.clone(),!0;{let N=P[C];if(typeof v=="number"||typeof v=="boolean"){if(N!==v)return P[C]=v,!0}else if(N.equals(v)===!1)return N.copy(v),!0}return!1}function m(T){let x=T.uniforms,_=0,P=16;for(let C=0,N=x.length;C<N;C++){let R=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,F=R.length;b<F;b++){let ie=R[b],ne=Array.isArray(ie.value)?ie.value:[ie.value];for(let J=0,he=ne.length;J<he;J++){let re=ne[J],ge=y(re),ae=_%P,fe=ae%ge.boundary,Me=ae+fe;_+=fe,Me!==0&&P-Me<ge.storage&&(_+=P-Me),ie.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=_,_+=ge.storage}}}let v=_%P;return v>0&&(_+=P-v),T.__size=_,T.__cache={},this}function y(T){let x={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(x.boundary=4,x.storage=4):T.isVector2?(x.boundary=8,x.storage=8):T.isVector3||T.isColor?(x.boundary=16,x.storage=12):T.isVector4?(x.boundary=16,x.storage=16):T.isMatrix3?(x.boundary=48,x.storage=48):T.isMatrix4?(x.boundary=64,x.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),x}function g(T){let x=T.target;x.removeEventListener("dispose",g);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var vc=class{constructor(e={}){let{canvas:t=cd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,T=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yt,this.toneMapping=Qi,this.toneMappingExposure=1;let _=this,P=!1,v=0,C=0,N=null,R=-1,b=null,F=new Ot,ie=new Ot,ne=null,J=new ct(0),he=0,re=t.width,ge=t.height,ae=1,fe=null,Me=null,Ue=new Ot(0,0,re,ge),He=new Ot(0,0,re,ge),Te=!1,ce=new qr,we=!1,Xe=!1;this.transmissionResolutionScale=1;let Ie=new Ut,qe=new Ut,nt=new G,$e=new Ot,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function be(){return N===null?ae:1}let D=i;function Ae(L,se){return t.getContext(L,se)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",M,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",q,!1),D===null){let se="webgl2";if(D=Ae(se,L),D===null)throw Ae(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let A,z,k,Q,X,E,w,K,le,ve,xe,We,Ne,S,H,V,B,j,te,Y,ue,U,Z,I;function $(){A=new s2(D),A.init(),U=new N_(D,A),z=new Kg(D,A,e,U),k=new D_(D,A),z.reverseDepthBuffer&&u&&k.buffers.depth.setReversed(!0),Q=new a2(D),X=new v_,E=new U_(D,A,k,X,z,U,Q),w=new Qg(_),K=new i2(_),le=new d0(D),Z=new Jg(D,le),ve=new r2(D,le,Q,Z),xe=new c2(D,ve,le,Q),te=new l2(D,z,E),V=new jg(X),We=new y_(_,w,K,A,z,Z,V),Ne=new k_(_,X),S=new b_,H=new C_(A),j=new Zg(_,w,K,k,xe,d,l),B=new I_(_,xe,z),I=new z_(D,Q,z,k),Y=new $g(D,A,Q),ue=new o2(D,A,Q),Q.programs=We.programs,_.capabilities=z,_.extensions=A,_.properties=X,_.renderLists=S,_.shadowMap=B,_.state=k,_.info=Q}$();let W=new pf(_,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=A.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=A.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(L){L!==void 0&&(ae=L,this.setSize(re,ge,!1))},this.getSize=function(L){return L.set(re,ge)},this.setSize=function(L,se,de=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}re=L,ge=se,t.width=Math.floor(L*ae),t.height=Math.floor(se*ae),de===!0&&(t.style.width=L+"px",t.style.height=se+"px"),this.setViewport(0,0,L,se)},this.getDrawingBufferSize=function(L){return L.set(re*ae,ge*ae).floor()},this.setDrawingBufferSize=function(L,se,de){re=L,ge=se,ae=de,t.width=Math.floor(L*de),t.height=Math.floor(se*de),this.setViewport(0,0,L,se)},this.getCurrentViewport=function(L){return L.copy(F)},this.getViewport=function(L){return L.copy(Ue)},this.setViewport=function(L,se,de,me){L.isVector4?Ue.set(L.x,L.y,L.z,L.w):Ue.set(L,se,de,me),k.viewport(F.copy(Ue).multiplyScalar(ae).round())},this.getScissor=function(L){return L.copy(He)},this.setScissor=function(L,se,de,me){L.isVector4?He.set(L.x,L.y,L.z,L.w):He.set(L,se,de,me),k.scissor(ie.copy(He).multiplyScalar(ae).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(L){k.setScissorTest(Te=L)},this.setOpaqueSort=function(L){fe=L},this.setTransparentSort=function(L){Me=L},this.getClearColor=function(L){return L.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(L=!0,se=!0,de=!0){let me=0;if(L){let oe=!1;if(N!==null){let Fe=N.texture.format;oe=Fe===Vl||Fe===zl||Fe===kl}if(oe){let Fe=N.texture.type,Je=Fe===Ui||Fe===ys||Fe===Qr||Fe===Ks||Fe===Fl||Fe===Bl,Ke=j.getClearColor(),Qe=j.getClearAlpha(),ut=Ke.r,dt=Ke.g,ot=Ke.b;Je?(m[0]=ut,m[1]=dt,m[2]=ot,m[3]=Qe,D.clearBufferuiv(D.COLOR,0,m)):(y[0]=ut,y[1]=dt,y[2]=ot,y[3]=Qe,D.clearBufferiv(D.COLOR,0,y))}else me|=D.COLOR_BUFFER_BIT}se&&(me|=D.DEPTH_BUFFER_BIT),de&&(me|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",M,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",q,!1),j.dispose(),S.dispose(),H.dispose(),X.dispose(),w.dispose(),K.dispose(),xe.dispose(),Z.dispose(),I.dispose(),We.dispose(),W.dispose(),W.removeEventListener("sessionstart",at),W.removeEventListener("sessionend",ft),Tt.stop()};function M(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let L=Q.autoReset,se=B.enabled,de=B.autoUpdate,me=B.needsUpdate,oe=B.type;$(),Q.autoReset=L,B.enabled=se,B.autoUpdate=de,B.needsUpdate=me,B.type=oe}function q(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ee(L){let se=L.target;se.removeEventListener("dispose",ee),ye(se)}function ye(L){Ce(L),X.remove(L)}function Ce(L){let se=X.get(L).programs;se!==void 0&&(se.forEach(function(de){We.releaseProgram(de)}),L.isShaderMaterial&&We.releaseShaderCache(L))}this.renderBufferDirect=function(L,se,de,me,oe,Fe){se===null&&(se=De);let Je=oe.isMesh&&oe.matrixWorld.determinant()<0,Ke=Vt(L,se,de,me,oe);k.setMaterial(me,Je);let Qe=de.index,ut=1;if(me.wireframe===!0){if(Qe=ve.getWireframeAttribute(de),Qe===void 0)return;ut=2}let dt=de.drawRange,ot=de.attributes.position,Rt=dt.start*ut,Ft=(dt.start+dt.count)*ut;Fe!==null&&(Rt=Math.max(Rt,Fe.start*ut),Ft=Math.min(Ft,(Fe.start+Fe.count)*ut)),Qe!==null?(Rt=Math.max(Rt,0),Ft=Math.min(Ft,Qe.count)):ot!=null&&(Rt=Math.max(Rt,0),Ft=Math.min(Ft,ot.count));let fn=Ft-Rt;if(fn<0||fn===1/0)return;Z.setup(oe,me,Ke,de,Qe);let on,Dt=Y;if(Qe!==null&&(on=le.get(Qe),Dt=ue,Dt.setIndex(on)),oe.isMesh)me.wireframe===!0?(k.setLineWidth(me.wireframeLinewidth*be()),Dt.setMode(D.LINES)):Dt.setMode(D.TRIANGLES);else if(oe.isLine){let lt=me.linewidth;lt===void 0&&(lt=1),k.setLineWidth(lt*be()),oe.isLineSegments?Dt.setMode(D.LINES):oe.isLineLoop?Dt.setMode(D.LINE_LOOP):Dt.setMode(D.LINE_STRIP)}else oe.isPoints?Dt.setMode(D.POINTS):oe.isSprite&&Dt.setMode(D.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(A.get("WEBGL_multi_draw"))Dt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let lt=oe._multiDrawStarts,Dn=oe._multiDrawCounts,Bt=oe._multiDrawCount,bi=Qe?le.get(Qe).bytesPerElement:1,yr=X.get(me).currentProgram.getUniforms();for(let ni=0;ni<Bt;ni++)yr.setValue(D,"_gl_DrawID",ni),Dt.render(lt[ni]/bi,Dn[ni])}else if(oe.isInstancedMesh)Dt.renderInstances(Rt,fn,oe.count);else if(de.isInstancedBufferGeometry){let lt=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Dn=Math.min(de.instanceCount,lt);Dt.renderInstances(Rt,fn,Dn)}else Dt.render(Rt,fn)};function pe(L,se,de){L.transparent===!0&&L.side===Jt&&L.forceSinglePass===!1?(L.side=En,L.needsUpdate=!0,Pe(L,se,de),L.side=Yi,L.needsUpdate=!0,Pe(L,se,de),L.side=Jt):Pe(L,se,de)}this.compile=function(L,se,de=null){de===null&&(de=L),p=H.get(de),p.init(se),x.push(p),de.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),L!==de&&L.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();let me=new Set;return L.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Fe=oe.material;if(Fe)if(Array.isArray(Fe))for(let Je=0;Je<Fe.length;Je++){let Ke=Fe[Je];pe(Ke,de,oe),me.add(Ke)}else pe(Fe,de,oe),me.add(Fe)}),p=x.pop(),me},this.compileAsync=function(L,se,de=null){let me=this.compile(L,se,de);return new Promise(oe=>{function Fe(){if(me.forEach(function(Je){X.get(Je).currentProgram.isReady()&&me.delete(Je)}),me.size===0){oe(L);return}setTimeout(Fe,10)}A.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Ge=null;function Oe(L){Ge&&Ge(L)}function at(){Tt.stop()}function ft(){Tt.start()}let Tt=new Gd;Tt.setAnimationLoop(Oe),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(L){Ge=L,W.setAnimationLoop(L),L===null?Tt.stop():Tt.start()},W.addEventListener("sessionstart",at),W.addEventListener("sessionend",ft),this.render=function(L,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(se),se=W.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,se,N),p=H.get(L,x.length),p.init(se),x.push(p),qe.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),ce.setFromProjectionMatrix(qe),Xe=this.localClippingEnabled,we=V.init(this.clippingPlanes,Xe),g=S.get(L,T.length),g.init(),T.push(g),W.enabled===!0&&W.isPresenting===!0){let Fe=_.xr.getDepthSensingMesh();Fe!==null&&bt(Fe,se,-1/0,_.sortObjects)}bt(L,se,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(fe,Me),Se=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Se&&j.addToRenderList(g,L),this.info.render.frame++,we===!0&&V.beginShadows();let de=p.state.shadowsArray;B.render(de,L,se),we===!0&&V.endShadows(),this.info.autoReset===!0&&this.info.reset();let me=g.opaque,oe=g.transmissive;if(p.setupLights(),se.isArrayCamera){let Fe=se.cameras;if(oe.length>0)for(let Je=0,Ke=Fe.length;Je<Ke;Je++){let Qe=Fe[Je];tt(me,oe,L,Qe)}Se&&j.render(L);for(let Je=0,Ke=Fe.length;Je<Ke;Je++){let Qe=Fe[Je];hn(g,L,Qe,Qe.viewport)}}else oe.length>0&&tt(me,oe,L,se),Se&&j.render(L),hn(g,L,se);N!==null&&C===0&&(E.updateMultisampleRenderTarget(N),E.updateRenderTargetMipmap(N)),L.isScene===!0&&L.onAfterRender(_,L,se),Z.resetDefaultState(),R=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],we===!0&&V.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function bt(L,se,de,me){if(L.visible===!1)return;if(L.layers.test(se.layers)){if(L.isGroup)de=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(se);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ce.intersectsSprite(L)){me&&$e.setFromMatrixPosition(L.matrixWorld).applyMatrix4(qe);let Je=xe.update(L),Ke=L.material;Ke.visible&&g.push(L,Je,Ke,de,$e.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ce.intersectsObject(L))){let Je=xe.update(L),Ke=L.material;if(me&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),$e.copy(L.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),$e.copy(Je.boundingSphere.center)),$e.applyMatrix4(L.matrixWorld).applyMatrix4(qe)),Array.isArray(Ke)){let Qe=Je.groups;for(let ut=0,dt=Qe.length;ut<dt;ut++){let ot=Qe[ut],Rt=Ke[ot.materialIndex];Rt&&Rt.visible&&g.push(L,Je,Rt,de,$e.z,ot)}}else Ke.visible&&g.push(L,Je,Ke,de,$e.z,null)}}let Fe=L.children;for(let Je=0,Ke=Fe.length;Je<Ke;Je++)bt(Fe[Je],se,de,me)}function hn(L,se,de,me){let oe=L.opaque,Fe=L.transmissive,Je=L.transparent;p.setupLightsView(de),we===!0&&V.setGlobalState(_.clippingPlanes,de),me&&k.viewport(F.copy(me)),oe.length>0&&Re(oe,se,de),Fe.length>0&&Re(Fe,se,de),Je.length>0&&Re(Je,se,de),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function tt(L,se,de,me){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[me.id]===void 0&&(p.state.transmissionRenderTarget[me.id]=new Li(1,1,{generateMipmaps:!0,type:A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float")?eo:Ui,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let Fe=p.state.transmissionRenderTarget[me.id],Je=me.viewport||F;Fe.setSize(Je.z*_.transmissionResolutionScale,Je.w*_.transmissionResolutionScale);let Ke=_.getRenderTarget();_.setRenderTarget(Fe),_.getClearColor(J),he=_.getClearAlpha(),he<1&&_.setClearColor(16777215,.5),_.clear(),Se&&j.render(de);let Qe=_.toneMapping;_.toneMapping=Qi;let ut=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),p.setupLightsView(me),we===!0&&V.setGlobalState(_.clippingPlanes,me),Re(L,de,me),E.updateMultisampleRenderTarget(Fe),E.updateRenderTargetMipmap(Fe),A.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let ot=0,Rt=se.length;ot<Rt;ot++){let Ft=se[ot],fn=Ft.object,on=Ft.geometry,Dt=Ft.material,lt=Ft.group;if(Dt.side===Jt&&fn.layers.test(me.layers)){let Dn=Dt.side;Dt.side=En,Dt.needsUpdate=!0,it(fn,de,me,on,Dt,lt),Dt.side=Dn,Dt.needsUpdate=!0,dt=!0}}dt===!0&&(E.updateMultisampleRenderTarget(Fe),E.updateRenderTargetMipmap(Fe))}_.setRenderTarget(Ke),_.setClearColor(J,he),ut!==void 0&&(me.viewport=ut),_.toneMapping=Qe}function Re(L,se,de){let me=se.isScene===!0?se.overrideMaterial:null;for(let oe=0,Fe=L.length;oe<Fe;oe++){let Je=L[oe],Ke=Je.object,Qe=Je.geometry,ut=me===null?Je.material:me,dt=Je.group;Ke.layers.test(de.layers)&&it(Ke,se,de,Qe,ut,dt)}}function it(L,se,de,me,oe,Fe){L.onBeforeRender(_,se,de,me,oe,Fe),L.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),oe.onBeforeRender(_,se,de,me,L,Fe),oe.transparent===!0&&oe.side===Jt&&oe.forceSinglePass===!1?(oe.side=En,oe.needsUpdate=!0,_.renderBufferDirect(de,se,me,oe,L,Fe),oe.side=Yi,oe.needsUpdate=!0,_.renderBufferDirect(de,se,me,oe,L,Fe),oe.side=Jt):_.renderBufferDirect(de,se,me,oe,L,Fe),L.onAfterRender(_,se,de,me,oe,Fe)}function Pe(L,se,de){se.isScene!==!0&&(se=De);let me=X.get(L),oe=p.state.lights,Fe=p.state.shadowsArray,Je=oe.state.version,Ke=We.getParameters(L,oe.state,Fe,se,de),Qe=We.getProgramCacheKey(Ke),ut=me.programs;me.environment=L.isMeshStandardMaterial?se.environment:null,me.fog=se.fog,me.envMap=(L.isMeshStandardMaterial?K:w).get(L.envMap||me.environment),me.envMapRotation=me.environment!==null&&L.envMap===null?se.environmentRotation:L.envMapRotation,ut===void 0&&(L.addEventListener("dispose",ee),ut=new Map,me.programs=ut);let dt=ut.get(Qe);if(dt!==void 0){if(me.currentProgram===dt&&me.lightsStateVersion===Je)return je(L,Ke),dt}else Ke.uniforms=We.getUniforms(L),L.onBeforeCompile(Ke,_),dt=We.acquireProgram(Ke,Qe),ut.set(Qe,dt),me.uniforms=Ke.uniforms;let ot=me.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ot.clippingPlanes=V.uniform),je(L,Ke),me.needsLights=Ee(L),me.lightsStateVersion=Je,me.needsLights&&(ot.ambientLightColor.value=oe.state.ambient,ot.lightProbe.value=oe.state.probe,ot.directionalLights.value=oe.state.directional,ot.directionalLightShadows.value=oe.state.directionalShadow,ot.spotLights.value=oe.state.spot,ot.spotLightShadows.value=oe.state.spotShadow,ot.rectAreaLights.value=oe.state.rectArea,ot.ltc_1.value=oe.state.rectAreaLTC1,ot.ltc_2.value=oe.state.rectAreaLTC2,ot.pointLights.value=oe.state.point,ot.pointLightShadows.value=oe.state.pointShadow,ot.hemisphereLights.value=oe.state.hemi,ot.directionalShadowMap.value=oe.state.directionalShadowMap,ot.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,ot.spotShadowMap.value=oe.state.spotShadowMap,ot.spotLightMatrix.value=oe.state.spotLightMatrix,ot.spotLightMap.value=oe.state.spotLightMap,ot.pointShadowMap.value=oe.state.pointShadowMap,ot.pointShadowMatrix.value=oe.state.pointShadowMatrix),me.currentProgram=dt,me.uniformsList=null,dt}function ke(L){if(L.uniformsList===null){let se=L.currentProgram.getUniforms();L.uniformsList=io.seqWithValue(se.seq,L.uniforms)}return L.uniformsList}function je(L,se){let de=X.get(L);de.outputColorSpace=se.outputColorSpace,de.batching=se.batching,de.batchingColor=se.batchingColor,de.instancing=se.instancing,de.instancingColor=se.instancingColor,de.instancingMorph=se.instancingMorph,de.skinning=se.skinning,de.morphTargets=se.morphTargets,de.morphNormals=se.morphNormals,de.morphColors=se.morphColors,de.morphTargetsCount=se.morphTargetsCount,de.numClippingPlanes=se.numClippingPlanes,de.numIntersection=se.numClipIntersection,de.vertexAlphas=se.vertexAlphas,de.vertexTangents=se.vertexTangents,de.toneMapping=se.toneMapping}function Vt(L,se,de,me,oe){se.isScene!==!0&&(se=De),E.resetTextureUnits();let Fe=se.fog,Je=me.isMeshStandardMaterial?se.environment:null,Ke=N===null?_.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ks,Qe=(me.isMeshStandardMaterial?K:w).get(me.envMap||Je),ut=me.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,dt=!!de.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),ot=!!de.morphAttributes.position,Rt=!!de.morphAttributes.normal,Ft=!!de.morphAttributes.color,fn=Qi;me.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(fn=_.toneMapping);let on=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Dt=on!==void 0?on.length:0,lt=X.get(me),Dn=p.state.lights;if(we===!0&&(Xe===!0||L!==b)){let Xn=L===b&&me.id===R;V.setState(me,L,Xn)}let Bt=!1;me.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==Dn.state.version||lt.outputColorSpace!==Ke||oe.isBatchedMesh&&lt.batching===!1||!oe.isBatchedMesh&&lt.batching===!0||oe.isBatchedMesh&&lt.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&lt.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&lt.instancing===!1||!oe.isInstancedMesh&&lt.instancing===!0||oe.isSkinnedMesh&&lt.skinning===!1||!oe.isSkinnedMesh&&lt.skinning===!0||oe.isInstancedMesh&&lt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&lt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&lt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&lt.instancingMorph===!1&&oe.morphTexture!==null||lt.envMap!==Qe||me.fog===!0&&lt.fog!==Fe||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==V.numPlanes||lt.numIntersection!==V.numIntersection)||lt.vertexAlphas!==ut||lt.vertexTangents!==dt||lt.morphTargets!==ot||lt.morphNormals!==Rt||lt.morphColors!==Ft||lt.toneMapping!==fn||lt.morphTargetsCount!==Dt)&&(Bt=!0):(Bt=!0,lt.__version=me.version);let bi=lt.currentProgram;Bt===!0&&(bi=Pe(me,se,oe));let yr=!1,ni=!1,go=!1,Kt=bi.getUniforms(),ui=lt.uniforms;if(k.useProgram(bi.program)&&(yr=!0,ni=!0,go=!0),me.id!==R&&(R=me.id,ni=!0),yr||b!==L){k.buffers.depth.getReversed()?(Ie.copy(L.projectionMatrix),fd(Ie),ud(Ie),Kt.setValue(D,"projectionMatrix",Ie)):Kt.setValue(D,"projectionMatrix",L.projectionMatrix),Kt.setValue(D,"viewMatrix",L.matrixWorldInverse);let Kn=Kt.map.cameraPosition;Kn!==void 0&&Kn.setValue(D,nt.setFromMatrixPosition(L.matrixWorld)),z.logarithmicDepthBuffer&&Kt.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&Kt.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,ni=!0,go=!0)}if(oe.isSkinnedMesh){Kt.setOptional(D,oe,"bindMatrix"),Kt.setOptional(D,oe,"bindMatrixInverse");let Xn=oe.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),Kt.setValue(D,"boneTexture",Xn.boneTexture,E))}oe.isBatchedMesh&&(Kt.setOptional(D,oe,"batchingTexture"),Kt.setValue(D,"batchingTexture",oe._matricesTexture,E),Kt.setOptional(D,oe,"batchingIdTexture"),Kt.setValue(D,"batchingIdTexture",oe._indirectTexture,E),Kt.setOptional(D,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Kt.setValue(D,"batchingColorTexture",oe._colorsTexture,E));let di=de.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&te.update(oe,de,bi),(ni||lt.receiveShadow!==oe.receiveShadow)&&(lt.receiveShadow=oe.receiveShadow,Kt.setValue(D,"receiveShadow",oe.receiveShadow)),me.isMeshGouraudMaterial&&me.envMap!==null&&(ui.envMap.value=Qe,ui.flipEnvMap.value=Qe.isCubeTexture&&Qe.isRenderTargetTexture===!1?-1:1),me.isMeshStandardMaterial&&me.envMap===null&&se.environment!==null&&(ui.envMapIntensity.value=se.environmentIntensity),ni&&(Kt.setValue(D,"toneMappingExposure",_.toneMappingExposure),lt.needsLights&&Wt(ui,go),Fe&&me.fog===!0&&Ne.refreshFogUniforms(ui,Fe),Ne.refreshMaterialUniforms(ui,me,ae,ge,p.state.transmissionRenderTarget[L.id]),io.upload(D,ke(lt),ui,E)),me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(io.upload(D,ke(lt),ui,E),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&Kt.setValue(D,"center",oe.center),Kt.setValue(D,"modelViewMatrix",oe.modelViewMatrix),Kt.setValue(D,"normalMatrix",oe.normalMatrix),Kt.setValue(D,"modelMatrix",oe.matrixWorld),me.isShaderMaterial||me.isRawShaderMaterial){let Xn=me.uniformsGroups;for(let Kn=0,Wc=Xn.length;Kn<Wc;Kn++){let Rs=Xn[Kn];I.update(Rs,bi),I.bind(Rs,bi)}}return bi}function Wt(L,se){L.ambientLightColor.needsUpdate=se,L.lightProbe.needsUpdate=se,L.directionalLights.needsUpdate=se,L.directionalLightShadows.needsUpdate=se,L.pointLights.needsUpdate=se,L.pointLightShadows.needsUpdate=se,L.spotLights.needsUpdate=se,L.spotLightShadows.needsUpdate=se,L.rectAreaLights.needsUpdate=se,L.hemisphereLights.needsUpdate=se}function Ee(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(L,se,de){X.get(L.texture).__webglTexture=se,X.get(L.depthTexture).__webglTexture=de;let me=X.get(L);me.__hasExternalTextures=!0,me.__autoAllocateDepthBuffer=de===void 0,me.__autoAllocateDepthBuffer||A.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),me.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,se){let de=X.get(L);de.__webglFramebuffer=se,de.__useDefaultFramebuffer=se===void 0};let Lt=D.createFramebuffer();this.setRenderTarget=function(L,se=0,de=0){N=L,v=se,C=de;let me=!0,oe=null,Fe=!1,Je=!1;if(L){let Qe=X.get(L);if(Qe.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(D.FRAMEBUFFER,null),me=!1;else if(Qe.__webglFramebuffer===void 0)E.setupRenderTarget(L);else if(Qe.__hasExternalTextures)E.rebindTextures(L,X.get(L.texture).__webglTexture,X.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ot=L.depthTexture;if(Qe.__boundDepthTexture!==ot){if(ot!==null&&X.has(ot)&&(L.width!==ot.image.width||L.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(L)}}let ut=L.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Je=!0);let dt=X.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(dt[se])?oe=dt[se][de]:oe=dt[se],Fe=!0):L.samples>0&&E.useMultisampledRTT(L)===!1?oe=X.get(L).__webglMultisampledFramebuffer:Array.isArray(dt)?oe=dt[de]:oe=dt,F.copy(L.viewport),ie.copy(L.scissor),ne=L.scissorTest}else F.copy(Ue).multiplyScalar(ae).floor(),ie.copy(He).multiplyScalar(ae).floor(),ne=Te;if(de!==0&&(oe=Lt),k.bindFramebuffer(D.FRAMEBUFFER,oe)&&me&&k.drawBuffers(L,oe),k.viewport(F),k.scissor(ie),k.setScissorTest(ne),Fe){let Qe=X.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+se,Qe.__webglTexture,de)}else if(Je){let Qe=X.get(L.texture),ut=se;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,de,ut)}else if(L!==null&&de!==0){let Qe=X.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,de)}R=-1},this.readRenderTargetPixels=function(L,se,de,me,oe,Fe,Je){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=X.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Je!==void 0&&(Ke=Ke[Je]),Ke){k.bindFramebuffer(D.FRAMEBUFFER,Ke);try{let Qe=L.texture,ut=Qe.format,dt=Qe.type;if(!z.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!z.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=L.width-me&&de>=0&&de<=L.height-oe&&D.readPixels(se,de,me,oe,U.convert(ut),U.convert(dt),Fe)}finally{let Qe=N!==null?X.get(N).__webglFramebuffer:null;k.bindFramebuffer(D.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(L,se,de,me,oe,Fe,Je){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=X.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Je!==void 0&&(Ke=Ke[Je]),Ke){let Qe=L.texture,ut=Qe.format,dt=Qe.type;if(!z.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!z.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=L.width-me&&de>=0&&de<=L.height-oe){k.bindFramebuffer(D.FRAMEBUFFER,Ke);let ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.bufferData(D.PIXEL_PACK_BUFFER,Fe.byteLength,D.STREAM_READ),D.readPixels(se,de,me,oe,U.convert(ut),U.convert(dt),0);let Rt=N!==null?X.get(N).__webglFramebuffer:null;k.bindFramebuffer(D.FRAMEBUFFER,Rt);let Ft=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await hd(D,Ft,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Fe),D.deleteBuffer(ot),D.deleteSync(Ft),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,se=null,de=0){L.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,L=arguments[1]);let me=Math.pow(2,-de),oe=Math.floor(L.image.width*me),Fe=Math.floor(L.image.height*me),Je=se!==null?se.x:0,Ke=se!==null?se.y:0;E.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,de,0,0,Je,Ke,oe,Fe),k.unbindTexture()};let Xt=D.createFramebuffer(),mn=D.createFramebuffer();this.copyTextureToTexture=function(L,se,de=null,me=null,oe=0,Fe=null){L.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),me=arguments[0]||null,L=arguments[1],se=arguments[2],Fe=arguments[3]||0,de=null),Fe===null&&(oe!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=oe,oe=0):Fe=0);let Je,Ke,Qe,ut,dt,ot,Rt,Ft,fn,on=L.isCompressedTexture?L.mipmaps[Fe]:L.image;if(de!==null)Je=de.max.x-de.min.x,Ke=de.max.y-de.min.y,Qe=de.isBox3?de.max.z-de.min.z:1,ut=de.min.x,dt=de.min.y,ot=de.isBox3?de.min.z:0;else{let di=Math.pow(2,-oe);Je=Math.floor(on.width*di),Ke=Math.floor(on.height*di),L.isDataArrayTexture?Qe=on.depth:L.isData3DTexture?Qe=Math.floor(on.depth*di):Qe=1,ut=0,dt=0,ot=0}me!==null?(Rt=me.x,Ft=me.y,fn=me.z):(Rt=0,Ft=0,fn=0);let Dt=U.convert(se.format),lt=U.convert(se.type),Dn;se.isData3DTexture?(E.setTexture3D(se,0),Dn=D.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(E.setTexture2DArray(se,0),Dn=D.TEXTURE_2D_ARRAY):(E.setTexture2D(se,0),Dn=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,se.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,se.unpackAlignment);let Bt=D.getParameter(D.UNPACK_ROW_LENGTH),bi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),yr=D.getParameter(D.UNPACK_SKIP_PIXELS),ni=D.getParameter(D.UNPACK_SKIP_ROWS),go=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,on.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,on.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ut),D.pixelStorei(D.UNPACK_SKIP_ROWS,dt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ot);let Kt=L.isDataArrayTexture||L.isData3DTexture,ui=se.isDataArrayTexture||se.isData3DTexture;if(L.isDepthTexture){let di=X.get(L),Xn=X.get(se),Kn=X.get(di.__renderTarget),Wc=X.get(Xn.__renderTarget);k.bindFramebuffer(D.READ_FRAMEBUFFER,Kn.__webglFramebuffer),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wc.__webglFramebuffer);for(let Rs=0;Rs<Qe;Rs++)Kt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,X.get(L).__webglTexture,oe,ot+Rs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,X.get(se).__webglTexture,Fe,fn+Rs)),D.blitFramebuffer(ut,dt,Je,Ke,Rt,Ft,Je,Ke,D.DEPTH_BUFFER_BIT,D.NEAREST);k.bindFramebuffer(D.READ_FRAMEBUFFER,null),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(oe!==0||L.isRenderTargetTexture||X.has(L)){let di=X.get(L),Xn=X.get(se);k.bindFramebuffer(D.READ_FRAMEBUFFER,Xt),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,mn);for(let Kn=0;Kn<Qe;Kn++)Kt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,di.__webglTexture,oe,ot+Kn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,di.__webglTexture,oe),ui?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xn.__webglTexture,Fe,fn+Kn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xn.__webglTexture,Fe),oe!==0?D.blitFramebuffer(ut,dt,Je,Ke,Rt,Ft,Je,Ke,D.COLOR_BUFFER_BIT,D.NEAREST):ui?D.copyTexSubImage3D(Dn,Fe,Rt,Ft,fn+Kn,ut,dt,Je,Ke):D.copyTexSubImage2D(Dn,Fe,Rt,Ft,ut,dt,Je,Ke);k.bindFramebuffer(D.READ_FRAMEBUFFER,null),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ui?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(Dn,Fe,Rt,Ft,fn,Je,Ke,Qe,Dt,lt,on.data):se.isCompressedArrayTexture?D.compressedTexSubImage3D(Dn,Fe,Rt,Ft,fn,Je,Ke,Qe,Dt,on.data):D.texSubImage3D(Dn,Fe,Rt,Ft,fn,Je,Ke,Qe,Dt,lt,on):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Fe,Rt,Ft,Je,Ke,Dt,lt,on.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Fe,Rt,Ft,on.width,on.height,Dt,on.data):D.texSubImage2D(D.TEXTURE_2D,Fe,Rt,Ft,Je,Ke,Dt,lt,on);D.pixelStorei(D.UNPACK_ROW_LENGTH,Bt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,yr),D.pixelStorei(D.UNPACK_SKIP_ROWS,ni),D.pixelStorei(D.UNPACK_SKIP_IMAGES,go),Fe===0&&se.generateMipmaps&&D.generateMipmap(Dn),k.unbindTexture()},this.copyTextureToTexture3D=function(L,se,de=null,me=null,oe=0){return L.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,me=arguments[1]||null,L=arguments[2],se=arguments[3],oe=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,se,de,me,oe)},this.initRenderTarget=function(L){X.get(L).__webglFramebuffer===void 0&&E.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?E.setTextureCube(L,0):L.isData3DTexture?E.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?E.setTexture2DArray(L,0):E.setTexture2D(L,0),k.unbindTexture()},this.resetState=function(){v=0,C=0,N=null,k.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};function Qn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new xn,c=0;for(let f=0;f<n.length;++f){let h=n[f],u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(t){let f=0,h=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+f);f+=n[u].attributes.position.count}l.setIndex(h)}for(let f in r){let h=Yd(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(let f in o){let h=o[f][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){let d=[];for(let y=0;y<o[f].length;++y)d.push(o[f][y][u]);let m=Yd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}return l}function Yd(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let o=new e(r),a=new Tn(o,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let h=l/t;for(let u=0,d=f.count;u<d;u++)for(let m=0;m<t;m++){let y=f.getComponent(u,m);a.setComponent(u+h,m,y)}}else o.set(f.array,l);l+=f.count*t}return s!==void 0&&(a.gpuType=s),a}var G_={attic:"streets-fcc87f0e9672/attic.webp",attic3:"streets-fcc87f0e9672/attic3.webp",main:"streets-fcc87f0e9672/main.webp",pediment:"streets-fcc87f0e9672/pediment.webp",pink:"streets-fcc87f0e9672/pink.webp",rose:"streets-fcc87f0e9672/rose.webp",sign:"streets-fcc87f0e9672/sign.webp",terrace:"streets-fcc87f0e9672/terrace.webp",wing:"streets-fcc87f0e9672/wing.webp",bank:"streets-fcc87f0e9672/bank.webp",gum:"streets-fcc87f0e9672/gum.webp",gumdoor:"streets-fcc87f0e9672/gumdoor.webp",hotel:"streets-fcc87f0e9672/hotel.webp",k16:"streets-fcc87f0e9672/k16.webp",k18:"streets-fcc87f0e9672/k18.webp",k20:"streets-fcc87f0e9672/k20.webp",k22:"streets-fcc87f0e9672/k22.webp",k22gate:"streets-fcc87f0e9672/k22gate.webp",k24:"streets-fcc87f0e9672/k24.webp",k24gate:"streets-fcc87f0e9672/k24gate.webp",k25:"streets-fcc87f0e9672/k25.webp",k25side:"streets-fcc87f0e9672/k25side.webp",k26:"streets-fcc87f0e9672/k26.webp",k27:"streets-fcc87f0e9672/k27.webp",k28:"streets-fcc87f0e9672/k28.webp",k28bevel:"streets-fcc87f0e9672/k28bevel.webp",k28long:"streets-fcc87f0e9672/k28long.webp",k29:"streets-fcc87f0e9672/k29.webp",k31:"streets-fcc87f0e9672/k31.webp",k31door:"streets-fcc87f0e9672/k31door.webp",k31wing:"streets-fcc87f0e9672/k31wing.webp",k35:"streets-fcc87f0e9672/k35.webp",l2:"streets-fcc87f0e9672/l2.webp",l2door:"streets-fcc87f0e9672/l2door.webp",l35:"streets-fcc87f0e9672/l35.webp",l468:"streets-fcc87f0e9672/l468.webp",l9:"streets-fcc87f0e9672/l9.webp",p22:"streets-fcc87f0e9672/p22.webp",p22end:"streets-fcc87f0e9672/p22end.webp",p23:"streets-fcc87f0e9672/p23.webp",p23end:"streets-fcc87f0e9672/p23end.webp"},Le=n=>document.getElementById(n),ss=Le("game"),Mi=new vc({canvas:ss,antialias:!0}),$t=new zs,et=new gn(68,1,.155,495);Mi.setPixelRatio(Math.min(1.25,devicePixelRatio,Math.sqrt(11e5/(innerWidth*innerHeight))));$t.fog=new Bo(16773080,.00242);function H_(){let n=1621;function e(){return n=n*16807%2147483647,n/2147483647}let t=512,i=new Uint8Array(t*t*4),s=o=>o*o*(3-2*o);for(let o=0;o<2;o++){let a=new Float32Array(t*t);for(let l=0;l<6;l++){let c=7<<l,f=Float32Array.from({length:c*c},e),h=.47*Math.pow(.55,l);for(let u=0;u<t;u++){let d=u*c/t,m=Math.floor(d),y=s(d-m),g=m*c,p=(m+1)%c*c;for(let T=0;T<t;T++){let x=T*c/t,_=Math.floor(x),P=s(x-_),v=(_+1)%c;a[u*t+T]+=h*((1-y)*(f[g+_]*(1-P)+f[g+v]*P)+y*(f[p+_]*(1-P)+f[p+v]*P))}}}for(let l=0;l<t*t;l++)i[4*l+o]=Math.min(255,a[l]*250),i[4*l+3]=255}let r=new Wr(i,t,t);return r.wrapS=r.wrapT=gi,r.generateMipmaps=!0,r.minFilter=Ei,r.magFilter=ri,r.needsUpdate=!0,r}var Ms=new pt(new yn(460,24,24),new oi({uniforms:{dusk:{value:0},seconds:{value:0},cloudNoise:{value:H_()}},side:En,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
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
 }`}));$t.add(Ms);var gf=43;function gt(){return gf=gf*16807%2147483647,gf/2147483647}var fa=new Map,op=[],pr=new $r(1,0),ap=new Ct(.84,1,1,6),Ec=new yn(1,9,6),po=new G(0,1,0),Bc=[],Pi=new ms,Ef=new Ht({vertexColors:!0,emissive:16777215,emissiveIntensity:0});function nn(n,e,t,i,s,r=0,o=0,a=0){n.rotateX(r),n.rotateY(o),n.rotateZ(a),n.translate(t,i,-s);let l=new ct(e),c=n.attributes.normal,f=[];for(let u=0;u<c.count;u++){let d=1;f.push(l.r*d,l.g*d,l.b*d)}let h=new Float32Array(f.length);if(["#ffec93","#ffedae","#d4a46e"].includes(e))for(let u=0;u<h.length;u+=3)h[u]=1,h[u+1]=.56,h[u+2]=.21;n.setAttribute("glow",new wt(h,3)),n.setAttribute("color",new wt(f,3)),Bc.push(n)}function _e(n,e,t,i,s,r,o,a=0){nn(Pi.clone().scale(i,s,r),o,n,e,t,0,0,a)}function ki(n,e,t,i,s,r,o,a=0){n.colorSpace=Yt,n.anisotropy=Math.min(8,Mi.capabilities.getMaxAnisotropy());let l=new pt(new Zt(s,r),new Ht({map:n,side:Jt}));return l.position.set(e,t,-i),l.rotation.set(o,a,0),l.receiveShadow=!0,$t.add(l),l}function Ss(n){let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d");t.fillStyle=n?"#908779":"#5d534b",t.fillRect(0,0,1024,1024);let i=n?9:27,s=n?9:18,r=1024/s,o=1024/i;for(let c=0;c<i;c++)for(let f=-1;f<s;f++){let h=(f+c%2*.5)*r,u=c*o,d=(n?153:116)+gt()*(n?29:47);t.save(),t.translate(h+r/2,u+o/2),t.rotate((gt()-.5)*.042);let m=gt()*10;if(t.fillStyle="rgb("+(d+m)+","+(d-4)+","+(d-m-7)+")",t.beginPath(),t.roundRect(-r/2+.75,-o/2+.9,r-1.5,o-1.8,[1+gt()*5,2+gt()*2,1+gt()*3,1+gt()*4]),t.fill(),t.strokeStyle="#28252666",t.lineWidth=1,t.stroke(),t.fillStyle="#fff4d950",t.fillRect(-r/2+4,-o/2+1.8,r-8,1.4),gt()<.15&&(t.fillStyle="#59493591",t.beginPath(),t.moveTo(r/2-11,o/2),t.lineTo(r/2-6,o/2-6),t.lineTo(r/2,o/2-10),t.lineTo(r/2,o/2),t.fill()),gt()<.039){t.beginPath(),t.moveTo(-r/2,o*.12);for(let y=1;y<=7;y++)t.lineTo((y/7-.5)*r,(gt()-.6)*o*.45);t.lineWidth=1.1,t.strokeStyle="#4b403acc",t.stroke()}t.restore()}let a=t.getImageData(0,0,1024,1024);for(let c=0;c<a.data.length;c+=4){let f=gt()*28-14+Math.sin(c/4%1024*.04)*3;for(let h=0;h<3;h++)a.data[c+h]+=f}t.putImageData(a,0,0);let l=new Un(e);return l.wrapS=l.wrapT=gi,l.repeat.set(2,70),l}function W_(n){n.material.onBeforeCompile=e=>{e.vertexShader=`varying vec3 paving;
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
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.041,.03),smoothstep(.68,.94,patina(p*1.43)+patina(p*23.)*.13)*.42);`)}}W_(ki(Ss(!1),0,0,48,7,263,-Math.PI/2));var X_=Ss(!0),ht="#283437",ur="#fff2d4";function lp(n,e,t,i,s,r=.008,o=0){let a=document.createElement("canvas");a.width=512,a.height=512;let l=a.getContext("2d");s(l);let c=ki(new Un(a),n,r,e,t,i,-Math.PI/2);return c.rotateZ(o),Object.assign(c.material,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),c}function q_(n){function e(t,i,s,r,o){let a=[[t,i]];for(let l=0;l<r;l++)s+=(gt()-.5)*.92,t+=Math.cos(s)*(8+gt()*12),i+=Math.sin(s)*(8+gt()*12),a.push([t,i]),r>12&&gt()<.11&&e(t,i,s+.95,7,1.4);for(let[l,c,f]of[[2,o+1,"#f7d6aa95"],[0,o,"#302a24ce"]]){n.beginPath();for(let[h,u]of a)n.lineTo(h,u+l);n.lineWidth=c,n.strokeStyle=f,n.stroke()}}e(34,218,(gt()-.5)*.25,30,3.9)}for(let n of[118,101,83,78,66,39,12,-17,-44])lp((gt()-.5)*4,n,1.05+gt(),1.22,q_,.009,gt()*2.2);for(let[n,e]of[[-1.7,116],[1.48,62],[-.68,28],[1.28,-34]])lp(n,e,.85,.85,t=>{t.translate(256,256);for(let[i,s]of[[248,"#766c5c"],[221,"#292725"],[216,"#534c44"],[191,"#282624"],[187,"#635b52"],[77,"#383533"]])t.beginPath(),t.arc(0,0,i,0,7),t.fillStyle=s,t.fill(),t.strokeStyle="#b1a28d",t.lineWidth=3,t.stroke();t.fillStyle="#332e29";for(let i=0;i<32;i++)t.rotate(Math.PI/16),t.fillRect(87,-5,84,10);t.textAlign="center",t.fillStyle="#bfac8f",t.font="bold 32px serif",t.fillText("\u041C\u0406\u041D\u0421\u041A",0,11)});for(let n of[-1,1])for(let e=-57;e<125;e+=17){_e(n*2.78,.011,e,.38,.02,.65,"#655d54");for(let t=-5;t<=5;t++)_e(n*2.78,.023,e+t*.051,.303,.008,.029,"#25262a")}for(let n=0;n<6;n++){let e=(n%2?1:-1)*(1+gt()),t=4+n*21;for(let i=0;i<3;i++)for(let s=-1;s<2;s++)gt()>.22&&_e(e+.191*s+.095*(i%2),.006,t+i*.14,.184,.013,.131,["#837566","#a0988b","#736d63"][Math.floor(gt()*3)])}for(let n of[-1,1]){let e=ki(X_,n*8,.055,48,9.5,263,-Math.PI/2);e.material.onBeforeCompile=t=>{t.vertexShader=`varying vec3 surfacePoint;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surfacePoint=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=`varying vec3 surfacePoint;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float s=-surfacePoint.z, x=surfacePoint.x;
 float wallLine=x>0.?(s<32.?5.2:(s<50.?5.55:6.)):(s>53.&&s<94.?10.:7.);
 float ao=1.-.42*exp(-max(0.,wallLine-abs(x))*2.7);
 if(x< -5.5&&s>54.&&s<91.)ao*=1.-.27*exp(-.65*pow(abs(x+7.54),2.));
 diffuseColor.rgb*=ao;`)},_e(n*3.21,.03,48,.18,.09,263,"#eadcc7"),_e(n*2.98,.005,48,.07,.01,263,"#645e55");for(let t=-64;t<125;t+=3){let i=3.46*n;if(Mt(i,.43,t,.078,.753,ht,.052),Mt(i,.158,t,.114,.191,ht,.092),Mt(i,.728,t,.094,.055,"#bfa477"),$n(i,.814,t,.083,ht),Mt(i,.278,t,.087,.05,ht),!((t+64)%12===0||n===1&&t===-37))for(let s=0;s<5;s++){let r=s/5;_e(i,.73-.76*(r+.1)*(1-r-.1),t+3*r+.3,.024,.027,.63,ht),Bc.at(-1).translate(-i,-(.73-.76*(r+.1)*(1-r-.1)),t+3*r+.3).rotateX(.25*(2*r-.8)).translate(i,.73-.76*(r+.1)*(1-r-.1),-t-3*r-.3)}}for(let t=n==1?-44:-52;t<126;t+=18){if(n<0&&t===74||n===1&&t===64)continue;let i=3.81*n;_e(i,2.13,t,.09,4.2,.09,ht),_e(i,.47,t,.23,.9,.23,ht);for(let[s,r]of[[.95,.2],[3.7,.17],[4.1,.46],[4.82,.65]])_e(i,s,t,r,.08,r,ht);_e(i,4.45,t,.4,.7,.4,"#ffedae");for(let s of[-.21,.21])for(let r of[-.21,.21])_e(i+s,4.46,t+r,.035,.7,.035,ht);nn(new Gs(.52,.35,4),ht,i,5,t,0,.785),_e(i,5.22,t,.054,.2,.054,ht)}}var cp=new Jo;var Ac=0;Ef.onBeforeCompile=n=>{n.vertexShader=`varying vec3 facadePos; attribute vec3 glow; varying vec3 lit;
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
 }`)};var ci="#304448",ts="#fff4dc",ln="#ddc5a5",ua="#577c78";function Mt(n,e,t,i,s,r,o=i,a=10){nn(new Ct(o,i,s,a),r,n,e,t)}function $n(n,e,t,i,s,r=1){nn(new yn(i,10,7).scale(1,r,1),s,n,e,t)}function Ts(n,e,t,i,s,r=0,o="#163d45",a=5){let l=document.createElement("canvas");l.width=512,l.height=512/a;let c=l.getContext("2d");c.fillStyle=o,c.fillRect(0,0,512,l.height),c.strokeStyle="#ffebbf",c.lineWidth=4,c.strokeRect(6,6,500,l.height-12),c.textAlign="center",c.textBaseline="middle",c.fillStyle="#fff6dd",c.font="bold "+Math.floor(l.height*.58)+"px Arial",c.fillText(i,256,l.height*.53,475),ki(new Un(l),n,e,t,s,s/a,0,r)}var Oc=[],Fi="#452d27",bs="#ffefd3",ws="#405160";function lr(n,e,t,i,s,r,o,a,l=!1,c=!1){let f=Math.hypot(t-n,i-e),h=(n+t)/2,u=(e+i)/2,d=Math.atan2(s,-r),m=Math.cos(d),y=Math.sin(d),g=o*3.42+.26,p=l?1:Math.round(f/(c?3.55:3.02)),T=f/p,[x,_,P,v]=[["#f3deb2","#bd9887","#fae6c3","#432f23"],["#e9e2d4","#d8c6ae","#fff4df","#624c3e"],["#c6d0a7","#acb394","#fff2d1","#404e49"],["#dfa77c","#b06a52","#f8deb6","#67412c"],["#dfb87a","#bb9172","#f6dcb4","#52342c"]][a];function C(b,F,ie,ne,J,he,re,ge=0){if(ne<.001||J<.001)return;let ae=Pi.clone().scale(ne,J,he);ge&&ae.rotateZ(ge),nn(ae,re,h+m*b+s*ie,F,u+y*b+r*ie,0,d)}function N(b,F,ie,ne){C(0,b,ie/2-.14,f+ie*.65,F,ie+.28,ne)}let R=a===0?2:1;for(let b=0;b<o;b++){let F=.26+b*3.42,ie=b<R?_:x;for(let ne=0;ne<p;ne++){let J=(ne+.5)*T-f/2,he=b===0&&(l||!c&&ne===Math.floor(p/2)&&p>=5),re=!b&&!he&&a!==0&&a!==1,ge=he?1.67:re?2.02:a===0&&b<2?1.16:1.39,ae=he?.095:F+(re?.32:.71),fe=F+(he?2.76:2.86),Me=(fe+ae)/2,Ue=.56,He=(T-ge)/2;for(let Te of[-1,1])C(J+Te*(ge+He)/2,F+1.71,-Ue/2,He,3.42,Ue,ie);if(C(J,(ae+F)/2,-Ue/2,ge,ae-F,Ue,ie),C(J,(F+3.42+fe)/2,-Ue/2,ge,F+3.42-fe,Ue,ie),C(J,Me,-.46,ge+.03,fe-ae+.04,.11,he?Fi:gt()>.64?"#d4a46e":"#283036"),!he){let Te=new Zt(ge-.08,fe-ae-.1);Te.rotateY(d),Te.translate(h+m*J-s*.285,Me,-u-y*J+r*.285),Oc.push(Te)}if(n===-10&&b===0){C(J,Me,-.389,ge-.02,fe-ae-.03,.023,"#422521");for(let Te=0;Te<7;Te++)C(J,fe-.076-.066*Te,-.326,ge-.035,.043,.035,"#c9a274");C(J-.244,fe-.304,-.359,.019,.61,.019,ht),C(J-.244,fe-.641,-.355,.285,.114,.101,"#d4a46e"),C(J-.244,fe-.72,-.354,.102,.084,.086,"#ffec93"),C(J,ae+.554,-.345,ge-.049,.045,.096,Fi);for(let Te=-2;Te<=2;Te++){let ce=.12+.084*Math.sin(Te*3.71+ne);C(J+Te*.167,ae+.58+ce/2,-.348,.097,ce,.065,Te%2?"#bd7751":"#528274"),C(J+Te*.167,ae+.6+ce,-.349,.051,.066,.047,"#cfab6b")}for(let Te of[-1,1]){C(J+Te*(ge*.5+.05),Me,.042,.106,fe-ae+.2,.151,"#e0c0a3");for(let ce=0;ce<6;ce++)C(J+Te*(ge*.5+He*.5),.53+ce*.47,.004,He-.009,.012,.013,"#ab8372")}C(J,fe+.083,.081,ge+.398,.125,.265,"#f2d5b2"),C(J,fe+.212,.023,.179,.205,.295,"#dfbb94")}for(let Te of[-1,1])C(J+Te*(ge/2-.048),Me,-.244,.096,fe-ae,.118,v);if(C(J,Me,-.235,.068,fe-ae,.12,v),C(J,fe-.54,-.221,ge,.078,.127,v),C(J,fe-.05,-.22,ge,.105,.12,v),!c){if(C(J,ae+.05,-.221,ge,.11,.13,v),(a==0&&b<2||a==2)&&C(J,Me,-.23,ge,.052,.11,v),he){for(let Te of[-1,1]){C(J+Te*.389,1.08,-.32,.69,1.85,.19,v);for(let ce of[.67,1.49])C(J+Te*.389,ce,-.2,.55,.68,.06,"#835536"),C(J+Te*.389,ce,-.16,.443,.55,.04,Fi);C(J+Te*.12,1.08,-.123,.045,.29,.04,"#edbb66"),C(J+Te*.943,1.2,.1,.235,2.42,.33,P)}for(let Te=0;Te<15;Te++){let ce=(Te+.5)*Math.PI/15;C(J+Math.cos(ce)*.914,2.36+.914*Math.sin(ce),.13,.19,Te==7?.33:.22,.26,P,ce-Math.PI/2)}C(J,.135,.23,ge+.56,.15,.59,ln)}else if(C(J,ae-.07,.016,ge+.35,.14,.42,P),C(J,ae-.18,.025,ge+.12,.083,.17,_),b>=R||a==1){for(let Te of[-1,1])C(J+Te*(ge+.125)/2,Me,.055,.126,fe-ae,.155,P);if(C(J,fe+.055,.07,ge+.35,.15,.21,P),ne%3==1||l){C(J,fe+.22,.125,ge+.57,.107,.36,P);for(let Te of[-1,1])C(J+Te*.49,fe+.36,.12,1.04,.105,.25,P,-Te*.25)}}if(!b&&re)for(let Te=0;Te<9;Te++){let ce=Te%2?bs:a==2?"#365b53":"#933e33";nn(Pi.clone().scale(.262,.055,1.04).rotateX(.35),ce,h+m*(J+.26*(Te-4))+s*.48,fe+.08,u+y*(J+.26*(Te-4))+r*.48,0,d),C(J+.26*(Te-4),fe-.19,.955,.262,.2,.064,ce)}if(b===1&&!l&&(ne===2||ne===p-3)&&p>=5){C(J,ae-.15,.49,2.44,.21,1.14,P),C(J,ae+.82,1.01,2.36,.068,.07,ht);for(let Te=-8;Te<=8;Te++)C(J+Te*.14,ae+.38,1,.034,.88,.035,ht),C(J+Te*.14,ae+.43,1,.072,.07,.07,ht);for(let Te of[-1,1])C(J+Te*1.11,ae+.82,.52,.06,.06,1,ht),C(J+Te*.76,ae-.4,.3,.17,.38,.56,P)}}}}if(N(.163,.245,.125,"#827366"),N(.26+R*3.42,.19,.21,P),N(g-.26,.23,.16,P),N(g-.065,.14,.31,P),N(g+.06,.14,.45,bs),C(0,g+.183,.09,f+.32,.12,.86,ws),!c){for(let b=.29;b<f-.15;b+=.49)C(b-f/2,g-.43,.116,.16,.19,.273,P);for(let b of[-1,1]){C(b*(f/2-.22),g/2,.039,.33,g-.48,.141,P);for(let F=0;F<R*7;F++)C(b*(f/2-.22),.54+F*.48,.122,.4,.405,.095,_)}l||C(-f/2+.53,g*.5,.112,.102,g,.102,ws)}}function lo(n,e,t,i,s,r,o,a){let l=[[0,a],[0,r],[s,r],[s,0],[a,0]];a||l.pop();let c=Math.min(3,Math.min(s,r)*.235),f=Math.min(s,r)*.385,h=l.map(([m,y])=>[n+t*(m*(1+.68/s)-.34),o+.22,-e-i*(y*(1+.68/r)-.34)]),u=l.map(([m,y])=>[n+t*(f+m*(s-2*f)/s),o+.22+c,-e-i*(f+y*(r-2*f)/r)]);function d(m,y,g){let p=new xn;p.setAttribute("position",new wt([...m,...y,...g],3)),p.setIndex([0,1,2]),p.computeVertexNormals(),p.attributes.normal.getY(0)<0&&(p.setIndex([2,1,0]),p.computeVertexNormals()),p.setAttribute("uv",new wt([0,0,1,0,1,1],2)),nn(p,ws,0,0,0)}for(let m=0;m<l.length;m++){let y=(m+1)%l.length;d(h[m],h[y],u[y]),d(h[m],u[y],u[m]),m>0&&y>0&&d(u[0],u[m],u[y])}for(let m of[.27,.72]){let y=n+t*s*m,g=e+i*r*.26;_e(y,o+2.42,g,.83,2.98,.81,"#aa7963"),_e(y,o+3.9,g,.99,.18,.95,ln),_e(y,o+4.07,g,.78,.19,.68,ws)}}var Y_={3:[[.13,.48,.034,[.048,.109,.19,.296,.371,.453,.526,.595,.678,.749,.817,.89,.958]],[.705,.996,.038,[.042,.104,.295,.375,.454,.531,.602,.682,.755,.823,.897,.96]]],4:[[.19,.47,.032,[.022,.118,.211,.319,.392,.466,.536,.617,.704,.794,.875,.957]],[.72,.995,.035,[.014,.115,.22,.318,.394,.709,.794,.887,.971]]],6:[[.113,.35,.052,[.087,.204,.324,.435,.558,.687,.797,.896]],[.63,.887,.052,[.08,.203,.32,.438,.555]],[.57,.743,.042,[.816,.914]]],8:[[.075,.173,.044,[.14,.22,.303,.46,.547,.64,.783,.865,.946]],[.34,.48,.045,[.138,.222,.306,.463,.55,.632,.787,.867,.949]],[.61,.741,.045,[.137,.221,.303,.461,.546,.63,.782,.87,.95]],[.879,.998,.075,[.476,.605,.864]]],10:[[.158,.383,.087,[.21,.404,.604,.805]],[.674,.914,.079,[.206,.407,.604,.803]]],12:[[.124,.377,.136,[.229,.529,.815]],[.59,.864,.16,[.174,.491,.794]]]};function Z_(n,e,t,i,s){let r=n-.29;_e(r,i,e,.018,s,t,"#33271f");let o=["#c4673e","#bb8e47","#648078","#445774","#954040","#f4dcb1"];for(let a=0;a<4;a++){let l=i-s*.5+a*s/4;_e(r+.035,l,e,.072,.039,t,"#ae7246");let c=-t/2+.09;for(;c<t/2-.11;){let f=.043+gt()*.087,h=s*(.11+gt()*.099);_e(r+.013,l+.02+h*.5,e+c,.026,h,f,o[Math.floor(gt()*6)]),_e(r+.031,l+.041+h*.7,e+c,.005,.025,f*.72,"#dac898"),c+=f+.011}}}function J_(n,e,t){let i=Math.sign(n);_e(n-i*.16,1.624,e,.067,.407,.562,"#4e3a2b"),Ts(n-i*.201,1.629,e,t,.51,-i*Math.PI/2,"#325650",1.59);for(let s of[-1,1])for(let r of[-1,1])vi(Ec,n-i*.21,1.62+s*.181,e+.244*r,.018,.018,.018,"#dbac62")}function $_(n,e,t,i,s,r,o){let a=Math.sign(i),l=t-e,c=(t+e)/2,f=P=>c-a*(P-.5)*l,h=P=>s-P*(s-r),u=-a*Math.PI/2,d=cp.load("../upper/"+n+".webp",()=>{Ac++,Bn=!0,Ac===6&&vx()},void 0,()=>{Le("note").textContent="\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F \u0444\u0430\u0441\u0430\u0434 \u2116 "+n});d.colorSpace=Yt,d.anisotropy=Math.min(8,Mi.capabilities.getMaxAnisotropy());let m=[];function y(P,v,C,N,R=0){if(C-P<1e-5||N-v<1e-5)return;let b=new Zt((C-P)*l,h(v)-h(N)),F=b.attributes.uv;for(let ie=0;ie<4;ie++)F.setXY(ie,ie%2?C:P,ie<2?1-v:1-N);b.rotateY(u),b.translate(i+a*R,(h(v)+h(N))/2,-f((P+C)/2)),m.push(b)}let g=n==12?"#d7a48a":n==8?"#dfc9af":"#f5e1be",p=n==6?"#ede1ce":"#4f3527",T=0;for(let[P,v,C,N]of Y_[n]){y(0,T,1,P),T=v;let R=0;for(let b of N){let F=Math.max(0,b-C/2),ie=Math.min(1,b+C/2);y(R,P,F,v),R=ie,y(F,P,ie,v,.308);let ne=f((F+ie)/2),J=(ie-F)*l,he=h(P)-h(v),re=(h(P)+h(v))/2;for(let ae of[-1,1])_e(i+a*.155,re,ne+ae*(J/2+.015),.326,he+.04,.048,o),_e(i+a*.155,re+ae*he/2,ne,.326,.056,J+.05,o),_e(i-a*.04,re,ne+ae*(J/2+.051),.113,he+.08,.091,g),_e(i+a*.207,re,ne+ae*(J/2-.045),.09,he,.076,p);n===3&&P>.6&&b<.12&&Z_(i,ne,J-.06,re,he-.1);let ge=new Zt(J-.08,he-.06);ge.rotateY(u),ge.translate(i+a*.249,re,-ne),Oc.push(ge),_e(i+a*.194,re,ne,.079,he,.049,p),_e(i+a*.185,re+he*.199,ne,.081,.065,J,p),_e(i-a*.064,h(v)-.058,ne,.42,.119,J+.39,g),_e(i-a*.049,h(P)+.06,ne,.207,.123,J+.28,g),P<.44&&n!=6&&_e(i-a*.094,h(P)+.152,ne,.328,.085,J+.44,g)}y(R,P,1,v)}y(0,T,1,1);let x=new pt(Qn(m),new Ht({map:d,side:Jt}));x.receiveShadow=x.castShadow=!0,$t.add(x),_e(i+a*5.38,s/2,c,9.96,s,l,o),_e(i-a*.025,r/2,c,.16,r,l,n==8?"#905441":"#ad8066");let _={3:.55,4:.57,6:.48,8:.52,10:.55,12:.51}[n];for(let[P,v,C]of[[.16,.18,.22],[r,.17,.074],[h(_),.217,.12],[s-.22,.29,.18],[s,.48,.16],[s+.15,.63,.16]])_e(i-a*.067,P,c,v,C,l,P==.16?"#82756a":g);for(let P=e+.3;P<t;P+=.52)_e(i-a*.124,s-.39,P,.24,.2,.156,g);for(let P of[-1,1]){let v=c+P*(l/2-.22);_e(i-a*.062,s*.49,v,.17,s*.974,.37,g),Mt(i-a*.19,s*.493,v-P*.21,.063,s*.98,"#665c50"),_e(i+a*.21,s*.5,c+P*(l/2-.055),.46,s,.11,o)}if(lo(i,e,a,1,10.4,l,s,0),n===8)for(let P of[.055,.368,.704,.989])_e(i-.14,6.97,f(P),.42,13.7,.79,g),_e(i-.22,13.61,f(P),.72,.39,1.16,g);if(n===10){let P=new Hs;P.moveTo(-6,0),P.lineTo(0,3.6),P.lineTo(6,0),P.closePath();let v=new pt(new Jr(P,{depth:1.7,bevelEnabled:!1}),new Ht({color:16172650,side:Jt}));v.position.set(i+1.38,s,-c),v.rotation.y=-Math.PI/2,v.castShadow=v.receiveShadow=!0,$t.add(v);for(let C of[-1,1])nn(Pi.clone().scale(.58,.26,7.12),ur,i-.32,s+1.8,c+C*3,C*.54);nn(new Ct(.73,.73,.16,24),ci,i-.36,s+1.15,c,0,0,Math.PI/2)}if(n==3||n==4)for(let P of n==4?[.55]:[.19,.378,.532]){let v=f(P),C=h(.549),N=n==4?5.45:2.91;_e(i-a*.55,C,v,1.19,.17,N,g);for(let R=-N/2;R<=N/2;R+=.143)_e(i-a*1.08,C+.53,v+R,.041,1,.041,ht);for(let R of[-1,1])_e(i-a*.56,C+1.03,v+R*N*.49,1.08,.075,.066,ht),_e(i-a*.31,C-.32,v+R*N*.369,.62,.51,.22,g);for(let R of[.19,1.03])_e(i-a*1.08,C+R,v,.077,.079,N,ht);if(n===4)for(let R=-2;R<=2;R++){_e(i-a*1.15,C+.84,v+R,.34,.28,.91,"#8e4530");for(let b=-1;b<=1;b++)$n(i-a*1.18,C+1.02,v+R+b*.27,.198,b?"#466c32":"#be4940")}}for(let P of{3:[.19],4:[.532],6:[.69],8:[.17,.87]}[n]||[]){let v=f(P),C=n==4?2.64:2.25;for(let N of[-1,1])_e(i-a*.143,1.48,v+N*C/2,.38,2.93,.216,g),_e(i-a*.19,2.91,v+N*C/2,.49,.18,.4,g);if(n==4)for(let N=0;N<19;N++){let R=(N+.5)*Math.PI/19;nn(Pi.clone().scale(.44,.24,.235),"#ffe5bd",i-a*.17,2.91+Math.sin(R)*C/2,v+Math.cos(R)*C/2,R)}else _e(i-a*.21,3.078,v,.68,.238,C+.51,g)}}for(let[n,e,t,i,s,r,o]of[[12,80,89,6,8.6,.35,"#bd5d40"],[3,1,53,-7.3,10,.25,"#e6dac2"],[4,-3,32,5.2,8.6,.65,"#e6ae80"],[6,32,50,5.55,8.2,1.35,"#e9bba6"],[8,50,68,5.94,16,1.3,"#d2a58f"],[10,68,80,6,8.5,.95,"#f9cf72"]])$_(n,e,t,i,s,r,o);function Af(n,e,t,i,s){let r=Math.sign(n),o=Math.max(2,Math.round(i/3.42)),a=3.42*o+.26,l=11,c=Math.abs(n)>15,f=Math.ceil((t-e)/(c?40:25)),h=(t-e)/f;for(let u=0;u<f;u++){let d=e+u*h,m=Math.abs(Math.floor(d/6)+u+5)%5;n===-10&&(m=0),lr(n,d,n,d+h,-r,0,o,m,!1,c),_e(n+r*(l+.72)/2,a/2,d+h/2,l-.72,a,h,s),lo(n,d,r,1,l,h,a,0)}for(let u of[-1,1]){let d=u<0?e:t;_e(n+r*.36,a/2,d-u*.11,.72,a,.23,ln);for(let m=0;m<o;m++)_e(n+r*l/2,3.42*m+.31,d+u*.021,l,.174,.23,ln)}}for(let n of[[-10,53,94,20.5,"#cba88a"],[6.1,89,107,8,"#efc99c"],[-13,-56,1,14,"#dfac82"],[5.45,-68,-3,10.6,"#efd792"]])Af(...n);for(let[n,e,t,i,s,r,o,a,l]of[[1,1,6.8,144,21,20,4,0,3.2],[-1,1,6,146,19,21,4,3,1.95],[1,-1,6,125,18,23,2,2,0],[-1,-1,7,126,32,26,3,1,0]]){let c=n*t,f=o*3.42+.26;lr(c,i+e*l,c,i+e*s,-n,0,o,a),lr(c+n*l,i,c+n*r,i,0,-e,o,a),l&&lr(c,i+e*l,c+n*l,i,-n*Math.SQRT1_2,-e*Math.SQRT1_2,o,a,!0),lo(c,i,n,e,r,s,f,l),_e(c+n*(r/2+2.4),f/2,i+e*(s/2+2.4),r-4.8,f,s-4.8,ln),_e(c+n*r/2,f+1.17,i+e*s/2,r-5.6,1.7,s-5.6,ws);for(let h=0;h<3;h++){let u=t+r+18*h,d=[3,2,4][(h+a)%3];lr(n*u,i,n*(u+18),i,0,-e,d,(a+h+1)%5,!1,!0),lo(n*u,i,n,e,18,13,d*3.42+.26,0),_e(n*(u+9),1.71*d+.25,i+e*6.6,18,3.42*d+.5,12,ln)}if(e>0){Af(c,i+s,211,10.7,ln);for(let h=0;h<3;h++)ns(n*(5.2+h*2),189+h*6)}Ts(c+n*(l+2.1),3.55,i-e*.24,"\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F",3.1,e===1?0:Math.PI,"#094363",6),Ts(c-n*.26,3.55,i+e*(l+2.1),"\u0420\u042D\u0412\u0410\u041B\u042E\u0426\u042B\u0419\u041D\u0410\u042F",3,-n*Math.PI/2,"#094363",6)}for(let n of[-1,1]){for(let e=0;e<8;e++){let t=n*(14+8*e);if(e%2===0){let i=e%4?141:129;Mt(t,1.88,i,.138,3.76,"#65503e"),Cf(t,i,4.07,1.71)}Mt(t,2.1,135+(e%2?-6:6),.067,4.3,ht),$n(t,4.32,135+(e%2?-6:6),.26,"#ffedae")}for(let e=-3;e<=3;e++){let t=n*(82+gt()*8);(n>0||Math.abs(e)>1)&&ns(t,135+e*4)}if(!(n<0)){_e(95*n,8,135,12,16,72,"#cba983");for(let e=2;e<16;e+=3.4)for(let t=105;t<165;t+=3)_e(89*n,e,t,.15,2,1.4,ci)}}for(let n=0;n<5;n++){let e=(n-2)*11;_e(e,6,236,11,12,14,n%2?ln:bs);for(let t of[2,5.8,9.6])for(let i of[-3,0,3])_e(e+i,t,228.96,1.5,2.31,.14,ws)}var hp=Ss(!1);hp.repeat.set(36,3);ki(hp,0,.079,135,180,11,-Math.PI/2);for(let n of[127.8,142.2])for(let e of[-1,1]){let t=Ss(!0);t.repeat.set(20,1),ki(t,e*44,.137,n,80,3.42,-Math.PI/2),_e(e*44,.085,n+(n<130?1.68:-1.68),80,.146,.18,ur)}for(let n of[-10,10])for(let e=131;e<140;e+=1.3)_e(n,.085,e,2.7,.009,.57,"#e9ddc3");for(let[n,e,t,i]of[[-146,-275,-109,15],[177,-270,-60,22],[45,-189,-135,13],[-111,-267,-200,11],[-31,-237,-202,11],[-97,-59,-20,9],[68,-76,-31,13]])Af(n,e,t,i,ln);var rr=new pt(Qn(Oc),new gs({color:7901857,transparent:!0,opacity:.54,specular:15658734,shininess:32,side:Jt,depthWrite:!1}));$t.add(rr);for(let[n,e,t]of[[5.2,26,4],[-7.3,50,3],[5.55,48,6],[5.94,66,8],[6,79,10],[6,88,12]]){let i=Math.sign(n);Ts(n-i*.32,2.75,e,"\u0420\u042D\u0412\u0410\u041B\u042E\u0426\u042B\u0419\u041D\u0410\u042F  "+t,2,-i*Math.PI/2,"#134b69",6)}function vi(n,e,t,i,s,r,o,a,l){let c=Math.round(e/25)+":"+Math.round(i/30)+":"+n.id;fa.has(c)||fa.set(c,{shape:n,items:[]}),fa.get(c).items.push([new Ut().compose(new G(e,t,-i),l||new Zn,new G(s,r,o)),a])}function Jn(n=0,e=0,t=0){return new Zn().setFromEuler(new zn(n,e,t))}function Pn(n,e,t,i,s,r,o,a){let l=new G(i-n,s-e,t-r),c=l.length();vi(ap,(n+i)/2,(e+s)/2,(t+r)/2,o,c,o,a,new Zn().setFromUnitVectors(po,l.normalize()))}function K_(){for(let{shape:n,items:e}of fa.values()){let t=new $i(n,n===_a?fp:new Ht({side:Jt}),e.length);e.forEach(([i,s],r)=>{t.setMatrixAt(r,i),t.setColorAt(r,new ct(s))}),t.computeBoundingSphere(),t.userData.range=n===pr||n===ap?145:82,t.castShadow=n!==_a,t.receiveShadow=!0,$t.add(t),op.push(t)}fa.clear()}function j_(){let n=document.createElement("canvas");n.width=128,n.height=192;let e=n.getContext("2d");e.translate(64,188);let t=e.createLinearGradient(-61,0,61,-8);t.addColorStop(0,"#91ad68"),t.addColorStop(.46,"#f6ffbd"),t.addColorStop(.54,"#c8e199"),t.addColorStop(1,"#6a994c"),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-75,-52,-82,-108,0,-184),e.bezierCurveTo(72,-127,79,-44,0,0),e.fillStyle=t,e.fill(),e.clip(),e.strokeStyle="#f5ffbcaa",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-177),e.stroke();for(let s of[-1,1])for(let r=19;r<170;r+=16)e.lineWidth=1.6,e.beginPath(),e.moveTo(0,-r),e.quadraticCurveTo(s*31,-r-8,s*59,-r-50),e.stroke();let i=new Un(n);return i.colorSpace=Yt,i.anisotropy=4,i}var _a=new Zt(1,1,2,2),Q_=_a.attributes.position;for(let n=0;n<9;n++)Q_.setZ(n,(n%3===1?.075:0)-(n<3?.155:0));_a.computeVertexNormals();var fp=new Ht({map:j_(),alphaTest:.4,side:Jt});fp.onBeforeCompile=n=>{n.uniforms.seconds=Ms.material.uniforms.seconds,n.vertexShader=`uniform float seconds;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float wave=seconds*1.24+instanceMatrix[3].x*.72+instanceMatrix[3].z*.89+instanceMatrix[3].y*3.;
 transformed.x+=uv.y*(.034*sin(wave)+.014*sin(2.2*wave));`)};function ro(n,e,t,i,s=!1){let r=["#224d28","#417c36","#528039","#649932","#84b638","#bfd85c"];vi(pr,n,e,t,i*.8,i*.84,i*.83,r[0]);for(let o=0;o<46;o++){let a=gt()*1.69-.69,l=o*2.39996,c=Math.sqrt(1-a*a),f=i*(.67+gt()*.25),h=Math.sin(l),u=Math.cos(l),d=n+h*c*f,m=t+u*c*f,y=Math.min(5,Math.max(0,Math.floor((a+.71)*2.1+gt()*1.6)));vi(pr,d,e+f*a,m,i*.29,i*.18,i*.31,r[Math.max(y-1,0)],Jn(a,l,gt()));for(let g=0;g<4;g++){let p=i*(.39+.24*gt());vi(_a,d+h*i*.188,e+f*a+(gt()-.29)*i*.3,m+u*i*.188,p*.68,p,p,r[y],Jn(.21+a*.76,Math.PI-l+g*1.55,gt()*2-1))}if(s&&o%5===0&&a>.1){let g=e+f*a+.131;for(let p=0;p<5;p++)vi(Ec,d+Math.cos(p*1.257)*.032,g,m+Math.sin(p*1.257)*.032,.026,.028,.029,o%2?"#fa5354":"#ffe7c1");vi(Ec,d,g+.021,m,.017,.022,.017,"#fac74a")}}}function Cf(n,e,t,i){for(let s=0;s<11;s++){let r=s*2.399,o=i*(.35+.48*gt()),a=n+o*Math.sin(r),l=e+o*Math.cos(r),c=t+i*(gt()-.36);Pn(n,t-2,e,a,c,l,.083,"#5f4936"),vi(pr,a,c,l,.64*i,.69*i,.64*i,"#405f33",Jn(r,.4));for(let f=0;f<42;f++){let h=gt()*2-1,u=Math.sqrt(1-h*h)*i*.62,d=f*2.4;vi(pr,a+u*Math.sin(d),c+h*.59*i,l+u*Math.cos(d),.28*i,.126*i,.199*i,["#344e2c","#476932","#618335","#84a244","#a4b34d"][Math.min(4,Math.floor((h+1)*1.55+gt()*2))],Jn(h,d,r))}}}function Rf(n,e){_e(n,.32,e,.69,.48,1.49,"#523325");for(let t of[-1,1])for(let i=0;i<4;i++)_e(n+t*.347,.165+.112*i,e,.048,.096,1.49,i%2?"#ad6741":"#985436");for(let t of[-1,1])_e(n,.34,e+t*.67,.774,.635,.074,ci);for(let t=-1;t<=1;t++)ro(n,.71,e+t*.49,.35,!0)}function Pf(n,e,t){for(let i=0;i<6;i++)_e(n+(i-2.5)*.091,.51,e,.078,.066,2.01,i%2?"#aa633c":"#bb7642");for(let i=0;i<4;i++)_e(n+t*(.25+i*.02),.67+.105*i,e,.066,.085,2.01,i%2?"#b26839":"#d18a53",-t*.17);for(let i of[-1,1]){let s=e+i*.799;for(let r of[-1,1])Pn(n+r*.236,.055,s,n+r*.142,.477,s,.047,ht),vi(Ec,n+t*.208,.76,s,.024,.024,.024,"#b9914c");_e(n,.442,s,.57,.063,.079,ht),Pn(n+t*.174,.402,s,n+t*.337,1.07,s,.04,ht),Pn(n-t*.188,.5,s,n-t*.188,.756,s,.027,ht),Pn(n-t*.19,.75,s,n+t*.27,.75,s,.031,ht)}}function ex(n,e,t,i,s=Math.PI/2){let r=Math.sin(s),o=Math.cos(s);for(let c of[-1,1])for(let f of[-1,1])Pn(n+c*.275*o+f*.23*r,.062,e+c*.275*r-f*.23*o,n+c*.275*o,1.14,e+c*.275*r,.029,"#97512a");let a=document.createElement("canvas");a.width=320,a.height=460;let l=a.getContext("2d");l.fillStyle="#1c3531",l.fillRect(0,0,320,460),l.strokeStyle="#d5a878",l.lineWidth=9,l.strokeRect(5,5,310,450),l.textAlign="center",l.fillStyle="#f2e7ca",l.font="italic bold 43px serif",l.fillText(t,160,77,270),l.fillStyle=i,l.font="bold 27px serif",l.fillText("\u2727   \u2727   \u2727",160,121),l.strokeStyle="#ffefce",l.lineWidth=4,l.beginPath(),l.arc(151,183,47,0,Math.PI),l.closePath(),l.stroke(),l.beginPath(),l.arc(206,197,15,-Math.PI/2,Math.PI/2),l.stroke();for(let c of[-1,0,1])l.beginPath(),l.moveTo(150+c*19,174),l.bezierCurveTo(138+c*19,156,165+c*19,154,152+c*19,137),l.stroke();l.font="italic 32px serif",["\u042D\u0441\u043F\u0440\u044D\u0441\u0430","\u041A\u0430\u043F\u0443\u0447\u044B\u043D\u0430","\u041A\u0440\u0443\u0430\u0441\u0430\u043D\u044B"].forEach((c,f)=>l.fillText(c,160,296+f*55)),ki(new Un(a),n+r*.16,.673,e-o*.16,.55,.842,0,s)}function tx(n,e,t,i){for(let s of[-1,1])Pn(n+s*.24,.058,e-t*.208,n+s*.183,.478,e+t*.157,.022,ht),Pn(n+s*.236,.058,e+t*.21,n+s*.19,.474,e-t*.148,.022,ht),Pn(n+s*.185,.45,e+t*.16,n+s*.19,.977,e+t*.23,.021,ht);for(let s=0;s<4;s++)_e(n,.49,e+(s-1.5)*.089,.455,.047,.082,i);for(let s=0;s<3;s++)_e(n,.74+s*.092,e+t*(.193+.011*s),.452,.073,.039,i)}function nx(){let n=document.createElement("canvas");n.width=1024,n.height=256;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"#570e22"),t.addColorStop(.08,"#8f1628"),t.addColorStop(.81,"#aa2430"),t.addColorStop(1,"#6d0b1d"),e.fillStyle=t,e.fillRect(0,0,1024,256),e.fillStyle="#f1c577",e.fillRect(0,12,1024,6),e.fillRect(0,234,1024,6),e.font='bold 167px Georgia, "Times New Roman", serif',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#531328",e.fillText("\u0410\u043B\u0438\u0432\u0430\u0440\u0438\u044F",516,139,827),e.fillStyle="#fff6d8",e.fillText("\u0410\u043B\u0438\u0432\u0430\u0440\u0438\u044F",512,133,827);for(let s of[55,969])e.fillStyle="#ebc56a",e.beginPath(),e.moveTo(s,90),e.lineTo(s+21,128),e.lineTo(s,166),e.lineTo(s-21,128),e.fill();for(let s=0;s<1024;s+=3)e.fillStyle=s%2?"#00000009":"#ffffff0c",e.fillRect(s,0,1,256);let i=new Un(n);return i.colorSpace=Yt,i.anisotropy=8,i}var up=[],dp=[[19,59,1],[20,59,-1],[21,72,1],[22,82,-1],[23,85,1],[27,75,-1],[28,88,1]];function ix(n,e){let i=Math.PI/4,s=1.422*Math.cos(i/2);for(let r=0;r<8;r++){let o=r*i,a=o-i/2,l=r%2?"#a1192c":"#bd2632";nn(new Ct(.048,1.422,.595,1,1,!0,a,i),l,n,2.856,e);let c=new Ct(.048,1.422,.595,1,1,!0,a,i),f=c.index.array;for(let u=0;u<f.length;u+=3){let d=f[u];f[u]=f[u+1],f[u+1]=d}c.computeVertexNormals(),nn(c,"#a93037",n,2.848,e),Pn(n,3.11,e,n+1.422*Math.sin(a),2.544,e-1.422*Math.cos(a),.018,"#ecd49a"),Pn(n,2.13,e,n+.846*Math.sin(a),2.758,e-.846*Math.cos(a),.014,"#72543b");let h=new Zt(2*1.422*Math.sin(i/2)+.002,.263);h.rotateY(o),h.translate(n+s*Math.sin(o),2.432,-e+s*Math.cos(o)),up.push(h)}Mt(n,2.167,e,.068,.136,"#694932")}function sx(){let n=new pt(Qn(up),new _n({map:nx()}));n.castShadow=!0,$t.add(n),$t.add(new pt(n.geometry,new Ht({side:En,color:"#831b29"})))}function rx(n,e,t){for(let s of[-1,1])_e(-9.42,3.866,n+s*1.45,1.23,.064,.067,ht);_e(-8.772,3.866,n,.139,.596,3.76,"#543421"),Ts(-8.689,3.866,n,t,3.71,Math.PI/2,e,6.4);for(let s of[-3,0,3]){let r=n+s;Mt(-7.54,1.478,r,.036,2.84,"#795130"),Mt(-7.54,.427,r,.052,.79,ht),Mt(-7.54,.109,r,.29,.092,ht),Mt(-7.54,.829,r,.56,.065,"#ad734c",.56,24),ix(-7.54,r),$n(-7.54,3.16,r,.064,"#b48144");for(let o of[-1,1]){tx(-7.54,r+o*.865,o,s===0?"#be7a4c":e);let a=-7.54+o*.129,l=r+o*.332;Mt(a,.884,l,.104,.019,"#f7ead5"),dp.some(([,c,f])=>c===r&&f===o)||(Mt(a,.936,l,.053,.089,"#ffefd8",.068),Mt(a,.982,l,.058,.005,"#542512"),nn(new li(.036,.009,5,10),"#f8ead3",a+.063,.939,l))}Mt(-7.54+.257,.956,r,.052,.196,"#498485",.036);for(let o=0;o<3;o++)Pn(-7.54+.257,1.01,r,-7.54+.211+o*.043,1.184,r,.008,"#607832");$n(-7.54+.263,1.19,r,.055,"#ffbd4f")}ex(-5.89,n+2.61,"\u041A\u0430\u0432\u0430",e,2.36)}for(let[n,e,t]of[[59,"#9a402a","\u041A\u0410\u0412\u042F\u0420\u041D\u042F"],[72,"#1f665b","\u0417\u042F\u041B\u0401\u041D\u042B \u0414\u0412\u041E\u0420"],[85,"#354e65","\u041F\u042F\u041A\u0410\u0420\u041D\u042F"]])rx(n,e,t);sx();for(let n of[20,32,48,55,64,78,90,95,112,122])Rf(-5.86,n);for(let n of[96,116,56])Rf(5.12,n);for(let n of[4,24,42,102,118,-32,-54])Pf(-6.02,n,-1);for(let n of[94,112,-44])Pf(5.25,n,1);for(let[n,e]of[[-5.95,8],[-5.8,38],[-6,108],[5.36,100],[5.45,119],[-5.8,-28],[-6,-46]])Mt(n,.39,e,.3,.65,"#905439",.46),Mt(n,.71,e,.49,.08,"#ae6845"),ro(n,1.054,e,.541),ro(n,1.54,e,.38),ro(n,1.893,e,.257);function pp(n,e,t,i){let s=document.createElement("canvas");s.width=512,s.height=704;let r=s.getContext("2d");r.fillStyle=t,r.fillRect(0,0,512,704),r.strokeStyle="#f5ce87",r.lineWidth=5,r.strokeRect(12,12,488,680),r.fillStyle="#f2b35d",r.beginPath(),r.arc(338,206,116,0,7),r.fill();for(let o=0;o<10;o++){let a=21+o*53,l=390+Math.sin(o*7)*48;r.fillStyle=["#d27852","#b0c1ac","#fff0c9"][o%3],r.fillRect(a,l,54,157),r.beginPath(),r.moveTo(a,l),r.lineTo(a+26,l-39),r.lineTo(a+54,l),r.fill(),r.fillStyle="#273847";for(let c=0;c<4;c++)r.fillRect(a+9+c%2*23,l+13+(c>>1)*42,10,21)}r.fillStyle="#fff4d3",r.fillRect(151,271,81,236),r.beginPath(),r.moveTo(144,271),r.lineTo(191,122),r.lineTo(239,271),r.fill(),r.fillStyle="#274150",r.beginPath(),r.arc(192,310,26,0,7),r.fill(),r.strokeStyle="#fff6d4",r.beginPath(),r.moveTo(191,288),r.lineTo(191,311),r.lineTo(209,316),r.stroke();for(let o=0;o<4;o++){let a=61+o*104,l=96+Math.cos(o*4)*38;r.beginPath(),r.moveTo(a-35,l-12),r.quadraticCurveTo(a-14,l-21,a,l),r.quadraticCurveTo(a+11,l-21,a+37,l-17),r.stroke()}r.fillStyle=t,r.fillRect(0,521,512,160),r.fillStyle="#ffeac5",r.textAlign="center",r.font="bold 62px serif",r.fillText(i,256,603,442),r.font="28px serif",r.fillText("\u0412\u0415\u0420\u0425\u041D\u0406 \u0413\u041E\u0420\u0410\u0414",256,651),ki(new Un(s),n,1.94,e,1.24,1.71,0,n<0?Math.PI/2:-Math.PI/2)}pp(-9.76,73.5,"#285053","\u041C\u0406\u041D\u0421\u041A");pp(-9.76,88.5,"#84432e","\u041C\u0406\u041D\u0421\u041A");for(let[n,e,t,i]of[[-7.3,6,"\u041A\u041D\u0406\u0413\u0406","#624b3c"],[-7.3,45,"\u041A\u0412\u0415\u0422\u041A\u0406","#32574c"],[6.1,102,"\u041A\u0410\u0412\u0410","#844838"],[-7,115,"\u0427\u0410\u0419","#5a5236"],[5.94,63,"\u041C\u0410\u0421\u0422\u0410\u0426\u0422\u0412\u0410","#394761"],[5.45,-16,"\u041A\u0420\u0410\u041C\u0410","#924933"],[-13,-31,"\u0425\u041B\u0415\u0411","#854836"]]){let s=Math.sign(n);_e(n-s*.85,3.65,e,1.77,.063,.062,ht);for(let r of[.49,1.47])_e(n-s*r,3.51,e,.034,.34,.034,ht);_e(n-s*.98,3.05,e,1.36,.67,.123,Fi);for(let r of[-1,1])Ts(n-s*.98,3.05,e+r*.07,t,1.32,r===1?Math.PI:0,i,2.15)}for(let[n,e]of[[-7.3,18],[5.55,37.5],[5.94,52.55],[6,86]]){let t=Math.sign(n);for(let i=0;i<3;i++)_e(n-t*(.47-i*.109),.106+.102*i,e,1.08-i*.235,.113,2.17-i*.084,"#a89780");for(let i of[-1,1]){_e(n-t*.11,1.462,e+i*.414,.151,2.37,.784,Fi),_e(n-t*.206,1.824,e+i*.414,.07,1.399,.604,"#35505b");for(let s of[1.26,1.83,2.37])_e(n-t*.259,s,e+i*.414,.041,.057,.633,"#a77143");_e(n-t*.238,1.816,e+i*.414,.052,1.43,.045,Fi),_e(n-t*.221,.729,e+i*.414,.075,.57,.643,"#925832"),_e(n-t*.265,.729,e+i*.414,.044,.436,.516,Fi),_e(n-t*.316,1.136,e+i*.136,.058,.348,.049,"#deb365")}}for(let n=-54;n<127;n+=9)for(let e=n<0?-25:-10;e<=10;e++){let t=n<0?e+7.5:e,i=n<0?.004:.012,s=7.1+i*t**2;_e(e*.52,s,n,.55,.025,.025,ht,t*i*3.8),e%2==0&&_e(e*.52,s-.09,n,.094,.16,.094,"#ffec93")}var mp=Ss(!0);mp.repeat.set(105,80);ki(mp,0,-.16,-45,450,500,-Math.PI/2);_e(157,-.13,-190,24,.11,280,"#6c777a");for(let n=-315;n<-60;n+=7)_e(157,-.064,n,.19,.04,4,ur);function ns(n,e){Mt(n,2,e,.174,4.2,"#584534"),Cf(n,e,4.56,1.95)}for(let n=0;n<15;n++)n!==12&&n!==13&&ns(127,-80-n*11),n>2&&ns(-134,-70-n*13),ns(-100+n*12,-285);for(let n=0;n<8;n++)n!==3&&n!==4&&ns(-105+n*10,-191),ns(74,-102-n*10);function Cc(n,e,t){_e(n,e,t,.15,2,.15,"#bc9038"),_e(n,e+.25,t,1.16,.14,.15,"#bc9038")}function ox(n,e,t,i){_e(n,7,e,22,14,32,ts),_e(n,14,e,22.64,.45,33,ln);for(let r of[-1,1])_e(n+r*5.52,16.09,e,12,.39,33,i,-r*.34);for(let r of[-1,1])for(let o of[-14,-10,-6,-2,2,6,10,14])_e(n+r*11.08,6.68,e+o,.47,13.4,.56,bs),_e(n+r*11.12,12.93,e+o,.75,.45,.92,ln),_e(n+r*11.12,.69,e+o,.78,1.53,.97,ln);let s=e+t*16;for(let r of[-8,8]){for(let o=0;o<3;o++){let a=9+o*6,l=6-o*.55;_e(n+r,a,s,l,6,l,ts),_e(n+r,a+3,s,l+.55,.48,l+.55,ln);for(let c of[-1,1])_e(n+r,a,s+c*(l/2+.05),1.6,3,.16,ci),$n(n+r,a+1.48,s+c*l/2,.8,ci),_e(n+r+c*l/2,a,s,.19,3,1.65,ci)}Mt(n+r,25,s,3.7,2.25,i,1.3,8),$n(n+r,26.6,s,1.5,i,1.2),Mt(n+r,29,s,1.1,3,i,.1),Cc(n+r,31,s)}for(let r of[-4,-2,2,4])Mt(n+r,6.2,s+t*.52,.46,12.4,ts);for(let[r,o]of[[13,12],[15,9],[17,6],[19,3]])_e(n,r,s,o,2.2,2,ts),_e(n,r+1,s,o+.8,.24,2.3,ln);Cc(n,21,s),_e(n,2.8,s+t*1.1,3.4,5.6,.4,"#664735"),$n(n,5.5,s+t*1.2,1.67,"#664735"),$n(n,10.2,s+t*1.12,1.3,"#af883b");for(let r=-12;r<=12;r+=4)for(let o of[-1,1]){_e(n+o*11,8,e+r,.3,6,1.95,ci),nn(new Ct(.98,.98,.28,16),ci,n+o*11,11,e+r,0,0,Math.PI/2),_e(n+o*11.18,8,e+r,.066,6,.096,ua);for(let a of[6.5,8.5,10.5])_e(n+o*11.18,a,e+r,.066,.094,1.95,ua)}}lr(-56,-56,-13,-56,0,-1,3,1);_e(-40,5.17,-49.5,32,10.64,11.9,"#f2d8ae");lo(-56,-56,1,1,32,12,10.52,0);lr(5.45,-68,26,-68,0,-1,3,0);_e(21.56,5.24,-61.84,9,10.64,11.52,"#e6d6b5");lo(16.45,-68,1,1,9.55,12,10.52,0);function ax(){let n="#ffefd0",e="#fff9ec",t="#d3b798",i="#384452",s="#d5a34d",r="#293142",o=(h,u,d,m,y,g,p,T=0)=>_e(-68+h,u,-55-d,m,y,g,p,T),a=(h,u,d,m,y,g,p=Math.PI)=>nn(new li(m,y,6,32,p),g,h-68,u,-55-d),l=(h,u,d,m,y,g,p=m)=>Mt(h-68,u,-55-d,m,y,g,p,16);function c(h,u,d,m,y=.34){o(h,u,d,m,y,.52,t),o(h,u+y*.54,d+.06,m+.27,y*.46,.72,e),o(h,u-y*.51,d,m-.14,.09,.64,e)}function f(h,u,d,m,y,g=!0,p=!1){let T=m/2,x=u+y;o(h,u+y/2,d,m,y,.16,r),g&&(nn(new Ct(T,T,.15,24),r,h-68,x,-55-d,Math.PI/2),a(h,x,d+.12,T+.05,.113,e));for(let _ of[-1,1])o(h+_*(T+.06),u+y/2,d+.1,.17,y,.23,e);if(o(h,u,d+.12,m+.46,.14,.36,e),p)l(h,u+y*.48,d+.17,.5,.83,"#55483d",.21),l(h,u+y*.48+.72,d+.15,.055,.8,i),l(h,u+y*.48-.43,d+.17,.52,.08,s);else{for(let _=-1;_<=1;_++)o(h+_*m*.25,u+y/2,d+.11,.077,y,.08,"#604536");for(let _=1;_<=5;_++)o(h,u+_*y/5,d+.12,m,.068,.084,"#604536")}}o(0,8,-19,22,16,38,n);for(let h of[-1,1])o(h*5.46,17.74,-19,11.78,.48,38,i,-h*.33);for(let h of[.64,8.9,16.4])c(0,h,.24,22.25);for(let h of[-1,1]){let u=h*8.24;o(u,8.2,.12,5.4,16.4,.32,n);for(let d of[11.7,14.4])o(u,d,.38,1.72,1.52,.19,"#f7e2c0");a(u,11.98,.55,.88,.11,e),a(u,6.16,.48,.8,.145,t,Math.PI*2),nn(new Ct(.76,.76,.17,20),r,u-68,6.16,-55.46,Math.PI/2);for(let d of[-1,1])for(let m of[0,.55]){let y=u+d*(2.43-m);o(y,8.47,.46,.46,15.35,.61,e),c(y,15.63,.67,.66,.21)}for(let[d,m,y]of[[16.8,6.18,5.36],[23,4.44,4.42],[27.44,2.42,3.41]]){o(u,d+m/2,-2.18,y,m,5.12,n);for(let g of[-1,1])o(u+g*(y/2-.35),d+m/2,.49,.46,m,.46,e),l(u+g*(y/2-.31),d+m+.64,.39,.193,.72,i,.044);c(u,d+m,.52,y+.39),o(u,d+m,-2.3,y+.37,.32,5.49,e)}f(u,17.56,.52,1.7,3.27,!0,!0),f(u,23.73,.52,1.15,2.37,!0,!0),a(u,28.77,.53,.61,.1,e,Math.PI*2),nn(new Ct(.58,.58,.13,20),r,u-68,28.77,-55.46,Math.PI/2),$n(u-68,30.93,-54.08,1.72,i,1.34),l(u,33.35,-.92,.23,.62,s,.1),Cc(u-68,34.45,-54.08);for(let d=0;d<42;d++){let m=d/41,y=h*(1.87+3.6*m),g=3.58*(1-m)**2+.42;o(y,16.49+g/2,-.33,.101,g,.8,n),o(y,16.49+g,.084,.119,.22,.44,e)}}o(0,18.55,-.18,3.88,4.36,1.12,n),nn(new Ct(1.96,1.96,1.09,28),n,-68,20.66,-54.82,Math.PI/2),a(0,20.63,.46,1.94,.22,e),Cc(-68,23.44,-54.7);for(let h of[-1,1]){for(let u=0;u<3;u++)o(h*(1.85-u*.24),20.42+u*.25,.4,.31,.166,.53,e);l(h*2.06,21.11,.4,.25,.65,i,.031),o(h*.232,18.45,.827,.125,.91,.172,e,h*.47)}o(0,18.18,.45,1.47,2.1,.2,t),a(0,19.2,.58,.75,.137,e),l(0,18.07,.69,.5,1.76,e,.2),$n(-68,19.12,-55.69,.224,e);for(let h of[-5.2,-4.3,-2.61,-1.95,1.95,2.61,4.3,5.2])l(h,12.6,.66,.291,6.48,e),c(h,15.56,.69,.71,.27);a(0,14.93,.66,3.43,.192,e),f(0,10.11,.36,2.68,3.27,!1),o(0,4.61,1.28,10,9.21,2.42,n);for(let h of[-4.73,-2.39,2.39,4.73])l(h,4.45,2.61,.33,8,e),c(h,8.25,2.67,.8),o(h,.55,2.59,.86,1.15,.94,t);c(0,9.11,2.64,10.7,.57);for(let h of[-3.56,3.56])f(h,4.75,2.55,1.3,2.84,!1);f(0,5.04,2.55,2.18,2.02);for(let h=-18;h<=18;h++)o(h*.25,9.96,2.74,.047,1,.05,i);o(0,10.51,2.74,9.18,.089,.1,i),o(0,2.13,2.59,3.19,3.46,.21,"#4c3024");for(let h of[-1,1]){o(h*.81,2.09,2.71,1.43,3.18,.1,"#784431");for(let u of[1.34,2.84])o(h*.81,u,2.79,1.16,1.19,.075,"#563323");o(h*.14,2.06,2.87,.061,.49,.065,s),o(h*.83,4.51,2.68,2.07,.195,.45,e,-h*.34)}c(0,3.98,2.72,3.81);for(let h=0;h<4;h++)o(0,.05+.109*h,4.52-.45*h,6.1-.33*h,.19+.102*h,.55,"#ae9c92");for(let h of[-1,1]){for(let u=0;u<3;u++){let d=h*(3.43+3.46*u);if(o(d,1.51,4.04,.6,3.08,.6,n),c(d,3,4.04,.75,.2),u<2)for(let m=1;m<15;m++)o(d+h*.23*m,1.18,4.03,.056,2.35,.061,i)}for(let u of[.37,1.98])o(h*6.87,u,4.04,7,.087,.08,i)}o(-19,6.3,-5,16,12.6,14,"#d68959");for(let h=0;h<5;h++)for(let u of[1,5,9])f(-12.84-3*h,u,2.05,1.51,2.29,u===1);c(-19,12.61,2.15,16.17),o(-19,13.55,-5,16,1.71,14,"#714233");for(let h of[-9.3,9.47]){l(h,2.39,6,.18,4.8,"#634e41");for(let u=0;u<15;u++){let d=1.66-u*.103;l(h,2.14+u*.55,6,d,2.21,"#30533a",.028);for(let m=0;m<10;m++){let y=m*.628+u*3.21;nn(new Gs(d*.255,1.42,5),["#294535","#3b5a38","#49633f"][(m+u)%3],h-68+.72*d*Math.cos(y),1.72+u*.55+.18*Math.sin(u+m),-61-.72*d*Math.sin(y),-.51*Math.sin(y),0,.51*Math.cos(y))}}}}ax();ox(33,-242,1,"#538b77");function lx(){let n=-90,e=-135;for(let t=-12;t<=12;t+=4)for(let i of[-1,1])for(let s of[2.5,7])_e(n+i*9.69,s,e+t,.088,2.86,.097,"#bfa990"),_e(n+i*9.69,s+.43,e+t,.088,.123,1.54,"#bfa990"),_e(n+i*9.64,s-1.54,e+t,.44,.158,1.98,ln),_e(n+i*9.64,s+1.54,e+t,.42,.15,1.92,bs);for(let t of[-1,1])for(let i=-14;i<=14;i+=4)_e(n+t*9.58,5,e+i,.38,9.85,.59,bs);_e(n,5,e,19,10,30,ts),_e(n,10.25,e,20,.6,31,ln),_e(n,11,e,19,1,30,ua);for(let t=-12;t<=12;t+=4)for(let i of[-1,1])for(let s of[2.5,7])_e(n+i*9.55,s,e+t,.17,2.9,1.52,ci);for(let t of[-6,-2,2,6])Mt(n+t,4.77,-116,.58,9.6,ts),_e(n+t,9.27,-116,1.65,.57,1.65,ln);_e(n,10,-118,16,.9,7,ts),_e(n,3,-119.9,4,6,.35,"#674333");for(let t=0;t<12;t++)_e(n,10.6+t*.22,-118,16-t*1.3,.24,6,ts);_e(n,15,-122,6,12,6,ts),_e(n,20.7,-122,7,.8,7,ln);for(let t=0;t<4;t++){let i=t*Math.PI/2,s=Math.sin(i),r=Math.cos(i);nn(new Ct(1.64,1.64,.18,32),bs,n+s*3,17,-122-r*3,Math.PI/2,i)}Mt(n,22.8,-122,3.8,4.2,ua,1.1,8),Mt(n,26,-122,1.06,4,ua,.1),$n(n,28,-122,.56,"#dba345")}lx();for(let[n,e,t]of[[-47,-66,"\u041F\u041B\u041E\u0428\u0427\u0410 \u0421\u0412\u0410\u0411\u041E\u0414\u042B"],[-4,-193,"\u0412\u0415\u0420\u0425\u041D\u0406 \u0413\u041E\u0420\u0410\u0414"],[137,-205,"\u041C   \u041D\u042F\u041C\u0406\u0413\u0410"]]){Mt(n,1.65,e,.076,3.6,ht),_e(n,3.3,e,4.79,1.02,.15,ht);for(let i of[-1,1])Ts(n,3.3,e+i*.082,t,4.7,i===1?Math.PI:0,"#186081")}for(let[n,e,t,i]of[[-108,-136,12,68],[37,-138,11,38],[-51,-114,12,8],[91,-169,17,51],[96,-247,52,16],[-9,-253,23,8]]){_e(n,-.04,e,t,.22,i,ln),_e(n,.08,e,t-.55,.21,i-.55,"#749648");for(let s of[-1,1])ns(n,e+s*(i/2-3))}for(let[n,e]of[[-63,-122],[-64,-132],[-52,-119],[-37,-116],[5,-174],[33,-186],[67,-198],[109,-200],[124,-231]])Mt(n,2.1,e,.08,4.3,ht),$n(n,4.45,e,.36,"#ffedae"),Rf(n,e+2),Pf(n,e-2,1);function cx(){let n=[23.7,142.9],e=[-31,133],t=-Math.atan2(n[1]-e[1],n[0]-e[0]),i=Math.cos(t),s=Math.sin(t),r=(x,_)=>-3.65+i*x+s*_,o=(x,_)=>-137.95+s*x-i*_,a="#f3f0e8",l="#fffaf0",c="#c2d0d7",f="#554447",h="#4c3128",u="#465964";function d(x,_,P,v,C){x.index||x.setIndex(Array.from({length:x.attributes.position.count},(N,R)=>R)),nn(x,C,r(_,v),P,o(_,v),0,t)}function m(x,_,P,v,C,N,R,b=0){d(Pi.clone().scale(v,C,N).rotateZ(b),x,_,P,R)}function y(x,_,P,v,C,N,R=.13){m(x,_,-C,P,v,R,N)}function g(x,_,P){y(x,_,P+.3,.19,.81,l,1.53);for(let v of[.19,1.04])y(x,_+v,P,.133,1.51,h,.14);for(let v=0;v<=10;v++)y(x+P*(v/10-.5),_+.59,.072,.93,1.51,h,.09);for(let v of[-1,1]){y(x+v*P*.49,_+.57,.17,1.04,1.47,h,.19);for(let C of[.2,1.04])y(x+v*P*.49,_+C,.128,.12,.85,h,1.36)}}function p(x,_,P,v,C){y(x,_,P+.24,2.65+.21,v,l,.22),y(x,_,P+.085,2.65+.08,v+.119,h),y(x,_,P-.126,2.65-.14,v+.166,C?"#d4a46e":u),y(x,_+.96,P-.13,.6,v+.231,C?"#bca886":"#698192",.048),y(x,_,.062,2.65,v+.244,h,.056),y(x,_+.595,P,.105,v+.244,h,.055),y(x,_-1.42,P+.31,.136,v+.217,l,.3)}m(0,8.14,11.4,55.58,16.6,22.8,a),m(0,17.37,11.4,55.9,2,22.95,f),m(0,18.45,11.4,53,.26,21,f),m(0,17.48,1.43,55.72,.27,4.15,f);for(let x of[-19,-8,8,16])m(x,18.81,4,1.08,2.14,1.26,a),m(x,19.9,4,1.32,.18,1.49,f);for(let x=-9;x<=9;x++){let _=x*2.42,P=Math.abs(x)<=2?.5:.13;y(_,10.7,1.69,11.1,P,c,.22);for(let v of[7.96,13.42])p(_,v,1.3,P+.12,(x*7+Math.floor(v))%5===0);for(let v of[-1,1])y(_+.91*v,10.62,.24,10.98,P+.085,l,.28);for(let v=-1;v<=1;v++)y(_+v*.32,10.7,.18,1.96,P+.16,a);y(_,3.11,2.29,3.97,.14,h,.3),y(_,3.1,1.94,3.52,.32,x%4===0?"#715147":u),y(_,3.1,.085,3.57,.43,h),y(_,4.04,2.12,.093,.43,h),x%2===0&&(d(new yn(.41,10,6).scale(1,.6,1),_,16.94,-.055,"#864d38"),y(_,16.9,.43,.18,.43,u))}for(let x of[1.05,5.19,15.8,16.35])y(0,x,55.92,.22,.25,l,.65);for(let x of[-1,1]){let _=x*25.47;y(_,8.75,4.12,16.67,.32,c,.87);for(let P of[-1,1])y(_+1.75*P,8.74,.42,16.7,.81,l,.31);y(_,3.1,2.67,3.91,.82,h);for(let P of[7.96,13.42])p(_,P,1.51,.85,!1);y(_,17.23,4.67,.46,.57,l,1.39),d(new Ct(2.05,2.12,.91,16),_,17.88,1.28,f),d(new yn(2.06,16,10,0,Math.PI*2,0,Math.PI/2).scale(1,.89,1),_,18.31,1.28,f),d(new Ct(.054,.158,3.67,8),_,21.46,1.28,f),d(new yn(.21,8,6),_,20.36,1.28,"#aa8551");for(let P of[4,8])g(x*P*2.42,11.66,2.83);g(x*14.52,5.3,3.08),d(Pi.clone().scale(6.63,.15,3.04).rotateX(-.242),x*4.6,4.57,-1.69,"#49b7c8"),y(x*4.6,4.156,6.65,.36,3.18,"#398695");for(let P of[-1,1])y(x*4.6+3.19*P,2.78,.063,3.29,3,ht,.064)}let T=new Hs;T.moveTo(-6.26,15.65),T.lineTo(-6.17,17.33),T.quadraticCurveTo(-6.1,18,-5.42,18.36),T.lineTo(-.73,20.69),T.quadraticCurveTo(0,21.05,.73,20.69),T.lineTo(5.42,18.36),T.quadraticCurveTo(6.1,18,6.17,17.33),T.lineTo(6.26,15.65),T.closePath(),d(new Jr(T,{depth:2.28,bevelEnabled:!1}),0,0,-.78,l);for(let x of[-1,1])m(x*3.03,19.44,-.69,6.6,.17,.37,f,-x*.452);for(let x of[-1,0,1]){let _=x===0?1.11:.54;y(x*1.36,17.39,_,1.64,.89,h),d(new Ct(_/2,_/2,.16,16).rotateX(Math.PI/2),x*1.36,18.21,-.89,h),y(x*1.36,17.51,_-.17,1.42,.98,u,.064)}g(0,5.32,5.24),m(-37.15,6.02,10.4,18.7,12.32,20.8,"#f2d6a5"),m(-37.15,12.87,10.35,18.94,1.47,21.37,"#a15038");for(let x of[4.2,11.88])y(-37.15,x,18.87,.31,.15,l,.51);for(let x=0;x<6;x++)for(let _ of[2.14,6.35,10.13])p(-29.53-x*3.02,_,1.41,.12,!1);for(let x of[-1,1]){let _=x<0?-46.5:27.79,P=x<0?12:16.3;for(let v=1.6;v<20.5;v+=2.9){m(_+x*.12,P*.49,v+1.32,.24,P,.32,l);for(let C of[2.38,6.45,10.29])m(_+x*.045,C,v,.16,2.77,1.65,l),m(_+x*.149,C,v,.1,2.54,1.4,u),m(_+x*.228,C,v,.09,2.6,.085,h),m(_+x*.228,C+.59,v,.09,.09,1.48,h)}}for(let x=0;x<2;x++){let _=x?20.8:22.8,P=x?-46.5:-27.79,v=x?-27.79:27.79,C=x?3:4;m((P+v)/2,2*C,_+.06,v-P,4*C,.18,x?"#efd5ac":"#e3d6bd");for(let N=0;N<C;N++){let R=2+4*N;m((P+v)/2,R+1.86,_+.18,v-P,.23,.42,l);for(let b=P+1.55;b<v-.66;b+=3.08)m(b,R,_+.19,1.71,2.69,.24,l),m(b,R,_+.35,1.43,2.47,.1,(N+Math.round(b))%6===0?"#d4a46e":"#394952"),m(b,R,_+.44,.075,2.46,.084,h),m(b,R+.54,_+.44,1.47,.077,.083,h),m(b,R-1.41,_+.37,2,.14,.43,l)}}m(-8.5,.39,-5.7,76.3,1.07,11.4,"#c4aea1");for(let x of[-1,1]){m(x*18,.65,-10.52,19.6,.62,2.72,"#8a9750"),m(x*18,1.54,-10.53,19.51,1.31,1.7,"#435f2a");for(let _=0;_<44;_++){let P=x*(8.52+_*.443),v=-10.76+.22*Math.sin(_);vi(pr,r(P,v),1.83,o(P,v),.68,.42+.14*Math.sin(_*5),.84,_%3?"#547130":"#6f8a35")}for(let _=0;_<3;_++){let P=x*(7.65+_*.45),v=-14.3+_*1.46;m(P,.54+_*.14,v,.76,1.34+_*.25,.76,"#c1aa8e"),d(new yn(.357,10,7),P,1.59+_*.27,v,"#ffedae")}}for(let x=0;x<8;x++)m(0,-.062+x*.07,-15.64+x*.565,14.87,.18+.14*x,.583,"#bd8d72");for(let x of[-13,23]){let _=r(x,-9.5),P=o(x,-9.5);Mt(_,3.69,P,.202,6.64,"#6d5644",.13),Cf(_,P,7.3,3.28)}}cx();function hx(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=[],i=(h,u,d,m,y)=>{e.fillStyle=y,e.fillRect(h,u,d,m)};i(0,0,256,256,"#f4ecdd"),i(0,235,256,10,"#fff9ef"),i(0,245,256,9,"#beb9ae"),i(59,38,138,180,"#fff9e8"),i(69,49,118,153,"#3e4343"),i(77,60,103,137,"#607182"),i(76,59,105,26,"#404b56"),i(125,50,6,150,"#342e2e"),i(69,98,117,8,"#403832"),i(48,204,160,11,"#fffaec"),i(52,215,152,7,"#a79f93");let s=new Un(n);s.wrapS=s.wrapT=gi,s.colorSpace=Yt,s.anisotropy=4;function r(h,u,d,m,y,g,p="#64595a"){let T=3.55*y;_e(h,T/2-.18,-u,d-.3,T+.1,m-.3,g);for(let x of[-1,1])for(let _ of[!1,!0]){let P=_?m:d,v=new Zt(P,T),C=v.attributes.uv,N=[],R=new ct(g);for(let b=0;b<4;b++)C.setXY(b,C.getX(b)*Math.max(2,Math.round(P/3.2)),C.getY(b)*y),N.push(R.r,R.g,R.b);v.setAttribute("color",new wt(N,3)),v.rotateY(_?x*Math.PI/2:x>0?0:Math.PI),v.translate(h+(_?x*d/2:0),T/2-.14,u+(_?0:x*m/2)),t.push(v)}_e(h,T,-u,d+.48,.47,m+.48,ur),_e(h,T+1,-u,d+.24,1.63,m+.24,p),_e(h,T+2,-u,d-.89,.84,m-1.68,p);for(let x of[-1,1])_e(h+x*d*.28,T+2.28,-u,1.38,2.53,1.28,"#bfa28a")}let o="#ffdfa3",a="#fff4e5",l="#ebb79d",c="#d1decd";for(let h of[[-43,242,28,14,2,o],[-25,262,29,21,3,a],[-98,271,59,21,3,l],[2,298,33,38,4,a],[64,279,28,21,3,o],[91,302,24,43,3,c],[121,302,30,46,3,l],[-76,332,29,51,3,o],[-47,334,26,19,2,l],[-128,312,36,53,3,c],[50,335,57,29,3,a],[118,66,67,23,8,a],[199,249,38,85,6,o],[195,304,54,25,5,c],[33,369,72,21,6,a],[-71,368,82,18,5,l],[-163,261,25,93,5,a]])r(...h);let f=new pt(Qn(t),new Ht({map:s,vertexColors:!0}));f.receiveShadow=!0,$t.add(f)}hx();function fx(){let t="#fff6e2",i="#fffbed",s="#c7b6a3",r="#9d5046";function o(a,l,c,f,h,u,d,m=0){_e(-72+a,l,-193-c,f,h,u,d,m)}o(0,6.74,15,18.5,13.84,30,t),o(-15.6,4.36,18,12.7,9.12,34,"#f3e1c9");for(let a of[-1,1]){o(4.7*a,15.6,15.6,10.55,.34,29.5,r,-a*.41);for(let l=0;l<6;l++)o(a*9.31,6.57,2+l*4.94,.41,13.25,.51,i),o(a*9.31,7.59,4+l*4.94,.18,5.55,1.62,"#4e5758")}for(let a=0;a<5;a++)o(-20.74+2.52*a,5.25,.87,1.37,2.93,.39,ws),o(-20.74+2.52*a,1.84,.87,1.37,2.93,.39,ws);o(-15.6,9.46,18,13.04,1.77,34.56,r);for(let[a,l,c]of[[14.35,17,1.43],[15.6,14.8,1.26],[17.33,11.3,2.56],[19.37,9.62,1.7],[21,7.1,1.74],[22.39,5.65,1.09],[23.58,3.18,1.39],[24.55,1.4,.66]]){o(0,a,.27,l,c+.16,1.23,t);for(let f of[-1,1])o(f*(l/2-.28),a,-.39,.41,c+.16,.41,i)}for(let[a,l]of[[12.55,19.25],[13.17,19.56],[18.39,11.97],[21.97,7.34],[23.06,5.82]])o(0,a,-.54,l,.33,.61,i),o(0,a+.23,-.56,l+.12,.16,.7,a===13.17?r:s);for(let a of[15.63,19.63]){o(0,a,-.41,1.51,2.18,.29,Fi),nn(new Ct(.75,.75,.29,14),Fi,-72,a+1.09,-193+.41,Math.PI/2);for(let l of[-1,1])for(let c of[1.34,2.2,3.14])o(c*l,a,-.5,.25,3.38,.245,i),o(c*l+.2,a,-.422,.18,3.38,.146,s)}for(let a of[-8,-5.2,-2.65,0,2.65,5.2,8])o(a,6.58,-.33,2.16,10.72,.73,i),o(a,6.58,-.725,1.62,9.97,.12,s),o(a,6.58,-.793,1.4,9.65,.08,t);o(0,3.1,-.89,3.84,6.29,.47,Fi),o(0,6.5,-.9,5.74,.58,.9,ln);for(let a of[-1,1])o(a*2.24,3.28,-.87,.67,6.46,.83,i);for(let a=0;a<5;a++)o(0,.03+a*.086,-3.4+a*.45,7.39-a*.26,.28+a*.17,.48,"#bda590")}fx();for(let[n,e]of[[-35,110],[-50,111],[31,118],[36,130],[37,144],[-53,184],[-42,187],[-30,190],[4,220],[16,216],[57,232],[67,231],[90,242],[116,244]])_e(n,-.039,-e,4,.22,4,"#c7b79c"),_e(n,.083,-e,3.69,.14,3.69,"#749047"),ns(n,-e);for(let[n,e]of[[-22,114],[15,116],[-57,121],[-56,134],[-54,175],[-37,184],[-23,187],[10,205],[49,193],[57,216]]){Mt(n,2.29,-e,.108,4.7,ht,.07),Mt(n,.36,-e,.25,.82,ht,.157),Mt(n,4.5,-e,.18,.13,"#b89660");for(let t of[-1,1])Pn(n,3.76,-e,n+t*.59,4.21,-e,.059,ht),$n(n+.59*t,4.44,-e,.249,"#ffedae");$n(n,4.89,-e,.314,"#ffedae")}for(let n of[-90,-99])_e(0,-.087,n,220,.08,8.96,"#787676");for(let n=-106;n<110;n+=6)for(let e of[-90,-94.5,-99])Math.abs(n+70)>6&&_e(n,-.042,e,3.4,.009,.137,"#fff2cd");for(let n=0;n<13;n++)_e(-5.7,-.04,-86.5-n*1.31,3.44,.01,.72,"#faf1df");for(let n of[-43,-10,17,47])for(let e of[-85.8,-104.1]){Mt(n,4.92,e,.151,10.07,"#696463",.084);for(let t of[-1,1])Pn(n,8.25,e,n+t*1.68,10.15,e,.057,ht),_e(n+t*1.68,10.21,e,.87,.19,.42,"#585554"),_e(n+t*1.68,10.09,e,.79,.08,.35,"#ffedae")}for(let n=-260;n<-150;n+=10)_e(166,1.3,n,.25,2.8,.25,ci),_e(164,3.1,n,4.5,.23,.35,ci);for(let n=0;n<4;n++){let e=-90,t=-122,i=n*Math.PI/2,s=Math.sin(i),r=Math.cos(i),o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.translate(128,128),a.fillStyle="#263338",a.beginPath(),a.arc(0,0,125,0,Math.PI*2),a.fill(),a.fillStyle="#ffe6a8";for(let c=0;c<12;c++)a.fillRect(-4,-114,8,19),a.rotate(Math.PI/6);a.rotate(.93),a.fillRect(-5,-91,10,93),a.rotate(-1.9),a.fillRect(-7,-67,14,70);let l=ki(new Un(o),e+s*3.14,17,t-r*3.14,3.1,3.1,0,i);l.material.alphaTest=.4}var xa=-35.5;_e(5.01,3.79,xa,.27,.83,3.65,"#51352b");Ts(4.865,3.79,xa,"Le Gosse",3.54,-Math.PI/2,"#592033",4.62);for(let n of[-1,1])Mt(4.91,.41,xa+1.62*n,.204,.73,"#79533b",.317),ro(4.91,1.043,xa+1.62*n,.364);for(let n of[[-7.3,11.89,"\u041A\u043D\u0456\u0433\u0456"],[-7.3,40,"\u041A\u0432\u0435\u0442\u043A\u0456"],[5.94,54.74,"\u2116 8"],[6,75.11,"\u2116 10"],[5.55,39.42,"\u2116 6"],[5.2,15.21,"\u0410\u0440\u043A\u0430"]])J_(...n);for(let[n,e]of[[-7.3,42],[6.1,99],[5.2,18],[5.55,44],[6,84],[-7,110],[-13,-22],[5.45,-40]]){let t=Math.sign(n);Pn(n,4.11,e,n-t*.69,4.11,e,.028,ht),Pn(n-t*.04,3.79,e,n-t*.48,4.11,e,.021,ht);for(let i of[-1,1])Pn(n-t*.59,4.1,e,n-t*.59,3.44,e+i*.235,.009,ht);Mt(n-t*.59,3.33,e,.176,.26,"#694024",.277),ro(n-t*.59,3.5,e,.337,!0)}for(let[n,e]of[[-5.84,15],[-5.81,46],[-5.86,115],[5.2,105],[-5.85,-24]]){Mt(n,.451,e,.227,.768,ci,.283),Mt(n,.838,e,.295,.05,"#1c2c2b"),Mt(n,.867,e,.211,.012,"#121916");for(let t=0;t<16;t++){let i=t*Math.PI/8;Pn(n+.226*Math.sin(i),.149,e+.226*Math.cos(i),n+.272*Math.sin(i),.775,e+.272*Math.cos(i),.022,"#905233")}}for(let[n,e]of[[-6,104],[5,93],[-5,55],[-5,20],[-5,-29]])for(let t=0;t<12;t++){let i=n*.65+(gt()-.5)*1.6,s=e+gt()*4;vi(pr,i,Math.abs(i)<3.14?.012:.07,s,.043,.009,.079,t%3===0?"#87673c":"#877a39",Jn(0,gt()*6))}K_();var da=new Map,gp=[];for(let n of Bc){n.computeBoundingSphere();let e=n.boundingSphere.center,t=Math.round(e.x/32)+","+Math.round(e.z/26)+(n.boundingSphere.radius<.76?"d":"");da.has(t)||da.set(t,[]),da.get(t).push(n)}for(let[n,e]of da){let t=new pt(Qn(e),Ef);t.castShadow=t.receiveShadow=!0,t.geometry.computeBoundingSphere(),$t.add(t),n.endsWith("d")&&gp.push(t)}Bc.length=0;da.clear();Oc.length=0;var ei=new Zs(16772041,3.15),vf=new qs(15069183,14009789,1.21);ei.castShadow=!0;Mi.shadowMap.enabled=!0;Mi.shadowMap.type=Sl;Mi.shadowMap.autoUpdate=!1;Object.assign(ei.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:360});ei.shadow.camera.updateProjectionMatrix();ei.shadow.mapSize.set(2048,2048);ei.shadow.normalBias=.029;ei.shadow.bias=-55e-6;$t.add(ei,ei.target,vf);var Cn=!1,mr=-100;Le("day").onclick=()=>{Cn=!Cn,Le("day").textContent=Cn?"\u0414\u0435\u043D\u044C":"\u0412\u0435\u0447\u0435\u0440",Ms.material.uniforms.dusk.value=Cn?1:0,$t.fog.color.set(Cn?7626117:16773080),vf.color.set(Cn?9868505:15069183),vf.intensity=Cn?1.52:1.21,ei.color.set(Cn?16751696:16772041),ei.intensity=Cn?1.16:3.15,rr.material.opacity=Cn?.18:.54,Ef.emissiveIntensity=Cn?1.7:0,mr=-100,Bn=!0};var _p=[],xp=[],Zd=[["#c5663d","#22354a","#512e22","#d6986f","#eddec0"],["#446782","#c2a178","#c79153","#efb893","#f1e5d4"],["#e7dcc7","#496977","#432a24","#b9734c","#7c4934"],["#456558","#263243","#986033","#eab38a","#dbc9b9"],["#f0b551","#31415f","#372a28","#be8159","#f6f0de"],["#914454","#765449","#252329","#d79769","#272b30"]],ya=[new yn(1,10,8),new Ct(.84,1,1,8),new li(1,.071,6,24),Pi].map(n=>{let e=new $i(n,new Ht,1700);return e.count=0,e.frustumCulled=!1,e.receiveShadow=!0,e.instanceMatrix.setUsage(Xh),$t.add(e),e}),sr=new dn,_f=new Map,xf=new G,Jd=new Zn,If=[],Lf=[],$d=[],Ri=!1,aa=!1;function gr(n,e,t,i=null){let s={id:n,mode:e,room:i,pos:new G};e!=="friend"&&If.push(s);let r=e==="server",o=i?.moving||ya,a=e==="bike",l=e==="sit",c=e==="bench",[f,h,u,d,m]=r?["#fcf7e9","#25242a","#4b2d21","#e9aa7a","#241a17"]:Zd[n%Zd.length],y=r||l||a||c?1:.92+n%5*.032,g=new dn,p=new pt(new Zt(1.23,1.65),Nf);p.rotation.x=-Math.PI/2,(i?.scene||$t).add(p),i||xp.push(p);function T(v,C,N,R,b,F,ie,ne,J){let he=o[v],re=he.count++;sr.position.set(N,R,b),sr.scale.set(F,ie,ne),J?sr.quaternion.copy(J):sr.quaternion.identity(),sr.updateMatrix(),sr.matrix.premultiply(g.matrix),he.setMatrixAt(re,sr.matrix),_f.has(C)||_f.set(C,new ct(C)),he.setColorAt(re,_f.get(C))}function x(v,C,N,R,b,F,ie,ne){T(0,v,C,N,R,b,F,ie,ne)}function _(v,C,N,R,b=1){let[F,ie,ne]=C,[J,he,re]=N;xf.set(J-F,he-ie,re-ne);let ge=xf.length();Jd.setFromUnitVectors(po,xf.normalize()),T(1,v,(F+J)/2,(ie+he)/2,(ne+re)/2,R,ge,R*b,Jd)}function P(v,C){let N=v*6.4+(C<0?Math.PI:0);return[.127*C,.385+.17*Math.cos(N),.016+.17*Math.sin(N)]}(i?.actors||_p).push(v=>{let C=i?f:Ri?["#735134","#293134","#766044"][n%3]:Be.era===2050?["#299d92","#e2d9bb","#274573"][n%3]:f,N=n%2?1:-1,R=a?3.85:1.037+.061*(n%5),b=(n*27.6+R*v)%211,F=N>0?148-b:b-63,ie=a?N*2.16:N*4.34,ne=N>0?0:Math.PI;if(!t&&!a&&N>0&&n<10)for(let[De,Se]of[[37.5,.41],[52.55,.17],[86,.12]])ie-=Se*(1-Nn.smoothstep(Math.abs(F-De),1.32,3.97));if(e==="friend"&&!t.active){p.visible=!1;return}if(e==="friend"?(ie=t.x,F=-t.z,ne=t.angle):e==="avenue"?[ie,F,ne]=t(v,R):r?(ie=t.x,F=-t.z,ne=t.angle):t?[ie,F,ne]=t:n>=10&&(ie=(n-10)*23-63,F=-181+Math.sin(v*.121+n)*6,ne=Math.cos(v*.121+n)>0?Math.PI:0),a&&Math.abs(et.position.z+F)<8){let De=N*et.position.x;ie-=N*1.27*Nn.smoothstep(De,1.23,2.15)*(1-Nn.smoothstep(Math.abs(et.position.z+F),.8,8))}let J=e==="avenue"?.094:i?0:!a&&Math.abs(Math.abs(F-135)-7.2)<1.71?.139:Math.abs(F-135)<5.5?.085:a?.013:F<-81?0:.065;g.position.set(ie,J,-F),s.pos.copy(g.position);let he=g.position.distanceToSquared(et.position);if(p.visible=!!i||he<1600,!i&&he>2025)return;p.position.set(ie-.22,J+.018,-F-.19);let re=!!i||he<361,ge=!a&&!l&&!c,ae=r?t.stride:v*(Math.PI*R/.68)+n,fe=r&&!t.walking?0:ge?.033*Math.cos(2*ae):.003*Math.sin(v*3+n),Me=(v+n*2.31)%(6.6+n%4*.55),Ue=l?Nn.smoothstep(Me,.85,2.35)*(1-Nn.smoothstep(Me,3.51,5.05)):0,He=l?Nn.smoothstep(Me,2.1,2.74)*(1-Nn.smoothstep(Me,3.08,3.72)):0,Te=(l||c?.551:a?.979:.928)+fe,ce=Te+(a?.412:.503),we=a?.302:l?.095+.039*Ue:c?-.049:.042;g.rotation.y=ne,g.scale.setScalar(y),g.updateMatrix();let Xe=n%3===1&&!a;x(h,0,Te,0,.176,.14,.124);let Ie=Math.atan2(we,ce-Te);x(C,0,(Te+ce)/2,we/2,.191,Xe?.409:.356,.142,Jn(Ie)),x(C,0,ce-.043,we,.22,.124,.132,Jn(Ie)),Xe&&x(C,0,Te+.04,0,.195,.191,.145),_(d,[0,ce,we],[0,ce+.16,we+.029],.068);let qe=ce+.224+Math.sin(v*2+n)*.005-.017*Ue+.009*He,nt=we+.052,$e=Math.sin(v*.83+n)*.028*(1-Ue);if(x(d,0,qe,nt,.099,.136,.112),x(u,0,qe+.062,nt-.026,.112,.103,.119),x(u,0,qe+.014,nt-.078,.098,.112,.073),n%3===1&&!a&&(x(u,0,qe+.062,nt-.143,.069,.064,.068),x(u,0,qe-.018,nt-.126,.079,.145,.05)),a&&(x("#ddaa47",0,qe+.112,nt,.136,.082,.167),T(3,ht,0,qe+.077,nt+.123,.2,.018,.112)),re){x(d,$e,qe-.009,nt+.106,.018,.026,.021),x("#9b5244",$e,qe-.054,nt+.101,.027,.005,.006);for(let De of[-1,1])x(d,De*.101,qe,nt,.019,.032,.018),x("#372924",De*.039+$e,qe+.017,nt+.102,.011,.008,.006),x(u,De*.039+$e,qe+.04,nt+.098,.021,.005,.009);if(x(ur,0,ce+.035,we,.102,.028,.101),ge&&!r&&n%2===0){x("#635042",0,ce-.184,we-.184,.167,.222,.086);for(let De of[-1,1])_("#604b37",[De*.144,ce+.049,we-.054],[De*.143,ce-.078,we+.099],.022);for(let De of[-1,1])_("#604b37",[De*.143,ce-.078,we+.099],[De*.131,ce-.29,we+.084],.022)}}for(let De of[-1,1]){let Se=ae+(De===1?0:Math.PI),be=r&&!t.walking?0:Math.sin(Se),D=a?P(v,De):l||c?[De*.128,.1,.494]:[De*.101,.1+(r&&!t.walking?0:.15*Math.max(0,Math.cos(Se))),.331*be],Ae=Te-D[1],A=D[2],z=Math.hypot(Ae,A),k=Math.sqrt(Math.max(3e-4,.452**2-z**2/4)),Q=[De*.111,Te-Ae*.5+k*A/z,A*.5+k*Ae/z];(l||c)&&(Q=[De*.128,.536,.393]),_(h,[De*.092,Te,0],Q,.109,.98),_(h,Q,D,.078),x(h,...Q,.084,.088,.085),x(m,D[0],D[1]-.037,D[2]+.051,.071,.058,.144),re&&x(bs,D[0],D[1]-.077,D[2]+.053,.073,.018,.145);let X=[De*.236,ce-.281,we-.057-.136*be],E=[De*.213,Te-.031,.083-.279*be];if(a&&(X=[De*.258,1.194,.47],E=[De*.248,1.076,.628]),c&&(X=[De*.207,Te+.213,.102],E=[De*.119,.646,.391]),l&&(X=[De*.243,Te+.198,.127],E=[De*.161,.872+.011*Math.sin(v+n),.402+.024*Math.sin(v*.74+n)],De===1)){let K=n===20||n===22||n===27,le=K?0:-.51*He,ve=Math.sin(Ue*Math.PI),xe=.129*(1-Ue)+.015*Ue,We=Nn.lerp(K?.873:.877,qe-(K?.052:.067),Ue)+.059*ve,Ne=Nn.lerp(.533,nt+(K?.147:.187),Ue)-.042*ve;if(X=[.276+.039*ve,.811+.112*Ue,.194+.036*Ue],E=[xe+(K?.074:.099),We-.009,Ne],K)for(let S=-2;S<=2;S++){let H=1-.155*Math.abs(S);x(S%2?"#ce7028":"#f3a744",xe+.036*S,We,Ne-.008*S*S,.038,.044*H,.052*H,Jn(0,.32*S))}else{let S=Jn(le),H=Math.cos(le),V=Math.sin(le);T(1,"#fff5e8",xe,We,Ne,.066,.097,.066,Jn(le+Math.PI)),x("#582d1b",xe,We+.049*H,Ne+.049*V,.059,.003,.059,S),x("#e4ad68",xe,We+.052*H,Ne+.052*V,.036,.002,.035,S),T(2,ur,xe+.069,We,Ne,.037,.037,.069,S),T(2,ur,xe,We+.05*H,Ne+.05*V,.063,.063,.063,Jn(le+Math.PI/2))}}c&&n%2===0&&(E=[De*.11,Te+.17,.346],De===1&&T(3,"#f4e6cf",0,Te+.194,.366,.306,.016,.203,Jn(-.48))),ge&&!r&&n%4===1&&De===1&&(X=[De*.232,Te+.231,.029],E=[De*.131,Te+.31,.267],T(3,ci,...E,.077,.139,.018,Jn(-.44))),r&&(De===1&&(T(3,"#632936",0,Te-.045,.137,.361,.58,.061),T(3,"#622334",0,Te+.242,.144,.265,.29,.058,Jn(.064)),T(3,"#d4af69",0,Te+.318,.186,.113,.032,.012),T(3,"#391e2a",0,ce+.05,.14,.154,.047,.034)),t.carrying&&De===t.side?(X=[De*.254,1.062,.117],E=[De*.245,1.054,.432]):t.walking||(X=[De*.242,1.114,-.01],E=[De*.166,.936,.198]));let w=Xe||n%3===0;_(C,[De*.175,ce-.019,we],X,.079),x(C,De*.177,ce-.036,we,.081,.083,.088),_(w?C:d,X,E,.054),x(w?C:d,...X,.06,.06,.06),x(d,...E,.044,.064,.043)}if(a){for(let Se of[-1,1]){let be=Se*.562+.05;T(2,"#1c2026",0,.35,be,.325,.325,.325,Jn(0,Math.PI/2));for(let D=0;D<6;D++){let Ae=v*11+D*Math.PI/6,A=.32*Math.sin(Ae),z=.32*Math.cos(Ae);_("#898e90",[0,.35+A,be+z],[0,.35-A,be-z],.004)}}let De="#de6227";for(let[Se,be]of[[[0,.35,-.512],[0,.862,-.044]],[[0,.35,-.512],[0,.34,0]],[[0,.34,0],[0,.81,.501]],[[0,.34,0],[0,.892,-.044]],[[0,.35,.612],[0,1.08,.529]],[[0,.816,.5],[0,.862,-.044]]])_(De,Se,be,.026);_(ht,[-.289,1.077,.626],[.289,1.077,.626],.02),_(ht,[0,1.077,.626],[0,1.077,.52],.022),_(ht,P(v,-1),P(v,1),.018),x(ht,0,.89,-.04,.115,.043,.151)}})}var Rc=document.createElement("canvas");Rc.width=Rc.height=64;var Df=Rc.getContext("2d"),Uf=Df.createRadialGradient(32,32,0,32,32,32);Uf.addColorStop(0,"#201511ad");Uf.addColorStop(1,"#20151100");Df.fillStyle=Uf;Df.fillRect(0,0,64,64);var Nf=new _n({map:new Un(Rc),transparent:!0,depthWrite:!1});for(let n=0;n<17;n++)gr(n,n==8||n==9?"bike":"walk");for(let[n,e,t]of dp)gr(n,"sit",[-7.54,e+t*.865,t>0?0:Math.PI]);for(let[n,e]of[[24,24],[25,102],[26,-32]])gr(n,"bench",[-6.02,e,Math.PI/2]);function ux(){let n=Math.PI,e=n/2,t=[-1,1],i=new Map,s=new Map,r=[Pi,new Ct(1,1,1,10),new $r(1,0),new li(1,.083,5,16,n),new Gs(1,1,8),new yn(1,10,6),new Zt(1,1)],o=new dn,a=[],l=[],c=[],f="#ffefd3",h="#233338",u="#32363a",d="#c3924f",m="#38484a",y="#853f2e",g="#ffedae",p="#405c24",T=16222,x=()=>(T=T*16807%2147483647,T/2147483647);function _(S,H,V,B,j,te,Y,ue,U=0,Z=0,I=0){S<=2&&V+te*.5>.38&&V-te*.5<1.86&&Lf.push([H,B,S?j:j*.5,S?Y:Y*.5,Math.cos(U),Math.sin(U),aa]);let $=V<.4&&Math.max(j,Y)>9||Math.max(j,te,Y)>4?360:Math.max(j,te,Y)>1.4?174:80,W=[Math.floor(H/65),Math.floor(B/60),S,$,ue===g,aa].join();i.has(W)||i.set(W,{kind:S,range:$,bulb:ue===g,parking:aa,list:[]}),o.position.set(H,V,B),o.rotation.set(I,U,Z,"YXZ"),o.scale.set(j,te,Y),o.updateMatrix(),s.has(ue)||s.set(ue,new ct(ue)),i.get(W).list.push([o.matrix.clone(),s.get(ue)])}let P=(...S)=>_(0,...S),v=(S,H,V,B,j,te)=>_(1,S,H,V,B,j,B,te),C=(S,H,V,B,j)=>_(5,S,H,V,B,B,B,j);function N(S,H,V,B,j,te,Y,ue){let U=B-S,Z=te-V,I=Math.hypot(U,Z);P((S+B)/2,(H+j)/2,(V+te)/2,Math.hypot(I,j-H),Y,Y,ue,Math.atan2(-Z,U),Math.atan2(j-H,I))}function R(S,H,V){let B=document.createElement("canvas");B.width=S,B.height=H,V(B.getContext("2d"),S,H);let j=new Un(B);return j.colorSpace=Yt,j.anisotropy=4,j.wrapS=j.wrapT=gi,j}let b=new Map;function F(S,H,V,B,j,te,Y=0,ue=1,U=1,Z=!1,I=0){b.has(S)||b.set(S,new Map);let $=b.get(S),W=Math.floor(H/110)+","+Math.floor(B/110);$.has(W)||$.set(W,[]);let M=new Zt(j,te),O=M.attributes.uv;for(let q=0;q<4;q++)O.setXY(q,I+O.getX(q)*ue,O.getY(q)*U);Z&&M.rotateX(-e),M.rotateY(Y),M.translate(H,V,B),$.get(W).push(M)}let ie=Ss(!0),ne=Ss(!1);ie.repeat.set(1,1),ne.repeat.set(1,1);let J=R(768,768,(S,H,V)=>{S.fillStyle="#625f5e",S.fillRect(0,0,H,V);for(let B=0;B<83e3;B++)S.fillStyle=B%3?"#231f211e":"#eee7ce29",S.fillRect(H*x(),x()*V,1+x()*3,1.9);for(let B=0;B<5;B++){let j=x()*H,te=x()*V;S.beginPath(),S.moveTo(j,te);for(let Y=0;Y<17;Y++)S.lineTo(j+=x()*17-6,te+=x()*17-5);S.strokeStyle="#28232979",S.stroke()}});function he(S,H,V,B,j,te,Y=0){F(S,H,te,V,B,j,Y,B/5.4,j/5.4,!0)}he(ie,-420,-50,1150,960,-.205);function re(S,H,V,B,j,te=J,Y=.003){let ue=Math.atan2(S-V,H-B),U=Math.hypot(V-S,B-H);he(te,(V+S)/2,(B+H)/2,j,U+.16,Y,ue)}function ge(S,H,V,B,j,te,Y="#17516b",ue=5,U="#fff3d6"){let Z=R(512,Math.round(512/ue),($,W,M)=>{$.fillStyle=Y,$.fillRect(0,0,W,M),$.strokeStyle=U,$.lineWidth=2,$.strokeRect(6,6,W-12,M-12),$.fillStyle=U,$.font="bold "+M*.58+"px Arial",$.textAlign="center",$.textBaseline="middle",$.fillText(S,256,M*.535,470)}),I=new pt(new Zt(j,j/ue),new _n({map:Z}));I.position.set(H,V,B),I.rotation.y=te,$t.add(I),l.push(I)}function ae(S,H,V){return R(1536,400,(B,j,te)=>{let Y=(ue,...U)=>{B.fillStyle=ue,B.fillRect(...U)};Y(S,0,0,j,te);for(let ue=0;ue<10;ue++)for(let U=-1;U<18;U++){let Z=U*96+ue%2*48;Y(x()>.5?"#4426170e":"#ffefd922",Z,ue*40,96,40),Y("#4c261214",Z,ue*40,96,1.7),Y("#61331412",Z,ue*40,1.9,40)}for(let ue=0;ue<4;ue++){B.save(),B.translate(ue*384,0);let U=V?276:161,Z=(384-U)/2,I=V?72:61,$=V?297:232;Y("#563e312f",Z-18,I-5,U+44,$+41),Y(H===2?"#d8c6a5":"#f6dfbd",Z-12,I-13,U+24,$+26),Y("#624d3e",Z-5,I-5,U+10,$+10);let W=B.createLinearGradient(0,I,0,I+$);W.addColorStop(0,"#23353e"),W.addColorStop(.28,"#607d8c"),W.addColorStop(.74,"#a5ac9e"),W.addColorStop(1,"#46545a"),Y(W,Z,I,U,$);for(let O=0;O<6;O++){let q=I+$*(.42+.21*x()),ee=Z+U*O/6;Y("#253033bc",ee,q,U/6+1,I+$-q),O%2&&Y("#d6ad7566",ee+6,q+16,11,20)}if(!V&&ue!==2)for(let O of t)B.fillStyle=ue===0?"#fbddbd99":"#c1c4b579",B.beginPath(),B.moveTo(192+O*80,I),B.lineTo(192+O*23,I),B.lineTo(192+O*59,I+144),B.lineTo(192+O*42,I+$),B.lineTo(192+O*80,I+$),B.fill();if(V){Y("#1b1e23aa",Z,I+95,U,199);for(let O=0;O<3;O++){let q=Z+48+82*O;Y("#e2ae63",q-22,111,44,6),Y("#ffebbf",q-15,117,30,3);let ee=(H+ue+O)%5,ye=["#b75643","#bc905e","#83a196","#ebcb84","#d1b396","#78383e"];if(ee===0||ee===4)for(let pe=0;pe<3;pe++){Y("#a67549",q-32,204+pe*38,64,5);for(let Ge=0;Ge<7;Ge++){let Oe=11+19*x();Y(ye[Math.floor(x()*6)],q-30+Ge*8,204+pe*38-Oe,6,Oe)}}else ee===2?(Y("#b7a284",q-3,178,6,116),Y("#eaca92",q-10,168,20,18),B.fillStyle=ye[H%6],B.beginPath(),B.moveTo(q-10,187),B.lineTo(q+9,187),B.lineTo(q+28,272),B.lineTo(q-26,272),B.fill()):(Y("#bd986f",q-29,195+ee*12,58,82-ee*12),Y("#492e26",q-26,198+ee*12,52,76-ee*12),Y(ye[(ue+O)%6],q-20,205+ee*12,40,62-ee*12),Y("#fff7d9",q-16,216+ee*12,32,4));let Ce=B.createRadialGradient(q,149,3,q,149,61);Ce.addColorStop(0,"#ffc77466"),Ce.addColorStop(1,"#ffd38900"),Y(Ce,q-40,114,80,109),Y("#261e19",q-33,287,67,9)}Y("#ffe8bc",Z+29,346,U-58,4)}let M=V?"#302923":"#483b31";for(let O=0;O<=(V?3:2);O++)Y(M,Z-4+U*O/(V?3:2),I,8,$);for(let O of[0,.28,1])Y(M,Z,I+$*O-4,U,8);Y("#fff3d536",Z+9,I+7,4,$-14),V&&(B.fillStyle="#acc0cb24",B.beginPath(),B.moveTo(Z+87,I),B.lineTo(Z+170,I),B.lineTo(Z+79,I+$),B.lineTo(Z,I+$),B.fill()),Y("#44352755",Z-6,I+2,U+9,17),Y("#76594666",Z-21,I+$+21,U+39,14),Y(f,Z-22,I+$+8,U+44,12),B.restore()}for(let ue=0;ue<42e3;ue++)Y(ue%2?"#351a1312":"#fff6df18",x()*j,x()*te,2.1,1.6)})}let fe=[["#db9971","#a16d50","#86573e"],["#f0d8ac","#b89e83","#6c5646"],["#dfc9b5","#a49888","#736252"],["#f7edda","#bea691","#796555"],["#e4be86","#a37958","#8c5843"],["#ced6cc","#9caba2","#68736a"],["#f1c5b2","#bd8772","#8f6156"],["#f7e8cb","#bb6649","#763c30"]].map(([S,H,V],B)=>({base:S,lower:H,trim:V,map:ae(S,B,!1),shop:ae(H,B,!0)}));function Me(S,H,V,B,j,te,Y="",ue="",U="",Z=13){let{base:I,lower:$,trim:W,map:M,shop:O}=fe[te],q=Math.cos(V),ee=Math.sin(V),ye=U==="grand"?4.12:3.6,Ce=4.94+(j-1)*ye,pe=(tt,Re)=>S+q*tt+ee*Re,Ge=(tt,Re)=>H-ee*tt+q*Re;function Oe(tt,Re,it,Pe,ke,je,Vt,Wt=0){P(pe(tt,it),Re,Ge(tt,it),Pe,ke,je,Vt,V,Wt)}function at(tt,Re,it,Pe,ke,je,Vt=6){ge(tt,pe(Re,Pe),it,Ge(Re,Pe),ke,V,je,Vt)}function ft(tt,Re,it,Pe){Oe(0,tt,Re*.5-.025,B+Re*.4,it,Re,Pe)}let Tt=Math.max(3,Math.round(B/(U==="grand"?4.7:3.82))),bt=B/Tt;Oe(0,Ce/2-.16,-Z/2-.046,B-.03,Ce+.39,Z,I),F(M,S,(4.94+Ce)/2,H,B,Ce-4.94,V,Tt/4,j-1),F(O,S,2.46,H,B,4.94,V,Tt/4),ft(.207,.214,.48,W),ft(4.81,.29,.26,W),ft(5.04,.41,.164,f),ft(Ce-.21,.42,.26,W),ft(Ce+.026,.64,.24,f),ft(Ce+.33,.94,.245,I);let hn=["palace","grand","gum","bank","hotel"].includes(U);if(Oe(0,Ce+.7,-Z/2,B+.32,.51,Z+.47,W),hn){Oe(0,Ce+1.55,-1.14,B,.18,.45,f);for(let tt=0;tt<Tt*3;tt++)Oe((tt+.5)*bt/3-B/2,Ce+1.17,-1.12,.24,.67,.29,I)}else Oe(0,Ce+1.23,-Z/2,B-.49,1.12,Z-.74,"#594944"),Oe(0,Ce+1.98,-Z/2,B-.88,.66,Z*.58,"#725344");for(let tt of[-B*.28,B*.34])Oe(tt,Ce+1.88,-5,1.18,2.58,1.13,$);for(let tt of t)for(let Re=0;Re<3;Re++)Oe(tt*(B/2-.43),1.18+Re*1.44,.164,.77,1.41,.42,$);for(let tt=0;tt<Tt;tt++){let Re=(tt+.5)*bt-B/2,it=Math.abs(Re)<bt*1.51;if((tt===Math.floor(Tt/2)||tt%7===2&&Tt>9)&&U!=="bank"){let Pe=["#5c3524","#3e2722","#303637","#2e514b"][te%4];Oe(Re,1.65,.2,2.29,3.13,.23,Pe);for(let ke of t)Oe(Re+ke*.512,2.02,.336,.89,1.899,.071,"#263b40"),Oe(Re+ke*.512,.716,.34,.845,.487,.06,W),Oe(Re+ke*.512,2.656,.386,.91,.068,.039,d),Oe(Re+ke*.114,1.547,.435,.052,.688,.106,d),Oe(Re+ke*1.24,1.596,.243,.18,3.02,.421,f);for(let ke=0;ke<2;ke++)Oe(Re,.09+ke*.104,.44,2.836,.168,1.25-ke*.47,ke?$:W)}if(U==="bank"||U==="hotel"||U==="gum"){Oe(Re,Ce-.618,.21,bt*.92,.237,.446,f);for(let Pe=-2;Pe<=2;Pe++)Oe(Re+Pe*bt*.186,Ce-.934,.228,.234,.477,.46,I);Oe(Re,5.61,.102,bt,.474,.271,W)}if(U==="hotel")for(let Pe of t)Oe(Re+Pe*bt*.443,Ce*.524,.206,.21,Ce*.81,.309,f),Oe(Re+Pe*bt*.443,Ce-1.86,.236,.47,.331,.391,f);if(Oe(Re,2.53,.061,bt*.744,.104,.169,h),Oe(Re,4.08,.12,bt*.764,.15,.38,f),U==="arcade"||U==="awn"||U==="gum"||U==="palace"){_(3,pe(Re,.213),3.02,Ge(Re,.213),bt*.394,bt*.395,.98,W,V);for(let Pe of t)Oe(Re+Pe*bt*.406,1.53,.194,.337,3.04,.43,W);if(U==="awn"||U==="gum"&&tt%3){for(let Pe=-3;Pe<=3;Pe++)Oe(Re+Pe*.389,3.54,.65,.39,.161,1.44,U==="awn"?Pe%2?"#27675b":"#1a554c":Pe%2?"#8e2621":"#b63b32");Oe(Re,3.343,1.298,2.717,.38,.133,U==="awn"?"#1b5c50":"#932c27")}}else(tt%2===0||hn)&&Oe(Re-bt*.5,2.5,.123,.49,4.95,.36,$);for(let Pe=0;Pe<j-1;Pe++){let ke=4.94+Pe*ye;if(Oe(Re,ke+ye*.23,.115,1.94,.122,.349,f),(Pe===0||Pe===j-2&&hn)&&Oe(Re,ke+ye*.9,.117,2.01,.128,.32,I),U==="museum"||U==="swan"||U==="academy"){for(let je of t)Oe(Re+je*.893,ke+ye*.535,.118,.139,ye*.617,.273,f);if(Oe(Re,ke+ye*.866,.178,2.112,.204,.384,f),U==="swan"&&tt===Tt-1){_(1,pe(Re,.1),ke+.13,Ge(Re,.1),1.57,.32,1.57,f);for(let je=-4;je<=4;je++){let Vt=je*.36,Wt=1.476*Math.cos(Vt),Ee=1.476*Math.sin(Vt);v(pe(Re+Ee,Wt),ke+.759,Ge(Re+Ee,Wt),.051,1.014,m),Oe(Re+Ee,ke+1.245,Wt,.58,.108,.55,f)}}}if(Pe===0&&it&&U!=="bank")for(let je of t)Oe(Re+je*.5,ke+ye*.92,.172,1.08,.121,.361,f,-je*.324);if((hn&&it||tt%4===1||U==="hotel"&&tt%2===0)&&Pe>0&&(Pe%2||U==="hotel")&&U!=="bank"){Oe(Re,ke+.352,.502,2.34,.208,1.218,f);for(let je of[.53,1.354])Oe(Re,ke+je,1.07,2.16,.068,.074,m);for(let je=-4;je<=4;je++)Oe(Re+.26*je,ke+.929,1.071,.041,.88,.057,m);for(let je of t)Oe(Re+1.035*je,ke+1.35,.57,.072,.067,1.04,m),Oe(Re+.75*je,ke+.112,.44,.183,.437,.61,W);x()<.24&&Oe(Re,ke+.729,.916,1.74,.35,.24,p)}}if(U==="bank"||U==="grand"&&it){let Pe=Re-bt*.5;v(pe(Pe,.26),Ce*.47,Ge(Pe,.26),.378,Ce*.91,I);for(let ke of[1,Ce-1.42])Oe(Pe,ke,.438,1.12,.51,.97,f)}}if(U==="hotel"){Oe(0,Ce+1.81,-1.94,B*.46,2.38,3.92,f),Oe(0,Ce+3.19,-1.94,B*.48,.37,4.21,m),Oe(0,4.18,1.72,10.7,.281,3.57,m);for(let tt of t)v(pe(4.6*tt,2.55),2,Ge(4.6*tt,2.55),.101,4.2,d),Oe(tt*2.44,4.7,1.73,5.39,.174,3.66,m,-tt*.184);for(let tt=-B*.42;tt<B*.47;tt+=5)Oe(tt,Ce+1.86,-1.51,1.65,1.89,1.76,u)}if((U==="gum"||U==="hotel"||U==="palace")&&at(U==="gum"?"\u0413\u0423\u041C":U==="hotel"?"\u0415\u0412\u0420\u041E\u041F\u0410":"\u0423\u041D\u0406\u0412\u0415\u0420\u0421\u0410\u041C",0,Ce+1.62,.37,U==="hotel"?12:9,U==="gum"?"#9f2725":"#194564",U==="gum"?3.7:5.3),ue){let tt=Math.min(B*.69,Math.max(5.1,ue.length*.64));at(ue,0,4.599,.562,tt,["#224949","#523b33","#8d392a","#173c61"][Tt%4],tt/.709)}Y&&at(Y,-B*.5+1.518,3.12,.623,2.81,"#16496e",5.94);for(let tt of t)if(B>25){let Re=tt*(B*.5-.657);v(pe(Re,.364),Ce/2,Ge(Re,.364),.086,Ce,W)}}function Ue(S,H,V,B,j,te,Y,ue=""){Me(-(S+H)/2,V,V<76?0:n,H-S,B,j,te?"\u041B\u0415\u041D\u0406\u041D\u0410  "+te:"",Y,ue)}Ue(80,117,56,3,1,"","\u041C\u0423\u0417\u042B\u0427\u041D\u0410\u042F \u0428\u041A\u041E\u041B\u0410"),Ue(118,168,55,4,4,"","\u041A\u041D\u0406\u0413\u0406");let He={};function Te(S){return He[S]||(He[S]=cp.load(G_[S],()=>{Bn=!0})),He[S]}function ce(S,H,V,B){let j=($,W)=>S+$*Math.cos(V)+W*Math.sin(V),te=($,W)=>H-$*Math.sin(V)+W*Math.cos(V),Y=($,W,M,O,q,ee,ye)=>P(j($,M),W,te($,M),O,q,ee,ye,V),ue=($,W,M,O)=>Y(0,$,.02,B+.09,M,W,O),U=($,W,M)=>F(Te($),j(0,.062),W,te(0,.062),B,M,V),Z=($,W,M,O,q,ee)=>ge($,j(W,.27),M,te(W,.27),O,V,q,ee);function I($,W,M,O){Y($,W,O/2,M,.14,O,f),Y($,W+.9,O-.05,M,.069,.08,u),Y($,W+.35,O-.05,M,.045,.05,m);let q=Math.ceil(M/.16);for(let ee=0;ee<=q;ee++)Y($+(ee/q-.5)*M,W+.48,O-.05,.03,.83,.03,u);for(let ee of t)Y($+ee*M/2,W+.89,O/2,.06,.065,O,u)}return{box:Y,band:ue,face:U,sign:Z,ledge:I}}let we="#e0d6c6",Xe="#988879";{let{box:S,band:H,face:V,ledge:B}=ce(-653,89,e,24);S(0,7.96,-4.13,24,15.92,8,we),S(0,.73,-.012,24,1.47,.022,"#a0968a"),H(1.31,.19,.24,"#a0968a"),V("main",8.59,14.62),H(.27,.29,.43,"#665e57"),H(4.38,.44,.18,we),S(2.03,15.97,.07,20.14,.23,.63,f),S(-10,15.32,.06,4.04,.17,.56,we);for(let[Y,ue]of[[-5.05,3.94],[-.32,3.86],[8.28,2.18]])B(Y,4.57,ue,1.01);for(let[Y,ue]of[[-9.96,2.86],[-5.08,3.86],[-.35,3.91],[4.23,2.58],[7.83,1.55],[10.54,1.68]])S(Y,8.47,.11,ue,.12,.36,we),ue>3.5&&B(Y,8.53,ue,.38),Y>-8&&S(Y,12.13,.1,ue,.14,.37,f);for(let Y of[-1,1]){S(8.24+Y*1.18,1.31,.12,.24,2.62,.48,we);for(let ue=0;ue<3;ue++)S(8.24+Y*.47,.63+ue*.57,.07,.84,.52,.1,"#322b26")}S(8.24,2.56,.17,2.86,.18,.55,we);for(let Y of[-10.26,-5.08,-.46,4.35]){S(Y,1.42,.23,2.27,.16,.55,Xe);for(let ue=0;ue<12;ue++)S(Y-1+ue*.18,2.43,.19,.022,1.96,.055,u)}for(let Y of[-1,1])S(8.24+Y*.94,1.12,.16,.065,.38,.09,d);S(8.24,.13,.26,2.86,.26,.65,Xe);for(let Y of[-11.8,11.88])S(Y,7.84,.13,.14,15.68,.16,"#8a8780");let j=new xn;j.setAttribute("position",new wt([-652.96,15.97,96.63,-652.96,15.97,86.1,-652.96,18.45,90.98],3)),j.setAttribute("uv",new wt([0,0,1,0,.537,1],2)),j.computeVertexNormals();let te=new pt(j,new Ht({map:Te("pediment"),side:Jt}));$t.add(te);for(let Y of[96.63,86.1])N(-652.92,18.42,90.98,-652.92,16,Y,.16,Xe)}{let{box:S,band:H,face:V,ledge:B}=ce(-653,73,e,8);S(0,6.26,-4.1,8,12.52,8,we),V("terrace",6.26,12.52),H(11.38,.51,.21,f),H(12.5,.32,.15,we),B(.02,4.13,7.92,1.01),B(-.14,7.8,2.18,.42);for(let j of t)S(j*3.57,2,.61,.45,4,.48,we),S(j*3.51,14.14,.11,.12,3.44,.17,u);S(0,14.19,.16,7.62,3.28,.21,"#75101a")}let Ie=Te("sign");F(Ie,-652.71,14.19,73,7.57,3.22,e);let qe=R(768,336,S=>{S.fillStyle="#37342b",S.fillRect(0,0,768,336),S.fillStyle=f,S.font="bold 97px Georgia",S.textAlign="center",S.fillText("\u0424\u041E\u0422\u0410",384,201)}),nt;{let{box:S,band:H,sign:V}=ce(-683,69,n,60);S(4,6.25,-4.06,52,12.5,8,we),F(Te("wing"),-683,6.25,68.87,60,12.5,n,10);for(let B of[.3,4.12,11.42,12.49])H(B,.46,.16,we);for(let B=1;B<10;B++)S(-30+B*6,6,.06,.22,12,.26,we);V("\u041B\u0415\u041D\u0406\u041D\u0410  13",-28.95,3.53,1.92,"#224866",3.7)}Me(-734,69,n,42,4,5,"","\u041C\u0423\u0417\u0415\u0419 \u041F\u0415\u0422\u0420\u0423\u0421\u042F \u0411\u0420\u041E\u040E\u041A\u0406");function $e(S,H,V,B,j){let{box:te,band:Y,face:ue,sign:U}=ce(S,H,V,B),Z="#bb6640",I="#ecc8b2",$="#6c3d2d";te(0,10.64,-4.04,B,12.1,8,I),te(0,2.36,j?-4.01:-4.03,B,4.72,8,Z),ue(j?"rose":"pink",10.74,12.14),Y(.34,.24,.49,"#764d40"),Y(4.68,.48,.18,$),Y(16.55,.52,.26,f),Y(16.84,.77,.18,I);let W=R(192,300,(ee,ye,Ce)=>{let pe=ee.createLinearGradient(0,0,0,Ce);pe.addColorStop(0,"#26343d"),pe.addColorStop(.32,"#71777b"),pe.addColorStop(.58,"#42515a"),pe.addColorStop(1,"#192630"),ee.fillStyle=pe,ee.fillRect(0,0,ye,Ce),ee.fillStyle="#efdfb678";for(let Ge=0;Ge<4;Ge++)ee.fillRect(Ge*49+2,43,35,4);for(let Ge=0;Ge<7;Ge++)ee.fillStyle=Ge%2?"#c58f6f99":"#edddad77",ee.fillRect(Ge*28+2,241-Ge%3*9,17,24+Ge%3*9);ee.fillStyle="#7e6551",ee.fillRect(0,264,ye,8),ee.fillStyle="#b7d8e12d",ee.beginPath(),ee.moveTo(0,130),ee.lineTo(192,19),ee.lineTo(192,64),ee.lineTo(0,175),ee.fill()}),M=j?13:12,O=B/M;for(let ee=0;ee<M;ee++){let ye=-B/2+(ee+.5)*O,Ce=ee===(j?5:2),pe=Ce?3.24:2.53,Ge=Ce?2.48:1.75,Oe=Ce?1.73:2.13;te(ye,Oe,.068,Ge+.28,pe+.27,.1,$),te(ye,Oe,.138,Ge,pe,.033,ee%3?"#344956":"#473f39");for(let at of[-1,1])te(ye+at*(Ge/2+.11),Oe,.135,.14,pe+.25,.23,Z);F(W,S+ye*Math.cos(V)+.163*Math.sin(V),Oe,H-ye*Math.sin(V)+.163*Math.cos(V),Ge-.05,pe-.03,V),te(ye,Oe,.19,.077,pe,.1,"#281f1e"),te(ye,Oe+pe*.25,.19,Ge,.075,.1,"#281f1e"),te(ye,Oe-pe/2,.15,Ge+.22,.13,.39,$),Ce&&te(ye,.13,.36,Ge+.66,.22,.94,"#bea59a"),ee%2===0&&te(ye,4.85,.3,.32,.23,.46,u)}for(let ee of j?[.094,.236,.474,.596,.711,.912]:[.18,.304,.456,.598,.731,.818])te(B*(ee-.5),10.46,.06,.31,11.48,.23,I);let q=j?-1:1;te(q*(B/2-.23),10.57,.05,.43,11.68,.26,I),j&&te(q*(B/2-4.56),18.86,-4.56,9,4.26,9,I),F(Te(j?"attic3":"attic"),S+q*(B/2-4.5)*Math.cos(V),18.86,H-q*(B/2-4.5)*Math.sin(V),9,4.28,V);for(let ee of[19.81,21])te(q*(B/2-4.5),ee,.07,9.29,.17,.5,f);U(j?"16  \u041B\u0415\u041D\u0406\u041D\u0410":"33  \u041A. \u041C\u0410\u0420\u041A\u0421\u0410",q*(B/2-1.07),3.93,1.92,"#215678",3),U("\u0411\u0415\u0420\u0420\u0418",q*(B/2-5.35),4.07,4.38,"#643830",5);for(let ee=0;ee<4;ee++)te(q*(B/2-3.7-ee*1.1),4.61,.38,.22,.13,.4,u);j&&U("\u041A\u041E\u0424\u0415\u0419\u041D\u042F",-12.08,4,3.47,"#53312b",6),j||U("\u041A\u041B\u0410\u0421\u0421\u0418\u041A \u0422\u0420\u042D\u0412\u0415\u041B",q*(B/2-17.3),4.06,7.83,"#83432d",8)}$e(-609.5,55,0,43,!0),$e(-631,36,-e,38,!1);for(let[S,H]of[[-627,58],[-634,50]]){v(S,1.49,H,.048,2.98,m);for(let V=0;V<7;V++)v(S,2.58+V*.087,H,1.89-V*.267,.1,"#355981");v(S,.93,H,.45,.09,f),v(S,.47,H,.093,.91,m)}{let te=function(U,Z,I,$,W,M,O=7){let{box:q,band:ee,ledge:ye,sign:Ce}=ce(U,Z,I,$),pe=(Re,it)=>U+Math.cos(I)*Re+Math.sin(I)*it,Ge=(Re,it)=>Z-Math.sin(I)*Re+Math.cos(I)*it,Oe=(Re,it,Pe,ke,je,Vt=.072,Wt=1,Ee=0)=>F(Re===null?j:Te(Re),pe(it,Vt),Pe,Ge(it,Vt),ke,je,I,Wt,1,!1,Ee),at=(Re,it,Pe,ke,je,Vt)=>v(pe(Re,Pe),it,Ge(Re,Pe),ke,je,Vt),ft=(Re,it,Pe,ke=S)=>_(3,pe(Re,.22),it,Ge(Re,.22),Pe,Pe,Pe,ke,I),Tt=(Re,it,Pe,ke,je)=>{q(Re,it,ke/2,Pe,.18,ke,je),q(Re,it+.89,ke-.066,Pe,.13,.17,je);let Vt=Math.ceil(Pe/.255);for(let Wt=0;Wt<=Vt;Wt++)at(Re+(Wt/Vt-.5)*(Pe-.18),it+.47,ke-.07,.057,.82,je);for(let Wt of t)q(Re+Wt*(Pe/2-.1),it+.46,ke-.1,.21,.92,.21,je),q(Re+Wt*(Pe/2-.1),it+.9,ke/2,.16,.13,ke,je)};function bt(Re,it,Pe,ke=!1,je=!1,Vt=S){let Wt=ke?.21:.88,Ee=(Wt+Pe)/2;q(Re,Ee,.04,it+.21,Pe-Wt+.14,.11,"#51443b"),Oe(null,Re,Ee,it,Pe-Wt,.113);for(let Lt of t)q(Re+Lt*(it/2+.1),Ee,.11,.16,Pe-Wt+.15,.24,Vt);if(q(Re,Pe+.05,.14,it+.4,.12,.29,Vt),je){let Lt=it*.5;for(let Xt=-6;Xt<=6;Xt++){let mn=Lt*Math.sqrt(1-(Xt/6.4)**2);q(Re+Xt*it/13,Pe+mn*.5,.071,it/13+.008,mn,.06,V)}ft(Re,Pe,Lt+.07,Vt)}if(ke){q(Re,.115,.32,it+.55,.22,.79,Vt),q(Re,Ee,.15,.055,Pe-Wt,.08,d);for(let Lt of t)q(Re+Lt*.156,1.14,.18,.055,.38,.093,d)}else q(Re,Wt,.15,it+.35,.16,.35,Vt)}function hn(){ee(W+.87,.24,.18,S);let Re=Math.ceil($/.36);for(let it=0;it<Re;it++)q(-$/2+$*it/Re,W+.47,.06,it%9?.105:.36,.78,.21,S)}function tt(Re,it,Pe,ke=!0){for(let je=-10;je<=10;je++){let Vt=Pe*Math.sqrt(1-(je/10.45)**2);q(Re+je*Pe/10.5,it+Vt/2,0,Pe/10.5+.024,Vt,.38,M)}ft(Re,it,Pe,S),ke&&(_(1,pe(Re,.235),it+Pe*.43,Ge(Re,.235),Pe*.19,.13,Pe*.19,u,I,0,e),_(4,pe(Re,.38),it+Pe*.43,Ge(Re,.38),.11,.1,.11,m,I,0,e))}return q(0,W/2,-O/2-.075,$,W,O,M),ee(.25,.27,.43,"#726355"),ee(W-.15,.62,.25,M),ee(W+.06,.85,.18,S),{box:q,band:ee,ledge:ye,sign:Ce,picture:Oe,column:at,crown:ft,rail:Tt,opening:bt,roofRail:hn,attic:tt}},Y=function(U,Z,I,$,W,M,O,q=20.4){let ee=te(U,Z,I,$,q,"#c78756");ee.picture(W,0,(q+4.42)*.5,$,q-4.42,.075,O),ee.band(4.42,.59,.18,"#915936"),ee.band(q-1.16,.55,.18,H),ee.roofRail();let ye=Math.round($/4.25),Ce=$/ye;for(let pe=0;pe<ye;pe++){let Ge=-$*.5+(pe+.5)*Ce,Oe=pe===Math.floor(ye/2);ee.opening(Ge,Ce*.71,2.78,Oe||pe%6===3,!0,"#916447"),pe%4===1&&(ee.ledge(Ge,10.26,2.72,.97),ee.ledge(Ge,13.97,2.72,.97)),pe%3===0&&ee.column(Ge,q+1.01,0,.14,1.36,B),W==="l35"&&pe%4!==0&&ee.box(Ge,3.14,.51,Ce*.78,.29,1.12,"#2d6655")}return M&&ee.sign("\u041B\u0415\u041D\u0406\u041D\u0410  "+M,-$/2+1.87,4.99,2.84,"#28445c",4.64),ee};for(let U of["k22","k25side","wing","l468","l35"])Te(U).wrapS=gi;let S="#f1e4ca",H="#cdaa86",V="#303339",B="#bc794a",j=R(192,256,(U,Z,I)=>{let $=U.createLinearGradient(0,0,63,I);$.addColorStop(0,"#658194"),$.addColorStop(.38,"#384451"),$.addColorStop(1,"#171d24"),U.fillStyle=$,U.fillRect(0,0,Z,I),U.fillStyle="#d7e3ec28",U.beginPath(),U.moveTo(0,110),U.lineTo(Z,14),U.lineTo(Z,56),U.lineTo(0,165),U.fill(),U.fillStyle="#c5ac8980";for(let W=0;W<5;W++)U.fillRect(W*39,193-13*(W%3),20,42);U.fillStyle="#322821";for(let W of[0,91,184])U.fillRect(W,0,9,I);for(let W of[0,65,247])U.fillRect(0,W,Z,9)});for(let U of[!0,!1]){let Z=U?te(-189,121,e,34,23.85,"#fff0d6"):te(-212.5,100,n,39,23.85,"#fff0d6");Z.picture("hotel",0,12.12,U?34:39,23.44),Z.band(4.37,.57,.19,we);for(let I of[-9.54,-3.03,6.63,13.62])for(let $=0;$<4;$++)Z.ledge(I,8+$*3.64,2.44,.85);for(let I=-4;I<=4;I++)Z.box(I*3.54,24.59,-.86,1.61,1.63,1.8,"#554538");if(Z.box(0,24.39,-1.41,10.23,1.72,3.1,S),Z.attic(0,24.08,3.46,!1),ge("HOTEL  D\u2019EUROPE",U?-188.32:-212.5,24.96,U?121:99.32,9.3,U?e:n,"#615038",6.31),U){Z.box(-8,4.27,2.13,12.35,.32,4.7,m);for(let I of t)Z.column(-8+5.67*I,2,4.2,.124,4.2,d),Z.column(-8+5.67*I,2,.97,.124,4.2,d);for(let I of[-13,-10,-7,-4])Z.box(I,4.63,2.05,.065,.57,4.45,d)}}{let U=te(-191,102,e/2+e,5.657,23.85,we);U.picture("hotel",0,12.12,5.657,23.44,.09,.124,.842);for(let Z of[4.45,8.16,11.84,15.54,19.2])U.ledge(0,Z,4.77,1.05)}Y(-224.5,55,0,55,"l2",2,1,21.57);let ue=te(-193.5,51.5,e/2,9.9,23.35,"#ad6843",5);ue.picture("l2door",0,11.84,9.9,23.03),ue.box(0,.15,.66,5.95,.29,1.76,Xe),ue.band(5.64,.44,.14,H),Y(-190,33,e,30,"l2",0,.61,21.57),Y(-288,54,0,72,"l468",4,1.3),Y(-343.5,56,0,39,"l468",6,.73),Y(-387,56,0,48,"l468",8,1),Y(-274,100,n,84,"l35",3,1.4),Y(-351,100,n,70,"l35",5,1.12);for(let[U,Z]of[[-302,54],[-365,56],[-303,100]]){for(let I=-13;I<=13;I++){let $=4.1-Math.abs(I)*.3;P(U+I*.63,20.35+$*.5,Z+(Z===100?.4:-.4),.64,$,1.19,"#bb7444")}for(let I of t)N(U,24.46,Z,U+8.59*I,20.5,Z,.28,H)}for(let U of[!0,!1]){let Z=U?te(-447,15,-e,82,21.18,"#cbbfa1"):te(-429,56,0,36,21.18,"#cbbfa1"),I=U?82:36;if(U)for(let $ of t)Z.picture("gum",$*24,11.78,34,18.36,.078,-$*.36,$<0?.032:.392);else Z.picture("gum",0,11.78,I,18.36,.078,.36,.032);for(let $ of[4.92,9.45,14.54,18.93])Z.band($,.57,.19,Xe);if(U){Z.picture("gumdoor",0,10.54,14.9,20.68,.45),ge("\u0423 \u041D \u0406 \u0412 \u0415 \u0420 \u041C \u0410 \u0413",-447.5,4.95,15,9.2,-e,"#ad9677",10.6,"#3b2a16");for(let $ of t)Z.box($*7.53,10.04,.28,.81,19.77,.79,we)}for(let $=0;$<(U?14:6);$++){let W=-I/2+3.1+$*(I-6.2)/(U?13:5);U&&Math.abs(W)<7.99||Z.opening(W,4.18,4.33,$===1,!1,"#84684b")}}for(let U of[!1,!0])for(let Z of[!0,!1]){let I=U?-486:-446,$=U?38:60,W=Z?te(I,U?160.5:162,U?e:-e,U?117:124,21.3,"#dec5a4"):te(U?-505:-416,U?102:100,n,$,21.3,"#dec5a4"),M=U?"p22":"p23",O=Z?U?117:124:$;W.picture(Z?M:M+"end",0,13.2,O,16.08),W.band(5.14,.48,.24,we),W.band(12.92,.45,.23,H);let q=Math.round(O/5.48);for(let ee=0;ee<q;ee++){let ye=O*((ee+.5)/q-.5);W.opening(ye,3.69,3.13,ee%3===1,!0,"#c4ab86"),ee%5===0&&W.ledge(ye,13.36,4.86,1.02)}W.roofRail();for(let ee of[-O*.47,-O*.43,O*.43,O*.47])W.column(ee,22.42,0,.21,2.42,S);Z||W.sign(U?"\u0412\u0406\u0426\u042F\u0417\u042C":"\u0426\u042D\u041D\u0422\u0420\u0410\u041B\u042C\u041D\u042B",0,22.94,13.24,"#2a4e83",6.44)}{let U=te(-493,16.5,e,81,22.98,"#e3c594");U.picture("bank",0,12.62,81,20.74);for(let Z of[4.32,19.82])U.band(Z,.76,.24,S);for(let Z=0;Z<15;Z++){let I=5.55*(Z-7);U.column(I,11.85,.24,.42,15.31,"#efd6af");for(let $ of[4.27,19.41])U.box(I,$,.38,1.23,.37,1.22,S)}for(let Z=0;Z<6;Z++)U.box(1.04,.21+Z*.32,1.8-Z*.21,10.42,.38,4.1-Z*.51,"#7e7568");U.opening(1.04,3.89,5.15,!0),U.sign("\u041D\u0410\u0426\u042B\u042F\u041D\u0410\u041B\u042C\u041D\u042B \u0411\u0410\u041D\u041A",1.04,5.85,11.19,"#664629",9)}for(let U of[!0,!1]){let Z=U?29:66,I=U?22.98:20.7,$=te(U?-507.5:-555,57,0,Z,I,U?"#e2c69c":"#eee3cd");$.box(0,U?2.06:3.93,0,Z,U?4.12:7.86,.14,U?"#706159":"#9f7957");for(let M of[U?4.19:8.18,I-2.8,I-.69])$.band(M,.52,.23,S);let W=U?6:12;for(let M=0;M<W;M++){let O=Z*((M+.5)/W-.5),q=I-1.1;if($.box(O-Z/W*.47,(q+4.14)/2,.14,.65,q-4.14,.43,we),U){$.opening(O,1.99,3.02,!1,!1,"#716457");for(let ee of[6.42,10.22,14.08,17.91,21.14])$.picture(null,O,ee,1.51,ee>20?1.07:2.46,.2);$.crown(O,11.43,.83)}else{$.opening(O,3.4,4.23,!0,!0,"#805633");for(let ee of[9.91,13.35,16.86])for(let ye of t)$.picture(null,O+ye*.88,ee,1.24,2.24,.2)}}if(!U){$.sign("\u041B\u0415\u041D\u0406\u041D\u0410  14",-30,7.15,3.21,"#22445b",4.5);for(let M=-12;M<=12;M++){let O=3-.23*Math.abs(M);$.box(M*.64,20.64+O/2,0,.65,O,.61,S)}}}{let U=te(-560,102,n,72,19.85,"#e2d5bc");U.picture("l9",0,12.34,72,14.98),U.roofRail();for(let Z of[4.89,8.78,12.17])U.band(Z,.38,.21,S);for(let Z=0;Z<20;Z++)U.opening(-34.2+3.6*Z,1.9,3.05,Z===9,Z%3!==1);for(let Z of[-16.6,-3.3,9.9,23.5])U.attic(Z,20.39,2.08),U.rail(Z,12.48,2.41,.99,S);U.sign("9",32.91,3.58,.86,"#1f4a70",1.3)}for(let U of[!0,!1]){let Z=U?te(-613.5,103,n,35,19.7,"#dbc29c"):te(-631,113.5,-e,21,19.7,"#dbc29c"),I=U?35:21;if(Z.picture("k35",0,12.64,I,14.12,.082,U?1:.59,U?0:.41),Z.roofRail(),Z.band(8.81,.45,.19,S),Z.band(5.62,.29,.13,H),U){Z.opening(-15.06,3.65,4.47,!0,!0,H);for(let W of[-12.45,-5.12,3.14,12.78])for(let M of[12.19,15.62])Z.ledge(W,M,2.23,.91)}let $=U?11:7;for(let W=0;W<$;W++){let M=(W-($-1)/2)*2.74+(U?1.73:0);Z.opening(M,1.37,W%3===1?3.5:3.04,W===5,W%3===1,H)}Z.sign(U?"\u041B\u0415\u041D\u0406\u041D\u0410  11":"35",U?15.28:-9.35,4.65,U?2.32:.89,"#284967",U?3.4:1.3)}for(let[U,Z,I,$,W]of[[-674,45,0,36,"k28long"],[-654.5,43.5,n/4,Math.sqrt(18),"k28bevel"],[-653,35.5,e,13,"k28"]]){let M=te(U,Z,I,$,15.35,B);M.picture(W,0,9.23,$,12.26),M.band(7.55,.42,.19,B),M.band(14.97,.7,.19,H);let O=W==="k28long",q=W==="k28bevel",ee=O?10:q?1:3;for(let ye=0;ye<ee;ye++){let Ce=$*((ye+.5)/ee-.5);M.opening(Ce,2.08,2.25,q||ye===1,!0,"#a26942"),q||(M.box(Ce+1.51,11.22,.13,.27,7.09,.31,"#e2c7a5"),M.box(Ce+1.51,14.6,.16,.46,.31,.46,S)),(q||ye%2===1)&&M.rail(Ce,7.46,2.19,.92,B)}q&&M.sign("28",1.53,3.46,.9,"#284967",1.31)}{let U=te(-625,-29.5,-e,35,17.7,"#c6b69b");U.picture("k31",0,10.89,35,13.62),U.band(4.03,.65,.26,S);for(let Z of[-15,-11.55,-8,-4.2,-.71,2.75,6.36,9.78,13.48,16.51]){U.column(Z,10.71,.29,.32,13.27,"#d8cbb3");for(let I of[4.29,17.26])U.box(Z,I,.31,.87,.3,.89,S)}U.picture("k31door",0,2.31,15.36,3.35,.33);for(let Z of[.2,.39,.56])U.box(0,Z,.58,16.06,.19,3.94-3.9*Z,"#8f8c84");for(let Z=0;Z<4;Z++){let I=(Z-1.5)*3.84;U.box(I,3.76,.43,3.79,.34,.67,"#303232");for(let $ of t)U.box(I+1.64*$,2.08,.43,.35,3.21,.65,"#353738")}for(let Z of t){U.sign(Z<0?"\u042D\u041A\u0410\u041D\u0410\u041C\u0406\u0427\u041D\u042B \u0424\u0410\u041A\u0423\u041B\u042C\u0422\u042D\u0422":"\u0424\u0406\u041B\u0410\u041B\u0410\u0413\u0406\u0427\u041D\u042B \u0424\u0410\u041A\u0423\u041B\u042C\u0422\u042D\u0422",Z*10.01,3.11,3.16,"#224b79",4);for(let $ of[12.38,15.6])U.opening(Z*$,1.76,2.54);let I=te(-627.7,Z===1?-2.5:-57,-e,Z===1?21:20,17.7,"#c4b396");I.picture("k31wing",0,9.68,Z===1?21:20,16,.07,Z===1?1:-1,Z===1?0:1),I.band(3.51,.42,.2,S);for(let $ of[-6.8,-2.6,1.6,5.8])I.opening($,1.51,2.43)}U.sign("31",15.89,3.38,.91,"#204365",1.4)}{let U=te(-652,17,e,24,15.46,"#b28a70");U.picture("k26",0,8.14,24,14.64),U.ledge(-5.77,3.96,3.18,.87),U.ledge(4.33,3.67,2.93,.87),U.band(7.76,.46,.21,S),U.opening(-.52,1.73,1.95,!0,!0,H),U.sign("26",1.14,2.39,.76,"#1c4368",1.21)}{let U=te(-629,-87,-e,32,12.93,"#c2b8a9");U.picture("k29",0,7.06,32,11.74,.072);for(let Z of[4.5,8.96])U.band(Z,.4,.18,S);U.box(.6,13.49,0,7.81,1,.48,S),U.attic(.6,13.82,.95),U.opening(.7,1.86,3.06,!0),U.sign("29",2.41,2.37,.9,"#254563",1.32)}{let U=te(-651.5,-17.5,e,45,16.42,"#e7e3da");U.picture("k24gate",0,8.58,5,15.68),U.band(5.33,.54,.18,S),U.band(16.12,.42,.17,S);for(let Z of t){U.picture("k24",12.5*Z,8.58,20,15.68,.079,Z,Z<0?1:0);for(let I=0;I<6;I++){let $=Z*(2.47+I*3.99);U.box($,10.8,.14,.34,10.64,.33,"#efece0"),U.box($,15.56,.14,.76,.44,.58,S)}}U.opening(0,1.97,3.04,!0),U.sign("24",21.21,3.52,.97,"#184457",1.37)}{let U=te(-629,-123.5,-e,41,14.42,"#bcab8b");U.picture("k27",0,7.65,41,13.54),U.band(8.17,.36,.15,H);for(let Z of[-11.62,3.06,15.93])U.rail(Z,8.54,2.76,.83,"#d7c7ac");U.opening(3.14,1.83,3.28,!0),U.sign("27",4.88,2.62,.94,"#214262",1.35)}{let U=te(-652,-65.5,e,51,22,"#cbbba1");U.picture("k22",0,12.98,51,18.04,.082,2),U.band(4.85,.49,.24,H),U.band(8.12,.4,.18,S);for(let Z=-6;Z<=6;Z++){let I=Z*3.79;Z!==-5&&U.opening(I,1.89,3.01,!1,!0,H),Z%2===0&&U.box(I+1.6,14.84,.13,.42,13.12,.45,"#efe0c4")}U.picture("k22gate",-18.97,3.15,4.06,6.3,.44),U.sign("22",-16,3.53,.96,"#254066",1.3),U.sign("\u0410\u041A\u0410\u0414\u042D\u041C\u0406\u042F \u041A\u0406\u0420\u0410\u0412\u0410\u041D\u041D\u042F",-18.97,6.98,7.5,"#735f40",8.3),U.attic(-18.97,21.88,3.64);for(let Z of[.11,.33,.55])U.box(-18.97,Z,1.04,4.65,.22,2.95-3*Z,"#968771");for(let Z of[-21.66,-16.28])U.column(Z,.42,1.11,.44,.76,u),C(-650.89,1.02,-65.5-Z,.46,p)}{let U=te(-627,-174.5,-e,61,18.74,"#e4d9c8");U.picture("k25side",-9.85,10.69,41.3,12.68,.08,2),U.picture("k25",20.65,11.35,19.7,14.78),U.box(-9.85,17.91,0,41.3,1.83,.22,"#716e6a");for(let I=0;I<9;I++)U.box(-28+I*4.44,17.88,.18,1.27,1.3,.25,u);for(let I of[4.28,15.82,18.53])U.band(I,.57,.22,S);U.attic(17.66,18.62,3.32);for(let I of[-15.73,4.92,17.46])for(let $ of[4.31,7.8,11.42,14.89])U.ledge(I,$,3.79,1.04);for(let I=0;I<17;I++)U.opening(-28.63+I*3.56,2.19,3.23,I%5===2,!1,H);U.sign("25",27.52,3.76,1,"#164774",1.3);let Z=te(-614,-205,n,26,18.74,"#d9cdb9");Z.picture("k25side",0,11.37,26,14.74);for(let I=0;I<7;I++)Z.opening(-10.83+I*3.58,2.33,3.43,I===3);Z.band(4.04,.48,.25,S)}{let U=te(-648,-120,e,40,12.36,"#d9d2b5");U.picture("k20",0,6.78,40,11.16),U.band(4.2,.38,.15,S),U.roofRail();for(let Z of[-15.86,-5.19,5.86,12.46])for(let I of[4.37,8.42])U.rail(Z,I,2.76,.86,S);U.opening(2.09,1.7,2.99,!0),U.sign("20",3.9,2.46,.91,"#204465",1.3)}{let U=te(-645,-167,e,36,15.59,"#b49a76");U.picture("k18",0,8.19,36,14.8),U.band(7.88,.43,.19,H);for(let Z of[-9.58,10.23])U.attic(Z,15.44,2.02),U.rail(Z,7.99,2.42,.68,S),U.ledge(Z,11.6,2.32,.49);U.sign("18",15.88,2.93,.94,"#254461",1.37)}{let U=te(-645,-198.5,e,27,14.84,"#b5a493");U.picture("k16",0,7.95,27,13.78);for(let I of[-10.23,-5.16,.43,5.91,11.61])U.column(I,9,.15,.18,10.88,"#e0d8c3");U.opening(.09,2.41,3.15,!0),U.box(0,3.51,.64,4.97,.26,2.32,u),U.sign("16",11.37,3.08,.99,"#24435c",1.34),te(-658.5,-212,n,27,14.84,"#cabfac").picture("k16",0,7.95,27,13.78)}}for(let[S,H,V,B,j,te,Y]of[[-447,-26,56,5,1,"\u0413\u0423\u041C","gum"],[-450,-176,-27,5,2,"\u041D\u0415\u0417\u0410\u041B\u0415\u0416\u041D\u0410\u0421\u0426\u0406 19","grand"],[-446,100,224,5,1,"\u0426\u042D\u041D\u0422\u0420\u0410\u041B\u042C\u041D\u042B","palace"],[-493,-24,57,6,1,"\u041D\u0410\u0426\u042B\u042F\u041D\u0410\u041B\u042C\u041D\u042B \u0411\u0410\u041D\u041A","bank"],[-494,-192,-25,6,4,"\u041A\u0420\u0410\u041C\u0410","arcade"],[-486,102,219,6,1,"\u041D\u0415\u0417\u0410\u041B\u0415\u0416\u041D\u0410\u0421\u0426\u0406 22","grand"],[-451,-335,-205,5,1,"","grand"],[-497,-335,-239,5,4,"","arcade"]])[-447,-446,-493,-486].includes(S)||Me(S,(H+V)/2,S<-470?e:-e,V-H,B,j,"",te,Y);for(let S of t)Me(-470,S>0?-390:310,S>0?0:n,125,6,4);function De(S,H,V,B,j,te,Y,ue=""){Me(S,(H+V)/2,S<-640?e:-e,V-H,B,j,te?"\u041A. \u041C\u0410\u0420\u041A\u0421\u0410  "+te:"",Y,ue)}De(-653,101,127,5,6,"32","\u041B\u0406\u0422\u0410\u0420\u0410\u0422\u0423\u0420\u0410"),De(-654,127,177,4,1,"34","\u041A\u041D\u0406\u0413\u0406"),De(-655,177,225,4,7,"36",""),De(-631,124,153,4,6,"37",""),De(-632,153,227,5,1,"39",""),De(-646,-330,-258,4,2,"14","\u0411\u0415\u041B\u042D\u041D\u0415\u0420\u0413\u0410"),De(-625,-390,-278,4,6,"21","\u0414\u041E\u041C \u041A\u0420\u0423\u0413\u0415\u0420\u0410"),Me(-637,274,n,130,5,1),Me(-640,-435,0,120,4,3),Me(-703,1,e,71,3,2,"\u041B\u0415\u041D\u0406\u041D\u0410 20","","",35);for(let S=-3;S<=3;S++){let H=S*4.56;v(-696,6.01,H,.687,11.08,"#c0ac93");for(let V of[.65,11.52])P(-696,V,H,1.81,.619,1.83,f)}P(-699,12.49,0,9.3,1.673,34.88,ln),ge("\u041C\u0410\u0421\u0422\u0410\u0426\u041A\u0406 \u041C\u0423\u0417\u0415\u0419",-694.24,12.46,0,13.05,e,"#655245",11);for(let S=0;S<5;S++)P(-695+S*.42,.37-S*.084,0,.47,.86-S*.16,33.49,"#af9985");Me(-625,16.93,n,12,4,7,"","","",4),Me(-153,108,n,24,4,1,"","\u0413\u0410\u0421\u0426\u0406\u041D\u042B \u0414\u0412\u041E\u0420","arcade",7),Me(-165,146,-e,76,4,1,"","","arcade",7),Me(-194,310,n,134,5,3),Me(-189,199,e,120,4,3),Me(-468,-341,0,86,5,1),Me(-466,252,n,117,5,1),Me(-443,-176.5,n,14,5,2),Me(-497,-196,n,21,6,4),Me(-422,-170,n,26,5,1),Me(-677,-212,n,64,4,3,"","\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F 31"),Me(-732,-222,n,46,4,5,"","\u041C\u0410\u0419\u0421\u0422\u042D\u0420\u041D\u042F"),Me(-677,-258,0,64,4,2,"","\u041A. \u041C\u0410\u0420\u041A\u0421\u0410 14","arcade"),Me(-746,-268,0,74,4,1),Me(-805,-244,e,128,5,3),Me(-788,52,e,88,5,4),Me(-871,19,e,143,5,3),Me(-732,78,n,53,4,5),Me(-724,43,0,56,3,2),Me(-712,-97,e,82,4,3),Me(-688,-160,e,44,4,6),Me(-582,-278,0,86,4,6),Me(-494,-366,e,62,5,0),Me(-380,186,n,175,5,2),Me(-259,160,n,67,4,6),Me(-186,-62,-e,132,4,2),Me(-165,-66,e,116,3,4),re(-634,-233,-812,-256,25),re(-178,198,-177,-143,13,J,.008);let Se=S=>S<-478?-212+(S+477)*.14:S<-177?-190+(S+451)*.164:-145+(S+177)*.094;function be(S,H,V,B,j,te){let Y=(S+H)/2,ue=-Math.atan((Se(H)-Se(S))/(H-S));Me(Y,Se(Y)+V*(Y<-478?21:11),ue+(V>0?n:0),Math.hypot(H-S,Se(H)-Se(S)),B,j,"",te,B>4?"grand":"")}for(let[S,H,V,B,j,te]of[[-624,-538,5,1,"\u041A\u0410\u041C\u0421\u0410\u041C\u041E\u041B\u042C\u0421\u041A\u0410\u042F",4],[-538,-502,4,6,"\u041A\u0420\u0410\u041C\u0410",4],[-450,-398,5,1,"",5],[-398,-355,5,3,"\u041A\u041B\u0423\u0411",5],[-355,-323,5,4,"\u041A\u0410\u0424\u042D",4],[-323,-279,4,5,"\u041A\u041D\u0406\u0413\u0406",4],[-277,-237,2,6,"\u0424\u041E\u0422\u0410",3],[-237,-188,3,1,"\u041C\u0406\u041D\u0421\u041A",2],[-165,-116,3,4,"\u0413\u0410\u0421\u0426\u0406\u041D\u0406\u0426\u0410",3],[-116,-85,4,7,"\u041A\u0410\u0412\u0410",3]])be(S,H,-1,V,B,j),be(S,H,1,te,(B+2)%8,"");re(-92,76,-453,76,19),re(-453,76,-625,71,20),re(-625,71,-785,55,18),re(-644,220,-634,-380,12.6,J,.009),re(-634,-233,-479,-211,32,J,.011),re(-480,-211,-448,-190,20,J,.013),re(-451,-190,-177,-145,14),re(-177,-145,-85,-135,13),re(-470,-385,-470,296,36,J,.019);for(let S of[61.6,92.31])re(-187,S,-446,S,S>65?14.91:8.65,ie,.083);re(-493,86,-627,85.42,9.2,ne,.081),re(-640,66,-634,-225,8.27,ne,.056);for(let S=-2;S<=2;S++)re(-470+6*S,-304,-470+6*S,223,.12,ie,.027);for(let S=-207;S>-444;S-=5)P(S,.039,76,2.84,.015,.129,f);for(let S of[66.49,85.63])P(-316,.066,S,256,.164,.272,ln);for(let S of[-232,-151,-64,12,39,72,113,174])for(let H=0;H<5;H++)P(-470+3*H,.043,S,2.4,.02,.124,f);function D(S,H,V,B=0){for(let j=0;j<V;j++){let te=(j-(V-1)/2)*1.09;P(S+te*Math.cos(B),.097,H-te*Math.sin(B),.58,.018,3.48,"#efdfbd",B)}}for(let S of[61,91,-192,-227])D(-470,S,31);for(let S of[-451,-491,-189,-625])D(S,75,16,e);D(-639,49,11),D(-634,-206,11),D(-612,-229,24,e);function Ae(S,H,V=7.9){v(S,2.68,H,.173,5.3,"#67513c");for(let j=0;j<5;j++){let te=j*2.43,Y=1.53*Math.cos(te),ue=1.53*Math.sin(te);N(S,2.42+j*.285,H,S+Y,V*.726,H+ue,.151,"#59483b")}let B=["#467033","#5a843a","#718d40","#63803d"][Math.floor(x()*4)];for(let j=0;j<22;j++){let te=j*2.4,Y=x()*2.27,ue=x()*2.6;_(2,S+Math.cos(te)*Y,V-2.61+ue,H+Math.sin(te)*Y,1.47,1.48,1.54,j%3?B:ue>1.21?"#8ca448":"#43652e",te,ue)}for(let j=0;j<49;j++){let te=j*2.398,Y=2.5+x()*.79,ue=V-3.18+3.68*x();_(2,S+Y*Math.sin(te),ue,H+Math.cos(te)*Y,.48,.36,.51,j%3===0?"#879c43":B,te,x()),_(6,S+(Y+.264)*Math.sin(te),ue-.061,H+Math.cos(te)*(Y+.264),2.04,1.87,1,j%3?"#99be63":"#6c9149",te,x(),.88),_(6,S+(Y-.45)*Math.sin(te),ue-.518,H+Math.cos(te)*(Y-.45),2.24,2,1,"#7ba04c",te,x(),1.24)}}let A=R(256,256,(S,H,V)=>{for(let B=0;B<185;B++){let j=2.4*B,te=113*Math.sqrt(x()),Y=128+te*Math.cos(j),ue=128+te*Math.sin(j);S.fillStyle=["#edf5b2","#97ad71","#c6df89","#fff7c1"][B%4],S.beginPath(),S.ellipse(Y,ue,7,16,x()*5,0,n*2),S.fill()}}),z=new Ht({map:A,alphaTest:.43,side:Jt});function k(S,H,V=0){v(S,2.6,H,.073,5.28,m),v(S,.459,H,.196,.882,h);for(let B of[.94,3.91,4.1,4.61])v(S,B,H,.12,.102,d);for(let B of[-1,0,1]){let j=S+B*.781*Math.cos(V),te=H+B*.781*Math.sin(V),Y=B?4.84:5.52;B&&N(S,4.03,H,j,4.481,te,.075,h),v(j,Y-.314,te,.172,.153,m),_(4,j,Y,te,.307,.691,.307,g,0,n),_(4,j,Y+.441,te,.374,.338,.374,m),C(j,Y+.647,te,.068,d)}}function Q(S,H,V,B){P(S,.147,H,V,.21,B,"#ad9980"),P(S,.265,H,V-.21,.084,B-.19,"#6b883e");for(let j=0;j<V*2;j++){let te=S+(x()-.5)*(V-.52),Y=H+(x()-.5)*(B-.58);_(2,te,.387,Y,.514,.282,.418,p,x()),_(2,te,.589,Y,.19,.145,.2,j%3?"#c14749":"#f2cfa8",x())}}function X(S,H,V,B=0){for(let j=0;j<5;j++)P(S,.573,H+(j-2)*.127,2.46,.09,.103,"#955434"),j<3&&P(S,.824+j*.153,H+V*.291,2.46,.121,.083,"#a76036");for(let j of t)P(S+j*.9,.386,H,.102,.54,.499,h),P(S+j*.9,.904,H+V*.318,.07,.768,.107,h)}for(let S=0;S<20;S++){let H=-195-S*12.72;S===14||S===19||(Ae(H,87.52,7+x()*2.4),S%2===0&&S!==8&&k(H-5.9,87.37),S%4!==2&&S!==7&&S!==13&&(Q(H-6.3,87.04,7.24,1.69),X(H-5.1,88.42,-1)),S%3===0&&(Ae(H-4,63.6),k(H-11.2,63.56)))}for(let S=0;S<8;S++){let H=-515-S*13.2;for(let V of[80.79,92.68])Ae(H,V),Q(H-5.91,V,8.16,2.67),V>88&&X(H-5,91.12,1);k(H-2.33,82.19)}for(let S=0;S<14;S++){let H=36-S*17.4,V=-640+(51-H)*.027,B=S%2?1:-1;k(V+B*6.89,H,e),S%3!==1&&Ae(V-B*7.19,H-5.1,6.12+x()*1.53),S%3===0&&Q(V+B*7.05,H+3,2.17,2.69)}for(let S=-609;S<-99;S+=17){if(Math.abs(S+470)<30)continue;let H=Se(S),V=S<-480?8.15:6.68;for(let B of t)(S<-480||B>0)&&Ae(S,H+B*V,6.95),(S>-480||B<0)&&k(S-5,H+B*(V+.06))}function E(S,H,V){v(S,2.13,H,.085,4.42,m),P(S,3.44,H,.53,1.493,.44,h,V);for(let B of t)for(let j=-1;j<2;j++)C(S+B*.22*Math.sin(V),3.44+j*.447,H+B*.22*Math.cos(V),.176,j===-1?"#59ec9c":"#542f23")}for(let S of[-450,-490])for(let H of[63,96,-198,-232])E(S,H,e);for(let S of[-627,-649])for(let H of[52,76])E(S,H,0);for(let S=-201;S>=-611;S-=37){if(Math.abs(S+470)<36)continue;let H=S<-470?72:76;if(v(S,4.8,H-10.44,.089,9.64,"#646261"),N(S,9.56,H-10.44,S,8.17,H-5,.087,m),P(S,8.183,H-5,.32,.13,1.58,m),S>-600){let V=Math.abs(S-37+470)<36?111:37;for(let B of[-6,-2,2,6])N(S,6.03,H+B,S-V,6.03,(S-V<-470?72:76)+B,.028,"#474545")}N(S,6.1,H-10.4,S,6.1,H+10.4,.023,m)}for(let S=0;S<7;S++)Ae(-658-14*S,-223-S*1.7,7),Ae(-658-14*S,-251-S*1.7,7),S<5&&Ae(-665-14*S,34-S*1.1,6.73);for(let S=0;S<5;S++)Ae(-184,164+18*S,7.25);let w=55;function K(S,H,V,B,j){let te=V-S,Y=B-H,ue=Math.hypot(te,Y);for(let U=0;U<j;U++){let Z=ue*(U+.24)/j,I=U%2;gr(w++,"avenue",($,W)=>{let M=((Z+W*$)/ue+I)%2,O=M>1?-1:1;return M>1&&(M=2-M),[S+te*M,-(H+Y*M),Math.atan2(te*O,Y*O)]})}}K(-196,98.25,-438,98.25,14),K(-440,59.4,-208,59.4,10),K(-495,97,-625,97,9),K(-614,60,-501,60,6),K(-646,32,-642,-133,8),K(-632.72,39,-630.84,-133,7),K(-435,-178,-191,-138.5,10),K(-584,-209,-518,-199,4),K(-249,-145,-192,-136,3),aa=!0;function le(S,H,V,B){let j=Math.cos(V),te=Math.sin(V);function Y(ue,U,Z,I,$,W,M){P(S+ue*j+Z*te,U,H-ue*te+Z*j,I,$,W,M,V)}Y(0,.276,0,3.67,.183,1.62,h),Y(0,.648,0,4.38,.641,1.894,B),Y(-.16,1.128,0,2.917,.51,1.759,"#243840"),Y(-.12,1.44,0,2.786,.141,1.804,B),Y(-.093,1.124,0,.125,.647,1.799,B);for(let ue of t){Y(2.197,.728,ue*.621,.061,.188,.431,g),Y(-2.197,.784,ue*.62,.062,.215,.424,"#ae2820"),Y(.865,1.132,ue*.959,.249,.129,.166,B);for(let U of t){let Z=1.37*U;_(1,S+Z*j+ue*.877*te,.39,H-Z*te+ue*.877*j,.37,.252,.37,"#242122",V,0,e),_(1,S+Z*j+ue*1.01*te,.39,H-Z*te+ue*1.01*j,.214,.031,.214,"#b5afa2",V,0,e)}}}let ve=["#963c30","#9dabb3","#d6c3a9","#364f64","#465050","#fffaf4"];for(let S=0;S<20;S++)le(-210-S*11.39,68.88,S%2?n:0,ve[S*13%6]);for(let S=0;S<7;S++)le(-496-S*16.51,65.61-S*.36,0,ve[S%6]);for(let S=0;S<10;S++)le(-634.01+S*.44,32-S*17.9,e+.027,ve[S%6]);aa=!1;for(let S of[-290.5,-373]){for(let[j,te,Y,ue]of[[.244,2.547,.336,"#9f8778"],[.477,2.239,.299,f],[.647,2.054,.111,"#39888b"]])v(S,j,87.19,te,Y,ue);let V=[];for(let j=0;j<12;j++){let te=n*j/6,Y=ue=>new G(S+Math.cos(te)*(1.84-ue*1.61),.717+4.77*ue*(1-ue),87.19+Math.sin(te)*(1.84-ue*1.61));for(let ue=0;ue<8;ue++){let U=Y(ue/8),Z=Y((ue+1)/8);N(U.x,U.y,U.z,Z.x,Z.y,Z.z,.022,"#b9e2e1")}V.push(Y)}let B=new $i(r[2],new _n({color:13758968}),48);B.frustumCulled=!1,$t.add(B),c.push((j,te)=>{if(B.visible=Math.hypot(S-te.x,87.19-te.z)<54,!!B.visible){for(let Y=0;Y<48;Y++){let ue=V[Y%12]((j*.00119+Y*.131)%1);B.setMatrixAt(Y,new Ut().makeScale(.048,.056,.048).setPosition(ue))}B.instanceMatrix.needsUpdate=!0}})}ge("\u0413\u0423\u041C",-442,6.7,56.71,7.5,0,"#95251d",3.9),ge("\u0413\u0423\u041C",-447.75,6.7,48,7.5,-e,"#95251d",3.9);let xe=new Ht,We=new _n;for(let{list:S,kind:H,range:V,bulb:B,parking:j}of i.values()){let te=new $i(r[H],H===6?z:B?We:xe,S.length);S.forEach(([Y,ue],U)=>{te.setMatrixAt(U,Y),te.setColorAt(U,ue)}),te.castShadow=H!==6&&!B,te.receiveShadow=!B,te.computeBoundingSphere(),$t.add(te),a.push([te,te.boundingSphere,V]),j&&$d.push(te)}let Ne={value:0};for(let[S,H]of b){S.colorSpace=Yt,S.anisotropy=4;let V=new Ht({map:S});if(S===Ie&&(nt=V),fe.some(B=>S===B.shop||S===B.map)){let B=fe.some(j=>S===j.shop);V.onBeforeCompile=j=>{j.uniforms.cityDusk=Ne,j.fragmentShader=`uniform float cityDusk;
`+j.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 vec2 bay=fract(vMapUv*vec2(4.,1.));
 float light=${B?"1.0":"step(.52,fract(dot(floor(vMapUv*vec2(4.,1.)),vec2(.387,.773))))"};
 if(abs(bay.x-.5)<${B?.346:.2} && abs(bay.y-.45)<${B?.34:.27}){
 totalEmissiveRadiance+=vec3(1.32,.67,.22)*cityDusk*light*clamp(diffuseColor.g*7.,0.,1.);
 }`)},V.customProgramCacheKey=()=>B?"display":"apartment"}for(let B of H.values()){let j=new pt(Qn(B),V);j.receiveShadow=!0,j.geometry.computeBoundingSphere(),$t.add(j),a.push([j,j.geometry.boundingSphere,345])}}return i.clear(),b.clear(),{era(S){nt.map=S<1995?qe:Ie},update(S,H,V){Ne.value=V?.79:0;for(let[B,j,te]of a)B.visible=H.distanceToSquared(j.center)<(te+j.radius)**2;if(Ri)for(let B of $d)B.visible=!1;for(let B of l)B.visible=!Ri&&H.distanceToSquared(B.position)<145**2;for(let B of c)B(S,H)}}}var Ff=ux(),Es=new Vs([[0,150],[0,133],[0,60],[0,-42],[0,-70],[-7,-83],[-48,-80],[-66,-88],[-71,-110],[-70,-142],[-46,-164],[-10,-182],[20,-202],[49,-207],[95,-216],[144,-214]].map(([n,e])=>new G(n,0,-e)));Es.arcLengthDivisions=1200;var Gn=new Vs([[0,-150],[0,-133],[0,-60],[0,42],[0,70],[-7,83],[-48,80],[-75,79],[-132,81],[-178,92.42],[-258,93.02],[-410,93.02],[-456,92],[-492,88],[-555,87],[-608,86.72],[-625,85.6],[-636,76],[-641,61],[-640,34],[-637,-51],[-635,-144],[-634,-204],[-632,-224],[-627,-231],[-613,-232],[-530,-219],[-477,-212],[-453,-192],[-431,-185],[-288,-163.3],[-178,-145],[-102,-137],[-63,-135],[-15,-135],[-5,-134],[0,-128],[0,-116],[0,-82]].map(([n,e])=>new G(n,0,e)));Gn.arcLengthDivisions=5400;var co=Math.floor(Gn.getLength()),va=Math.floor(Es.getLength()),rn=Gn,Hn=co,ho=1;function An(n,e){let t=1/0,i=0;for(let s=0;s<co;s++){let r=Gn.getPointAt(s/co),o=(r.x-n)**2+(r.z-e)**2;o<t&&(t=o,i=s)}return i}var la=[[0,"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F","\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F"],[225,"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B","\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B"],[An(-147,77),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \xB7 \u0418\u043D\u0442\u0435\u0440\u043D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u0430\u044F"],[An(-190,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0413\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u0430 \xAB\u0415\u0432\u0440\u043E\u043F\u0430\xBB \u0441\u043B\u0435\u0432\u0430"],[An(-251,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0411\u0443\u043B\u044C\u0432\u0430\u0440 \xB7 \u0443\u043B\u0438\u0446\u0430 \u041B\u0435\u043D\u0438\u043D\u0430"],[An(-392,76),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0413\u0423\u041C \xB7 \u0441\u043F\u0440\u0430\u0432\u0430 \u043F\u043E \u0445\u043E\u0434\u0443"],[An(-451,76),"\u041D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u0430\u0441\u0446\u0456","\u041F\u0440\u043E\u0441\u043F\u0435\u043A\u0442 \u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438"],[An(-484,75),"\u041B\u0435\u043D\u0456\u043D\u0430","\u041D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043D\u043A \u0441\u043F\u0440\u0430\u0432\u0430"],[An(-547,74),"\u041B\u0435\u043D\u0456\u043D\u0430","\u0414\u0430\u043B\u044C\u0448\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043E \xB7 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430"],[An(-630,70),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u043E\u043C \u0421\u0432\u0435\u043D\u0446\u0438\u0446\u043A\u043E\u0433\u043E \xB7 \u2116 30/13"],[An(-638,12),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0411\u0413\u0423 \xB7 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 31"],[An(-637,-66),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u043E\u043C \u0421\u0442\u0440\u0430\u0432\u0438\u043D\u0441\u043A\u043E\u0433\u043E \xB7 \u2116 20"],[An(-635,-162),"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0414\u0430\u043B\u044C\u0448\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043E \xB7 \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F"],[An(-623,-231),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0443\u044E"],[An(-502,-215),"\u041D\u0435\u0437\u0430\u043B\u0435\u0436\u043D\u0430\u0441\u0446\u0456","\u041F\u0440\u043E\u0441\u043F\u0435\u043A\u0442 \u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438"],[An(-450,-191),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F"],[An(-190,-146),"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F","\u041A \u043D\u0430\u0447\u0430\u043B\u0443 \u043A\u0440\u0443\u0433\u0430"],[An(-8,-135),"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F","\u0421\u043D\u043E\u0432\u0430 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u043E\u0439"]];function yp(n,e){As(),rn=n?Gn:Es,Hn=n?co:va,st=e,mr=-100,ho=1}var dx=0,Pc=1;Le("cafe").onclick=()=>{let n=[[185.34,1.559,.073,-.27],[90.4,-1.45,.05,2.65],[64.21,-1.44,.078,2.3],[86,-1.554,-.201,2.57],[81,-.76,1.06,1.55]];As(),Fn=!0;let e=dx++%n.length;Pc=[1,1.26,1.06,1.19,1][e],et.zoom=Pc,et.updateProjectionMatrix(),[st,vt,_t,cn]=n[e],Et=vt,Gt=_t};var px=0,mx=0,Fn=!1;Le("details").onclick=()=>{As(),Fn=!0;let n=[[77,-1.425,-.003,.84],[124,-1.25,-.066,1.1],[85,.162,-.49,0],[76,1.14,.085,-.41],[60,-1.14,.023,.8],[141,-1.295,.02,.68]];[st,vt,_t,cn]=n[mx++%n.length]};Le("next").onclick=()=>{As(),Fn=!0;let n=[[85,-.93,.19],[85,1.25,.39],[112,.85,.26],[133,-.83,.25],[178,.61,.19]];[st,vt,_t]=n[px++%n.length],Bn=!0};Le("jump").onclick=()=>{As(),st=15,vt=2.38,_t=.31,Bn=!0};var Nt=null,pa=0,or=null,vp=()=>!Fn&&!Nt&&st>=261&&st<=295;function Mp(n=!1){let e=rn.getPointAt(st/Hn),t=rn.getTangentAt(st/Hn);e.add(new G(-t.z*cn,0,t.x*cn));let i=new G(-68,0,64.7);n&&(t.copy(i).sub(e).normalize(),or=Math.atan2(-t.x,-t.z)),jt||(vt=0,_t=.135);let s=new Zr(e,e.clone().addScaledVector(t,Math.min(8,e.distanceTo(i)*.31)),new G(-68,0,74),i);Nt={path:s,len:s.getLength(),distance:0},cn=pa=0,Le("front").textContent="\u041A \u043F\u0443\u0442\u0438"}function Ic(){Nt=or=null,pa=0,Le("front").textContent="\u041F\u0440\u044F\u043C\u043E"}function gx(n){let e=Nt?Nt.path:rn,t=Nt?Nt.distance/Nt.len:st/Hn,i=e.getPointAt(t),s=e.getTangentAt(t),r=Math.atan2(-s.x,-s.z),o=Math.atan(Qt*.42),a=Nt?Math.atan2(i.x+68,i.z-57):r-o;(or===null||Fn)&&(or=a);let l=a-or,c=Math.atan2(Math.sin(l),Math.cos(l)),f=(Nt?1.36:1.85)*n;return or+=fi(c*(1-Math.exp(-n*9)),-f,f),{p:i,f:s,heading:Fn?r:or}}function _x(n,e,t){if(pa=vp()&&e>.38&&At>.5?pa+n:0,pa>=.22&&Mp(),Nt){let i=Nt.len-Nt.distance;return Nt.distance=Math.min(Nt.len,Nt.distance+t),i<=t&&(At=Qt=0),Math.min(i,t)}return cn=fi(cn+Qt*t*.42,-2.72,2.72),st+=t,st>=Hn&&(rn===Gn?(st=68,ho++,mr=-100):At=Qt=0),t}function xx(n,e){Ms.material.uniforms.seconds.value=n*.001;let t=st/Hn,{p:i,f:s,heading:r}=gx(e);et.position.set(i.x-cn*s.z,1.64+.0027*(Math.sin(oo)+.25*Math.sin(oo*2.7))*At,i.z+cn*s.x),Ye&&(et.position.copy(Ye.p),et.position.y=Ye.eye+(Ye.kind==="walk"?.031*Math.sin(oo)*Math.min(1,At):0),i.copy(Ye.p)),Sa&&Fn&&!Ye&&et.position.copy(Sa),Fn&&st===303&&(et.zoom=(rn===Gn?.82:1)*(et.aspect<1?Math.min(.94,et.aspect*1.84):.72),et.updateProjectionMatrix());let o=1-Nn.smoothstep(Math.abs(Et),.12,.84),a=Nt?.085+.121*Math.sin(Math.PI*Nt.distance/Nt.len):0,l=Nt?0:-Qt*.028*At/9*o;if(et.rotation.set(Gt+a*o,(Ye?Ye.angle:r)+Et,Ye?0:l,"YXZ"),Ms.position.copy(et.position),Math.abs(mr-st)>14||et.position.distanceToSquared(ei.target.position)>420){mr=st;let h=new G(73,Cn?45:121,59),u=new G().crossVectors(po,h).normalize(),d=new G().crossVectors(h,u).normalize(),m=104/ei.shadow.mapSize.x,y=ei.target.position.copy(i);for(let g of[u,d]){let p=y.dot(g);y.addScaledVector(g,Math.round(p/m)*m-p)}ei.position.copy(y).add(h),Mi.shadowMap.needsUpdate=!0}for(let h of gp){let u=h.geometry.boundingSphere;h.visible=u.center.distanceToSquared(et.position)<(u.radius+102)**2}for(let h of op)h.visible=h.boundingSphere.center.distanceToSquared(et.position)<(h.boundingSphere.radius+h.userData.range)**2;for(let h of ya)h.count=0;for(let h of _p)h(n/1e3);for(let h of ya)h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0);let c=-i.z;Ff.update(n,et.position,Cn);let f="";if(c>-3&&c<112&&Math.abs(Math.sin(Et))>.4){let h=Math.sin(Et)>0,u=c-(h?5.7+cn:7.4-cn)*Math.cos(Et)/Math.abs(Math.sin(Et));f=h?u<-3?"":u<32?"\u2116 4 \xB7 \u0414\u043E\u043C \u041F\u0440\u0443\u0448\u0438\u043D\u0441\u043A\u043E\u0439":u<50?"\u2116 6 \xB7 \u0414\u043E\u043C \u0413\u0443\u0440\u0432\u0438\u0447\u0430":u<68?"\u2116 8 \xB7 \u0414\u043E\u043C \u0428\u0443\u043B\u044C\u043C\u0430\u043D\u0430":u<80?"\u2116 10 \xB7 \u0414\u043E\u043C \u0412\u0435\u043D\u0434\u043E\u0440\u0444\u0430":u<89?"\u2116 12 \xB7 \u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434":"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F":u<1?"":u<53?"\u2116 3 \xB7 \u0414\u043E\u043C \u0432\u0438\u0446\u0435-\u0433\u0443\u0431\u0435\u0440\u043D\u0430\u0442\u043E\u0440\u0430":u<94?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F \xB7 \u0422\u0435\u0440\u0440\u0430\u0441\u044B":"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F"}if(Le("portal").hidden=st<261||st>329,Le("enter").hidden=st<163||st>209,Le("meter").style.width=100*t+"%",Le("place").textContent=Nt?"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B":c>126&&c<144?"\u041A\u0430\u043C\u0441\u0430\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F":c>-75?"\u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u044F":i.x>103?"\u041D\u044F\u043C\u0456\u0433\u0430":c<-165?"\u0412\u0435\u0440\u0445\u043D\u0456 \u0433\u043E\u0440\u0430\u0434":"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B",Le("note").textContent=Ac<6?"\u0424\u0430\u0441\u0430\u0434\u044B "+Ac+" / 6":Nt?Nt.distance===Nt.len?"\u0423 \u0432\u0445\u043E\u0434\u0430 \xB7 \u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B, 9":"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443 \xB7 "+Math.ceil(Nt.len-Nt.distance)+" \u043C":vp()?"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443  \u2197  \u0420\u0443\u043B\u044C \u0432\u043F\u0440\u0430\u0432\u043E":Le("portal").hidden?st>=Hn?"\u041D\u044F\u043C\u0456\u0433\u0430 \xB7 \u0424\u0438\u043D\u0438\u0448  \u21BB":st<4?"\u0422\u044F\u043D\u0438 \u043A\u0440\u0443\u0436\u043E\u043A \u0432\u0432\u0435\u0440\u0445 \u0438 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u044B":st>180&&st<191?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F, 2 \xB7 Le Gosse":f||(c>126?"\u041F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043E\u043A \xB7 \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u0430\u044F":c>90?"\u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F":c>80?"\u2116 12 \xB7 \u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0444\u0430\u0441\u0430\u0434":c>68?"\u2116 10 \xB7 \u0414\u043E\u043C \u0412\u0435\u043D\u0434\u043E\u0440\u0444\u0430":c>50?"\u2116 8 \xB7 \u0414\u043E\u043C \u0428\u0443\u043B\u044C\u043C\u0430\u043D\u0430":c>32?"\u2116 6 \xB7 \u0414\u043E\u043C \u0413\u0443\u0440\u0432\u0438\u0447\u0430":c>0?"\u2116 3 \u0438 4 \xB7 \u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0444\u0430\u0441\u0430\u0434\u044B":c>-72?"\u0412\u043F\u0435\u0440\u0435\u0434\u0438 \xB7 \u0413\u043E\u0441\u0442\u0438\u043D\u044B\u0439 \u0434\u0432\u043E\u0440":st<295?"\u041A\u043E\u0441\u0442\u0451\u043B \u0414\u0435\u0432\u044B \u041C\u0430\u0440\u0438\u0438":c>-160?"\u041C\u0438\u043D\u0441\u043A\u0430\u044F \u0440\u0430\u0442\u0443\u0448\u0430":i.x<55?"\u0421\u0432\u044F\u0442\u043E-\u0414\u0443\u0445\u043E\u0432 \u0441\u043E\u0431\u043E\u0440":"\u041A \u041D\u0435\u043C\u0438\u0433\u0435"):"\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0421\u0432\u043E\u0431\u043E\u0434\u044B, 9",rn===Gn&&st>=330){let[,h,u]=la.findLast(([d])=>d<=st);Le("place").textContent=h,Le("note").textContent=u}else rn===Gn&&ho>1&&st<99&&(Le("note").textContent="\u041A\u0440\u0443\u0433 "+ho+" \xB7 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u0430\u044F")}Le("length").textContent=((co-68)/1e3).toFixed(2).replace(".",",")+" \u043A\u043C";sn("trip",()=>{pn(),At=Qt=0,Le("itinerary").showModal()});Le("backTrip").onclick=()=>Le("itinerary").close();for(let[n,e]of[["circuit",0],["lenin",la[2][0]],["gum",la[5][0]],["marx",la[8][0]+40],["homeRoute",la[13][0]],["oldTrip",0]])Le(n).onclick=()=>{Le("itinerary").close(),yp(n!=="oldTrip",e)};var kc=Ss(!1);kc.repeat.set(1.6,82);var Bf=new Zt(6.6,1,1,440),yx=Bf.attributes.position;for(let n=0;n<=440;n++){let e=(232+(va-232)*n/440)/va,t=Es.getPointAt(e),i=Es.getTangentAt(e);for(let s=0;s<2;s++){let r=(s-.5)*6.6;yx.setXYZ(2*n+s,t.x-r*i.z,-.025,t.z+r*i.x)}}Bf.computeVertexNormals();kc.colorSpace=Yt;kc.anisotropy=4;var bp=new pt(Bf,new Ht({map:kc,side:Jt,color:15982532}));bp.receiveShadow=!0;$t.add(bp);var Sp=new Gr(128,{generateMipmaps:!0,minFilter:Ei}),ca=new Vr(.5,490,Sp);ca.position.set(-8.9,5,-72);var vx=()=>{Ff.update(0,ca.position,!1);let n=Ms.position.clone(),e=[...ya,...xp,rr],t=e.map(i=>i.visible);ca.position.set(0,4,-72),Ms.position.copy(ca.position),e.forEach(i=>i.visible=!1),ca.update(Mi,$t),e.forEach((i,s)=>i.visible=t[s]),rr.material.envMap=Sp.texture,rr.material.reflectivity=.58,rr.material.combine=Il,rr.material.needsUpdate=!0,Ms.position.copy(n)},cn=0,st=0,At=0,Qt=0,Kd=0,oo=0,Bn=!0,vt=0,_t=.135,jt=null,bn={},Mf=Le("hud"),Ve=Mf.getContext("2d"),Rn,tn;onresize=()=>{let n=innerWidth,e=innerHeight;et.aspect=n/e,et.fov=n<e?73:Math.max(46,Math.min(60,94/et.aspect)),et.updateProjectionMatrix(),Mi.setSize(n,e,!1),Rn=Mf.width=n*1.5,tn=Mf.height=e*1.5,Bn=!0};onresize();function fo(){Sa=null,Fn=!1,(Pc!==1||et.zoom!==1)&&(Pc=et.zoom=1,et.updateProjectionMatrix())}function As(){Ye=null,ti=null,ho=1,mr=-100,zt&&zt.leave(),Ic(),Et=0,Gt=.135,pn(),fo(),cn=st=At=Qt=oo=vt=0,_t=.135,Bn=!0}Le("again").onclick=As;Le("front").onclick=()=>{cn=fi(cn,-2.72,2.72),Nt&&(pn(),Ic(),cn=At=Qt=0,Et=0,Gt=.135),fo(),vt=0,_t=.135,Bn=!0};var Bi=Le("stick"),Tp=Le("knob"),bf=Le("tether"),fi=Nn.clamp,an=null,_r=0,mo=0;function wp(n){if(!an||n&&n.pointerId!==an.id)return;let e=an.id;an=null,_r=mo=0,Bi.classList.remove("moving"),Tp.style.transform="",bf.style.transform="",Bi.hasPointerCapture(e)&&Bi.releasePointerCapture(e),Bn=!0}Bi.onpointerdown=n=>{an||n.button!==0||(n.preventDefault(),Bi.setPointerCapture(n.pointerId),an={id:n.pointerId,x:n.clientX,y:n.clientY,reach:fi(innerHeight*.12,66,98)},innerHeight<=500&&(an.reach=61),Bi.classList.add("moving"))};Bi.onpointermove=n=>{if(!an||n.pointerId!==an.id)return;let e=fi(n.clientX-an.x,-66,66),t=fi(an.y-n.clientY,zt||Ye?-an.reach:0,an.reach);_r=Math.sign(t)*Math.max(0,Math.abs(t)-5)/(an.reach-5);let i=Math.max(0,Math.abs(e)-7)/59;mo=Math.sign(e)*i*(.55+.45*i),Tp.style.transform="translate("+e+"px,"+-t+"px)";let s=Math.hypot(e,t);bf.style.height=s+6+"px",bf.style.transform="translate("+e/2+"px,"+(-t/2-s/2)+"px) rotate("+Math.atan2(e,t)+"rad)",Bn=!0};Bi.onpointerup=Bi.onpointercancel=Bi.onlostpointercapture=wp;function pn(){wp(),bn={},jt=null}onkeydown=onkeyup=n=>{let e={KeyW:"Up",KeyS:"Down",KeyA:"Left",KeyD:"Right"}[n.code]||n.code.replace("Arrow","");if(!(Le("album").open||Le("itinerary").open||Le("book").open)){if(zt&&n.code==="Escape"&&n.type==="keydown"){zt.escape();return}n.code==="KeyR"&&n.type==="keydown"&&As(),["Up","Down","Left","Right"].includes(e)&&(n.preventDefault(),document.body.classList.contains("quiet")||(bn[e]=n.type==="keydown"?1:0))}};onblur=pn;addEventListener("resize",pn);document.addEventListener("visibilitychange",()=>{document.hidden&&(pn(),At=Qt=0)});ss.onpointerdown=n=>{jt||n.button!==0||(ss.setPointerCapture(n.pointerId),jt={id:n.pointerId,x:n.clientX,y:n.clientY,yaw:vt,pitch:_t,moved:!1})};ss.onpointerup=n=>{if(!(!jt||jt.id!==n.pointerId)&&!an&&!jt.moved&&Math.hypot(jt.x-n.clientX,jt.y-n.clientY)<6){if(zt){if(zt===is&&np(n.clientX,n.clientY,is.view))return;zt.tap(n.clientX,n.clientY);return}if(!document.body.classList.contains("quiet")&&(np(n.clientX,n.clientY,et)||zx(n.clientX,n.clientY)))return;if(!Le("portal").hidden&&!document.body.classList.contains("quiet")){let t=new Ki;t.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},et);let i=t.ray.intersectPlane(new Yn(new G(0,0,1),-57),new G);if(i&&Math.abs(i.x+68)<2.6&&i.y>-.5&&i.y<5){Le("portal").click();return}}if(!Le("enter").hidden&&!document.body.classList.contains("quiet")){let t=new Ki;t.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},et);let i=t.ray.intersectPlane(new Yn(new G(1,0,0),-5.45),new G);if(i&&Math.abs(i.z+xa)<1.54&&i.y>0&&i.y<4.2){Le("enter").click();return}}document.body.classList.toggle("quiet")&&(pn(),At=Qt=0)}};ss.onlostpointercapture=n=>{jt&&jt.id===n.pointerId&&(Et=vt,Gt=_t,jt=null)};ss.onpointermove=n=>{if(!jt||jt.id!==n.pointerId)return;let e=n.clientX-jt.x,t=n.clientY-jt.y;!jt.moved&&Math.hypot(e,t)<6||(jt.moved=!0,vt=jt.yaw+e*3/innerWidth,_t=fi(jt.pitch+t*2/innerHeight,-.8,zt&&zt===ma?1.55:1.2),Bn=!0)};function Mx(){let n=Math.min(Rn,tn*1.2);Ve.save(),Ve.translate(Rn/2+Math.sin(Et)*n,tn-Math.max(tn*.145,Math.min(155*1.5,tn*.25))),Ve.scale(n,n),Ve.rotate(Nt?0:Qt*.115);function e(t,i,...s){Ve.beginPath();for(let r of s)Ve.lineTo(...r);Ve.lineJoin=Ve.lineCap="round",Ve.strokeStyle=t,Ve.lineWidth=i,Ve.stroke()}for(let t of[-1,1]){e("#182729",.005,[0,.085],[t*.135,-.12],[t*.23,-.087]);let i=[[0,.015],[t*.12,.009],[t*.2,-.05],[t*.34,-.03]];e("#182729",.029,...i),e(Be.bike==="speed"?"#e55438":Be.coat?"#449a99":"#819299",.012,...i),e("#273332",.048,i[2],i[3]),e("#e49d56",.009,[t*.214,-.049],[t*.224,-.047])}e("#1e3034",.044,[0,0],[0,.22]),Ve.fillStyle="#14232a",Ve.fillRect(-.05,-.039,.1,.086),Ve.fillStyle="#d2ebad",Ve.fillRect(-.041,-.03,.082,.064),Ve.fillStyle="#172929",Ve.font="bold 0.04px monospace",Ve.textAlign="center",Ve.fillText(Math.round(At*3.6),0,.017),Ve.restore()}var is=null,zt=null,ma=null;function sn(n,e){let t=Le(n);t.addEventListener("touchend",s=>s.preventDefault(),{passive:!1});let i=null;t.onpointerdown=s=>{s.pointerType==="touch"&&(i=s.pointerId)},t.onpointercancel=()=>{i=null},t.onpointerup=s=>{s.pointerId===i&&(i=null,t.contains(document.elementFromPoint(s.clientX,s.clientY))&&e())},t.onclick=e}sn("mary",()=>{As(),Fn=!0,st=303;let n=rn.getPointAt(st/Hn),e=rn.getTangentAt(st/Hn);Et=vt=Math.atan2(n.x+68,n.z-55)-Math.atan2(-e.x,-e.z),_t=Gt=.352});sn("portal",()=>{ma||(ma=bx()),ma.enter()});var cr=[...Le("album").querySelectorAll("img")],ar=0;function Of(n){ar=(n+cr.length)%cr.length,cr.forEach((t,i)=>t.hidden=i!==ar),Le("label").textContent=cr[ar].alt+"   \xB7   "+(ar+1)+" / 3";let e="https://commons.wikimedia.org/wiki/File:Jezuici_w_Mi\u0144sku_wn\u0119trze"+["","_o\u0142tarz","_kopula"][ar]+".jpg";Le("credit").innerHTML='<a href="'+e+'" target="_blank" rel="noopener">Konarski</a> \xB7 <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a><br>\u0412 3D \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u044B \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B \u0444\u043E\u0442\u043E'}sn("prevPic",()=>Of(ar-1));sn("nextPic",()=>Of(ar+1));sn("closeAlbum",()=>Le("album").close());function bx(){let n=new zs,e=new gn(63,1,.042,80);Sx(n);let t=new mi;n.add(t),t.position.set(-.33,1.36,9.82);let i=new pt(new Ct(.055,.064,.28,16),new _n({color:16772528})),s=new pt(new yn(.038,10,8),new _n({color:16757277}));s.position.y=.21,t.add(i,s);let r=new pt(new Ct(.1,.2,1,12),new Ht({color:9921334}));r.position.y=-.57,t.add(r);let o,a,l,c,f,h,u,d;function m(P,v,C,N,R){pn(),o=v,a=C,l=u=d=0,c=!1,f=P,Et=vt=N,_t=Gt=R,Le("caption").textContent=P,Le("sit").textContent="\u0421\u0435\u0441\u0442\u044C \u043D\u0430 \u0441\u043A\u0430\u043C\u044C\u044E",Le("stick").hidden=!1}function y(){Ye=null,ti=null,h=[vt,_t],zt=ma,document.body.className="inside church",At=Qt=0,Ve.clearRect(0,0,Rn,tn),m("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444",0,11.58,0,.207)}function g(){pn(),zt=null,document.body.className="",Le("stick").hidden=!1,[Et,Gt]=[vt,_t]=h,Bn=!0}sn("exitChurch",g),sn("altarView",()=>m("\u0410\u043B\u0442\u0430\u0440\u044C",-.55,-6.24,-.045,.334)),sn("vaultView",()=>m("\u0421\u0432\u043E\u0434\u044B",0,2.62,0,1.363)),sn("pipes",()=>m("\u041E\u0440\u0433\u0430\u043D",-2.85,-3.38,Math.PI+.199,.393)),sn("photos",()=>{pn(),Of(f==="\u0410\u043B\u0442\u0430\u0440\u044C"?1:f==="\u0421\u0432\u043E\u0434\u044B"?2:0),Le("album").showModal()});function p(P,v){if(c){m("\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444",Math.sign(o)*.84,a,0,.172);return}let C=P<0?-1:1,N=fi(Math.round((v+4.9)/1.42),0,9);m("\u041D\u0430 \u0441\u043A\u0430\u043C\u044C\u0435",C*2.21,-4.9+N*1.42-.16,C*.169,.158),c=!0,Le("sit").textContent="\u0412\u0441\u0442\u0430\u0442\u044C",Le("stick").hidden=!0}sn("sit",()=>p(o,a));function T(P,v){let C=new Ki;C.setFromCamera({x:P/innerWidth*2-1,y:1-v/innerHeight*2},e);let N=C.ray.intersectPlane(new Yn(po,-.57),new G);if(document.body.classList.contains("quiet")){document.body.classList.remove("quiet");return}N&&Math.abs(N.x)>1.22&&Math.abs(N.x)<4.39&&N.z>-5.54&&N.z<8.6?p(N.x,N.z):N&&N.z>13.8&&Math.abs(N.x)<1.62?g():(pn(),document.body.classList.add("quiet"))}function x(P,v){let C=Math.abs(P);return!(C>8.49||v<-9.44||v>13.56||C>1.08&&C<4.56&&v>-5.58&&v<8.63||C>4.25&&C<5.95&&Math.abs(v-6*Math.round(v/6))<1.09)}function _(P,v){if((e.aspect!==et.aspect||e.fov===63)&&(e.aspect=et.aspect,e.fov=et.aspect<1?83:68,e.updateProjectionMatrix()),!c&&!Le("album").open){let C=an?mo:(bn.Right||0)-(bn.Left||0),N=an?_r:(bn.Up||0)-(bn.Down||0),R=3.26/Math.max(1,Math.hypot(C,N)),b=Math.sin(vt),F=Math.cos(vt),ie=1-Math.exp(-15*v);u+=(R*(C*F-N*b)-u)*ie,d+=(R*(-C*b-N*F)-d)*ie,x(o+u*v,a)&&(o+=u*v),x(o,a+d*v)&&(a+=d*v),l+=Math.hypot(u,d)*v*3.7,(C||N)&&(Le("caption").textContent=f=a<-6?"\u0423 \u0430\u043B\u0442\u0430\u0440\u044F":Math.abs(o)>5?"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043D\u0435\u0444":"\u0413\u043B\u0430\u0432\u043D\u044B\u0439 \u043D\u0435\u0444")}t.visible=It("candle"),s.scale.y=1.8+.4*Math.sin(.012*P),e.position.set(o,c?1.16:1.59+.009*Math.sin(l),a),e.rotation.set(_t,vt,0,"YXZ"),e.updateMatrixWorld(),Mi.render(n,e)}return{enter:y,leave:g,draw:_,tap:T,escape(){c?p():g()}}}function Sx(n){let e=[],t=[],i=[],{shape:s,B:r,O:o,C:a,segment:l,shade:c,paint:f,panel:h}=Ep(n,e,t,i),u="#fff5e1",d="#e4d3bf",m="#e9b7a7",y="#f8e6d6",g="#d69b41",p="#985f29",T="#fff5d9",x="#824322",_="#4c2519",P="#332625",v=Math.PI,C=[-1,1],N=new ct(1.85,1.68,1.54),R=(A,z)=>{let k=new pt(A,z);return n.add(k),k},b=cr.map(A=>{let z=new wn(A);return z.colorSpace=Yt,z.anisotropy=4,A.complete?z.needsUpdate=!0:A.addEventListener("load",()=>z.needsUpdate=!0,{once:!0}),z});function F(A,z,k,Q,X){let E=b[A].clone();return E.offset.set(z,1-k-X),E.repeat.set(Q,X),cr[A].complete||cr[A].addEventListener("load",()=>E.needsUpdate=!0,{once:!0}),E}function ie(A,z,k,Q,X,E,w=!1){s(new li(Q,X,7,32,v),E,A,z,k,1,1,1,0,w?v/2:0)}function ne(A,z,k,Q,X){for(let[E,w,K,le]of[[0,0,.26,d],[.17,.12,.11,u],[.28,.18,.061,g],[.47,.28,.28,u],[.68,.44,.143,y],[.81,.54,.099,u]])r(le,A,z+E,k,Q+w,K,X+w)}let J=81,he=()=>(J=J*16807%2147483647,J/2147483647),re=f(1024,2048,(A,z,k)=>{A.fillStyle="#968474",A.fillRect(0,0,z,k);for(let X=0;X<32;X++)for(let E=0;E<64;E++)A.fillStyle="hsl(32,32%,"+(71+he()*7)+"%)",A.fillRect(X*32,E*32,31.4,31.4);for(let X=0;X<68e3;X++)A.fillStyle=he()>.5?"#53362a21":"#fff5da51",A.fillRect(z*he(),k*he(),he()*3,1+he()*1.6);for(let X of C)for(let E of[1.18,4.66,8.52]){let w=z/2+X*E*z/18;A.fillStyle="#52463b",A.fillRect(w-6,0,12,k),A.fillStyle="#eedab6",A.fillRect(w-1,0,2,k)}let Q=A.createLinearGradient(0,0,z,0);for(let[X,E]of[[0,"#2b191290"],[.16,"#46372712"],[.25,"#311c1460"],[.5,"#fff3d329"],[.75,"#311c145a"],[1,"#3125197a"]])Q.addColorStop(X,E);A.fillStyle=Q,A.fillRect(0,0,z,k);for(let X=0;X<5;X++){A.save(),A.translate(335,323+346*X),A.transform(1,-.33,0,1,0,0);let E=A.createLinearGradient(-260,0,340,0);E.addColorStop(0,"#fffcdf14"),E.addColorStop(.52,"#fffad5b0"),E.addColorStop(1,"#fff4c400"),A.fillStyle=E;for(let w=0;w<4;w++)for(let K=0;K<4;K++)A.fillRect(-252+K*150,w*36,146,33);A.restore()}});h(re,0,0,-2,18,32,0,-v/2),r(m,0,7.7,-18,18,15.4,.35),r(y,0,7.7,14,18,15.4,.36),r(u,0,11,-16,18,.38,4);for(let A of C)r(y,A*7,9.52,-2,4,2.6,32);let ge=F(2,.031,.03,.944,.86),ae=[F(1,.324,.302,.434,.157),F(1,.238,.03,.583,.223),ge,F(0,.304,.002,.429,.124),F(0,.315,.43,.413,.092)];for(let A of[-12,-6,0,6,12]){let z=new Zt(1,1,48,24),k=z.attributes.position;for(let Q=0;Q<k.count;Q++){let X=k.getX(Q)*v,E=6*k.getY(Q),w=5.1*Math.sin(X),K=A===0?Math.max(0,1-(w*w+E*E)/8.94)**2:0;k.setXYZ(Q,w,10.48+4.05*Math.cos(X)+1.92*K,A+E),A===0&&z.attributes.uv.setX(Q,fi(.5+w/8.34,.006,.994))}z.computeVertexNormals(),R(z,new _n({map:ae[A/6+2],side:Jt,color:A===0?new ct(1.14,1.14,1.1):new ct(2.9,2.85,2.73)}));for(let Q of[4.98,5.11])s(new li(Q,.133,8,40,v),Q>5?g:u,0,10.48,A-3,1,.802,1)}for(let A of[-15,13.77])r(y,0,12.59,A,10.28,4.1,.26);function fe(A,z,k,Q,X,E){let w=!!E;function K(le,ve,xe,We,Ne,S){w?r(le,A-E*We,xe,k+ve,.094,S,Ne):r(le,A+ve,xe,k+We,Ne,S,.094)}K(T,0,z+X/2,.05,Q,X),s(new Ct(Q/2,Q/2,.095,32),T,A-(E||0)*.05,z+X,k+(E?0:.05),1,1,1,v/2,E?v/2:0),ie(A,z+X,k,Q/2+.07,.145,u,w);for(let le=-3;le<=3;le++){let ve=Q*le/6,xe=X+Math.sqrt(Math.max(0,Q*Q/4-ve*ve));K(P,ve,z+xe/2,.126,le%3?.025:.069,xe)}for(let le=0;le<=4;le++)K(P,0,z+X*le/4,.131,Q,.052);K(u,0,z,.17,Q+.48,.18)}function Me(A,z,k){for(let Q=-3;Q<=3;Q++){let X=Q*.155;o(Q%2?g:p,A+X,z,k,.093,.26,.122,0,0,-Q*.16),o(g,A+X,z+.213,k+.062,.072,.078,.074)}}for(let A of C){r(m,A*9,4.4,-2,.26,8.9,32),r(d,A*7,8.4,-2,4,.52,32),r(d,A*5.23,9.43,-2,.49,3.4,32),ne(A*5.1,7.46,-2,.77,31.69),r("#a98c71",A*8.78,.5,-2,.21,1,32);for(let z of[-12,-6,0,6,12]){let k=5.11*A;r(y,k,3.9,z,1.32,7.8,1.47),c(k,z,3.59,3.63);for(let Q of[-.48,.48])r(u,A*4.41,3.97,z+Q,.22,6.62,.22),r(g,A*4.29,7.08,z+Q,.18,.4,.34);r(m,A*4.41,3.82,z,.12,5.6,.66),r(u,A*4.39,3.82,z,.17,5.46,.56),r(m,A*4.348,3.82,z,.12,5.31,.51),ne(k,7.37,z,1.53,1.8),r(d,k,.32,z,1.62,.64,1.74);for(let Q of C){Me(k,7.04,z+Q*.77);for(let X=-2;X<=2;X++)o(g,A*4.26,7.1,z+X*.197,.103,.24,.119,X*.24)}r(y,A*8.7,4,z,.47,8.02,1.42),r(m,A*8.41,3.6,z,.114,5.86,.89);for(let Q of[-1,1])o(T,A*4.03,2.91,z+Q*.158,.074,.159,.074);l(g,A*4.28,2.48,z,A*4.04,2.79,z,.048)}for(let z of[-15,-9,-3,3,9]){let k=new Zt(1,1,32,1),Q=k.attributes.position;for(let X=0;X<Q.count;X++){let E=2*Q.getX(X);Q.setXYZ(X,A*4.56,Q.getY(X)>0?7.63:4.77+2.36*Math.sqrt(1-E*E),z+2.36*E)}k.computeVertexNormals(),R(k,new Ht({color:m,side:Jt}));for(let[X,E,w]of[[2.31,.19,u],[2.54,.063,d],[2.64,.073,u]])ie(A*4.57,4.77,z,X,E,w,!0);for(let X of C)r(u,A*4.78,2.43,z+X*2.28,.72,4.9,.22);fe(8.81*A,4.69,z,3.22,1.4,A),fe(4.92*A,8.55,z,2.51,1.13,A);for(let X=-8;X<=8;X++)r(P,A*4.51,8.59,z+X*.29,.045,.58,.038);r(P,A*4.51,8.9,z,.058,.053,5.03),r(_,A*8.77,1.34,z,.18,2.68,1.83);for(let X of C)r(x,A*8.59,1.33,z+X*.435,.19,2.39,.74);ie(A*8.65,2.36,z,.96,.132,_,!0)}}for(let A of C)for(let z=0;z<10;z++){let k=-4.9+z*1.42,Q=A*2.817;c(Q,k,4.65,1.86),r(x,Q,.478,k,3.012,.105,.43),r(_,Q,.708,k+.229,2.94,.57,.092,.143),r(x,Q,.996,k+.269,3.011,.074,.137),r("#ad632e",Q,1.026,k+.27,3.02,.032,.138),r(x,Q,.163,k+.559,2.98,.077,.177);for(let X=-2;X<=2;X++){let E=Q+X*.55;r("#673620",E,.726,k+.306,.488,.378,.035,.143),r(_,E,.726,k+.329,.409,.292,.032,.143)}r(p,Q,.945,k+.316,2.873,.016,.045),r(x,Q,.636,k+.391,2.622,.05,.161);for(let X=0;X<(z%3===2?2:1);X++){let E=Q+A*(X*.57-.383),w=z%2?"#56202c":"#213a37";r(w,E,.781,k+.374,.178,.258,.034,.191),r("#e9d9ad",E,.778,k+.404,.171,.249,.022,.191),r(w,E,.78,k+.424,.177,.256,.018,.191),r(g,E,.804,k+.445,.01,.076,.01,.191),r(g,E,.815,k+.446,.046,.009,.01)}for(let X of C){let E=Q+X*1.42;r(_,E,.227,k,.154,.45,.53),r(x,E,.093,k+.066,.198,.166,.84),r(x,E,.69,k+.09,.15,.59,.356,.29),o(x,E,.876,k+.192,.092,.178,.176),o(_,E,.596,k-.098,.099,.113,.143),o(p,E,.882,k+.199,.101,.079,.078)}}for(let A=0;A<5;A++)r(d,0,.09+A*.151,-14.12-A*.236,12,.18,8.12-A*.472),r("#95332e",0,.104+A*.151,-14.09-A*.236,2.61,.182,8.21-A*.472);for(let A of C){for(let k=0;k<2;k++){let Q=A*(2.18+k*1.48),X=-16.81+k*1.44;r(y,Q,1.55,X,1.34,1.64,1.38),a("#c9b3a1",Q,5.42,X,.461,6.52);for(let E of[2.34,2.5,8.21,8.43])a(g,Q,E,X,.56,.13);Me(Q,8.66,X+.302),ne(Q,9.05,X,1.38,1.44)}let z=2.91*A;r(u,z,1.76,-15.29,1.47,1.99,1.28),s(new Ct(.269,.496,1.78,11),"#503329",z,3.66,-15.21,1,1,1),o("#81553b",z,4.656,-15.159,.173,.237,.167),o("#39281f",z,4.741,-15.219,.192,.206,.196),o("#81553b",z-A*.036,4.639,-14.995,.035,.064,.042),o("#4c2f20",z,4.498,-15.042,.121,.108,.078);for(let k of C)o("#31211b",z+k*.072-A*.036,4.682,-15.004,.033,.012,.021);for(let k=0;k<9;k++)o("#593b29",z+.159*Math.cos(k*.77),4.754+.03*Math.cos(k*3),-15.2+.164*Math.sin(k*.77),.056,.084,.054);for(let k=0;k<5;k++)l("#865637",z-.282+k*.04,4.36-k*.086,-14.981,z+.302,3.934-k*.078,-15.042,.02);for(let k=-3;k<=3;k++){let Q=k*.35;l(k%2?"#734529":"#3d2820",z+.49*Math.sin(Q),2.867,-15.21+.498*Math.cos(Q),z+.33*Math.sin(Q+.21),3.874,-15.21+.35*Math.cos(Q+.21),.041)}A===1?(l(p,z+.44,2.82,-14.976,z+.44,4.86,-14.976,.028),o(g,z+.44,4.94,-14.976,.063,.085,.063)):(r("#412419",z-.24,4.06,-14.79,.317,.441,.105,0,0,-.17),r(g,z-.24,4.06,-14.718,.179,.022,.025,0,0,-.17)),o("#58332a",z,4.28,-15.21,.39,.221,.32),l("#412823",z+.288,4.23,-15.18,z+.349,3.89,-14.89,.12),l("#59372b",z+.349,3.89,-14.89,z+.094,4.04,-14.75,.095),o("#926449",z+.088,4.025,-14.76,.09,.099,.085);for(let k=-2;k<=2;k++)l("#5d3d2c",z+.138*k,2.85,-14.871,z+.067*k,3.79,-14.928,.049);r("#45291e",z,2.82,-15.21,1.01,.14,.89),l("#503329",z-.23,4.32,-15.17,z+.19,3.89,-14.97,.136)}fe(0,8.11,-14.76,2.08,2.06,0);let Ue=F(1,.496,.714,.126,.205);h(Ue,0,5.66,-16.43,2.74,5.13,0,0,!0).material.color.setRGB(3.65,3.45,3.14);for(let A of C)r(g,A*1.413,5.67,-16.45,.11,5.39,.19);for(let A of[3.04,8.28])r(g,0,A,-16.45,2.92,.15,.19);ie(0,8.28,-16.45,1.4,.091,g),r(u,0,1.84,-15.47,4.62,1.96,1.144),ne(0,2.45,-15.47,4.81,1.27),r(p,0,2.17,-14.84,1.09,1.84,.39),r("#8e2321",0,2.25,-14.6,.77,1.31,.14),r(u,0,1.25,-12.83,3,.98,1.01),r(g,0,1.68,-12.83,3.31,.094,1.14),r("#fffef5",0,1.78,-12.83,3.48,.124,1.25);for(let[A,z,k,Q]of[[0,1.24,.087,.694],[0,1.37,.439,.079]])r(g,A,z,-12.29,k,Q,.094);for(let A of C)for(let z=0;z<4;z++){let k=A*(1.96+z*.36);a(g,k,1.45,-12.62,.036,1.33),a(u,k,2.26,-12.62,.06,.4),o(T,k,2.53,-12.62,.04,.091,.039)}let He=f(2048,112,(A,z,k)=>{let Q=A.createLinearGradient(0,0,0,k);for(let[X,E]of[[0,"#72533d"],[.12,"#ead9ba"],[.5,"#fff0d6"],[.91,"#cfb392"],[1,"#533e2e"]])Q.addColorStop(X,E);A.fillStyle=Q,A.fillRect(0,0,z,k),A.fillStyle="#533529",A.textAlign="center",A.font="55px Georgia,serif",A.fillText("NON NOBIS DOMINE NON NOBIS SED NOMINI TUO DA GLORIAM",1024,75,1970)});function Te(A,z){let k=new Zt(1,1,72,1),Q=k.attributes.position;for(let X=0;X<Q.count;X++){let E=v*(.5-Q.getX(X)),w=4.72+Q.getY(X)*.637;Q.setXYZ(X,w*Math.cos(E),10.47+.802*w*Math.sin(E),A)}k.computeVertexNormals(),R(k,new Ht({map:z,side:Jt}))}Te(-8.91,He);let ce=f(1024,128,(A,z,k)=>{A.fillStyle="#ae6751",A.fillRect(0,0,z,k);for(let Q of[6,121])A.fillStyle="#fbe4ba",A.fillRect(0,Q,z,5);for(let Q=0;Q<16;Q++){A.save(),A.translate(Q*64+32,64),A.strokeStyle="#efd4ad",A.lineWidth=5,A.stroke(new Path2D("M-32 0L0 -38 32 0 0 38Z"));for(let X=0;X<4;X++)A.rotate(v/2),A.fillStyle="#ffecbe",A.beginPath(),A.ellipse(0,11,4,9,0,0,2*v),A.fill();A.restore()}});for(let A of[-3,3,9])Te(A+.12,ce),Te(A-.12,ce);let we=f(160,1024,(A,z,k)=>{A.fillStyle="#eec4ad",A.fillRect(0,0,z,k),A.strokeStyle="#bf855f",A.lineWidth=4,A.strokeRect(9,8,z-18,k-16);for(let Q of[0,1]){A.save(),Q&&(A.translate(160,1024),A.rotate(v));for(let X of C){A.save(),A.translate(80,27),A.scale(X,1),A.strokeStyle="#fff0cd",A.lineWidth=6,A.stroke(new Path2D("M0 158 Q0 81 33 76 C83 67 36 13 25 42 Q23 58 41 54 M0 0 Q21 24 0 44"));for(let E=0;E<7;E++)A.fillStyle=E%2?"#c48454":"#fae7c4",A.beginPath(),A.ellipse(16,139+E*33,9,21,.77,0,2*v),A.fill();A.restore()}A.restore()}});for(let A of C){for(let z of[-12,-6,0,6,12]){h(we,4.274*A,3.88,z,.499,5.24,-A*v/2),r(g,A*4.257,2.49,z,.098,.417,.198);for(let k of C)l(p,A*4.27,2.43,z,A*4.04,2.7,z+k*.158,.029),a(g,A*4.03,2.771,z+k*.158,.108,.051)}for(let z of[-9,-3,3,9]){for(let k of C){let Q=z+k*1.71;if(z===-9&&k===1){r(p,A*8.728,2.51,Q,.17,1.66,.961),r(g,A*8.624,2.51,Q,.063,1.59,.882),r(u,A*8.588,2.51,Q,.041,1.52,.804);let X=F(1,k*A>0?.366:.691,.812,.063,.139);h(X,8.552*A,2.51,Q,.729,1.442,-A*v/2,0,!0).material.color.setRGB(2.2,2.03,1.74)}else if(k*A>0){let X=z===3?g:_;r(X,A*8.692,2.618,Q,.108,1.035,.099),r(X,A*8.686,2.84,Q,.123,.096,.731),o(g,A*8.598,2.84,Q,.047,.113,.113)}else r(d,8.7*A,2.65,Q,.196,1.86,.927),r(y,8.572*A,2.65,Q,.098,1.72,.831),h(we,8.494*A,2.65,Q,.627,1.61,-A*v/2);for(let X of[.88,1.84])r("#542d21",A*8.477,X,z+k*.438,.073,.838,.53),r("#924628",A*8.42,X,z+k*.438,.05,.693,.433);o(g,8.337*A,1.34,z+k*.16,.068,.075,.067)}for(let k=-4;k<=4;k++){let Q=z+k*.581;s(new li(.157,.018,4,12),P,A*4.5,8.59,Q,1.46,1.29,1,0,v/2)}}}for(let A of C){for(let z=0;z<3;z++){let k=A*(1.42+z*.078);r(z===1?p:g,k,5.632,-16.32,.066,5.483,.133)}for(let z of[3.12,8.16])for(let k=0;k<4;k++)o(g,A*(1.51+k*.084),z,-16.145,.072,.21,.077,0,0,A*.63);for(let z=0;z<2;z++){let k=A*(2.18+z*1.48),Q=-16.81+z*1.44;for(let X of[2.69,8.04])for(let E=0;E<3;E++)a(E===1?u:g,k,X+E*.053,Q,.48+E*.018,.041);for(let X=0;X<9;X++){let E=v*(X-4)/9;o(g,k+.52*Math.sin(E),8.57,Q+.52*Math.cos(E),.104,.211,.101,0,E,.34)}}r(d,A*2.92,1.67,-14.624,1.214,1.682,.122),r(m,A*2.92,1.67,-14.546,1.056,1.567,.07),r(u,A*2.92,1.67,-14.493,.974,1.45,.054),o(g,A*2.92,1.89,-14.39,.298,.32,.089);for(let z=0;z<10;z++)o(p,A*2.92+.23*Math.sin(z*.628),1.89+.23*Math.cos(z*.628),-14.32,.04,.074,.026,0,0,-z*.628);r(g,A*1.123,1.239,-12.294,.23,.813,.12);for(let z=-1;z<2;z++)r(p,A*1.123+z*.058,1.239,-12.201,.027,.717,.032)}for(let A=0;A<30;A++){let z=A*2*v/30,k=A%2?.36:.51;l(g,.158*Math.cos(z),8.753+.158*Math.sin(z),-16.028,k*Math.cos(z),8.753+k*Math.sin(z),-16.026,.017)}o(p,0,8.753,-16.015,.265,.265,.091),o(T,0,8.753,-15.96,.201,.201,.08);let Xe=f(768,384,(A,z,k)=>{A.fillStyle="#782432",A.fillRect(0,0,z,k);for(let Q=0;Q<z;Q+=48)for(let X=0;X<k;X+=48){A.save(),A.translate(Q,X);for(let E=0;E<4;E++)A.rotate(v/2),A.fillStyle="#963948",A.beginPath(),A.ellipse(0,13,4,9,.41,0,2*v),A.fill();A.restore()}A.strokeStyle="#e4b764",A.lineWidth=7,A.strokeRect(10,10,z-20,k-20),A.lineWidth=3,A.strokeRect(26,26,z-52,k-52);for(let Q=0;Q<36;Q++){let X=2*v*Q/36,E=Q%2?107:141;A.beginPath(),A.moveTo(384+71*Math.cos(X),192+71*Math.sin(X)),A.lineTo(384+E*Math.cos(X),192+E*Math.sin(X)),A.stroke()}for(let Q of[110,658]){A.lineWidth=4,A.beginPath(),A.arc(Q,192,46,0,v*2),A.stroke();for(let X=0;X<8;X++)A.fillStyle="#eac379",A.beginPath(),A.ellipse(Q+21*Math.sin(X*v/4),192+21*Math.cos(X*v/4),6,15,-X*v/4,0,2*v),A.fill()}});h(Xe,0,1.23,-12.302,1.81,.781);for(let A=-22;A<=22;A++)r(g,A*.074,1.636,-12.172,.032,.112,.023);for(let A of[1.4,2.84,2.93])r(g,0,A,-14.487,1.28,.072,.212);r(g,0,2.25,-14.473,.041,.514,.069),r(g,0,2.32,-14.475,.315,.056,.071);for(let A of C)for(let z=0;z<4;z++){let k=A*(1.96+z*.36);a(p,k,.854,-12.62,.162,.16),a(g,k,1.994,-12.62,.126,.062);for(let Q of[1.03,1.74])o(g,k,Q,-12.62,.079,.102,.079)}for(let A of C){let z=2.098*A,k=-11.48;c(z,k,1.48,1.31,.791),a(p,z,.901,k,.247,.091),s(new Ct(.259,.114,.52,18),g,z,1.183,k,1,1,1),a(p,z,1.462,k,.291,.083);for(let Q=0;Q<27;Q++){let X=Q*2.4,E=.12+.48*Math.sqrt(Q/27),w=z+E*Math.sin(X),K=k+E*Math.cos(X),le=1.97-E*.72+he()*.181;l("#4b5b38",z,1.352,k,w,le,K,.013),o(Q%2?"#61723c":"#34452f",w,le-.137,K,.059,.189,.042,.54,X,-.81);let ve=Q%5===0?"#ac3641":Q%3?"#fff3d7":"#e5bc9e";o(ve,w,le,K,.092,.071,.091),o(u,w+.04,le+.033,K+.034,.059,.051,.049)}}r(_,0,1.91,13.65,3.54,3.91,.26);for(let A of[-1,1])for(let z of[1.01,2.79])r(x,.86*A,z,13.42,1.58,1.58,.23);r(y,0,4.56,12.39,9.55,1.37,3.31),ne(0,4.39,12.37,9.74,3.35);for(let A=-4;A<=4;A++){let z=A*1,k=11.58+Math.abs(A)%2*.529,Q=[6.69,5.48,4.29,3.29,5.19][Math.abs(A)];r(_,z,5.39+Q/2,k,1.06,Q,.92);for(let X=-2;X<=2;X++){let E=Q-.28-Math.abs(X)*.17,w=z+X*.184;a("#bcbaba",w,5.42+E/2,k-.49,.089,E),r("#e8e6e0",w-.037,5.42+E/2,k-.572,.011,E,.013),r(P,w,6.16+.047*X*X,k-.575,.106,.125,.025),a(p,w,5.398+E,k-.49,.092,.12),a(g,z+X*.184,6.03+.047*X*X,k-.49,.096,.109)}for(let X of[5.46,5.39+Q])r(u,z,X,k-.38,1.14,.205,1.03),r(g,z,X-.141,k-.38,1.11,.076,1);Me(z,4.26,10.71),Me(z,4.99+Q,k-.63)}let Ie=f(128,128,A=>{let z=A.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,"#fff8cb"),z.addColorStop(.144,"#ffd1728c"),z.addColorStop(1,"#e6992200"),A.fillStyle=z,A.fillRect(0,0,128,128)}),qe=[];for(let A of[-9,0,6.47]){a(p,0,11.026,A,.026,10.63);for(let k of[5.52,5.93,6.31,6.69])o(g,0,k,A,.213,.283,.213);for(let k=0;k<2;k++)s(new li(.41+k*.174,.031,5,24),g,0,6.51-k*.612,A,1,1,1,v/2);for(let k=0;k<12;k++){let Q=k*v/6,X=k%2?.69:1.02,E=Math.cos(Q)*X,w=Math.sin(Q)*X,K=k%2?6.39:5.79;l(p,0,K+.23,A,E*.66,K-.24,A+w*.66,.044),l(g,E*.66,K-.24,A+w*.66,E,K,A+w,.041),a(g,E,K+.049,A+w,.12,.079),a(u,E,K+.18,A+w,.044,.202),o(T,E,K+.359,A+w,.081,.148,.081),o(g,E*.66,K-.384,A+w*.66,.061,.142,.061);for(let le=1;le<=8;le++){let ve=le/9;s(new yn(.037,4,2),le%4?g:T,E*ve,K+.22+(1-ve)*1.22-.45*Math.sin(ve*v),A+w*ve,1,1.35,1)}o(u,E*.66,K-.574,A+w*.66,.044,.094,.044);for(let le of[0,v/2])qe.push(new Zt(.75,.75).rotateY(le).translate(E,K+.36,A+w))}let z=new Ys(16764547,19,11,2);z.position.set(0,6.28,A),n.add(z)}R(Qn(qe),new _n({map:Ie,transparent:!0,depthWrite:!1,blending:Ko,side:Jt}));let nt=f(512,512,(A,z,k)=>{A.fillStyle="#faf8f4",A.fillRect(0,0,z,k);for(let Q=0;Q<36e3;Q++)A.fillStyle=Q%3?"#5b341d16":"#fff6e2a1",A.fillRect(he()*z,he()*k,he()*4,1.4);for(let Q=0;Q<230;Q++){let X=he()*z,E=he()*k;A.strokeStyle="#4c361816",A.lineWidth=he()*1.8,A.beginPath(),A.moveTo(X,E),A.bezierCurveTo(X-290,E+5,X+11,E-17,X-350,E),A.stroke()}});nt.wrapS=nt.wrapT=gi;let $e=Qn(e),{position:De,normal:Se,uv:be}=$e.attributes;for(let A=0;A<De.count;A++){let z=De.getX(A),k=De.getY(A),Q=De.getZ(A);be.setXY(A,Math.abs(Se.getX(A))>.65?Q*.6:z*.56,Math.abs(Se.getY(A))>.65?Q*.64:k*.8)}R($e,new gs({vertexColors:!0,map:nt,shininess:21,specular:2563091})),R(Qn(t),new _n({vertexColors:!0})),R(Qn(i),Nf),n.add(new qs(16776185,13219503,1.48));let D=new Zs(16774108,1.35);D.position.set(-6,6,2),n.add(D);let Ae=new Ys(16771014,26,11,2);Ae.position.set(0,5,-13.62),n.add(Ae)}function Ep(n,e,t,i){let s=new yn(1,12,8),r=new Ct(1,1,1,14);function o(m,y,g,p,T,x,_,P,v=0,C=0,N=0){let R=m.clone().scale(x,_,P);(v||C||N)&&R.applyMatrix4(new Ut().makeRotationFromEuler(new zn(v,C,N,"YXZ"))),R.translate(g,p,T);let b=new ct(y),F=new Float32Array(R.attributes.position.count*3);for(let ie=0;ie<F.length;ie+=3)b.toArray(F,ie);R.setAttribute("color",new Tn(F,3)),(y==="#fff5d9"?t:e).push(R)}let a=(...m)=>o(Pi,...m),l=(...m)=>o(s,...m);function c(m,y,g,p,T,x){o(r,m,y,g,p,T,x,T)}function f(m,y,g,p,T,x,_,P){let v=new G(T-y,x-g,_-p),C=new zn().setFromQuaternion(new Zn().setFromUnitVectors(po,v.clone().normalize()),"YXZ");o(r,m,(y+T)/2,(g+x)/2,(p+_)/2,P,v.length(),P,C.x,C.y,C.z)}function h(m,y,g,p,T=.006){let x=new Zt(g,p);x.rotateX(-Math.PI/2),x.translate(m,T,y),i.push(x)}function u(m,y,g){let p=document.createElement("canvas");p.width=m,p.height=y,g(p.getContext("2d"),m,y);let T=new Un(p);return T.colorSpace=Yt,T.anisotropy=4,T}function d(m,y,g,p,T,x,_=0,P=0,v=!1){let C=new pt(new Zt(T,x),v?new _n({map:m}):new Ht({map:m}));return C.position.set(y,g,p),C.rotation.set(P,_,0,"YXZ"),n.add(C),C}return{shape:o,B:a,O:l,C:c,segment:f,shade:h,paint:u,panel:d}}function Tx(){let n=new zs,e=new gn(68,1,.028,48);n.background=new ct("#efe3c9");let t=[],i=[],s=[],r=[],o=[],a={scene:n,actors:[],moving:ya.map(M=>{let O=new $i(M.geometry,M.material,480);return O.count=0,O.frustumCulled=!1,n.add(O),O})},l="#fff9ed",c="#252529",f="#b67e4a",h="#d0a254",u="#642337",d="#babeaa",m="#e2e1cd",y="#20374b",g=65,p=()=>(g=g*16807%2147483647,g/2147483647),{B:T,O:x,C:_,segment:P,shade:v,paint:C,panel:N}=Ep(n,t,i,s),R=C(1024,1024,(M,O,q)=>{M.fillStyle="#67452c",M.fillRect(0,0,O,q);for(let ee=0;ee<16;ee++)for(let ye=-1;ye<4;ye++){let Ce=ee*64,pe=ye*256+ee%3*85;M.fillStyle="hsl("+(26+p()*5)+",42%,"+(49+p()*12)+"%)",M.fillRect(Ce+1,pe+1,63,255);for(let Ge=0;Ge<150;Ge++){let Oe=p()*61+Ce+2;M.strokeStyle=p()<.5?"#47260e20":"#ffeac922",M.lineWidth=p()*1.8,M.beginPath(),M.moveTo(Oe,pe),M.bezierCurveTo(Oe+4,pe+64,Oe-3,pe+129,Oe,pe+256),M.stroke()}}});R.wrapS=R.wrapT=gi,R.repeat.set(3,3),N(R,0,0,0,9.8,14,0,-Math.PI/2),T("#fcf6e8",0,3.74,0,9.8,.22,14),T(d,0,1.8,-6.9,9.8,3.7,.22),T(d,0,1.8,6.5,9.8,3.7,.22);for(let M of[-1,1]){T(d,M*4.82,1.8,0,.24,3.7,14),T(u,M*4.65,.099,0,.13,.2,13),T(m,M*4.62,3.46,0,.21,.132,13),T(m,M*4.674,1.02,0,.081,.052,13);for(let O=-6;O<=6;O++)T("#d6d8c2",M*4.666,1.79,O,.096,3.24,.045);for(let O of[-1,1])T(m,0,3.45,O*6.33,9.45,.15,.19),T(u,0,.12,O*6.34,9.45,.24,.15)}let b=C(768,768,(M,O,q)=>{let ee=M.createLinearGradient(0,0,0,768);ee.addColorStop(0,"#b8daea"),ee.addColorStop(1,"#fff6de"),M.fillStyle=ee,M.fillRect(0,0,O,q),M.fillStyle="#ccb39a",M.fillRect(0,157,O,600);for(let ye=0;ye<6;ye++)for(let Ce=0;Ce<2;Ce++){let pe=ye*143-33,Ge=196+Ce*281;M.fillStyle="#fff2dd",M.fillRect(pe-7,Ge-7,99,196),M.fillStyle="#98a39b",M.fillRect(pe,Ge,84,181),M.fillStyle="#f3eddf",M.fillRect(pe+39,Ge,6,181),M.fillRect(pe,Ge+55,84,6)}for(let ye=0;ye<500;ye++)M.fillStyle=["#73864e86","#c8ce8282","#9ba96672"][ye%3],M.beginPath(),M.arc(p()*768,580+p()*245,p()*28+4,0,7),M.fill();M.fillStyle="#fffcee75",M.fillRect(0,0,O,q)});for(let M of[-3.25,.48,3.72]){T(l,-4.57,1.94,M,.28,2.59,2.34),N(b,-4.41,1.94,M,2.06,2.3,Math.PI/2,0,!0);for(let O of[-1,0,1])T(l,-4.38,1.94,M+O*1.02,.155,2.38,.069);T(l,-4.39,2.32,M,.106,.066,2.14),T(l,-4.35,.754,M,.43,.135,2.42);for(let O=0;O<5;O++){let q=-3.94+.17*O;v(q,M,1.4,3)}}for(let M of[-1,1]){let O=M*3.28;T(d,O,1.8,-1.31,2.96,3.62,.34),T(u,O,.11,-1.31,2.99,.22,.43),T(m,M*1.84,1.69,-1.31,.19,3.4,.49),T(m,M*1.84,3.09,-1.31,.36,.16,.64),o.push([O,-1.31,1.54,.25])}T(d,0,3.39,-1.31,3.74,.55,.35),T(m,0,3.14,-1.31,3.85,.09,.47),T("#674734",0,1.42,6.29,2.24,2.84,.23);for(let M of[-1,1])N(b,M*.51,1.75,6.16,.89,1.83,Math.PI,0,!0),T(h,M*.15,1.13,6.05,.04,.53,.085);function F(M,O,q,ee,ye){let Ce=C(420,564,(pe,Ge,Oe)=>{let at="#182f37",ft="#f9edda",Tt="#cd4932",bt="#edae37",hn="#266c75",tt="#ea9990",Re="#48683b",it="#31528a",Pe=(Ee,...Lt)=>{pe.fillStyle=Ee,pe.fillRect(...Lt)},ke=(Ee,Lt,Xt,mn,L=mn,se=0)=>{pe.fillStyle=Ee,pe.beginPath(),pe.ellipse(Lt,Xt,mn,L,se,0,Math.PI*2),pe.fill()},je=(Ee,Lt,Xt=0)=>{let mn=new Path2D(Lt);Xt?(pe.lineWidth=Xt,pe.strokeStyle=Ee,pe.stroke(mn)):(pe.fillStyle=Ee,pe.fill(mn))},Vt=["MINSK","LE H\xC9RON","ESPRESSO","FLEURS","LA MER","JAZZ","AGRUMES","LE CHAT","MINUIT","ALPES"][M],Wt=[tt,"#bcc9b7",bt,"#f1b2a5","#f4d1a3",at,"#eadcbb",hn,it,"#98c1bc"][M];if(Pe(ft,0,0,Ge,Oe),pe.save(),pe.translate(23,23),pe.beginPath(),pe.rect(0,0,374,436),pe.clip(),Pe(Wt,0,0,374,436),M===0){ke(bt,259,94,65);for(let Ee=0;Ee<6;Ee++){let Lt=73*Ee-25,Xt=160+42*Math.sin(Ee*4);Pe([ft,Tt,"#ed9961"][Ee%3],Lt,Xt,75,239),je(at,"M"+Lt+" "+Xt+" l36 -40 39 40Z");for(let mn=0;mn<3;mn++)for(let L=0;L<3;L++)Pe(at,Lt+10+mn*20,Xt+15+L*36,9,22)}Pe(hn,0,310,374,127),je(at,"M0 45L370 169M0 105L360 20M163 233l35 -45 21 45",4),Pe(Tt,35,232,284,129),Pe(ft,35,310,284,14);for(let Ee=0;Ee<6;Ee++)Pe(at,46+Ee*45,247,37,49);for(let Ee of[75,277])ke(at,Ee,362,19);je(ft,"M-10 398L380 378M-10 420L380 396",4)}else if(M===1){ke(Tt,241,134,92),Pe(hn,0,327,374,109),je(at,"M129 288L114 403M172 287L198 415",7),je(ft,"M25 281Q52 191 185 208 C247 209 110 91 206 80 Q239 75 259 98 Q167 81 222 174 Q268 300 138 308Z"),je(at,"M34 290Q78 199 192 231 Q143 313 34 290M238 87L360 101L249 104Z"),ke(at,219,89,5);for(let Ee=0;Ee<5;Ee++)Pe(ft,35+65*Ee,349+Ee%3*22,43,4)}else if(M===2)Pe(Tt,0,325,374,111),ke(at,199,357,138,24),je(at,"M226 118H312L300 221H260L278 142H217Z"),je(ft,"M52 113H257L231 228L261 354H85L113 228L91 160Z"),je(hn,"M145 113H214L198 225L222 354H137L157 225ZM51 113L170 70L257 113Z"),Pe(at,154,55,36,21),Pe(at,103,218,137,18),ke(at,118,154,10),ke(ft,307,349,44,19),Pe(ft,278,301,58,48),ke(at,307,301,29,9);else if(M===3){Pe(ft,0,341,374,97),ke(Tt,186,380,125,19);for(let Ee=0;Ee<9;Ee++){let Lt=63+Ee*103%252,Xt=51+Ee*73%157;je(Re,"M186 309L"+Lt+" "+Xt,5),ke(Re,(Lt+162)/2,Xt+72,15,47,Ee%2?.94:-.94);for(let mn=0;mn<7;mn++)ke([ft,Tt,bt][Ee%3],Lt+Math.sin(.9*mn)*22,Xt+Math.cos(.9*mn)*22,16);ke(at,Lt,Xt,12)}je(it,"M115 243H252Q222 271 261 297Q289 387 187 387Q79 387 109 297Q139 271 115 243");for(let Ee=139;Ee<252;Ee+=24)Pe(ft,Ee,300,6,63)}else if(M===4){ke(Tt,115,160,81),Pe(hn,0,231,374,205);for(let Ee=0;Ee<32;Ee++)Pe(Ee%3?ft:bt,Ee*77%350,234+6*Ee,10+Ee%7*7,3);je(ft,"M221 37L99 266H221ZM234 105L312 266H234Z"),je(at,"M74 280H338L298 311H113Z"),Pe(at,223,33,6,259),je(at,"M25 86q20 -8 37 6q12 -23 36 -24M66 37q17 -5 28 7q7 -16 26 -19",5)}else if(M===5){ke(Tt,170,205,143),ke(at,170,204,107),ke(bt,170,204,34);for(let Ee=0;Ee<6;Ee++)pe.strokeStyle="#597982",pe.lineWidth=2,pe.beginPath(),pe.arc(170,204,45+Ee*10,0,6.29),pe.stroke();pe.save(),pe.rotate(-.36);for(let Ee=-4;Ee<8;Ee++)Pe(ft,Ee*48,350,44,202);for(let Ee=-4;Ee<8;Ee++)Ee%3&&Pe(at,Ee*48-12,350,23,93);pe.restore(),je(bt,"M297 180V46L348 32V154",10),ke(bt,280,182,23,15,-.35),ke(bt,332,155,23,15,-.35)}else if(M===6){je(Re,"M-9 397Q95 231 293 23",8);for(let Ee of[[88,269,-1],[160,151,-.76],[270,68,1.22],[260,211,1.2],[235,334,1.35]])ke(Re,Ee[0],Ee[1],31,81,Ee[2]);for(let[Ee,Lt]of[[131,318],[206,189],[85,102]])ke(Tt,Ee,Lt,67),ke(bt,Ee-7,Lt-6,62),ke(ft,Ee-32,Lt-31,8,18,.7);ke(ft,278,336,74);for(let Ee=0;Ee<10;Ee++)pe.beginPath(),pe.moveTo(278,336),pe.arc(278,336,65,Ee*.628,Ee*.628+.557),pe.fillStyle=Tt,pe.fill()}else if(M===7){Pe(bt,58,43,260,282),ke(ft,224,135,53),Pe(at,183,43,10,285),Pe(at,58,203,260,10),je(at,"M80 356Q81 272 140 235L124 145L172 172L232 148L226 238Q266 289 245 356Z");for(let Ee of[157,202])ke(ft,Ee,203,12,6),ke(at,Ee,203,3,6);Pe(Tt,0,355,374,81),je(at,"M207 334C320 355 212 424 329 395",19)}else if(M===8){ke(ft,262,81,52),ke(it,243,68,49);for(let Ee=0;Ee<29;Ee++)ke(ft,Ee*137%367,13+Ee*87%169,2+Ee%3);for(let Ee=0;Ee<375;Ee+=43){let Lt=202+Math.cos(Ee)*48;Pe(at,Ee,Lt,44,174);for(let Xt=0;Xt<5;Xt++)Pe(Xt%2?bt:tt,Ee+13,Lt+10+18*Xt,11,11)}Pe(hn,0,317,374,120);for(let Ee=0;Ee<44;Ee++)Pe(Ee%3?it:bt,Ee*67%354,318+17*Ee%111,9+Ee%24,3)}else{ke(Tt,111,131,74),je(it,"M-20 283L95 175L134 203L239 57L394 283V444H0Z"),je(ft,"M134 203L239 57L339 204L262 160L237 193L208 134Z"),je(hn,"M0 210L394 363V444H0Z");for(let Ee=7;Ee<375;Ee+=28){let Lt=277+Math.sin(Ee)*28;je(at,"M"+Ee+" "+Lt+"l-46 144h92Z")}}pe.restore(),pe.fillStyle=at,pe.font="bold 33px Georgia,serif",pe.textAlign="center",pe.fillText(Vt,210,512),pe.font="13px system-ui",pe.fillText("L E   G O S S E     /     "+String(M+1).padStart(2,"0"),210,540);for(let Ee=0;Ee<18500;Ee++)Pe(Ee%2?"#45231214":"#fffaec1c",p()*Ge,p()*Oe,1.4,1.35)});T(f,O,q,ee,.88,1.17,.07,0,ye),N(Ce,O+.04*Math.sin(ye),q,ee+.04*Math.cos(ye),.817,1.104,ye)}for(let M=0;M<3;M++)F(M,4.55,2.04,3.72-1.26*M,-Math.PI/2),F(M+3,4.55,2.04,-2.34-1.26*M,-Math.PI/2);for(let M of[-1,1])for(let O of[-1,1])F(6+(M+1)+(O+1)/2,3.26*M+O*.51,2.06,-1.087,0);function ie(M,O,q){let ee=q*.32;_("#ae7456",M,ee/2,O,q*.166,ee),_("#d3936e",M,ee-.031,O,q*.184,.078),_("#4d3926",M,ee+.007,O,q*.149,.029);for(let ye=0;ye<9;ye++){let Ce=ye*2.4,pe=q*(.3+.69*p()),Ge=Math.cos(Ce)*q*.29,Oe=Math.sin(Ce)*q*.29;P("#5e733e",M,ee,O,M+Ge,ee+pe,O+Oe,.012);for(let at=2;at<=6;at++){let ft=at/6;x(["#375432","#718244","#506739"][at%3],M+Ge*ft,ee+pe*ft,O+Oe*ft,.072*q,.018*q,.135*q,-.37,Ce+at*1.52,.32)}}v(M,O,1.38,1.38),o.push([M,O,.29,.29])}for(let[M,O]of[[-3.91,5.52],[3.95,5.49],[-3.81,-.69],[3.95,-.69],[-4,-4.87],[3.95,-4.88]])ie(M,O,1.51);function ne(M,O,q){for(let ee of[-1,1]){for(let ye of[-1,1])P(c,M+ee*.24,.023,O+ye*.226,M+ee*.19,.49,O+ye*.186,.021);P(c,M+ee*.205,.441,O+.184*q,M+ee*.221,.946,O+.233*q,.024)}T(c,M,.46,O,.487,.076,.474),T("#876548",M,.504,O,.432,.046,.425),T(c,M,.867,O+q*.221,.506,.174,.061,-.11*q),v(M,O,.91,.94)}function J(M,O,q){r.push({x:M,z:O,guest:q}),o.push([M,O,.72,1.11]),v(M,O,2.43,2.38),_(c,M,.05,O,.359,.078),_(c,M,.389,O,.057,.732),T(l,M,.774,O,1.31,.077,1.137);for(let ye of[-1,1]){T("#f7f0e1",M+ye*.641,.658,O,.033,.302,1.155),T(l,M,.66,O+ye*.568,1.29,.295,.024);for(let Ce of[-1,1])T(l,M+.64*ye,.579,O+.561*Ce,.115,.42,.046,.08,ye*Ce*.73);ne(M,O+ye*.89,ye),(!q||ye===-1)&&(_("#d3c5a6",M,.824,O+ye*.33,.177,.022),_("#fffef4",M,.84,O+ye*.33,.174,.02),T("#b0b6ad",M+.255,.828,O+ye*.32,.028,.014,.259),T("#b0b6ad",M-.25,.828,O+ye*.32,.023,.015,.258))}let ee=M+.41*(M>0?1:-1);_("#739991",ee,.939,O,.068,.24),_("#97aea7",ee,1.066,O,.047,.074);for(let ye=0;ye<7;ye++){let Ce=ee+Math.cos(ye*2.4)*.112,pe=O+Math.sin(ye*2.4)*.115,Ge=1.29+p()*.16;P("#587244",ee,1.094,O,Ce,Ge,pe,.006),x(ye%2?"#ba574a":"#f6d8ac",Ce,Ge,pe,.055,.048,.046),x("#527544",(ee+Ce)/2,1.186,(O+pe)/2,.059,.016,.031,.1,ye,.52)}q&&gr(q,"sit",[M,-(O-.89),0],a)}for(let M of[-1,1])J(M*2.53,3.49,0),J(M*2.53,.46,M>0?20:0),J(M*2.53,-3.19,M<0?22:0);T(y,0,1.8,-6.66,8.96,3.6,.23),T(y,0,.515,-5.23,7.15,1.04,.68);for(let M=-21;M<=21;M++)T("#354b56",M*.163,.52,-4.875,.035,.936,.05);T(f,0,1.062,-5.21,7.31,.127,.89),T(h,0,.161,-4.833,7.18,.035,.034);for(let M of[1.21,1.88,2.53])T(f,0,M,-6.34,8.45,.07,.48);for(let M=-19;M<=19;M++)for(let O of[0,1]){if(O===1&&Math.abs(M)<6)continue;let q=M*.204,ee=1.246+O*.67,ye=.064+p()*.025,Ce=.241+p()*.159,pe=["#664039","#46583b","#b97c48","#2d4235"][Math.floor(p()*4)];_(pe,q,ee+Ce/2,-6.22,ye,Ce),_(pe,q,ee+Ce+.055,-6.22,ye*.44,.143),_(M%2?"#d4b881":"#f3edcd",q,ee+Ce*.477,-6.22,ye+.003,Ce*.377)}let he=C(320,100,(M,O,q)=>{M.fillStyle=u,M.fillRect(0,0,O,q),M.fillStyle=l,M.font="bold 43px serif",M.textAlign="center",M.fillText("\u041D\u0410 \u0423\u041B\u0418\u0426\u0423",160,65)});N(he,0,3.06,6.28,.98,.303,Math.PI);let re=C(1024,242,(M,O,q)=>{M.fillStyle=y,M.fillRect(0,0,O,q),M.textAlign="center",M.fillStyle="#fce5b4",M.font="italic 142px Georgia,serif",M.fillText("Le Gosse",512,149),M.font="29px serif",M.fillText("B I S T R O    \xB7    M I N S K",512,210)});N(re,0,2.983,-6.48,3.15,.743,0,0,!0),T("#a79f92",-2.16,1.326,-5.25,.93,.41,.52),T(c,-2.16,1.392,-4.978,.81,.143,.09);for(let M=0;M<6;M++)_(l,-2.5+M*.14,1.594,-5.2,.057,.105);for(let M=0;M<9;M++)_(l,2.15,1.138+M*.026,-5.17,.245,.025);for(let M of[-1,1]){T(c,M*2.51,3.575,0,.052,.064,11.69);for(let O of[3.49,.46,-3.19])_(c,M*2.51,3.04,O,.012,1.01),_(h,M*2.51,2.56,O,.068,.12),x("#fff5d9",M*2.51,2.32,O,.224,.224,.224)}for(let M of[-2.5,-1.28,1.28,2.5])_(h,M,3.25,-5,.022,.67),x("#fff5d9",M,2.81,-5,.147,.15,.146);for(let M=-10;M<=10;M++)T("#5f7682",M*.402,.57,-4.881,.008,.88,.012);for(let M=0;M<5;M++)T("#5f7682",0,.16+.17*M,-4.881,7.04,.01,.012);_("#dad3b2",.77,1.16,-5.12,.25,.065);for(let M=-1;M<=1;M++)x("#c17f3b",.77+.134*M,1.248,-5.11,.073,.057,.113,.02,M*.37,.15);let ge=new pt(new yn(.264,20,12,0,6.283,0,1.571),new gs({color:16776431,transparent:!0,opacity:.25}));ge.position.set(.77,1.184,-5.12),n.add(ge),_(h,.77,1.452,-5.12,.029,.069);for(let M of[-4.09,4.09])for(let O of[-3.25,.48,3.72])v(M,O,2.8,4.1);for(let M of[-2.53,2.53])for(let O of[3.49,.46,-3.19]){v(M,O,3.2,3.1);for(let q of[-1,1])v(M,O+q*.332,.55,.48,.816),T("#c3ad85",M-.369,.832,O+q*.33,.122,.022,.268),T("#fff4d8",M-.369,.848,O+q*.33,.12,.019,.259),T("#b79a57",M-.369,.867,O+q*.33,.127,.015,.041)}n.add(new pt(Qn(t),new Ht({vertexColors:!0}))),n.add(new pt(Qn(i),new _n({vertexColors:!0}))),n.add(new pt(Qn(s),Nf)),n.add(new qs(16775142,13284761,1.5));let ae=new Zs(16775399,1.37);ae.position.set(-6,5,3),n.add(ae);for(let[M,O,q,ee]of[[-3,2,2,11],[-3,2,-3,9],[1,2.9,-4,12],[2.5,2.55,2,7]]){let ye=new Ys(16769462,ee,6,2);ye.position.set(M,O,q),n.add(ye)}let fe={x:0,z:-.68,angle:0,stride:0,walking:!1,carrying:!1,side:1};gr(33,"server",fe,a);let Me=["\u041A\u0430\u043F\u0443\u0447\u0438\u043D\u043E","\u0427\u0430\u0439 \u0441 \u043B\u0438\u043C\u043E\u043D\u043E\u043C","\u041B\u0438\u043C\u043E\u043D\u0430\u0434"],Ue=new mi,He=new mi;n.add(Ue,He);function Te(M,O,q,ee,ye,Ce){let pe=new pt(O,new gs({color:q,shininess:47}));return pe.position.set(ee,ye,Ce),M.add(pe),pe}Te(Ue,new Ct(.226,.212,.026,32),f,0,0,0);let ce=[[0,-.068],[.059,-.068],[.063,-.061],[.098,.065],[.096,.071],[.089,.071],[.056,-.053],[0,-.053]],we=Te(He,new Wo(ce.map(([M,O])=>new ze(M,O)),36),l,0,.07,0),Xe=Te(He,new li(.043,.011,8,20),l,.093,.075,0),Ie=Te(He,new Ct(.09,.057,.126,30),"#995124",0,.074,0),qe=Te(He,new Ct(.082,.082,.006,32),"#e4af70",0,.14,0);for(let M=-3;M<=3;M++){let O=Te(He,new yn(.01,10,7),l,0,.143,M*.013);O.scale.set(5.1-Math.abs(M)*.9,.33,1),O.rotation.y=M*.13}let nt=Te(He,new Ct(.053,.053,.012,18),"#ffe275",-.074,.148,0);nt.rotation.z=1.03;let $e=Te(He,new Ct(.006,.006,.247,8),"#b04743",.047,.212,-.037);$e.rotation.z=-.19;function De(M){we.material.color.set([l,"#86a692","#edb845"][M]),we.scale.y=M===2?1.47:1,we.position.y=.07*we.scale.y,Ie.material.color.set(["#a8693c","#91441b","#f6ce70"][M]),Xe.visible=M!==2,$e.visible=M===2,nt.visible=M!==0,Ie.position.y=M===2?.108:.073,nt.position.y=.148+(M===2?.062:0),Ie.scale.set(.972,M===2?1.446:1,.972),qe.scale.set(1,1,1);for(let O of He.children.slice(3,11))O.visible=M===0,O.position.y=O===qe?.14:.143}let Se=0,be=5.68,D=null,Ae="walk",A=0,z=0,k=0,Q=0,X=0,E,w=new G,K=!1,le=0,ve=0,xe=null,We=!1,Ne=()=>r.filter(M=>!M.guest).sort((M,O)=>Math.hypot(M.x-Se,M.z-be)-Math.hypot(O.x-Se,O.z-be))[0];function S(){let M=Ae==="walk";Le("stick").hidden=!M,Le("offer").hidden=K||Ae==="bring"||Ae==="sip"||Ae==="placing",Le("getup").hidden=M||K,Le("card").hidden=!K,Le("progress").textContent=M?"\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u0445\u043E\u0434\u0438\u0442\u044C \xB7 \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443 \u2014 \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F":Ae==="seated"?"\u0412\u044B \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u043E\u043C":Ae==="placing"?"\u0412\u0430\u0448 \u0437\u0430\u043A\u0430\u0437":Ae==="bring"?"\u041E\u0444\u0438\u0446\u0438\u0430\u043D\u0442 \u043D\u0435\u0441\u0451\u0442 \u0437\u0430\u043A\u0430\u0437":Ae==="sip"?"\u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0433\u043E \u043E\u0442\u0434\u044B\u0445\u0430":Me[z]+" \xB7 "+k+" \u0438\u0437 3 \u0433\u043B\u043E\u0442\u043A\u043E\u0432",Le("offer").textContent=M?xe?.x<0?"\u0421\u0435\u0441\u0442\u044C \u0443 \u043E\u043A\u043D\u0430":"\u0421\u0435\u0441\u0442\u044C \u0437\u0430 \u0441\u0442\u043E\u043B\u0438\u043A":Ae==="served"?"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0433\u043B\u043E\u0442\u043E\u043A":"\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C"}function H(M){Ae=M,A=0,S()}function V(M){pn(),K=M,S()}function B(M){Ae==="walk"&&(pn(),le=ve=0,E=[Se,be,vt,_t],D=M,vt=Math.sign(D.x)*.21,_t=-.31,H("seated"))}function j(){pn(),K=!1,[Se,be,vt,_t]=E,fe.carrying=!1,D=null,H("walk")}sn("getup",j),Le("offer").onclick=()=>{Ae==="walk"?B(xe||Ne()):Ae==="seated"?V(!0):Ae==="served"&&(vt=Math.sign(D.x)*.065,_t=-.41,H("sip"))},Le("cancelOrder").onclick=()=>V(!1);for(let M=0;M<3;M++)Le("drink"+M).onclick=()=>{K&&(V(!1),z=M,De(M),k=0,We=!0,H("bring"))};for(let M of["offer","cancelOrder","drink0","drink1","drink2"])sn(M,Le(M).onclick);function te(M){let O=D?Math.sign(D.x):1,q=Ae==="bring"&&fe.carrying,ee=Ae==="placing"||Ae==="served"&&A<.84&&k===0,ye=.84,Ce=Ae==="bring"&&!fe.carrying,pe=q||ee?D.x-O*.97:Ce?0:ye,Ge=q||ee?D.z-.55:Ce?-4.38:-.44;!q&&!ee&&Math.abs(fe.x-pe)>.08&&(Ge=fe.z),q&&Math.abs(fe.z-Ge)>.06&&(pe=0);let Oe=pe-fe.x,at=Ge-fe.z,ft=Math.hypot(Oe,at),Tt=Math.min(ft,M*2.32);if(fe.walking=ft>.04,ft>.04){let tt=Math.atan2(Oe,at);fe.angle+=Math.atan2(Math.sin(tt-fe.angle),Math.cos(tt-fe.angle))*Math.min(1,M*16),fe.x+=Oe*Tt/ft,fe.z+=at*Tt/ft,fe.stride+=Tt*6.6}else{let tt=q||ee?O*.76:Math.atan2((D?.x??Se)-fe.x,(D?D.z+.94:be)-fe.z);fe.angle+=Math.atan2(Math.sin(tt-fe.angle),Math.cos(tt-fe.angle))*Math.min(1,M*9),Ce&&fe.z<-4.3&&(fe.carrying=!0,fe.side=O),q&&Math.abs(fe.x-pe)<.05&&Math.abs(fe.z-Ge)<.07&&Math.abs(Math.sin(tt-fe.angle))<.13&&(w.copy(He.position),fe.carrying=!1,H("placing"))}Ue.visible=fe.carrying;let bt=Math.cos(fe.angle),hn=Math.sin(fe.angle);Ue.position.set(fe.x+bt*.245*O+hn*.432,1.13,fe.z-hn*.245*O+bt*.432)}let Y=M=>Nn.smoothstep(M,0,1);function ue(){if(He.visible=fe.carrying||Ae==="placing"||Ae==="served"||Ae==="sip",!He.visible)return;if(He.rotation.set(0,0,0),fe.carrying){He.position.copy(Ue.position),He.position.y+=.016;return}let M=Math.sign(D.x),O=new G(D.x,.854,D.z+.33);if(Ae==="placing"){let q=Y(A/.46);He.position.lerpVectors(w,O,q),He.position.y+=.06*Math.sin(q*Math.PI),A>=.46&&(H("served"),Ea("drink",0))}else if(Ae==="sip"){let q=Y(A/.59)*(1-Y((A-1.03)/.66)),ee=new G(.035,-.196,-.313).applyMatrix4(e.matrixWorld);if(He.position.lerpVectors(O,ee,q),He.position.y+=.067*Math.sin(Math.PI*q),He.rotation.x=q*.52,A>1.73){k++,w.copy(O),qe.scale.set(1-k*.107,1,1-k*.107),Ie.scale.set(.972-k*.074,(z===2?1.446:1)*(1-.23*k),.972-k*.074),Ie.position.y-=z===2?.021:.0145;for(let ye of He.children.slice(3,11))ye.position.y-=.029;H(k===3?"seated":"served")}}else He.position.copy(O)}function U(){Ye=null,ti=null,zt=is,pn(),At=Qt=0,Ve.clearRect(0,0,Rn,tn),Se=0,be=5.61,le=ve=Q=X=0,xe=Ne(),D=null,fe.x=.87,fe.z=-.44,fe.angle=0,fe.carrying=!1,vt=Et=0,_t=Gt=-.119,K=!1,document.body.className="inside",H("walk")}function Z(){zt=null,pn(),document.body.className="",Le("stick").hidden=!1,fo(),At=Qt=0,_t=Gt=.135,vt=Et=0,Bn=!0}function I(M,O){if(K||Ae!=="walk")return;let q=new Ki;q.setFromCamera({x:M/innerWidth*2-1,y:1-O/innerHeight*2},e);let ee=q.ray.intersectPlane(new Yn(po,-.79),new G);if(!ee)return;let ye=r.find(Ce=>!Ce.guest&&Math.abs(ee.x-Ce.x)<.85&&Math.abs(ee.z-Ce.z)<.95);ye?B(ye):ee.z>5.94&&Math.abs(ee.x)<1.25&&Z()}function $(M,O){return Math.abs(M)<4.08&&O>-4.51&&O<5.9&&!o.some(([q,ee,ye,Ce])=>Math.abs(M-q)<ye+.18&&Math.abs(O-ee)<Ce+.18)&&Math.hypot(M-fe.x,O-fe.z)>.48}function W(M,O){A+=O,(e.aspect!==et.aspect||e.fov===68)&&(e.aspect=et.aspect,e.fov=et.aspect<1?80:63,e.updateProjectionMatrix());let q=Ae==="walk";if(!K&&q){let ee=an?mo:(bn.Right||0)-(bn.Left||0),ye=an?_r:(bn.Up||0)-(bn.Down||0),Ce=2.12/Math.max(1,Math.hypot(ee,ye)),pe=Math.sin(vt),Ge=Math.cos(vt);le+=(Ce*(ee*Ge-ye*pe)-le)*(1-Math.exp(-15*O)),ve+=(Ce*(-ee*pe-ye*Ge)-ve)*(1-Math.exp(-15*O)),$(Se+le*O,be)&&(Se+=le*O),$(Se,be+ve*O)&&(be+=ve*O),Q+=Math.hypot(le,ve)*O*4.64;let Oe=Ne();Oe!==xe&&(xe=Oe,S())}if(X+=((q?0:1)-X)*(1-Math.exp(-O*7)),e.position.set(Se,1.57+.018*Math.sin(Q)*Math.min(1,Math.hypot(le,ve)),be),D){let ee=X,ye=D.x-Math.sign(D.x)*.92;e.position.set(Ae==="seated"?Nn.lerp(ye,D.x,ee):D.x,1.56-.33*X,D.z+.943)}if(jt?.moved&&(We=!1),Ae==="bring"&&We&&(vt=Math.atan2(D.x-fe.x,D.z+.943-fe.z),_t=-.105),(Ae==="served"||Ae==="placing")&&We){let ee=Y((A+(Ae==="served"?.46:0)-.16)/.67);vt=Nn.lerp(Math.sign(D.x)*.58,Math.sign(D.x)*.075,ee),_t=Nn.lerp(-.105,-.39,ee),ee===1&&(We=!1)}Et+=(vt-Et)*(jt?1:1-Math.exp(-O*11)),Gt+=(_t-Gt)*(jt?1:1-Math.exp(-O*11)),e.rotation.set(Gt,Et,0,"YXZ"),e.updateMatrixWorld(),te(O),ue();for(let ee of a.moving)ee.count=0;for(let ee of a.actors)ee(M/1e3);for(let ee of a.moving)ee.instanceMatrix.needsUpdate=!0,ee.instanceColor&&(ee.instanceColor.needsUpdate=!0);Mi.render(n,e)}return{enter:U,leave:Z,draw:W,tap:I,view:e,escape(){K?V(!1):D?j():Z()}}}Le("enter").onclick=()=>{is||(is=Tx()),(!Fn||Math.abs(st-185.34)>1)&&(st=185.34,cn=0),is.enter()};sn("outside",()=>zt.leave());var wx={next:[[378,-190,12,103],[687,-440,10,51],[692,-501,12,52],[858,-653,6,76],[956,-629,6,-30],[1032,-648,4,-119]],details:[[514,-291,1.41,87],[583,-366,3.74,100],[743,-541,1.49,82],[836,-653,8.4,82],[880,-625,10.6,51],[882,-653,7.1,73],[951,-629,4.55,-31],[1099,-628,4,-166]],jump:[[404,-273,6,77],[686,-472,6,76],[850,-637,6,54],[1156,-612,5,-230]]},jd="";for(let[n,e]of Object.entries(wx)){let t=Le(n).onclick;Le(n).onclick=()=>{if(Ye=null,ti=null,rn!==Gn||st<330){t();return}let i=e.findIndex(([h])=>h>=st-(Fn&&jd===n?-.5:12));i<0&&(i=0);let[s,r,o,a]=e[i],l=rn.getPointAt(s/Hn),c=rn.getTangentAt(s/Hn);pn(),cn=Qt=At=0,st=s,Fn=!0,Sa=null,jd=n,Bn=!0,et.zoom=s===880||s===882?et.aspect>1.85?.62:.76:s===836&&et.aspect<.75?.84:1,et.updateProjectionMatrix();let f=Math.atan2(l.x-r,l.z-a)-Math.atan2(-c.x,-c.z);Et=vt=Math.atan2(Math.sin(f),Math.cos(f)),Gt=_t=Math.atan2(o-1.64,Math.hypot(r-l.x,a-l.z))}}for(let n of["front","cafe","again","enter","day","next","details","jump"])sn(n,Le(n).onclick);var Et=0,Gt=.135,Ap="zyvy-minsk.v1",Ma=Le("book"),ba=Le("paper"),Be={step:0,coins:12,bike:"town",era:2026,weather:"sun",flags:{},met:[],film:"",best:0},kf=!0;try{let n=JSON.parse(localStorage.getItem(Ap));n&&n.flags&&Array.isArray(n.met)&&Number.isInteger(n.step)&&n.step>=0&&n.step<=10&&Object.assign(Be,n)}catch{kf=!1}function zi(){try{localStorage.setItem(Ap,JSON.stringify(Be))}catch{kf=!1}}var Qd,Ye=null,ti=null,Lc=null,zf=!1,It=n=>Be.flags[n]===!0;function Ea(n,e){return It(n)?!1:(Be.flags[n]=!0,Be.coins+=e,zi(),!0)}function In(n){clearTimeout(Qd),Le("toast").hidden=!1,Le("toast").textContent=n,Qd=setTimeout(()=>Le("toast").hidden=!0,3e3)}function hi(n){Ma.close(),n&&In(n)}function Cs(n,e=0){return Be.step!==n?!1:(Be.step++,Be.coins+=e,zi(),!0)}var Ex=["\u0417\u0433\u0443\u0431\u043B\u0435\u043D\u044B \u0444\u043E\u0442\u0430\u0437\u0434\u044B\u043C\u0430\u043A","\u0421\u0432\u044F\u0442\u043B\u043E \u045E \u0430\u043A\u043D\u0435","\u041B\u0456\u0441\u0442 \u0437 \u0431\u0443\u0434\u0443\u0447\u044B\u043D\u0456"],Cp=["\u0412\u0441\u0442\u0440\u0435\u0442\u0438\u0442\u044C \u0410\u043D\u043D\u0443 \u0432 Le Gosse","\u0420\u0430\u0441\u0441\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u0440\u043E\u0445\u043E\u0436\u0435\u0433\u043E","\u0421\u043D\u044F\u0442\u044C \u0434\u043E\u043C \u0441 \u0431\u0430\u043B\u043A\u043E\u043D\u043E\u043C","\u041E\u0442\u0434\u0430\u0442\u044C \u0444\u043E\u0442\u043E \u0410\u043D\u043D\u0435","\u0417\u0430\u0436\u0435\u0447\u044C \u0441\u0432\u0435\u0447\u0443 \u0432 \u043A\u043E\u0441\u0442\u0451\u043B\u0435","\u041D\u0430\u0439\u0442\u0438 \u0441\u0432\u0435\u0442 \u043D\u0430 \u043A\u0430\u0440\u0442\u0438\u043D\u0435","\u041E\u0442\u043D\u0435\u0441\u0442\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0443 \u0432 \u0413\u0423\u041C","\u0412\u0437\u044F\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E \u0432 \xAB\u0415\u0432\u0440\u043E\u043F\u0435\xBB","\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u041C\u0438\u043D\u0441\u043A 2050","\u0414\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E \u0410\u043D\u043D\u0435","\u0418\u0441\u0442\u043E\u0440\u0438\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B"],Ax=["\u0412 \u043A\u0430\u0444\u0435 \u043D\u0430 \u0420\u0435\u0432\u043E\u043B\u044E\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u0410\u043D\u043D\u0430 \u0438\u0449\u0435\u0442 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0441 \u0444\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043E\u043C. \u0417\u0430\u0439\u0434\u0438 \u0432 \u0437\u0430\u043B \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u0413\u0430\u043D\u043D\u0430\xBB.","\u0412\u044B\u0439\u0434\u0438 \u0438\u0437 \u043A\u0430\u0444\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0447\u0435\u043B\u043E\u0432\u0435\u043A\u0430 \u0438\u043B\u0438 \xAB\u041F\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C\xBB. \u0421\u043F\u0440\u043E\u0441\u0438 \u043F\u043E-\u0431\u0435\u043B\u043E\u0440\u0443\u0441\u0441\u043A\u0438, \u0433\u0434\u0435 \u044D\u0442\u043E\u0442 \u0434\u043E\u043C.","\u0423 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u0441 \u041B\u0435\u043D\u0438\u043D\u0430 \u043D\u0430 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430 \u043D\u0430\u0439\u0434\u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0434\u043E\u043C \u0441 \u0442\u0435\u0440\u0440\u0430\u0441\u043E\u0439 \u0438 \u043A\u0440\u0430\u0441\u043D\u043E\u0439 \u0432\u044B\u0432\u0435\u0441\u043A\u043E\u0439. \u041F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u0430\u043C\u0435\u0440\u0443 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u0421\u043D\u044F\u0442\u044C\xBB.","\u0410\u043D\u043D\u0430 \u0436\u0434\u0451\u0442 \u0432 \u043A\u0430\u0444\u0435. \u041F\u043E\u043A\u0430\u0436\u0438 \u0435\u0439 \u0441\u043D\u0438\u043C\u043E\u043A, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0441\u0442\u0430\u0440\u044B\u0439 \u0444\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442.","\u0417\u0430\u0439\u0434\u0438 \u0432 \u043A\u043E\u0441\u0442\u0451\u043B \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u0421\u0432\u0435\u0447\u0430\xBB. \u0423 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u043D\u0438\u043A\u0430 \u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u0437\u0430\u043F\u0438\u0441\u043A\u0443.","\u041D\u0430 \u0432\u0438\u0440\u0442\u0443\u0430\u043B\u044C\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0435 \u0432\u044B\u0431\u0435\u0440\u0438 \u0440\u0430\u0431\u043E\u0442\u0443 \u0441 \u043E\u043A\u043D\u043E\u043C, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F \u0432 \u0441\u0443\u043C\u0435\u0440\u043A\u0430\u0445.","\u041F\u0435\u0440\u0435\u0434\u0430\u0439 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0443 \u0432 \u0413\u0423\u041C\u0435. \u041F\u0440\u043E\u0434\u0430\u0432\u0449\u0438\u0446\u0430 \u0437\u043D\u0430\u0435\u0442, \u043A\u043E\u043C\u0443 \u043F\u0440\u0438\u043D\u0430\u0434\u043B\u0435\u0436\u0438\u0442 \u043A\u043E\u043D\u0432\u0435\u0440\u0442.","\u0417\u0430\u0433\u043B\u044F\u043D\u0438 \u0432 \u0433\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u0443 \xAB\u0415\u0432\u0440\u043E\u043F\u0430\xBB \u0438 \u043F\u043E\u043F\u0440\u043E\u0441\u0438 \u043F\u0438\u0441\u044C\u043C\u043E \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0435.","\u041E\u0442\u043A\u0440\u043E\u0439 \xAB\u0412\u0440\u0435\u043C\u044F\xBB, \u0432\u044B\u0431\u0435\u0440\u0438 2050 \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u0433\u043E\u0440\u043E\u0434 \u0443 \u0433\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u044B.","\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u0432 \u043A\u0430\u0444\u0435 \u0438 \u043E\u0442\u0434\u0430\u0439 \u0410\u043D\u043D\u0435 \u043F\u0438\u0441\u044C\u043C\u043E \u043E\u0442 \u0432\u043D\u0443\u0447\u043A\u0438.","\u0412 \u0430\u043B\u044C\u0431\u043E\u043C\u0435 \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u0442\u0432\u043E\u0439 \u0441\u043D\u0438\u043C\u043E\u043A. \u0422\u0435\u043F\u0435\u0440\u044C \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u0432 \u0442\u0430\u043A\u0441\u0438, \u043C\u0435\u043D\u044F\u0442\u044C \u043F\u043E\u0433\u043E\u0434\u0443, \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0442\u044C \u0437\u0430\u0435\u0437\u0434\u044B \u0438 \u0437\u043D\u0430\u043A\u043E\u043C\u0438\u0442\u044C\u0441\u044F \u0441 \u0433\u043E\u0440\u043E\u0436\u0430\u043D\u0430\u043C\u0438."],Sf=()=>Be.step<4?0:Be.step<7?1:2;function Cx(){Le("toast").hidden=!0,pn(),At=Qt=0,Ye&&(Ye.speed=0),Ma.open||Ma.showModal()}function rt(n,e,t,i="",s=!1,r=ba){let o=document.createElement("button");if(o.id=n,o.textContent=e,i){let a=document.createElement("span");a.className="tag",a.textContent=i,o.prepend(a)}return s&&(o.className="hot"),o.onclick=t,r.append(o),o}function St(n,e,t=""){let i=document.createElement(n);return i.className=t,i.textContent=e,ba.append(i),i}function Wn(n,e,t){Cx(),ba.replaceChildren(),Le("tabs").replaceChildren(),Le("cash").textContent=Be.coins+" \u043C\u0430\u043D\u0435\u0442";for(let[i,s,r]of[[0,"\u0413\u043E\u0440\u043E\u0434",Vf],[1,"\u0418\u0441\u0442\u043E\u0440\u0438\u0438",Oi],[2,"\u041F\u043E\u0435\u0437\u0434\u043A\u0438",Gx],[3,"\u041C\u043E\u0438 \u0432\u0435\u0449\u0438",Up]]){let o=rt("tab"+i,s,r,"",!1,Le("tabs"));i===n&&(o.className="sel")}St("small",e),St("h2",t),Ma.scrollTop=0}function hr(){return St("div","","pair")}function ao(n){n&&n.startsWith("data:image/jpeg;base64,")&&(St("img","").src=n)}function Ln(n,e,t,i){if(hi(),yp(!0,n),e===void 0)return;let s=rn.getPointAt(n/Hn),r=rn.getTangentAt(n/Hn),o=Math.atan2(s.x-e,s.z-i)-Math.atan2(-r.x,-r.z);vt=Et=Math.atan2(Math.sin(o),Math.cos(o)),_t=Gt=Math.atan2(t-1.64,Math.hypot(e-s.x,i-s.z)),Fn=!0}function bc(){Ln(185),Le("enter").click()}function Rp(){Ln(303),Le("portal").click()}function Oi(){let n=Be.step;Wn(1,n===10?"\u0424\u0438\u043D\u0430\u043B \xB7 3 \u0438\u0437 3":"\u0418\u0441\u0442\u043E\u0440\u0438\u044F 0"+(Sf()+1)+" / 03",n===10?"\u0414\u0437\u044F\u043A\u0443\u0439, \u041C\u0456\u043D\u0441\u043A!":Ex[Sf()]),n<=2&&zc(0,!0),(n===3||n===10)&&ao(Be.film),St("b",Cp[n]),St("p",Ax[n]),rt("goal",...[["\u0412\u043E\u0439\u0442\u0438 \u0432 Le Gosse",bc],["\u041D\u0430\u0439\u0442\u0438 \u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043D\u0438\u043A\u0430",()=>{Tf(30)?fr(Tf(30)):(Ln(100),In("\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0435\u0433\u043E"))}],["\u041A \u0434\u043E\u043C\u0443 \u0421\u0432\u0435\u043D\u0446\u0438\u0446\u043A\u043E\u0433\u043E",()=>{Be.era=2026,Nc(),Ln(847,-653,8,76),In("\u041D\u0430\u0432\u0435\u0434\u0438 \u043D\u0430 \u0442\u0435\u0440\u0440\u0430\u0441\u0443 \u0441 \u0432\u044B\u0432\u0435\u0441\u043A\u043E\u0439 \u041C\u0422\u0421")}],["\u0412 \u043A\u0430\u0444\u0435 \u043A \u0410\u043D\u043D\u0435",bc],["\u0412\u043E\u0439\u0442\u0438 \u0432 \u043A\u043E\u0441\u0442\u0451\u043B",Rp],["\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0443",()=>Ta(0)],["\u0412 \u0413\u0423\u041C",Gc],["\u041A \u0441\u0442\u043E\u0439\u043A\u0435 \u043E\u0442\u0435\u043B\u044F",Hf],["\u0412\u0440\u0435\u043C\u044F \u0438 \u043F\u043E\u0433\u043E\u0434\u0430",Op],["\u041A \u0410\u043D\u043D\u0435",bc],["\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0430\u043B\u044C\u0431\u043E\u043C",Up]][n],"\u2192",!0),(n===2||It("camera"))&&rt("take","\u0421\u043D\u044F\u0442\u044C \u0441 \u044D\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430",Dc),rt("homeCity","\u041A \u0441\u043F\u0438\u0441\u043A\u0443 \u043C\u0435\u0441\u0442",Vf)}function Dc(){if(zt){hi("\u0421\u043D\u0438\u043C\u0430\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u043D\u0430 \u0443\u043B\u0438\u0446\u0435");return}let n=et.position,e=new G(-653,8,76).sub(n);if(Be.step===2&&(n.distanceTo(new G(-636,1.64,77))>31||et.getWorldDirection(new G).dot(e.normalize())<.928)){hi("\u0412\u0441\u0442\u0430\u043D\u044C \u0443 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u0438 \u043D\u0430\u0432\u0435\u0434\u0438 \u0446\u0435\u043D\u0442\u0440 \u043D\u0430 \u0431\u0430\u043B\u043A\u043E\u043D\u044B");return}Be.step!==2&&!It("camera")||(hi(),zf=!0)}function Rx(){zf=!1;let n=document.createElement("canvas");n.width=Math.round(640*Math.min(1,et.aspect)),n.height=Math.round(640*Math.min(1,1/et.aspect));let e=n.getContext("2d");e.filter=ss.style.filter||"none",e.drawImage(ss,0,0,n.width,n.height);let t=n.toDataURL("image/jpeg",.86);if(It("camera")&&Cn&&Math.abs(st-514)<22&&new G(-291,1.5,87).sub(et.position).normalize().dot(et.getWorldDirection(new G))>.91&&!It("commission")){Be.fountain=t,Ea("commission",8),In("\u0424\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u044F \xB7 +8 \u043C\u043E\u043D\u0435\u0442");return}Be.step===2?(Be.film=t,Cs(2),In("\u041A\u0430\u0434\u0440 \u0433\u043E\u0442\u043E\u0432! \u041E\u0442\u043D\u0435\u0441\u0438 \u0435\u0433\u043E \u0410\u043D\u043D\u0435")):(Be.last=t,zi(),In("\u0421\u043D\u0438\u043C\u043E\u043A \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xAB\u041C\u043E\u0438 \u0432\u0435\u0449\u0438\xBB"))}var Sa=null,Pp=[["\u041B\u0435\u043D\u0438\u043D\u0430, 9","\u0411\u0430\u043B\u043A\u043E\u043D\u044B \u0438 \u0430\u0442\u0442\u0438\u043A\u0438",750,-558,9.4,102,.86,[-538,10.4,71]],["\u041B\u0435\u043D\u0438\u043D\u0430, 11","\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 35",874,-617,8.8,103,.94],["\u041B\u0435\u043D\u0438\u043D\u0430, 13","\u0414\u043E\u043C \u0421\u0432\u0435\u043D\u0446\u0438\u0446\u043A\u043E\u0433\u043E",836,-653,8.4,82,.99],["\u041B\u0435\u043D\u0438\u043D\u0430, 16","\u0423\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F",880,-625,10.6,51,.75],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 28","\u0421\u0440\u0435\u0437\u0430\u043D\u043D\u044B\u0439 \u0443\u0433\u043E\u043B",875,-659,7.5,42,1.16],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 26","\u041F\u0430\u0440\u043D\u044B\u0435 \u0431\u0430\u043B\u043A\u043E\u043D\u044B",915,-652,7.2,16,.91,[-633.4,3.6,23]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 31","\u041A\u043E\u0440\u043F\u0443\u0441 \u0411\u0413\u0423",946,-625,8.2,-26,.78,[-644,5,-34]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 24","\u041C\u0435\u0434\u0430\u043B\u044C\u043E\u043D\u044B",944,-651.5,7.35,-16,.82,[-632.5,4.2,-11]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 29","\u0410\u0440\u043E\u0447\u043D\u044B\u0435 \u043E\u043A\u043D\u0430",1013,-629,6.5,-86,.79,[-644,3.7,-81]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 22","\u0410\u043A\u0430\u0434\u0435\u043C\u0438\u044F",994,-652,9,-59,.71,[-632,6.1,-51]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 27","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0435 \u0431\u0430\u043B\u043A\u043E\u043D\u044B",1049,-629,6.23,-121,.76,[-641.2,4,-122]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 20","\u0414\u043E\u043C \u0421\u0442\u0440\u0430\u0432\u0438\u043D\u0441\u043A\u043E\u0433\u043E",1044,-648,6,-119,.81,[-630,4,-118]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 25","\u0423\u0433\u043B\u043E\u0432\u043E\u0439 \u0430\u0442\u0442\u0438\u043A",1082,-627,8.51,-162,.69,[-641.6,5.5,-169]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 18","\u0414\u0432\u0435 \u043B\u043E\u0434\u0436\u0438\u0438",1091,-645,7.18,-165,.72,[-630.6,4.8,-165]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430, 16","\u041A \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u043E\u0439",1173,-645,6.81,-197,.83,[-630,4.1,-192]],["\u041B\u0435\u043D\u0438\u043D\u0430, 1","\u0415\u0432\u0440\u043E\u043F\u0430",408,-189,11,111,.87,[-161,5.6,90]],["\u041B\u0435\u043D\u0438\u043D\u0430, 2","\u0412\u0445\u043E\u0434 \u043D\u0430 \u0443\u0433\u043B\u0443",420,-199,9.7,53,.92,[-168,5.6,83]],["\u041B\u0435\u043D\u0438\u043D\u0430, 3","\u0410\u0440\u043A\u0430\u0434\u0430",495,-265,9.84,100,.91,[-237,11,70]],["\u041B\u0435\u043D\u0438\u043D\u0430, 4","\u041E\u0445\u0440\u0438\u0441\u0442\u044B\u0439 \u0444\u0430\u0441\u0430\u0434",516,-294,9.55,54,.95,[-274,9.4,91]],["\u041B\u0435\u043D\u0438\u043D\u0430, 5","\u041C\u0430\u0440\u043A\u0438\u0437\u044B",577,-350,9.8,100,.91,[-326,10.8,71]],["\u041B\u0435\u043D\u0438\u043D\u0430, 6 \u0438 8","\u0411\u0443\u043B\u044C\u0432\u0430\u0440",583,-361,10.11,56,.81,[-379,12.4,89]],["\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438, 21","\u0413\u0423\u041C",690,-447,10,15,1.04,[-470,5,23]],["\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438, 23","\u0410\u0440\u043A\u0430\u0434\u044B",671,-435,10,106,.91,[-472,6.65,72]],["\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438, 22","\u0412\u0438\u0442\u044F\u0437\u044C",721,-495,10,111,.88,[-462,6.75,77]],["\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E\u0441\u0442\u0438, 20","\u041D\u0430\u0446\u0431\u0430\u043D\u043A",711,-493,11.4,22,.81,[-461,6.6,46]],["\u041B\u0435\u043D\u0438\u043D\u0430, 14","\u0424\u0440\u043E\u043D\u0442\u043E\u043D",787,-554,10,57,.91,[-577,9.72,90]]];function Px(n){let[e,t,i,s,r,o,a,l]=Pp[n];if(Ln(i,s,r,o),l){Sa=new G(...l);let c=rn.getTangentAt(i/Hn),f=Math.atan2(l[0]-s,l[2]-o)-Math.atan2(-c.x,-c.z);Et=vt=Math.atan2(Math.sin(f),Math.cos(f)),Gt=_t=Math.atan2(r-l[1],Math.hypot(s-l[0],o-l[2]))}et.zoom=a*Math.min(1,et.aspect*1.62,1.72/et.aspect),et.updateProjectionMatrix(),In(e+" \xB7 "+t)}function Ix(){Wn(0,"\u041B\u0435\u043D\u0456\u043D\u0430  /  \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430","\u0424\u0430\u0441\u0430\u0434\u044B"),St("p","\u0412\u044B\u0431\u0435\u0440\u0438 \u0434\u043E\u043C \u0434\u043B\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0443\u043B\u0438\u0446\u044B, \u0447\u0442\u043E\u0431\u044B \u0441\u043A\u0440\u044B\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438. \u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438 \u0440\u0430\u0437\u043D\u044B\u0445 \u043B\u0435\u0442, \u0447\u0430\u0441\u0442\u0438 \u0437\u0434\u0430\u043D\u0438\u0439 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u043E.","caption");for(let[n,e]of[["\u041D\u0430 \u043F\u0435\u0440\u0435\u043A\u0440\u0451\u0441\u0442\u043A\u0435",[2,3,4,1]],["\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430 \xB7 \u043A \u041A\u043E\u043C\u0441\u043E\u043C\u043E\u043B\u044C\u0441\u043A\u043E\u0439",[5,6,7,8,9,10,11,12,13,14]],["\u041B\u0435\u043D\u0438\u043D\u0430 \xB7 \u043E\u0442 \u0418\u043D\u0442\u0435\u0440\u043D\u0430\u0446\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0439",[15,16,17,18,19,20,21,22,23,24,0,25]]]){St("b",n);for(let t of e){let[i,s]=Pp[t];rt("house"+t,i,()=>Px(t),s)}}}function Vf(){Wn(0,"\u041C\u0456\u043D\u0441\u043A  /  "+Be.era,"\u041A\u0443\u0434\u0430 \u0437\u0430\u0433\u043B\u044F\u043D\u0435\u043C?"),rt("facades","\u0424\u0430\u0441\u0430\u0434\u044B",Ix,"26 \u0432\u0438\u0434\u043E\u0432"),rt("weather","\u0412\u0440\u0435\u043C\u044F \u0438 \u043F\u043E\u0433\u043E\u0434\u0430",Op,Fp[Be.weather],!0);let n=hr();rt("le","Le Gosse",bc,"",!1,n),rt("churchGo","\u041A\u043E\u0441\u0442\u0451\u043B",Rp,"",!1,n);let e=hr();rt("museum","\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430",()=>Ta(0),"",!1,e),rt("hotel","\u0415\u0432\u0440\u043E\u043F\u0430",Hf,"",!1,e);let t=hr();rt("store","\u0413\u0423\u041C",Gc,"",!1,t),rt("flat","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430",Gf,"",!1,t),rt("studio","\u0424\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u044F",Dp,"\u0417\u0430\u043A\u0430\u0437 \u0434\u043D\u044F"),rt("friends","\u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u0441 \u0434\u0440\u0443\u0433\u043E\u043C",Zf);let i=hr();for(let[s,r]of[["details","\u0414\u0435\u0442\u0430\u043B\u0438"],["next","\u0414\u043E\u043C\u0430"],["jump","\u0423\u0433\u043E\u043B"]])rt("goto"+s,r,()=>{hi(),Le(s).click()},"",!1,i);rt("newRide","\u0421\u043D\u043E\u0432\u0430 \u043A \u043D\u0430\u0447\u0430\u043B\u0443",()=>Ln(0),"\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F"),St("p","\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0435\u0433\u043E \u0434\u043B\u044F \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u0430. \u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0443\u043B\u0438\u0446\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F. \u041A\u0430\u0441\u0430\u043D\u0438\u0435 \u043F\u0443\u0441\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441.","caption")}var ep=["\u0410\u043B\u0435\u0441\u044C","\u0406\u0440\u044B\u043D\u0430","\u041F\u0430\u0432\u0435\u043B","\u041D\u0430\u0441\u0442\u0430","\u042F\u043D","\u0412\u043E\u043B\u044C\u0433\u0430","\u041C\u0456\u043A\u043E\u043B\u0430","\u0414\u0430\u0440\u2019\u044F","\u0410\u0440\u0446\u0451\u043C","\u0421\u043E\u0444\u2019\u044F","\u0421\u044F\u0440\u0433\u0435\u0439","\u0412\u0435\u0440\u0430","\u0410\u043D\u0442\u043E\u043D","\u042F\u043D\u0430","\u041C\u0456\u0445\u0430\u0441\u044C","\u041B\u0456\u0437\u0430"],tp=[["\u0424\u043E\u0442\u043E\u0433\u0440\u0430\u0444","\u042F \u043F\u0430\u043B\u044E\u044E \u043D\u0430 \u0441\u0432\u044F\u0442\u043B\u043E. \u0411\u0430\u0447\u044B\u0448 \u0446\u0435\u043D\u044C \u043F\u0430\u0434 \u0431\u0430\u043B\u043A\u043E\u043D\u0430\u043C?","\u041B\u044E\u0431\u043B\u044E \u0437\u0434\u044B\u043C\u0430\u0446\u044C \u0433\u043E\u0440\u0430\u0434 \u043F\u0430\u0441\u043B\u044F \u0434\u0430\u0436\u0434\u0436\u0443. \u0423 \u043A\u043E\u0436\u043D\u0430\u0439 \u043B\u0443\u0436\u044B\u043D\u0435 \u2014 \u044F\u0448\u0447\u044D \u0430\u0434\u0437\u0456\u043D \u041C\u0456\u043D\u0441\u043A."],["\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440","\u041F\u0440\u044B\u0432\u0456\u0442\u0430\u043D\u043D\u0435! \u041F\u0430\u0433\u043B\u044F\u0434\u0437\u0456, \u044F\u043A \u0441\u043E\u043D\u0446\u0430 \u043A\u043B\u0430\u0434\u0437\u0435\u0446\u0446\u0430 \u043D\u0430 \u043A\u0430\u0440\u043D\u0456\u0437.","\u041A\u0430\u043B\u0456 \u0437\u0430\u0432\u044F\u0434\u0437\u0435\u0448 \u0437\u0432\u044B\u0447\u043A\u0443 \u0433\u043B\u044F\u0434\u0437\u0435\u0446\u044C \u0443\u0433\u043E\u0440\u0443, \u0437\u0430\u045E\u0441\u0451\u0434\u044B \u0431\u0443\u0434\u0437\u0435\u0448 \u0437\u043D\u0430\u0445\u043E\u0434\u0437\u0456\u0446\u044C \u043D\u0435\u0448\u0442\u0430 \u043D\u043E\u0432\u0430\u0435."],["\u041A\u0443\u0440\u044C\u0435\u0440","\u0412\u0456\u0442\u0430\u044E! \u0423 \u043C\u044F\u043D\u0435 \u044F\u0448\u0447\u044D \u0442\u0440\u044B \u043B\u0456\u0441\u0442\u044B, \u0430 \u044F \u045E\u0436\u043E \u0441\u0442\u0430\u043C\u0456\u045E\u0441\u044F.","\u0410\u0434\u043D\u043E\u0439\u0447\u044B \u044F \u0446\u044D\u043B\u044B \u0434\u0437\u0435\u043D\u044C \u0448\u0443\u043A\u0430\u045E \u0430\u0434\u0440\u0430\u0441. \u0410\u043A\u0430\u0437\u0430\u043B\u0430\u0441\u044F, \u043B\u0456\u0441\u0442 \u0431\u044B\u045E \u0434\u043B\u044F \u043C\u044F\u043D\u0435!"],["\u0425\u0443\u0434\u043E\u0436\u043D\u0438\u0446\u0430","\u041C\u0430\u043B\u044E\u044E \u0441\u0442\u0430\u0440\u044B \u0433\u043E\u0440\u0430\u0434. \u0425\u043E\u0447\u0430\u0448 \u043F\u0430\u0433\u043B\u044F\u0434\u0437\u0435\u0446\u044C?","\u041C\u043D\u0435 \u043F\u0430\u0434\u0430\u0431\u0430\u0435\u0446\u0446\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440 \u043D\u0430 \u041B\u0435\u043D\u0456\u043D\u0430. \u0422\u0430\u043C \u043D\u0430\u0432\u0430\u0442 \u0443\u0437\u0456\u043C\u043A\u0443 \u0448\u043C\u0430\u0442 \u043A\u043E\u043B\u0435\u0440\u0430\u045E."],["\u041C\u0443\u0437\u044B\u043A\u0430\u043D\u0442","\u0412\u0456\u0442\u0430\u044E! \u0422\u044B \u0447\u0443\u0435\u0448, \u044F\u043A \u0433\u0443\u0447\u044B\u0446\u044C \u0431\u0440\u0443\u043A \u043F\u0430\u0434 \u043A\u043E\u043B\u0430\u043C\u0456?","\u042F \u0437\u0430\u043F\u0456\u0441\u0432\u0430\u044E \u0433\u0443\u043A\u0456 \u0433\u043E\u0440\u0430\u0434\u0430. \u0414\u043E\u0436\u0434\u0436 \u043D\u0430 \u0434\u0430\u0445\u0443 \u2014 \u043C\u043E\u0439 \u043B\u044E\u0431\u0456\u043C\u044B \u0431\u0430\u0440\u0430\u0431\u0430\u043D."],["\u0411\u0430\u0440\u0438\u0441\u0442\u0430","\u0414\u043E\u0431\u0440\u044B \u0434\u0437\u0435\u043D\u044C! \u041A\u0430\u0432\u044B \u0445\u043E\u0447\u0430\u0448?","\u041C\u0430\u044F \u0431\u0430\u0431\u0443\u043B\u044F \u0437\u0430\u045E\u0441\u0451\u0434\u044B \u0434\u0430\u0434\u0430\u0432\u0430\u043B\u0430 \u045E \u043A\u0430\u0432\u0443 \u0434\u0440\u043E\u0431\u043A\u0443 \u043A\u0430\u0440\u044B\u0446\u044B. \u042F \u0442\u0430\u043A\u0441\u0430\u043C\u0430 \u0442\u0430\u043A \u0440\u0430\u0431\u043B\u044E."],["\u041F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0438\u043A","\u041F\u0440\u044B\u0432\u0456\u0442\u0430\u043D\u043D\u0435! \u0414\u0430\u045E\u043D\u043E \u0442\u044B \u045E \u041C\u0456\u043D\u0441\u043A\u0443?","\u041A\u043E\u0436\u043D\u044B \u0440\u0430\u0437, \u043A\u0430\u043B\u0456 \u0432\u044F\u0440\u0442\u0430\u044E\u0441\u044F, \u0456\u0434\u0443 \u043F\u0435\u0448\u0448\u0443 \u0434\u0430 \u043F\u043B\u043E\u0448\u0447\u044B \u0421\u0432\u0430\u0431\u043E\u0434\u044B."],["\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430\u0440\u044C","\u0412\u0456\u0442\u0430\u044E! \u0428\u0443\u043A\u0430\u044E \u0446\u0456\u0445\u0430\u0435 \u043C\u0435\u0441\u0446\u0430, \u043A\u0430\u0431 \u043F\u0430\u0447\u044B\u0442\u0430\u0446\u044C.","\u0423 \u0441\u0442\u0430\u0440\u043E\u0439 \u043A\u043D\u0456\u0437\u0435 \u044F \u0437\u043D\u0430\u0439\u0448\u043B\u0430 \u043B\u0456\u0441\u0442 \u0430\u0434 \u0434\u0437\u044F\u045E\u0447\u044B\u043D\u043A\u0456, \u044F\u043A\u0430\u044F \u043C\u0430\u0440\u044B\u043B\u0430 \u045E\u0431\u0430\u0447\u044B\u0446\u044C \u0431\u0443\u0434\u0443\u0447\u044B\u043D\u044E."]],Lx=["\u041B\u0430\u0432\u0443 \u0448\u0443\u043A\u0430\u0439 \u0443 \u0446\u0435\u043D\u0456.","\u0421\u0451\u043D\u043D\u044F \u0446\u0443\u0434\u043E\u045E\u043D\u044B \u0434\u0437\u0435\u043D\u044C \u0434\u043B\u044F \u0448\u043F\u0430\u0446\u044B\u0440\u0443!","\u0422\u044B \u045E\u0436\u043E \u0431\u044B\u045E \u0443 \u043A\u0430\u0432\u044F\u0440\u043D\u0456?","\u0421\u043F\u044B\u043D\u0456\u0441\u044F \u043A\u0430\u043B\u044F \u0444\u0430\u043D\u0442\u0430\u043D\u0430.","\u041C\u043D\u0435 \u043F\u0430\u0440\u0430 \u0431\u0435\u0433\u0447\u044B.","\u041F\u0435\u0440\u0430\u0434\u0430\u0432\u0430\u0439 \u043F\u0440\u044B\u0432\u0456\u0442\u0430\u043D\u043D\u0435 \u0413\u0430\u043D\u043D\u0435!"];function Tf(n){let e=null,t=n;for(let i of If){if(!!i.room!=!!zt)continue;let s=i.pos.distanceTo((zt?is.view:et).position);s<t&&(e=i,t=s)}return e}function np(n,e,t){if(zt&&!Le("card").hidden)return!1;let i=1,s=null;for(let r of If){if(!!zt!=!!r.room)continue;let o=r.pos.distanceTo(t.position);if(o>27)continue;let a=r.pos.clone();if(a.y+=r.mode==="sit"||r.mode==="bench"?.79:1,a.project(t),a.z>1||a.z<0)continue;let l=innerHeight/(Math.max(1,o)*Math.tan(t.fov*Math.PI/360)*2)*t.zoom,c=Math.hypot((n-(a.x+1)*innerWidth/2)/Math.max(16,l*.39),(e-(1-a.y)*innerHeight/2)/Math.max(22,l*.87));c<i&&(i=c,s=r)}return s?.room&&s.id===20?Lp():s&&fr(s),!!s}function Ip(n){let e=window.speechSynthesis?.getVoices().find(t=>t.localService&&/^be(-|$)/i.test(t.lang));e&&rt("listen","\u041F\u0440\u0430\u0441\u043B\u0443\u0445\u0430\u0446\u044C",()=>{let t=new SpeechSynthesisUtterance(n);t.voice=e,t.lang=e.lang,speechSynthesis.speak(t)})}function fr(n,e){if(!n)return;if(!zt){let u=et.position.x-n.pos.x,d=et.position.z-n.pos.z,m=Math.atan2(u,d)-(Ye?Ye.angle:et.rotation.y-Et);vt=Et=Math.atan2(Math.sin(m),Math.cos(m)),_t=Gt=-.052}let t=n.id+(n.room?200:0),i=n.mode==="server"?"\u042F\u0433\u043E\u0440":ep[t%ep.length],[s,r,o]=n.mode==="server"?["\u041E\u0444\u0438\u0446\u0438\u0430\u043D\u0442","\u0412\u0456\u0442\u0430\u044E! \u0428\u0442\u043E \u0431\u0443\u0434\u0437\u0435\u0448 \u043F\u0456\u0446\u044C?","\u0423 \u043D\u0430\u0441 \u0451\u0441\u0446\u044C \u043A\u0430\u0432\u0430, \u0433\u0430\u0440\u0431\u0430\u0442\u0430 \u0456 \u043B\u0456\u043C\u0430\u043D\u0430\u0434."]:tp[(t+2*Math.floor(t/16))%tp.length],a=Be.met.includes(t);a||(Be.met.push(t),zi()),Wn(-1,"\u0420\u0430\u0437\u043C\u043E\u0432\u0430  /  "+s,i);let l=e||(a?"\u0417\u043D\u043E\u045E \u0431\u0430\u0447\u044B\u043C\u0441\u044F! \u042F\u043A \u0441\u043F\u0440\u0430\u0432\u044B?":r);St("blockquote",l),Ip(l);function c(){Cs(1),fr(n,"\u041D\u0430 \u0437\u0434\u044B\u043C\u043A\u0443 \u0434\u043E\u043C \u0421\u0432\u044F\u043D\u0446\u0456\u0446\u043A\u0456\u0445! \u041D\u0430 \u0440\u0430\u0433\u0443 \u041B\u0435\u043D\u0456\u043D\u0430 \u0456 \u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430. \u041F\u0430\u0437\u043D\u0430\u0435\u0448 \u044F\u0433\u043E \u043F\u0430 \u0442\u044D\u0440\u0430\u0441\u0435 \u0456 \u0447\u044B\u0440\u0432\u043E\u043D\u0430\u0439 \u0448\u044B\u043B\u044C\u0434\u0437\u0435.")}Be.step===1&&rt("ask","\u0414\u0437\u0435 \u0433\u044D\u0442\u044B \u0434\u043E\u043C?",c,"\u0424\u043E\u0442\u043E",!0),Be.step===2&&rt("hint","\u041F\u0430\u043A\u0430\u0436\u044B \u043D\u0430 \u043C\u0430\u043F\u0435",Oi,"\u2192",!0),rt("who","\u0420\u0430\u0441\u043A\u0430\u0436\u044B \u043F\u0440\u0430 \u0441\u044F\u0431\u0435",()=>fr(n,o)),rt("where","\u0428\u0442\u043E \u043F\u0430\u0440\u0430\u0456\u0448 \u043F\u0430\u0433\u043B\u044F\u0434\u0437\u0435\u0446\u044C?",()=>fr(n,Lx[t%6]+" "+["\u0417\u0430\u0437\u0456\u0440\u043D\u0456 \u045E \u0413\u0423\u041C.","\u0421\u0445\u0430\u0434\u0437\u0456 \u043D\u0430 \u0432\u044B\u0441\u0442\u0430\u0432\u0443.","\u041F\u0430\u0433\u043B\u044F\u0434\u0437\u0456 \u043D\u0430 \u0432\u0435\u0436\u044B \u043A\u0430\u0441\u0446\u0451\u043B\u0430.","\u0417\u0430\u0432\u0456\u0442\u0430\u0439 \u0443 \u0433\u0430\u0441\u0446\u0456\u043D\u0456\u0446\u0443 \xAB\u0415\u045E\u0440\u043E\u043F\u0430\xBB."][Math.floor(t/6)%4]));let f=St("input","");f.placeholder="\u0421\u043F\u0440\u043E\u0441\u0438 \u043F\u0440\u043E \u0434\u043E\u043C, \u043A\u043E\u0444\u0435, \u043F\u043E\u0433\u043E\u0434\u0443\u2026",f.maxLength=120;function h(){let u=f.value.toLowerCase();if(/дом|здым|фот|будынак|балкон/.test(u))return c();fr(n,/кав|коф|гарбат|чай/.test(u)?"\u041D\u0430 \u0420\u044D\u0432\u0430\u043B\u044E\u0446\u044B\u0439\u043D\u0430\u0439 \u0451\u0441\u0446\u044C \u0443\u0442\u0443\u043B\u044C\u043D\u0430\u044F \u043A\u0430\u0432\u044F\u0440\u043D\u044F. \u0422\u0430\u043C \u0447\u0430\u0441\u0442\u0430 \u0441\u044F\u0434\u0437\u0456\u0446\u044C \u0413\u0430\u043D\u043D\u0430.":/надвор|погод|дожд|дождж|снег/.test(u)?["\u0425\u0430\u0439 \u0441\u0430\u0431\u0435 \u0456\u0434\u0437\u0435 \u0434\u043E\u0436\u0434\u0436, \u0443 \u043C\u044F\u043D\u0435 \u0451\u0441\u0446\u044C \u043F\u0430\u0440\u0430\u0441\u043E\u043D!","\u0421\u043D\u0435\u0433 \u043D\u0430\u0433\u0430\u0434\u0432\u0430\u0435 \u043C\u043D\u0435 \u0434\u0437\u044F\u0446\u0456\u043D\u0441\u0442\u0432\u0430.","\u042F\u043A \u043F\u0440\u044B\u0433\u043E\u0436\u0430 \u0441\u0432\u0435\u0446\u0456\u0446\u044C \u0441\u043E\u043D\u0446\u0430!"][Be.weather==="rain"?0:Be.weather==="snow"?1:2]:/імя|зовут|кто|хто|сябе/.test(u)?"\u041C\u044F\u043D\u0435 \u0437\u0430\u0432\u0443\u0446\u044C "+i+". "+o:/віт|прив|дравст|добры/.test(u)?r:"\u041D\u0435 \u0432\u0435\u0434\u0430\u044E, \u044F\u043A \u0430\u0434\u043A\u0430\u0437\u0430\u0446\u044C. \u0421\u043F\u044B\u0442\u0430\u0439 \u043F\u0440\u0430 \u0434\u043E\u043C \u043D\u0430 \u0437\u0434\u044B\u043C\u043A\u0443, \u043A\u0430\u0432\u0443 \u0446\u0456 \u043D\u0430\u0434\u0432\u043E\u0440\u2019\u0435.")}f.onkeydown=u=>{u.key==="Enter"&&h()},rt("say","\u0421\u043F\u044B\u0442\u0430\u0446\u044C",h,"\u21B5"),rt("bye","\u0414\u0430 \u0441\u0443\u0441\u0442\u0440\u044D\u0447\u044B!",()=>hi()),St("p","\u0421\u0446\u0435\u043D\u0430\u0440\u043D\u044B\u0439 \u0434\u0438\u0430\u043B\u043E\u0433. \u041C\u043E\u0436\u043D\u043E \u0441\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u043F\u043E-\u0440\u0443\u0441\u0441\u043A\u0438 \u0438\u043B\u0438 \u043F\u043E-\u0431\u0435\u043B\u043E\u0440\u0443\u0441\u0441\u043A\u0438.","caption")}function Lp(){let n=Be.step;Wn(1,"Le Gosse  /  \u0420\u0430\u0437\u043C\u043E\u0432\u0430","\u0413\u0430\u043D\u043D\u0430");let e=n===0?"\u0412\u043E\u0441\u044C \u0442\u0443\u0442 \u043C\u044B \u0437 \u043C\u0443\u0436\u0430\u043C \u043F\u0430\u0437\u043D\u0430\u0451\u043C\u0456\u043B\u0456\u0441\u044F. \u041F\u0430\u043C\u044F\u0442\u0430\u044E \u0431\u0430\u043B\u043A\u043E\u043D \u043D\u0430\u0434 \u0443\u0432\u0430\u0445\u043E\u0434\u0430\u043C\u2026 \u0414\u0430\u043F\u0430\u043C\u043E\u0436\u0430\u0448 \u0437\u043D\u0430\u0439\u0441\u0446\u0456 \u0433\u044D\u0442\u044B \u0434\u043E\u043C?":n===3?"\u0413\u044D\u0442\u0430 \u0436 \u0451\u043D! \u0412\u043E\u0441\u044C \u043D\u0430 \u0433\u044D\u0442\u044B\u043C \u0440\u0430\u0433\u0443 \u043C\u044B \u0456 \u0441\u0443\u0441\u0442\u0440\u044D\u043B\u0456\u0441\u044F. \u0412\u0430\u0437\u044C\u043C\u0456 \u043C\u043E\u0439 \u0441\u0442\u0430\u0440\u044B \u0444\u043E\u0442\u0430\u0430\u043F\u0430\u0440\u0430\u0442. \u0410 \u045E \u043A\u0430\u0441\u0446\u0451\u043B\u0435 \u0446\u044F\u0431\u0435 \u0447\u0430\u043A\u0430\u0435 \u0437\u0430\u043F\u0456\u0441\u043A\u0430.":n===9?"\u041F\u043E\u0447\u044B\u0440\u043A \u043C\u0430\u0451\u0439 \u0443\u043D\u0443\u0447\u043A\u0456! \u042F\u043D\u0430 \u043F\u0456\u0448\u0430, \u0448\u0442\u043E \u0456 \u045E 2050 \u0433\u043E\u0434\u0437\u0435 \u043C\u044B \u045E\u0441\u0451 \u044F\u0448\u0447\u044D \u0441\u0443\u0441\u0442\u0440\u0430\u043A\u0430\u0435\u043C\u0441\u044F \u045E \u0433\u044D\u0442\u0430\u0439 \u043A\u0430\u0432\u044F\u0440\u043D\u0456. \u0414\u0437\u044F\u043A\u0443\u0439 \u0442\u0430\u0431\u0435!":"\u0414\u0437\u044F\u043A\u0443\u0439, \u0448\u0442\u043E \u0437\u0430\u0439\u0448\u043E\u045E! \u042F\u043A \u0442\u0432\u0430\u0435 \u043F\u043E\u0448\u0443\u043A\u0456?";St("blockquote",e),Ip(e),n===0&&zc(0,!0),n===3&&ao(Be.film),[0,3,9].includes(n)?rt("accept",n===0?"\u0414\u0430\u043F\u0430\u043C\u0430\u0433\u0443!":n===3?"\u0410\u0434\u0434\u0430\u0446\u044C \u0437\u0434\u044B\u043C\u0430\u043A":"\u041F\u0435\u0440\u0430\u0434\u0430\u0446\u044C \u043B\u0456\u0441\u0442",()=>{n===3&&Ea("camera",0),Cs(n,n===0?0:15),zt.leave(),Oi()},n?"+15":"\u2192",!0):rt("review","\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u0430\u0434\u0430\u043D\u0438\u0435",Oi)}function Dx(){Wn(1,"\u041F\u043B\u043E\u0448\u0447\u0430 \u0421\u0432\u0430\u0431\u043E\u0434\u044B, 9","\u0421\u0432\u0435\u0447\u0430 \u0443 \u0430\u043B\u0442\u0430\u0440\u044F"),It("candle")?St("blockquote","\xAB\u0428\u0443\u043A\u0430\u0439 \u0430\u043A\u043D\u043E, \u0443 \u044F\u043A\u0456\u043C \u044F\u0448\u0447\u044D \u0433\u0430\u0440\u044B\u0446\u044C \u0441\u0432\u044F\u0442\u043B\u043E\xBB. \u041D\u0430 \u043E\u0431\u043E\u0440\u043E\u0442\u0435 \u043D\u0430\u0440\u0438\u0441\u043E\u0432\u0430\u043D\u0430 \u0440\u0430\u043C\u043A\u0430 \u043A\u0430\u0440\u0442\u0438\u043D\u044B."):St("p","\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u043D\u0430 \u043C\u0438\u043D\u0443\u0442\u0443 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C\u0441\u044F \u0438 \u0437\u0430\u0436\u0435\u0447\u044C \u0441\u0432\u0435\u0447\u0443."),rt("light",It("candle")?"\u041F\u0440\u043E\u0447\u0435\u0441\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u043A\u0443":"\u0417\u0430\u0436\u0435\u0447\u044C \u0441\u0432\u0435\u0447\u0443",()=>{Ea("candle",0);let n=Cs(4);hi(n?"\u0423 \u0441\u0432\u0435\u0447\u0438 \u0437\u0430\u043F\u0438\u0441\u043A\u0430 \xB7 \u0434\u0430\u043B\u044C\u0448\u0435 \u043D\u0430 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0443":"\u0421\u0432\u0435\u0447\u0430 \u0437\u0430\u0436\u0436\u0435\u043D\u0430")},"",!0)}function zc(n,e=!1){let i='<svg viewBox="0 0 360 164" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="164" fill="'+["#c5dcd9","#e4b891","#424669","#8fb8bb"][n]+'"/><circle cx="289" cy="42" r="24" fill="#fff0be"/><path fill="#637475" d="M0 95L60 75L84 88L149 66L257 86L360 73V164H0Z"/>';function s(r,o,a,l,c){i+='<rect x="'+r+'" y="'+o+'" width="'+a+'" height="'+l+'" fill="'+c+'"/>'}if(n===1||n===3){s(0,103,360,66,"#497480");for(let r=0;r<36;r++)s(r*103%354,104+r*11%59,9+r*13%58,2,r%4?"#92b1ab":"#f7c476");for(let r of[60,96,187])s(r,66,3,54,"#243948"),i+='<path fill="#fff2cf" d="M'+r+' 68l-22 42h22Z"/><path fill="#843a32" d="M'+(r-27)+' 115h42l-10 8h-23Z"/>'}else{for(let r=0;r<4;r++){let o=r*98-20,a=22+r*37%33;s(o,a,98,151-a,["#b96e51","#e7d6ae","#c19069","#e4be9f"][r]),s(o-2,a-4,102,7,"#513f37");for(let l=0;l<3;l++)for(let c=0;c<3;c++){let f=o+10+l*30,h=a+12+c*30;s(f-2,h-2,17,23,"#faf0c9"),s(f,h,13,19,n===2&&r===1&&c===1&&l===2?"#ffbd3f":"#344c59"),s(f+6,h,1,19,"#e3c9a3"),s(f,h+6,13,1,"#e3c9a3"),r===1&&l===2&&c===1&&(i+='<path d="M'+(f-6)+" "+(h+10)+'q11 5 25 0v11q-13 5-25 0Z" fill="#c7ba9a" stroke="#44372d"/>')}}s(0,149,360,15,"#977d65")}n===3&&(i+='<path fill="#c17857" d="M0 0H360V164H0Z M95 11V109H258V11Z" fill-rule="evenodd"/>',s(0,129,360,36,"#865844"),s(177,8,4,107,"#f7eaca"),It("rug")&&s(62,134,227,24,"#9b2939"),It("chair")&&(s(48,78,66,54,"#25605d"),s(39,107,83,29,"#33736b")),It("lamp")&&(s(292,68,4,66,"#3f362f"),i+='<path fill="#ffe793" d="M272 42h44l14 34h-72Z"/>')),i+="</svg>",ba.insertAdjacentHTML("beforeend",i),e&&(ba.lastElementChild.style.filter="sepia(.95) contrast(.85)")}function Ta(n){Wn(0,"\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430  /  "+(n+1)+" \u0438\u0437 3",["\u0412\u0443\u043B\u0456\u0446\u0430","\u0412\u0435\u0442\u0440\u0430\u0437\u0456","\u0412\u044F\u0447\u044D\u0440\u043D\u0456 \u041C\u0456\u043D\u0441\u043A"][n]),zc(n);let e=hr();rt("prevArt","\u2190 \u041D\u0430\u0437\u0430\u0434",()=>Ta((n+2)%3),"",!1,e),rt("nextArt","\u0414\u0430\u043B\u044C\u0448\u0435 \u2192",()=>Ta((n+1)%3),"",!1,e),Be.step===5?(St("p","\xAB\u0428\u0443\u043A\u0430\u0439 \u0430\u043A\u043D\u043E, \u0443 \u044F\u043A\u0456\u043C \u044F\u0448\u0447\u044D \u0433\u0430\u0440\u044B\u0446\u044C \u0441\u0432\u044F\u0442\u043B\u043E\xBB. \u0413\u0434\u0435 \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0430?"),rt("guess","\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u044D\u0442\u0443 \u043A\u0430\u0440\u0442\u0438\u043D\u0443",()=>{if(n!==2){St("p","\u0417\u0434\u0435\u0441\u044C \u043D\u0435\u0442 \u0441\u0432\u0435\u0442\u044F\u0449\u0435\u0433\u043E\u0441\u044F \u043E\u043A\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0434\u0440\u0443\u0433\u0443\u044E.");return}Cs(5),Oi()},"",!0)):St("p","\u0422\u0440\u0438 \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u0438\u0435 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u0434\u043B\u044F \u0432\u0438\u0440\u0442\u0443\u0430\u043B\u044C\u043D\u043E\u0439 \u0432\u044B\u0441\u0442\u0430\u0432\u043A\u0438.","caption")}function Vc(n,e,t){if(!It(n)&&Be.coins<e){St("p","\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u043E\u043D\u0435\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0437\u0430\u043A\u0430\u0437 \u0432 \u0442\u0430\u043A\u0441\u0438 \u0438\u043B\u0438 \u0444\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u0438.");return}Ea(n,-e),t()}function Gc(){Wn(0,"\u0413\u0423\u041C  /  \u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043C\u043E\u043D\u0435\u0442\u044B","\u0413\u0430\u043B\u043E\u045E\u043D\u044B \u045E\u043D\u0456\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B"),Be.step===6&&rt("deliver","\u041E\u0442\u0434\u0430\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u043A\u0443",()=>{Cs(6,12),Oi()},"+12",!0),St("p","\xAB\u041F\u0440\u044B\u043C\u0435\u0440 \u043F\u043B\u0430\u0448\u0447! \u0423 \u0434\u0430\u0436\u0434\u0436\u043B\u0456\u0432\u044B \u0434\u0437\u0435\u043D\u044C \u0451\u043D \u0442\u0430\u0431\u0435 \u0441\u043F\u0430\u0442\u0440\u044D\u0431\u0456\u0446\u0446\u0430\xBB."),It("coat")&&St("p",Be.coat?"\u041F\u043B\u0430\u0449 \u043D\u0430\u0434\u0435\u0442. \u0420\u0443\u043A\u0430\u0432\u0430 \u0432\u0438\u0434\u043D\u044B \u043D\u0430 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u0435.":"\u041F\u043B\u0430\u0449 \u0432 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u0435."),rt("coat",It("coat")?Be.coat?"\u0421\u043D\u044F\u0442\u044C \u043F\u043B\u0430\u0449":"\u041D\u0430\u0434\u0435\u0442\u044C \u043F\u043B\u0430\u0449":"\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0439 \u043F\u043B\u0430\u0449",()=>Vc("coat",6,()=>{Be.coat=!Be.coat,zi(),Gc()}),It("coat")?"\u0412 \u0433\u0430\u0440\u0434\u0435\u0440\u043E\u0431\u0435":"6 \u043C\u043E\u043D\u0435\u0442"),rt("seeGum","\u041A \u0432\u0438\u0442\u0440\u0438\u043D\u0430\u043C",()=>Ln(687,-440,10,51))}function Gf(){Wn(0,"\u0414\u043E\u043C  /  \u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u0443 \u0440\u0435\u043A\u0438"),zc(3);for(let[n,e,t]of[["rug","\u041A\u043E\u0432\u0451\u0440",4],["chair","\u041A\u0440\u0435\u0441\u043B\u043E",8],["lamp","\u0422\u043E\u0440\u0448\u0435\u0440",6]])It(n)||rt(n,e,()=>Vc(n,t,Gf),t+" \u043C\u043E\u043D\u0435\u0442");St("p","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u043E \u043C\u0435\u0440\u0435 \u043F\u043E\u043A\u0443\u043F\u043E\u043A. \u0412\u0441\u0435 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0443 \u0442\u0435\u0431\u044F.","caption")}function Hf(){Wn(0,"\u041B\u0435\u043D\u0456\u043D\u0430  /  \u0415\u045E\u0440\u043E\u043F\u0430","\u0413\u043E\u0441\u0442\u0438\u043D\u0438\u0446\u0430 \xAB\u0415\u0432\u0440\u043E\u043F\u0430\xBB"),St("blockquote","\u0414\u043E\u0431\u0440\u044B \u0432\u0435\u0447\u0430\u0440! \u0417 \u0432\u0435\u0440\u0445\u043D\u044F\u0433\u0430 \u043F\u0430\u0432\u0435\u0440\u0445\u0430 \u0431\u0430\u0447\u043D\u044B \u045E\u0432\u0435\u0441\u044C \u0431\u0443\u043B\u044C\u0432\u0430\u0440."),Be.step===7&&rt("letter","\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E",()=>{Cs(7),Oi()},"2050",!0),rt("rent",It("room")?"\u041F\u043E\u0434\u043E\u0439\u0442\u0438 \u043A \u043E\u043A\u043D\u0443":"\u0421\u043D\u044F\u0442\u044C \u043D\u043E\u043C\u0435\u0440 \u0441 \u0432\u0438\u0434\u043E\u043C",()=>Vc("room",4,()=>{Ln(430),Ye={kind:"window",p:new G(-206,0,98),eye:17,angle:1.06},_t=Gt=-.31,In("\u0414\u043B\u044F \u0432\u044B\u0445\u043E\u0434\u0430 \u043D\u0430\u0436\u043C\u0438 \xAB\u041D\u0430 \u0443\u043B\u0438\u0446\u0443\xBB")}),It("room")?"\u041A\u043B\u044E\u0447 \u2116 7":"4 \u043C\u043E\u043D\u0435\u0442\u044B"),rt("seeHotel","\u041A \u0444\u0430\u0441\u0430\u0434\u0443",()=>Ln(375,-191,13,103))}function Dp(){Wn(0,"\u0424\u043E\u0442\u043E\u0430\u0442\u0435\u043B\u044C\u0435  /  01","\u0412\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0444\u043E\u043D\u0442\u0430\u043D"),St("p","\u0421\u043D\u0438\u043C\u0438 \u0444\u043E\u043D\u0442\u0430\u043D \u043D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0435 \u0432 \u0432\u0435\u0447\u0435\u0440\u043D\u0438\u0445 \u043E\u0433\u043D\u044F\u0445. \u0414\u043B\u044F \u0437\u0430\u043A\u0430\u0437\u0430 \u043D\u0443\u0436\u043D\u0430 \u043F\u043B\u0451\u043D\u043E\u0447\u043D\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430 \u0438\u0437 \u043F\u0435\u0440\u0432\u043E\u0439 \u0438\u0441\u0442\u043E\u0440\u0438\u0438."),It("commission")?(St("b","\u0421\u0435\u0440\u0438\u044F \u0433\u043E\u0442\u043E\u0432\u0430 \xB7 8 \u043C\u043E\u043D\u0435\u0442 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u044B"),ao(Be.fountain)):It("camera")?rt("eveningShot","\u0412\u044B\u0439\u0442\u0438 \u043A \u0444\u043E\u043D\u0442\u0430\u043D\u0443",()=>{Ln(514,-291,1.5,87),Cn||Le("day").click(),In("\u041D\u0430\u0436\u043C\u0438 \xAB\u0421\u043D\u044F\u0442\u044C\xBB")},"+8",!0):rt("beginStory","\u041A \u043F\u0435\u0440\u0432\u043E\u0439 \u0438\u0441\u0442\u043E\u0440\u0438\u0438",Oi)}function Up(){Wn(3,"\u0418\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C  /  "+Be.met.length+" \u0437\u043D\u0430\u043A\u043E\u043C\u0441\u0442\u0432","\u041C\u043E\u0438 \u0432\u0435\u0449\u0438");let n=["\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434",It("drink")&&"\u0427\u0435\u043A \u0438\u0437 Le Gosse",It("camera")&&"\u041F\u043B\u0451\u043D\u043E\u0447\u043D\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430",It("candle")&&"\u0417\u0430\u043F\u0438\u0441\u043A\u0430",Be.step===6&&"\u041E\u0442\u043A\u0440\u044B\u0442\u043A\u0430",Be.step>=8&&Be.step<10&&"\u041F\u0438\u0441\u044C\u043C\u043E",It("coat")&&"\u041F\u043B\u0430\u0449",It("room")&&"\u041A\u043B\u044E\u0447 \u2116 7",It("speed")&&"\u0428\u043E\u0441\u0441\u0435\u0439\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434"];St("p",n.filter(Boolean).join("  \xB7  ")),rt("decorate","\u041E\u0431\u0443\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443",Gf),It("camera")&&!zt&&rt("take","\u0421\u043D\u044F\u0442\u044C \u0441 \u044D\u0442\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430",Dc,"\u2192",!0),Be.best&&St("p","\u041B\u0443\u0447\u0448\u0438\u0439 \u0437\u0430\u0435\u0437\u0434 \u2014 "+Be.best+" \u0441"),ao(Be.last),ao(Be.film),ao(Be.fountain),St("p",kf?"\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u0412\u0430\u043B\u044E\u0442\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0433\u0440\u043E\u0432\u0430\u044F.":"\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u043F\u0440\u0435\u0442\u0438\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B.","caption")}function Ux(){Be.step===2&&rn===Gn&&Math.abs(st-859)<27&&!zt?Dc():Be.step===8&&Be.era===2050&&rn===Gn&&Math.abs(st-420)<58?(Cs(8),Oi()):It("camera")&&Cn&&Math.abs(st-514)<22&&!It("commission")?Dc():Oi()}sn("life",Vf);sn("task",Ux);sn("visit",()=>zt===is?Lp():Dx());sn("dismiss",()=>hi());sn("chat",()=>{Lc&&fr(Lc)});Ma.addEventListener("close",()=>{pn(),Bn=!0});function Nx(){let n=Np();Le("nearby").hidden=!n,n&&(Le("nearby").textContent=n[2]+"  \u203A"),!Ye&&ti&&st<462&&(ti=null),Lc=Tf(15),Le("chat").hidden=!Lc||At>4;let e=Be.step;Le("task").textContent=ti?"\u0413\u043E\u043D\u043A\u0430  \xB7  "+ti.time.toFixed(1)+" \u0441":Ye?.taxi?"\u0422\u0430\u043A\u0441\u0438 \xB7 \u0434\u043E \u043E\u0442\u0435\u043B\u044F "+Math.round(Math.hypot(Ye.p.x+211,Ye.p.z-76))+" \u043C":e===2&&rn===Gn&&Math.abs(st-859)<27?"\u25CE  \u0421\u043D\u044F\u0442\u044C \u0434\u043E\u043C":e===8&&Be.era===2050&&Math.abs(st-420)<58?"\u041F\u0440\u043E\u0447\u0435\u0441\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E \u0438\u0437 2050":It("camera")&&Cn&&!It("commission")&&Math.abs(st-514)<22?"\u25CE  \u0421\u043D\u044F\u0442\u044C \u0444\u043E\u043D\u0442\u0430\u043D":(e<10?"0"+(Sf()+1)+"  \xB7  ":"\u2713  ")+Cp[e]+"   \u203A",Le("travel").textContent=Ye?Ye.kind==="walk"?"\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":Ye.kind==="window"?"\u041D\u0430 \u0443\u043B\u0438\u0446\u0443":"\u0412\u044B\u0439\u0442\u0438":"\u041F\u0435\u0448\u043A\u043E\u043C",Ye&&(Le("read").textContent=Ye.kind==="walk"?"\u041F\u0435\u0448\u043A\u043E\u043C \xB7 "+Be.era:Ye.kind==="window"?"\u041D\u043E\u043C\u0435\u0440 7":Ye.auto?Ye.auto+" \xB7 "+Math.ceil(Ye.left)+" \u043C":(Ye.taxi?"\u0422\u0430\u043A\u0441\u0438":"\u0410\u0432\u0442\u043E")+" \xB7 "+Math.round(At*3.6)+" \u043A\u043C/\u0447",Le("note").textContent=Ye.auto?"\u0414\u043E \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \xB7 "+Ye.stop:Ye.kind==="window"?"\u0412\u0438\u0434 \u0438\u0437 \u043E\u043A\u043D\u0430":Ye.taxi?"\u041F\u043E \u041B\u0435\u043D\u0438\u043D\u0430 \u043F\u0440\u044F\u043C\u043E \u043A \xAB\u0415\u0432\u0440\u043E\u043F\u0435\xBB":Ye.kind==="walk"?"\u0421\u043C\u043E\u0442\u0440\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \xB7 \u0438\u0434\u0438 \u0434\u0436\u043E\u0439\u0441\u0442\u0438\u043A\u043E\u043C":"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u0431\u043E\u043A \xB7 \u0442\u044F\u043D\u0438 \u0432\u043D\u0438\u0437 \u0434\u043B\u044F \u0437\u0430\u0434\u043D\u0435\u0433\u043E \u0445\u043E\u0434\u0430")}var Fx=[[399,450,"\u0415\u0432\u0440\u043E\u043F\u0430",Hf],[493,534,"\u0424\u043E\u0442\u043E\u0441\u0442\u0443\u0434\u0438\u044F",Dp],[635,692,"\u0413\u0423\u041C",Gc],[840,889,"\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430",()=>Ta(0)]];function Np(){return rn===Gn&&Fx.find(([n,e])=>n<=st&&st<=e)}sn("nearby",()=>{let n=Np();n&&n[3]()});var Bx=[[-103,76,-453,76,8.7],[-453,76,-623,71,8.8],[-623,71,-643,66,7.8],[-644,184,-634,-281,5.9],[-470,-275,-470,208,16.8],[-634,-233,-479,-211,14.8],[-480,-211,-448,-190,9],[-451,-190,-177,-145,6.6],[-177,-145,-85,-135,6.2],[-177,-145,-178,199,6.1],[-7,-135,78,-135,4.6],[-85,-135,-7,-135,4.6]];function Ox(n,e,t,i,s,r){let o=s-t,a=r-i,l=fi(((n-t)*o+(e-i)*a)/(o*o+a*a),0,1);return Math.hypot(n-t-o*l,e-i-a*l)}var Sc=new Map;for(let n of Lf){let[e,t,i,s]=n,r=Math.hypot(i,s)+2;for(let o=Math.floor((e-r)/16);o<=Math.floor((e+r)/16);o++)for(let a=Math.floor((t-r)/16);a<=Math.floor((t+r)/16);a++){let l=o*200+a;Sc.has(l)||Sc.set(l,[]),Sc.get(l).push(n)}}function kx(n,e,t){let i=t?1.03:.29,s=Bx.some(([r,o,a,l,c])=>Ox(n,e,r,o,a,l)<c+(t?-i:4.5));if(t&&!s)return!1;if(!t&&!s){if(rn===Es&&e>79){for(let r=230;r<=va;r+=2){let o=Wf.get(Es)[r];if(Math.hypot(n-o.x,e-o.z)<3.3)return!0}return!1}if(n<-102){if(!(n>=-449&&n<=-184&&e>56&&e<99.4||n>=-631&&n<=-486&&e>57&&e<100))return!1}else if(!(Math.abs(n)<3.6&&e>-152&&e<82||n>=-110&&n<=5&&e>66&&e<92||Math.abs(n+68)<4&&e>64&&e<82))return!1}for(let[r,o,a,l,c,f,h]of Sc.get(Math.floor(n/16)*200+Math.floor(e/16))||[]){if(h&&Ri)continue;let u=n-r,d=e-o;if(Math.abs(u*c-d*f)<a+i&&Math.abs(u*f+d*c)<l+i)return!1}return!0}var Wf=new Map;for(let[n,e]of[[Gn,co],[Es,va]])Wf.set(n,Array.from({length:e+1},(t,i)=>n.getPointAt(i/e)));function Xf(){let n=1/0,e=st;for(let[t,i]of Wf.get(rn).entries()){let s=(i.x-Ye.p.x)**2+(i.z-Ye.p.z)**2;s<n&&(n=s,e=t)}st=e}function zx(n,e){if(Ri||Ye&&Ye.kind!=="walk")return!1;let t=new Ki;t.setFromCamera({x:2*n/innerWidth-1,y:1-2*e/innerHeight},et);for(let[i,s,r,o,a,l,c]of Lf){if(!c||r<2||o<.83||Math.hypot(et.position.x-i,et.position.z-s)>16)continue;let f=Math.abs(r*a)+Math.abs(o*l),h=Math.abs(o*a)+Math.abs(r*l),u=new _i(new G(i-f,.14,s-h),new G(i+f,1.56,s+h));if(!t.ray.intersectsBox(u))continue;let d=i<-625,m=d?new G(-640+(51-s)*.026,0,s):new G(i,0,i>-460?76:73);return Wn(2,"\u041F\u0440\u043E\u043A\u0430\u0442  /  0 \u043C\u043E\u043D\u0435\u0442","\u041F\u043E\u0435\u0445\u0430\u0442\u044C \u0437\u0430 \u0440\u0443\u043B\u0451\u043C?"),St("p","\u041C\u0430\u0448\u0438\u043D\u0430 \u0432\u044B\u0435\u0434\u0435\u0442 \u043D\u0430 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u043F\u043E\u043B\u043E\u0441\u0443. \u041F\u043E\u0442\u044F\u043D\u0438 \u043A\u0440\u0443\u0436\u043E\u043A \u0432\u043F\u0435\u0440\u0451\u0434 \u0438 \u043E\u0442\u043A\u043B\u043E\u043D\u044F\u0439 \u0435\u0433\u043E \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430."),rt("board","\u041F\u043E\u0435\u0445\u0430\u043B\u0438",()=>{Ln(An(m.x,m.z)),Ye={kind:"car",p:m,angle:d?0:Math.PI/2,eye:1.36,speed:0},_t=Gt=.018},"\u2192",!0),!0}return!1}function qf(){if(ti=null,pn(),Ye?.kind==="walk"||Ye?.kind==="window"){Xf(),Ye=null,Ic(),fo(),At=cn=Qt=Et=vt=0,_t=Gt=.135;return}let n=(Ye?Ye.p:et.position).clone().setY(0),e=Ye?Ye.angle+Et:et.rotation.y;Ic(),fo(),Ye={kind:"walk",p:n,angle:e,eye:1.63},At=cn=Qt=vt=Et=0,_t=Gt=.054}sn("travel",qf);function ip(n=!1){Ln(n?663:482),Ye={kind:"car",p:new G(n?-433:-250,0,76),angle:n?-Math.PI/2:Math.PI/2,eye:1.36,taxi:n,speed:0},_t=Gt=.018,In(n?"\u0417\u0430\u043A\u0430\u0437 \u043F\u0440\u0438\u043D\u044F\u0442 \xB7 \u043F\u0440\u044F\u043C\u043E \u0434\u043E \xAB\u0415\u0432\u0440\u043E\u043F\u044B\xBB":"\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u2014 \u0433\u0430\u0437 \u0438 \u0440\u0443\u043B\u044C. \u0412\u043D\u0438\u0437 \u2014 \u0437\u0430\u0434\u043D\u0438\u0439 \u0445\u043E\u0434")}var Uc=[[-197,76,"\u0415\u0432\u0440\u043E\u043F\u0430"],[-419,76,"\u0413\u0423\u041C"],[-547,73,"\u0411\u0443\u043B\u044C\u0432\u0430\u0440"],[-612,71,"\u041A\u0430\u0440\u043B\u0430 \u041C\u0430\u0440\u043A\u0441\u0430"]];function Vx(n,e){let[t,i]=Uc[n],[s,r,o]=Uc[n+1];Ln(An(t,i)),Ye={kind:"bus",p:new G(t,0,i),eye:2.18,angle:Math.atan2(t-s,i-r),left:Math.hypot(t-s,i-r),auto:e?"\u0422\u0440\u043E\u043B\u043B\u0435\u0439\u0431\u0443\u0441":"\u0410\u0432\u0442\u043E\u0431\u0443\u0441",stop:o,idx:n},_t=Gt=.074}function Gx(){Wn(2,"\u041F\u0440\u043E\u043A\u0430\u0442  /  \u041B\u0438\u043D\u0438\u044F 01","\u041A\u0430\u043A \u043F\u043E\u0435\u0434\u0435\u043C?"),rt("foot",Ye?.kind==="walk"?"\u041D\u0430 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":"\u0418\u0434\u0442\u0438 \u043F\u0435\u0448\u043A\u043E\u043C",()=>{hi(),qf()}),rt("drive","\u0417\u0430 \u0440\u0443\u043B\u044C \u043D\u0430 \u041B\u0435\u043D\u0438\u043D\u0430",()=>ip(),"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E",!0),rt("taxi","\u0422\u0430\u043A\u0441\u0438 \xB7 \u0413\u0423\u041C \u2192 \u0415\u0432\u0440\u043E\u043F\u0430",()=>ip(!0),"+5");for(let[n,[e,t,i]]of Uc.slice(0,-1).entries())rt("bus"+n,i+" \u2192 "+Uc[n+1][2],()=>Vx(n,n!==1),n===1?"\u0410\u0432\u0442\u043E\u0431\u0443\u0441":"\u0422\u0440\u043E\u043B\u043B\u0435\u0439\u0431\u0443\u0441");rt("rentBike",It("speed")?Be.bike==="speed"?"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u043E\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":"\u0428\u043E\u0441\u0441\u0435\u0439\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434":"\u0412\u0437\u044F\u0442\u044C \u0448\u043E\u0441\u0441\u0435\u0439\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434",()=>Vc("speed",5,()=>{Be.bike=Be.bike==="speed"?"town":"speed",zi(),Ye?(Xf(),Ln(st)):hi("\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434 \u0432\u044B\u0431\u0440\u0430\u043D")}),It("speed")?"\u0421\u043C\u0435\u043D\u0438\u0442\u044C":"5 \u043C\u043E\u043D\u0435\u0442"),rt("race","\u0421\u043F\u0440\u0438\u043D\u0442 \u043F\u043E \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0443",()=>{Ln(462),ti={time:0},In("\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \xB7 \u0434\u043E \u0444\u0438\u043D\u0438\u0448\u0430 191 \u043C")},Be.best?Be.best+" \u0441":"191 \u043C"),St("p","\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u0438 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u044B \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435. \u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044C, \u043E\u0431\u0437\u043E\u0440 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u043F\u0430\u043B\u044C\u0446\u0435\u043C.","caption")}function Hx(n){let e=Ye,t=an?_r:(bn.Up||0)-(bn.Down||0),i=an?mo:(bn.Right||0)-(bn.Left||0);if(e.kind!=="window"){if(e.auto){let s=Math.min(e.left,n*Math.min(12,Math.sqrt(e.left*5),At+4*n));if(e.p.x-=Math.sin(e.angle)*s,e.p.z-=Math.cos(e.angle)*s,e.left-=s,At=s/(n||1),e.left<.05){let r=e.stop;qf(),In("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \xB7 "+r)}}else{let s=e.kind==="car",r=0,o=0;if(s){let h=t*(t>=0?14:5);e.speed+=fi(h-e.speed,-9*n,n*(h?6:10)),o=e.speed,Qt=i,e.angle-=i*n*Math.sign(o)*Math.min(1.16,Math.abs(o)*.32)}else o=t*3.1,r=i*3.1;let a=e.angle+(s?0:Et),l=(r*Math.cos(a)-o*Math.sin(a))*n,c=(-o*Math.cos(a)-r*Math.sin(a))*n,f=0;for(let h of["x","z"]){let u=h==="x"?l:c;if(!u)continue;let d=e.p.x+(h==="x"?u:0),m=e.p.z+(h==="z"?u:0);kx(d,m,s)&&(e.p[h]+=u,f+=u*u)}At=Math.sqrt(f)/(n||1),oo+=Math.sqrt(f)*3.8,s&&!At&&n&&(e.speed=0),e.taxi&&Math.hypot(e.p.x+211,e.p.z-76)<9&&(e.taxi=!1,Be.coins+=5,zi(),In("\u041F\u0430\u0441\u0441\u0430\u0436\u0438\u0440 \u0443 \xAB\u0415\u0432\u0440\u043E\u043F\u044B\xBB \xB7 +5 \u043C\u043E\u043D\u0435\u0442"))}Ye&&(Ye.timer=(Ye.timer||0)-n,Ye.timer<=0&&(Xf(),Ye.timer=.21))}}function Wx(){let n=Ye.kind,e=!!Ye.auto;if(n==="walk"||Math.cos(Et)<.45)return;Ve.save();function t(i,s,r,o,a){Ve.fillStyle=i,Ve.fillRect(Rn*s,tn*r,Rn*o,tn*a)}if(n==="window")t("#332823",.035,0,.021,1),t("#332823",.928,0,.024,1),t("#463831",0,.79,1,.21),t("#d7b690",0,.78,1,.025),t("#473329",0,.09,1,.018);else if(t("#15272e",0,.795,1,.21),t(e?"#ddac5e":Ye.taxi?"#f2b322":"#557f85",0,.783,1,.016),e)t("#ebbf58",.1,0,.014,.79),t("#283836",.83,0,.022,.79),t("#212223",.28,.22,.44,.045),Ve.textAlign="center",Ve.fillStyle="#ffc670",Ve.font="600 "+Math.min(Rn*.03,tn*.032)+"px monospace",Ve.fillText("01   "+Ye.stop.toUpperCase(),Rn*.5,tn*.253);else{let i=Math.min(.32*Rn,.174*tn);Ve.translate(Rn*.5,tn*.858),Ve.rotate(Qt*.77),Ve.beginPath(),Ve.arc(0,0,i,0,Math.PI*2),Ve.lineWidth=i*.129,Ve.strokeStyle="#192025",Ve.stroke(),Ve.fillStyle="#424c50",Ve.fillRect(-i,-.082*i,2*i,.16*i),Ve.fillRect(-i*.11,0,i*.22,i),Ve.beginPath(),Ve.arc(0,0,i*.29,0,Math.PI*2),Ve.fillStyle="#232b2c",Ve.fill(),Ve.rotate(-Qt*.77),Ve.textAlign="center",Ve.font="600 "+i*.197+"px monospace",Ve.fillStyle="#deedbd",Ve.fillText(Math.round(At*3.6),0,.069*i)}Ve.restore()}var Fp={sun:"\u042F\u0441\u043D\u043E",rain:"\u0414\u043E\u0436\u0434\u044C",snow:"\u0421\u043D\u0435\u0433",fall:"\u041E\u0441\u0435\u043D\u044C"},Bp=[1913,1965,1995,2026,2050],Xx=["sepia(.83) contrast(.91) saturate(.8)","saturate(.62) contrast(.91)","contrast(1.1) saturate(.78)","none","hue-rotate(18deg) saturate(1.22)"];function Op(){Wn(0,"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u0440\u0435\u043C\u0435\u043D\u0438  /  "+Be.era,"\u0421\u0432\u0435\u0442 \u0438 \u0441\u0435\u0437\u043E\u043D\u044B");let n=hr();rt("lightTime",Cn?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0434\u0435\u043D\u044C":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0435\u0447\u0435\u0440",()=>{Le("day").click(),hi()},"",!1,n),rt("cycle",Be.cycle?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0447\u0430\u0441\u044B":"\u0421\u043C\u0435\u043D\u0430 \u0434\u043D\u044F",()=>{Be.cycle=!Be.cycle,zi(),hi(Be.cycle?"\u0414\u0435\u043D\u044C \u0438 \u0432\u0435\u0447\u0435\u0440 \u0441\u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u0440\u0430\u0437 \u0432 \u043C\u0438\u043D\u0443\u0442\u0443":"\u0412\u0440\u0435\u043C\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E")},"",!1,n);let e=hr();for(let[i,s]of Object.entries(Fp))rt(i,s,()=>{Be.weather=i,Nc(),hi(s)},"",Be.weather===i,e);St("p","\u0425\u0443\u0434\u043E\u0436\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u0433\u043E\u0440\u043E\u0434\u0430. \u0423\u043B\u0438\u0446\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442 \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0443. \u0412\u0438\u0434\u044B \u044D\u043F\u043E\u0445 \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043D\u044B.");let t=["\u041A\u043E\u043D\u043A\u0430 \xB7 \u0441\u0435\u043F\u0438\u044F","\u0422\u0440\u043E\u043B\u043B\u0435\u0439\u0431\u0443\u0441 \xB7 \u043F\u043B\u0430\u043A\u0430\u0442\u044B","\u0410\u0432\u0442\u043E\u0431\u0443\u0441 \xB7 \u043A\u0438\u043E\u0441\u043A","\u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u0433\u043E\u0440\u043E\u0434","\u0411\u0430\u0448\u043D\u0438 \xB7 \u0430\u044D\u0440\u043E\u0442\u0430\u043A\u0441\u0438"];Bp.forEach((i,s)=>rt("era"+i,String(i),()=>{Be.era=i,Nc(),i===2050?(Ln(437,-356,35,9),cn=13):Ln(436,-245,4.8,76),In(i+" \xB7 "+t[s])},t[s],Be.era===i))}function Aa(){let n=new mi;$t.add(n);function e(t,i,s,r,o,a,l){let c=new pt(Pi,new Ht({color:l}));return c.scale.set(r,o,a),c.position.set(t,i,s),n.add(c),c}return{group:n,part:e}}var dr=Aa(),wf=Aa(),Tc=Aa(),ha=Aa(),{part:xr}=dr,qx=xr(0,1.1,0,8.5,1.49,2.4,"#16736b");xr(0,2.17,0,8.46,1.16,2.37,"#28404b");xr(0,2.84,0,8.75,.24,2.54,"#f3e3c1");xr(0,1.55,0,8.62,.15,2.45,"#ffd884");for(let n=-4;n<=4;n++)xr(n,2.17,0,.075,1.13,2.41,"#fce5bd");for(let n of[-1,1])for(let e of[-1,1]){let t=new pt(new Ct(.465,.465,.24,15),new Ht({color:2631723}));t.rotation.x=Math.PI/2,t.position.set(n*2.84,.485,e*1.174),dr.group.add(t),xr(n*4.27,.78,e*.78,.084,.19,.363,n===1?"#fff1ba":"#ca4230")}var Yx=[-1,1].map(n=>{let e=xr(-.8,4.5,n*.4,.05,4.16,.05,"#41413b");return e.rotation.z=.69,e});for(let n=0;n<11;n++){let e=94+Math.sin(n*1.31)*22;wf.part(-356-n*20,e/2,10,16,e,15,"#34768b");for(let t=25;t<e;t+=5)wf.part(-356-n*20,t,10,16.4,.46,15.4,"#84ede5")}for(let n=0;n<6;n++){let e=-202-38*n;Tc.part(e,2.7,65.6,.12,5.4,.12,"#563936"),Tc.part(e,5.6,65.6,.61,.81,.61,"#f6db90"),Tc.part(e,6.09,65.6,.8,.19,.8,"#343332")}for(let[n,e]of[[-229,60.6],[-401,60.6]]){ha.part(n,1.4,e,3.9,2.7,2.12,"#9b3833"),ha.part(n,1.54,e+1.08,3.4,1.4,.11,"#23444d"),ha.part(n,2.79,e,4.45,.23,2.63,"#ead295");for(let t=0;t<8;t++)ha.part(n-1.38+t*.4,1.32,e+1.17,.31,.49,.04,["#eeb980","#9abcb9","#f9e8cd"][t%3])}var Hc=document.createElement("canvas");Hc.width=512;Hc.height=80;var Yf=new Un(Hc);Yf.colorSpace=Yt;var kp=new pt(new Zt(4,.56),new _n({map:Yf,side:Jt}));kp.position.set(.25,1.06,1.22);dr.group.add(kp);var wa=Aa(),zp=[];function Ca(n,e,t,i,s,r,o,a=0){let l=new pt(new yn(1,10,7),new Ht({color:o}));return l.scale.set(i,s,r),l.position.set(n,e,t),l.rotation.z=a,wa.group.add(l),l}Ca(0,1.25,0,.93,.42,.36,"#784328");Ca(.78,1.59,0,.29,.68,.29,"#764025",-.48);Ca(1.11,1.97,0,.445,.236,.21,"#7b4932",-.51);Ca(-.98,.96,0,.15,.61,.12,"#372b25",-.27);for(let n of[-1,1])for(let e of[-1,1])zp.push(Ca(.59*n,.62,.21*e,.112,.637,.1,"#533632"));for(let n of[-1,1])wa.part(-1.1,1.15,n*.39,2.51,.075,.075,"#473729");function Nc(){let n=Bp.indexOf(Be.era);Ri=n===0,Ff.era(Be.era),wf.group.visible=n===4,Tc.group.visible=Ri,ha.group.visible=n===2,wa.group.visible=Ri,Yx.forEach(i=>i.visible=n===1||n===3),qx.material.color.set(["#764233","#bc402d","#eab34f","#16736b","#394690"][n]),dr.group.scale.setScalar(Ri?.75:1);let e=Hc.getContext("2d");e.fillStyle="#102933",e.fillRect(0,0,512,80),e.fillStyle="#fff4c5",e.font="bold 46px Arial",e.textAlign="center",e.fillText(["\u041A\u041E\u041D\u041A\u0410","01   \u2022   \u0426\u042D\u041D\u0422\u0420","\u041C\u0406\u041D\u0421\u041A    1995","01   \u2022   \u041B\u0415\u041D\u0406\u041D\u0410","AERO    2050"][n],256,56,496),Yf.needsUpdate=!0;let t={rain:"brightness(.8) saturate(.65)",snow:"saturate(.43) brightness(1.06)",fall:"sepia(.4) saturate(1.35)",sun:""}[Be.weather];ss.style.filter=[Xx[n],t].filter(i=>i&&i!=="none").join(" ")||"none",$t.fog.density=Be.weather==="snow"?.006:Be.weather==="rain"?.008:.00242,mr=-100,zi()}var yf=0;function Zx(n,e){if(yf+=e,Be.cycle&&yf>60&&(Le("day").click(),yf=0),ti&&At>0&&(ti.time+=e,st>=653)){let l=Number(ti.time.toFixed(1));Be.best=Math.min(Be.best||1/0,l),Be.coins+=3,zi(),ti=null,In("\u0424\u0438\u043D\u0438\u0448 \xB7 "+l+" \u0441 \xB7 +3 \u043C\u043E\u043D\u0435\u0442\u044B")}let t=Be.era===2050,s=(n*.001*(Ri?3.4:7)+183)%430,r=s<215?1:-1,o=-429+(s<215?s:430-s),a=r===1?81:73;dr.group.position.set(o,t?7+Math.sin(n*.002):.03,a),dr.group.rotation.y=r===1?0:Math.PI,Ri&&(wa.group.position.set(o+r*5.13,0,a),wa.group.rotation.y=dr.group.rotation.y,zp.forEach((l,c)=>l.rotation.z=(c===1||c===2?-1:1)*.56*Math.sin(n*.009))),Ye&&Ye.kind==="car"&&!t&&Math.abs(Ye.p.x-o)<6&&Math.abs(Ye.p.z-a)<2.8&&(Ye.speed=0,Ye.p.z=a+(Ye.p.z>a?2.88:-2.88)),$x(n)}function Jx(n){if(zf&&Rx(),Be.coat&&!Ye&&!Fn&&Math.cos(Et)>.95&&_t<.33){let i=Math.min(Rn,tn*1.2),s=tn-Math.max(tn*.145,Math.min(155*1.5,tn*.25));for(let r of[-1,1]){let o=Rn/2+Math.sin(Et)*i+r*i*.29,a=s-i*.034+r*Qt*i*.033;Ve.save(),Ve.lineCap="round",Ve.lineWidth=i*.084,Ve.strokeStyle="#1c6468",Ve.beginPath(),Ve.moveTo(Rn/2+r*.47*i,tn+18),Ve.lineTo(o,a+i*.047),Ve.stroke(),Ve.lineWidth=i*.066,Ve.strokeStyle="#a86743",Ve.beginPath(),Ve.moveTo(o,a+i*.028),Ve.lineTo(o,a),Ve.stroke(),Ve.restore()}}Ye&&Wx();let e=Be.weather==="rain",t=Be.weather==="snow";if(Be.weather!=="sun"){Ve.save(),Ve.fillStyle=t?"#fffdfaab":"#de8739cf",Ve.strokeStyle="#e9f9ff8a",Ve.lineWidth=1.3,Ve.beginPath();for(let i=0;i<(e?238:t?116:32);i++){let s=(i*.617*Rn+Rn+(e?-n*.09:Math.sin(i+n*.001)*63))%Rn,r=(i*.37*tn+n*(e?1.085:t?.113:.085)*(1+i%5*.095))%tn;e?(Ve.moveTo(s,r),Ve.lineTo(s-2,r+22)):(Ve.moveTo(s,r),Ve.ellipse(s,r,t?2+i%4:9,3,n*.004+i,0,Math.PI*2))}e?Ve.stroke():Ve.fill(),Ve.restore()}(Be.era!==2026||Be.weather!=="sun")&&(Ve.save(),Ve.font="600 18px system-ui",Ve.fillStyle="#163133dd",Ve.fillRect(14,tn*.44,76,39),Ve.fillStyle="#ffefbd",Ve.fillText(Be.era,24,tn*.44+26),Ve.restore())}Nc();var uo={active:!1,x:0,z:0,angle:0};gr(8,"friend",uo);var Ci=null,Fc="",sp=0,Vp=-1/0,Gp=0;function $x(n){if(Gp=n,!Ci||(n-Vp>5e3&&(uo.active=!1),n-sp<100||Ci.readyState!==void 0&&Ci.readyState!==1))return;sp=n;let e=JSON.stringify([et.position.x,et.position.z,et.rotation.y]);Ci.postMessage?Ci.postMessage(e):Ci.send(e)}function ga(){Ci?.close(),Ci=null,uo.active=!1,Fc=""}function rp(n){if(!/^[a-f0-9]{16}$/.test(n))return In("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043A\u043E\u0434 \u043A\u043E\u043C\u043D\u0430\u0442\u044B");ga();let e=location.protocol==="file:"||!window.gameRelay;try{Fc=n;let t=Ci=e?new BroadcastChannel("zyvy-"+n):new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/pair/"+n);t.onmessage=i=>{if(Ci!==t)return;let s;try{s=JSON.parse(i.data)}catch{return}if(!Array.isArray(s)||s.length!==3||!s.every(Number.isFinite))return;let[r,o,a]=s;Math.abs(r)>1200||Math.abs(o)>500||Math.abs(a)>100||(uo.active||In("\u0414\u0440\u0443\u0433 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435 \xB7 \u043C\u0435\u043D\u044E \xAB\u0412\u0441\u0442\u0440\u0435\u0447\u0430\xBB"),Object.assign(uo,{x:r,z:o,angle:a+Math.PI,active:!0}),Vp=Gp)},t.onclose=()=>{Ci===t&&(ga(),In("\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0430 \u0438\u043B\u0438 \u0437\u0430\u043D\u044F\u0442\u0430"))},Zf()}catch{ga(),St("p","\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.")}}function Zf(){if(Wn(0,"\u0414\u0432\u0430 \u0438\u0433\u0440\u043E\u043A\u0430  /  \u0412\u0441\u0442\u0440\u0435\u0447\u0430","\u0412\u043C\u0435\u0441\u0442\u0435 \u0432 \u0433\u043E\u0440\u043E\u0434\u0435"),St("p",window.gameRelay?"\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u044D\u0442\u0443 \u0436\u0435 \u0438\u0433\u0440\u0443 \u043D\u0430 \u0434\u0432\u0443\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445. \u0421\u043E\u0437\u0434\u0430\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0439 \u0434\u0440\u0443\u0433\u0443 \u043A\u043E\u0434.":"\u0412 \u044D\u0442\u043E\u0439 \u0441\u0431\u043E\u0440\u043A\u0435 \u0432\u0441\u0442\u0440\u0435\u0447\u0430 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043C\u0435\u0436\u0434\u0443 \u0432\u043A\u043B\u0430\u0434\u043A\u0430\u043C\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430, \u0435\u0441\u043B\u0438 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0440\u0430\u0437\u0440\u0435\u0448\u0430\u0435\u0442 \u043E\u0431\u043C\u0435\u043D. \u0414\u043B\u044F \u0434\u0432\u0443\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432 \u043D\u0443\u0436\u0435\u043D \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0440\u0432\u0435\u0440 \u043A\u043E\u043C\u043D\u0430\u0442."),St("p","\u041F\u0435\u0440\u0435\u0434\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u043E\u0440\u043E\u0442 \u043D\u0430 \u0443\u043B\u0438\u0446\u0435. \u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B, \u0432\u0435\u0449\u0438 \u0438 \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u0443 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0441\u0432\u043E\u0438.","caption"),Fc){let n=St("input","");n.value=Fc,n.readOnly=!0,n.onclick=()=>n.select(),St("p",uo.active?"\u0414\u0440\u0443\u0433 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435":"\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430\u2026"),rt("meetHere","\u041A \u043C\u0435\u0441\u0442\u0443 \u0432\u0441\u0442\u0440\u0435\u0447\u0438",()=>Ln(501)),rt("part","\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",()=>{ga(),Zf()})}else{rt("pair","\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443",()=>rp(Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join("")),"",!0);let n=St("input","");n.placeholder="\u041A\u043E\u0434 \u0434\u0440\u0443\u0433\u0430",n.maxLength=16,rt("join","\u041F\u0440\u0438\u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C\u0441\u044F",()=>rp(n.value.trim().toLowerCase()))}}window.addEventListener("pagehide",ga);function wc(n){let e=Math.max(0,Math.min(.1,(n-Kd)/1e3));if(Kd=n,Le("book").open||Le("itinerary").open){requestAnimationFrame(wc);return}if(zt){Le("visit").textContent=zt===is?"\u0413\u0430\u043D\u043D\u0430":"\u0421\u0432\u0435\u0447\u0430",zt.draw(n,e),requestAnimationFrame(wc);return}if(Bn||At||bn.Up||_r||e>0){if(Ye)Hx(e);else{let t=Be.bike==="speed"?11:9,i=bn.Down?0:bn.Up?t:t*_r;i&&Fn&&(cn=fi(cn,-2.72,2.72),st===303&&(Mp(!0),Et=0,Gt=_t=.135),fo(),vt=0,_t=.135),Nt&&(i=Math.min(i,Math.sqrt(7*(Nt.len-Nt.distance)),6.2));let s=At;i===0?At=Math.max(0,Math.sqrt(At)-3.75*e)**2:At+=fi(i-At,-12*e,6*e);let r=an?mo:(bn.Right||0)-(bn.Left||0);Qt+=(r-Qt)*(1-Math.exp(-e*(r?10:16)));let o=Math.min(Hn-st,e*(s+At)*.5);oo+=_x(e,r,o)*3}jt&&(Et=vt,Gt=_t),Et+=(vt-Et)*(1-Math.exp(-e*18)),Gt+=(_t-Gt)*(1-Math.exp(-e*18)),xx(n,e),Zx(n,e),Mi.render($t,et),Ve.clearRect(0,0,Rn,tn),!Ye&&!Fn&&Math.cos(Et)>.6&&_t<.33&&Mx(),Jx(n),Le("read").textContent=Math.round(At*3.6)+" \u043A\u043C/\u0447 \xB7 "+(Nt?"\u041A \u043A\u043E\u0441\u0442\u0451\u043B\u0443":rn===Gn?Math.floor(st)+" \u043C \xB7 \u043A\u0440\u0443\u0433 "+ho:Math.floor(st)+" \u043C / "+Hn+" \u043C"),Nx(),Bn=!1}requestAnimationFrame(wc)}requestAnimationFrame(wc);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
