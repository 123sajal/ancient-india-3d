(()=>{var $l="170",Fi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qu=0,Dh=1,td=2;var Wc=1,ed=2,zn=3,hi=0,tn=1,pn=2,oi=0,ca=1,Uh=2,Bh=3,Oh=4,nd=5,wi=100,id=101,ad=102,rd=103,sd=104,od=200,ld=201,hd=202,cd=203,Ao=204,Ro=205,ud=206,dd=207,fd=208,pd=209,md=210,gd=211,_d=212,yd=213,vd=214,Co=0,Po=1,Io=2,pa=3,Lo=4,ko=5,No=6,Do=7,Jl=0,xd=1,bd=2,li=0,Md=1,Sd=2,wd=3,Ed=4,Td=5,Ad=6,Rd=7;var Xc=300,ma=301,ga=302,Uo=303,Bo=304,Ss=306,Oo=1e3,Ai=1001,Fo=1002,hn=1003,Cd=1004;var gr=1005;var Tn=1006,Ys=1007;var Ri=1008;var Gn=1009,Kc=1010,jc=1011,Ja=1012,Zl=1013,Ci=1014,An=1015,sr=1016,Ql=1017,th=1018,_a=1020,Yc=35902,qc=1021,$c=1022,Mn=1023,Jc=1024,Zc=1025,ua=1026,ya=1027,eh=1028,nh=1029,Qc=1030,ih=1031;var ah=1033,zr=33776,Hr=33777,Vr=33778,Gr=33779,zo=35840,Ho=35841,Vo=35842,Go=35843,Wo=36196,Xo=37492,Ko=37496,jo=37808,Yo=37809,qo=37810,$o=37811,Jo=37812,Zo=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,al=37819,rl=37820,sl=37821,Wr=36492,ol=36494,ll=36495,tu=36283,hl=36284,cl=36285,ul=36286;var Xr=2300,dl=2301,qs=2302,Fh=2400,zh=2401,Hh=2402;var Pd=3200,Id=3201;var eu=0,Ld=1,si="",Qe="srgb",Sa="srgb-linear",ws="linear",me="srgb";var Ki=7680;var Vh=519,kd=512,Nd=513,Dd=514,nu=515,Ud=516,Bd=517,Od=518,Fd=519,Gh=35044,iu=35048;var Wh="300 es",Hn=2e3,Kr=2001,Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let a=this._listeners[t];if(a!==void 0){let r=a.indexOf(e);r!==-1&&a.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Ka=Math.PI/180,Za=180/Math.PI;function wa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function rh(i,t){return(i%t+t)%t}function zd(i,t,e,n,a){return n+(i-t)*(a-n)/(e-t)}function Hd(i,t,e){return i!==t?(e-i)/(t-i):0}function ja(i,t,e){return(1-e)*i+e*t}function Vd(i,t,e,n){return ja(i,t,1-Math.exp(-e*n))}function Gd(i,t=1){return t-Math.abs(rh(i,t*2)-t)}function Wd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jd(i,t){return i+Math.random()*(t-i)}function Yd(i){return i*(.5-Math.random())}function qd(i){i!==void 0&&(Xh=i);let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $d(i){return i*Ka}function Jd(i){return i*Za}function Zd(i){return(i&i-1)===0&&i!==0}function Qd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ef(i,t,e,n,a){let r=Math.cos,s=Math.sin,o=r(e/2),l=s(e/2),h=r((t+n)/2),c=s((t+n)/2),d=r((t-n)/2),m=s((t-n)/2),p=r((n-t)/2),_=s((n-t)/2);switch(a){case"XYX":i.set(o*c,l*d,l*m,o*h);break;case"YZY":i.set(l*m,o*c,l*d,o*h);break;case"ZXZ":i.set(l*d,l*m,o*c,o*h);break;case"XZX":i.set(o*c,l*_,l*p,o*h);break;case"YXY":i.set(l*p,o*c,l*_,o*h);break;case"ZYZ":i.set(l*_,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function oa(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var au={DEG2RAD:Ka,RAD2DEG:Za,generateUUID:wa,clamp:Ee,euclideanModulo:rh,mapLinear:zd,inverseLerp:Hd,lerp:ja,damp:Vd,pingpong:Gd,smoothstep:Wd,smootherstep:Xd,randInt:Kd,randFloat:jd,randFloatSpread:Yd,seededRandom:qd,degToRad:$d,radToDeg:Jd,isPowerOfTwo:Zd,ceilPowerOfTwo:Qd,floorPowerOfTwo:tf,setQuaternionFromProperEuler:ef,normalize:Xe,denormalize:oa},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6],this.y=a[1]*e+a[4]*n+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),a=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*n-s*a+t.x,this.y=r*a+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,a,r,s,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,a,r,s,o,l,h)}set(t,e,n,a,r,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,a=e.elements,r=this.elements,s=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],m=n[2],p=n[5],_=n[8],y=a[0],g=a[3],f=a[6],E=a[1],A=a[4],M=a[7],B=a[2],x=a[5],I=a[8];return r[0]=s*y+o*E+l*B,r[3]=s*g+o*A+l*x,r[6]=s*f+o*M+l*I,r[1]=h*y+c*E+d*B,r[4]=h*g+c*A+d*x,r[7]=h*f+c*M+d*I,r[2]=m*y+p*E+_*B,r[5]=m*g+p*A+_*x,r[8]=m*f+p*M+_*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*s*c-e*o*h-n*r*c+n*o*l+a*r*h-a*s*l}invert(){let t=this.elements,e=t[0],n=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*s-o*h,m=o*l-c*r,p=h*r-s*l,_=e*d+n*m+a*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=d*y,t[1]=(a*h-c*n)*y,t[2]=(o*n-a*s)*y,t[3]=m*y,t[4]=(c*e-a*l)*y,t[5]=(a*r-o*e)*y,t[6]=p*y,t[7]=(n*l-h*e)*y,t[8]=(s*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,a,r,s,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($s.makeScale(t,e)),this}rotate(t){return this.premultiply($s.makeRotation(-t)),this}translate(t,e){return this.premultiply($s.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let a=0;a<9;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$s=new qt;function ru(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){let i=jr("canvas");return i.style.display="block",i}var Kh={};function Wa(i){i in Kh||(Kh[i]=!0,console.warn(i))}function af(i,t,e){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function rf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var se={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(i.r=Vn(i.r),i.g=Vn(i.g),i.b=Vn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(i.r=da(i.r),i.g=da(i.g),i.b=da(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?ws:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function da(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jh=[.64,.33,.3,.6,.15,.06],Yh=[.2126,.7152,.0722],qh=[.3127,.329],$h=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Sa]:{primaries:jh,whitePoint:qh,transfer:ws,toXYZ:$h,fromXYZ:Jh,luminanceCoefficients:Yh,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:jh,whitePoint:qh,transfer:me,toXYZ:$h,fromXYZ:Jh,luminanceCoefficients:Yh,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});var ji,fl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=jr("canvas")),ji.width=t.width,ji.height=t.height;let n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let a=n.getImageData(0,0,t.width,t.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=Vn(r[s]/255)*255;return n.putImageData(a,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},of=0,Yr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=wa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(Js(a[s].image)):r.push(Js(a[s]))}else r=Js(a);n.url=r}return e||(t.images[this.uuid]=n),n}};function Js(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lf=0,en=class i extends Wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,a=Ai,r=Tn,s=Ri,o=Mn,l=Gn,h=i.DEFAULT_ANISOTROPY,c=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=wa(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oo:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oo:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Xc;en.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,a=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,a){return this.x=t,this.y=e,this.z=n,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,a=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*a+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,a,r,l=t.elements,h=l[0],c=l[4],d=l[8],m=l[1],p=l[5],_=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(c-m)<.01&&Math.abs(d-y)<.01&&Math.abs(_-g)<.01){if(Math.abs(c+m)<.1&&Math.abs(d+y)<.1&&Math.abs(_+g)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(h+1)/2,M=(p+1)/2,B=(f+1)/2,x=(c+m)/4,I=(d+y)/4,U=(_+g)/4;return A>M&&A>B?A<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(A),a=x/n,r=I/n):M>B?M<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(M),n=x/a,r=U/a):B<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(B),n=I/r,a=U/r),this.set(n,a,r,e),this}let E=Math.sqrt((g-_)*(g-_)+(d-y)*(d-y)+(m-c)*(m-c));return Math.abs(E)<.001&&(E=1),this.x=(g-_)/E,this.y=(d-y)/E,this.z=(m-c)/E,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Wn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let a={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new en(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Yr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qr=class extends en{constructor(t=null,e=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends en{constructor(t=null,e=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class{constructor(t=0,e=0,n=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=a}static slerpFlat(t,e,n,a,r,s,o){let l=n[a+0],h=n[a+1],c=n[a+2],d=n[a+3],m=r[s+0],p=r[s+1],_=r[s+2],y=r[s+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=m,t[e+1]=p,t[e+2]=_,t[e+3]=y;return}if(d!==y||l!==m||h!==p||c!==_){let g=1-o,f=l*m+h*p+c*_+d*y,E=f>=0?1:-1,A=1-f*f;if(A>Number.EPSILON){let B=Math.sqrt(A),x=Math.atan2(B,f*E);g=Math.sin(g*x)/B,o=Math.sin(o*x)/B}let M=o*E;if(l=l*g+m*M,h=h*g+p*M,c=c*g+_*M,d=d*g+y*M,g===1-o){let B=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=B,h*=B,c*=B,d*=B}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,a,r,s){let o=n[a],l=n[a+1],h=n[a+2],c=n[a+3],d=r[s],m=r[s+1],p=r[s+2],_=r[s+3];return t[e]=o*_+c*d+l*p-h*m,t[e+1]=l*_+c*m+h*d-o*p,t[e+2]=h*_+c*p+o*m-l*d,t[e+3]=c*_-o*d-l*m-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,a){return this._x=t,this._y=e,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,a=t._y,r=t._z,s=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(a/2),d=o(r/2),m=l(n/2),p=l(a/2),_=l(r/2);switch(s){case"XYZ":this._x=m*c*d+h*p*_,this._y=h*p*d-m*c*_,this._z=h*c*_+m*p*d,this._w=h*c*d-m*p*_;break;case"YXZ":this._x=m*c*d+h*p*_,this._y=h*p*d-m*c*_,this._z=h*c*_-m*p*d,this._w=h*c*d+m*p*_;break;case"ZXY":this._x=m*c*d-h*p*_,this._y=h*p*d+m*c*_,this._z=h*c*_+m*p*d,this._w=h*c*d-m*p*_;break;case"ZYX":this._x=m*c*d-h*p*_,this._y=h*p*d+m*c*_,this._z=h*c*_-m*p*d,this._w=h*c*d+m*p*_;break;case"YZX":this._x=m*c*d+h*p*_,this._y=h*p*d+m*c*_,this._z=h*c*_-m*p*d,this._w=h*c*d-m*p*_;break;case"XZY":this._x=m*c*d-h*p*_,this._y=h*p*d-m*c*_,this._z=h*c*_+m*p*d,this._w=h*c*d+m*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,a=Math.sin(n);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],a=e[4],r=e[8],s=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],m=n+o+d;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(s-a)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(c-l)/p,this._x=.25*p,this._y=(a+s)/p,this._z=(r+h)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-h)/p,this._x=(a+s)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(s-a)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let a=Math.min(1,e/n);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,a=t._y,r=t._z,s=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+s*o+a*h-r*l,this._y=a*c+s*l+r*o-n*h,this._z=r*c+s*h+n*l-a*o,this._w=s*c-n*o-a*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,a=this._y,r=this._z,s=this._w,o=s*t._w+n*t._x+a*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=s,this._x=n,this._y=a,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*s+e*this._w,this._x=p*n+e*this._x,this._y=p*a+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,m=Math.sin(e*c)/h;return this._w=s*d+this._w*m,this._x=n*d+this._x*m,this._y=a*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(t),a*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,a=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*a,this.y=r[1]*e+r[4]*n+r[7]*a,this.z=r[2]*e+r[5]*n+r[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,a=this.z,r=t.elements,s=1/(r[3]*e+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(t){let e=this.x,n=this.y,a=this.z,r=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*n),c=2*(o*e-r*a),d=2*(r*n-s*e);return this.x=e+l*h+s*d-o*c,this.y=n+l*c+o*h-r*d,this.z=a+l*d+r*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,a=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*a,this.y=r[1]*e+r[5]*n+r[9]*a,this.z=r[2]*e+r[6]*n+r[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,a=t.y,r=t.z,s=e.x,o=e.y,l=e.z;return this.x=a*l-r*o,this.y=r*s-n*l,this.z=n*o-a*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zs.copy(this).projectOnVector(t),this.sub(Zs)}reflect(t){return this.sub(Zs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,a=this.z-t.z;return e*e+n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let a=Math.sin(e)*t;return this.x=a*Math.sin(n),this.y=Math.cos(e)*t,this.z=a*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zs=new N,Zh=new Ye,Kn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,yn):yn.fromBufferAttribute(r,s),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(t.matrixWorld),this.union(_r)}let a=t.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oa),yr.subVectors(this.max,Oa),Yi.subVectors(t.a,Oa),qi.subVectors(t.b,Oa),$i.subVectors(t.c,Oa),ti.subVectors(qi,Yi),ei.subVectors($i,qi),_i.subVectors(Yi,$i);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-_i.z,_i.y,ti.z,0,-ti.x,ei.z,0,-ei.x,_i.z,0,-_i.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-_i.y,_i.x,0];return!Qs(e,Yi,qi,$i,yr)||(e=[1,0,0,0,1,0,0,0,1],!Qs(e,Yi,qi,$i,yr))?!1:(vr.crossVectors(ti,ei),e=[vr.x,vr.y,vr.z],Qs(e,Yi,qi,$i,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Dn=[new N,new N,new N,new N,new N,new N,new N,new N],yn=new N,_r=new Kn,Yi=new N,qi=new N,$i=new N,ti=new N,ei=new N,_i=new N,Oa=new N,yr=new N,vr=new N,yi=new N;function Qs(i,t,e,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){yi.fromArray(i,r);let o=a.x*Math.abs(yi.x)+a.y*Math.abs(yi.y)+a.z*Math.abs(yi.z),l=t.dot(yi),h=e.dot(yi),c=n.dot(yi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var hf=new Kn,Fa=new N,to=new N,Pi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hf.setFromPoints(t).getCenter(n);let a=0;for(let r=0,s=t.length;r<s;r++)a=Math.max(a,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fa.subVectors(t,this.center);let e=Fa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),a=(n-this.radius)*.5;this.center.addScaledVector(Fa,a/n),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(to.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fa.copy(t.center).add(to)),this.expandByPoint(Fa.copy(t.center).sub(to))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new N,eo=new N,xr=new N,ni=new N,no=new N,br=new N,io=new N,va=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,a){eo.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(eo);let r=t.distanceTo(e)*.5,s=-this.direction.dot(xr),o=ni.dot(this.direction),l=-ni.dot(xr),h=ni.lengthSq(),c=Math.abs(1-s*s),d,m,p,_;if(c>0)if(d=s*l-o,m=s*o-l,_=r*c,d>=0)if(m>=-_)if(m<=_){let y=1/c;d*=y,m*=y,p=d*(d+s*m+2*o)+m*(s*d+m+2*l)+h}else m=r,d=Math.max(0,-(s*m+o)),p=-d*d+m*(m+2*l)+h;else m=-r,d=Math.max(0,-(s*m+o)),p=-d*d+m*(m+2*l)+h;else m<=-_?(d=Math.max(0,-(-s*r+o)),m=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+m*(m+2*l)+h):m<=_?(d=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+h):(d=Math.max(0,-(s*r+o)),m=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+m*(m+2*l)+h);else m=s>0?-r:r,d=Math.max(0,-(s*m+o)),p=-d*d+m*(m+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(eo).addScaledVector(xr,m),p}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),a=Un.dot(Un)-n*n,r=t.radius*t.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,a,r,s,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,m=this.origin;return h>=0?(n=(t.min.x-m.x)*h,a=(t.max.x-m.x)*h):(n=(t.max.x-m.x)*h,a=(t.min.x-m.x)*h),c>=0?(r=(t.min.y-m.y)*c,s=(t.max.y-m.y)*c):(r=(t.max.y-m.y)*c,s=(t.min.y-m.y)*c),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),d>=0?(o=(t.min.z-m.z)*d,l=(t.max.z-m.z)*d):(o=(t.max.z-m.z)*d,l=(t.min.z-m.z)*d),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,a,r){no.subVectors(e,t),br.subVectors(n,t),io.crossVectors(no,br);let s=this.direction.dot(io),o;if(s>0){if(a)return null;o=1}else if(s<0)o=-1,s=-s;else return null;ni.subVectors(this.origin,t);let l=o*this.direction.dot(br.crossVectors(ni,br));if(l<0)return null;let h=o*this.direction.dot(no.cross(ni));if(h<0||l+h>s)return null;let c=-o*ni.dot(io);return c<0?null:this.at(c/s,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,a,r,s,o,l,h,c,d,m,p,_,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,a,r,s,o,l,h,c,d,m,p,_,y,g)}set(t,e,n,a,r,s,o,l,h,c,d,m,p,_,y,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=a,f[1]=r,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=d,f[14]=m,f[3]=p,f[7]=_,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,a=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),s=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,a=t.y,r=t.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(a),h=Math.sin(a),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let m=s*c,p=s*d,_=o*c,y=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=p+_*h,e[5]=m-y*h,e[9]=-o*l,e[2]=y-m*h,e[6]=_+p*h,e[10]=s*l}else if(t.order==="YXZ"){let m=l*c,p=l*d,_=h*c,y=h*d;e[0]=m+y*o,e[4]=_*o-p,e[8]=s*h,e[1]=s*d,e[5]=s*c,e[9]=-o,e[2]=p*o-_,e[6]=y+m*o,e[10]=s*l}else if(t.order==="ZXY"){let m=l*c,p=l*d,_=h*c,y=h*d;e[0]=m-y*o,e[4]=-s*d,e[8]=_+p*o,e[1]=p+_*o,e[5]=s*c,e[9]=y-m*o,e[2]=-s*h,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){let m=s*c,p=s*d,_=o*c,y=o*d;e[0]=l*c,e[4]=_*h-p,e[8]=m*h+y,e[1]=l*d,e[5]=y*h+m,e[9]=p*h-_,e[2]=-h,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){let m=s*l,p=s*h,_=o*l,y=o*h;e[0]=l*c,e[4]=y-m*d,e[8]=_*d+p,e[1]=d,e[5]=s*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*d+_,e[10]=m-y*d}else if(t.order==="XZY"){let m=s*l,p=s*h,_=o*l,y=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=m*d+y,e[5]=s*c,e[9]=p*d-_,e[2]=_*d-p,e[6]=o*c,e[10]=y*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cf,t,uf)}lookAt(t,e,n){let a=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),ii.crossVectors(n,on),ii.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ii.crossVectors(n,on)),ii.normalize(),Mr.crossVectors(on,ii),a[0]=ii.x,a[4]=Mr.x,a[8]=on.x,a[1]=ii.y,a[5]=Mr.y,a[9]=on.y,a[2]=ii.z,a[6]=Mr.z,a[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,a=e.elements,r=this.elements,s=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],m=n[9],p=n[13],_=n[2],y=n[6],g=n[10],f=n[14],E=n[3],A=n[7],M=n[11],B=n[15],x=a[0],I=a[4],U=a[8],w=a[12],b=a[1],D=a[5],Y=a[9],j=a[13],Q=a[2],st=a[6],nt=a[10],dt=a[14],$=a[3],vt=a[7],St=a[11],q=a[15];return r[0]=s*x+o*b+l*Q+h*$,r[4]=s*I+o*D+l*st+h*vt,r[8]=s*U+o*Y+l*nt+h*St,r[12]=s*w+o*j+l*dt+h*q,r[1]=c*x+d*b+m*Q+p*$,r[5]=c*I+d*D+m*st+p*vt,r[9]=c*U+d*Y+m*nt+p*St,r[13]=c*w+d*j+m*dt+p*q,r[2]=_*x+y*b+g*Q+f*$,r[6]=_*I+y*D+g*st+f*vt,r[10]=_*U+y*Y+g*nt+f*St,r[14]=_*w+y*j+g*dt+f*q,r[3]=E*x+A*b+M*Q+B*$,r[7]=E*I+A*D+M*st+B*vt,r[11]=E*U+A*Y+M*nt+B*St,r[15]=E*w+A*j+M*dt+B*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],a=t[8],r=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],m=t[10],p=t[14],_=t[3],y=t[7],g=t[11],f=t[15];return _*(+r*l*d-a*h*d-r*o*m+n*h*m+a*o*p-n*l*p)+y*(+e*l*p-e*h*m+r*s*m-a*s*p+a*h*c-r*l*c)+g*(+e*h*d-e*o*p-r*s*d+n*s*p+r*o*c-n*h*c)+f*(-a*o*c-e*l*d+e*o*m+a*s*d-n*s*m+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],m=t[10],p=t[11],_=t[12],y=t[13],g=t[14],f=t[15],E=d*g*h-y*m*h+y*l*p-o*g*p-d*l*f+o*m*f,A=_*m*h-c*g*h-_*l*p+s*g*p+c*l*f-s*m*f,M=c*y*h-_*d*h+_*o*p-s*y*p-c*o*f+s*d*f,B=_*d*l-c*y*l-_*o*m+s*y*m+c*o*g-s*d*g,x=e*E+n*A+a*M+r*B;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/x;return t[0]=E*I,t[1]=(y*m*r-d*g*r-y*a*p+n*g*p+d*a*f-n*m*f)*I,t[2]=(o*g*r-y*l*r+y*a*h-n*g*h-o*a*f+n*l*f)*I,t[3]=(d*l*r-o*m*r-d*a*h+n*m*h+o*a*p-n*l*p)*I,t[4]=A*I,t[5]=(c*g*r-_*m*r+_*a*p-e*g*p-c*a*f+e*m*f)*I,t[6]=(_*l*r-s*g*r-_*a*h+e*g*h+s*a*f-e*l*f)*I,t[7]=(s*m*r-c*l*r+c*a*h-e*m*h-s*a*p+e*l*p)*I,t[8]=M*I,t[9]=(_*d*r-c*y*r-_*n*p+e*y*p+c*n*f-e*d*f)*I,t[10]=(s*y*r-_*o*r+_*n*h-e*y*h-s*n*f+e*o*f)*I,t[11]=(c*o*r-s*d*r-c*n*h+e*d*h+s*n*p-e*o*p)*I,t[12]=B*I,t[13]=(c*y*a-_*d*a+_*n*m-e*y*m-c*n*g+e*d*g)*I,t[14]=(_*o*a-s*y*a-_*n*l+e*y*l+s*n*g-e*o*g)*I,t[15]=(s*d*a-c*o*a+c*n*l-e*d*l-s*n*m+e*o*m)*I,this}scale(t){let e=this.elements,n=t.x,a=t.y,r=t.z;return e[0]*=n,e[4]*=a,e[8]*=r,e[1]*=n,e[5]*=a,e[9]*=r,e[2]*=n,e[6]*=a,e[10]*=r,e[3]*=n,e[7]*=a,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,a))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),a=Math.sin(e),r=1-n,s=t.x,o=t.y,l=t.z,h=r*s,c=r*o;return this.set(h*s+n,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+n,c*l-a*s,0,h*l-a*o,c*l+a*s,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,a,r,s){return this.set(1,n,r,0,t,1,s,0,e,a,1,0,0,0,0,1),this}compose(t,e,n){let a=this.elements,r=e._x,s=e._y,o=e._z,l=e._w,h=r+r,c=s+s,d=o+o,m=r*h,p=r*c,_=r*d,y=s*c,g=s*d,f=o*d,E=l*h,A=l*c,M=l*d,B=n.x,x=n.y,I=n.z;return a[0]=(1-(y+f))*B,a[1]=(p+M)*B,a[2]=(_-A)*B,a[3]=0,a[4]=(p-M)*x,a[5]=(1-(m+f))*x,a[6]=(g+E)*x,a[7]=0,a[8]=(_+A)*I,a[9]=(g-E)*I,a[10]=(1-(m+y))*I,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,n){let a=this.elements,r=Ji.set(a[0],a[1],a[2]).length(),s=Ji.set(a[4],a[5],a[6]).length(),o=Ji.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),t.x=a[12],t.y=a[13],t.z=a[14],vn.copy(this);let h=1/r,c=1/s,d=1/o;return vn.elements[0]*=h,vn.elements[1]*=h,vn.elements[2]*=h,vn.elements[4]*=c,vn.elements[5]*=c,vn.elements[6]*=c,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,e.setFromRotationMatrix(vn),n.x=r,n.y=s,n.z=o,this}makePerspective(t,e,n,a,r,s,o=Hn){let l=this.elements,h=2*r/(e-t),c=2*r/(n-a),d=(e+t)/(e-t),m=(n+a)/(n-a),p,_;if(o===Hn)p=-(s+r)/(s-r),_=-2*s*r/(s-r);else if(o===Kr)p=-s/(s-r),_=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,a,r,s,o=Hn){let l=this.elements,h=1/(e-t),c=1/(n-a),d=1/(s-r),m=(e+t)*h,p=(n+a)*c,_,y;if(o===Hn)_=(s+r)*d,y=-2*d;else if(o===Kr)_=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let a=0;a<16;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ji=new N,vn=new fe,cf=new N(0,0,0),uf=new N(1,1,1),ii=new N,Mr=new N,on=new N,Qh=new fe,tc=new Ye,Rn=class i{constructor(t=0,e=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,a=this._order){return this._x=t,this._y=e,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let a=t.elements,r=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],m=a[6],p=a[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ee(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tc.setFromEuler(this),this.setFromQuaternion(tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},df=0,ec=new N,Zi=new Ye,Bn=new fe,Sr=new N,za=new N,ff=new N,pf=new Ye,nc=new N(1,0,0),ic=new N(0,1,0),ac=new N(0,0,1),rc={type:"added"},mf={type:"removed"},Qi={type:"childadded",child:null},ao={type:"childremoved",child:null},qe=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Rn,n=new Ye,a=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new fe},normalMatrix:{value:new qt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(nc,t)}rotateY(t){return this.rotateOnAxis(ic,t)}rotateZ(t){return this.rotateOnAxis(ac,t)}translateOnAxis(t,e){return ec.copy(t).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nc,t)}translateY(t){return this.translateOnAxis(ic,t)}translateZ(t){return this.translateOnAxis(ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let a=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(za,Sr,this.up):Bn.lookAt(Sr,za,this.up),this.quaternion.setFromRotationMatrix(Bn),a&&(Bn.extractRotation(a.matrixWorld),Zi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mf),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,a=this.children.length;n<a;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,t,ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));a.material=o}else a.material=r(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(t.animations,l))}}if(e){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),d=s(t.shapes),m=s(t.skeletons),p=s(t.animations),_=s(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=a,n;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let a=t.children[n];this.add(a.clone())}return this}};qe.DEFAULT_UP=new N(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new N,On=new N,ro=new N,Fn=new N,ta=new N,ea=new N,sc=new N,so=new N,oo=new N,lo=new N,ho=new be,co=new be,uo=new be,Ei=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,a){a.subVectors(n,e),xn.subVectors(t,e),a.cross(xn);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(t,e,n,a,r){xn.subVectors(a,e),On.subVectors(n,e),ro.subVectors(t,e);let s=xn.dot(xn),o=xn.dot(On),l=xn.dot(ro),h=On.dot(On),c=On.dot(ro),d=s*h-o*o;if(d===0)return r.set(0,0,0),null;let m=1/d,p=(h*l-o*c)*m,_=(s*c-o*l)*m;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,a){return this.getBarycoord(t,e,n,a,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,a,r,s,o,l){return this.getBarycoord(t,e,n,a,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(s,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,n,a,r,s){return ho.setScalar(0),co.setScalar(0),uo.setScalar(0),ho.fromBufferAttribute(t,e),co.fromBufferAttribute(t,n),uo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(ho,r.x),s.addScaledVector(co,r.y),s.addScaledVector(uo,r.z),s}static isFrontFacing(t,e,n,a){return xn.subVectors(n,e),On.subVectors(t,e),xn.cross(On).dot(a)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,a){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,n,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),xn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,a,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,a,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,a=this.b,r=this.c,s,o;ta.subVectors(a,n),ea.subVectors(r,n),so.subVectors(t,n);let l=ta.dot(so),h=ea.dot(so);if(l<=0&&h<=0)return e.copy(n);oo.subVectors(t,a);let c=ta.dot(oo),d=ea.dot(oo);if(c>=0&&d<=c)return e.copy(a);let m=l*d-c*h;if(m<=0&&l>=0&&c<=0)return s=l/(l-c),e.copy(n).addScaledVector(ta,s);lo.subVectors(t,r);let p=ta.dot(lo),_=ea.dot(lo);if(_>=0&&p<=_)return e.copy(r);let y=p*h-l*_;if(y<=0&&h>=0&&_<=0)return o=h/(h-_),e.copy(n).addScaledVector(ea,o);let g=c*_-p*d;if(g<=0&&d-c>=0&&p-_>=0)return sc.subVectors(r,a),o=(d-c)/(d-c+(p-_)),e.copy(a).addScaledVector(sc,o);let f=1/(g+y+m);return s=y*f,o=m*f,e.copy(n).addScaledVector(ta,s).addScaledVector(ea,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},wr={h:0,s:0,l:0};function fo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,a=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,a),this}setHSL(t,e,n,a=se.workingColorSpace){if(t=rh(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,s=2*n-r;this.r=fo(s,r,t+1/3),this.g=fo(s,r,t),this.b=fo(s,r,t-1/3)}return se.toWorkingColorSpace(this,a),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=da(t.r),this.g=da(t.g),this.b=da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return se.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ee(ze.r*255,0,255))*65536+Math.round(Ee(ze.g*255,0,255))*256+Math.round(Ee(ze.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(ze.copy(this),e);let n=ze.r,a=ze.g,r=ze.b,s=Math.max(n,a,r),o=Math.min(n,a,r),l,h,c=(o+s)/2;if(o===s)l=0,h=0;else{let d=s-o;switch(h=c<=.5?d/(s+o):d/(2-s-o),s){case n:l=(a-r)/d+(a<r?6:0);break;case a:l=(r-n)/d+2;break;case r:l=(n-a)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Qe){se.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,a=ze.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(wr);let n=ja(ai.h,wr.h,e),a=ja(ai.s,wr.s,e),r=ja(ai.l,wr.l,e);return this.setHSL(n,a,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,a=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*a,this.g=r[1]*e+r[4]*n+r[7]*a,this.b=r[2]*e+r[5]*n+r[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new te;te.NAMES=su;var gf=0,Ii=class extends Wn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=wa(),this.name="",this.blending=ca,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Ro,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ca&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Ro&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(e){let r=a(t.textures),s=a(t.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let a=e.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Li=class extends Ii{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new N,Er=new ft,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[t+a]=e.array[n+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=oa(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=oa(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=oa(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=oa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=oa(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,a){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),a=Xe(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this}setXYZW(t,e,n,a,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),a=Xe(a,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gh&&(t.usage=this.usage),t}};var $r=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jr=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},_f=0,fn=new fe,po=new qe,na=new N,ln=new Kn,Ha=new Kn,Ie=new N,Ue=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ru(t)?Jr:$r)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let a=0,r=t.length;a<r;a++){let s=t[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ge(n,3))}else{for(let n=0,a=e.count;n<a;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,a=e.length;n<a;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){let o=e[r];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(ln.min,Ha.min),ln.expandByPoint(Ie),Ie.addVectors(ln.max,Ha.max),ln.expandByPoint(Ie)):(ln.expandByPoint(Ha.min),ln.expandByPoint(Ha.max))}ln.getCenter(n);let a=0;for(let r=0,s=t.count;r<s;r++)Ie.fromBufferAttribute(t,r),a=Math.max(a,n.distanceToSquared(Ie));if(e)for(let r=0,s=e.length;r<s;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ie.fromBufferAttribute(o,h),l&&(na.fromBufferAttribute(t,h),Ie.add(na)),a=Math.max(a,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,a=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new N,l[U]=new N;let h=new N,c=new N,d=new N,m=new ft,p=new ft,_=new ft,y=new N,g=new N;function f(U,w,b){h.fromBufferAttribute(n,U),c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,b),m.fromBufferAttribute(r,U),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,b),c.sub(h),d.sub(h),p.sub(m),_.sub(m);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(y.copy(c).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(c,-_.x).multiplyScalar(D),o[U].add(y),o[w].add(y),o[b].add(y),l[U].add(g),l[w].add(g),l[b].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let U=0,w=E.length;U<w;++U){let b=E[U],D=b.start,Y=b.count;for(let j=D,Q=D+Y;j<Q;j+=3)f(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let A=new N,M=new N,B=new N,x=new N;function I(U){B.fromBufferAttribute(a,U),x.copy(B);let w=o[U];A.copy(w),A.sub(B.multiplyScalar(B.dot(w))).normalize(),M.crossVectors(x,w);let D=M.dot(l[U])<0?-1:1;s.setXYZW(U,A.x,A.y,A.z,D)}for(let U=0,w=E.length;U<w;++U){let b=E[U],D=b.start,Y=b.count;for(let j=D,Q=D+Y;j<Q;j+=3)I(t.getX(j+0)),I(t.getX(j+1)),I(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let a=new N,r=new N,s=new N,o=new N,l=new N,h=new N,c=new N,d=new N;if(t)for(let m=0,p=t.count;m<p;m+=3){let _=t.getX(m+0),y=t.getX(m+1),g=t.getX(m+2);a.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),s.fromBufferAttribute(e,g),c.subVectors(s,r),d.subVectors(a,r),c.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let m=0,p=e.count;m<p;m+=3)a.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),s.fromBufferAttribute(e,m+2),c.subVectors(s,r),d.subVectors(a,r),c.cross(d),n.setXYZ(m+0,c.x,c.y,c.z),n.setXYZ(m+1,c.x,c.y,c.z),n.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,m=new h.constructor(l.length*c),p=0,_=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*c;for(let f=0;f<c;f++)m[_++]=h[p++]}return new ke(m,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let m=h[c],p=t(m,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,m=h.length;d<m;d++){let p=h[d];c.push(p.toJSON(t.data))}c.length>0&&(a[l]=c,r=!0)}r&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let m=0,p=d.length;m<p;m++)c.push(d[m].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oc=new fe,vi=new va,Tr=new Pi,lc=new N,Ar=new N,Rr=new N,Cr=new N,mo=new N,Pr=new N,hc=new N,Ir=new N,Le=class extends qe{constructor(t=new Ue,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;e.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(r&&o){Pr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],d=r[l];c!==0&&(mo.fromBufferAttribute(d,t),s?Pr.addScaledVector(mo,c):Pr.addScaledVector(mo.sub(e),c))}e.add(Pr)}return e}raycast(t,e){let n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(Tr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Tr,lc)===null||vi.origin.distanceToSquared(lc)>(t.far-t.near)**2))&&(oc.copy(r).invert(),vi.copy(t.ray).applyMatrix4(oc),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,m=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,y=m.length;_<y;_++){let g=m[_],f=s[g.materialIndex],E=Math.max(g.start,p.start),A=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=E,B=A;M<B;M+=3){let x=o.getX(M),I=o.getX(M+1),U=o.getX(M+2);a=Lr(this,f,t,n,h,c,d,x,I,U),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=g.materialIndex,e.push(a))}}else{let _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=_,f=y;g<f;g+=3){let E=o.getX(g),A=o.getX(g+1),M=o.getX(g+2);a=Lr(this,s,t,n,h,c,d,E,A,M),a&&(a.faceIndex=Math.floor(g/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,y=m.length;_<y;_++){let g=m[_],f=s[g.materialIndex],E=Math.max(g.start,p.start),A=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=E,B=A;M<B;M+=3){let x=M,I=M+1,U=M+2;a=Lr(this,f,t,n,h,c,d,x,I,U),a&&(a.faceIndex=Math.floor(M/3),a.face.materialIndex=g.materialIndex,e.push(a))}}else{let _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=_,f=y;g<f;g+=3){let E=g,A=g+1,M=g+2;a=Lr(this,s,t,n,h,c,d,E,A,M),a&&(a.faceIndex=Math.floor(g/3),e.push(a))}}}};function yf(i,t,e,n,a,r,s,o){let l;if(t.side===tn?l=n.intersectTriangle(s,r,a,!0,o):l=n.intersectTriangle(a,r,s,t.side===hi,o),l===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Ir);return h<e.near||h>e.far?null:{distance:h,point:Ir.clone(),object:i}}function Lr(i,t,e,n,a,r,s,o,l,h){i.getVertexPosition(o,Ar),i.getVertexPosition(l,Rr),i.getVertexPosition(h,Cr);let c=yf(i,t,e,n,Ar,Rr,Cr,hc);if(c){let d=new N;Ei.getBarycoord(hc,Ar,Rr,Cr,d),a&&(c.uv=Ei.getInterpolatedAttribute(a,o,l,h,d,new ft)),r&&(c.uv1=Ei.getInterpolatedAttribute(r,o,l,h,d,new ft)),s&&(c.normal=Ei.getInterpolatedAttribute(s,o,l,h,d,new N),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let m={a:o,b:l,c:h,normal:new N,materialIndex:0};Ei.getNormal(Ar,Rr,Cr,m.normal),c.face=m,c.barycoord=d}return c}var ki=class i extends Ue{constructor(t=1,e=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],h=[],c=[],d=[],m=0,p=0;_("z","y","x",-1,-1,n,e,t,s,r,0),_("z","y","x",1,-1,n,e,-t,s,r,1),_("x","z","y",1,1,t,n,e,a,s,2),_("x","z","y",1,-1,t,n,-e,a,s,3),_("x","y","z",1,-1,t,e,n,a,r,4),_("x","y","z",-1,-1,t,e,-n,a,r,5),this.setIndex(l),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(d,2));function _(y,g,f,E,A,M,B,x,I,U,w){let b=M/I,D=B/U,Y=M/2,j=B/2,Q=x/2,st=I+1,nt=U+1,dt=0,$=0,vt=new N;for(let St=0;St<nt;St++){let q=St*D-j;for(let kt=0;kt<st;kt++){let jt=kt*b-Y;vt[y]=jt*E,vt[g]=q*A,vt[f]=Q,h.push(vt.x,vt.y,vt.z),vt[y]=0,vt[g]=0,vt[f]=x>0?1:-1,c.push(vt.x,vt.y,vt.z),d.push(kt/I),d.push(1-St/U),dt+=1}}for(let St=0;St<U;St++)for(let q=0;q<I;q++){let kt=m+q+st*St,jt=m+q+st*(St+1),Z=m+(q+1)+st*(St+1),ht=m+(q+1)+st*St;l.push(kt,jt,ht),l.push(jt,Z,ht),$+=6}o.addGroup(p,$,w),p+=$,m+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xa(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let a=i[e][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=a.clone():Array.isArray(a)?t[e][n]=a.slice():t[e][n]=a}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=xa(i[e]);for(let a in n)t[a]=n[a]}return t}function vf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ou(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var xf={clone:xa,merge:Ke},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Ii{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xa(t.uniforms),this.uniformsGroups=vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?e.uniforms[a]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[a]={type:"m4",value:s.toArray()}:e.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zr=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new N,cc=new ft,uc=new ft,je=class extends Zr{constructor(t=50,e=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,cc,uc),e.subVectors(uc,cc)}setViewOffset(t,e,n,a,r,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,n=2*e,a=this.aspect*n,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,h=s.fullHeight;r+=s.offsetX*a/l,e-=s.offsetY*n/h,a*=s.width/l,n*=s.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ia=-90,aa=1,gl=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new je(ia,aa,t,e);a.layers=this.layers,this.add(a);let r=new je(ia,aa,t,e);r.layers=this.layers,this.add(r);let s=new je(ia,aa,t,e);s.layers=this.layers,this.add(s);let o=new je(ia,aa,t,e);o.layers=this.layers,this.add(o);let l=new je(ia,aa,t,e);l.layers=this.layers,this.add(l);let h=new je(ia,aa,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,a,r,s,o,l]=e;for(let h of e)this.remove(h);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,h,c]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,a),t.render(e,r),t.setRenderTarget(n,1,a),t.render(e,s),t.setRenderTarget(n,2,a),t.render(e,o),t.setRenderTarget(n,3,a),t.render(e,l),t.setRenderTarget(n,4,a),t.render(e,h),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,a),t.render(e,c),t.setRenderTarget(d,m,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Qr=class extends en{constructor(t,e,n,a,r,s,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:ma,super(t,e,n,a,r,s,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_l=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},a=[n,n,n,n,n,n];this.texture=new Qr(a,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ki(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:xa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:oi});r.uniforms.tEquirect.value=e;let s=new Le(a,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Tn),new gl(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,n,a){let r=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,n,a);t.setRenderTarget(r)}},go=new N,Sf=new N,wf=new qt,bn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,a){return this.normal.set(t,e,n),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let a=go.subVectors(n,e).cross(Sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(go),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wf.getNormalMatrix(t),a=this.coplanarPoint(go).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new Pi,kr=new N,tr=class{constructor(t=new bn,e=new bn,n=new bn,a=new bn,r=new bn,s=new bn){this.planes=[t,e,n,a,r,s]}set(t,e,n,a,r,s){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){let n=this.planes,a=t.elements,r=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],m=a[7],p=a[8],_=a[9],y=a[10],g=a[11],f=a[12],E=a[13],A=a[14],M=a[15];if(n[0].setComponents(l-r,m-h,g-p,M-f).normalize(),n[1].setComponents(l+r,m+h,g+p,M+f).normalize(),n[2].setComponents(l+s,m+c,g+_,M+E).normalize(),n[3].setComponents(l-s,m-c,g-_,M-E).normalize(),n[4].setComponents(l-o,m-d,g-y,M-A).normalize(),e===Hn)n[5].setComponents(l+o,m+d,g+y,M+A).normalize();else if(e===Kr)n[5].setComponents(o,d,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,n=t.center,a=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let a=e[n];if(kr.x=a.normal.x>0?t.max.x:t.min.x,kr.y=a.normal.y>0?t.max.y:t.min.y,kr.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lu(){let i=null,t=!1,e=null,n=null;function a(r,s){e(r,s),n=i.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(a),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ef(i){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){let c=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,c);else{d.sort((p,_)=>p.start-_.start);let m=0;for(let p=1;p<d.length;p++){let _=d[m],y=d[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++m,d[m]=y)}d.length=m+1;for(let p=0,_=d.length;p<_;p++){let y=d[p];i.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:a,remove:r,update:s}}var Ni=class i extends Ue{constructor(t=1,e=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:a};let r=t/2,s=e/2,o=Math.floor(n),l=Math.floor(a),h=o+1,c=l+1,d=t/o,m=e/l,p=[],_=[],y=[],g=[];for(let f=0;f<c;f++){let E=f*m-s;for(let A=0;A<h;A++){let M=A*d-r;_.push(M,-E,0),y.push(0,0,1),g.push(A/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){let A=E+h*f,M=E+h*(f+1),B=E+1+h*(f+1),x=E+1+h*f;p.push(A,M,x),p.push(M,B,x)}this.setIndex(p),this.setAttribute("position",new ge(_,3)),this.setAttribute("normal",new ge(y,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,If=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#ifdef USE_BUMPMAP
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,$f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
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
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,wp=`struct PhysicalMaterial {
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
}`,Ep=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,zm=`uniform vec3 diffuse;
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
}`,Hm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define NORMAL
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
}`,Km=`#define NORMAL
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
}`,jm=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,$m=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,Zm=`#define TOON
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
}`,Qm=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Tf,alphahash_pars_fragment:Af,alphamap_fragment:Rf,alphamap_pars_fragment:Cf,alphatest_fragment:Pf,alphatest_pars_fragment:If,aomap_fragment:Lf,aomap_pars_fragment:kf,batching_pars_vertex:Nf,batching_vertex:Df,begin_vertex:Uf,beginnormal_vertex:Bf,bsdfs:Of,iridescence_fragment:Ff,bumpmap_pars_fragment:zf,clipping_planes_fragment:Hf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Wf,color_fragment:Xf,color_pars_fragment:Kf,color_pars_vertex:jf,color_vertex:Yf,common:qf,cube_uv_reflection_fragment:$f,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Zf,displacementmap_vertex:Qf,emissivemap_fragment:tp,emissivemap_pars_fragment:ep,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:ap,envmap_common_pars_fragment:rp,envmap_pars_fragment:sp,envmap_pars_vertex:op,envmap_physical_pars_fragment:yp,envmap_vertex:lp,fog_vertex:hp,fog_pars_vertex:cp,fog_fragment:up,fog_pars_fragment:dp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:_p,lights_toon_fragment:vp,lights_toon_pars_fragment:xp,lights_phong_fragment:bp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:wp,lights_fragment_begin:Ep,lights_fragment_maps:Tp,lights_fragment_end:Ap,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Ip,map_fragment:Lp,map_pars_fragment:kp,map_particle_fragment:Np,map_particle_pars_fragment:Dp,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Bp,morphinstance_vertex:Op,morphcolor_vertex:Fp,morphnormal_vertex:zp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Vp,normal_fragment_begin:Gp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:Kp,normal_vertex:jp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:Zp,opaque_fragment:Qp,packing:tm,premultiplied_alpha_fragment:em,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:am,roughnessmap_fragment:rm,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:om,shadowmap_pars_vertex:lm,shadowmap_vertex:hm,shadowmask_pars_fragment:cm,skinbase_vertex:um,skinning_pars_vertex:dm,skinning_vertex:fm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:_m,tonemapping_pars_fragment:ym,transmission_fragment:vm,transmission_pars_fragment:xm,uv_pars_fragment:bm,uv_pars_vertex:Mm,uv_vertex:Sm,worldpos_vertex:wm,background_vert:Em,background_frag:Tm,backgroundCube_vert:Am,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Pm,depth_vert:Im,depth_frag:Lm,distanceRGBA_vert:km,distanceRGBA_frag:Nm,equirect_vert:Dm,equirect_frag:Um,linedashed_vert:Bm,linedashed_frag:Om,meshbasic_vert:Fm,meshbasic_frag:zm,meshlambert_vert:Hm,meshlambert_frag:Vm,meshmatcap_vert:Gm,meshmatcap_frag:Wm,meshnormal_vert:Xm,meshnormal_frag:Km,meshphong_vert:jm,meshphong_frag:Ym,meshphysical_vert:qm,meshphysical_frag:$m,meshtoon_vert:Jm,meshtoon_frag:Zm,points_vert:Qm,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:ag},yt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},En={basic:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new te(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ke([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ke([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ke([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new te(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ke([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ke([yt.points,yt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ke([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ke([yt.common,yt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ke([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ke([yt.sprite,yt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ke([yt.common,yt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ke([yt.lights,yt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};En.physical={uniforms:Ke([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Nr={r:0,b:0,g:0},bi=new Rn,rg=new fe;function sg(i,t,e,n,a,r,s){let o=new te(0),l=r===!0?0:1,h,c,d=null,m=0,p=null;function _(E){let A=E.isScene===!0?E.background:null;return A&&A.isTexture&&(A=(E.backgroundBlurriness>0?e:t).get(A)),A}function y(E){let A=!1,M=_(E);M===null?f(o,l):M&&M.isColor&&(f(M,1),A=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,s):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,A){let M=_(A);M&&(M.isCubeTexture||M.mapping===Ss)?(c===void 0&&(c=new Le(new ki(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:xa(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(B,x,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),bi.copy(A.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(bi)),c.material.toneMapped=se.getTransfer(M.colorSpace)!==me,(d!==M||m!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,m=M.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Le(new Ni(2,2),new Cn({name:"BackgroundMaterial",uniforms:xa(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=se.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||m!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,m=M.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function f(E,A){E.getRGB(Nr,ou(i)),n.buffers.color.setClear(Nr.r,Nr.g,Nr.b,A,s)}return{getClearColor:function(){return o},setClearColor:function(E,A=1){o.set(E),l=A,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:y,addToRenderList:g}}function og(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=m(null),r=a,s=!1;function o(b,D,Y,j,Q){let st=!1,nt=d(j,Y,D);r!==nt&&(r=nt,h(r.object)),st=p(b,j,Y,Q),st&&_(b,j,Y,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(st||s)&&(s=!1,M(b,D,Y,j),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function h(b){return i.bindVertexArray(b)}function c(b){return i.deleteVertexArray(b)}function d(b,D,Y){let j=Y.wireframe===!0,Q=n[b.id];Q===void 0&&(Q={},n[b.id]=Q);let st=Q[D.id];st===void 0&&(st={},Q[D.id]=st);let nt=st[j];return nt===void 0&&(nt=m(l()),st[j]=nt),nt}function m(b){let D=[],Y=[],j=[];for(let Q=0;Q<e;Q++)D[Q]=0,Y[Q]=0,j[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:j,object:b,attributes:{},index:null}}function p(b,D,Y,j){let Q=r.attributes,st=D.attributes,nt=0,dt=Y.getAttributes();for(let $ in dt)if(dt[$].location>=0){let St=Q[$],q=st[$];if(q===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),St===void 0||St.attribute!==q||q&&St.data!==q.data)return!0;nt++}return r.attributesNum!==nt||r.index!==j}function _(b,D,Y,j){let Q={},st=D.attributes,nt=0,dt=Y.getAttributes();for(let $ in dt)if(dt[$].location>=0){let St=st[$];St===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(St=b.instanceColor));let q={};q.attribute=St,St&&St.data&&(q.data=St.data),Q[$]=q,nt++}r.attributes=Q,r.attributesNum=nt,r.index=j}function y(){let b=r.newAttributes;for(let D=0,Y=b.length;D<Y;D++)b[D]=0}function g(b){f(b,0)}function f(b,D){let Y=r.newAttributes,j=r.enabledAttributes,Q=r.attributeDivisors;Y[b]=1,j[b]===0&&(i.enableVertexAttribArray(b),j[b]=1),Q[b]!==D&&(i.vertexAttribDivisor(b,D),Q[b]=D)}function E(){let b=r.newAttributes,D=r.enabledAttributes;for(let Y=0,j=D.length;Y<j;Y++)D[Y]!==b[Y]&&(i.disableVertexAttribArray(Y),D[Y]=0)}function A(b,D,Y,j,Q,st,nt){nt===!0?i.vertexAttribIPointer(b,D,Y,Q,st):i.vertexAttribPointer(b,D,Y,j,Q,st)}function M(b,D,Y,j){y();let Q=j.attributes,st=Y.getAttributes(),nt=D.defaultAttributeValues;for(let dt in st){let $=st[dt];if($.location>=0){let vt=Q[dt];if(vt===void 0&&(dt==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),dt==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor)),vt!==void 0){let St=vt.normalized,q=vt.itemSize,kt=t.get(vt);if(kt===void 0)continue;let jt=kt.buffer,Z=kt.type,ht=kt.bytesPerElement,bt=Z===i.INT||Z===i.UNSIGNED_INT||vt.gpuType===Zl;if(vt.isInterleavedBufferAttribute){let gt=vt.data,Ut=gt.stride,Bt=vt.offset;if(gt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<$.locationSize;Kt++)f($.location+Kt,gt.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Kt=0;Kt<$.locationSize;Kt++)g($.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Kt=0;Kt<$.locationSize;Kt++)A($.location+Kt,q/$.locationSize,Z,St,Ut*ht,(Bt+q/$.locationSize*Kt)*ht,bt)}else{if(vt.isInstancedBufferAttribute){for(let gt=0;gt<$.locationSize;gt++)f($.location+gt,vt.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let gt=0;gt<$.locationSize;gt++)g($.location+gt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let gt=0;gt<$.locationSize;gt++)A($.location+gt,q/$.locationSize,Z,St,q*ht,q/$.locationSize*gt*ht,bt)}}else if(nt!==void 0){let St=nt[dt];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv($.location,St);break;case 3:i.vertexAttrib3fv($.location,St);break;case 4:i.vertexAttrib4fv($.location,St);break;default:i.vertexAttrib1fv($.location,St)}}}}E()}function B(){U();for(let b in n){let D=n[b];for(let Y in D){let j=D[Y];for(let Q in j)c(j[Q].object),delete j[Q];delete D[Y]}delete n[b]}}function x(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let Y in D){let j=D[Y];for(let Q in j)c(j[Q].object),delete j[Q];delete D[Y]}delete n[b.id]}function I(b){for(let D in n){let Y=n[D];if(Y[b.id]===void 0)continue;let j=Y[b.id];for(let Q in j)c(j[Q].object),delete j[Q];delete Y[b.id]}}function U(){w(),s=!0,r!==a&&(r=a,h(r.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:U,resetDefaultState:w,dispose:B,releaseStatesOfGeometry:x,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:g,disableUnusedAttributes:E}}function lg(i,t,e){let n;function a(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function s(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let p=0;for(let _=0;_<d;_++)p+=c[_];e.update(p,n,1)}function l(h,c,d,m){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<h.length;_++)s(h[_],c[_],m[_]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,c,0,m,0,d);let _=0;for(let y=0;y<d;y++)_+=c[y]*m[y];e.update(_,n,1)}}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hg(i,t,e,n){let a;function r(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");a=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(I){return!(I!==Mn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let U=I===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Gn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==An&&!U)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=_>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:E,maxVaryings:A,maxFragmentUniforms:M,vertexTextures:B,maxSamples:x}}function cg(i){let t=this,e=null,n=0,a=!1,r=!1,s=new bn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let p=d.length!==0||m||n!==0||a;return a=m,n=d.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){e=c(d,m,0)},this.setState=function(d,m,p){let _=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!a||_===null||_.length===0||r&&!g)r?c(null):h();else{let E=r?0:n,A=E*4,M=f.clippingState||null;l.value=M,M=c(_,m,A,p);for(let B=0;B!==A;++B)M[B]=e[B];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,m,p,_){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,_!==!0||g===null){let f=p+y*4,E=m.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<f)&&(g=new Float32Array(f));for(let A=0,M=p;A!==y;++A,M+=4)s.copy(d[A]).applyMatrix4(E,o),s.normal.toArray(g,M),g[M+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function ug(i){let t=new WeakMap;function e(s,o){return o===Uo?s.mapping=ma:o===Bo&&(s.mapping=ga),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===Uo||o===Bo)if(t.has(s)){let l=t.get(s).texture;return e(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new _l(l.height);return h.fromEquirectangularTexture(i,s),t.set(s,h),s.addEventListener("dispose",a),e(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ts=class extends Zr{constructor(t=-1,e=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=n-t,s=n+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,s=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},la=4,dc=[.125,.215,.35,.446,.526,.582],Ti=20,_o=new ts,fc=new te,yo=null,vo=0,xo=0,bo=!1,Si=(1+Math.sqrt(5))/2,ra=1/Si,pc=[new N(-Si,ra,0),new N(Si,ra,0),new N(-ra,0,Si),new N(ra,0,Si),new N(0,Si,-ra),new N(0,Si,ra),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,a=100){yo=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,a,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yo,vo,xo),this._renderer.xr.enabled=bo,t.scissorTest=!1,Dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ma||t.mapping===ga?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yo=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:sr,format:Mn,colorSpace:Sa,depthBuffer:!1},a=mc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dg(r)),this._blurMaterial=fg(r,t,e)}return a}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,n,a){let o=new je(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,m=c.toneMapping;c.getClearColor(fc),c.toneMapping=li,c.autoClear=!1;let p=new Li({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),_=new Le(new ki,p),y=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,y=!0):(p.color.copy(fc),y=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(o.up.set(0,l[f],0),o.lookAt(h[f],0,0)):E===1?(o.up.set(0,0,l[f]),o.lookAt(0,h[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,h[f]));let A=this._cubeSize;Dr(a,E*A,f>2?A:0,A,A),c.setRenderTarget(a),y&&c.render(_,o),c.render(t,o)}_.geometry.dispose(),_.material.dispose(),c.toneMapping=m,c.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,a=t.mapping===ma||t.mapping===ga;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=_c()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gc());let r=a?this._cubemapMaterial:this._equirectMaterial,s=new Le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Dr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(s,_o)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pc[(a-r-1)%pc.length];this._blur(t,r-1,r,s,o)}e.autoClear=n}_blur(t,e,n,a,r){let s=this._pingPongRenderTarget;this._halfBlur(t,s,e,n,a,"latitudinal",r),this._halfBlur(s,t,n,n,a,"longitudinal",r)}_halfBlur(t,e,n,a,r,s,o){let l=this._renderer,h=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new Le(this._lodPlanes[a],h),m=h.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ti-1),y=r/_,g=isFinite(r)?1+Math.floor(c*y):Ti;g>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ti}`);let f=[],E=0;for(let I=0;I<Ti;++I){let U=I/y,w=Math.exp(-U*U/2);f.push(w),I===0?E+=w:I<g&&(E+=2*w)}for(let I=0;I<f.length;I++)f[I]=f[I]/E;m.envMap.value=t.texture,m.samples.value=g,m.weights.value=f,m.latitudinal.value=s==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:A}=this;m.dTheta.value=_,m.mipInt.value=A-n;let M=this._sizeLods[a],B=3*M*(a>A-la?a-A+la:0),x=4*(this._cubeSize-M);Dr(e,B,x,3*M,2*M),l.setRenderTarget(e),l.render(d,_o)}};function dg(i){let t=[],e=[],n=[],a=i,r=i-la+1+dc.length;for(let s=0;s<r;s++){let o=Math.pow(2,a);e.push(o);let l=1/o;s>i-la?l=dc[s-i+la-1]:s===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,d=1+h,m=[c,c,d,c,d,d,c,c,d,d,c,d],p=6,_=6,y=3,g=2,f=1,E=new Float32Array(y*_*p),A=new Float32Array(g*_*p),M=new Float32Array(f*_*p);for(let x=0;x<p;x++){let I=x%3*2/3-1,U=x>2?0:-1,w=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];E.set(w,y*_*x),A.set(m,g*_*x);let b=[x,x,x,x,x,x];M.set(b,f*_*x)}let B=new Ue;B.setAttribute("position",new ke(E,y)),B.setAttribute("uv",new ke(A,g)),B.setAttribute("faceIndex",new ke(M,f)),t.push(B),a>la&&a--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mc(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=Ss,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dr(i,t,e,n,a){i.viewport.set(t,e,n,a),i.scissor.set(t,e,n,a)}function fg(i,t,e){let n=new Float32Array(Ti),a=new N(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:sh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function gc(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function _c(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function pg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===Uo||l===Bo,c=l===ma||l===ga;if(h||c){let d=t.get(o),m=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return e===null&&(e=new es(i)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&a(p)?(e===null&&(e=new es(i)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:s}}function mg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return t[n]=a,a}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let a=e(n);return a===null&&Wa("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function gg(i,t,e,n){let a={},r=new WeakMap;function s(d){let m=d.target;m.index!==null&&t.remove(m.index);for(let _ in m.attributes)t.remove(m.attributes[_]);for(let _ in m.morphAttributes){let y=m.morphAttributes[_];for(let g=0,f=y.length;g<f;g++)t.remove(y[g])}m.removeEventListener("dispose",s),delete a[m.id];let p=r.get(m);p&&(t.remove(p),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(d,m){return a[m.id]===!0||(m.addEventListener("dispose",s),a[m.id]=!0,e.memory.geometries++),m}function l(d){let m=d.attributes;for(let _ in m)t.update(m[_],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let _ in p){let y=p[_];for(let g=0,f=y.length;g<f;g++)t.update(y[g],i.ARRAY_BUFFER)}}function h(d){let m=[],p=d.index,_=d.attributes.position,y=0;if(p!==null){let E=p.array;y=p.version;for(let A=0,M=E.length;A<M;A+=3){let B=E[A+0],x=E[A+1],I=E[A+2];m.push(B,x,x,I,I,B)}}else if(_!==void 0){let E=_.array;y=_.version;for(let A=0,M=E.length/3-1;A<M;A+=3){let B=A+0,x=A+1,I=A+2;m.push(B,x,x,I,I,B)}}else return;let g=new(ru(m)?Jr:$r)(m,1);g.version=y;let f=r.get(d);f&&t.remove(f),r.set(d,g)}function c(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function _g(i,t,e){let n;function a(m){n=m}let r,s;function o(m){r=m.type,s=m.bytesPerElement}function l(m,p){i.drawElements(n,p,r,m*s),e.update(p,n,1)}function h(m,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,m*s,_),e.update(p,n,_))}function c(m,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,_);let g=0;for(let f=0;f<_;f++)g+=p[f];e.update(g,n,1)}function d(m,p,_,y){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<m.length;f++)h(m[f]/s,p[f],y[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,m,0,y,0,_);let f=0;for(let E=0;E<_;E++)f+=p[E]*y[E];e.update(f,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(e.calls++,s){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:n}}function vg(i,t,e){let n=new WeakMap,a=new be;function r(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,m=n.get(o);if(m===void 0||m.count!==d){let w=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",w)};m!==void 0&&m.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],A=0;p===!0&&(A=1),_===!0&&(A=2),y===!0&&(A=3);let M=o.attributes.position.count*A,B=1;M>t.maxTextureSize&&(B=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let x=new Float32Array(M*B*4*d),I=new qr(x,M,B,d);I.type=An,I.needsUpdate=!0;let U=A*4;for(let b=0;b<d;b++){let D=g[b],Y=f[b],j=E[b],Q=M*B*4*b;for(let st=0;st<D.count;st++){let nt=st*U;p===!0&&(a.fromBufferAttribute(D,st),x[Q+nt+0]=a.x,x[Q+nt+1]=a.y,x[Q+nt+2]=a.z,x[Q+nt+3]=0),_===!0&&(a.fromBufferAttribute(Y,st),x[Q+nt+4]=a.x,x[Q+nt+5]=a.y,x[Q+nt+6]=a.z,x[Q+nt+7]=0),y===!0&&(a.fromBufferAttribute(j,st),x[Q+nt+8]=a.x,x[Q+nt+9]=a.y,x[Q+nt+10]=a.z,x[Q+nt+11]=j.itemSize===4?a.w:1)}}m={count:d,texture:I,size:new ft(M,B)},n.set(o,m),o.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,e);else{let p=0;for(let y=0;y<h.length;y++)p+=h[y];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function xg(i,t,e,n){let a=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,d=t.get(l,c);if(a.get(d)!==h&&(t.update(d),a.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;a.get(m)!==h&&(m.update(),a.set(m,h))}return d}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:s}}var ns=class extends en{constructor(t,e,n,a,r,s,o,l,h,c=ua){if(c!==ua&&c!==ya)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ua&&(n=Ci),n===void 0&&c===ya&&(n=_a),super(null,a,r,s,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hu=new en,yc=new ns(1,1),cu=new qr,uu=new ml,du=new Qr,vc=[],xc=[],bc=new Float32Array(16),Mc=new Float32Array(9),Sc=new Float32Array(4);function Ea(i,t,e){let n=i[0];if(n<=0||n>0)return i;let a=t*e,r=vc[a];if(r===void 0&&(r=new Float32Array(a),vc[a]=r),t!==0){n.toArray(r,0);for(let s=1,o=0;s!==t;++s)o+=e,i[s].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Es(i,t){let e=xc[t];e===void 0&&(e=new Int32Array(t),xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Sc.set(n),i.uniformMatrix2fv(this.addr,!1,Sc),Ae(e,n)}}function Tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Mc.set(n),i.uniformMatrix3fv(this.addr,!1,Mc),Ae(e,n)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;bc.set(n),i.uniformMatrix4fv(this.addr,!1,bc),Ae(e,n)}}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function Ug(i,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(yc.compareFunction=nu,r=yc):r=hu,e.setTexture2D(t||r,a)}function Bg(i,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture3D(t||uu,a)}function Og(i,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTextureCube(t||du,a)}function Fg(i,t,e){let n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture2DArray(t||cu,a)}function zg(i){switch(i){case 5126:return bg;case 35664:return Mg;case 35665:return Sg;case 35666:return wg;case 35674:return Eg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return kg;case 36295:return Ng;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Fg}}function Hg(i,t){i.uniform1fv(this.addr,t)}function Vg(i,t){let e=Ea(t,this.size,2);i.uniform2fv(this.addr,e)}function Gg(i,t){let e=Ea(t,this.size,3);i.uniform3fv(this.addr,e)}function Wg(i,t){let e=Ea(t,this.size,4);i.uniform4fv(this.addr,e)}function Xg(i,t){let e=Ea(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kg(i,t){let e=Ea(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jg(i,t){let e=Ea(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yg(i,t){i.uniform1iv(this.addr,t)}function qg(i,t){i.uniform2iv(this.addr,t)}function $g(i,t){i.uniform3iv(this.addr,t)}function Jg(i,t){i.uniform4iv(this.addr,t)}function Zg(i,t){i.uniform1uiv(this.addr,t)}function Qg(i,t){i.uniform2uiv(this.addr,t)}function t0(i,t){i.uniform3uiv(this.addr,t)}function e0(i,t){i.uniform4uiv(this.addr,t)}function n0(i,t,e){let n=this.cache,a=t.length,r=Es(e,a);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let s=0;s!==a;++s)e.setTexture2D(t[s]||hu,r[s])}function i0(i,t,e){let n=this.cache,a=t.length,r=Es(e,a);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let s=0;s!==a;++s)e.setTexture3D(t[s]||uu,r[s])}function a0(i,t,e){let n=this.cache,a=t.length,r=Es(e,a);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let s=0;s!==a;++s)e.setTextureCube(t[s]||du,r[s])}function r0(i,t,e){let n=this.cache,a=t.length,r=Es(e,a);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let s=0;s!==a;++s)e.setTexture2DArray(t[s]||cu,r[s])}function s0(i){switch(i){case 5126:return Hg;case 35664:return Vg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Yg;case 35667:case 35671:return qg;case 35668:case 35672:return $g;case 35669:case 35673:return Jg;case 5125:return Zg;case 36294:return Qg;case 36295:return t0;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return r0}}var yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zg(e.type)}},vl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s0(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(t,e[o.id],n)}}},Mo=/(\w+)(\])?(\[|\.)?/g;function wc(i,t){i.seq.push(t),i.map[t.id]=t}function o0(i,t,e){let n=i.name,a=n.length;for(Mo.lastIndex=0;;){let r=Mo.exec(n),s=Mo.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){wc(e,h===void 0?new yl(o,i,t):new vl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new xl(o),wc(e,d)),e=d}}}var fa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=t.getActiveUniform(e,a),s=t.getUniformLocation(e,r.name);o0(r,s,this)}}setValue(t,e,n,a){let r=this.map[e];r!==void 0&&r.setValue(t,n,a)}setOptional(t,e,n){let a=e[n];a!==void 0&&this.setValue(t,n,a)}static upload(t,e,n,a){for(let r=0,s=e.length;r!==s;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){let n=[];for(let a=0,r=t.length;a!==r;++a){let s=t[a];s.id in e&&n.push(s)}return n}};function Ec(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var l0=37297,h0=0;function c0(i,t){let e=i.split(`
`),n=[],a=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let s=a;s<r;s++){let o=s+1;n.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return n.join(`
`)}var Tc=new qt;function u0(i){se._getMatrix(Tc,se.workingColorSpace,i);let t=`mat3( ${Tc.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case ws:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ac(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),a=i.getShaderInfoLog(t).trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let s=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+c0(i.getShaderSource(t),s)}else return a}function d0(i,t){let e=u0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function f0(i,t){let e;switch(t){case Md:e="Linear";break;case Sd:e="Reinhard";break;case wd:e="Cineon";break;case Ed:e="ACESFilmic";break;case Ad:e="AgX";break;case Rd:e="Neutral";break;case Td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ur=new N;function p0(){se.getLuminanceCoefficients(Ur);let i=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function g0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let r=i.getActiveAttrib(t,a),s=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[s]={type:r.type,location:i.getAttribLocation(t,s),locationSize:o}}return e}function Xa(i){return i!==""}function Rc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(y0,x0)}var v0=new Map;function x0(i,t){let e=$t[t];if(e===void 0){let n=v0.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bl(e)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pc(i){return i.replace(b0,M0)}function M0(i,t,e,n){let a="";for(let r=parseInt(t);r<parseInt(e);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Ic(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function S0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function w0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ma:case ga:t="ENVMAP_TYPE_CUBE";break;case Ss:t="ENVMAP_TYPE_CUBE_UV";break}return t}function E0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ga:t="ENVMAP_MODE_REFRACTION";break}return t}function T0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jl:t="ENVMAP_BLENDING_MULTIPLY";break;case xd:t="ENVMAP_BLENDING_MIX";break;case bd:t="ENVMAP_BLENDING_ADD";break}return t}function A0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function R0(i,t,e,n){let a=i.getContext(),r=e.defines,s=e.vertexShader,o=e.fragmentShader,l=S0(e),h=w0(e),c=E0(e),d=T0(e),m=A0(e),p=m0(e),_=g0(r),y=a.createProgram(),g,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Xa).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Xa).join(`
`),f.length>0&&(f+=`
`)):(g=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),f=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?$t.tonemapping_pars_fragment:"",e.toneMapping!==li?f0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,d0("linearToOutputTexel",e.outputColorSpace),p0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),s=bl(s),s=Rc(s,e),s=Cc(s,e),o=bl(o),o=Rc(o,e),o=Cc(o,e),s=Pc(s),o=Pc(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=E+g+s,M=E+f+o,B=Ec(a,a.VERTEX_SHADER,A),x=Ec(a,a.FRAGMENT_SHADER,M);a.attachShader(y,B),a.attachShader(y,x),e.index0AttributeName!==void 0?a.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(y,0,"position"),a.linkProgram(y);function I(D){if(i.debug.checkShaderErrors){let Y=a.getProgramInfoLog(y).trim(),j=a.getShaderInfoLog(B).trim(),Q=a.getShaderInfoLog(x).trim(),st=!0,nt=!0;if(a.getProgramParameter(y,a.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,y,B,x);else{let dt=Ac(a,B,"vertex"),$=Ac(a,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(y,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+dt+`
`+$)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(j===""||Q==="")&&(nt=!1);nt&&(D.diagnostics={runnable:st,programLog:Y,vertexShader:{log:j,prefix:g},fragmentShader:{log:Q,prefix:f}})}a.deleteShader(B),a.deleteShader(x),U=new fa(a,y),w=_0(a,y)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=a.getProgramParameter(y,l0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=B,this.fragmentShader=x,this}var C0=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,a=this._getShaderStage(e),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(t);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sl(t),e.set(t,n)),n}},Sl=class{constructor(t){this.id=C0++,this.code=t,this.usedTimes=0}};function P0(i,t,e,n,a,r,s){let o=new Qa,l=new Ml,h=new Set,c=[],d=a.logarithmicDepthBuffer,m=a.vertexTextures,p=a.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return h.add(w),w===0?"uv":`uv${w}`}function g(w,b,D,Y,j){let Q=Y.fog,st=j.geometry,nt=w.isMeshStandardMaterial?Y.environment:null,dt=(w.isMeshStandardMaterial?e:t).get(w.envMap||nt),$=dt&&dt.mapping===Ss?dt.image.height:null,vt=_[w.type];w.precision!==null&&(p=a.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let St=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,q=St!==void 0?St.length:0,kt=0;st.morphAttributes.position!==void 0&&(kt=1),st.morphAttributes.normal!==void 0&&(kt=2),st.morphAttributes.color!==void 0&&(kt=3);let jt,Z,ht,bt;if(vt){let ne=En[vt];jt=ne.vertexShader,Z=ne.fragmentShader}else jt=w.vertexShader,Z=w.fragmentShader,l.update(w),ht=l.getVertexShaderID(w),bt=l.getFragmentShaderID(w);let gt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Bt=j.isInstancedMesh===!0,Kt=j.isBatchedMesh===!0,de=!!w.map,Yt=!!w.matcap,ve=!!dt,H=!!w.aoMap,He=!!w.lightMap,Jt=!!w.bumpMap,Qt=!!w.normalMap,Dt=!!w.displacementMap,ee=!!w.emissiveMap,Pt=!!w.metalnessMap,C=!!w.roughnessMap,v=w.anisotropy>0,X=w.clearcoat>0,at=w.dispersion>0,rt=w.iridescence>0,it=w.sheen>0,It=w.transmission>0,_t=v&&!!w.anisotropyMap,wt=X&&!!w.clearcoatMap,Zt=X&&!!w.clearcoatNormalMap,ot=X&&!!w.clearcoatRoughnessMap,Mt=rt&&!!w.iridescenceMap,Rt=rt&&!!w.iridescenceThicknessMap,zt=it&&!!w.sheenColorMap,Et=it&&!!w.sheenRoughnessMap,Ft=!!w.specularMap,Vt=!!w.specularColorMap,oe=!!w.specularIntensityMap,O=It&&!!w.transmissionMap,mt=It&&!!w.thicknessMap,J=!!w.gradientMap,et=!!w.alphaMap,pt=w.alphaTest>0,lt=!!w.alphaHash,Wt=!!w.extensions,pe=li;w.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Me={shaderID:vt,shaderType:w.type,shaderName:w.name,vertexShader:jt,fragmentShader:Z,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:bt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Kt,batchingColor:Kt&&j._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&j.instanceColor!==null,instancingMorph:Bt&&j.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Sa,alphaToCoverage:!!w.alphaToCoverage,map:de,matcap:Yt,envMap:ve,envMapMode:ve&&dt.mapping,envMapCubeUVHeight:$,aoMap:H,lightMap:He,bumpMap:Jt,normalMap:Qt,displacementMap:m&&Dt,emissiveMap:ee,normalMapObjectSpace:Qt&&w.normalMapType===Ld,normalMapTangentSpace:Qt&&w.normalMapType===eu,metalnessMap:Pt,roughnessMap:C,anisotropy:v,anisotropyMap:_t,clearcoat:X,clearcoatMap:wt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:ot,dispersion:at,iridescence:rt,iridescenceMap:Mt,iridescenceThicknessMap:Rt,sheen:it,sheenColorMap:zt,sheenRoughnessMap:Et,specularMap:Ft,specularColorMap:Vt,specularIntensityMap:oe,transmission:It,transmissionMap:O,thicknessMap:mt,gradientMap:J,opaque:w.transparent===!1&&w.blending===ca&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:pt,alphaHash:lt,combine:w.combine,mapUv:de&&y(w.map.channel),aoMapUv:H&&y(w.aoMap.channel),lightMapUv:He&&y(w.lightMap.channel),bumpMapUv:Jt&&y(w.bumpMap.channel),normalMapUv:Qt&&y(w.normalMap.channel),displacementMapUv:Dt&&y(w.displacementMap.channel),emissiveMapUv:ee&&y(w.emissiveMap.channel),metalnessMapUv:Pt&&y(w.metalnessMap.channel),roughnessMapUv:C&&y(w.roughnessMap.channel),anisotropyMapUv:_t&&y(w.anisotropyMap.channel),clearcoatMapUv:wt&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&y(w.sheenRoughnessMap.channel),specularMapUv:Ft&&y(w.specularMap.channel),specularColorMapUv:Vt&&y(w.specularColorMap.channel),specularIntensityMapUv:oe&&y(w.specularIntensityMap.channel),transmissionMapUv:O&&y(w.transmissionMap.channel),thicknessMapUv:mt&&y(w.thicknessMap.channel),alphaMapUv:et&&y(w.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Qt||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!st.attributes.uv&&(de||et),fog:!!Q,useFog:w.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ut,skinning:j.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:kt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:de&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===me,decodeVideoTextureEmissive:ee&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===pn,flipSided:w.side===tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Wt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&w.extensions.multiDraw===!0||Kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=h.has(1),Me.vertexUv2s=h.has(2),Me.vertexUv3s=h.has(3),h.clear(),Me}function f(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(E(b,w),A(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function E(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function A(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function M(w){let b=_[w.type],D;if(b){let Y=En[b];D=xf.clone(Y.uniforms)}else D=w.uniforms;return D}function B(w,b){let D;for(let Y=0,j=c.length;Y<j;Y++){let Q=c[Y];if(Q.cacheKey===b){D=Q,++D.usedTimes;break}}return D===void 0&&(D=new R0(i,b,w,r),c.push(D)),D}function x(w){if(--w.usedTimes===0){let b=c.indexOf(w);c[b]=c[c.length-1],c.pop(),w.destroy()}}function I(w){l.remove(w)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:M,acquireProgram:B,releaseProgram:x,releaseShaderCache:I,programs:c,dispose:U}}function I0(){let i=new WeakMap;function t(s){return i.has(s)}function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,l){i.get(s)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:a,dispose:r}}function L0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kc(){let i=[],t=0,e=[],n=[],a=[];function r(){t=0,e.length=0,n.length=0,a.length=0}function s(d,m,p,_,y,g){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:m,material:p,groupOrder:_,renderOrder:d.renderOrder,z:y,group:g},i[t]=f):(f.id=d.id,f.object=d,f.geometry=m,f.material=p,f.groupOrder=_,f.renderOrder=d.renderOrder,f.z=y,f.group=g),t++,f}function o(d,m,p,_,y,g){let f=s(d,m,p,_,y,g);p.transmission>0?n.push(f):p.transparent===!0?a.push(f):e.push(f)}function l(d,m,p,_,y,g){let f=s(d,m,p,_,y,g);p.transmission>0?n.unshift(f):p.transparent===!0?a.unshift(f):e.unshift(f)}function h(d,m){e.length>1&&e.sort(d||L0),n.length>1&&n.sort(m||Lc),a.length>1&&a.sort(m||Lc)}function c(){for(let d=t,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:a,init:r,push:o,unshift:l,finish:c,sort:h}}function k0(){let i=new WeakMap;function t(n,a){let r=i.get(n),s;return r===void 0?(s=new kc,i.set(n,[s])):a>=r.length?(s=new kc,r.push(s)):s=r[a],s}function e(){i=new WeakMap}return{get:t,dispose:e}}function N0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new te};break;case"SpotLight":e={position:new N,direction:new N,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function D0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var U0=0;function B0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function O0(i){let t=new N0,e=D0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new N);let a=new N,r=new fe,s=new fe;function o(h){let c=0,d=0,m=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,_=0,y=0,g=0,f=0,E=0,A=0,M=0,B=0,x=0,I=0;h.sort(B0);for(let w=0,b=h.length;w<b;w++){let D=h[w],Y=D.color,j=D.intensity,Q=D.distance,st=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=Y.r*j,d+=Y.g*j,m+=Y.b*j;else if(D.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(D.sh.coefficients[nt],j);I++}else if(D.isDirectionalLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let dt=D.shadow,$=e.get(D);$.shadowIntensity=dt.intensity,$.shadowBias=dt.bias,$.shadowNormalBias=dt.normalBias,$.shadowRadius=dt.radius,$.shadowMapSize=dt.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=st,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=nt,p++}else if(D.isSpotLight){let nt=t.get(D);nt.position.setFromMatrixPosition(D.matrixWorld),nt.color.copy(Y).multiplyScalar(j),nt.distance=Q,nt.coneCos=Math.cos(D.angle),nt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),nt.decay=D.decay,n.spot[y]=nt;let dt=D.shadow;if(D.map&&(n.spotLightMap[B]=D.map,B++,dt.updateMatrices(D),D.castShadow&&x++),n.spotLightMatrix[y]=dt.matrix,D.castShadow){let $=e.get(D);$.shadowIntensity=dt.intensity,$.shadowBias=dt.bias,$.shadowNormalBias=dt.normalBias,$.shadowRadius=dt.radius,$.shadowMapSize=dt.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=st,M++}y++}else if(D.isRectAreaLight){let nt=t.get(D);nt.color.copy(Y).multiplyScalar(j),nt.halfWidth.set(D.width*.5,0,0),nt.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=nt,g++}else if(D.isPointLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),nt.distance=D.distance,nt.decay=D.decay,D.castShadow){let dt=D.shadow,$=e.get(D);$.shadowIntensity=dt.intensity,$.shadowBias=dt.bias,$.shadowNormalBias=dt.normalBias,$.shadowRadius=dt.radius,$.shadowMapSize=dt.mapSize,$.shadowCameraNear=dt.camera.near,$.shadowCameraFar=dt.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=st,n.pointShadowMatrix[_]=D.shadow.matrix,A++}n.point[_]=nt,_++}else if(D.isHemisphereLight){let nt=t.get(D);nt.skyColor.copy(D.color).multiplyScalar(j),nt.groundColor.copy(D.groundColor).multiplyScalar(j),n.hemi[f]=nt,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=m;let U=n.hash;(U.directionalLength!==p||U.pointLength!==_||U.spotLength!==y||U.rectAreaLength!==g||U.hemiLength!==f||U.numDirectionalShadows!==E||U.numPointShadows!==A||U.numSpotShadows!==M||U.numSpotMaps!==B||U.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=g,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=M+B-x,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=I,U.directionalLength=p,U.pointLength=_,U.spotLength=y,U.rectAreaLength=g,U.hemiLength=f,U.numDirectionalShadows=E,U.numPointShadows=A,U.numSpotShadows=M,U.numSpotMaps=B,U.numLightProbes=I,n.version=U0++)}function l(h,c){let d=0,m=0,p=0,_=0,y=0,g=c.matrixWorldInverse;for(let f=0,E=h.length;f<E;f++){let A=h[f];if(A.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(g),d++}else if(A.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(g),p++}else if(A.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(g),s.identity(),r.copy(A.matrixWorld),r.premultiply(g),s.extractRotation(r),M.halfWidth.set(A.width*.5,0,0),M.halfHeight.set(0,A.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),_++}else if(A.isPointLight){let M=n.point[m];M.position.setFromMatrixPosition(A.matrixWorld),M.position.applyMatrix4(g),m++}else if(A.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(A.matrixWorld),M.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function Nc(i){let t=new O0(i),e=[],n=[];function a(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function s(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function F0(i){let t=new WeakMap;function e(a,r=0){let s=t.get(a),o;return s===void 0?(o=new Nc(i),t.set(a,[o])):r>=s.length?(o=new Nc(i),s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var wl=class extends Ii{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends Ii{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
}`;function V0(i,t,e){let n=new tr,a=new ft,r=new ft,s=new be,o=new wl({depthPacking:Id}),l=new El,h={},c=e.maxTextureSize,d={[hi]:tn,[tn]:hi,[pn]:pn},m=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:z0,fragmentShader:H0}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let _=new Ue;_.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Le(_,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wc;let f=this.type;this.render=function(x,I,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(oi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let j=f!==zn&&this.type===zn,Q=f===zn&&this.type!==zn;for(let st=0,nt=x.length;st<nt;st++){let dt=x[st],$=dt.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",dt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;a.copy($.mapSize);let vt=$.getFrameExtents();if(a.multiply(vt),r.copy($.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(r.x=Math.floor(c/vt.x),a.x=r.x*vt.x,$.mapSize.x=r.x),a.y>c&&(r.y=Math.floor(c/vt.y),a.y=r.y*vt.y,$.mapSize.y=r.y)),$.map===null||j===!0||Q===!0){let q=this.type!==zn?{minFilter:hn,magFilter:hn}:{};$.map!==null&&$.map.dispose(),$.map=new Xn(a.x,a.y,q),$.map.texture.name=dt.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let St=$.getViewportCount();for(let q=0;q<St;q++){let kt=$.getViewport(q);s.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),Y.viewport(s),$.updateMatrices(dt,q),n=$.getFrustum(),M(I,U,$.camera,dt,this.type)}$.isPointLightShadow!==!0&&this.type===zn&&E($,U),$.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(w,b,D)};function E(x,I){let U=t.update(y);m.defines.VSM_SAMPLES!==x.blurSamples&&(m.defines.VSM_SAMPLES=x.blurSamples,p.defines.VSM_SAMPLES=x.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Xn(a.x,a.y)),m.uniforms.shadow_pass.value=x.map.texture,m.uniforms.resolution.value=x.mapSize,m.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(I,null,U,m,y,null),p.uniforms.shadow_pass.value=x.mapPass.texture,p.uniforms.resolution.value=x.mapSize,p.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(I,null,U,p,y,null)}function A(x,I,U,w){let b=null,D=U.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(D!==void 0)b=D;else if(b=U.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let Y=b.uuid,j=I.uuid,Q=h[Y];Q===void 0&&(Q={},h[Y]=Q);let st=Q[j];st===void 0&&(st=b.clone(),Q[j]=st,I.addEventListener("dispose",B)),b=st}if(b.visible=I.visible,b.wireframe=I.wireframe,w===zn?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:d[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Y=i.properties.get(b);Y.light=U}return b}function M(x,I,U,w,b){if(x.visible===!1)return;if(x.layers.test(I.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&b===zn)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,x.matrixWorld);let j=t.update(x),Q=x.material;if(Array.isArray(Q)){let st=j.groups;for(let nt=0,dt=st.length;nt<dt;nt++){let $=st[nt],vt=Q[$.materialIndex];if(vt&&vt.visible){let St=A(x,vt,w,b);x.onBeforeShadow(i,x,I,U,j,St,$),i.renderBufferDirect(U,null,j,St,x,$),x.onAfterShadow(i,x,I,U,j,St,$)}}}else if(Q.visible){let st=A(x,Q,w,b);x.onBeforeShadow(i,x,I,U,j,st,null),i.renderBufferDirect(U,null,j,st,x,null),x.onAfterShadow(i,x,I,U,j,st,null)}}let Y=x.children;for(let j=0,Q=Y.length;j<Q;j++)M(Y[j],I,U,w,b)}function B(x){x.target.removeEventListener("dispose",B);for(let U in h){let w=h[U],b=x.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var G0={[Co]:Po,[Io]:No,[Lo]:Do,[pa]:ko,[Po]:Co,[No]:Io,[Do]:Lo,[ko]:pa};function W0(i,t){function e(){let O=!1,mt=new be,J=null,et=new be(0,0,0,0);return{setMask:function(pt){J!==pt&&!O&&(i.colorMask(pt,pt,pt,pt),J=pt)},setLocked:function(pt){O=pt},setClear:function(pt,lt,Wt,pe,Me){Me===!0&&(pt*=pe,lt*=pe,Wt*=pe),mt.set(pt,lt,Wt,pe),et.equals(mt)===!1&&(i.clearColor(pt,lt,Wt,pe),et.copy(mt))},reset:function(){O=!1,J=null,et.set(-1,0,0,0)}}}function n(){let O=!1,mt=!1,J=null,et=null,pt=null;return{setReversed:function(lt){if(mt!==lt){let Wt=t.get("EXT_clip_control");mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let pe=pt;pt=null,this.setClear(pe)}mt=lt},getReversed:function(){return mt},setTest:function(lt){lt?gt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(lt){J!==lt&&!O&&(i.depthMask(lt),J=lt)},setFunc:function(lt){if(mt&&(lt=G0[lt]),et!==lt){switch(lt){case Co:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case pa:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=lt}},setLocked:function(lt){O=lt},setClear:function(lt){pt!==lt&&(mt&&(lt=1-lt),i.clearDepth(lt),pt=lt)},reset:function(){O=!1,J=null,et=null,pt=null,mt=!1}}}function a(){let O=!1,mt=null,J=null,et=null,pt=null,lt=null,Wt=null,pe=null,Me=null;return{setTest:function(ne){O||(ne?gt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(ne){mt!==ne&&!O&&(i.stencilMask(ne),mt=ne)},setFunc:function(ne,ct,$e){(J!==ne||et!==ct||pt!==$e)&&(i.stencilFunc(ne,ct,$e),J=ne,et=ct,pt=$e)},setOp:function(ne,ct,$e){(lt!==ne||Wt!==ct||pe!==$e)&&(i.stencilOp(ne,ct,$e),lt=ne,Wt=ct,pe=$e)},setLocked:function(ne){O=ne},setClear:function(ne){Me!==ne&&(i.clearStencil(ne),Me=ne)},reset:function(){O=!1,mt=null,J=null,et=null,pt=null,lt=null,Wt=null,pe=null,Me=null}}}let r=new e,s=new n,o=new a,l=new WeakMap,h=new WeakMap,c={},d={},m=new WeakMap,p=[],_=null,y=!1,g=null,f=null,E=null,A=null,M=null,B=null,x=null,I=new te(0,0,0),U=0,w=!1,b=null,D=null,Y=null,j=null,Q=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,dt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec($)[1]),nt=dt>=1):$.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),nt=dt>=2);let vt=null,St={},q=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),jt=new be().fromArray(q),Z=new be().fromArray(kt);function ht(O,mt,J,et){let pt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(O,lt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<J;Wt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(mt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return lt}let bt={};bt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),s.setFunc(pa),Jt(!1),Qt(Dh),gt(i.CULL_FACE),H(oi);function gt(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function Ut(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function Bt(O,mt){return d[O]!==mt?(i.bindFramebuffer(O,mt),d[O]=mt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Kt(O,mt){let J=p,et=!1;if(O){J=m.get(mt),J===void 0&&(J=[],m.set(mt,J));let pt=O.textures;if(J.length!==pt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Wt=pt.length;lt<Wt;lt++)J[lt]=i.COLOR_ATTACHMENT0+lt;J.length=pt.length,et=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,et=!0);et&&i.drawBuffers(J)}function de(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Yt={[wi]:i.FUNC_ADD,[id]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};Yt[rd]=i.MIN,Yt[sd]=i.MAX;let ve={[od]:i.ZERO,[ld]:i.ONE,[hd]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[md]:i.SRC_ALPHA_SATURATE,[fd]:i.DST_COLOR,[ud]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[Ro]:i.ONE_MINUS_SRC_ALPHA,[pd]:i.ONE_MINUS_DST_COLOR,[dd]:i.ONE_MINUS_DST_ALPHA,[gd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[yd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function H(O,mt,J,et,pt,lt,Wt,pe,Me,ne){if(O===oi){y===!0&&(Ut(i.BLEND),y=!1);return}if(y===!1&&(gt(i.BLEND),y=!0),O!==nd){if(O!==g||ne!==w){if((f!==wi||M!==wi)&&(i.blendEquation(i.FUNC_ADD),f=wi,M=wi),ne)switch(O){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uh:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}E=null,A=null,B=null,x=null,I.set(0,0,0),U=0,g=O,w=ne}return}pt=pt||mt,lt=lt||J,Wt=Wt||et,(mt!==f||pt!==M)&&(i.blendEquationSeparate(Yt[mt],Yt[pt]),f=mt,M=pt),(J!==E||et!==A||lt!==B||Wt!==x)&&(i.blendFuncSeparate(ve[J],ve[et],ve[lt],ve[Wt]),E=J,A=et,B=lt,x=Wt),(pe.equals(I)===!1||Me!==U)&&(i.blendColor(pe.r,pe.g,pe.b,Me),I.copy(pe),U=Me),g=O,w=!1}function He(O,mt){O.side===pn?Ut(i.CULL_FACE):gt(i.CULL_FACE);let J=O.side===tn;mt&&(J=!J),Jt(J),O.blending===ca&&O.transparent===!1?H(oi):H(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),r.setMask(O.colorWrite);let et=O.stencilWrite;o.setTest(et),et&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ee(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function Qt(O){O!==Qu?(gt(i.CULL_FACE),O!==D&&(O===Dh?i.cullFace(i.BACK):O===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),D=O}function Dt(O){O!==Y&&(nt&&i.lineWidth(O),Y=O)}function ee(O,mt,J){O?(gt(i.POLYGON_OFFSET_FILL),(j!==mt||Q!==J)&&(i.polygonOffset(mt,J),j=mt,Q=J)):Ut(i.POLYGON_OFFSET_FILL)}function Pt(O){O?gt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function C(O){O===void 0&&(O=i.TEXTURE0+st-1),vt!==O&&(i.activeTexture(O),vt=O)}function v(O,mt,J){J===void 0&&(vt===null?J=i.TEXTURE0+st-1:J=vt);let et=St[J];et===void 0&&(et={type:void 0,texture:void 0},St[J]=et),(et.type!==O||et.texture!==mt)&&(vt!==J&&(i.activeTexture(J),vt=J),i.bindTexture(O,mt||bt[O]),et.type=O,et.texture=mt)}function X(){let O=St[vt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(O){jt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),jt.copy(O))}function Et(O){Z.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function Ft(O,mt){let J=h.get(mt);J===void 0&&(J=new WeakMap,h.set(mt,J));let et=J.get(O);et===void 0&&(et=i.getUniformBlockIndex(mt,O.name),J.set(O,et))}function Vt(O,mt){let et=h.get(mt).get(O);l.get(mt)!==et&&(i.uniformBlockBinding(mt,et,O.__bindingPointIndex),l.set(mt,et))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},vt=null,St={},d={},m=new WeakMap,p=[],_=null,y=!1,g=null,f=null,E=null,A=null,M=null,B=null,x=null,I=new te(0,0,0),U=0,w=!1,b=null,D=null,Y=null,j=null,Q=null,jt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:gt,disable:Ut,bindFramebuffer:Bt,drawBuffers:Kt,useProgram:de,setBlending:H,setMaterial:He,setFlipSided:Jt,setCullFace:Qt,setLineWidth:Dt,setPolygonOffset:ee,setScissorTest:Pt,activeTexture:C,bindTexture:v,unbindTexture:X,compressedTexImage2D:at,compressedTexImage3D:rt,texImage2D:Mt,texImage3D:Rt,updateUBOMapping:Ft,uniformBlockBinding:Vt,texStorage2D:Zt,texStorage3D:ot,texSubImage2D:it,texSubImage3D:It,compressedTexSubImage2D:_t,compressedTexSubImage3D:wt,scissor:zt,viewport:Et,reset:oe}}function Dc(i,t,e,n){let a=X0(n);switch(e){case qc:return i*t;case Jc:return i*t;case Zc:return i*t*2;case eh:return i*t/a.components*a.byteLength;case nh:return i*t/a.components*a.byteLength;case Qc:return i*t*2/a.components*a.byteLength;case ih:return i*t*2/a.components*a.byteLength;case $c:return i*t*3/a.components*a.byteLength;case Mn:return i*t*4/a.components*a.byteLength;case ah:return i*t*4/a.components*a.byteLength;case zr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Go:return Math.max(i,16)*Math.max(t,8)/4;case zo:case Vo:return Math.max(i,8)*Math.max(t,8)/2;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wr:case ol:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tu:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X0(i){switch(i){case Gn:case Kc:return{byteLength:1,components:1};case Ja:case jc:case sr:return{byteLength:2,components:1};case Ql:case th:return{byteLength:2,components:4};case Ci:case Zl:case An:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function K0(i,t,e,n,a,r,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ft,c=new WeakMap,d,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,v){return p?new OffscreenCanvas(C,v):jr("canvas")}function y(C,v,X){let at=1,rt=Pt(C);if((rt.width>X||rt.height>X)&&(at=X/Math.max(rt.width,rt.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let it=Math.floor(at*rt.width),It=Math.floor(at*rt.height);d===void 0&&(d=_(it,It));let _t=v?_(it,It):d;return _t.width=it,_t.height=It,_t.getContext("2d").drawImage(C,0,0,it,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+it+"x"+It+")."),_t}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,v,X,at,rt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it=v;if(v===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),v===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),v===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),v===i.RGBA){let It=rt?ws:se.getTransfer(at);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=It===me?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(C,v){let X;return C?v===null||v===Ci||v===_a?X=i.DEPTH24_STENCIL8:v===An?X=i.DEPTH32F_STENCIL8:v===Ja&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ci||v===_a?X=i.DEPTH_COMPONENT24:v===An?X=i.DEPTH_COMPONENT32F:v===Ja&&(X=i.DEPTH_COMPONENT16),X}function B(C,v){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==Tn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function x(C){let v=C.target;v.removeEventListener("dispose",x),U(v),v.isVideoTexture&&c.delete(v)}function I(C){let v=C.target;v.removeEventListener("dispose",I),b(v)}function U(C){let v=n.get(C);if(v.__webglInit===void 0)return;let X=C.source,at=m.get(X);if(at){let rt=at[v.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(C),Object.keys(at).length===0&&m.delete(X)}n.remove(C)}function w(C){let v=n.get(C);i.deleteTexture(v.__webglTexture);let X=C.source,at=m.get(X);delete at[v.__cacheKey],s.memory.textures--}function b(C){let v=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(v.__webglFramebuffer[at]))for(let rt=0;rt<v.__webglFramebuffer[at].length;rt++)i.deleteFramebuffer(v.__webglFramebuffer[at][rt]);else i.deleteFramebuffer(v.__webglFramebuffer[at]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[at])}else{if(Array.isArray(v.__webglFramebuffer))for(let at=0;at<v.__webglFramebuffer.length;at++)i.deleteFramebuffer(v.__webglFramebuffer[at]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let at=0;at<v.__webglColorRenderbuffer.length;at++)v.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[at]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let X=C.textures;for(let at=0,rt=X.length;at<rt;at++){let it=n.get(X[at]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),s.memory.textures--),n.remove(X[at])}n.remove(C)}let D=0;function Y(){D=0}function j(){let C=D;return C>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+a.maxTextures),D+=1,C}function Q(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function st(C,v){let X=n.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){let at=C.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,C,v);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function nt(C,v){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Z(X,C,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function dt(C,v){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Z(X,C,v);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function $(C,v){let X=n.get(C);if(C.version>0&&X.__version!==C.version){ht(X,C,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let vt={[Oo]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},St={[hn]:i.NEAREST,[Cd]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Ys]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},q={[kd]:i.NEVER,[Fd]:i.ALWAYS,[Nd]:i.LESS,[nu]:i.LEQUAL,[Dd]:i.EQUAL,[Od]:i.GEQUAL,[Ud]:i.GREATER,[Bd]:i.NOTEQUAL};function kt(C,v){if(v.type===An&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Tn||v.magFilter===Ys||v.magFilter===gr||v.magFilter===Ri||v.minFilter===Tn||v.minFilter===Ys||v.minFilter===gr||v.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,vt[v.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,vt[v.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,vt[v.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,St[v.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,St[v.minFilter]),v.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,q[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===hn||v.minFilter!==gr&&v.minFilter!==Ri||v.type===An&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function jt(C,v){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",x));let at=v.source,rt=m.get(at);rt===void 0&&(rt={},m.set(at,rt));let it=Q(v);if(it!==C.__cacheKey){rt[it]===void 0&&(rt[it]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,X=!0),rt[it].usedTimes++;let It=rt[C.__cacheKey];It!==void 0&&(rt[C.__cacheKey].usedTimes--,It.usedTimes===0&&w(v)),C.__cacheKey=it,C.__webglTexture=rt[it].texture}return X}function Z(C,v,X){let at=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(at=i.TEXTURE_3D);let rt=jt(C,v),it=v.source;e.bindTexture(at,C.__webglTexture,i.TEXTURE0+X);let It=n.get(it);if(it.version!==It.__version||rt===!0){e.activeTexture(i.TEXTURE0+X);let _t=se.getPrimaries(se.workingColorSpace),wt=v.colorSpace===si?null:se.getPrimaries(v.colorSpace),Zt=v.colorSpace===si||_t===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let ot=y(v.image,!1,a.maxTextureSize);ot=ee(v,ot);let Mt=r.convert(v.format,v.colorSpace),Rt=r.convert(v.type),zt=A(v.internalFormat,Mt,Rt,v.colorSpace,v.isVideoTexture);kt(at,v);let Et,Ft=v.mipmaps,Vt=v.isVideoTexture!==!0,oe=It.__version===void 0||rt===!0,O=it.dataReady,mt=B(v,ot);if(v.isDepthTexture)zt=M(v.format===ya,v.type),oe&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,zt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,zt,ot.width,ot.height,0,Mt,Rt,null));else if(v.isDataTexture)if(Ft.length>0){Vt&&oe&&e.texStorage2D(i.TEXTURE_2D,mt,zt,Ft[0].width,Ft[0].height);for(let J=0,et=Ft.length;J<et;J++)Et=Ft[J],Vt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Et.width,Et.height,Mt,Rt,Et.data):e.texImage2D(i.TEXTURE_2D,J,zt,Et.width,Et.height,0,Mt,Rt,Et.data);v.generateMipmaps=!1}else Vt?(oe&&e.texStorage2D(i.TEXTURE_2D,mt,zt,ot.width,ot.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Mt,Rt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,zt,ot.width,ot.height,0,Mt,Rt,ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Vt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,zt,Ft[0].width,Ft[0].height,ot.depth);for(let J=0,et=Ft.length;J<et;J++)if(Et=Ft[J],v.format!==Mn)if(Mt!==null)if(Vt){if(O)if(v.layerUpdates.size>0){let pt=Dc(Et.width,Et.height,v.format,v.type);for(let lt of v.layerUpdates){let Wt=Et.data.subarray(lt*pt/Et.data.BYTES_PER_ELEMENT,(lt+1)*pt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,lt,Et.width,Et.height,1,Mt,Wt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ot.depth,Mt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,zt,Et.width,Et.height,ot.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ot.depth,Mt,Rt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,zt,Et.width,Et.height,ot.depth,0,Mt,Rt,Et.data)}else{Vt&&oe&&e.texStorage2D(i.TEXTURE_2D,mt,zt,Ft[0].width,Ft[0].height);for(let J=0,et=Ft.length;J<et;J++)Et=Ft[J],v.format!==Mn?Mt!==null?Vt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Et.width,Et.height,Mt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,J,zt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Et.width,Et.height,Mt,Rt,Et.data):e.texImage2D(i.TEXTURE_2D,J,zt,Et.width,Et.height,0,Mt,Rt,Et.data)}else if(v.isDataArrayTexture)if(Vt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,zt,ot.width,ot.height,ot.depth),O)if(v.layerUpdates.size>0){let J=Dc(ot.width,ot.height,v.format,v.type);for(let et of v.layerUpdates){let pt=ot.data.subarray(et*J/ot.data.BYTES_PER_ELEMENT,(et+1)*J/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,Mt,Rt,pt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Rt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,ot.width,ot.height,ot.depth,0,Mt,Rt,ot.data);else if(v.isData3DTexture)Vt?(oe&&e.texStorage3D(i.TEXTURE_3D,mt,zt,ot.width,ot.height,ot.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Rt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,zt,ot.width,ot.height,ot.depth,0,Mt,Rt,ot.data);else if(v.isFramebufferTexture){if(oe)if(Vt)e.texStorage2D(i.TEXTURE_2D,mt,zt,ot.width,ot.height);else{let J=ot.width,et=ot.height;for(let pt=0;pt<mt;pt++)e.texImage2D(i.TEXTURE_2D,pt,zt,J,et,0,Mt,Rt,null),J>>=1,et>>=1}}else if(Ft.length>0){if(Vt&&oe){let J=Pt(Ft[0]);e.texStorage2D(i.TEXTURE_2D,mt,zt,J.width,J.height)}for(let J=0,et=Ft.length;J<et;J++)Et=Ft[J],Vt?O&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Mt,Rt,Et):e.texImage2D(i.TEXTURE_2D,J,zt,Mt,Rt,Et);v.generateMipmaps=!1}else if(Vt){if(oe){let J=Pt(ot);e.texStorage2D(i.TEXTURE_2D,mt,zt,J.width,J.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Rt,ot)}else e.texImage2D(i.TEXTURE_2D,0,zt,Mt,Rt,ot);g(v)&&f(at),It.__version=it.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ht(C,v,X){if(v.image.length!==6)return;let at=jt(C,v),rt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let it=n.get(rt);if(rt.version!==it.__version||at===!0){e.activeTexture(i.TEXTURE0+X);let It=se.getPrimaries(se.workingColorSpace),_t=v.colorSpace===si?null:se.getPrimaries(v.colorSpace),wt=v.colorSpace===si||It===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Zt=v.isCompressedTexture||v.image[0].isCompressedTexture,ot=v.image[0]&&v.image[0].isDataTexture,Mt=[];for(let et=0;et<6;et++)!Zt&&!ot?Mt[et]=y(v.image[et],!0,a.maxCubemapSize):Mt[et]=ot?v.image[et].image:v.image[et],Mt[et]=ee(v,Mt[et]);let Rt=Mt[0],zt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),Ft=A(v.internalFormat,zt,Et,v.colorSpace),Vt=v.isVideoTexture!==!0,oe=it.__version===void 0||at===!0,O=rt.dataReady,mt=B(v,Rt);kt(i.TEXTURE_CUBE_MAP,v);let J;if(Zt){Vt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ft,Rt.width,Rt.height);for(let et=0;et<6;et++){J=Mt[et].mipmaps;for(let pt=0;pt<J.length;pt++){let lt=J[pt];v.format!==Mn?zt!==null?Vt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,0,0,lt.width,lt.height,zt,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,Ft,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,0,0,lt.width,lt.height,zt,Et,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,Ft,lt.width,lt.height,0,zt,Et,lt.data)}}}else{if(J=v.mipmaps,Vt&&oe){J.length>0&&mt++;let et=Pt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ft,et.width,et.height)}for(let et=0;et<6;et++)if(ot){Vt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Mt[et].width,Mt[et].height,zt,Et,Mt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ft,Mt[et].width,Mt[et].height,0,zt,Et,Mt[et].data);for(let pt=0;pt<J.length;pt++){let Wt=J[pt].image[et].image;Vt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,0,0,Wt.width,Wt.height,zt,Et,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,Ft,Wt.width,Wt.height,0,zt,Et,Wt.data)}}else{Vt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,zt,Et,Mt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ft,zt,Et,Mt[et]);for(let pt=0;pt<J.length;pt++){let lt=J[pt];Vt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,0,0,zt,Et,lt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,Ft,zt,Et,lt.image[et])}}}g(v)&&f(i.TEXTURE_CUBE_MAP),it.__version=rt.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function bt(C,v,X,at,rt,it){let It=r.convert(X.format,X.colorSpace),_t=r.convert(X.type),wt=A(X.internalFormat,It,_t,X.colorSpace),Zt=n.get(v),ot=n.get(X);if(ot.__renderTarget=v,!Zt.__hasExternalTextures){let Mt=Math.max(1,v.width>>it),Rt=Math.max(1,v.height>>it);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,it,wt,Mt,Rt,v.depth,0,It,_t,null):e.texImage2D(rt,it,wt,Mt,Rt,0,It,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Qt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,rt,ot.__webglTexture,0,Jt(v)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,rt,ot.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(C,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),v.depthBuffer){let at=v.depthTexture,rt=at&&at.isDepthTexture?at.type:null,it=M(v.stencilBuffer,rt),It=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=Jt(v);Qt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,it,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,it,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,it,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,C)}else{let at=v.textures;for(let rt=0;rt<at.length;rt++){let it=at[rt],It=r.convert(it.format,it.colorSpace),_t=r.convert(it.type),wt=A(it.internalFormat,It,_t,it.colorSpace),Zt=Jt(v);X&&Qt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,wt,v.width,v.height):Qt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,wt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,wt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(v.depthTexture);at.__renderTarget=v,(!at.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),st(v.depthTexture,0);let rt=at.__webglTexture,it=Jt(v);if(v.depthTexture.format===ua)Qt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(v.depthTexture.format===ya)Qt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Bt(C){let v=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let at=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),at){let rt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,at.removeEventListener("dispose",rt)};at.addEventListener("dispose",rt),v.__depthDisposeCallback=rt}v.__boundDepthTexture=at}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ut(v.__webglFramebuffer,C)}else if(X){v.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[at]),v.__webglDepthbuffer[at]===void 0)v.__webglDepthbuffer[at]=i.createRenderbuffer(),gt(v.__webglDepthbuffer[at],C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),gt(v.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(C,v,X){let at=n.get(C);v!==void 0&&bt(at.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Bt(C)}function de(C){let v=C.texture,X=n.get(C),at=n.get(v);C.addEventListener("dispose",I);let rt=C.textures,it=C.isWebGLCubeRenderTarget===!0,It=rt.length>1;if(It||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=v.version,s.memory.textures++),it){X.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer[_t]=[];for(let wt=0;wt<v.mipmaps.length;wt++)X.__webglFramebuffer[_t][wt]=i.createFramebuffer()}else X.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer=[];for(let _t=0;_t<v.mipmaps.length;_t++)X.__webglFramebuffer[_t]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(It)for(let _t=0,wt=rt.length;_t<wt;_t++){let Zt=n.get(rt[_t]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),s.memory.textures++)}if(C.samples>0&&Qt(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _t=0;_t<rt.length;_t++){let wt=rt[_t];X.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[_t]);let Zt=r.convert(wt.format,wt.colorSpace),ot=r.convert(wt.type),Mt=A(wt.internalFormat,Zt,ot,wt.colorSpace,C.isXRRenderTarget===!0),Rt=Jt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,Mt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,X.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),kt(i.TEXTURE_CUBE_MAP,v);for(let _t=0;_t<6;_t++)if(v.mipmaps&&v.mipmaps.length>0)for(let wt=0;wt<v.mipmaps.length;wt++)bt(X.__webglFramebuffer[_t][wt],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt);else bt(X.__webglFramebuffer[_t],C,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(v)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let _t=0,wt=rt.length;_t<wt;_t++){let Zt=rt[_t],ot=n.get(Zt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),kt(i.TEXTURE_2D,Zt),bt(X.__webglFramebuffer,C,Zt,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),g(Zt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_t=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,at.__webglTexture),kt(_t,v),v.mipmaps&&v.mipmaps.length>0)for(let wt=0;wt<v.mipmaps.length;wt++)bt(X.__webglFramebuffer[wt],C,v,i.COLOR_ATTACHMENT0,_t,wt);else bt(X.__webglFramebuffer,C,v,i.COLOR_ATTACHMENT0,_t,0);g(v)&&f(_t),e.unbindTexture()}C.depthBuffer&&Bt(C)}function Yt(C){let v=C.textures;for(let X=0,at=v.length;X<at;X++){let rt=v[X];if(g(rt)){let it=E(C),It=n.get(rt).__webglTexture;e.bindTexture(it,It),f(it),e.unbindTexture()}}}let ve=[],H=[];function He(C){if(C.samples>0){if(Qt(C)===!1){let v=C.textures,X=C.width,at=C.height,rt=i.COLOR_BUFFER_BIT,it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(C),_t=v.length>1;if(_t)for(let wt=0;wt<v.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let wt=0;wt<v.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[wt]);let Zt=n.get(v[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,X,at,0,0,X,at,rt,i.NEAREST),l===!0&&(ve.length=0,H.length=0,ve.push(i.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ve.push(it),H.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let wt=0;wt<v.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,It.__webglColorRenderbuffer[wt]);let Zt=n.get(v[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let v=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Jt(C){return Math.min(a.maxSamples,C.samples)}function Qt(C){let v=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Dt(C){let v=s.render.frame;c.get(C)!==v&&(c.set(C,v),C.update())}function ee(C,v){let X=C.colorSpace,at=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Sa&&X!==si&&(se.getTransfer(X)===me?(at!==Mn||rt!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),v}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=j,this.resetTextureUnits=Y,this.setTexture2D=st,this.setTexture2DArray=nt,this.setTexture3D=dt,this.setTextureCube=$,this.rebindTextures=Kt,this.setupRenderTarget=de,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Qt}function j0(i,t){function e(n,a=si){let r,s=se.getTransfer(a);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return i.BYTE;if(n===jc)return i.SHORT;if(n===Ja)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===sr)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===$c)return i.RGB;if(n===Mn)return i.RGBA;if(n===Jc)return i.LUMINANCE;if(n===Zc)return i.LUMINANCE_ALPHA;if(n===ua)return i.DEPTH_COMPONENT;if(n===ya)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===nh)return i.RED_INTEGER;if(n===Qc)return i.RG;if(n===ih)return i.RG_INTEGER;if(n===ah)return i.RGBA_INTEGER;if(n===zr||n===Hr||n===Vr||n===Gr)if(s===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===Ho||n===Vo||n===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return s===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===Yo||n===qo||n===$o||n===Jo||n===Zo||n===Qo||n===tl||n===el||n===nl||n===il||n===al||n===rl||n===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zo)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return s===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===ol||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wr)return s===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tu||n===hl||n===cl||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_a?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ha=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},Ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ha,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ha,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ha,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){s=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),f=this._getHandJoint(h,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],m=c.position.distanceTo(d.position),p=.02,_=.005;h.inputState.pinching&&m>p+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=p-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ha;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$0=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let a=new en,r=t.properties.get(a);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:q0,fragmentShader:$0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rl=class extends Wn{constructor(t,e){super();let n=this,a=null,r=1,s=null,o="local-floor",l=1,h=null,c=null,d=null,m=null,p=null,_=null,y=new Al,g=e.getContextAttributes(),f=null,E=null,A=[],M=[],B=new ft,x=null,I=new je;I.viewport=new be;let U=new je;U.viewport=new be;let w=[I,U],b=new Tl,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ht=A[Z];return ht===void 0&&(ht=new Ya,A[Z]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Z){let ht=A[Z];return ht===void 0&&(ht=new Ya,A[Z]=ht),ht.getGripSpace()},this.getHand=function(Z){let ht=A[Z];return ht===void 0&&(ht=new Ya,A[Z]=ht),ht.getHandSpace()};function j(Z){let ht=M.indexOf(Z.inputSource);if(ht===-1)return;let bt=A[ht];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,h||s),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Q(){a.removeEventListener("select",j),a.removeEventListener("selectstart",j),a.removeEventListener("selectend",j),a.removeEventListener("squeeze",j),a.removeEventListener("squeezestart",j),a.removeEventListener("squeezeend",j),a.removeEventListener("end",Q),a.removeEventListener("inputsourceschange",st);for(let Z=0;Z<A.length;Z++){let ht=M[Z];ht!==null&&(M[Z]=null,A[Z].disconnect(ht))}D=null,Y=null,y.reset(),t.setRenderTarget(f),p=null,m=null,d=null,a=null,E=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||s},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(f=t.getRenderTarget(),a.addEventListener("select",j),a.addEventListener("selectstart",j),a.addEventListener("selectend",j),a.addEventListener("squeeze",j),a.addEventListener("squeezestart",j),a.addEventListener("squeezeend",j),a.addEventListener("end",Q),a.addEventListener("inputsourceschange",st),g.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(B),a.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,e,ht),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Xn(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,bt=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?ya:ua,bt=g.stencil?_a:Ci);let Ut={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};d=new XRWebGLBinding(a,e),m=d.createProjectionLayer(Ut),a.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),E=new Xn(m.textureWidth,m.textureHeight,{format:Mn,type:Gn,depthTexture:new ns(m.textureWidth,m.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,s=await a.requestReferenceSpace(o),jt.setContext(a),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function st(Z){for(let ht=0;ht<Z.removed.length;ht++){let bt=Z.removed[ht],gt=M.indexOf(bt);gt>=0&&(M[gt]=null,A[gt].disconnect(bt))}for(let ht=0;ht<Z.added.length;ht++){let bt=Z.added[ht],gt=M.indexOf(bt);if(gt===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=M.length){M.push(bt),gt=Bt;break}else if(M[Bt]===null){M[Bt]=bt,gt=Bt;break}if(gt===-1)break}let Ut=A[gt];Ut&&Ut.connect(bt)}}let nt=new N,dt=new N;function $(Z,ht,bt){nt.setFromMatrixPosition(ht.matrixWorld),dt.setFromMatrixPosition(bt.matrixWorld);let gt=nt.distanceTo(dt),Ut=ht.projectionMatrix.elements,Bt=bt.projectionMatrix.elements,Kt=Ut[14]/(Ut[10]-1),de=Ut[14]/(Ut[10]+1),Yt=(Ut[9]+1)/Ut[5],ve=(Ut[9]-1)/Ut[5],H=(Ut[8]-1)/Ut[0],He=(Bt[8]+1)/Bt[0],Jt=Kt*H,Qt=Kt*He,Dt=gt/(-H+He),ee=Dt*-H;if(ht.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ee),Z.translateZ(Dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ut[10]===-1)Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Pt=Kt+Dt,C=de+Dt,v=Jt-ee,X=Qt+(gt-ee),at=Yt*de/C*Pt,rt=ve*de/C*Pt;Z.projectionMatrix.makePerspective(v,X,at,rt,Pt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function vt(Z,ht){ht===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ht.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let ht=Z.near,bt=Z.far;y.texture!==null&&(y.depthNear>0&&(ht=y.depthNear),y.depthFar>0&&(bt=y.depthFar)),b.near=U.near=I.near=ht,b.far=U.far=I.far=bt,(D!==b.near||Y!==b.far)&&(a.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,Y=b.far),I.layers.mask=Z.layers.mask|2,U.layers.mask=Z.layers.mask|4,b.layers.mask=I.layers.mask|U.layers.mask;let gt=Z.parent,Ut=b.cameras;vt(b,gt);for(let Bt=0;Bt<Ut.length;Bt++)vt(Ut[Bt],gt);Ut.length===2?$(b,I,U):b.projectionMatrix.copy(I.projectionMatrix),St(Z,b,gt)};function St(Z,ht,bt){bt===null?Z.matrix.copy(ht.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ht.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ht.projectionMatrix),Z.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Za*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(Z){l=Z,m!==null&&(m.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let q=null;function kt(Z,ht){if(c=ht.getViewerPose(h||s),_=ht,c!==null){let bt=c.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let gt=!1;bt.length!==b.cameras.length&&(b.cameras.length=0,gt=!0);for(let Bt=0;Bt<bt.length;Bt++){let Kt=bt[Bt],de=null;if(p!==null)de=p.getViewport(Kt);else{let ve=d.getViewSubImage(m,Kt);de=ve.viewport,Bt===0&&(t.setRenderTargetTextures(E,ve.colorTexture,m.ignoreDepthValues?void 0:ve.depthStencilTexture),t.setRenderTarget(E))}let Yt=w[Bt];Yt===void 0&&(Yt=new je,Yt.layers.enable(Bt),Yt.viewport=new be,w[Bt]=Yt),Yt.matrix.fromArray(Kt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Kt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(de.x,de.y,de.width,de.height),Bt===0&&(b.matrix.copy(Yt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),gt===!0&&b.cameras.push(Yt)}let Ut=a.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let Bt=d.getDepthInformation(bt[0]);Bt&&Bt.isValid&&Bt.texture&&y.init(t,Bt,a.renderState)}}for(let bt=0;bt<A.length;bt++){let gt=M[bt],Ut=A[bt];gt!==null&&Ut!==void 0&&Ut.update(gt,ht,h||s)}q&&q(Z,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),_=null}let jt=new lu;jt.setAnimationLoop(kt),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},Mi=new Rn,J0=new fe;function Z0(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,ou(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function a(g,f,E,A,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),c(g,f)):f.isMeshStandardMaterial?(r(g,f),m(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),_(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(s(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,E,A):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===tn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===tn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let E=t.get(f),A=E.envMap,M=E.envMapRotation;A&&(g.envMap.value=A,Mi.copy(M),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),g.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(Mi)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function s(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,E,A){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*E,g.scale.value=A*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function m(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,E){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let E=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Q0(i,t,e,n){let a={},r={},s=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,A){let M=A.program;n.uniformBlockBinding(E,M)}function h(E,A){let M=a[E.id];M===void 0&&(_(E),M=c(E),a[E.id]=M,E.addEventListener("dispose",g));let B=A.program;n.updateUBOMapping(E,B);let x=t.render.frame;r[E.id]!==x&&(m(E),r[E.id]=x)}function c(E){let A=d();E.__bindingPointIndex=A;let M=i.createBuffer(),B=E.__size,x=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,B,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,M),M}function d(){for(let E=0;E<o;E++)if(s.indexOf(E)===-1)return s.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(E){let A=a[E.id],M=E.uniforms,B=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let x=0,I=M.length;x<I;x++){let U=Array.isArray(M[x])?M[x]:[M[x]];for(let w=0,b=U.length;w<b;w++){let D=U[w];if(p(D,x,w,B)===!0){let Y=D.__offset,j=Array.isArray(D.value)?D.value:[D.value],Q=0;for(let st=0;st<j.length;st++){let nt=j[st],dt=y(nt);typeof nt=="number"||typeof nt=="boolean"?(D.__data[0]=nt,i.bufferSubData(i.UNIFORM_BUFFER,Y+Q,D.__data)):nt.isMatrix3?(D.__data[0]=nt.elements[0],D.__data[1]=nt.elements[1],D.__data[2]=nt.elements[2],D.__data[3]=0,D.__data[4]=nt.elements[3],D.__data[5]=nt.elements[4],D.__data[6]=nt.elements[5],D.__data[7]=0,D.__data[8]=nt.elements[6],D.__data[9]=nt.elements[7],D.__data[10]=nt.elements[8],D.__data[11]=0):(nt.toArray(D.__data,Q),Q+=dt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,A,M,B){let x=E.value,I=A+"_"+M;if(B[I]===void 0)return typeof x=="number"||typeof x=="boolean"?B[I]=x:B[I]=x.clone(),!0;{let U=B[I];if(typeof x=="number"||typeof x=="boolean"){if(U!==x)return B[I]=x,!0}else if(U.equals(x)===!1)return U.copy(x),!0}return!1}function _(E){let A=E.uniforms,M=0,B=16;for(let I=0,U=A.length;I<U;I++){let w=Array.isArray(A[I])?A[I]:[A[I]];for(let b=0,D=w.length;b<D;b++){let Y=w[b],j=Array.isArray(Y.value)?Y.value:[Y.value];for(let Q=0,st=j.length;Q<st;Q++){let nt=j[Q],dt=y(nt),$=M%B,vt=$%dt.boundary,St=$+vt;M+=vt,St!==0&&B-St<dt.storage&&(M+=B-St),Y.__data=new Float32Array(dt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=M,M+=dt.storage}}}let x=M%B;return x>0&&(M+=B-x),E.__size=M,E.__cache={},this}function y(E){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=48,A.storage=48):E.isMatrix4?(A.boundary=64,A.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),A}function g(E){let A=E.target;A.removeEventListener("dispose",g);let M=s.indexOf(A.__bindingPointIndex);s.splice(M,1),i.deleteBuffer(a[A.id]),delete a[A.id],delete r[A.id]}function f(){for(let E in a)i.deleteBuffer(a[E]);s=[],a={},r={}}return{bind:l,update:h,dispose:f}}var is=class{constructor(t={}){let{canvas:e=nf(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let _=new Uint32Array(4),y=new Int32Array(4),g=null,f=null,E=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=li,this.toneMappingExposure=1;let M=this,B=!1,x=0,I=0,U=null,w=-1,b=null,D=new be,Y=new be,j=null,Q=new te(0),st=0,nt=e.width,dt=e.height,$=1,vt=null,St=null,q=new be(0,0,nt,dt),kt=new be(0,0,nt,dt),jt=!1,Z=new tr,ht=!1,bt=!1,gt=new fe,Ut=new fe,Bt=new N,Kt=new be,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function ve(){return U===null?$:1}let H=n;function He(S,z){return e.getContext(S,z)}try{let S={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$l}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),H===null){let z="webgl2";if(H=He(z,S),H===null)throw He(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Jt,Qt,Dt,ee,Pt,C,v,X,at,rt,it,It,_t,wt,Zt,ot,Mt,Rt,zt,Et,Ft,Vt,oe,O;function mt(){Jt=new mg(H),Jt.init(),Vt=new j0(H,Jt),Qt=new hg(H,Jt,t,Vt),Dt=new W0(H,Jt),Qt.reverseDepthBuffer&&m&&Dt.buffers.depth.setReversed(!0),ee=new yg(H),Pt=new I0,C=new K0(H,Jt,Dt,Pt,Qt,Vt,ee),v=new ug(M),X=new pg(M),at=new Ef(H),oe=new og(H,at),rt=new gg(H,at,ee,oe),it=new xg(H,rt,at,ee),zt=new vg(H,Qt,C),ot=new cg(Pt),It=new P0(M,v,X,Jt,Qt,oe,ot),_t=new Z0(M,Pt),wt=new k0,Zt=new F0(Jt),Rt=new sg(M,v,X,Dt,it,p,l),Mt=new V0(M,it,Qt),O=new Q0(H,ee,Qt,Dt),Et=new lg(H,Jt,ee),Ft=new _g(H,Jt,ee),ee.programs=It.programs,M.capabilities=Qt,M.extensions=Jt,M.properties=Pt,M.renderLists=wt,M.shadowMap=Mt,M.state=Dt,M.info=ee}mt();let J=new Rl(M,H);this.xr=J,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let S=Jt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Jt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(S){S!==void 0&&($=S,this.setSize(nt,dt,!1))},this.getSize=function(S){return S.set(nt,dt)},this.setSize=function(S,z,K=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=S,dt=z,e.width=Math.floor(S*$),e.height=Math.floor(z*$),K===!0&&(e.style.width=S+"px",e.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(nt*$,dt*$).floor()},this.setDrawingBufferSize=function(S,z,K){nt=S,dt=z,$=K,e.width=Math.floor(S*K),e.height=Math.floor(z*K),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(q)},this.setViewport=function(S,z,K,W){S.isVector4?q.set(S.x,S.y,S.z,S.w):q.set(S,z,K,W),Dt.viewport(D.copy(q).multiplyScalar($).round())},this.getScissor=function(S){return S.copy(kt)},this.setScissor=function(S,z,K,W){S.isVector4?kt.set(S.x,S.y,S.z,S.w):kt.set(S,z,K,W),Dt.scissor(Y.copy(kt).multiplyScalar($).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(S){Dt.setScissorTest(jt=S)},this.setOpaqueSort=function(S){vt=S},this.setTransparentSort=function(S){St=S},this.getClearColor=function(S){return S.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(S=!0,z=!0,K=!0){let W=0;if(S){let G=!1;if(U!==null){let ut=U.texture.format;G=ut===ah||ut===ih||ut===nh}if(G){let ut=U.texture.type,xt=ut===Gn||ut===Ci||ut===Ja||ut===_a||ut===Ql||ut===th,Tt=Rt.getClearColor(),At=Rt.getClearAlpha(),Ht=Tt.r,Xt=Tt.g,Lt=Tt.b;xt?(_[0]=Ht,_[1]=Xt,_[2]=Lt,_[3]=At,H.clearBufferuiv(H.COLOR,0,_)):(y[0]=Ht,y[1]=Xt,y[2]=Lt,y[3]=At,H.clearBufferiv(H.COLOR,0,y))}else W|=H.COLOR_BUFFER_BIT}z&&(W|=H.DEPTH_BUFFER_BIT),K&&(W|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),wt.dispose(),Zt.dispose(),Pt.dispose(),v.dispose(),X.dispose(),it.dispose(),oe.dispose(),O.dispose(),It.dispose(),J.dispose(),J.removeEventListener("sessionstart",ui),J.removeEventListener("sessionend",an),Ne.stop()};function et(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let S=ee.autoReset,z=Mt.enabled,K=Mt.autoUpdate,W=Mt.needsUpdate,G=Mt.type;mt(),ee.autoReset=S,Mt.enabled=z,Mt.autoUpdate=K,Mt.needsUpdate=W,Mt.type=G}function lt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Wt(S){let z=S.target;z.removeEventListener("dispose",Wt),pe(z)}function pe(S){Me(S),Pt.remove(S)}function Me(S){let z=Pt.get(S).programs;z!==void 0&&(z.forEach(function(K){It.releaseProgram(K)}),S.isShaderMaterial&&It.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,K,W,G,ut){z===null&&(z=de);let xt=G.isMesh&&G.matrixWorld.determinant()<0,Tt=di(S,z,K,W,G);Dt.setMaterial(W,xt);let At=K.index,Ht=1;if(W.wireframe===!0){if(At=rt.getWireframeAttribute(K),At===void 0)return;Ht=2}let Xt=K.drawRange,Lt=K.attributes.position,ie=Xt.start*Ht,le=(Xt.start+Xt.count)*Ht;ut!==null&&(ie=Math.max(ie,ut.start*Ht),le=Math.min(le,(ut.start+ut.count)*Ht)),At!==null?(ie=Math.max(ie,0),le=Math.min(le,At.count)):Lt!=null&&(ie=Math.max(ie,0),le=Math.min(le,Lt.count));let ue=le-ie;if(ue<0||ue===1/0)return;oe.setup(G,W,Tt,K,At);let De,re=Et;if(At!==null&&(De=at.get(At),re=Ft,re.setIndex(De)),G.isMesh)W.wireframe===!0?(Dt.setLineWidth(W.wireframeLinewidth*ve()),re.setMode(H.LINES)):re.setMode(H.TRIANGLES);else if(G.isLine){let Nt=W.linewidth;Nt===void 0&&(Nt=1),Dt.setLineWidth(Nt*ve()),G.isLineSegments?re.setMode(H.LINES):G.isLineLoop?re.setMode(H.LINE_LOOP):re.setMode(H.LINE_STRIP)}else G.isPoints?re.setMode(H.POINTS):G.isSprite&&re.setMode(H.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)re.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))re.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Nt=G._multiDrawStarts,dn=G._multiDrawCounts,ae=G._multiDrawCount,Be=At?at.get(At).bytesPerElement:1,qn=Pt.get(W).currentProgram.getUniforms();for(let Ce=0;Ce<ae;Ce++)qn.setValue(H,"_gl_DrawID",Ce),re.render(Nt[Ce]/Be,dn[Ce])}else if(G.isInstancedMesh)re.renderInstances(ie,ue,G.count);else if(K.isInstancedBufferGeometry){let Nt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,dn=Math.min(K.instanceCount,Nt);re.renderInstances(ie,ue,dn)}else re.render(ie,ue)};function ne(S,z,K){S.transparent===!0&&S.side===pn&&S.forceSinglePass===!1?(S.side=tn,S.needsUpdate=!0,un(S,z,K),S.side=hi,S.needsUpdate=!0,un(S,z,K),S.side=pn):un(S,z,K)}this.compile=function(S,z,K=null){K===null&&(K=S),f=Zt.get(K),f.init(z),A.push(f),K.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),S!==K&&S.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();let W=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ut=G.material;if(ut)if(Array.isArray(ut))for(let xt=0;xt<ut.length;xt++){let Tt=ut[xt];ne(Tt,K,G),W.add(Tt)}else ne(ut,K,G),W.add(ut)}),A.pop(),f=null,W},this.compileAsync=function(S,z,K=null){let W=this.compile(S,z,K);return new Promise(G=>{function ut(){if(W.forEach(function(xt){Pt.get(xt).currentProgram.isReady()&&W.delete(xt)}),W.size===0){G(S);return}setTimeout(ut,10)}Jt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ct=null;function $e(S){ct&&ct(S)}function ui(){Ne.stop()}function an(){Ne.start()}let Ne=new lu;Ne.setAnimationLoop($e),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(S){ct=S,J.setAnimationLoop(S),S===null?Ne.stop():Ne.start()},J.addEventListener("sessionstart",ui),J.addEventListener("sessionend",an),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,z,U),f=Zt.get(S,A.length),f.init(z),A.push(f),Ut.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z.setFromProjectionMatrix(Ut),bt=this.localClippingEnabled,ht=ot.init(this.clippingPlanes,bt),g=wt.get(S,E.length),g.init(),E.push(g),J.enabled===!0&&J.isPresenting===!0){let ut=M.xr.getDepthSensingMesh();ut!==null&&jn(ut,z,-1/0,M.sortObjects)}jn(S,z,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(vt,St),Yt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Yt&&Rt.addToRenderList(g,S),this.info.render.frame++,ht===!0&&ot.beginShadows();let K=f.state.shadowsArray;Mt.render(K,S,z),ht===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,G=g.transmissive;if(f.setupLights(),z.isArrayCamera){let ut=z.cameras;if(G.length>0)for(let xt=0,Tt=ut.length;xt<Tt;xt++){let At=ut[xt];Yn(W,G,S,At)}Yt&&Rt.render(S);for(let xt=0,Tt=ut.length;xt<Tt;xt++){let At=ut[xt];cn(g,S,At,At.viewport)}}else G.length>0&&Yn(W,G,S,z),Yt&&Rt.render(S),cn(g,S,z);U!==null&&(C.updateMultisampleRenderTarget(U),C.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(M,S,z),oe.resetDefaultState(),w=-1,b=null,A.pop(),A.length>0?(f=A[A.length-1],ht===!0&&ot.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function jn(S,z,K,W){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Z.intersectsSprite(S)){W&&Kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ut);let xt=it.update(S),Tt=S.material;Tt.visible&&g.push(S,xt,Tt,K,Kt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Z.intersectsObject(S))){let xt=it.update(S),Tt=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Kt.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Kt.copy(xt.boundingSphere.center)),Kt.applyMatrix4(S.matrixWorld).applyMatrix4(Ut)),Array.isArray(Tt)){let At=xt.groups;for(let Ht=0,Xt=At.length;Ht<Xt;Ht++){let Lt=At[Ht],ie=Tt[Lt.materialIndex];ie&&ie.visible&&g.push(S,xt,ie,K,Kt.z,Lt)}}else Tt.visible&&g.push(S,xt,Tt,K,Kt.z,null)}}let ut=S.children;for(let xt=0,Tt=ut.length;xt<Tt;xt++)jn(ut[xt],z,K,W)}function cn(S,z,K,W){let G=S.opaque,ut=S.transmissive,xt=S.transparent;f.setupLightsView(K),ht===!0&&ot.setGlobalState(M.clippingPlanes,K),W&&Dt.viewport(D.copy(W)),G.length>0&&In(G,z,K),ut.length>0&&In(ut,z,K),xt.length>0&&In(xt,z,K),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Yn(S,z,K,W){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new Xn(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?sr:Gn,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let ut=f.state.transmissionRenderTarget[W.id],xt=W.viewport||D;ut.setSize(xt.z,xt.w);let Tt=M.getRenderTarget();M.setRenderTarget(ut),M.getClearColor(Q),st=M.getClearAlpha(),st<1&&M.setClearColor(16777215,.5),M.clear(),Yt&&Rt.render(K);let At=M.toneMapping;M.toneMapping=li;let Ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),ht===!0&&ot.setGlobalState(M.clippingPlanes,W),In(S,K,W),C.updateMultisampleRenderTarget(ut),C.updateRenderTargetMipmap(ut),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Lt=0,ie=z.length;Lt<ie;Lt++){let le=z[Lt],ue=le.object,De=le.geometry,re=le.material,Nt=le.group;if(re.side===pn&&ue.layers.test(W.layers)){let dn=re.side;re.side=tn,re.needsUpdate=!0,lr(ue,K,W,De,re,Nt),re.side=dn,re.needsUpdate=!0,Xt=!0}}Xt===!0&&(C.updateMultisampleRenderTarget(ut),C.updateRenderTargetMipmap(ut))}M.setRenderTarget(Tt),M.setClearColor(Q,st),Ht!==void 0&&(W.viewport=Ht),M.toneMapping=At}function In(S,z,K){let W=z.isScene===!0?z.overrideMaterial:null;for(let G=0,ut=S.length;G<ut;G++){let xt=S[G],Tt=xt.object,At=xt.geometry,Ht=W===null?xt.material:W,Xt=xt.group;Tt.layers.test(K.layers)&&lr(Tt,z,K,At,Ht,Xt)}}function lr(S,z,K,W,G,ut){S.onBeforeRender(M,z,K,W,G,ut),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(M,z,K,W,S,ut),G.transparent===!0&&G.side===pn&&G.forceSinglePass===!1?(G.side=tn,G.needsUpdate=!0,M.renderBufferDirect(K,z,W,G,S,ut),G.side=hi,G.needsUpdate=!0,M.renderBufferDirect(K,z,W,G,S,ut),G.side=pn):M.renderBufferDirect(K,z,W,G,S,ut),S.onAfterRender(M,z,K,W,G,ut)}function un(S,z,K){z.isScene!==!0&&(z=de);let W=Pt.get(S),G=f.state.lights,ut=f.state.shadowsArray,xt=G.state.version,Tt=It.getParameters(S,G.state,ut,z,K),At=It.getProgramCacheKey(Tt),Ht=W.programs;W.environment=S.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(S.isMeshStandardMaterial?X:v).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,Ht===void 0&&(S.addEventListener("dispose",Wt),Ht=new Map,W.programs=Ht);let Xt=Ht.get(At);if(Xt!==void 0){if(W.currentProgram===Xt&&W.lightsStateVersion===xt)return Ra(S,Tt),Xt}else Tt.uniforms=It.getUniforms(S),S.onBeforeCompile(Tt,M),Xt=It.acquireProgram(Tt,At),Ht.set(At,Xt),W.uniforms=Tt.uniforms;let Lt=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=ot.uniform),Ra(S,Tt),W.needsLights=Ca(S),W.lightsStateVersion=xt,W.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.lightProbe.value=G.state.probe,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.directionalShadowMap.value=G.state.directionalShadowMap,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotShadowMap.value=G.state.spotShadowMap,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMap.value=G.state.pointShadowMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),W.currentProgram=Xt,W.uniformsList=null,Xt}function Aa(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=fa.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Ra(S,z){let K=Pt.get(S);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function di(S,z,K,W,G){z.isScene!==!0&&(z=de),C.resetTextureUnits();let ut=z.fog,xt=W.isMeshStandardMaterial?z.environment:null,Tt=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Sa,At=(W.isMeshStandardMaterial?X:v).get(W.envMap||xt),Ht=W.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Xt=!!K.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!K.morphAttributes.position,ie=!!K.morphAttributes.normal,le=!!K.morphAttributes.color,ue=li;W.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ue=M.toneMapping);let De=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,re=De!==void 0?De.length:0,Nt=Pt.get(W),dn=f.state.lights;if(ht===!0&&(bt===!0||S!==b)){let Je=S===b&&W.id===w;ot.setState(W,S,Je)}let ae=!1;W.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==dn.state.version||Nt.outputColorSpace!==Tt||G.isBatchedMesh&&Nt.batching===!1||!G.isBatchedMesh&&Nt.batching===!0||G.isBatchedMesh&&Nt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Nt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Nt.instancing===!1||!G.isInstancedMesh&&Nt.instancing===!0||G.isSkinnedMesh&&Nt.skinning===!1||!G.isSkinnedMesh&&Nt.skinning===!0||G.isInstancedMesh&&Nt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Nt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Nt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Nt.instancingMorph===!1&&G.morphTexture!==null||Nt.envMap!==At||W.fog===!0&&Nt.fog!==ut||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Ht||Nt.vertexTangents!==Xt||Nt.morphTargets!==Lt||Nt.morphNormals!==ie||Nt.morphColors!==le||Nt.toneMapping!==ue||Nt.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Nt.__version=W.version);let Be=Nt.currentProgram;ae===!0&&(Be=un(W,z,G));let qn=!1,Ce=!1,$n=!1,he=Be.getUniforms(),Oe=Nt.uniforms;if(Dt.useProgram(Be.program)&&(qn=!0,Ce=!0,$n=!0),W.id!==w&&(w=W.id,Ce=!0),qn||b!==S){Dt.buffers.depth.getReversed()?(gt.copy(S.projectionMatrix),rf(gt),sf(gt),he.setValue(H,"projectionMatrix",gt)):he.setValue(H,"projectionMatrix",S.projectionMatrix),he.setValue(H,"viewMatrix",S.matrixWorldInverse);let Ve=he.map.cameraPosition;Ve!==void 0&&Ve.setValue(H,Bt.setFromMatrixPosition(S.matrixWorld)),Qt.logarithmicDepthBuffer&&he.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Ce=!0,$n=!0)}if(G.isSkinnedMesh){he.setOptional(H,G,"bindMatrix"),he.setOptional(H,G,"bindMatrixInverse");let Je=G.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),he.setValue(H,"boneTexture",Je.boneTexture,C))}G.isBatchedMesh&&(he.setOptional(H,G,"batchingTexture"),he.setValue(H,"batchingTexture",G._matricesTexture,C),he.setOptional(H,G,"batchingIdTexture"),he.setValue(H,"batchingIdTexture",G._indirectTexture,C),he.setOptional(H,G,"batchingColorTexture"),G._colorsTexture!==null&&he.setValue(H,"batchingColorTexture",G._colorsTexture,C));let Jn=K.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&zt.update(G,K,Be),(Ce||Nt.receiveShadow!==G.receiveShadow)&&(Nt.receiveShadow=G.receiveShadow,he.setValue(H,"receiveShadow",G.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Oe.envMap.value=At,Oe.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(Oe.envMapIntensity.value=z.environmentIntensity),Ce&&(he.setValue(H,"toneMappingExposure",M.toneMappingExposure),Nt.needsLights&&Is(Oe,$n),ut&&W.fog===!0&&_t.refreshFogUniforms(Oe,ut),_t.refreshMaterialUniforms(Oe,W,$,dt,f.state.transmissionRenderTarget[S.id]),fa.upload(H,Aa(Nt),Oe,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(fa.upload(H,Aa(Nt),Oe,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(H,"center",G.center),he.setValue(H,"modelViewMatrix",G.modelViewMatrix),he.setValue(H,"normalMatrix",G.normalMatrix),he.setValue(H,"modelMatrix",G.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Je=W.uniformsGroups;for(let Ve=0,gn=Je.length;Ve<gn;Ve++){let rn=Je[Ve];O.update(rn,Be),O.bind(rn,Be)}}return Be}function Is(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Ca(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,z,K){Pt.get(S.texture).__webglTexture=z,Pt.get(S.depthTexture).__webglTexture=K;let W=Pt.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=K===void 0,W.__autoAllocateDepthBuffer||Jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,z){let K=Pt.get(S);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,K=0){U=S,x=z,I=K;let W=!0,G=null,ut=!1,xt=!1;if(S){let At=Pt.get(S);if(At.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(H.FRAMEBUFFER,null),W=!1;else if(At.__webglFramebuffer===void 0)C.setupRenderTarget(S);else if(At.__hasExternalTextures)C.rebindTextures(S,Pt.get(S.texture).__webglTexture,Pt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Lt=S.depthTexture;if(At.__boundDepthTexture!==Lt){if(Lt!==null&&Pt.has(Lt)&&(S.width!==Lt.image.width||S.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(S)}}let Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(xt=!0);let Xt=Pt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?G=Xt[z][K]:G=Xt[z],ut=!0):S.samples>0&&C.useMultisampledRTT(S)===!1?G=Pt.get(S).__webglMultisampledFramebuffer:Array.isArray(Xt)?G=Xt[K]:G=Xt,D.copy(S.viewport),Y.copy(S.scissor),j=S.scissorTest}else D.copy(q).multiplyScalar($).floor(),Y.copy(kt).multiplyScalar($).floor(),j=jt;if(Dt.bindFramebuffer(H.FRAMEBUFFER,G)&&W&&Dt.drawBuffers(S,G),Dt.viewport(D),Dt.scissor(Y),Dt.setScissorTest(j),ut){let At=Pt.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,K)}else if(xt){let At=Pt.get(S.texture),Ht=z||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,At.__webglTexture,K||0,Ht)}w=-1},this.readRenderTargetPixels=function(S,z,K,W,G,ut,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Tt=Tt[xt]),Tt){Dt.bindFramebuffer(H.FRAMEBUFFER,Tt);try{let At=S.texture,Ht=At.format,Xt=At.type;if(!Qt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-W&&K>=0&&K<=S.height-G&&H.readPixels(z,K,W,G,Vt.convert(Ht),Vt.convert(Xt),ut)}finally{let At=U!==null?Pt.get(U).__webglFramebuffer:null;Dt.bindFramebuffer(H.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(S,z,K,W,G,ut,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Pt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Tt=Tt[xt]),Tt){let At=S.texture,Ht=At.format,Xt=At.type;if(!Qt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=S.width-W&&K>=0&&K<=S.height-G){Dt.bindFramebuffer(H.FRAMEBUFFER,Tt);let Lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Lt),H.bufferData(H.PIXEL_PACK_BUFFER,ut.byteLength,H.STREAM_READ),H.readPixels(z,K,W,G,Vt.convert(Ht),Vt.convert(Xt),0);let ie=U!==null?Pt.get(U).__webglFramebuffer:null;Dt.bindFramebuffer(H.FRAMEBUFFER,ie);let le=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await af(H,le,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ut),H.deleteBuffer(Lt),H.deleteSync(le),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,z=null,K=0){S.isTexture!==!0&&(Wa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1]);let W=Math.pow(2,-K),G=Math.floor(S.image.width*W),ut=Math.floor(S.image.height*W),xt=z!==null?z.x:0,Tt=z!==null?z.y:0;C.setTexture2D(S,0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,xt,Tt,G,ut),Dt.unbindTexture()},this.copyTextureToTexture=function(S,z,K=null,W=null,G=0){S.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],z=arguments[2],G=arguments[3]||0,K=null);let ut,xt,Tt,At,Ht,Xt,Lt,ie,le,ue=S.isCompressedTexture?S.mipmaps[G]:S.image;K!==null?(ut=K.max.x-K.min.x,xt=K.max.y-K.min.y,Tt=K.isBox3?K.max.z-K.min.z:1,At=K.min.x,Ht=K.min.y,Xt=K.isBox3?K.min.z:0):(ut=ue.width,xt=ue.height,Tt=ue.depth||1,At=0,Ht=0,Xt=0),W!==null?(Lt=W.x,ie=W.y,le=W.z):(Lt=0,ie=0,le=0);let De=Vt.convert(z.format),re=Vt.convert(z.type),Nt;z.isData3DTexture?(C.setTexture3D(z,0),Nt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),Nt=H.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),Nt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let dn=H.getParameter(H.UNPACK_ROW_LENGTH),ae=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Be=H.getParameter(H.UNPACK_SKIP_PIXELS),qn=H.getParameter(H.UNPACK_SKIP_ROWS),Ce=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ue.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ue.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,At),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ht),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Xt);let $n=S.isDataArrayTexture||S.isData3DTexture,he=z.isDataArrayTexture||z.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Oe=Pt.get(S),Jn=Pt.get(z),Je=Pt.get(Oe.__renderTarget),Ve=Pt.get(Jn.__renderTarget);Dt.bindFramebuffer(H.READ_FRAMEBUFFER,Je.__webglFramebuffer),Dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let gn=0;gn<Tt;gn++)$n&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pt.get(S).__webglTexture,G,Xt+gn),S.isDepthTexture?(he&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pt.get(z).__webglTexture,G,le+gn),H.blitFramebuffer(At,Ht,ut,xt,Lt,ie,ut,xt,H.DEPTH_BUFFER_BIT,H.NEAREST)):he?H.copyTexSubImage3D(Nt,G,Lt,ie,le+gn,At,Ht,ut,xt):H.copyTexSubImage2D(Nt,G,Lt,ie,le+gn,At,Ht,ut,xt);Dt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else he?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(Nt,G,Lt,ie,le,ut,xt,Tt,De,re,ue.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Nt,G,Lt,ie,le,ut,xt,Tt,De,ue.data):H.texSubImage3D(Nt,G,Lt,ie,le,ut,xt,Tt,De,re,ue):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,G,Lt,ie,ut,xt,De,re,ue.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,G,Lt,ie,ue.width,ue.height,De,ue.data):H.texSubImage2D(H.TEXTURE_2D,G,Lt,ie,ut,xt,De,re,ue);H.pixelStorei(H.UNPACK_ROW_LENGTH,dn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ae),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Be),H.pixelStorei(H.UNPACK_SKIP_ROWS,qn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ce),G===0&&z.generateMipmaps&&H.generateMipmap(Nt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(S,z,K=null,W=null,G=0){return S.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,W=arguments[1]||null,S=arguments[2],z=arguments[3],G=arguments[4]||0),Wa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,z,K,W,G)},this.initRenderTarget=function(S){Pt.get(S).__webglFramebuffer===void 0&&C.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),Dt.unbindTexture()},this.resetState=function(){x=0,I=0,U=null,Dt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var as=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Cl=class extends en{constructor(t=null,e=1,n=1,a,r,s,o,l,h=hn,c=hn,d,m){super(null,s,o,l,h,c,a,r,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends ke{constructor(t,e,n,a=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sa=new fe,Uc=new fe,Br=[],Bc=new Kn,t_=new fe,Va=new Le,Ga=new Pi,rs=class extends Le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,t_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sa),Bc.copy(t.boundingBox).applyMatrix4(sa),this.boundingBox.union(Bc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sa),Ga.copy(t.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(Ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,a=this.morphTexture.source.data.data,r=n.length+1,s=t*r+1;for(let o=0;o<n.length;o++)n[o]=a[s+o]}raycast(t,e){let n=this.matrixWorld,a=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(n),t.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,sa),Uc.multiplyMatrices(n,sa),Va.matrixWorld=Uc,Va.raycast(t,Br);for(let s=0,o=Br.length;s<o;s++){let l=Br[s];l.instanceId=r,l.object=this,e.push(l)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cl(new Float32Array(a*this.count),a,this.count,eh,An));let r=this.morphTexture.source.data.data,s=0;for(let h=0;h<n.length;h++)s+=n[h];let o=this.geometry.morphTargetsRelative?1:1-s,l=a*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ss=class extends en{constructor(t,e,n,a,r,s,o,l,h){super(t,e,n,a,r,s,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,a=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),r+=n.distanceTo(a),e.push(r),a=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),a=0,r=n.length,s;e?s=e:s=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),h=n[a]-s,h<0)o=a+1;else if(h>0)l=a-1;else{l=a;break}if(a=l,n[a]===s)return a/(r-1);let c=n[a],m=n[a+1]-c,p=(s-c)/m;return(a+p)/(r-1)}getTangent(t,e){let a=t-1e-4,r=t+1e-4;a<0&&(a=0),r>1&&(r=1);let s=this.getPoint(a),o=this.getPoint(r),l=e||(s.isVector2?new ft:new N);return l.copy(o).sub(s).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,a=[],r=[],s=[],o=new N,l=new fe;for(let p=0;p<=t;p++){let _=p/t;a[p]=this.getTangentAt(_,new N)}r[0]=new N,s[0]=new N;let h=Number.MAX_VALUE,c=Math.abs(a[0].x),d=Math.abs(a[0].y),m=Math.abs(a[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),m<=h&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),r[0].crossVectors(a[0],o),s[0].crossVectors(a[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(a[p-1],a[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Ee(a[p-1].dot(a[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}s[p].crossVectors(a[p],r[p])}if(e===!0){let p=Math.acos(Ee(r[0].dot(r[t]),-1,1));p/=t,a[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(a[_],p*_)),s[_].crossVectors(a[_],r[_])}return{tangents:a,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},nr=class extends mn{constructor(t=0,e=0,n=1,a=1,r=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){let n=e,a=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(s?r=0:r=a),this.aClockwise===!0&&!s&&(r===a?r=-a:r=r-a);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,p=h-this.aY;l=m*c-p*d+this.aX,h=m*d+p*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pl=class extends nr{constructor(t,e,n,a,r,s){super(t,e,n,n,a,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let i=0,t=0,e=0,n=0;function a(r,s,o,l){i=r,t=o,e=-3*r+3*s-2*o-l,n=2*r-2*s+o+l}return{initCatmullRom:function(r,s,o,l,h){a(s,o,h*(o-r),h*(l-s))},initNonuniformCatmullRom:function(r,s,o,l,h,c,d){let m=(s-r)/h-(o-r)/(h+c)+(o-s)/c,p=(o-s)/c-(l-s)/(c+d)+(l-o)/d;m*=c,p*=c,a(s,o,m,p)},calc:function(r){let s=r*r,o=s*r;return i+t*r+e*s+n*o}}}var Or=new N,So=new oh,wo=new oh,Eo=new oh,Il=class extends mn{constructor(t=[],e=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=a}getPoint(t,e=new N){let n=e,a=this.points,r=a.length,s=(r-(this.closed?0:1))*t,o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=a[(o-1)%r]:(Or.subVectors(a[0],a[1]).add(a[0]),h=Or);let d=a[o%r],m=a[(o+1)%r];if(this.closed||o+2<r?c=a[(o+2)%r]:(Or.subVectors(a[r-1],a[r-2]).add(a[r-1]),c=Or),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(m),p),g=Math.pow(m.distanceToSquared(c),p);y<1e-4&&(y=1),_<1e-4&&(_=y),g<1e-4&&(g=y),So.initNonuniformCatmullRom(h.x,d.x,m.x,c.x,_,y,g),wo.initNonuniformCatmullRom(h.y,d.y,m.y,c.y,_,y,g),Eo.initNonuniformCatmullRom(h.z,d.z,m.z,c.z,_,y,g)}else this.curveType==="catmullrom"&&(So.initCatmullRom(h.x,d.x,m.x,c.x,this.tension),wo.initCatmullRom(h.y,d.y,m.y,c.y,this.tension),Eo.initCatmullRom(h.z,d.z,m.z,c.z,this.tension));return n.set(So.calc(l),wo.calc(l),Eo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let a=t.points[e];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let a=this.points[e];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let a=t.points[e];this.points.push(new N().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Oc(i,t,e,n,a){let r=(n-t)*.5,s=(a-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+s)*l+(-3*e+3*n-2*r-s)*o+r*i+e}function e_(i,t){let e=1-i;return e*e*t}function n_(i,t){return 2*(1-i)*i*t}function i_(i,t){return i*i*t}function qa(i,t,e,n){return e_(i,t)+n_(i,e)+i_(i,n)}function a_(i,t){let e=1-i;return e*e*e*t}function r_(i,t){let e=1-i;return 3*e*e*i*t}function s_(i,t){return 3*(1-i)*i*i*t}function o_(i,t){return i*i*i*t}function $a(i,t,e,n,a){return a_(i,t)+r_(i,e)+s_(i,n)+o_(i,a)}var os=class extends mn{constructor(t=new ft,e=new ft,n=new ft,a=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new ft){let n=e,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set($a(t,a.x,r.x,s.x,o.x),$a(t,a.y,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends mn{constructor(t=new N,e=new N,n=new N,a=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new N){let n=e,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set($a(t,a.x,r.x,s.x,o.x),$a(t,a.y,r.y,s.y,o.y),$a(t,a.z,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ls=class extends mn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends mn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hs=class extends mn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,a=this.v0,r=this.v1,s=this.v2;return n.set(qa(t,a.x,r.x,s.x),qa(t,a.y,r.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends mn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,a=this.v0,r=this.v1,s=this.v2;return n.set(qa(t,a.x,r.x,s.x),qa(t,a.y,r.y,s.y),qa(t,a.z,r.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cs=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,a=this.points,r=(a.length-1)*t,s=Math.floor(r),o=r-s,l=a[s===0?s:s-1],h=a[s],c=a[s>a.length-2?a.length-1:s+1],d=a[s>a.length-3?a.length-1:s+2];return n.set(Oc(o,l.x,h.x,c.x,d.x),Oc(o,l.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let a=t.points[e];this.points.push(a.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let a=this.points[e];t.points.push(a.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let a=t.points[e];this.points.push(new ft().fromArray(a))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:Il,CubicBezierCurve:os,CubicBezierCurve3:Ll,EllipseCurve:nr,LineCurve:ls,LineCurve3:kl,QuadraticBezierCurve:hs,QuadraticBezierCurve3:Nl,SplineCurve:cs}),Dl=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),a=this.getCurveLengths(),r=0;for(;r<a.length;){if(a[r]>=n){let s=a[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-s/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,a=this.curves.length;n<a;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let a=0,r=this.curves;a<r.length;a++){let s=r[a],o=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,l=s.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let a=t.curves[e];this.curves.push(a.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let a=this.curves[e];t.curves.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let a=t.curves[e];this.curves.push(new Fc[a.type]().fromJSON(a))}return this}},Ul=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ls(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,a){let r=new hs(this.currentPoint.clone(),new ft(t,e),new ft(n,a));return this.curves.push(r),this.currentPoint.set(n,a),this}bezierCurveTo(t,e,n,a,r,s){let o=new os(this.currentPoint.clone(),new ft(t,e),new ft(n,a),new ft(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new cs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,a,r,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,a,r,s),this}absarc(t,e,n,a,r,s){return this.absellipse(t,e,n,n,a,r,s),this}ellipse(t,e,n,a,r,s,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,a,r,s,o,l),this}absellipse(t,e,n,a,r,s,o,l){let h=new nr(t,e,n,a,r,s,o,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ba=class i extends Ue{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:a},e=Math.floor(e),a=Ee(a,0,Math.PI*2);let r=[],s=[],o=[],l=[],h=[],c=1/e,d=new N,m=new ft,p=new N,_=new N,y=new N,g=0,f=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:g=t[E+1].x-t[E].x,f=t[E+1].y-t[E].y,p.x=f*1,p.y=-g,p.z=f*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[E+1].x-t[E].x,f=t[E+1].y-t[E].y,p.x=f*1,p.y=-g,p.z=f*0,_.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(_)}for(let E=0;E<=e;E++){let A=n+E*c*a,M=Math.sin(A),B=Math.cos(A);for(let x=0;x<=t.length-1;x++){d.x=t[x].x*M,d.y=t[x].y,d.z=t[x].x*B,s.push(d.x,d.y,d.z),m.x=E/e,m.y=x/(t.length-1),o.push(m.x,m.y);let I=l[3*x+0]*M,U=l[3*x+1],w=l[3*x+0]*B;h.push(I,U,w)}}for(let E=0;E<e;E++)for(let A=0;A<t.length-1;A++){let M=A+E*t.length,B=M,x=M+t.length,I=M+t.length+1,U=M+1;r.push(B,x,U),r.push(I,U,x)}this.setIndex(r),this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(o,2)),this.setAttribute("normal",new ge(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ir=class i extends ba{constructor(t=1,e=1,n=4,a=8){let r=new Ul;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),a),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:a}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var Di=class i extends Ue{constructor(t=1,e=1,n=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),r=Math.floor(r);let c=[],d=[],m=[],p=[],_=0,y=[],g=n/2,f=0;E(),s===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(c),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(m,3)),this.setAttribute("uv",new ge(p,2));function E(){let M=new N,B=new N,x=0,I=(e-t)/n;for(let U=0;U<=r;U++){let w=[],b=U/r,D=b*(e-t)+t;for(let Y=0;Y<=a;Y++){let j=Y/a,Q=j*l+o,st=Math.sin(Q),nt=Math.cos(Q);B.x=D*st,B.y=-b*n+g,B.z=D*nt,d.push(B.x,B.y,B.z),M.set(st,I,nt).normalize(),m.push(M.x,M.y,M.z),p.push(j,1-b),w.push(_++)}y.push(w)}for(let U=0;U<a;U++)for(let w=0;w<r;w++){let b=y[w][U],D=y[w+1][U],Y=y[w+1][U+1],j=y[w][U+1];(t>0||w!==0)&&(c.push(b,D,j),x+=3),(e>0||w!==r-1)&&(c.push(D,Y,j),x+=3)}h.addGroup(f,x,0),f+=x}function A(M){let B=_,x=new ft,I=new N,U=0,w=M===!0?t:e,b=M===!0?1:-1;for(let Y=1;Y<=a;Y++)d.push(0,g*b,0),m.push(0,b,0),p.push(.5,.5),_++;let D=_;for(let Y=0;Y<=a;Y++){let Q=Y/a*l+o,st=Math.cos(Q),nt=Math.sin(Q);I.x=w*nt,I.y=g*b,I.z=w*st,d.push(I.x,I.y,I.z),m.push(0,b,0),x.x=st*.5+.5,x.y=nt*.5*b+.5,p.push(x.x,x.y),_++}for(let Y=0;Y<a;Y++){let j=B+Y,Q=D+Y;M===!0?c.push(Q,Q+1,j):c.push(Q+1,Q,j),U+=3}h.addGroup(f,U,M===!0?1:2),f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ui=class i extends Di{constructor(t=1,e=1,n=32,a=1,r=!1,s=0,o=Math.PI*2){super(0,t,e,n,a,r,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:s,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ar=class i extends Ue{constructor(t=[],e=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:a};let r=[],s=[];o(a),h(n),c(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let A=new N,M=new N,B=new N;for(let x=0;x<e.length;x+=3)p(e[x+0],A),p(e[x+1],M),p(e[x+2],B),l(A,M,B,E)}function l(E,A,M,B){let x=B+1,I=[];for(let U=0;U<=x;U++){I[U]=[];let w=E.clone().lerp(M,U/x),b=A.clone().lerp(M,U/x),D=x-U;for(let Y=0;Y<=D;Y++)Y===0&&U===x?I[U][Y]=w:I[U][Y]=w.clone().lerp(b,Y/D)}for(let U=0;U<x;U++)for(let w=0;w<2*(x-U)-1;w++){let b=Math.floor(w/2);w%2===0?(m(I[U][b+1]),m(I[U+1][b]),m(I[U][b])):(m(I[U][b+1]),m(I[U+1][b+1]),m(I[U+1][b]))}}function h(E){let A=new N;for(let M=0;M<r.length;M+=3)A.x=r[M+0],A.y=r[M+1],A.z=r[M+2],A.normalize().multiplyScalar(E),r[M+0]=A.x,r[M+1]=A.y,r[M+2]=A.z}function c(){let E=new N;for(let A=0;A<r.length;A+=3){E.x=r[A+0],E.y=r[A+1],E.z=r[A+2];let M=g(E)/2/Math.PI+.5,B=f(E)/Math.PI+.5;s.push(M,1-B)}_(),d()}function d(){for(let E=0;E<s.length;E+=6){let A=s[E+0],M=s[E+2],B=s[E+4],x=Math.max(A,M,B),I=Math.min(A,M,B);x>.9&&I<.1&&(A<.2&&(s[E+0]+=1),M<.2&&(s[E+2]+=1),B<.2&&(s[E+4]+=1))}}function m(E){r.push(E.x,E.y,E.z)}function p(E,A){let M=E*3;A.x=t[M+0],A.y=t[M+1],A.z=t[M+2]}function _(){let E=new N,A=new N,M=new N,B=new N,x=new ft,I=new ft,U=new ft;for(let w=0,b=0;w<r.length;w+=9,b+=6){E.set(r[w+0],r[w+1],r[w+2]),A.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),x.set(s[b+0],s[b+1]),I.set(s[b+2],s[b+3]),U.set(s[b+4],s[b+5]),B.copy(E).add(A).add(M).divideScalar(3);let D=g(B);y(x,b+0,E,D),y(I,b+2,A,D),y(U,b+4,M,D)}}function y(E,A,M,B){B<0&&E.x===1&&(s[A]=E.x-1),M.x===0&&M.z===0&&(s[A]=B/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},us=class i extends ar{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,a=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-n,0,-a,n,0,a,-n,0,a,n,-a,-n,0,-a,n,0,a,-n,0,a,n,0,-n,0,-a,n,0,-a,-n,0,a,n,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,s,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ds=class i extends ar{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,a,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fs=class i extends Ue{constructor(t=.5,e=1,n=32,a=1,r=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:a,thetaStart:r,thetaLength:s},n=Math.max(3,n),a=Math.max(1,a);let o=[],l=[],h=[],c=[],d=t,m=(e-t)/a,p=new N,_=new ft;for(let y=0;y<=a;y++){for(let g=0;g<=n;g++){let f=r+g/n*s;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,c.push(_.x,_.y)}d+=m}for(let y=0;y<a;y++){let g=y*(n+1);for(let f=0;f<n;f++){let E=f+g,A=E,M=E+n+1,B=E+n+2,x=E+1;o.push(A,M,x),o.push(M,B,x)}}this.setIndex(o),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ps=class i extends Ue{constructor(t=1,e=32,n=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),h=0,c=[],d=new N,m=new N,p=[],_=[],y=[],g=[];for(let f=0;f<=n;f++){let E=[],A=f/n,M=0;f===0&&s===0?M=.5/e:f===n&&l===Math.PI&&(M=-.5/e);for(let B=0;B<=e;B++){let x=B/e;d.x=-t*Math.cos(a+x*r)*Math.sin(s+A*o),d.y=t*Math.cos(s+A*o),d.z=t*Math.sin(a+x*r)*Math.sin(s+A*o),_.push(d.x,d.y,d.z),m.copy(d).normalize(),y.push(m.x,m.y,m.z),g.push(x+M,1-A),E.push(h++)}c.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){let A=c[f][E+1],M=c[f][E],B=c[f+1][E],x=c[f+1][E+1];(f!==0||s>0)&&p.push(A,M,x),(f!==n-1||l<Math.PI)&&p.push(M,B,x)}this.setIndex(p),this.setAttribute("position",new ge(_,3)),this.setAttribute("normal",new ge(y,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ms=class i extends ar{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,a,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},gs=class i extends Ue{constructor(t=1,e=.4,n=12,a=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:a,arc:r},n=Math.floor(n),a=Math.floor(a);let s=[],o=[],l=[],h=[],c=new N,d=new N,m=new N;for(let p=0;p<=n;p++)for(let _=0;_<=a;_++){let y=_/a*r,g=p/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),c.x=t*Math.cos(y),c.y=t*Math.sin(y),m.subVectors(d,c).normalize(),l.push(m.x,m.y,m.z),h.push(_/a),h.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=a;_++){let y=(a+1)*p+_-1,g=(a+1)*(p-1)+_-1,f=(a+1)*(p-1)+_,E=(a+1)*p+_;s.push(y,g,E),s.push(g,f,E)}this.setIndex(s),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ci=class extends Ii{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function l_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ma=class{constructor(t,e,n,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,a=e[n],r=e[n-1];n:{t:{let s;e:{i:if(!(t<a)){for(let o=n+2;;){if(a===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=a,a=e[++n],t<a)break t}s=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(a=r,r=e[--n-1],t>=r)break t}s=n,n=0;break e}break n}for(;n<s;){let o=n+s>>>1;t<e[o]?s=o:n=o+1}if(a=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,a)}return this.interpolate_(n,r,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,a=this.valueSize,r=t*a;for(let s=0;s!==a;++s)e[s]=n[r+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends Ma{constructor(t,e,n,a){super(t,e,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,n){let a=this.parameterPositions,r=t-2,s=t+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case zh:r=t,o=2*e-n;break;case Hh:r=a.length-2,o=e+a[r]-a[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zh:s=t,l=2*n-e;break;case Hh:s=1,l=n+a[1]-a[0];break;default:s=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(t,e,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,p=this._weightNext,_=(n-e)/(a-e),y=_*_,g=y*_,f=-m*g+2*m*y-m*_,E=(1+m)*g+(-1.5-2*m)*y+(-.5+m)*_+1,A=(-1-p)*g+(1.5+p)*y+.5*_,M=p*g-p*y;for(let B=0;B!==o;++B)r[B]=f*s[c+B]+E*s[h+B]+A*s[l+B]+M*s[d+B];return r}},Ol=class extends Ma{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t,e,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(a-e),d=1-c;for(let m=0;m!==o;++m)r[m]=s[h+m]*d+s[l+m]*c;return r}},Fl=class extends Ma{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,a){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fr(e,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fr(t.times,Array),values:Fr(t.values,Array)};let a=t.getInterpolation();a!==t.DefaultInterpolation&&(n.interpolation=a)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case dl:e=this.InterpolantFactoryMethodLinear;break;case qs:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return qs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,a=e.length;n!==a;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,a=e.length;n!==a;++n)e[n]*=t}return this}trim(t,e){let n=this.times,a=n.length,r=0,s=a-1;for(;r!==a&&n[r]<t;)++r;for(;s!==-1&&n[s]>e;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,a=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),t=!1;break}s=l}if(a!==void 0&&l_(a))for(let o=0,l=a.length;o!==l;++o){let h=a[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===qs,r=t.length-1,s=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(a)l=!0;else{let d=o*n,m=d-n,p=d+n;for(let _=0;_!==n;++_){let y=e[d+_];if(y!==e[m+_]||y!==e[p+_]){l=!0;break}}}if(l){if(o!==s){t[s]=t[o];let d=o*n,m=s*n;for(let p=0;p!==n;++p)e[m+p]=e[d+p]}++s}}if(r>0){t[s]=t[r];for(let o=r*n,l=s*n,h=0;h!==n;++h)e[l+h]=e[o+h];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,a=new n(this.name,t,e);return a.createInterpolant=this.createInterpolant,a}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=dl;var Bi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Xr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Sn{};zl.prototype.ValueTypeName="color";var Hl=class extends Sn{};Hl.prototype.ValueTypeName="number";var Vl=class extends Ma{constructor(t,e,n,a){super(t,e,n,a)}interpolate_(t,e,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-e)/(a-e),h=t*o;for(let c=h+o;h!==c;h+=4)Ye.slerpFlat(r,0,s,h-o,s,h,l);return r}},_s=class extends Sn{InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};_s.prototype.ValueTypeName="quaternion";_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Xr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Sn{};Gl.prototype.ValueTypeName="vector";var Wl=class{constructor(t,e,n){let a=this,r=!1,s=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&a.onStart!==void 0&&a.onStart(c,s,o),r=!0},this.itemEnd=function(c){s++,a.onProgress!==void 0&&a.onProgress(c,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(c){a.onError!==void 0&&a.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,m=h.length;d<m;d+=2){let p=h[d],_=h[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return _}return null}}},h_=new Wl,Xl=class{constructor(t){this.manager=t!==void 0?t:h_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(a,r){n.load(t,a,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vs=class extends ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},To=new fe,zc=new N,Hc=new N,Kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(zc),Hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hc),e.updateMatrixWorld(),To.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(To),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(To)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jl=class extends Kl{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var lh="\\[\\]\\.:\\/",c_=new RegExp("["+lh+"]","g"),hh="[^"+lh+"]",u_="[^"+lh.replace("\\.","")+"]",d_=/((?:WC+[\/:])*)/.source.replace("WC",hh),f_=/(WCOD+)?/.source.replace("WCOD",u_),p_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),m_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),g_=new RegExp("^"+d_+f_+p_+m_+"$"),__=["material","materials","bones","map"],Yl=class{constructor(t,e,n){let a=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,a)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=n.length;a!==r;++a)n[a].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c_,"")}static parseTrackName(t){let e=g_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=n.nodeName.substring(a+1);__.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},a=n(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)t[e++]=n[a]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,a=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Yl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H_=new Float32Array(1);var Vc=new fe,bs=class{constructor(t,e,n=0,a=1/0){this.ray=new va(t,e),this.near=n,this.far=a,this.camera=null,this.layers=new Qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(t,e=!0,n=[]){return ql(t,this,n,e),n.sort(Gc),n}intersectObjects(t,e=!0,n=[]){for(let a=0,r=t.length;a<r;a++)ql(t[a],this,n,e);return n.sort(Gc),n}};function Gc(i,t){return i.distance-t.distance}function ql(i,t,e,n){let a=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(a=!1),a===!0&&n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)ql(r[s],t,e,!0)}}var rr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ms=class extends Wn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);var fu={type:"change"},uh={type:"start"},mu={type:"end"},Ts=new va,pu=new bn,v_=Math.cos(70*au.DEG2RAD),Re=new N,nn=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ch=1e-6,As=class extends Ms{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:zi.ROTATE,TWO:zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Ye,this._lastTargetPosition=new N,this._quat=new Ye().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rr,this._sphericalDelta=new rr,this._scale=1,this._panOffset=new N,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new N,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=b_.bind(this),this._onPointerDown=x_.bind(this),this._onPointerUp=M_.bind(this),this._onContextMenu=C_.bind(this),this._onMouseWheel=E_.bind(this),this._onKeyDown=T_.bind(this),this._onTouchStart=A_.bind(this),this._onTouchMove=R_.bind(this),this._onMouseDown=S_.bind(this),this._onMouseMove=w_.bind(this),this._interceptControlDown=P_.bind(this),this._interceptControlUp=I_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fu),this.update(),this.state=_e.NONE}update(t=null){let e=this.object.position;Re.copy(e).sub(this.target),Re.applyQuaternion(this._quat),this._spherical.setFromVector3(Re),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(n)&&isFinite(a)&&(n<-Math.PI?n+=nn:n>Math.PI&&(n-=nn),a<-Math.PI?a+=nn:a>Math.PI&&(a-=nn),n<=a?this._spherical.theta=Math.max(n,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+a)/2?Math.max(n,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=s!=this._spherical.radius}if(Re.setFromSpherical(this._spherical),Re.applyQuaternion(this._quatInverse),e.copy(this.target).add(Re),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Re.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new N(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),s=Re.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Ts.origin.copy(this.object.position),Ts.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ts.direction))<v_?this.object.lookAt(this.target):(pu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ts.intersectPlane(pu,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ch||this._lastTargetPosition.distanceToSquared(this.target)>ch?(this.dispatchEvent(fu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?nn/60*this.autoRotateSpeed*t:nn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Re.setFromMatrixColumn(e,0),Re.multiplyScalar(-t),this._panOffset.add(Re)}_panUp(t,e){this.screenSpacePanning===!0?Re.setFromMatrixColumn(e,1):(Re.setFromMatrixColumn(e,0),Re.crossVectors(this.object.up,Re)),Re.multiplyScalar(t),this._panOffset.add(Re)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let a=this.object.position;Re.copy(a).sub(this.target);let r=Re.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),a=t-n.left,r=e-n.top,s=n.width,o=n.height;this._mouse.x=a/s*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._rotateStart.set(n,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panStart.set(n,a)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,r=Math.sqrt(n*n+a*a);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(a,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panEnd.set(n,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,r=Math.sqrt(n*n+a*a);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function x_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function b_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function M_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mu),this.state=_e.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function S_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_e.DOLLY;break;case Fi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_e.ROTATE}break;case Fi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(uh)}function w_(i){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function E_(i){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(i.preventDefault(),this.dispatchEvent(uh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(mu))}function T_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function A_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=_e.TOUCH_ROTATE;break;case zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_e.TOUCH_DOLLY_PAN;break;case zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(uh)}function R_(i){switch(this._trackPointer(i),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_e.NONE}}function C_(i){this.enabled!==!1&&i.preventDefault()}function P_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function I_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ye={har:{name:"Harappan",long:"Harappan (Indus Valley) sites",color:"#e8590c",era:"c. 3300\u20131300 BCE \xB7 mature phase 2600\u20131900 BCE",shape:"brick"},pal:{name:"Palaeolithic",long:"Palaeolithic sites",color:"#7048e8",era:"Old Stone Age \xB7 c. 1.5 million \u2013 10,000 BCE in India",shape:"tetra"},mes:{name:"Mesolithic",long:"Mesolithic sites",color:"#d6336c",era:"Middle Stone Age \xB7 c. 10,000\u20136000 BCE \xB7 microliths",shape:"cone"},neo:{name:"Neolithic",long:"Neolithic sites",color:"#0c9fb5",era:"New Stone Age \xB7 c. 7000\u20131000 BCE \xB7 farming, polished tools",shape:"capsule"},bud:{name:"Buddhist",long:"Buddhist sites",color:"#e6a100",era:"The Buddha c. 563\u2013483 BCE (traditional) to Pala monasteries",shape:"dome"},jai:{name:"Jain",long:"Jain sites",color:"#2f9e44",era:"Mahavira c. 599\u2013527 BCE (traditional) and later tirthas",shape:"diamond"},mjp:{name:"Mahajanapadas",long:"16 Mahajanapadas & capitals",color:"#3b5bdb",era:"6th century BCE \xB7 listed in the Anguttara Nikaya",shape:"hex"}};var gu=[{id:"harappa",r:["ravi"],u:{har:["Six granaries in two rows","Working floors and workmen\u2019s quarters","Cemetery R-37 and Cemetery H","Coffin burial","Red sandstone male torso","Copper scale, mirror and dice","Stone lingam and yoni symbols"]},n:"Harappa",loc:"Sahiwal, Punjab (Pakistan)",lat:30.63,lon:72.87,p:1,f:{har:"First Indus site excavated \u2014 Daya Ram Sahni, 1921, on the Ravi. Rows of granaries, working platforms, Cemetery R-37. The civilisation is named after it."}},{id:"mohenjodaro",r:["indus"],u:{har:["Great Bath","Great Granary \u2014 the largest Harappan building","Pillared assembly hall","Bronze \u201CDancing Girl\u201D","Steatite \u201CPriest-King\u201D bust","Pashupati (proto-Shiva) seal","Piece of woven cotton cloth","Three Mesopotamian-type cylinder seals"]},n:"Mohenjo-daro",loc:"Larkana, Sindh (Pakistan)",lat:27.33,lon:68.14,p:1,f:{har:"Excavated by R.D. Banerji, 1922, on the Indus. Great Bath, Great Granary, bronze \u201CDancing Girl\u201D, steatite \u201CPriest-King\u201D, Pashupati seal. UNESCO World Heritage Site."}},{id:"chanhudaro",r:["indus"],u:{har:["The only city without a citadel","Bead-making factory","Lipstick and other cosmetics","Inkpot","Dog\u2019s paw prints chasing a cat\u2019s, on a brick","Bronze models of bullock carts and ekkas"]},n:"Chanhudaro",loc:"Sindh (Pakistan)",lat:26.17,lon:68.32,p:2,f:{har:"N.G. Majumdar, 1931. The only Harappan city without a citadel; bead-making and seal workshops."}},{id:"kotdiji",r:["indus"],u:{har:["Fortified pre-Harappan town","Houses of stone and mud brick","Wheel-made pottery","Signs of destruction by fire"]},n:"Kot Diji",loc:"Khairpur, Sindh (Pakistan)",lat:27.34,lon:68.71,p:2,f:{har:"Fortified pre-Harappan town (c. 3300 BCE) east of the Indus; gives its name to the Kot Dijian phase. Excavated by F.A. Khan, 1955."}},{id:"amri",r:["indus"],u:{har:["Pre-Harappan layers beneath Harappan ones","Remains of rhinoceros","Distinct \u201CAmri ware\u201D pottery"]},n:"Amri",loc:"Jamshoro, Sindh (Pakistan)",lat:25.91,lon:67.92,p:2,f:{har:"N.G. Majumdar, 1929 \u2014 first site to show a pre-Harappan culture lying beneath a Harappan one. Type site of the Amri culture."}},{id:"sutkagendor",r:["dasht"],u:{har:["Westernmost Harappan site","Fortified citadel","Trade post on the route to Mesopotamia","Clay bangles"]},n:"Sutkagen Dor",loc:"Makran coast, Balochistan (Pakistan)",lat:25.53,lon:61.98,p:2,f:{har:"Westernmost Harappan site, near the Iran border; a coastal trading post. Found by Aurel Stein, 1927."}},{id:"rakhigarhi",r:["chautang"],u:{har:["Largest Harappan site in India","First Harappan genome sequenced (2019)","Cemetery with dozens of burials","Bead and jewellery workshops","Terracotta wheels, toys and figurines"]},n:"Rakhigarhi",loc:"Hisar, Haryana",lat:29.29,lon:76.11,p:1,f:{har:"One of the largest Harappan cities and the largest in India. Ancient DNA from a skeleton here was published in 2019."}},{id:"banawali",r:["ghaggar"],u:{har:["Terracotta toy plough","High-quality barley","Radial (not grid) street plan","Lapis lazuli beads"]},n:"Banawali",loc:"Fatehabad, Haryana",lat:29.6,lon:75.39,p:2,f:{har:"R.S. Bisht, 1974. Terracotta toy plough, high-quality barley, radial street plan."}},{id:"bhirrana",r:["ghaggar"],u:{har:["Claimed earliest levels (c. 7570\u20136200 BCE)","Graffiti of a dancing girl on pottery","Hakra ware (pre-Harappan pottery)"]},n:"Bhirrana",loc:"Fatehabad, Haryana",lat:29.55,lon:75.55,p:3,f:{har:"Claimed by the ASI to have the oldest Harappan-culture levels (pre-Harappan, c. 7th\u20136th millennium BCE). A potsherd shows a \u201Cdancing girl\u201D figure."}},{id:"kalibangan",r:["ghaggar"],u:{har:["Ploughed field (pre-Harappan)","Fire altars","Black bangles \u2014 the meaning of the name","Wooden drain","Camel bones","Mesopotamian cylinder seal","Earliest recorded earthquake evidence","Both citadel and lower town fortified"]},n:"Kalibangan",loc:"Hanumangarh, Rajasthan",lat:29.47,lon:74.13,p:1,f:{har:"\u201CBlack bangles\u201D, on the Ghaggar. Ploughed field (pre-Harappan), fire altars, earliest recorded earthquake evidence. Identified by A. Ghosh (1953); excavated by B.B. Lal and B.K. Thapar."}},{id:"lothal",r:["bhogavo","sabarmati"],u:{har:["Dockyard","Rice husk","Fire altars","Bead-making factory","Persian Gulf button seal","Terracotta ship model","Double burial (man and woman)","Ivory scale","Game board like chess"]},n:"Lothal",loc:"Ahmedabad, Gujarat",lat:22.52,lon:72.25,p:1,f:{har:"S.R. Rao, 1954\u201355. Port town with the earliest known dockyard, bead factory, rice husk and fire altars, near the Gulf of Khambhat."}},{id:"dholavira",r:["manhar"],u:{har:["Three-part city: citadel, middle and lower town","Reservoirs and dams for water harvesting","Signboard of ten large Indus signs","Open ground often called a stadium","Memorial burial mounds (tumuli)"]},n:"Dholavira",loc:"Kutch, Gujarat",lat:23.89,lon:70.21,p:1,f:{har:"On Khadir Bet in the Rann of Kutch. Three-part city, elaborate water reservoirs, \u201Csignboard\u201D of ten Indus signs. Found by J.P. Joshi (1967\u201368), excavated by R.S. Bisht (1990). UNESCO site, 2021."}},{id:"surkotada",u:{har:["Bones identified as horse (debated)","Fortified citadel and residential area","Pot burials"]},n:"Surkotada",loc:"Kutch, Gujarat",lat:23.62,lon:70.84,p:2,f:{har:"J.P. Joshi, 1964. Fortified settlement; bones identified (debatably) as horse remains."}},{id:"rangpur",r:["bhadar"],u:{har:["Rice husk","Type site of the late Harappan \u201CRangpur culture\u201D","Middle Palaeolithic tools in the river sections"]},n:"Rangpur",loc:"Surendranagar, Gujarat",lat:22.4,lon:71.92,p:3,f:{har:"Late Harappan site in Saurashtra; rice husk found. Excavated by M.S. Vats and later S.R. Rao (1953\u201356)."}},{id:"ropar",r:["sutlej"],u:{har:["Burial of a man with his dog","First Harappan site dug after Independence","Long sequence from Harappan to medieval times"]},n:"Ropar (Rupnagar)",loc:"Rupnagar, Punjab",lat:30.97,lon:76.53,p:2,f:{har:"On the Sutlej. First Harappan site excavated after Independence (Y.D. Sharma, 1953\u201355); a man buried with his dog."}},{id:"alamgirpur",r:["hindon"],u:{har:["Easternmost Harappan site","Impression of cloth on a trough","Late Harappan pottery and beads"]},n:"Alamgirpur",loc:"Meerut, Uttar Pradesh",lat:29,lon:77.48,p:2,f:{har:"Easternmost Harappan site, on the Hindon (a Yamuna tributary). Excavated by Y.D. Sharma, 1958."}},{id:"manda",r:["chenab"],u:{har:["Northernmost Harappan site in India","In the Himalayan foothills","Pre-, mature and late Harappan phases"]},n:"Manda",loc:"Jammu, J&K",lat:32.93,lon:74.82,p:2,f:{har:"Northernmost Harappan site in India, on the Chenab near Akhnoor. Excavated by J.P. Joshi."}},{id:"shortugai",r:["amudarya","kokcha"],u:{har:["Northernmost Harappan site","Trading post near the lapis lazuli mines of Badakhshan","Irrigation canals"]},n:"Shortugai",loc:"Takhar (Afghanistan)",lat:37.35,lon:69.47,p:2,f:{har:"Northernmost Harappan site \u2014 a trading colony on the Amu Darya (Oxus), probably for lapis lazuli from Badakhshan. Excavated by a French team under H.-P. Francfort."}},{id:"daimabad",r:["pravara"],u:{har:["Southernmost Harappan-linked site","Bronze chariot with a driver, drawn by two oxen","Bronze rhinoceros, elephant and buffalo"]},n:"Daimabad",loc:"Ahilyanagar (Ahmednagar), Maharashtra",lat:19.51,lon:74.7,p:2,f:{har:"Southernmost Harappan-linked site, on the Pravara. Hoard of bronzes: chariot with driver, rhinoceros, elephant and buffalo."}},{id:"sanauli",r:["yamuna","hindon"],u:{har:["Wooden chariots sheathed in copper","Coffins with copper decoration","Antenna swords, shields and a helmet","Large cemetery (more than 100 burials)"]},n:"Sanauli",loc:"Baghpat, Uttar Pradesh",lat:29.14,lon:77.24,p:3,f:{har:"Large Bronze Age cemetery (c. 2000\u20131800 BCE), contemporary with the late Harappan phase; 2018 digs found chariots, swords and coffins."}},{id:"bhimbetka",n:"Bhimbetka",loc:"Raisen, Madhya Pradesh",lat:22.94,lon:77.61,p:1,f:{pal:"Rock shelters used from the Lower Palaeolithic onward, with Acheulian tools. Discovered by V.S. Wakankar, 1957. UNESCO site (2003).",mes:"Hundreds of rock paintings, many of them Mesolithic \u2014 hunting, dancing and animals \u2014 with microliths in the shelters."}},{id:"attirampakkam",r:["kortallaiyar"],n:"Attirampakkam",loc:"Tiruvallur, Tamil Nadu",lat:13.23,lon:79.88,p:1,f:{pal:"Acheulian tools dated to c. 1.5 million years ago \u2014 among the oldest in India. Found by Robert Bruce Foote and William King, 1863."}},{id:"pallavaram",n:"Pallavaram",loc:"Chennai, Tamil Nadu",lat:12.97,lon:80.15,p:2,f:{pal:"Robert Bruce Foote found India\u2019s first recognised Palaeolithic tool (a handaxe) here in 1863 \u2014 the \u201CMadrasian\u201D industry."}},{id:"soan",r:["soan"],n:"Soan Valley",loc:"Potwar Plateau, Punjab (Pakistan)",lat:33.5,lon:73.1,p:2,f:{pal:"Type area of the Soanian culture \u2014 pebble chopper and chopping tools of the Lower Palaeolithic (de Terra and Paterson, 1935)."}},{id:"hunsgi",r:["krishna"],n:"Hunsgi\u2013Isampur",loc:"Yadgir, Karnataka",lat:16.46,lon:76.52,p:2,f:{pal:"Hunsgi\u2013Baichbal valleys: rich Acheulian sites, including the Isampur quarry-workshop (c. 1.2 million years). Excavated by K. Paddayya."}},{id:"didwana",n:"Didwana",loc:"Nagaur, Rajasthan",lat:27.4,lon:74.57,p:3,f:{pal:"Lower to Middle Palaeolithic sequence at Singi Talav in the Thar, recording wetter climate phases."}},{id:"hathnora",r:["narmada"],n:"Hathnora",loc:"Sehore, Madhya Pradesh",lat:22.87,lon:77.83,p:1,f:{pal:"On the Narmada. The \u201CNarmada Man\u201D skull cap, found by Arun Sonakia (GSI) in 1982 \u2014 India\u2019s oldest known hominin fossil."}},{id:"nevasa",r:["pravara"],n:"Nevasa",loc:"Ahilyanagar (Ahmednagar), Maharashtra",lat:19.55,lon:74.93,p:2,f:{pal:"On the Pravara. Type site of the Middle Palaeolithic \u201CNevasian\u201D flake industry (H.D. Sankalia)."}},{id:"patne",n:"Patne",loc:"Jalgaon, Maharashtra",lat:20.4,lon:74.95,p:3,f:{pal:"Upper Palaeolithic site with engraved ostrich-eggshell pieces (c. 25,000 years ago)."}},{id:"belan",r:["belan"],n:"Belan Valley (Lohanda Nala)",loc:"Prayagraj, Uttar Pradesh",lat:24.98,lon:82.18,p:2,f:{pal:"Continuous Palaeolithic \u2192 Mesolithic \u2192 Neolithic sequence (G.R. Sharma). An Upper Palaeolithic bone figurine, often called a \u201Cmother goddess\u201D, came from Lohanda Nala."}},{id:"kurnool",n:"Kurnool Caves",loc:"Kurnool, Andhra Pradesh",lat:15.43,lon:78.16,p:3,f:{pal:"Billa Surgam caves: Upper Palaeolithic bone tools and animal remains, explored by Robert Bruce Foote in 1884."}},{id:"jwalapuram",r:["jurreru"],n:"Jwalapuram",loc:"Kurnool, Andhra Pradesh",lat:15.3,lon:78.12,p:3,f:{pal:"Middle Palaeolithic tools found both below and above the Toba volcanic ash (c. 74,000 years ago)."}},{id:"renigunta",n:"Renigunta",loc:"Tirupati, Andhra Pradesh",lat:13.65,lon:79.51,p:3,f:{pal:"Upper Palaeolithic blade-and-burin industry."}},{id:"pahalgam",r:["lidder"],n:"Pahalgam",loc:"Anantnag, J&K",lat:34.01,lon:75.31,p:3,f:{pal:"Lower Palaeolithic tools from the terraces of the Liddar valley."}},{id:"baghor",r:["son"],n:"Baghor I",loc:"Sidhi, Madhya Pradesh",lat:24.35,lon:82,p:3,f:{pal:"Son valley. Late Upper Palaeolithic platform with a natural triangular stone, read as one of the earliest shrines in India (c. 9000\u20138000 BCE)."}},{id:"adamgarh",r:["narmada"],n:"Adamgarh",loc:"Narmadapuram (Hoshangabad), Madhya Pradesh",lat:22.75,lon:77.73,p:2,f:{pal:"Acheulian tools in the rock shelters.",mes:"With Bagor, gives the earliest evidence of animal domestication in India (c. 5000 BCE); microliths and rock art."}},{id:"bagor",r:["kothari"],n:"Bagor",loc:"Bhilwara, Rajasthan",lat:25.36,lon:74.37,p:1,f:{mes:"On the Kothari river; the largest Mesolithic site in India. Early domesticated sheep and goat (c. 5000 BCE). Excavated by V.N. Misra."}},{id:"langhnaj",n:"Langhnaj",loc:"Mehsana, Gujarat",lat:23.45,lon:72.48,p:2,f:{mes:"Microliths, human skeletons and animal bones on sand dunes. Excavated by H.D. Sankalia."}},{id:"sarainaharrai",r:["ganga"],n:"Sarai Nahar Rai",loc:"Pratapgarh, Uttar Pradesh",lat:25.8,lon:81.85,p:1,f:{mes:"Earliest dated Mesolithic site of the Ganga plain (c. 8400 BCE). 11 burials, including a grave with four individuals."}},{id:"mahadaha",n:"Mahadaha",loc:"Pratapgarh, Uttar Pradesh",lat:26.05,lon:81.97,p:2,f:{mes:"Lake-side camp with a butchering area and a cemetery of about 28 burials, some double; bone ornaments."}},{id:"damdama",r:["sai"],n:"Damdama",loc:"Pratapgarh, Uttar Pradesh",lat:25.95,lon:82.2,p:2,f:{mes:"41 human burials, including multiple burials; an ivory pendant. Excavated by Allahabad University, 1982\u201387."}},{id:"chopanimando",r:["belan"],u:{neo:["Beehive-shaped huts","Hand-made pottery \u2014 among the earliest","Wild rice"]},n:"Chopani Mando",loc:"Prayagraj, Uttar Pradesh",lat:24.917,lon:82.083,p:1,f:{mes:"Belan valley. Beehive-shaped huts and hand-made pottery \u2014 among the earliest pottery in the world (G.R. Sharma).",neo:"Shows the shift from food-gathering to food-producing, with early wild rice."}},{id:"tilwara",r:["luni"],n:"Tilwara",loc:"Balotra (Barmer), Rajasthan",lat:25.87,lon:72.07,p:3,f:{mes:"On the Luni; microliths with bones of domesticated animals."}},{id:"birbhanpur",r:["damodar"],n:"Birbhanpur",loc:"Paschim Bardhaman, West Bengal",lat:23.55,lon:87.35,p:3,f:{mes:"On the Damodar near Durgapur; microliths and possible hut floors (B.B. Lal, 1957)."}},{id:"teri",n:"Teri sites",loc:"Thoothukudi, Tamil Nadu",lat:8.65,lon:78,p:3,f:{mes:"Microliths on coastal red sand dunes (\u201Cteri\u201D)."}},{id:"lekhahia",n:"Lekhahia",loc:"Mirzapur, Uttar Pradesh",lat:24.85,lon:82.85,p:3,f:{mes:"Rock shelters in the Kaimur hills with paintings and 17 human skeletons."}},{id:"mehrgarh",r:["bolan"],u:{neo:["Earliest farming in South Asia \u2014 wheat and barley","Domesticated cattle, sheep and goats","Mud-brick houses and storage buildings","Earliest cotton in South Asia","Drilled teeth \u2014 early dentistry"]},n:"Mehrgarh",loc:"Kachhi, Balochistan (Pakistan)",lat:29.38,lon:67.61,p:1,f:{neo:"Earliest farming village in South Asia (c. 7000 BCE): wheat, barley, cattle, mud-brick houses. A forerunner of the Harappan civilisation. J.-F. Jarrige, 1974."}},{id:"burzahom",r:["jhelum"],u:{neo:["Pit dwellings (underground homes)","Dogs buried with their masters","Rectangular stone harvesters \u2014 rare in India","Bone tools: harpoons, needles, arrowheads","Slab engraved with a hunting scene and two \u201Csuns\u201D","Trepanned (drilled) skull \u2014 early surgery","Name means \u201Cplace of birch\u201D"]},n:"Burzahom",loc:"Srinagar, J&K",lat:34.17,lon:74.88,p:1,f:{neo:"Pit-dwellings; dogs buried with their masters; bone tools. Excavated by T.N. Khazanchi (ASI), 1960\u201371."}},{id:"gufkral",r:["jhelum"],u:{neo:["Name means \u201Ccave of the potter\u201D","Pit dwellings","Early aceramic (pre-pottery) phase","Bone tools and domestic animals"]},n:"Gufkral",loc:"Pulwama, J&K",lat:33.93,lon:75.1,p:2,f:{neo:"\u201CCave of the potter\u201D: pit-dwellings, bone tools, early farming and herding."}},{id:"koldihwa",r:["belan"],u:{neo:["Rice husk in pottery \u2014 early rice (dates disputed)","Circular huts","Cord-impressed pottery"]},n:"Koldihwa",loc:"Prayagraj, Uttar Pradesh",lat:24.9,lon:82.03,p:1,f:{neo:"Belan valley. Rice husk impressions in pottery \u2014 once claimed as the earliest rice in India; the early dates are disputed."}},{id:"mahagara",r:["belan"],u:{neo:["Cattle pen with hoof impressions","Hut floors with post-holes","Rice and cord-impressed pottery"]},n:"Mahagara",loc:"Prayagraj, Uttar Pradesh",lat:24.88,lon:82.07,p:2,f:{neo:"Across the Belan from Koldihwa; a cattle pen and hut floors."}},{id:"lahuradewa",r:["ghaghara"],u:{neo:["Early rice (claimed 7th millennium BCE)","Among the earliest pottery in South Asia","Lake-side settlement"]},n:"Lahuradewa",loc:"Sant Kabir Nagar, Uttar Pradesh",lat:26.77,lon:82.95,p:2,f:{neo:"Lake-side site with very early rice (7th millennium BCE claimed) and early pottery."}},{id:"chirand",r:["ganga","ghaghara"],u:{neo:["Rich bone and antler tools","Rice, wheat, barley and lentils","Reed huts plastered with mud","Terracotta figurines"]},n:"Chirand",loc:"Saran, Bihar",lat:25.73,lon:84.85,p:1,f:{neo:"Near the Ganga\u2013Ghaghara confluence; rich bone and antler tools, rice cultivation."}},{id:"maski",r:["maski"],u:{neo:["Ashokan edict that names \u201CAsoka\u201D","Neolithic\u2013Chalcolithic levels","Megalithic burials"]},n:"Maski",loc:"Raichur, Karnataka",lat:15.96,lon:76.65,p:2,f:{neo:"Neolithic\u2013Chalcolithic settlement. Also the Ashokan edict (found 1915) that first named \u201CDevanampiya Asoka\u201D."}},{id:"brahmagiri",u:{neo:["Neolithic \u2192 megalithic \u2192 early historic sequence","Excavated by Mortimer Wheeler (1947)","Ashokan minor rock edict","Child burials in urns"]},n:"Brahmagiri",loc:"Chitradurga, Karnataka",lat:14.82,lon:76.8,p:2,f:{neo:"Neolithic \u2192 megalithic \u2192 early historic sequence (Mortimer Wheeler, 1947); Ashokan minor rock edict nearby."}},{id:"sanganakallu",u:{neo:["Stone-axe workshops on granite hills","Ash mounds of burnt cattle dung","Kupgal rock art and \u201Crock gongs\u201D"]},n:"Sanganakallu",loc:"Ballari, Karnataka",lat:15.18,lon:76.97,p:2,f:{neo:"Large Neolithic settlement on granite hills with stone-axe workshops; Kupgal rock art nearby."}},{id:"tekkalakota",u:{neo:["Circular huts on granite hills","Burials beneath houses","Neolithic\u2013Chalcolithic farming"]},n:"Tekkalakota",loc:"Ballari, Karnataka",lat:15.53,lon:76.88,p:3,f:{neo:"Circular huts and burials of the southern Neolithic\u2013Chalcolithic."}},{id:"paiyampalli",u:{neo:["Pit dwellings","Horse-gram (kulthi) cultivation","Neolithic to megalithic sequence"]},n:"Paiyampalli",loc:"Tirupattur, Tamil Nadu",lat:12.52,lon:78.62,p:3,f:{neo:"Neolithic\u2013megalithic site in Tamil Nadu; pit dwellings and horse-gram."}},{id:"daojali",u:{neo:["Polished stone axes","Jadeite, probably from Myanmar","Cord-marked pottery","Grinding stones"]},n:"Daojali Hading",loc:"Dima Hasao, Assam",lat:25.4,lon:93.03,p:2,f:{neo:"North-east Neolithic: polished stone axes, jadeite and cord-marked pottery, linked with South-east Asia."}},{id:"sarutaru",r:["brahmaputra"],u:{neo:["Shouldered stone celts","Cord-marked pottery"]},n:"Sarutaru",loc:"Kamrup, Assam",lat:26.07,lon:91.87,p:3,f:{neo:"Shouldered stone celts and cord-marked pottery."}},{id:"kuchai",r:["burhabalang"],u:{neo:["Polished stone celts","Hand-made coarse pottery"]},n:"Kuchai",loc:"Mayurbhanj, Odisha",lat:21.95,lon:86.73,p:3,f:{neo:"Polished stone celts and coarse pottery of the eastern Neolithic."}},{id:"lumbini",n:"Lumbini",loc:"Rupandehi (Nepal)",lat:27.47,lon:83.28,p:1,f:{bud:"Birthplace of Siddhartha Gautama (c. 563 BCE, traditional). Ashoka\u2019s Rummindei pillar marks the spot. UNESCO site."}},{id:"kapilavastu",r:["rohini"],n:"Kapilavastu (Piprahwa)",loc:"Siddharthnagar, Uttar Pradesh",lat:27.44,lon:83.13,p:2,f:{bud:"Capital of the Shakyas, where the Buddha grew up. A relic casket was found in the Piprahwa stupa (W.C. Pepp\xE9, 1898). Tilaurakot in Nepal is the rival identification."}},{id:"bodhgaya",r:["phalgu"],n:"Bodh Gaya",loc:"Gaya, Bihar",lat:24.7,lon:84.99,p:1,f:{bud:"Enlightenment under the Bodhi tree beside the Niranjana (Phalgu). Mahabodhi Temple \u2014 UNESCO site."}},{id:"sarnath",r:["ganga"],n:"Sarnath",loc:"Varanasi, Uttar Pradesh",lat:25.38,lon:83.02,p:1,f:{bud:"First sermon in the Deer Park (Dharmachakra-pravartana). Ashoka\u2019s Lion Capital \u2014 India\u2019s national emblem; Dhamek Stupa."}},{id:"kushinagar",r:["hiranyavati"],n:"Kushinagar (Kushinara)",loc:"Kushinagar, Uttar Pradesh",lat:26.74,lon:83.89,p:1,jp:"Malla",f:{bud:"Mahaparinirvana \u2014 where the Buddha died (c. 483 BCE). Mahaparinirvana Temple with its reclining Buddha.",mjp:"Malla \xB7 capital Kushinara (with Pava). The Mallas were a republic (gana-sangha)."}},{id:"rajgir",n:"Rajgir (Rajagriha)",loc:"Nalanda, Bihar",lat:25.03,lon:85.42,p:1,jp:"Magadha",f:{bud:"First Buddhist Council (c. 483 BCE) in the Saptaparni cave under Ajatashatru, presided by Mahakassapa; Sutta and Vinaya Pitakas compiled. Gridhrakuta hill, Venuvana.",jai:"Mahavira spent 14 rainy seasons here; Digambaras place his first sermon on Vipulachal hill.",mjp:"Magadha \xB7 capital Rajagriha (Girivraja), ringed by five hills. Haryanka kings Bimbisara and Ajatashatru made Magadha the strongest mahajanapada."}},{id:"vaishali",r:["gandak"],n:"Vaishali",loc:"Vaishali, Bihar",lat:25.99,lon:85.13,p:1,jp:"Vajji",f:{bud:"Second Buddhist Council (c. 383 BCE) under Kalashoka, presided by Sabakami. Ashokan lion pillar at Kolhua; home of Amrapali.",mjp:"Vajji \xB7 capital Vaishali \u2014 a republic (gana-sangha) of eight clans including the Licchavis and Videhas; conquered by Ajatashatru."}},{id:"pataliputra",r:["ganga","son","gandak"],n:"Pataliputra",loc:"Patna, Bihar",lat:25.61,lon:85.14,p:1,jp:"Magadha",f:{bud:"Third Buddhist Council (c. 250 BCE) under Ashoka, presided by Moggaliputta Tissa; Abhidhamma Pitaka completed.",jai:"First Jain Council (c. 300 BCE) under Sthulabhadra; the 12 Angas compiled.",mjp:"Magadha \xB7 later capital. Fort of Pataligrama built by Ajatashatru; Udayin made it the capital. Later the Mauryan capital."}},{id:"kundalvana",r:["jhelum"],n:"Kundalvana",loc:"Near Srinagar, J&K",lat:34.15,lon:74.9,p:2,f:{bud:"Fourth Buddhist Council (1st\u20132nd c. CE) under Kanishka, presided by Vasumitra with Ashvaghosha; Buddhism split into Mahayana and Hinayana. Usually identified with Harwan."}},{id:"shravasti",r:["rapti"],n:"Shravasti",loc:"Shravasti, Uttar Pradesh",lat:27.52,lon:82.05,p:1,jp:"Kosala",f:{bud:"Jetavana monastery, gifted by Anathapindika; the Buddha spent about 24 rainy seasons here.",jai:"Birthplace of Sambhavanatha, the 3rd Tirthankara.",mjp:"Kosala \xB7 capital Shravasti. King Prasenajit was a contemporary of the Buddha; Kosala later fell to Magadha."}},{id:"sankassa",n:"Sankassa (Sankisa)",loc:"Farrukhabad, Uttar Pradesh",lat:27.33,lon:79.27,p:3,f:{bud:"Where the Buddha descended from the Trayastrimsha heaven; Ashokan elephant capital. One of the eight great pilgrimage sites."}},{id:"sanchi",r:["betwa"],n:"Sanchi",loc:"Raisen, Madhya Pradesh",lat:23.48,lon:77.74,p:1,f:{bud:"Great Stupa, begun by Ashoka (3rd c. BCE); the carved toranas were added in the 1st c. BCE. UNESCO site."}},{id:"bharhut",n:"Bharhut",loc:"Satna, Madhya Pradesh",lat:24.45,lon:80.85,p:2,f:{bud:"Shunga-period stupa (2nd c. BCE) with Jataka reliefs on its railings. Found by Alexander Cunningham, 1873; now in the Indian Museum, Kolkata."}},{id:"nalanda",n:"Nalanda",loc:"Nalanda, Bihar",lat:25.14,lon:85.44,p:1,f:{bud:"Mahavihara founded under Kumaragupta I (5th c. CE); Xuanzang studied here. Sacked by Bakhtiyar Khalji c. 1200. UNESCO site."}},{id:"vikramashila",r:["ganga"],n:"Vikramashila",loc:"Bhagalpur, Bihar",lat:25.32,lon:87.28,p:2,f:{bud:"Mahavihara founded by the Pala king Dharmapala (late 8th c.); Atisha Dipankara taught here."}},{id:"ajanta",r:["waghora"],n:"Ajanta",loc:"Chh. Sambhajinagar (Aurangabad), Maharashtra",lat:20.55,lon:75.7,p:1,f:{bud:"30 rock-cut caves (2nd c. BCE \u2013 5th c. CE) on the Waghora, with Jataka murals; Vakataka patronage. UNESCO site."}},{id:"ellora",n:"Ellora",loc:"Chh. Sambhajinagar (Aurangabad), Maharashtra",lat:20.03,lon:75.18,p:1,f:{bud:"Caves 1\u201312 are Buddhist (including the Vishvakarma chaitya). Ellora\u2019s 34 caves are Buddhist, Hindu (Kailasa, cave 16) and Jain. UNESCO site.",jai:"Caves 30\u201334 are Digambara Jain (Indra Sabha, Jagannath Sabha), 9th c. CE."}},{id:"karla",n:"Karla Caves",loc:"Pune, Maharashtra",lat:18.78,lon:73.47,p:2,f:{bud:"Great Chaitya (1st c. BCE \u2013 1st c. CE) \u2014 the largest rock-cut chaitya hall in India."}},{id:"kanheri",n:"Kanheri Caves",loc:"Mumbai, Maharashtra",lat:19.21,lon:72.91,p:3,f:{bud:"More than 100 Buddhist caves (1st c. BCE \u2013 10th c. CE) in Sanjay Gandhi National Park."}},{id:"amaravati",r:["krishna"],n:"Amaravati",loc:"Guntur region, Andhra Pradesh",lat:16.57,lon:80.36,p:1,f:{bud:"Great stupa of the Satavahana period on the Krishna; gives its name to the Amaravati school of art."}},{id:"nagarjunakonda",r:["krishna"],n:"Nagarjunakonda",loc:"Palnadu, Andhra Pradesh",lat:16.52,lon:79.24,p:2,f:{bud:"Ikshvaku capital Vijayapuri (3rd c. CE), named after the philosopher Nagarjuna. Monuments moved to an island when the Nagarjuna Sagar dam flooded the valley."}},{id:"taxila",n:"Taxila (Takshashila)",loc:"Rawalpindi, Punjab (Pakistan)",lat:33.75,lon:72.82,p:1,jp:"Gandhara",f:{bud:"Great centre of learning and of Gandhara art; Dharmarajika stupa. UNESCO site.",mjp:"Gandhara \xB7 capital Takshashila. King Pukkusati; later conquered by the Achaemenid Persians."}},{id:"dhauli",r:["daya"],n:"Dhauli",loc:"Khordha, Odisha",lat:20.19,lon:85.84,p:2,f:{bud:"Ashokan rock edicts beside the Daya river, linked with the Kalinga War (261 BCE), including the separate Kalinga edicts. Shanti Stupa (1972)."}},{id:"ratnagiri",n:"Ratnagiri",loc:"Jajpur, Odisha",lat:20.64,lon:86.33,p:3,f:{bud:"Vajrayana monastery (5th\u201313th c.) \u2014 part of Odisha\u2019s \u201CDiamond Triangle\u201D with Udayagiri and Lalitgiri."}},{id:"kesariya",r:["gandak"],n:"Kesariya",loc:"East Champaran, Bihar",lat:26.33,lon:84.85,p:3,f:{bud:"One of the largest stupas ever excavated; tradition says the Buddha gave his alms bowl to the Licchavis here."}},{id:"kundagrama",r:["gandak"],n:"Kundagrama",loc:"Vaishali, Bihar",lat:26.03,lon:85.17,p:1,f:{jai:"Birthplace of Mahavira (c. 599 BCE, traditional), son of Siddhartha and the Licchavi princess Trishala. Identified with Basokund near Vaishali."}},{id:"pawapuri",n:"Pawapuri",loc:"Nalanda, Bihar",lat:25.09,lon:85.54,p:1,f:{jai:"Where Mahavira attained nirvana (c. 527 BCE, traditional). The Jal Mandir stands in a lotus tank."}},{id:"vallabhi",n:"Vallabhi",loc:"Bhavnagar, Gujarat",lat:21.89,lon:71.88,p:1,f:{jai:"Second Jain Council (5th c. CE) under Devardhi Kshamashramana \u2014 the Shvetambara canon was written down."}},{id:"mathura",r:["yamuna"],n:"Mathura",loc:"Mathura, Uttar Pradesh",lat:27.49,lon:77.67,p:1,jp:"Surasena",f:{jai:"Kankali Tila: a Jain stupa and Kushan-period sculptures (1st\u20132nd c. CE) of the Mathura school.",mjp:"Surasena \xB7 capital Mathura, on the Yamuna. King Avantiputra was a disciple of the Buddha."}},{id:"shravanabelagola",n:"Shravanabelagola",loc:"Hassan, Karnataka",lat:12.86,lon:76.49,p:1,f:{jai:"57-ft monolithic Gommateshwara (Bahubali), made for Chavundaraya, minister of the Western Gangas (c. 981\u2013983 CE); Mahamastakabhisheka every 12 years. Chandragupta Maurya and Bhadrabahu ended their lives on Chandragiri hill."}},{id:"dilwara",n:"Dilwara Temples",loc:"Mount Abu, Rajasthan",lat:24.61,lon:72.72,p:1,f:{jai:"Marble temples: Vimal Vasahi (1031) by Vimal Shah, minister of the Chalukya king Bhima I; Luna Vasahi (1230) by Vastupala and Tejapala."}},{id:"ranakpur",n:"Ranakpur",loc:"Pali, Rajasthan",lat:25.12,lon:73.47,p:2,f:{jai:"Chaumukha temple of Adinatha (15th c.), built by Dharna Shah under Rana Kumbha; 1,444 carved pillars."}},{id:"palitana",r:["shetrunji"],n:"Palitana (Shatrunjaya)",loc:"Bhavnagar, Gujarat",lat:21.48,lon:71.8,p:1,f:{jai:"Shatrunjaya hill: more than 800 temples \u2014 the holiest Shvetambara pilgrimage, linked with Rishabhanatha."}},{id:"girnar",n:"Girnar",loc:"Junagadh, Gujarat",lat:21.53,lon:70.53,p:2,f:{jai:"Neminatha, the 22nd Tirthankara, attained nirvana here. Ashoka\u2019s rock edict and Rudradaman\u2019s inscription lie at the foot of the hill."}},{id:"sammedshikhar",n:"Sammed Shikharji",loc:"Giridih, Jharkhand",lat:23.96,lon:86.13,p:1,f:{jai:"Parasnath hill: 20 of the 24 Tirthankaras attained nirvana here \u2014 the most sacred Jain tirtha."}},{id:"udayagiri",n:"Udayagiri & Khandagiri",loc:"Bhubaneswar, Odisha",lat:20.26,lon:85.78,p:1,f:{jai:"Rock-cut cells for Jain monks under Kharavela of Kalinga (Mahameghavahana dynasty, 1st c. BCE); Hathigumpha inscription; Rani Gumpha."}},{id:"khajuraho",n:"Khajuraho",loc:"Chhatarpur, Madhya Pradesh",lat:24.85,lon:79.93,p:2,f:{jai:"Eastern group: Parshvanatha and Adinatha temples of the Chandelas (10th\u201311th c.). UNESCO site."}},{id:"sittanavasal",n:"Sittanavasal",loc:"Pudukkottai, Tamil Nadu",lat:10.46,lon:78.73,p:2,f:{jai:"Arivar Koil cave with Jain murals (7th\u20139th c.); nearby rock beds carry Tamil-Brahmi inscriptions."}},{id:"moodabidri",n:"Moodabidri",loc:"Dakshina Kannada, Karnataka",lat:13.07,lon:74.99,p:3,f:{jai:"\u201CJain Kashi\u201D of the south; Saavira Kambada Basadi (1,000 pillars), 1430 CE."}},{id:"gwalior",n:"Gopachal, Gwalior",loc:"Gwalior, Madhya Pradesh",lat:26.23,lon:78.17,p:3,f:{jai:"Colossal rock-cut Tirthankara images on the fort hill, Tomara period (15th c.)."}},{id:"ayodhya",r:["ghaghara"],n:"Ayodhya (Saketa)",loc:"Ayodhya, Uttar Pradesh",lat:26.8,lon:82.2,p:2,jp:"Kosala",f:{jai:"Birthplace of Rishabhanatha, the 1st Tirthankara, and of four others.",mjp:"Kosala \xB7 Saketa/Ayodhya was Kosala\u2019s other great city, sometimes named as its capital."}},{id:"hastinapur",r:["ganga"],n:"Hastinapur",loc:"Meerut, Uttar Pradesh",lat:29.16,lon:78.01,p:2,jp:"Kuru",f:{jai:"Birthplace of Shantinatha, Kunthunatha and Aranatha (16th\u201318th Tirthankaras).",mjp:"Kuru \xB7 the older capital in tradition, before Indraprastha. Excavated by B.B. Lal, 1950\u201352."}},{id:"champa",r:["ganga"],n:"Champa",loc:"Bhagalpur, Bihar",lat:25.25,lon:86.95,p:1,jp:"Anga",f:{mjp:"Anga \xB7 capital Champa, where the Champa meets the Ganga. Annexed by Bimbisara of Magadha.",jai:"Vasupujya, the 12th Tirthankara, was born and attained nirvana here."}},{id:"varanasi",r:["ganga"],n:"Varanasi",loc:"Varanasi, Uttar Pradesh",lat:25.32,lon:83.01,p:1,jp:"Kashi",f:{mjp:"Kashi \xB7 capital Varanasi. Famed for textiles; absorbed by Kosala, then Magadha.",jai:"Birthplace of Parshvanatha (23rd Tirthankara) and Suparshvanatha (7th)."}},{id:"pava",n:"Pava",loc:"Fazilnagar, Kushinagar, Uttar Pradesh",lat:26.72,lon:84.04,p:3,jp:"Malla",f:{mjp:"Malla \xB7 second capital, usually identified with Fazilnagar. Some link Pava with Pawapuri in Bihar, where Mahavira died."}},{id:"suktimati",n:"Suktimati",loc:"Near Banda, Uttar Pradesh (exact site uncertain)",lat:25.47,lon:80.33,p:2,jp:"Chedi",f:{mjp:"Chedi \xB7 capital Suktimati (Sotthivati), in Bundelkhand. Linked in legend with Shishupala."}},{id:"kaushambi",r:["yamuna"],n:"Kaushambi",loc:"Kaushambi, Uttar Pradesh",lat:25.34,lon:81.39,p:1,jp:"Vatsa",f:{mjp:"Vatsa \xB7 capital Kaushambi on the Yamuna. King Udayana, hero of Bhasa\u2019s Svapnavasavadattam.",bud:"Ghoshitarama monastery; the Buddha stayed here several times.",jai:"Birthplace of Padmaprabha, the 6th Tirthankara."}},{id:"indraprastha",r:["yamuna"],n:"Indraprastha",loc:"Purana Qila, Delhi",lat:28.61,lon:77.24,p:1,jp:"Kuru",f:{mjp:"Kuru \xB7 capital Indraprastha. The Kurus later turned into a republic."}},{id:"ahichchhatra",r:["ramganga"],n:"Ahichchhatra",loc:"Bareilly, Uttar Pradesh",lat:28.37,lon:79.13,p:2,jp:"Panchala",f:{mjp:"Panchala (north) \xB7 capital Ahichchhatra."}},{id:"kampilya",r:["ganga"],n:"Kampilya",loc:"Farrukhabad, Uttar Pradesh",lat:27.62,lon:79.28,p:2,jp:"Panchala",f:{mjp:"Panchala (south) \xB7 capital Kampilya.",jai:"Birthplace of Vimalanatha, the 13th Tirthankara."}},{id:"viratnagar",n:"Viratanagara (Bairat)",loc:"Kotputli-Behror (Jaipur), Rajasthan",lat:27.45,lon:76.18,p:1,jp:"Matsya",f:{mjp:"Matsya \xB7 capital Viratanagara. Bairat also has Ashoka\u2019s Bhabru edict and a circular Buddhist temple."}},{id:"potana",r:["manjira"],n:"Potana (Potali)",loc:"Bodhan, Telangana",lat:18.66,lon:77.89,p:1,jp:"Assaka",f:{mjp:"Assaka \xB7 capital Potana, usually identified with Bodhan. The only mahajanapada south of the Vindhyas, on the Godavari."}},{id:"ujjayini",r:["shipra"],n:"Ujjayini (Ujjain)",loc:"Ujjain, Madhya Pradesh",lat:23.18,lon:75.78,p:1,jp:"Avanti",f:{mjp:"Avanti (north) \xB7 capital Ujjayini. King Chanda Pradyota; Avanti was annexed by Magadha under Shishunaga."}},{id:"mahishmati",r:["narmada"],n:"Mahishmati",loc:"Maheshwar, Madhya Pradesh",lat:22.18,lon:75.59,p:2,jp:"Avanti",f:{mjp:"Avanti (south) \xB7 capital Mahishmati, on the Narmada."}},{id:"rajapura",n:"Rajapura",loc:"Rajouri, J&K (identification debated)",lat:33.38,lon:74.31,p:2,jp:"Kamboja",f:{mjp:"Kamboja \xB7 capital Rajapura (Hataka), often identified with Rajouri; many scholars place Kamboja further north-west, in the Hindu Kush. Famed for horses; later a republic."}}],Rs=[{n:"Gandhara",lat:34,lon:72.3,rx:1.3,ry:.9},{n:"Kamboja",lat:33.75,lon:74.2,rx:.85,ry:.55},{n:"Kuru",lat:29.2,lon:77.2,rx:1,ry:.95},{n:"Panchala",lat:28,lon:79.3,rx:1.15,ry:1},{n:"Matsya",lat:27.15,lon:76.35,rx:.8,ry:.65},{n:"Surasena",lat:27.35,lon:77.8,rx:.5,ry:.45},{n:"Chedi",lat:25,lon:79.9,rx:.9,ry:.75},{n:"Vatsa",lat:25.35,lon:81.4,rx:.55,ry:.45},{n:"Kosala",lat:27.05,lon:82.2,rx:1.15,ry:.85},{n:"Kashi",lat:25.35,lon:82.85,rx:.5,ry:.42},{n:"Malla",lat:26.8,lon:83.95,rx:.5,ry:.42},{n:"Vajji",lat:26.2,lon:85.5,rx:.85,ry:.5},{n:"Magadha",lat:25,lon:85.3,rx:.95,ry:.62},{n:"Anga",lat:25,lon:87.05,rx:.7,ry:.6},{n:"Avanti",lat:22.85,lon:75.8,rx:1.15,ry:1.05},{n:"Assaka",lat:18.9,lon:77.7,rx:1.1,ry:.9}],dh=[[76.95,30.7],[76.45,30.25],[75.9,29.95],[75.03,29.53],[74.32,29.58],[73.9,29.32],[73.21,29.19],[72.86,29.12],[72.2,28.95],[71.33,28.77],[70.6,28.2],[70,27.6],[69.6,26.8],[69.4,25.9],[69.6,24.9]],_u=[["Arabian Sea",65.5,15.5,44,0,"sea"],["Bay of Bengal",88.5,15,44,0,"sea"],["Indian Ocean",78.5,6.6,40,0,"sea"],["H I M A L A Y A",83.6,29.6,30,-19,"mtn"],["Hindu Kush",69,35.6,26,18,"mtn"],["Karakoram",76.4,35.9,22,-20,"mtn"],["Tibetan Plateau",87,33.2,30,0,"mtn"],["Thar Desert",71.3,26.4,28,0,"mtn"],["Deccan Plateau",77.3,17.2,30,0,"mtn"],["Vindhya Range",78.3,23.75,22,-8,"mtn"],["Satpura Range",76.8,21.8,20,-4,"mtn"],["Aravalli",73.9,25.55,20,-55,"mtn"],["Western Ghats",74.6,14.3,22,-72,"mtn"],["Eastern Ghats",80,15.6,20,-58,"mtn"],["Rann of Kutch",70.2,24.15,18,0,"mtn"]],fh={indus:{now:"Indus",rv:"Sindhu",anc:"Greek: Indos"},jhelum:{now:"Jhelum",rv:"Vitasta",anc:"Greek: Hydaspes"},chenab:{now:"Chenab",rv:"Asikni",anc:"Later: Chandrabhaga \xB7 Greek: Akesines"},ravi:{now:"Ravi",rv:"Parushni",anc:"Later: Iravati \xB7 Greek: Hydraotes"},beas:{now:"Beas",rv:"Vipash",anc:"Later: Vipasha \xB7 Greek: Hyphasis"},sutlej:{now:"Sutlej",rv:"Shutudri",anc:"Later: Shatadru"},ghaggar:{now:"Ghaggar\u2013Hakra",rv:"Sarasvati",note:"Widely identified with the Rigvedic Sarasvati; the identification is debated."},chautang:{now:"Chautang",rv:"Drishadvati",note:"Identification debated."},yamuna:{now:"Yamuna",rv:"Yamuna",anc:"Kalindi"},ganga:{now:"Ganga",rv:"Ganga",anc:"Jahnavi, Bhagirathi",note:"Named in the Rigveda\u2019s Nadistuti hymn (10.75)."},kabul:{now:"Kabul",rv:"Kubha",anc:"Greek: Kophen"},swat:{now:"Swat",rv:"Suvastu",anc:"Greek: Soastos"},gomal:{now:"Gomal",rv:"Gomati"},kurram:{now:"Kurram",rv:"Krumu"},soan:{now:"Soan",rv:"Sushoma (?)",note:"The Sushoma of the Nadistuti hymn is sometimes identified with the Soan."},amudarya:{now:"Amu Darya",rv:null,anc:"Vakshu (Sanskrit) \xB7 Greek: Oxus"},kokcha:{now:"Kokcha",rv:null,note:"Joins the Amu Darya at Shortugai."},narmada:{now:"Narmada",rv:null,anc:"Reva \xB7 Greek: Namados"},tapi:{now:"Tapi",rv:null,anc:"Tapti"},son:{now:"Son",rv:null,anc:"Shona, Hiranyavaha \xB7 Greek: Erannoboas"},gandak:{now:"Gandak",rv:null,anc:"Sadanira (Shatapatha Brahmana), Narayani"},ghaghara:{now:"Ghaghara",rv:null,anc:"Sarayu",note:"The Rigveda names a Sarayu, but it may be a river further north-west."},rapti:{now:"Rapti",rv:null,anc:"Achiravati (Pali texts)"},gomti:{now:"Gomti",rv:null,anc:"Gomati (Puranas)",note:"Not the Rigvedic Gomati, which is the Gomal."},chambal:{now:"Chambal",rv:null,anc:"Charmanvati"},betwa:{now:"Betwa",rv:null,anc:"Vetravati"},shipra:{now:"Shipra",rv:null,anc:"Kshipra"},luni:{now:"Luni",rv:null,anc:"Lavanavari"},sabarmati:{now:"Sabarmati",rv:null},godavari:{now:"Godavari",rv:null,anc:"Gautami"},krishna:{now:"Krishna",rv:null,anc:"Krishnaveni"},tungabhadra:{now:"Tungabhadra",rv:null,anc:"Pampa"},kaveri:{now:"Kaveri",rv:null,anc:"Ponni (Tamil)"},mahanadi:{now:"Mahanadi",rv:null,anc:"Chitrotpala"},brahmaputra:{now:"Brahmaputra",rv:null,anc:"Lauhitya"},damodar:{now:"Damodar",rv:null},hindon:{now:"Hindon",rv:null,note:"Tributary of the Yamuna."},dasht:{now:"Dasht",rv:null},bolan:{now:"Bolan",rv:null},bhogavo:{now:"Bhogavo",rv:null,note:"Tributary of the Sabarmati."},bhadar:{now:"Bhadar",rv:null},pravara:{now:"Pravara",rv:null,note:"Tributary of the Godavari."},manhar:{now:"Mansar and Manhar",rv:null,note:"Seasonal streams on Khadir Bet."},belan:{now:"Belan",rv:null,note:"Tributary of the Tons, in the Ganga basin."},kothari:{now:"Kothari",rv:null,note:"Tributary of the Banas."},sai:{now:"Sai",rv:null,note:"Tributary of the Gomti."},maski:{now:"Maski",rv:null,note:"Tributary of the Tungabhadra."},kortallaiyar:{now:"Kortallaiyar",rv:null},jurreru:{now:"Jurreru",rv:null},lidder:{now:"Lidder",rv:null,note:"Tributary of the Jhelum."},burhabalang:{now:"Burhabalang",rv:null},rohini:{now:"Rohini",rv:null,note:"The Shakyas and Koliyas quarrelled over its waters."},phalgu:{now:"Phalgu (Lilajan)",rv:null,anc:"Niranjana (Nairanjana)"},hiranyavati:{now:"Hiranyavati",rv:null,note:"Small river beside the Mahaparinirvana site."},waghora:{now:"Waghora",rv:null},daya:{now:"Daya",rv:null,note:"Tradition says it ran red after the Kalinga War."},shetrunji:{now:"Shetrunji",rv:null},ramganga:{now:"Ramganga",rv:null},manjira:{now:"Manjira",rv:null,note:"Tributary of the Godavari."}},yu=[{n:"Kabul",c:[[69.17,34.53],[69.77,34.59],[70.45,34.43],[71,34.3],[71.36,34.17],[71.72,34.05],[71.98,34],[72.24,33.9]]},{n:"Swat",c:[[72.58,35.47],[72.53,35.13],[72.36,34.78],[72.03,34.65],[71.75,34.45],[71.72,34.1]]},{n:"Gomal",c:[[68.4,32.45],[69,32.2],[69.6,32.05],[70.1,32],[70.5,31.9],[70.85,31.65]]},{n:"Kurram",c:[[69.6,33.8],[70.05,33.75],[70.3,33.55],[70.55,33.35],[70.6,33],[70.9,32.8],[71.25,32.65]]},{n:"Soan",c:[[73.4,33.85],[73.15,33.62],[73,33.5],[72.65,33.25],[72.3,33.15],[71.85,33.1]]},{n:"Chautang",dash:!0,c:[[77.25,30.3],[76.85,29.95],[76.45,29.6],[76.11,29.3],[75.72,29.15],[75.2,29.2],[74.6,29.3],[74.32,29.55]]},{n:"Luni",c:[[74.6,26.5],[74,26.2],[73.4,25.95],[72.8,25.9],[72.24,25.85],[72,25.65],[71.75,24.95],[71.4,24.5],[71.2,24.25]]},{n:"Sabarmati",c:[[73.35,24.35],[73.05,23.85],[72.75,23.45],[72.63,23.2],[72.58,23],[72.5,22.6],[72.45,22.3]]},{n:"Rapti",c:[[82.6,28.05],[82.3,27.85],[82.05,27.6],[82.25,27.45],[82.7,27.25],[83.1,26.95],[83.35,26.75],[83.57,26.28]]},{n:"Gomti",c:[[80.1,28.6],[80.4,27.9],[80.75,27.3],[80.95,26.85],[81.5,26.55],[82.07,26.26],[82.68,25.75],[83.17,25.5]]},{n:"Hindon",c:[[77.6,30.1],[77.62,29.6],[77.55,29],[77.43,28.65],[77.42,28.45]]},{n:"Shipra",c:[[75.95,22.62],[75.85,22.95],[75.77,23.18],[75.6,23.5],[75.45,23.8],[75.3,24.05]]},{n:"Damodar",c:[[84.8,23.75],[85.5,23.7],[86.1,23.68],[86.8,23.62],[87.32,23.48],[87.9,23.1],[88.05,22.6],[88.1,22.25]]}],vu=[["indus","Indus",70.85,29.4],["jhelum","Jhelum",73.4,32.6],["chenab","Chenab",73,31.7],["ravi","Ravi",73.5,31],["beas","Beas",75.7,31.75],["sutlej","Sutlej",75.5,30.95],["ghaggar","Sarasvati",73.6,29.25],["chautang","Chautang",75.9,29.2],["yamuna","Yamuna",78.9,26.85],["ganga","Ganges",80.6,26.4],["kabul","Kabul",70.6,34.4],["swat","Swat",72.4,35],["gomal","Gomal",69.7,32.05],["kurram","Kurram",70.5,33.4],["soan","Soan",72.7,33.28],["amudarya","Amu Darya",66.8,37.3],["narmada","Narmada",76.3,22.3],["tapi","Tapi",75,21.25],["son","Son",83,24.6],["gandak","Gandak",84.5,26.6],["ghaghara","Ghaghara",83.4,26.4],["rapti","Rapti",82.6,27.3],["gomti","Gomti",81.5,26.55],["chambal","Chambal",77,25.95],["betwa","Betwa",78.7,25],["shipra","Shipra",75.6,23.5],["luni","Luni",73.3,25.95],["sabarmati","Sabarmati",72.7,23.4],["godavari","Godavari",79.8,18.6],["krishna","Krishna",78.3,16.2],["tungabhadra","Tungabhadra",76.5,15.5],["kaveri","Cauvery",78.3,11.1],["mahanadi","Mahananadi",84.2,20.9],["brahmaputra","Brahmaputra",91.2,26.25],["damodar","Damodar",86.5,23.65],["hindon","Hindon",77.6,29.4]],xu={"andaman-and-nicobar-islands":"Sri Vijaya Puram (Port Blair)","andhra-pradesh":"Amaravati","arunachal-pradesh":"Itanagar",assam:"Dispur",bihar:"Patna",chandigarh:"Chandigarh",chhattisgarh:"Raipur","dadra-and-nagar-haveli-and-daman-and-diu":"Daman","delhi-nct":"New Delhi",goa:"Panaji",gujarat:"Gandhinagar",haryana:"Chandigarh","himachal-pradesh":"Shimla","jammu-and-kashmir":"Srinagar (summer), Jammu (winter)",jharkhand:"Ranchi",karnataka:"Bengaluru",kerala:"Thiruvananthapuram",ladakh:"Leh",lakshadweep:"Kavaratti","madhya-pradesh":"Bhopal",maharashtra:"Mumbai",manipur:"Imphal",meghalaya:"Shillong",mizoram:"Aizawl",nagaland:"Kohima",odisha:"Bhubaneswar",puducherry:"Puducherry",punjab:"Chandigarh",rajasthan:"Jaipur",sikkim:"Gangtok","tamil-nadu":"Chennai",telangana:"Hyderabad",tripura:"Agartala","uttar-pradesh":"Lucknow",uttarakhand:"Dehradun","west-bengal":"Kolkata",sindh:"Karachi","punjab-pakistan":"Lahore",balochistan:"Quetta","khyber-pakhtunkhwa":"Peshawar","islamabad-capital-territory":"Islamabad",nepal:"Kathmandu",bangladesh:"Dhaka",bhutan:"Thimphu","sri-lanka":"Sri Jayawardenepura Kotte",afghanistan:"Kabul"};var Cs=new Map;function Ta(i,t,e,n,a,r,s,o=2){let l=Cs.get(i);return l||(l={id:i,n:t,loc:e,lat:n,lon:a,p:o,f:{}},Cs.set(i,l)),l.f[r]=s,o<l.p&&(l.p=o),l}var L_=[["Bandipur","Karnataka","1973\u201374",1456,150,11.662,76.627],["Corbett","Uttarakhand","1973\u201374",1288,260,29.549,78.935],["Kanha","Madhya Pradesh","1973\u201374",2052,105,22.228,80.645],["Manas","Assam","1973\u201374",2837,58,26.717,90.933],["Melghat","Maharashtra","1973\u201374",2769,57,21.446,77.197],["Palamau","Jharkhand","1973\u201374",1130,1,23.689,84.249],["Ranthambore","Rajasthan","1973\u201374",1411,57,26.017,76.503],["Similipal","Odisha","1973\u201374",2750,16,21.833,86.333],["Sundarbans","West Bengal","1973\u201374",2585,100,21.838,88.885],["Periyar","Kerala","1978\u201379",925,30,9.578,77.18],["Sariska","Rajasthan","1978\u201379",1213,19,27.318,76.437],["Buxa","West Bengal","1982\u201383",758,1,26.65,89.58],["Indravati","Chhattisgarh","1982\u201383",2799,1,19.205,81.031],["Namdapha","Arunachal Pradesh","1982\u201383",2053,1,27.483,96.383],["Nagarjunsagar-Srisailam","Andhra Pradesh","1982\u201383",3296,58,16.3,78.983],["Dudhwa","Uttar Pradesh","1987\u201388",2202,135,28.508,80.68],["Kalakad-Mundanthurai","Tamil Nadu","1988\u201389",1602,5,8.683,77.317],["Valmiki","Bihar","1989\u201390",899,54,27.332,84.163],["Pench (MP)","Madhya Pradesh","1992\u201393",1180,77,21.693,79.248],["Tadoba-Andhari","Maharashtra","1993\u201394",1728,97,20.267,79.4],["Bandhavgarh","Madhya Pradesh","1993\u201394",1537,135,23.699,80.962],["Panna","Madhya Pradesh","1994\u201395",1598,55,24.73,80.011],["Dampa","Mizoram","1994\u201395",988,0,23.567,92.367],["Bhadra","Karnataka","1998\u201399",1064,28,13.695,75.637],["Pench (Maharashtra)","Maharashtra","1998\u201399",741,48,21.74,79.33],["Pakke","Arunachal Pradesh","1999\u20132000",1198,6,27.083,92.858],["Nameri","Assam","1999\u20132000",464,3,27.01,92.79],["Satpura","Madhya Pradesh","1999\u20132000",2133,50,22.495,78.231],["Anamalai","Tamil Nadu","2008\u201309",1480,16,10.417,77.057],["Udanti-Sitanadi","Chhattisgarh","2008\u201309",1843,1,20.186,81.936],["Satkosia","Odisha","2008\u201309",964,0,20.54,84.832],["Kaziranga","Assam","2008\u201309",1174,104,26.667,93.35],["Achanakmar","Chhattisgarh","2008\u201309",914,5,22.437,81.838],["Kali","Karnataka","2008\u201309",1098,17,14.956,74.252],["Sanjay-Dubri","Madhya Pradesh","2008\u201309",1675,16,23.885,82.055],["Mudumalai","Tamil Nadu","2008\u201309",689,114,11.6,76.5],["Nagarhole","Karnataka","2008\u201309",1206,141,12.06,76.151],["Parambikulam","Kerala","2008\u201309",644,31,10.383,76.708],["Sahyadri","Maharashtra","2009\u201310",1166,0,17.486,73.809],["Biligiri Ranganatha Temple","Karnataka","2010\u201311",575,37,11.994,77.141],["Kawal","Telangana","2012\u201313",2015,0,18.994,79.25],["Sathyamangalam","Tamil Nadu","2013\u201314",1408,85,11.64,77.226],["Mukundra Hills","Rajasthan","2013\u201314",760,1,24.868,75.856],["Nawegaon-Nagzira","Maharashtra","2013\u201314",1895,11,20.933,80.167],["Amrabad","Telangana","2014",2611,12,16.38,78.83],["Pilibhit","Uttar Pradesh","2014",730,63,28.719,80.072],["Bor","Maharashtra","2014",816,9,20.978,78.676],["Rajaji","Uttarakhand","2015",1075,54,30.058,78.173],["Orang","Assam","2016",492,16,26.557,92.328],["Kamlang","Arunachal Pradesh","2016",783,0,27.667,96.433],["Srivilliputhur-Megamalai","Tamil Nadu","2021",1017,12,9.394,77.364],["Ramgarh Vishdhari","Rajasthan","2022",1502,1,25.983,75.317],["Ranipur","Uttar Pradesh","2022",529,0,24.96,81.064],["Veerangana Durgavati","Madhya Pradesh","2023",2339,0,23.54,79.72],["Dholpur-Karauli","Rajasthan","2023",600,0,26.5,77.02],["Guru Ghasidas-Tamor Pingla","Chhattisgarh","2024",2829,0,23.602,82.472],["Ratapani","Madhya Pradesh","2024",1271,0,22.918,77.722],["Madhav","Madhya Pradesh","2025",1751,5,25.5,77.817]],Mu=i=>i.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),bu={Corbett:"Highest tiger count of any reserve in 2022. Project Tiger was launched here in 1973.",Sundarbans:"Mangrove tigers that swim between islands.",Kaziranga:"Also famous for the one-horned rhinoceros.","Nagarjunsagar-Srisailam":"Largest tiger reserve in India by area.",Bor:"Smallest core (critical tiger habitat) of any reserve.",Madhav:"58th and newest tiger reserve, notified March 2025.",Ratapani:"57th tiger reserve, near Bhopal; includes the Bhimbetka rock shelters area.","Guru Ghasidas-Tamor Pingla":"56th tiger reserve; third-largest by area.",Ranthambore:"Dry deciduous forest around a 10th-century fort.",Sariska:"Tigers were wiped out by 2005 and reintroduced from Ranthambore in 2008.",Panna:"Tigers were lost by 2009 and successfully reintroduced.",Namdapha:"Home to four big cats: tiger, leopard, clouded leopard and snow leopard.",Periyar:"Around the Periyar lake, in the Cardamom Hills.",Similipal:"Known for melanistic (black) tigers."};for(let[i,t,e,n,a,r,s]of L_){let o=["Corbett","Kanha","Ranthambore","Sundarbans","Kaziranga","Bandhavgarh","Periyar","Bandipur","Tadoba-Andhari","Manas"].includes(i);Ta("tr-"+Mu(i),i,t,r,s,"tgr",`Tiger reserve, notified ${e}. Area about ${n.toLocaleString("en-IN")} km\xB2${a>0?`; ${a} tigers in the 2022 estimate`:""}.${bu[i]?" "+bu[i]:""}`,o?1:2)}var k_=[["tr-corbett","Corbett","Uttarakhand",29.549,78.935,"Jim Corbett National Park: India\u2019s first national park (1936, as Hailey National Park).",1],["tr-kaziranga","Kaziranga","Assam",26.667,93.35,"Kaziranga National Park: two-thirds of the world\u2019s one-horned rhinos. UNESCO World Heritage Site (1985).",1],["tr-manas","Manas","Assam",26.717,90.933,"Manas National Park: UNESCO site; pygmy hog, golden langur, wild water buffalo.",1],["np-keibul-lamjao","Keibul Lamjao","Manipur",24.5,93.82,"The world\u2019s only floating national park, on the phumdis of Loktak Lake; last home of the sangai deer.",1],["np-silent-valley","Silent Valley","Kerala",11.08,76.45,"Lion-tailed macaque; saved from a dam by the \u201CSave Silent Valley\u201D movement (1970s\u201380s).",1],["np-eravikulam","Eravikulam","Kerala",10.2,77.08,"Nilgiri tahr stronghold; contains Anamudi; Neelakurinji blooms every 12 years.",2],["tr-periyar","Periyar","Kerala",9.578,77.18,"Periyar National Park, within the tiger reserve.",1],["np-gir","Gir","Gujarat",21.13,70.8,"Gir National Park: the only wild home of the Asiatic lion.",1],["tr-kanha","Kanha","Madhya Pradesh",22.228,80.645,"Kanha National Park: saved the hard-ground barasingha; said to have inspired Kipling\u2019s Jungle Book.",1],["tr-bandhavgarh","Bandhavgarh","Madhya Pradesh",23.699,80.962,"Bandhavgarh National Park: one of the highest tiger densities; Mohan, the famous white tiger (1951), came from the Rewa forests here.",1],["tr-ranthambore","Ranthambore","Rajasthan",26.017,76.503,"Ranthambore National Park.",1],["tr-sundarbans","Sundarbans","West Bengal",21.838,88.885,"Sundarbans National Park: UNESCO site (1987); largest mangrove forest in the world.",1],["np-hemis","Hemis","Ladakh",33.95,77.4,"Largest national park in India; snow leopard.",1],["np-great-himalayan","Great Himalayan","Himachal Pradesh",31.78,77.47,"UNESCO World Heritage Site (2014); western tragopan, musk deer.",2],["np-valley-of-flowers","Valley of Flowers","Uttarakhand",30.73,79.6,"Alpine meadows; UNESCO site together with Nanda Devi.",1],["np-nanda-devi","Nanda Devi","Uttarakhand",30.42,79.85,"UNESCO World Heritage Site (1988); core of the Nanda Devi Biosphere Reserve.",2],["np-dachigam","Dachigam","Jammu and Kashmir",34.13,75,"Last home of the hangul (Kashmir stag).",2],["np-desert","Desert National Park","Rajasthan",26.75,70.6,"Thar Desert; Great Indian bustard; fossil park at Akal.",1],["rm-keoladeo","Keoladeo","Rajasthan",27.16,77.52,"Keoladeo (Bharatpur) National Park: UNESCO site; famous winter home of Siberian cranes in the past.",1],["np-sanjay-gandhi","Sanjay Gandhi","Maharashtra",19.24,72.88,"National park inside Mumbai city; contains the Kanheri caves.",2],["np-guindy","Guindy","Tamil Nadu",13,80.23,"Small national park inside Chennai; blackbuck.",3],["np-bannerghatta","Bannerghatta","Karnataka",12.8,77.58,"Near Bengaluru; India\u2019s first butterfly park.",3],["tr-nagarhole","Nagarhole","Karnataka",12.06,76.151,"Rajiv Gandhi (Nagarhole) National Park; part of the Nilgiri Biosphere Reserve.",2],["tr-bandipur","Bandipur","Karnataka",11.662,76.627,"Bandipur National Park; part of the Nilgiri Biosphere Reserve.",1],["tr-mudumalai","Mudumalai","Tamil Nadu",11.6,76.5,"Mudumalai National Park; Asian elephants.",2],["np-mukurthi","Mukurthi","Tamil Nadu",11.3,76.52,"Nilgiri tahr; montane grasslands and shola.",3],["tr-namdapha","Namdapha","Arunachal Pradesh",27.483,96.383,"Namdapha National Park; Patkai hills; hoolock gibbon.",2],["np-dibru-saikhowa","Dibru-Saikhowa","Assam",27.65,95.38,"Floodplain of the Brahmaputra; feral horses.",2],["np-khangchendzonga","Khangchendzonga","Sikkim",27.6,88.35,"India\u2019s first \u201Cmixed\u201D (natural and cultural) UNESCO World Heritage Site (2016).",1],["np-neora-valley","Neora Valley","West Bengal",27.05,88.7,"Red panda habitat.",3],["np-singalila","Singalila","West Bengal",27.15,88.05,"Red panda; highest national park in West Bengal.",3],["np-jaldapara","Jaldapara","West Bengal",26.7,89.28,"One-horned rhino, in the Dooars.",2],["tr-similipal","Similipal","Odisha",21.833,86.333,"Similipal National Park; Similipal Biosphere Reserve.",2],["rm-bhitarkanika","Bhitarkanika","Odisha",20.65,86.9,"Bhitarkanika National Park: largest population of saltwater crocodiles in India.",1],["np-kuno","Kuno","Madhya Pradesh",25.6,77.1,"Cheetahs reintroduced from Namibia (2022) and South Africa (2023).",1],["tr-panna","Panna","Madhya Pradesh",24.73,80.011,"Panna National Park, on the Ken river.",2],["tr-pench-mp","Pench (MP)","Madhya Pradesh",21.693,79.248,"Pench National Park (Indira Priyadarshini); Jungle Book country.",2],["tr-satpura","Satpura","Madhya Pradesh",22.495,78.231,"Satpura National Park, around Pachmarhi.",2],["tr-madhav","Madhav","Madhya Pradesh",25.5,77.817,"Madhav National Park, Shivpuri.",2],["tr-tadoba-andhari","Tadoba-Andhari","Maharashtra",20.267,79.4,"Tadoba National Park; Maharashtra\u2019s oldest national park (1955).",1],["tr-indravati","Indravati","Chhattisgarh",19.205,81.031,"Indravati National Park; wild buffalo.",2],["np-kanger-valley","Kanger Valley","Chhattisgarh",18.85,81.98,"Kotumsar caves; Bastar hill myna.",2],["tr-guru-ghasidas-tamor-pingla","Guru Ghasidas-Tamor Pingla","Chhattisgarh",23.602,82.472,"Guru Ghasidas National Park.",2],["np-papikonda","Papikonda","Andhra Pradesh",17.45,81.45,"Godavari gorge through the Eastern Ghats.",3],["np-sri-venkateswara","Sri Venkateswara","Andhra Pradesh",13.65,79.3,"Seshachalam hills near Tirupati; red sanders.",3],["np-kudremukh","Kudremukh","Karnataka",13.2,75.25,"Western Ghats grasslands and shola; source of the Tunga and Bhadra.",2],["tr-kali","Kali","Karnataka",14.956,74.252,"Anshi National Park and Dandeli sanctuary make up the Kali Tiger Reserve.",2],["np-mollem","Bhagwan Mahavir (Mollem)","Goa",15.35,74.25,"Dudhsagar falls.",3],["np-marine-kachchh","Marine National Park, Gulf of Kachchh","Gujarat",22.5,69.7,"India\u2019s first marine national park (1982); coral reefs.",1],["rm-gulf-of-mannar","Gulf of Mannar","Tamil Nadu",9.1,79.15,"Gulf of Mannar Marine National Park: 21 islands, corals, dugong.",1],["np-wandoor","Mahatma Gandhi Marine (Wandoor)","Andaman and Nicobar Islands",11.6,92.6,"Marine national park near Sri Vijaya Puram (Port Blair).",2],["np-campbell-bay","Campbell Bay","Andaman and Nicobar Islands",7.05,93.85,"Great Nicobar Biosphere Reserve.",3],["np-galathea","Galathea","Andaman and Nicobar Islands",6.85,93.88,"Great Nicobar; leatherback turtles nest on its beaches.",3],["np-saddle-peak","Saddle Peak","Andaman and Nicobar Islands",13.16,93,"Around Saddle Peak (732 m), highest point of the Andaman Islands.",3],["np-south-button","South Button Island","Andaman and Nicobar Islands",12.22,93.03,"Smallest national park in India.",3],["tr-dudhwa","Dudhwa","Uttar Pradesh",28.508,80.68,"Dudhwa National Park; swamp deer, rhinos reintroduced in 1984.",1],["tr-rajaji","Rajaji","Uttarakhand",30.058,78.173,"Rajaji National Park, along the Shiwaliks near Haridwar.",2],["np-gangotri","Gangotri","Uttarakhand",30.95,79.05,"Gangotri glacier, source of the Bhagirathi.",3],["np-pin-valley","Pin Valley","Himachal Pradesh",31.95,78.1,"Cold desert of Spiti; snow leopard, ibex.",3],["tr-valmiki","Valmiki","Bihar",27.332,84.163,"Valmiki National Park, Bihar\u2019s only national park.",2],["tr-palamau","Palamau","Jharkhand",23.689,84.249,"Betla National Park lies within it.",2],["tr-mukundra-hills","Mukundra Hills","Rajasthan",24.868,75.856,"Darrah (Mukundra Hills) National Park.",3],["np-nokrek","Nokrek","Meghalaya",25.67,90.33,"Garo Hills; wild citrus gene sanctuary; red panda.",3],["np-balphakram","Balphakram","Meghalaya",25.2,90.85,"\u201CLand of perpetual winds\u201D, Garo Hills.",3],["np-phawngpui","Phawngpui","Mizoram",22.63,93.05,"Blue Mountain National Park, around Mizoram\u2019s highest peak.",3],["np-intanki","Intanki","Nagaland",25.7,93.55,"Hoolock gibbon.",3],["np-clouded-leopard","Clouded Leopard","Tripura",23.73,91.37,"Inside the Sepahijala sanctuary.",3],["np-raimona","Raimona","Assam",26.7,90.1,"Golden langur; part of the Manas landscape.",3],["np-dehing-patkai","Dehing Patkai","Assam",27.35,95.55,"Assam valley tropical wet evergreen forest; Burhi Dihing river.",3],["tr-orang","Orang","Assam",26.557,92.328,"Orang National Park: \u201Cmini Kaziranga\u201D, rhinos on the Brahmaputra bank.",2],["tr-nameri","Nameri","Assam",27.01,92.79,"Nameri National Park, on the Jia Bharali (Kameng).",3],["np-velavadar","Velavadar (Blackbuck)","Gujarat",22.05,72.05,"Blackbuck and lesser florican grasslands.",2],["np-vansda","Vansda","Gujarat",20.75,73.48,"Dangs forest, south Gujarat.",3],["np-kalesar","Kalesar","Haryana",30.38,77.48,"Sal forests of the Shiwaliks.",3],["rm-sultanpur","Sultanpur","Haryana",28.46,76.89,"Sultanpur National Park, a bird sanctuary near Gurugram.",2],["np-chandoli","Chandoli","Maharashtra",17.19,73.8,"Part of the Sahyadri Tiger Reserve.",3],["tr-melghat","Melghat","Maharashtra",21.446,77.197,"Gugamal National Park lies within it.",2],["np-kbr","Kasu Brahmananda Reddy","Telangana",17.42,78.42,"National park inside Hyderabad.",3],["tr-anamalai","Anamalai","Tamil Nadu",10.417,77.057,"Indira Gandhi (Anamalai) National Park.",2],["tr-sanjay-dubri","Sanjay-Dubri","Madhya Pradesh",23.885,82.055,"Sanjay National Park.",3]];for(let[i,t,e,n,a,r,s]of k_)Ta(i,t,e,n,a,"ntp",r,s);var N_=[["Kolleru Lake","Andhra Pradesh","Eluru",2002,901,16.63,81.2,"Largest freshwater lake, between the Godavari and Krishna deltas."],["Deepor Beel","Assam","Guwahati",2002,40,26.13,91.65,"Assam\u2019s only Ramsar site; old channel of the Brahmaputra."],["Kanwar Taal (Kabar Taal)","Bihar","Begusarai",2020,26,25.62,86.13,"Bihar\u2019s first Ramsar site; among Asia\u2019s largest freshwater oxbow lakes."],["Nanda Lake","Goa","South Goa",2022,.42,15.26,74.1,"Goa\u2019s only Ramsar site."],["Thol Lake","Gujarat","Mehsana",2021,7,23.13,72.39,""],["Wadhvana Wetland","Gujarat","Vadodara",2021,6.3,22.17,73.48,""],["Khijadiya Bird Sanctuary","Gujarat","Jamnagar",2021,5.1,22.53,70.13,"Freshwater and saltwater wetlands side by side."],["Nalsarovar Bird Sanctuary","Gujarat","Ahmedabad",2012,120,22.82,72.03,"Largest natural wetland bird sanctuary in Gujarat."],["Sultanpur National Park","Haryana","Gurugram",2021,1.4,28.46,76.89,""],["Bhindawas Wildlife Sanctuary","Haryana","Jhajjar",2021,4.1,28.53,76.55,"Largest wetland in Haryana."],["Pong Dam Lake","Himachal Pradesh","Kangra",2002,157,32.03,76.08,"Maharana Pratap Sagar, the reservoir on the Beas."],["Chandra Taal","Himachal Pradesh","Lahaul and Spiti",2005,.49,32.48,77.6,"High-altitude lake near the Chandra river."],["Renuka Lake","Himachal Pradesh","Sirmaur",2005,.2,30.61,77.46,"Joint smallest Ramsar site in India (20 ha)."],["Ashtamudi Wetland","Kerala","Kollam",2002,61,8.95,76.58,"Estuary; gateway to Kerala\u2019s backwaters."],["Loktak Lake","Manipur","Bishnupur",1990,266,24.55,93.8,"Largest freshwater lake in north-east India; floating phumdis. On the Montreux Record."],["East Kolkata Wetlands","West Bengal","Kolkata",2002,125,22.55,88.45,"Treats the city\u2019s sewage through fish ponds."],["Nandur Madhameshwar","Maharashtra","Nashik",2019,14,20.03,74.12,"Maharashtra\u2019s first Ramsar site, on the Godavari."],["Nangal Wildlife Sanctuary","Punjab","Rupnagar",2019,1.2,31.4,76.37,""],["Nawabganj Bird Sanctuary","Uttar Pradesh","Unnao",2019,2.2,26.62,80.65,""],["Parvati Arga Bird Sanctuary","Uttar Pradesh","Gonda",2019,7.2,26.98,82.15,""],["Point Calimere","Tamil Nadu","Nagapattinam",2002,385,10.3,79.85,"Wildlife and bird sanctuary; flamingos."],["Keshopur-Miani Community Reserve","Punjab","Gurdaspur",2019,3.4,32.09,75.38,"India\u2019s first community reserve."],["Keoladeo National Park","Rajasthan","Bharatpur",1981,29,27.16,77.52,"One of India\u2019s first two Ramsar sites (1981). On the Montreux Record."],["Ropar Wetland","Punjab","Rupnagar",2002,13.7,31.03,76.5,"On the Sutlej."],["Rudrasagar Lake","Tripura","Sepahijala",2005,2.4,23.5,91.32,"Neermahal water palace stands in it."],["Saman Bird Sanctuary","Uttar Pradesh","Mainpuri",2019,5.3,27.02,79.18,""],["Samaspur Bird Sanctuary","Uttar Pradesh","Raebareli",2019,8,26,81.4,""],["Sambhar Lake","Rajasthan","Jaipur\u2013Nagaur",1990,240,26.97,75.08,"Largest inland saline lake in India."],["Sandi Bird Sanctuary","Uttar Pradesh","Hardoi",2019,3,27.3,79.97,""],["Sarsai Nawar Jheel","Uttar Pradesh","Etawah",2019,1.6,26.93,79.23,"Sarus crane wetland."],["Sasthamkotta Lake","Kerala","Kollam",2002,3.7,9.03,76.63,"Largest freshwater lake in Kerala."],["Haiderpur Wetland","Uttar Pradesh","Muzaffarnagar\u2013Bijnor",2021,69,29.4,78.03,"Inside the Hastinapur Wildlife Sanctuary."],["Surinsar-Mansar Lakes","Jammu and Kashmir","Jammu",2005,3.5,32.7,75.15,""],["Tso Moriri","Ladakh","Changthang",2002,120,32.9,78.3,"High-altitude brackish lake."],["Upper Ganga River (Brijghat\u2013Narora)","Uttar Pradesh","Bulandshahr\u2013Hapur",2005,266,28.5,78.25,"River stretch; Gangetic dolphin, gharial."],["Vembanad-Kol Wetland","Kerala","Alappuzha\u2013Kottayam",2002,1513,9.6,76.4,"Longest lake in India; largest wetland system of Kerala."],["Wular Lake","Jammu and Kashmir","Bandipora",1990,189,34.36,74.6,"Largest freshwater lake in India, on the Jhelum."],["Asan Barrage","Uttarakhand","Dehradun",2020,4.4,30.44,77.67,"Uttarakhand\u2019s first Ramsar site."],["Bhitarkanika Mangroves","Odisha","Kendrapara",2002,650,20.65,86.9,"Second-largest mangrove forest in India."],["Sur Sarovar","Uttar Pradesh","Agra",2020,4.3,27.25,77.85,"Also called Keetham Lake."],["Lonar Lake","Maharashtra","Buldhana",2020,4.3,19.98,76.51,"Crater lake made by a meteorite impact in basalt."],["Tso Kar","Ladakh","Changthang",2020,96,33.3,77.98,"Saline lake; black-necked cranes breed nearby."],["Hokera Wetland","Jammu and Kashmir","Srinagar",2005,13.8,34.08,74.7,"Hokersar, near Srinagar."],["Kanjli Wetland","Punjab","Kapurthala",2002,1.8,31.42,75.37,""],["Chilika Lake","Odisha","Puri\u2013Khordha\u2013Ganjam",1981,1165,19.72,85.32,"Largest coastal lagoon in India; one of India\u2019s first two Ramsar sites (1981)."],["Beas Conservation Reserve","Punjab","Hoshiarpur to Tarn Taran",2019,64,31.38,75.18,"River stretch; Indus river dolphin."],["Bakhira Sanctuary","Uttar Pradesh","Sant Kabir Nagar",2021,29,26.92,82.83,""],["Harike Wetland","Punjab","Tarn Taran\u2013Ferozepur",1990,41,31.17,75.02,"At the Beas\u2013Sutlej confluence."],["Karikili Bird Sanctuary","Tamil Nadu","Chengalpattu",2022,.58,12.62,79.85,""],["Pallikaranai Marsh","Tamil Nadu","Chennai",2022,12.5,12.94,80.21,"Urban freshwater marsh."],["Pichavaram Mangroves","Tamil Nadu","Cuddalore",2022,14.8,11.43,79.78,"With Kodiyampalayam mangroves."],["Pala Wetland","Mizoram","Saiha",2021,18.5,22.19,92.9,"Mizoram\u2019s only Ramsar site."],["Sakhya Sagar","Madhya Pradesh","Shivpuri",2022,2.5,25.45,77.7,"Inside Madhav National Park."],["Satkosia Gorge","Odisha","Angul",2021,982,20.6,84.85,"Mahanadi gorge through the Eastern Ghats."],["Bhoj Wetland","Madhya Pradesh","Bhopal",2002,32,23.23,77.33,"Upper and Lower lakes of Bhopal."],["Gulf of Mannar Marine Biosphere Reserve","Tamil Nadu","Ramanathapuram\u2013Thoothukudi",2022,527,9.1,79.15,""],["Ranganathittu Bird Sanctuary","Karnataka","Mandya",2022,5.2,12.42,76.65,"Islets in the Kaveri."],["Vembannur Wetland Complex","Tamil Nadu","Kanyakumari",2022,.2,8.13,77.37,"Joint smallest Ramsar site in India (20 ha)."],["Vellode Bird Sanctuary","Tamil Nadu","Erode",2022,.77,11.25,77.65,""],["Udhayamarthandapuram Bird Sanctuary","Tamil Nadu","Thiruvarur",2022,.44,10.45,79.48,""],["Vedanthangal Bird Sanctuary","Tamil Nadu","Chengalpattu",2022,.4,12.55,79.86,"One of India\u2019s oldest bird sanctuaries."],["Sirpur Lake","Madhya Pradesh","Indore",2022,1.6,22.71,75.82,""],["Koonthankulam Bird Sanctuary","Tamil Nadu","Tirunelveli",2021,.72,8.5,77.75,""],["Tampara Lake","Odisha","Ganjam",2021,3,19.35,84.97,""],["Hirakud Reservoir","Odisha","Sambalpur",2021,743,21.6,83.9,"Reservoir of the Hirakud dam on the Mahanadi."],["Ansupa Lake","Odisha","Cuttack",2021,2.3,20.45,85.6,"Largest freshwater lake in Odisha."],["Yashwant Sagar","Madhya Pradesh","Indore",2022,8.2,22.65,75.65,""],["Chitrangudi Bird Sanctuary","Tamil Nadu","Ramanathapuram",2021,2.6,9.33,78.48,""],["Suchindram Theroor Wetland Complex","Tamil Nadu","Kanyakumari",2022,.94,8.17,77.45,""],["Vaduvur Bird Sanctuary","Tamil Nadu","Thiruvarur",2022,1.1,10.7,79.32,""],["Kanjirankulam Bird Sanctuary","Tamil Nadu","Ramanathapuram",2022,.97,9.38,78.43,""],["Thane Creek","Maharashtra","Thane\u2013Mumbai",2022,65,19.1,72.98,"Flamingo sanctuary."],["Hygam Wetland","Jammu and Kashmir","Baramulla",2022,8,34.25,74.53,""],["Shallabugh Wetland","Jammu and Kashmir","Srinagar",2022,16.8,34.17,74.68,""],["Ankasamudra Bird Conservation Reserve","Karnataka","Vijayanagara",2023,1,15.03,76.2,""],["Aghanashini Estuary","Karnataka","Uttara Kannada",2023,48,14.48,74.38,""],["Magadi Kere Conservation Reserve","Karnataka","Gadag",2023,.54,15.25,75.57,""],["Karaivetti Bird Sanctuary","Tamil Nadu","Ariyalur",2023,4.5,10.98,79.18,""],["Longwood Shola","Tamil Nadu","Nilgiris",2023,1.2,11.43,76.88,"Shola forest near Kotagiri."],["Nagi Bird Sanctuary","Bihar","Jamui",2023,0,24.77,86.33,""],["Nakti Bird Sanctuary","Bihar","Jamui",2023,0,24.73,86.4,""],["Tawa Reservoir","Madhya Pradesh","Narmadapuram",2024,0,22.55,77.98,"On the Tawa, a tributary of the Narmada."],["Nanjarayan Bird Sanctuary","Tamil Nadu","Tiruppur",2024,0,11.15,77.38,""],["Kazhuveli Bird Sanctuary","Tamil Nadu","Villupuram",2024,0,12.1,79.85,""],["Sakkarakottai Bird Sanctuary","Tamil Nadu","Ramanathapuram",2025,0,9.37,78.82,""],["Therthangal Bird Sanctuary","Tamil Nadu","Ramanathapuram",2025,0,9.4,78.68,""],["Khecheopalri Lake","Sikkim","Gyalshing",2025,0,27.35,88.19,"Sacred \u201Cwish-fulfilling\u201D lake."],["Udhwa Lake","Jharkhand","Sahibganj",2025,0,24.98,87.8,"Jharkhand\u2019s first Ramsar site."],["Khichan Wetland","Rajasthan","Phalodi",2025,0,27.13,72.42,"Demoiselle cranes winter here."],["Menar Wetland Complex","Rajasthan","Udaipur",2025,0,24.59,74,""],["Udaypur Lake","Bihar","West Champaran",2025,0,26.88,84.4,""],["Gokul Reservoir","Bihar","Buxar",2025,0,25.62,84.12,""],["Gogabeel Lake","Bihar","Katihar",2025,0,25.45,87.58,""],["Kopra Reservoir","Chhattisgarh","Bilaspur",2025,0,22.05,82.1,"Chhattisgarh\u2019s first Ramsar site."],["Siliserh Lake","Rajasthan","Alwar",2025,0,27.53,76.53,""],["Patna Bird Sanctuary","Uttar Pradesh","Etah",2026,0,27.48,78.33,""],["Chhari-Dhand","Gujarat","Kutch",2026,0,23.85,69.25,"Seasonal wetland in the Banni grasslands."],["Shekha Jheel Bird Sanctuary","Uttar Pradesh","Aligarh",2026,0,27.85,78.18,""],["Surha Tal (Jai Prakash Narayan Bird Sanctuary)","Uttar Pradesh","Ballia",2026,0,25.82,84.17,"India\u2019s 100th Ramsar site."],["Glaw Lake","Arunachal Pradesh","Lohit",2026,0,27.7,96.42,"India\u2019s 101st Ramsar site; Arunachal\u2019s first."],["Sauj Jheel","Uttar Pradesh","Mainpuri",2026,0,27.18,79.05,"One of the two newest Ramsar sites (15 October 2026)."],["Sukhna Lake","Chandigarh","Chandigarh",2026,0,30.74,76.82,"One of the two newest Ramsar sites (15 October 2026)."],["Sundarban Wetland","West Bengal","South 24 Parganas",2019,4230,21.838,88.885,"Largest Ramsar site in India."]],D_={"Keoladeo National Park":"rm-keoladeo","Bhitarkanika Mangroves":"rm-bhitarkanika","Gulf of Mannar Marine Biosphere Reserve":"rm-gulf-of-mannar","Sultanpur National Park":"rm-sultanpur","Sundarban Wetland":"tr-sundarbans","Satkosia Gorge":"tr-satkosia"};for(let[i,t,e,n,a,r,s,o]of N_){if(!t)continue;let l=D_[i]||"rm-"+Mu(i),h=["Chilika Lake","Keoladeo National Park","Wular Lake","Loktak Lake","Sambhar Lake","Sundarban Wetland","Vembanad-Kol Wetland","Kolleru Lake"].includes(i),c=Ta(l,i.replace(/ National Park$/,""),`${e}, ${t}`,r,s,"ram",`Ramsar site since ${n}${a?`, about ${a} km\xB2`:""}.${o?" "+o:""}`,h?1:n>=2025?3:2);l.startsWith("tr-")&&(c.loc=`${e}, ${t}`)}Cs.get("tr-sundarbans").n="Sundarbans";var U_=[["ws-wild-ass","Little Rann of Kutch (Wild Ass Sanctuary)","Gujarat",23.3,71.3,"Last home of the Indian wild ass (khur).",1],["ws-chambal","National Chambal Sanctuary","MP\u2013UP\u2013Rajasthan",26.65,78.7,"Tri-state river sanctuary for the gharial, red-crowned roof turtle and Gangetic dolphin.",1],["ws-pobitora","Pobitora","Assam",26.23,92.05,"Highest density of one-horned rhinos in the world.",2],["ws-gahirmatha","Gahirmatha Marine Sanctuary","Odisha",20.75,87,"One of the world\u2019s largest mass nestings (arribada) of olive ridley turtles.",1],["ws-thattekad","Thattekad (Salim Ali) Bird Sanctuary","Kerala",10.13,76.7,"Kerala\u2019s first bird sanctuary, on the Periyar.",3],["ws-chinnar","Chinnar","Kerala",10.32,77.22,"Rain-shadow forest; grizzled giant squirrel.",3],["ws-wayanad","Wayanad","Kerala",11.7,76.2,"Part of the Nilgiri Biosphere Reserve; elephants.",2],["ws-bhimashankar","Bhimashankar","Maharashtra",19.07,73.55,"Indian giant squirrel (shekru), Maharashtra\u2019s state animal; source of the Bhima.",2],["ws-mahananda","Mahananda","West Bengal",26.9,88.4,"Between the Teesta and Mahananda rivers near Siliguri.",3],["ws-kumbhalgarh","Kumbhalgarh","Rajasthan",25.15,73.58,"Aravalli forest around the Kumbhalgarh fort; wolves.",3],["ws-mount-abu","Mount Abu","Rajasthan",24.6,72.75,"Aravallis; contains Guru Shikhar.",3],["ws-tal-chhapar","Tal Chhapar","Rajasthan",27.8,74.43,"Blackbuck grassland; migratory harriers.",2],["ws-ranebennur","Ranebennur Blackbuck Sanctuary","Karnataka",14.62,75.65,"Blackbuck.",3],["ws-rollapadu","Rollapadu","Andhra Pradesh",15.92,78.3,"Great Indian bustard and lesser florican.",3],["ws-kaimur","Kaimur","Bihar",24.85,83.7,"Largest wildlife sanctuary in Bihar.",3],["ws-dalma","Dalma","Jharkhand",22.88,86.25,"Elephant sanctuary near Jamshedpur.",2],["ws-hazaribagh","Hazaribagh","Jharkhand",24.1,85.4,"Chota Nagpur plateau forest.",3],["ws-changthang","Changthang","Ladakh",33,78.8,"Cold-desert sanctuary: kiang (Tibetan wild ass), black-necked crane, snow leopard.",2],["ws-kedarnath","Kedarnath (Musk Deer)","Uttarakhand",30.55,79.15,"Himalayan musk deer.",3],["ws-askot","Askot","Uttarakhand",29.85,80.4,"Musk deer; near the Kali river.",3],["ws-binsar","Binsar","Uttarakhand",29.7,79.75,"Oak forests with Himalayan views, Almora.",3],["ws-eaglenest","Eaglenest","Arunachal Pradesh",27.08,92.45,"Bird hotspot; the Bugun liocichla was discovered here (2006).",2],["ws-coringa","Coringa","Andhra Pradesh",16.8,82.3,"Mangroves of the Godavari delta.",2],["ws-krishna","Krishna","Andhra Pradesh",15.8,80.95,"Mangroves of the Krishna delta.",3],["ws-katarniaghat","Katarniaghat","Uttar Pradesh",28.3,81.15,"Gharial and Gangetic dolphin in the Girwa river.",3],["ws-sohagi-barwa","Sohagi Barwa","Uttar Pradesh",27.35,83.65,"Terai forest on the Nepal border.",3],["ws-sharavathi","Sharavathi Valley","Karnataka",14.05,74.8,"Lion-tailed macaque; Jog falls nearby.",3],["ws-ratanmahal","Ratanmahal","Gujarat",22.55,74.05,"Sloth bear sanctuary.",3],["ws-chandaka","Chandaka-Dampara","Odisha",20.35,85.7,"Elephant reserve next to Bhubaneswar.",3],["ws-pulicat","Pulicat Lake","Andhra Pradesh\u2013Tamil Nadu",13.55,80.15,"Bird sanctuary on India\u2019s second-largest brackish lagoon; Sriharikota lies between it and the sea.",2],["tr-srivilliputhur-megamalai","Srivilliputhur-Megamalai","Tamil Nadu",9.394,77.364,"Grizzled Squirrel Wildlife Sanctuary lies within it.",2],["rm-haiderpur-wetland","Haiderpur Wetland","Uttar Pradesh",29.4,78.03,"Hastinapur Wildlife Sanctuary.",2],["rm-point-calimere","Point Calimere","Tamil Nadu",10.3,79.85,"Point Calimere Wildlife Sanctuary: blackbuck and flamingos.",2]];for(let[i,t,e,n,a,r,s]of U_)Ta(i,t,e,n,a,"wls",r,s);var B_=[["wt-great-rann","Great Rann of Kutch","Gujarat",23.85,70.2,"Seasonal salt marsh, flooded in the monsoon; flamingo city.",1],["ws-wild-ass","Little Rann of Kutch (Wild Ass Sanctuary)","Gujarat",23.3,71.3,"Seasonal salt marsh.",1],["ws-pulicat","Pulicat Lake","Andhra Pradesh\u2013Tamil Nadu",13.55,80.15,"Coastal lagoon.",2],["ws-coringa","Coringa","Andhra Pradesh",16.8,82.3,"Mangrove wetland.",2],["ws-krishna","Krishna","Andhra Pradesh",15.8,80.95,"Mangrove wetland.",3],["wt-muthupet","Muthupet Mangroves","Tamil Nadu",10.35,79.55,"Largest mangrove forest in Tamil Nadu, at the Kaveri delta\u2019s edge.",3],["wt-kuttanad","Kuttanad","Kerala",9.4,76.45,"Farmed below sea level beside Vembanad lake: \u201Crice bowl of Kerala\u201D.",2],["wt-okhla","Okhla Bird Sanctuary","Uttar Pradesh\u2013Delhi",28.55,77.3,"Yamuna wetland at the Okhla barrage.",3],["wt-dhanauri","Dhanauri Wetland","Uttar Pradesh",28.33,77.67,"Sarus crane wetland near Greater Noida.",3],["lk-dal","Dal Lake","Jammu and Kashmir",34.12,74.86,"Urban lake wetland; floating gardens (rad).",1],["lk-pangong","Pangong Tso","Ladakh",33.75,78.65,"High-altitude brackish lake wetland.",1],["wt-majuli","Majuli wetlands","Assam",26.95,94.17,"Beels on Majuli, the world\u2019s largest river island (Brahmaputra).",2]];for(let[i,t,e,n,a,r,s]of B_)Ta(i,t,e,n,a,"wet",r,s);var O_=[["rm-wular-lake","Wular Lake","Jammu and Kashmir",34.36,74.6,"Largest freshwater lake in India; fed and drained by the Jhelum.",1],["lk-dal","Dal Lake","Jammu and Kashmir",34.12,74.86,"Srinagar; houseboats and shikaras.",1],["lk-pangong","Pangong Tso","Ladakh",33.75,78.65,"Brackish lake at about 4,225 m; most of it lies in Tibet.",1],["rm-tso-moriri","Tso Moriri","Ladakh",32.9,78.3,"High-altitude brackish lake.",2],["rm-chandra-taal","Chandra Taal","Himachal Pradesh",32.48,77.6,"\u201CMoon lake\u201D in Lahaul\u2013Spiti.",2],["rm-renuka-lake","Renuka Lake","Himachal Pradesh",30.61,77.46,"Largest natural lake in Himachal Pradesh.",3],["lk-nainital","Naini Lake","Uttarakhand",29.39,79.45,"Tectonic lake at Nainital.",2],["lk-bhimtal","Bhimtal","Uttarakhand",29.35,79.56,"Largest lake of the Kumaon lake district.",3],["lk-gurudongmar","Gurudongmar","Sikkim",28.02,88.71,"One of the highest lakes in the world (about 5,430 m); a source of the Teesta.",2],["lk-tsomgo","Tsomgo (Changu)","Sikkim",27.37,88.76,"Glacial lake on the road to Nathu La.",3],["rm-khecheopalri-lake","Khecheopalri Lake","Sikkim",27.35,88.19,"Sacred lake.",3],["rm-loktak-lake","Loktak Lake","Manipur",24.55,93.8,"Largest freshwater lake in the north-east; phumdis.",1],["lk-umiam","Umiam (Barapani)","Meghalaya",25.65,91.9,"Reservoir near Shillong.",3],["rm-chilika-lake","Chilika Lake","Odisha",19.72,85.32,"Largest brackish-water coastal lagoon in India; Irrawaddy dolphins.",1],["rm-kolleru-lake","Kolleru Lake","Andhra Pradesh",16.63,81.2,"Large shallow freshwater lake.",1],["ws-pulicat","Pulicat Lake","Andhra Pradesh\u2013Tamil Nadu",13.55,80.15,"Second-largest brackish lagoon in India.",2],["rm-vembanad-kol-wetland","Vembanad-Kol Wetland","Kerala",9.6,76.4,"Longest lake in India; Nehru Trophy boat race on its Punnamada stretch.",1],["rm-sasthamkotta-lake","Sasthamkotta Lake","Kerala",9.03,76.63,"Largest freshwater lake in Kerala.",3],["rm-sambhar-lake","Sambhar Lake","Rajasthan",26.97,75.08,"Largest inland salt lake in India.",1],["lk-pushkar","Pushkar Lake","Rajasthan",26.49,74.55,"Sacred lake with 52 ghats.",2],["lk-jaisamand","Jaisamand (Dhebar)","Rajasthan",24.25,74.05,"One of the largest artificial lakes in Asia (1685).",2],["lk-pichola","Lake Pichola","Rajasthan",24.57,73.68,"Udaipur; the Lake Palace.",3],["rm-lonar-lake","Lonar Lake","Maharashtra",19.98,76.51,"Meteorite crater lake.",1],["lk-hussain-sagar","Hussain Sagar","Telangana",17.42,78.47,"Built in 1562 under Ibrahim Quli Qutb Shah; Buddha statue in the middle.",2],["rm-bhoj-wetland","Bhoj Wetland","Madhya Pradesh",23.23,77.33,"Upper Lake (Bhojtal) of Bhopal, built by Raja Bhoj (11th c.).",2],["rm-sukhna-lake","Sukhna Lake","Chandigarh",30.74,76.82,"Made in 1958 below the Shiwaliks.",3],["rm-rudrasagar-lake","Rudrasagar Lake","Tripura",23.5,91.32,"Neermahal palace.",3],["lk-gobind-sagar","Gobind Sagar","Himachal Pradesh",31.4,76.5,"Reservoir of the Bhakra dam on the Sutlej.",2],["rm-hirakud-reservoir","Hirakud Reservoir","Odisha",21.6,83.9,"Behind one of the longest earthen dams in the world.",2],["lk-kodaikanal","Kodaikanal Lake","Tamil Nadu",10.23,77.49,"Star-shaped lake in the Palani Hills.",3],["rm-kanwar-taal-kabar-taal","Kanwar Taal","Bihar",25.62,86.13,"Oxbow lake.",2]];for(let[i,t,e,n,a,r,s]of O_)Ta(i,t,e,n,a,"lak",r,s);var Su=[...Cs.values()];var F_=[["pk-k2","K2 (Godwin-Austen)","Karakoram, Ladakh (as on India\u2019s map)",35.88,76.51,8611,"Highest peak of India on India\u2019s official map; second-highest in the world. Lies in Gilgit-Baltistan.",1],["pk-kangchenjunga","Kangchenjunga","Sikkim\u2013Nepal border",27.7,88.15,8586,"Highest peak in Indian-administered territory; third-highest in the world.",1],["pk-nanda-devi","Nanda Devi","Uttarakhand",30.38,79.97,7816,"Highest peak lying entirely within India.",1],["pk-kamet","Kamet","Uttarakhand",30.92,79.59,7756,"Garhwal Himalaya, near the Tibet border.",2],["pk-saltoro-kangri","Saltoro Kangri","Ladakh (Siachen)",35.4,76.85,7742,"Saltoro range beside the Siachen glacier.",3],["pk-saser-kangri","Saser Kangri","Ladakh",34.87,77.75,7672,"Highest peak of the Saser Muztagh, Karakoram.",3],["pk-nanga-parbat","Nanga Parbat","Gilgit-Baltistan",35.24,74.59,8126,"Western anchor of the Great Himalaya; ninth-highest in the world.",2],["pk-everest","Mount Everest","Nepal\u2013Tibet",27.99,86.93,8849,"World\u2019s highest peak (height agreed by Nepal and China in 2020).",1],["pk-trisul","Trisul","Uttarakhand",30.31,79.78,7120,"Garhwal Himalaya, west of Nanda Devi.",3],["pk-nun","Nun","Ladakh",33.98,76.02,7135,"Highest peak of the Nun-Kun massif (Zanskar Range).",3],["pk-bandarpunch","Bandarpunch","Uttarakhand",31,78.55,6316,"Yamunotri glacier, source of the Yamuna, lies on its slopes.",3],["pk-kangto","Kangto","Arunachal Pradesh",27.86,92.53,7060,"Highest peak of Arunachal Pradesh.",2],["pk-tirich-mir","Tirich Mir","Hindu Kush, Pakistan",36.25,71.84,7708,"Highest peak of the Hindu Kush.",2],["pk-saramati","Saramati","Nagaland",25.74,95.03,3841,"Highest peak of Nagaland (Naga Hills).",2],["np-phawngpui","Phawngpui","Mizoram",22.63,93.05,2157,"\u201CBlue Mountain\u201D, highest peak of Mizoram.",2],["pk-shillong","Shillong Peak","Meghalaya",25.55,91.88,1965,"Highest point of the Meghalaya plateau.",3],["np-nokrek","Nokrek","Meghalaya",25.67,90.33,1412,"Highest peak of the Garo Hills.",3],["pk-guru-shikhar","Guru Shikhar","Rajasthan",24.65,72.78,1722,"Highest peak of the Aravallis, at Mount Abu.",1],["pk-dhupgarh","Dhupgarh","Madhya Pradesh",22.45,78.37,1350,"Highest peak of the Satpuras (Mahadeo Hills, Pachmarhi).",2],["pk-amarkantak","Amarkantak","Madhya Pradesh",22.67,81.75,1065,"Maikal Hills plateau; source of the Narmada and the Son.",1],["sammedshikhar","Sammed Shikharji","Giridih, Jharkhand",23.96,86.13,1350,"Parasnath, highest peak of Jharkhand.",2],["pk-mahendragiri","Mahendragiri","Odisha",18.97,84.37,1501,"Eastern Ghats, Odisha.",3],["pk-arma-konda","Arma Konda","Andhra Pradesh",18.22,82.72,1680,"Often cited as the highest peak of the Eastern Ghats.",2],["pk-anamudi","Anamudi","Kerala",10.17,77.06,2695,"Highest peak in South India (Anaimalai Hills).",1],["pk-doddabetta","Doddabetta","Tamil Nadu",11.4,76.73,2637,"Highest peak of the Nilgiris.",2],["pk-mullayanagiri","Mullayanagiri","Karnataka",13.39,75.72,1930,"Highest peak of Karnataka (Baba Budan Hills).",2],["pk-kalsubai","Kalsubai","Maharashtra",19.6,73.71,1646,"Highest peak of Maharashtra.",2],["np-saddle-peak","Saddle Peak","Andaman and Nicobar Islands",13.16,93,732,"Highest point of the Andaman Islands.",3]],z_=[["ps-karakoram","Karakoram Pass","Ladakh\u2013Xinjiang",35.51,77.82,5540,"Old Leh\u2013Yarkand caravan route into China.",1],["ps-khardung-la","Khardung La","Ladakh",34.28,77.6,5359,"Leh to the Nubra and Shyok valleys, on the way to Siachen.",1],["ps-chang-la","Chang La","Ladakh",34.05,77.93,5360,"Leh to Pangong Tso.",3],["ps-zoji-la","Zoji La","Jammu and Kashmir\u2013Ladakh",34.28,75.47,3528,"Srinagar\u2013Kargil\u2013Leh road; the Zojila tunnel is being built under it.",1],["ps-banihal","Banihal Pass","Jammu and Kashmir",33.43,75.2,2832,"Jammu\u2013Srinagar across the Pir Panjal; Jawahar and Qazigund tunnels.",1],["ps-pir-ki-gali","Pir ki Gali","Jammu and Kashmir",33.63,74.55,3490,"Mughal Road across the Pir Panjal.",3],["ps-rohtang","Rohtang Pass","Himachal Pradesh",32.37,77.25,3978,"Kullu\u2013Lahaul (Manali\u2013Leh); bypassed by the Atal Tunnel (2020).",1],["ps-baralacha-la","Baralacha La","Himachal Pradesh",32.76,77.42,4890,"Manali\u2013Leh highway; the Chandra and Bhaga rise near it.",2],["ps-taglang-la","Taglang La","Ladakh",33.51,77.77,5328,"Manali\u2013Leh highway.",3],["ps-shipki-la","Shipki La","Himachal Pradesh\u2013Tibet",31.82,78.75,3930,"Trade pass where the Sutlej enters India.",1],["ps-mana","Mana Pass","Uttarakhand\u2013Tibet",31.07,79.42,"","Beyond Badrinath and the village of Mana.",2],["ps-niti","Niti Pass","Uttarakhand\u2013Tibet",30.97,79.88,"","Chamoli district, old trade route to Tibet.",3],["ps-lipulekh","Lipulekh","Uttarakhand\u2013Tibet",30.23,81.03,"","Near the India\u2013Nepal\u2013China tri-junction; Kailash\u2013Mansarovar route.",1],["ps-nathu-la","Nathu La","Sikkim\u2013Tibet",27.39,88.83,4310,"Border trade reopened in 2006; second Kailash route.",1],["ps-jelep-la","Jelep La","Sikkim\u2013Tibet",27.37,88.87,4267,"Old Kalimpong\u2013Lhasa route through the Chumbi valley.",2],["ps-sela","Sela Pass","Arunachal Pradesh",27.5,92.1,4170,"Bomdila\u2013Tawang road; Sela tunnel opened 2024.",2],["ps-bomdi-la","Bomdi La","Arunachal Pradesh",27.25,92.42,"","Road to Tawang.",3],["ps-bum-la","Bum La","Arunachal Pradesh\u2013Tibet",27.69,91.92,"","Tawang border point; border personnel meetings.",3],["ps-diphu","Diphu Pass","Arunachal Pradesh",28.17,97.37,"","India\u2013China\u2013Myanmar tri-junction.",2],["ps-pangsau","Pangsau Pass","Arunachal Pradesh\u2013Myanmar",27.25,96.18,1136,"Patkai hills; Ledo (Stilwell) Road of World War II.",2],["ps-khyber","Khyber Pass","Pakistan\u2013Afghanistan",34.08,71.1,1070,"Peshawar\u2013Kabul; the historic invasion route into India.",1],["ps-bolan","Bolan Pass","Balochistan, Pakistan",29.7,67.6,"","Quetta\u2013Sibi, past Mehrgarh.",1],["ps-gomal","Gomal Pass","Pakistan\u2013Afghanistan",31.95,69.4,"","Along the Gomal river.",3],["ps-palakkad","Palakkad (Palghat) Gap","Kerala\u2013Tamil Nadu",10.8,76.65,"","About 40 km wide break in the Western Ghats.",1],["ps-thal-ghat","Thal Ghat (Kasara)","Maharashtra",19.7,73.45,"","Mumbai\u2013Nashik road and railway.",2],["ps-bhor-ghat","Bhor Ghat","Maharashtra",18.77,73.37,"","Mumbai\u2013Pune road and railway.",2],["ps-shencottah","Shencottah Gap","Kerala\u2013Tamil Nadu",8.98,77.25,"","Kollam\u2013Madurai route through the southern Western Ghats.",3]],wu=[...F_.map(([i,t,e,n,a,r,s,o])=>({id:i,n:t,loc:e,lat:n,lon:a,p:o,h:r,f:{mtn:`${r.toLocaleString("en-IN")} m. ${s}`}})),...z_.map(([i,t,e,n,a,r,s,o])=>({id:i,n:t,loc:e,lat:n,lon:a,p:o,f:{pas:`${r?r.toLocaleString("en-IN")+" m. ":""}${s}`}}))],Pn=[["karakoram","Karakoram","Trans-Himalaya; K2 (8,611 m) and the Siachen glacier.",[[74.3,36.7],[75.5,36.2],[76.5,35.9],[77.5,35.4],[78.3,34.9]]],["ladakh","Ladakh Range","Trans-Himalaya north of the Indus; Khardung La crosses it.",[[75.9,34.9],[76.8,34.5],[77.6,34.1],[78.5,33.5]]],["zanskar","Zanskar Range","Between the Great Himalaya and the Indus.",[[75.5,34.4],[76.4,33.9],[77.3,33.2],[78.4,32.4],[79.3,31.2]]],["himadri","Great Himalaya (Himadri)","Highest, most continuous range; average height about 6,000 m.",[[74.6,35.2],[75.4,34.4],[76.3,33.6],[77.2,32.6],[78.3,31.4],[79.2,30.8],[80.2,30.2],[81.5,29.6],[83.5,28.8],[85.5,28.2],[86.9,28],[88.1,27.8],[89.3,27.9],[90.8,28.1],[92.5,28],[94,28.6],[95.1,29.6]]],["pir-panjal","Pir Panjal","Lesser Himalaya (Himachal); Banihal, Pir ki Gali and Rohtang passes.",[[73.9,34],[74.5,33.6],[75.3,33.3],[76.3,32.8],[77.2,32.4]]],["dhauladhar","Dhauladhar","Lesser Himalaya above Dharamshala.",[[76,32.6],[76.5,32.25],[77,32]]],["shiwalik","Shiwaliks","Outer Himalayan foothills; duns such as Dehradun lie behind them.",[[74.5,32.9],[75.6,32.3],[76.5,31.5],[77.3,30.6],[78.2,30],[79,29.4],[80,28.9]]],["hindu-kush","Hindu Kush","Afghanistan\u2013Pakistan; Tirich Mir (7,708 m).",[[67.5,34.6],[69,35.2],[70.5,35.8],[71.8,36.3],[73.2,36.8]]],["sulaiman","Sulaiman Range","Western edge of the Indus plain, Pakistan.",[[69.7,32.3],[69.9,31.3],[69.8,30.3],[69.4,29.5]]],["kirthar","Kirthar Range","Sindh\u2013Balochistan hills west of the Indus.",[[67.4,28.3],[67.3,27.3],[67.4,26.3],[67.6,25.5]]],["salt-range","Salt Range","Edge of the Potwar Plateau; Khewra salt mines.",[[71.7,32.9],[72.4,32.7],[73.2,32.75]]],["patkai","Patkai Bum","India\u2013Myanmar border hills; Pangsau Pass.",[[95.3,27],[95.8,26.9],[96.3,27.2],[96.9,27.4]]],["naga","Naga Hills","Saramati (3,841 m).",[[94.4,26.4],[94.8,25.9],[95,25.5],[94.9,25]]],["mizo","Mizo (Lushai) Hills","Phawngpui (2,157 m).",[[92.6,24.2],[92.9,23.5],[93,22.8],[93.1,22.2]]],["meghalaya","Garo\u2013Khasi\u2013Jaintia Hills","Meghalaya plateau; Mawsynram and Cherrapunji, among the wettest places on Earth.",[[90.2,25.6],[91,25.55],[91.8,25.5],[92.6,25.4]]],["mikir","Karbi (Mikir) Hills","Detached block of the Meghalaya plateau, south of Kaziranga.",[[92.9,26.1],[93.4,26.2],[93.8,26.1]]],["aravalli","Aravalli Range","Among the oldest fold mountains in the world; Guru Shikhar (1,722 m).",[[72.7,24.4],[73.3,24.9],[73.8,25.6],[74.5,26.3],[75.4,27],[76.2,27.7],[76.9,28.4],[77.2,28.6]]],["vindhya","Vindhya Range","Divides north India from the Deccan; the Narmada flows along its south.",[[74.5,23.2],[75.8,22.7],[77,23],[78.2,23.4],[79.3,23.9],[80.3,24.3]]],["kaimur","Kaimur Range","Eastern extension of the Vindhyas.",[[80.8,24.3],[82,24.6],[83.2,24.8],[84,24.9]]],["satpura","Satpura Range","Between the Narmada and the Tapi; Dhupgarh (1,350 m).",[[73.8,21.7],[75,21.6],[76.3,21.7],[77.5,22.2],[78.4,22.4],[79.5,22.3],[80.6,22.5]]],["maikal","Maikal Hills","Amarkantak plateau, source of the Narmada and Son.",[[80.7,22],[81.2,22.4],[81.7,22.7]]],["rajmahal","Rajmahal Hills","North-eastern edge of the Chota Nagpur plateau.",[[87.4,25.3],[87.6,24.9],[87.7,24.5]]],["ajanta","Ajanta Range","The Ajanta caves are cut into its scarp.",[[74.9,20.6],[75.6,20.5],[76.2,20.4]]],["balaghat","Balaghat Range","Marathwada; the Manjira rises here.",[[74.6,19],[75.5,18.7],[76.4,18.4]]],["western-ghats","Western Ghats (Sahyadri)","Escarpment along the west coast; UNESCO site (2012).",[[73.9,21.1],[73.6,20],[73.6,19],[73.6,18],[73.8,17],[74,16],[74.4,15],[74.9,14],[75.3,13],[75.7,12],[76.3,11.4],[76.9,10.6],[77.1,9.6],[77.3,8.6]]],["nilgiri","Nilgiri Hills","Doddabetta (2,637 m); where the Western and Eastern Ghats meet.",[[76.4,11.4],[76.75,11.4],[77,11.3]]],["anaimalai","Anaimalai Hills","Anamudi (2,695 m), highest peak in South India.",[[76.85,10.35],[77.05,10.2],[77.25,10.3]]],["palani","Palani Hills","Kodaikanal.",[[77.3,10.25],[77.5,10.25],[77.75,10.3]]],["cardamom","Cardamom Hills","Southern Western Ghats; Periyar Tiger Reserve.",[[77,9.9],[77.2,9.6],[77.3,9.4]]],["eastern-ghats","Eastern Ghats","Broken hills cut by the Mahanadi, Godavari, Krishna and Kaveri.",[[86.2,20.9],[85.2,20],[84.2,19.3],[83.2,18.4],[82.2,17.6],[81.2,17.2],[80.2,16.8],[79.3,16],[79,15],[78.9,14],[78.8,13.2],[78.5,12.5],[78.2,11.8]]],["nallamala","Nallamala Hills","Nagarjunsagar-Srisailam Tiger Reserve.",[[78.6,16.4],[78.75,15.8],[78.9,15.2]]]],ph=[{n:"Zanskar",c:[[76.88,33.47],[76.95,33.75],[77.05,33.95],[77.2,34.05],[77.33,34.18]]},{n:"Shyok",c:[[77.8,35.4],[78.05,35],[78.15,34.55],[78.15,34.18],[77.9,34.4],[77.55,34.55],[77.1,34.75],[76.83,34.85],[76.33,35.15],[75.95,35.25]]},{n:"Gilgit",c:[[72.6,36.15],[73.3,36.2],[73.9,36],[74.31,35.92],[74.62,35.67]]},{n:"Bhagirathi",c:[[79.08,30.93],[78.85,30.95],[78.45,30.73],[78.48,30.38],[78.6,30.15]]},{n:"Alaknanda",c:[[79.49,30.74],[79.56,30.56],[79.32,30.33],[79.22,30.26],[78.98,30.28],[78.78,30.22],[78.6,30.15]]},{n:"Ramganga",c:[[79.2,30],[78.95,29.75],[78.75,29.53],[78.78,28.84],[79.42,28.35],[79.75,27.75],[79.92,27.08]]},{n:"Sharda",c:[[80.9,30.2],[80.53,29.85],[80.2,29.4],[80.11,29.07],[80.3,28.5],[80.9,27.9],[81.4,27.45],[81.6,27.2]]},{n:"Kosi",c:[[87.17,26.85],[87,26.53],[86.6,26.12],[86.55,25.88],[86.8,25.6],[87.25,25.45]]},{n:"Mahananda",c:[[88.3,26.95],[88.43,26.72],[88.2,26.4],[87.95,26.1],[87.85,25.8],[88,25.4],[88.15,25],[88.33,24.47]]},{n:"Tons",c:[[78.4,31.1],[78.1,30.95],[77.9,30.75],[77.85,30.53]]},{n:"Sindh",c:[[77.6,23.8],[77.8,24.5],[78.2,25.2],[78.47,25.67],[78.8,26.2],[79.25,26.45]]},{n:"Ken",c:[[80.2,23.8],[80.05,24.3],[80,24.7],[80.2,25.1],[80.33,25.47],[80.55,25.78]]},{n:"Hooghly",dist:!0,c:[[87.92,24.8],[88.07,24.47],[88.25,24.1],[88.37,23.4],[88.4,22.9],[88.35,22.57],[88.06,22.03],[88.05,21.7]]},{n:"Padma",dist:!0,c:[[87.92,24.8],[88.6,24.37],[89.2,24],[89.75,23.75],[90.3,23.45],[90.65,23.22]]},{n:"Subansiri",c:[[93.9,28.3],[94.22,27.98],[94.25,27.45],[94.15,26.95]]},{n:"Manas",c:[[90.9,27],[90.95,26.75],[91,26.32],[90.6,26.22]]},{n:"Kameng",c:[[92.5,27.3],[92.65,27.02],[92.8,26.63]]},{n:"Dibang",c:[[95.7,28.5],[95.85,28.13],[95.65,27.83]]},{n:"Dhansiri",c:[[93.9,25.5],[93.73,25.9],[93.97,26.52],[93.75,26.72]]},{n:"Burhi Dihing",c:[[96.3,27.3],[95.67,27.28],[95.2,27.35],[94.9,27.48]]},{n:"Old Brahmaputra",dist:!0,c:[[89.7,25.2],[90.4,24.75],[90.98,24.05]]},{n:"Tawa",c:[[78.43,22.45],[78.2,22.5],[77.98,22.55],[77.75,22.75]]},{n:"Purna",c:[[77.6,21.6],[77.2,21.1],[76.6,20.95],[76.2,21],[75.95,21.08]]},{n:"Girna",c:[[73.8,20.4],[74.4,20.4],[75,20.6],[75.45,21.05]]},{n:"Seonath",c:[[80.5,21],[81.28,21.19],[81.9,21.5],[82.6,21.72]]},{n:"Hasdeo",c:[[82.5,23.2],[82.68,22.35],[82.55,21.9]]},{n:"Ib",c:[[83.7,22.9],[83.9,22.2],[83.9,21.6]]},{n:"Kathajodi",dist:!0,c:[[85.78,20.47],[85.88,20.44],[86.1,20.2],[86.37,19.97]]},{n:"Birupa",dist:!0,c:[[85.85,20.5],[86.1,20.6],[86.3,20.75]]},{n:"Wardha",c:[[78.25,21.77],[78.5,21.1],[78.95,20.4],[79.35,19.85],[79.88,19.6]]},{n:"Penganga",c:[[76.3,20.3],[77.2,19.9],[78.2,19.8],[79,19.95]]},{n:"Pranhita",c:[[79.88,19.6],[79.95,19.2],[79.92,18.82]]},{n:"Manjira",c:[[75.8,18.9],[76.8,18.3],[77.5,18],[77.93,18.2],[77.9,18.83]]},{n:"Sabari",c:[[82.5,18.6],[82,18.1],[81.6,17.8],[81.27,17.58]]},{n:"Pravara",c:[[73.75,19.53],[74.2,19.57],[74.93,19.55],[75.03,19.62]]},{n:"Gautami",dist:!0,c:[[81.78,16.95],[82.22,16.73],[82.3,16.7]]},{n:"Vasishta",dist:!0,c:[[81.78,16.95],[81.7,16.43],[81.75,16.3]]},{n:"Koyna",c:[[73.65,17.92],[73.75,17.4],[74.18,17.28]]},{n:"Ghataprabha",c:[[74,15.97],[74.5,16.1],[74.83,16.17],[75.4,16.2],[75.75,16.25]]},{n:"Malaprabha",c:[[74.27,15.67],[74.8,15.75],[75.12,15.77],[75.6,15.95],[76.07,16.2]]},{n:"Musi",c:[[77.9,17.3],[78.47,17.37],[79,17.1],[79.6,16.67]]},{n:"Hemavati",c:[[75.6,13.13],[76.06,12.82],[76.5,12.45]]},{n:"Kabini",c:[[76.05,11.75],[76.35,11.97],[76.9,12.22]]},{n:"Bhavani",c:[[76.45,11.1],[76.8,11.25],[77.13,11.47],[77.68,11.45]]},{n:"Amaravati",c:[[77.25,10.3],[77.3,10.6],[77.52,10.73],[78.08,10.96]]},{n:"Subarnarekha",c:[[85.3,23.32],[85.8,23],[86.18,22.8],[86.7,22.2],[87.45,21.6]]},{n:"Periyar",c:[[77.3,9.5],[77.15,9.6],[77,9.85],[76.6,10.05],[76.35,10.1],[76.17,10.18]]}],Ps={indus:{o:"Near Lake Mansarovar, Tibet (Bokhar Chu glacier)",m:"Arabian Sea near Karachi"},jhelum:{o:"Verinag spring, Kashmir",m:"Joins the Chenab near Trimmu (Pakistan)"},chenab:{o:"Chandra and Bhaga meet at Tandi, Lahaul",m:"Joins the Sutlej to form the Panjnad"},ravi:{o:"Bara Bhangal, Kangra\u2013Chamba",m:"Joins the Chenab in Pakistan"},beas:{o:"Beas Kund near Rohtang Pass",m:"Joins the Sutlej at Harike"},sutlej:{o:"Rakas Tal near Mansarovar; enters India at Shipki La",m:"Joins the Chenab as the Panjnad"},ganga:{o:"Bhagirathi (Gangotri glacier) and Alaknanda meet at Devprayag",m:"Bay of Bengal, through the Padma\u2013Meghna and the Hooghly"},yamuna:{o:"Yamunotri glacier, Bandarpunch",m:"Joins the Ganga at Prayagraj (Triveni Sangam)"},ghaghara:{o:"Mapchachungo glacier, Tibet (Karnali in Nepal)",m:"Joins the Ganga near Chhapra"},gandak:{o:"Nepal Himalaya (Kali Gandaki)",m:"Joins the Ganga opposite Patna (Hajipur)"},son:{o:"Amarkantak plateau",m:"Joins the Ganga near Patna"},gomti:{o:"Gomat Taal, Pilibhit",m:"Joins the Ganga near Ghazipur"},chambal:{o:"Janapav hills near Mhow (Vindhyas)",m:"Joins the Yamuna at Pachnada (Etawah)"},betwa:{o:"Vindhyas near Bhopal",m:"Joins the Yamuna at Hamirpur"},hindon:{o:"Shiwaliks, Saharanpur",m:"Joins the Yamuna near Noida"},rapti:{o:"Nepal (Mahabharat hills)",m:"Joins the Ghaghara near Barhaj"},brahmaputra:{o:"Chemayungdung (Angsi) glacier near Mansarovar, as the Yarlung Tsangpo",m:"Bay of Bengal with the Ganga, through the Meghna",anc:"Lauhitya",note:"Enters India as the Siang (Dihang); Siang, Dibang and Lohit meet near Sadiya. Called the Jamuna in Bangladesh."},tista:{now:"Teesta",rv:null,o:"Tso Lhamo / Zemu glacier, Sikkim",m:"Joins the Brahmaputra (Jamuna) in Bangladesh"},luhit:{now:"Lohit",rv:null,anc:"Lauhitya",o:"Zayul, Tibet",m:"Joins the Siang near Sadiya"},narmada:{o:"Amarkantak",m:"Gulf of Khambhat near Bharuch (estuary, no delta)",note:"Flows west through a rift valley; Dhuandhar falls; Sardar Sarovar dam."},tapi:{o:"Multai, Betul",m:"Gulf of Khambhat near Surat"},mahanadi:{o:"Sihawa hills, Dhamtari",m:"Bay of Bengal near Paradip",note:"Hirakud dam."},tel:{now:"Tel",rv:null,o:"Nabarangpur hills, Odisha",m:"Joins the Mahanadi near Sonepur"},godavari:{o:"Trimbakeshwar, Nashik",m:"Bay of Bengal through the Gautami and Vasishta",note:"Longest peninsular river, called the Dakshin Ganga."},wainganga:{now:"Wainganga",rv:null,o:"Mundara, Seoni",m:"Joins the Wardha to form the Pranhita"},indravati:{now:"Indravati",rv:null,o:"Kalahandi, Odisha (Eastern Ghats)",m:"Joins the Godavari near Bhadrakali"},krishna:{o:"Mahabaleshwar",m:"Bay of Bengal at Hamsaladeevi"},bhima:{now:"Bhima",rv:null,anc:"Chandrabhaga (at Pandharpur)",o:"Bhimashankar, Sahyadri",m:"Joins the Krishna near Raichur"},tungabhadra:{o:"Tunga and Bhadra meet at Koodli",m:"Joins the Krishna near Alampur"},kaveri:{o:"Talakaveri, Brahmagiri hills (Kodagu)",m:"Bay of Bengal at Poompuhar",note:"Krishna Raja Sagar and Mettur dams; Shivanasamudra falls."},kolidam:{now:"Kollidam (Coleroon)",rv:null,o:"Branches off the Kaveri at Srirangam",m:"Bay of Bengal near Pichavaram"},mahi:{now:"Mahi",rv:null,o:"Vindhyas, Dhar",m:"Gulf of Khambhat",note:"Crosses the Tropic of Cancer twice."},sabarmati:{o:"Aravallis, Udaipur district",m:"Gulf of Khambhat"},luni:{o:"Pushkar valley, Aravallis",m:"Rann of Kutch (inland drainage)"},brahmani:{now:"Brahmani",rv:null,o:"South Koel and Sankh meet at Vedavyas, Rourkela",m:"Bay of Bengal at Dhamra"},penner:{now:"Penna (Pennar)",rv:null,o:"Nandi hills, Karnataka",m:"Bay of Bengal near Nellore"},palar:{now:"Palar",rv:null,o:"Nandi hills, Karnataka",m:"Bay of Bengal near Kalpakkam"},damodar:{o:"Chota Nagpur plateau, Jharkhand",m:"Joins the Hooghly",note:"Once called the \u201CSorrow of Bengal\u201D; Damodar Valley Corporation (1948)."},zanskar:{now:"Zanskar",rv:null,o:"Doda and Tsarap rivers meet near Padum",m:"Joins the Indus at Nimmu"},shyok:{now:"Shyok",rv:null,o:"Rimo glacier, Karakoram",m:"Joins the Indus near Keris (Skardu)"},gilgit:{now:"Gilgit",rv:null,o:"Shandur, Hindu Kush",m:"Joins the Indus near Bunji"},bhagirathi:{now:"Bhagirathi",rv:null,o:"Gaumukh, Gangotri glacier",m:"Meets the Alaknanda at Devprayag to form the Ganga"},alaknanda:{now:"Alaknanda",rv:null,o:"Satopanth and Bhagirath Kharak glaciers",m:"Meets the Bhagirathi at Devprayag",note:"Panch Prayag: Vishnuprayag, Nandprayag, Karnaprayag, Rudraprayag, Devprayag."},ramganga:{now:"Ramganga",rv:null,o:"Dudhatoli hills, Garhwal",m:"Joins the Ganga near Kannauj"},sharda:{now:"Sharda (Kali)",rv:null,anc:"Kali",o:"Kalapani, near Lipulekh",m:"Joins the Ghaghara",note:"Forms the India\u2013Nepal border."},kosi:{now:"Kosi",rv:null,anc:"Kaushiki",o:"Saptakoshi: Sun Kosi, Arun and Tamur (Nepal/Tibet)",m:"Joins the Ganga near Kursela",note:"\u201CSorrow of Bihar\u201D: shifts its course and floods often."},mahananda:{now:"Mahananda",rv:null,o:"Mahaldiram, Darjeeling hills",m:"Joins the Ganga (Padma) in Bangladesh"},tons:{now:"Tons",rv:null,o:"Har-ki-Dun, Bandarpunch",m:"Joins the Yamuna at Kalsi",note:"Largest tributary of the Yamuna in the hills."},sindh:{now:"Sindh",rv:null,o:"Malwa plateau, Vidisha",m:"Joins the Yamuna at Pachnada"},ken:{now:"Ken",rv:null,anc:"Karnavati",o:"Kaimur hills, Katni",m:"Joins the Yamuna at Chilla (Banda)",note:"Flows through Panna; Ken\u2013Betwa link project."},hooghly:{now:"Hooghly (Bhagirathi\u2013Hooghly)",rv:null,o:"Leaves the Ganga below Farakka",m:"Bay of Bengal at Sagar Island",note:"Distributary of the Ganga; Kolkata and Haldia ports."},padma:{now:"Padma",rv:null,o:"Main Ganga channel into Bangladesh below Farakka",m:"Joins the Jamuna at Goalundo, then the Meghna"},subansiri:{now:"Subansiri",rv:null,o:"Tibet",m:"Joins the Brahmaputra near Lakhimpur",note:"Largest tributary of the Brahmaputra."},manas:{now:"Manas",rv:null,o:"Bhutan Himalaya",m:"Joins the Brahmaputra near Jogighopa"},kameng:{now:"Kameng (Jia Bharali)",rv:null,o:"Gori Chen, Tawang",m:"Joins the Brahmaputra near Tezpur"},dibang:{now:"Dibang",rv:null,o:"Mishmi hills on the Tibet border",m:"Joins the Siang near Sadiya"},dhansiri:{now:"Dhansiri",rv:null,o:"Laisang peak, Nagaland",m:"Joins the Brahmaputra near Numaligarh"},burhidihing:{now:"Burhi Dihing",rv:null,o:"Patkai hills",m:"Joins the Brahmaputra at Dihingmukh"},oldbrahmaputra:{now:"Old Brahmaputra",rv:null,o:"Leaves the Jamuna at Bahadurabad, Bangladesh",m:"Joins the Meghna at Bhairab",note:"Former main course of the Brahmaputra."},tawa:{now:"Tawa",rv:null,o:"Satpura, near Pachmarhi",m:"Joins the Narmada near Hoshangabad",note:"Longest tributary of the Narmada."},purna:{now:"Purna",rv:null,o:"Satpura, Betul",m:"Joins the Tapi near Changdev (Jalgaon)"},girna:{now:"Girna",rv:null,o:"Sahyadri, Nashik",m:"Joins the Tapi near Jalgaon"},seonath:{now:"Seonath",rv:null,o:"Panabaras, Rajnandgaon",m:"Joins the Mahanadi near Shivrinarayan",note:"Longest tributary of the Mahanadi."},hasdeo:{now:"Hasdeo",rv:null,o:"Korea hills, Chhattisgarh",m:"Joins the Mahanadi near Janjgir"},ib:{now:"Ib",rv:null,o:"Jashpur hills",m:"Joins the Mahanadi at Hirakud"},kathajodi:{now:"Kathajodi\u2013Devi",rv:null,o:"Leaves the Mahanadi at Naraj, Cuttack",m:"Bay of Bengal"},birupa:{now:"Birupa",rv:null,o:"Leaves the Mahanadi at Cuttack",m:"Joins the Brahmani"},wardha:{now:"Wardha",rv:null,o:"Multai, Betul",m:"Joins the Wainganga to form the Pranhita"},penganga:{now:"Penganga",rv:null,o:"Ajanta hills, Buldhana",m:"Joins the Wardha"},pranhita:{now:"Pranhita",rv:null,o:"Wardha + Wainganga",m:"Joins the Godavari at Kaleshwaram",note:"Largest tributary of the Godavari by catchment."},manjira:{now:"Manjira",rv:null,o:"Balaghat range, Beed",m:"Joins the Godavari near Kandakurthi"},sabari:{now:"Sabari",rv:null,o:"Sinkaram hills, Koraput",m:"Joins the Godavari near Kunavaram"},gautami:{now:"Gautami",rv:null,o:"Godavari splits at Dowleswaram",m:"Bay of Bengal near Yanam"},vasishta:{now:"Vasishta",rv:null,o:"Godavari splits at Dowleswaram",m:"Bay of Bengal at Antarvedi"},koyna:{now:"Koyna",rv:null,o:"Mahabaleshwar",m:"Joins the Krishna at Karad (Preeti Sangam)",note:"Koyna dam; seismically active."},ghataprabha:{now:"Ghataprabha",rv:null,o:"Western Ghats near Amboli",m:"Joins the Krishna near Bagalkot",note:"Gokak falls."},malaprabha:{now:"Malaprabha",rv:null,o:"Kankumbi, Belagavi",m:"Joins the Krishna at Kudalasangama"},musi:{now:"Musi",rv:null,o:"Ananthagiri hills, Vikarabad",m:"Joins the Krishna at Wazirabad",note:"Hyderabad stands on its banks."},hemavati:{now:"Hemavati",rv:null,o:"Ballalarayana Durga, Chikkamagaluru",m:"Joins the Kaveri near Krishnarajasagara"},kabini:{now:"Kabini",rv:null,o:"Wayanad hills, Kerala",m:"Joins the Kaveri at T. Narasipura"},bhavani:{now:"Bhavani",rv:null,o:"Silent Valley, Nilgiris",m:"Joins the Kaveri at Bhavani"},amaravati:{now:"Amaravati",rv:null,o:"Anaimalai hills",m:"Joins the Kaveri near Karur"},subarnarekha:{now:"Subarnarekha",rv:null,o:"Nagri, near Ranchi",m:"Bay of Bengal at Talsari",note:"Hundru falls near Ranchi."},periyar:{now:"Periyar",rv:null,o:"Sivagiri hills, Western Ghats",m:"Arabian Sea near Kochi",note:"Longest river of Kerala; Idukki and Mullaperiyar dams."},hiran:{now:"Hiran",rv:null,o:"Kaimur hills, Jabalpur",m:"Joins the Narmada near Sankal (Narsinghpur)"},banjar:{now:"Banjar",rv:null,o:"Maikal hills",m:"Joins the Narmada at Mandla"},banas:{now:"Banas",rv:null,anc:"Parnasha (traditional identification)",o:"Khamnor Hills of the Aravallis, near Kumbhalgarh (Rajsamand)",m:"Joins the Chambal near Rameshwar (Sawai Madhopur)",note:"Flows wholly within Rajasthan, about 512 km. Gives its name to the Ahar\u2013Banas Chalcolithic culture (c. 3000\u20131500 BCE)."},sankh:{now:"Sankh",rv:null,o:"Lupungpat, Gumla district, Jharkhand (Chota Nagpur plateau)",m:"Meets the South Koel at Vedavyas near Rourkela to form the Brahmani",note:"Flows through Jharkhand, Chhattisgarh and Odisha; about 240 km long."},helmand:{now:"Helmand",rv:null,anc:"Avestan: Haetumant \xB7 Greek: Etymandros",o:"Sanglakh Range of the Hindu Kush, west of Kabul",m:"Hamun lakes of the Sistan basin (Afghanistan\u2013Iran border)",note:"Longest river of Afghanistan. A minority of scholars place the Rigvedic Sarasvati here (via the Avestan Harahvaiti, today\u2019s Arghandab); most favour the Ghaggar\u2013Hakra."},yarkand:{now:"Yarkand",rv:null,aka:"Yarkant (Xinjiang, China)",o:"Karakoram, near the Karakoram Pass",m:"Joins other streams to form the Tarim, Xinjiang (China)"},chindwin:{now:"Chindwin",rv:null,o:"Hukawng valley, Kachin State, Myanmar",m:"Joins the Irrawaddy near Myingyan, Myanmar",note:"Largest tributary of the Irrawaddy; flows close to India\u2019s Manipur\u2013Nagaland border."},irrawaddy:{now:"Irrawaddy",rv:null,aka:"Ayeyarwady",o:"N\u2019Mai and Mali rivers meet near Myitkyina, Kachin State",m:"Andaman Sea, through a wide delta",note:"Main river of Myanmar."},sittaung:{now:"Sittaung",rv:null,aka:"Sittang",o:"Hills of east-central Myanmar",m:"Gulf of Martaban (Andaman Sea)"},salween:{now:"Salween",rv:null,aka:"Nu Jiang (China) \xB7 Thanlwin (Myanmar)",o:"Tanggula mountains, Tibetan plateau",m:"Andaman Sea at Mawlamyine, Myanmar"},mekong:{now:"Mekong",rv:null,aka:"Lancang (China) \xB7 Za Qu (headstream)",o:"Qinghai, on the Tibetan plateau",m:"South China Sea through the Mekong delta, Vietnam"},yangtze:{now:"Yangtze",rv:null,aka:"Tuotuo and Tongtian (upper reaches)",o:"Tanggula mountains, Qinghai (Tuotuo headstream)",m:"East China Sea at Shanghai",note:"Longest river in Asia. Only its headwaters reach the edge of this map."},yalong:{now:"Yalong",rv:null,o:"Bayan Har mountains, Qinghai",m:"Joins the Jinsha (upper Yangtze) at Panzhihua, Sichuan"},huanghe:{now:"Huang He",rv:null,aka:"Yellow River",o:"Bayan Har mountains, Qinghai",m:"Bohai Sea, China",note:"Only its source region reaches the edge of this map."}},Eu={Yarlung:"brahmaputra",Maquan:"brahmaputra",Dihang:"brahmaputra",Sapt:"kosi",Mamas:"manas",Shiquan:"indus",Panj:"amudarya",Pamir:"amudarya",Banas:"banas",Sankh:"sankh",Helmand:"helmand",Yarkant:"yarkand",Chindwin:"chindwin",Ayeyarwady:"irrawaddy","Irrawaddy Delta":"irrawaddy",Sittong:"sittaung",Nu:"salween",Salween:"salween",Lancang:"mekong",Za:"mekong",Tongtian:"yangtze",Tuotuo:"yangtze",Yalong:"yalong",Huang:"huanghe"},or=[{id:"indus",n:"Indus system",main:"indus",left:["zanskar","jhelum","chenab","ravi","beas","sutlej"],right:["shyok","gilgit","kabul","swat","kurram","gomal"],dist:[],note:"The Jhelum, Chenab, Ravi, Beas and Sutlej join as the Panjnad. Indus Waters Treaty (1960): Ravi, Beas and Sutlej for India; Indus, Jhelum and Chenab for Pakistan."},{id:"ganga",n:"Ganga system",main:"ganga",head:["bhagirathi","alaknanda"],left:["ramganga","gomti","ghaghara","sharda","rapti","gandak","kosi","mahananda"],right:["yamuna","tons","hindon","chambal","sindh","betwa","ken","son"],dist:["hooghly","padma"],note:"Tons, Hindon, Chambal, Sindh, Betwa and Ken flow into the Yamuna; Sharda and Rapti into the Ghaghara. The Damodar joins the Hooghly."},{id:"brahmaputra",n:"Brahmaputra system",main:"brahmaputra",right:["subansiri","kameng","manas","tista"],left:["dibang","luhit","burhidihing","dhansiri"],dist:["oldbrahmaputra"],note:"Majuli, the world\u2019s largest river island, lies in its course in Assam."},{id:"narmada",n:"Narmada",main:"narmada",left:["tawa","banjar"],right:["hiran"],dist:[],note:"Rift-valley river flowing west; forms an estuary, not a delta."},{id:"tapi",n:"Tapi",main:"tapi",left:["purna","girna"],right:[],dist:[],note:"Also flows west through a rift valley."},{id:"mahanadi",n:"Mahanadi",main:"mahanadi",left:["seonath","hasdeo","ib"],right:["tel"],dist:["kathajodi","birupa"],note:"Delta begins at Cuttack."},{id:"godavari",n:"Godavari",main:"godavari",left:["pranhita","wardha","wainganga","penganga","indravati","sabari"],right:["pravara","manjira"],dist:["gautami","vasishta"],note:"Wardha and Wainganga form the Pranhita; the Penganga joins the Wardha."},{id:"krishna",n:"Krishna",main:"krishna",left:["bhima","musi"],right:["koyna","ghataprabha","malaprabha","tungabhadra"],dist:[],note:"Nagarjuna Sagar and Srisailam dams."},{id:"kaveri",n:"Kaveri",main:"kaveri",left:["hemavati"],right:["kabini","bhavani","amaravati"],dist:["kolidam"],note:"Its delta is the \u201Crice bowl\u201D of Tamil Nadu."},{id:"others",n:"Other important rivers",main:null,left:[],right:[],dist:[],others:["mahi","sabarmati","luni","periyar","subarnarekha","damodar","brahmani","penner","palar"]}];function Au(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),r={},s={},o=i[0].morphTargetsRelative,l=new Ue,h=0;for(let c=0;c<i.length;++c){let d=i[c],m=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(e){let c=0,d=[];for(let m=0;m<i.length;++m){let p=i[m].index;for(let _=0;_<p.count;++_)d.push(p.getX(_)+c);c+=i[m].attributes.position.count}l.setIndex(d)}for(let c in r){let d=Tu(r[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(let c in s){let d=s[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let m=0;m<d;++m){let p=[];for(let y=0;y<s[c].length;++y)p.push(s[c][y][m]);let _=Tu(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(_)}}return l}function Tu(i){let t,e,n,a=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let s=new t(r),o=new ke(s,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let d=l/e;for(let m=0,p=c.count;m<p;m++)for(let _=0;_<e;_++){let y=c.getComponent(m,_);o.setComponent(m+d,_,y)}}else s.set(c.array,l);l+=c.count*e}return a!==void 0&&(o.gpuType=a),o}{let St=function(q,kt){let[jt,Z,ht,bt]=q.bounds,gt=(jt+Z)/2,Ut=(ht+bt)/2,Bt=Math.cos(Ut*Math.PI/180),Kt=(Z-jt)*Bt,de=bt-ht,Yt=q.heights.w,ve=q.heights.h,H=Uint8Array.from(atob(q.heights.b64),u=>u.charCodeAt(0)),He=1/111e3,Jt=-.025,Qt=-.5,Dt=u=>u?(u-1)/254*q.heights.max*He*I.exag:Jt,ee=u=>(u-gt)*Bt,Pt=u=>-(u-Ut);function C(u,T){let R=Math.min(Yt-1.001,Math.max(0,(u-jt)/(Z-jt)*(Yt-1))),P=Math.min(ve-1.001,Math.max(0,(bt-T)/(bt-ht)*(ve-1))),k=R|0,F=P|0,L=R-k,V=P-F,tt=F*Yt+k,Ct=Dt(H[tt]),Ot=Dt(H[tt+1]),Gt=Dt(H[tt+Yt]),Se=Dt(H[tt+Yt+1]);return(Ct*(1-L)+Ot*L)*(1-V)+(Gt*(1-L)+Se*L)*V}let v=i("#labels"),X=i("#panel"),at=i("#opts"),rt=q.vec.regions.map(u=>{let T=180,R=-180,P=90,k=-90,F=0;for(let L of u.rings){for(let[V,tt]of L)V<T&&(T=V),V>R&&(R=V),tt<P&&(P=tt),tt>k&&(k=tt);for(let V=0,tt=L.length-1;V<L.length;tt=V++)F+=(L[tt][0]-L[V][0])*(L[tt][1]+L[V][1])/2}return{...u,bb:[T,P,R,k],area:Math.abs(F),cap:xu[u.id]}}).sort((u,T)=>u.area-T.area),it=Object.fromEntries(rt.map(u=>[u.id,u]));function It(u,T,R){let P=!1;for(let k of u)for(let F=0,L=k.length-1;F<k.length;L=F++){let V=k[F][0],tt=k[F][1],Ct=k[L][0],Ot=k[L][1];tt>R!=Ot>R&&T<(Ct-V)*(R-tt)/(Ot-tt)+V&&(P=!P)}return P}function _t(u,T){for(let R of rt){let P=R.bb;if(!(u<P[0]||u>P[2]||T<P[1]||T>P[3])&&It(R.rings,u,T))return R}return null}function wt(u,T){let R=null,P=1/0;for(let k of rt)for(let F of k.rings)for(let[L,V]of F){let tt=(L-u)**2+(V-T)**2;tt<P&&(P=tt,R=k)}return P<1?R:null}let Zt=Object.fromEntries(y.map(u=>[u.id,(_t(u.lon,u.lat)||wt(u.lon,u.lat)||{}).id])),ot={};for(let[u,T]of p)(ot[u]||(ot[u]=new Set)).add(U(T));for(let[u,T]of Object.entries(Eu))(ot[T]||(ot[T]=new Set)).add(U(u));let Mt=new Map;for(let u in ot)for(let T of ot[u])Mt.has(T)||Mt.set(T,u);let Rt=Object.fromEntries(Object.keys(ot).filter(u=>h[u]).map(u=>[u,[]]));Rt.ghaggar&&Rt.ghaggar.push(dh);for(let u of[...q.vec.rivers,...c]){let T=u.n?Mt.get(U(u.n)):u.c[0][0]<85?"indus":"padma";T&&Rt[T]&&Rt[T].push(u.c)}function zt(u){let T=u.bb;return Object.keys(Rt).filter(R=>Rt[R].some(P=>P.some(([k,F])=>k>=T[0]&&k<=T[2]&&F>=T[1]&&F<=T[3]&&It(u.rings,k,F))))}let Et=new Set(["indus","ganga","yamuna","ghaggar","narmada","godavari","krishna","kaveri","brahmaputra"]),Ft=i("#gl"),Vt=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<820,oe=new is({canvas:Ft,antialias:!0,alpha:!0,powerPreference:Vt?"default":"high-performance"});oe.setPixelRatio(Math.min(devicePixelRatio||1,Vt?1.5:2)),Ft.addEventListener("webglcontextlost",u=>{u.preventDefault(),i("#loader").classList.remove("done"),st("The phone ran short of graphics memory. Please reload the page.")});let O=!0,mt=0,J=!1,et=()=>{O=!0},pt=new as,lt=new je(35,1,.25,300);pt.add(new vs(16777215,14272170,.98));let Wt=new xs(16774374,.5);Wt.position.set(-20,26,-16),pt.add(Wt);let pe=Vt?1800:2400,Me=Math.round(pe*de/(Z-jt)),ne=document.createElement("canvas");ne.width=pe,ne.height=Me;let ct=ne.getContext("2d"),$e=new ss(ne);$e.colorSpace=Qe,$e.anisotropy=oe.capabilities.getMaxAnisotropy();let ui=(u,T)=>[(u-jt)/(Z-jt)*pe,(bt-T)/(bt-ht)*Me],an=u=>{ct.beginPath(),u.forEach(([T,R],P)=>{let[k,F]=ui(T,R);P?ct.lineTo(k,F):ct.moveTo(k,F)})};function Ne(){if(ct.globalAlpha=1,ct.setLineDash([]),ct.drawImage(kt,0,0,pe,Me),ct.lineJoin="round",ct.lineCap="round",I.regions&&x.enabled.mjp)for(let R of Rs){let[P,k]=ui(R.lon,R.lat);ct.beginPath(),ct.ellipse(P,k,R.rx/(Z-jt)*pe,R.ry/(bt-ht)*Me,0,0,Math.PI*2),ct.fillStyle="rgba(59,91,219,.15)",ct.fill(),ct.setLineDash([9,6]),ct.strokeStyle="rgba(47,74,190,.75)",ct.lineWidth=2.4,ct.stroke(),ct.setLineDash([])}if(I.states){ct.strokeStyle="rgba(92,66,44,.30)",ct.lineWidth=1.3;for(let R of rt)if(R.c==="IND")for(let P of R.rings)an(P),ct.stroke()}let u=x.region&&it[x.region];if(u){ct.beginPath();for(let R of u.rings)R.forEach(([P,k],F)=>{let[L,V]=ui(P,k);F?ct.lineTo(L,V):ct.moveTo(L,V)});ct.fillStyle="rgba(255,146,43,.28)",ct.fill("evenodd"),ct.strokeStyle="rgba(255,255,255,.95)",ct.lineWidth=11,ct.stroke(),ct.strokeStyle="#f76707",ct.lineWidth=6,ct.stroke()}if(x.enabled.mtn)for(let[R,,,P]of Pn){let k=x.sel==="range-"+R;an(P),ct.strokeStyle=k?"rgba(247,103,7,.6)":"rgba(122,74,32,.38)",ct.lineWidth=k?26:20,ct.stroke(),an(P),ct.strokeStyle=k?"#d9480f":"rgba(96,52,18,.9)",ct.lineWidth=4.5,ct.setLineDash([3,10]),ct.stroke(),ct.setLineDash([])}if(I.rivers){ct.strokeStyle="#3d84bd";for(let R of q.vec.rivers)ct.lineWidth=R.r<=3?3.4:R.r<=5?2.6:R.r<=7?1.9:1.5,an(R.c),ct.stroke();ct.lineWidth=1.9;for(let R of c)ct.strokeStyle=R.dist?"#1098ad":"#3d84bd",ct.setLineDash(R.dash?[8,6]:[]),an(R.c),ct.stroke();ct.strokeStyle="#3d84bd",ct.setLineDash([10,7]),ct.lineWidth=2.6,an(dh),ct.stroke(),ct.setLineDash([])}let T=x.sel&&x.sel.startsWith("river-")?x.sel.slice(6):null;if(T){let R=or.find(k=>k.main===T),P=(k,F,L)=>{for(let V of Rt[k]||[])an(V),ct.strokeStyle="rgba(255,255,255,.9)",ct.lineWidth=F+5,ct.stroke(),an(V),ct.strokeStyle=L,ct.lineWidth=F,ct.stroke()};if(R)for(let k of[...R.head||[],...R.left,...R.right,...R.dist])P(k,3.2,"#ff922b");P(T,5.5,"#e8590c")}if(I.borders){ct.strokeStyle="rgba(70,52,40,.55)",ct.lineWidth=1.7;for(let R of q.vec.countries)an(R),ct.stroke();for(let R of q.vec.india)an(R),ct.strokeStyle="rgba(255,250,240,.55)",ct.lineWidth=6,ct.stroke(),ct.strokeStyle="#8c3412",ct.lineWidth=2.6,ct.stroke()}for(let[R,P,k,F,L,V]of _u){if(V==="river"&&!I.rivers||V==="mtn"&&x.enabled.mtn&&g.has(R))continue;let[tt,Ct]=ui(P,k);ct.save(),ct.translate(tt,Ct),ct.rotate(L*Math.PI/180),ct.font=`${V==="river"?"italic ":""}${F}px "Rozha One", Georgia, serif`,ct.textAlign="center",ct.textBaseline="middle",ct.lineWidth=V==="sea"?0:4,ct.strokeStyle="rgba(255,250,240,.55)",V!=="sea"&&ct.strokeText(R,0,0),ct.fillStyle=V==="sea"?"rgba(36,88,128,.55)":V==="river"?"rgba(28,92,150,.95)":"rgba(84,58,38,.72)",ct.fillText(R,0,0),ct.restore()}$e.needsUpdate=!0,et()}Ne();let jn=Vt?2:1,cn=Math.floor((Yt-1)/jn)+1,Yn=Math.floor((ve-1)/jn)+1,In=new Ni(Kt,de,cn-1,Yn-1);In.rotateX(-Math.PI/2);let lr=new Le(In,new ci({map:$e}));pt.add(lr);let un=[];for(let u=0;u<cn;u++)un.push(u);for(let u=1;u<Yn;u++)un.push(u*cn+cn-1);for(let u=cn-2;u>=0;u--)un.push((Yn-1)*cn+u);for(let u=Yn-2;u>=0;u--)un.push(u*cn);let Aa=new Float32Array(un.length*6),Ra=[];for(let u=0;u<un.length-1;u++){let T=2*u;Ra.push(T,T+1,T+2,T+1,T+3,T+2)}let di=new Ue;di.setAttribute("position",new ke(Aa,3)),di.setIndex(Ra);let Is=new Le(di,new ci({color:8019788,side:pn}));pt.add(Is);let Ca=new Le(new Ni(Kt,de),new Li({color:4864044}));Ca.rotation.x=Math.PI/2,Ca.position.y=Qt,pt.add(Ca);let S=0,z=0;function K(){S++;let u=In.attributes.position;for(let T=0;T<Yn;T++)for(let R=0;R<cn;R++)u.setY(T*cn+R,Dt(H[T*jn*Yt+R*jn]));u.needsUpdate=!0,In.computeVertexNormals(),un.forEach((T,R)=>{let P=u.getX(T),k=u.getZ(T);Aa.set([P,u.getY(T),k,P,Qt,k],R*6)}),di.attributes.position.needsUpdate=!0,di.computeVertexNormals(),et()}K();let W={};W.brick=new ki(.27,.15,.17),W.tetra=new ms(.17),W.tetra.rotateX(-.62),W.tetra.rotateZ(0),W.cone=new Ui(.1,.3,14),W.capsule=new ir(.075,.12,4,12),W.dome=new ba([[0,0],[.155,0],[.155,.045],[.125,.045],...Array.from({length:9},(u,T)=>{let R=(T+1)/9*Math.PI/2;return[.125*Math.cos(R),.045+.125*Math.sin(R)]}),[.028,.17],[.028,.215],[0,.215]].map(([u,T])=>new ft(u,T)),22),W.dome.translate(0,-.1,0),W.diamond=new ds(.145),W.diamond.scale(1,1.15,1),W.hex=new Di(.15,.15,.1,6),W.peak=new Ui(.14,.3,4),W.ring=new gs(.1,.035,8,22),W.tree=new Ui(.12,.3,7),W.sphere=new ps(.115,18,12),W.pill=new ir(.06,.16,4,10),W.pill.rotateZ(Math.PI/2),W.drop=new ba([[0,-.11],[.06,-.09],[.095,-.05],[.1,0],[.08,.05],[.045,.1],[0,.16]].map(([u,T])=>new ft(u,T)),18),W.penta=new us(.13),W.disc=new Di(.15,.15,.05,20);let G=Object.fromEntries(s.map(u=>[u,new ci({color:ye[u].color,emissive:ye[u].color,emissiveIntensity:.3})])),ut=new Di(.014,.014,1,6);ut.translate(0,.5,0);let xt=new ci({color:3812903}),Tt=(u,T,R)=>{let P=new rs(u,T,Math.max(1,R));return P.frustumCulled=!1,P.instanceMatrix.setUsage(iu),pt.add(P),P},At=Tt(ut,xt,y.length),Ht={snow:[[0,8021844],[.34,9798771],[.5,13618374],[.62,16777215],[1,16777215]],low:[[0,7309896],[.3,10127966],[.65,11770998],[1,13812644]]},Xt=new te,Lt=new te;function ie(u,T){let R=1;for(;R<u.length-1&&u[R][0]<T;)R++;let[P,k]=u[R-1],[F,L]=u[R],V=Math.max(0,Math.min(1,(T-P)/(F-P)));return Xt.setHex(k).lerp(Lt.setHex(L),V)}function le(u,T){let R=T.map(([k,F,L,V,tt,Ct])=>{let Ot=new Ui(V,L,tt,3);Ot.translate(0,L/2,0);let Gt=Ot.attributes.position,Se=new Float32Array(Gt.count*3);for(let Pe=0;Pe<Gt.count;Pe++){let Ze=Gt.getX(Pe),gi=Gt.getY(Pe),Wi=Gt.getZ(Pe),Ba=gi/L;if(Ba>.01&&Ba<.99){let js=Math.atan2(Wi,Ze),Nh=1+.22*Math.sin(js*3+Ct)*Math.cos(js*2-Ct*.7);Ze*=Nh,Wi*=Nh,gi+=.05*L*Math.sin(js*5+Ct)}Gt.setXYZ(Pe,Ze+k,gi,Wi+F);let Xi=ie(Ht[u],Math.max(0,Math.min(1,gi)));Se.set([Xi.r,Xi.g,Xi.b],Pe*3)}return Ot.setAttribute("color",new ke(Se,3)),Ot}),P=Au(R);return P.computeVertexNormals(),P}let ue=new ci({vertexColors:!0,flatShading:!0}),De=[[0,0,1,.62,7,1],[.46,.12,.62,.42,6,2.3],[-.4,-.16,.72,.44,6,4.1]],re=[[0,0,1,.6,6,1.7],[.36,.06,.62,.4,5,3.3]],Nt=4500,dn=u=>u>=Nt?"snow":"low",ae={snow:0,low:0};for(let u of y)u.f.mtn&&ae[dn(u.h||0)]++;let Be={snow:Tt(le("snow",De),ue,ae.snow),low:Tt(le("low",De),ue,ae.low)},qn={snow:0,low:0},Ce=u=>{let T=2166136261;for(let R=0;R<u.length;R++)T=Math.imul(T^u.charCodeAt(R),16777619);return(T>>>0)%1e4/1e4},$n=new N(0,1,0),he=[];for(let[u,,,T]of Pn){let R=.2;for(let P=0;P+1<T.length;P++){let[k,F]=T[P],[L,V]=T[P+1],tt=Math.hypot((L-k)*Bt,V-F);for(let Ct=R;Ct<tt;Ct+=.42){let Ot=Ct/tt,Gt=k+(L-k)*Ot,Se=F+(V-F)*Ot,Pe=u+":"+he.length,Ze=(Ce(Pe+"j")-.5)*.14;he.push({lon:Gt+Ze,lat:Se-Ze*.6,v:.8+.45*Ce(Pe+"v"),q:new Ye().setFromAxisAngle($n,Ce(Pe)*Math.PI*2)})}R=(R-tt)%.42,R<0&&(R+=.42)}}let Oe={snow:Tt(le("snow",re),ue,he.length),low:Tt(le("low",re),ue,he.length)},Jn="";function Je(u){let T=x.enabled.mtn,R=Math.min(1.6,Math.max(.65,Math.pow(u/35,.55))),P=T?S+":"+R.toFixed(2):"off";if(P===Jn)return;if(Jn=P,!T){Oe.snow.count=0,Oe.low.count=0;return}let k={snow:0,low:0};for(let F of he){let L=C(F.lon,F.lat),V=L/(He*I.exag),tt=V>=3800?"snow":"low",Ct=.2*F.v*R,Ot=.46*F.v*R;Oe[tt].setMatrixAt(k[tt]++,Pa.compose(ks.set(ee(F.lon),Math.max(Jt,L)-.01,Pt(F.lat)),F.q,Ia.set(Ot,Ct,Ot)))}for(let F in k)Oe[F].count=k[F],Oe[F].instanceMatrix.needsUpdate=!0}let Ve={},gn={};for(let u of s)gn[u]=0,Ve[u]=Tt(W[ye[u].shape],G[u],y.filter(T=>T.f[u]).length);let rn=y.map((u,T)=>{let R={};for(let k of s)u.f[k]&&(R[k]=gn[k]++);let P={pl:u,i:T,hi:R,pos:new N,visible:!0,L:.6,active:[],sx:0,sy:0,vis:!1,s:1};if(u.f.mtn){let k=u.h||0,F=dn(k);P.mt={kind:F,idx:qn[F]++,mh:.36+.34*Math.max(0,Math.min(1,(k-1e3)/7800)),q:new Ye().setFromAxisAngle($n,Ce(u.id)*Math.PI*2)}}return P.label=Cu(P),P}),fi=Object.fromEntries(rn.map(u=>[u.pl.id,u]));function hr(u){u.active=s.filter(R=>u.pl.f[R]&&x.enabled[R]),u.visible=u.active.length>0,u.L=.62+.22*Math.max(0,u.active.length-1),u.mt&&u.active.includes("mtn")&&(u.L=u.mt.mh-.1+.22*(u.active.length-1)),u.pos.set(ee(u.pl.lon),C(u.pl.lon,u.pl.lat),Pt(u.pl.lat));let T=u.label.querySelector(".dots");T.innerHTML=u.active.map(R=>`<i style="background:${ye[R].color}"></i>`).join(""),u.w=0,et()}let Pa=new fe,Ls=new Ye,ks=new N,Ia=new N,Hi=new fe().makeScale(0,0,0),mh=(u,T)=>Math.max(T,.5*(T>u.s?1.35:1));function gh(u){let T=u.visible?u.s*(u===x.hover||u.pl.id===x.sel?1.35:1):0,R=u.mt&&u.active.includes("mtn")?u.mt:null;if(u.mt&&!(T&&R)&&Be[u.mt.kind].setMatrixAt(u.mt.idx,Hi),!T){At.setMatrixAt(u.i,Hi);for(let P in u.hi)Ve[P].setMatrixAt(u.hi[P],Hi);return}if(R){let P=mh(u,T);Be[R.kind].setMatrixAt(R.idx,Pa.compose(u.pos,R.q,Ia.set(P*.62,P*R.mh,P*.62))),At.setMatrixAt(u.i,Hi);let k=u.active.filter(F=>F!=="mtn");for(let F in u.hi){let L=k.indexOf(F);Ve[F].setMatrixAt(u.hi[F],L<0?Hi:Pa.compose(ks.set(u.pos.x,u.pos.y+R.mh*P+(.12+L*.22)*T,u.pos.z),Ls,Ia.set(T,T,T)))}return}At.setMatrixAt(u.i,Pa.compose(u.pos,Ls,Ia.set(T,T*u.L,T)));for(let P in u.hi){let k=u.active.indexOf(P);Ve[P].setMatrixAt(u.hi[P],k<0?Hi:Pa.compose(ks.set(u.pos.x,u.pos.y+(u.L+.07-k*.22)*T,u.pos.z),Ls,Ia.set(T,T,T)))}}function Ru(){At.instanceMatrix.needsUpdate=!0;for(let u in Ve)Ve[u].instanceMatrix.needsUpdate=!0;for(let u in Be)Be[u].instanceMatrix.needsUpdate=!0}let Ln=new Le(new fs(.16,.23,48),new Li({color:16777215,transparent:!0,opacity:.9,side:pn,depthWrite:!1,depthTest:!1}));Ln.renderOrder=10,Ln.rotation.x=-Math.PI/2,Ln.visible=!1,pt.add(Ln);let La=0,cr=(u,T)=>{clearTimeout(La),u.detail>=1&&u.pointerType!=="touch"&&u.pointerType!=="pen"?La=setTimeout(T,260):T()};function Cu(u){let T=document.createElement("button");return T.className="lbl",T.type="button",T.innerHTML=`<span class="dots"></span><span class="nm">${t(u.pl.n)}</span>`,T.addEventListener("click",R=>{R.stopPropagation(),cr(R,()=>sn(u.pl.id,!0))}),T.addEventListener("pointerenter",()=>{x.hover=u,et()}),T.addEventListener("pointerleave",()=>{x.hover===u&&(x.hover=null,et())}),v.appendChild(T),T}let Pu=Rs.map(u=>{let T=document.createElement("div");return T.className="rlbl",T.textContent=u.n,v.appendChild(T),{j:u,el:T,w:0,vis:!1}}),Iu=p.map(([u,T,R,P,k])=>{let F=Rt[u],L=[R,P],V=1/0;for(let Ct of F)for(let[Ot,Gt]of Ct){let Se=(Ot-R)**2+(Gt-P)**2;Se<V&&(V=Se,L=[Ot,Gt])}let tt=document.createElement("button");return tt.type="button",tt.className="rvl",tt.innerHTML=`<b>${t(h[u].now)}</b><span>${t(w(u))}</span>`,tt.addEventListener("click",Ct=>{Ct.stopPropagation(),cr(Ct,()=>sn("river-"+u,!0))}),v.appendChild(tt),{k:u,lon:L[0],lat:L[1],el:tt,w:0,vis:!1,minor:!!k}}),Lu=Pn.map(([u,T,,R])=>{let P=document.createElement("button");P.type="button",P.className="rgl",P.textContent=T,P.addEventListener("click",F=>{F.stopPropagation(),cr(F,()=>sn("range-"+u,!0))}),v.appendChild(P);let k=m(R);return{id:u,lon:k[0],lat:k[1],el:P,w:0,vis:!1}}),ku=rt.map(u=>{let T=document.createElement("button");return T.type="button",T.className="stl",T.textContent=u.id==="dadra-and-nagar-haveli-and-daman-and-diu"?"Daman, Diu & DNH":u.n.replace(/ and /g," & ").replace(" Capital Territory",""),T.addEventListener("click",R=>{R.stopPropagation(),cr(R,()=>Nn(u.id,!0))}),v.appendChild(T),{r:u,el:T,w:0,vis:!1}}),ce=new As(lt,Ft);ce.enableDamping=!0,ce.dampingFactor=.08,ce.maxPolarAngle=1.22,ce.minDistance=2.5,ce.maxDistance=115,ce.screenSpacePanning=!1,ce.zoomToCursor=!0,ce.autoRotateSpeed=.7;let kn=i("#top"),_h=()=>{let u=innerWidth>=900,T=innerHeight,R=u?innerWidth-(X.offsetWidth+24):innerWidth,P=kn.offsetTop+kn.offsetHeight+8,k=u?T-P:T-kn.offsetHeight-70,F=R/T,L=innerWidth/innerHeight<.85,V=L?.42:.6,tt=L?29*Bt:Kt,Ct=L?1:1.1,Ot=Math.max(de*Math.cos(V)*Ct*T/(.63*k),tt*Ct/(.63*F));return{t:new N(ee(L?81:79),.3,Pt(L?21.8:22.4)),d:Math.min(110,Ot),polar:V,az:0}};function yh(u){ce.target.copy(u.t),lt.position.set(u.t.x+u.d*Math.sin(u.polar)*Math.sin(u.az),u.t.y+u.d*Math.cos(u.polar),u.t.z+u.d*Math.sin(u.polar)*Math.cos(u.az)),ce.update()}yh(_h()),ce.addEventListener("change",()=>{let u=ce.target,T=Kt/2,R=de/2,P=Math.max(-T,Math.min(T,u.x)),k=Math.max(-R,Math.min(R,u.z));if(P!==u.x||k!==u.z){let F=P-u.x,L=k-u.z;u.x=P,u.z=k,lt.position.x+=F,lt.position.z+=L}});let _n=null,vh=()=>{ce._sphericalDelta?.set(0,0,0),ce._panOffset?.set(0,0,0)};function Ns(u,T){vh();let R=lt.position.clone().sub(ce.target).normalize(),P=T??lt.position.distanceTo(ce.target),k={t:u.clone(),p:u.clone().add(R.multiplyScalar(P))};if(e){ce.target.copy(k.t),lt.position.copy(k.p),ce.update();return}_n={t0:performance.now(),dur:950,st:ce.target.clone(),sp:lt.position.clone(),end:k}}function Ds(){vh();let u=_h(),T=new N(u.t.x+u.d*Math.sin(u.polar)*Math.sin(u.az),u.t.y+u.d*Math.cos(u.polar),u.t.z+u.d*Math.sin(u.polar)*Math.cos(u.az));if(e){yh(u);return}_n={t0:performance.now(),dur:1100,st:ce.target.clone(),sp:lt.position.clone(),end:{t:u.t,p:T}}}let Ge=0,We=0,Us=0,ur=0,Bs=[];function Zn(){(Ge!==innerWidth||We!==innerHeight)&&(Ge=innerWidth,We=innerHeight,oe.setSize(Ge,We,!1)),lt.aspect=Ge/We;let u=Ge>=900;if(Us=0,ur=0,u)Us=(X.offsetWidth+24)/2,ur=-(kn.offsetTop+kn.offsetHeight+8)/2;else{let T=kn.offsetTop+kn.offsetHeight,R=We-X.offsetHeight;ur=We/2-(T+R)/2}lt.setViewOffset(Ge,We,Us,ur,Ge,We),lt.updateProjectionMatrix(),Bs=[];for(let T of[kn,X,at]){let R=T.getBoundingClientRect();R.width&&R.height&&Bs.push({x:R.left,y:R.top,w:R.width,h:R.height})}et()}addEventListener("resize",Zn);let xh=new ResizeObserver(Zn);xh.observe(X),xh.observe(kn),Zn();let dr=null;Ft.addEventListener("pointerdown",u=>{dr={x:u.clientX,y:u.clientY},_n=null,ce.autoRotate=!1,i("#spin").setAttribute("aria-pressed","false")}),Ft.addEventListener("pointermove",u=>{if(u.buttons){Ft.style.cursor!=="grabbing"&&(Ft.style.cursor="grabbing"),Na(null);return}let T=u.pointerType==="touch"?24:11,R=u.clientX,P=u.clientY,k=x.hover,F=Sh(R,P,T);k&&k.vis&&F!==k&&fr(k,R,P)<T+5&&(!F||fr(F,R,P)>fr(k,R,P)-4)&&(F=k);let L=!F&&u.pointerType!=="touch"?Hs(R,P,6):null;Na(L,R,P);let V=F||L?"pointer":"grab";Ft.style.cursor!==V&&(Ft.style.cursor=V),F!==x.hover&&(x.hover=F,et())}),Ft.addEventListener("pointerleave",u=>{Na(null),!(u.relatedTarget&&x.hover&&u.relatedTarget.closest&&u.relatedTarget.closest(".lbl")===x.hover.label)&&x.hover&&(x.hover=null,et())}),Ft.addEventListener("pointerup",u=>{if(Ft.style.cursor=x.hover?"pointer":"grab",!dr||Math.hypot(u.clientX-dr.x,u.clientY-dr.y)>6)return;let T=u.clientX,R=u.clientY,P=u.pointerType==="touch",k=()=>{let F=Sh(T,R,P?24:11);if(F){sn(F.pl.id,!0);return}let L=Hs(T,R,P?14:7);if(L){Na(null),sn(L,!0);return}let V=Mh(T,R),tt=V&&_t(V.lon,V.lat);tt&&Nn(tt.id,!1)};clearTimeout(La),u.pointerType==="mouse"?La=setTimeout(k,260):k()});function Os(){clearTimeout(La),ce.autoRotate=!1,i("#spin").setAttribute("aria-pressed","false"),Ds()}Ft.addEventListener("dblclick",u=>{u.preventDefault(),Os()}),v.addEventListener("dblclick",u=>{u.preventDefault(),Os()});let Fs=new bs,bh=new ft;function Mh(u,T){bh.set(u/Ge*2-1,-(T/We)*2+1),Fs.setFromCamera(bh,lt);let R=Fs.ray.origin,P=Fs.ray.direction;if(P.y>-1e-4)return null;let k=0,F=0,L=0;for(let Ct=0;Ct<10;Ct++){let Ot=(k-R.y)/P.y;F=R.x+Ot*P.x,L=R.z+Ot*P.z;let Gt=Math.max(Jt,C(F/Bt+gt,Ut-L));k=Ct<4?Gt:(k+Gt)/2}let V=F/Bt+gt,tt=Ut-L;return V<jt||V>Z||tt<ht||tt>bt?null:{lon:V,lat:tt}}let fr=(u,T,R)=>Math.min(Math.hypot(u.sx-T,u.sy-R),Math.hypot(u.bx-T,u.by-R)+6);function Sh(u,T,R){let P=null,k=R;for(let F of rn){if(!F.vis)continue;let L=fr(F,u,T);L<k&&(k=L,P=F)}return P}let Vi=[];for(let u in Rt)for(let T of Rt[u])Vi.push({id:"river-"+u,kind:"riv",c:T});for(let[u,,,T]of Pn)Vi.push({id:"range-"+u,kind:"rng",c:T});let ka=new N,wh=-1,zs=-1;function Hs(u,T,R){if(!I.rivers&&!x.enabled.mtn)return null;if(wh!==S){for(let F of Vi)F.w=new Float32Array(F.c.length*3),F.c.forEach(([L,V],tt)=>{F.w[tt*3]=ee(L),F.w[tt*3+1]=Math.max(Jt,C(L,V))+.01,F.w[tt*3+2]=Pt(V)});wh=S,zs=-1}if(zs!==z){for(let F of Vi){let L=F.c.length;F.s||(F.s=new Float32Array(L*2));for(let V=0;V<L;V++){ka.set(F.w[V*3],F.w[V*3+1],F.w[V*3+2]).project(lt);let tt=ka.z<1&&ka.z>-1;F.s[V*2]=tt?(ka.x*.5+.5)*Ge:NaN,F.s[V*2+1]=(-ka.y*.5+.5)*We}}zs=z}let P=null,k=1/0;for(let F of Vi){if(F.kind==="riv"?!I.rivers:!x.enabled.mtn)continue;let L=F.kind==="rng"?R+5:R,V=F.s;for(let tt=0;tt+3<V.length;tt+=2){let Ct=V[tt],Ot=V[tt+1],Gt=V[tt+2],Se=V[tt+3];if(Ct!==Ct||Gt!==Gt)continue;let Pe=Gt-Ct,Ze=Se-Ot,gi=Pe*Pe+Ze*Ze,Wi=gi?Math.max(0,Math.min(1,((u-Ct)*Pe+(T-Ot)*Ze)/gi)):0,Ba=Math.hypot(Ct+Wi*Pe-u,Ot+Wi*Ze-T),Xi=Ba/L+(F.kind==="rng"?.05:0);Ba<L&&Xi<k&&(k=Xi,P=F.id)}}return P}let Nu=u=>{if(u.startsWith("river-")){let R=u.slice(6),P=h[R],k=w(R);return`<b>${t(P.now)}</b>${k?` \xB7 ${t(k)}`:""}`}let T=Pn.find(R=>"range-"+R[0]===u);return`<b>${t(T[1])}</b> \xB7 mountain range`},pi=document.createElement("div");pi.id="tip",pi.setAttribute("aria-hidden","true"),document.body.appendChild(pi);let Eh=null;function Na(u,T,R){u!==Eh&&(Eh=u,pi.style.display=u?"":"none",u&&(pi.innerHTML=`<div>${Nu(u)}</div><span>Click for details</span>`)),u&&(pi.style.transform=`translate3d(${Math.round(Math.min(T+14,Ge-pi.offsetWidth-8))}px,${Math.round(R+16)}px,0)`)}Na(null);let Da=new N;function Gi(u,T,R){return Da.set(u,T,R).project(lt),{x:(Da.x*.5+.5)*Ge,y:(-Da.y*.5+.5)*We,ok:Da.z<1&&Da.z>-1}}function Du(){let u=Bs.slice(),T=L=>u.some(V=>L.x<V.x+V.w&&L.x+L.w>V.x&&L.y<V.y+V.h&&L.y+L.h>V.y),R=lt.position.distanceTo(ce.target),P=[];for(let L of rn){if(!L.visible){L.vis=!1,Ua(L),gh(L);continue}let V=Math.min(1.3,Math.max(.05,Math.pow(lt.position.distanceTo(L.pos)/40,.92)));L.s=V,gh(L);let tt=Gi(L.pos.x,L.pos.y+(L.mt&&L.active.includes("mtn")?L.mt.mh*mh(L,V)+.06*V+.22*V*(L.active.length-1):(L.L+.16)*V),L.pos.z),Ct=Gi(L.pos.x,L.pos.y,L.pos.z);if(L.sx=tt.x,L.sy=tt.y,L.bx=Ct.x,L.by=Ct.y,L.vis=tt.ok&&tt.x>-40&&tt.x<Ge+40&&tt.y>-40&&tt.y<We+40,!L.vis){Ua(L);continue}let Ot=L.pl.id===x.sel?-2:L.pl.p;if(!I.labels&&Ot>=0){Ua(L);continue}if(Ot===3&&R>30){Ua(L);continue}P.push({p:L,pri:Ot})}for(let L of Pu){if(L.show=I.regions&&x.enabled.mjp&&I.labels,!L.show){L.vis&&(L.el.style.display="none",L.vis=!1);continue}let V=Gi(ee(L.j.lon),C(L.j.lon,L.j.lat)+.05,Pt(L.j.lat));L.sx=V.x,L.sy=V.y,L.ok=V.ok,P.push({r:L,pri:1.5})}let k=x.sel&&x.sel.startsWith("river-")?x.sel.slice(6):null;for(let L of Iu){if(!(I.rivers&&I.rnames&&I.labels)||L.minor&&!x.enabled.riv&&L.k!==k){L.vis&&(L.el.style.display="none",L.vis=!1);continue}let V=Gi(ee(L.lon),C(L.lon,L.lat)+.02,Pt(L.lat));L.sx=V.x,L.sy=V.y,L.ok=V.ok&&V.x>-60&&V.x<Ge+60&&V.y>-30&&V.y<We+30,P.push({r:L,pri:L.k===k?.3:Et.has(L.k)?1.8:L.minor?2.9:2.6})}for(let L of Lu){if(!(x.enabled.mtn&&I.labels)){L.vis&&(L.el.style.display="none",L.vis=!1);continue}let V=Gi(ee(L.lon),C(L.lon,L.lat)+.05,Pt(L.lat));L.sx=V.x,L.sy=V.y,L.ok=V.ok&&V.x>-60&&V.x<Ge+60&&V.y>-30&&V.y<We+30,P.push({r:L,pri:x.sel==="range-"+L.id?.3:2.2})}for(let L of ku){if(!(I.labels&&I.states)){L.vis&&(L.el.style.display="none",L.vis=!1);continue}let[V,tt]=L.r.lp,Ct=Gi(ee(V),C(V,tt)+.02,Pt(tt));L.sx=Ct.x,L.sy=Ct.y,L.ok=Ct.ok&&Ct.x>-60&&Ct.x<Ge+60&&Ct.y>-20&&Ct.y<We+20,P.push({r:L,pri:L.r.id===x.region?.5:L.r.area>8?1.9:2.8}),L.el.classList.toggle("on",L.r.id===x.region)}Ru();for(let L of rn)L.vis&&u.push({x:L.sx-5,y:L.sy-5,w:10,h:10});P.sort((L,V)=>L.pri-V.pri);for(let L of P){if(L.r){let Gt=L.r;if(!Gt.ok){Gt.el.style.display="none",Gt.vis=!1;continue}Gt.vis||(Gt.el.style.display="",Gt.vis=!0),Gt.w||(Gt.w=Gt.el.offsetWidth,Gt.h=Gt.el.offsetHeight);let Se=null;for(let Pe of Gt.r?[0,-20,20,-38,38]:[0]){let Ze={x:Gt.sx-Gt.w/2,y:Gt.sy-Gt.h/2+Pe,w:Gt.w,h:Gt.h};if(!T(Ze)){Se=Ze;break}}if(!Se){Gt.el.style.display="none",Gt.vis=!1;continue}u.push(Se),Vs(Gt,Gt.el,Se.x,Se.y);continue}let V=L.p,tt=V.label;V.lv||(tt.style.display="",V.lv=!0),V.w||(V.w=tt.offsetWidth,V.h=tt.offsetHeight);let Ct=V.side==="L"?["L","R"]:["R","L"],Ot=null;for(let Gt of Ct){let Se={x:Gt==="R"?V.sx+7:V.sx-V.w-7,y:V.sy-V.h/2,w:V.w,h:V.h};if(!T(Se)){Ot=Se;break}}if(!Ot){if(L.pri>=0){Ua(V);continue}Ot={x:Ct[0]==="R"?V.sx+7:V.sx-V.w-7,y:V.sy-V.h/2,w:V.w,h:V.h}}V.side=Ot.x<V.sx?"L":"R",u.push({x:Ot.x-2,y:Ot.y-1,w:Ot.w+4,h:Ot.h+2}),u.push({x:V.sx-6,y:V.sy-6,w:12,h:12}),Vs(V,tt,Ot.x,Ot.y),Th(V,L.pri<0||V===x.hover)}let F=x.hover;F&&F.vis&&F.visible&&(F.lv||(F.label.style.display="",F.lv=!0,F.w||(F.w=F.label.offsetWidth,F.h=F.label.offsetHeight),Vs(F,F.label,F.side==="L"?F.sx-F.w-7:F.sx+7,F.sy-F.h/2)),Th(F,!0))}function Th(u,T){u.on!==T&&(u.on=T,u.label.classList.toggle("on",T))}function Vs(u,T,R,P){let k=`translate3d(${Math.round(R)}px,${Math.round(P)}px,0)`;u.t!==k&&(T.style.transform=k,u.t=k)}function Ua(u){u.lv!==!1&&(u.label.style.display="none",u.lv=!1)}let Uu=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;function Ah(u){requestAnimationFrame(Ah);let T=!1;if(_n){let k=Math.min(1,(u-_n.t0)/_n.dur),F=Uu(k);ce.target.lerpVectors(_n.st,_n.end.t,F),lt.position.lerpVectors(_n.sp,_n.end.p,F),k>=1&&(_n=null),T=!0}ce.update()&&(T=!0);let R=x.sel&&fi[x.sel],P=!!R&&!e&&u-mt<2600;if((P||J)&&(O=!0),J=P,!(!O&&!T)){if(O=!1,Du(),Je(lt.position.distanceTo(ce.target)),R&&R.visible){Ln.visible=!0,Ln.position.set(R.pos.x,R.pos.y+.012,R.pos.z);let k=P?1+.25*Math.sin((u-mt)/260):1;Ln.scale.setScalar(R.s*1.6*k*(R.mt?1.6:1)),Ln.material.color.set(ye[R.active[0]].color)}else Ln.visible=!1;z++,oe.render(pt,lt)}}let Rh=Object.fromEntries(o.map(u=>[u,u==="riv"?new Set(or.flatMap(T=>[T.main,...E(T)]).filter(Boolean)).size:y.filter(T=>T.f[u]).length])),Ch=i("#chips"),Gs=[...document.querySelectorAll(".mi")];for(let u of Gs){let T=r.find(R=>R.id===u.dataset.s);u.querySelector(".dd").innerHTML=`<button type="button" role="menuitem" class="ddi all" data-show="${T.id}">All of ${t(T.n)}</button>`+T.layers.map(R=>`<button type="button" role="menuitem" class="ddi" data-show="${R}" style="--c:${ye[R].color}">${B(R)}<span>${t(ye[R].name)}</span><b>${Rh[R]}</b></button>`).join(""),u.querySelector(".mb").addEventListener("click",R=>{R.stopPropagation();let P=u.classList.contains("open");if(pr(),!P){u.classList.add("open"),u.querySelector(".mb").setAttribute("aria-expanded","true"),u.querySelector(".dd").hidden=!1;let k=u.querySelector(".ddi");k&&k.focus()}}),u.querySelector(".dd").addEventListener("click",R=>{let P=R.target.closest("[data-show]");P&&(Ws(P.dataset.show),pr())})}function pr(){for(let u of Gs)u.classList.remove("open"),u.querySelector(".mb").setAttribute("aria-expanded","false"),u.querySelector(".dd").hidden=!0}addEventListener("click",u=>{u.target.closest(".mi")||pr()}),addEventListener("keydown",u=>{u.key==="Escape"&&pr()});function Ws(u){let T=r.find(k=>k.id===u),R=u==="all"?o:T?T.layers:[u];for(let k of o)x.enabled[k]=R.includes(k);x.sec=u==="all"?null:(T||r.find(k=>k.layers.includes(u))).id,x.sel&&!f(x.sel)&&fi[x.sel]&&!fi[x.sel].active.length&&(x.sel=null),x.sel&&f(x.sel)&&!x.enabled[x.sel.startsWith("river-")?"riv":"mtn"]&&(x.sel=null),rn.forEach(hr),Ne(),mr(),mi(),et();let P=y.filter(k=>R.some(F=>k.f[F]));if(u!=="all"&&P.length){let k=P.map(L=>L.lon),F=P.map(L=>L.lat);u==="riv"?Ds():kh(Math.min(...k),Math.min(...F),Math.max(...k),Math.max(...F))}}function mr(){for(let R of Gs)R.classList.toggle("cur",x.sec===R.dataset.s);let u=r.find(R=>R.id===x.sec),T=o.every(R=>x.enabled[R]);i("#showing").textContent=T?"Showing everything. Pick a menu to focus on one layer.":u?u.n+":":"Custom view:",Ch.innerHTML=T?"":(u?u.layers:o).map(R=>`<button type="button" class="chip" data-c="${R}" aria-pressed="${x.enabled[R]}" style="--c:${ye[R].color}">${B(R)}<span>${t(ye[R].name)}</span><b>${Rh[R]}</b></button>`).join(""),i("#allcats").hidden=T,document.body.classList.toggle("show-all",T)}Ch.addEventListener("click",u=>{let T=u.target.closest(".chip");if(!T)return;let R=T.dataset.c;x.enabled[R]=!x.enabled[R],T.setAttribute("aria-pressed",String(x.enabled[R])),rn.forEach(hr),Ne(),mi(),et()}),i("#allcats").addEventListener("click",()=>Ws("all")),i("#brand").addEventListener("click",()=>{Ws("all"),sn(null),Ds()});function Ph(){rn.forEach(hr),mi()}mr();let Ih=i("#exag"),Bu=i("#exagout");Ih.addEventListener("input",()=>{I.exag=+Ih.value,Bu.textContent=`\xD7${I.exag}`,K(),rn.forEach(u=>u.pos.setY(C(u.pl.lon,u.pl.lat))),et()});for(let u of["labels","rivers","rnames","borders","states","regions"]){let T=i("#o-"+u);T.checked=I[u],T.addEventListener("change",()=>{I[u]=T.checked,u!=="labels"&&u!=="rnames"&&Ne(),et()})}i("#reset").addEventListener("click",Os),i("#spin").addEventListener("click",u=>{ce.autoRotate=!ce.autoRotate,et(),u.currentTarget.setAttribute("aria-pressed",String(ce.autoRotate))}),i("#optbtn").addEventListener("click",u=>{let T=document.body.classList.toggle("opts-open");u.currentTarget.setAttribute("aria-expanded",String(T)),Zn()});let wn=i("#pbody");function Ou(u,T){let P=Math.PI/180,k=(T.lat-u.lat)*P,F=(T.lon-u.lon)*P,L=Math.sin(k/2)**2+Math.cos(u.lat*P)*Math.cos(T.lat*P)*Math.sin(F/2)**2;return 2*6371*Math.asin(Math.sqrt(L))}function Fu(u){if(!x.q)return!0;let T=(u.n+" "+u.loc+" "+(u.jp||"")+" "+Object.values(u.f).join(" ")+" "+Object.values(u.u||{}).flat().join(" ")+" "+(u.r||[]).map(R=>Object.values(h[R]).join(" ")).join(" ")).toLowerCase();return x.q.split(/\s+/).every(R=>T.includes(R))}function zu(u,T,R){let P=T.filter(F=>F.f[u]);if(u==="mjp"?P.sort((F,L)=>A.indexOf(F.jp)-A.indexOf(L.jp)):P.sort((F,L)=>F.p-L.p||F.n.localeCompare(L.n)),!P.length)return null;let k=F=>u==="mjp"?F.jp:R?F.loc.split(",")[0]:F.loc;return{n:P.length,html:`<section class="grp" style="--c:${ye[u].color}"><h3>${B(u)}${t(ye[u].long)}<small>${P.length}</small></h3><p class="era">${t(ye[u].era)}</p><ul>`+P.map(F=>`<li><button type="button" data-id="${F.id}"><span class="nm">${t(F.n)}</span><span class="ar">${t(k(F))}</span></button></li>`).join("")+"</ul></section>"}}let Lh=u=>h[u]?`<button type="button" class="lnk" data-id="river-${u}">${t(h[u].now)}</button>`:"";function Hu(){let u=x.q,T=or.filter(P=>!u||[P.n,...[P.main,...E(P)].filter(Boolean).map(k=>Object.values(h[k]||{}).join(" "))].join(" ").toLowerCase().includes(u));if(!T.length)return"";let R=(P,k)=>k.length?`<p class="rsl"><b>${P}</b> ${k.map(Lh).join(", ")}</p>`:"";return`<section class="grp" style="--c:${ye.riv.color}"><h3>${B("riv")}${t(ye.riv.long)}<small>${T.length}</small></h3><p class="era">${t(ye.riv.era)}</p>`+T.map(P=>`<div class="rsys">${P.main?`<button type="button" class="rsh" data-id="river-${P.main}">${t(P.n)}</button>`:`<p class="rsh0">${t(P.n)}</p>`}${R("Headstreams:",P.head||[])}${R("Left bank:",P.left)}${R("Right bank:",P.right)}${R("Distributaries:",P.dist)}${R("",P.others||[])}</div>`).join("")+"</section>"}function Vu(){let u=Pn.filter(([,T,R])=>!x.q||(T+" "+R).toLowerCase().includes(x.q));return u.length?`<section class="grp" style="--c:#8a5a2b"><h3><svg class="ic" viewBox="0 0 14 14" aria-hidden="true" style="fill:#8a5a2b">${M.peak}</svg>Mountain ranges<small>${u.length}</small></h3><ul>`+u.map(([T,R,P])=>`<li><button type="button" data-id="range-${T}"><span class="nm">${t(R)}</span><span class="ar">${t(P.split(";")[0])}</span></button></li>`).join("")+"</ul></section>":""}function Gu(u,T){let R="",P=0;for(let k of l){if(!x.enabled[k])continue;let F=u.filter(L=>L.f[k]);k==="mjp"?F.sort((L,V)=>A.indexOf(L.jp)-A.indexOf(V.jp)):F.sort((L,V)=>L.p-V.p||L.n.localeCompare(V.n)),F.length&&(P+=F.length,R+=`<section class="grp" style="--c:${ye[k].color}"><h3>${B(k)}${t(ye[k].long)}<small>${F.length}</small></h3><p class="era">${t(ye[k].era)}</p><ul>`+F.map(L=>`<li><button type="button" data-id="${L.id}"><span class="nm">${t(L.n)}</span><span class="ar">${t(k==="mjp"?L.jp:T?L.loc.split(",")[0]:L.loc)}</span></button></li>`).join("")+"</ul></section>")}return{html:R,total:P}}let Wu=u=>y.filter(T=>Zt[T.id]===u).length,Xu=()=>{let u=T=>rt.filter(R=>T==="other"?!["IND","PAK"].includes(R.c):R.c===T).sort((R,P)=>R.n.localeCompare(P.n)).map(R=>`<option value="${R.id}">${t(R.n)} (${Wu(R.id)})</option>`).join("");return`<label class="bystate"><span>Browse by state</span><select id="regsel"><option value="">Choose a state, province or country\u2026</option><optgroup label="India: states and union territories">${u("IND")}</optgroup><optgroup label="Pakistan: provinces">${u("PAK")}</optgroup><optgroup label="Neighbouring countries">${u("other")}</optgroup></select></label>`};function mi(){if(i("#q").closest(".search").hidden=!!(x.sel||x.region),x.sel&&f(x.sel))return Ku(x.sel);if(x.sel)return Yu(fi[x.sel].pl);if(x.region)return ju(it[x.region]);let u="",T=0,R=y.filter(Fu);for(let P of r){let k="";for(let F of P.layers){if(!x.enabled[F])continue;if(F==="riv"){let V=Hu();V&&(k+=V,T++);continue}let L=zu(F,R,!1);if(L&&(k+=L.html,T+=L.n),F==="mtn"){let V=Vu();V&&(k+=V,T++)}}k&&(u+=`<h2 class="sec">${t(P.n)}</h2>`+k)}T||(u=`<p class="empty">${x.q?"No sites match \u201C"+t(x.q)+"\u201D.":"All layers are switched off. Turn a layer on above to list its sites."}</p>`),wn.innerHTML=(x.q?"":Xu())+u+qu+$u,i("#ptitle").textContent=x.q?"Search results":x.sec?r.find(P=>P.id===x.sec).n:"Everything on the map"}let Xs='<svg class="ic" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 4c2-1.6 4-1.6 6 0s4 1.6 6 0M1 8c2-1.6 4-1.6 6 0s4 1.6 6 0M1 12c2-1.6 4-1.6 6 0s4 1.6 6 0" fill="none" stroke="#3d84bd" stroke-width="1.6" stroke-linecap="round"/></svg>';function Ks(u){let T=h[u],R=T.rv?`<em>${t(T.rv)}</em><span>Rigvedic name</span>`:T.anc?`<em class="anc">${t(T.anc.split(" \xB7 ")[0])}</em><span>ancient name \xB7 not in the Rigveda</span>`:'<span class="nr">Not named in the Rigveda</span>';return`<div class="rvrow"><div class="rvn"><b>${t(T.now)}</b><span>present name</span></div><div class="rvv">${R}</div>${T.note?`<p>${t(T.note)}</p>`:""}</div>`}function Ku(u){let T=u.slice(6);if(u.startsWith("river-")){let R=h[T],P=or.find(V=>V.main===T||E(V).includes(T)),k=P?P.main===T?"Main river":(P.head||[]).includes(T)?"Headstream":P.left.includes(T)?"Left-bank tributary":P.right.includes(T)?"Right-bank tributary":P.dist.includes(T)?"Distributary":"River":"River",F=y.filter(V=>(V.r||[]).includes(T)),L=(V,tt)=>tt.length?`<p class="rsl"><b>${V}</b> ${tt.map(Lh).join(", ")}</p>`:"";i("#ptitle").textContent="River",wn.innerHTML=`<button type="button" class="back" id="back">\u2190 Back to the list</button>
          <h2>${t(R.now)}</h2>
          <p class="loc">${t(k)}${P&&P.main&&P.main!==T?` \xB7 ${t(P.n)}`:P&&P.main===T?` \xB7 ${t(P.n)}`:""}</p>
          <section class="rivers"><h4>${Xs}Names</h4>${Ks(T)}${R.anc?`<p class="rvanc">Other names: ${t(R.anc)}</p>`:""}${R.aka?`<p class="rvanc">Also called: ${t(R.aka)}</p>`:""}</section>
          ${R.o||R.m?`<dl class="rfacts">${R.o?`<dt>Rises</dt><dd>${t(R.o)}</dd>`:""}${R.m?`<dt>Ends</dt><dd>${t(R.m)}</dd>`:""}</dl>`:""}
          ${P&&P.main===T?`<section class="facet" style="--c:${ye.riv.color}"><h4>${B("riv")}${t(P.n)}</h4>${L("Headstreams:",P.head||[])}${L("Left-bank tributaries:",P.left)}${L("Right-bank tributaries:",P.right)}${L("Distributaries:",P.dist)}${P.note?`<p>${t(P.note)}</p>`:""}</section>`:P&&P.main?`<p class="inreg">Part of the <button type="button" class="lnk" data-id="river-${P.main}">${t(P.n)}</button></p>`:""}
          ${F.length?`<h5>Sites on this river</h5><ul class="near">${F.map(V=>`<li><button type="button" data-id="${V.id}">${s.filter(tt=>V.f[tt]).map(B).join("")}<span class="nm">${t(V.n)}</span><span class="ar">${t(V.loc.split(",")[0])}</span></button></li>`).join("")}</ul>`:""}
          <p class="note">River courses for smaller tributaries are drawn approximately.</p>`}else{let R=Pn.find(V=>V[0]===T),P=V=>y.filter(tt=>tt.f[V]&&R[3].some(([Ct,Ot])=>(Ct-tt.lon)**2+(Ot-tt.lat)**2<.8)),k=P("mtn"),F=P("pas"),L=V=>`<li><button type="button" data-id="${V.id}">${s.filter(tt=>V.f[tt]).map(B).join("")}<span class="nm">${t(V.n)}</span><span class="ar">${t((V.f.mtn||V.f.pas||"").split(".")[0])}</span></button></li>`;i("#ptitle").textContent="Mountain range",wn.innerHTML=`<button type="button" class="back" id="back">\u2190 Back to the list</button>
          <h2>${t(R[1])}</h2><p class="loc">Mountain range</p>
          <section class="facet" style="--c:#8a5a2b"><p>${t(R[2])}</p></section>
          ${k.length?`<h5>Peaks on or near it</h5><ul class="near">${k.map(L).join("")}</ul>`:""}
          ${F.length?`<h5>Passes on or near it</h5><ul class="near">${F.map(L).join("")}</ul>`:""}
          <p class="note">Ridgelines are drawn approximately.</p>`}i("#back").addEventListener("click",()=>sn(null)),wn.scrollTop=0}function ju(u){let T=y.filter(tt=>Zt[tt.id]===u.id),R=u.k==="Country"?"Country":u.k.startsWith("Province")||u.k.startsWith("Federal")?"Province":"State";i("#ptitle").textContent=R+" details";let P=l.map(tt=>[tt,T.filter(Ct=>Ct.f[tt]).length]).filter(([,tt])=>tt),k=Rs.filter(tt=>It(u.rings,tt.lon,tt.lat)).map(tt=>tt.n);for(let tt of T)tt.f.mjp&&!k.includes(tt.jp)&&k.push(tt.jp);k.sort((tt,Ct)=>A.indexOf(tt)-A.indexOf(Ct));let F=[...new Set([...zt(u),...T.flatMap(tt=>tt.r||[])])].sort((tt,Ct)=>(h[tt].rv?0:1)-(h[Ct].rv?0:1)),L=T.filter(tt=>tt.u),V=Gu(T,!0);wn.innerHTML=`<button type="button" class="back" id="back">\u2190 All sites</button>
        <h2>${t(u.n)}</h2>
        <p class="loc">${t(u.k)}${u.cap?` \xB7 Capital today: ${t(u.cap)}`:""}</p>
        ${P.length?`<div class="rstats">${P.map(([tt,Ct])=>`<span style="--c:${ye[tt].color}">${B(tt)}<b>${Ct}</b> ${tt==="mjp"?`Mahajanapada capital${Ct>1?"s":""}`:t(Ct===1&&a[tt]?a[tt]:ye[tt].name)}</span>`).join("")}</div>`:`<p class="empty">None of the sites on this map lie in ${t(u.n)}.</p>`}
        ${k.length?`<section class="facet" style="--c:${ye.mjp.color}"><h4>${B("mjp")}Mahajanapadas here</h4><ul class="jpl">${k.map(tt=>{let Ct=y.filter(Ot=>Ot.jp===tt&&Ot.f.mjp);return`<li><b>${t(tt)}</b> \u2014 capital${Ct.length>1?"s":""} ${Ct.map(Ot=>`<button type="button" class="lnk" data-id="${Ot.id}">${t(Ot.n)}</button>`).join(", ")}</li>`}).join("")}</ul></section>`:""}
        ${L.length?`<section class="facet kfs" style="--c:var(--accent)"><h4>Key finds from sites here</h4><ul class="kf">${L.map(tt=>`<li><button type="button" data-id="${tt.id}"><b>${t(tt.n)}</b><span>${t(Object.values(tt.u).flat().slice(0,3).join(" \xB7 "))}</span></button></li>`).join("")}</ul></section>`:""}
        ${F.length?`<section class="rivers"><h4>${Xs}Rivers in ${t(u.n)}</h4>${F.map(Ks).join("")}</section>`:""}
        ${V.total?`<h5>All sites in ${t(u.n)}</h5>${V.html}`:""}`,i("#back").addEventListener("click",()=>Nn(null)),wn.scrollTop=0}function Yu(u){let T=y.filter(k=>k!==u).map(k=>({o:k,d:Ou(u,k)})).sort((k,F)=>k.d-F.d).slice(0,4);i("#ptitle").textContent="Site details";let R=it[Zt[u.id]];wn.innerHTML=`<button type="button" class="back" id="back">\u2190 ${x.region?t(it[x.region].n):"All sites"}</button>
        <h2>${t(u.n)}</h2>
        <p class="loc">${t(u.loc)} \xB7 ${u.lat.toFixed(2)}\xB0 N, ${u.lon.toFixed(2)}\xB0 E</p>
        ${R&&!x.region?`<p class="inreg">In <button type="button" class="lnk" id="toreg">${t(R.n)}</button>: see all its sites</p>`:""}
        ${s.filter(k=>u.f[k]).map(k=>`<section class="facet" style="--c:${ye[k].color}"><h4>${B(k)}${k==="mjp"?"Capital of "+t(u.jp):t(n[k]||ye[k].name+" site")}</h4><p>${t(u.f[k])}</p>${u.u&&u.u[k]?`<h6>Unique finds</h6><ul class="uf">${u.u[k].map(F=>`<li>${t(F)}</li>`).join("")}</ul>`:""}</section>`).join("")}
        ${u.r?`<section class="rivers"><h4>${Xs}${u.r.length>1?"Rivers nearby":"River nearby"}</h4>${u.r.map(Ks).join("")}</section>`:""}
        <h5>Nearby</h5><ul class="near">${T.map(({o:k,d:F})=>`<li><button type="button" data-id="${k.id}">${s.filter(L=>k.f[L]).map(B).join("")}<span class="nm">${t(k.n)}</span><span class="ar">${Math.round(F)} km</span></button></li>`).join("")}</ul>`,i("#back").addEventListener("click",()=>sn(null));let P=i("#toreg");P&&P.addEventListener("click",()=>Nn(R.id,!0)),wn.scrollTop=0}let qu=`<details class="about rvref"><summary>Rivers: present and Rigvedic names</summary><table><thead><tr><th>Present name</th><th>Rigvedic name</th></tr></thead><tbody>${Object.values(h).filter(u=>u.rv).map(u=>`<tr><td>${t(u.now)}</td><td><em>${t(u.rv)}</em></td></tr>`).join("")}</tbody></table><p>Rivers not named in the Rigveda show their ancient name on the map instead, for example Narmada (Reva) and Son (Shona).</p></details>`,$u=`<details class="about"><summary>About this map</summary>
      <p>Pins show the sites; colours and shapes mark the period or tradition. A pin with several heads belongs to more than one layer. Mahajanapada outlines are indicative only, and a few prehistoric sites are placed at the nearest known village.</p>
      <p>Terrain: ETOPO1 at 10\u2032 (NOAA, via Fatiando a Terra), vertically exaggerated. Boundaries: Natural Earth (India\u2019s official view) \u2014 all of J&amp;K and Ladakh shown within India. Rivers: Natural Earth; the Ghaggar\u2013Hakra palaeochannel is drawn approximately.</p></details>`;wn.addEventListener("click",u=>{let T=u.target.closest("button[data-id]");T&&sn(T.dataset.id,!0)}),wn.addEventListener("change",u=>{u.target.id==="regsel"&&u.target.value&&Nn(u.target.value,!0)}),i("#q").addEventListener("input",u=>{x.q=u.target.value.trim().toLowerCase(),mi()}),i("#sheetbtn").addEventListener("click",()=>{let u=document.body.classList.toggle("sheet-open");i("#sheetbtn").setAttribute("aria-expanded",String(u)),Zn()});function sn(u,T){if(f(u))return Zu(u,T);let R=f(x.sel);if(x.sel=u,R&&Ne(),u&&x.region&&Zt[u]!==x.region&&(x.region=null,Ne()),u){let P=fi[u];if(!s.some(k=>P.pl.f[k]&&x.enabled[k])){for(let k of s)P.pl.f[k]&&(x.enabled[k]=!0);mr(),Ne()}Ph(),T&&Ns(P.pos.clone(),Math.min(lt.position.distanceTo(ce.target),11)),mt=performance.now();try{history.replaceState(null,"","#"+u)}catch{}innerWidth<900&&!document.body.classList.contains("sheet-open")&&(document.body.classList.add("sheet-open"),i("#sheetbtn").setAttribute("aria-expanded","true"),Zn())}else try{history.replaceState(null,"",x.region?"#region-"+x.region:location.pathname+location.search)}catch{}mi(),et()}function kh(u,T,R,P){let k=(u+R)/2,F=(T+P)/2,L=Math.max((R-u)*Bt,P-T);Ns(new N(ee(k),Math.max(0,C(k,F)),Pt(F)),Math.min(60,Math.max(6,L*2.3)))}function Ju(u){return u.startsWith("river-")?Rt[u.slice(6)]||[]:[(Pn.find(T=>T[0]===u.slice(6))||[])[3]||[]]}function Zu(u,T){x.sel=u,x.region=null;let R=u.startsWith("river-")?"riv":"mtn";u.startsWith("range-")&&!x.enabled.mtn&&(x.enabled.mtn=!0,mr(),rn.forEach(hr)),Ne();let P=Ju(u).flat();T&&P.length&&kh(Math.min(...P.map(k=>k[0])),Math.min(...P.map(k=>k[1])),Math.max(...P.map(k=>k[0])),Math.max(...P.map(k=>k[1])));try{history.replaceState(null,"","#"+u)}catch{}innerWidth<900&&!document.body.classList.contains("sheet-open")&&(document.body.classList.add("sheet-open"),i("#sheetbtn").setAttribute("aria-expanded","true"),Zn()),mi(),et()}function Nn(u,T){if(x.region=u,x.sel=null,Ne(),u){let R=it[u],P=R.bb;if(T){let k=(P[0]+P[2])/2,F=(P[1]+P[3])/2,L=Math.max((P[2]-P[0])*Bt,P[3]-P[1]);Ns(new N(ee(k),Math.max(0,C(k,F)),Pt(F)),Math.min(60,Math.max(6,L*2.3)))}try{history.replaceState(null,"","#region-"+u)}catch{}innerWidth<900&&!document.body.classList.contains("sheet-open")&&(document.body.classList.add("sheet-open"),i("#sheetbtn").setAttribute("aria-expanded","true"),Zn())}else try{history.replaceState(null,"",location.pathname+location.search)}catch{}mi(),et()}addEventListener("keydown",u=>{u.key==="Escape"&&(x.sel?sn(null):x.region&&Nn(null))}),addEventListener("hashchange",()=>{let u=location.hash.slice(1);(fi[u]||f(u))&&u!==x.sel?sn(u,!0):u.startsWith("region-")&&it[u.slice(7)]&&u.slice(7)!==x.region&&Nn(u.slice(7),!0)}),Ph();let Qn=location.hash.slice(1);fi[Qn]||f(Qn)&&(Rt[Qn.slice(6)]||Pn.some(u=>"range-"+u[0]===Qn))?sn(Qn,!0):Qn.startsWith("region-")&&it[Qn.slice(7)]&&Nn(Qn.slice(7),!0),i("#loader").classList.add("done"),requestAnimationFrame(Ah),window.__map={camera:lt,controls:ce,select:sn,selectRegion:Nn,regionAt:_t,groundAt:Mh,placeRegion:Zt,pins:rn,opt:I,renderer:oe,lineAt:Hs,LINES:Vi,state:x,RV_LINES:Rt}},i=q=>document.querySelector(q),t=q=>String(q).replace(/[&<>"']/g,kt=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[kt]),e=matchMedia("(prefers-reduced-motion: reduce)").matches;Object.assign(ye,{mtn:{name:"Mountains",long:"Mountain peaks and ranges",color:"#495057",era:"Highest peaks with heights; ranges are drawn as brown ridgelines",shape:"peak"},pas:{name:"Passes",long:"Mountain passes and gaps",color:"#c92a2a",era:"Through the Himalaya, the north-west frontier and the Western Ghats",shape:"ring"},riv:{name:"Rivers & tributaries",long:"Rivers, tributaries and distributaries",color:"#1c7ed6",era:"Each river system with its left- and right-bank tributaries and distributaries",shape:"wave"},ntp:{name:"National parks",long:"National parks",color:"#5c940d",era:"A selection of about 80 of India\u2019s 106 national parks",shape:"tree"},tgr:{name:"Tiger reserves",long:"Tiger reserves",color:"#f76707",era:"All 58 tiger reserves under Project Tiger (NTCA list, October 2026)",shape:"sphere"},wet:{name:"Wetlands",long:"Other important wetlands",color:"#0ca678",era:"Salt marshes, mangroves and lagoons; Ramsar sites are a separate layer",shape:"pill"},ram:{name:"Ramsar sites",long:"Ramsar sites",color:"#1971c2",era:"All 103 Wetlands of International Importance in India (as of 15 October 2026)",shape:"drop"},wls:{name:"Wildlife sanctuaries",long:"Wildlife sanctuaries",color:"#8d5b2e",era:"A selection of well-known sanctuaries",shape:"penta"},lak:{name:"Lakes",long:"Lakes",color:"#4dabf7",era:"Natural lakes, lagoons and major reservoirs",shape:"disc"}});let n={mtn:"Mountain peak",pas:"Mountain pass",ntp:"National park",tgr:"Tiger reserve",wet:"Wetland",ram:"Ramsar site",wls:"Wildlife sanctuary",lak:"Lake"},a={mtn:"Mountain",pas:"Pass",ntp:"National park",tgr:"Tiger reserve",wet:"Wetland",ram:"Ramsar site",wls:"Wildlife sanctuary",lak:"Lake"},r=[{id:"his",n:"Ancient History",layers:["har","jai","pal","mes","neo","bud","mjp"]},{id:"geo",n:"Geography",layers:["mtn","pas","riv"]},{id:"env",n:"Environment",layers:["ntp","tgr","wet","ram","wls","lak"]}],s=["mjp","bud","jai","har","neo","mes","pal","tgr","ntp","wls","ram","wet","lak","mtn","pas"],o=["pal","mes","neo","har","mjp","bud","jai","mtn","pas","riv","ntp","tgr","wls","wet","ram","lak"],l=o,h={};for(let q in fh)h[q]={...fh[q],...Ps[q]||{}};for(let q in Ps)h[q]||(h[q]={...Ps[q]});let c=[...yu,...ph],d=q=>q.toLowerCase().replace(/[^a-z]/g,""),m=q=>q[Math.floor(q.length/2)],p=[...vu,...ph.map(q=>[d(q.n),q.n,...m(q.c),"minor"]),["tista","Tista",88.55,26.6,"minor"],["luhit","Luhit",96.2,27.9,"minor"],["tel","Tel",83.3,20.3,"minor"],["wainganga","Wainganga",79.9,21.3,"minor"],["indravati","Indravati",81.5,19.2,"minor"],["bhima","Bhima",75.9,17.7,"minor"],["kolidam","Kolidam",79.4,11.2,"minor"],["mahi","Mahi",73.6,22.9,"minor"],["brahmani","Brahmani",85.3,21.3,"minor"],["penner","Penner",79.2,14.6,"minor"],["palar","Palar",79.3,12.6,"minor"],["banas","Banas",75,25.6,"minor"],["sankh","Sankh",84.3,22.7,"minor"],["helmand","Helmand",64.3,31.5,"minor"],["chindwin","Chindwin",94.9,23.5,"minor"],["irrawaddy","Ayeyarwady",95.8,21,"minor"]],_=new Map;for(let q of[...gu,...Su,...wu]){let kt=_.get(q.id);kt?(Object.assign(kt.f,q.f),kt.p=Math.min(kt.p,q.p)):_.set(q.id,{...q,f:{...q.f}})}let y=[..._.values()],g=new Set(["H I M A L A Y A","Hindu Kush","Karakoram","Vindhya Range","Satpura Range","Aravalli","Western Ghats","Eastern Ghats"]),f=q=>/^(river|range)-/.test(q||""),E=q=>[...q.head||[],...q.left,...q.right,...q.dist,...q.others||[]],A=["Anga","Magadha","Kashi","Kosala","Vajji","Malla","Chedi","Vatsa","Kuru","Panchala","Matsya","Surasena","Assaka","Avanti","Gandhara","Kamboja"],M={brick:'<rect x="1.5" y="4" width="11" height="6.5" rx="1"/>',tetra:'<path d="M7 2.2 13 12H1z"/>',cone:'<path d="M7 1 9.7 13H4.3z"/>',capsule:'<rect x="4" y="1.2" width="6" height="11.6" rx="3"/>',dome:'<path d="M2.6 10.2a4.4 4.4 0 0 1 8.8 0z"/><rect x="1.4" y="10.2" width="11.2" height="2.3" rx=".6"/><rect x="6.2" y="3.4" width="1.6" height="2.4"/>',diamond:'<path d="M7 1.2 12.4 7 7 12.8 1.6 7z"/>',hex:'<path d="M4 2h6l3 5-3 5H4L1 7z"/>',peak:'<path d="M5 3l4.6 9.5H.4zM10 5.6l3.6 6.9H6.4z"/>',ring:'<path fill-rule="evenodd" d="M7 2a5 5 0 1 1 0 10A5 5 0 0 1 7 2zm0 2.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8z"/>',wave:'<path d="M1 5.2c2-2 4-2 6 0s4 2 6 0v3.6c-2 2-4 2-6 0s-4-2-6 0z"/>',tree:'<path d="M7 1l4.6 7H9.2l3 4.5H1.8l3-4.5H2.4z"/>',sphere:'<circle cx="7" cy="7" r="5"/>',pill:'<rect x="1" y="4.5" width="12" height="5" rx="2.5"/>',drop:'<path d="M7 1.5S2.8 6.4 2.8 9a4.2 4.2 0 0 0 8.4 0C11.2 6.4 7 1.5 7 1.5z"/>',penta:'<path d="M7 1.5l5.5 4-2.1 6.5H3.6L1.5 5.5z"/>',disc:'<ellipse cx="7" cy="7" rx="6" ry="3.4"/>'},B=q=>`<svg class="ic" viewBox="0 0 14 14" aria-hidden="true" style="fill:${ye[q].color}">${M[ye[q].shape]}</svg>`,x={enabled:Object.fromEntries(o.map(q=>[q,!0])),sel:null,region:null,hover:null,q:"",sec:null},I={labels:!0,rivers:!0,rnames:!0,borders:!0,states:!0,regions:!0,exag:22},U=q=>String(q).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"").toLowerCase(),w=q=>{let kt=h[q];return kt.rv?`Rigvedic: ${kt.rv}`:kt.anc?`Ancient: ${kt.anc.split(" \xB7 ")[0].split(",")[0].replace(/ \(.*\)$/,"")}`:""},b=i("#loadbar"),D=i("#loadtxt"),Y=0,j=q=>{Y+=q,D.textContent=`Loading terrain \xB7 ${Math.round(Y/1024)} KB`,b.style.width=Math.min(98,Y/6400)+"%"};async function Q(q){let kt=await fetch(q);if(!kt.ok)throw new Error(q+" "+kt.status);let jt=kt.body.getReader(),Z=[];for(;;){let{done:ht,value:bt}=await jt.read();if(ht)break;Z.push(bt),j(bt.length)}return new Blob(Z)}let st=q=>{D.textContent=q,i("#loader").classList.add("fail")},nt=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}})(),dt=q=>(window.createImageBitmap?createImageBitmap(q):Promise.reject(new Error("no ImageBitmap"))).catch(()=>new Promise((kt,jt)=>{let Z=new Image;Z.onload=()=>kt(Z),Z.onerror=jt,Z.src=URL.createObjectURL(q)})),$=window.__EMBED,vt="8";nt?Promise.all([$?Promise.resolve($.geo):Q("geo.json?v="+vt).then(q=>q.text()).then(JSON.parse),$?dt(new Blob([Uint8Array.from(atob($.relief),q=>q.charCodeAt(0))],{type:"image/jpeg"})):Q("relief.jpg?v="+vt).then(dt),document.fonts?Promise.race([document.fonts.load('30px "Rozha One"'),new Promise(q=>setTimeout(q,2500))]).catch(()=>null):null]).then(([q,kt])=>St(q,kt)).catch(q=>{st("Could not start the map. Please reload the page."),console.error(q)}):st("This browser cannot show the 3D map (WebGL 2 is switched off or not supported). Please open it in an up-to-date Chrome or Safari.")}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
