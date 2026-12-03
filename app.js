(()=>{var uh="170",Qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ta={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kd=0,hc=1,Ld=2;var _u=1,Nd=2,ti=3,Ei=0,rn=1,bn=2,Si=0,Sa=1,cc=2,uc=3,dc=4,Dd=5,Fi=100,Ud=101,Bd=102,Od=103,Fd=104,zd=200,Hd=201,Vd=202,Gd=203,Vo=204,Go=205,Wd=206,Kd=207,Xd=208,jd=209,Yd=210,qd=211,$d=212,Jd=213,Zd=214,Wo=0,Ko=1,Xo=2,Aa=3,jo=4,Yo=5,qo=6,$o=7,dh=0,Qd=1,tf=2,wi=0,ef=1,nf=2,af=3,rf=4,sf=5,of=6,lf=7;var vu=300,Ra=301,Ca=302,Jo=303,Zo=304,Bs=306,Qo=1e3,Vi=1001,tl=1002,fn=1003,hf=1004;var Cr=1005;var Un=1006,ho=1007;var Gi=1008;var ii=1009,xu=1010,bu=1011,cr=1012,fh=1013,Wi=1014,Bn=1015,_r=1016,ph=1017,mh=1018,Pa=1020,Mu=35902,Su=1021,wu=1022,Pn=1023,Eu=1024,Tu=1025,wa=1026,Ia=1027,gh=1028,yh=1029,Au=1030,_h=1031;var vh=1033,Qr=33776,ts=33777,es=33778,ns=33779,el=35840,nl=35841,il=35842,al=35843,rl=36196,sl=37492,ol=37496,ll=37808,hl=37809,cl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,yl=37817,_l=37818,vl=37819,xl=37820,bl=37821,is=36492,Ml=36494,Sl=36495,Ru=36283,wl=36284,El=36285,Tl=36286;var as=2300,Al=2301,co=2302,fc=2400,pc=2401,mc=2402;var cf=3200,uf=3201;var Cu=0,df=1,bi="",an="srgb",Ba="srgb-linear",Os="linear",xe="srgb";var sa=7680;var gc=519,ff=512,pf=513,mf=514,Pu=515,gf=516,yf=517,_f=518,vf=519,yc=35044,Iu=35048;var _c="300 es",ei=2e3,rs=2001,ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let a=this._listeners[t];if(a!==void 0){let r=a.indexOf(e);r!==-1&&a.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vc=1234567,rr=Math.PI/180,ur=180/Math.PI;function Oa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function xh(i,t){return(i%t+t)%t}function xf(i,t,e,n,a){return n+(i-t)*(a-n)/(e-t)}function bf(i,t,e){return i!==t?(e-i)/(t-i):0}function sr(i,t,e){return(1-e)*i+e*t}function Mf(i,t,e,n){return sr(i,t,1-Math.exp(-e*n))}function Sf(i,t=1){return t-Math.abs(xh(i,t*2)-t)}function wf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ef(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Af(i,t){return i+Math.random()*(t-i)}function Rf(i){return i*(.5-Math.random())}function Cf(i){i!==void 0&&(vc=i);let t=vc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pf(i){return i*rr}function If(i){return i*ur}function kf(i){return(i&i-1)===0&&i!==0}function Lf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Df(i,t,e,n,a){let r=Math.cos,s=Math.sin,o=r(e/2),l=s(e/2),h=r((t+n)/2),u=s((t+n)/2),f=r((t-n)/2),p=s((t-n)/2),m=r((n-t)/2),y=s((n-t)/2);switch(a){case"XYX":i.set(o*u,l*f,l*p,o*h);break;case"YZY":i.set(l*p,o*u,l*f,o*h);break;case"ZXZ":i.set(l*f,l*p,o*u,o*h);break;case"XZX":i.set(o*u,l*y,l*m,o*h);break;case"YXY":i.set(l*m,o*u,l*y,o*h);break;case"ZYZ":i.set(l*y,l*m,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ba(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ku={DEG2RAD:rr,RAD2DEG:ur,generateUUID:Oa,clamp:Ce,euclideanModulo:xh,mapLinear:xf,inverseLerp:bf,lerp:sr,damp:Mf,pingpong:Sf,smoothstep:wf,smootherstep:Ef,randInt:Tf,randFloat:Af,randFloatSpread:Rf,seededRandom:Cf,degToRad:Pf,radToDeg:If,isPowerOfTwo:kf,ceilPowerOfTwo:Lf,floorPowerOfTwo:Nf,setQuaternionFromProperEuler:Df,normalize:Ye,denormalize:ba},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6],this.y=a[1]*e+a[4]*n+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),a=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*a+t.x,this.y=r*a+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,a,r,s,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,a,r,s,o,l,h)}set(t,e,n,a,r,s,o,l,h){let u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=s,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,a=e.elements,r=this.elements,s=n[0],o=n[3],l=n[6],h=n[1],u=n[4],f=n[7],p=n[2],m=n[5],y=n[8],x=a[0],g=a[3],d=a[6],T=a[1],A=a[4],S=a[7],O=a[2],_=a[5],I=a[8];return r[0]=s*x+o*T+l*O,r[3]=s*g+o*A+l*_,r[6]=s*d+o*S+l*I,r[1]=h*x+u*T+f*O,r[4]=h*g+u*A+f*_,r[7]=h*d+u*S+f*I,r[2]=p*x+m*T+y*O,r[5]=p*g+m*A+y*_,r[8]=p*d+m*S+y*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*s*u-e*o*h-n*r*u+n*o*l+a*r*h-a*s*l}invert(){let t=this.elements,e=t[0],n=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=u*s-o*h,p=o*l-u*r,m=h*r-s*l,y=e*f+n*p+a*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/y;return t[0]=f*x,t[1]=(a*h-u*n)*x,t[2]=(o*n-a*s)*x,t[3]=p*x,t[4]=(u*e-a*l)*x,t[5]=(a*r-o*e)*x,t[6]=m*x,t[7]=(n*l-h*e)*x,t[8]=(s*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,a,r,s,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(uo.makeScale(t,e)),this}rotate(t){return this.premultiply(uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let a=0;a<9;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uo=new Zt;function Lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=ss("canvas");return i.style.display="block",i}var xc={};function ir(i){i in xc||(xc[i]=!0,console.warn(i))}function Bf(i,t,e){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Of(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ff(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ue={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(i.r=Ea(i.r),i.g=Ea(i.g),i.b=Ea(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Os:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ea(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bc=[.64,.33,.3,.6,.15,.06],Mc=[.2126,.7152,.0722],Sc=[.3127,.329],wc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[Ba]:{primaries:bc,whitePoint:Sc,transfer:Os,toXYZ:wc,fromXYZ:Ec,luminanceCoefficients:Mc,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:bc,whitePoint:Sc,transfer:xe,toXYZ:wc,fromXYZ:Ec,luminanceCoefficients:Mc,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var oa,Rl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{oa===void 0&&(oa=ss("canvas")),oa.width=t.width,oa.height=t.height;let n=oa.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=oa}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ss("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let a=n.getImageData(0,0,t.width,t.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=ni(r[s]/255)*255;return n.putImageData(a,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zf=0,os=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Oa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(fo(a[s].image)):r.push(fo(a[s]))}else r=fo(a);n.url=r}return e||(t.images[this.uuid]=n),n}};function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hf=0,sn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,a=Vi,r=Un,s=Gi,o=Pn,l=ii,h=i.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Oa(),this.name="",this.source=new os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qo:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qo:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=vu;sn.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,a=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,a){return this.x=t,this.y=e,this.z=n,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,a=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*a+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,a,r,l=t.elements,h=l[0],u=l[4],f=l[8],p=l[1],m=l[5],y=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(y-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(y+g)<.1&&Math.abs(h+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(h+1)/2,S=(m+1)/2,O=(d+1)/2,_=(u+p)/4,I=(f+x)/4,B=(y+g)/4;return A>S&&A>O?A<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(A),a=_/n,r=I/n):S>O?S<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(S),n=_/a,r=B/a):O<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(O),n=I/r,a=B/r),this.set(n,a,r,e),this}let T=Math.sqrt((g-y)*(g-y)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(T)<.001&&(T=1),this.x=(g-y)/T,this.y=(f-x)/T,this.z=(p-u)/T,this.w=Math.acos((h+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let a={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new os(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ls=class extends sn{constructor(t=null,e=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=fn,this.minFilter=fn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends sn{constructor(t=null,e=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=fn,this.minFilter=fn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(t=0,e=0,n=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=a}static slerpFlat(t,e,n,a,r,s,o){let l=n[a+0],h=n[a+1],u=n[a+2],f=n[a+3],p=r[s+0],m=r[s+1],y=r[s+2],x=r[s+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=y,t[e+3]=x;return}if(f!==x||l!==p||h!==m||u!==y){let g=1-o,d=l*p+h*m+u*y+f*x,T=d>=0?1:-1,A=1-d*d;if(A>Number.EPSILON){let O=Math.sqrt(A),_=Math.atan2(O,d*T);g=Math.sin(g*_)/O,o=Math.sin(o*_)/O}let S=o*T;if(l=l*g+p*S,h=h*g+m*S,u=u*g+y*S,f=f*g+x*S,g===1-o){let O=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=O,h*=O,u*=O,f*=O}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,a,r,s){let o=n[a],l=n[a+1],h=n[a+2],u=n[a+3],f=r[s],p=r[s+1],m=r[s+2],y=r[s+3];return t[e]=o*y+u*f+l*m-h*p,t[e+1]=l*y+u*p+h*f-o*m,t[e+2]=h*y+u*m+o*p-l*f,t[e+3]=u*y-o*f-l*p-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,a){return this._x=t,this._y=e,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,a=t._y,r=t._z,s=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(a/2),f=o(r/2),p=l(n/2),m=l(a/2),y=l(r/2);switch(s){case"XYZ":this._x=p*u*f+h*m*y,this._y=h*m*f-p*u*y,this._z=h*u*y+p*m*f,this._w=h*u*f-p*m*y;break;case"YXZ":this._x=p*u*f+h*m*y,this._y=h*m*f-p*u*y,this._z=h*u*y-p*m*f,this._w=h*u*f+p*m*y;break;case"ZXY":this._x=p*u*f-h*m*y,this._y=h*m*f+p*u*y,this._z=h*u*y+p*m*f,this._w=h*u*f-p*m*y;break;case"ZYX":this._x=p*u*f-h*m*y,this._y=h*m*f+p*u*y,this._z=h*u*y-p*m*f,this._w=h*u*f+p*m*y;break;case"YZX":this._x=p*u*f+h*m*y,this._y=h*m*f+p*u*y,this._z=h*u*y-p*m*f,this._w=h*u*f-p*m*y;break;case"XZY":this._x=p*u*f-h*m*y,this._y=h*m*f-p*u*y,this._z=h*u*y+p*m*f,this._w=h*u*f+p*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,a=Math.sin(n);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],a=e[4],r=e[8],s=e[1],o=e[5],l=e[9],h=e[2],u=e[6],f=e[10],p=n+o+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-h)*m,this._z=(s-a)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(a+s)/m,this._z=(r+h)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-h)/m,this._x=(a+s)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(s-a)/m,this._x=(r+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let a=Math.min(1,e/n);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,a=t._y,r=t._z,s=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+s*o+a*h-r*l,this._y=a*u+s*l+r*o-n*h,this._z=r*u+s*h+n*l-a*o,this._w=s*u-n*o-a*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,a=this._y,r=this._z,s=this._w,o=s*t._w+n*t._x+a*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=s,this._x=n,this._y=a,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*s+e*this._w,this._x=m*n+e*this._x,this._y=m*a+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,o),f=Math.sin((1-e)*u)/h,p=Math.sin(e*u)/h;return this._w=s*f+this._w*p,this._x=n*f+this._x*p,this._y=a*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(t),a*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,a=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*a,this.y=r[1]*e+r[4]*n+r[7]*a,this.z=r[2]*e+r[5]*n+r[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,a=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,a=this.z,r=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*n),u=2*(o*e-r*a),f=2*(r*n-s*e);return this.x=e+l*h+s*f-o*u,this.y=n+l*u+o*h-r*f,this.z=a+l*f+r*u-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,a=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*a,this.y=r[1]*e+r[5]*n+r[9]*a,this.z=r[2]*e+r[6]*n+r[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,a=t.y,r=t.z,s=e.x,o=e.y,l=e.z;return this.x=a*l-r*o,this.y=r*s-n*l,this.z=n*o-a*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,a=this.z-t.z;return e*e+n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let a=Math.sin(e)*t;return this.x=a*Math.sin(n),this.y=Math.cos(e)*t,this.z=a*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new N,Tc=new on,si=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,Tn):Tn.fromBufferAttribute(r,s),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}let a=t.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ja),Ir.subVectors(this.max,Ja),la.subVectors(t.a,Ja),ha.subVectors(t.b,Ja),ca.subVectors(t.c,Ja),mi.subVectors(ha,la),gi.subVectors(ca,ha),ki.subVectors(la,ca);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-ki.z,ki.y,mi.z,0,-mi.x,gi.z,0,-gi.x,ki.z,0,-ki.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-ki.y,ki.x,0];return!mo(e,la,ha,ca,Ir)||(e=[1,0,0,0,1,0,0,0,1],!mo(e,la,ha,ca,Ir))?!1:(kr.crossVectors(mi,gi),e=[kr.x,kr.y,kr.z],mo(e,la,ha,ca,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new N,new N,new N,new N,new N,new N,new N,new N],Tn=new N,Pr=new si,la=new N,ha=new N,ca=new N,mi=new N,gi=new N,ki=new N,Ja=new N,Ir=new N,kr=new N,Li=new N;function mo(i,t,e,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){Li.fromArray(i,r);let o=a.x*Math.abs(Li.x)+a.y*Math.abs(Li.y)+a.z*Math.abs(Li.z),l=t.dot(Li),h=e.dot(Li),u=n.dot(Li);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Vf=new si,Za=new N,go=new N,Ki=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vf.setFromPoints(t).getCenter(n);let a=0;for(let r=0,s=t.length;r<s;r++)a=Math.max(a,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Za.subVectors(t,this.center);let e=Za.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),a=(n-this.radius)*.5;this.center.addScaledVector(Za,a/n),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Za.copy(t.center).add(go)),this.expandByPoint(Za.copy(t.center).sub(go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new N,yo=new N,Lr=new N,yi=new N,_o=new N,Nr=new N,vo=new N,ka=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,a){yo.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(yo);let r=t.distanceTo(e)*.5,s=-this.direction.dot(Lr),o=yi.dot(this.direction),l=-yi.dot(Lr),h=yi.lengthSq(),u=Math.abs(1-s*s),f,p,m,y;if(u>0)if(f=s*l-o,p=s*o-l,y=r*u,f>=0)if(p>=-y)if(p<=y){let x=1/u;f*=x,p*=x,m=f*(f+s*p+2*o)+p*(s*f+p+2*l)+h}else p=r,f=Math.max(0,-(s*p+o)),m=-f*f+p*(p+2*l)+h;else p=-r,f=Math.max(0,-(s*p+o)),m=-f*f+p*(p+2*l)+h;else p<=-y?(f=Math.max(0,-(-s*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+h):p<=y?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+h):(f=Math.max(0,-(s*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+h);else p=s>0?-r:r,f=Math.max(0,-(s*p+o)),m=-f*f+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(yo).addScaledVector(Lr,p),m}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),a=$n.dot($n)-n*n,r=t.radius*t.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,a,r,s,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,a=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,a=(t.min.x-p.x)*h),u>=0?(r=(t.min.y-p.y)*u,s=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,s=(t.min.y-p.y)*u),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,a,r){_o.subVectors(e,t),Nr.subVectors(n,t),vo.crossVectors(_o,Nr);let s=this.direction.dot(vo),o;if(s>0){if(a)return null;o=1}else if(s<0)o=-1,s=-s;else return null;yi.subVectors(this.origin,t);let l=o*this.direction.dot(Nr.crossVectors(yi,Nr));if(l<0)return null;let h=o*this.direction.dot(_o.cross(yi));if(h<0||l+h>s)return null;let u=-o*yi.dot(vo);return u<0?null:this.at(u/s,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class i{constructor(t,e,n,a,r,s,o,l,h,u,f,p,m,y,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,a,r,s,o,l,h,u,f,p,m,y,x,g)}set(t,e,n,a,r,s,o,l,h,u,f,p,m,y,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=a,d[1]=r,d[5]=s,d[9]=o,d[13]=l,d[2]=h,d[6]=u,d[10]=f,d[14]=p,d[3]=m,d[7]=y,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,a=1/ua.setFromMatrixColumn(t,0).length(),r=1/ua.setFromMatrixColumn(t,1).length(),s=1/ua.setFromMatrixColumn(t,2).length();return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,a=t.y,r=t.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(a),h=Math.sin(a),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=s*u,m=s*f,y=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=h,e[1]=m+y*h,e[5]=p-x*h,e[9]=-o*l,e[2]=x-p*h,e[6]=y+m*h,e[10]=s*l}else if(t.order==="YXZ"){let p=l*u,m=l*f,y=h*u,x=h*f;e[0]=p+x*o,e[4]=y*o-m,e[8]=s*h,e[1]=s*f,e[5]=s*u,e[9]=-o,e[2]=m*o-y,e[6]=x+p*o,e[10]=s*l}else if(t.order==="ZXY"){let p=l*u,m=l*f,y=h*u,x=h*f;e[0]=p-x*o,e[4]=-s*f,e[8]=y+m*o,e[1]=m+y*o,e[5]=s*u,e[9]=x-p*o,e[2]=-s*h,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){let p=s*u,m=s*f,y=o*u,x=o*f;e[0]=l*u,e[4]=y*h-m,e[8]=p*h+x,e[1]=l*f,e[5]=x*h+p,e[9]=m*h-y,e[2]=-h,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){let p=s*l,m=s*h,y=o*l,x=o*h;e[0]=l*u,e[4]=x-p*f,e[8]=y*f+m,e[1]=f,e[5]=s*u,e[9]=-o*u,e[2]=-h*u,e[6]=m*f+y,e[10]=p-x*f}else if(t.order==="XZY"){let p=s*l,m=s*h,y=o*l,x=o*h;e[0]=l*u,e[4]=-f,e[8]=h*u,e[1]=p*f+x,e[5]=s*u,e[9]=m*f-y,e[2]=y*f-m,e[6]=o*u,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gf,t,Wf)}lookAt(t,e,n){let a=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),_i.crossVectors(n,un),_i.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),_i.crossVectors(n,un)),_i.normalize(),Dr.crossVectors(un,_i),a[0]=_i.x,a[4]=Dr.x,a[8]=un.x,a[1]=_i.y,a[5]=Dr.y,a[9]=un.y,a[2]=_i.z,a[6]=Dr.z,a[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,a=e.elements,r=this.elements,s=n[0],o=n[4],l=n[8],h=n[12],u=n[1],f=n[5],p=n[9],m=n[13],y=n[2],x=n[6],g=n[10],d=n[14],T=n[3],A=n[7],S=n[11],O=n[15],_=a[0],I=a[4],B=a[8],E=a[12],b=a[1],D=a[5],Y=a[9],j=a[13],tt=a[2],st=a[6],et=a[10],ft=a[14],$=a[3],xt=a[7],wt=a[11],q=a[15];return r[0]=s*_+o*b+l*tt+h*$,r[4]=s*I+o*D+l*st+h*xt,r[8]=s*B+o*Y+l*et+h*wt,r[12]=s*E+o*j+l*ft+h*q,r[1]=u*_+f*b+p*tt+m*$,r[5]=u*I+f*D+p*st+m*xt,r[9]=u*B+f*Y+p*et+m*wt,r[13]=u*E+f*j+p*ft+m*q,r[2]=y*_+x*b+g*tt+d*$,r[6]=y*I+x*D+g*st+d*xt,r[10]=y*B+x*Y+g*et+d*wt,r[14]=y*E+x*j+g*ft+d*q,r[3]=T*_+A*b+S*tt+O*$,r[7]=T*I+A*D+S*st+O*xt,r[11]=T*B+A*Y+S*et+O*wt,r[15]=T*E+A*j+S*ft+O*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],a=t[8],r=t[12],s=t[1],o=t[5],l=t[9],h=t[13],u=t[2],f=t[6],p=t[10],m=t[14],y=t[3],x=t[7],g=t[11],d=t[15];return y*(+r*l*f-a*h*f-r*o*p+n*h*p+a*o*m-n*l*m)+x*(+e*l*m-e*h*p+r*s*p-a*s*m+a*h*u-r*l*u)+g*(+e*h*f-e*o*m-r*s*f+n*s*m+r*o*u-n*h*u)+d*(-a*o*u-e*l*f+e*o*p+a*s*f-n*s*p+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=t[9],p=t[10],m=t[11],y=t[12],x=t[13],g=t[14],d=t[15],T=f*g*h-x*p*h+x*l*m-o*g*m-f*l*d+o*p*d,A=y*p*h-u*g*h-y*l*m+s*g*m+u*l*d-s*p*d,S=u*x*h-y*f*h+y*o*m-s*x*m-u*o*d+s*f*d,O=y*f*l-u*x*l-y*o*p+s*x*p+u*o*g-s*f*g,_=e*T+n*A+a*S+r*O;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/_;return t[0]=T*I,t[1]=(x*p*r-f*g*r-x*a*m+n*g*m+f*a*d-n*p*d)*I,t[2]=(o*g*r-x*l*r+x*a*h-n*g*h-o*a*d+n*l*d)*I,t[3]=(f*l*r-o*p*r-f*a*h+n*p*h+o*a*m-n*l*m)*I,t[4]=A*I,t[5]=(u*g*r-y*p*r+y*a*m-e*g*m-u*a*d+e*p*d)*I,t[6]=(y*l*r-s*g*r-y*a*h+e*g*h+s*a*d-e*l*d)*I,t[7]=(s*p*r-u*l*r+u*a*h-e*p*h-s*a*m+e*l*m)*I,t[8]=S*I,t[9]=(y*f*r-u*x*r-y*n*m+e*x*m+u*n*d-e*f*d)*I,t[10]=(s*x*r-y*o*r+y*n*h-e*x*h-s*n*d+e*o*d)*I,t[11]=(u*o*r-s*f*r-u*n*h+e*f*h+s*n*m-e*o*m)*I,t[12]=O*I,t[13]=(u*x*a-y*f*a+y*n*p-e*x*p-u*n*g+e*f*g)*I,t[14]=(y*o*a-s*x*a-y*n*l+e*x*l+s*n*g-e*o*g)*I,t[15]=(s*f*a-u*o*a+u*n*l-e*f*l-s*n*p+e*o*p)*I,this}scale(t){let e=this.elements,n=t.x,a=t.y,r=t.z;return e[0]*=n,e[4]*=a,e[8]*=r,e[1]*=n,e[5]*=a,e[9]*=r,e[2]*=n,e[6]*=a,e[10]*=r,e[3]*=n,e[7]*=a,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,a))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),a=Math.sin(e),r=1-n,s=t.x,o=t.y,l=t.z,h=r*s,u=r*o;return this.set(h*s+n,h*o-a*l,h*l+a*o,0,h*o+a*l,u*o+n,u*l-a*s,0,h*l-a*o,u*l+a*s,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,a,r,s){return this.set(1,n,r,0,t,1,s,0,e,a,1,0,0,0,0,1),this}compose(t,e,n){let a=this.elements,r=e._x,s=e._y,o=e._z,l=e._w,h=r+r,u=s+s,f=o+o,p=r*h,m=r*u,y=r*f,x=s*u,g=s*f,d=o*f,T=l*h,A=l*u,S=l*f,O=n.x,_=n.y,I=n.z;return a[0]=(1-(x+d))*O,a[1]=(m+S)*O,a[2]=(y-A)*O,a[3]=0,a[4]=(m-S)*_,a[5]=(1-(p+d))*_,a[6]=(g+T)*_,a[7]=0,a[8]=(y+A)*I,a[9]=(g-T)*I,a[10]=(1-(p+x))*I,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,n){let a=this.elements,r=ua.set(a[0],a[1],a[2]).length(),s=ua.set(a[4],a[5],a[6]).length(),o=ua.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),t.x=a[12],t.y=a[13],t.z=a[14],An.copy(this);let h=1/r,u=1/s,f=1/o;return An.elements[0]*=h,An.elements[1]*=h,An.elements[2]*=h,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=f,An.elements[9]*=f,An.elements[10]*=f,e.setFromRotationMatrix(An),n.x=r,n.y=s,n.z=o,this}makePerspective(t,e,n,a,r,s,o=ei){let l=this.elements,h=2*r/(e-t),u=2*r/(n-a),f=(e+t)/(e-t),p=(n+a)/(n-a),m,y;if(o===ei)m=-(s+r)/(s-r),y=-2*s*r/(s-r);else if(o===rs)m=-s/(s-r),y=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,a,r,s,o=ei){let l=this.elements,h=1/(e-t),u=1/(n-a),f=1/(s-r),p=(e+t)*h,m=(n+a)*u,y,x;if(o===ei)y=(s+r)*f,x=-2*f;else if(o===rs)y=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let a=0;a<16;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ua=new N,An=new _e,Gf=new N(0,0,0),Wf=new N(1,1,1),_i=new N,Dr=new N,un=new N,Ac=new _e,Rc=new on,On=class i{constructor(t=0,e=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,a=this._order){return this._x=t,this._y=e,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let a=t.elements,r=a[0],s=a[4],o=a[8],l=a[1],h=a[5],u=a[9],f=a[2],p=a[6],m=a[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ce(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kf=0,Cc=new N,da=new on,Jn=new _e,Ur=new N,Qa=new N,Xf=new N,jf=new on,Pc=new N(1,0,0),Ic=new N(0,1,0),kc=new N(0,0,1),Lc={type:"added"},Yf={type:"removed"},fa={type:"childadded",child:null},xo={type:"childremoved",child:null},Je=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new On,n=new on,a=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new _e},normalMatrix:{value:new Zt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return da.setFromAxisAngle(t,e),this.quaternion.multiply(da),this}rotateOnWorldAxis(t,e){return da.setFromAxisAngle(t,e),this.quaternion.premultiply(da),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(kc,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let a=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Qa,Ur,this.up):Jn.lookAt(Ur,Qa,this.up),this.quaternion.setFromRotationMatrix(Jn),a&&(Jn.extractRotation(a.matrixWorld),da.setFromRotationMatrix(Jn),this.quaternion.premultiply(da.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lc),fa.child=t,this.dispatchEvent(fa),fa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yf),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lc),fa.child=t,this.dispatchEvent(fa),fa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,a=this.children.length;n<a;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,Xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));a.material=o}else a.material=r(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(t.animations,l))}}if(e){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),u=s(t.images),f=s(t.shapes),p=s(t.skeletons),m=s(t.animations),y=s(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=a,n;function s(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let a=t.children[n];this.add(a.clone())}return this}};Je.DEFAULT_UP=new N(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new N,Zn=new N,bo=new N,Qn=new N,pa=new N,ma=new N,Nc=new N,Mo=new N,So=new N,wo=new N,Eo=new Te,To=new Te,Ao=new Te,zi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,a){a.subVectors(n,e),Rn.subVectors(t,e),a.cross(Rn);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(t,e,n,a,r){Rn.subVectors(a,e),Zn.subVectors(n,e),bo.subVectors(t,e);let s=Rn.dot(Rn),o=Rn.dot(Zn),l=Rn.dot(bo),h=Zn.dot(Zn),u=Zn.dot(bo),f=s*h-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(h*l-o*u)*p,y=(s*u-o*l)*p;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,a){return this.getBarycoord(t,e,n,a,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,a,r,s,o,l){return this.getBarycoord(t,e,n,a,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(s,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(t,e,n,a,r,s){return Eo.setScalar(0),To.setScalar(0),Ao.setScalar(0),Eo.fromBufferAttribute(t,e),To.fromBufferAttribute(t,n),Ao.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Eo,r.x),s.addScaledVector(To,r.y),s.addScaledVector(Ao,r.z),s}static isFrontFacing(t,e,n,a){return Rn.subVectors(n,e),Zn.subVectors(t,e),Rn.cross(Zn).dot(a)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,a){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,n,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,a,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,a,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,a=this.b,r=this.c,s,o;pa.subVectors(a,n),ma.subVectors(r,n),Mo.subVectors(t,n);let l=pa.dot(Mo),h=ma.dot(Mo);if(l<=0&&h<=0)return e.copy(n);So.subVectors(t,a);let u=pa.dot(So),f=ma.dot(So);if(u>=0&&f<=u)return e.copy(a);let p=l*f-u*h;if(p<=0&&l>=0&&u<=0)return s=l/(l-u),e.copy(n).addScaledVector(pa,s);wo.subVectors(t,r);let m=pa.dot(wo),y=ma.dot(wo);if(y>=0&&m<=y)return e.copy(r);let x=m*h-l*y;if(x<=0&&h>=0&&y<=0)return o=h/(h-y),e.copy(n).addScaledVector(ma,o);let g=u*y-m*f;if(g<=0&&f-u>=0&&m-y>=0)return Nc.subVectors(r,a),o=(f-u)/(f-u+(m-y)),e.copy(a).addScaledVector(Nc,o);let d=1/(g+x+p);return s=x*d,o=p*d,e.copy(n).addScaledVector(pa,s).addScaledVector(ma,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Br={h:0,s:0,l:0};function Ro(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,a=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,a),this}setHSL(t,e,n,a=ue.workingColorSpace){if(t=xh(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,s=2*n-r;this.r=Ro(s,r,t+1/3),this.g=Ro(s,r,t),this.b=Ro(s,r,t-1/3)}return ue.toWorkingColorSpace(this,a),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Nu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Ea(t.r),this.g=Ea(t.g),this.b=Ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ue.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Ce(Ve.r*255,0,255))*65536+Math.round(Ce(Ve.g*255,0,255))*256+Math.round(Ce(Ve.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(Ve.copy(this),e);let n=Ve.r,a=Ve.g,r=Ve.b,s=Math.max(n,a,r),o=Math.min(n,a,r),l,h,u=(o+s)/2;if(o===s)l=0,h=0;else{let f=s-o;switch(h=u<=.5?f/(s+o):f/(2-s-o),s){case n:l=(a-r)/f+(a<r?6:0);break;case a:l=(r-n)/f+2;break;case r:l=(n-a)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=an){ue.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,a=Ve.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Br);let n=sr(vi.h,Br.h,e),a=sr(vi.s,Br.s,e),r=sr(vi.l,Br.l,e);return this.setHSL(n,a,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,a=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*a,this.g=r[1]*e+r[4]*n+r[7]*a,this.b=r[2]*e+r[5]*n+r[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new ae;ae.NAMES=Nu;var qf=0,Xi=class extends ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Oa(),this.name="",this.blending=Sa,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Go,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sa&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Aa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(e){let r=a(t.textures),s=a(t.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let a=e.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ji=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new N,Or=new mt,Ge=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[t+a]=e.array[n+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ba(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ba(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ba(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ba(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ba(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,a){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),a=Ye(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this}setXYZW(t,e,n,a,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),a=Ye(a,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yc&&(t.usage=this.usage),t}};var hs=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cs=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},$f=0,xn=new _e,Co=new Je,ga=new N,dn=new si,tr=new si,De=new N,Be=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lu(t)?cs:hs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Co.lookAt(t),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let a=0,r=t.length;a<r;a++){let s=t[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,a=e.count;n<a;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,a=e.length;n<a;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){let o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(dn.min,tr.min),dn.expandByPoint(De),De.addVectors(dn.max,tr.max),dn.expandByPoint(De)):(dn.expandByPoint(tr.min),dn.expandByPoint(tr.max))}dn.getCenter(n);let a=0;for(let r=0,s=t.count;r<s;r++)De.fromBufferAttribute(t,r),a=Math.max(a,n.distanceToSquared(De));if(e)for(let r=0,s=e.length;r<s;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)De.fromBufferAttribute(o,h),l&&(ga.fromBufferAttribute(t,h),De.add(ga)),a=Math.max(a,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,a=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<n.count;B++)o[B]=new N,l[B]=new N;let h=new N,u=new N,f=new N,p=new mt,m=new mt,y=new mt,x=new N,g=new N;function d(B,E,b){h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,b),p.fromBufferAttribute(r,B),m.fromBufferAttribute(r,E),y.fromBufferAttribute(r,b),u.sub(h),f.sub(h),m.sub(p),y.sub(p);let D=1/(m.x*y.y-y.x*m.y);isFinite(D)&&(x.copy(u).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(D),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(D),o[B].add(x),o[E].add(x),o[b].add(x),l[B].add(g),l[E].add(g),l[b].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let B=0,E=T.length;B<E;++B){let b=T[B],D=b.start,Y=b.count;for(let j=D,tt=D+Y;j<tt;j+=3)d(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let A=new N,S=new N,O=new N,_=new N;function I(B){O.fromBufferAttribute(a,B),_.copy(O);let E=o[B];A.copy(E),A.sub(O.multiplyScalar(O.dot(E))).normalize(),S.crossVectors(_,E);let D=S.dot(l[B])<0?-1:1;s.setXYZW(B,A.x,A.y,A.z,D)}for(let B=0,E=T.length;B<E;++B){let b=T[B],D=b.start,Y=b.count;for(let j=D,tt=D+Y;j<tt;j+=3)I(t.getX(j+0)),I(t.getX(j+1)),I(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let a=new N,r=new N,s=new N,o=new N,l=new N,h=new N,u=new N,f=new N;if(t)for(let p=0,m=t.count;p<m;p+=3){let y=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);a.fromBufferAttribute(e,y),r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),u.subVectors(s,r),f.subVectors(a,r),u.cross(f),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),o.add(u),l.add(u),h.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,m=e.count;p<m;p+=3)a.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),s.fromBufferAttribute(e,p+2),u.subVectors(s,r),f.subVectors(a,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,f=o.normalized,p=new h.constructor(l.length*u),m=0,y=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let d=0;d<u;d++)p[y++]=h[m++]}return new Ge(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let p=h[u],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,p=h.length;f<p;f++){let m=h[f];u.push(m.toJSON(t.data))}u.length>0&&(a[l]=u,r=!0)}r&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let a=t.attributes;for(let h in a){let u=a[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,u=s.length;h<u;h++){let f=s[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dc=new _e,Ni=new ka,Fr=new Ki,Uc=new N,zr=new N,Hr=new N,Vr=new N,Po=new N,Gr=new N,Bc=new N,Wr=new N,Pe=class extends Je{constructor(t=new Be,e=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(r&&o){Gr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],f=r[l];u!==0&&(Po.fromBufferAttribute(f,t),s?Gr.addScaledVector(Po,u):Gr.addScaledVector(Po.sub(e),u))}e.add(Gr)}return e}raycast(t,e){let n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(Fr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Fr,Uc)===null||Ni.origin.distanceToSquared(Uc)>(t.far-t.near)**2))&&(Dc.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(Dc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(s))for(let y=0,x=p.length;y<x;y++){let g=p[y],d=s[g.materialIndex],T=Math.max(g.start,m.start),A=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let S=T,O=A;S<O;S+=3){let _=o.getX(S),I=o.getX(S+1),B=o.getX(S+2);a=Kr(this,d,t,n,h,u,f,_,I,B),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=g.materialIndex,e.push(a))}}else{let y=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let g=y,d=x;g<d;g+=3){let T=o.getX(g),A=o.getX(g+1),S=o.getX(g+2);a=Kr(this,s,t,n,h,u,f,T,A,S),a&&(a.faceIndex=Math.floor(g/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let y=0,x=p.length;y<x;y++){let g=p[y],d=s[g.materialIndex],T=Math.max(g.start,m.start),A=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let S=T,O=A;S<O;S+=3){let _=S,I=S+1,B=S+2;a=Kr(this,d,t,n,h,u,f,_,I,B),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=g.materialIndex,e.push(a))}}else{let y=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=y,d=x;g<d;g+=3){let T=g,A=g+1,S=g+2;a=Kr(this,s,t,n,h,u,f,T,A,S),a&&(a.faceIndex=Math.floor(g/3),e.push(a))}}}};function Jf(i,t,e,n,a,r,s,o){let l;if(t.side===rn?l=n.intersectTriangle(s,r,a,!0,o):l=n.intersectTriangle(a,r,s,t.side===Ei,o),l===null)return null;Wr.copy(o),Wr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Wr);return h<e.near||h>e.far?null:{distance:h,point:Wr.clone(),object:i}}function Kr(i,t,e,n,a,r,s,o,l,h){i.getVertexPosition(o,zr),i.getVertexPosition(l,Hr),i.getVertexPosition(h,Vr);let u=Jf(i,t,e,n,zr,Hr,Vr,Bc);if(u){let f=new N;zi.getBarycoord(Bc,zr,Hr,Vr,f),a&&(u.uv=zi.getInterpolatedAttribute(a,o,l,h,f,new mt)),r&&(u.uv1=zi.getInterpolatedAttribute(r,o,l,h,f,new mt)),s&&(u.normal=zi.getInterpolatedAttribute(s,o,l,h,f,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new N,materialIndex:0};zi.getNormal(zr,Hr,Vr,p.normal),u.face=p,u.barycoord=f}return u}var Yi=class i extends Be{constructor(t=1,e=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],h=[],u=[],f=[],p=0,m=0;y("z","y","x",-1,-1,n,e,t,s,r,0),y("z","y","x",1,-1,n,e,-t,s,r,1),y("x","z","y",1,1,t,n,e,a,s,2),y("x","z","y",1,-1,t,n,-e,a,s,3),y("x","y","z",1,-1,t,e,n,a,r,4),y("x","y","z",-1,-1,t,e,-n,a,r,5),this.setIndex(l),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2));function y(x,g,d,T,A,S,O,_,I,B,E){let b=S/I,D=O/B,Y=S/2,j=O/2,tt=_/2,st=I+1,et=B+1,ft=0,$=0,xt=new N;for(let wt=0;wt<et;wt++){let q=wt*D-j;for(let Nt=0;Nt<st;Nt++){let $t=Nt*b-Y;xt[x]=$t*T,xt[g]=q*A,xt[d]=tt,h.push(xt.x,xt.y,xt.z),xt[x]=0,xt[g]=0,xt[d]=_>0?1:-1,u.push(xt.x,xt.y,xt.z),f.push(Nt/I),f.push(1-wt/B),ft+=1}}for(let wt=0;wt<B;wt++)for(let q=0;q<I;q++){let Nt=p+q+st*wt,$t=p+q+st*(wt+1),Z=p+(q+1)+st*(wt+1),ct=p+(q+1)+st*wt;l.push(Nt,$t,ct),l.push($t,Z,ct),$+=6}o.addGroup(m,$,E),m+=$,p+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function La(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let a=i[e][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=a.clone():Array.isArray(a)?t[e][n]=a.slice():t[e][n]=a}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=La(i[e]);for(let a in n)t[a]=n[a]}return t}function Zf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Qf={clone:La,merge:qe},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=La(t.uniforms),this.uniformsGroups=Zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?e.uniforms[a]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[a]={type:"m4",value:s.toArray()}:e.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},us=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new N,Oc=new mt,Fc=new mt,$e=class extends us{constructor(t=50,e=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Oc,Fc),e.subVectors(Fc,Oc)}setViewOffset(t,e,n,a,r,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rr*.5*this.fov)/this.zoom,n=2*e,a=this.aspect*n,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,h=s.fullHeight;r+=s.offsetX*a/l,e-=s.offsetY*n/h,a*=s.width/l,n*=s.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ya=-90,_a=1,Il=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new $e(ya,_a,t,e);a.layers=this.layers,this.add(a);let r=new $e(ya,_a,t,e);r.layers=this.layers,this.add(r);let s=new $e(ya,_a,t,e);s.layers=this.layers,this.add(s);let o=new $e(ya,_a,t,e);o.layers=this.layers,this.add(o);let l=new $e(ya,_a,t,e);l.layers=this.layers,this.add(l);let h=new $e(ya,_a,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,a,r,s,o,l]=e;for(let h of e)this.remove(h);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,h,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,a),t.render(e,r),t.setRenderTarget(n,1,a),t.render(e,s),t.setRenderTarget(n,2,a),t.render(e,o),t.setRenderTarget(n,3,a),t.render(e,l),t.setRenderTarget(n,4,a),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,a),t.render(e,u),t.setRenderTarget(f,p,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},ds=class extends sn{constructor(t,e,n,a,r,s,o,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Ra,super(t,e,n,a,r,s,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kl=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},a=[n,n,n,n,n,n];this.texture=new ds(a,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Yi(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:La(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Si});r.uniforms.tEquirect.value=e;let s=new Pe(a,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Un),new Il(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,n,a){let r=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,n,a);t.setRenderTarget(r)}},Io=new N,np=new N,ip=new Zt,Cn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,a){return this.normal.set(t,e,n),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let a=Io.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Io),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ip.getNormalMatrix(t),a=this.coplanarPoint(Io).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new Ki,Xr=new N,fr=class{constructor(t=new Cn,e=new Cn,n=new Cn,a=new Cn,r=new Cn,s=new Cn){this.planes=[t,e,n,a,r,s]}set(t,e,n,a,r,s){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,a=t.elements,r=a[0],s=a[1],o=a[2],l=a[3],h=a[4],u=a[5],f=a[6],p=a[7],m=a[8],y=a[9],x=a[10],g=a[11],d=a[12],T=a[13],A=a[14],S=a[15];if(n[0].setComponents(l-r,p-h,g-m,S-d).normalize(),n[1].setComponents(l+r,p+h,g+m,S+d).normalize(),n[2].setComponents(l+s,p+u,g+y,S+T).normalize(),n[3].setComponents(l-s,p-u,g-y,S-T).normalize(),n[4].setComponents(l-o,p-f,g-x,S-A).normalize(),e===ei)n[5].setComponents(l+o,p+f,g+x,S+A).normalize();else if(e===rs)n[5].setComponents(o,f,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){let e=this.planes,n=t.center,a=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let a=e[n];if(Xr.x=a.normal.x>0?t.max.x:t.min.x,Xr.y=a.normal.y>0?t.max.y:t.min.y,Xr.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uu(){let i=null,t=!1,e=null,n=null;function a(r,s){e(r,s),n=i.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(a),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ap(i){let t=new WeakMap;function e(o,l){let h=o.array,u=o.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,u),o.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,u);else{f.sort((m,y)=>m.start-y.start);let p=0;for(let m=1;m<f.length;m++){let y=f[p],x=f[m];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++p,f[p]=x)}f.length=p+1;for(let m=0,y=f.length;m<y;m++){let x=f[m];i.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:a,remove:r,update:s}}var qi=class i extends Be{constructor(t=1,e=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:a};let r=t/2,s=e/2,o=Math.floor(n),l=Math.floor(a),h=o+1,u=l+1,f=t/o,p=e/l,m=[],y=[],x=[],g=[];for(let d=0;d<u;d++){let T=d*p-s;for(let A=0;A<h;A++){let S=A*f-r;y.push(S,-T,0),x.push(0,0,1),g.push(A/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<o;T++){let A=T+h*d,S=T+h*(d+1),O=T+1+h*(d+1),_=T+1+h*d;m.push(A,S,_),m.push(S,O,_)}this.setIndex(m),this.setAttribute("position",new pe(y,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,am=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:rp,alphahash_pars_fragment:sp,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:hp,alphatest_pars_fragment:cp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:yp,iridescence_fragment:_p,bumpmap_pars_fragment:vp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:Sp,color_fragment:wp,color_pars_fragment:Ep,color_pars_vertex:Tp,color_vertex:Ap,common:Rp,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Ip,displacementmap_vertex:kp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Np,colorspace_fragment:Dp,colorspace_pars_fragment:Up,envmap_fragment:Bp,envmap_common_pars_fragment:Op,envmap_pars_fragment:Fp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Jp,envmap_vertex:Hp,fog_vertex:Vp,fog_pars_vertex:Gp,fog_fragment:Wp,fog_pars_fragment:Kp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:jp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:qp,lights_pars_begin:$p,lights_toon_fragment:Zp,lights_toon_pars_fragment:Qp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:am,lights_fragment_maps:rm,lights_fragment_end:sm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:cm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:ym,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:xm,morphtarget_vertex:bm,normal_fragment_begin:Mm,normal_fragment_maps:Sm,normal_pars_fragment:wm,normal_pars_vertex:Em,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Im,opaque_fragment:km,packing:Lm,premultiplied_alpha_fragment:Nm,project_vertex:Dm,dithering_fragment:Um,dithering_pars_fragment:Bm,roughnessmap_fragment:Om,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Vm,shadowmask_pars_fragment:Gm,skinbase_vertex:Wm,skinning_pars_vertex:Km,skinning_vertex:Xm,skinnormal_vertex:jm,specularmap_fragment:Ym,specularmap_pars_fragment:qm,tonemapping_fragment:$m,tonemapping_pars_fragment:Jm,transmission_fragment:Zm,transmission_pars_fragment:Qm,uv_pars_fragment:tg,uv_pars_vertex:eg,uv_vertex:ng,worldpos_vertex:ig,background_vert:ag,background_frag:rg,backgroundCube_vert:sg,backgroundCube_frag:og,cube_vert:lg,cube_frag:hg,depth_vert:cg,depth_frag:ug,distanceRGBA_vert:dg,distanceRGBA_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:yg,meshbasic_vert:_g,meshbasic_frag:vg,meshlambert_vert:xg,meshlambert_frag:bg,meshmatcap_vert:Mg,meshmatcap_frag:Sg,meshnormal_vert:wg,meshnormal_frag:Eg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Pg,meshtoon_frag:Ig,points_vert:kg,points_frag:Lg,shadow_vert:Ng,shadow_frag:Dg,sprite_vert:Ug,sprite_frag:Bg},vt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Dn={basic:{uniforms:qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:qe([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:qe([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:qe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:qe([vt.points,vt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:qe([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:qe([vt.common,vt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:qe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:qe([vt.sprite,vt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:qe([vt.common,vt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:qe([vt.lights,vt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Dn.physical={uniforms:qe([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var jr={r:0,b:0,g:0},Ui=new On,Og=new _e;function Fg(i,t,e,n,a,r,s){let o=new ae(0),l=r===!0?0:1,h,u,f=null,p=0,m=null;function y(T){let A=T.isScene===!0?T.background:null;return A&&A.isTexture&&(A=(T.backgroundBlurriness>0?e:t).get(A)),A}function x(T){let A=!1,S=y(T);S===null?d(o,l):S&&S.isColor&&(d(S,1),A=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,s):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,A){let S=y(A);S&&(S.isCubeTexture||S.mapping===Bs)?(u===void 0&&(u=new Pe(new Yi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:La(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,_,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),Ui.copy(A.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Ui)),u.material.toneMapped=ue.getTransfer(S.colorSpace)!==xe,(f!==S||p!==S.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=S,p=S.version,m=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Pe(new qi(2,2),new Fn({name:"BackgroundMaterial",uniforms:La(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=ue.getTransfer(S.colorSpace)!==xe,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||p!==S.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=S,p=S.version,m=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function d(T,A){T.getRGB(jr,Du(i)),n.buffers.color.setClear(jr.r,jr.g,jr.b,A,s)}return{getClearColor:function(){return o},setClearColor:function(T,A=1){o.set(T),l=A,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,d(o,l)},render:x,addToRenderList:g}}function zg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=p(null),r=a,s=!1;function o(b,D,Y,j,tt){let st=!1,et=f(j,Y,D);r!==et&&(r=et,h(r.object)),st=m(b,j,Y,tt),st&&y(b,j,Y,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(st||s)&&(s=!1,S(b,D,Y,j),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function h(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function f(b,D,Y){let j=Y.wireframe===!0,tt=n[b.id];tt===void 0&&(tt={},n[b.id]=tt);let st=tt[D.id];st===void 0&&(st={},tt[D.id]=st);let et=st[j];return et===void 0&&(et=p(l()),st[j]=et),et}function p(b){let D=[],Y=[],j=[];for(let tt=0;tt<e;tt++)D[tt]=0,Y[tt]=0,j[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:j,object:b,attributes:{},index:null}}function m(b,D,Y,j){let tt=r.attributes,st=D.attributes,et=0,ft=Y.getAttributes();for(let $ in ft)if(ft[$].location>=0){let wt=tt[$],q=st[$];if(q===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),wt===void 0||wt.attribute!==q||q&&wt.data!==q.data)return!0;et++}return r.attributesNum!==et||r.index!==j}function y(b,D,Y,j){let tt={},st=D.attributes,et=0,ft=Y.getAttributes();for(let $ in ft)if(ft[$].location>=0){let wt=st[$];wt===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor));let q={};q.attribute=wt,wt&&wt.data&&(q.data=wt.data),tt[$]=q,et++}r.attributes=tt,r.attributesNum=et,r.index=j}function x(){let b=r.newAttributes;for(let D=0,Y=b.length;D<Y;D++)b[D]=0}function g(b){d(b,0)}function d(b,D){let Y=r.newAttributes,j=r.enabledAttributes,tt=r.attributeDivisors;Y[b]=1,j[b]===0&&(i.enableVertexAttribArray(b),j[b]=1),tt[b]!==D&&(i.vertexAttribDivisor(b,D),tt[b]=D)}function T(){let b=r.newAttributes,D=r.enabledAttributes;for(let Y=0,j=D.length;Y<j;Y++)D[Y]!==b[Y]&&(i.disableVertexAttribArray(Y),D[Y]=0)}function A(b,D,Y,j,tt,st,et){et===!0?i.vertexAttribIPointer(b,D,Y,tt,st):i.vertexAttribPointer(b,D,Y,j,tt,st)}function S(b,D,Y,j){x();let tt=j.attributes,st=Y.getAttributes(),et=D.defaultAttributeValues;for(let ft in st){let $=st[ft];if($.location>=0){let xt=tt[ft];if(xt===void 0&&(ft==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),ft==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),xt!==void 0){let wt=xt.normalized,q=xt.itemSize,Nt=t.get(xt);if(Nt===void 0)continue;let $t=Nt.buffer,Z=Nt.type,ct=Nt.bytesPerElement,Mt=Z===i.INT||Z===i.UNSIGNED_INT||xt.gpuType===fh;if(xt.isInterleavedBufferAttribute){let gt=xt.data,Bt=gt.stride,Ot=xt.offset;if(gt.isInstancedInterleavedBuffer){for(let jt=0;jt<$.locationSize;jt++)d($.location+jt,gt.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let jt=0;jt<$.locationSize;jt++)g($.location+jt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let jt=0;jt<$.locationSize;jt++)A($.location+jt,q/$.locationSize,Z,wt,Bt*ct,(Ot+q/$.locationSize*jt)*ct,Mt)}else{if(xt.isInstancedBufferAttribute){for(let gt=0;gt<$.locationSize;gt++)d($.location+gt,xt.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let gt=0;gt<$.locationSize;gt++)g($.location+gt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let gt=0;gt<$.locationSize;gt++)A($.location+gt,q/$.locationSize,Z,wt,q*ct,q/$.locationSize*gt*ct,Mt)}}else if(et!==void 0){let wt=et[ft];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv($.location,wt);break;case 3:i.vertexAttrib3fv($.location,wt);break;case 4:i.vertexAttrib4fv($.location,wt);break;default:i.vertexAttrib1fv($.location,wt)}}}}T()}function O(){B();for(let b in n){let D=n[b];for(let Y in D){let j=D[Y];for(let tt in j)u(j[tt].object),delete j[tt];delete D[Y]}delete n[b]}}function _(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let Y in D){let j=D[Y];for(let tt in j)u(j[tt].object),delete j[tt];delete D[Y]}delete n[b.id]}function I(b){for(let D in n){let Y=n[D];if(Y[b.id]===void 0)continue;let j=Y[b.id];for(let tt in j)u(j[tt].object),delete j[tt];delete Y[b.id]}}function B(){E(),s=!0,r!==a&&(r=a,h(r.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:B,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:_,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function Hg(i,t,e){let n;function a(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function s(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),e.update(u,n,f))}function o(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let m=0;for(let y=0;y<f;y++)m+=u[y];e.update(m,n,1)}function l(h,u,f,p){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<h.length;y++)s(h[y],u[y],p[y]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,u,0,p,0,f);let y=0;for(let x=0;x<f;x++)y+=u[x]*p[x];e.update(y,n,1)}}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vg(i,t,e,n){let a;function r(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");a=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(I){return!(I!==Pn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let B=I===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ii&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Bn&&!B)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=y>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:y,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:S,vertexTextures:O,maxSamples:_}}function Gg(i){let t=this,e=null,n=0,a=!1,r=!1,s=new Cn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||a;return a=p,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,m){let y=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!a||y===null||y.length===0||r&&!g)r?u(null):h();else{let T=r?0:n,A=T*4,S=d.clippingState||null;l.value=S,S=u(y,p,A,m);for(let O=0;O!==A;++O)S[O]=e[O];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,m,y){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,y!==!0||g===null){let d=m+x*4,T=p.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<d)&&(g=new Float32Array(d));for(let A=0,S=m;A!==x;++A,S+=4)s.copy(f[A]).applyMatrix4(T,o),s.normal.toArray(g,S),g[S+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Wg(i){let t=new WeakMap;function e(s,o){return o===Jo?s.mapping=Ra:o===Zo&&(s.mapping=Ca),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===Jo||o===Zo)if(t.has(s)){let l=t.get(s).texture;return e(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new kl(l.height);return h.fromEquirectangularTexture(i,s),t.set(s,h),s.addEventListener("dispose",a),e(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var fs=class extends us{constructor(t=-1,e=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=n-t,s=n+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,s=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ma=4,zc=[.125,.215,.35,.446,.526,.582],Hi=20,ko=new fs,Hc=new ae,Lo=null,No=0,Do=0,Uo=!1,Oi=(1+Math.sqrt(5))/2,va=1/Oi,Vc=[new N(-Oi,va,0),new N(Oi,va,0),new N(-va,0,Oi),new N(va,0,Oi),new N(0,Oi,-va),new N(0,Oi,va),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],ps=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,a=100){Lo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,a,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lo,No,Do),this._renderer.xr.enabled=Uo,t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ra||t.mapping===Ca?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),Uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:_r,format:Pn,colorSpace:Ba,depthBuffer:!1},a=Gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kg(r)),this._blurMaterial=Xg(r,t,e)}return a}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,ko)}_sceneToCubeUV(t,e,n,a){let o=new $e(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Hc),u.toneMapping=wi,u.autoClear=!1;let m=new ji({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),y=new Pe(new Yi,m),x=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,x=!0):(m.color.copy(Hc),x=!0);for(let d=0;d<6;d++){let T=d%3;T===0?(o.up.set(0,l[d],0),o.lookAt(h[d],0,0)):T===1?(o.up.set(0,0,l[d]),o.lookAt(0,h[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,h[d]));let A=this._cubeSize;Yr(a,T*A,d>2?A:0,A,A),u.setRenderTarget(a),x&&u.render(y,o),u.render(t,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,a=t.mapping===Ra||t.mapping===Ca;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wc());let r=a?this._cubemapMaterial:this._equirectMaterial,s=new Pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(s,ko)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Vc[(a-r-1)%Vc.length];this._blur(t,r-1,r,s,o)}e.autoClear=n}_blur(t,e,n,a,r){let s=this._pingPongRenderTarget;this._halfBlur(t,s,e,n,a,"latitudinal",r),this._halfBlur(s,t,n,n,a,"longitudinal",r)}_halfBlur(t,e,n,a,r,s,o){let l=this._renderer,h=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Pe(this._lodPlanes[a],h),p=h.uniforms,m=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Hi-1),x=r/y,g=isFinite(r)?1+Math.floor(u*x):Hi;g>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hi}`);let d=[],T=0;for(let I=0;I<Hi;++I){let B=I/x,E=Math.exp(-B*B/2);d.push(E),I===0?T+=E:I<g&&(T+=2*E)}for(let I=0;I<d.length;I++)d[I]=d[I]/T;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=d,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:A}=this;p.dTheta.value=y,p.mipInt.value=A-n;let S=this._sizeLods[a],O=3*S*(a>A-Ma?a-A+Ma:0),_=4*(this._cubeSize-S);Yr(e,O,_,3*S,2*S),l.setRenderTarget(e),l.render(f,ko)}};function Kg(i){let t=[],e=[],n=[],a=i,r=i-Ma+1+zc.length;for(let s=0;s<r;s++){let o=Math.pow(2,a);e.push(o);let l=1/o;s>i-Ma?l=zc[s-i+Ma-1]:s===0&&(l=0),n.push(l);let h=1/(o-2),u=-h,f=1+h,p=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,y=6,x=3,g=2,d=1,T=new Float32Array(x*y*m),A=new Float32Array(g*y*m),S=new Float32Array(d*y*m);for(let _=0;_<m;_++){let I=_%3*2/3-1,B=_>2?0:-1,E=[I,B,0,I+2/3,B,0,I+2/3,B+1,0,I,B,0,I+2/3,B+1,0,I,B+1,0];T.set(E,x*y*_),A.set(p,g*y*_);let b=[_,_,_,_,_,_];S.set(b,d*y*_)}let O=new Be;O.setAttribute("position",new Ge(T,x)),O.setAttribute("uv",new Ge(A,g)),O.setAttribute("faceIndex",new Ge(S,d)),t.push(O),a>Ma&&a--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gc(i,t,e){let n=new ri(i,t,e);return n.texture.mapping=Bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,t,e,n,a){i.viewport.set(t,e,n,a),i.scissor.set(t,e,n,a)}function Xg(i,t,e){let n=new Float32Array(Hi),a=new N(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Wc(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Kc(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function jg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===Jo||l===Zo,u=l===Ra||l===Ca;if(h||u){let f=t.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new ps(i)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return h&&m&&m.height>0||u&&m&&a(m)?(e===null&&(e=new ps(i)),f=h?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function a(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:s}}function Yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return t[n]=a,a}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let a=e(n);return a===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function qg(i,t,e,n){let a={},r=new WeakMap;function s(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);for(let y in p.morphAttributes){let x=p.morphAttributes[y];for(let g=0,d=x.length;g<d;g++)t.remove(x[g])}p.removeEventListener("dispose",s),delete a[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return a[p.id]===!0||(p.addEventListener("dispose",s),a[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let y in p)t.update(p[y],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let y in m){let x=m[y];for(let g=0,d=x.length;g<d;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(f){let p=[],m=f.index,y=f.attributes.position,x=0;if(m!==null){let T=m.array;x=m.version;for(let A=0,S=T.length;A<S;A+=3){let O=T[A+0],_=T[A+1],I=T[A+2];p.push(O,_,_,I,I,O)}}else if(y!==void 0){let T=y.array;x=y.version;for(let A=0,S=T.length/3-1;A<S;A+=3){let O=A+0,_=A+1,I=A+2;p.push(O,_,_,I,I,O)}}else return;let g=new(Lu(p)?cs:hs)(p,1);g.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function u(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function $g(i,t,e){let n;function a(p){n=p}let r,s;function o(p){r=p.type,s=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*s),e.update(m,n,1)}function h(p,m,y){y!==0&&(i.drawElementsInstanced(n,m,r,p*s,y),e.update(m,n,y))}function u(p,m,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,y);let g=0;for(let d=0;d<y;d++)g+=m[d];e.update(g,n,1)}function f(p,m,y,x){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<p.length;d++)h(p[d]/s,m[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,x,0,y);let d=0;for(let T=0;T<y;T++)d+=m[T]*x[T];e.update(d,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Jg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(e.calls++,s){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:n}}function Zg(i,t,e){let n=new WeakMap,a=new Te;function r(s,o,l){let h=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==f){let E=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],A=0;m===!0&&(A=1),y===!0&&(A=2),x===!0&&(A=3);let S=o.attributes.position.count*A,O=1;S>t.maxTextureSize&&(O=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*O*4*f),I=new ls(_,S,O,f);I.type=Bn,I.needsUpdate=!0;let B=A*4;for(let b=0;b<f;b++){let D=g[b],Y=d[b],j=T[b],tt=S*O*4*b;for(let st=0;st<D.count;st++){let et=st*B;m===!0&&(a.fromBufferAttribute(D,st),_[tt+et+0]=a.x,_[tt+et+1]=a.y,_[tt+et+2]=a.z,_[tt+et+3]=0),y===!0&&(a.fromBufferAttribute(Y,st),_[tt+et+4]=a.x,_[tt+et+5]=a.y,_[tt+et+6]=a.z,_[tt+et+7]=0),x===!0&&(a.fromBufferAttribute(j,st),_[tt+et+8]=a.x,_[tt+et+9]=a.y,_[tt+et+10]=a.z,_[tt+et+11]=j.itemSize===4?a.w:1)}}p={count:f,texture:I,size:new mt(S,O)},n.set(o,p),o.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let m=0;for(let x=0;x<h.length;x++)m+=h[x];let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Qg(i,t,e,n){let a=new WeakMap;function r(l){let h=n.render.frame,u=l.geometry,f=t.get(l,u);if(a.get(f)!==h&&(t.update(f),a.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return f}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:s}}var ms=class extends sn{constructor(t,e,n,a,r,s,o,l,h,u=wa){if(u!==wa&&u!==Ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===wa&&(n=Wi),n===void 0&&u===Ia&&(n=Pa),super(null,a,r,s,o,l,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bu=new sn,Xc=new ms(1,1),Ou=new ls,Fu=new Pl,zu=new ds,jc=[],Yc=[],qc=new Float32Array(16),$c=new Float32Array(9),Jc=new Float32Array(4);function Fa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let a=t*e,r=jc[a];if(r===void 0&&(r=new Float32Array(a),jc[a]=r),t!==0){n.toArray(r,0);for(let s=1,o=0;s!==t;++s)o+=e,i[s].toArray(r,o)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fs(i,t){let e=Yc[t];e===void 0&&(e=new Int32Array(t),Yc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function t0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function i0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function a0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Ie(e,n))return;Jc.set(n),i.uniformMatrix2fv(this.addr,!1,Jc),ke(e,n)}}function r0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Ie(e,n))return;$c.set(n),i.uniformMatrix3fv(this.addr,!1,$c),ke(e,n)}}function s0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Ie(e,n))return;qc.set(n),i.uniformMatrix4fv(this.addr,!1,qc),ke(e,n)}}function o0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function u0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function m0(i,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(Xc.compareFunction=Pu,r=Xc):r=Bu,e.setTexture2D(t||r,a)}function g0(i,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture3D(t||Fu,a)}function y0(i,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTextureCube(t||zu,a)}function _0(i,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture2DArray(t||Ou,a)}function v0(i){switch(i){case 5126:return t0;case 35664:return e0;case 35665:return n0;case 35666:return i0;case 35674:return a0;case 35675:return r0;case 35676:return s0;case 5124:case 35670:return o0;case 35667:case 35671:return l0;case 35668:case 35672:return h0;case 35669:case 35673:return c0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return _0}}function x0(i,t){i.uniform1fv(this.addr,t)}function b0(i,t){let e=Fa(t,this.size,2);i.uniform2fv(this.addr,e)}function M0(i,t){let e=Fa(t,this.size,3);i.uniform3fv(this.addr,e)}function S0(i,t){let e=Fa(t,this.size,4);i.uniform4fv(this.addr,e)}function w0(i,t){let e=Fa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function E0(i,t){let e=Fa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function T0(i,t){let e=Fa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function A0(i,t){i.uniform1iv(this.addr,t)}function R0(i,t){i.uniform2iv(this.addr,t)}function C0(i,t){i.uniform3iv(this.addr,t)}function P0(i,t){i.uniform4iv(this.addr,t)}function I0(i,t){i.uniform1uiv(this.addr,t)}function k0(i,t){i.uniform2uiv(this.addr,t)}function L0(i,t){i.uniform3uiv(this.addr,t)}function N0(i,t){i.uniform4uiv(this.addr,t)}function D0(i,t,e){let n=this.cache,a=t.length,r=Fs(e,a);Ie(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let s=0;s!==a;++s)e.setTexture2D(t[s]||Bu,r[s])}function U0(i,t,e){let n=this.cache,a=t.length,r=Fs(e,a);Ie(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let s=0;s!==a;++s)e.setTexture3D(t[s]||Fu,r[s])}function B0(i,t,e){let n=this.cache,a=t.length,r=Fs(e,a);Ie(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let s=0;s!==a;++s)e.setTextureCube(t[s]||zu,r[s])}function O0(i,t,e){let n=this.cache,a=t.length,r=Fs(e,a);Ie(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let s=0;s!==a;++s)e.setTexture2DArray(t[s]||Ou,r[s])}function F0(i){switch(i){case 5126:return x0;case 35664:return b0;case 35665:return M0;case 35666:return S0;case 35674:return w0;case 35675:return E0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return k0;case 36295:return L0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return O0}}var Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v0(e.type)}},Nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F0(e.type)}},Dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(t,e[o.id],n)}}},Bo=/(\w+)(\])?(\[|\.)?/g;function Zc(i,t){i.seq.push(t),i.map[t.id]=t}function z0(i,t,e){let n=i.name,a=n.length;for(Bo.lastIndex=0;;){let r=Bo.exec(n),s=Bo.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Zc(e,h===void 0?new Ll(o,i,t):new Nl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Dl(o),Zc(e,f)),e=f}}}var Ta=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),s=t.getUniformLocation(e,r.name);z0(r,s,this)}}setValue(t,e,n,a){let r=this.map[e];r!==void 0&&r.setValue(t,n,a)}setOptional(t,e,n){let a=e[n];a!==void 0&&this.setValue(t,n,a)}static upload(t,e,n,a){for(let r=0,s=e.length;r!==s;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){let n=[];for(let a=0,r=t.length;a!==r;++a){let s=t[a];s.id in e&&n.push(s)}return n}};function Qc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var H0=37297,V0=0;function G0(i,t){let e=i.split(`
`),n=[],a=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let s=a;s<r;s++){let o=s+1;n.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return n.join(`
`)}var tu=new Zt;function W0(i){ue._getMatrix(tu,ue.workingColorSpace,i);let t=`mat3( ${tu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Os:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),a=i.getShaderInfoLog(t).trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let s=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+G0(i.getShaderSource(t),s)}else return a}function K0(i,t){let e=W0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X0(i,t){let e;switch(t){case ef:e="Linear";break;case nf:e="Reinhard";break;case af:e="Cineon";break;case rf:e="ACESFilmic";break;case of:e="AgX";break;case lf:e="Neutral";break;case sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qr=new N;function j0(){ue.getLuminanceCoefficients(qr);let i=qr.x.toFixed(4),t=qr.y.toFixed(4),e=qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function q0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let r=i.getActiveAttrib(t,a),s=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[s]={type:r.type,location:i.getAttribLocation(t,s),locationSize:o}}return e}function ar(i){return i!==""}function nu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(J0,Q0)}var Z0=new Map;function Q0(i,t){let e=ee[t];if(e===void 0){let n=Z0.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ul(e)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(i){return i.replace(ty,ey)}function ey(i,t,e,n){let a="";for(let r=parseInt(t);r<parseInt(e);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function ru(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ny(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function iy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ra:case Ca:t="ENVMAP_TYPE_CUBE";break;case Bs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ay(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ca:t="ENVMAP_MODE_REFRACTION";break}return t}function ry(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dh:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case tf:t="ENVMAP_BLENDING_ADD";break}return t}function sy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function oy(i,t,e,n){let a=i.getContext(),r=e.defines,s=e.vertexShader,o=e.fragmentShader,l=ny(e),h=iy(e),u=ay(e),f=ry(e),p=sy(e),m=Y0(e),y=q0(r),x=a.createProgram(),g,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ar).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(ar).join(`
`),d.length>0&&(d+=`
`)):(g=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),d=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?ee.tonemapping_pars_fragment:"",e.toneMapping!==wi?X0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,K0("linearToOutputTexel",e.outputColorSpace),j0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),s=Ul(s),s=nu(s,e),s=iu(s,e),o=Ul(o),o=nu(o,e),o=iu(o,e),s=au(s),o=au(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let A=T+g+s,S=T+d+o,O=Qc(a,a.VERTEX_SHADER,A),_=Qc(a,a.FRAGMENT_SHADER,S);a.attachShader(x,O),a.attachShader(x,_),e.index0AttributeName!==void 0?a.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function I(D){if(i.debug.checkShaderErrors){let Y=a.getProgramInfoLog(x).trim(),j=a.getShaderInfoLog(O).trim(),tt=a.getShaderInfoLog(_).trim(),st=!0,et=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,x,O,_);else{let ft=eu(a,O,"vertex"),$=eu(a,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+ft+`
`+$)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(j===""||tt==="")&&(et=!1);et&&(D.diagnostics={runnable:st,programLog:Y,vertexShader:{log:j,prefix:g},fragmentShader:{log:tt,prefix:d}})}a.deleteShader(O),a.deleteShader(_),B=new Ta(a,x),E=$0(a,x)}let B;this.getUniforms=function(){return B===void 0&&I(this),B};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=a.getProgramParameter(x,H0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=_,this}var ly=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,a=this._getShaderStage(e),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(t);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ol(t),e.set(t,n)),n}},Ol=class{constructor(t){this.id=ly++,this.code=t,this.usedTimes=0}};function hy(i,t,e,n,a,r,s){let o=new dr,l=new Bl,h=new Set,u=[],f=a.logarithmicDepthBuffer,p=a.vertexTextures,m=a.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return h.add(E),E===0?"uv":`uv${E}`}function g(E,b,D,Y,j){let tt=Y.fog,st=j.geometry,et=E.isMeshStandardMaterial?Y.environment:null,ft=(E.isMeshStandardMaterial?e:t).get(E.envMap||et),$=ft&&ft.mapping===Bs?ft.image.height:null,xt=y[E.type];E.precision!==null&&(m=a.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let wt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,q=wt!==void 0?wt.length:0,Nt=0;st.morphAttributes.position!==void 0&&(Nt=1),st.morphAttributes.normal!==void 0&&(Nt=2),st.morphAttributes.color!==void 0&&(Nt=3);let $t,Z,ct,Mt;if(xt){let oe=Dn[xt];$t=oe.vertexShader,Z=oe.fragmentShader}else $t=E.vertexShader,Z=E.fragmentShader,l.update(E),ct=l.getVertexShaderID(E),Mt=l.getFragmentShaderID(E);let gt=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),Ot=j.isInstancedMesh===!0,jt=j.isBatchedMesh===!0,ge=!!E.map,Jt=!!E.matcap,Se=!!ft,V=!!E.aoMap,Oe=!!E.lightMap,Qt=!!E.bumpMap,re=!!E.normalMap,Ut=!!E.displacementMap,ne=!!E.emissiveMap,Rt=!!E.metalnessMap,P=!!E.roughnessMap,v=E.anisotropy>0,K=E.clearcoat>0,it=E.dispersion>0,at=E.iridescence>0,nt=E.sheen>0,Lt=E.transmission>0,_t=v&&!!E.anisotropyMap,Et=K&&!!E.clearcoatMap,te=K&&!!E.clearcoatNormalMap,ot=K&&!!E.clearcoatRoughnessMap,St=at&&!!E.iridescenceMap,It=at&&!!E.iridescenceThicknessMap,Vt=nt&&!!E.sheenColorMap,Tt=nt&&!!E.sheenRoughnessMap,Ft=!!E.specularMap,Gt=!!E.specularColorMap,de=!!E.specularIntensityMap,F=Lt&&!!E.transmissionMap,yt=Lt&&!!E.thicknessMap,J=!!E.gradientMap,Q=!!E.alphaMap,pt=E.alphaTest>0,ht=!!E.alphaHash,Wt=!!E.extensions,ye=wi;E.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Ee={shaderID:xt,shaderType:E.type,shaderName:E.name,vertexShader:$t,fragmentShader:Z,defines:E.defines,customVertexShaderID:ct,customFragmentShaderID:Mt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:jt,batchingColor:jt&&j._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&j.instanceColor!==null,instancingMorph:Ot&&j.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ba,alphaToCoverage:!!E.alphaToCoverage,map:ge,matcap:Jt,envMap:Se,envMapMode:Se&&ft.mapping,envMapCubeUVHeight:$,aoMap:V,lightMap:Oe,bumpMap:Qt,normalMap:re,displacementMap:p&&Ut,emissiveMap:ne,normalMapObjectSpace:re&&E.normalMapType===df,normalMapTangentSpace:re&&E.normalMapType===Cu,metalnessMap:Rt,roughnessMap:P,anisotropy:v,anisotropyMap:_t,clearcoat:K,clearcoatMap:Et,clearcoatNormalMap:te,clearcoatRoughnessMap:ot,dispersion:it,iridescence:at,iridescenceMap:St,iridescenceThicknessMap:It,sheen:nt,sheenColorMap:Vt,sheenRoughnessMap:Tt,specularMap:Ft,specularColorMap:Gt,specularIntensityMap:de,transmission:Lt,transmissionMap:F,thicknessMap:yt,gradientMap:J,opaque:E.transparent===!1&&E.blending===Sa&&E.alphaToCoverage===!1,alphaMap:Q,alphaTest:pt,alphaHash:ht,combine:E.combine,mapUv:ge&&x(E.map.channel),aoMapUv:V&&x(E.aoMap.channel),lightMapUv:Oe&&x(E.lightMap.channel),bumpMapUv:Qt&&x(E.bumpMap.channel),normalMapUv:re&&x(E.normalMap.channel),displacementMapUv:Ut&&x(E.displacementMap.channel),emissiveMapUv:ne&&x(E.emissiveMap.channel),metalnessMapUv:Rt&&x(E.metalnessMap.channel),roughnessMapUv:P&&x(E.roughnessMap.channel),anisotropyMapUv:_t&&x(E.anisotropyMap.channel),clearcoatMapUv:Et&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:It&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(E.sheenRoughnessMap.channel),specularMapUv:Ft&&x(E.specularMap.channel),specularColorMapUv:Gt&&x(E.specularColorMap.channel),specularIntensityMapUv:de&&x(E.specularIntensityMap.channel),transmissionMapUv:F&&x(E.transmissionMap.channel),thicknessMapUv:yt&&x(E.thicknessMap.channel),alphaMapUv:Q&&x(E.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(re||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!st.attributes.uv&&(ge||Q),fog:!!tt,useFog:E.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Bt,skinning:j.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:ge&&E.map.isVideoTexture===!0&&ue.getTransfer(E.map.colorSpace)===xe,decodeVideoTextureEmissive:ne&&E.emissiveMap.isVideoTexture===!0&&ue.getTransfer(E.emissiveMap.colorSpace)===xe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===bn,flipSided:E.side===rn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Wt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&E.extensions.multiDraw===!0||jt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ee.vertexUv1s=h.has(1),Ee.vertexUv2s=h.has(2),Ee.vertexUv3s=h.has(3),h.clear(),Ee}function d(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)b.push(D),b.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(T(b,E),A(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function T(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function A(E,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),E.push(o.mask)}function S(E){let b=y[E.type],D;if(b){let Y=Dn[b];D=Qf.clone(Y.uniforms)}else D=E.uniforms;return D}function O(E,b){let D;for(let Y=0,j=u.length;Y<j;Y++){let tt=u[Y];if(tt.cacheKey===b){D=tt,++D.usedTimes;break}}return D===void 0&&(D=new oy(i,b,E,r),u.push(D)),D}function _(E){if(--E.usedTimes===0){let b=u.indexOf(E);u[b]=u[u.length-1],u.pop(),E.destroy()}}function I(E){l.remove(E)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:S,acquireProgram:O,releaseProgram:_,releaseShaderCache:I,programs:u,dispose:B}}function cy(){let i=new WeakMap;function t(s){return i.has(s)}function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,l){i.get(s)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:a,dispose:r}}function uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function su(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ou(){let i=[],t=0,e=[],n=[],a=[];function r(){t=0,e.length=0,n.length=0,a.length=0}function s(f,p,m,y,x,g){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:m,groupOrder:y,renderOrder:f.renderOrder,z:x,group:g},i[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=m,d.groupOrder=y,d.renderOrder=f.renderOrder,d.z=x,d.group=g),t++,d}function o(f,p,m,y,x,g){let d=s(f,p,m,y,x,g);m.transmission>0?n.push(d):m.transparent===!0?a.push(d):e.push(d)}function l(f,p,m,y,x,g){let d=s(f,p,m,y,x,g);m.transmission>0?n.unshift(d):m.transparent===!0?a.unshift(d):e.unshift(d)}function h(f,p){e.length>1&&e.sort(f||uy),n.length>1&&n.sort(p||su),a.length>1&&a.sort(p||su)}function u(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:a,init:r,push:o,unshift:l,finish:u,sort:h}}function dy(){let i=new WeakMap;function t(n,a){let r=i.get(n),s;return r===void 0?(s=new ou,i.set(n,[s])):a>=r.length?(s=new ou,r.push(s)):s=r[a],s}function e(){i=new WeakMap}return{get:t,dispose:e}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ae};break;case"SpotLight":e={position:new N,direction:new N,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var my=0;function gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yy(i){let t=new fy,e=py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new N);let a=new N,r=new _e,s=new _e;function o(h){let u=0,f=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,y=0,x=0,g=0,d=0,T=0,A=0,S=0,O=0,_=0,I=0;h.sort(gy);for(let E=0,b=h.length;E<b;E++){let D=h[E],Y=D.color,j=D.intensity,tt=D.distance,st=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=Y.r*j,f+=Y.g*j,p+=Y.b*j;else if(D.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(D.sh.coefficients[et],j);I++}else if(D.isDirectionalLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ft=D.shadow,$=e.get(D);$.shadowIntensity=ft.intensity,$.shadowBias=ft.bias,$.shadowNormalBias=ft.normalBias,$.shadowRadius=ft.radius,$.shadowMapSize=ft.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=st,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=et,m++}else if(D.isSpotLight){let et=t.get(D);et.position.setFromMatrixPosition(D.matrixWorld),et.color.copy(Y).multiplyScalar(j),et.distance=tt,et.coneCos=Math.cos(D.angle),et.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),et.decay=D.decay,n.spot[x]=et;let ft=D.shadow;if(D.map&&(n.spotLightMap[O]=D.map,O++,ft.updateMatrices(D),D.castShadow&&_++),n.spotLightMatrix[x]=ft.matrix,D.castShadow){let $=e.get(D);$.shadowIntensity=ft.intensity,$.shadowBias=ft.bias,$.shadowNormalBias=ft.normalBias,$.shadowRadius=ft.radius,$.shadowMapSize=ft.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=st,S++}x++}else if(D.isRectAreaLight){let et=t.get(D);et.color.copy(Y).multiplyScalar(j),et.halfWidth.set(D.width*.5,0,0),et.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=et,g++}else if(D.isPointLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),et.distance=D.distance,et.decay=D.decay,D.castShadow){let ft=D.shadow,$=e.get(D);$.shadowIntensity=ft.intensity,$.shadowBias=ft.bias,$.shadowNormalBias=ft.normalBias,$.shadowRadius=ft.radius,$.shadowMapSize=ft.mapSize,$.shadowCameraNear=ft.camera.near,$.shadowCameraFar=ft.camera.far,n.pointShadow[y]=$,n.pointShadowMap[y]=st,n.pointShadowMatrix[y]=D.shadow.matrix,A++}n.point[y]=et,y++}else if(D.isHemisphereLight){let et=t.get(D);et.skyColor.copy(D.color).multiplyScalar(j),et.groundColor.copy(D.groundColor).multiplyScalar(j),n.hemi[d]=et,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let B=n.hash;(B.directionalLength!==m||B.pointLength!==y||B.spotLength!==x||B.rectAreaLength!==g||B.hemiLength!==d||B.numDirectionalShadows!==T||B.numPointShadows!==A||B.numSpotShadows!==S||B.numSpotMaps!==O||B.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=y,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=S+O-_,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=I,B.directionalLength=m,B.pointLength=y,B.spotLength=x,B.rectAreaLength=g,B.hemiLength=d,B.numDirectionalShadows=T,B.numPointShadows=A,B.numSpotShadows=S,B.numSpotMaps=O,B.numLightProbes=I,n.version=my++)}function l(h,u){let f=0,p=0,m=0,y=0,x=0,g=u.matrixWorldInverse;for(let d=0,T=h.length;d<T;d++){let A=h[d];if(A.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(g),f++}else if(A.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(g),m++}else if(A.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(g),s.identity(),r.copy(A.matrixWorld),r.premultiply(g),s.extractRotation(r),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),y++}else if(A.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(g),p++}else if(A.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function lu(i){let t=new yy(i),e=[],n=[];function a(u){h.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function s(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function _y(i){let t=new WeakMap;function e(a,r=0){let s=t.get(a),o;return s===void 0?(o=new lu(i),t.set(a,[o])):r>=s.length?(o=new lu(i),s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fl=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zl=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`;function by(i,t,e){let n=new fr,a=new mt,r=new mt,s=new Te,o=new Fl({depthPacking:uf}),l=new zl,h={},u=e.maxTextureSize,f={[Ei]:rn,[rn]:Ei,[bn]:bn},p=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:vy,fragmentShader:xy}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let y=new Be;y.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(y,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let d=this.type;this.render=function(_,I,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Si),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let j=d!==ti&&this.type===ti,tt=d===ti&&this.type!==ti;for(let st=0,et=_.length;st<et;st++){let ft=_[st],$=ft.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;a.copy($.mapSize);let xt=$.getFrameExtents();if(a.multiply(xt),r.copy($.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(r.x=Math.floor(u/xt.x),a.x=r.x*xt.x,$.mapSize.x=r.x),a.y>u&&(r.y=Math.floor(u/xt.y),a.y=r.y*xt.y,$.mapSize.y=r.y)),$.map===null||j===!0||tt===!0){let q=this.type!==ti?{minFilter:fn,magFilter:fn}:{};$.map!==null&&$.map.dispose(),$.map=new ri(a.x,a.y,q),$.map.texture.name=ft.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let wt=$.getViewportCount();for(let q=0;q<wt;q++){let Nt=$.getViewport(q);s.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),Y.viewport(s),$.updateMatrices(ft,q),n=$.getFrustum(),S(I,B,$.camera,ft,this.type)}$.isPointLightShadow!==!0&&this.type===ti&&T($,B),$.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(E,b,D)};function T(_,I){let B=t.update(x);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new ri(a.x,a.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(I,null,B,p,x,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value=_.mapSize,m.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(I,null,B,m,x,null)}function A(_,I,B,E){let b=null,D=B.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)b=D;else if(b=B.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let Y=b.uuid,j=I.uuid,tt=h[Y];tt===void 0&&(tt={},h[Y]=tt);let st=tt[j];st===void 0&&(st=b.clone(),tt[j]=st,I.addEventListener("dispose",O)),b=st}if(b.visible=I.visible,b.wireframe=I.wireframe,E===ti?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:f[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,B.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Y=i.properties.get(b);Y.light=B}return b}function S(_,I,B,E,b){if(_.visible===!1)return;if(_.layers.test(I.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&b===ti)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,_.matrixWorld);let j=t.update(_),tt=_.material;if(Array.isArray(tt)){let st=j.groups;for(let et=0,ft=st.length;et<ft;et++){let $=st[et],xt=tt[$.materialIndex];if(xt&&xt.visible){let wt=A(_,xt,E,b);_.onBeforeShadow(i,_,I,B,j,wt,$),i.renderBufferDirect(B,null,j,wt,_,$),_.onAfterShadow(i,_,I,B,j,wt,$)}}}else if(tt.visible){let st=A(_,tt,E,b);_.onBeforeShadow(i,_,I,B,j,st,null),i.renderBufferDirect(B,null,j,st,_,null),_.onAfterShadow(i,_,I,B,j,st,null)}}let Y=_.children;for(let j=0,tt=Y.length;j<tt;j++)S(Y[j],I,B,E,b)}function O(_){_.target.removeEventListener("dispose",O);for(let B in h){let E=h[B],b=_.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var My={[Wo]:Ko,[Xo]:qo,[jo]:$o,[Aa]:Yo,[Ko]:Wo,[qo]:Xo,[$o]:jo,[Yo]:Aa};function Sy(i,t){function e(){let F=!1,yt=new Te,J=null,Q=new Te(0,0,0,0);return{setMask:function(pt){J!==pt&&!F&&(i.colorMask(pt,pt,pt,pt),J=pt)},setLocked:function(pt){F=pt},setClear:function(pt,ht,Wt,ye,Ee){Ee===!0&&(pt*=ye,ht*=ye,Wt*=ye),yt.set(pt,ht,Wt,ye),Q.equals(yt)===!1&&(i.clearColor(pt,ht,Wt,ye),Q.copy(yt))},reset:function(){F=!1,J=null,Q.set(-1,0,0,0)}}}function n(){let F=!1,yt=!1,J=null,Q=null,pt=null;return{setReversed:function(ht){if(yt!==ht){let Wt=t.get("EXT_clip_control");yt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let ye=pt;pt=null,this.setClear(ye)}yt=ht},getReversed:function(){return yt},setTest:function(ht){ht?gt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(ht){J!==ht&&!F&&(i.depthMask(ht),J=ht)},setFunc:function(ht){if(yt&&(ht=My[ht]),Q!==ht){switch(ht){case Wo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Aa:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ht}},setLocked:function(ht){F=ht},setClear:function(ht){pt!==ht&&(yt&&(ht=1-ht),i.clearDepth(ht),pt=ht)},reset:function(){F=!1,J=null,Q=null,pt=null,yt=!1}}}function a(){let F=!1,yt=null,J=null,Q=null,pt=null,ht=null,Wt=null,ye=null,Ee=null;return{setTest:function(oe){F||(oe?gt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(oe){yt!==oe&&!F&&(i.stencilMask(oe),yt=oe)},setFunc:function(oe,ut,Ze){(J!==oe||Q!==ut||pt!==Ze)&&(i.stencilFunc(oe,ut,Ze),J=oe,Q=ut,pt=Ze)},setOp:function(oe,ut,Ze){(ht!==oe||Wt!==ut||ye!==Ze)&&(i.stencilOp(oe,ut,Ze),ht=oe,Wt=ut,ye=Ze)},setLocked:function(oe){F=oe},setClear:function(oe){Ee!==oe&&(i.clearStencil(oe),Ee=oe)},reset:function(){F=!1,yt=null,J=null,Q=null,pt=null,ht=null,Wt=null,ye=null,Ee=null}}}let r=new e,s=new n,o=new a,l=new WeakMap,h=new WeakMap,u={},f={},p=new WeakMap,m=[],y=null,x=!1,g=null,d=null,T=null,A=null,S=null,O=null,_=null,I=new ae(0,0,0),B=0,E=!1,b=null,D=null,Y=null,j=null,tt=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,ft=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec($)[1]),et=ft>=1):$.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),et=ft>=2);let xt=null,wt={},q=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),$t=new Te().fromArray(q),Z=new Te().fromArray(Nt);function ct(F,yt,J,Q){let pt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(F,ht),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<J;Wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(yt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ht}let Mt={};Mt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),s.setFunc(Aa),Qt(!1),re(hc),gt(i.CULL_FACE),V(Si);function gt(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Bt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ot(F,yt){return f[F]!==yt?(i.bindFramebuffer(F,yt),f[F]=yt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=yt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function jt(F,yt){let J=m,Q=!1;if(F){J=p.get(yt),J===void 0&&(J=[],p.set(yt,J));let pt=F.textures;if(J.length!==pt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Wt=pt.length;ht<Wt;ht++)J[ht]=i.COLOR_ATTACHMENT0+ht;J.length=pt.length,Q=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Q=!0);Q&&i.drawBuffers(J)}function ge(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let Jt={[Fi]:i.FUNC_ADD,[Ud]:i.FUNC_SUBTRACT,[Bd]:i.FUNC_REVERSE_SUBTRACT};Jt[Od]=i.MIN,Jt[Fd]=i.MAX;let Se={[zd]:i.ZERO,[Hd]:i.ONE,[Vd]:i.SRC_COLOR,[Vo]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[Xd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[Go]:i.ONE_MINUS_SRC_ALPHA,[jd]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[Jd]:i.CONSTANT_ALPHA,[Zd]:i.ONE_MINUS_CONSTANT_ALPHA};function V(F,yt,J,Q,pt,ht,Wt,ye,Ee,oe){if(F===Si){x===!0&&(Bt(i.BLEND),x=!1);return}if(x===!1&&(gt(i.BLEND),x=!0),F!==Dd){if(F!==g||oe!==E){if((d!==Fi||S!==Fi)&&(i.blendEquation(i.FUNC_ADD),d=Fi,S=Fi),oe)switch(F){case Sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFunc(i.ONE,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,A=null,O=null,_=null,I.set(0,0,0),B=0,g=F,E=oe}return}pt=pt||yt,ht=ht||J,Wt=Wt||Q,(yt!==d||pt!==S)&&(i.blendEquationSeparate(Jt[yt],Jt[pt]),d=yt,S=pt),(J!==T||Q!==A||ht!==O||Wt!==_)&&(i.blendFuncSeparate(Se[J],Se[Q],Se[ht],Se[Wt]),T=J,A=Q,O=ht,_=Wt),(ye.equals(I)===!1||Ee!==B)&&(i.blendColor(ye.r,ye.g,ye.b,Ee),I.copy(ye),B=Ee),g=F,E=!1}function Oe(F,yt){F.side===bn?Bt(i.CULL_FACE):gt(i.CULL_FACE);let J=F.side===rn;yt&&(J=!J),Qt(J),F.blending===Sa&&F.transparent===!1?V(Si):V(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),s.setFunc(F.depthFunc),s.setTest(F.depthTest),s.setMask(F.depthWrite),r.setMask(F.colorWrite);let Q=F.stencilWrite;o.setTest(Q),Q&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ne(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function re(F){F!==kd?(gt(i.CULL_FACE),F!==D&&(F===hc?i.cullFace(i.BACK):F===Ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),D=F}function Ut(F){F!==Y&&(et&&i.lineWidth(F),Y=F)}function ne(F,yt,J){F?(gt(i.POLYGON_OFFSET_FILL),(j!==yt||tt!==J)&&(i.polygonOffset(yt,J),j=yt,tt=J)):Bt(i.POLYGON_OFFSET_FILL)}function Rt(F){F?gt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+st-1),xt!==F&&(i.activeTexture(F),xt=F)}function v(F,yt,J){J===void 0&&(xt===null?J=i.TEXTURE0+st-1:J=xt);let Q=wt[J];Q===void 0&&(Q={type:void 0,texture:void 0},wt[J]=Q),(Q.type!==F||Q.texture!==yt)&&(xt!==J&&(i.activeTexture(J),xt=J),i.bindTexture(F,yt||Mt[F]),Q.type=F,Q.texture=yt)}function K(){let F=wt[xt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(F){$t.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),$t.copy(F))}function Tt(F){Z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function Ft(F,yt){let J=h.get(yt);J===void 0&&(J=new WeakMap,h.set(yt,J));let Q=J.get(F);Q===void 0&&(Q=i.getUniformBlockIndex(yt,F.name),J.set(F,Q))}function Gt(F,yt){let Q=h.get(yt).get(F);l.get(yt)!==Q&&(i.uniformBlockBinding(yt,Q,F.__bindingPointIndex),l.set(yt,Q))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},xt=null,wt={},f={},p=new WeakMap,m=[],y=null,x=!1,g=null,d=null,T=null,A=null,S=null,O=null,_=null,I=new ae(0,0,0),B=0,E=!1,b=null,D=null,Y=null,j=null,tt=null,$t.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:gt,disable:Bt,bindFramebuffer:Ot,drawBuffers:jt,useProgram:ge,setBlending:V,setMaterial:Oe,setFlipSided:Qt,setCullFace:re,setLineWidth:Ut,setPolygonOffset:ne,setScissorTest:Rt,activeTexture:P,bindTexture:v,unbindTexture:K,compressedTexImage2D:it,compressedTexImage3D:at,texImage2D:St,texImage3D:It,updateUBOMapping:Ft,uniformBlockBinding:Gt,texStorage2D:te,texStorage3D:ot,texSubImage2D:nt,texSubImage3D:Lt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Et,scissor:Vt,viewport:Tt,reset:de}}function hu(i,t,e,n){let a=wy(n);switch(e){case Su:return i*t;case Eu:return i*t;case Tu:return i*t*2;case gh:return i*t/a.components*a.byteLength;case yh:return i*t/a.components*a.byteLength;case Au:return i*t*2/a.components*a.byteLength;case _h:return i*t*2/a.components*a.byteLength;case wu:return i*t*3/a.components*a.byteLength;case Pn:return i*t*4/a.components*a.byteLength;case vh:return i*t*4/a.components*a.byteLength;case Qr:case ts:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case es:case ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case al:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case is:case Ml:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ru:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wy(i){switch(i){case ii:case xu:return{byteLength:1,components:1};case cr:case bu:case _r:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case Wi:case fh:case Bn:return{byteLength:4,components:1};case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ey(i,t,e,n,a,r,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,u=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(P,v){return m?new OffscreenCanvas(P,v):ss("canvas")}function x(P,v,K){let it=1,at=Rt(P);if((at.width>K||at.height>K)&&(it=K/Math.max(at.width,at.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let nt=Math.floor(it*at.width),Lt=Math.floor(it*at.height);f===void 0&&(f=y(nt,Lt));let _t=v?y(nt,Lt):f;return _t.width=nt,_t.height=Lt,_t.getContext("2d").drawImage(P,0,0,nt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+Lt+")."),_t}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function g(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,v,K,it,at=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let nt=v;if(v===i.RED&&(K===i.FLOAT&&(nt=i.R32F),K===i.HALF_FLOAT&&(nt=i.R16F),K===i.UNSIGNED_BYTE&&(nt=i.R8)),v===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.R8UI),K===i.UNSIGNED_SHORT&&(nt=i.R16UI),K===i.UNSIGNED_INT&&(nt=i.R32UI),K===i.BYTE&&(nt=i.R8I),K===i.SHORT&&(nt=i.R16I),K===i.INT&&(nt=i.R32I)),v===i.RG&&(K===i.FLOAT&&(nt=i.RG32F),K===i.HALF_FLOAT&&(nt=i.RG16F),K===i.UNSIGNED_BYTE&&(nt=i.RG8)),v===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RG8UI),K===i.UNSIGNED_SHORT&&(nt=i.RG16UI),K===i.UNSIGNED_INT&&(nt=i.RG32UI),K===i.BYTE&&(nt=i.RG8I),K===i.SHORT&&(nt=i.RG16I),K===i.INT&&(nt=i.RG32I)),v===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),K===i.UNSIGNED_INT&&(nt=i.RGB32UI),K===i.BYTE&&(nt=i.RGB8I),K===i.SHORT&&(nt=i.RGB16I),K===i.INT&&(nt=i.RGB32I)),v===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),K===i.UNSIGNED_INT&&(nt=i.RGBA32UI),K===i.BYTE&&(nt=i.RGBA8I),K===i.SHORT&&(nt=i.RGBA16I),K===i.INT&&(nt=i.RGBA32I)),v===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),v===i.RGBA){let Lt=at?Os:ue.getTransfer(it);K===i.FLOAT&&(nt=i.RGBA32F),K===i.HALF_FLOAT&&(nt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(nt=Lt===xe?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function S(P,v){let K;return P?v===null||v===Wi||v===Pa?K=i.DEPTH24_STENCIL8:v===Bn?K=i.DEPTH32F_STENCIL8:v===cr&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wi||v===Pa?K=i.DEPTH_COMPONENT24:v===Bn?K=i.DEPTH_COMPONENT32F:v===cr&&(K=i.DEPTH_COMPONENT16),K}function O(P,v){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==fn&&P.minFilter!==Un?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function _(P){let v=P.target;v.removeEventListener("dispose",_),B(v),v.isVideoTexture&&u.delete(v)}function I(P){let v=P.target;v.removeEventListener("dispose",I),b(v)}function B(P){let v=n.get(P);if(v.__webglInit===void 0)return;let K=P.source,it=p.get(K);if(it){let at=it[v.__cacheKey];at.usedTimes--,at.usedTimes===0&&E(P),Object.keys(it).length===0&&p.delete(K)}n.remove(P)}function E(P){let v=n.get(P);i.deleteTexture(v.__webglTexture);let K=P.source,it=p.get(K);delete it[v.__cacheKey],s.memory.textures--}function b(P){let v=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(v.__webglFramebuffer[it]))for(let at=0;at<v.__webglFramebuffer[it].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[it][at]);else i.deleteFramebuffer(v.__webglFramebuffer[it]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[it])}else{if(Array.isArray(v.__webglFramebuffer))for(let it=0;it<v.__webglFramebuffer.length;it++)i.deleteFramebuffer(v.__webglFramebuffer[it]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let it=0;it<v.__webglColorRenderbuffer.length;it++)v.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[it]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let K=P.textures;for(let it=0,at=K.length;it<at;it++){let nt=n.get(K[it]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),s.memory.textures--),n.remove(K[it])}n.remove(P)}let D=0;function Y(){D=0}function j(){let P=D;return P>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+a.maxTextures),D+=1,P}function tt(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function st(P,v){let K=n.get(P);if(P.isVideoTexture&&Ut(P),P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){let it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(K,P,v);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+v)}function et(P,v){let K=n.get(P);if(P.version>0&&K.__version!==P.version){Z(K,P,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+v)}function ft(P,v){let K=n.get(P);if(P.version>0&&K.__version!==P.version){Z(K,P,v);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+v)}function $(P,v){let K=n.get(P);if(P.version>0&&K.__version!==P.version){ct(K,P,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+v)}let xt={[Qo]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},wt={[fn]:i.NEAREST,[hf]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},q={[ff]:i.NEVER,[vf]:i.ALWAYS,[pf]:i.LESS,[Pu]:i.LEQUAL,[mf]:i.EQUAL,[_f]:i.GEQUAL,[gf]:i.GREATER,[yf]:i.NOTEQUAL};function Nt(P,v){if(v.type===Bn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Un||v.magFilter===ho||v.magFilter===Cr||v.magFilter===Gi||v.minFilter===Un||v.minFilter===ho||v.minFilter===Cr||v.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,xt[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,xt[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,xt[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,wt[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,wt[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,q[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===fn||v.minFilter!==Cr&&v.minFilter!==Gi||v.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function $t(P,v){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",_));let it=v.source,at=p.get(it);at===void 0&&(at={},p.set(it,at));let nt=tt(v);if(nt!==P.__cacheKey){at[nt]===void 0&&(at[nt]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,K=!0),at[nt].usedTimes++;let Lt=at[P.__cacheKey];Lt!==void 0&&(at[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&E(v)),P.__cacheKey=nt,P.__webglTexture=at[nt].texture}return K}function Z(P,v,K){let it=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(it=i.TEXTURE_3D);let at=$t(P,v),nt=v.source;e.bindTexture(it,P.__webglTexture,i.TEXTURE0+K);let Lt=n.get(nt);if(nt.version!==Lt.__version||at===!0){e.activeTexture(i.TEXTURE0+K);let _t=ue.getPrimaries(ue.workingColorSpace),Et=v.colorSpace===bi?null:ue.getPrimaries(v.colorSpace),te=v.colorSpace===bi||_t===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ot=x(v.image,!1,a.maxTextureSize);ot=ne(v,ot);let St=r.convert(v.format,v.colorSpace),It=r.convert(v.type),Vt=A(v.internalFormat,St,It,v.colorSpace,v.isVideoTexture);Nt(it,v);let Tt,Ft=v.mipmaps,Gt=v.isVideoTexture!==!0,de=Lt.__version===void 0||at===!0,F=nt.dataReady,yt=O(v,ot);if(v.isDepthTexture)Vt=S(v.format===Ia,v.type),de&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Vt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Vt,ot.width,ot.height,0,St,It,null));else if(v.isDataTexture)if(Ft.length>0){Gt&&de&&e.texStorage2D(i.TEXTURE_2D,yt,Vt,Ft[0].width,Ft[0].height);for(let J=0,Q=Ft.length;J<Q;J++)Tt=Ft[J],Gt?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Tt.width,Tt.height,St,It,Tt.data):e.texImage2D(i.TEXTURE_2D,J,Vt,Tt.width,Tt.height,0,St,It,Tt.data);v.generateMipmaps=!1}else Gt?(de&&e.texStorage2D(i.TEXTURE_2D,yt,Vt,ot.width,ot.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,St,It,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,ot.width,ot.height,0,St,It,ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Gt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Vt,Ft[0].width,Ft[0].height,ot.depth);for(let J=0,Q=Ft.length;J<Q;J++)if(Tt=Ft[J],v.format!==Pn)if(St!==null)if(Gt){if(F)if(v.layerUpdates.size>0){let pt=hu(Tt.width,Tt.height,v.format,v.type);for(let ht of v.layerUpdates){let Wt=Tt.data.subarray(ht*pt/Tt.data.BYTES_PER_ELEMENT,(ht+1)*pt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,ht,Tt.width,Tt.height,1,St,Wt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Tt.width,Tt.height,ot.depth,St,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Vt,Tt.width,Tt.height,ot.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Tt.width,Tt.height,ot.depth,St,It,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Vt,Tt.width,Tt.height,ot.depth,0,St,It,Tt.data)}else{Gt&&de&&e.texStorage2D(i.TEXTURE_2D,yt,Vt,Ft[0].width,Ft[0].height);for(let J=0,Q=Ft.length;J<Q;J++)Tt=Ft[J],v.format!==Pn?St!==null?Gt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Tt.width,Tt.height,St,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Vt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Tt.width,Tt.height,St,It,Tt.data):e.texImage2D(i.TEXTURE_2D,J,Vt,Tt.width,Tt.height,0,St,It,Tt.data)}else if(v.isDataArrayTexture)if(Gt){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Vt,ot.width,ot.height,ot.depth),F)if(v.layerUpdates.size>0){let J=hu(ot.width,ot.height,v.format,v.type);for(let Q of v.layerUpdates){let pt=ot.data.subarray(Q*J/ot.data.BYTES_PER_ELEMENT,(Q+1)*J/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,St,It,pt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,St,It,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,ot.width,ot.height,ot.depth,0,St,It,ot.data);else if(v.isData3DTexture)Gt?(de&&e.texStorage3D(i.TEXTURE_3D,yt,Vt,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,St,It,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,ot.width,ot.height,ot.depth,0,St,It,ot.data);else if(v.isFramebufferTexture){if(de)if(Gt)e.texStorage2D(i.TEXTURE_2D,yt,Vt,ot.width,ot.height);else{let J=ot.width,Q=ot.height;for(let pt=0;pt<yt;pt++)e.texImage2D(i.TEXTURE_2D,pt,Vt,J,Q,0,St,It,null),J>>=1,Q>>=1}}else if(Ft.length>0){if(Gt&&de){let J=Rt(Ft[0]);e.texStorage2D(i.TEXTURE_2D,yt,Vt,J.width,J.height)}for(let J=0,Q=Ft.length;J<Q;J++)Tt=Ft[J],Gt?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,St,It,Tt):e.texImage2D(i.TEXTURE_2D,J,Vt,St,It,Tt);v.generateMipmaps=!1}else if(Gt){if(de){let J=Rt(ot);e.texStorage2D(i.TEXTURE_2D,yt,Vt,J.width,J.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,It,ot)}else e.texImage2D(i.TEXTURE_2D,0,Vt,St,It,ot);g(v)&&d(it),Lt.__version=nt.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function ct(P,v,K){if(v.image.length!==6)return;let it=$t(P,v),at=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let nt=n.get(at);if(at.version!==nt.__version||it===!0){e.activeTexture(i.TEXTURE0+K);let Lt=ue.getPrimaries(ue.workingColorSpace),_t=v.colorSpace===bi?null:ue.getPrimaries(v.colorSpace),Et=v.colorSpace===bi||Lt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let te=v.isCompressedTexture||v.image[0].isCompressedTexture,ot=v.image[0]&&v.image[0].isDataTexture,St=[];for(let Q=0;Q<6;Q++)!te&&!ot?St[Q]=x(v.image[Q],!0,a.maxCubemapSize):St[Q]=ot?v.image[Q].image:v.image[Q],St[Q]=ne(v,St[Q]);let It=St[0],Vt=r.convert(v.format,v.colorSpace),Tt=r.convert(v.type),Ft=A(v.internalFormat,Vt,Tt,v.colorSpace),Gt=v.isVideoTexture!==!0,de=nt.__version===void 0||it===!0,F=at.dataReady,yt=O(v,It);Nt(i.TEXTURE_CUBE_MAP,v);let J;if(te){Gt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Ft,It.width,It.height);for(let Q=0;Q<6;Q++){J=St[Q].mipmaps;for(let pt=0;pt<J.length;pt++){let ht=J[pt];v.format!==Pn?Vt!==null?Gt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,ht.width,ht.height,Vt,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,Ft,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,ht.width,ht.height,Vt,Tt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,Ft,ht.width,ht.height,0,Vt,Tt,ht.data)}}}else{if(J=v.mipmaps,Gt&&de){J.length>0&&yt++;let Q=Rt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Ft,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,St[Q].width,St[Q].height,Vt,Tt,St[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ft,St[Q].width,St[Q].height,0,Vt,Tt,St[Q].data);for(let pt=0;pt<J.length;pt++){let Wt=J[pt].image[Q].image;Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Wt.width,Wt.height,Vt,Tt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,Ft,Wt.width,Wt.height,0,Vt,Tt,Wt.data)}}else{Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Vt,Tt,St[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ft,Vt,Tt,St[Q]);for(let pt=0;pt<J.length;pt++){let ht=J[pt];Gt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Vt,Tt,ht.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,Ft,Vt,Tt,ht.image[Q])}}}g(v)&&d(i.TEXTURE_CUBE_MAP),nt.__version=at.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function Mt(P,v,K,it,at,nt){let Lt=r.convert(K.format,K.colorSpace),_t=r.convert(K.type),Et=A(K.internalFormat,Lt,_t,K.colorSpace),te=n.get(v),ot=n.get(K);if(ot.__renderTarget=v,!te.__hasExternalTextures){let St=Math.max(1,v.width>>nt),It=Math.max(1,v.height>>nt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,Et,St,It,v.depth,0,Lt,_t,null):e.texImage2D(at,nt,Et,St,It,0,Lt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,at,ot.__webglTexture,0,Qt(v)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,at,ot.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(P,v,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){let it=v.depthTexture,at=it&&it.isDepthTexture?it.type:null,nt=S(v.stencilBuffer,at),Lt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=Qt(v);re(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,nt,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,nt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,nt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,P)}else{let it=v.textures;for(let at=0;at<it.length;at++){let nt=it[at],Lt=r.convert(nt.format,nt.colorSpace),_t=r.convert(nt.type),Et=A(nt.internalFormat,Lt,_t,nt.colorSpace),te=Qt(v);K&&re(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Et,v.width,v.height):re(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Et,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Et,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(P,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(v.depthTexture);it.__renderTarget=v,(!it.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),st(v.depthTexture,0);let at=it.__webglTexture,nt=Qt(v);if(v.depthTexture.format===wa)re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(v.depthTexture.format===Ia)re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Ot(P){let v=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),it){let at=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,it.removeEventListener("dispose",at)};it.addEventListener("dispose",at),v.__depthDisposeCallback=at}v.__boundDepthTexture=it}if(P.depthTexture&&!v.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Bt(v.__webglFramebuffer,P)}else if(K){v.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[it]),v.__webglDepthbuffer[it]===void 0)v.__webglDepthbuffer[it]=i.createRenderbuffer(),gt(v.__webglDepthbuffer[it],P,!1);else{let at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),gt(v.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(P,v,K){let it=n.get(P);v!==void 0&&Mt(it.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ot(P)}function ge(P){let v=P.texture,K=n.get(P),it=n.get(v);P.addEventListener("dispose",I);let at=P.textures,nt=P.isWebGLCubeRenderTarget===!0,Lt=at.length>1;if(Lt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=v.version,s.memory.textures++),nt){K.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(v.mipmaps&&v.mipmaps.length>0){K.__webglFramebuffer[_t]=[];for(let Et=0;Et<v.mipmaps.length;Et++)K.__webglFramebuffer[_t][Et]=i.createFramebuffer()}else K.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){K.__webglFramebuffer=[];for(let _t=0;_t<v.mipmaps.length;_t++)K.__webglFramebuffer[_t]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let _t=0,Et=at.length;_t<Et;_t++){let te=n.get(at[_t]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),s.memory.textures++)}if(P.samples>0&&re(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let _t=0;_t<at.length;_t++){let Et=at[_t];K.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[_t]);let te=r.convert(Et.format,Et.colorSpace),ot=r.convert(Et.type),St=A(Et.internalFormat,te,ot,Et.colorSpace,P.isXRRenderTarget===!0),It=Qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,St,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,K.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(K.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,v);for(let _t=0;_t<6;_t++)if(v.mipmaps&&v.mipmaps.length>0)for(let Et=0;Et<v.mipmaps.length;Et++)Mt(K.__webglFramebuffer[_t][Et],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Et);else Mt(K.__webglFramebuffer[_t],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(v)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let _t=0,Et=at.length;_t<Et;_t++){let te=at[_t],ot=n.get(te);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Nt(i.TEXTURE_2D,te),Mt(K.__webglFramebuffer,P,te,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),g(te)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,it.__webglTexture),Nt(_t,v),v.mipmaps&&v.mipmaps.length>0)for(let Et=0;Et<v.mipmaps.length;Et++)Mt(K.__webglFramebuffer[Et],P,v,i.COLOR_ATTACHMENT0,_t,Et);else Mt(K.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,_t,0);g(v)&&d(_t),e.unbindTexture()}P.depthBuffer&&Ot(P)}function Jt(P){let v=P.textures;for(let K=0,it=v.length;K<it;K++){let at=v[K];if(g(at)){let nt=T(P),Lt=n.get(at).__webglTexture;e.bindTexture(nt,Lt),d(nt),e.unbindTexture()}}}let Se=[],V=[];function Oe(P){if(P.samples>0){if(re(P)===!1){let v=P.textures,K=P.width,it=P.height,at=i.COLOR_BUFFER_BIT,nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(P),_t=v.length>1;if(_t)for(let Et=0;Et<v.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Et=0;Et<v.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Et]);let te=n.get(v[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,K,it,0,0,K,it,at,i.NEAREST),l===!0&&(Se.length=0,V.length=0,Se.push(i.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Se.push(nt),V.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Et=0;Et<v.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Et]);let te=n.get(v[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Qt(P){return Math.min(a.maxSamples,P.samples)}function re(P){let v=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ut(P){let v=s.render.frame;u.get(P)!==v&&(u.set(P,v),P.update())}function ne(P,v){let K=P.colorSpace,it=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Ba&&K!==bi&&(ue.getTransfer(K)===xe?(it!==Pn||at!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),v}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=j,this.resetTextureUnits=Y,this.setTexture2D=st,this.setTexture2DArray=et,this.setTexture3D=ft,this.setTextureCube=$,this.rebindTextures=jt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=re}function Ty(i,t){function e(n,a=bi){let r,s=ue.getTransfer(a);if(n===ii)return i.UNSIGNED_BYTE;if(n===ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.BYTE;if(n===bu)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===fh)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===_r)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===wu)return i.RGB;if(n===Pn)return i.RGBA;if(n===Eu)return i.LUMINANCE;if(n===Tu)return i.LUMINANCE_ALPHA;if(n===wa)return i.DEPTH_COMPONENT;if(n===Ia)return i.DEPTH_STENCIL;if(n===gh)return i.RED;if(n===yh)return i.RED_INTEGER;if(n===Au)return i.RG;if(n===_h)return i.RG_INTEGER;if(n===vh)return i.RGBA_INTEGER;if(n===Qr||n===ts||n===es||n===ns)if(s===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ts)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===es)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===sl||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===sl)return s===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===hl||n===cl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===yl||n===_l||n===vl||n===xl||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return s===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===is||n===Ml||n===Sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===is)return s===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ru||n===wl||n===El||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===is)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hl=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Mi=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ay={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){s=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),d=this._getHandJoint(h,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,y=.005;h.inputState.pinching&&p>m+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=m-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ay)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,Vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let a=new sn,r=t.properties.get(a);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fn({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends ai{constructor(t,e){super();let n=this,a=null,r=1,s=null,o="local-floor",l=1,h=null,u=null,f=null,p=null,m=null,y=null,x=new Vl,g=e.getContextAttributes(),d=null,T=null,A=[],S=[],O=new mt,_=null,I=new $e;I.viewport=new Te;let B=new $e;B.viewport=new Te;let E=[I,B],b=new Hl,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=A[Z];return ct===void 0&&(ct=new or,A[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=A[Z];return ct===void 0&&(ct=new or,A[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=A[Z];return ct===void 0&&(ct=new or,A[Z]=ct),ct.getHandSpace()};function j(Z){let ct=S.indexOf(Z.inputSource);if(ct===-1)return;let Mt=A[ct];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,h||s),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function tt(){a.removeEventListener("select",j),a.removeEventListener("selectstart",j),a.removeEventListener("selectend",j),a.removeEventListener("squeeze",j),a.removeEventListener("squeezestart",j),a.removeEventListener("squeezeend",j),a.removeEventListener("end",tt),a.removeEventListener("inputsourceschange",st);for(let Z=0;Z<A.length;Z++){let ct=S[Z];ct!==null&&(S[Z]=null,A[Z].disconnect(ct))}D=null,Y=null,x.reset(),t.setRenderTarget(d),m=null,p=null,f=null,a=null,T=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||s},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(d=t.getRenderTarget(),a.addEventListener("select",j),a.addEventListener("selectstart",j),a.addEventListener("selectend",j),a.addEventListener("squeeze",j),a.addEventListener("squeezestart",j),a.addEventListener("squeezeend",j),a.addEventListener("end",tt),a.addEventListener("inputsourceschange",st),g.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(O),a.renderState.layers===void 0){let ct={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(a,e,ct),a.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new ri(m.framebufferWidth,m.framebufferHeight,{format:Pn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ct=null,Mt=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=g.stencil?Ia:wa,Mt=g.stencil?Pa:Wi);let Bt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};f=new XRWebGLBinding(a,e),p=f.createProjectionLayer(Bt),a.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),T=new ri(p.textureWidth,p.textureHeight,{format:Pn,type:ii,depthTexture:new ms(p.textureWidth,p.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,s=await a.requestReferenceSpace(o),$t.setContext(a),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(Z){for(let ct=0;ct<Z.removed.length;ct++){let Mt=Z.removed[ct],gt=S.indexOf(Mt);gt>=0&&(S[gt]=null,A[gt].disconnect(Mt))}for(let ct=0;ct<Z.added.length;ct++){let Mt=Z.added[ct],gt=S.indexOf(Mt);if(gt===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=S.length){S.push(Mt),gt=Ot;break}else if(S[Ot]===null){S[Ot]=Mt,gt=Ot;break}if(gt===-1)break}let Bt=A[gt];Bt&&Bt.connect(Mt)}}let et=new N,ft=new N;function $(Z,ct,Mt){et.setFromMatrixPosition(ct.matrixWorld),ft.setFromMatrixPosition(Mt.matrixWorld);let gt=et.distanceTo(ft),Bt=ct.projectionMatrix.elements,Ot=Mt.projectionMatrix.elements,jt=Bt[14]/(Bt[10]-1),ge=Bt[14]/(Bt[10]+1),Jt=(Bt[9]+1)/Bt[5],Se=(Bt[9]-1)/Bt[5],V=(Bt[8]-1)/Bt[0],Oe=(Ot[8]+1)/Ot[0],Qt=jt*V,re=jt*Oe,Ut=gt/(-V+Oe),ne=Ut*-V;if(ct.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ne),Z.translateZ(Ut),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Bt[10]===-1)Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let Rt=jt+Ut,P=ge+Ut,v=Qt-ne,K=re+(gt-ne),it=Jt*ge/P*Rt,at=Se*ge/P*Rt;Z.projectionMatrix.makePerspective(v,K,it,at,Rt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function xt(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let ct=Z.near,Mt=Z.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),b.near=B.near=I.near=ct,b.far=B.far=I.far=Mt,(D!==b.near||Y!==b.far)&&(a.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,Y=b.far),I.layers.mask=Z.layers.mask|2,B.layers.mask=Z.layers.mask|4,b.layers.mask=I.layers.mask|B.layers.mask;let gt=Z.parent,Bt=b.cameras;xt(b,gt);for(let Ot=0;Ot<Bt.length;Ot++)xt(Bt[Ot],gt);Bt.length===2?$(b,I,B):b.projectionMatrix.copy(I.projectionMatrix),wt(Z,b,gt)};function wt(Z,ct,Mt){Mt===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ur*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let q=null;function Nt(Z,ct){if(u=ct.getViewerPose(h||s),y=ct,u!==null){let Mt=u.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let gt=!1;Mt.length!==b.cameras.length&&(b.cameras.length=0,gt=!0);for(let Ot=0;Ot<Mt.length;Ot++){let jt=Mt[Ot],ge=null;if(m!==null)ge=m.getViewport(jt);else{let Se=f.getViewSubImage(p,jt);ge=Se.viewport,Ot===0&&(t.setRenderTargetTextures(T,Se.colorTexture,p.ignoreDepthValues?void 0:Se.depthStencilTexture),t.setRenderTarget(T))}let Jt=E[Ot];Jt===void 0&&(Jt=new $e,Jt.layers.enable(Ot),Jt.viewport=new Te,E[Ot]=Jt),Jt.matrix.fromArray(jt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(jt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(ge.x,ge.y,ge.width,ge.height),Ot===0&&(b.matrix.copy(Jt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),gt===!0&&b.cameras.push(Jt)}let Bt=a.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){let Ot=f.getDepthInformation(Mt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,a.renderState)}}for(let Mt=0;Mt<A.length;Mt++){let gt=S[Mt],Bt=A[Mt];gt!==null&&Bt!==void 0&&Bt.update(gt,ct,h||s)}q&&q(Z,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),y=null}let $t=new Uu;$t.setAnimationLoop(Nt),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},Bi=new On,Py=new _e;function Iy(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Du(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function a(g,d,T,A,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),u(g,d)):d.isMeshStandardMaterial?(r(g,d),p(g,d),d.isMeshPhysicalMaterial&&m(g,d,S)):d.isMeshMatcapMaterial?(r(g,d),y(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(s(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,T,A):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===rn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===rn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let T=t.get(d),A=T.envMap,S=T.envMapRotation;A&&(g.envMap.value=A,Bi.copy(S),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),g.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(Bi)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function s(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,T,A){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*T,g.scale.value=A*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function p(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,T){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===rn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let T=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function ky(i,t,e,n){let a={},r={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,A){let S=A.program;n.uniformBlockBinding(T,S)}function h(T,A){let S=a[T.id];S===void 0&&(y(T),S=u(T),a[T.id]=S,T.addEventListener("dispose",g));let O=A.program;n.updateUBOMapping(T,O);let _=t.render.frame;r[T.id]!==_&&(p(T),r[T.id]=_)}function u(T){let A=f();T.__bindingPointIndex=A;let S=i.createBuffer(),O=T.__size,_=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,O,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,S),S}function f(){for(let T=0;T<o;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){let A=a[T.id],S=T.uniforms,O=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,I=S.length;_<I;_++){let B=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,b=B.length;E<b;E++){let D=B[E];if(m(D,_,E,O)===!0){let Y=D.__offset,j=Array.isArray(D.value)?D.value:[D.value],tt=0;for(let st=0;st<j.length;st++){let et=j[st],ft=x(et);typeof et=="number"||typeof et=="boolean"?(D.__data[0]=et,i.bufferSubData(i.UNIFORM_BUFFER,Y+tt,D.__data)):et.isMatrix3?(D.__data[0]=et.elements[0],D.__data[1]=et.elements[1],D.__data[2]=et.elements[2],D.__data[3]=0,D.__data[4]=et.elements[3],D.__data[5]=et.elements[4],D.__data[6]=et.elements[5],D.__data[7]=0,D.__data[8]=et.elements[6],D.__data[9]=et.elements[7],D.__data[10]=et.elements[8],D.__data[11]=0):(et.toArray(D.__data,tt),tt+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,A,S,O){let _=T.value,I=A+"_"+S;if(O[I]===void 0)return typeof _=="number"||typeof _=="boolean"?O[I]=_:O[I]=_.clone(),!0;{let B=O[I];if(typeof _=="number"||typeof _=="boolean"){if(B!==_)return O[I]=_,!0}else if(B.equals(_)===!1)return B.copy(_),!0}return!1}function y(T){let A=T.uniforms,S=0,O=16;for(let I=0,B=A.length;I<B;I++){let E=Array.isArray(A[I])?A[I]:[A[I]];for(let b=0,D=E.length;b<D;b++){let Y=E[b],j=Array.isArray(Y.value)?Y.value:[Y.value];for(let tt=0,st=j.length;tt<st;tt++){let et=j[tt],ft=x(et),$=S%O,xt=$%ft.boundary,wt=$+xt;S+=xt,wt!==0&&O-wt<ft.storage&&(S+=O-wt),Y.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=ft.storage}}}let _=S%O;return _>0&&(S+=O-_),T.__size=S,T.__cache={},this}function x(T){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=48,A.storage=48):T.isMatrix4?(A.boundary=64,A.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),A}function g(T){let A=T.target;A.removeEventListener("dispose",g);let S=s.indexOf(A.__bindingPointIndex);s.splice(S,1),i.deleteBuffer(a[A.id]),delete a[A.id],delete r[A.id]}function d(){for(let T in a)i.deleteBuffer(a[T]);s=[],a={},r={}}return{bind:l,update:h,dispose:d}}var gs=class{constructor(t={}){let{canvas:e=Uf(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=s;let y=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,T=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=wi,this.toneMappingExposure=1;let S=this,O=!1,_=0,I=0,B=null,E=-1,b=null,D=new Te,Y=new Te,j=null,tt=new ae(0),st=0,et=e.width,ft=e.height,$=1,xt=null,wt=null,q=new Te(0,0,et,ft),Nt=new Te(0,0,et,ft),$t=!1,Z=new fr,ct=!1,Mt=!1,gt=new _e,Bt=new _e,Ot=new N,jt=new Te,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Se(){return B===null?$:1}let V=n;function Oe(M,H){return e.getContext(M,H)}try{let M={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${uh}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),V===null){let H="webgl2";if(V=Oe(H,M),V===null)throw Oe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Qt,re,Ut,ne,Rt,P,v,K,it,at,nt,Lt,_t,Et,te,ot,St,It,Vt,Tt,Ft,Gt,de,F;function yt(){Qt=new Yg(V),Qt.init(),Gt=new Ty(V,Qt),re=new Vg(V,Qt,t,Gt),Ut=new Sy(V,Qt),re.reverseDepthBuffer&&p&&Ut.buffers.depth.setReversed(!0),ne=new Jg(V),Rt=new cy,P=new Ey(V,Qt,Ut,Rt,re,Gt,ne),v=new Wg(S),K=new jg(S),it=new ap(V),de=new zg(V,it),at=new qg(V,it,ne,de),nt=new Qg(V,at,it,ne),Vt=new Zg(V,re,P),ot=new Gg(Rt),Lt=new hy(S,v,K,Qt,re,de,ot),_t=new Iy(S,Rt),Et=new dy,te=new _y(Qt),It=new Fg(S,v,K,Ut,nt,m,l),St=new by(S,nt,re),F=new ky(V,ne,re,Ut),Tt=new Hg(V,Qt,ne),Ft=new $g(V,Qt,ne),ne.programs=Lt.programs,S.capabilities=re,S.extensions=Qt,S.properties=Rt,S.renderLists=Et,S.shadowMap=St,S.state=Ut,S.info=ne}yt();let J=new Gl(S,V);this.xr=J,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let M=Qt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Qt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(M){M!==void 0&&($=M,this.setSize(et,ft,!1))},this.getSize=function(M){return M.set(et,ft)},this.setSize=function(M,H,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=M,ft=H,e.width=Math.floor(M*$),e.height=Math.floor(H*$),X===!0&&(e.style.width=M+"px",e.style.height=H+"px"),this.setViewport(0,0,M,H)},this.getDrawingBufferSize=function(M){return M.set(et*$,ft*$).floor()},this.setDrawingBufferSize=function(M,H,X){et=M,ft=H,$=X,e.width=Math.floor(M*X),e.height=Math.floor(H*X),this.setViewport(0,0,M,H)},this.getCurrentViewport=function(M){return M.copy(D)},this.getViewport=function(M){return M.copy(q)},this.setViewport=function(M,H,X,W){M.isVector4?q.set(M.x,M.y,M.z,M.w):q.set(M,H,X,W),Ut.viewport(D.copy(q).multiplyScalar($).round())},this.getScissor=function(M){return M.copy(Nt)},this.setScissor=function(M,H,X,W){M.isVector4?Nt.set(M.x,M.y,M.z,M.w):Nt.set(M,H,X,W),Ut.scissor(Y.copy(Nt).multiplyScalar($).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(M){Ut.setScissorTest($t=M)},this.setOpaqueSort=function(M){xt=M},this.setTransparentSort=function(M){wt=M},this.getClearColor=function(M){return M.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(M=!0,H=!0,X=!0){let W=0;if(M){let G=!1;if(B!==null){let dt=B.texture.format;G=dt===vh||dt===_h||dt===yh}if(G){let dt=B.texture.type,bt=dt===ii||dt===Wi||dt===cr||dt===Pa||dt===ph||dt===mh,kt=It.getClearColor(),Pt=It.getClearAlpha(),zt=kt.r,Kt=kt.g,At=kt.b;bt?(y[0]=zt,y[1]=Kt,y[2]=At,y[3]=Pt,V.clearBufferuiv(V.COLOR,0,y)):(x[0]=zt,x[1]=Kt,x[2]=At,x[3]=Pt,V.clearBufferiv(V.COLOR,0,x))}else W|=V.COLOR_BUFFER_BIT}H&&(W|=V.DEPTH_BUFFER_BIT),X&&(W|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Et.dispose(),te.dispose(),Rt.dispose(),v.dispose(),K.dispose(),nt.dispose(),de.dispose(),F.dispose(),Lt.dispose(),J.dispose(),J.removeEventListener("sessionstart",oi),J.removeEventListener("sessionend",pn),Ne.stop()};function Q(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let M=ne.autoReset,H=St.enabled,X=St.autoUpdate,W=St.needsUpdate,G=St.type;yt(),ne.autoReset=M,St.enabled=H,St.autoUpdate=X,St.needsUpdate=W,St.type=G}function ht(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Wt(M){let H=M.target;H.removeEventListener("dispose",Wt),ye(H)}function ye(M){Ee(M),Rt.remove(M)}function Ee(M){let H=Rt.get(M).programs;H!==void 0&&(H.forEach(function(X){Lt.releaseProgram(X)}),M.isShaderMaterial&&Lt.releaseShaderCache(M))}this.renderBufferDirect=function(M,H,X,W,G,dt){H===null&&(H=ge);let bt=G.isMesh&&G.matrixWorld.determinant()<0,kt=Ti(M,H,X,W,G);Ut.setMaterial(W,bt);let Pt=X.index,zt=1;if(W.wireframe===!0){if(Pt=at.getWireframeAttribute(X),Pt===void 0)return;zt=2}let Kt=X.drawRange,At=X.attributes.position,Xt=Kt.start*zt,ie=(Kt.start+Kt.count)*zt;dt!==null&&(Xt=Math.max(Xt,dt.start*zt),ie=Math.min(ie,(dt.start+dt.count)*zt)),Pt!==null?(Xt=Math.max(Xt,0),ie=Math.min(ie,Pt.count)):At!=null&&(Xt=Math.max(Xt,0),ie=Math.min(ie,At.count));let le=ie-Xt;if(le<0||le===1/0)return;de.setup(G,W,kt,X,Pt);let Ue,he=Tt;if(Pt!==null&&(Ue=it.get(Pt),he=Ft,he.setIndex(Ue)),G.isMesh)W.wireframe===!0?(Ut.setLineWidth(W.wireframeLinewidth*Se()),he.setMode(V.LINES)):he.setMode(V.TRIANGLES);else if(G.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),Ut.setLineWidth(Dt*Se()),G.isLineSegments?he.setMode(V.LINES):G.isLineLoop?he.setMode(V.LINE_LOOP):he.setMode(V.LINE_STRIP)}else G.isPoints?he.setMode(V.POINTS):G.isSprite&&he.setMode(V.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)he.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Dt=G._multiDrawStarts,Sn=G._multiDrawCounts,fe=G._multiDrawCount,hn=Pt?it.get(Pt).bytesPerElement:1,kn=Rt.get(W).currentProgram.getUniforms();for(let Fe=0;Fe<fe;Fe++)kn.setValue(V,"_gl_DrawID",Fe),he.render(Dt[Fe]/hn,Sn[Fe])}else if(G.isInstancedMesh)he.renderInstances(Xt,le,G.count);else if(X.isInstancedBufferGeometry){let Dt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Sn=Math.min(X.instanceCount,Dt);he.renderInstances(Xt,le,Sn)}else he.render(Xt,le)};function oe(M,H,X){M.transparent===!0&&M.side===bn&&M.forceSinglePass===!1?(M.side=rn,M.needsUpdate=!0,gn(M,H,X),M.side=Ei,M.needsUpdate=!0,gn(M,H,X),M.side=bn):gn(M,H,X)}this.compile=function(M,H,X=null){X===null&&(X=M),d=te.get(X),d.init(H),A.push(d),X.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),M!==X&&M.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();let W=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let dt=G.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let kt=dt[bt];oe(kt,X,G),W.add(kt)}else oe(dt,X,G),W.add(dt)}),A.pop(),d=null,W},this.compileAsync=function(M,H,X=null){let W=this.compile(M,H,X);return new Promise(G=>{function dt(){if(W.forEach(function(bt){Rt.get(bt).currentProgram.isReady()&&W.delete(bt)}),W.size===0){G(M);return}setTimeout(dt,10)}Qt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ut=null;function Ze(M){ut&&ut(M)}function oi(){Ne.stop()}function pn(){Ne.start()}let Ne=new Uu;Ne.setAnimationLoop(Ze),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(M){ut=M,J.setAnimationLoop(M),M===null?Ne.stop():Ne.start()},J.addEventListener("sessionstart",oi),J.addEventListener("sessionend",pn),this.render=function(M,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,H,B),d=te.get(M,A.length),d.init(H),A.push(d),Bt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Z.setFromProjectionMatrix(Bt),Mt=this.localClippingEnabled,ct=ot.init(this.clippingPlanes,Mt),g=Et.get(M,T.length),g.init(),T.push(g),J.enabled===!0&&J.isPresenting===!0){let dt=S.xr.getDepthSensingMesh();dt!==null&&li(dt,H,-1/0,S.sortObjects)}li(M,H,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(xt,wt),Jt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Jt&&It.addToRenderList(g,M),this.info.render.frame++,ct===!0&&ot.beginShadows();let X=d.state.shadowsArray;St.render(X,M,H),ct===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,G=g.transmissive;if(d.setupLights(),H.isArrayCamera){let dt=H.cameras;if(G.length>0)for(let bt=0,kt=dt.length;bt<kt;bt++){let Pt=dt[bt];hi(W,G,M,Pt)}Jt&&It.render(M);for(let bt=0,kt=dt.length;bt<kt;bt++){let Pt=dt[bt];mn(g,M,Pt,Pt.viewport)}}else G.length>0&&hi(W,G,M,H),Jt&&It.render(M),mn(g,M,H);B!==null&&(P.updateMultisampleRenderTarget(B),P.updateRenderTargetMipmap(B)),M.isScene===!0&&M.onAfterRender(S,M,H),de.resetDefaultState(),E=-1,b=null,A.pop(),A.length>0?(d=A[A.length-1],ct===!0&&ot.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function li(M,H,X,W){if(M.visible===!1)return;if(M.layers.test(H.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(H);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Z.intersectsSprite(M)){W&&jt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Bt);let bt=nt.update(M),kt=M.material;kt.visible&&g.push(M,bt,kt,X,jt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Z.intersectsObject(M))){let bt=nt.update(M),kt=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),jt.copy(M.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),jt.copy(bt.boundingSphere.center)),jt.applyMatrix4(M.matrixWorld).applyMatrix4(Bt)),Array.isArray(kt)){let Pt=bt.groups;for(let zt=0,Kt=Pt.length;zt<Kt;zt++){let At=Pt[zt],Xt=kt[At.materialIndex];Xt&&Xt.visible&&g.push(M,bt,Xt,X,jt.z,At)}}else kt.visible&&g.push(M,bt,kt,X,jt.z,null)}}let dt=M.children;for(let bt=0,kt=dt.length;bt<kt;bt++)li(dt[bt],H,X,W)}function mn(M,H,X,W){let G=M.opaque,dt=M.transmissive,bt=M.transparent;d.setupLightsView(X),ct===!0&&ot.setGlobalState(S.clippingPlanes,X),W&&Ut.viewport(D.copy(W)),G.length>0&&Vn(G,H,X),dt.length>0&&Vn(dt,H,X),bt.length>0&&Vn(bt,H,X),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function hi(M,H,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new ri(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?_r:ii,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let dt=d.state.transmissionRenderTarget[W.id],bt=W.viewport||D;dt.setSize(bt.z,bt.w);let kt=S.getRenderTarget();S.setRenderTarget(dt),S.getClearColor(tt),st=S.getClearAlpha(),st<1&&S.setClearColor(16777215,.5),S.clear(),Jt&&It.render(X);let Pt=S.toneMapping;S.toneMapping=wi;let zt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),ct===!0&&ot.setGlobalState(S.clippingPlanes,W),Vn(M,X,W),P.updateMultisampleRenderTarget(dt),P.updateRenderTargetMipmap(dt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let At=0,Xt=H.length;At<Xt;At++){let ie=H[At],le=ie.object,Ue=ie.geometry,he=ie.material,Dt=ie.group;if(he.side===bn&&le.layers.test(W.layers)){let Sn=he.side;he.side=rn,he.needsUpdate=!0,xr(le,X,W,Ue,he,Dt),he.side=Sn,he.needsUpdate=!0,Kt=!0}}Kt===!0&&(P.updateMultisampleRenderTarget(dt),P.updateRenderTargetMipmap(dt))}S.setRenderTarget(kt),S.setClearColor(tt,st),zt!==void 0&&(W.viewport=zt),S.toneMapping=Pt}function Vn(M,H,X){let W=H.isScene===!0?H.overrideMaterial:null;for(let G=0,dt=M.length;G<dt;G++){let bt=M[G],kt=bt.object,Pt=bt.geometry,zt=W===null?bt.material:W,Kt=bt.group;kt.layers.test(X.layers)&&xr(kt,H,X,Pt,zt,Kt)}}function xr(M,H,X,W,G,dt){M.onBeforeRender(S,H,X,W,G,dt),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(S,H,X,W,M,dt),G.transparent===!0&&G.side===bn&&G.forceSinglePass===!1?(G.side=rn,G.needsUpdate=!0,S.renderBufferDirect(X,H,W,G,M,dt),G.side=Ei,G.needsUpdate=!0,S.renderBufferDirect(X,H,W,G,M,dt),G.side=bn):S.renderBufferDirect(X,H,W,G,M,dt),M.onAfterRender(S,H,X,W,G,dt)}function gn(M,H,X){H.isScene!==!0&&(H=ge);let W=Rt.get(M),G=d.state.lights,dt=d.state.shadowsArray,bt=G.state.version,kt=Lt.getParameters(M,G.state,dt,H,X),Pt=Lt.getProgramCacheKey(kt),zt=W.programs;W.environment=M.isMeshStandardMaterial?H.environment:null,W.fog=H.fog,W.envMap=(M.isMeshStandardMaterial?K:v).get(M.envMap||W.environment),W.envMapRotation=W.environment!==null&&M.envMap===null?H.environmentRotation:M.envMapRotation,zt===void 0&&(M.addEventListener("dispose",Wt),zt=new Map,W.programs=zt);let Kt=zt.get(Pt);if(Kt!==void 0){if(W.currentProgram===Kt&&W.lightsStateVersion===bt)return Va(M,kt),Kt}else kt.uniforms=Lt.getUniforms(M),M.onBeforeCompile(kt,S),Kt=Lt.acquireProgram(kt,Pt),zt.set(Pt,Kt),W.uniforms=kt.uniforms;let At=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=ot.uniform),Va(M,kt),W.needsLights=Ga(M),W.lightsStateVersion=bt,W.needsLights&&(At.ambientLightColor.value=G.state.ambient,At.lightProbe.value=G.state.probe,At.directionalLights.value=G.state.directional,At.directionalLightShadows.value=G.state.directionalShadow,At.spotLights.value=G.state.spot,At.spotLightShadows.value=G.state.spotShadow,At.rectAreaLights.value=G.state.rectArea,At.ltc_1.value=G.state.rectAreaLTC1,At.ltc_2.value=G.state.rectAreaLTC2,At.pointLights.value=G.state.point,At.pointLightShadows.value=G.state.pointShadow,At.hemisphereLights.value=G.state.hemi,At.directionalShadowMap.value=G.state.directionalShadowMap,At.directionalShadowMatrix.value=G.state.directionalShadowMatrix,At.spotShadowMap.value=G.state.spotShadowMap,At.spotLightMatrix.value=G.state.spotLightMatrix,At.spotLightMap.value=G.state.spotLightMap,At.pointShadowMap.value=G.state.pointShadowMap,At.pointShadowMatrix.value=G.state.pointShadowMatrix),W.currentProgram=Kt,W.uniformsList=null,Kt}function Ha(M){if(M.uniformsList===null){let H=M.currentProgram.getUniforms();M.uniformsList=Ta.seqWithValue(H.seq,M.uniforms)}return M.uniformsList}function Va(M,H){let X=Rt.get(M);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.batchingColor=H.batchingColor,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.instancingMorph=H.instancingMorph,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}function Ti(M,H,X,W,G){H.isScene!==!0&&(H=ge),P.resetTextureUnits();let dt=H.fog,bt=W.isMeshStandardMaterial?H.environment:null,kt=B===null?S.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ba,Pt=(W.isMeshStandardMaterial?K:v).get(W.envMap||bt),zt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Kt=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),At=!!X.morphAttributes.position,Xt=!!X.morphAttributes.normal,ie=!!X.morphAttributes.color,le=wi;W.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(le=S.toneMapping);let Ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,he=Ue!==void 0?Ue.length:0,Dt=Rt.get(W),Sn=d.state.lights;if(ct===!0&&(Mt===!0||M!==b)){let Qe=M===b&&W.id===E;ot.setState(W,M,Qe)}let fe=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Sn.state.version||Dt.outputColorSpace!==kt||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Pt||W.fog===!0&&Dt.fog!==dt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ot.numPlanes||Dt.numIntersection!==ot.numIntersection)||Dt.vertexAlphas!==zt||Dt.vertexTangents!==Kt||Dt.morphTargets!==At||Dt.morphNormals!==Xt||Dt.morphColors!==ie||Dt.toneMapping!==le||Dt.morphTargetsCount!==he)&&(fe=!0):(fe=!0,Dt.__version=W.version);let hn=Dt.currentProgram;fe===!0&&(hn=gn(W,H,G));let kn=!1,Fe=!1,ci=!1,me=hn.getUniforms(),yn=Dt.uniforms;if(Ut.useProgram(hn.program)&&(kn=!0,Fe=!0,ci=!0),W.id!==E&&(E=W.id,Fe=!0),kn||b!==M){Ut.buffers.depth.getReversed()?(gt.copy(M.projectionMatrix),Of(gt),Ff(gt),me.setValue(V,"projectionMatrix",gt)):me.setValue(V,"projectionMatrix",M.projectionMatrix),me.setValue(V,"viewMatrix",M.matrixWorldInverse);let tn=me.map.cameraPosition;tn!==void 0&&tn.setValue(V,Ot.setFromMatrixPosition(M.matrixWorld)),re.logarithmicDepthBuffer&&me.setValue(V,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&me.setValue(V,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,Fe=!0,ci=!0)}if(G.isSkinnedMesh){me.setOptional(V,G,"bindMatrix"),me.setOptional(V,G,"bindMatrixInverse");let Qe=G.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),me.setValue(V,"boneTexture",Qe.boneTexture,P))}G.isBatchedMesh&&(me.setOptional(V,G,"batchingTexture"),me.setValue(V,"batchingTexture",G._matricesTexture,P),me.setOptional(V,G,"batchingIdTexture"),me.setValue(V,"batchingIdTexture",G._indirectTexture,P),me.setOptional(V,G,"batchingColorTexture"),G._colorsTexture!==null&&me.setValue(V,"batchingColorTexture",G._colorsTexture,P));let ui=X.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&Vt.update(G,X,hn),(Fe||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,me.setValue(V,"receiveShadow",G.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(yn.envMap.value=Pt,yn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&H.environment!==null&&(yn.envMapIntensity.value=H.environmentIntensity),Fe&&(me.setValue(V,"toneMappingExposure",S.toneMappingExposure),Dt.needsLights&&Ks(yn,ci),dt&&W.fog===!0&&_t.refreshFogUniforms(yn,dt),_t.refreshMaterialUniforms(yn,W,$,ft,d.state.transmissionRenderTarget[M.id]),Ta.upload(V,Ha(Dt),yn,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ta.upload(V,Ha(Dt),yn,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&me.setValue(V,"center",G.center),me.setValue(V,"modelViewMatrix",G.modelViewMatrix),me.setValue(V,"normalMatrix",G.normalMatrix),me.setValue(V,"modelMatrix",G.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Qe=W.uniformsGroups;for(let tn=0,We=Qe.length;tn<We;tn++){let Wa=Qe[tn];F.update(Wa,hn),F.bind(Wa,hn)}}return hn}function Ks(M,H){M.ambientLightColor.needsUpdate=H,M.lightProbe.needsUpdate=H,M.directionalLights.needsUpdate=H,M.directionalLightShadows.needsUpdate=H,M.pointLights.needsUpdate=H,M.pointLightShadows.needsUpdate=H,M.spotLights.needsUpdate=H,M.spotLightShadows.needsUpdate=H,M.rectAreaLights.needsUpdate=H,M.hemisphereLights.needsUpdate=H}function Ga(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(M,H,X){Rt.get(M.texture).__webglTexture=H,Rt.get(M.depthTexture).__webglTexture=X;let W=Rt.get(M);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=X===void 0,W.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,H){let X=Rt.get(M);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(M,H=0,X=0){B=M,_=H,I=X;let W=!0,G=null,dt=!1,bt=!1;if(M){let Pt=Rt.get(M);if(Pt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(V.FRAMEBUFFER,null),W=!1;else if(Pt.__webglFramebuffer===void 0)P.setupRenderTarget(M);else if(Pt.__hasExternalTextures)P.rebindTextures(M,Rt.get(M.texture).__webglTexture,Rt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let At=M.depthTexture;if(Pt.__boundDepthTexture!==At){if(At!==null&&Rt.has(At)&&(M.width!==At.image.width||M.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(M)}}let zt=M.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(bt=!0);let Kt=Rt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Kt[H])?G=Kt[H][X]:G=Kt[H],dt=!0):M.samples>0&&P.useMultisampledRTT(M)===!1?G=Rt.get(M).__webglMultisampledFramebuffer:Array.isArray(Kt)?G=Kt[X]:G=Kt,D.copy(M.viewport),Y.copy(M.scissor),j=M.scissorTest}else D.copy(q).multiplyScalar($).floor(),Y.copy(Nt).multiplyScalar($).floor(),j=$t;if(Ut.bindFramebuffer(V.FRAMEBUFFER,G)&&W&&Ut.drawBuffers(M,G),Ut.viewport(D),Ut.scissor(Y),Ut.setScissorTest(j),dt){let Pt=Rt.get(M.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pt.__webglTexture,X)}else if(bt){let Pt=Rt.get(M.texture),zt=H||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.__webglTexture,X||0,zt)}E=-1},this.readRenderTargetPixels=function(M,H,X,W,G,dt,bt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&bt!==void 0&&(kt=kt[bt]),kt){Ut.bindFramebuffer(V.FRAMEBUFFER,kt);try{let Pt=M.texture,zt=Pt.format,Kt=Pt.type;if(!re.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=M.width-W&&X>=0&&X<=M.height-G&&V.readPixels(H,X,W,G,Gt.convert(zt),Gt.convert(Kt),dt)}finally{let Pt=B!==null?Rt.get(B).__webglFramebuffer:null;Ut.bindFramebuffer(V.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(M,H,X,W,G,dt,bt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&bt!==void 0&&(kt=kt[bt]),kt){let Pt=M.texture,zt=Pt.format,Kt=Pt.type;if(!re.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=M.width-W&&X>=0&&X<=M.height-G){Ut.bindFramebuffer(V.FRAMEBUFFER,kt);let At=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,At),V.bufferData(V.PIXEL_PACK_BUFFER,dt.byteLength,V.STREAM_READ),V.readPixels(H,X,W,G,Gt.convert(zt),Gt.convert(Kt),0);let Xt=B!==null?Rt.get(B).__webglFramebuffer:null;Ut.bindFramebuffer(V.FRAMEBUFFER,Xt);let ie=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Bf(V,ie,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,At),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,dt),V.deleteBuffer(At),V.deleteSync(ie),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,H=null,X=0){M.isTexture!==!0&&(ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1]);let W=Math.pow(2,-X),G=Math.floor(M.image.width*W),dt=Math.floor(M.image.height*W),bt=H!==null?H.x:0,kt=H!==null?H.y:0;P.setTexture2D(M,0),V.copyTexSubImage2D(V.TEXTURE_2D,X,0,0,bt,kt,G,dt),Ut.unbindTexture()},this.copyTextureToTexture=function(M,H,X=null,W=null,G=0){M.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,M=arguments[1],H=arguments[2],G=arguments[3]||0,X=null);let dt,bt,kt,Pt,zt,Kt,At,Xt,ie,le=M.isCompressedTexture?M.mipmaps[G]:M.image;X!==null?(dt=X.max.x-X.min.x,bt=X.max.y-X.min.y,kt=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,zt=X.min.y,Kt=X.isBox3?X.min.z:0):(dt=le.width,bt=le.height,kt=le.depth||1,Pt=0,zt=0,Kt=0),W!==null?(At=W.x,Xt=W.y,ie=W.z):(At=0,Xt=0,ie=0);let Ue=Gt.convert(H.format),he=Gt.convert(H.type),Dt;H.isData3DTexture?(P.setTexture3D(H,0),Dt=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),Dt=V.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),Dt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let Sn=V.getParameter(V.UNPACK_ROW_LENGTH),fe=V.getParameter(V.UNPACK_IMAGE_HEIGHT),hn=V.getParameter(V.UNPACK_SKIP_PIXELS),kn=V.getParameter(V.UNPACK_SKIP_ROWS),Fe=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,le.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,le.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Pt),V.pixelStorei(V.UNPACK_SKIP_ROWS,zt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kt);let ci=M.isDataArrayTexture||M.isData3DTexture,me=H.isDataArrayTexture||H.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let yn=Rt.get(M),ui=Rt.get(H),Qe=Rt.get(yn.__renderTarget),tn=Rt.get(ui.__renderTarget);Ut.bindFramebuffer(V.READ_FRAMEBUFFER,Qe.__webglFramebuffer),Ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let We=0;We<kt;We++)ci&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Rt.get(M).__webglTexture,G,Kt+We),M.isDepthTexture?(me&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Rt.get(H).__webglTexture,G,ie+We),V.blitFramebuffer(Pt,zt,dt,bt,At,Xt,dt,bt,V.DEPTH_BUFFER_BIT,V.NEAREST)):me?V.copyTexSubImage3D(Dt,G,At,Xt,ie+We,Pt,zt,dt,bt):V.copyTexSubImage2D(Dt,G,At,Xt,ie+We,Pt,zt,dt,bt);Ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else me?M.isDataTexture||M.isData3DTexture?V.texSubImage3D(Dt,G,At,Xt,ie,dt,bt,kt,Ue,he,le.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Dt,G,At,Xt,ie,dt,bt,kt,Ue,le.data):V.texSubImage3D(Dt,G,At,Xt,ie,dt,bt,kt,Ue,he,le):M.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,G,At,Xt,dt,bt,Ue,he,le.data):M.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,G,At,Xt,le.width,le.height,Ue,le.data):V.texSubImage2D(V.TEXTURE_2D,G,At,Xt,dt,bt,Ue,he,le);V.pixelStorei(V.UNPACK_ROW_LENGTH,Sn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,fe),V.pixelStorei(V.UNPACK_SKIP_PIXELS,hn),V.pixelStorei(V.UNPACK_SKIP_ROWS,kn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Fe),G===0&&H.generateMipmaps&&V.generateMipmap(Dt),Ut.unbindTexture()},this.copyTextureToTexture3D=function(M,H,X=null,W=null,G=0){return M.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,W=arguments[1]||null,M=arguments[2],H=arguments[3],G=arguments[4]||0),ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,H,X,W,G)},this.initRenderTarget=function(M){Rt.get(M).__webglFramebuffer===void 0&&P.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?P.setTextureCube(M,0):M.isData3DTexture?P.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?P.setTexture2DArray(M,0):P.setTexture2D(M,0),Ut.unbindTexture()},this.resetState=function(){_=0,I=0,B=null,Ut.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var ys=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Wl=class extends sn{constructor(t=null,e=1,n=1,a,r,s,o,l,h=fn,u=fn,f,p){super(null,s,o,l,h,u,a,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class extends Ge{constructor(t,e,n,a=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xa=new _e,cu=new _e,$r=[],uu=new si,Ly=new _e,er=new Pe,nr=new Ki,vs=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,Ly)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xa),uu.copy(t.boundingBox).applyMatrix4(xa),this.boundingBox.union(uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xa),nr.copy(t.boundingSphere).applyMatrix4(xa),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,a=this.morphTexture.source.data.data,r=n.length+1,s=t*r+1;for(let o=0;o<n.length;o++)n[o]=a[s+o]}raycast(t,e){let n=this.matrixWorld,a=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,xa),cu.multiplyMatrices(n,xa),er.matrixWorld=cu,er.raycast(t,$r);for(let s=0,o=$r.length;s<o;s++){let l=$r[s];l.instanceId=r,l.object=this,e.push(l)}$r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wl(new Float32Array(a*this.count),a,this.count,gh,Bn));let r=this.morphTexture.source.data.data,s=0;for(let h=0;h<n.length;h++)s+=n[h];let o=this.geometry.morphTargetsRelative?1:1-s,l=a*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var xs=class extends sn{constructor(t,e,n,a,r,s,o,l,h){super(t,e,n,a,r,s,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,a=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(a),e.push(r),a=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),a=0,r=n.length,s;e?s=e:s=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),h=n[a]-s,h<0)o=a+1;else if(h>0)l=a-1;else{l=a;break}if(a=l,n[a]===s)return a/(r-1);let u=n[a],p=n[a+1]-u,m=(s-u)/p;return(a+m)/(r-1)}getTangent(t,e){let a=t-1e-4,r=t+1e-4;a<0&&(a=0),r>1&&(r=1);let s=this.getPoint(a),o=this.getPoint(r),l=e||(s.isVector2?new mt:new N);return l.copy(o).sub(s).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,a=[],r=[],s=[],o=new N,l=new _e;for(let m=0;m<=t;m++){let y=m/t;a[m]=this.getTangentAt(y,new N)}r[0]=new N,s[0]=new N;let h=Number.MAX_VALUE,u=Math.abs(a[0].x),f=Math.abs(a[0].y),p=Math.abs(a[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),p<=h&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),r[0].crossVectors(a[0],o),s[0].crossVectors(a[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),s[m]=s[m-1].clone(),o.crossVectors(a[m-1],a[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Ce(a[m-1].dot(a[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,y))}s[m].crossVectors(a[m],r[m])}if(e===!0){let m=Math.acos(Ce(r[0].dot(r[t]),-1,1));m/=t,a[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(l.makeRotationAxis(a[y],m*y)),s[y].crossVectors(a[y],r[y])}return{tangents:a,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},pr=class extends Mn{constructor(t=0,e=0,n=1,a=1,r=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,a=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(s?r=0:r=a),this.aClockwise===!0&&!s&&(r===a?r=-a:r=r-a);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=h-this.aY;l=p*u-m*f+this.aX,h=p*f+m*u+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kl=class extends pr{constructor(t,e,n,a,r,s){super(t,e,n,n,a,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let i=0,t=0,e=0,n=0;function a(r,s,o,l){i=r,t=o,e=-3*r+3*s-2*o-l,n=2*r-2*s+o+l}return{initCatmullRom:function(r,s,o,l,h){a(s,o,h*(o-r),h*(l-s))},initNonuniformCatmullRom:function(r,s,o,l,h,u,f){let p=(s-r)/h-(o-r)/(h+u)+(o-s)/u,m=(o-s)/u-(l-s)/(u+f)+(l-o)/f;p*=u,m*=u,a(s,o,p,m)},calc:function(r){let s=r*r,o=s*r;return i+t*r+e*s+n*o}}}var Jr=new N,Oo=new Mh,Fo=new Mh,zo=new Mh,Xl=class extends Mn{constructor(t=[],e=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=a}getPoint(t,e=new N){let n=e,a=this.points,r=a.length,s=(r-(this.closed?0:1))*t,o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=a[(o-1)%r]:(Jr.subVectors(a[0],a[1]).add(a[0]),h=Jr);let f=a[o%r],p=a[(o+1)%r];if(this.closed||o+2<r?u=a[(o+2)%r]:(Jr.subVectors(a[r-1],a[r-2]).add(a[r-1]),u=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(h.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(u),m);x<1e-4&&(x=1),y<1e-4&&(y=x),g<1e-4&&(g=x),Oo.initNonuniformCatmullRom(h.x,f.x,p.x,u.x,y,x,g),Fo.initNonuniformCatmullRom(h.y,f.y,p.y,u.y,y,x,g),zo.initNonuniformCatmullRom(h.z,f.z,p.z,u.z,y,x,g)}else this.curveType==="catmullrom"&&(Oo.initCatmullRom(h.x,f.x,p.x,u.x,this.tension),Fo.initCatmullRom(h.y,f.y,p.y,u.y,this.tension),zo.initCatmullRom(h.z,f.z,p.z,u.z,this.tension));return n.set(Oo.calc(l),Fo.calc(l),zo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let a=t.points[e];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let a=this.points[e];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let a=t.points[e];this.points.push(new N().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function du(i,t,e,n,a){let r=(n-t)*.5,s=(a-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+s)*l+(-3*e+3*n-2*r-s)*o+r*i+e}function Ny(i,t){let e=1-i;return e*e*t}function Dy(i,t){return 2*(1-i)*i*t}function Uy(i,t){return i*i*t}function lr(i,t,e,n){return Ny(i,t)+Dy(i,e)+Uy(i,n)}function By(i,t){let e=1-i;return e*e*e*t}function Oy(i,t){let e=1-i;return 3*e*e*i*t}function Fy(i,t){return 3*(1-i)*i*i*t}function zy(i,t){return i*i*i*t}function hr(i,t,e,n,a){return By(i,t)+Oy(i,e)+Fy(i,n)+zy(i,a)}var bs=class extends Mn{constructor(t=new mt,e=new mt,n=new mt,a=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new mt){let n=e,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(hr(t,a.x,r.x,s.x,o.x),hr(t,a.y,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jl=class extends Mn{constructor(t=new N,e=new N,n=new N,a=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new N){let n=e,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(hr(t,a.x,r.x,s.x,o.x),hr(t,a.y,r.y,s.y,o.y),hr(t,a.z,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ms=class extends Mn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends Mn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ss=class extends Mn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,a=this.v0,r=this.v1,s=this.v2;return n.set(lr(t,a.x,r.x,s.x),lr(t,a.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Mn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,a=this.v0,r=this.v1,s=this.v2;return n.set(lr(t,a.x,r.x,s.x),lr(t,a.y,r.y,s.y),lr(t,a.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ws=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,a=this.points,r=(a.length-1)*t,s=Math.floor(r),o=r-s,l=a[s===0?s:s-1],h=a[s],u=a[s>a.length-2?a.length-1:s+1],f=a[s>a.length-3?a.length-1:s+2];return n.set(du(o,l.x,h.x,u.x,f.x),du(o,l.y,h.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let a=t.points[e];this.points.push(a.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let a=this.points[e];t.points.push(a.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let a=t.points[e];this.points.push(new mt().fromArray(a))}return this}},fu=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:Xl,CubicBezierCurve:bs,CubicBezierCurve3:jl,EllipseCurve:pr,LineCurve:Ms,LineCurve3:Yl,QuadraticBezierCurve:Ss,QuadraticBezierCurve3:ql,SplineCurve:ws}),$l=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),a=this.getCurveLengths(),r=0;for(;r<a.length;){if(a[r]>=n){let s=a[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-s/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,a=this.curves.length;n<a;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let a=0,r=this.curves;a<r.length;a++){let s=r[a],o=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,l=s.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let a=t.curves[e];this.curves.push(a.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let a=this.curves[e];t.curves.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let a=t.curves[e];this.curves.push(new fu[a.type]().fromJSON(a))}return this}},Jl=class extends $l{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ms(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,a){let r=new Ss(this.currentPoint.clone(),new mt(t,e),new mt(n,a));return this.curves.push(r),this.currentPoint.set(n,a),this}bezierCurveTo(t,e,n,a,r,s){let o=new bs(this.currentPoint.clone(),new mt(t,e),new mt(n,a),new mt(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ws(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,a,r,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,a,r,s),this}absarc(t,e,n,a,r,s){return this.absellipse(t,e,n,n,a,r,s),this}ellipse(t,e,n,a,r,s,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,a,r,s,o,l),this}absellipse(t,e,n,a,r,s,o,l){let h=new pr(t,e,n,a,r,s,o,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Na=class i extends Be{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:a},e=Math.floor(e),a=Ce(a,0,Math.PI*2);let r=[],s=[],o=[],l=[],h=[],u=1/e,f=new N,p=new mt,m=new N,y=new N,x=new N,g=0,d=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:g=t[T+1].x-t[T].x,d=t[T+1].y-t[T].y,m.x=d*1,m.y=-g,m.z=d*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[T+1].x-t[T].x,d=t[T+1].y-t[T].y,m.x=d*1,m.y=-g,m.z=d*0,y.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(y)}for(let T=0;T<=e;T++){let A=n+T*u*a,S=Math.sin(A),O=Math.cos(A);for(let _=0;_<=t.length-1;_++){f.x=t[_].x*S,f.y=t[_].y,f.z=t[_].x*O,s.push(f.x,f.y,f.z),p.x=T/e,p.y=_/(t.length-1),o.push(p.x,p.y);let I=l[3*_+0]*S,B=l[3*_+1],E=l[3*_+0]*O;h.push(I,B,E)}}for(let T=0;T<e;T++)for(let A=0;A<t.length-1;A++){let S=A+T*t.length,O=S,_=S+t.length,I=S+t.length+1,B=S+1;r.push(O,_,B),r.push(I,B,_)}this.setIndex(r),this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(o,2)),this.setAttribute("normal",new pe(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},mr=class i extends Na{constructor(t=1,e=1,n=4,a=8){let r=new Jl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:a}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var $i=class i extends Be{constructor(t=1,e=1,n=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),r=Math.floor(r);let u=[],f=[],p=[],m=[],y=0,x=[],g=n/2,d=0;T(),s===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(m,2));function T(){let S=new N,O=new N,_=0,I=(e-t)/n;for(let B=0;B<=r;B++){let E=[],b=B/r,D=b*(e-t)+t;for(let Y=0;Y<=a;Y++){let j=Y/a,tt=j*l+o,st=Math.sin(tt),et=Math.cos(tt);O.x=D*st,O.y=-b*n+g,O.z=D*et,f.push(O.x,O.y,O.z),S.set(st,I,et).normalize(),p.push(S.x,S.y,S.z),m.push(j,1-b),E.push(y++)}x.push(E)}for(let B=0;B<a;B++)for(let E=0;E<r;E++){let b=x[E][B],D=x[E+1][B],Y=x[E+1][B+1],j=x[E][B+1];(t>0||E!==0)&&(u.push(b,D,j),_+=3),(e>0||E!==r-1)&&(u.push(D,Y,j),_+=3)}h.addGroup(d,_,0),d+=_}function A(S){let O=y,_=new mt,I=new N,B=0,E=S===!0?t:e,b=S===!0?1:-1;for(let Y=1;Y<=a;Y++)f.push(0,g*b,0),p.push(0,b,0),m.push(.5,.5),y++;let D=y;for(let Y=0;Y<=a;Y++){let tt=Y/a*l+o,st=Math.cos(tt),et=Math.sin(tt);I.x=E*et,I.y=g*b,I.z=E*st,f.push(I.x,I.y,I.z),p.push(0,b,0),_.x=st*.5+.5,_.y=et*.5*b+.5,m.push(_.x,_.y),y++}for(let Y=0;Y<a;Y++){let j=O+Y,tt=D+Y;S===!0?u.push(tt,tt+1,j):u.push(tt+1,tt,j),B+=3}h.addGroup(d,B,S===!0?1:2),d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Da=class i extends $i{constructor(t=1,e=1,n=32,a=1,r=!1,s=0,o=Math.PI*2){super(0,t,e,n,a,r,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:s,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gr=class i extends Be{constructor(t=[],e=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:a};let r=[],s=[];o(a),h(n),u(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let A=new N,S=new N,O=new N;for(let _=0;_<e.length;_+=3)m(e[_+0],A),m(e[_+1],S),m(e[_+2],O),l(A,S,O,T)}function l(T,A,S,O){let _=O+1,I=[];for(let B=0;B<=_;B++){I[B]=[];let E=T.clone().lerp(S,B/_),b=A.clone().lerp(S,B/_),D=_-B;for(let Y=0;Y<=D;Y++)Y===0&&B===_?I[B][Y]=E:I[B][Y]=E.clone().lerp(b,Y/D)}for(let B=0;B<_;B++)for(let E=0;E<2*(_-B)-1;E++){let b=Math.floor(E/2);E%2===0?(p(I[B][b+1]),p(I[B+1][b]),p(I[B][b])):(p(I[B][b+1]),p(I[B+1][b+1]),p(I[B+1][b]))}}function h(T){let A=new N;for(let S=0;S<r.length;S+=3)A.x=r[S+0],A.y=r[S+1],A.z=r[S+2],A.normalize().multiplyScalar(T),r[S+0]=A.x,r[S+1]=A.y,r[S+2]=A.z}function u(){let T=new N;for(let A=0;A<r.length;A+=3){T.x=r[A+0],T.y=r[A+1],T.z=r[A+2];let S=g(T)/2/Math.PI+.5,O=d(T)/Math.PI+.5;s.push(S,1-O)}y(),f()}function f(){for(let T=0;T<s.length;T+=6){let A=s[T+0],S=s[T+2],O=s[T+4],_=Math.max(A,S,O),I=Math.min(A,S,O);_>.9&&I<.1&&(A<.2&&(s[T+0]+=1),S<.2&&(s[T+2]+=1),O<.2&&(s[T+4]+=1))}}function p(T){r.push(T.x,T.y,T.z)}function m(T,A){let S=T*3;A.x=t[S+0],A.y=t[S+1],A.z=t[S+2]}function y(){let T=new N,A=new N,S=new N,O=new N,_=new mt,I=new mt,B=new mt;for(let E=0,b=0;E<r.length;E+=9,b+=6){T.set(r[E+0],r[E+1],r[E+2]),A.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),_.set(s[b+0],s[b+1]),I.set(s[b+2],s[b+3]),B.set(s[b+4],s[b+5]),O.copy(T).add(A).add(S).divideScalar(3);let D=g(O);x(_,b+0,T,D),x(I,b+2,A,D),x(B,b+4,S,D)}}function x(T,A,S,O){O<0&&T.x===1&&(s[A]=T.x-1),S.x===0&&S.z===0&&(s[A]=O/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function d(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Es=class i extends gr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,a=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-n,0,-a,n,0,a,-n,0,a,n,-a,-n,0,-a,n,0,a,-n,0,a,n,0,-n,0,-a,n,0,-a,-n,0,a,n,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,s,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ts=class i extends gr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,a,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},As=class i extends Be{constructor(t=.5,e=1,n=32,a=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:a,thetaStart:r,thetaLength:s},n=Math.max(3,n),a=Math.max(1,a);let o=[],l=[],h=[],u=[],f=t,p=(e-t)/a,m=new N,y=new mt;for(let x=0;x<=a;x++){for(let g=0;g<=n;g++){let d=r+g/n*s;m.x=f*Math.cos(d),m.y=f*Math.sin(d),l.push(m.x,m.y,m.z),h.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,u.push(y.x,y.y)}f+=p}for(let x=0;x<a;x++){let g=x*(n+1);for(let d=0;d<n;d++){let T=d+g,A=T,S=T+n+1,O=T+n+2,_=T+1;o.push(A,S,_),o.push(S,O,_)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Rs=class i extends Be{constructor(t=1,e=32,n=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),h=0,u=[],f=new N,p=new N,m=[],y=[],x=[],g=[];for(let d=0;d<=n;d++){let T=[],A=d/n,S=0;d===0&&s===0?S=.5/e:d===n&&l===Math.PI&&(S=-.5/e);for(let O=0;O<=e;O++){let _=O/e;f.x=-t*Math.cos(a+_*r)*Math.sin(s+A*o),f.y=t*Math.cos(s+A*o),f.z=t*Math.sin(a+_*r)*Math.sin(s+A*o),y.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),g.push(_+S,1-A),T.push(h++)}u.push(T)}for(let d=0;d<n;d++)for(let T=0;T<e;T++){let A=u[d][T+1],S=u[d][T],O=u[d+1][T],_=u[d+1][T+1];(d!==0||s>0)&&m.push(A,S,_),(d!==n-1||l<Math.PI)&&m.push(S,O,_)}this.setIndex(m),this.setAttribute("position",new pe(y,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cs=class i extends gr{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,a,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ps=class i extends Be{constructor(t=1,e=.4,n=12,a=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:a,arc:r},n=Math.floor(n),a=Math.floor(a);let s=[],o=[],l=[],h=[],u=new N,f=new N,p=new N;for(let m=0;m<=n;m++)for(let y=0;y<=a;y++){let x=y/a*r,g=m/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),h.push(y/a),h.push(m/n)}for(let m=1;m<=n;m++)for(let y=1;y<=a;y++){let x=(a+1)*m+y-1,g=(a+1)*(m-1)+y-1,d=(a+1)*(m-1)+y,T=(a+1)*m+y;s.push(x,g,T),s.push(g,d,T)}this.setIndex(s),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var zn=class extends Xi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Zr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ua=class{constructor(t,e,n,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,a=e[n],r=e[n-1];n:{t:{let s;e:{i:if(!(t<a)){for(let o=n+2;;){if(a===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=a,a=e[++n],t<a)break t}s=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(a=r,r=e[--n-1],t>=r)break t}s=n,n=0;break e}break n}for(;n<s;){let o=n+s>>>1;t<e[o]?s=o:n=o+1}if(a=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,a)}return this.interpolate_(n,r,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,a=this.valueSize,r=t*a;for(let s=0;s!==a;++s)e[s]=n[r+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zl=class extends Ua{constructor(t,e,n,a){super(t,e,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,n){let a=this.parameterPositions,r=t-2,s=t+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=t,o=2*e-n;break;case mc:r=a.length-2,o=e+a[r]-a[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:s=t,l=2*n-e;break;case mc:s=1,l=n+a[1]-a[0];break;default:s=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=s*u}interpolate_(t,e,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,y=(n-e)/(a-e),x=y*y,g=x*y,d=-p*g+2*p*x-p*y,T=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*y+1,A=(-1-m)*g+(1.5+m)*x+.5*y,S=m*g-m*x;for(let O=0;O!==o;++O)r[O]=d*s[u+O]+T*s[h+O]+A*s[l+O]+S*s[f+O];return r}},Ql=class extends Ua{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t,e,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(a-e),f=1-u;for(let p=0;p!==o;++p)r[p]=s[h+p]*f+s[l+p]*u;return r}},th=class extends Ua{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,a){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zr(e,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zr(t.times,Array),values:Zr(t.values,Array)};let a=t.getInterpolation();a!==t.DefaultInterpolation&&(n.interpolation=a)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case as:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case co:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,a=e.length;n!==a;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,a=e.length;n!==a;++n)e[n]*=t}return this}trim(t,e){let n=this.times,a=n.length,r=0,s=a-1;for(;r!==a&&n[r]<t;)++r;for(;s!==-1&&n[s]>e;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,a=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(a!==void 0&&Hy(a))for(let o=0,l=a.length;o!==l;++o){let h=a[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===co,r=t.length-1,s=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(a)l=!0;else{let f=o*n,p=f-n,m=f+n;for(let y=0;y!==n;++y){let x=e[f+y];if(x!==e[p+y]||x!==e[m+y]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let f=o*n,p=s*n;for(let m=0;m!==n;++m)e[p+m]=e[f+m]}++s}}if(r>0){t[s]=t[r];for(let o=r*n,l=s*n,h=0;h!==n;++h)e[l+h]=e[o+h];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,a=new n(this.name,t,e);return a.createInterpolant=this.createInterpolant,a}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Al;var Ji=class extends In{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=as;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends In{};eh.prototype.ValueTypeName="color";var nh=class extends In{};nh.prototype.ValueTypeName="number";var ih=class extends Ua{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t,e,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-e)/(a-e),h=t*o;for(let u=h+o;h!==u;h+=4)on.slerpFlat(r,0,s,h-o,s,h,l);return r}},Is=class extends In{InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends In{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=as;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends In{};ah.prototype.ValueTypeName="vector";var rh=class{constructor(t,e,n){let a=this,r=!1,s=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&a.onStart!==void 0&&a.onStart(u,s,o),r=!0},this.itemEnd=function(u){s++,a.onProgress!==void 0&&a.onProgress(u,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=h.length;f<p;f+=2){let m=h[f],y=h[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null}}},Vy=new rh,sh=class{constructor(t){this.manager=t!==void 0?t:Vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(a,r){n.load(t,a,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ls=class extends ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ho=new _e,pu=new N,mu=new N,oh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(pu),mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mu),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var lh=class extends oh{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Sh="\\[\\]\\.:\\/",Gy=new RegExp("["+Sh+"]","g"),wh="[^"+Sh+"]",Wy="[^"+Sh.replace("\\.","")+"]",Ky=/((?:WC+[\/:])*)/.source.replace("WC",wh),Xy=/(WCOD+)?/.source.replace("WCOD",Wy),jy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),Yy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),qy=new RegExp("^"+Ky+Xy+jy+Yy+"$"),$y=["material","materials","bones","map"],hh=class{constructor(t,e,n){let a=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,a)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=n.length;a!==r;++a)n[a].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gy,"")}static parseTrackName(t){let e=qy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=n.nodeName.substring(a+1);$y.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},a=n(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)t[e++]=n[a]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,a=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=hh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var gu=new _e,Ds=class{constructor(t,e,n=0,a=1/0){this.ray=new ka(t,e),this.near=n,this.far=a,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gu),this}intersectObject(t,e=!0,n=[]){return ch(t,this,n,e),n.sort(yu),n}intersectObjects(t,e=!0,n=[]){for(let a=0,r=t.length;a<r;a++)ch(t[a],this,n,e);return n.sort(yu),n}};function yu(i,t){return i.distance-t.distance}function ch(i,t,e,n){let a=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(a=!1),a===!0&&n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)ch(r[s],t,e,!0)}}var yr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Us=class extends ai{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uh);var Hu={type:"change"},Th={type:"start"},Gu={type:"end"},zs=new ka,Vu=new Cn,Zy=Math.cos(70*ku.DEG2RAD),Le=new N,ln=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Eh=1e-6,Hs=class extends Us{constructor(t,e=null){super(t,e),this.state=be.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:ta.ROTATE,TWO:ta.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new on,this._lastTargetPosition=new N,this._quat=new on().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yr,this._sphericalDelta=new yr,this._scale=1,this._panOffset=new N,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new N,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=t_.bind(this),this._onPointerDown=Qy.bind(this),this._onPointerUp=e_.bind(this),this._onContextMenu=l_.bind(this),this._onMouseWheel=a_.bind(this),this._onKeyDown=r_.bind(this),this._onTouchStart=s_.bind(this),this._onTouchMove=o_.bind(this),this._onMouseDown=n_.bind(this),this._onMouseMove=i_.bind(this),this._interceptControlDown=h_.bind(this),this._interceptControlUp=c_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hu),this.update(),this.state=be.NONE}update(t=null){let e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(n)&&isFinite(a)&&(n<-Math.PI?n+=ln:n>Math.PI&&(n-=ln),a<-Math.PI?a+=ln:a>Math.PI&&(a-=ln),n<=a?this._spherical.theta=Math.max(n,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+a)/2?Math.max(n,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=s!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Le.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new N(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),s=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(zs.origin.copy(this.object.position),zs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zs.direction))<Zy?this.object.lookAt(this.target):(Vu.setFromNormalAndCoplanarPoint(this.object.up,this.target),zs.intersectPlane(Vu,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Eh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Eh||this._lastTargetPosition.distanceToSquared(this.target)>Eh?(this.dispatchEvent(Hu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ln/60*this.autoRotateSpeed*t:ln/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let a=this.object.position;Le.copy(a).sub(this.target);let r=Le.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),a=t-n.left,r=e-n.top,s=n.width,o=n.height;this._mouse.x=a/s*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ln*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._rotateStart.set(n,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panStart.set(n,a)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,r=Math.sqrt(n*n+a*a);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(a,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panEnd.set(n,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,r=Math.sqrt(n*n+a*a);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Qy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function t_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function e_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gu),this.state=be.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function n_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=be.DOLLY;break;case Qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}break;case Qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Th)}function i_(i){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function a_(i){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(i.preventDefault(),this.dispatchEvent(Th),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Gu))}function r_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function s_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ta.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=be.TOUCH_ROTATE;break;case ta.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case ta.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=be.TOUCH_DOLLY_PAN;break;case ta.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Th)}function o_(i){switch(this._trackPointer(i),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=be.NONE}}function l_(i){this.enabled!==!1&&i.preventDefault()}function h_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function c_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ve={har:{name:"Harappan",long:"Harappan (Indus Valley) sites",color:"#e8590c",era:"c. 3300\u20131300 BCE \xB7 mature phase 2600\u20131900 BCE",shape:"brick"},pal:{name:"Palaeolithic",long:"Palaeolithic sites",color:"#7048e8",era:"Old Stone Age \xB7 c. 1.5 million \u2013 10,000 BCE in India",shape:"tetra"},mes:{name:"Mesolithic",long:"Mesolithic sites",color:"#d6336c",era:"Middle Stone Age \xB7 c. 10,000\u20136000 BCE \xB7 microliths",shape:"cone"},neo:{name:"Neolithic",long:"Neolithic sites",color:"#0c9fb5",era:"New Stone Age \xB7 c. 7000\u20131000 BCE \xB7 farming, polished tools",shape:"capsule"},bud:{name:"Buddhist",long:"Buddhist sites",color:"#e6a100",era:"The Buddha c. 563\u2013483 BCE (traditional) to Pala monasteries",shape:"dome"},jai:{name:"Jain",long:"Jain sites",color:"#2f9e44",era:"Mahavira c. 599\u2013527 BCE (traditional) and later tirthas",shape:"diamond"},mjp:{name:"Mahajanapadas",long:"16 Mahajanapadas & capitals",color:"#3b5bdb",era:"6th century BCE \xB7 listed in the Anguttara Nikaya",shape:"hex"}};var Wu=[{id:"harappa",r:["ravi"],u:{har:["Six granaries in two rows","Working floors and workmen\u2019s quarters","Cemetery R-37 and Cemetery H","Coffin burial","Red sandstone male torso","Copper scale, mirror and dice","Stone lingam and yoni symbols"]},n:"Harappa",loc:"Sahiwal, Punjab (Pakistan)",lat:30.63,lon:72.87,p:1,f:{har:"First Indus site excavated \u2014 Daya Ram Sahni, 1921, on the Ravi. Rows of granaries, working platforms, Cemetery R-37. The civilisation is named after it."}},{id:"mohenjodaro",r:["indus"],u:{har:["Great Bath","Great Granary \u2014 the largest Harappan building","Pillared assembly hall","Bronze \u201CDancing Girl\u201D","Steatite \u201CPriest-King\u201D bust","Pashupati (proto-Shiva) seal","Piece of woven cotton cloth","Three Mesopotamian-type cylinder seals"]},n:"Mohenjo-daro",loc:"Larkana, Sindh (Pakistan)",lat:27.33,lon:68.14,p:1,f:{har:"Excavated by R.D. Banerji, 1922, on the Indus. Great Bath, Great Granary, bronze \u201CDancing Girl\u201D, steatite \u201CPriest-King\u201D, Pashupati seal. UNESCO World Heritage Site."}},{id:"chanhudaro",r:["indus"],u:{har:["The only city without a citadel","Bead-making factory","Lipstick and other cosmetics","Inkpot","Dog\u2019s paw prints chasing a cat\u2019s, on a brick","Bronze models of bullock carts and ekkas"]},n:"Chanhudaro",loc:"Sindh (Pakistan)",lat:26.17,lon:68.32,p:2,f:{har:"N.G. Majumdar, 1931. The only Harappan city without a citadel; bead-making and seal workshops."}},{id:"kotdiji",r:["indus"],u:{har:["Fortified pre-Harappan town","Houses of stone and mud brick","Wheel-made pottery","Signs of destruction by fire"]},n:"Kot Diji",loc:"Khairpur, Sindh (Pakistan)",lat:27.34,lon:68.71,p:2,f:{har:"Fortified pre-Harappan town (c. 3300 BCE) east of the Indus; gives its name to the Kot Dijian phase. Excavated by F.A. Khan, 1955."}},{id:"amri",r:["indus"],u:{har:["Pre-Harappan layers beneath Harappan ones","Remains of rhinoceros","Distinct \u201CAmri ware\u201D pottery"]},n:"Amri",loc:"Jamshoro, Sindh (Pakistan)",lat:25.91,lon:67.92,p:2,f:{har:"N.G. Majumdar, 1929 \u2014 first site to show a pre-Harappan culture lying beneath a Harappan one. Type site of the Amri culture."}},{id:"sutkagendor",r:["dasht"],u:{har:["Westernmost Harappan site","Fortified citadel","Trade post on the route to Mesopotamia","Clay bangles"]},n:"Sutkagen Dor",loc:"Makran coast, Balochistan (Pakistan)",lat:25.53,lon:61.98,p:2,f:{har:"Westernmost Harappan site, near the Iran border; a coastal trading post. Found by Aurel Stein, 1927."}},{id:"rakhigarhi",r:["chautang"],u:{har:["Largest Harappan site in India","First Harappan genome sequenced (2019)","Cemetery with dozens of burials","Bead and jewellery workshops","Terracotta wheels, toys and figurines"]},n:"Rakhigarhi",loc:"Hisar, Haryana",lat:29.29,lon:76.11,p:1,f:{har:"One of the largest Harappan cities and the largest in India. Ancient DNA from a skeleton here was published in 2019."}},{id:"banawali",r:["ghaggar"],u:{har:["Terracotta toy plough","High-quality barley","Radial (not grid) street plan","Lapis lazuli beads"]},n:"Banawali",loc:"Fatehabad, Haryana",lat:29.6,lon:75.39,p:2,f:{har:"R.S. Bisht, 1974. Terracotta toy plough, high-quality barley, radial street plan."}},{id:"bhirrana",r:["ghaggar"],u:{har:["Claimed earliest levels (c. 7570\u20136200 BCE)","Graffiti of a dancing girl on pottery","Hakra ware (pre-Harappan pottery)"]},n:"Bhirrana",loc:"Fatehabad, Haryana",lat:29.55,lon:75.55,p:3,f:{har:"Claimed by the ASI to have the oldest Harappan-culture levels (pre-Harappan, c. 7th\u20136th millennium BCE). A potsherd shows a \u201Cdancing girl\u201D figure."}},{id:"kalibangan",r:["ghaggar"],u:{har:["Ploughed field (pre-Harappan)","Fire altars","Black bangles \u2014 the meaning of the name","Wooden drain","Camel bones","Mesopotamian cylinder seal","Earliest recorded earthquake evidence","Both citadel and lower town fortified"]},n:"Kalibangan",loc:"Hanumangarh, Rajasthan",lat:29.47,lon:74.13,p:1,f:{har:"\u201CBlack bangles\u201D, on the Ghaggar. Ploughed field (pre-Harappan), fire altars, earliest recorded earthquake evidence. Identified by A. Ghosh (1953); excavated by B.B. Lal and B.K. Thapar."}},{id:"lothal",r:["bhogavo","sabarmati"],u:{har:["Dockyard","Rice husk","Fire altars","Bead-making factory","Persian Gulf button seal","Terracotta ship model","Double burial (man and woman)","Ivory scale","Game board like chess"]},n:"Lothal",loc:"Ahmedabad, Gujarat",lat:22.52,lon:72.25,p:1,f:{har:"S.R. Rao, 1954\u201355. Port town with the earliest known dockyard, bead factory, rice husk and fire altars, near the Gulf of Khambhat."}},{id:"dholavira",r:["manhar"],u:{har:["Three-part city: citadel, middle and lower town","Reservoirs and dams for water harvesting","Signboard of ten large Indus signs","Open ground often called a stadium","Memorial burial mounds (tumuli)"]},n:"Dholavira",loc:"Kutch, Gujarat",lat:23.89,lon:70.21,p:1,f:{har:"On Khadir Bet in the Rann of Kutch. Three-part city, elaborate water reservoirs, \u201Csignboard\u201D of ten Indus signs. Found by J.P. Joshi (1967\u201368), excavated by R.S. Bisht (1990). UNESCO site, 2021."}},{id:"surkotada",u:{har:["Bones identified as horse (debated)","Fortified citadel and residential area","Pot burials"]},n:"Surkotada",loc:"Kutch, Gujarat",lat:23.62,lon:70.84,p:2,f:{har:"J.P. Joshi, 1964. Fortified settlement; bones identified (debatably) as horse remains."}},{id:"rangpur",r:["bhadar"],u:{har:["Rice husk","Type site of the late Harappan \u201CRangpur culture\u201D","Middle Palaeolithic tools in the river sections"]},n:"Rangpur",loc:"Surendranagar, Gujarat",lat:22.4,lon:71.92,p:3,f:{har:"Late Harappan site in Saurashtra; rice husk found. Excavated by M.S. Vats and later S.R. Rao (1953\u201356)."}},{id:"ropar",r:["sutlej"],u:{har:["Burial of a man with his dog","First Harappan site dug after Independence","Long sequence from Harappan to medieval times"]},n:"Ropar (Rupnagar)",loc:"Rupnagar, Punjab",lat:30.97,lon:76.53,p:2,f:{har:"On the Sutlej. First Harappan site excavated after Independence (Y.D. Sharma, 1953\u201355); a man buried with his dog."}},{id:"alamgirpur",r:["hindon"],u:{har:["Easternmost Harappan site","Impression of cloth on a trough","Late Harappan pottery and beads"]},n:"Alamgirpur",loc:"Meerut, Uttar Pradesh",lat:29,lon:77.48,p:2,f:{har:"Easternmost Harappan site, on the Hindon (a Yamuna tributary). Excavated by Y.D. Sharma, 1958."}},{id:"manda",r:["chenab"],u:{har:["Northernmost Harappan site in India","In the Himalayan foothills","Pre-, mature and late Harappan phases"]},n:"Manda",loc:"Jammu, J&K",lat:32.93,lon:74.82,p:2,f:{har:"Northernmost Harappan site in India, on the Chenab near Akhnoor. Excavated by J.P. Joshi."}},{id:"shortugai",r:["amudarya","kokcha"],u:{har:["Northernmost Harappan site","Trading post near the lapis lazuli mines of Badakhshan","Irrigation canals"]},n:"Shortugai",loc:"Takhar (Afghanistan)",lat:37.35,lon:69.47,p:2,f:{har:"Northernmost Harappan site \u2014 a trading colony on the Amu Darya (Oxus), probably for lapis lazuli from Badakhshan. Excavated by a French team under H.-P. Francfort."}},{id:"daimabad",r:["pravara"],u:{har:["Southernmost Harappan-linked site","Bronze chariot with a driver, drawn by two oxen","Bronze rhinoceros, elephant and buffalo"]},n:"Daimabad",loc:"Ahilyanagar (Ahmednagar), Maharashtra",lat:19.51,lon:74.7,p:2,f:{har:"Southernmost Harappan-linked site, on the Pravara. Hoard of bronzes: chariot with driver, rhinoceros, elephant and buffalo."}},{id:"sanauli",r:["yamuna","hindon"],u:{har:["Wooden chariots sheathed in copper","Coffins with copper decoration","Antenna swords, shields and a helmet","Large cemetery (more than 100 burials)"]},n:"Sanauli",loc:"Baghpat, Uttar Pradesh",lat:29.14,lon:77.24,p:3,f:{har:"Large Bronze Age cemetery (c. 2000\u20131800 BCE), contemporary with the late Harappan phase; 2018 digs found chariots, swords and coffins."}},{id:"bhimbetka",n:"Bhimbetka",loc:"Raisen, Madhya Pradesh",lat:22.94,lon:77.61,p:1,f:{pal:"Rock shelters used from the Lower Palaeolithic onward, with Acheulian tools. Discovered by V.S. Wakankar, 1957. UNESCO site (2003).",mes:"Hundreds of rock paintings, many of them Mesolithic \u2014 hunting, dancing and animals \u2014 with microliths in the shelters."}},{id:"attirampakkam",r:["kortallaiyar"],n:"Attirampakkam",loc:"Tiruvallur, Tamil Nadu",lat:13.23,lon:79.88,p:1,f:{pal:"Acheulian tools dated to c. 1.5 million years ago \u2014 among the oldest in India. Found by Robert Bruce Foote and William King, 1863."}},{id:"pallavaram",n:"Pallavaram",loc:"Chennai, Tamil Nadu",lat:12.97,lon:80.15,p:2,f:{pal:"Robert Bruce Foote found India\u2019s first recognised Palaeolithic tool (a handaxe) here in 1863 \u2014 the \u201CMadrasian\u201D industry."}},{id:"soan",r:["soan"],n:"Soan Valley",loc:"Potwar Plateau, Punjab (Pakistan)",lat:33.5,lon:73.1,p:2,f:{pal:"Type area of the Soanian culture \u2014 pebble chopper and chopping tools of the Lower Palaeolithic (de Terra and Paterson, 1935)."}},{id:"hunsgi",r:["krishna"],n:"Hunsgi\u2013Isampur",loc:"Yadgir, Karnataka",lat:16.46,lon:76.52,p:2,f:{pal:"Hunsgi\u2013Baichbal valleys: rich Acheulian sites, including the Isampur quarry-workshop (c. 1.2 million years). Excavated by K. Paddayya."}},{id:"didwana",n:"Didwana",loc:"Nagaur, Rajasthan",lat:27.4,lon:74.57,p:3,f:{pal:"Lower to Middle Palaeolithic sequence at Singi Talav in the Thar, recording wetter climate phases."}},{id:"hathnora",r:["narmada"],n:"Hathnora",loc:"Sehore, Madhya Pradesh",lat:22.87,lon:77.83,p:1,f:{pal:"On the Narmada. The \u201CNarmada Man\u201D skull cap, found by Arun Sonakia (GSI) in 1982 \u2014 India\u2019s oldest known hominin fossil."}},{id:"nevasa",r:["pravara"],n:"Nevasa",loc:"Ahilyanagar (Ahmednagar), Maharashtra",lat:19.55,lon:74.93,p:2,f:{pal:"On the Pravara. Type site of the Middle Palaeolithic \u201CNevasian\u201D flake industry (H.D. Sankalia)."}},{id:"patne",n:"Patne",loc:"Jalgaon, Maharashtra",lat:20.4,lon:74.95,p:3,f:{pal:"Upper Palaeolithic site with engraved ostrich-eggshell pieces (c. 25,000 years ago)."}},{id:"belan",r:["belan"],n:"Belan Valley (Lohanda Nala)",loc:"Prayagraj, Uttar Pradesh",lat:24.98,lon:82.18,p:2,f:{pal:"Continuous Palaeolithic \u2192 Mesolithic \u2192 Neolithic sequence (G.R. Sharma). An Upper Palaeolithic bone figurine, often called a \u201Cmother goddess\u201D, came from Lohanda Nala."}},{id:"kurnool",n:"Kurnool Caves",loc:"Kurnool, Andhra Pradesh",lat:15.43,lon:78.16,p:3,f:{pal:"Billa Surgam caves: Upper Palaeolithic bone tools and animal remains, explored by Robert Bruce Foote in 1884."}},{id:"jwalapuram",r:["jurreru"],n:"Jwalapuram",loc:"Kurnool, Andhra Pradesh",lat:15.3,lon:78.12,p:3,f:{pal:"Middle Palaeolithic tools found both below and above the Toba volcanic ash (c. 74,000 years ago)."}},{id:"renigunta",n:"Renigunta",loc:"Tirupati, Andhra Pradesh",lat:13.65,lon:79.51,p:3,f:{pal:"Upper Palaeolithic blade-and-burin industry."}},{id:"pahalgam",r:["lidder"],n:"Pahalgam",loc:"Anantnag, J&K",lat:34.01,lon:75.31,p:3,f:{pal:"Lower Palaeolithic tools from the terraces of the Liddar valley."}},{id:"baghor",r:["son"],n:"Baghor I",loc:"Sidhi, Madhya Pradesh",lat:24.35,lon:82,p:3,f:{pal:"Son valley. Late Upper Palaeolithic platform with a natural triangular stone, read as one of the earliest shrines in India (c. 9000\u20138000 BCE)."}},{id:"adamgarh",r:["narmada"],n:"Adamgarh",loc:"Narmadapuram (Hoshangabad), Madhya Pradesh",lat:22.75,lon:77.73,p:2,f:{pal:"Acheulian tools in the rock shelters.",mes:"With Bagor, gives the earliest evidence of animal domestication in India (c. 5000 BCE); microliths and rock art."}},{id:"bagor",r:["kothari"],n:"Bagor",loc:"Bhilwara, Rajasthan",lat:25.36,lon:74.37,p:1,f:{mes:"On the Kothari river; the largest Mesolithic site in India. Early domesticated sheep and goat (c. 5000 BCE). Excavated by V.N. Misra."}},{id:"langhnaj",n:"Langhnaj",loc:"Mehsana, Gujarat",lat:23.45,lon:72.48,p:2,f:{mes:"Microliths, human skeletons and animal bones on sand dunes. Excavated by H.D. Sankalia."}},{id:"sarainaharrai",r:["ganga"],n:"Sarai Nahar Rai",loc:"Pratapgarh, Uttar Pradesh",lat:25.8,lon:81.85,p:1,f:{mes:"Earliest dated Mesolithic site of the Ganga plain (c. 8400 BCE). 11 burials, including a grave with four individuals."}},{id:"mahadaha",n:"Mahadaha",loc:"Pratapgarh, Uttar Pradesh",lat:26.05,lon:81.97,p:2,f:{mes:"Lake-side camp with a butchering area and a cemetery of about 28 burials, some double; bone ornaments."}},{id:"damdama",r:["sai"],n:"Damdama",loc:"Pratapgarh, Uttar Pradesh",lat:25.95,lon:82.2,p:2,f:{mes:"41 human burials, including multiple burials; an ivory pendant. Excavated by Allahabad University, 1982\u201387."}},{id:"chopanimando",r:["belan"],u:{neo:["Beehive-shaped huts","Hand-made pottery \u2014 among the earliest","Wild rice"]},n:"Chopani Mando",loc:"Prayagraj, Uttar Pradesh",lat:24.917,lon:82.083,p:1,f:{mes:"Belan valley. Beehive-shaped huts and hand-made pottery \u2014 among the earliest pottery in the world (G.R. Sharma).",neo:"Shows the shift from food-gathering to food-producing, with early wild rice."}},{id:"tilwara",r:["luni"],n:"Tilwara",loc:"Balotra (Barmer), Rajasthan",lat:25.87,lon:72.07,p:3,f:{mes:"On the Luni; microliths with bones of domesticated animals."}},{id:"birbhanpur",r:["damodar"],n:"Birbhanpur",loc:"Paschim Bardhaman, West Bengal",lat:23.55,lon:87.35,p:3,f:{mes:"On the Damodar near Durgapur; microliths and possible hut floors (B.B. Lal, 1957)."}},{id:"teri",n:"Teri sites",loc:"Thoothukudi, Tamil Nadu",lat:8.65,lon:78,p:3,f:{mes:"Microliths on coastal red sand dunes (\u201Cteri\u201D)."}},{id:"lekhahia",n:"Lekhahia",loc:"Mirzapur, Uttar Pradesh",lat:24.85,lon:82.85,p:3,f:{mes:"Rock shelters in the Kaimur hills with paintings and 17 human skeletons."}},{id:"mehrgarh",r:["bolan"],u:{neo:["Earliest farming in South Asia \u2014 wheat and barley","Domesticated cattle, sheep and goats","Mud-brick houses and storage buildings","Earliest cotton in South Asia","Drilled teeth \u2014 early dentistry"]},n:"Mehrgarh",loc:"Kachhi, Balochistan (Pakistan)",lat:29.38,lon:67.61,p:1,f:{neo:"Earliest farming village in South Asia (c. 7000 BCE): wheat, barley, cattle, mud-brick houses. A forerunner of the Harappan civilisation. J.-F. Jarrige, 1974."}},{id:"burzahom",r:["jhelum"],u:{neo:["Pit dwellings (underground homes)","Dogs buried with their masters","Rectangular stone harvesters \u2014 rare in India","Bone tools: harpoons, needles, arrowheads","Slab engraved with a hunting scene and two \u201Csuns\u201D","Trepanned (drilled) skull \u2014 early surgery","Name means \u201Cplace of birch\u201D"]},n:"Burzahom",loc:"Srinagar, J&K",lat:34.17,lon:74.88,p:1,f:{neo:"Pit-dwellings; dogs buried with their masters; bone tools. Excavated by T.N. Khazanchi (ASI), 1960\u201371."}},{id:"gufkral",r:["jhelum"],u:{neo:["Name means \u201Ccave of the potter\u201D","Pit dwellings","Early aceramic (pre-pottery) phase","Bone tools and domestic animals"]},n:"Gufkral",loc:"Pulwama, J&K",lat:33.93,lon:75.1,p:2,f:{neo:"\u201CCave of the potter\u201D: pit-dwellings, bone tools, early farming and herding."}},{id:"koldihwa",r:["belan"],u:{neo:["Rice husk in pottery \u2014 early rice (dates disputed)","Circular huts","Cord-impressed pottery"]},n:"Koldihwa",loc:"Prayagraj, Uttar Pradesh",lat:24.9,lon:82.03,p:1,f:{neo:"Belan valley. Rice husk impressions in pottery \u2014 once claimed as the earliest rice in India; the early dates are disputed."}},{id:"mahagara",r:["belan"],u:{neo:["Cattle pen with hoof impressions","Hut floors with post-holes","Rice and cord-impressed pottery"]},n:"Mahagara",loc:"Prayagraj, Uttar Pradesh",lat:24.88,lon:82.07,p:2,f:{neo:"Across the Belan from Koldihwa; a cattle pen and hut floors."}},{id:"lahuradewa",r:["ghaghara"],u:{neo:["Early rice (claimed 7th millennium BCE)","Among the earliest pottery in South Asia","Lake-side settlement"]},n:"Lahuradewa",loc:"Sant Kabir Nagar, Uttar Pradesh",lat:26.77,lon:82.95,p:2,f:{neo:"Lake-side site with very early rice (7th millennium BCE claimed) and early pottery."}},{id:"chirand",r:["ganga","ghaghara"],u:{neo:["Rich bone and antler tools","Rice, wheat, barley and lentils","Reed huts plastered with mud","Terracotta figurines"]},n:"Chirand",loc:"Saran, Bihar",lat:25.73,lon:84.85,p:1,f:{neo:"Near the Ganga\u2013Ghaghara confluence; rich bone and antler tools, rice cultivation."}},{id:"maski",r:["maski"],u:{neo:["Ashokan edict that names \u201CAsoka\u201D","Neolithic\u2013Chalcolithic levels","Megalithic burials"]},n:"Maski",loc:"Raichur, Karnataka",lat:15.96,lon:76.65,p:2,f:{neo:"Neolithic\u2013Chalcolithic settlement. Also the Ashokan edict (found 1915) that first named \u201CDevanampiya Asoka\u201D."}},{id:"brahmagiri",u:{neo:["Neolithic \u2192 megalithic \u2192 early historic sequence","Excavated by Mortimer Wheeler (1947)","Ashokan minor rock edict","Child burials in urns"]},n:"Brahmagiri",loc:"Chitradurga, Karnataka",lat:14.82,lon:76.8,p:2,f:{neo:"Neolithic \u2192 megalithic \u2192 early historic sequence (Mortimer Wheeler, 1947); Ashokan minor rock edict nearby."}},{id:"sanganakallu",u:{neo:["Stone-axe workshops on granite hills","Ash mounds of burnt cattle dung","Kupgal rock art and \u201Crock gongs\u201D"]},n:"Sanganakallu",loc:"Ballari, Karnataka",lat:15.18,lon:76.97,p:2,f:{neo:"Large Neolithic settlement on granite hills with stone-axe workshops; Kupgal rock art nearby."}},{id:"tekkalakota",u:{neo:["Circular huts on granite hills","Burials beneath houses","Neolithic\u2013Chalcolithic farming"]},n:"Tekkalakota",loc:"Ballari, Karnataka",lat:15.53,lon:76.88,p:3,f:{neo:"Circular huts and burials of the southern Neolithic\u2013Chalcolithic."}},{id:"paiyampalli",u:{neo:["Pit dwellings","Horse-gram (kulthi) cultivation","Neolithic to megalithic sequence"]},n:"Paiyampalli",loc:"Tirupattur, Tamil Nadu",lat:12.52,lon:78.62,p:3,f:{neo:"Neolithic\u2013megalithic site in Tamil Nadu; pit dwellings and horse-gram."}},{id:"daojali",u:{neo:["Polished stone axes","Jadeite, probably from Myanmar","Cord-marked pottery","Grinding stones"]},n:"Daojali Hading",loc:"Dima Hasao, Assam",lat:25.4,lon:93.03,p:2,f:{neo:"North-east Neolithic: polished stone axes, jadeite and cord-marked pottery, linked with South-east Asia."}},{id:"sarutaru",r:["brahmaputra"],u:{neo:["Shouldered stone celts","Cord-marked pottery"]},n:"Sarutaru",loc:"Kamrup, Assam",lat:26.07,lon:91.87,p:3,f:{neo:"Shouldered stone celts and cord-marked pottery."}},{id:"kuchai",r:["burhabalang"],u:{neo:["Polished stone celts","Hand-made coarse pottery"]},n:"Kuchai",loc:"Mayurbhanj, Odisha",lat:21.95,lon:86.73,p:3,f:{neo:"Polished stone celts and coarse pottery of the eastern Neolithic."}},{id:"lumbini",n:"Lumbini",loc:"Rupandehi (Nepal)",lat:27.47,lon:83.28,p:1,f:{bud:"Birthplace of Siddhartha Gautama (c. 563 BCE, traditional). Ashoka\u2019s Rummindei pillar marks the spot. UNESCO site."}},{id:"kapilavastu",r:["rohini"],n:"Kapilavastu (Piprahwa)",loc:"Siddharthnagar, Uttar Pradesh",lat:27.44,lon:83.13,p:2,f:{bud:"Capital of the Shakyas, where the Buddha grew up. A relic casket was found in the Piprahwa stupa (W.C. Pepp\xE9, 1898). Tilaurakot in Nepal is the rival identification."}},{id:"bodhgaya",r:["phalgu"],n:"Bodh Gaya",loc:"Gaya, Bihar",lat:24.7,lon:84.99,p:1,f:{bud:"Enlightenment under the Bodhi tree beside the Niranjana (Phalgu). Mahabodhi Temple \u2014 UNESCO site."}},{id:"sarnath",r:["ganga"],n:"Sarnath",loc:"Varanasi, Uttar Pradesh",lat:25.38,lon:83.02,p:1,f:{bud:"First sermon in the Deer Park (Dharmachakra-pravartana). Ashoka\u2019s Lion Capital \u2014 India\u2019s national emblem; Dhamek Stupa."}},{id:"kushinagar",r:["hiranyavati"],n:"Kushinagar (Kushinara)",loc:"Kushinagar, Uttar Pradesh",lat:26.74,lon:83.89,p:1,jp:"Malla",f:{bud:"Mahaparinirvana \u2014 where the Buddha died (c. 483 BCE). Mahaparinirvana Temple with its reclining Buddha.",mjp:"Malla \xB7 capital Kushinara (with Pava). The Mallas were a republic (gana-sangha)."}},{id:"rajgir",n:"Rajgir (Rajagriha)",loc:"Nalanda, Bihar",lat:25.03,lon:85.42,p:1,jp:"Magadha",f:{bud:"First Buddhist Council (c. 483 BCE) in the Saptaparni cave under Ajatashatru, presided by Mahakassapa; Sutta and Vinaya Pitakas compiled. Gridhrakuta hill, Venuvana.",jai:"Mahavira spent 14 rainy seasons here; Digambaras place his first sermon on Vipulachal hill.",mjp:"Magadha \xB7 capital Rajagriha (Girivraja), ringed by five hills. Haryanka kings Bimbisara and Ajatashatru made Magadha the strongest mahajanapada."}},{id:"vaishali",r:["gandak"],n:"Vaishali",loc:"Vaishali, Bihar",lat:25.99,lon:85.13,p:1,jp:"Vajji",f:{bud:"Second Buddhist Council (c. 383 BCE) under Kalashoka, presided by Sabakami. Ashokan lion pillar at Kolhua; home of Amrapali.",mjp:"Vajji \xB7 capital Vaishali \u2014 a republic (gana-sangha) of eight clans including the Licchavis and Videhas; conquered by Ajatashatru."}},{id:"pataliputra",r:["ganga","son","gandak"],n:"Pataliputra",loc:"Patna, Bihar",lat:25.61,lon:85.14,p:1,jp:"Magadha",f:{bud:"Third Buddhist Council (c. 250 BCE) under Ashoka, presided by Moggaliputta Tissa; Abhidhamma Pitaka completed.",jai:"First Jain Council (c. 300 BCE) under Sthulabhadra; the 12 Angas compiled.",mjp:"Magadha \xB7 later capital. Fort of Pataligrama built by Ajatashatru; Udayin made it the capital. Later the Mauryan capital."}},{id:"kundalvana",r:["jhelum"],n:"Kundalvana",loc:"Near Srinagar, J&K",lat:34.15,lon:74.9,p:2,f:{bud:"Fourth Buddhist Council (1st\u20132nd c. CE) under Kanishka, presided by Vasumitra with Ashvaghosha; Buddhism split into Mahayana and Hinayana. Usually identified with Harwan."}},{id:"shravasti",r:["rapti"],n:"Shravasti",loc:"Shravasti, Uttar Pradesh",lat:27.52,lon:82.05,p:1,jp:"Kosala",f:{bud:"Jetavana monastery, gifted by Anathapindika; the Buddha spent about 24 rainy seasons here.",jai:"Birthplace of Sambhavanatha, the 3rd Tirthankara.",mjp:"Kosala \xB7 capital Shravasti. King Prasenajit was a contemporary of the Buddha; Kosala later fell to Magadha."}},{id:"sankassa",n:"Sankassa (Sankisa)",loc:"Farrukhabad, Uttar Pradesh",lat:27.33,lon:79.27,p:3,f:{bud:"Where the Buddha descended from the Trayastrimsha heaven; Ashokan elephant capital. One of the eight great pilgrimage sites."}},{id:"sanchi",r:["betwa"],n:"Sanchi",loc:"Raisen, Madhya Pradesh",lat:23.48,lon:77.74,p:1,f:{bud:"Great Stupa, begun by Ashoka (3rd c. BCE); the carved toranas were added in the 1st c. BCE. UNESCO site."}},{id:"bharhut",n:"Bharhut",loc:"Satna, Madhya Pradesh",lat:24.45,lon:80.85,p:2,f:{bud:"Shunga-period stupa (2nd c. BCE) with Jataka reliefs on its railings. Found by Alexander Cunningham, 1873; now in the Indian Museum, Kolkata."}},{id:"nalanda",n:"Nalanda",loc:"Nalanda, Bihar",lat:25.14,lon:85.44,p:1,f:{bud:"Mahavihara founded under Kumaragupta I (5th c. CE); Xuanzang studied here. Sacked by Bakhtiyar Khalji c. 1200. UNESCO site."}},{id:"vikramashila",r:["ganga"],n:"Vikramashila",loc:"Bhagalpur, Bihar",lat:25.32,lon:87.28,p:2,f:{bud:"Mahavihara founded by the Pala king Dharmapala (late 8th c.); Atisha Dipankara taught here."}},{id:"ajanta",r:["waghora"],n:"Ajanta",loc:"Chh. Sambhajinagar (Aurangabad), Maharashtra",lat:20.55,lon:75.7,p:1,f:{bud:"30 rock-cut caves (2nd c. BCE \u2013 5th c. CE) on the Waghora, with Jataka murals; Vakataka patronage. UNESCO site."}},{id:"ellora",n:"Ellora",loc:"Chh. Sambhajinagar (Aurangabad), Maharashtra",lat:20.03,lon:75.18,p:1,f:{bud:"Caves 1\u201312 are Buddhist (including the Vishvakarma chaitya). Ellora\u2019s 34 caves are Buddhist, Hindu (Kailasa, cave 16) and Jain. UNESCO site.",jai:"Caves 30\u201334 are Digambara Jain (Indra Sabha, Jagannath Sabha), 9th c. CE."}},{id:"karla",n:"Karla Caves",loc:"Pune, Maharashtra",lat:18.78,lon:73.47,p:2,f:{bud:"Great Chaitya (1st c. BCE \u2013 1st c. CE) \u2014 the largest rock-cut chaitya hall in India."}},{id:"kanheri",n:"Kanheri Caves",loc:"Mumbai, Maharashtra",lat:19.21,lon:72.91,p:3,f:{bud:"More than 100 Buddhist caves (1st c. BCE \u2013 10th c. CE) in Sanjay Gandhi National Park."}},{id:"amaravati",r:["krishna"],n:"Amaravati",loc:"Guntur region, Andhra Pradesh",lat:16.57,lon:80.36,p:1,f:{bud:"Great stupa of the Satavahana period on the Krishna; gives its name to the Amaravati school of art."}},{id:"nagarjunakonda",r:["krishna"],n:"Nagarjunakonda",loc:"Palnadu, Andhra Pradesh",lat:16.52,lon:79.24,p:2,f:{bud:"Ikshvaku capital Vijayapuri (3rd c. CE), named after the philosopher Nagarjuna. Monuments moved to an island when the Nagarjuna Sagar dam flooded the valley."}},{id:"taxila",n:"Taxila (Takshashila)",loc:"Rawalpindi, Punjab (Pakistan)",lat:33.75,lon:72.82,p:1,jp:"Gandhara",f:{bud:"Great centre of learning and of Gandhara art; Dharmarajika stupa. UNESCO site.",mjp:"Gandhara \xB7 capital Takshashila. King Pukkusati; later conquered by the Achaemenid Persians."}},{id:"dhauli",r:["daya"],n:"Dhauli",loc:"Khordha, Odisha",lat:20.19,lon:85.84,p:2,f:{bud:"Ashokan rock edicts beside the Daya river, linked with the Kalinga War (261 BCE), including the separate Kalinga edicts. Shanti Stupa (1972)."}},{id:"ratnagiri",n:"Ratnagiri",loc:"Jajpur, Odisha",lat:20.64,lon:86.33,p:3,f:{bud:"Vajrayana monastery (5th\u201313th c.) \u2014 part of Odisha\u2019s \u201CDiamond Triangle\u201D with Udayagiri and Lalitgiri."}},{id:"kesariya",r:["gandak"],n:"Kesariya",loc:"East Champaran, Bihar",lat:26.33,lon:84.85,p:3,f:{bud:"One of the largest stupas ever excavated; tradition says the Buddha gave his alms bowl to the Licchavis here."}},{id:"kundagrama",r:["gandak"],n:"Kundagrama",loc:"Vaishali, Bihar",lat:26.03,lon:85.17,p:1,f:{jai:"Birthplace of Mahavira (c. 599 BCE, traditional), son of Siddhartha and the Licchavi princess Trishala. Identified with Basokund near Vaishali."}},{id:"pawapuri",n:"Pawapuri",loc:"Nalanda, Bihar",lat:25.09,lon:85.54,p:1,f:{jai:"Where Mahavira attained nirvana (c. 527 BCE, traditional). The Jal Mandir stands in a lotus tank."}},{id:"vallabhi",n:"Vallabhi",loc:"Bhavnagar, Gujarat",lat:21.89,lon:71.88,p:1,f:{jai:"Second Jain Council (5th c. CE) under Devardhi Kshamashramana \u2014 the Shvetambara canon was written down."}},{id:"mathura",r:["yamuna"],n:"Mathura",loc:"Mathura, Uttar Pradesh",lat:27.49,lon:77.67,p:1,jp:"Surasena",f:{jai:"Kankali Tila: a Jain stupa and Kushan-period sculptures (1st\u20132nd c. CE) of the Mathura school.",mjp:"Surasena \xB7 capital Mathura, on the Yamuna. King Avantiputra was a disciple of the Buddha."}},{id:"shravanabelagola",n:"Shravanabelagola",loc:"Hassan, Karnataka",lat:12.86,lon:76.49,p:1,f:{jai:"57-ft monolithic Gommateshwara (Bahubali), made for Chavundaraya, minister of the Western Gangas (c. 981\u2013983 CE); Mahamastakabhisheka every 12 years. Chandragupta Maurya and Bhadrabahu ended their lives on Chandragiri hill."}},{id:"dilwara",n:"Dilwara Temples",loc:"Mount Abu, Rajasthan",lat:24.61,lon:72.72,p:1,f:{jai:"Marble temples: Vimal Vasahi (1031) by Vimal Shah, minister of the Chalukya king Bhima I; Luna Vasahi (1230) by Vastupala and Tejapala."}},{id:"ranakpur",n:"Ranakpur",loc:"Pali, Rajasthan",lat:25.12,lon:73.47,p:2,f:{jai:"Chaumukha temple of Adinatha (15th c.), built by Dharna Shah under Rana Kumbha; 1,444 carved pillars."}},{id:"palitana",r:["shetrunji"],n:"Palitana (Shatrunjaya)",loc:"Bhavnagar, Gujarat",lat:21.48,lon:71.8,p:1,f:{jai:"Shatrunjaya hill: more than 800 temples \u2014 the holiest Shvetambara pilgrimage, linked with Rishabhanatha."}},{id:"girnar",n:"Girnar",loc:"Junagadh, Gujarat",lat:21.53,lon:70.53,p:2,f:{jai:"Neminatha, the 22nd Tirthankara, attained nirvana here. Ashoka\u2019s rock edict and Rudradaman\u2019s inscription lie at the foot of the hill."}},{id:"sammedshikhar",n:"Sammed Shikharji",loc:"Giridih, Jharkhand",lat:23.96,lon:86.13,p:1,f:{jai:"Parasnath hill: 20 of the 24 Tirthankaras attained nirvana here \u2014 the most sacred Jain tirtha."}},{id:"udayagiri",n:"Udayagiri & Khandagiri",loc:"Bhubaneswar, Odisha",lat:20.26,lon:85.78,p:1,f:{jai:"Rock-cut cells for Jain monks under Kharavela of Kalinga (Mahameghavahana dynasty, 1st c. BCE); Hathigumpha inscription; Rani Gumpha."}},{id:"khajuraho",n:"Khajuraho",loc:"Chhatarpur, Madhya Pradesh",lat:24.85,lon:79.93,p:2,f:{jai:"Eastern group: Parshvanatha and Adinatha temples of the Chandelas (10th\u201311th c.). UNESCO site."}},{id:"sittanavasal",n:"Sittanavasal",loc:"Pudukkottai, Tamil Nadu",lat:10.46,lon:78.73,p:2,f:{jai:"Arivar Koil cave with Jain murals (7th\u20139th c.); nearby rock beds carry Tamil-Brahmi inscriptions."}},{id:"moodabidri",n:"Moodabidri",loc:"Dakshina Kannada, Karnataka",lat:13.07,lon:74.99,p:3,f:{jai:"\u201CJain Kashi\u201D of the south; Saavira Kambada Basadi (1,000 pillars), 1430 CE."}},{id:"gwalior",n:"Gopachal, Gwalior",loc:"Gwalior, Madhya Pradesh",lat:26.23,lon:78.17,p:3,f:{jai:"Colossal rock-cut Tirthankara images on the fort hill, Tomara period (15th c.)."}},{id:"ayodhya",r:["ghaghara"],n:"Ayodhya (Saketa)",loc:"Ayodhya, Uttar Pradesh",lat:26.8,lon:82.2,p:2,jp:"Kosala",f:{jai:"Birthplace of Rishabhanatha, the 1st Tirthankara, and of four others.",mjp:"Kosala \xB7 Saketa/Ayodhya was Kosala\u2019s other great city, sometimes named as its capital."}},{id:"hastinapur",r:["ganga"],n:"Hastinapur",loc:"Meerut, Uttar Pradesh",lat:29.16,lon:78.01,p:2,jp:"Kuru",f:{jai:"Birthplace of Shantinatha, Kunthunatha and Aranatha (16th\u201318th Tirthankaras).",mjp:"Kuru \xB7 the older capital in tradition, before Indraprastha. Excavated by B.B. Lal, 1950\u201352."}},{id:"champa",r:["ganga"],n:"Champa",loc:"Bhagalpur, Bihar",lat:25.25,lon:86.95,p:1,jp:"Anga",f:{mjp:"Anga \xB7 capital Champa, where the Champa meets the Ganga. Annexed by Bimbisara of Magadha.",jai:"Vasupujya, the 12th Tirthankara, was born and attained nirvana here."}},{id:"varanasi",r:["ganga"],n:"Varanasi",loc:"Varanasi, Uttar Pradesh",lat:25.32,lon:83.01,p:1,jp:"Kashi",f:{mjp:"Kashi \xB7 capital Varanasi. Famed for textiles; absorbed by Kosala, then Magadha.",jai:"Birthplace of Parshvanatha (23rd Tirthankara) and Suparshvanatha (7th)."}},{id:"pava",n:"Pava",loc:"Fazilnagar, Kushinagar, Uttar Pradesh",lat:26.72,lon:84.04,p:3,jp:"Malla",f:{mjp:"Malla \xB7 second capital, usually identified with Fazilnagar. Some link Pava with Pawapuri in Bihar, where Mahavira died."}},{id:"suktimati",n:"Suktimati",loc:"Near Banda, Uttar Pradesh (exact site uncertain)",lat:25.47,lon:80.33,p:2,jp:"Chedi",f:{mjp:"Chedi \xB7 capital Suktimati (Sotthivati), in Bundelkhand. Linked in legend with Shishupala."}},{id:"kaushambi",r:["yamuna"],n:"Kaushambi",loc:"Kaushambi, Uttar Pradesh",lat:25.34,lon:81.39,p:1,jp:"Vatsa",f:{mjp:"Vatsa \xB7 capital Kaushambi on the Yamuna. King Udayana, hero of Bhasa\u2019s Svapnavasavadattam.",bud:"Ghoshitarama monastery; the Buddha stayed here several times.",jai:"Birthplace of Padmaprabha, the 6th Tirthankara."}},{id:"indraprastha",r:["yamuna"],n:"Indraprastha",loc:"Purana Qila, Delhi",lat:28.61,lon:77.24,p:1,jp:"Kuru",f:{mjp:"Kuru \xB7 capital Indraprastha. The Kurus later turned into a republic."}},{id:"ahichchhatra",r:["ramganga"],n:"Ahichchhatra",loc:"Bareilly, Uttar Pradesh",lat:28.37,lon:79.13,p:2,jp:"Panchala",f:{mjp:"Panchala (north) \xB7 capital Ahichchhatra."}},{id:"kampilya",r:["ganga"],n:"Kampilya",loc:"Farrukhabad, Uttar Pradesh",lat:27.62,lon:79.28,p:2,jp:"Panchala",f:{mjp:"Panchala (south) \xB7 capital Kampilya.",jai:"Birthplace of Vimalanatha, the 13th Tirthankara."}},{id:"viratnagar",n:"Viratanagara (Bairat)",loc:"Kotputli-Behror (Jaipur), Rajasthan",lat:27.45,lon:76.18,p:1,jp:"Matsya",f:{mjp:"Matsya \xB7 capital Viratanagara. Bairat also has Ashoka\u2019s Bhabru edict and a circular Buddhist temple."}},{id:"potana",r:["manjira"],n:"Potana (Potali)",loc:"Bodhan, Telangana",lat:18.66,lon:77.89,p:1,jp:"Assaka",f:{mjp:"Assaka \xB7 capital Potana, usually identified with Bodhan. The only mahajanapada south of the Vindhyas, on the Godavari."}},{id:"ujjayini",r:["shipra"],n:"Ujjayini (Ujjain)",loc:"Ujjain, Madhya Pradesh",lat:23.18,lon:75.78,p:1,jp:"Avanti",f:{mjp:"Avanti (north) \xB7 capital Ujjayini. King Chanda Pradyota; Avanti was annexed by Magadha under Shishunaga."}},{id:"mahishmati",r:["narmada"],n:"Mahishmati",loc:"Maheshwar, Madhya Pradesh",lat:22.18,lon:75.59,p:2,jp:"Avanti",f:{mjp:"Avanti (south) \xB7 capital Mahishmati, on the Narmada."}},{id:"rajapura",n:"Rajapura",loc:"Rajouri, J&K (identification debated)",lat:33.38,lon:74.31,p:2,jp:"Kamboja",f:{mjp:"Kamboja \xB7 capital Rajapura (Hataka), often identified with Rajouri; many scholars place Kamboja further north-west, in the Hindu Kush. Famed for horses; later a republic."}}],Vs=[{n:"Gandhara",lat:34,lon:72.3,rx:1.3,ry:.9},{n:"Kamboja",lat:33.75,lon:74.2,rx:.85,ry:.55},{n:"Kuru",lat:29.2,lon:77.2,rx:1,ry:.95},{n:"Panchala",lat:28,lon:79.3,rx:1.15,ry:1},{n:"Matsya",lat:27.15,lon:76.35,rx:.8,ry:.65},{n:"Surasena",lat:27.35,lon:77.8,rx:.5,ry:.45},{n:"Chedi",lat:25,lon:79.9,rx:.9,ry:.75},{n:"Vatsa",lat:25.35,lon:81.4,rx:.55,ry:.45},{n:"Kosala",lat:27.05,lon:82.2,rx:1.15,ry:.85},{n:"Kashi",lat:25.35,lon:82.85,rx:.5,ry:.42},{n:"Malla",lat:26.8,lon:83.95,rx:.5,ry:.42},{n:"Vajji",lat:26.2,lon:85.5,rx:.85,ry:.5},{n:"Magadha",lat:25,lon:85.3,rx:.95,ry:.62},{n:"Anga",lat:25,lon:87.05,rx:.7,ry:.6},{n:"Avanti",lat:22.85,lon:75.8,rx:1.15,ry:1.05},{n:"Assaka",lat:18.9,lon:77.7,rx:1.1,ry:.9}],Ah=[[76.95,30.7],[76.45,30.25],[75.9,29.95],[75.03,29.53],[74.32,29.58],[73.9,29.32],[73.21,29.19],[72.86,29.12],[72.2,28.95],[71.33,28.77],[70.6,28.2],[70,27.6],[69.6,26.8],[69.4,25.9],[69.6,24.9]],Ku=[["Arabian Sea",65.5,15.5,44,0,"sea"],["Bay of Bengal",88.5,15,44,0,"sea"],["Indian Ocean",78.5,6.6,40,0,"sea"],["H I M A L A Y A",83.6,29.6,30,-19,"mtn"],["Hindu Kush",69,35.6,26,18,"mtn"],["Karakoram",76.4,35.9,22,-20,"mtn"],["Tibetan Plateau",87,33.2,30,0,"mtn"],["Thar Desert",71.3,26.4,28,0,"mtn"],["Deccan Plateau",77.3,17.2,30,0,"mtn"],["Vindhya Range",78.3,23.75,22,-8,"mtn"],["Satpura Range",76.8,21.8,20,-4,"mtn"],["Aravalli",73.9,25.55,20,-55,"mtn"],["Western Ghats",74.6,14.3,22,-72,"mtn"],["Eastern Ghats",80,15.6,20,-58,"mtn"],["Rann of Kutch",70.2,24.15,18,0,"mtn"]],Rh={indus:{now:"Indus",rv:"Sindhu",anc:"Greek: Indos"},jhelum:{now:"Jhelum",rv:"Vitasta",anc:"Greek: Hydaspes"},chenab:{now:"Chenab",rv:"Asikni",anc:"Later: Chandrabhaga \xB7 Greek: Akesines"},ravi:{now:"Ravi",rv:"Parushni",anc:"Later: Iravati \xB7 Greek: Hydraotes"},beas:{now:"Beas",rv:"Vipash",anc:"Later: Vipasha \xB7 Greek: Hyphasis"},sutlej:{now:"Sutlej",rv:"Shutudri",anc:"Later: Shatadru"},ghaggar:{now:"Ghaggar\u2013Hakra",rv:"Sarasvati",note:"Widely identified with the Rigvedic Sarasvati; the identification is debated."},chautang:{now:"Chautang",rv:"Drishadvati",note:"Identification debated."},yamuna:{now:"Yamuna",rv:"Yamuna",anc:"Kalindi"},ganga:{now:"Ganga",rv:"Ganga",anc:"Jahnavi, Bhagirathi",note:"Named in the Rigveda\u2019s Nadistuti hymn (10.75)."},kabul:{now:"Kabul",rv:"Kubha",anc:"Greek: Kophen"},swat:{now:"Swat",rv:"Suvastu",anc:"Greek: Soastos"},gomal:{now:"Gomal",rv:"Gomati"},kurram:{now:"Kurram",rv:"Krumu"},soan:{now:"Soan",rv:"Sushoma (?)",note:"The Sushoma of the Nadistuti hymn is sometimes identified with the Soan."},amudarya:{now:"Amu Darya",rv:null,anc:"Vakshu (Sanskrit) \xB7 Greek: Oxus"},kokcha:{now:"Kokcha",rv:null,note:"Joins the Amu Darya at Shortugai."},narmada:{now:"Narmada",rv:null,anc:"Reva \xB7 Greek: Namados"},tapi:{now:"Tapi",rv:null,anc:"Tapti"},son:{now:"Son",rv:null,anc:"Shona, Hiranyavaha \xB7 Greek: Erannoboas"},gandak:{now:"Gandak",rv:null,anc:"Sadanira (Shatapatha Brahmana), Narayani"},ghaghara:{now:"Ghaghara",rv:null,anc:"Sarayu",note:"The Rigveda names a Sarayu, but it may be a river further north-west."},rapti:{now:"Rapti",rv:null,anc:"Achiravati (Pali texts)"},gomti:{now:"Gomti",rv:null,anc:"Gomati (Puranas)",note:"Not the Rigvedic Gomati, which is the Gomal."},chambal:{now:"Chambal",rv:null,anc:"Charmanvati"},betwa:{now:"Betwa",rv:null,anc:"Vetravati"},shipra:{now:"Shipra",rv:null,anc:"Kshipra"},luni:{now:"Luni",rv:null,anc:"Lavanavari"},sabarmati:{now:"Sabarmati",rv:null},godavari:{now:"Godavari",rv:null,anc:"Gautami"},krishna:{now:"Krishna",rv:null,anc:"Krishnaveni"},tungabhadra:{now:"Tungabhadra",rv:null,anc:"Pampa"},kaveri:{now:"Kaveri",rv:null,anc:"Ponni (Tamil)"},mahanadi:{now:"Mahanadi",rv:null,anc:"Chitrotpala"},brahmaputra:{now:"Brahmaputra",rv:null,anc:"Lauhitya"},damodar:{now:"Damodar",rv:null},hindon:{now:"Hindon",rv:null,note:"Tributary of the Yamuna."},dasht:{now:"Dasht",rv:null},bolan:{now:"Bolan",rv:null},bhogavo:{now:"Bhogavo",rv:null,note:"Tributary of the Sabarmati."},bhadar:{now:"Bhadar",rv:null},pravara:{now:"Pravara",rv:null,note:"Tributary of the Godavari."},manhar:{now:"Mansar and Manhar",rv:null,note:"Seasonal streams on Khadir Bet."},belan:{now:"Belan",rv:null,note:"Tributary of the Tons, in the Ganga basin."},kothari:{now:"Kothari",rv:null,note:"Tributary of the Banas."},sai:{now:"Sai",rv:null,note:"Tributary of the Gomti."},maski:{now:"Maski",rv:null,note:"Tributary of the Tungabhadra."},kortallaiyar:{now:"Kortallaiyar",rv:null},jurreru:{now:"Jurreru",rv:null},lidder:{now:"Lidder",rv:null,note:"Tributary of the Jhelum."},burhabalang:{now:"Burhabalang",rv:null},rohini:{now:"Rohini",rv:null,note:"The Shakyas and Koliyas quarrelled over its waters."},phalgu:{now:"Phalgu (Lilajan)",rv:null,anc:"Niranjana (Nairanjana)"},hiranyavati:{now:"Hiranyavati",rv:null,note:"Small river beside the Mahaparinirvana site."},waghora:{now:"Waghora",rv:null},daya:{now:"Daya",rv:null,note:"Tradition says it ran red after the Kalinga War."},shetrunji:{now:"Shetrunji",rv:null},ramganga:{now:"Ramganga",rv:null},manjira:{now:"Manjira",rv:null,note:"Tributary of the Godavari."}},Xu=[{n:"Kabul",c:[[69.17,34.53],[69.77,34.59],[70.45,34.43],[71,34.3],[71.36,34.17],[71.72,34.05],[71.98,34],[72.24,33.9]]},{n:"Swat",c:[[72.58,35.47],[72.53,35.13],[72.36,34.78],[72.03,34.65],[71.75,34.45],[71.72,34.1]]},{n:"Gomal",c:[[68.4,32.45],[69,32.2],[69.6,32.05],[70.1,32],[70.5,31.9],[70.85,31.65]]},{n:"Kurram",c:[[69.6,33.8],[70.05,33.75],[70.3,33.55],[70.55,33.35],[70.6,33],[70.9,32.8],[71.25,32.65]]},{n:"Soan",c:[[73.4,33.85],[73.15,33.62],[73,33.5],[72.65,33.25],[72.3,33.15],[71.85,33.1]]},{n:"Chautang",dash:!0,c:[[77.25,30.3],[76.85,29.95],[76.45,29.6],[76.11,29.3],[75.72,29.15],[75.2,29.2],[74.6,29.3],[74.32,29.55]]},{n:"Luni",c:[[74.6,26.5],[74,26.2],[73.4,25.95],[72.8,25.9],[72.24,25.85],[72,25.65],[71.75,24.95],[71.4,24.5],[71.2,24.25]]},{n:"Sabarmati",c:[[73.35,24.35],[73.05,23.85],[72.75,23.45],[72.63,23.2],[72.58,23],[72.5,22.6],[72.45,22.3]]},{n:"Rapti",c:[[82.6,28.05],[82.3,27.85],[82.05,27.6],[82.25,27.45],[82.7,27.25],[83.1,26.95],[83.35,26.75],[83.57,26.28]]},{n:"Gomti",c:[[80.1,28.6],[80.4,27.9],[80.75,27.3],[80.95,26.85],[81.5,26.55],[82.07,26.26],[82.68,25.75],[83.17,25.5]]},{n:"Hindon",c:[[77.6,30.1],[77.62,29.6],[77.55,29],[77.43,28.65],[77.42,28.45]]},{n:"Shipra",c:[[75.95,22.62],[75.85,22.95],[75.77,23.18],[75.6,23.5],[75.45,23.8],[75.3,24.05]]},{n:"Damodar",c:[[84.8,23.75],[85.5,23.7],[86.1,23.68],[86.8,23.62],[87.32,23.48],[87.9,23.1],[88.05,22.6],[88.1,22.25]]}],ju=[["indus","Indus",70.85,29.4],["jhelum","Jhelum",73.4,32.6],["chenab","Chenab",73,31.7],["ravi","Ravi",73.5,31],["beas","Beas",75.7,31.75],["sutlej","Sutlej",75.5,30.95],["ghaggar","Sarasvati",73.6,29.25],["chautang","Chautang",75.9,29.2],["yamuna","Yamuna",78.9,26.85],["ganga","Ganges",80.6,26.4],["kabul","Kabul",70.6,34.4],["swat","Swat",72.4,35],["gomal","Gomal",69.7,32.05],["kurram","Kurram",70.5,33.4],["soan","Soan",72.7,33.28],["amudarya","Amu Darya",66.8,37.3],["narmada","Narmada",76.3,22.3],["tapi","Tapi",75,21.25],["son","Son",83,24.6],["gandak","Gandak",84.5,26.6],["ghaghara","Ghaghara",83.4,26.4],["rapti","Rapti",82.6,27.3],["gomti","Gomti",81.5,26.55],["chambal","Chambal",77,25.95],["betwa","Betwa",78.7,25],["shipra","Shipra",75.6,23.5],["luni","Luni",73.3,25.95],["sabarmati","Sabarmati",72.7,23.4],["godavari","Godavari",79.8,18.6],["krishna","Krishna",78.3,16.2],["tungabhadra","Tungabhadra",76.5,15.5],["kaveri","Cauvery",78.3,11.1],["mahanadi","Mahananadi",84.2,20.9],["brahmaputra","Brahmaputra",91.2,26.25],["damodar","Damodar",86.5,23.65],["hindon","Hindon",77.6,29.4]],Yu={"andaman-and-nicobar-islands":"Sri Vijaya Puram (Port Blair)","andhra-pradesh":"Amaravati","arunachal-pradesh":"Itanagar",assam:"Dispur",bihar:"Patna",chandigarh:"Chandigarh",chhattisgarh:"Raipur","dadra-and-nagar-haveli-and-daman-and-diu":"Daman","delhi-nct":"New Delhi",goa:"Panaji",gujarat:"Gandhinagar",haryana:"Chandigarh","himachal-pradesh":"Shimla","jammu-and-kashmir":"Srinagar (summer), Jammu (winter)",jharkhand:"Ranchi",karnataka:"Bengaluru",kerala:"Thiruvananthapuram",ladakh:"Leh",lakshadweep:"Kavaratti","madhya-pradesh":"Bhopal",maharashtra:"Mumbai",manipur:"Imphal",meghalaya:"Shillong",mizoram:"Aizawl",nagaland:"Kohima",odisha:"Bhubaneswar",puducherry:"Puducherry",punjab:"Chandigarh",rajasthan:"Jaipur",sikkim:"Gangtok","tamil-nadu":"Chennai",telangana:"Hyderabad",tripura:"Agartala","uttar-pradesh":"Lucknow",uttarakhand:"Dehradun","west-bengal":"Kolkata",sindh:"Karachi","punjab-pakistan":"Lahore",balochistan:"Quetta","khyber-pakhtunkhwa":"Peshawar","islamabad-capital-territory":"Islamabad",nepal:"Kathmandu",bangladesh:"Dhaka",bhutan:"Thimphu","sri-lanka":"Sri Jayawardenepura Kotte",afghanistan:"Kabul"};var Gs=new Map;function za(i,t,e,n,a,r,s,o=2){let l=Gs.get(i);return l||(l={id:i,n:t,loc:e,lat:n,lon:a,p:o,f:{}},Gs.set(i,l)),l.f[r]=s,o<l.p&&(l.p=o),l}var u_=[["Bandipur","Karnataka","1973\u201374",1456,150,11.662,76.627],["Corbett","Uttarakhand","1973\u201374",1288,260,29.549,78.935],["Kanha","Madhya Pradesh","1973\u201374",2052,105,22.228,80.645],["Manas","Assam","1973\u201374",2837,58,26.717,90.933],["Melghat","Maharashtra","1973\u201374",2769,57,21.446,77.197],["Palamau","Jharkhand","1973\u201374",1130,1,23.689,84.249],["Ranthambore","Rajasthan","1973\u201374",1411,57,26.017,76.503],["Similipal","Odisha","1973\u201374",2750,16,21.833,86.333],["Sundarbans","West Bengal","1973\u201374",2585,100,21.838,88.885],["Periyar","Kerala","1978\u201379",925,30,9.578,77.18],["Sariska","Rajasthan","1978\u201379",1213,19,27.318,76.437],["Buxa","West Bengal","1982\u201383",758,1,26.65,89.58],["Indravati","Chhattisgarh","1982\u201383",2799,1,19.205,81.031],["Namdapha","Arunachal Pradesh","1982\u201383",2053,1,27.483,96.383],["Nagarjunsagar-Srisailam","Andhra Pradesh","1982\u201383",3296,58,16.3,78.983],["Dudhwa","Uttar Pradesh","1987\u201388",2202,135,28.508,80.68],["Kalakad-Mundanthurai","Tamil Nadu","1988\u201389",1602,5,8.683,77.317],["Valmiki","Bihar","1989\u201390",899,54,27.332,84.163],["Pench (MP)","Madhya Pradesh","1992\u201393",1180,77,21.693,79.248],["Tadoba-Andhari","Maharashtra","1993\u201394",1728,97,20.267,79.4],["Bandhavgarh","Madhya Pradesh","1993\u201394",1537,135,23.699,80.962],["Panna","Madhya Pradesh","1994\u201395",1598,55,24.73,80.011],["Dampa","Mizoram","1994\u201395",988,0,23.567,92.367],["Bhadra","Karnataka","1998\u201399",1064,28,13.695,75.637],["Pench (Maharashtra)","Maharashtra","1998\u201399",741,48,21.74,79.33],["Pakke","Arunachal Pradesh","1999\u20132000",1198,6,27.083,92.858],["Nameri","Assam","1999\u20132000",464,3,27.01,92.79],["Satpura","Madhya Pradesh","1999\u20132000",2133,50,22.495,78.231],["Anamalai","Tamil Nadu","2008\u201309",1480,16,10.417,77.057],["Udanti-Sitanadi","Chhattisgarh","2008\u201309",1843,1,20.186,81.936],["Satkosia","Odisha","2008\u201309",964,0,20.54,84.832],["Kaziranga","Assam","2008\u201309",1174,104,26.667,93.35],["Achanakmar","Chhattisgarh","2008\u201309",914,5,22.437,81.838],["Kali","Karnataka","2008\u201309",1098,17,14.956,74.252],["Sanjay-Dubri","Madhya Pradesh","2008\u201309",1675,16,23.885,82.055],["Mudumalai","Tamil Nadu","2008\u201309",689,114,11.6,76.5],["Nagarhole","Karnataka","2008\u201309",1206,141,12.06,76.151],["Parambikulam","Kerala","2008\u201309",644,31,10.383,76.708],["Sahyadri","Maharashtra","2009\u201310",1166,0,17.486,73.809],["Biligiri Ranganatha Temple","Karnataka","2010\u201311",575,37,11.994,77.141],["Kawal","Telangana","2012\u201313",2015,0,18.994,79.25],["Sathyamangalam","Tamil Nadu","2013\u201314",1408,85,11.64,77.226],["Mukundra Hills","Rajasthan","2013\u201314",760,1,24.868,75.856],["Nawegaon-Nagzira","Maharashtra","2013\u201314",1895,11,20.933,80.167],["Amrabad","Telangana","2014",2611,12,16.38,78.83],["Pilibhit","Uttar Pradesh","2014",730,63,28.719,80.072],["Bor","Maharashtra","2014",816,9,20.978,78.676],["Rajaji","Uttarakhand","2015",1075,54,30.058,78.173],["Orang","Assam","2016",492,16,26.557,92.328],["Kamlang","Arunachal Pradesh","2016",783,0,27.667,96.433],["Srivilliputhur-Megamalai","Tamil Nadu","2021",1017,12,9.394,77.364],["Ramgarh Vishdhari","Rajasthan","2022",1502,1,25.983,75.317],["Ranipur","Uttar Pradesh","2022",529,0,24.96,81.064],["Veerangana Durgavati","Madhya Pradesh","2023",2339,0,23.54,79.72],["Dholpur-Karauli","Rajasthan","2023",600,0,26.5,77.02],["Guru Ghasidas-Tamor Pingla","Chhattisgarh","2024",2829,0,23.602,82.472],["Ratapani","Madhya Pradesh","2024",1271,0,22.918,77.722],["Madhav","Madhya Pradesh","2025",1751,5,25.5,77.817]],$u=i=>i.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),qu={Corbett:"Highest tiger count of any reserve in 2022. Project Tiger was launched here in 1973.",Sundarbans:"Mangrove tigers that swim between islands.",Kaziranga:"Also famous for the one-horned rhinoceros.","Nagarjunsagar-Srisailam":"Largest tiger reserve in India by area.",Bor:"Smallest core (critical tiger habitat) of any reserve.",Madhav:"58th and newest tiger reserve, notified March 2025.",Ratapani:"57th tiger reserve, near Bhopal; includes the Bhimbetka rock shelters area.","Guru Ghasidas-Tamor Pingla":"56th tiger reserve; third-largest by area.",Ranthambore:"Dry deciduous forest around a 10th-century fort.",Sariska:"Tigers were wiped out by 2005 and reintroduced from Ranthambore in 2008.",Panna:"Tigers were lost by 2009 and successfully reintroduced.",Namdapha:"Home to four big cats: tiger, leopard, clouded leopard and snow leopard.",Periyar:"Around the Periyar lake, in the Cardamom Hills.",Similipal:"Known for melanistic (black) tigers."};for(let[i,t,e,n,a,r,s]of u_){let o=["Corbett","Kanha","Ranthambore","Sundarbans","Kaziranga","Bandhavgarh","Periyar","Bandipur","Tadoba-Andhari","Manas"].includes(i);za("tr-"+$u(i),i,t,r,s,"tgr",`Tiger reserve, notified ${e}. Area about ${n.toLocaleString("en-IN")} km\xB2${a>0?`; ${a} tigers in the 2022 estimate`:""}.${qu[i]?" "+qu[i]:""}`,o?1:2)}var d_=[["tr-corbett","Corbett","Uttarakhand",29.549,78.935,"Jim Corbett National Park: India\u2019s first national park (1936, as Hailey National Park).",1],["tr-kaziranga","Kaziranga","Assam",26.667,93.35,"Kaziranga National Park: two-thirds of the world\u2019s one-horned rhinos. UNESCO World Heritage Site (1985).",1],["tr-manas","Manas","Assam",26.717,90.933,"Manas National Park: UNESCO site; pygmy hog, golden langur, wild water buffalo.",1],["np-keibul-lamjao","Keibul Lamjao","Manipur",24.5,93.82,"The world\u2019s only floating national park, on the phumdis of Loktak Lake; last home of the sangai deer.",1],["np-silent-valley","Silent Valley","Kerala",11.08,76.45,"Lion-tailed macaque; saved from a dam by the \u201CSave Silent Valley\u201D movement (1970s\u201380s).",1],["np-eravikulam","Eravikulam","Kerala",10.2,77.08,"Nilgiri tahr stronghold; contains Anamudi; Neelakurinji blooms every 12 years.",2],["tr-periyar","Periyar","Kerala",9.578,77.18,"Periyar National Park, within the tiger reserve.",1],["np-gir","Gir","Gujarat",21.13,70.8,"Gir National Park: the only wild home of the Asiatic lion.",1],["tr-kanha","Kanha","Madhya Pradesh",22.228,80.645,"Kanha National Park: saved the hard-ground barasingha; said to have inspired Kipling\u2019s Jungle Book.",1],["tr-bandhavgarh","Bandhavgarh","Madhya Pradesh",23.699,80.962,"Bandhavgarh National Park: one of the highest tiger densities; Mohan, the famous white tiger (1951), came from the Rewa forests here.",1],["tr-ranthambore","Ranthambore","Rajasthan",26.017,76.503,"Ranthambore National Park.",1],["tr-sundarbans","Sundarbans","West Bengal",21.838,88.885,"Sundarbans National Park: UNESCO site (1987); largest mangrove forest in the world.",1],["np-hemis","Hemis","Ladakh",33.95,77.4,"Largest national park in India; snow leopard.",1],["np-great-himalayan","Great Himalayan","Himachal Pradesh",31.78,77.47,"UNESCO World Heritage Site (2014); western tragopan, musk deer.",2],["np-valley-of-flowers","Valley of Flowers","Uttarakhand",30.73,79.6,"Alpine meadows; UNESCO site together with Nanda Devi.",1],["np-nanda-devi","Nanda Devi","Uttarakhand",30.42,79.85,"UNESCO World Heritage Site (1988); core of the Nanda Devi Biosphere Reserve.",2],["np-dachigam","Dachigam","Jammu and Kashmir",34.13,75,"Last home of the hangul (Kashmir stag).",2],["np-desert","Desert National Park","Rajasthan",26.75,70.6,"Thar Desert; Great Indian bustard; fossil park at Akal.",1],["rm-keoladeo","Keoladeo","Rajasthan",27.16,77.52,"Keoladeo (Bharatpur) National Park: UNESCO site; famous winter home of Siberian cranes in the past.",1],["np-sanjay-gandhi","Sanjay Gandhi","Maharashtra",19.24,72.88,"National park inside Mumbai city; contains the Kanheri caves.",2],["np-guindy","Guindy","Tamil Nadu",13,80.23,"Small national park inside Chennai; blackbuck.",3],["np-bannerghatta","Bannerghatta","Karnataka",12.8,77.58,"Near Bengaluru; India\u2019s first butterfly park.",3],["tr-nagarhole","Nagarhole","Karnataka",12.06,76.151,"Rajiv Gandhi (Nagarhole) National Park; part of the Nilgiri Biosphere Reserve.",2],["tr-bandipur","Bandipur","Karnataka",11.662,76.627,"Bandipur National Park; part of the Nilgiri Biosphere Reserve.",1],["tr-mudumalai","Mudumalai","Tamil Nadu",11.6,76.5,"Mudumalai National Park; Asian elephants.",2],["np-mukurthi","Mukurthi","Tamil Nadu",11.3,76.52,"Nilgiri tahr; montane grasslands and shola.",3],["tr-namdapha","Namdapha","Arunachal Pradesh",27.483,96.383,"Namdapha National Park; Patkai hills; hoolock gibbon.",2],["np-dibru-saikhowa","Dibru-Saikhowa","Assam",27.65,95.38,"Floodplain of the Brahmaputra; feral horses.",2],["np-khangchendzonga","Khangchendzonga","Sikkim",27.6,88.35,"India\u2019s first \u201Cmixed\u201D (natural and cultural) UNESCO World Heritage Site (2016).",1],["np-neora-valley","Neora Valley","West Bengal",27.05,88.7,"Red panda habitat.",3],["np-singalila","Singalila","West Bengal",27.15,88.05,"Red panda; highest national park in West Bengal.",3],["np-jaldapara","Jaldapara","West Bengal",26.7,89.28,"One-horned rhino, in the Dooars.",2],["tr-similipal","Similipal","Odisha",21.833,86.333,"Similipal National Park; Similipal Biosphere Reserve.",2],["rm-bhitarkanika","Bhitarkanika","Odisha",20.65,86.9,"Bhitarkanika National Park: largest population of saltwater crocodiles in India.",1],["np-kuno","Kuno","Madhya Pradesh",25.6,77.1,"Cheetahs reintroduced from Namibia (2022) and South Africa (2023).",1],["tr-panna","Panna","Madhya Pradesh",24.73,80.011,"Panna National Park, on the Ken river.",2],["tr-pench-mp","Pench (MP)","Madhya Pradesh",21.693,79.248,"Pench National Park (Indira Priyadarshini); Jungle Book country.",2],["tr-satpura","Satpura","Madhya Pradesh",22.495,78.231,"Satpura National Park, around Pachmarhi.",2],["tr-madhav","Madhav","Madhya Pradesh",25.5,77.817,"Madhav National Park, Shivpuri.",2],["tr-tadoba-andhari","Tadoba-Andhari","Maharashtra",20.267,79.4,"Tadoba National Park; Maharashtra\u2019s oldest national park (1955).",1],["tr-indravati","Indravati","Chhattisgarh",19.205,81.031,"Indravati National Park; wild buffalo.",2],["np-kanger-valley","Kanger Valley","Chhattisgarh",18.85,81.98,"Kotumsar caves; Bastar hill myna.",2],["tr-guru-ghasidas-tamor-pingla","Guru Ghasidas-Tamor Pingla","Chhattisgarh",23.602,82.472,"Guru Ghasidas National Park.",2],["np-papikonda","Papikonda","Andhra Pradesh",17.45,81.45,"Godavari gorge through the Eastern Ghats.",3],["np-sri-venkateswara","Sri Venkateswara","Andhra Pradesh",13.65,79.3,"Seshachalam hills near Tirupati; red sanders.",3],["np-kudremukh","Kudremukh","Karnataka",13.2,75.25,"Western Ghats grasslands and shola; source of the Tunga and Bhadra.",2],["tr-kali","Kali","Karnataka",14.956,74.252,"Anshi National Park and Dandeli sanctuary make up the Kali Tiger Reserve.",2],["np-mollem","Bhagwan Mahavir (Mollem)","Goa",15.35,74.25,"Dudhsagar falls.",3],["np-marine-kachchh","Marine National Park, Gulf of Kachchh","Gujarat",22.5,69.7,"India\u2019s first marine national park (1982); coral reefs.",1],["rm-gulf-of-mannar","Gulf of Mannar","Tamil Nadu",9.1,79.15,"Gulf of Mannar Marine National Park: 21 islands, corals, dugong.",1],["np-wandoor","Mahatma Gandhi Marine (Wandoor)","Andaman and Nicobar Islands",11.6,92.6,"Marine national park near Sri Vijaya Puram (Port Blair).",2],["np-campbell-bay","Campbell Bay","Andaman and Nicobar Islands",7.05,93.85,"Great Nicobar Biosphere Reserve.",3],["np-galathea","Galathea","Andaman and Nicobar Islands",6.85,93.88,"Great Nicobar; leatherback turtles nest on its beaches.",3],["np-saddle-peak","Saddle Peak","Andaman and Nicobar Islands",13.16,93,"Around Saddle Peak (732 m), highest point of the Andaman Islands.",3],["np-south-button","South Button Island","Andaman and Nicobar Islands",12.22,93.03,"Smallest national park in India.",3],["tr-dudhwa","Dudhwa","Uttar Pradesh",28.508,80.68,"Dudhwa National Park; swamp deer, rhinos reintroduced in 1984.",1],["tr-rajaji","Rajaji","Uttarakhand",30.058,78.173,"Rajaji National Park, along the Shiwaliks near Haridwar.",2],["np-gangotri","Gangotri","Uttarakhand",30.95,79.05,"Gangotri glacier, source of the Bhagirathi.",3],["np-pin-valley","Pin Valley","Himachal Pradesh",31.95,78.1,"Cold desert of Spiti; snow leopard, ibex.",3],["tr-valmiki","Valmiki","Bihar",27.332,84.163,"Valmiki National Park, Bihar\u2019s only national park.",2],["tr-palamau","Palamau","Jharkhand",23.689,84.249,"Betla National Park lies within it.",2],["tr-mukundra-hills","Mukundra Hills","Rajasthan",24.868,75.856,"Darrah (Mukundra Hills) National Park.",3],["np-nokrek","Nokrek","Meghalaya",25.67,90.33,"Garo Hills; wild citrus gene sanctuary; red panda.",3],["np-balphakram","Balphakram","Meghalaya",25.2,90.85,"\u201CLand of perpetual winds\u201D, Garo Hills.",3],["np-phawngpui","Phawngpui","Mizoram",22.63,93.05,"Blue Mountain National Park, around Mizoram\u2019s highest peak.",3],["np-intanki","Intanki","Nagaland",25.7,93.55,"Hoolock gibbon.",3],["np-clouded-leopard","Clouded Leopard","Tripura",23.73,91.37,"Inside the Sepahijala sanctuary.",3],["np-raimona","Raimona","Assam",26.7,90.1,"Golden langur; part of the Manas landscape.",3],["np-dehing-patkai","Dehing Patkai","Assam",27.35,95.55,"Assam valley tropical wet evergreen forest; Burhi Dihing river.",3],["tr-orang","Orang","Assam",26.557,92.328,"Orang National Park: \u201Cmini Kaziranga\u201D, rhinos on the Brahmaputra bank.",2],["tr-nameri","Nameri","Assam",27.01,92.79,"Nameri National Park, on the Jia Bharali (Kameng).",3],["np-velavadar","Velavadar (Blackbuck)","Gujarat",22.05,72.05,"Blackbuck and lesser florican grasslands.",2],["np-vansda","Vansda","Gujarat",20.75,73.48,"Dangs forest, south Gujarat.",3],["np-kalesar","Kalesar","Haryana",30.38,77.48,"Sal forests of the Shiwaliks.",3],["rm-sultanpur","Sultanpur","Haryana",28.46,76.89,"Sultanpur National Park, a bird sanctuary near Gurugram.",2],["np-chandoli","Chandoli","Maharashtra",17.19,73.8,"Part of the Sahyadri Tiger Reserve.",3],["tr-melghat","Melghat","Maharashtra",21.446,77.197,"Gugamal National Park lies within it.",2],["np-kbr","Kasu Brahmananda Reddy","Telangana",17.42,78.42,"National park inside Hyderabad.",3],["tr-anamalai","Anamalai","Tamil Nadu",10.417,77.057,"Indira Gandhi (Anamalai) National Park.",2],["tr-sanjay-dubri","Sanjay-Dubri","Madhya Pradesh",23.885,82.055,"Sanjay National Park.",3],["np-middle-button","Middle Button Island","Andaman and Nicobar Islands",12.27,93.02,"One of the three tiny Button Island national parks near Swaraj Dweep (Havelock).",3],["np-north-button","North Button Island","Andaman and Nicobar Islands",12.32,93.07,"One of the three tiny Button Island national parks near Swaraj Dweep (Havelock).",3],["np-mount-harriet","Mount Manipur (Mount Harriet)","Andaman and Nicobar Islands",11.71,92.73,"Renamed Mount Manipur National Park in 2021. The view of North Bay Island from its summit was on the old \u20B920 note.",3],["np-rani-jhansi","Rani Jhansi Marine","Andaman and Nicobar Islands",12.05,93.05,"Marine national park in Ritchie\u2019s Archipelago; mangroves and coral reefs.",3],["np-rajiv-gandhi-ap","Rajiv Gandhi (Rameswaram)","Andhra Pradesh",14.73,78.53,"Small national park in YSR Kadapa district.",3],["np-mouling","Mouling","Arunachal Pradesh",28.65,95.05,"Siang valley; takin, red panda and clouded leopard.",3],["tr-pench-maharashtra","Pench (Maharashtra)","Maharashtra",21.74,79.33,"Pench National Park (Maharashtra side), across the Pench river from the MP park.",3],["np-nawegaon","Nawegaon","Maharashtra",20.93,80.1,"Nawegaon lake and bird sanctuary; part of the Navegaon-Nagzira Tiger Reserve.",2],["np-inderkilla","Inderkilla","Himachal Pradesh",31.9,77.15,"Kullu district, notified 2010.",3],["np-khirganga","Khirganga","Himachal Pradesh",31.98,77.52,"Parvati valley, Kullu; hot springs at Khirganga.",3],["np-simbalbara","Simbalbara (Col. Sher Jung)","Himachal Pradesh",30.45,77.48,"Sal forests in the Paonta valley, Sirmaur; goral and sambar.",3],["np-kishtwar","Kishtwar","Jammu and Kashmir",33.58,75.95,"Upper Chenab catchment; snow leopard, musk deer.",2],["np-kazinag","Kazinag","Jammu and Kashmir",34.18,74.15,"Near Uri on the LoC; markhor.",3],["np-salim-ali","Salim Ali (City Forest)","Jammu and Kashmir",34.08,74.84,"Srinagar; still on the list though most of it was turned into a golf course.",3],["np-anamudi-shola","Anamudi Shola","Kerala",10.25,77.2,"Shola forests of the Munnar hills (2003).",3],["np-mathikettan-shola","Mathikettan Shola","Kerala",10,77.23,"Cardamom Hills, Idukki; elephant corridor.",3],["np-pambadum-shola","Pambadum Shola","Kerala",10.13,77.25,"Smallest national park in Kerala.",3],["np-van-vihar","Van Vihar","Madhya Pradesh",23.23,77.37,"National park and zoo beside the Upper Lake, Bhopal.",3],["np-ghughua","Mandla Plant Fossils (Ghughua)","Madhya Pradesh",23.15,80.98,"Plant fossils about 65 million years old, Dindori district.",2],["np-dinosaur-fossils","Dinosaur Fossils (Bagh)","Madhya Pradesh",22.4,74.9,"Dhar district; dinosaur eggs and nests of the Cretaceous period.",3],["np-sirohi","Sirohi (Shirui)","Manipur",25.1,94.47,"Ukhrul district; the only home of the Shirui lily, Manipur\u2019s state flower.",2],["np-murlen","Murlen","Mizoram",23.65,93.3,"Champhai district, near the Myanmar border.",3],["tr-sariska","Sariska","Rajasthan",27.318,76.437,"Sariska National Park (1982), Aravalli hills, Alwar.",2],["np-mahavir-harina","Mahavir Harina Vanasthali","Telangana",17.33,78.6,"Deer park on the edge of Hyderabad; blackbuck.",3],["np-mrugavani","Mrugavani","Telangana",17.35,78.28,"Chilkur, near Hyderabad.",3],["np-bison","Bison (Rajbari)","Tripura",23.27,91.45,"Inside the Trishna sanctuary; Indian gaur (bison).",3],["np-govind","Govind","Uttarakhand",31.1,78.2,"Govind Pashu Vihar, Uttarkashi; snow leopard project; the Tons and Supin rivers.",3],["np-gorumara","Gorumara","West Bengal",26.73,88.8,"Dooars grassland on the Murti and Jaldhaka rivers; one-horned rhino.",2],["tr-buxa","Buxa","West Bengal",26.65,89.58,"Buxa National Park, within the tiger reserve; Buxa fort.",3]];for(let[i,t,e,n,a,r,s]of d_)za(i,t,e,n,a,"ntp",r,s);var f_=[["Kolleru Lake","Andhra Pradesh","Eluru",2002,901,16.63,81.2,"Largest freshwater lake, between the Godavari and Krishna deltas."],["Deepor Beel","Assam","Guwahati",2002,40,26.13,91.65,"Assam\u2019s only Ramsar site; old channel of the Brahmaputra."],["Kanwar Taal (Kabar Taal)","Bihar","Begusarai",2020,26,25.62,86.13,"Bihar\u2019s first Ramsar site; among Asia\u2019s largest freshwater oxbow lakes."],["Nanda Lake","Goa","South Goa",2022,.42,15.26,74.1,"Goa\u2019s only Ramsar site."],["Thol Lake","Gujarat","Mehsana",2021,7,23.13,72.39,""],["Wadhvana Wetland","Gujarat","Vadodara",2021,6.3,22.17,73.48,""],["Khijadiya Bird Sanctuary","Gujarat","Jamnagar",2021,5.1,22.53,70.13,"Freshwater and saltwater wetlands side by side."],["Nalsarovar Bird Sanctuary","Gujarat","Ahmedabad",2012,120,22.82,72.03,"Largest natural wetland bird sanctuary in Gujarat."],["Sultanpur National Park","Haryana","Gurugram",2021,1.4,28.46,76.89,""],["Bhindawas Wildlife Sanctuary","Haryana","Jhajjar",2021,4.1,28.53,76.55,"Largest wetland in Haryana."],["Pong Dam Lake","Himachal Pradesh","Kangra",2002,157,32.03,76.08,"Maharana Pratap Sagar, the reservoir on the Beas."],["Chandra Taal","Himachal Pradesh","Lahaul and Spiti",2005,.49,32.48,77.6,"High-altitude lake near the Chandra river."],["Renuka Lake","Himachal Pradesh","Sirmaur",2005,.2,30.61,77.46,"Joint smallest Ramsar site in India (20 ha)."],["Ashtamudi Wetland","Kerala","Kollam",2002,61,8.95,76.58,"Estuary; gateway to Kerala\u2019s backwaters."],["Loktak Lake","Manipur","Bishnupur",1990,266,24.55,93.8,"Largest freshwater lake in north-east India; floating phumdis. On the Montreux Record."],["East Kolkata Wetlands","West Bengal","Kolkata",2002,125,22.55,88.45,"Treats the city\u2019s sewage through fish ponds."],["Nandur Madhameshwar","Maharashtra","Nashik",2019,14,20.03,74.12,"Maharashtra\u2019s first Ramsar site, on the Godavari."],["Nangal Wildlife Sanctuary","Punjab","Rupnagar",2019,1.2,31.4,76.37,""],["Nawabganj Bird Sanctuary","Uttar Pradesh","Unnao",2019,2.2,26.62,80.65,""],["Parvati Arga Bird Sanctuary","Uttar Pradesh","Gonda",2019,7.2,26.98,82.15,""],["Point Calimere","Tamil Nadu","Nagapattinam",2002,385,10.3,79.85,"Wildlife and bird sanctuary; flamingos."],["Keshopur-Miani Community Reserve","Punjab","Gurdaspur",2019,3.4,32.09,75.38,"India\u2019s first community reserve."],["Keoladeo National Park","Rajasthan","Bharatpur",1981,29,27.16,77.52,"One of India\u2019s first two Ramsar sites (1981). On the Montreux Record."],["Ropar Wetland","Punjab","Rupnagar",2002,13.7,31.03,76.5,"On the Sutlej."],["Rudrasagar Lake","Tripura","Sepahijala",2005,2.4,23.5,91.32,"Neermahal water palace stands in it."],["Saman Bird Sanctuary","Uttar Pradesh","Mainpuri",2019,5.3,27.02,79.18,""],["Samaspur Bird Sanctuary","Uttar Pradesh","Raebareli",2019,8,26,81.4,""],["Sambhar Lake","Rajasthan","Jaipur\u2013Nagaur",1990,240,26.97,75.08,"Largest inland saline lake in India."],["Sandi Bird Sanctuary","Uttar Pradesh","Hardoi",2019,3,27.3,79.97,""],["Sarsai Nawar Jheel","Uttar Pradesh","Etawah",2019,1.6,26.93,79.23,"Sarus crane wetland."],["Sasthamkotta Lake","Kerala","Kollam",2002,3.7,9.03,76.63,"Largest freshwater lake in Kerala."],["Haiderpur Wetland","Uttar Pradesh","Muzaffarnagar\u2013Bijnor",2021,69,29.4,78.03,"Inside the Hastinapur Wildlife Sanctuary."],["Surinsar-Mansar Lakes","Jammu and Kashmir","Jammu",2005,3.5,32.7,75.15,""],["Tso Moriri","Ladakh","Changthang",2002,120,32.9,78.3,"High-altitude brackish lake."],["Upper Ganga River (Brijghat\u2013Narora)","Uttar Pradesh","Bulandshahr\u2013Hapur",2005,266,28.5,78.25,"River stretch; Gangetic dolphin, gharial."],["Vembanad-Kol Wetland","Kerala","Alappuzha\u2013Kottayam",2002,1513,9.6,76.4,"Longest lake in India; largest wetland system of Kerala."],["Wular Lake","Jammu and Kashmir","Bandipora",1990,189,34.36,74.6,"Largest freshwater lake in India, on the Jhelum."],["Asan Barrage","Uttarakhand","Dehradun",2020,4.4,30.44,77.67,"Uttarakhand\u2019s first Ramsar site."],["Bhitarkanika Mangroves","Odisha","Kendrapara",2002,650,20.65,86.9,"Second-largest mangrove forest in India."],["Sur Sarovar","Uttar Pradesh","Agra",2020,4.3,27.25,77.85,"Also called Keetham Lake."],["Lonar Lake","Maharashtra","Buldhana",2020,4.3,19.98,76.51,"Crater lake made by a meteorite impact in basalt."],["Tso Kar","Ladakh","Changthang",2020,96,33.3,77.98,"Saline lake; black-necked cranes breed nearby."],["Hokera Wetland","Jammu and Kashmir","Srinagar",2005,13.8,34.08,74.7,"Hokersar, near Srinagar."],["Kanjli Wetland","Punjab","Kapurthala",2002,1.8,31.42,75.37,""],["Chilika Lake","Odisha","Puri\u2013Khordha\u2013Ganjam",1981,1165,19.72,85.32,"Largest coastal lagoon in India; one of India\u2019s first two Ramsar sites (1981)."],["Beas Conservation Reserve","Punjab","Hoshiarpur to Tarn Taran",2019,64,31.38,75.18,"River stretch; Indus river dolphin."],["Bakhira Sanctuary","Uttar Pradesh","Sant Kabir Nagar",2021,29,26.92,82.83,""],["Harike Wetland","Punjab","Tarn Taran\u2013Ferozepur",1990,41,31.17,75.02,"At the Beas\u2013Sutlej confluence."],["Karikili Bird Sanctuary","Tamil Nadu","Chengalpattu",2022,.58,12.62,79.85,""],["Pallikaranai Marsh","Tamil Nadu","Chennai",2022,12.5,12.94,80.21,"Urban freshwater marsh."],["Pichavaram Mangroves","Tamil Nadu","Cuddalore",2022,14.8,11.43,79.78,"With Kodiyampalayam mangroves."],["Pala Wetland","Mizoram","Saiha",2021,18.5,22.19,92.9,"Mizoram\u2019s only Ramsar site."],["Sakhya Sagar","Madhya Pradesh","Shivpuri",2022,2.5,25.45,77.7,"Inside Madhav National Park."],["Satkosia Gorge","Odisha","Angul",2021,982,20.6,84.85,"Mahanadi gorge through the Eastern Ghats."],["Bhoj Wetland","Madhya Pradesh","Bhopal",2002,32,23.23,77.33,"Upper and Lower lakes of Bhopal."],["Gulf of Mannar Marine Biosphere Reserve","Tamil Nadu","Ramanathapuram\u2013Thoothukudi",2022,527,9.1,79.15,""],["Ranganathittu Bird Sanctuary","Karnataka","Mandya",2022,5.2,12.42,76.65,"Islets in the Kaveri."],["Vembannur Wetland Complex","Tamil Nadu","Kanyakumari",2022,.2,8.13,77.37,"Joint smallest Ramsar site in India (20 ha)."],["Vellode Bird Sanctuary","Tamil Nadu","Erode",2022,.77,11.25,77.65,""],["Udhayamarthandapuram Bird Sanctuary","Tamil Nadu","Thiruvarur",2022,.44,10.45,79.48,""],["Vedanthangal Bird Sanctuary","Tamil Nadu","Chengalpattu",2022,.4,12.55,79.86,"One of India\u2019s oldest bird sanctuaries."],["Sirpur Lake","Madhya Pradesh","Indore",2022,1.6,22.71,75.82,""],["Koonthankulam Bird Sanctuary","Tamil Nadu","Tirunelveli",2021,.72,8.5,77.75,""],["Tampara Lake","Odisha","Ganjam",2021,3,19.35,84.97,""],["Hirakud Reservoir","Odisha","Sambalpur",2021,743,21.6,83.9,"Reservoir of the Hirakud dam on the Mahanadi."],["Ansupa Lake","Odisha","Cuttack",2021,2.3,20.45,85.6,"Largest freshwater lake in Odisha."],["Yashwant Sagar","Madhya Pradesh","Indore",2022,8.2,22.65,75.65,""],["Chitrangudi Bird Sanctuary","Tamil Nadu","Ramanathapuram",2021,2.6,9.33,78.48,""],["Suchindram Theroor Wetland Complex","Tamil Nadu","Kanyakumari",2022,.94,8.17,77.45,""],["Vaduvur Bird Sanctuary","Tamil Nadu","Thiruvarur",2022,1.1,10.7,79.32,""],["Kanjirankulam Bird Sanctuary","Tamil Nadu","Ramanathapuram",2022,.97,9.38,78.43,""],["Thane Creek","Maharashtra","Thane\u2013Mumbai",2022,65,19.1,72.98,"Flamingo sanctuary."],["Hygam Wetland","Jammu and Kashmir","Baramulla",2022,8,34.25,74.53,""],["Shallabugh Wetland","Jammu and Kashmir","Srinagar",2022,16.8,34.17,74.68,""],["Ankasamudra Bird Conservation Reserve","Karnataka","Vijayanagara",2023,1,15.03,76.2,""],["Aghanashini Estuary","Karnataka","Uttara Kannada",2023,48,14.48,74.38,""],["Magadi Kere Conservation Reserve","Karnataka","Gadag",2023,.54,15.25,75.57,""],["Karaivetti Bird Sanctuary","Tamil Nadu","Ariyalur",2023,4.5,10.98,79.18,""],["Longwood Shola","Tamil Nadu","Nilgiris",2023,1.2,11.43,76.88,"Shola forest near Kotagiri."],["Nagi Bird Sanctuary","Bihar","Jamui",2023,0,24.77,86.33,""],["Nakti Bird Sanctuary","Bihar","Jamui",2023,0,24.73,86.4,""],["Tawa Reservoir","Madhya Pradesh","Narmadapuram",2024,0,22.55,77.98,"On the Tawa, a tributary of the Narmada."],["Nanjarayan Bird Sanctuary","Tamil Nadu","Tiruppur",2024,0,11.15,77.38,""],["Kazhuveli Bird Sanctuary","Tamil Nadu","Villupuram",2024,0,12.1,79.85,""],["Sakkarakottai Bird Sanctuary","Tamil Nadu","Ramanathapuram",2025,0,9.37,78.82,""],["Therthangal Bird Sanctuary","Tamil Nadu","Ramanathapuram",2025,0,9.4,78.68,""],["Khecheopalri Lake","Sikkim","Gyalshing",2025,0,27.35,88.19,"Sacred \u201Cwish-fulfilling\u201D lake."],["Udhwa Lake","Jharkhand","Sahibganj",2025,0,24.98,87.8,"Jharkhand\u2019s first Ramsar site."],["Khichan Wetland","Rajasthan","Phalodi",2025,0,27.13,72.42,"Demoiselle cranes winter here."],["Menar Wetland Complex","Rajasthan","Udaipur",2025,0,24.59,74,""],["Udaypur Lake","Bihar","West Champaran",2025,0,26.88,84.4,""],["Gokul Reservoir","Bihar","Buxar",2025,0,25.62,84.12,""],["Gogabeel Lake","Bihar","Katihar",2025,0,25.45,87.58,""],["Kopra Reservoir","Chhattisgarh","Bilaspur",2025,0,22.05,82.1,"Chhattisgarh\u2019s first Ramsar site."],["Siliserh Lake","Rajasthan","Alwar",2025,0,27.53,76.53,""],["Patna Bird Sanctuary","Uttar Pradesh","Etah",2026,0,27.48,78.33,""],["Chhari-Dhand","Gujarat","Kutch",2026,0,23.85,69.25,"Seasonal wetland in the Banni grasslands."],["Shekha Jheel Bird Sanctuary","Uttar Pradesh","Aligarh",2026,0,27.85,78.18,""],["Surha Tal (Jai Prakash Narayan Bird Sanctuary)","Uttar Pradesh","Ballia",2026,0,25.82,84.17,"India\u2019s 100th Ramsar site."],["Glaw Lake","Arunachal Pradesh","Lohit",2026,0,27.7,96.42,"India\u2019s 101st Ramsar site; Arunachal\u2019s first."],["Sauj Jheel","Uttar Pradesh","Mainpuri",2026,0,27.18,79.05,"One of the two newest Ramsar sites (15 October 2026)."],["Sukhna Lake","Chandigarh","Chandigarh",2026,0,30.74,76.82,"One of the two newest Ramsar sites (15 October 2026)."],["Sundarban Wetland","West Bengal","South 24 Parganas",2019,4230,21.838,88.885,"Largest Ramsar site in India."]],p_={"Keoladeo National Park":"rm-keoladeo","Bhitarkanika Mangroves":"rm-bhitarkanika","Gulf of Mannar Marine Biosphere Reserve":"rm-gulf-of-mannar","Sultanpur National Park":"rm-sultanpur","Sundarban Wetland":"tr-sundarbans","Satkosia Gorge":"tr-satkosia"};for(let[i,t,e,n,a,r,s,o]of f_){if(!t)continue;let l=p_[i]||"rm-"+$u(i),h=["Chilika Lake","Keoladeo National Park","Wular Lake","Loktak Lake","Sambhar Lake","Sundarban Wetland","Vembanad-Kol Wetland","Kolleru Lake"].includes(i),u=za(l,i.replace(/ National Park$/,""),`${e}, ${t}`,r,s,"ram",`Ramsar site since ${n}${a?`, about ${a} km\xB2`:""}.${o?" "+o:""}`,h?1:n>=2025?3:2);l.startsWith("tr-")&&(u.loc=`${e}, ${t}`)}Gs.get("tr-sundarbans").n="Sundarbans";var m_=[["ws-wild-ass","Little Rann of Kutch (Wild Ass Sanctuary)","Gujarat",23.3,71.3,"Last home of the Indian wild ass (khur).",1],["ws-chambal","National Chambal Sanctuary","MP\u2013UP\u2013Rajasthan",26.65,78.7,"Tri-state river sanctuary for the gharial, red-crowned roof turtle and Gangetic dolphin.",1],["ws-pobitora","Pobitora","Assam",26.23,92.05,"Highest density of one-horned rhinos in the world.",2],["ws-gahirmatha","Gahirmatha Marine Sanctuary","Odisha",20.75,87,"One of the world\u2019s largest mass nestings (arribada) of olive ridley turtles.",1],["ws-thattekad","Thattekad (Salim Ali) Bird Sanctuary","Kerala",10.13,76.7,"Kerala\u2019s first bird sanctuary, on the Periyar.",3],["ws-chinnar","Chinnar","Kerala",10.32,77.22,"Rain-shadow forest; grizzled giant squirrel.",3],["ws-wayanad","Wayanad","Kerala",11.7,76.2,"Part of the Nilgiri Biosphere Reserve; elephants.",2],["ws-bhimashankar","Bhimashankar","Maharashtra",19.07,73.55,"Indian giant squirrel (shekru), Maharashtra\u2019s state animal; source of the Bhima.",2],["ws-mahananda","Mahananda","West Bengal",26.9,88.4,"Between the Teesta and Mahananda rivers near Siliguri.",3],["ws-kumbhalgarh","Kumbhalgarh","Rajasthan",25.15,73.58,"Aravalli forest around the Kumbhalgarh fort; wolves.",3],["ws-mount-abu","Mount Abu","Rajasthan",24.6,72.75,"Aravallis; contains Guru Shikhar.",3],["ws-tal-chhapar","Tal Chhapar","Rajasthan",27.8,74.43,"Blackbuck grassland; migratory harriers.",2],["ws-ranebennur","Ranebennur Blackbuck Sanctuary","Karnataka",14.62,75.65,"Blackbuck.",3],["ws-rollapadu","Rollapadu","Andhra Pradesh",15.92,78.3,"Great Indian bustard and lesser florican.",3],["ws-kaimur","Kaimur","Bihar",24.85,83.7,"Largest wildlife sanctuary in Bihar.",3],["ws-dalma","Dalma","Jharkhand",22.88,86.25,"Elephant sanctuary near Jamshedpur.",2],["ws-hazaribagh","Hazaribagh","Jharkhand",24.1,85.4,"Chota Nagpur plateau forest.",3],["ws-changthang","Changthang","Ladakh",33,78.8,"Cold-desert sanctuary: kiang (Tibetan wild ass), black-necked crane, snow leopard.",2],["ws-kedarnath","Kedarnath (Musk Deer)","Uttarakhand",30.55,79.15,"Himalayan musk deer.",3],["ws-askot","Askot","Uttarakhand",29.85,80.4,"Musk deer; near the Kali river.",3],["ws-binsar","Binsar","Uttarakhand",29.7,79.75,"Oak forests with Himalayan views, Almora.",3],["ws-eaglenest","Eaglenest","Arunachal Pradesh",27.08,92.45,"Bird hotspot; the Bugun liocichla was discovered here (2006).",2],["ws-coringa","Coringa","Andhra Pradesh",16.8,82.3,"Mangroves of the Godavari delta.",2],["ws-krishna","Krishna","Andhra Pradesh",15.8,80.95,"Mangroves of the Krishna delta.",3],["ws-katarniaghat","Katarniaghat","Uttar Pradesh",28.3,81.15,"Gharial and Gangetic dolphin in the Girwa river.",3],["ws-sohagi-barwa","Sohagi Barwa","Uttar Pradesh",27.35,83.65,"Terai forest on the Nepal border.",3],["ws-sharavathi","Sharavathi Valley","Karnataka",14.05,74.8,"Lion-tailed macaque; Jog falls nearby.",3],["ws-ratanmahal","Ratanmahal","Gujarat",22.55,74.05,"Sloth bear sanctuary.",3],["ws-chandaka","Chandaka-Dampara","Odisha",20.35,85.7,"Elephant reserve next to Bhubaneswar.",3],["ws-pulicat","Pulicat Lake","Andhra Pradesh\u2013Tamil Nadu",13.55,80.15,"Bird sanctuary on India\u2019s second-largest brackish lagoon; Sriharikota lies between it and the sea.",2],["tr-srivilliputhur-megamalai","Srivilliputhur-Megamalai","Tamil Nadu",9.394,77.364,"Grizzled Squirrel Wildlife Sanctuary lies within it.",2],["rm-haiderpur-wetland","Haiderpur Wetland","Uttar Pradesh",29.4,78.03,"Hastinapur Wildlife Sanctuary.",2],["rm-point-calimere","Point Calimere","Tamil Nadu",10.3,79.85,"Point Calimere Wildlife Sanctuary: blackbuck and flamingos.",2]];for(let[i,t,e,n,a,r,s]of m_)za(i,t,e,n,a,"wls",r,s);var g_=[["wt-great-rann","Great Rann of Kutch","Gujarat",23.85,70.2,"Seasonal salt marsh, flooded in the monsoon; flamingo city.",1],["ws-wild-ass","Little Rann of Kutch (Wild Ass Sanctuary)","Gujarat",23.3,71.3,"Seasonal salt marsh.",1],["ws-pulicat","Pulicat Lake","Andhra Pradesh\u2013Tamil Nadu",13.55,80.15,"Coastal lagoon.",2],["ws-coringa","Coringa","Andhra Pradesh",16.8,82.3,"Mangrove wetland.",2],["ws-krishna","Krishna","Andhra Pradesh",15.8,80.95,"Mangrove wetland.",3],["wt-muthupet","Muthupet Mangroves","Tamil Nadu",10.35,79.55,"Largest mangrove forest in Tamil Nadu, at the Kaveri delta\u2019s edge.",3],["wt-kuttanad","Kuttanad","Kerala",9.4,76.45,"Farmed below sea level beside Vembanad lake: \u201Crice bowl of Kerala\u201D.",2],["wt-okhla","Okhla Bird Sanctuary","Uttar Pradesh\u2013Delhi",28.55,77.3,"Yamuna wetland at the Okhla barrage.",3],["wt-dhanauri","Dhanauri Wetland","Uttar Pradesh",28.33,77.67,"Sarus crane wetland near Greater Noida.",3],["lk-dal","Dal Lake","Jammu and Kashmir",34.12,74.86,"Urban lake wetland; floating gardens (rad).",1],["lk-pangong","Pangong Tso","Ladakh",33.75,78.65,"High-altitude brackish lake wetland.",1],["wt-majuli","Majuli wetlands","Assam",26.95,94.17,"Beels on Majuli, the world\u2019s largest river island (Brahmaputra).",2]];for(let[i,t,e,n,a,r,s]of g_)za(i,t,e,n,a,"wet",r,s);var y_=[["rm-wular-lake","Wular Lake","Jammu and Kashmir",34.36,74.6,"Largest freshwater lake in India; fed and drained by the Jhelum.",1],["lk-dal","Dal Lake","Jammu and Kashmir",34.12,74.86,"Srinagar; houseboats and shikaras.",1],["lk-pangong","Pangong Tso","Ladakh",33.75,78.65,"Brackish lake at about 4,225 m; most of it lies in Tibet.",1],["rm-tso-moriri","Tso Moriri","Ladakh",32.9,78.3,"High-altitude brackish lake.",2],["rm-chandra-taal","Chandra Taal","Himachal Pradesh",32.48,77.6,"\u201CMoon lake\u201D in Lahaul\u2013Spiti.",2],["rm-renuka-lake","Renuka Lake","Himachal Pradesh",30.61,77.46,"Largest natural lake in Himachal Pradesh.",3],["lk-nainital","Naini Lake","Uttarakhand",29.39,79.45,"Tectonic lake at Nainital.",2],["lk-bhimtal","Bhimtal","Uttarakhand",29.35,79.56,"Largest lake of the Kumaon lake district.",3],["lk-gurudongmar","Gurudongmar","Sikkim",28.02,88.71,"One of the highest lakes in the world (about 5,430 m); a source of the Teesta.",2],["lk-tsomgo","Tsomgo (Changu)","Sikkim",27.37,88.76,"Glacial lake on the road to Nathu La.",3],["rm-khecheopalri-lake","Khecheopalri Lake","Sikkim",27.35,88.19,"Sacred lake.",3],["rm-loktak-lake","Loktak Lake","Manipur",24.55,93.8,"Largest freshwater lake in the north-east; phumdis.",1],["lk-umiam","Umiam (Barapani)","Meghalaya",25.65,91.9,"Reservoir near Shillong.",3],["rm-chilika-lake","Chilika Lake","Odisha",19.72,85.32,"Largest brackish-water coastal lagoon in India; Irrawaddy dolphins.",1],["rm-kolleru-lake","Kolleru Lake","Andhra Pradesh",16.63,81.2,"Large shallow freshwater lake.",1],["ws-pulicat","Pulicat Lake","Andhra Pradesh\u2013Tamil Nadu",13.55,80.15,"Second-largest brackish lagoon in India.",2],["rm-vembanad-kol-wetland","Vembanad-Kol Wetland","Kerala",9.6,76.4,"Longest lake in India; Nehru Trophy boat race on its Punnamada stretch.",1],["rm-sasthamkotta-lake","Sasthamkotta Lake","Kerala",9.03,76.63,"Largest freshwater lake in Kerala.",3],["rm-sambhar-lake","Sambhar Lake","Rajasthan",26.97,75.08,"Largest inland salt lake in India.",1],["lk-pushkar","Pushkar Lake","Rajasthan",26.49,74.55,"Sacred lake with 52 ghats.",2],["lk-jaisamand","Jaisamand (Dhebar)","Rajasthan",24.25,74.05,"One of the largest artificial lakes in Asia (1685).",2],["lk-pichola","Lake Pichola","Rajasthan",24.57,73.68,"Udaipur; the Lake Palace.",3],["rm-lonar-lake","Lonar Lake","Maharashtra",19.98,76.51,"Meteorite crater lake.",1],["lk-hussain-sagar","Hussain Sagar","Telangana",17.42,78.47,"Built in 1562 under Ibrahim Quli Qutb Shah; Buddha statue in the middle.",2],["rm-bhoj-wetland","Bhoj Wetland","Madhya Pradesh",23.23,77.33,"Upper Lake (Bhojtal) of Bhopal, built by Raja Bhoj (11th c.).",2],["rm-sukhna-lake","Sukhna Lake","Chandigarh",30.74,76.82,"Made in 1958 below the Shiwaliks.",3],["rm-rudrasagar-lake","Rudrasagar Lake","Tripura",23.5,91.32,"Neermahal palace.",3],["lk-gobind-sagar","Gobind Sagar","Himachal Pradesh",31.4,76.5,"Reservoir of the Bhakra dam on the Sutlej.",2],["rm-hirakud-reservoir","Hirakud Reservoir","Odisha",21.6,83.9,"Behind one of the longest earthen dams in the world.",2],["lk-kodaikanal","Kodaikanal Lake","Tamil Nadu",10.23,77.49,"Star-shaped lake in the Palani Hills.",3],["rm-kanwar-taal-kabar-taal","Kanwar Taal","Bihar",25.62,86.13,"Oxbow lake.",2]];for(let[i,t,e,n,a,r,s]of y_)za(i,t,e,n,a,"lak",r,s);var Ju=[...Gs.values()];var __=[["pk-k2","K2 (Godwin-Austen)","Karakoram, Ladakh (as on India\u2019s map)",35.88,76.51,8611,"Highest peak of India on India\u2019s official map; second-highest in the world. Lies in Gilgit-Baltistan.",1],["pk-kangchenjunga","Kangchenjunga","Sikkim\u2013Nepal border",27.7,88.15,8586,"Highest peak in Indian-administered territory; third-highest in the world.",1],["pk-nanda-devi","Nanda Devi","Uttarakhand",30.38,79.97,7816,"Highest peak lying entirely within India.",1],["pk-kamet","Kamet","Uttarakhand",30.92,79.59,7756,"Garhwal Himalaya, near the Tibet border.",2],["pk-saltoro-kangri","Saltoro Kangri","Ladakh (Siachen)",35.4,76.85,7742,"Saltoro range beside the Siachen glacier.",3],["pk-saser-kangri","Saser Kangri","Ladakh",34.87,77.75,7672,"Highest peak of the Saser Muztagh, Karakoram.",3],["pk-nanga-parbat","Nanga Parbat","Gilgit-Baltistan",35.24,74.59,8126,"Western anchor of the Great Himalaya; ninth-highest in the world.",2],["pk-everest","Mount Everest","Nepal\u2013Tibet",27.99,86.93,8849,"World\u2019s highest peak (height agreed by Nepal and China in 2020).",1],["pk-trisul","Trisul","Uttarakhand",30.31,79.78,7120,"Garhwal Himalaya, west of Nanda Devi.",3],["pk-nun","Nun","Ladakh",33.98,76.02,7135,"Highest peak of the Nun-Kun massif (Zanskar Range).",3],["pk-bandarpunch","Bandarpunch","Uttarakhand",31,78.55,6316,"Yamunotri glacier, source of the Yamuna, lies on its slopes.",3],["pk-kangto","Kangto","Arunachal Pradesh",27.86,92.53,7060,"Highest peak of Arunachal Pradesh.",2],["pk-tirich-mir","Tirich Mir","Hindu Kush, Pakistan",36.25,71.84,7708,"Highest peak of the Hindu Kush.",2],["pk-saramati","Saramati","Nagaland",25.74,95.03,3841,"Highest peak of Nagaland (Naga Hills).",2],["np-phawngpui","Phawngpui","Mizoram",22.63,93.05,2157,"\u201CBlue Mountain\u201D, highest peak of Mizoram.",2],["pk-shillong","Shillong Peak","Meghalaya",25.55,91.88,1965,"Highest point of the Meghalaya plateau.",3],["np-nokrek","Nokrek","Meghalaya",25.67,90.33,1412,"Highest peak of the Garo Hills.",3],["pk-guru-shikhar","Guru Shikhar","Rajasthan",24.65,72.78,1722,"Highest peak of the Aravallis, at Mount Abu.",1],["pk-dhupgarh","Dhupgarh","Madhya Pradesh",22.45,78.37,1350,"Highest peak of the Satpuras (Mahadeo Hills, Pachmarhi).",2],["pk-amarkantak","Amarkantak","Madhya Pradesh",22.67,81.75,1065,"Maikal Hills plateau; source of the Narmada and the Son.",1],["sammedshikhar","Sammed Shikharji","Giridih, Jharkhand",23.96,86.13,1350,"Parasnath, highest peak of Jharkhand.",2],["pk-mahendragiri","Mahendragiri","Odisha",18.97,84.37,1501,"Eastern Ghats, Odisha.",3],["pk-arma-konda","Arma Konda","Andhra Pradesh",18.22,82.72,1680,"Often cited as the highest peak of the Eastern Ghats.",2],["pk-anamudi","Anamudi","Kerala",10.17,77.06,2695,"Highest peak in South India (Anaimalai Hills).",1],["pk-doddabetta","Doddabetta","Tamil Nadu",11.4,76.73,2637,"Highest peak of the Nilgiris.",2],["pk-mullayanagiri","Mullayanagiri","Karnataka",13.39,75.72,1930,"Highest peak of Karnataka (Baba Budan Hills).",2],["pk-kalsubai","Kalsubai","Maharashtra",19.6,73.71,1646,"Highest peak of Maharashtra.",2],["np-saddle-peak","Saddle Peak","Andaman and Nicobar Islands",13.16,93,732,"Highest point of the Andaman Islands.",3],["pk-gasherbrum-1","Gasherbrum I (Hidden Peak)","Karakoram, Gilgit-Baltistan (Ladakh on India\u2019s map)",35.72,76.7,8080,"Second-highest of the Karakoram, on the Baltoro glacier.",3],["pk-broad-peak","Broad Peak","Karakoram, Gilgit-Baltistan (Ladakh on India\u2019s map)",35.81,76.57,8051,"Beside K2 on the Baltoro glacier.",3],["pk-gasherbrum-2","Gasherbrum II","Karakoram, Gilgit-Baltistan (Ladakh on India\u2019s map)",35.76,76.65,8035,"Baltoro Muztagh, Karakoram.",3],["pk-masherbrum","Masherbrum (K1)","Karakoram, Gilgit-Baltistan (Ladakh on India\u2019s map)",35.64,76.31,7821,"The first peak surveyed in the Karakoram, so named K1.",3],["pk-rakaposhi","Rakaposhi","Karakoram, Gilgit-Baltistan (Ladakh on India\u2019s map)",36.14,74.49,7788,"Above the Hunza valley.",3],["pk-teram-kangri","Teram Kangri","Ladakh (Siachen)",35.58,77.08,7462,"Siachen Muztagh, at the head of the Siachen glacier.",3],["pk-mamostong-kangri","Mamostong Kangri","Ladakh",35.14,77.58,7516,"Highest peak of the Rimo Muztagh, Karakoram.",3],["pk-rimo","Rimo","Ladakh",35.36,77.37,7385,"Rimo glacier feeds the Shyok river.",3],["pk-kun","Kun","Ladakh",34.03,76.08,7077,"Twin of Nun in the Nun-Kun massif, Zanskar Range.",3],["pk-stok-kangri","Stok Kangri","Ladakh",33.98,77.46,6153,"Highest peak of the Stok Range, south of Leh.",3],["pk-kolahoi","Kolahoi","Jammu and Kashmir",34.2,75.37,5425,"\u201CGoddess of Light\u201D; highest peak of Kashmir valley; Kolahoi glacier feeds the Lidder.",2],["pk-amarnath","Amarnath","Jammu and Kashmir",34.22,75.5,5186,"Holy cave of Amarnath lies below it.",3],["pk-haramukh","Haramukh","Jammu and Kashmir",34.4,74.9,5142,"Gangabal lake lies at its foot.",3],["pk-reo-purgyil","Reo Purgyil (Leo Pargial)","Himachal Pradesh",31.89,78.74,6816,"Highest peak of Himachal Pradesh, in Kinnaur near the Sutlej gorge.",2],["pk-mulkila","Mulkila","Himachal Pradesh",32.55,77.4,6517,"Highest peak of Lahaul.",3],["pk-kinnaur-kailash","Kinnaur Kailash","Himachal Pradesh",31.53,78.37,6050,"Sacred to Shiva; the Kailash rock pillar faces Kalpa.",3],["pk-deo-tibba","Deo Tibba","Himachal Pradesh",32.2,77.38,6001,"Pir Panjal, above the Kullu valley.",3],["pk-manimahesh","Manimahesh Kailash","Himachal Pradesh",32.39,76.64,5653,"Chamba; the Manimahesh lake pilgrimage.",3],["pk-abi-gamin","Abi Gamin","Uttarakhand",30.93,79.61,7355,"Second-highest of the Kamet group, on the Tibet border.",3],["pk-nanda-devi-east","Nanda Devi East","Uttarakhand",30.37,80,7434,"Eastern summit of the Nanda Devi massif.",3],["pk-chaukhamba","Chaukhamba","Uttarakhand",30.75,79.29,7138,"Four-summit massif at the head of the Gangotri glacier, west of Badrinath.",2],["pk-satopanth","Satopanth","Uttarakhand",30.85,79.21,7075,"Satopanth glacier, source of the Alaknanda.",3],["pk-dunagiri","Dunagiri","Uttarakhand",30.52,79.84,7066,"Northern wall of the Nanda Devi Sanctuary.",3],["pk-kedarnath","Kedarnath","Uttarakhand",30.79,79.07,6940,"Above the Kedarnath temple; the Mandakini rises near it.",2],["pk-panchachuli","Panchachuli","Uttarakhand",30.21,80.42,6904,"Five peaks above Munsiyari, Kumaon; said to be the Pandavas\u2019 \u201Cfive hearths\u201D.",2],["pk-changabang","Changabang","Uttarakhand",30.5,79.93,6864,"Granite peak on the rim of the Nanda Devi Sanctuary.",3],["pk-nanda-kot","Nanda Kot","Uttarakhand",30.28,80.07,6861,"Kumaon Himalaya, south-east of Nanda Devi.",3],["pk-nilkantha","Nilkantha","Uttarakhand",30.73,79.4,6596,"\u201CQueen of Garhwal\u201D, above Badrinath.",3],["pk-shivling","Shivling","Uttarakhand",30.88,79.06,6543,"Above Tapovan, at the snout of the Gangotri glacier (Gaumukh).",3],["pk-swargarohini","Swargarohini","Uttarakhand",31.08,78.52,6252,"\u201CStairway to heaven\u201D of the Pandavas; Har ki Dun valley lies below it.",3],["pk-om-parvat","Om Parvat","Uttarakhand",30.21,80.86,6191,"Snow on its face forms \u201C\u0950\u201D; near Lipulekh on the Kailash route.",3],["pk-makalu","Makalu","Nepal\u2013Tibet",27.89,87.09,8485,"Fifth-highest in the world, south-east of Everest. Lhotse (8,516 m, fourth) adjoins Everest itself.",2],["pk-cho-oyu","Cho Oyu","Nepal\u2013Tibet",28.09,86.66,8188,"Sixth-highest in the world, west of Everest.",3],["pk-dhaulagiri","Dhaulagiri","Nepal",28.7,83.49,8167,"Seventh-highest; the Kali Gandaki gorge separates it from Annapurna.",2],["pk-manaslu","Manaslu","Nepal",28.55,84.56,8163,"Eighth-highest in the world.",3],["pk-annapurna","Annapurna I","Nepal",28.6,83.82,8091,"Tenth-highest; the first 8,000 m peak ever climbed (1950).",2],["pk-shishapangma","Shishapangma","Tibet",28.35,85.78,8027,"Lowest of the 8,000 m peaks and the only one wholly in China.",3],["pk-kailash","Mount Kailash","Tibet",31.07,81.31,6638,"Kailash Range; Indus, Sutlej, Brahmaputra and Karnali rise around it; Mansarovar lies at its foot.",1],["pk-namcha-barwa","Namcha Barwa","Tibet",29.63,95.06,7782,"Eastern anchor of the Himalaya; the Tsangpo (Brahmaputra) makes its great bend around it.",2],["pk-siniolchu","Siniolchu","Sikkim",27.68,88.37,6888,"Called the most beautiful mountain in the world (Freshfield).",3],["pk-pauhunri","Pauhunri","Sikkim\u2013Tibet",27.95,88.83,7128,"North Sikkim; the Teesta rises from glaciers nearby.",3],["pk-sandakphu","Sandakphu","West Bengal",27.1,88,3636,"Highest point of West Bengal, Singalila Ridge; views of Everest and Kangchenjunga.",2],["pk-chomolhari","Jomolhari (Chomolhari)","Bhutan\u2013Tibet",27.83,89.27,7326,"Above the Chumbi valley; the Paro chu rises on it.",3],["pk-gorichen","Gorichen","Arunachal Pradesh",27.78,92.38,6488,"Tawang\u2013West Kameng; one of Arunachal\u2019s highest.",3],["pk-dapha-bum","Dapha Bum","Arunachal Pradesh",27.4,96.7,4578,"Mishmi Hills; highest point of Namdapha.",3],["pk-mount-iso","Mount Iso (Temp\xFC)","Manipur",25.43,94.08,2994,"Highest peak of Manipur, on the Nagaland border near Dz\xFCkou valley.",2],["pk-japfu","Japfu","Nagaland",25.6,94.14,3048,"Near Kohima; second-highest of Nagaland.",3],["pk-betlingchhip","Betlingchhip","Tripura",23.83,92.27,930,"Highest point of Tripura, Jampui Hills.",3],["pk-sadbhawna-shikhar","Sadbhawna Shikhar (Goodwill Peak)","Madhya Pradesh",23.65,79.4,752,"Highest peak of the Vindhya Range (approx. location, Damoh\u2013Sagar area).",3],["pk-girnar","Girnar","Gujarat",21.49,70.53,1069,"Highest peak of Gujarat; Jain and Hindu temples; Ashoka\u2019s rock edict at its foot.",2],["pk-kalo-dungar","Kalo Dungar","Gujarat",23.87,69.81,462,"Highest point of Kutch, looking over the Great Rann.",3],["pk-karoh","Karoh","Haryana",30.7,77.05,1467,"Highest peak of Haryana, Morni Hills (Shiwaliks).",3],["pk-salher","Salher","Maharashtra",20.72,73.94,1567,"Second-highest peak of the Sahyadri in Maharashtra; highest hill fort.",3],["pk-mahabaleshwar","Mahabaleshwar","Maharashtra",17.92,73.66,1438,"Source of the Krishna (with the Koyna, Venna, Savitri and Gayatri).",2],["pk-kodachadri","Kodachadri","Karnataka",13.86,74.87,1343,"Shivamogga, above the Mookambika temple.",3],["np-kudremukh","Kudremukh","Karnataka",13.13,75.27,1894,"\u201CHorse face\u201D peak; iron ore mining ended in 2005.",2],["pk-kumara-parvatha","Kumara Parvatha","Karnataka",12.66,75.69,1712,"Pushpagiri, Kodagu\u2013Dakshina Kannada.",3],["pk-tadiandamol","Tadiandamol","Karnataka",12.21,75.63,1748,"Highest peak of Kodagu (Coorg).",3],["pk-chembra","Chembra","Kerala",11.55,76.08,2100,"Highest peak of Wayanad; heart-shaped lake.",3],["np-mukurthi","Mukurthi","Tamil Nadu",11.3,76.52,2554,"Second-highest of the Nilgiris.",3],["pk-meesapulimala","Meesapulimala","Kerala",10.07,77.2,2640,"Second-highest peak in South India, near Munnar.",3],["pk-agasthyamalai","Agasthyamalai (Agastyakoodam)","Kerala\u2013Tamil Nadu",8.62,77.25,1868,"Southern Western Ghats; Agasthyamalai Biosphere Reserve; the Tamirabarani rises here.",2],["pk-deomali","Deomali","Odisha",18.68,82.98,1672,"Highest peak of Odisha, Koraput (Eastern Ghats).",2],["np-mount-harriet","Mount Harriet","Andaman and Nicobar Islands",11.71,92.73,383,"Mount Manipur National Park; across the harbour from Sri Vijaya Puram (Port Blair).",3],["pk-narcondam","Narcondam","Andaman and Nicobar Islands",13.43,94.27,710,"Dormant volcano; only home of the Narcondam hornbill.",2],["pk-barren","Barren Island","Andaman and Nicobar Islands",12.28,93.86,354,"India\u2019s only active volcano.",1]],v_=[["ps-karakoram","Karakoram Pass","Ladakh\u2013Xinjiang",35.51,77.82,5540,"Old Leh\u2013Yarkand caravan route into China.",1],["ps-khardung-la","Khardung La","Ladakh",34.28,77.6,5359,"Leh to the Nubra and Shyok valleys, on the way to Siachen.",1],["ps-chang-la","Chang La","Ladakh",34.05,77.93,5360,"Leh to Pangong Tso.",3],["ps-zoji-la","Zoji La","Jammu and Kashmir\u2013Ladakh",34.28,75.47,3528,"Srinagar\u2013Kargil\u2013Leh road; the Zojila tunnel is being built under it.",1],["ps-banihal","Banihal Pass","Jammu and Kashmir",33.43,75.2,2832,"Jammu\u2013Srinagar across the Pir Panjal; Jawahar and Qazigund tunnels.",1],["ps-pir-ki-gali","Pir ki Gali","Jammu and Kashmir",33.63,74.55,3490,"Mughal Road across the Pir Panjal.",3],["ps-rohtang","Rohtang Pass","Himachal Pradesh",32.37,77.25,3978,"Kullu\u2013Lahaul (Manali\u2013Leh); bypassed by the Atal Tunnel (2020).",1],["ps-baralacha-la","Baralacha La","Himachal Pradesh",32.76,77.42,4890,"Manali\u2013Leh highway; the Chandra and Bhaga rise near it.",2],["ps-taglang-la","Taglang La","Ladakh",33.51,77.77,5328,"Manali\u2013Leh highway.",3],["ps-shipki-la","Shipki La","Himachal Pradesh\u2013Tibet",31.82,78.75,3930,"Trade pass where the Sutlej enters India.",1],["ps-mana","Mana Pass","Uttarakhand\u2013Tibet",31.07,79.42,"","Beyond Badrinath and the village of Mana.",2],["ps-niti","Niti Pass","Uttarakhand\u2013Tibet",30.97,79.88,"","Chamoli district, old trade route to Tibet.",3],["ps-lipulekh","Lipulekh","Uttarakhand\u2013Tibet",30.23,81.03,"","Near the India\u2013Nepal\u2013China tri-junction; Kailash\u2013Mansarovar route.",1],["ps-nathu-la","Nathu La","Sikkim\u2013Tibet",27.39,88.83,4310,"Border trade reopened in 2006; second Kailash route.",1],["ps-jelep-la","Jelep La","Sikkim\u2013Tibet",27.37,88.87,4267,"Old Kalimpong\u2013Lhasa route through the Chumbi valley.",2],["ps-sela","Sela Pass","Arunachal Pradesh",27.5,92.1,4170,"Bomdila\u2013Tawang road; Sela tunnel opened 2024.",2],["ps-bomdi-la","Bomdi La","Arunachal Pradesh",27.25,92.42,"","Road to Tawang.",3],["ps-bum-la","Bum La","Arunachal Pradesh\u2013Tibet",27.69,91.92,"","Tawang border point; border personnel meetings.",3],["ps-diphu","Diphu Pass","Arunachal Pradesh",28.17,97.37,"","India\u2013China\u2013Myanmar tri-junction.",2],["ps-pangsau","Pangsau Pass","Arunachal Pradesh\u2013Myanmar",27.25,96.18,1136,"Patkai hills; Ledo (Stilwell) Road of World War II.",2],["ps-khyber","Khyber Pass","Pakistan\u2013Afghanistan",34.08,71.1,1070,"Peshawar\u2013Kabul; the historic invasion route into India.",1],["ps-bolan","Bolan Pass","Balochistan, Pakistan",29.7,67.6,"","Quetta\u2013Sibi, past Mehrgarh.",1],["ps-gomal","Gomal Pass","Pakistan\u2013Afghanistan",31.95,69.4,"","Along the Gomal river.",3],["ps-palakkad","Palakkad (Palghat) Gap","Kerala\u2013Tamil Nadu",10.8,76.65,"","About 40 km wide break in the Western Ghats.",1],["ps-thal-ghat","Thal Ghat (Kasara)","Maharashtra",19.7,73.45,"","Mumbai\u2013Nashik road and railway.",2],["ps-bhor-ghat","Bhor Ghat","Maharashtra",18.77,73.37,"","Mumbai\u2013Pune road and railway.",2],["ps-shencottah","Shencottah Gap","Kerala\u2013Tamil Nadu",8.98,77.25,"","Kollam\u2013Madurai route through the southern Western Ghats.",3]],Zu=[...__.map(([i,t,e,n,a,r,s,o])=>({id:i,n:t,loc:e,lat:n,lon:a,p:o,h:r,f:{mtn:`${r.toLocaleString("en-IN")} m. ${s}`}})),...v_.map(([i,t,e,n,a,r,s,o])=>({id:i,n:t,loc:e,lat:n,lon:a,p:o,f:{pas:`${r?r.toLocaleString("en-IN")+" m. ":""}${s}`}}))],Hn=[["karakoram","Karakoram","Trans-Himalaya; K2 (8,611 m) and the Siachen glacier.",[[74.3,36.7],[75.5,36.2],[76.5,35.9],[77.5,35.4],[78.3,34.9]]],["ladakh","Ladakh Range","Trans-Himalaya north of the Indus; Khardung La crosses it.",[[75.9,34.9],[76.8,34.5],[77.6,34.1],[78.5,33.5]]],["zanskar","Zanskar Range","Between the Great Himalaya and the Indus.",[[75.5,34.4],[76.4,33.9],[77.3,33.2],[78.4,32.4],[79.3,31.2]]],["himadri","Great Himalaya (Himadri)","Highest, most continuous range; average height about 6,000 m.",[[74.6,35.2],[75.4,34.4],[76.3,33.6],[77.2,32.6],[78.3,31.4],[79.2,30.8],[80.2,30.2],[81.5,29.6],[83.5,28.8],[85.5,28.2],[86.9,28],[88.1,27.8],[89.3,27.9],[90.8,28.1],[92.5,28],[94,28.6],[95.1,29.6]]],["pir-panjal","Pir Panjal","Lesser Himalaya (Himachal); Banihal, Pir ki Gali and Rohtang passes.",[[73.9,34],[74.5,33.6],[75.3,33.3],[76.3,32.8],[77.2,32.4]]],["dhauladhar","Dhauladhar","Lesser Himalaya above Dharamshala.",[[76,32.6],[76.5,32.25],[77,32]]],["shiwalik","Shiwaliks","Outer Himalayan foothills; duns such as Dehradun lie behind them.",[[74.5,32.9],[75.6,32.3],[76.5,31.5],[77.3,30.6],[78.2,30],[79,29.4],[80,28.9]]],["hindu-kush","Hindu Kush","Afghanistan\u2013Pakistan; Tirich Mir (7,708 m).",[[67.5,34.6],[69,35.2],[70.5,35.8],[71.8,36.3],[73.2,36.8]]],["sulaiman","Sulaiman Range","Western edge of the Indus plain, Pakistan.",[[69.7,32.3],[69.9,31.3],[69.8,30.3],[69.4,29.5]]],["kirthar","Kirthar Range","Sindh\u2013Balochistan hills west of the Indus.",[[67.4,28.3],[67.3,27.3],[67.4,26.3],[67.6,25.5]]],["salt-range","Salt Range","Edge of the Potwar Plateau; Khewra salt mines.",[[71.7,32.9],[72.4,32.7],[73.2,32.75]]],["patkai","Patkai Bum","India\u2013Myanmar border hills; Pangsau Pass.",[[95.3,27],[95.8,26.9],[96.3,27.2],[96.9,27.4]]],["naga","Naga Hills","Saramati (3,841 m).",[[94.4,26.4],[94.8,25.9],[95,25.5],[94.9,25]]],["mizo","Mizo (Lushai) Hills","Phawngpui (2,157 m).",[[92.6,24.2],[92.9,23.5],[93,22.8],[93.1,22.2]]],["meghalaya","Garo\u2013Khasi\u2013Jaintia Hills","Meghalaya plateau; Mawsynram and Cherrapunji, among the wettest places on Earth.",[[90.2,25.6],[91,25.55],[91.8,25.5],[92.6,25.4]]],["mikir","Karbi (Mikir) Hills","Detached block of the Meghalaya plateau, south of Kaziranga.",[[92.9,26.1],[93.4,26.2],[93.8,26.1]]],["aravalli","Aravalli Range","Among the oldest fold mountains in the world; Guru Shikhar (1,722 m).",[[72.7,24.4],[73.3,24.9],[73.8,25.6],[74.5,26.3],[75.4,27],[76.2,27.7],[76.9,28.4],[77.2,28.6]]],["vindhya","Vindhya Range","Divides north India from the Deccan; the Narmada flows along its south.",[[74.5,23.2],[75.8,22.7],[77,23],[78.2,23.4],[79.3,23.9],[80.3,24.3]]],["kaimur","Kaimur Range","Eastern extension of the Vindhyas.",[[80.8,24.3],[82,24.6],[83.2,24.8],[84,24.9]]],["satpura","Satpura Range","Between the Narmada and the Tapi; Dhupgarh (1,350 m).",[[73.8,21.7],[75,21.6],[76.3,21.7],[77.5,22.2],[78.4,22.4],[79.5,22.3],[80.6,22.5]]],["maikal","Maikal Hills","Amarkantak plateau, source of the Narmada and Son.",[[80.7,22],[81.2,22.4],[81.7,22.7]]],["rajmahal","Rajmahal Hills","North-eastern edge of the Chota Nagpur plateau.",[[87.4,25.3],[87.6,24.9],[87.7,24.5]]],["ajanta","Ajanta Range","The Ajanta caves are cut into its scarp.",[[74.9,20.6],[75.6,20.5],[76.2,20.4]]],["balaghat","Balaghat Range","Marathwada; the Manjira rises here.",[[74.6,19],[75.5,18.7],[76.4,18.4]]],["western-ghats","Western Ghats (Sahyadri)","Escarpment along the west coast; UNESCO site (2012).",[[73.9,21.1],[73.6,20],[73.6,19],[73.6,18],[73.8,17],[74,16],[74.4,15],[74.9,14],[75.3,13],[75.7,12],[76.3,11.4],[76.9,10.6],[77.1,9.6],[77.3,8.6]]],["nilgiri","Nilgiri Hills","Doddabetta (2,637 m); where the Western and Eastern Ghats meet.",[[76.4,11.4],[76.75,11.4],[77,11.3]]],["anaimalai","Anaimalai Hills","Anamudi (2,695 m), highest peak in South India.",[[76.85,10.35],[77.05,10.2],[77.25,10.3]]],["palani","Palani Hills","Kodaikanal.",[[77.3,10.25],[77.5,10.25],[77.75,10.3]]],["cardamom","Cardamom Hills","Southern Western Ghats; Periyar Tiger Reserve.",[[77,9.9],[77.2,9.6],[77.3,9.4]]],["eastern-ghats","Eastern Ghats","Broken hills cut by the Mahanadi, Godavari, Krishna and Kaveri.",[[86.2,20.9],[85.2,20],[84.2,19.3],[83.2,18.4],[82.2,17.6],[81.2,17.2],[80.2,16.8],[79.3,16],[79,15],[78.9,14],[78.8,13.2],[78.5,12.5],[78.2,11.8]]],["nallamala","Nallamala Hills","Nagarjunsagar-Srisailam Tiger Reserve.",[[78.6,16.4],[78.75,15.8],[78.9,15.2]]]],Ch=[{n:"Zanskar",c:[[76.88,33.47],[76.95,33.75],[77.05,33.95],[77.2,34.05],[77.33,34.18]]},{n:"Shyok",c:[[77.8,35.4],[78.05,35],[78.15,34.55],[78.15,34.18],[77.9,34.4],[77.55,34.55],[77.1,34.75],[76.83,34.85],[76.33,35.15],[75.95,35.25]]},{n:"Gilgit",c:[[72.6,36.15],[73.3,36.2],[73.9,36],[74.31,35.92],[74.62,35.67]]},{n:"Bhagirathi",c:[[79.08,30.93],[78.85,30.95],[78.45,30.73],[78.48,30.38],[78.6,30.15]]},{n:"Alaknanda",c:[[79.49,30.74],[79.56,30.56],[79.32,30.33],[79.22,30.26],[78.98,30.28],[78.78,30.22],[78.6,30.15]]},{n:"Ramganga",c:[[79.2,30],[78.95,29.75],[78.75,29.53],[78.78,28.84],[79.42,28.35],[79.75,27.75],[79.92,27.08]]},{n:"Sharda",c:[[80.9,30.2],[80.53,29.85],[80.2,29.4],[80.11,29.07],[80.3,28.5],[80.9,27.9],[81.4,27.45],[81.6,27.2]]},{n:"Kosi",c:[[87.17,26.85],[87,26.53],[86.6,26.12],[86.55,25.88],[86.8,25.6],[87.25,25.45]]},{n:"Mahananda",c:[[88.3,26.95],[88.43,26.72],[88.2,26.4],[87.95,26.1],[87.85,25.8],[88,25.4],[88.15,25],[88.33,24.47]]},{n:"Tons",c:[[78.4,31.1],[78.1,30.95],[77.9,30.75],[77.85,30.53]]},{n:"Sindh",c:[[77.6,23.8],[77.8,24.5],[78.2,25.2],[78.47,25.67],[78.8,26.2],[79.25,26.45]]},{n:"Ken",c:[[80.2,23.8],[80.05,24.3],[80,24.7],[80.2,25.1],[80.33,25.47],[80.55,25.78]]},{n:"Hooghly",dist:!0,c:[[87.92,24.8],[88.07,24.47],[88.25,24.1],[88.37,23.4],[88.4,22.9],[88.35,22.57],[88.06,22.03],[88.05,21.7]]},{n:"Padma",dist:!0,c:[[87.92,24.8],[88.6,24.37],[89.2,24],[89.75,23.75],[90.3,23.45],[90.65,23.22]]},{n:"Subansiri",c:[[93.9,28.3],[94.22,27.98],[94.25,27.45],[94.15,26.95]]},{n:"Manas",c:[[90.9,27],[90.95,26.75],[91,26.32],[90.6,26.22]]},{n:"Kameng",c:[[92.5,27.3],[92.65,27.02],[92.8,26.63]]},{n:"Dibang",c:[[95.7,28.5],[95.85,28.13],[95.65,27.83]]},{n:"Dhansiri",c:[[93.9,25.5],[93.73,25.9],[93.97,26.52],[93.75,26.72]]},{n:"Burhi Dihing",c:[[96.3,27.3],[95.67,27.28],[95.2,27.35],[94.9,27.48]]},{n:"Old Brahmaputra",dist:!0,c:[[89.7,25.2],[90.4,24.75],[90.98,24.05]]},{n:"Tawa",c:[[78.43,22.45],[78.2,22.5],[77.98,22.55],[77.75,22.75]]},{n:"Purna",c:[[77.6,21.6],[77.2,21.1],[76.6,20.95],[76.2,21],[75.95,21.08]]},{n:"Girna",c:[[73.8,20.4],[74.4,20.4],[75,20.6],[75.45,21.05]]},{n:"Seonath",c:[[80.5,21],[81.28,21.19],[81.9,21.5],[82.6,21.72]]},{n:"Hasdeo",c:[[82.5,23.2],[82.68,22.35],[82.55,21.9]]},{n:"Ib",c:[[83.7,22.9],[83.9,22.2],[83.9,21.6]]},{n:"Kathajodi",dist:!0,c:[[85.78,20.47],[85.88,20.44],[86.1,20.2],[86.37,19.97]]},{n:"Birupa",dist:!0,c:[[85.85,20.5],[86.1,20.6],[86.3,20.75]]},{n:"Wardha",c:[[78.25,21.77],[78.5,21.1],[78.95,20.4],[79.35,19.85],[79.88,19.6]]},{n:"Penganga",c:[[76.3,20.3],[77.2,19.9],[78.2,19.8],[79,19.95]]},{n:"Pranhita",c:[[79.88,19.6],[79.95,19.2],[79.92,18.82]]},{n:"Manjira",c:[[75.8,18.9],[76.8,18.3],[77.5,18],[77.93,18.2],[77.9,18.83]]},{n:"Sabari",c:[[82.5,18.6],[82,18.1],[81.6,17.8],[81.27,17.58]]},{n:"Pravara",c:[[73.75,19.53],[74.2,19.57],[74.93,19.55],[75.03,19.62]]},{n:"Gautami",dist:!0,c:[[81.78,16.95],[82.22,16.73],[82.3,16.7]]},{n:"Vasishta",dist:!0,c:[[81.78,16.95],[81.7,16.43],[81.75,16.3]]},{n:"Koyna",c:[[73.65,17.92],[73.75,17.4],[74.18,17.28]]},{n:"Ghataprabha",c:[[74,15.97],[74.5,16.1],[74.83,16.17],[75.4,16.2],[75.75,16.25]]},{n:"Malaprabha",c:[[74.27,15.67],[74.8,15.75],[75.12,15.77],[75.6,15.95],[76.07,16.2]]},{n:"Musi",c:[[77.9,17.3],[78.47,17.37],[79,17.1],[79.6,16.67]]},{n:"Hemavati",c:[[75.6,13.13],[76.06,12.82],[76.5,12.45]]},{n:"Kabini",c:[[76.05,11.75],[76.35,11.97],[76.9,12.22]]},{n:"Bhavani",c:[[76.45,11.1],[76.8,11.25],[77.13,11.47],[77.68,11.45]]},{n:"Amaravati",c:[[77.25,10.3],[77.3,10.6],[77.52,10.73],[78.08,10.96]]},{n:"Subarnarekha",c:[[85.3,23.32],[85.8,23],[86.18,22.8],[86.7,22.2],[87.45,21.6]]},{n:"Periyar",c:[[77.3,9.5],[77.15,9.6],[77,9.85],[76.6,10.05],[76.35,10.1],[76.17,10.18]]}],Ws={indus:{o:"Near Lake Mansarovar, Tibet (Bokhar Chu glacier)",m:"Arabian Sea near Karachi"},jhelum:{o:"Verinag spring, Kashmir",m:"Joins the Chenab near Trimmu (Pakistan)"},chenab:{o:"Chandra and Bhaga meet at Tandi, Lahaul",m:"Joins the Sutlej to form the Panjnad"},ravi:{o:"Bara Bhangal, Kangra\u2013Chamba",m:"Joins the Chenab in Pakistan"},beas:{o:"Beas Kund near Rohtang Pass",m:"Joins the Sutlej at Harike"},sutlej:{o:"Rakas Tal near Mansarovar; enters India at Shipki La",m:"Joins the Chenab as the Panjnad"},ganga:{o:"Bhagirathi (Gangotri glacier) and Alaknanda meet at Devprayag",m:"Bay of Bengal, through the Padma\u2013Meghna and the Hooghly"},yamuna:{o:"Yamunotri glacier, Bandarpunch",m:"Joins the Ganga at Prayagraj (Triveni Sangam)"},ghaghara:{o:"Mapchachungo glacier, Tibet (Karnali in Nepal)",m:"Joins the Ganga near Chhapra"},gandak:{o:"Nepal Himalaya (Kali Gandaki)",m:"Joins the Ganga opposite Patna (Hajipur)"},son:{o:"Amarkantak plateau",m:"Joins the Ganga near Patna"},gomti:{o:"Gomat Taal, Pilibhit",m:"Joins the Ganga near Ghazipur"},chambal:{o:"Janapav hills near Mhow (Vindhyas)",m:"Joins the Yamuna at Pachnada (Etawah)"},betwa:{o:"Vindhyas near Bhopal",m:"Joins the Yamuna at Hamirpur"},hindon:{o:"Shiwaliks, Saharanpur",m:"Joins the Yamuna near Noida"},rapti:{o:"Nepal (Mahabharat hills)",m:"Joins the Ghaghara near Barhaj"},brahmaputra:{o:"Chemayungdung (Angsi) glacier near Mansarovar, as the Yarlung Tsangpo",m:"Bay of Bengal with the Ganga, through the Meghna",anc:"Lauhitya",note:"Enters India as the Siang (Dihang); Siang, Dibang and Lohit meet near Sadiya. Called the Jamuna in Bangladesh."},tista:{now:"Teesta",rv:null,o:"Tso Lhamo / Zemu glacier, Sikkim",m:"Joins the Brahmaputra (Jamuna) in Bangladesh"},luhit:{now:"Lohit",rv:null,anc:"Lauhitya",o:"Zayul, Tibet",m:"Joins the Siang near Sadiya"},narmada:{o:"Amarkantak",m:"Gulf of Khambhat near Bharuch (estuary, no delta)",note:"Flows west through a rift valley; Dhuandhar falls; Sardar Sarovar dam."},tapi:{o:"Multai, Betul",m:"Gulf of Khambhat near Surat"},mahanadi:{o:"Sihawa hills, Dhamtari",m:"Bay of Bengal near Paradip",note:"Hirakud dam."},tel:{now:"Tel",rv:null,o:"Nabarangpur hills, Odisha",m:"Joins the Mahanadi near Sonepur"},godavari:{o:"Trimbakeshwar, Nashik",m:"Bay of Bengal through the Gautami and Vasishta",note:"Longest peninsular river, called the Dakshin Ganga."},wainganga:{now:"Wainganga",rv:null,o:"Mundara, Seoni",m:"Joins the Wardha to form the Pranhita"},indravati:{now:"Indravati",rv:null,o:"Kalahandi, Odisha (Eastern Ghats)",m:"Joins the Godavari near Bhadrakali"},krishna:{o:"Mahabaleshwar",m:"Bay of Bengal at Hamsaladeevi"},bhima:{now:"Bhima",rv:null,anc:"Chandrabhaga (at Pandharpur)",o:"Bhimashankar, Sahyadri",m:"Joins the Krishna near Raichur"},tungabhadra:{o:"Tunga and Bhadra meet at Koodli",m:"Joins the Krishna near Alampur"},kaveri:{o:"Talakaveri, Brahmagiri hills (Kodagu)",m:"Bay of Bengal at Poompuhar",note:"Krishna Raja Sagar and Mettur dams; Shivanasamudra falls."},kolidam:{now:"Kollidam (Coleroon)",rv:null,o:"Branches off the Kaveri at Srirangam",m:"Bay of Bengal near Pichavaram"},mahi:{now:"Mahi",rv:null,o:"Vindhyas, Dhar",m:"Gulf of Khambhat",note:"Crosses the Tropic of Cancer twice."},sabarmati:{o:"Aravallis, Udaipur district",m:"Gulf of Khambhat"},luni:{o:"Pushkar valley, Aravallis",m:"Rann of Kutch (inland drainage)"},brahmani:{now:"Brahmani",rv:null,o:"South Koel and Sankh meet at Vedavyas, Rourkela",m:"Bay of Bengal at Dhamra"},penner:{now:"Penna (Pennar)",rv:null,o:"Nandi hills, Karnataka",m:"Bay of Bengal near Nellore"},palar:{now:"Palar",rv:null,o:"Nandi hills, Karnataka",m:"Bay of Bengal near Kalpakkam"},damodar:{o:"Chota Nagpur plateau, Jharkhand",m:"Joins the Hooghly",note:"Once called the \u201CSorrow of Bengal\u201D; Damodar Valley Corporation (1948)."},zanskar:{now:"Zanskar",rv:null,o:"Doda and Tsarap rivers meet near Padum",m:"Joins the Indus at Nimmu"},shyok:{now:"Shyok",rv:null,o:"Rimo glacier, Karakoram",m:"Joins the Indus near Keris (Skardu)"},gilgit:{now:"Gilgit",rv:null,o:"Shandur, Hindu Kush",m:"Joins the Indus near Bunji"},bhagirathi:{now:"Bhagirathi",rv:null,o:"Gaumukh, Gangotri glacier",m:"Meets the Alaknanda at Devprayag to form the Ganga"},alaknanda:{now:"Alaknanda",rv:null,o:"Satopanth and Bhagirath Kharak glaciers",m:"Meets the Bhagirathi at Devprayag",note:"Panch Prayag: Vishnuprayag, Nandprayag, Karnaprayag, Rudraprayag, Devprayag."},ramganga:{now:"Ramganga",rv:null,o:"Dudhatoli hills, Garhwal",m:"Joins the Ganga near Kannauj"},sharda:{now:"Sharda (Kali)",rv:null,anc:"Kali",o:"Kalapani, near Lipulekh",m:"Joins the Ghaghara",note:"Forms the India\u2013Nepal border."},kosi:{now:"Kosi",rv:null,anc:"Kaushiki",o:"Saptakoshi: Sun Kosi, Arun and Tamur (Nepal/Tibet)",m:"Joins the Ganga near Kursela",note:"\u201CSorrow of Bihar\u201D: shifts its course and floods often."},mahananda:{now:"Mahananda",rv:null,o:"Mahaldiram, Darjeeling hills",m:"Joins the Ganga (Padma) in Bangladesh"},tons:{now:"Tons",rv:null,o:"Har-ki-Dun, Bandarpunch",m:"Joins the Yamuna at Kalsi",note:"Largest tributary of the Yamuna in the hills."},sindh:{now:"Sindh",rv:null,o:"Malwa plateau, Vidisha",m:"Joins the Yamuna at Pachnada"},ken:{now:"Ken",rv:null,anc:"Karnavati",o:"Kaimur hills, Katni",m:"Joins the Yamuna at Chilla (Banda)",note:"Flows through Panna; Ken\u2013Betwa link project."},hooghly:{now:"Hooghly (Bhagirathi\u2013Hooghly)",rv:null,o:"Leaves the Ganga below Farakka",m:"Bay of Bengal at Sagar Island",note:"Distributary of the Ganga; Kolkata and Haldia ports."},padma:{now:"Padma",rv:null,o:"Main Ganga channel into Bangladesh below Farakka",m:"Joins the Jamuna at Goalundo, then the Meghna"},subansiri:{now:"Subansiri",rv:null,o:"Tibet",m:"Joins the Brahmaputra near Lakhimpur",note:"Largest tributary of the Brahmaputra."},manas:{now:"Manas",rv:null,o:"Bhutan Himalaya",m:"Joins the Brahmaputra near Jogighopa"},kameng:{now:"Kameng (Jia Bharali)",rv:null,o:"Gori Chen, Tawang",m:"Joins the Brahmaputra near Tezpur"},dibang:{now:"Dibang",rv:null,o:"Mishmi hills on the Tibet border",m:"Joins the Siang near Sadiya"},dhansiri:{now:"Dhansiri",rv:null,o:"Laisang peak, Nagaland",m:"Joins the Brahmaputra near Numaligarh"},burhidihing:{now:"Burhi Dihing",rv:null,o:"Patkai hills",m:"Joins the Brahmaputra at Dihingmukh"},oldbrahmaputra:{now:"Old Brahmaputra",rv:null,o:"Leaves the Jamuna at Bahadurabad, Bangladesh",m:"Joins the Meghna at Bhairab",note:"Former main course of the Brahmaputra."},tawa:{now:"Tawa",rv:null,o:"Satpura, near Pachmarhi",m:"Joins the Narmada near Hoshangabad",note:"Longest tributary of the Narmada."},purna:{now:"Purna",rv:null,o:"Satpura, Betul",m:"Joins the Tapi near Changdev (Jalgaon)"},girna:{now:"Girna",rv:null,o:"Sahyadri, Nashik",m:"Joins the Tapi near Jalgaon"},seonath:{now:"Seonath",rv:null,o:"Panabaras, Rajnandgaon",m:"Joins the Mahanadi near Shivrinarayan",note:"Longest tributary of the Mahanadi."},hasdeo:{now:"Hasdeo",rv:null,o:"Korea hills, Chhattisgarh",m:"Joins the Mahanadi near Janjgir"},ib:{now:"Ib",rv:null,o:"Jashpur hills",m:"Joins the Mahanadi at Hirakud"},kathajodi:{now:"Kathajodi\u2013Devi",rv:null,o:"Leaves the Mahanadi at Naraj, Cuttack",m:"Bay of Bengal"},birupa:{now:"Birupa",rv:null,o:"Leaves the Mahanadi at Cuttack",m:"Joins the Brahmani"},wardha:{now:"Wardha",rv:null,o:"Multai, Betul",m:"Joins the Wainganga to form the Pranhita"},penganga:{now:"Penganga",rv:null,o:"Ajanta hills, Buldhana",m:"Joins the Wardha"},pranhita:{now:"Pranhita",rv:null,o:"Wardha + Wainganga",m:"Joins the Godavari at Kaleshwaram",note:"Largest tributary of the Godavari by catchment."},manjira:{now:"Manjira",rv:null,o:"Balaghat range, Beed",m:"Joins the Godavari near Kandakurthi"},sabari:{now:"Sabari",rv:null,o:"Sinkaram hills, Koraput",m:"Joins the Godavari near Kunavaram"},gautami:{now:"Gautami",rv:null,o:"Godavari splits at Dowleswaram",m:"Bay of Bengal near Yanam"},vasishta:{now:"Vasishta",rv:null,o:"Godavari splits at Dowleswaram",m:"Bay of Bengal at Antarvedi"},koyna:{now:"Koyna",rv:null,o:"Mahabaleshwar",m:"Joins the Krishna at Karad (Preeti Sangam)",note:"Koyna dam; seismically active."},ghataprabha:{now:"Ghataprabha",rv:null,o:"Western Ghats near Amboli",m:"Joins the Krishna near Bagalkot",note:"Gokak falls."},malaprabha:{now:"Malaprabha",rv:null,o:"Kankumbi, Belagavi",m:"Joins the Krishna at Kudalasangama"},musi:{now:"Musi",rv:null,o:"Ananthagiri hills, Vikarabad",m:"Joins the Krishna at Wazirabad",note:"Hyderabad stands on its banks."},hemavati:{now:"Hemavati",rv:null,o:"Ballalarayana Durga, Chikkamagaluru",m:"Joins the Kaveri near Krishnarajasagara"},kabini:{now:"Kabini",rv:null,o:"Wayanad hills, Kerala",m:"Joins the Kaveri at T. Narasipura"},bhavani:{now:"Bhavani",rv:null,o:"Silent Valley, Nilgiris",m:"Joins the Kaveri at Bhavani"},amaravati:{now:"Amaravati",rv:null,o:"Anaimalai hills",m:"Joins the Kaveri near Karur"},subarnarekha:{now:"Subarnarekha",rv:null,o:"Nagri, near Ranchi",m:"Bay of Bengal at Talsari",note:"Hundru falls near Ranchi."},periyar:{now:"Periyar",rv:null,o:"Sivagiri hills, Western Ghats",m:"Arabian Sea near Kochi",note:"Longest river of Kerala; Idukki and Mullaperiyar dams."},hiran:{now:"Hiran",rv:null,o:"Kaimur hills, Jabalpur",m:"Joins the Narmada near Sankal (Narsinghpur)"},banjar:{now:"Banjar",rv:null,o:"Maikal hills",m:"Joins the Narmada at Mandla"},banas:{now:"Banas",rv:null,anc:"Parnasha (traditional identification)",o:"Khamnor Hills of the Aravallis, near Kumbhalgarh (Rajsamand)",m:"Joins the Chambal near Rameshwar (Sawai Madhopur)",note:"Flows wholly within Rajasthan, about 512 km. Gives its name to the Ahar\u2013Banas Chalcolithic culture (c. 3000\u20131500 BCE)."},sankh:{now:"Sankh",rv:null,o:"Lupungpat, Gumla district, Jharkhand (Chota Nagpur plateau)",m:"Meets the South Koel at Vedavyas near Rourkela to form the Brahmani",note:"Flows through Jharkhand, Chhattisgarh and Odisha; about 240 km long."},helmand:{now:"Helmand",rv:null,anc:"Avestan: Haetumant \xB7 Greek: Etymandros",o:"Sanglakh Range of the Hindu Kush, west of Kabul",m:"Hamun lakes of the Sistan basin (Afghanistan\u2013Iran border)",note:"Longest river of Afghanistan. A minority of scholars place the Rigvedic Sarasvati here (via the Avestan Harahvaiti, today\u2019s Arghandab); most favour the Ghaggar\u2013Hakra."},yarkand:{now:"Yarkand",rv:null,aka:"Yarkant (Xinjiang, China)",o:"Karakoram, near the Karakoram Pass",m:"Joins other streams to form the Tarim, Xinjiang (China)"},chindwin:{now:"Chindwin",rv:null,o:"Hukawng valley, Kachin State, Myanmar",m:"Joins the Irrawaddy near Myingyan, Myanmar",note:"Largest tributary of the Irrawaddy; flows close to India\u2019s Manipur\u2013Nagaland border."},irrawaddy:{now:"Irrawaddy",rv:null,aka:"Ayeyarwady",o:"N\u2019Mai and Mali rivers meet near Myitkyina, Kachin State",m:"Andaman Sea, through a wide delta",note:"Main river of Myanmar."},sittaung:{now:"Sittaung",rv:null,aka:"Sittang",o:"Hills of east-central Myanmar",m:"Gulf of Martaban (Andaman Sea)"},salween:{now:"Salween",rv:null,aka:"Nu Jiang (China) \xB7 Thanlwin (Myanmar)",o:"Tanggula mountains, Tibetan plateau",m:"Andaman Sea at Mawlamyine, Myanmar"},mekong:{now:"Mekong",rv:null,aka:"Lancang (China) \xB7 Za Qu (headstream)",o:"Qinghai, on the Tibetan plateau",m:"South China Sea through the Mekong delta, Vietnam"},yangtze:{now:"Yangtze",rv:null,aka:"Tuotuo and Tongtian (upper reaches)",o:"Tanggula mountains, Qinghai (Tuotuo headstream)",m:"East China Sea at Shanghai",note:"Longest river in Asia. Only its headwaters reach the edge of this map."},yalong:{now:"Yalong",rv:null,o:"Bayan Har mountains, Qinghai",m:"Joins the Jinsha (upper Yangtze) at Panzhihua, Sichuan"},huanghe:{now:"Huang He",rv:null,aka:"Yellow River",o:"Bayan Har mountains, Qinghai",m:"Bohai Sea, China",note:"Only its source region reaches the edge of this map."}},Qu={Yarlung:"brahmaputra",Maquan:"brahmaputra",Dihang:"brahmaputra",Sapt:"kosi",Mamas:"manas",Shiquan:"indus",Panj:"amudarya",Pamir:"amudarya",Banas:"banas",Sankh:"sankh",Helmand:"helmand",Yarkant:"yarkand",Chindwin:"chindwin",Ayeyarwady:"irrawaddy","Irrawaddy Delta":"irrawaddy",Sittong:"sittaung",Nu:"salween",Salween:"salween",Lancang:"mekong",Za:"mekong",Tongtian:"yangtze",Tuotuo:"yangtze",Yalong:"yalong",Huang:"huanghe"},vr=[{id:"indus",n:"Indus system",main:"indus",left:["zanskar","jhelum","chenab","ravi","beas","sutlej"],right:["shyok","gilgit","kabul","swat","kurram","gomal"],dist:[],note:"The Jhelum, Chenab, Ravi, Beas and Sutlej join as the Panjnad. Indus Waters Treaty (1960): Ravi, Beas and Sutlej for India; Indus, Jhelum and Chenab for Pakistan."},{id:"ganga",n:"Ganga system",main:"ganga",head:["bhagirathi","alaknanda"],left:["ramganga","gomti","ghaghara","sharda","rapti","gandak","kosi","mahananda"],right:["yamuna","tons","hindon","chambal","sindh","betwa","ken","son"],dist:["hooghly","padma"],note:"Tons, Hindon, Chambal, Sindh, Betwa and Ken flow into the Yamuna; Sharda and Rapti into the Ghaghara. The Damodar joins the Hooghly."},{id:"brahmaputra",n:"Brahmaputra system",main:"brahmaputra",right:["subansiri","kameng","manas","tista"],left:["dibang","luhit","burhidihing","dhansiri"],dist:["oldbrahmaputra"],note:"Majuli, the world\u2019s largest river island, lies in its course in Assam."},{id:"narmada",n:"Narmada",main:"narmada",left:["tawa","banjar"],right:["hiran"],dist:[],note:"Rift-valley river flowing west; forms an estuary, not a delta."},{id:"tapi",n:"Tapi",main:"tapi",left:["purna","girna"],right:[],dist:[],note:"Also flows west through a rift valley."},{id:"mahanadi",n:"Mahanadi",main:"mahanadi",left:["seonath","hasdeo","ib"],right:["tel"],dist:["kathajodi","birupa"],note:"Delta begins at Cuttack."},{id:"godavari",n:"Godavari",main:"godavari",left:["pranhita","wardha","wainganga","penganga","indravati","sabari"],right:["pravara","manjira"],dist:["gautami","vasishta"],note:"Wardha and Wainganga form the Pranhita; the Penganga joins the Wardha."},{id:"krishna",n:"Krishna",main:"krishna",left:["bhima","musi"],right:["koyna","ghataprabha","malaprabha","tungabhadra"],dist:[],note:"Nagarjuna Sagar and Srisailam dams."},{id:"kaveri",n:"Kaveri",main:"kaveri",left:["hemavati"],right:["kabini","bhavani","amaravati"],dist:["kolidam"],note:"Its delta is the \u201Crice bowl\u201D of Tamil Nadu."},{id:"others",n:"Other important rivers",main:null,left:[],right:[],dist:[],others:["mahi","sabarmati","luni","periyar","subarnarekha","damodar","brahmani","penner","palar"]}];{let wt=function(q,Nt){let[$t,Z,ct,Mt]=q.bounds,gt=($t+Z)/2,Bt=(ct+Mt)/2,Ot=Math.cos(Bt*Math.PI/180),jt=(Z-$t)*Ot,ge=Mt-ct,Jt=q.heights.w,Se=q.heights.h,V=Uint8Array.from(atob(q.heights.b64),c=>c.charCodeAt(0)),Oe=1/111e3,Qt=-.025,re=-.5,Ut=c=>c?(c-1)/254*q.heights.max*Oe*I.exag:Qt,ne=c=>(c-gt)*Ot,Rt=c=>-(c-Bt);function P(c,w){let R=Math.min(Jt-1.001,Math.max(0,(c-$t)/(Z-$t)*(Jt-1))),C=Math.min(Se-1.001,Math.max(0,(Mt-w)/(Mt-ct)*(Se-1))),L=R|0,U=C|0,k=R-L,z=C-U,rt=U*Jt+L,Ht=Ut(V[rt]),qt=Ut(V[rt+1]),lt=Ut(V[rt+Jt]),Ct=Ut(V[rt+Jt+1]);return(Ht*(1-k)+qt*k)*(1-z)+(lt*(1-k)+Ct*k)*z}let v=i("#labels"),K=i("#panel"),it=i("#opts"),at=q.vec.regions.map(c=>{let w=180,R=-180,C=90,L=-90,U=0;for(let k of c.rings){for(let[z,rt]of k)z<w&&(w=z),z>R&&(R=z),rt<C&&(C=rt),rt>L&&(L=rt);for(let z=0,rt=k.length-1;z<k.length;rt=z++)U+=(k[rt][0]-k[z][0])*(k[rt][1]+k[z][1])/2}return{...c,bb:[w,C,R,L],area:Math.abs(U),cap:Yu[c.id]}}).sort((c,w)=>c.area-w.area),nt=Object.fromEntries(at.map(c=>[c.id,c]));function Lt(c,w,R){let C=!1;for(let L of c)for(let U=0,k=L.length-1;U<L.length;k=U++){let z=L[U][0],rt=L[U][1],Ht=L[k][0],qt=L[k][1];rt>R!=qt>R&&w<(Ht-z)*(R-rt)/(qt-rt)+z&&(C=!C)}return C}function _t(c,w){for(let R of at){let C=R.bb;if(!(c<C[0]||c>C[2]||w<C[1]||w>C[3])&&Lt(R.rings,c,w))return R}return null}function Et(c,w){let R=null,C=1/0;for(let L of at)for(let U of L.rings)for(let[k,z]of U){let rt=(k-c)**2+(z-w)**2;rt<C&&(C=rt,R=L)}return C<1?R:null}let te=Object.fromEntries(x.map(c=>[c.id,(_t(c.lon,c.lat)||Et(c.lon,c.lat)||{}).id])),ot={};for(let[c,w]of m)(ot[c]||(ot[c]=new Set)).add(B(w));for(let[c,w]of Object.entries(Qu))(ot[w]||(ot[w]=new Set)).add(B(c));let St=new Map;for(let c in ot)for(let w of ot[c])St.has(w)||St.set(w,c);let It=Object.fromEntries(Object.keys(ot).filter(c=>h[c]).map(c=>[c,[]]));It.ghaggar&&It.ghaggar.push(Ah);for(let c of[...q.vec.rivers,...u]){let w=c.n?St.get(B(c.n)):c.c[0][0]<85?"indus":"padma";w&&It[w]&&It[w].push(c.c)}function Vt(c){let w=c.bb;return Object.keys(It).filter(R=>It[R].some(C=>C.some(([L,U])=>L>=w[0]&&L<=w[2]&&U>=w[1]&&U<=w[3]&&Lt(c.rings,L,U))))}let Tt=new Set(["indus","ganga","yamuna","ghaggar","narmada","godavari","krishna","kaveri","brahmaputra"]),Ft=i("#gl"),Gt=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<820,de=new gs({canvas:Ft,antialias:!0,alpha:!0,powerPreference:Gt?"default":"high-performance"});de.setPixelRatio(Math.min(devicePixelRatio||1,Gt?1.5:2)),Ft.addEventListener("webglcontextlost",c=>{c.preventDefault(),i("#loader").classList.remove("done"),st("The phone ran short of graphics memory. Please reload the page.")});let F=!0,yt=0,J=!1,Q=()=>{F=!0},pt=new ys,ht=new $e(35,1,.25,300);pt.add(new Ls(16777215,14272170,.98));let Wt=new Ns(16774374,.5);Wt.position.set(-20,26,-16),pt.add(Wt);let ye=Gt?1800:2400,Ee=Math.round(ye*ge/(Z-$t)),oe=document.createElement("canvas");oe.width=ye,oe.height=Ee;let ut=oe.getContext("2d"),Ze=new xs(oe);Ze.colorSpace=an,Ze.anisotropy=de.capabilities.getMaxAnisotropy();let oi=(c,w)=>[(c-$t)/(Z-$t)*ye,(Mt-w)/(Mt-ct)*Ee],pn=c=>{ut.beginPath(),c.forEach(([w,R],C)=>{let[L,U]=oi(w,R);C?ut.lineTo(L,U):ut.moveTo(L,U)})};function Ne(){if(ut.globalAlpha=1,ut.setLineDash([]),ut.drawImage(Nt,0,0,ye,Ee),ut.lineJoin="round",ut.lineCap="round",I.regions&&_.enabled.mjp)for(let R of Vs){let[C,L]=oi(R.lon,R.lat);ut.beginPath(),ut.ellipse(C,L,R.rx/(Z-$t)*ye,R.ry/(Mt-ct)*Ee,0,0,Math.PI*2),ut.fillStyle="rgba(59,91,219,.15)",ut.fill(),ut.setLineDash([9,6]),ut.strokeStyle="rgba(47,74,190,.75)",ut.lineWidth=2.4,ut.stroke(),ut.setLineDash([])}if(I.states){ut.strokeStyle="rgba(92,66,44,.30)",ut.lineWidth=1.3;for(let R of at)if(R.c==="IND")for(let C of R.rings)pn(C),ut.stroke()}let c=_.region&&nt[_.region];if(c){ut.beginPath(),ut.rect(0,0,ye,Ee);for(let R of c.rings)R.forEach(([C,L],U)=>{let[k,z]=oi(C,L);U?ut.lineTo(k,z):ut.moveTo(k,z)});ut.fillStyle="rgba(40,28,18,.42)",ut.fill("evenodd"),ut.beginPath();for(let R of c.rings)R.forEach(([C,L],U)=>{let[k,z]=oi(C,L);U?ut.lineTo(k,z):ut.moveTo(k,z)});ut.fillStyle="rgba(255,146,43,.12)",ut.fill("evenodd"),ut.strokeStyle="rgba(255,255,255,.95)",ut.lineWidth=11,ut.stroke(),ut.strokeStyle="#f76707",ut.lineWidth=6,ut.stroke()}if(_.enabled.mtn)for(let[R,,,C]of Hn){let L=_.sel==="range-"+R;pn(C),ut.strokeStyle=L?"rgba(247,103,7,.55)":"rgba(80,55,30,.16)",ut.lineWidth=L?30:24,ut.stroke()}if(I.rivers){ut.strokeStyle="#3d84bd";for(let R of q.vec.rivers)ut.lineWidth=R.r<=3?3.4:R.r<=5?2.6:R.r<=7?1.9:1.5,pn(R.c),ut.stroke();ut.lineWidth=1.9;for(let R of u)ut.strokeStyle=R.dist?"#1098ad":"#3d84bd",ut.setLineDash(R.dash?[8,6]:[]),pn(R.c),ut.stroke();ut.strokeStyle="#3d84bd",ut.setLineDash([10,7]),ut.lineWidth=2.6,pn(Ah),ut.stroke(),ut.setLineDash([])}let w=_.sel&&_.sel.startsWith("river-")?_.sel.slice(6):null;if(w){let R=vr.find(L=>L.main===w),C=(L,U,k)=>{for(let z of It[L]||[])pn(z),ut.strokeStyle="rgba(255,255,255,.9)",ut.lineWidth=U+5,ut.stroke(),pn(z),ut.strokeStyle=k,ut.lineWidth=U,ut.stroke()};if(R)for(let L of[...R.head||[],...R.left,...R.right,...R.dist])C(L,3.2,"#ff922b");C(w,5.5,"#e8590c")}if(I.borders){ut.strokeStyle="rgba(70,52,40,.55)",ut.lineWidth=1.7;for(let R of q.vec.countries)pn(R),ut.stroke();for(let R of q.vec.india)pn(R),ut.strokeStyle="rgba(255,250,240,.55)",ut.lineWidth=6,ut.stroke(),ut.strokeStyle="#8c3412",ut.lineWidth=2.6,ut.stroke()}for(let[R,C,L,U,k,z]of Ku){if(z==="river"&&!I.rivers||z==="mtn"&&_.enabled.mtn&&g.has(R))continue;let[rt,Ht]=oi(C,L);ut.save(),ut.translate(rt,Ht),ut.rotate(k*Math.PI/180),ut.font=`${z==="river"?"italic ":""}${U}px "Rozha One", Georgia, serif`,ut.textAlign="center",ut.textBaseline="middle",ut.lineWidth=z==="sea"?0:4,ut.strokeStyle="rgba(255,250,240,.55)",z!=="sea"&&ut.strokeText(R,0,0),ut.fillStyle=z==="sea"?"rgba(36,88,128,.55)":z==="river"?"rgba(28,92,150,.95)":"rgba(84,58,38,.72)",ut.fillText(R,0,0),ut.restore()}Ze.needsUpdate=!0,Q()}Ne();let li=Gt?2:1,mn=Math.floor((Jt-1)/li)+1,hi=Math.floor((Se-1)/li)+1,Vn=new qi(jt,ge,mn-1,hi-1);Vn.rotateX(-Math.PI/2);let xr=new Pe(Vn,new zn({map:Ze}));pt.add(xr);let gn=[];for(let c=0;c<mn;c++)gn.push(c);for(let c=1;c<hi;c++)gn.push(c*mn+mn-1);for(let c=mn-2;c>=0;c--)gn.push((hi-1)*mn+c);for(let c=hi-2;c>=0;c--)gn.push(c*mn);let Ha=new Float32Array(gn.length*6),Va=[];for(let c=0;c<gn.length-1;c++){let w=2*c;Va.push(w,w+1,w+2,w+1,w+3,w+2)}let Ti=new Be;Ti.setAttribute("position",new Ge(Ha,3)),Ti.setIndex(Va);let Ks=new Pe(Ti,new zn({color:8019788,side:bn}));pt.add(Ks);let Ga=new Pe(new qi(jt,ge),new ji({color:4864044}));Ga.rotation.x=Math.PI/2,Ga.position.y=re,pt.add(Ga);let M=0,H=0;function X(){M++;let c=Vn.attributes.position;for(let w=0;w<hi;w++)for(let R=0;R<mn;R++)c.setY(w*mn+R,Ut(V[w*li*Jt+R*li]));c.needsUpdate=!0,Vn.computeVertexNormals(),gn.forEach((w,R)=>{let C=c.getX(w),L=c.getZ(w);Ha.set([C,c.getY(w),L,C,re,L],R*6)}),Ti.attributes.position.needsUpdate=!0,Ti.computeVertexNormals(),Q()}X();let W={};W.brick=new Yi(.27,.15,.17),W.tetra=new Cs(.17),W.tetra.rotateX(-.62),W.tetra.rotateZ(0),W.cone=new Da(.1,.3,14),W.capsule=new mr(.075,.12,4,12),W.dome=new Na([[0,0],[.155,0],[.155,.045],[.125,.045],...Array.from({length:9},(c,w)=>{let R=(w+1)/9*Math.PI/2;return[.125*Math.cos(R),.045+.125*Math.sin(R)]}),[.028,.17],[.028,.215],[0,.215]].map(([c,w])=>new mt(c,w)),22),W.dome.translate(0,-.1,0),W.diamond=new Ts(.145),W.diamond.scale(1,1.15,1),W.hex=new $i(.15,.15,.1,6),W.peak=new Da(.14,.3,4),W.ring=new Ps(.1,.035,8,22),W.tree=new Da(.12,.3,7),W.sphere=new Rs(.115,18,12),W.pill=new mr(.06,.16,4,10),W.pill.rotateZ(Math.PI/2),W.drop=new Na([[0,-.11],[.06,-.09],[.095,-.05],[.1,0],[.08,.05],[.045,.1],[0,.16]].map(([c,w])=>new mt(c,w)),18),W.penta=new Es(.13),W.disc=new $i(.15,.15,.05,20);let G=Object.fromEntries(s.map(c=>[c,new zn({color:ve[c].color,emissive:ve[c].color,emissiveIntensity:.3})])),dt=new $i(.014,.014,1,6);dt.translate(0,.5,0);let bt=new zn({color:3812903}),kt=(c,w,R)=>{let C=new vs(c,w,Math.max(1,R));return C.frustumCulled=!1,C.instanceMatrix.setUsage(Iu),pt.add(C),C},Pt=kt(dt,bt,x.length),zt=c=>{let w=2166136261;for(let R=0;R<c.length;R++)w=Math.imul(w^c.charCodeAt(R),16777619);return(w>>>0)%1e4/1e4},Kt=new N(0,1,0),At=(c,w,R)=>{let C=Math.max(0,Math.min(1,(R-c)/(w-c)));return C*C*(3-2*C)},Xt=c=>new ae(c),ie={rockD:Xt(7168601),rock:Xt(9405817),rockL:Xt(11182486),snow:Xt(16514301),snowS:Xt(14673646),forest:Xt(6588994),forestL:Xt(8889432),scrub:Xt(11050600),tan:Xt(12561286),tanL:Xt(14076072)},le=(c,w,R,C)=>c.copy(w).lerp(R,Math.max(0,Math.min(1,C)));function Ue(c,w,R,C,L){if(L){le(c,ie.rockD,ie.rock,w*1.6+C*.3),R<.75&&le(c,c,ie.rockL,.25);let U=.5+C*.12-(1-R)*.12,k=At(U-.04,U+.05,w);k>0&&le(c,c,R>.8?ie.snowS:ie.snow,k*(R>.9?.55:1))}else le(c,ie.forest,ie.forestL,w*2+C*.4),le(c,c,ie.scrub,At(.35,.6,w+C*.1)),le(c,c,ie.tan,At(.62,.85,w+C*.08)),R>.75&&le(c,c,ie.rock,(R-.75)*2.4),le(c,c,ie.tanL,At(.9,1,w));return c}let he=(c,w,R)=>Math.sin(c*7.1+R)*Math.cos(w*6.3-R*.7)*.5+Math.sin(c*13.7-w*11.3+R*2.1)*.3+Math.sin(c*23+w*19-R)*.2;function Dt(c,w){let L=[],U=[],k=[[0,0,1,1],[.42*Math.cos(w),.42*Math.sin(w),.66,.62],[.5*Math.cos(w+2.4),.5*Math.sin(w+2.4),.54,.55]],z=(Ct,ce)=>{let Me=Math.hypot(Ct,ce),nn=Math.atan2(ce,Ct),ze=0;for(let[Ae,je,Ln,En]of k){let Nn=Math.hypot(Ct-Ae,ce-je)/En;Nn<1&&(ze=Math.max(ze,Ln*Math.pow(1-Nn,1.25)))}let se=1-Math.abs(Math.sin(nn*2.5+w));return ze+=.09*(1-Me)*(se-.5)+.035*he(Ct,ce,w)*(1-Me*.5),Math.max(0,ze)*(1-Math.pow(Math.min(1,Me),6))};L.push(0,z(0,0),0);for(let Ct=1;Ct<=16;Ct++)for(let ce=0;ce<40;ce++){let Me=Math.pow(Ct/16,.9),nn=ce/40*Math.PI*2,ze=Me*Math.cos(nn),se=Me*Math.sin(nn);L.push(ze,z(ze,se),se)}for(let Ct=0;Ct<40;Ct++)U.push(0,1+(Ct+1)%40,1+Ct);for(let Ct=1;Ct<16;Ct++)for(let ce=0;ce<40;ce++){let Me=1+(Ct-1)*40+ce,nn=1+(Ct-1)*40+(ce+1)%40,ze=Me+40,se=nn+40;U.push(Me,nn,se,Me,se,ze)}let rt=new Be;rt.setAttribute("position",new pe(L,3)),rt.setIndex(U),rt.computeVertexNormals();let Ht=rt.attributes.normal,qt=new Float32Array(L.length),lt=new ae;for(let Ct=0;Ct<L.length/3;Ct++){let ce=L[Ct*3],Me=L[Ct*3+1],nn=L[Ct*3+2];Ue(lt,Me,1-Ht.getY(Ct),he(ce*1.7,nn*1.7,w+3),c),qt.set([lt.r,lt.g,lt.b],Ct*3)}return rt.setAttribute("color",new Ge(qt,3)),rt}let Sn=new zn({vertexColors:!0,emissive:2761757}),fe=4500,hn=c=>c>=fe?"snow":"low",kn=["snow0","snow1","low0","low1"],Fe=Object.fromEntries(kn.map(c=>[c,0])),ci=c=>hn(c.h||0)+(zt(c.id+"s")<.5?0:1);for(let c of x)c.f.mtn&&Fe[ci(c)]++;let me=Object.fromEntries(kn.map((c,w)=>[c,kt(Dt(c.startsWith("snow"),.9+w*1.7),Sn,Fe[c])])),yn=Object.fromEntries(kn.map(c=>[c,0])),ui=new zn({vertexColors:!0,emissive:1709586}),Qe=new zn({vertexColors:!0,emissive:14239759,emissiveIntensity:.35}),tn=new Mi;pt.add(tn);let We={},Wa=[-1,-.74,-.5,-.26,0,.26,.5,.74,1];function td(){for(let R in We)tn.remove(We[R]),We[R].geometry.dispose();let c=I.exag/22,w=new ae;for(let[R,,,C]of Hn){let L=zt(R)*50,U=[];for(let se=0;se+1<C.length;se++){let Ae=ne(C[se][0]),je=Rt(C[se][1]),Ln=ne(C[se+1][0]),En=Rt(C[se+1][1]),Nn=Math.hypot(Ln-Ae,En-je),Pi=Math.max(1,Math.ceil(Nn/.07));for(let Ii=0;Ii<Pi;Ii++)U.push([Ae+(Ln-Ae)*Ii/Pi,je+(En-je)*Ii/Pi])}U.push([ne(C[C.length-1][0]),Rt(C[C.length-1][1])]);let k=0,z=U.map((se,Ae)=>k+=Ae?Math.hypot(se[0]-U[Ae-1][0],se[1]-U[Ae-1][1]):0),rt=[],Ht=[],qt=[],lt=[],Ct=[];U.forEach(([se,Ae],je)=>{let Ln=U[Math.max(0,je-1)],En=U[Math.min(U.length-1,je+1)],Nn=En[0]-Ln[0],Pi=En[1]-Ln[1],Ii=Math.hypot(Nn,Pi)||1;Nn/=Ii,Pi/=Ii;let Yn=z[je],ic=At(0,.5,Yn)*At(0,.5,k-Yn),ac=(.12+.07*(.5+.5*Math.sin(Yn*3.1+L))+.06*Math.max(0,Math.sin(Yn*7.3+L*1.7))+.05*Math.pow(Math.abs(Math.sin(Yn*12.7+L*.3)),3)+.02*Math.sin(Yn*23+L))*c*ic,Cd=(.3+.05*Math.sin(Yn*2.3+L))*(.6+.4*ic);for(let $a of Wa){let rc=$a*Cd*(1+.12*Math.sin(Yn*9+$a*3+L)),sc=se-Pi*rc,oc=Ae+Nn*rc,Pd=sc/Ot+gt,Id=Bt-oc,lc=Math.max(Qt,P(Pd,Id)),lo=Math.pow(1-Math.abs($a),1.35)*(1+.14*Math.sin(Yn*11+$a*5+L)*Math.abs($a));rt.push(sc,lc+ac*lo-.015,oc),lt.push(lo),Ct.push(lc/(Oe*I.exag)+ac*lo/(Oe*22)>3600)}});let ce=Wa.length;for(let se=0;se+1<U.length;se++)for(let Ae=0;Ae+1<ce;Ae++){let je=se*ce+Ae,Ln=je+1,En=je+ce,Nn=En+1;qt.push(je,Ln,En,Ln,Nn,En)}let Me=new Be;Me.setAttribute("position",new pe(rt,3)),Me.setIndex(qt),Me.computeVertexNormals();let nn=Me.attributes.normal;for(let se=0;se<lt.length;se++){let Ae=Math.min(1,(1-nn.getY(se))*1.8),je=he(rt[se*3]*2.3,rt[se*3+2]*2.3,L);Ue(w,Ct[se]?lt[se]*.78-Ae*.1:lt[se]*.92,Ae,je,Ct[se]),Ht.push(w.r,w.g,w.b)}Me.setAttribute("color",new pe(Ht,3));let ze=new Pe(Me,ui);ze.frustumCulled=!1,We[R]=ze,tn.add(ze)}}let Ph=-1,Xs=null;function ed(){if(tn.visible=!!_.enabled.mtn,!tn.visible)return;Ph!==M&&(td(),Ph=M,Xs=void 0);let c=_.sel&&_.sel.startsWith("range-")?_.sel.slice(6):null;if(c!==Xs){for(let w in We)We[w].material=w===c?Qe:ui;Xs=c}}let ea={},Ih={};for(let c of s)Ih[c]=0,ea[c]=kt(W[ve[c].shape],G[c],x.filter(w=>w.f[c]).length);let en=x.map((c,w)=>{let R={};for(let L of s)c.f[L]&&(R[L]=Ih[L]++);let C={pl:c,i:w,hi:R,pos:new N,visible:!0,L:.6,active:[],sx:0,sy:0,vis:!1,s:1};if(c.f.mtn){let L=c.h||0,U=ci(c);C.mt={kind:U,idx:yn[U]++,mh:.46+.3*Math.max(0,Math.min(1,(L-1e3)/7800)),q:new on().setFromAxisAngle(Kt,zt(c.id)*Math.PI*2)}}return C.label=id(C),C}),Ai=Object.fromEntries(en.map(c=>[c.pl.id,c]));function di(c){let w=o.some(L=>_.enabled[L]),R=!_.region||te[c.pl.id]===_.region;c.active=R?s.filter(L=>c.pl.f[L]&&(_.enabled[L]||_.region&&!w)):[],!c.active.length&&c.pl.id===_.sel&&(c.active=s.filter(L=>c.pl.f[L])),c.visible=c.active.length>0,c.L=.62+.22*Math.max(0,c.active.length-1),c.mt&&c.active.includes("mtn")&&(c.L=c.mt.mh-.1+.22*(c.active.length-1)),c.pos.set(ne(c.pl.lon),P(c.pl.lon,c.pl.lat),Rt(c.pl.lat));let C=c.label.querySelector(".dots");C.innerHTML=c.active.map(L=>`<i style="background:${ve[L].color}"></i>`).join(""),c.w=0,Q()}let br=new _e,js=new on,Ys=new N,Mr=new N,na=new _e().makeScale(0,0,0),kh=(c,w)=>{let R=w>c.s?1.35:1;return Math.min(.85*R,Math.max(w,.5*R))};function Lh(c){let w=c.visible?c.s*(c===_.hover||c.pl.id===_.sel?1.35:1):0,R=c.mt&&c.active.includes("mtn")?c.mt:null;if(c.mt&&!(w&&R)&&me[c.mt.kind].setMatrixAt(c.mt.idx,na),!w){Pt.setMatrixAt(c.i,na);for(let C in c.hi)ea[C].setMatrixAt(c.hi[C],na);return}if(R){let C=kh(c,w);me[R.kind].setMatrixAt(R.idx,br.compose(Ys.set(c.pos.x,c.pos.y-.02*C,c.pos.z),R.q,Mr.set(C*.36,C*R.mh*1.25,C*.36))),Pt.setMatrixAt(c.i,na);let L=c.active.filter(U=>U!=="mtn");for(let U in c.hi){let k=L.indexOf(U);ea[U].setMatrixAt(c.hi[U],k<0?na:br.compose(Ys.set(c.pos.x,c.pos.y+R.mh*1.25*C+(.12+k*.22)*w,c.pos.z),js,Mr.set(w,w,w)))}return}Pt.setMatrixAt(c.i,br.compose(c.pos,js,Mr.set(w,w*c.L,w)));for(let C in c.hi){let L=c.active.indexOf(C);ea[C].setMatrixAt(c.hi[C],L<0?na:br.compose(Ys.set(c.pos.x,c.pos.y+(c.L+.07-L*.22)*w,c.pos.z),js,Mr.set(w,w,w)))}}function nd(){Pt.instanceMatrix.needsUpdate=!0;for(let c in ea)ea[c].instanceMatrix.needsUpdate=!0;for(let c in me)me[c].instanceMatrix.needsUpdate=!0}let Gn=new Pe(new As(.16,.23,48),new ji({color:16777215,transparent:!0,opacity:.9,side:bn,depthWrite:!1,depthTest:!1}));Gn.renderOrder=10,Gn.rotation.x=-Math.PI/2,Gn.visible=!1,pt.add(Gn);let ia=0,Sr=(c,w)=>{clearTimeout(ia),c.detail>=1&&c.pointerType!=="touch"&&c.pointerType!=="pen"?ia=setTimeout(w,260):w()};function id(c){let w=document.createElement("button");return w.className="lbl",w.type="button",w.innerHTML=`<span class="dots"></span><span class="nm">${t(c.pl.n)}</span>`,w.addEventListener("click",R=>{R.stopPropagation(),Sr(R,()=>vn(c.pl.id,!0))}),w.addEventListener("pointerenter",()=>{_.hover=c,Q()}),w.addEventListener("pointerleave",()=>{_.hover===c&&(_.hover=null,Q())}),v.appendChild(w),w}let ad=Vs.map(c=>{let w=document.createElement("div");return w.className="rlbl",w.textContent=c.n,v.appendChild(w),{j:c,el:w,w:0,vis:!1}}),rd=m.map(([c,w,R,C,L])=>{let U=It[c],k=[R,C],z=1/0;for(let Ht of U)for(let[qt,lt]of Ht){let Ct=(qt-R)**2+(lt-C)**2;Ct<z&&(z=Ct,k=[qt,lt])}let rt=document.createElement("button");return rt.type="button",rt.className="rvl",rt.innerHTML=`<b>${t(h[c].now)}</b><span>${t(E(c))}</span>`,rt.addEventListener("click",Ht=>{Ht.stopPropagation(),Sr(Ht,()=>vn("river-"+c,!0))}),v.appendChild(rt),{k:c,lon:k[0],lat:k[1],el:rt,w:0,vis:!1,minor:!!L}}),sd=Hn.map(([c,w,,R])=>{let C=document.createElement("button");C.type="button",C.className="rgl",C.textContent=w,C.addEventListener("click",U=>{U.stopPropagation(),Sr(U,()=>vn("range-"+c,!0))}),v.appendChild(C);let L=p(R);return{id:c,lon:L[0],lat:L[1],el:C,w:0,vis:!1}}),od=at.map(c=>{let w=document.createElement("button");return w.type="button",w.className="stl",w.textContent=c.id==="dadra-and-nagar-haveli-and-daman-and-diu"?"Daman, Diu & DNH":c.n.replace(/ and /g," & ").replace(" Capital Territory",""),w.addEventListener("click",R=>{R.stopPropagation(),Sr(R,()=>jn(c.id,!0))}),v.appendChild(w),{r:c,el:w,w:0,vis:!1}}),Yt=new Hs(ht,Ft);Yt.enableDamping=!0,Yt.dampingFactor=.08,Yt.maxPolarAngle=1.22,Yt.minDistance=2.5,Yt.maxDistance=115,Yt.screenSpacePanning=!1,Yt.zoomToCursor=!0,Yt.autoRotateSpeed=.7;let cn=i("#top"),Nh=()=>{let c=innerWidth>=900,w=innerHeight,R=c?innerWidth-(K.offsetWidth+24):innerWidth,C=cn.offsetTop+cn.offsetHeight+8,L=c?w-C:w-cn.offsetHeight-70,U=R/w,k=innerWidth/innerHeight<.85,z=k?.42:.6,rt=k?29*Ot:jt,Ht=k?1:1.1,qt=Math.max(ge*Math.cos(z)*Ht*w/(.63*L),rt*Ht/(.63*U));return{t:new N(ne(k?81:79),.3,Rt(k?21.8:22.4)),d:Math.min(110,qt),polar:z,az:0}};function Dh(c){Yt.target.copy(c.t),ht.position.set(c.t.x+c.d*Math.sin(c.polar)*Math.sin(c.az),c.t.y+c.d*Math.cos(c.polar),c.t.z+c.d*Math.sin(c.polar)*Math.cos(c.az)),Yt.update()}Dh(Nh()),Yt.addEventListener("change",()=>{Q();let c=Yt.target,w=jt/2,R=ge/2,C=Math.max(-w,Math.min(w,c.x)),L=Math.max(-R,Math.min(R,c.z));if(C!==c.x||L!==c.z){let U=C-c.x,k=L-c.z;c.x=C,c.z=L,ht.position.x+=U,ht.position.z+=k}});let _n=null,Uh=()=>{Yt._sphericalDelta?.set(0,0,0),Yt._panOffset?.set(0,0,0),Kn=0};function qs(c,w){Uh();let R=ht.position.clone().sub(Yt.target).normalize(),C=w??ht.position.distanceTo(Yt.target),L={t:c.clone(),p:c.clone().add(R.multiplyScalar(C))};if(e){Yt.target.copy(L.t),ht.position.copy(L.p),Yt.update();return}_n={t0:performance.now(),dur:950,st:Yt.target.clone(),sp:ht.position.clone(),end:L}}function wr(){Uh();let c=Nh(),w=new N(c.t.x+c.d*Math.sin(c.polar)*Math.sin(c.az),c.t.y+c.d*Math.cos(c.polar),c.t.z+c.d*Math.sin(c.polar)*Math.cos(c.az));if(e){Dh(c);return}_n={t0:performance.now(),dur:1100,st:Yt.target.clone(),sp:ht.position.clone(),end:{t:c.t,p:w}}}let Ke=0,Xe=0,$s=0,Er=0,Js=[];function fi(){(Ke!==innerWidth||Xe!==innerHeight)&&(Ke=innerWidth,Xe=innerHeight,de.setSize(Ke,Xe,!1)),ht.aspect=Ke/Xe;let c=Ke>=900;if($s=0,Er=0,c)$s=(K.offsetWidth+24)/2,Er=-(cn.offsetTop+cn.offsetHeight+8)/2;else{let w=cn.offsetTop+cn.offsetHeight,R=Xe-K.offsetHeight;Er=Xe/2-(w+R)/2}ht.setViewOffset(Ke,Xe,$s,Er,Ke,Xe),ht.updateProjectionMatrix(),Js=[];for(let w of[cn,K,it]){let R=w.getBoundingClientRect();R.width&&R.height&&Js.push({x:R.left,y:R.top,w:R.width,h:R.height})}Q()}addEventListener("resize",fi);let Bh=new ResizeObserver(fi);Bh.observe(K),Bh.observe(cn),fi();let Wn=null,Zs=!1,Ka=new Set;Ft.addEventListener("pointerdown",c=>{c.isPrimary&&Ka.clear(),Ka.add(c.pointerId),Ka.size>1?(Zs=!0,Wn=null,clearTimeout(ia)):(Zs=!1,Wn={x:c.clientX,y:c.clientY,t:performance.now()}),_n=null,Yt.autoRotate=!1,i("#spin").setAttribute("aria-pressed","false")});let Oh=c=>{Ka.delete(c.pointerId)};Ft.addEventListener("pointercancel",c=>{Oh(c),Wn=null}),Ft.addEventListener("pointermove",c=>{if(c.buttons){Ft.style.cursor!=="grabbing"&&(Ft.style.cursor="grabbing"),ja(null);return}let w=c.pointerType==="touch"?24:11,R=c.clientX,C=c.clientY,L=_.hover,U=Gh(R,C,w);L&&L.vis&&U!==L&&Ar(L,R,C)<w+5&&(!U||Ar(U,R,C)>Ar(L,R,C)-4)&&(U=L);let k=!U&&c.pointerType!=="touch"?io(R,C,6):null;ja(k,R,C);let z=U||k?"pointer":"grab";Ft.style.cursor!==z&&(Ft.style.cursor=z),U!==_.hover&&(_.hover=U,Q())}),Ft.addEventListener("pointerleave",c=>{ja(null),!(c.relatedTarget&&_.hover&&c.relatedTarget.closest&&c.relatedTarget.closest(".lbl")===_.hover.label)&&_.hover&&(_.hover=null,Q())}),Ft.addEventListener("pointerup",c=>{Ft.style.cursor=_.hover?"pointer":"grab",Oh(c);let w=c.pointerType==="touch";if(Zs||!Wn||Math.hypot(c.clientX-Wn.x,c.clientY-Wn.y)>(w?10:6)||w&&performance.now()-Wn.t>500){Ka.size||(Wn=null);return}Wn=null;let R=c.clientX,C=c.clientY,L=()=>{let U=Gh(R,C,w?24:11);if(U){vn(U.pl.id,!0);return}let k=io(R,C,w?14:7);if(k){ja(null),vn(k,!0);return}let z=eo(R,C),rt=z&&_t(z.lon,z.lat);rt&&rt.id!==_.region&&jn(rt.id,!0)};clearTimeout(ia),c.pointerType==="mouse"?ia=setTimeout(L,260):L()});let Kn=0,Fh=!1,zh=0,Hh=new N,Tr=new N;addEventListener("wheel",c=>{if(!(c.target===Ft||v.contains(c.target)))return;c.preventDefault(),c.stopPropagation();let w=c.deltaY*(c.deltaMode===1?16:c.deltaMode===2?100:1);c.ctrlKey&&(w*=6),w=Math.max(-240,Math.min(240,w)),Kn=Math.max(-2.5,Math.min(2.5,Kn+w*.0024));let R=eo(c.clientX,c.clientY);Fh=!!R,R&&Hh.set(ne(R.lon),Math.max(Qt,P(R.lon,R.lat)),Rt(R.lat)),_n=null,Yt.autoRotate=!1,i("#spin").setAttribute("aria-pressed","false"),Q()},{capture:!0,passive:!1});function ld(c){if(!Kn)return!1;let w=Kn*(1-Math.exp(-c*16));Math.abs(Kn)<.002&&(w=Kn),Kn-=w;let R=ht.position.distanceTo(Yt.target),C=Math.min(Yt.maxDistance,Math.max(Yt.minDistance,R*Math.exp(w))),L=C/R;if(Math.abs(L-1)<1e-6)return Kn=0,!1;let U=Fh?Hh:Yt.target,k=Yt.target.y;return ht.position.sub(U).multiplyScalar(L).add(U),Yt.target.sub(U).multiplyScalar(L).add(U),Tr.subVectors(Yt.target,ht.position).normalize(),Math.abs(Tr.y)>.05&&Yt.target.addScaledVector(Tr,(k-Yt.target.y)/Tr.y),!0}function Qs(){clearTimeout(ia),Yt.autoRotate=!1,i("#spin").setAttribute("aria-pressed","false"),wr()}Ft.addEventListener("dblclick",c=>{c.preventDefault(),Qs()}),v.addEventListener("dblclick",c=>{c.preventDefault(),Qs()});let to=new Ds,Vh=new mt;function eo(c,w){Vh.set(c/Ke*2-1,-(w/Xe)*2+1),to.setFromCamera(Vh,ht);let R=to.ray.origin,C=to.ray.direction;if(C.y>-1e-4)return null;let L=0,U=0,k=0;for(let Ht=0;Ht<10;Ht++){let qt=(L-R.y)/C.y;U=R.x+qt*C.x,k=R.z+qt*C.z;let lt=Math.max(Qt,P(U/Ot+gt,Bt-k));L=Ht<4?lt:(L+lt)/2}let z=U/Ot+gt,rt=Bt-k;return z<$t||z>Z||rt<ct||rt>Mt?null:{lon:z,lat:rt}}let Ar=(c,w,R)=>Math.min(Math.hypot(c.sx-w,c.sy-R),Math.hypot(c.bx-w,c.by-R)+6);function Gh(c,w,R){let C=null,L=R;for(let U of en){if(!U.vis)continue;let k=Ar(U,c,w);k<L&&(L=k,C=U)}return C}let aa=[];for(let c in It)for(let w of It[c])aa.push({id:"river-"+c,kind:"riv",c:w});for(let[c,,,w]of Hn)aa.push({id:"range-"+c,kind:"rng",c:w});let Xa=new N,Wh=-1,no=-1;function io(c,w,R){if(!I.rivers&&!_.enabled.mtn)return null;if(Wh!==M){for(let U of aa)U.w=new Float32Array(U.c.length*3),U.c.forEach(([k,z],rt)=>{U.w[rt*3]=ne(k),U.w[rt*3+1]=Math.max(Qt,P(k,z))+.01,U.w[rt*3+2]=Rt(z)});Wh=M,no=-1}if(no!==H){for(let U of aa){let k=U.c.length;U.s||(U.s=new Float32Array(k*2));for(let z=0;z<k;z++){Xa.set(U.w[z*3],U.w[z*3+1],U.w[z*3+2]).project(ht);let rt=Xa.z<1&&Xa.z>-1;U.s[z*2]=rt?(Xa.x*.5+.5)*Ke:NaN,U.s[z*2+1]=(-Xa.y*.5+.5)*Xe}}no=H}let C=null,L=1/0;for(let U of aa){if(U.kind==="riv"?!I.rivers:!_.enabled.mtn)continue;let k=U.kind==="rng"?R+5:R,z=U.s;for(let rt=0;rt+3<z.length;rt+=2){let Ht=z[rt],qt=z[rt+1],lt=z[rt+2],Ct=z[rt+3];if(Ht!==Ht||lt!==lt)continue;let ce=lt-Ht,Me=Ct-qt,nn=ce*ce+Me*Me,ze=nn?Math.max(0,Math.min(1,((c-Ht)*ce+(w-qt)*Me)/nn)):0,se=Math.hypot(Ht+ze*ce-c,qt+ze*Me-w),Ae=se/k+(U.kind==="rng"?.05:0);se<k&&Ae<L&&(L=Ae,C=U.id)}}return C}let hd=c=>{if(c.startsWith("river-")){let R=c.slice(6),C=h[R],L=E(R);return`<b>${t(C.now)}</b>${L?` \xB7 ${t(L)}`:""}`}let w=Hn.find(R=>"range-"+R[0]===c);return`<b>${t(w[1])}</b> \xB7 mountain range`},Ri=document.createElement("div");Ri.id="tip",Ri.setAttribute("aria-hidden","true"),document.body.appendChild(Ri);let Kh=null;function ja(c,w,R){c!==Kh&&(Kh=c,Ri.style.display=c?"":"none",c&&(Ri.innerHTML=`<div>${hd(c)}</div><span>Click for details</span>`)),c&&(Ri.style.transform=`translate3d(${Math.round(Math.min(w+14,Ke-Ri.offsetWidth-8))}px,${Math.round(R+16)}px,0)`)}ja(null);let Ya=new N;function ra(c,w,R){return Ya.set(c,w,R).project(ht),{x:(Ya.x*.5+.5)*Ke,y:(-Ya.y*.5+.5)*Xe,ok:Ya.z<1&&Ya.z>-1}}function cd(){let c=Js.slice(),w=k=>c.some(z=>k.x<z.x+z.w&&k.x+k.w>z.x&&k.y<z.y+z.h&&k.y+k.h>z.y),R=ht.position.distanceTo(Yt.target),C=[];for(let k of en){if(!k.visible){k.vis=!1,qa(k),Lh(k);continue}let z=Math.min(1.3,Math.max(.05,Math.pow(ht.position.distanceTo(k.pos)/40,.92)));k.s=z,Lh(k);let rt=ra(k.pos.x,k.pos.y+(k.mt&&k.active.includes("mtn")?k.mt.mh*1.25*kh(k,z)+.05*z+.22*z*(k.active.length-1):(k.L+.16)*z),k.pos.z),Ht=ra(k.pos.x,k.pos.y,k.pos.z);if(k.sx=rt.x,k.sy=rt.y,k.bx=Ht.x,k.by=Ht.y,k.vis=rt.ok&&rt.x>-40&&rt.x<Ke+40&&rt.y>-40&&rt.y<Xe+40,!k.vis){qa(k);continue}let qt=k.pl.id===_.sel?-2:k.pl.p;if(!I.labels&&qt>=0){qa(k);continue}if(qt===3&&R>30){qa(k);continue}C.push({p:k,pri:qt})}for(let k of ad){if(k.show=I.regions&&_.enabled.mjp&&I.labels,!k.show){k.vis&&(k.el.style.display="none",k.vis=!1);continue}let z=ra(ne(k.j.lon),P(k.j.lon,k.j.lat)+.05,Rt(k.j.lat));k.sx=z.x,k.sy=z.y,k.ok=z.ok,C.push({r:k,pri:1.5})}let L=_.sel&&_.sel.startsWith("river-")?_.sel.slice(6):null;for(let k of rd){if(!(I.rivers&&I.rnames&&I.labels)||k.minor&&!_.enabled.riv&&k.k!==L){k.vis&&(k.el.style.display="none",k.vis=!1);continue}let z=ra(ne(k.lon),P(k.lon,k.lat)+.02,Rt(k.lat));k.sx=z.x,k.sy=z.y,k.ok=z.ok&&z.x>-60&&z.x<Ke+60&&z.y>-30&&z.y<Xe+30,C.push({r:k,pri:k.k===L?.3:Tt.has(k.k)?1.8:k.minor?2.9:2.6})}for(let k of sd){if(!(_.enabled.mtn&&I.labels)){k.vis&&(k.el.style.display="none",k.vis=!1);continue}let z=ra(ne(k.lon),P(k.lon,k.lat)+.05,Rt(k.lat));k.sx=z.x,k.sy=z.y,k.ok=z.ok&&z.x>-60&&z.x<Ke+60&&z.y>-30&&z.y<Xe+30,C.push({r:k,pri:_.sel==="range-"+k.id?.3:2.2})}for(let k of od){if(!(I.labels&&I.states)){k.vis&&(k.el.style.display="none",k.vis=!1);continue}let[z,rt]=k.r.lp,Ht=ra(ne(z),P(z,rt)+.02,Rt(rt));k.sx=Ht.x,k.sy=Ht.y,k.ok=Ht.ok&&Ht.x>-60&&Ht.x<Ke+60&&Ht.y>-20&&Ht.y<Xe+20,C.push({r:k,pri:k.r.id===_.region?.5:k.r.area>8?1.9:2.8}),k.el.classList.toggle("on",k.r.id===_.region)}nd();for(let k of en)k.vis&&c.push({x:k.sx-5,y:k.sy-5,w:10,h:10});C.sort((k,z)=>k.pri-z.pri);for(let k of C){if(k.r){let lt=k.r;if(!lt.ok){lt.el.style.display="none",lt.vis=!1;continue}lt.vis||(lt.el.style.display="",lt.vis=!0),lt.w||(lt.w=lt.el.offsetWidth,lt.h=lt.el.offsetHeight);let Ct=null;for(let ce of lt.r?[0,-20,20,-38,38]:[0]){let Me={x:lt.sx-lt.w/2,y:lt.sy-lt.h/2+ce,w:lt.w,h:lt.h};if(!w(Me)){Ct=Me;break}}if(!Ct){lt.el.style.display="none",lt.vis=!1;continue}c.push(Ct),ao(lt,lt.el,Ct.x,Ct.y);continue}let z=k.p,rt=z.label;z.lv||(rt.style.display="",z.lv=!0),z.w||(z.w=rt.offsetWidth,z.h=rt.offsetHeight);let Ht=z.side==="L"?["L","R"]:["R","L"],qt=null;for(let lt of Ht){let Ct={x:lt==="R"?z.sx+7:z.sx-z.w-7,y:z.sy-z.h/2,w:z.w,h:z.h};if(!w(Ct)){qt=Ct;break}}if(!qt){if(k.pri>=0){qa(z);continue}qt={x:Ht[0]==="R"?z.sx+7:z.sx-z.w-7,y:z.sy-z.h/2,w:z.w,h:z.h}}z.side=qt.x<z.sx?"L":"R",c.push({x:qt.x-2,y:qt.y-1,w:qt.w+4,h:qt.h+2}),c.push({x:z.sx-6,y:z.sy-6,w:12,h:12}),ao(z,rt,qt.x,qt.y),Xh(z,k.pri<0||z===_.hover)}let U=_.hover;U&&U.vis&&U.visible&&(U.lv||(U.label.style.display="",U.lv=!0,U.w||(U.w=U.label.offsetWidth,U.h=U.label.offsetHeight),ao(U,U.label,U.side==="L"?U.sx-U.w-7:U.sx+7,U.sy-U.h/2)),Xh(U,!0))}function Xh(c,w){c.on!==w&&(c.on=w,c.label.classList.toggle("on",w))}function ao(c,w,R,C){let L=`translate3d(${Math.round(R)}px,${Math.round(C)}px,0)`;c.t!==L&&(w.style.transform=L,c.t=L)}function qa(c){c.lv!==!1&&(c.label.style.display="none",c.lv=!1)}let ud=c=>c<.5?4*c*c*c:1-Math.pow(-2*c+2,3)/2;function jh(c){requestAnimationFrame(jh);let w=!1,R=Math.min(.05,Math.max(.001,(c-zh)/1e3));if(zh=c,ld(R)&&(w=!0),_n){let U=Math.min(1,(c-_n.t0)/_n.dur),k=ud(U);Yt.target.lerpVectors(_n.st,_n.end.t,k),ht.position.lerpVectors(_n.sp,_n.end.p,k),U>=1&&(_n=null),w=!0}Yt.update()&&(w=!0);let C=_.sel&&Ai[_.sel],L=!!C&&!e&&c-yt<2600;if((L||J)&&(F=!0),J=L,!(!F&&!w)){if(F=!1,cd(),ed(),C&&C.visible){Gn.visible=!0,Gn.position.set(C.pos.x,C.pos.y+.012,C.pos.z);let U=L?1+.25*Math.sin((c-yt)/260):1;Gn.scale.setScalar(C.s*1.6*U*(C.mt?1.6:1)),Gn.material.color.set(ve[C.active[0]].color)}else Gn.visible=!1;H++,de.render(pt,ht)}}let Yh=Object.fromEntries(o.map(c=>[c,c==="riv"?new Set(vr.flatMap(w=>[w.main,...T(w)]).filter(Boolean)).size:x.filter(w=>w.f[c]).length])),qh=i("#chips"),ro=[...document.querySelectorAll(".mi")];for(let c of ro){let w=r.find(R=>R.id===c.dataset.s);c.querySelector(".dd").innerHTML=`<button type="button" role="menuitem" class="ddi all" data-show="${w.id}">All of ${t(w.n)}</button>`+w.layers.map(R=>`<button type="button" role="menuitem" class="ddi" data-show="${R}" style="--c:${ve[R].color}">${O(R)}<span>${t(ve[R].name)}</span><b>${Yh[R]}</b></button>`).join(""),c.querySelector(".mb").addEventListener("click",R=>{R.stopPropagation();let C=c.classList.contains("open");if(Rr(),!C){c.classList.add("open"),c.querySelector(".mb").setAttribute("aria-expanded","true"),c.querySelector(".dd").hidden=!1;let L=c.querySelector(".ddi");L&&L.focus()}}),c.querySelector(".dd").addEventListener("click",R=>{let C=R.target.closest("[data-show]");C&&($h(C.dataset.show),Rr())})}function Rr(){for(let c of ro)c.classList.remove("open"),c.querySelector(".mb").setAttribute("aria-expanded","false"),c.querySelector(".dd").hidden=!0}addEventListener("click",c=>{c.target.closest(".mi")||Rr()}),addEventListener("keydown",c=>{c.key==="Escape"&&Rr()});function $h(c){let w=r.find(L=>L.id===c),R=w?w.layers:[c];for(let L of o)_.enabled[L]=R.includes(L);_.sec=(w||r.find(L=>L.layers.includes(c))).id,_.sel&&!d(_.sel)&&Ai[_.sel]&&!Ai[_.sel].active.length&&(_.sel=null),_.sel&&d(_.sel)&&!_.enabled[_.sel.startsWith("river-")?"riv":"mtn"]&&(_.sel=null),en.forEach(di),Ne(),Ci(),Xn(),Q();let C=x.filter(L=>R.some(U=>L.f[U]));if(!_.region&&C.length){let L=C.map(k=>k.lon),U=C.map(k=>k.lat);c==="riv"?wr():nc(Math.min(...L),Math.min(...U),Math.max(...L),Math.max(...U))}}function Ci(){for(let C of ro)C.classList.toggle("cur",_.sec===C.dataset.s);let c=r.find(C=>C.id===_.sec),w=!o.some(C=>_.enabled[C]),R=_.region&&nt[_.region];i("#showing").textContent=w?R?`Everything in ${R.n}. Pick a menu to show one layer.`:"Pick a menu to show places, or click a state.":(R?R.n+" \xB7 ":"")+(c?c.n+":":"Custom view:"),qh.innerHTML=w?"":(c?c.layers:o).map(C=>`<button type="button" class="chip" data-c="${C}" aria-pressed="${_.enabled[C]}" style="--c:${ve[C].color}">${O(C)}<span>${t(ve[C].name)}</span><b>${Yh[C]}</b></button>`).join(""),i("#allcats").hidden=w&&!_.region,document.body.classList.toggle("show-all",w)}qh.addEventListener("click",c=>{let w=c.target.closest(".chip");if(!w)return;let R=w.dataset.c;_.enabled[R]=!_.enabled[R],w.setAttribute("aria-pressed",String(_.enabled[R])),en.forEach(di),Ne(),Xn(),Q()});function Jh(){for(let c of o)_.enabled[c]=!1;_.sec=null,en.forEach(di),Ne(),Ci(),Xn(),Q()}function Zh(){for(let c of o)_.enabled[c]=!1;_.sec=null,_.sel=null,_.region=null,_.q="",i("#q").value="";try{history.replaceState(null,"",location.pathname+location.search)}catch{}en.forEach(di),Ne(),Ci(),Xn(),Q(),wr()}i("#allcats").addEventListener("click",Zh),i("#brand").addEventListener("click",Zh);function Qh(){en.forEach(di),Xn()}Ci();let tc=i("#exag"),dd=i("#exagout");tc.addEventListener("input",()=>{I.exag=+tc.value,dd.textContent=`\xD7${I.exag}`,X(),en.forEach(c=>c.pos.setY(P(c.pl.lon,c.pl.lat))),Q()});for(let c of["labels","rivers","rnames","borders","states","regions"]){let w=i("#o-"+c);w.checked=I[c],w.addEventListener("change",()=>{I[c]=w.checked,c!=="labels"&&c!=="rnames"&&Ne(),Q()})}i("#reset").addEventListener("click",Qs),i("#spin").addEventListener("click",c=>{Yt.autoRotate=!Yt.autoRotate,Q(),c.currentTarget.setAttribute("aria-pressed",String(Yt.autoRotate))}),i("#optbtn").addEventListener("click",c=>{let w=document.body.classList.toggle("opts-open");c.currentTarget.setAttribute("aria-expanded",String(w)),fi()});let wn=i("#pbody");function fd(c,w){let C=Math.PI/180,L=(w.lat-c.lat)*C,U=(w.lon-c.lon)*C,k=Math.sin(L/2)**2+Math.cos(c.lat*C)*Math.cos(w.lat*C)*Math.sin(U/2)**2;return 2*6371*Math.asin(Math.sqrt(k))}function pd(c){if(!_.q)return!0;let w=(c.n+" "+c.loc+" "+(c.jp||"")+" "+Object.values(c.f).join(" ")+" "+Object.values(c.u||{}).flat().join(" ")+" "+(c.r||[]).map(R=>Object.values(h[R]).join(" ")).join(" ")).toLowerCase();return _.q.split(/\s+/).every(R=>w.includes(R))}function md(c,w,R){let C=w.filter(U=>U.f[c]);if(c==="mjp"?C.sort((U,k)=>A.indexOf(U.jp)-A.indexOf(k.jp)):C.sort((U,k)=>U.p-k.p||U.n.localeCompare(k.n)),!C.length)return null;let L=U=>c==="mjp"?U.jp:R?U.loc.split(",")[0]:U.loc;return{n:C.length,html:`<section class="grp" style="--c:${ve[c].color}"><h3>${O(c)}${t(ve[c].long)}<small>${C.length}</small></h3><p class="era">${t(ve[c].era)}</p><ul>`+C.map(U=>`<li><button type="button" data-id="${U.id}"><span class="nm">${t(U.n)}</span><span class="ar">${t(L(U))}</span></button></li>`).join("")+"</ul></section>"}}let ec=c=>h[c]?`<button type="button" class="lnk" data-id="river-${c}">${t(h[c].now)}</button>`:"";function gd(){let c=_.q,w=vr.filter(C=>!c||[C.n,...[C.main,...T(C)].filter(Boolean).map(L=>Object.values(h[L]||{}).join(" "))].join(" ").toLowerCase().includes(c));if(!w.length)return"";let R=(C,L)=>L.length?`<p class="rsl"><b>${C}</b> ${L.map(ec).join(", ")}</p>`:"";return`<section class="grp" style="--c:${ve.riv.color}"><h3>${O("riv")}${t(ve.riv.long)}<small>${w.length}</small></h3><p class="era">${t(ve.riv.era)}</p>`+w.map(C=>`<div class="rsys">${C.main?`<button type="button" class="rsh" data-id="river-${C.main}">${t(C.n)}</button>`:`<p class="rsh0">${t(C.n)}</p>`}${R("Headstreams:",C.head||[])}${R("Left bank:",C.left)}${R("Right bank:",C.right)}${R("Distributaries:",C.dist)}${R("",C.others||[])}</div>`).join("")+"</section>"}function yd(){let c=Hn.filter(([,w,R])=>!_.q||(w+" "+R).toLowerCase().includes(_.q));return c.length?`<section class="grp" style="--c:#8a5a2b"><h3><svg class="ic" viewBox="0 0 14 14" aria-hidden="true" style="fill:#8a5a2b">${S.peak}</svg>Mountain ranges<small>${c.length}</small></h3><ul>`+c.map(([w,R,C])=>`<li><button type="button" data-id="range-${w}"><span class="nm">${t(R)}</span><span class="ar">${t(C.split(";")[0])}</span></button></li>`).join("")+"</ul></section>":""}function _d(c,w){let R="",C=0,L=o.some(U=>_.enabled[U]);for(let U of l){if(L&&!_.enabled[U])continue;let k=c.filter(z=>z.f[U]);U==="mjp"?k.sort((z,rt)=>A.indexOf(z.jp)-A.indexOf(rt.jp)):k.sort((z,rt)=>z.p-rt.p||z.n.localeCompare(rt.n)),k.length&&(C+=k.length,R+=`<section class="grp" style="--c:${ve[U].color}"><h3>${O(U)}${t(ve[U].long)}<small>${k.length}</small></h3><p class="era">${t(ve[U].era)}</p><ul>`+k.map(z=>`<li><button type="button" data-id="${z.id}"><span class="nm">${t(z.n)}</span><span class="ar">${t(U==="mjp"?z.jp:w?z.loc.split(",")[0]:z.loc)}</span></button></li>`).join("")+"</ul></section>")}return{html:R,total:C}}let vd=c=>x.filter(w=>te[w.id]===c).length,xd=()=>{let c=w=>at.filter(R=>w==="other"?!["IND","PAK"].includes(R.c):R.c===w).sort((R,C)=>R.n.localeCompare(C.n)).map(R=>`<option value="${R.id}">${t(R.n)} (${vd(R.id)})</option>`).join("");return`<label class="bystate"><span>Browse by state</span><select id="regsel"><option value="">Choose a state, province or country\u2026</option><optgroup label="India: states and union territories">${c("IND")}</optgroup><optgroup label="Pakistan: provinces">${c("PAK")}</optgroup><optgroup label="Neighbouring countries">${c("other")}</optgroup></select></label>`};function Xn(){if(i("#q").closest(".search").hidden=!!(_.sel||_.region),_.sel&&d(_.sel))return bd(_.sel);if(_.sel)return Sd(Ai[_.sel].pl);if(_.region)return Md(nt[_.region]);let c="",w=0,R=x.filter(pd),C=o.some(L=>_.enabled[L]);for(let L of r){let U="";for(let k of L.layers){if(!_.enabled[k]&&!(_.q&&!C))continue;if(k==="riv"){let rt=gd();rt&&(U+=rt,w++);continue}let z=md(k,R,!1);if(z&&(U+=z.html,w+=z.n),k==="mtn"){let rt=yd();rt&&(U+=rt,w++)}}U&&(c+=`<h2 class="sec">${t(L.n)}</h2>`+U)}w||(c=`<p class="empty">${_.q?"No sites match \u201C"+t(_.q)+"\u201D.":C?"All layers are switched off. Turn a layer on above to list its sites.":"The map is empty. Pick Ancient History, Geography or Environment from the menu, click a state on the map, or search for a place."}</p>`),wn.innerHTML=(_.q?"":xd())+c+wd+Ed,i("#ptitle").textContent=_.q?"Search results":_.sec?r.find(L=>L.id===_.sec).n:C?"On the map":"Start here"}let so='<svg class="ic" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 4c2-1.6 4-1.6 6 0s4 1.6 6 0M1 8c2-1.6 4-1.6 6 0s4 1.6 6 0M1 12c2-1.6 4-1.6 6 0s4 1.6 6 0" fill="none" stroke="#3d84bd" stroke-width="1.6" stroke-linecap="round"/></svg>';function oo(c){let w=h[c],R=w.rv?`<em>${t(w.rv)}</em><span>Rigvedic name</span>`:w.anc?`<em class="anc">${t(w.anc.split(" \xB7 ")[0])}</em><span>ancient name \xB7 not in the Rigveda</span>`:'<span class="nr">Not named in the Rigveda</span>';return`<div class="rvrow"><div class="rvn"><b>${t(w.now)}</b><span>present name</span></div><div class="rvv">${R}</div>${w.note?`<p>${t(w.note)}</p>`:""}</div>`}function bd(c){let w=c.slice(6);if(c.startsWith("river-")){let R=h[w],C=vr.find(z=>z.main===w||T(z).includes(w)),L=C?C.main===w?"Main river":(C.head||[]).includes(w)?"Headstream":C.left.includes(w)?"Left-bank tributary":C.right.includes(w)?"Right-bank tributary":C.dist.includes(w)?"Distributary":"River":"River",U=x.filter(z=>(z.r||[]).includes(w)),k=(z,rt)=>rt.length?`<p class="rsl"><b>${z}</b> ${rt.map(ec).join(", ")}</p>`:"";i("#ptitle").textContent="River",wn.innerHTML=`<button type="button" class="back" id="back">\u2190 Back to the list</button>
          <h2>${t(R.now)}</h2>
          <p class="loc">${t(L)}${C&&C.main&&C.main!==w?` \xB7 ${t(C.n)}`:C&&C.main===w?` \xB7 ${t(C.n)}`:""}</p>
          <section class="rivers"><h4>${so}Names</h4>${oo(w)}${R.anc?`<p class="rvanc">Other names: ${t(R.anc)}</p>`:""}${R.aka?`<p class="rvanc">Also called: ${t(R.aka)}</p>`:""}</section>
          ${R.o||R.m?`<dl class="rfacts">${R.o?`<dt>Rises</dt><dd>${t(R.o)}</dd>`:""}${R.m?`<dt>Ends</dt><dd>${t(R.m)}</dd>`:""}</dl>`:""}
          ${C&&C.main===w?`<section class="facet" style="--c:${ve.riv.color}"><h4>${O("riv")}${t(C.n)}</h4>${k("Headstreams:",C.head||[])}${k("Left-bank tributaries:",C.left)}${k("Right-bank tributaries:",C.right)}${k("Distributaries:",C.dist)}${C.note?`<p>${t(C.note)}</p>`:""}</section>`:C&&C.main?`<p class="inreg">Part of the <button type="button" class="lnk" data-id="river-${C.main}">${t(C.n)}</button></p>`:""}
          ${U.length?`<h5>Sites on this river</h5><ul class="near">${U.map(z=>`<li><button type="button" data-id="${z.id}">${s.filter(rt=>z.f[rt]).map(O).join("")}<span class="nm">${t(z.n)}</span><span class="ar">${t(z.loc.split(",")[0])}</span></button></li>`).join("")}</ul>`:""}
          <p class="note">River courses for smaller tributaries are drawn approximately.</p>`}else{let R=Hn.find(z=>z[0]===w),C=z=>x.filter(rt=>rt.f[z]&&R[3].some(([Ht,qt])=>(Ht-rt.lon)**2+(qt-rt.lat)**2<.8)),L=C("mtn"),U=C("pas"),k=z=>`<li><button type="button" data-id="${z.id}">${s.filter(rt=>z.f[rt]).map(O).join("")}<span class="nm">${t(z.n)}</span><span class="ar">${t((z.f.mtn||z.f.pas||"").split(".")[0])}</span></button></li>`;i("#ptitle").textContent="Mountain range",wn.innerHTML=`<button type="button" class="back" id="back">\u2190 Back to the list</button>
          <h2>${t(R[1])}</h2><p class="loc">Mountain range</p>
          <section class="facet" style="--c:#8a5a2b"><p>${t(R[2])}</p></section>
          ${L.length?`<h5>Peaks on or near it</h5><ul class="near">${L.map(k).join("")}</ul>`:""}
          ${U.length?`<h5>Passes on or near it</h5><ul class="near">${U.map(k).join("")}</ul>`:""}
          <p class="note">Ridgelines are drawn approximately.</p>`}i("#back").addEventListener("click",()=>vn(null)),wn.scrollTop=0}function Md(c){let w=x.filter(lt=>te[lt.id]===c.id),R=c.k==="Country"?"Country":c.k.startsWith("Province")||c.k.startsWith("Federal")?"Province":"State";i("#ptitle").textContent=R+" details";let C=l.map(lt=>[lt,w.filter(Ct=>Ct.f[lt]).length]).filter(([,lt])=>lt),L=Vs.filter(lt=>Lt(c.rings,lt.lon,lt.lat)).map(lt=>lt.n);for(let lt of w)lt.f.mjp&&!L.includes(lt.jp)&&L.push(lt.jp);L.sort((lt,Ct)=>A.indexOf(lt)-A.indexOf(Ct));let U=[...new Set([...Vt(c),...w.flatMap(lt=>lt.r||[])])].sort((lt,Ct)=>(h[lt].rv?0:1)-(h[Ct].rv?0:1)),k=w.filter(lt=>lt.u),z=_d(w,!0),rt=l.filter(lt=>_.enabled[lt]&&w.some(Ct=>Ct.f[lt])),Ht=o.some(lt=>_.enabled[lt])?rt.length?rt.map(lt=>ve[lt].name.toLowerCase()).join(", "):"the picked layers":"";wn.innerHTML=`<button type="button" class="back" id="back">\u2190 Back to all of India</button>
        <h2>${t(c.n)}</h2>
        <p class="loc">${t(c.k)}${c.cap?` \xB7 Capital today: ${t(c.cap)}`:""}</p>
        ${C.length?`<div class="rstats">${C.map(([lt,Ct])=>`<button type="button" data-layer="${lt}" aria-pressed="${!!_.enabled[lt]}" style="--c:${ve[lt].color}">${O(lt)}<b>${Ct}</b> ${lt==="mjp"?`Mahajanapada capital${Ct>1?"s":""}`:t(Ct===1&&a[lt]?a[lt]:ve[lt].name)}</button>`).join("")}</div>${Ht?`<p class="rhint">Showing only ${t(Ht)} in ${t(c.n)}. <button type="button" class="lnk" id="regall">Show everything in ${t(c.n)}</button></p>${z.html}`:'<p class="rhint">Tap a count to list and show only those places.</p>'}`:`<p class="empty">None of the sites on this map lie in ${t(c.n)}.</p>`}
        ${L.length?`<section class="facet" style="--c:${ve.mjp.color}"><h4>${O("mjp")}Mahajanapadas here</h4><ul class="jpl">${L.map(lt=>{let Ct=x.filter(ce=>ce.jp===lt&&ce.f.mjp);return`<li><b>${t(lt)}</b> \u2014 capital${Ct.length>1?"s":""} ${Ct.map(ce=>`<button type="button" class="lnk" data-id="${ce.id}">${t(ce.n)}</button>`).join(", ")}</li>`}).join("")}</ul></section>`:""}
        ${k.length?`<section class="facet kfs" style="--c:var(--accent)"><h4>Key finds from sites here</h4><ul class="kf">${k.map(lt=>`<li><button type="button" data-id="${lt.id}"><b>${t(lt.n)}</b><span>${t(Object.values(lt.u).flat().slice(0,3).join(" \xB7 "))}</span></button></li>`).join("")}</ul></section>`:""}
        ${U.length?`<section class="rivers"><h4>${so}Rivers in ${t(c.n)}</h4>${U.map(oo).join("")}</section>`:""}
        ${z.total&&!Ht?`<h5>All sites in ${t(c.n)}</h5>${z.html}`:""}`,i("#back").addEventListener("click",()=>jn(null));for(let lt of wn.querySelectorAll("[data-layer]"))lt.addEventListener("click",()=>{let Ct=lt.dataset.layer;_.enabled[Ct]&&o.filter(ce=>_.enabled[ce]).length===1?Jh():$h(Ct)});let qt=i("#regall");qt&&qt.addEventListener("click",Jh),wn.scrollTop=0}function Sd(c){let w=x.filter(L=>L!==c).map(L=>({o:L,d:fd(c,L)})).sort((L,U)=>L.d-U.d).slice(0,4);i("#ptitle").textContent="Site details";let R=nt[te[c.id]];wn.innerHTML=`<button type="button" class="back" id="back">\u2190 ${_.region?t(nt[_.region].n):"All sites"}</button>
        <h2>${t(c.n)}</h2>
        <p class="loc">${t(c.loc)} \xB7 ${c.lat.toFixed(2)}\xB0 N, ${c.lon.toFixed(2)}\xB0 E</p>
        ${R&&!_.region?`<p class="inreg">In <button type="button" class="lnk" id="toreg">${t(R.n)}</button>: see all its sites</p>`:""}
        ${s.filter(L=>c.f[L]).map(L=>`<section class="facet" style="--c:${ve[L].color}"><h4>${O(L)}${L==="mjp"?"Capital of "+t(c.jp):t(n[L]||ve[L].name+" site")}</h4><p>${t(c.f[L])}</p>${c.u&&c.u[L]?`<h6>Unique finds</h6><ul class="uf">${c.u[L].map(U=>`<li>${t(U)}</li>`).join("")}</ul>`:""}</section>`).join("")}
        ${c.r?`<section class="rivers"><h4>${so}${c.r.length>1?"Rivers nearby":"River nearby"}</h4>${c.r.map(oo).join("")}</section>`:""}
        <h5>Nearby</h5><ul class="near">${w.map(({o:L,d:U})=>`<li><button type="button" data-id="${L.id}">${s.filter(k=>L.f[k]).map(O).join("")}<span class="nm">${t(L.n)}</span><span class="ar">${Math.round(U)} km</span></button></li>`).join("")}</ul>`,i("#back").addEventListener("click",()=>vn(null));let C=i("#toreg");C&&C.addEventListener("click",()=>jn(R.id,!0)),wn.scrollTop=0}let wd=`<details class="about rvref"><summary>Rivers: present and Rigvedic names</summary><table><thead><tr><th>Present name</th><th>Rigvedic name</th></tr></thead><tbody>${Object.values(h).filter(c=>c.rv).map(c=>`<tr><td>${t(c.now)}</td><td><em>${t(c.rv)}</em></td></tr>`).join("")}</tbody></table><p>Rivers not named in the Rigveda show their ancient name on the map instead, for example Narmada (Reva) and Son (Shona).</p></details>`,Ed=`<details class="about"><summary>About this map</summary>
      <p>Pins show the sites; colours and shapes mark the period or tradition. A pin with several heads belongs to more than one layer. Mahajanapada outlines are indicative only, and a few prehistoric sites are placed at the nearest known village.</p>
      <p>Terrain: ETOPO1 at 10\u2032 (NOAA, via Fatiando a Terra), vertically exaggerated. Boundaries: Natural Earth (India\u2019s official view) \u2014 all of J&amp;K and Ladakh shown within India. Rivers: Natural Earth; the Ghaggar\u2013Hakra palaeochannel is drawn approximately.</p></details>`;wn.addEventListener("click",c=>{let w=c.target.closest("button[data-id]");w&&vn(w.dataset.id,!0)}),wn.addEventListener("change",c=>{c.target.id==="regsel"&&c.target.value&&jn(c.target.value,!0)}),i("#q").addEventListener("input",c=>{_.q=c.target.value.trim().toLowerCase(),Xn()}),i("#sheetbtn").addEventListener("click",()=>{let c=document.body.classList.toggle("sheet-open");i("#sheetbtn").setAttribute("aria-expanded",String(c)),fi()});function vn(c,w){if(d(c))return Rd(c,w);let R=d(_.sel);if(_.sel=c,R&&Ne(),c&&_.region&&te[c]!==_.region&&(_.region=null,Ne(),Ci()),c){let C=Ai[c];Qh(),w&&qs(C.pos.clone(),Math.min(ht.position.distanceTo(Yt.target),11)),yt=performance.now();try{history.replaceState(null,"","#"+c)}catch{}innerWidth<900&&!document.body.classList.contains("sheet-open")&&(document.body.classList.add("sheet-open"),i("#sheetbtn").setAttribute("aria-expanded","true"),fi())}else{en.forEach(di);try{history.replaceState(null,"",_.region?"#region-"+_.region:location.pathname+location.search)}catch{}}Xn(),Q()}function Td(c,w){let R=innerWidth>=900,C=innerHeight,L=(R?innerWidth-(K.offsetWidth+24):innerWidth)-32,U=R?C-(cn.offsetTop+cn.offsetHeight+8)-32:C-(cn.offsetTop+cn.offsetHeight)-C*.54-16,k=Math.cos(Yt.getPolarAngle()),z=Math.max(w*(.35+.65*k)*C/(.63*Math.max(120,U)),c*C/(.63*Math.max(120,L)));return Math.min(60,Math.max(Yt.minDistance+.5,z*1.08))}function nc(c,w,R,C){let L=(c+R)/2,U=(w+C)/2,k=Math.max((R-c)*Ot,C-w);qs(new N(ne(L),Math.max(0,P(L,U)),Rt(U)),Math.min(60,Math.max(6,k*2.3)))}function Ad(c){return c.startsWith("river-")?It[c.slice(6)]||[]:[(Hn.find(w=>w[0]===c.slice(6))||[])[3]||[]]}function Rd(c,w){_.sel=c,_.region=null;let R=c.startsWith("river-")?"riv":"mtn";c.startsWith("range-")&&!_.enabled.mtn&&(_.enabled.mtn=!0,Ci(),en.forEach(di)),Ne();let C=Ad(c).flat();w&&C.length&&nc(Math.min(...C.map(L=>L[0])),Math.min(...C.map(L=>L[1])),Math.max(...C.map(L=>L[0])),Math.max(...C.map(L=>L[1])));try{history.replaceState(null,"","#"+c)}catch{}innerWidth<900&&!document.body.classList.contains("sheet-open")&&(document.body.classList.add("sheet-open"),i("#sheetbtn").setAttribute("aria-expanded","true"),fi()),Xn(),Q()}function jn(c,w){if(_.region=c,_.sel=null,en.forEach(di),Ne(),Ci(),c){let R=nt[c],C=R.bb;innerWidth<900&&!document.body.classList.contains("sheet-open")&&(document.body.classList.add("sheet-open"),i("#sheetbtn").setAttribute("aria-expanded","true"),fi());let L=(C[0]+C[2])/2,U=(C[1]+C[3])/2;qs(new N(ne(L),Math.max(0,P(L,U)),Rt(U)),Td((C[2]-C[0])*Ot,C[3]-C[1]));try{history.replaceState(null,"","#region-"+c)}catch{}}else{wr();try{history.replaceState(null,"",location.pathname+location.search)}catch{}}Xn(),Q()}addEventListener("keydown",c=>{c.key==="Escape"&&(_.sel?vn(null):_.region&&jn(null))}),addEventListener("hashchange",()=>{let c=location.hash.slice(1);(Ai[c]||d(c))&&c!==_.sel?vn(c,!0):c.startsWith("region-")&&nt[c.slice(7)]&&c.slice(7)!==_.region&&jn(c.slice(7),!0)}),Qh();let pi=location.hash.slice(1);Ai[pi]||d(pi)&&(It[pi.slice(6)]||Hn.some(c=>"range-"+c[0]===pi))?vn(pi,!0):pi.startsWith("region-")&&nt[pi.slice(7)]&&jn(pi.slice(7),!0),i("#loader").classList.add("done"),requestAnimationFrame(jh),window.__map={camera:ht,controls:Yt,select:vn,selectRegion:jn,regionAt:_t,groundAt:eo,placeRegion:te,pins:en,opt:I,renderer:de,lineAt:io,LINES:aa,state:_,RV_LINES:It}},i=q=>document.querySelector(q),t=q=>String(q).replace(/[&<>"']/g,Nt=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Nt]),e=matchMedia("(prefers-reduced-motion: reduce)").matches;Object.assign(ve,{mtn:{name:"Mountains",long:"Mountain peaks and ranges",color:"#495057",era:"Peaks range by range (Karakoram, Himalaya, North-East, Aravalli, Vindhya, Satpura, Western and Eastern Ghats, islands) with heights; ranges are drawn as brown ridgelines",shape:"peak"},pas:{name:"Passes",long:"Mountain passes and gaps",color:"#c92a2a",era:"Through the Himalaya, the north-west frontier and the Western Ghats",shape:"ring"},riv:{name:"Rivers & tributaries",long:"Rivers, tributaries and distributaries",color:"#1c7ed6",era:"Each river system with its left- and right-bank tributaries and distributaries",shape:"wave"},ntp:{name:"National parks",long:"National parks",color:"#5c940d",era:"India\u2019s national parks, state by state (locations approximate)",shape:"tree"},tgr:{name:"Tiger reserves",long:"Tiger reserves",color:"#f76707",era:"All 58 tiger reserves under Project Tiger (NTCA list, October 2026)",shape:"sphere"},wet:{name:"Wetlands",long:"Other important wetlands",color:"#0ca678",era:"Salt marshes, mangroves and lagoons; Ramsar sites are a separate layer",shape:"pill"},ram:{name:"Ramsar sites",long:"Ramsar sites",color:"#1971c2",era:"All 103 Wetlands of International Importance in India (as of 15 October 2026)",shape:"drop"},wls:{name:"Wildlife sanctuaries",long:"Wildlife sanctuaries",color:"#8d5b2e",era:"A selection of well-known sanctuaries",shape:"penta"},lak:{name:"Lakes",long:"Lakes",color:"#4dabf7",era:"Natural lakes, lagoons and major reservoirs",shape:"disc"}});let n={mtn:"Mountain peak",pas:"Mountain pass",ntp:"National park",tgr:"Tiger reserve",wet:"Wetland",ram:"Ramsar site",wls:"Wildlife sanctuary",lak:"Lake"},a={mtn:"Mountain",pas:"Pass",ntp:"National park",tgr:"Tiger reserve",wet:"Wetland",ram:"Ramsar site",wls:"Wildlife sanctuary",lak:"Lake"},r=[{id:"his",n:"Ancient History",layers:["har","jai","pal","mes","neo","bud","mjp"]},{id:"geo",n:"Geography",layers:["mtn","pas","riv"]},{id:"env",n:"Environment",layers:["ntp","tgr","wet","ram","wls","lak"]}],s=["mjp","bud","jai","har","neo","mes","pal","tgr","ntp","wls","ram","wet","lak","mtn","pas"],o=["pal","mes","neo","har","mjp","bud","jai","mtn","pas","riv","ntp","tgr","wls","wet","ram","lak"],l=o,h={};for(let q in Rh)h[q]={...Rh[q],...Ws[q]||{}};for(let q in Ws)h[q]||(h[q]={...Ws[q]});let u=[...Xu,...Ch],f=q=>q.toLowerCase().replace(/[^a-z]/g,""),p=q=>q[Math.floor(q.length/2)],m=[...ju,...Ch.map(q=>[f(q.n),q.n,...p(q.c),"minor"]),["tista","Tista",88.55,26.6,"minor"],["luhit","Luhit",96.2,27.9,"minor"],["tel","Tel",83.3,20.3,"minor"],["wainganga","Wainganga",79.9,21.3,"minor"],["indravati","Indravati",81.5,19.2,"minor"],["bhima","Bhima",75.9,17.7,"minor"],["kolidam","Kolidam",79.4,11.2,"minor"],["mahi","Mahi",73.6,22.9,"minor"],["brahmani","Brahmani",85.3,21.3,"minor"],["penner","Penner",79.2,14.6,"minor"],["palar","Palar",79.3,12.6,"minor"],["banas","Banas",75,25.6,"minor"],["sankh","Sankh",84.3,22.7,"minor"],["helmand","Helmand",64.3,31.5,"minor"],["chindwin","Chindwin",94.9,23.5,"minor"],["irrawaddy","Ayeyarwady",95.8,21,"minor"]],y=new Map;for(let q of[...Wu,...Ju,...Zu]){let Nt=y.get(q.id);Nt?(Object.assign(Nt.f,q.f),Nt.p=Math.min(Nt.p,q.p)):y.set(q.id,{...q,f:{...q.f}})}let x=[...y.values()],g=new Set(["H I M A L A Y A","Hindu Kush","Karakoram","Vindhya Range","Satpura Range","Aravalli","Western Ghats","Eastern Ghats"]),d=q=>/^(river|range)-/.test(q||""),T=q=>[...q.head||[],...q.left,...q.right,...q.dist,...q.others||[]],A=["Anga","Magadha","Kashi","Kosala","Vajji","Malla","Chedi","Vatsa","Kuru","Panchala","Matsya","Surasena","Assaka","Avanti","Gandhara","Kamboja"],S={brick:'<rect x="1.5" y="4" width="11" height="6.5" rx="1"/>',tetra:'<path d="M7 2.2 13 12H1z"/>',cone:'<path d="M7 1 9.7 13H4.3z"/>',capsule:'<rect x="4" y="1.2" width="6" height="11.6" rx="3"/>',dome:'<path d="M2.6 10.2a4.4 4.4 0 0 1 8.8 0z"/><rect x="1.4" y="10.2" width="11.2" height="2.3" rx=".6"/><rect x="6.2" y="3.4" width="1.6" height="2.4"/>',diamond:'<path d="M7 1.2 12.4 7 7 12.8 1.6 7z"/>',hex:'<path d="M4 2h6l3 5-3 5H4L1 7z"/>',peak:'<path d="M5 3l4.6 9.5H.4zM10 5.6l3.6 6.9H6.4z"/>',ring:'<path fill-rule="evenodd" d="M7 2a5 5 0 1 1 0 10A5 5 0 0 1 7 2zm0 2.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8z"/>',wave:'<path d="M1 5.2c2-2 4-2 6 0s4 2 6 0v3.6c-2 2-4 2-6 0s-4-2-6 0z"/>',tree:'<path d="M7 1l4.6 7H9.2l3 4.5H1.8l3-4.5H2.4z"/>',sphere:'<circle cx="7" cy="7" r="5"/>',pill:'<rect x="1" y="4.5" width="12" height="5" rx="2.5"/>',drop:'<path d="M7 1.5S2.8 6.4 2.8 9a4.2 4.2 0 0 0 8.4 0C11.2 6.4 7 1.5 7 1.5z"/>',penta:'<path d="M7 1.5l5.5 4-2.1 6.5H3.6L1.5 5.5z"/>',disc:'<ellipse cx="7" cy="7" rx="6" ry="3.4"/>'},O=q=>`<svg class="ic" viewBox="0 0 14 14" aria-hidden="true" style="fill:${ve[q].color}">${S[ve[q].shape]}</svg>`,_={enabled:Object.fromEntries(o.map(q=>[q,!1])),sel:null,region:null,hover:null,q:"",sec:null},I={labels:!0,rivers:!0,rnames:!0,borders:!0,states:!0,regions:!0,exag:22},B=q=>String(q).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"").toLowerCase(),E=q=>{let Nt=h[q];return Nt.rv?`Rigvedic: ${Nt.rv}`:Nt.anc?`Ancient: ${Nt.anc.split(" \xB7 ")[0].split(",")[0].replace(/ \(.*\)$/,"")}`:""},b=i("#loadbar"),D=i("#loadtxt"),Y=0,j=q=>{Y+=q,D.textContent=`Loading terrain \xB7 ${Math.round(Y/1024)} KB`,b.style.width=Math.min(98,Y/6400)+"%"};async function tt(q){let Nt=await fetch(q);if(!Nt.ok)throw new Error(q+" "+Nt.status);let $t=Nt.body.getReader(),Z=[];for(;;){let{done:ct,value:Mt}=await $t.read();if(ct)break;Z.push(Mt),j(Mt.length)}return new Blob(Z)}let st=q=>{D.textContent=q,i("#loader").classList.add("fail")},et=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}})(),ft=q=>(window.createImageBitmap?createImageBitmap(q):Promise.reject(new Error("no ImageBitmap"))).catch(()=>new Promise((Nt,$t)=>{let Z=new Image;Z.onload=()=>Nt(Z),Z.onerror=$t,Z.src=URL.createObjectURL(q)})),$=window.__EMBED,xt="9";et?Promise.all([$?Promise.resolve($.geo):tt("geo.json?v="+xt).then(q=>q.text()).then(JSON.parse),$?ft(new Blob([Uint8Array.from(atob($.relief),q=>q.charCodeAt(0))],{type:"image/jpeg"})):tt("relief.jpg?v="+xt).then(ft),document.fonts?Promise.race([document.fonts.load('30px "Rozha One"'),new Promise(q=>setTimeout(q,2500))]).catch(()=>null):null]).then(([q,Nt])=>wt(q,Nt)).catch(q=>{st("Could not start the map. Please reload the page."),console.error(q)}):st("This browser cannot show the 3D map (WebGL 2 is switched off or not supported). Please open it in an up-to-date Chrome or Safari.")}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
