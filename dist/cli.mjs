#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var va=Object.create;var Si=Object.defineProperty;var Sa=Object.getOwnPropertyDescriptor;var ka=Object.getOwnPropertyNames;var Ea=Object.getPrototypeOf,Aa=Object.prototype.hasOwnProperty;var Ue=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Me=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var _a=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of ka(t))!Aa.call(e,i)&&i!==r&&Si(e,i,{get:()=>t[i],enumerable:!(n=Sa(t,i))||n.enumerable});return e};var Jr=(e,t,r)=>(r=e!=null?va(Ea(e)):{},_a(t||!e||!e.__esModule?Si(r,"default",{value:e,enumerable:!0}):r,e));var En=Me((xu,is)=>{"use strict";var Ec=Ue("util"),ns=Ue("stream"),Ze=is.exports=function(){ns.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};Ec.inherits(Ze,ns);Ze.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};Ze.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};Ze.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};Ze.prototype.destroySoon=Ze.prototype.end;Ze.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};Ze.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};Ze.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};Ze.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};Ze.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var _n=Me(An=>{"use strict";var yt=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];An.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,o=(t-i)/8;for(let a=0;a<yt.length;a++){let c=yt[a],l=s*c.x.length,f=o*c.y.length;for(let d=0;d<c.x.length&&c.x[d]<n;d++)l++;for(let d=0;d<c.y.length&&c.y[d]<i;d++)f++;l>0&&f>0&&r.push({width:l,height:f,index:a})}return r};An.getInterlaceIterator=function(e){return function(t,r,n){let i=t%yt[n].x.length,s=(t-i)/yt[n].x.length*8+yt[n].x[i],o=r%yt[n].y.length,a=(r-o)/yt[n].y.length*8+yt[n].y[o];return s*4+a*e*4}}});var Cn=Me((wu,ss)=>{"use strict";ss.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),o=Math.abs(i-r),a=Math.abs(i-n);return s<=o&&s<=a?t:o<=a?r:n}});var Tn=Me((vu,as)=>{"use strict";var Ac=_n(),_c=Cn();function os(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var Ot=as.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,o=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let a=Ac.getImagePasses(r,n);for(let c=0;c<a.length;c++)this._images.push({byteWidth:os(a[c].width,s,o),height:a[c].height,lineIndex:0})}else this._images.push({byteWidth:os(r,s,o),height:n,lineIndex:0});o===8?this._xComparison=s:o===16?this._xComparison=s*2:this._xComparison=1};Ot.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};Ot.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let o=e[1+s],a=s>i?t[s-n]:0;t[s]=o+a}};Ot.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],o=n?n[i]:0;t[i]=s+o}};Ot.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],c=s?s[o]:0,l=o>i?t[o-n]:0,f=Math.floor((l+c)/2);t[o]=a+f}};Ot.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],c=s?s[o]:0,l=o>i?t[o-n]:0,f=o>i&&s?s[o-n]:0,d=_c(l,c,f);t[o]=a+d}};Ot.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var fs=Me((Su,ls)=>{"use strict";var Cc=Ue("util"),cs=En(),Tc=Tn(),Mc=ls.exports=function(e){cs.call(this);let t=[],r=this;this._filter=new Tc(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};Cc.inherits(Mc,cs)});var Bt=Me((ku,us)=>{"use strict";us.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var Ln=Me((Eu,ds)=>{"use strict";var Mn=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;Mn[e]=t}})();var In=ds.exports=function(){this._crc=-1};In.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=Mn[(this._crc^e[t])&255]^this._crc>>>8;return!0};In.prototype.crc32=function(){return this._crc^-1};In.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=Mn[(t^e[r])&255]^t>>>8;return t^-1}});var Pn=Me((Au,hs)=>{"use strict";var De=Bt(),Ic=Ln(),Ne=hs.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[De.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[De.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[De.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[De.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[De.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[De.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Ne.prototype.start=function(){this.read(De.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Ne.prototype._parseSignature=function(e){let t=De.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Ne.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==De.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new Ic,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Ne.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Ne.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Ne.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Ne.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Ne.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],o=e[11],a=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in De.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(o!==0){this.error(new Error("Unsupported filter method"));return}if(a!==0&&a!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let c=De.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!a,palette:!!(i&De.COLORTYPE_PALETTE),color:!!(i&De.COLORTYPE_COLOR),alpha:!!(i&De.COLORTYPE_ALPHA),bpp:c,colorType:i}),this._handleChunkEnd()};Ne.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Ne.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Ne.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Ne.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===De.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===De.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===De.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Ne.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Ne.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/De.GAMMA_DIVISION),this._handleChunkEnd()};Ne.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Ne.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===De.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Ne.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Ne.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var On=Me(gs=>{"use strict";var ps=_n(),Lc=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],Pc=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function Oc(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let o,a,c,l,f,d,u,p;switch(t){default:throw new Error("unrecognised depth");case 16:u=e[n],n++,r.push((s<<8)+u);break;case 4:u=s&15,p=s>>4,r.push(p,u);break;case 2:f=s&3,d=s>>2&3,u=s>>4&3,p=s>>6&3,r.push(p,u,d,f);break;case 1:o=s&1,a=s>>1&1,c=s>>2&1,l=s>>3&1,f=s>>4&1,d=s>>5&1,u=s>>6&1,p=s>>7&1,r.push(p,u,d,f,l,c,a,o);break}}return{get:function(s){for(;r.length<s;)i();let o=r.slice(0,s);return r=r.slice(s),o},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function Bc(e,t,r,n,i,s){let o=e.width,a=e.height,c=e.index;for(let l=0;l<a;l++)for(let f=0;f<o;f++){let d=r(f,l,c);Lc[n](t,i,d,s),s+=n}return s}function Dc(e,t,r,n,i,s){let o=e.width,a=e.height,c=e.index;for(let l=0;l<a;l++){for(let f=0;f<o;f++){let d=i.get(n),u=r(f,l,c);Pc[n](t,d,u,s)}i.resetAfterLine()}}gs.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,o=t.interlace,a;i!==8&&(a=Oc(e,i));let c;i<=8?c=Buffer.alloc(r*n*4):c=new Uint16Array(r*n*4);let l=Math.pow(2,i)-1,f=0,d,u;if(o)d=ps.getImagePasses(r,n),u=ps.getInterlaceIterator(r,n);else{let p=0;u=function(){let h=p;return p+=4,h},d=[{width:r,height:n}]}for(let p=0;p<d.length;p++)i===8?f=Bc(d[p],c,u,s,e,f):Dc(d[p],c,u,s,a,l);if(i===8){if(f!==e.length)throw new Error("extra data found")}else a.end();return c}});var Bn=Me((Cu,ms)=>{"use strict";function Nc(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let c=i[e[s]];if(!c)throw new Error("index "+e[s]+" not in palette");for(let l=0;l<4;l++)t[s+l]=c[l];s+=4}}function Fc(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let c=!1;if(i.length===1?i[0]===e[s]&&(c=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(c=!0),c)for(let l=0;l<4;l++)t[s+l]=0;s+=4}}function Rc(e,t,r,n,i){let s=255,o=Math.pow(2,i)-1,a=0;for(let c=0;c<n;c++)for(let l=0;l<r;l++){for(let f=0;f<4;f++)t[a+f]=Math.floor(e[a+f]*s/o+.5);a+=4}}ms.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,o=t.colorType,a=t.transColor,c=t.palette,l=e;return o===3?Nc(e,l,i,s,c):(a&&Fc(e,l,i,s,a),n!==8&&!r&&(n===16&&(l=Buffer.alloc(i*s*4)),Rc(e,l,i,s,n))),l}});var bs=Me((Tu,xs)=>{"use strict";var Uc=Ue("util"),Dn=Ue("zlib"),ys=En(),jc=fs(),$c=Pn(),Gc=On(),zc=Bn(),it=xs.exports=function(e){ys.call(this),this._parser=new $c(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};Uc.inherits(it,ys);it.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};it.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=Dn.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,Dn.Z_MIN_CHUNK);this._inflate=Dn.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(a){i&&s(a)}),this._filter.on("complete",this._complete.bind(this));let o=this._filter.write.bind(this._filter);this._inflate.on("data",function(a){i&&(a.length>i&&(a=a.slice(0,i)),i-=a.length,o(a))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};it.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new jc(this._bitmapInfo)};it.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};it.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};it.prototype._simpleTransparency=function(){this._metaData.alpha=!0};it.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};it.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};it.prototype._complete=function(e){if(this.errord)return;let t;try{let r=Gc.dataToBitMap(e,this._bitmapInfo);t=zc(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var vs=Me((Mu,ws)=>{"use strict";var Ke=Bt();ws.exports=function(e,t,r,n){let i=[Ke.COLORTYPE_COLOR_ALPHA,Ke.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let h=(function(){let m=new ArrayBuffer(2);return new DataView(m).setInt16(0,256,!0),new Int16Array(m)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&h)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),o=255,a=Ke.COLORTYPE_TO_BPP_MAP[n.inputColorType];a===4&&!n.inputHasAlpha&&(a=3);let c=Ke.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(o=65535,c*=2);let l=Buffer.alloc(t*r*c),f=0,d=0,u=n.bgColor||{};u.red===void 0&&(u.red=o),u.green===void 0&&(u.green=o),u.blue===void 0&&(u.blue=o);function p(){let h,m,y,w=o;switch(n.inputColorType){case Ke.COLORTYPE_COLOR_ALPHA:w=s[f+3],h=s[f],m=s[f+1],y=s[f+2];break;case Ke.COLORTYPE_COLOR:h=s[f],m=s[f+1],y=s[f+2];break;case Ke.COLORTYPE_ALPHA:w=s[f+1],h=s[f],m=h,y=h;break;case Ke.COLORTYPE_GRAYSCALE:h=s[f],m=h,y=h;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(w/=o,h=Math.min(Math.max(Math.round((1-w)*u.red+w*h),0),o),m=Math.min(Math.max(Math.round((1-w)*u.green+w*m),0),o),y=Math.min(Math.max(Math.round((1-w)*u.blue+w*y),0),o))),{red:h,green:m,blue:y,alpha:w}}for(let h=0;h<r;h++)for(let m=0;m<t;m++){let y=p(s,f);switch(n.colorType){case Ke.COLORTYPE_COLOR_ALPHA:case Ke.COLORTYPE_COLOR:n.bitDepth===8?(l[d]=y.red,l[d+1]=y.green,l[d+2]=y.blue,i&&(l[d+3]=y.alpha)):(l.writeUInt16BE(y.red,d),l.writeUInt16BE(y.green,d+2),l.writeUInt16BE(y.blue,d+4),i&&l.writeUInt16BE(y.alpha,d+6));break;case Ke.COLORTYPE_ALPHA:case Ke.COLORTYPE_GRAYSCALE:{let w=(y.red+y.green+y.blue)/3;n.bitDepth===8?(l[d]=w,i&&(l[d+1]=y.alpha)):(l.writeUInt16BE(w,d),i&&l.writeUInt16BE(y.alpha,d+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}f+=a,d+=c}return l}});var Es=Me((Iu,ks)=>{"use strict";var Ss=Cn();function Hc(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function Yc(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function qc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,c=e[t+o]-a;n[i+o]=c}}function Wc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=e[t+s]-o;i+=Math.abs(a)}return i}function Kc(e,t,r,n,i){for(let s=0;s<r;s++){let o=t>0?e[t+s-r]:0,a=e[t+s]-o;n[i+s]=a}}function Vc(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let o=t>0?e[s-r]:0,a=e[s]-o;n+=Math.abs(a)}return n}function Xc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,c=t>0?e[t+o-r]:0,l=e[t+o]-(a+c>>1);n[i+o]=l}}function Jc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,c=e[t+s]-(o+a>>1);i+=Math.abs(c)}return i}function Zc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,c=t>0?e[t+o-r]:0,l=t>0&&o>=s?e[t+o-(r+s)]:0,f=e[t+o]-Ss(a,c,l);n[i+o]=f}}function Qc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,c=t>0&&s>=n?e[t+s-(r+n)]:0,l=e[t+s]-Ss(o,a,c);i+=Math.abs(l)}return i}var el={0:Hc,1:qc,2:Kc,3:Xc,4:Zc},tl={0:Yc,1:Wc,2:Vc,3:Jc,4:Qc};ks.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let o=t*i,a=0,c=0,l=Buffer.alloc((o+1)*r),f=s[0];for(let d=0;d<r;d++){if(s.length>1){let u=1/0;for(let p=0;p<s.length;p++){let h=tl[s[p]](e,c,o,i);h<u&&(f=s[p],u=h)}}l[a]=f,a++,el[f](e,c,o,l,a,i),a+=o,c+=o}return l}});var Nn=Me((Lu,As)=>{"use strict";var $e=Bt(),rl=Ln(),nl=vs(),il=Es(),sl=Ue("zlib"),xt=As.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||sl.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:$e.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:$e.COLORTYPE_COLOR_ALPHA,[$e.COLORTYPE_GRAYSCALE,$e.COLORTYPE_COLOR,$e.COLORTYPE_COLOR_ALPHA,$e.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([$e.COLORTYPE_GRAYSCALE,$e.COLORTYPE_COLOR,$e.COLORTYPE_COLOR_ALPHA,$e.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};xt.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};xt.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};xt.prototype.filterData=function(e,t,r){let n=nl(e,t,r,this._options),i=$e.COLORTYPE_TO_BPP_MAP[this._options.colorType];return il(n,t,r,this._options,i)};xt.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(rl.crc32(n.slice(4,n.length-4)),n.length-4),n};xt.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*$e.GAMMA_DIVISION),0),this._packChunk($e.TYPE_gAMA,t)};xt.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk($e.TYPE_IHDR,r)};xt.prototype.packIDAT=function(e){return this._packChunk($e.TYPE_IDAT,e)};xt.prototype.packIEND=function(){return this._packChunk($e.TYPE_IEND,null)}});var Ms=Me((Pu,Ts)=>{"use strict";var ol=Ue("util"),_s=Ue("stream"),al=Bt(),cl=Nn(),Cs=Ts.exports=function(e){_s.call(this);let t=e||{};this._packer=new cl(t),this._deflate=this._packer.createDeflate(),this.readable=!0};ol.inherits(Cs,_s);Cs.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(al.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var Ds=Me((er,Bs)=>{"use strict";var Is=Ue("assert").ok,Dt=Ue("zlib"),ll=Ue("util"),Ls=Ue("buffer").kMaxLength;function At(e){if(!(this instanceof At))return new At(e);e&&e.chunkSize<Dt.Z_MIN_CHUNK&&(e.chunkSize=Dt.Z_MIN_CHUNK),Dt.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function fl(e){return new At(e)}function Ps(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}At.prototype._processChunk=function(e,t,r){if(typeof r=="function")return Dt.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,o=this._maxLength,a=0,c=[],l=0,f;this.on("error",function(h){f=h});function d(h,m){if(n._hadError)return;let y=s-m;if(Is(y>=0,"have should not go down"),y>0){let w=n._buffer.slice(n._offset,n._offset+y);if(n._offset+=y,w.length>o&&(w=w.slice(0,o)),c.push(w),l+=w.length,o-=w.length,o===0)return!1}return(m===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),m===0?(a+=i-h,i=h,!0):!1}Is(this._handle,"zlib binding closed");let u;do u=this._handle.writeSync(t,e,a,i,this._buffer,this._offset,s),u=u||this._writeState;while(!this._hadError&&d(u[0],u[1]));if(this._hadError)throw f;if(l>=Ls)throw Ps(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+Ls.toString(16)+" bytes");let p=Buffer.concat(c,l);return Ps(this),p};ll.inherits(At,Dt.Inflate);function ul(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=Dt.Z_FINISH),e._processChunk(t,r)}function Os(e,t){return ul(new At(t),e)}Bs.exports=er=Os;er.Inflate=At;er.createInflate=fl;er.inflateSync=Os});var Fn=Me((Ou,Fs)=>{"use strict";var Ns=Fs.exports=function(e){this._buffer=e,this._reads=[]};Ns.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};Ns.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var Us=Me(Rs=>{"use strict";var dl=Fn(),hl=Tn();Rs.process=function(e,t){let r=[],n=new dl(e);return new hl(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var zs=Me((Du,Gs)=>{"use strict";var js=!0,$s=Ue("zlib"),pl=Ds();$s.deflateSync||(js=!1);var gl=Fn(),ml=Us(),yl=Pn(),xl=On(),bl=Bn();Gs.exports=function(e,t){if(!js)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(C){r=C}let i;function s(C){i=C}function o(C){i.transColor=C}function a(C){i.palette=C}function c(){i.alpha=!0}let l;function f(C){l=C}let d=[];function u(C){d.push(C)}let p=new gl(e);if(new yl(t,{read:p.read.bind(p),error:n,metadata:s,gamma:f,palette:a,transColor:o,inflateData:u,simpleTransparency:c}).start(),p.process(),r)throw r;let m=Buffer.concat(d);d.length=0;let y;if(i.interlace)y=$s.inflateSync(m);else{let v=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;y=pl(m,{chunkSize:v,maxLength:v})}if(m=null,!y||!y.length)throw new Error("bad png - invalid inflate data response");let w=ml.process(y,i);m=null;let x=xl.dataToBitMap(w,i);w=null;let b=bl(x,i,t.skipRescale);return i.data=b,i.gamma=l||0,i}});var Ws=Me((Nu,qs)=>{"use strict";var Hs=!0,Ys=Ue("zlib");Ys.deflateSync||(Hs=!1);var wl=Bt(),vl=Nn();qs.exports=function(e,t){if(!Hs)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new vl(r),i=[];i.push(Buffer.from(wl.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),o=Ys.deflateSync(s,n.getDeflateOptions());if(s=null,!o||!o.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(o)),i.push(n.packIEND()),Buffer.concat(i)}});var Ks=Me(Rn=>{"use strict";var Sl=zs(),kl=Ws();Rn.read=function(e,t){return Sl(e,t||{})};Rn.write=function(e,t){return kl(e,t)}});var Js=Me(Xs=>{"use strict";var El=Ue("util"),Vs=Ue("stream"),Al=bs(),_l=Ms(),Cl=Ks(),Ge=Xs.PNG=function(e){Vs.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new Al(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new _l(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};El.inherits(Ge,Vs);Ge.sync=Cl;Ge.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Ge.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Ge.prototype.write=function(e){return this._parser.write(e),!0};Ge.prototype.end=function(e){this._parser.end(e)};Ge.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Ge.prototype._gamma=function(e){this.gamma=e};Ge.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Ge.bitblt=function(e,t,r,n,i,s,o,a){if(r|=0,n|=0,i|=0,s|=0,o|=0,a|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(o>t.width||a>t.height||o+i>t.width||a+s>t.height)throw new Error("bitblt writing outside image");for(let c=0;c<s;c++)e.data.copy(t.data,(a+c)*t.width+o<<2,(n+c)*e.width+r<<2,(n+c)*e.width+r+i<<2)};Ge.prototype.bitblt=function(e,t,r,n,i,s,o){return Ge.bitblt(this,e,t,r,n,i,s,o),this};Ge.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};Ge.prototype.adjustGamma=function(){Ge.adjustGamma(this)}});var eo=Me((Uu,Cr)=>{var Qs=Qs||function(e){return Buffer.from(e).toString("base64")};function Tl(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),o=new Array(64),a=new Array(64),c,l,f,d,u=new Array(65535),p=new Array(65535),h=new Array(64),m=new Array(64),y=[],w=0,x=7,b=new Array(64),C=new Array(64),v=new Array(64),A=new Array(256),E=new Array(2048),_,I=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],L=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],D=[0,1,2,3,4,5,6,7,8,9,10,11],q=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],B=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],P=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],O=[0,1,2,3,4,5,6,7,8,9,10,11],G=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],j=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function N(g){for(var k=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],Y=0;Y<64;Y++){var U=n((k[Y]*g+50)/100);U<1?U=1:U>255&&(U=255),i[I[Y]]=U}for(var M=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],$=0;$<64;$++){var W=n((M[$]*g+50)/100);W<1?W=1:W>255&&(W=255),s[I[$]]=W}for(var Z=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],ee=0,ge=0;ge<8;ge++)for(var F=0;F<8;F++)o[ee]=1/(i[I[ee]]*Z[ge]*Z[F]*8),a[ee]=1/(s[I[ee]]*Z[ge]*Z[F]*8),ee++}function z(g,k){for(var Y=0,U=0,M=new Array,$=1;$<=16;$++){for(var W=1;W<=g[$];W++)M[k[U]]=[],M[k[U]][0]=Y,M[k[U]][1]=$,U++,Y++;Y*=2}return M}function ce(){c=z(L,D),l=z(P,O),f=z(q,B),d=z(G,j)}function K(){for(var g=1,k=2,Y=1;Y<=15;Y++){for(var U=g;U<k;U++)p[32767+U]=Y,u[32767+U]=[],u[32767+U][1]=Y,u[32767+U][0]=U;for(var M=-(k-1);M<=-g;M++)p[32767+M]=Y,u[32767+M]=[],u[32767+M][1]=Y,u[32767+M][0]=k-1+M;g<<=1,k<<=1}}function J(){for(var g=0;g<256;g++)E[g]=19595*g,E[g+256>>0]=38470*g,E[g+512>>0]=7471*g+32768,E[g+768>>0]=-11059*g,E[g+1024>>0]=-21709*g,E[g+1280>>0]=32768*g+8421375,E[g+1536>>0]=-27439*g,E[g+1792>>0]=-5329*g}function T(g){for(var k=g[0],Y=g[1]-1;Y>=0;)k&1<<Y&&(w|=1<<x),Y--,x--,x<0&&(w==255?(S(255),S(0)):S(w),x=7,w=0)}function S(g){y.push(g)}function R(g){S(g>>8&255),S(g&255)}function ne(g,k){var Y,U,M,$,W,Z,ee,ge,F=0,Q,fe=8,de=64;for(Q=0;Q<fe;++Q){Y=g[F],U=g[F+1],M=g[F+2],$=g[F+3],W=g[F+4],Z=g[F+5],ee=g[F+6],ge=g[F+7];var ue=Y+ge,ye=Y-ge,ve=U+ee,ae=U-ee,oe=M+Z,Se=M-Z,be=$+W,Te=$-W,ze=ue+be,Ve=ue-be,et=ve+oe,Ct=ve-oe;g[F]=ze+et,g[F+4]=ze-et;var Ut=(Ct+Ve)*.707106781;g[F+2]=Ve+Ut,g[F+6]=Ve-Ut,ze=Te+Se,et=Se+ae,Ct=ae+ye;var jt=(ze-Ct)*.382683433,hr=.5411961*ze+jt,$t=1.306562965*Ct+jt,Gt=et*.707106781,zt=ye+Gt,Ht=ye-Gt;g[F+5]=Ht+hr,g[F+3]=Ht-hr,g[F+1]=zt+$t,g[F+7]=zt-$t,F+=8}for(F=0,Q=0;Q<fe;++Q){Y=g[F],U=g[F+8],M=g[F+16],$=g[F+24],W=g[F+32],Z=g[F+40],ee=g[F+48],ge=g[F+56];var li=Y+ge,Vr=Y-ge,fi=U+ee,ui=U-ee,di=M+Z,hi=M-Z,pi=$+W,wa=$-W,Yt=li+pi,Xr=li-pi,pr=fi+di,gr=fi-di;g[F]=Yt+pr,g[F+32]=Yt-pr;var gi=(gr+Xr)*.707106781;g[F+16]=Xr+gi,g[F+48]=Xr-gi,Yt=wa+hi,pr=hi+ui,gr=ui+Vr;var mi=(Yt-gr)*.382683433,yi=.5411961*Yt+mi,xi=1.306562965*gr+mi,bi=pr*.707106781,wi=Vr+bi,vi=Vr-bi;g[F+40]=vi+yi,g[F+24]=vi-yi,g[F+8]=wi+xi,g[F+56]=wi-xi,F++}var mr;for(Q=0;Q<de;++Q)mr=g[Q]*k[Q],h[Q]=mr>0?mr+.5|0:mr-.5|0;return h}function le(){R(65504),R(16),S(74),S(70),S(73),S(70),S(0),S(1),S(1),S(0),R(1),R(1),S(0),S(0)}function te(g){if(g){R(65505),g[0]===69&&g[1]===120&&g[2]===105&&g[3]===102?R(g.length+2):(R(g.length+5+2),S(69),S(120),S(105),S(102),S(0));for(var k=0;k<g.length;k++)S(g[k])}}function ie(g,k){R(65472),R(17),S(8),R(k),R(g),S(3),S(1),S(17),S(0),S(2),S(17),S(1),S(3),S(17),S(1)}function re(){R(65499),R(132),S(0);for(var g=0;g<64;g++)S(i[g]);S(1);for(var k=0;k<64;k++)S(s[k])}function V(){R(65476),R(418),S(0);for(var g=0;g<16;g++)S(L[g+1]);for(var k=0;k<=11;k++)S(D[k]);S(16);for(var Y=0;Y<16;Y++)S(q[Y+1]);for(var U=0;U<=161;U++)S(B[U]);S(1);for(var M=0;M<16;M++)S(P[M+1]);for(var $=0;$<=11;$++)S(O[$]);S(17);for(var W=0;W<16;W++)S(G[W+1]);for(var Z=0;Z<=161;Z++)S(j[Z])}function H(g){typeof g>"u"||g.constructor!==Array||g.forEach(k=>{if(typeof k=="string"){R(65534);var Y=k.length;R(Y+2);var U;for(U=0;U<Y;U++)S(k.charCodeAt(U))}})}function he(){R(65498),R(12),S(3),S(1),S(0),S(2),S(17),S(3),S(17),S(0),S(63),S(0)}function X(g,k,Y,U,M){for(var $=M[0],W=M[240],Z,ee=16,ge=63,F=64,Q=ne(g,k),fe=0;fe<F;++fe)m[I[fe]]=Q[fe];var de=m[0]-Y;Y=m[0],de==0?T(U[0]):(Z=32767+de,T(U[p[Z]]),T(u[Z]));for(var ue=63;ue>0&&m[ue]==0;ue--);if(ue==0)return T($),Y;for(var ye=1,ve;ye<=ue;){for(var ae=ye;m[ye]==0&&ye<=ue;++ye);var oe=ye-ae;if(oe>=ee){ve=oe>>4;for(var Se=1;Se<=ve;++Se)T(W);oe=oe&15}Z=32767+m[ye],T(M[(oe<<4)+p[Z]]),T(u[Z]),ye++}return ue!=ge&&T($),Y}function pe(){for(var g=String.fromCharCode,k=0;k<256;k++)A[k]=g(k)}this.encode=function(g,k){var Y=new Date().getTime();k&&_e(k),y=new Array,w=0,x=7,R(65496),le(),H(g.comments),te(g.exifBuffer),re(),ie(g.width,g.height),V(),he();var U=0,M=0,$=0;w=0,x=7,this.encode.displayName="_encode_";for(var W=g.data,Z=g.width,ee=g.height,ge=Z*4,F=Z*3,Q,fe=0,de,ue,ye,ve,ae,oe,Se,be;fe<ee;){for(Q=0;Q<ge;){for(ve=ge*fe+Q,ae=ve,oe=-1,Se=0,be=0;be<64;be++)Se=be>>3,oe=(be&7)*4,ae=ve+Se*ge+oe,fe+Se>=ee&&(ae-=ge*(fe+1+Se-ee)),Q+oe>=ge&&(ae-=Q+oe-ge+4),de=W[ae++],ue=W[ae++],ye=W[ae++],b[be]=(E[de]+E[ue+256>>0]+E[ye+512>>0]>>16)-128,C[be]=(E[de+768>>0]+E[ue+1024>>0]+E[ye+1280>>0]>>16)-128,v[be]=(E[de+1280>>0]+E[ue+1536>>0]+E[ye+1792>>0]>>16)-128;U=X(b,o,U,c,f),M=X(C,a,M,l,d),$=X(v,a,$,l,d),Q+=32}fe+=8}if(x>=0){var Te=[];Te[1]=x+1,Te[0]=(1<<x+1)-1,T(Te)}if(R(65497),typeof Cr>"u")return new Uint8Array(y);return Buffer.from(y);var ze,Ve};function _e(g){if(g<=0&&(g=1),g>100&&(g=100),_!=g){var k=0;g<50?k=Math.floor(5e3/g):k=Math.floor(200-g*2),N(k),_=g}}function Pe(){var g=new Date().getTime();e||(e=50),pe(),ce(),K(),J(),_e(e);var k=new Date().getTime()-g}Pe()}typeof Cr<"u"?Cr.exports=Zs:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=Zs);function Zs(e,t){typeof t>"u"&&(t=50);var r=new Tl(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var ro=Me((ju,jn)=>{var Un=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,o=1567,a=3784,c=5793,l=2896;function f(){}function d(x,b){for(var C=0,v=[],A,E,_=16;_>0&&!x[_-1];)_--;v.push({children:[],index:0});var I=v[0],L;for(A=0;A<_;A++){for(E=0;E<x[A];E++){for(I=v.pop(),I.children[I.index]=b[C];I.index>0;){if(v.length===0)throw new Error("Could not recreate Huffman Table");I=v.pop()}for(I.index++,v.push(I);v.length<=A;)v.push(L={children:[],index:0}),I.children[I.index]=L.children,I=L;C++}A+1<_&&(v.push(L={children:[],index:0}),I.children[I.index]=L.children,I=L)}return v[0].children}function u(x,b,C,v,A,E,_,I,L,D){var q=C.precision,B=C.samplesPerLine,P=C.scanLines,O=C.mcusPerLine,G=C.progressive,j=C.maxH,N=C.maxV,z=b,ce=0,K=0;function J(){if(K>0)return K--,ce>>K&1;if(ce=x[b++],ce==255){var F=x[b++];if(F)throw new Error("unexpected marker: "+(ce<<8|F).toString(16))}return K=7,ce>>>7}function T(F){for(var Q=F,fe;(fe=J())!==null;){if(Q=Q[fe],typeof Q=="number")return Q;if(typeof Q!="object")throw new Error("invalid huffman sequence")}return null}function S(F){for(var Q=0;F>0;){var fe=J();if(fe===null)return;Q=Q<<1|fe,F--}return Q}function R(F){var Q=S(F);return Q>=1<<F-1?Q:Q+(-1<<F)+1}function ne(F,Q){var fe=T(F.huffmanTableDC),de=fe===0?0:R(fe);Q[0]=F.pred+=de;for(var ue=1;ue<64;){var ye=T(F.huffmanTableAC),ve=ye&15,ae=ye>>4;if(ve===0){if(ae<15)break;ue+=16;continue}ue+=ae;var oe=t[ue];Q[oe]=R(ve),ue++}}function le(F,Q){var fe=T(F.huffmanTableDC),de=fe===0?0:R(fe)<<L;Q[0]=F.pred+=de}function te(F,Q){Q[0]|=J()<<L}var ie=0;function re(F,Q){if(ie>0){ie--;return}for(var fe=E,de=_;fe<=de;){var ue=T(F.huffmanTableAC),ye=ue&15,ve=ue>>4;if(ye===0){if(ve<15){ie=S(ve)+(1<<ve)-1;break}fe+=16;continue}fe+=ve;var ae=t[fe];Q[ae]=R(ye)*(1<<L),fe++}}var V=0,H;function he(F,Q){for(var fe=E,de=_,ue=0;fe<=de;){var ye=t[fe],ve=Q[ye]<0?-1:1;switch(V){case 0:var ae=T(F.huffmanTableAC),oe=ae&15,ue=ae>>4;if(oe===0)ue<15?(ie=S(ue)+(1<<ue),V=4):(ue=16,V=1);else{if(oe!==1)throw new Error("invalid ACn encoding");H=R(oe),V=ue?2:3}continue;case 1:case 2:Q[ye]?Q[ye]+=(J()<<L)*ve:(ue--,ue===0&&(V=V==2?3:0));break;case 3:Q[ye]?Q[ye]+=(J()<<L)*ve:(Q[ye]=H<<L,V=0);break;case 4:Q[ye]&&(Q[ye]+=(J()<<L)*ve);break}fe++}V===4&&(ie--,ie===0&&(V=0))}function X(F,Q,fe,de,ue){var ye=fe/O|0,ve=fe%O,ae=ye*F.v+de,oe=ve*F.h+ue;F.blocks[ae]===void 0&&D.tolerantDecoding||Q(F,F.blocks[ae][oe])}function pe(F,Q,fe){var de=fe/F.blocksPerLine|0,ue=fe%F.blocksPerLine;F.blocks[de]===void 0&&D.tolerantDecoding||Q(F,F.blocks[de][ue])}var _e=v.length,Pe,g,k,Y,U,M;G?E===0?M=I===0?le:te:M=I===0?re:he:M=ne;var $=0,W,Z;_e==1?Z=v[0].blocksPerLine*v[0].blocksPerColumn:Z=O*C.mcusPerColumn,A||(A=Z);for(var ee,ge;$<Z;){for(g=0;g<_e;g++)v[g].pred=0;if(ie=0,_e==1)for(Pe=v[0],U=0;U<A;U++)pe(Pe,M,$),$++;else for(U=0;U<A;U++){for(g=0;g<_e;g++)for(Pe=v[g],ee=Pe.h,ge=Pe.v,k=0;k<ge;k++)for(Y=0;Y<ee;Y++)X(Pe,M,$,k,Y);if($++,$===Z)break}if($===Z)do{if(x[b]===255&&x[b+1]!==0)break;b+=1}while(b<x.length-2);if(K=0,W=x[b]<<8|x[b+1],W<65280)throw new Error("marker was not found");if(W>=65488&&W<=65495)b+=2;else break}return b-z}function p(x,b){var C=[],v=b.blocksPerLine,A=b.blocksPerColumn,E=v<<3,_=new Int32Array(64),I=new Uint8Array(64);function L(z,ce,K){var J=b.quantizationTable,T,S,R,ne,le,te,ie,re,V,H=K,he;for(he=0;he<64;he++)H[he]=z[he]*J[he];for(he=0;he<8;++he){var X=8*he;if(H[1+X]==0&&H[2+X]==0&&H[3+X]==0&&H[4+X]==0&&H[5+X]==0&&H[6+X]==0&&H[7+X]==0){V=c*H[0+X]+512>>10,H[0+X]=V,H[1+X]=V,H[2+X]=V,H[3+X]=V,H[4+X]=V,H[5+X]=V,H[6+X]=V,H[7+X]=V;continue}T=c*H[0+X]+128>>8,S=c*H[4+X]+128>>8,R=H[2+X],ne=H[6+X],le=l*(H[1+X]-H[7+X])+128>>8,re=l*(H[1+X]+H[7+X])+128>>8,te=H[3+X]<<4,ie=H[5+X]<<4,V=T-S+1>>1,T=T+S+1>>1,S=V,V=R*a+ne*o+128>>8,R=R*o-ne*a+128>>8,ne=V,V=le-ie+1>>1,le=le+ie+1>>1,ie=V,V=re+te+1>>1,te=re-te+1>>1,re=V,V=T-ne+1>>1,T=T+ne+1>>1,ne=V,V=S-R+1>>1,S=S+R+1>>1,R=V,V=le*s+re*i+2048>>12,le=le*i-re*s+2048>>12,re=V,V=te*n+ie*r+2048>>12,te=te*r-ie*n+2048>>12,ie=V,H[0+X]=T+re,H[7+X]=T-re,H[1+X]=S+ie,H[6+X]=S-ie,H[2+X]=R+te,H[5+X]=R-te,H[3+X]=ne+le,H[4+X]=ne-le}for(he=0;he<8;++he){var pe=he;if(H[8+pe]==0&&H[16+pe]==0&&H[24+pe]==0&&H[32+pe]==0&&H[40+pe]==0&&H[48+pe]==0&&H[56+pe]==0){V=c*K[he+0]+8192>>14,H[0+pe]=V,H[8+pe]=V,H[16+pe]=V,H[24+pe]=V,H[32+pe]=V,H[40+pe]=V,H[48+pe]=V,H[56+pe]=V;continue}T=c*H[0+pe]+2048>>12,S=c*H[32+pe]+2048>>12,R=H[16+pe],ne=H[48+pe],le=l*(H[8+pe]-H[56+pe])+2048>>12,re=l*(H[8+pe]+H[56+pe])+2048>>12,te=H[24+pe],ie=H[40+pe],V=T-S+1>>1,T=T+S+1>>1,S=V,V=R*a+ne*o+2048>>12,R=R*o-ne*a+2048>>12,ne=V,V=le-ie+1>>1,le=le+ie+1>>1,ie=V,V=re+te+1>>1,te=re-te+1>>1,re=V,V=T-ne+1>>1,T=T+ne+1>>1,ne=V,V=S-R+1>>1,S=S+R+1>>1,R=V,V=le*s+re*i+2048>>12,le=le*i-re*s+2048>>12,re=V,V=te*n+ie*r+2048>>12,te=te*r-ie*n+2048>>12,ie=V,H[0+pe]=T+re,H[56+pe]=T-re,H[8+pe]=S+ie,H[48+pe]=S-ie,H[16+pe]=R+te,H[40+pe]=R-te,H[24+pe]=ne+le,H[32+pe]=ne-le}for(he=0;he<64;++he){var _e=128+(H[he]+8>>4);ce[he]=_e<0?0:_e>255?255:_e}}w(E*A*8);for(var D,q,B=0;B<A;B++){var P=B<<3;for(D=0;D<8;D++)C.push(new Uint8Array(E));for(var O=0;O<v;O++){L(b.blocks[B][O],I,_);var G=0,j=O<<3;for(q=0;q<8;q++){var N=C[P+q];for(D=0;D<8;D++)N[j+D]=I[G++]}}}return C}function h(x){return x<0?0:x>255?255:x}f.prototype={load:function(b){var C=new XMLHttpRequest;C.open("GET",b,!0),C.responseType="arraybuffer",C.onload=(function(){var v=new Uint8Array(C.response||C.mozResponseArrayBuffer);this.parse(v),this.onload&&this.onload()}).bind(this),C.send(null)},parse:function(b){var C=this.opts.maxResolutionInMP*1e3*1e3,v=0,A=b.length;function E(){var ae=b[v]<<8|b[v+1];return v+=2,ae}function _(){var ae=E(),oe=b.subarray(v,v+ae-2);return v+=oe.length,oe}function I(ae){var oe=1,Se=1,be,Te;for(Te in ae.components)ae.components.hasOwnProperty(Te)&&(be=ae.components[Te],oe<be.h&&(oe=be.h),Se<be.v&&(Se=be.v));var ze=Math.ceil(ae.samplesPerLine/8/oe),Ve=Math.ceil(ae.scanLines/8/Se);for(Te in ae.components)if(ae.components.hasOwnProperty(Te)){be=ae.components[Te];var et=Math.ceil(Math.ceil(ae.samplesPerLine/8)*be.h/oe),Ct=Math.ceil(Math.ceil(ae.scanLines/8)*be.v/Se),Ut=ze*be.h,jt=Ve*be.v,hr=jt*Ut,$t=[];w(hr*256);for(var Gt=0;Gt<jt;Gt++){for(var zt=[],Ht=0;Ht<Ut;Ht++)zt.push(new Int32Array(64));$t.push(zt)}be.blocksPerLine=et,be.blocksPerColumn=Ct,be.blocks=$t}ae.maxH=oe,ae.maxV=Se,ae.mcusPerLine=ze,ae.mcusPerColumn=Ve}var L=null,D=null,q=null,B,P,O=[],G=[],j=[],N=[],z=E(),ce=-1;if(this.comments=[],z!=65496)throw new Error("SOI not found");for(z=E();z!=65497;){var K,J,T;switch(z){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var S=_();if(z===65534){var R=String.fromCharCode.apply(null,S);this.comments.push(R)}z===65504&&S[0]===74&&S[1]===70&&S[2]===73&&S[3]===70&&S[4]===0&&(L={version:{major:S[5],minor:S[6]},densityUnits:S[7],xDensity:S[8]<<8|S[9],yDensity:S[10]<<8|S[11],thumbWidth:S[12],thumbHeight:S[13],thumbData:S.subarray(14,14+3*S[12]*S[13])}),z===65505&&S[0]===69&&S[1]===120&&S[2]===105&&S[3]===102&&S[4]===0&&(this.exifBuffer=S.subarray(5,S.length)),z===65518&&S[0]===65&&S[1]===100&&S[2]===111&&S[3]===98&&S[4]===101&&S[5]===0&&(D={version:S[6],flags0:S[7]<<8|S[8],flags1:S[9]<<8|S[10],transformCode:S[11]});break;case 65499:for(var ne=E(),le=ne+v-2;v<le;){var te=b[v++];w(256);var ie=new Int32Array(64);if(te>>4===0)for(J=0;J<64;J++){var re=t[J];ie[re]=b[v++]}else if(te>>4===1)for(J=0;J<64;J++){var re=t[J];ie[re]=E()}else throw new Error("DQT: invalid table spec");O[te&15]=ie}break;case 65472:case 65473:case 65474:E(),B={},B.extended=z===65473,B.progressive=z===65474,B.precision=b[v++],B.scanLines=E(),B.samplesPerLine=E(),B.components={},B.componentsOrder=[];var V=B.scanLines*B.samplesPerLine;if(V>C){var H=Math.ceil((V-C)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${H}MP`)}var he=b[v++],X,pe=0,_e=0;for(K=0;K<he;K++){X=b[v];var Pe=b[v+1]>>4,g=b[v+1]&15,k=b[v+2];if(Pe<=0||g<=0)throw new Error("Invalid sampling factor, expected values above 0");B.componentsOrder.push(X),B.components[X]={h:Pe,v:g,quantizationIdx:k},v+=3}I(B),G.push(B);break;case 65476:var Y=E();for(K=2;K<Y;){var U=b[v++],M=new Uint8Array(16),$=0;for(J=0;J<16;J++,v++)$+=M[J]=b[v];w(16+$);var W=new Uint8Array($);for(J=0;J<$;J++,v++)W[J]=b[v];K+=17+$,(U>>4===0?N:j)[U&15]=d(M,W)}break;case 65501:E(),P=E();break;case 65500:E(),E();break;case 65498:var Z=E(),ee=b[v++],ge=[],F;for(K=0;K<ee;K++){F=B.components[b[v++]];var Q=b[v++];F.huffmanTableDC=N[Q>>4],F.huffmanTableAC=j[Q&15],ge.push(F)}var fe=b[v++],de=b[v++],ue=b[v++],ye=u(b,v,B,ge,P,fe,de,ue>>4,ue&15,this.opts);v+=ye;break;case 65535:b[v]!==255&&v--;break;default:if(b[v-3]==255&&b[v-2]>=192&&b[v-2]<=254){v-=3;break}else if(z===224||z==225){if(ce!==-1)throw new Error(`first unknown JPEG marker at offset ${ce.toString(16)}, second unknown JPEG marker ${z.toString(16)} at offset ${(v-1).toString(16)}`);ce=v-1;let ae=E();if(b[v+ae-2]===255){v+=ae-2;break}}throw new Error("unknown JPEG marker "+z.toString(16))}z=E()}if(G.length!=1)throw new Error("only single frame JPEGs supported");for(var K=0;K<G.length;K++){var ve=G[K].components;for(var J in ve)ve[J].quantizationTable=O[ve[J].quantizationIdx],delete ve[J].quantizationIdx}this.width=B.samplesPerLine,this.height=B.scanLines,this.jfif=L,this.adobe=D,this.components=[];for(var K=0;K<B.componentsOrder.length;K++){var F=B.components[B.componentsOrder[K]];this.components.push({lines:p(B,F),scaleX:F.h/B.maxH,scaleY:F.v/B.maxV})}},getData:function(b,C){var v=this.width/b,A=this.height/C,E,_,I,L,D,q,B,P,O,G,j=0,N,z,ce,K,J,T,S,R,ne,le,te,ie=b*C*this.components.length;w(ie);var re=new Uint8Array(ie);switch(this.components.length){case 1:for(E=this.components[0],G=0;G<C;G++)for(D=E.lines[0|G*E.scaleY*A],O=0;O<b;O++)N=D[0|O*E.scaleX*v],re[j++]=N;break;case 2:for(E=this.components[0],_=this.components[1],G=0;G<C;G++)for(D=E.lines[0|G*E.scaleY*A],q=_.lines[0|G*_.scaleY*A],O=0;O<b;O++)N=D[0|O*E.scaleX*v],re[j++]=N,N=q[0|O*_.scaleX*v],re[j++]=N;break;case 3:for(te=!0,this.adobe&&this.adobe.transformCode?te=!0:typeof this.opts.colorTransform<"u"&&(te=!!this.opts.colorTransform),E=this.components[0],_=this.components[1],I=this.components[2],G=0;G<C;G++)for(D=E.lines[0|G*E.scaleY*A],q=_.lines[0|G*_.scaleY*A],B=I.lines[0|G*I.scaleY*A],O=0;O<b;O++)te?(N=D[0|O*E.scaleX*v],z=q[0|O*_.scaleX*v],ce=B[0|O*I.scaleX*v],R=h(N+1.402*(ce-128)),ne=h(N-.3441363*(z-128)-.71413636*(ce-128)),le=h(N+1.772*(z-128))):(R=D[0|O*E.scaleX*v],ne=q[0|O*_.scaleX*v],le=B[0|O*I.scaleX*v]),re[j++]=R,re[j++]=ne,re[j++]=le;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(te=!1,this.adobe&&this.adobe.transformCode?te=!0:typeof this.opts.colorTransform<"u"&&(te=!!this.opts.colorTransform),E=this.components[0],_=this.components[1],I=this.components[2],L=this.components[3],G=0;G<C;G++)for(D=E.lines[0|G*E.scaleY*A],q=_.lines[0|G*_.scaleY*A],B=I.lines[0|G*I.scaleY*A],P=L.lines[0|G*L.scaleY*A],O=0;O<b;O++)te?(N=D[0|O*E.scaleX*v],z=q[0|O*_.scaleX*v],ce=B[0|O*I.scaleX*v],K=P[0|O*L.scaleX*v],J=255-h(N+1.402*(ce-128)),T=255-h(N-.3441363*(z-128)-.71413636*(ce-128)),S=255-h(N+1.772*(z-128))):(J=D[0|O*E.scaleX*v],T=q[0|O*_.scaleX*v],S=B[0|O*I.scaleX*v],K=P[0|O*L.scaleX*v]),re[j++]=255-J,re[j++]=255-T,re[j++]=255-S,re[j++]=255-K;break;default:throw new Error("Unsupported color mode")}return re},copyToImageData:function(b,C){var v=b.width,A=b.height,E=b.data,_=this.getData(v,A),I=0,L=0,D,q,B,P,O,G,j,N,z;switch(this.components.length){case 1:for(q=0;q<A;q++)for(D=0;D<v;D++)B=_[I++],E[L++]=B,E[L++]=B,E[L++]=B,C&&(E[L++]=255);break;case 3:for(q=0;q<A;q++)for(D=0;D<v;D++)j=_[I++],N=_[I++],z=_[I++],E[L++]=j,E[L++]=N,E[L++]=z,C&&(E[L++]=255);break;case 4:for(q=0;q<A;q++)for(D=0;D<v;D++)O=_[I++],G=_[I++],B=_[I++],P=_[I++],j=255-h(O*(1-P/255)+P),N=255-h(G*(1-P/255)+P),z=255-h(B*(1-P/255)+P),E[L++]=j,E[L++]=N,E[L++]=z,C&&(E[L++]=255);break;default:throw new Error("Unsupported color mode")}}};var m=0,y=0;function w(x=0){var b=m+x;if(b>y){var C=Math.ceil((b-y)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${C}MB`)}m=b}return f.resetMaxMemoryUsage=function(x){m=0,y=x},f.getBytesAllocated=function(){return m},f.requestMemoryAllocation=w,f})();typeof jn<"u"?jn.exports=to:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=to);function to(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new Un;s.opts=n,Un.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var o=n.formatAsRGBA?4:3,a=s.width*s.height*o;try{Un.requestMemoryAllocation(a);var c={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(a):Buffer.alloc(a)};s.comments.length>0&&(c.comments=s.comments)}catch(l){throw l instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+a):l instanceof ReferenceError&&l.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):l}return s.copyToImageData(c,n.formatAsRGBA),c}});var io=Me(($u,no)=>{var Ml=eo(),Il=ro();no.exports={encode:Ml,decode:Il}});var oo=Me($n=>{"use strict";function Ll(e,t,r,s){var i=0,s=s===void 0?{}:s,o=s.loop===void 0?null:s.loop,a=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function c(y){var w=y.length;if(w<2||w>256||w&w-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return w}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var l=0,f=0;if(a!==null){for(var d=c(a);d>>=1;)++l;if(d=1<<l,--l,s.background!==void 0){if(f=s.background,f>=d)throw new Error("Background index out of range.");if(f===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(a!==null?128:0)|l,e[i++]=f,e[i++]=0,a!==null)for(var u=0,p=a.length;u<p;++u){var h=a[u];e[i++]=h>>16&255,e[i++]=h>>8&255,e[i++]=h&255}if(o!==null){if(o<0||o>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=o&255,e[i++]=o>>8&255,e[i++]=0}var m=!1;this.addFrame=function(y,w,x,b,C,v){if(m===!0&&(--i,m=!1),v=v===void 0?{}:v,y<0||w<0||y>65535||w>65535)throw new Error("x/y invalid.");if(x<=0||b<=0||x>65535||b>65535)throw new Error("Width/Height invalid.");if(C.length<x*b)throw new Error("Not enough pixels for the frame size.");var A=!0,E=v.palette;if(E==null&&(A=!1,E=a),E==null)throw new Error("Must supply either a local or global palette.");for(var _=c(E),I=0;_>>=1;)++I;_=1<<I;var L=v.delay===void 0?0:v.delay,D=v.disposal===void 0?0:v.disposal;if(D<0||D>3)throw new Error("Disposal out of range.");var q=!1,B=0;if(v.transparent!==void 0&&v.transparent!==null&&(q=!0,B=v.transparent,B<0||B>=_))throw new Error("Transparent color index.");if((D!==0||q||L!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=D<<2|(q===!0?1:0),e[i++]=L&255,e[i++]=L>>8&255,e[i++]=B,e[i++]=0),e[i++]=44,e[i++]=y&255,e[i++]=y>>8&255,e[i++]=w&255,e[i++]=w>>8&255,e[i++]=x&255,e[i++]=x>>8&255,e[i++]=b&255,e[i++]=b>>8&255,e[i++]=A===!0?128|I-1:0,A===!0)for(var P=0,O=E.length;P<O;++P){var G=E[P];e[i++]=G>>16&255,e[i++]=G>>8&255,e[i++]=G&255}return i=Pl(e,i,I<2?2:I,C),i},this.end=function(){return m===!1&&(e[i++]=59,m=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(y){e=y},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(y){i=y}}function Pl(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,o=s-1,a=s+1,c=a+1,l=r+1,f=0,d=0;function u(v){for(;f>=v;)e[t++]=d&255,d>>=8,f-=8,t===i+256&&(e[i]=255,i=t++)}function p(v){d|=v<<f,f+=l,u(8)}var h=n[0]&o,m={};p(s);for(var y=1,w=n.length;y<w;++y){var x=n[y]&o,b=h<<8|x,C=m[b];if(C===void 0){for(d|=h<<f,f+=l;f>=8;)e[t++]=d&255,d>>=8,f-=8,t===i+256&&(e[i]=255,i=t++);c===4096?(p(s),c=a+1,l=r+1,m={}):(c>=1<<l&&++l,m[b]=c++),h=x}else h=C}return p(h),p(a),u(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function Ol(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,o=i&7,a=1<<o+1,c=e[t++];e[t++];var l=null,f=null;s&&(l=t,f=a,t+=a*3);var d=!0,u=[],p=0,h=null,m=0,y=null;for(this.width=r,this.height=n;d&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,y=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var w=e[t++];if(!(w>=0))throw Error("Invalid block size");if(w===0)break;t+=w}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var x=e[t++];p=e[t++]|e[t++]<<8,h=e[t++],(x&1)===0&&(h=null),m=x>>2&7,t++;break;case 254:for(;;){var w=e[t++];if(!(w>=0))throw Error("Invalid block size");if(w===0)break;t+=w}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var b=e[t++]|e[t++]<<8,C=e[t++]|e[t++]<<8,v=e[t++]|e[t++]<<8,A=e[t++]|e[t++]<<8,E=e[t++],_=E>>7,I=E>>6&1,L=E&7,D=1<<L+1,q=l,B=f,P=!1;if(_){var P=!0;q=t,B=D,t+=D*3}var O=t;for(t++;;){var w=e[t++];if(!(w>=0))throw Error("Invalid block size");if(w===0)break;t+=w}u.push({x:b,y:C,width:v,height:A,has_local_palette:P,palette_offset:q,palette_size:B,data_offset:O,data_length:t-O,transparent_index:h,interlaced:!!I,delay:p,disposal:m});break;case 59:d=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return u.length},this.loopCount=function(){return y},this.frameInfo=function(G){if(G<0||G>=u.length)throw new Error("Frame index out of range.");return u[G]},this.decodeAndBlitFrameBGRA=function(G,j){var N=this.frameInfo(G),z=N.width*N.height,ce=new Uint8Array(z);so(e,N.data_offset,ce,z);var K=N.palette_offset,J=N.transparent_index;J===null&&(J=256);var T=N.width,S=r-T,R=T,ne=(N.y*r+N.x)*4,le=((N.y+N.height)*r+N.x)*4,te=ne,ie=S*4;N.interlaced===!0&&(ie+=r*4*7);for(var re=8,V=0,H=ce.length;V<H;++V){var he=ce[V];if(R===0&&(te+=ie,R=T,te>=le&&(ie=S*4+r*4*(re-1),te=ne+(T+S)*(re<<1),re>>=1)),he===J)te+=4;else{var X=e[K+he*3],pe=e[K+he*3+1],_e=e[K+he*3+2];j[te++]=_e,j[te++]=pe,j[te++]=X,j[te++]=255}--R}},this.decodeAndBlitFrameRGBA=function(G,j){var N=this.frameInfo(G),z=N.width*N.height,ce=new Uint8Array(z);so(e,N.data_offset,ce,z);var K=N.palette_offset,J=N.transparent_index;J===null&&(J=256);var T=N.width,S=r-T,R=T,ne=(N.y*r+N.x)*4,le=((N.y+N.height)*r+N.x)*4,te=ne,ie=S*4;N.interlaced===!0&&(ie+=r*4*7);for(var re=8,V=0,H=ce.length;V<H;++V){var he=ce[V];if(R===0&&(te+=ie,R=T,te>=le&&(ie=S*4+r*4*(re-1),te=ne+(T+S)*(re<<1),re>>=1)),he===J)te+=4;else{var X=e[K+he*3],pe=e[K+he*3+1],_e=e[K+he*3+2];j[te++]=X,j[te++]=pe,j[te++]=_e,j[te++]=255}--R}}}function so(e,t,r,n){for(var i=e[t++],s=1<<i,o=s+1,a=o+1,c=i+1,l=(1<<c)-1,f=0,d=0,u=0,p=e[t++],h=new Int32Array(4096),m=null;;){for(;f<16&&p!==0;)d|=e[t++]<<f,f+=8,p===1?p=e[t++]:--p;if(f<c)break;var y=d&l;if(d>>=c,f-=c,y===s){a=o+1,c=i+1,l=(1<<c)-1,m=null;continue}else if(y===o)break;for(var w=y<a?y:m,x=0,b=w;b>s;)b=h[b]>>8,++x;var C=b,v=u+x+(w!==y?1:0);if(v>n){console.log("Warning, gif stream longer than expected.");return}r[u++]=C,u+=x;var A=u;for(w!==y&&(r[u++]=C),b=w;x--;)b=h[b],r[--A]=b&255,b>>=8;m!==null&&a<4096&&(h[a++]=m<<8|C,a>=l+1&&c<12&&(++c,l=l<<1|1)),m=y}return u!==n&&console.log("Warning, gif stream shorter than expected."),r}try{$n.GifWriter=Ll,$n.GifReader=Ol}catch{}});import se from"node:fs";import si from"node:os";import me from"node:path";import{fileURLToPath as Pf}from"node:url";var br=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],yr=new Map;for(let e of br){yr.set(e.key.toLowerCase(),e.key),yr.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)yr.set(t.toLowerCase(),e.key)}function xr(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function qe(e){let t=xr(e);if(t!=="auto")return t;let r=xr(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}var ki=new Set(["__proto__","constructor","prototype"]);function qt(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();if(!t)return"\u65E5\u5E38\u53CD\u5E94";let r=t.toLowerCase();if(ki.has(r))return"\u65E5\u5E38\u53CD\u5E94";let n=yr.get(r)||t.slice(0,40);return ki.has(n.toLowerCase())?"\u65E5\u5E38\u53CD\u5E94":n}function Ei(e="en"){return br.map(t=>e==="zh"?t.zh:t.en)}function Zr(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var Ca=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function Ai(e){let t=String(e||"").trim();return Ca.find(r=>r.envName===t)||null}import Qr from"node:fs";import Ta from"node:path";function ot(e){let t=Ta.resolve(String(e||""));try{return typeof Qr.realpathSync.native=="function"?Qr.realpathSync.native(t):Qr.realpathSync(t)}catch{return t}}function wr(e,t){let r=ot(e),n=ot(t);return process.platform==="win32"?r.toLowerCase()===n.toLowerCase():r===n}function _i(e,t="./dist/hook.mjs",r=process.platform){let n=String(e||"node").trim()||"node",i=String(t||"").trim();if(/[\r\n\0]/.test(n)||/[\r\n\0]/.test(i))throw new Error("Shell command must not contain control characters (CR, LF, or NUL)");if(r==="win32"){if(/^[A-Za-z0-9_.:\\/-]+$/.test(n))return i?`${n} ${i}`:n;if(n.includes('"'))throw new Error("Windows Node executable path must not contain double quotes");let o=`"${n.replace(/%/g,'"^%"')}"`,c=/[&<>()@^|%;,=]/.test(n)||!n.includes(" ")||i.includes('"')?`@${o}`:o;return i?`${c} ${i}`:c}let s=/^[A-Za-z0-9_./:@+-]+$/.test(n)?n:`'${n.replace(/'/g,"'\\''")}'`;return i?`${s} ${i}`:s}var en="1.3.0";import Sr from"node:crypto";import xe from"node:fs";import Ha from"node:os";import ke from"node:path";import{pathToFileURL as Ya}from"node:url";import Ci from"node:crypto";import Ae from"node:fs";import Ti from"node:path";function Mi(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function Ii(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Oe(e,t,{maxRetries:r=10,retryBaseMs:n=35}={}){Ae.mkdirSync(Ti.dirname(e),{recursive:!0});let i=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;Ae.writeFileSync(i,t);let s=Math.max(1,Number(r)||1),o=Math.max(5,Number(n)||35),a=null;for(let c=0;c<s;c++)try{Ae.renameSync(i,e),a=null;break}catch(l){if(a=l,l&&(l.code==="EPERM"||l.code==="EBUSY"||l.code==="EACCES")){Mi(o*(c+1));continue}break}if(a){try{Ae.unlinkSync(i)}catch{}throw a}}function Li(e){let t=String(e||""),r=t.indexOf(`
`);if(r<0)return{complete:!1,ownerPid:0};let n=t.slice(0,r).replace(/\r$/,""),i=Number.parseInt(n,10),s=/^\d+$/.test(n)&&Number.isInteger(i)&&i>0;return{complete:s&&t.split(`
`).length>=3,ownerPid:s?i:0}}function Pi(e,t){let r=Buffer.from(t,"utf8"),n=Ae.writeSync(e,r,0,r.length);if(n!==r.length){let i=new Error(`Short lock write (${n}/${r.length} bytes)`);throw i.code="ESHORTWRITE",i}}function Oi(e){let t;try{t=Ae.statSync(e)}catch{return{stale:!1}}let r=Date.now()-t.mtimeMs,n;try{n=Ae.readFileSync(e,"utf8")}catch{return{stale:!1}}let i=Li(n),s=i.ownerPid>0,o=s&&Ii(i.ownerPid),a=r>250||i.complete&&r<-1e3,c=s&&!o&&a,l=!s&&(r>15e3||r<-15e3);return{stale:c||l||!o&&r>12e4,ino:t.ino,mtimeMs:t.mtimeMs,raw:n}}function Ma(e){try{let t=Ae.statSync(e),r=Date.now()-t.mtimeMs,n="",i=!1;try{n=Ae.readFileSync(e,"utf8"),i=!0}catch{}if(i){let o=Li(n).ownerPid;if(!Ii(o)&&r>5e3||r>3e4||r<-5e3){let a=Ae.statSync(e),c=Ae.readFileSync(e,"utf8");a.ino===t.ino&&c===n&&Ae.unlinkSync(e)}}else(r>3e4||r<-5e3)&&Ae.unlinkSync(e)}catch{}}function Ia(e,t=null){let r=`${e}.gc`,n=null,i=`${process.pid}-${Date.now()}-${Ci.randomBytes(3).toString("hex")}`;try{n=Ae.openSync(r,"wx");try{Pi(n,`${process.pid}
${Date.now()}
${i}
`)}catch{try{Ae.closeSync(n)}catch{}n=null;try{Ae.unlinkSync(r)}catch{}return!1}try{let s=Oi(e);if(s.stale&&(!t||s.ino===t.ino&&s.raw===t.raw)){let o=Ae.statSync(e),a=Ae.readFileSync(e,"utf8");if(o.ino===s.ino&&a===s.raw)return Ae.unlinkSync(e),!0}}catch{}return!1}catch(s){return s?.code==="EEXIST"&&Ma(r),!1}finally{if(n!==null){try{Ae.closeSync(n)}catch{}n=null;try{Ae.readFileSync(r,"utf8").includes(i)&&Ae.unlinkSync(r)}catch{}}}}function je(e,t,{timeoutMs:r=8e3,retryMs:n=25}={}){Ae.mkdirSync(Ti.dirname(e),{recursive:!0});let i=`${process.pid}-${Date.now()}-${Ci.randomBytes(4).toString("hex")}`,s=Math.max(5,Number(n)||25),o=null,a=performance.now()+r;for(;o===null;){let c=null;try{c=Ae.openSync(e,"wx");try{Pi(c,`${process.pid}
${Date.now()}
${i}
`)}catch(l){try{Ae.closeSync(c)}catch{}try{Ae.unlinkSync(e)}catch{}throw l}o=c}catch(l){if(l?.code!=="EEXIST")throw l;try{let f=Oi(e);if(f.stale&&Ia(e,f))continue}catch{}if(performance.now()>a){let f=new Error("Library lock timed out; please retry");throw f.code="ELOCKTIMEOUT",f}Mi(s)}}try{return t()}finally{try{Ae.closeSync(o)}catch{}try{Ae.readFileSync(e,"utf8").includes(i)&&Ae.unlinkSync(e)}catch{}}}import La from"node:fs";import Di from"node:path";var Ni=1,Pa="usage-state.json",Oa=".usage.lock";var Fi=24;var tu=7200*1e3,ru=10080*60*1e3,Ri=Object.freeze(["boost","normal","dampen","manual_only"]),Ba=Object.freeze(["relaxed","balanced","strict"]),nu=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),iu=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),su=Object.freeze({relaxed:10,balanced:8,strict:4});function Xe(e){let t=String(e||"").trim().toLowerCase();return Ri.includes(t)?t:"normal"}function ut(e){return Ri.includes(String(e||"").trim().toLowerCase())}function Ui(e){let t=String(e||"").trim().toLowerCase();return Ba.includes(t)?t:"balanced"}function tt(){return{schemaVersion:Ni,globalTau:0,totalExp:0,items:{},sessions:{}}}var Da=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function We(e,t=1/0){let r=Number(e);return!Number.isFinite(r)||r<=0?0:Math.min(t,r)}function Na(e,t=0){let r=We(t);if(!e||typeof e!="object"||Array.isArray(e))return{fSent:0,fExp:0,fEcho:0,lastTau:r,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let n=Number(e.lastTau),i=Number(e.lastSentTau);return{fSent:We(e.fSent,4.5),fExp:We(e.fExp,3),fEcho:We(e.fEcho,2),lastTau:e.lastTau===void 0?r:Number.isFinite(n)&&n>=0?n:r,lastTs:We(e.lastTs),lastSentTau:Number.isFinite(i)&&i>=0?i:-1,lastSentTs:We(e.lastSentTs),expTotal:We(e.expTotal),userSent:We(e.userSent),aiSentTotal:We(e.aiSentTotal),muteUntilMs:We(e.muteUntilMs)}}function tn(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=0}function Fa(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=-1}var Ra=new Set(["__proto__","constructor","prototype"]);function Bi(e){return typeof e=="string"&&e.length>0&&!Ra.has(e)}function Ua(e){if(!e||typeof e!="object"||Array.isArray(e))return tt();let t=We(e.globalTau),r=We(e.totalExp),n={};if(e.items&&typeof e.items=="object"&&!Array.isArray(e.items))for(let[s,o]of Object.entries(e.items))Bi(s)&&o&&typeof o=="object"&&!Array.isArray(o)&&(n[s]=Na(o,t));let i={};if(e.sessions&&typeof e.sessions=="object"&&!Array.isArray(e.sessions))for(let[s,o]of Object.entries(e.sessions))Bi(s)&&o&&typeof o=="object"&&!Array.isArray(o)&&(i[s]={...o});return{schemaVersion:Ni,globalTau:t,totalExp:r,items:n,sessions:i}}function ji(e){return Di.join(e,Pa)}function ja(e){return Di.join(e,Oa)}function $a(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function Ga(e){for(let t=0;t<3;t++)try{return{exists:!0,ioError:null,raw:La.readFileSync(e,"utf8")}}catch(r){if(r?.code==="ENOENT")return{exists:!1,ioError:null,raw:null};if(r&&(r.code==="EBUSY"||r.code==="EPERM"||r.code==="EACCES")&&t<2){$a(20*(t+1));continue}return{exists:!0,ioError:r,raw:null}}return{exists:!0,ioError:new Error("Unable to read usage-state.json"),raw:null}}function rn(e){let t=ji(e),r=Ga(t);if(!r.exists)return{exists:!1,corrupted:!1,ioError:!1,state:tt()};if(r.ioError)return{exists:!0,corrupted:!1,ioError:!0,error:r.ioError,state:tt()};try{let n=JSON.parse(r.raw);if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,ioError:!1,state:tt()};if(n.items!==void 0&&(typeof n.items!="object"||n.items===null||Array.isArray(n.items))||n.sessions!==void 0&&(typeof n.sessions!="object"||n.sessions===null||Array.isArray(n.sessions))||!tn(n.globalTau)||!tn(n.totalExp))return{exists:!0,corrupted:!0,ioError:!1,state:tt()};if(n.items)for(let i of Object.values(n.items)){if(!i||typeof i!="object"||Array.isArray(i))return{exists:!0,corrupted:!0,ioError:!1,state:tt()};for(let s of Da)if(!tn(i[s]))return{exists:!0,corrupted:!0,ioError:!1,state:tt()};if(!Fa(i.lastSentTau))return{exists:!0,corrupted:!0,ioError:!1,state:tt()}}return{exists:!0,corrupted:!1,ioError:!1,state:Ua(n)}}catch{return{exists:!0,corrupted:!0,ioError:!1,state:tt()}}}function za(e,t=Fi){if(!e||typeof e!="object")return;let r=Object.keys(e);if(r.length<=t)return;r.sort((i,s)=>(Number(e[i]?.ts)||0)-(Number(e[s]?.ts)||0));let n=r.length-t;for(let i=0;i<n;i++)delete e[r[i]]}function Wt(e,t,{timeoutMs:r=400,resetOnCorrupt:n=!1}={}){let i=ji(e),s=t===null,o=s?null:t instanceof Set?t:new Set(t||[]),a=ja(e);try{return je(a,()=>{let c=rn(e);if(!c.exists)return{pruned:0,sessionPruned:0,resetCorrupted:!1};if(c.ioError)return{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedIoError:!0};if(c.corrupted)return n?(Oe(i,JSON.stringify(tt())),{pruned:0,sessionPruned:0,resetCorrupted:!0}):{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedCorrupted:!0};if(s)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let l=c.state,f=0;for(let p of Object.keys(l.items||{}))o.has(p)||(delete l.items[p],f++);let d=!1,u=0;for(let p of Object.values(l.sessions||{}))if(!(!p||typeof p!="object")){for(let h of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(p[h])){let m=p[h].filter(y=>o.has(y));m.length!==p[h].length&&(u+=p[h].length-m.length,p[h]=m,d=!0)}}return(f>0||d)&&(za(l.sessions,Fi),Oe(i,JSON.stringify(l))),{pruned:f,sessionPruned:u,resetCorrupted:!1}},{timeoutMs:r,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var $i=1,St=8*1024*1024,at=64*1024*1024,ht=512,qa=80;var Wa=new Set(["newest","popular","pending","oldest","name"]);function nn(e){let t=String(e||"").trim().toLowerCase();return Wa.has(t)?t:"newest"}var sn=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",sortBy:"newest",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function Mt(e,t){let r=String(e??"");return r.length<=t?r:Array.from(r).slice(0,t).join("")}function on(e){if(!e||typeof e!="object"||Array.isArray(e))return{};let t={},r=i=>Mt(String(i??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),32),n=0;for(let[i,s]of Object.entries(e)){if(n>=64)break;let o=Mt(String(i??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),48);if(!(!o||o==="__proto__"||o==="constructor"||o==="prototype")){if(Array.isArray(s))if(s.some(a=>Array.isArray(a))){let a=[];for(let c of s){if(a.length>=8)break;if(!Array.isArray(c))continue;let l=[];for(let f of c){if(l.length>=12)break;let d=r(f);d&&!l.includes(d)&&l.push(d)}l.length>0&&a.push(l)}a.length>0&&(t[o]=a,n++)}else{let a=[];for(let c of s){if(a.length>=24)break;let l=r(c);l&&!a.includes(l)&&a.push(l)}a.length>0&&(t[o]=a,n++)}else if(typeof s=="string"){let a=s.split(/[,，、\s]+/).map(r).filter(Boolean).slice(0,24);a.length>0&&(t[o]=Array.from(new Set(a)),n++)}}}return t}var Ka={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Va=Buffer.from([137,80,78,71,13,10,26,10]);function vt(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function Gi(e){return e.endsWith(".tmp")||e.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(e)}function pt(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||ke.join(Ha.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return ke.resolve(t)}function rt(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(Va)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function cn(e){return Ka[e]||"application/octet-stream"}function Tt(e){let t=vt(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?Mt(t,32).trim():t}var Xa=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function vr(e,{stripFormatNoise:t=!1}={}){let r=Mt(String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim(),500);if(!t||!r)return r;let n=r.split(/[\s,，、/+|]+/).filter(i=>i&&!Xa.test(i));return n.length>0?n.join(" "):r}var Ja=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function dt(e,{stripPlaceholders:t=!1}={}){let r=Mt(String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),qa);return t&&Ja.test(r)?"":r}function ln(e){let t=String(e||"").trim().toLowerCase();return t==="high"||t==="edgy"||t==="safe"?t:"safe"}function Za(e){let t=ln(e);return t==="high"?"manual_only":t==="edgy"?"dampen":"normal"}function kr(e){return Sr.createHash("sha256").update(e).digest("hex")}function Kt(e,t=Date.now()){let r=e?Date.parse(e):0,n=Number.isFinite(r)&&r>0?Math.max(t,r+1):t;return new Date(n).toISOString()}function an(e,t){let r=Tt(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=Mt(r,Math.max(1,32-i.length)).trim()+i;if(!e(s.toLowerCase()))return s}return`stk_${Sr.randomBytes(4).toString("hex")}`}var kt=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=pt(t),this.indexPath=ke.join(this.dataDir,"library.json"),this.fingerprintsPath=ke.join(this.dataDir,"fingerprints.json"),this.mediaDir=ke.join(this.dataDir,"media"),this.batchesDir=ke.join(this.dataDir,"batches"),this.exportsDir=ke.join(this.dataDir,"exports"),this.lockPath=ke.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){xe.mkdirSync(this.mediaDir,{recursive:!0}),xe.mkdirSync(this.batchesDir,{recursive:!0}),xe.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:$i,updatedAt:new Date().toISOString(),prefs:{...sn,customAliases:{}},stickers:[]}}getPrefs({fresh:t=!1}={}){let r=this.readIndex({fresh:t}).prefs||{};return{...sn,...r,sortBy:nn(r.sortBy),customAliases:on(r.customAliases)}}savePrefs(t={}){return je(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=on(r.prefs?.customAliases),i={...sn,...r.prefs||{},...t};return t.lang!==void 0&&(i.lang=xr(t.lang)),t.sortBy!==void 0?i.sortBy=nn(t.sortBy):i.sortBy=nn(i.sortBy),t.autoTagGuided!==void 0&&(i.autoTagGuided=!!t.autoTagGuided),t.aiCooldownLevel!==void 0&&(i.aiCooldownLevel=Ui(t.aiCooldownLevel)),i.customAliases=t.customAliases!==void 0?on(t.customAliases):n,r.prefs=i,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,o=new Map,a=Object.create(null),c=0,l=0,f=0,d=0;for(let u of t.stickers){i.set(u.id,u),s.set(u.name,u),u.hash&&!o.has(u.hash)&&o.set(u.hash,u);let p=!u.category||u.category==="__proto__"||u.category==="constructor"||u.category==="prototype"?"\u65E5\u5E38\u53CD\u5E94":u.category;a[p]=(a[p]||0)+1,u.animated&&c++,u.annotated&&l++,u.pendingTag&&!u.annotated&&f++,u.pinned&&d++}return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:o,stats:{total:t.stickers.length,animated:c,annotated:l,pendingTag:f,pinned:d,categories:a}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=xe.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(xe.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=$i,t.updatedAt=Kt(t.updatedAt);let r=JSON.stringify(t,null,2);try{Oe(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=xe.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!xe.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(xe.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[o,a]of Object.entries(i))o.startsWith("_")||(s[o]=a);r[n]=s}Oe(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=ke.resolve(this.mediaDir,this._safeMediaFilename(t)),n=ke.relative(this.mediaDir,r);if(!n||n.startsWith("..")||ke.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return Ya(this.mediaPathFor(t)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll({fresh:t=!1}={}){return this._loadCache(t).doc.stickers}getById(t,{fresh:r=!1}={}){let n=this._loadCache(r).byId.get(t)||null;return n||r?n:this._loadCache(!0).byId.get(t)||null}getByName(t,{fresh:r=!1}={}){let n=vt(t),i=this._loadCache(r).byName.get(n)||null;return i||r?i:this._loadCache(!0).byName.get(n)||null}getByHash(t){return this._loadCache().byHash.get(t)||null}hasLiveMedia(t){try{let r=this.mediaPathFor(t),n=xe.statSync(r);return n.isFile()&&n.size>0}catch{return!1}}readMediaBytes(t){let r=this.mediaPathFor(t);if(!xe.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return xe.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(c=>`${c.hash}.${c.ext}`)),s=new Set(t.map(c=>c.hash)),o=n||this.readFingerprints(),a=!1;for(let c of r){let l="";try{l=this._safeMediaFilename(c)}catch{continue}if(!i.has(l)){this._evictMediaLru(l);try{xe.unlinkSync(this.mediaPathFor(c))}catch{}}c.hash&&!s.has(c.hash)&&o[c.hash]&&(delete o[c.hash],a=!0)}if(!n&&a)try{this.writeFingerprints(o)}catch{}return a}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${cn(t.ext)};base64,${i.toString("base64")}`,o=s.length,a=32*1024*1024;if(o<4*1024*1024){for(;(this._mediaLruBytes+o>a||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=o}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,lore:t.lore||"",ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,aiPolicy:Xe(t.aiPolicy),useCount:Number(t.useCount||0),createdAt:t.createdAt||"",updatedAt:t.updatedAt||"",token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return an(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,repaired:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,repaired:r.repaired>0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],repaired:0,errors:[]}:je(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let x of r.stickers)n.set(x.name.toLowerCase(),x),i.add(x.id),x.hash&&(!s.has(x.hash)||!this.hasLiveMedia(s.get(x.hash))&&this.hasLiveMedia(x))&&s.set(x.hash,x);let o=this.readFingerprints(),a=!1,c=!1,l=0,f=[],d=[],u=[],p=Date.now(),h=0,m=(x,{buffer:b,ext:C,hash:v,meta:A})=>{if(this.hasLiveMedia(x)){d.push(x);return}let E=x.ext,_=`${x.hash}.${E}`,I=`${v}.${C}`,L=ke.join(this.mediaDir,I);if(Oe(L,b),this._evictMediaLru(_),I!==_&&(this._evictMediaLru(I),E&&E!==C)){let D=ke.join(this.mediaDir,_);try{let q=xe.statSync(D);q.isFile()&&q.size===0&&!r.stickers.some(B=>B!==x&&B.hash===x.hash&&B.ext===E)&&xe.unlinkSync(D)}catch{}}x.hash=v,x.ext!==C&&(x.ext=C),x.bytes=b.length,x.width=A.width?Number(A.width):Number(x.width||0),x.height=A.height?Number(A.height):Number(x.height||0),x.animated=!!(A.animated??C==="gif"),A.dhash?x.dhash=A.dhash:x.dhash===void 0&&(x.dhash=null),x.updatedAt=Kt(x.updatedAt,p+h),h++;for(let D of r.stickers)D!==x&&D.hash===v&&!this.hasLiveMedia(D)&&(D.ext=C,D.bytes=b.length,A.width&&(D.width=Number(A.width)),A.height&&(D.height=Number(A.height)),D.animated=x.animated,A.dhash&&(D.dhash=A.dhash),D.updatedAt=x.updatedAt);A.fingerprint&&(o[v]=A.fingerprint,c=!0),a=!0,l++,d.push(x)};for(let x of t)try{let{name:b,category:C="\u65E5\u5E38\u53CD\u5E94",keywords:v="",lore:A="",aiPolicy:E,buffer:_,meta:I={},annotated:L=!1,pendingTag:D=!1,dedupeByHash:q=!0,autoRename:B=!0}=x;if(!Buffer.isBuffer(_)||_.length===0)throw new Error("Image buffer is empty");if(_.length>St)throw new Error(`Sticker exceeds maximum size of ${Math.round(St/1024/1024)} MiB`);let P=I.ext||rt(_);if(!P)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let O=x.hash||kr(_);if(q&&s.has(O)){m(s.get(O),{buffer:_,ext:P,hash:O,meta:I});continue}let G=Tt(b||(B?`sticker_${O.slice(0,6)}`:"")),j=n.get(G.toLowerCase());if(j){if(!B){if(j.hash===O){m(j,{buffer:_,ext:P,hash:O,meta:I});continue}throw new Error(`Sticker name "${G}" already exists`)}G=an(S=>n.has(S),G)}let N=ke.join(this.mediaDir,`${O}.${P}`),z=!1;try{let S=xe.statSync(N);z=S.isFile()&&S.size>0}catch{}z||(Oe(N,_),this._evictMediaLru(`${O}.${P}`));let ce=`stk_${O.slice(0,12)}`;i.has(ce)&&(ce=`stk_${O.slice(0,8)}_${Sr.randomBytes(2).toString("hex")}`);let K=dt(A),J=E!==void 0&&ut(E)?Xe(E):"normal",T={id:ce,name:G,category:qt(C||"\u65E5\u5E38\u53CD\u5E94"),keywords:vr(v),...K?{lore:K}:{},...J!=="normal"?{aiPolicy:J}:{},hash:O,dhash:I.dhash||null,ext:P,animated:!!(I.animated??P==="gif"),width:Number(I.width||0),height:Number(I.height||0),bytes:_.length,annotated:!!L,pendingTag:!!D,pinned:!1,useCount:0,createdAt:new Date(p+h).toISOString(),updatedAt:new Date(p+h).toISOString()};h++,r.stickers.push(T),n.set(G.toLowerCase(),T),i.add(ce),s.set(O,T),f.push(T),a=!0,I.fingerprint&&(o[O]=I.fingerprint,c=!0)}catch(b){u.push(b.message)}let y=[],w=[];if(f.length>0){let x=new Set(f.map(C=>C.id)),b=[];for(let C of r.stickers)C.isStarter&&!C.pinned&&!C.annotated&&!x.has(C.id)?y.push(C):b.push(C);y.length>0&&(r.stickers=b)}if(a&&this._writeIndex(r),y.length>0&&(this._cleanupOrphanMedia(r.stickers,y,o)&&(c=!0),Wt(this.dataDir,new Set(r.stickers.map(x=>x.id)))),c)try{this.writeFingerprints(o)}catch(x){w.push(`Failed to persist fingerprints cache: ${x?.message||x}`)}return{added:f,duplicates:d,repaired:l,errors:u,...w.length>0?{warnings:w}:{},removedStarter:y.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,lore:s,annotated:o,pendingTag:a,aiPolicy:c,promoteAnnotatedOnMetaDiff:l=!1}={}){return je(this.lockPath,()=>{let f=this.readIndex({fresh:!0}),d=vt(t),u=this._findByKey(f.stickers,d);if(!u)throw new Error(`Sticker not found: "${d}"`);let p=u.name;if(c!==void 0&&!ut(c))throw new Error(`Invalid aiPolicy: "${c}"`);let h=u.name;if(r!==void 0&&String(r).trim()&&(h=Tt(r),h.toLowerCase()!==u.name.toLowerCase()&&f.stickers.some(D=>D.id!==u.id&&D.name.toLowerCase()===h.toLowerCase())))throw new Error(`Sticker name "${h}" already exists`);let m=h!==u.name,y=n!==void 0?qt(n):u.category,w=n!==void 0&&y!==qt(u.category||"\u65E5\u5E38\u53CD\u5E94"),x=i!==void 0?vr(i):u.keywords,b=i!==void 0&&x!==vr(u.keywords||""),C=s!==void 0?dt(s):void 0,v=s!==void 0&&C!==dt(u.lore||""),_=l?m||w||b||v:r!==void 0||n!==void 0||i!==void 0||s!==void 0,I=!!u.pendingTag&&!u.annotated&&o===void 0&&a===void 0&&!x&&!w&&!b;if(u.name=h,u.category=y,u.keywords=x,s!==void 0&&(C?u.lore=C:delete u.lore),c!==void 0){let D=Xe(c);D==="normal"?delete u.aiPolicy:u.aiPolicy=D}let L=o!==void 0?!!o:_&&!I?!0:void 0;return L!==void 0&&(u.annotated=L),a!==void 0?u.pendingTag=!!a:!I&&_&&(x.length>0||L===!0)&&(u.pendingTag=!1),u.updatedAt=Kt(u.updatedAt),this._writeIndex(f),{oldName:p,sticker:u}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null,updatedIds:s=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:je(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),a=0,c=[],l={manual_only:[],dampen:[]};for(let f of t){let d=vt(f?.id||f?.name),u=this._findByKey(o.stickers,d);if(!u){c.push(`Sticker not found: ${d}`);continue}if(!(n&&(!u.pendingTag||u.annotated||i&&Object.prototype.hasOwnProperty.call(i,u.id)&&(u.updatedAt||"")!==i[u.id])))try{let p=f.name&&String(f.name).trim()?Tt(f.name):"",h=f.keywords!==void 0?vr(f.keywords,{stripFormatNoise:!r}):void 0;if(n&&(!p||!h)){c.push(`${d}: missing required name or keywords`);continue}if(p&&(u.name=this._allocateUniqueName(o.stickers,p,u.id)),f.category&&String(f.category).trim()&&(u.category=qt(f.category)),h!==void 0&&(u.keywords=h),f.lore!==void 0){let m=dt(f.lore,{stripPlaceholders:!r});m?u.lore=m:r&&delete u.lore}if(!u.annotated||r){let m=f.aiPolicy??f.ai_policy,y=v=>v==="manual_only"?3:v==="dampen"?2:v==="boost"?0:1,w=m!==void 0&&ut(m),x=w?Xe(m):"normal",b=f.risk!==void 0?Za(f.risk):"normal",C=Xe(u.aiPolicy);if(r)w?x==="normal"?delete u.aiPolicy:u.aiPolicy=x:!u.aiPolicy&&(b==="manual_only"||b==="dampen")&&(u.aiPolicy=b,l[b].push({id:u.id,name:u.name,lore:u.lore||""}));else{let v=y(b)>=y(x)?b:x;(v==="manual_only"||v==="dampen")&&y(v)>y(C)&&(u.aiPolicy=v,l[v].push({id:u.id,name:u.name,lore:u.lore||""}))}}u.pendingTag=!1,r&&(u.annotated=!0),u.updatedAt=Kt(u.updatedAt),a++,Array.isArray(s)&&s.push(u.id)}catch(p){c.push(`${d}: ${p.message}`)}}return a>0&&this._writeIndex(o),{updated:a,errors:c,safetyProtected:l}})}togglePin(t){return je(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=vt(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=Kt(i.updatedAt),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=vt(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return je(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{je(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,o]of t){let a=r.stickers.find(c=>c.id===s);a&&(a.useCount=(a.useCount||0)+o,a.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t,{strictId:r=!1}={}){return je(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),i=r?String(t??"").trim():vt(t),s=r?n.stickers.find(c=>c.id===i)||null:this._findByKey(n.stickers,i),o=s?n.stickers.indexOf(s):-1;if(o===-1)throw new Error(`Sticker not found: "${i}"`);let[a]=n.stickers.splice(o,1);return this._writeIndex(n),this._cleanupOrphanMedia(n.stickers,[a]),Wt(this.dataDir,new Set(n.stickers.map(c=>c.id))),a})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:je(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=[],a=[];for(let c of s.stickers)n||i.has(c.id)?o.push(c):a.push(c);return o.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=a,this._writeIndex(s),this._cleanupOrphanMedia(a,o),Wt(this.dataDir,new Set(a.map(c=>c.id))),{deletedCount:o.length,deletedIds:o.map(c=>c.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1}={}){let r=process.platform==="win32"||process.platform==="darwin",n=o=>r?String(o||"").toLowerCase():String(o||""),i=()=>{let o=xe.existsSync(this.indexPath),a=xe.existsSync(this.mediaDir),c=xe.existsSync(this.fingerprintsPath),l=xe.existsSync(this.batchesDir),f=rn(this.dataDir),d=f.exists;if(!o&&!a&&!c&&!l&&!d)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],extMismatches:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let u=[],p=new Map;if(a)for(let T of xe.readdirSync(this.mediaDir)){if(Gi(T))continue;let S=ke.join(this.mediaDir,T);try{if(xe.statSync(S).isFile()){u.push(T);let R=T.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(R){let ne=R[1].toLowerCase();p.has(ne)||p.set(ne,[]),p.get(ne).push(T)}}}catch{}}let h=!1,m=null;if(o)try{m=this.readIndex({fresh:!0})}catch{h=!0}let y=!o&&u.length>0,w=m&&Array.isArray(m.stickers)?m.stickers:[],x=[],b=[],C=[],v=[],A=[],E=[],_=new Set,I=new Set;if(!h&&!y)for(let T of w){let S="",R=!1;try{S=this._safeMediaFilename(T),R=xe.existsSync(ke.join(this.mediaDir,S))}catch{R=!1}let ne=null,le=null;if(!R&&typeof T?.hash=="string"&&/^[a-f0-9]{64}$/i.test(T.hash)){let H=p.get(T.hash.toLowerCase())||[];for(let he of H)try{let X=rt(xe.readFileSync(ke.join(this.mediaDir,he))),pe=ke.extname(he).slice(1).toLowerCase();if(X&&X===pe){ne=pe,le=he,R=!0,b.push({id:T.id||"",name:T.name||"",hash:T.hash,oldExt:T.ext||"",actualExt:pe});break}}catch{}}if(!R){x.push({id:T.id||"",name:T.name||"",hash:T.hash||"",ext:T.ext||""});continue}E.push(ne?{...T,hash:T.hash.toLowerCase(),ext:ne,_repairedExt:!0,_actualFile:le,_origRecord:T}:T);let te=String(T.id||"").trim();!te||_.has(te)?v.push({id:te,name:T.name||""}):_.add(te);let ie=String(T.name||""),re="",V=!1;try{re=Tt(ie),V=!!ie&&re===ie}catch{re="",V=!1}if(V||A.push({id:te,name:ie}),re){let H=re.toLowerCase();I.has(H)?C.push({id:te,name:ie}):I.add(H)}}let L=new Set,D=new Set;for(let T of E){try{L.add(n(this._safeMediaFilename(T)))}catch{}T._actualFile&&L.add(n(T._actualFile)),T.hash&&D.add(String(T.hash).toLowerCase())}let q=h||y?[]:u.filter(T=>!L.has(n(T))),B=!1,P={};if(c)try{let T=JSON.parse(xe.readFileSync(this.fingerprintsPath,"utf8"));T&&typeof T=="object"&&!Array.isArray(T)?P=T:B=!0}catch{B=!0}let O=h||y||B?[]:Object.keys(P).filter(T=>!D.has(T)),G=h||y||B?[]:Object.entries(P).filter(([T,S])=>D.has(T)&&S&&typeof S=="object"&&Object.keys(S).some(R=>R.startsWith("_"))).map(([T])=>T),j=[];if(l)for(let T of xe.readdirSync(this.batchesDir)){let S=ke.join(this.batchesDir,T);try{xe.statSync(S).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(?:png|jpg|webp)$/i.test(T)||/^tag_batch_[a-z0-9_]+\.snap\.json$/i.test(T)||T.endsWith(".tmp"))&&j.push(T)}catch{}}let N=d&&f.corrupted&&!f.ioError,z=new Set(E.map(T=>T.id)),ce=h||y||!d||N||f.ioError?[]:Object.keys(f.state.items||{}).filter(T=>!z.has(T)),K={corruptedIndex:h,missingIndexWithMedia:y,corruptedFingerprints:B,corruptedUsageState:N,missingMedia:x,extMismatches:b,orphanMedia:q,staleFingerprints:O,bloatedFingerprints:G,staleUsageItems:ce,duplicateNames:C,duplicateIds:v,invalidNames:A,staleBatches:j},J=(h?1:0)+(y?1:0)+(B?1:0)+(N?1:0)+x.length+b.length+q.length+O.length+G.length+ce.length+C.length+v.length+A.length+j.length;return{empty:!1,doc:m,hasIndex:o,corruptedIndex:h,missingIndexWithMedia:y,corruptedFingerprints:B,corruptedUsageState:N,stickers:w,keptStickers:E,fps:P,issues:K,issueCount:J}},s=()=>{let o=i(),a={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(o.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:o.issues,repairedCounts:a,backupPath:null};let c=null,l=null,f=!1;if(t&&o.issueCount>0){let{doc:u,hasIndex:p,corruptedIndex:h,missingIndexWithMedia:m,corruptedFingerprints:y,keptStickers:w,fps:x,issues:b}=o;if(!h&&!m){if((b.missingMedia.length>0||b.extMismatches.length>0||b.duplicateIds.length>0||b.invalidNames.length>0||b.duplicateNames.length>0)&&u){if(p){let _=new Date().toISOString().replace(/[:.]/g,"-");c=ke.join(this.dataDir,`library.json.bak.${_}`),Oe(c,xe.readFileSync(this.indexPath))}let v=new Set,A=new Set,E=[];for(let _ of w){let I={..._},L=I._actualFile||null,D=I._origRecord||null,q=!!I._repairedExt;if(delete I._repairedExt,delete I._actualFile,delete I._origRecord,L){let G=`${I.hash}.${I.ext}`;if(L!==G){let j=ke.join(this.mediaDir,L),N=ke.join(this.mediaDir,G);if(!xe.existsSync(N))try{xe.renameSync(j,N),this._evictMediaLru(L)}catch{let z=D?{...D}:{...I};z.id&&v.add(String(z.id).trim()),z.name&&A.add(String(z.name).toLowerCase()),E.push(z);continue}}}let B=String(I.id||"").trim();(!B||v.has(B))&&(I.id=`stk_${Sr.randomBytes(6).toString("hex")}`,q=!0),v.add(I.id);let P="";try{P=Tt(I.name||"")}catch{P=`sticker_${I.id.slice(-6)}`}let O=an(G=>A.has(G),P);A.add(O.toLowerCase()),O!==I.name&&(I.name=O,q=!0),q&&(I.updatedAt=new Date().toISOString(),a.fixedMetadata++),E.push(I)}a.removedBrokenEntries=b.missingMedia.length,u.stickers=E,this._writeIndex(u),f=!0}if(b.orphanMedia.length>0){let v=new Date().toISOString().replace(/[:.]/g,"-");l=ke.join(this.dataDir,`orphan_media.bak.${v}`),xe.mkdirSync(l,{recursive:!0});for(let A of b.orphanMedia){let E=ke.join(this.mediaDir,A),_=ke.join(l,A);try{try{xe.renameSync(E,_)}catch{xe.copyFileSync(E,_),xe.unlinkSync(E)}this._evictMediaLru(A),a.removedOrphanMedia++,f=!0}catch{}}}if(y){let v=new Date().toISOString().replace(/[:.]/g,"-");try{Oe(ke.join(this.dataDir,`fingerprints.json.bak.${v}`),xe.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),a.resetCorruptedFingerprints=1,f=!0}else if(b.staleFingerprints.length>0||b.bloatedFingerprints.length>0){for(let v of b.staleFingerprints)delete x[v];this.writeFingerprints(x),a.prunedFingerprints=b.staleFingerprints.length,a.compactedFingerprints=b.bloatedFingerprints.length,f=!0}}if(b.corruptedUsageState||!h&&!m&&b.staleUsageItems.length>0){let C=h||m?null:new Set((u?u.stickers:w).map(A=>A.id)),v=Wt(this.dataDir,C,{resetOnCorrupt:!!b.corruptedUsageState});v.resetCorrupted&&(a.resetCorruptedUsageState=1,f=!0),v.pruned>0&&(a.prunedUsageItems=v.pruned,f=!0)}for(let C of b.staleBatches)try{xe.unlinkSync(ke.join(this.batchesDir,C)),a.cleanedBatches++,f=!0}catch{}}let d=t&&f?i():o;return{healthy:d.issueCount===0,hadIssues:o.issueCount>0,repaired:f,dataDir:this.dataDir,totalStickers:d.stickers.length,issueCount:d.issueCount,issues:d.issues,repairedCounts:a,backupPath:c,orphanBackupDir:l}};return t?(this._ensureDirs(),je(this.lockPath,s)):s()}_hasExistingMediaFiles(){if(!xe.existsSync(this.mediaDir))return!1;try{for(let t of xe.readdirSync(this.mediaDir))if(!Gi(t))try{if(xe.statSync(ke.join(this.mediaDir,t)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(t,{lang:r}={}){if(!t||xe.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let n=qe(r),i=ke.join(t,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),s=ke.join(t,"assets","starter","welcome_sticker.png"),o=xe.existsSync(i)?i:s;return xe.existsSync(o)?je(this.lockPath,()=>{if(xe.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let a=xe.readFileSync(o),c=rt(a);if(!c)return!1;let l=kr(a),f=ke.join(this.mediaDir,`${l}.${c}`);xe.existsSync(f)||Oe(f,a);let d=new Date().toISOString(),u=this._emptyIndex();return u.seededStarter=!0,u.stickers.push({id:`stk_${l.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:l,dhash:null,ext:c,animated:!1,width:256,height:256,bytes:a.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:d,updatedAt:d}),this._writeIndex(u),!0}):!1}};import Kl from"node:crypto";import Ye from"node:fs";import Le from"node:path";import{createRequire as Qa}from"module";var ec=Qa("/"),Lt,tc,rc;try{Lt=ec("worker_threads"),tc=Lt.Worker,rc=Lt.isMarkedAsUntransferable}catch{}var Ce=Uint8Array,He=Uint16Array,wn=Int32Array,Ar=new Ce([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),_r=new Ce([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),pn=new Ce([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ki=function(e,t){for(var r=new He(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new wn(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},Lt=Ki(Ar,2),Vi=Lt.b,gn=Lt.r;Vi[28]=258,gn[258]=28;var Xi=Ki(_r,0),nc=Xi.b,zi=Xi.r,mn=new He(32768);for(Ee=0;Ee<32768;++Ee)ct=(Ee&43690)>>1|(Ee&21845)<<1,ct=(ct&52428)>>2|(ct&13107)<<2,ct=(ct&61680)>>4|(ct&3855)<<4,mn[Ee]=((ct&65280)>>8|(ct&255)<<8)>>1;var ct,Ee,nt=(function(e,t,r){for(var n=e.length,i=0,s=new He(t);i<n;++i)e[i]&&++s[e[i]-1];var o=new He(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(r){a=new He(1<<t);var c=15-t;for(i=0;i<n;++i)if(e[i])for(var l=i<<4|e[i],f=t-e[i],d=o[e[i]-1]++<<f,u=d|(1<<f)-1;d<=u;++d)a[mn[d]>>c]=l}else for(a=new He(n),i=0;i<n;++i)e[i]&&(a[i]=mn[o[e[i]-1]++]>>15-e[i]);return a}),mt=new Ce(288);for(Ee=0;Ee<144;++Ee)mt[Ee]=8;var Ee;for(Ee=144;Ee<256;++Ee)mt[Ee]=9;var Ee;for(Ee=256;Ee<280;++Ee)mt[Ee]=7;var Ee;for(Ee=280;Ee<288;++Ee)mt[Ee]=8;var Ee,Zt=new Ce(32);for(Ee=0;Ee<32;++Ee)Zt[Ee]=5;var Ee,ic=nt(mt,9,0),sc=nt(mt,9,1),oc=nt(Zt,5,0),ac=nt(Zt,5,1),fn=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},Je=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},un=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},vn=function(e){return(e+7)/8|0},Pt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new Ce(e.subarray(t,r))};var cc=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ie=function(e,t,r){var n=new Error(t||cc[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ie),!r)throw n;return n},lc=function(e,t,r,n){var i=e.length,s=n?n.length:0,o=i*8,a=!r,c=t.i,l=a||c!=2,f=t.f||0,d=t.p||0,u=t.b||0,p=t.l,h=t.d,m=t.m,y=t.n;if(!i||f&&!p)return a?new Ce(0):r.subarray(0,t.b||0);a&&(r=new Ce(i*3));var w=function(V){var H=r.length;if(V>H){var he=new Ce(Math.max(H*2,V));he.set(r),r=he}};do{if(!p){f=Je(e,d,1);var x=Je(e,d+1,3);if(d+=3,x)if(x==1)p=sc,h=ac,m=9,y=5;else if(x==2){var A=Je(e,d,31)+257,E=Je(e,d+10,15)+4,_=A+Je(e,d+5,31)+1;d+=14;for(var I=new Ce(_),L=new Ce(19),D=0;D<E;++D)L[pn[D]]=Je(e,d+D*3,7);d+=E*3;for(var q=fn(L),B=(1<<q)-1,P=nt(L,q,1),D=0;D<_;){var O=P[Je(e,d,B)];d+=O&15;var b=O>>4;if(b<16)I[D++]=b;else{var G=0,j=0;for(b==16?(j=3+Je(e,d,3),d+=2,G=I[D-1]):b==17?(j=3+Je(e,d,7),d+=3):b==18&&(j=11+Je(e,d,127),d+=7);j--;)I[D++]=G}}var N=I.subarray(0,A),z=I.subarray(A);m=fn(N),y=fn(z),p=nt(N,m,1),h=nt(z,y,1)}else Ie(1);else{var b=vn(d)+4,C=e[b-4]|e[b-3]<<8,v=b+C;if(v>i){c&&Ie(0);break}l&&w(u+C),r.set(e.subarray(b,Math.min(v,b+r.length-u)),u),t.b=u+=C,t.p=d=v*8,t.f=f;continue}if(d>o){c&&Ie(0);break}}l&&w(u+131072);for(var ce=(1<<m)-1,K=(1<<y)-1,J=d;;J=d){var G=p[un(e,d)&ce],T=G>>4;if(d+=G&15,d>o){c&&Ie(0);break}if(G||Ie(2),T<256)r[u++]=T;else if(T==256){J=d,p=null;break}else{var S=T-254;if(T>264){var D=T-257,R=Ar[D];S=Je(e,d,(1<<R)-1)+Vi[D],d+=R}var ne=h[un(e,d)&K],le=ne>>4;ne||Ie(3),d+=ne&15;var z=nc[le];if(le>3){var R=_r[le];z+=un(e,d)&(1<<R)-1,d+=R}if(d>o){c&&Ie(0);break}l&&w(u+131072);var te=u+S;if(u<z){var ie=s-z,re=Math.min(z,te);for(ie+u<0&&Ie(3);u<re;++u)r[u]=n[ie+u]}for(;u<te;++u)r[u]=r[u-z]}}t.l=p,t.p=J,t.b=u,t.f=f,p&&(f=1,t.m=m,t.d=h,t.n=y)}while(!f&&(l||u<r.length));return u!=r.length&&a?Pt(r,0,u):r.subarray(0,u)},lt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},Vt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},dn=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var o=i&&r[0].s,a=new Ce(o+1);return a[o]=1,{t:a,l:1}}r.sort(function(A,E){return A.f-E.f}),r.push({s:-1,f:25001});var c=r[0],l=r[1],f=0,d=1,u=2;for(r[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=r[r[f].f<r[u].f?f++:u++],l=r[f!=d&&r[f].f<r[u].f?f++:u++],r[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=s[0].s,n=1;n<i;++n)s[n].s>p&&(p=s[n].s);var h=new He(p+1),m=yn(r[d-1],h,0);if(m>t){var n=0,y=0,w=m-t,x=1<<w;for(s.sort(function(E,_){return h[_.s]-h[E.s]||E.f-_.f});n<i;++n){var b=s[n].s;if(h[b]>t)y+=x-(1<<m-h[b]),h[b]=t;else break}for(y>>=w;y>0;){var C=s[n].s;h[C]<t?y-=1<<t-h[C]++-1:++n}for(;n>=0&&y;--n){var v=s[n].s;h[v]==t&&(--h[v],++y)}m=t}return{t:new Ce(h),l:m}},yn=function(e,t,r){return e.s==-1?Math.max(yn(e.l,t,r+1),yn(e.r,t,r+1)):t[e.s]=r},Hi=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new He(++t),n=0,i=e[0],s=1,o=function(c){r[n++]=c},a=1;a<=t;++a)if(e[a]==i&&a!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=e[a]}return{c:r.subarray(0,n),n:t}},Xt=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},Ji=function(e,t,r){var n=r.length,i=vn(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},Yi=function(e,t,r,n,i,s,o,a,c,l,f){lt(t,f++,r),++i[256];for(var d=dn(i,15),u=d.t,p=d.l,h=dn(s,15),m=h.t,y=h.l,w=Hi(u),x=w.c,b=w.n,C=Hi(m),v=C.c,A=C.n,E=new He(19),_=0;_<x.length;++_)++E[x[_]&31];for(var _=0;_<v.length;++_)++E[v[_]&31];for(var I=dn(E,7),L=I.t,D=I.l,q=19;q>4&&!L[pn[q-1]];--q);var B=l+5<<3,P=Xt(i,mt)+Xt(s,Zt)+o,O=Xt(i,u)+Xt(s,m)+o+14+3*q+Xt(E,L)+2*E[16]+3*E[17]+7*E[18];if(c>=0&&B<=P&&B<=O)return Ji(t,f,e.subarray(c,c+l));var G,j,N,z;if(lt(t,f,1+(O<P)),f+=2,O<P){G=nt(u,p,0),j=u,N=nt(m,y,0),z=m;var ce=nt(L,D,0);lt(t,f,b-257),lt(t,f+5,A-1),lt(t,f+10,q-4),f+=14;for(var _=0;_<q;++_)lt(t,f+3*_,L[pn[_]]);f+=3*q;for(var K=[x,v],J=0;J<2;++J)for(var T=K[J],_=0;_<T.length;++_){var S=T[_]&31;lt(t,f,ce[S]),f+=L[S],S>15&&(lt(t,f,T[_]>>5&127),f+=T[_]>>12)}}else G=ic,j=mt,N=oc,z=Zt;for(var _=0;_<a;++_){var R=n[_];if(R>255){var S=R>>18&31;Vt(t,f,G[S+257]),f+=j[S+257],S>7&&(lt(t,f,R>>23&31),f+=Ar[S]);var ne=R&31;Vt(t,f,N[ne]),f+=z[ne],ne>3&&(Vt(t,f,R>>5&8191),f+=_r[ne])}else Vt(t,f,G[R]),f+=j[R]}return Vt(t,f,G[256]),f+j[256]},fc=new wn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Jt=new Ce(0),uc=function(e,t,r,n,i,s){var o=s.z==null?e.length:s.z,a=new Ce(n+o+5*(1+Math.ceil(o/7e3))+i),c=a.subarray(n,a.length-i),l=s.l,f=(s.r||0)&7,d=s.w||0;if(t){f&&(c[0]=s.r>>3);for(var u=fc[t-1],p=u>>13,h=u&8191,m=(1<<r)-1,y=s.p||new He(32768),w=s.h||new He(m+1),x=Math.ceil(r/3),b=2*x,C=function(pe){return(e[pe]^e[pe+1]<<x^e[pe+2]<<b)&m},v=new wn(25e3),A=new He(288),E=new He(32),_=0,I=0,L=s.i||0,D=0,q=d;L+2<o;++L){var B=C(L),P=L&32767,O=w[B];if(y[P]=O,w[B]=P,d<=L){var G=o-L;if((_>7e3||D>24576)&&(G>423||!l)){f=Yi(e,c,0,v,A,E,I,D,q,L-q,f),D=_=I=0,q=L;for(var j=0;j<286;++j)A[j]=0;for(var j=0;j<30;++j)E[j]=0}var N=2,z=0,ce=h,K=P-O&32767;if(G>2&&B==C(L-K))for(var J=Math.min(p,G)-1,T=Math.min(32767,L),S=Math.min(258,G);K<=T&&--ce&&P!=O;){if(e[L+N]==e[L+N-K]){for(var R=0;R<S&&e[L+R]==e[L+R-K];++R);if(R>N){if(N=R,z=K,R>J)break;for(var ne=Math.min(K,R-2),le=0,j=0;j<ne;++j){var te=L-K+j&32767,ie=y[te],re=te-ie&32767;re>le&&(le=re,O=te)}}}P=O,O=y[P],K+=P-O&32767}if(z){v[D++]=268435456|gn[N]<<18|zi[z];var V=gn[N]&31,H=zi[z]&31;I+=Ar[V]+_r[H],++A[257+V],++E[H],d=L+N,++_}else v[D++]=e[L],++A[e[L]]}}for(L=Math.max(L,d);L<o;++L)v[D++]=e[L],++A[e[L]];f=Yi(e,c,l,v,A,E,I,D,q,L-q,f),l||(s.r=f&7|c[f/8|0]<<3,f-=7,s.h=w,s.p=y,s.i=L)}else{for(var he=Math.max(o,d+l),L=d;L<he;L+=65535){var X=L+65535;X>=o&&(c[f/8|0]=l,X=o),f=Ji(c,f+1,e.subarray(L,X))}s.i=o}return Pt(a,0,n+vn(f)+i)},dc=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),hc=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=dc[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var pc=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new Ce(s.length+e.length);o.set(s),o.set(e,s.length),e=o,i.w=s.length}return uc(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},Sn=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var It=function(e,t){return e[t]|e[t+1]<<8},Et=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},hn=function(e,t){return Et(e,t)+Et(e,t+4)*4294967296},Be=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},gt=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function gc(e,t){return pc(e,t||{},0,0)}var mc=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new Ce(32768),this.p=new Ce(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Ie(5),this.d&&Ie(4),!this.p.length)this.p=t;else if(t.length){var r=new Ce(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=lc(this.p,this.s,this.o);if(this.ondata(Pt(n,r,this.s.b),this.d),this.o=new Ce(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new Ce(524288)),this.o.set(i),this.s.b=32768}this.p=Pt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var Zi=function(e,t,r,n){for(var i in e){var s=e[i],o=t+i,a=n;Array.isArray(s)&&(a=Sn(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[o]=[s,a]:(r[o+="/"]=[new Ce(0),a],Zi(s,o,r,n))}},qi=typeof TextEncoder<"u"&&new TextEncoder,xn=typeof TextDecoder<"u"&&new TextDecoder,yc=0;try{xn.decode(Jt,{stream:!0}),yc=1}catch{}var xc=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:Pt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function Er(e,t){if(t){for(var r=new Ce(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(qi)return qi.encode(e);for(var i=e.length,s=new Ce(e.length+(e.length>>1)),o=0,a=function(f){s[o++]=f},n=0;n<i;++n){if(o+5>s.length){var c=new Ce(o+8+(i-n<<1));c.set(s),s=c}var l=e.charCodeAt(n);l<128||t?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++n)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return Pt(s,0,o)}function Qt(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(xn)return xn.decode(e);var i=xc(e),s=i.s,r=i.r;return r.length&&Ie(8),s}}var bc=function(e,t,r){return t?Qt(e):r?r(e):Qt(e,!0)},wc=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var vc=function(e,t,r,n,i,s){var o=n==4294967295,a=i==4294967295,c=s==4294967295,l=t+r,f=o+a+c;if(f){for(;t+4<l;t+=4+It(e,t+2))if(It(e,t)==1)return[o?hn(e,t+4+8*a):n,a?hn(e,t+4):i,c?hn(e,t+4+8*(a+o)):s,1]}return[n,i,s,0]},Qi=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Ie(9),t},bn=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},Wi=function(e,t,r,n,i,s,o,a){var c=n.length,l=a&&a.length,f=r.extra,d=r.size;f&&f[1]&&Ie(9),Be(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var u=new Date(r.mtime==null?Date.now():r.mtime),p=u.getFullYear()-1980;if((p<0||p>119)&&Ie(10),Be(e,t,p<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),t+=4,s>=0){var h=bn(d,s,o);if(h){var m=new Ce(h-4);f=Sn(f||{},{1:m}),gt(m,0,d),gt(m,8,s),o>=0&&(gt(m,16,o),o=4294967295),d=s=4294967295}Be(e,t,r.crc),Be(e,t+4,s),Be(e,t+8,d)}Be(e,t+12,c),Be(e,t+14,Qi(f)),t+=16,o>=0&&(Be(e,t,l),Be(e,t+6,r.attrs),Be(e,t+10,o),t+=14),e.set(n,t),t+=c;for(var y in f){var w=f[y],x=w.length;Be(e,t,+y),Be(e,t+2,x),e.set(w,t+4),t+=4+x}return l&&(e.set(a,t),t+=l),t},Sc=function(e,t){return e>65535||t>4294967295?98:22},kc=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Be(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,gt(e,t+24,n),gt(e,t+32,n),gt(e,t+40,i),gt(e,t+48,s),Be(e,t+56,117853008),gt(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Be(e,t,101010256),Be(e,t+8,n),Be(e,t+10,n),Be(e,t+12,i),Be(e,t+16,s)};function es(e,t){t||(t={});var r=Object.create(null),n=[];Zi(e,"",r,t);var i=0,s=0;for(var o in r){var a=r[o],c=a[0],l=a[1],f=l.level==0?0:8,d=Er(o),u=d.length,p=l.comment,h=p&&Er(p),m=h?h.length:0,y=Qi(l.extra);u>65535&&Ie(11),m>65535&&Ie(15);var w=f?gc(c,l):c,x=w.length,b=hc();b.p(c),n.push(Sn(l,{size:c.length,crc:b.d(),c:w,f:d,m:h,u:u!=o.length||h&&p.length!=m,o:i,compression:f}));var C=30+u+y+bn(c.length,x,-1)+x;s+=C+46+u+y+bn(c.length,x,i)+m,i+=C}for(var v=new Ce(s+Sc(n.length,i)),A=i,E=s-i,_=0;_<n.length;++_){var d=n[_];v.set(d.c,Wi(v,d.o,d,d.f,d.u,d.c.length,-1)),i=Wi(v,i,d,d.f,d.u,d.c.length,d.o,d.m)}return kc(v,i,0,n.length,E,A),v}var kn=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var ts=(function(){function e(){var t=this;this.i=new mc(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var rs=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:kn},this.c=0,this.p=Jt}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Ie(5),this.p||Ie(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var o=0,a=0,c=void 0,l=void 0;this.p.length?t.length?(l=new Ce(this.p.length+t.length),l.set(this.p),l.set(t,this.p.length)):l=this.p:l=t;for(var f=l.length,d=this.c,u=d&&this.d,p=function(){var w=Et(l,a);if(w==67324752){o=1,c=a,h.d=null,h.c=0;var x=It(l,a+6),b=It(l,a+8),C=x&2048,v=x&8,A=It(l,a+26),E=It(l,a+28);if(f>a+30+A+E){var _=[];h.k[1]=h.k[0],h.k[0]=_,o=2;var I=wc(Et(l,a+10)),L=Et(l,a+18),D=Et(l,a+22),q=bc(l.subarray(a+30,a+=30+A),C,h.filenameDecoder),B=vc(l,a,E,L,D,0),P=B[0],O=B[1],G=B[3];v&&(P=-1-G),a+=E,h.c=P;var j,N={name:q,compression:b,mtime:I,start:function(){if(N.ondata||Ie(5),!P)N.ondata(null,Jt,!0);else{var z=n.o[b];z||N.ondata(Ie(14,"unknown compression type "+b,1),null,null),j=P<0?new z(q):new z(q,P,O),j.ondata=function(T,S,R){N.ondata(T,S,R)};for(var ce=0,K=_;ce<K.length;ce++){var J=K[ce];j.push(J,!1)}n.k[0]==_&&n.c?n.d=j:j.push(Jt,!0)}},terminate:function(){j&&j.terminate&&j.terminate()}};P>=0&&(N.size=P,N.originalSize=O),h.onfile(N)}return"break"}else if(d){if(w==134695760)return c=a+=12+(d==-2&&8),o=3,h.c=0,"break";if(w==33639248)return c=a,o=3,h.c=0,"break"}},h=this;a<f-4;++a){var m=p();if(m==="break")break}if(this.p=Jt,d<0){var y=o?l.subarray(0,c-12-(d==-2&&8)-(Et(l,c-16)==134695760&&4)):l.subarray(0,a);u?u.push(y,!!o):this.k[+(o==2)].push(y)}if(t=l.subarray(a),o<2){this.p=t;break}}r&&(this.c&&Ie(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var Br=Jr(Js(),1),ho=Jr(io(),1),Wn=Jr(oo(),1);import Bl from"node:zlib";function Tr(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function Mr(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let o=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(o))return null;n[s]=o>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),o=parseInt(s.slice(0,2),16),a=parseInt(s.slice(2,4),16),c=parseInt(s.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(a)&&!Number.isNaN(c)&&(i=[o,a,c])}return{words:n,rgb:i}}function zn(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return Tr(r[0]^n[0])+Tr(r[1]^n[1])+Tr(r[2]^n[2])+Tr(r[3]^n[3])}function Hn(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,o=new Uint8Array(t*r*3);for(let a=0;a<r;a++){let c=Math.floor(a*i/r),l=Math.max(c+1,Math.floor((a+1)*i/r)),f=Math.max(1,Math.floor((l-c)/8));for(let d=0;d<t;d++){let u=Math.floor(d*n/t),p=Math.max(u+1,Math.floor((d+1)*n/t)),h=Math.max(1,Math.floor((p-u)/8)),m=0,y=0,w=0,x=0;for(let v=c;v<l;v+=f){let A=v*n;for(let E=u;E<p;E+=h){let _=A+E<<2,I=s[_+3];if(I===255)m+=s[_],y+=s[_+1],w+=s[_+2];else if(I===0)m+=255,y+=255,w+=255;else{let L=I/255,D=255*(1-L);m+=s[_]*L+D,y+=s[_+1]*L+D,w+=s[_+2]*L+D}x++}}let b=(a*t+d)*3,C=x>0?1/x:1;o[b]=Math.round(m*C),o[b+1]=Math.round(y*C),o[b+2]=Math.round(w*C)}}return o}function Yn(e){return Hn(e,16,16)}function co(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function Gn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function Lr(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),o=new Uint16Array(16);for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){i.fill(0),s.fill(0),o.fill(0);let l=0,f=0,d=0,u=0,p=0,h=0,m=0,y=0,w=0,x=0,b=Math.max(0,-a),C=Math.min(16,16-a),v=Math.max(0,-c),A=Math.min(16,16-c);for(let P=b;P<C;P++){let O=P+a,G=P>>2;for(let j=v;j<A;j++){let N=j+c,z=(P*16+j)*3,ce=(O*16+N)*3,K=e[z],J=e[z+1],T=e[z+2],S=t[ce],R=t[ce+1],ne=t[ce+2];d+=K,u+=J,p+=T,h+=S,m+=R,y+=ne;let le=Math.abs(K-S),te=Math.abs(J-R),ie=Math.abs(T-ne),re=(le+te+ie)/3,V=K-J,H=S-R,he=T-(K+J>>1),X=ne-(S+R>>1),pe=(Math.abs(V-H)+Math.abs(he-X))*.5;l+=re,f+=pe,le+te+ie>96&&w++;let _e=G<<2|j>>2;i[_e]+=re,s[_e]+=pe,o[_e]++,x++}}let E=l/x,_=f/x,I=Math.max(Math.abs(d-h),Math.abs(u-m),Math.abs(p-y))/x,L=w/x,D=0,q=0;for(let P=0;P<16;P++){if(o[P]<6)continue;let O=i[P]/o[P],G=s[P]/o[P];O>D&&(D=O),G>q&&(q=G)}let B=E+D*.45+_*.5+(c===0&&a===0?0:.25);(!n||B<n.score)&&(n={score:B,dx:c,dy:a,globalRgbMad:E,chromaMad:_,maxChannelMeanDiff:I,peakBlockMad:D,peakBlockChroma:q,outlierRatio:L})}return n}var Pr={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function ao(e,t,r=Pr){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let f=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(f>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:f}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let f=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(f>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:f}}let n=e._parsedDHash||Mr(e.dhash),i=t._parsedDHash||Mr(t.dhash),s=zn(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let o=e._grids||(e.grids||[]).map(Gn).filter(Boolean),a=t._grids||(t.grids||[]).map(Gn).filter(Boolean);if(o.length===0||a.length===0){if(n?.rgb&&i?.rgb){let f=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(f>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:f}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&o.length!==a.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let c=Math.min(o.length,a.length),l=null;for(let f=0;f<c;f++){let d=Lr(o[f],a[f]);if((!l||d.score>l.score)&&(l=d),d.chromaMad>r.maxChromaMad||d.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:f,dhashDist:s,metrics:d};if(d.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:f,dhashDist:s,metrics:d};if(d.peakBlockMad>r.maxPeakBlockMad||d.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:f,dhashDist:s,metrics:d};if(d.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:f,dhashDist:s,metrics:d}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:l}}var Ir=class{constructor(t=[],r=Pr){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:Mr(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:Gn(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),o=this.thresholds.maxDHashDist,a=!!s.animated,c=s.aspect||0;for(let l=0;l<this.entries.length;l++){let f=this.entries[l];if(!!f.animated!==a||c>0&&f.aspect>0&&Math.abs(c-f.aspect)/Math.max(c,f.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&f._parsedDHash&&zn(s._parsedDHash,f._parsedDHash)>o)continue;let d=ao(s,f,this.thresholds);if((d.duplicate||d.reason==="gif_keyframe_count_mismatch")&&a&&n&&(!s.fullKeyframes||!f.fullKeyframes)){if(!s.fullKeyframes&&i){let u=n(i());u&&(Object.assign(s,u),delete s._grids),this._prepare(s)}if(!f.fullKeyframes&&f._getBuffer){let u=n(f._getBuffer());u&&(Object.assign(f,u),delete f._grids),this._prepare(f)}d=ao(s,f,this.thresholds)}if(d.duplicate)return d}return{duplicate:!1,reason:"unique"}}};var Fr=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,Dl={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function Nl(e){if(!Buffer.isBuffer(e)||e.length<20)throw new Error("Truncated WebP header");if(e.toString("ascii",0,4)!=="RIFF"||e.toString("ascii",8,12)!=="WEBP")throw new Error("Invalid WebP container signature");let t=e.readUInt32LE(4);if(t<13||8+t>e.length)throw new Error("Truncated WebP RIFF payload");let r=8+t,n=12,i=0,s=0,o=!1;for(;n+8<=r;){let a=e.toString("ascii",n,n+4),c=e.readUInt32LE(n+4);if(n+8+c>r)throw new Error("Truncated WebP chunk");if(a==="VP8X"){if(c<10)throw new Error("Invalid WebP VP8X chunk size");o=!!(e[n+8]&2),i=1+(e[n+12]|e[n+13]<<8|e[n+14]<<16),s=1+(e[n+15]|e[n+16]<<8|e[n+17]<<16);break}if(a==="VP8 "){if(c<10)throw new Error("Invalid WebP VP8 chunk size");if(!((e[n+8]&1)===0)||e[n+11]!==157||e[n+12]!==1||e[n+13]!==42)throw new Error("Invalid WebP VP8 keyframe header");i=e.readUInt16LE(n+14)&16383,s=e.readUInt16LE(n+16)&16383;break}if(a==="VP8L"){if(c<5||e[n+8]!==47)throw new Error("Invalid WebP VP8L header");let l=e.readUInt32LE(n+9);i=(l&16383)+1,s=(l>>14&16383)+1;break}n+=8+c+(c&1)}if(i<=0||s<=0||i>ft||s>ft||i*s>Dr)throw new Error("Invalid or oversized WebP dimensions");return{width:i,height:s,animated:o}}function Fl(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let o=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let a=0;a<8;a++){let c=o+Math.min(t-1,Math.floor((a+.5)*t/8))<<2;n[i++]=e[c],n[i++]=e[c+1],n[i++]=e[c+2]}}return n}function qn(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function po(e,t,r,n=0){if(!e||typeof e!="object")throw new Error(`Invalid GIF frame metadata at frame ${n}`);let{x:i,y:s,width:o,height:a}=e;if(!Number.isInteger(i)||!Number.isInteger(s)||!Number.isInteger(o)||!Number.isInteger(a)||i<0||s<0||o<=0||a<=0||i+o>t||s+a>r)throw new Error(`GIF frame ${n} bounds exceed canvas dimensions (out of bounds)`)}function lo(e,t,r,n,i,s,o,a,c,l,f){let d=e.frameInfo(t);po(d,r,n,t),d.disposal===3&&o.set(i);let{x:u,y:p,width:h,height:m}=d,y=Math.min(r,u+h),w=Math.min(n,p+m);if(h===r&&m===n)c.fill(0);else for(let x=p;x<w;x++)c.fill(0,x*r+u,x*r+y);e.decodeAndBlitFrameRGBA(t,a);for(let x=p;x<w;x++){let b=x*r;for(let C=u;C<y;C++){let v=b+C;a[(v<<2)+3]>0&&(s[v]=c[v])}}if(f(d),d.disposal===2){let x=d.transparent_index===null||d.transparent_index<0?l:0;for(let b=p;b<w;b++)s.fill(x,b*r+u,b*r+y)}else d.disposal===3&&i.set(o)}function Rl(e){if(!Fr||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}var ft=16384,Dr=36e6,Ul=1e3,fo=16e7;function jl(e){if(!Buffer.isBuffer(e)||e.length<29)throw new Error("Truncated PNG header");if(e.readUInt32BE(8)!==13||e.toString("ascii",12,16)!=="IHDR")throw new Error("Invalid PNG header (missing IHDR)");return{width:e.readUInt32BE(16),height:e.readUInt32BE(20),bitDepth:e[24],colorType:e[25],compression:e[26],filter:e[27],interlace:e[28]}}var uo=[[0,8,0,8],[4,8,0,8],[0,4,4,8],[2,4,0,4],[0,2,2,4],[1,2,0,2],[0,1,1,2]];function $l(e,t,r,n){let s=r*(n===6?4:n===2?3:n===4?2:1),o=0;for(let a=0;a<uo.length;a++){let[c,l,f,d]=uo[a],u=e>c?Math.ceil((e-c)/l):0,p=t>f?Math.ceil((t-f)/d):0;u>0&&p>0&&(o+=p*(1+Math.ceil(u*s/8)))}return o}function Gl(e,t){let{width:r,height:n,bitDepth:i,colorType:s,compression:o,filter:a,interlace:c}=t;if(o!==0||a!==0||c!==0&&c!==1)throw new Error("Unsupported or invalid PNG IHDR parameters");let l=s===0?[1,2,4,8,16]:s===3?[1,2,4,8]:s===2||s===4||s===6?[8,16]:null;if(!l||!l.includes(i))throw new Error("Invalid PNG bit depth or color type");let f=8,d=0,u=0,p=!1,h=c===1?[]:null;for(;f<e.length;){if(f+8>e.length)throw new Error("Truncated PNG chunk header");let m=e.readUInt32BE(f),y=e.toString("ascii",f+4,f+8);if(m>2147483647||f+12+m>e.length)throw new Error(`Truncated PNG ${y} chunk`);if(y==="IHDR"){if(d++,d>1)throw new Error("Invalid PNG: duplicate IHDR chunk");if(f!==8||m!==13)throw new Error("Invalid PNG: misplaced or malformed IHDR chunk")}else if(y==="IDAT")u++,h&&m>0&&h.push(e.subarray(f+8,f+8+m));else if(y==="IEND"){if(m!==0)throw new Error("Invalid PNG IEND chunk");p=!0;break}f+=12+m}if(d!==1||u===0||!p)throw new Error("Corrupted PNG chunk structure");if(c===1){let m=$l(r,n,i,s),y=Math.min(Dr*8+ft*8,Math.max(64,m+64));if(m>y)throw new Error("Adam7 PNG uncompressed size exceeds safety limit");let w=h.length===1?h[0]:Buffer.concat(h),x;try{x=Bl.inflateSync(w,{maxOutputLength:y})}catch(b){throw b?.code==="ERR_BUFFER_TOO_LARGE"?new Error("Adam7 PNG uncompressed payload exceeds safety limit"):b}if(x.length<m)throw new Error("Truncated Adam7 PNG image data")}}function zl(e){if(!Buffer.isBuffer(e)||e.length<24)return null;let t=e.toString("ascii",0,6);if(t!=="GIF87a"&&t!=="GIF89a")return null;let r=13,n=e[10];if(n&128&&(r+=3*(1<<(n&7)+1)),r>=e.length)return null;let i=s=>{let o=s;for(;o<e.length;){let a=e[o++];if(a===0)return o;o+=a}return-1};for(;r<e.length;){let s=e[r];if(s===33){if(r+2>=e.length)return null;let o=i(r+2);if(o<0)return null;r=o}else if(s===44){if(r+10>=e.length)return null;let o=e[r+9],a=r+10;if(o&128&&(a+=3*(1<<(o&7)+1)),a>=e.length)return null;a++;let c=i(a);return c<0||c>e.length?null:Buffer.concat([e.subarray(0,c),Buffer.from([59])])}else return null}return null}function Hl(e,t=3,{densePeaks:r=!1,salvageFirstFrame:n=!1}={}){let i;try{i=new Wn.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength))}catch(B){if(n){let P=zl(e);if(P)i=new Wn.GifReader(new Uint8Array(P.buffer,P.byteOffset,P.byteLength)),e=P;else throw B}else throw B}let{width:s,height:o}=i;if(s<=0||o<=0||s>ft||o>ft||s*o>16e6)throw new Error("GIF dimensions exceed safety limit");let a=Rl(e),c=i.numFrames();if(c<=0)throw new Error("GIF contains no frames");if(c>Ul)throw new Error("GIF frame count exceeds safety limit");let l=Math.max(1,Math.min(c,Math.floor(fo/Math.max(1,s*o)))),f=!!(r&&l>1&&s*o*c<=fo),d=0;for(let B=0;B<c;B++){let P=i.frameInfo(B);n||po(P,s,o,B);let O=P?.delay||0;d+=(O>0?O:6)*10}let u=s*o>5e5?6:12,p;if(t<=1||l<=1)p=[0];else if(l<=(f?s*o>5e5?6:16:t))p=Array.from({length:l},(B,P)=>P);else{let B=f?Math.min(l,u):Math.min(l,t>=3?6:t),P=new Set([0]);for(let O=1;O<B;O++)P.add(f?Math.min(l-1,Math.round(O*(l-1)/B)):Math.min(l-1,Math.floor(O*l/B)));p=Array.from(P).sort((O,G)=>O-G)}let h=!n&&l>1?l<=3?l-1:Math.min(l-1,Math.floor(5*l/6)):0,m=f&&l>1?l-1:Math.min(l-1,Math.max(h,...p)),y=new Uint8Array(s*o*4),w=new Uint32Array(y.buffer),x=new Uint8Array(s*o*4),b=new Uint8Array(s*o*4),C=new Uint32Array(b.buffer),v=new Set(p),A=[],E=f&&l>1,_=E?l:0,I=E?new Array(_):null,L=E?new Float64Array(_):null,D=E?new Float64Array(_):null,q=!1;for(let B=0;B<=m;B++)try{lo(i,B,s,o,y,w,x,b,C,a,P=>{if(E){let O=Fl(y,s,o);I[B]=O;let G=P.delay||0;L[B]=(G>0?G:6)*10,D[B]=B>0?qn(O,I[B-1]):0}v.has(B)&&A.push({width:s,height:o,frameIdx:B,stepMad:E?D[B]:0,dwellRatio:1,data:new Uint8Array(y)})})}catch(P){if(n&&B>0&&A.length>0){q=!0;break}throw P}if(E&&!q&&I.length>1){let B=Math.max(1,Math.floor(_/48)),P=[];for(let N=0;N<_;N+=B)P.push(N);let O=d/c||60,G=new Float64Array(_),j=new Array(_);for(let N=0;N<_;N++){let z=0,ce=I[N];for(let S=0;S<P.length;S++){let R=P[S];qn(ce,I[R])<5&&(z+=L[R]*B)}let K=Math.max(1,z/O);G[N]=K;let J=N>0?qn(ce,I[0]):0,T=1/(1+Math.max(0,D[N]-2.2)*.14);j[N]={idx:N,diff0:J,stepMad:D[N],dwellRatio:K,score:J*T*Math.min(2.6,Math.sqrt(K))}}for(let N of A)typeof N.frameIdx=="number"&&N.frameIdx>=0&&N.frameIdx<_&&(N.dwellRatio=G[N.frameIdx]);if(_>16){let N=Math.max(2,Math.floor(_/10)),z=[],ce=j.slice(1).filter(K=>K&&K.diff0>=3.5).sort((K,J)=>J.score-K.score);for(let K of ce){if(z.length>=4)break;v.has(K.idx)||z.some(J=>Math.abs(J.idx-K.idx)<N)||z.push(K)}if(z.length>0){let K=new Map(z.map(T=>[T.idx,T])),J=Math.min(l-1,Math.max(...K.keys()));w.fill(0),x.fill(0);for(let T=0;T<=J;T++)lo(i,T,s,o,y,w,x,b,C,a,()=>{let S=K.get(T);S&&A.push({width:s,height:o,frameIdx:T,stepMad:S.stepMad||0,dwellRatio:S.dwellRatio||1,data:new Uint8Array(y)})});A.sort((T,S)=>(T.frameIdx??0)-(S.frameIdx??0))}}}return{width:s,height:o,animated:c>1,frameCount:c,durationMs:d,samples:A}}function Kn(e,{maxGifSamples:t=3,densePeaks:r=!1,salvageFirstFrame:n=!1}={}){let i=rt(e);if(!i)throw new Error("Unsupported image format");if(i==="png"){let s=jl(e),{width:o,height:a}=s;if(o<=0||a<=0||o>ft||a>ft||o*a>Dr)throw new Error("PNG dimensions exceed safety limit");Gl(e,s);let c=Br.PNG.sync.read(e);return{ext:i,width:c.width,height:c.height,animated:!1,samples:[{width:c.width,height:c.height,data:c.data}]}}if(i==="jpg"){let s=ho.default.decode(e,{useTArray:!0,formatAsRGBA:!0,maxResolutionInMP:36,maxMemoryUsageInMB:192});if(!s||s.width<=0||s.height<=0||s.width>ft||s.height>ft||s.width*s.height>Dr)throw new Error("JPEG dimensions exceed safety limit");return{ext:i,width:s.width,height:s.height,animated:!1,samples:[{width:s.width,height:s.height,data:s.data}]}}if(i==="gif")return{ext:i,...Hl(e,t,{densePeaks:r,salvageFirstFrame:n})};if(i==="webp")return{ext:i,...Nl(e),samples:[]};throw new Error(`Unknown image format: ${i}`)}function Yl(e){let t=Hn(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let d=0;d<81;d++){let u=t[d*3],p=t[d*3+1],h=t[d*3+2];n+=u,i+=p,s+=h,r[d]=.299*u+.587*p+.114*h}let o=0,a=0,c=0,l=0;for(let d=0;d<8;d++)for(let u=0;u<8;u++){let p=d*8+u,h=r[d*9+u]>r[d*9+u+1]?1:0,m=r[d*9+u]>r[(d+1)*9+u]?1:0;p<32?(o=(o<<1|h)>>>0,c=(c<<1|m)>>>0):(a=(a<<1|h)>>>0,l=(l<<1|m)>>>0)}let f=[n/81,i/81,s/81].map(d=>Math.max(0,Math.min(255,Math.round(d))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+a.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+":"+f}function Rr(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=rt(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=Kn(e,{maxGifSamples:i}),o=s.samples.length>0?Yl(s.samples[0]):null,a=null;if(t&&s.samples.length>0){let c=[];for(let l of s.samples){let f=Yn(l);f&&c.push(co(f))}a={dhash:o,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:c}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:o,fingerprint:a}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Fe(e,t,r,n,i,s,o,a,c,l=255){let f=Math.max(0,r),d=Math.max(0,n),u=Math.min(e.width,r+i),p=Math.min(e.height,n+s);if(!(f>=u||d>=p)){if(Fr&&t){let h=(l<<24|c<<16|a<<8|o)>>>0;for(let m=d;m<p;m++){let y=m*e.width;t.fill(h,y+f,y+u)}return}for(let h=d;h<p;h++)for(let m=f;m<u;m++){let y=h*e.width+m<<2;e.data[y]=o,e.data[y+1]=a,e.data[y+2]=c,e.data[y+3]=l}}}function go(e,t,r,n,i,s,o,a,c,l){Fe(e,t,r,n,i,o,a,c,l),Fe(e,t,r,n+s-o,i,o,a,c,l),Fe(e,t,r,n,o,s,a,c,l),Fe(e,t,r+i-o,n,o,s,a,c,l)}function Nr(e,t,r,n,i,s,o,a,c){let l=n;for(let f of r){let d=Dl[f];if(!d){l+=4*s;continue}for(let u=0;u<d.length;u++){let p=d[u];for(let h=0;h<p.length;h++)p[h]==="1"&&Fe(e,t,l+h*s,i+u*s,s,s,o,a,c)}l+=6*s}}function mo(e,t,r,n,i,s,{exactFit:o=!1}={}){if(!t||!t.width||!t.height)return;let a=t.width,c=t.height,l=t.data,f=e.data,d=e.width,u,p,h,m;if(o)u=Math.max(1,i),p=Math.max(1,s),h=r,m=n;else{let A=Math.min(i/a,s/c);u=Math.max(1,Math.round(a*A)),p=Math.max(1,Math.round(c*A)),h=r+Math.floor((i-u)/2),m=n+Math.floor((s-p)/2)}let y=new Int32Array(u),w=new Int32Array(u),x=new Float32Array(u),b=a-1,C=c-1;for(let A=0;A<u;A++){let E=(A+.5)*a/u-.5,_=E<0?0:E>b?b:E|0,I=_<b?_+1:b;y[A]=_<<2,w[A]=I<<2,x[A]=E<0||E>b?0:E-_}let v=a<<2;for(let A=0;A<p;A++){let E=(A+.5)*c/p-.5,_=E<0?0:E>C?C:E|0,I=_<C?_+1:C,L=E<0||E>C?0:E-_,D=1-L,q=_*v,B=I*v,P=(m+A)*d+h<<2;for(let O=0;O<u;O++,P+=4){let G=x[O],j=1-G,N=j*D,z=G*D,ce=j*L,K=G*L,J=y[O],T=w[O],S=q+J,R=q+T,ne=B+J,le=B+T,te=l[S+3],ie=l[R+3],re=l[ne+3],V=l[le+3];if(te===255&&ie===255&&re===255&&V===255){let H=l[S]*N+l[R]*z+l[ne]*ce+l[le]*K,he=l[S+1]*N+l[R+1]*z+l[ne+1]*ce+l[le+1]*K,X=l[S+2]*N+l[R+2]*z+l[ne+2]*ce+l[le+2]*K;f[P]=H+.5|0,f[P+1]=he+.5|0,f[P+2]=X+.5|0,f[P+3]=255}else{let H=N*te,he=z*ie,X=ce*re,pe=K*V,_e=H+he+X+pe;if(_e>0){let Pe=1-_e/255,g=(l[S]*H+l[R]*he+l[ne]*X+l[le]*pe)/255,k=(l[S+1]*H+l[R+1]*he+l[ne+1]*X+l[le+1]*pe)/255,Y=(l[S+2]*H+l[R+2]*he+l[ne+2]*X+l[le+2]*pe)/255;f[P]=g+f[P]*Pe+.5|0,f[P+1]=k+f[P+1]*Pe+.5|0,f[P+2]=Y+f[P+2]*Pe+.5|0}f[P+3]=255}}}}function yo(e,t,r,n,i,s,o=10){let a=Math.max(0,r),c=Math.max(0,n),l=Math.min(e.width,r+i),f=Math.min(e.height,n+s);if(Fr&&t){for(let p=c;p<f;p++){let h=Math.floor((p-n)/o),m=p*e.width;for(let y=a;y<l;){let w=Math.floor((y-r)/o),x=Math.min(l,r+(w+1)*o);t.fill((h+w&1)===0?4294110956:4293058268,m+y,m+x),y=x}}return}for(let d=c;d<f;d++){let u=Math.floor((d-n)/o);for(let p=a;p<l;p++){let h=(u+Math.floor((p-r)/o)&1)===0?236:220,m=d*e.width+p<<2;e.data[m]=h,e.data[m+1]=h+2,e.data[m+2]=h+6,e.data[m+3]=255}}}function ql(e){let t=0,r=0;for(let n=0;n<16;n++)for(let i=0;i<16;i++){let s=(n*16+i)*3;if(i+1<16){let o=s+3;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}if(n+1<16){let o=s+48;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}}return r>0?t/r:0}function Wl(e,t=3){if(!e||e.length<=1)return{frames:e||[],heroIndex:0,hasMotion:!1};let r=e.map(h=>Yn(h)),n=r.map(ql),i=Math.max(...n),s=e.map((h,m)=>{let y=Number(h.stepMad||0),w=Math.max(1,Number(h.dwellRatio||1)),x=i>=6&&n[m]<3?.05:1;return 1/(1+Math.max(0,y-2.2)*.14)*Math.min(2.6,Math.sqrt(w))*x}),o=0;if(n[0]<3&&i>=6){let h=Math.min(6,i*.45),m=n.findIndex(y=>y>=h);m>0&&(o=m)}let a=0,c=o===0?1:0,l=-1;for(let h=0;h<e.length;h++){if(h===o)continue;let m=Lr(r[o],r[h],{shiftRange:0}),y=m.globalRgbMad+m.peakBlockMad*.5;y>a&&(a=y);let w=y*s[h];w>l&&(l=w,c=h)}if(a<4.5){let h=o,m=-1;for(let y=0;y<e.length;y++){let w=n[y]*s[y];w>m&&(m=w,h=y)}return{frames:[e[h]],heroIndex:0,hasMotion:!1}}let f=[o,c],d=Math.min(t,e.length);for(;f.length<d;){let h=-1,m=-1,y=0;for(let w=0;w<e.length;w++){if(f.includes(w))continue;let x=1/0;for(let C of f){let v=Lr(r[C],r[w],{shiftRange:0}),A=v.globalRgbMad+v.peakBlockMad*.4;A<x&&(x=A)}let b=x*s[w];b>m&&(m=b,y=x,h=w)}if(h===-1||y<3.6)break;f.push(h)}f.sort((h,m)=>h-m);let u=0,p=-1;for(let h=0;h<f.length;h++){let m=f[h],y=n[m]*s[m];y>p&&(p=y,u=h)}return{frames:f.map(h=>e[h]),heroIndex:u,hasMotion:!0}}function Or(e,t,r,n,i,s,o,a,c){yo(e,t,i,s,o,a,c.tile),go(e,t,i,s,o,a,1,c.borderR??148,c.borderG??163,c.borderB??184),mo(e,r,i+c.padX,s+c.padTop,o-c.padX*2,a-c.padTop-c.padX),Fe(e,t,i+2,s+2,c.pillW,c.pillH,c.pillBgR??15,c.pillBgG??23,c.pillBgB??42,255),Nr(e,t,`F${n+1}`,i+c.pillTextX,s+c.pillTextY,1,248,250,252),c.drawArrow&&Nr(e,t,">",i+o+2,s+Math.floor((a-c.arrowOff)/2),2,244,63,94)}function xo(e,{cellSize:t=400,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let y of e){let w=null;try{w=Kn(y.buffer,{maxGifSamples:4,densePeaks:!0})}catch{let x=rt(y.buffer);if(x==="webp"){s.push(y);continue}if(x==="gif")try{w=Kn(y.buffer,{maxGifSamples:1,densePeaks:!1,salvageFirstFrame:!0})}catch{}}if(w)if(w.samples.length>0){let x=w.animated?Wl(w.samples,3):{frames:[w.samples[0]],heroIndex:0,hasMotion:!1};w.samples=x.frames;let b=x.heroIndex||0;i.push({...y,decoded:w,displayFrames:x.frames,heroIndex:b,heroFrame:x.frames[b]||x.frames[0]||null,hasMotion:x.hasMotion})}else rt(y.buffer)==="webp"&&s.push(y)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let o=Math.min(r,i.length),a=Math.ceil(i.length/o),c=38,l=Math.max(240,t),f=Math.round(l*.94)+c,d=n+o*(l+n),u=n+a*(f+n),p=new Br.PNG({width:d,height:u}),h=Fr&&p.data.byteOffset%4===0?new Uint32Array(p.data.buffer,p.data.byteOffset,p.data.byteLength>>2):null;return Fe(p,h,0,0,d,u,241,245,249,255),i.forEach((y,w)=>{let x=w+1;y.cellNumber=x;let b=n+w%o*(l+n),C=n+Math.floor(w/o)*(f+n);Fe(p,h,b,C,l,f,255,255,255,255),go(p,h,b,C,l,f,2,203,213,225),Fe(p,h,b+2,C+2,l-4,c-2,248,250,252,255),Fe(p,h,b+2,C+c,l-4,1,226,232,240,255);let v=`#${x}`;Fe(p,h,b+8,C+6,v.length*18+14,26,37,99,235,255),Nr(p,h,v,b+15,C+9,3,255,255,255);let A=y.displayFrames||y.decoded.samples,E=!!(y.hasMotion&&A.length>1),_=b+8,I=C+c+7,L=l-16,D=f-c-14;if(E){let q=A.length>=3?"GIF 1>2>3":"GIF 1>2",B=q.length*12+12;Fe(p,h,b+l-B-8,C+7,B,24,219,39,119,255),Nr(p,h,q,b+l-B-2,C+12,2,255,255,255),Fe(p,h,_,I,L,D,30,41,59,255);for(let J=_+8;J<_+L-10;J+=18)Fe(p,h,J,I+3,8,5,226,232,240,255),Fe(p,h,J,I+D-8,8,5,226,232,240,255);let P=_+6,O=I+12,G=L-12,j=D-24,N=Math.min(A.length-1,Math.max(0,Number(y.heroIndex||0))),z=A[N]||A[0];if((z&&z.height>0?z.width/z.height:1.5)<1.32){let T=Math.max(76,Math.round((G-8)*.285)),S=G-T-8,R=P+S+8;Or(p,h,z,N,P,O,S,j,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let ne=8,le=Math.floor((j-ne*(A.length-1))/A.length);A.forEach((te,ie)=>{let re=ie===N,V=O+ie*(le+ne);if(Or(p,h,te,ie,R,V,T,le,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:re?217:15,pillBgG:re?119:23,pillBgB:re?6:42,borderR:re?245:148,borderG:re?158:163,borderB:re?11:184,drawArrow:!1}),ie<A.length-1){let H=R+Math.floor(T/2),he=V+le+2;Fe(p,h,H-4,he,9,2,248,250,252,255),Fe(p,h,H-2,he+2,5,2,248,250,252,255),Fe(p,h,H,he+4,1,1,248,250,252,255)}})}else{let T=Math.round((j-8)*.64),S=O+T+8,R=Math.max(48,j-T-8);Or(p,h,z,N,P,O,G,T,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let ne=12,le=Math.floor((G-ne*(A.length-1))/A.length);A.forEach((te,ie)=>{let re=ie===N;Or(p,h,te,ie,P+ie*(le+ne),S,le,R,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:re?217:15,pillBgG:re?119:23,pillBgB:re?6:42,borderR:re?245:148,borderG:re?158:163,borderB:re?11:184,arrowOff:12,drawArrow:ie<A.length-1})})}}else yo(p,h,_,I,L,D,10),mo(p,A[0],_+4,I+4,L-8,D-8)}),{pngBuffer:Br.PNG.sync.write(p,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}var wo="agy-stickers/1",vo=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function So(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function Vl(e){let t=String(e||"").split("/").filter(Boolean);if(t.length===0||t.some(n=>n==="__MACOSX"||n.startsWith(".")))return!0;let r=t[t.length-1].toLowerCase();return r==="thumbs.db"||r==="ehthumbs.db"||r==="desktop.ini"}function Ur(e){let t=Le.resolve(String(e||"")),r=[],n=t;for(;;)try{let i=Ye.realpathSync(n);return r.length>0?Le.join(i,...r.reverse()):i}catch{let i=Le.dirname(n);if(i===n)return t;r.push(Le.basename(n)),n=i}}function jr(e){let t=Le.resolve(String(e||""));return process.platform==="win32"||process.platform==="darwin"?t.toLowerCase():t}function bo(e,t){let r=jr(e),n=jr(t);if(r===n)return!0;let i=Le.sep,s=n.endsWith(i)?n:n+i;return r.startsWith(s)}var Xl=new Set(["library.json","usage-state.json","fingerprints.json","desktop-state.json",".library.lock",".usage.lock",".sidecar-lease.json"]);function Jl(e,t){let r=String(t??"").trim();if(!r)throw new Error("Export pack path cannot be empty");let n=Le.resolve(r),i=Ur(n),s=Ur(e.dataDir),o=Ur(e.mediaDir),a=Ur(e.batchesDir);if(bo(i,o)||bo(i,a))throw new Error(`Refusing to export pack inside protected library media/batches directory: ${n}`);if(jr(Le.dirname(i))===jr(s)&&Xl.has(Le.basename(i).toLowerCase()))throw new Error(`Refusing to overwrite protected library core file: ${n}`);if(Le.extname(n).toLowerCase()!==".zip")throw new Error(`Export pack path must have a .zip extension: ${n}`);let c=!1;try{Ye.lstatSync(n),c=!0}catch(l){if(l?.code!=="ENOENT")throw l}if(c)throw new Error(`Refusing to overwrite existing file: ${n}`);return n}function Zl(e,t){Ye.mkdirSync(Le.dirname(e),{recursive:!0});let r=null;try{r=Ye.openSync(e,"wx")}catch(n){throw n?.code==="EEXIST"?new Error(`Refusing to overwrite existing file: ${e}`):n}try{let n=0;for(;n<t.length;){let i=Ye.writeSync(r,t,n,t.length-n);if(i<=0)throw new Error("Failed to write complete export archive");n+=i}}catch(n){try{Ye.closeSync(r)}catch{}r=null;try{Ye.unlinkSync(e)}catch{}throw n}finally{if(r!==null)try{Ye.closeSync(r)}catch{}}}function ko(e,{includePerceptual:t=!0,thresholds:r=Pr}={}){let n=e.listAll({fresh:!0}),i=t?e.readFingerprints():{},s=!1,o=new Ir([],r);for(let a of n){if(!e.hasLiveMedia(a))continue;if(!t){o.add(null,a.hash);continue}let c=i[a.hash];if(!c&&a.hash&&a.ext&&a.ext!=="webp")try{let l=Rr(e.readMediaBytes(a),{includeFingerprint:!0,fullGifKeyframes:!1});l.fingerprint&&(c=l.fingerprint,i[a.hash]=c,s=!0)}catch{}!c&&a.dhash&&(c={dhash:a.dhash,aspect:a.height>0?Math.round(a.width/a.height*1e3):0,animated:!!a.animated,frameCount:1,fullKeyframes:!a.animated,grids:[]}),o.add(c,a.hash,a.animated?()=>e.readMediaBytes(a):null)}if(s)try{e.writeFingerprints(i)}catch{}return o}function Eo(e,t,{dedupePerceptual:r=!0,...n}={}){if(!rt(t)||t.length>St)return{status:"unsupported"};let s=kr(t);if(e.hasExactHash(s))return{status:"exact_dup",hash:s};let o=Rr(t,{includeFingerprint:!0,fullGifKeyframes:!1});return!o.width||!o.height?{status:"unsupported"}:r&&o.fingerprint&&e.findDuplicate(o.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:c=>Rr(c,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(o.fingerprint,s,o.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:o}})}function Ao(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function _o(e,{outPath:t}={}){let r=t!=null&&String(t).trim()!==""?Jl(e,t):null,n=e.listAll();if(n.length===0)throw new Error("Library is empty; add at least one sticker first");if(n.length>ht)throw new Error(`A pack can contain at most ${ht} stickers`);let i={},s=[],o=0;n.forEach((f,d)=>{let u=e.readMediaBytes(f);if(o+=u.length,o>at-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(at/1024/1024)} MiB)`);let p=`media/${d}.${f.ext}`;i[p]=new Uint8Array(u.buffer,u.byteOffset,u.byteLength);let h=Xe(f.aiPolicy);s.push({name:f.name,category:f.category,keywords:f.keywords,...f.lore?{lore:f.lore}:{},...h!=="normal"?{aiPolicy:h}:{},annotated:!!f.annotated,pendingTag:!!f.pendingTag,file:p})}),i["manifest.json"]=Er(JSON.stringify({format:wo,exportedAt:new Date().toISOString(),count:s.length,stickers:s},null,2));let a=Buffer.from(es(i,{level:6})),c=Kl.createHash("sha256").update(a).digest("hex").slice(0,12);if(r)return Zl(r,a),{path:r,count:s.length,bytes:a.length};let l=Le.join(e.exportsDir,`agy-stickers-${c}.zip`);return Oe(l,a),{path:l,count:s.length,bytes:a.length}}function Ql(e,{maxEntries:t=ht+5,maxTotalBytes:r=at*2,maxEntryBytes:n=St,maxRawEntries:i=Math.max(t*8,4096)}={}){let s=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),o=Object.create(null),a=0,c=0,l=0,f=0,d=new rs(p=>{if(++c>i)throw new Error(`Too many entries in pack (limit ${ht})`);let h=String(p.name||"");if(h.endsWith("/"))return;let m=So(h),y=Vl(m);if(!y&&++a>t)throw new Error(`Too many entries in pack (limit ${ht})`);let x=m==="manifest.json"||m.endsWith("/manifest.json")?Math.min(n,4*1024*1024):n;if(typeof p.originalSize=="number"&&p.originalSize>=0){if(p.originalSize>x)throw new Error(`${m} exceeds per-image size limit`);if(l+=p.originalSize,l>r)throw new Error("Uncompressed pack size exceeds safety limit")}let b=y?null:[],C=0;p.ondata=(v,A,E)=>{if(v)throw v;if(A&&A.byteLength>0){if(C+=A.byteLength,f+=A.byteLength,C>x)throw new Error(`${m} exceeds per-image size limit`);if(f>r)throw new Error("Uncompressed pack size exceeds safety limit");b&&b.push(A)}E&&b&&(o[m]=b.length===1?b[0]:new Uint8Array(Buffer.concat(b)))},p.start()});d.register(ts),d.register(kn);let u=65536;for(let p=0;p<s.length;p+=u){let h=Math.min(s.length,p+u);d.push(s.subarray(p,h),h>=s.length)}return o}function ef(e){if(Object.hasOwn(e,"manifest.json"))return{prefix:"",parsed:JSON.parse(Qt(e["manifest.json"]))};let t=Object.keys(e),r=t.filter(o=>o.endsWith("/manifest.json"));if(r.length!==1)return null;let[n]=r,i=Le.posix.dirname(n)+"/";if(!t.every(o=>o.startsWith(i)))return null;let s;try{s=JSON.parse(Qt(e[n]))}catch{return null}return s?.format===wo?{prefix:i,parsed:s}:null}function Co(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>at)throw new Error(`Pack archive is too large (limit ${Math.round(at/1024/1024)} MiB)`);let n=Ql(t),i=u=>String(u||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=[],o=[],a=ef(n);if(a){let{prefix:u,parsed:p}=a;if(!p||typeof p!="object"||!Array.isArray(p.stickers))throw new Error("Invalid pack manifest: stickers must be an array");if(p.stickers.length>ht)throw new Error(`Pack manifest exceeds limit (${ht} stickers)`);for(let h of p.stickers){if(!h||typeof h!="object"||Array.isArray(h)){s.push("Skipped invalid non-object manifest entry");continue}o.push({rel:u+So(h.file),name:i(h.name),category:i(h.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(h.keywords),lore:dt(h.lore),aiPolicy:h.aiPolicy!==void 0&&ut(h.aiPolicy)?Xe(h.aiPolicy):void 0,annotated:!!h.annotated,pendingTag:h.pendingTag!==void 0?!!h.pendingTag:!i(h.keywords)})}}else o=Object.keys(n).filter(u=>vo.has(Le.extname(u).toLowerCase())).map(u=>({rel:u,name:`untagged_${Le.parse(u).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0}));let c=ko(e,{includePerceptual:r}),l=[],f={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0};for(let u of o)try{let p=Object.hasOwn(n,u.rel)?n[u.rel]:null;if(!p)throw new Error(`Missing image file ${u.rel}`);let h=Buffer.from(p.buffer,p.byteOffset,p.byteLength);if(h.length>St)throw new Error(`${u.rel} exceeds per-image size limit`);let m=Eo(c,h,{dedupePerceptual:r,name:u.name||Le.parse(u.rel).name,category:u.category,keywords:u.keywords,...u.lore?{lore:u.lore}:{},...u.aiPolicy?{aiPolicy:u.aiPolicy}:{},annotated:u.annotated,pendingTag:u.pendingTag});Ao(m,f,l,!0),m.status==="unsupported"&&s.push(`${u.rel}: unsupported or corrupted image`)}catch(p){s.push(p.message)}let d=e.addStickersBatch(l);return f.skippedDuplicate+=d.duplicates.length,s.push(...d.errors),{added:d.added.length,...d.repaired>0?{repaired:d.repaired}:{},skippedDuplicate:f.skippedDuplicate,skippedExact:f.skippedExact,skippedPerceptual:f.skippedPerceptual,skippedUnsupported:f.skippedUnsupported,pendingTag:f.pendingTag,total:o.length,errors:s}}function To(e,t=!0,r=[]){for(let n of Ye.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Le.join(e,n.name);if(n.isDirectory())t&&To(i,!0,r);else if(n.isFile()){let s=Le.extname(n.name).toLowerCase();(vo.has(s)||s==="")&&r.push(i)}}return r}function Mo(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Le.resolve(t);if(!Ye.existsSync(s)||!Ye.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let o=To(s,r),a=ko(e,{includePerceptual:n}),c=0,l={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},f=[],d=[];for(let p of o){if(f.length>=i)break;c++;try{let h=Ye.statSync(p);if(h.size===0||h.size>St){l.skippedUnsupported++;continue}let m=Ye.readFileSync(p),y=Le.parse(p).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),w=Eo(a,m,{dedupePerceptual:n,name:y?y.slice(0,20):`untagged_${f.length+1}`});Ao(w,l,f)}catch(h){d.push(`${Le.basename(p)}: ${h.message}`)}}let u=e.addStickersBatch(f);return l.skippedDuplicate+=u.duplicates.length,d.push(...u.errors),{folder:s,folderHint:Le.basename(s),scanned:c,added:u.added.length,...u.repaired>0?{repaired:u.repaired}:{},skippedDuplicate:l.skippedDuplicate,skippedExact:l.skippedExact,skippedPerceptual:l.skippedPerceptual,skippedUnsupported:l.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:d.slice(0,20)}}var tf="https://generativelanguage.googleapis.com/v1beta",rf="https://api.openai.com/v1",nf=/^gemini-(?:1(?:\.\d+)?|2(?:\.[05])?)(?:-|$)/i,Io=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,sf=/unknown name\s*["']?thinking/i,tr=new Map,rr=new Set;function Lo(e,t){tr.size>=256&&!tr.has(e)&&tr.clear(),tr.set(e,!!t)}function of(e,t){let r=`${e}|${String(t||"").toUpperCase()}`;rr.size>=512&&!rr.has(r)&&rr.clear(),rr.add(r)}function af(e,t){let r=tr.get(t);if(r!==void 0)return r;let n=String(e||"").trim().replace(/^models\//i,"");return nf.test(n)?!1:/^gemini-/i.test(n)||/thinking/i.test(n)}function cf(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&Zr(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function Bo(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function bt(e,t){let r=String(e||"");for(let n of Bo(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function lf(e,t){let r=String(e||"").trim().replace(/\/+$/,"");try{let i=new URL(r);r=`${i.origin.toLowerCase()}${i.pathname.replace(/\/+$/,"")}`}catch{r=r.toLowerCase()}let n=String(t||"").trim().replace(/^models\//i,"").toLowerCase();return`${r}|${n}`}function Po(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function ff(e,t){let r=String(e||"");return r?Bo(t,4).some(n=>r.includes(n)):!1}function $r(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function Oo(e,t,r){let n=new Set([Po(t)]);if(r.trim()){let i=Po(r);i&&n.add(i)}return n.has(e)}function Do(e){return String(e??"").trim().toLowerCase()==="precision"?"precision":"fast"}function No({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:o,mode:a,tagMode:c,batchSize:l,allowEmptyModel:f=!1}={}){let d=String(t||(r?"env":"auto")).trim().toLowerCase(),u=Do(a??c),p=u==="precision"?8:16;if(!["auto","manual","env","none"].includes(d))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let h=null;if((d==="env"||d==="auto"&&r)&&(h=Ai(r),!h))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let m=String(e||h?.provider||"openai").trim().toLowerCase();if(m!=="gemini"&&m!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let y=m==="gemini",w=h?.defaultBaseUrl||(y?tf:rf),x=h?process.env[h.baseUrlEnv]||"":(y?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",b=h?process.env[h.modelEnv]||"":(y?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",C=cf(i||x||w),v=new URL(C),A=v.origin.toLowerCase(),E=Zr(v.hostname),_="";if(d==="none"){if(!E)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${v.host}.`)}else if(d==="manual"){if(_=String(n||"").trim(),!_&&!E)throw new Error(`Please paste a session API key for ${v.host}, or choose a detected environment variable.`)}else if(d==="env"||h){if(E)throw new Error(`Refusing to send environment variable ${h.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!Oo(A,h.defaultBaseUrl,x))throw new Error(`Refusing to send ${h.envName} to unrecognized host "${v.host}". Match the endpoint to ${new URL(h.defaultBaseUrl).host}, set ${h.baseUrlEnv}, or paste a manual session key.`);if(_=String(process.env[h.envName]||"").trim(),!_)throw new Error(`Environment variable ${h.envName} is empty or not set.`)}else{let B=(y?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",P=!E&&Oo(A,w,x);if(_=String(n||"").trim()||(P?String(B).trim():""),!_&&!E)throw new Error(`Missing API key for ${v.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${y?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let I=String(s||(d==="env"||!i&&d==="auto"?b:"")||"").trim();if(!I&&!f)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");let D=l!=null&&l!==""&&typeof l!="boolean"?Number(l):NaN,q=Number.isFinite(D)&&D>=1?Math.max(1,Math.min(16,Math.floor(D))):p;return{provider:m,keySource:d,envKeyName:h?.envName||"",apiKey:_,baseUrl:C,model:I,lang:qe(o),tagMode:u,batchSize:q}}function uf(e,t){let r=String(e??"");return r.length<=t?r:Array.from(r).slice(0,t).join("")}function Fo(e){return uf(String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),240)}function df(e,{lang:t="en",mode:r="sheet",contextHint:n="",tagMode:i="fast"}={}){let s=t==="zh",o=Do(i)==="precision",a=Ei(t).join(s?"\u3001":", "),c=Fo(n),l=e.map((d,u)=>{let p=r==="sheet"?`#${d.cellNumber}`:`Image ${u+1}`,h=!!(d.decoded?.animated??d.animated),m=d.decoded?.frameCount||0,y=h?s?` [GIF${m?`\xB7${m}f`:""}\xB7F1\u2192F3\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${m?` ${m}f`:""}; F1->F3 one subject]`:"";return`${p} -> id="${d.id}"${y}`}).join(`
`);if(s){let d=[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2\u300D\u683C\u5185\u91D1\u8272\u8FB9\u6846\u5927\u56FE(\u4E0A\u65B9\u6216\u5DE6\u4FA7)\u662F\u76F8\u90BB\u8FDE\u5E27\u7684\u9AD8\u6E05\u4E3B\u5E27\u653E\u5927\uFF0C\u6574\u683C\u540C\u5C5E\u540C\u4E00\u52A8\u56FE\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u517C\u770B\u5927\u4E3B\u5E27\u4E94\u5B98\u7EC6\u8282\u4E0E F1\u2192F3 \u52A8\u4F5C\u548C\u5B57\u5E55\u6F14\u53D8\u3002","2. \u8BA4\u4EBA/\u8BA4\u89D2\u8272\u4F18\u5148\uFF1A\u51FA\u73B0\u53EF\u8FA8\u8BC6\u7684\u771F\u5B9E\u4EBA\u7269(\u660E\u661F/\u6B4C\u624B/\u7231\u8C46/\u4E3B\u64AD/\u9009\u624B)\u3001\u52A8\u6F2B\u6216\u6E38\u620F\u89D2\u8272\u3001\u865A\u62DF\u4E3B\u64AD\u3001\u5F71\u89C6\u5267\u540D\u573A\u9762\u6216\u70ED\u6897\u539F\u578B\u65F6\uFF0C\u52A1\u5FC5\u5C06\u51C6\u786E\u59D3\u540D/\u89D2\u8272\u540D/\u4F5C\u54C1\u540D\u5199\u5165 name \u6216 keywords\uFF08\u6709\u5B57\u5E55\u6216\u5DF2\u8BA4\u51FA\u5267\u540D\u4E5F\u7EDD\u4E0D\u53EA\u6284\u5B57\uFF0C\u5FC5\u8865\u5177\u4F53\u4EBA\u7269/\u89D2\u8272\u540D\u4E0E\u51FA\u5904\uFF09\uFF1B\u771F\u4EBA\u649E\u8138\u65E0\u961F\u670D/\u5267\u96C6\u94C1\u8BC1\u65F6\u5B81\u5199\u6218\u961F/\u4F5C\u54C1\u540D+\u5916\u8C8C\uFF0C\u4E25\u7981\u5F20\u51A0\u674E\u6234\u9519\u8BA4\u4ED6\u4EBA\u6216\u865A\u62DF\u4E3B\u64AD\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${a}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4EBA\u7269/\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD\uFF08\u7981\u5199\u201C\u52A8\u56FE/GIF/\u9759\u6001\u56FE/\u8868\u60C5\u5305\u201D\u7B49\u683C\u5F0F\u5E9F\u8BCD\uFF09\uFF1B\u82E5\u5C5E\u77E5\u540D\u70ED\u6897\uFF0C\u52A1\u5FC5\u8865\u51652~4\u4E2A\u804A\u5929\u5E38\u7528\u63A5\u6897\u53E3\u5934\u7985/\u5BF9\u6697\u53F7\u77ED\u8BCD/\u539F\u53F0\u8BCD\u3002","5. lore(\u9009\u586B\uFF0C\u226418\u5B57\uFF1B\u666E\u901A\u56FE\u6216\u62FF\u4E0D\u51C6\u5FC5\u7559\u7A7A\u4E25\u7981\u778E\u7F16): \u4EC5\u9AD8\u7F6E\u4FE1\u8BA4\u51FA\u77E5\u540D\u6897/\u7279\u5B9A\u8BED\u5883\u65F6\u586B\u5199\u7B80\u6D01\u63D0\u793A(\u5982\u201C\u81EA\u5632\u8BA4\u9519\u7528\u201D\u201C\u719F\u4EBA\u8C03\u4F83\xB7\u770B\u573A\u5408\u201D)\u3002",'6. risk(\u9009\u586B\uFF0C\u9ED8\u8BA4"safe"\uFF0C\u4ECE\u5BBD\u4E0D\u6EE5\u62E6): \u81EA\u5632\u9ED1\u8272\u5E7D\u9ED8/\u5938\u5F20\u5410\u69FD/\u4E2D\u4E8C\u62BD\u8C61/\u666E\u901A\u6076\u641E\u4E00\u5F8B\u7701\u7565\uFF1B\u4EC5\u73B0\u5B9E\u4EC7\u6068/\u79CD\u65CF\u5730\u57DF\u6B67\u89C6/\u9488\u5BF9\u5177\u4F53\u771F\u4EBA\u7684\u6076\u6027\u4EBA\u8EAB\u653B\u51FB\u586B"high"\uFF1B\u4EC5\u6D89\u6027\u53D6\u5411\u654F\u611F/\u6307\u540D\u7C89\u9ED1\u5F15\u6218/\u771F\u707E\u7978\u5730\u72F1\u6897\u586B"edgy"\u3002'];return o&&d.push("[\u7CBE\u51C6\u6A21\u5F0F] \u672C\u6279\u5DF2\u5207\u6362\u9AD8\u6E05\u5927\u683C\u5E03\u5C40\uFF1A\u8BF7\u7EC6\u770B\u6BCF\u683C\u4E94\u5B98\u7279\u5F81\u3001\u670D\u9970/\u961F\u670D\u3001\u80CC\u666F\u9053\u5177\u3001\u89D2\u843D\u6C34\u5370\u4E0E\u5FAE\u5C0F\u5B57\u5E55\uFF0C\u5C3D\u91CF\u7ED9\u51FA\u7CBE\u786E\u7684\u4EBA\u7269/\u89D2\u8272/\u4F5C\u54C1\u540D\u4E0E\u9AD8\u9891\u63A5\u6897\u8BCD\uFF1B\u62FF\u4E0D\u51C6\u65F6\u4F9D\u7136\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\uFF0C\u7EDD\u4E0D\u76F2\u731C\u9519\u8BA4\u3002"),c&&d.push(`[\u4E00\u6B21\u6027\u5708\u5B50\u53C2\u8003] ${c}\u3002\u8BF7\u79EF\u6781\u5728\u8BE5\u5708\u5B50\u8303\u56F4\u5185\u8FA8\u8BA4\u7279\u5F81\u543B\u5408\u7684\u4EBA\u7269\u3001\u89D2\u8272\u4E0E\u5708\u5185\u6897\u5E76\u5199\u5165\u51C6\u786E\u540D\u5B57\uFF1B\u540C\u65F6\u5B88\u4F4F\u53CD\u951A\u70B9\u7EA2\u7EBF\uFF1A\u4EC5\u5BF9\u660E\u663E\u65E0\u5173\u6216\u4EC5\u5916\u89C2\u7565\u4F3C\u7684\u6DF7\u5165\u56FE/\u8DEF\u4EBA\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\u5E76\u7559\u7A7Alore\uFF0C\u4E25\u7981\u786C\u5957\u9519\u8BA4\u3002`),d.push(l,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4(\u666E\u901A\u5B89\u5168\u56FE\u53EF\u7701\u7565lore\u4E0Erisk)\uFF1A[{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),d.join(`
`)}let f=[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2" cells show a gold-bordered enlarged Hero keyframe (top or left) beside the chronological F1->F3 strip\u2014all ONE animated subject (never count multiples); use the Hero frame for crisp faces/text and the strip for motion & caption punchlines.',"2. Identity-first: whenever a cell depicts a recognizable real person (celebrity/idol/streamer/athlete/pro), anime/game character, VTuber, film/TV scene, or known meme, put their accurate name/character/source in name or keywords (never merely copy on-screen captions or stop at only the show name\u2014include the character/actor/figure too); when live-action faces look similar without matching jersey/show proof, prefer team/show + objective appearance rather than misattributing a teammate or VTuber.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${a}.`,'4. keywords: 6-10 space-separated words (person/subject + emotion/text + chat slang; never waste slots on format filler like "gif/animated"; for known memes, include 2-4 real reply catchphrases or iconic quote words people type in chat).','5. lore (optional, <=35 chars; OMIT for ordinary memes or when unsure\u2014never hallucinate): only for high-confidence memes/subtext, write a concise context cue (e.g., "self-roast apology", "banter only").','6. risk (optional, default "safe" \u2014 pragmatic, never over-block): keep self-deprecating dark humor, exaggerated roasting/venting, absurd banter, and ordinary parody as default ("safe"); use "high" strictly for hate speech/racism/extremism/slurs/malicious personal attacks, and "edgy" ONLY for sensitive orientation/identity jabs, targeted fandom flamebait, or real-tragedy gallows humor.'];return o&&f.push("[Precision mode] Higher-resolution cells provided: inspect faces, jerseys/costumes, props, watermarks, and tiny captions carefully for accurate person/character/source names and real chat slang; stay objective whenever uncertain rather than misattributing."),c&&f.push(`[One-time circle hint] ${c}. Actively identify matching figures, characters, and subculture memes within this circle and put accurate names in name/keywords; uphold ANTI-ANCHORING RULE: NEVER force-fit lookalikes (similar glasses/build), other figures, or ordinary memes\u2014tag them objectively and omit lore.`),f.push(l,'Return ONLY JSON array (omit lore & risk for ordinary safe memes): [{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),f.join(`
`)}function Ro(e){let t=String(e||"").trim(),r=s=>{let o=s.trim(),a=o.indexOf("["),c=o.lastIndexOf("]");if(a===-1||c===-1||c<=a)return{found:!1,parsed:null};try{let d=JSON.parse(o.slice(a,c+1));if(Array.isArray(d))return{found:!0,parsed:d}}catch{}let l=/\[\s*\{/g,f;for(;(f=l.exec(o))!==null;){let d=0,u=!1,p=!1;for(let h=f.index;h<o.length;h++){let m=o[h];if(u){p?p=!1:m==="\\"?p=!0:m==='"'&&(u=!1);continue}if(m==='"')u=!0;else if(m==="[")d++;else if(m==="]"&&(d--,d===0)){try{let y=JSON.parse(o.slice(f.index,h+1));if(Array.isArray(y))return{found:!0,parsed:y}}catch{}break}}}return{found:!0,parsed:null}},n=!1;for(let s of t.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)){let o=r(s[1]);if(o.parsed)return o.parsed;o.found&&(n=!0)}let i=r(t);if(i.parsed)return i.parsed;throw i.found||n?new Error("Model response contained malformed JSON"):new Error("Model response did not contain a valid JSON array")}function Gr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function Uo(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function hf(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${bt(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${bt(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function nr({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:o=fetch,signal:a}){let c;try{c=await o(e,{method:t,headers:r,redirect:"error",signal:a,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(l){throw a?.aborted||l?.name==="AbortError"?$r():new Error(`${i} request failed: ${bt(l?.message||l,s)}`)}if(!c.ok){let l=typeof c.text=="function"?await c.text():"",f=new Error(`${i} HTTP ${c.status}: ${bt(l,s)}`);throw f.status=c.status,f.rawBody=l,f}return hf(c,i,s)}async function pf({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,thinkingLevel:s="LOW",fetchImpl:o=fetch,signal:a}){let c=String(t||"").trim().replace(/^models\//i,"");if(!c)throw new Error("Model ID is required.");let l=String(i||"").trim().replace(/\/+$/,""),f=`${l}/models/${encodeURIComponent(c)}:generateContent`,d=[{text:r},...n.map(L=>({inline_data:{mime_type:L.mimeType,data:L.base64}}))],u={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},p=lf(l,c),h=af(c,p),m=String(s||"LOW").toUpperCase(),y=m==="MEDIUM"&&rr.has(`${p}|MEDIUM`)?"LOW":m,w={temperature:.2,responseMimeType:"application/json",...h?{thinkingConfig:{thinkingLevel:y}}:{}},x,b=1;try{x=await nr({url:f,headers:u,body:{contents:[{parts:d}],generationConfig:w},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(L){let D=L?.rawBody||L?.message||"";if(h&&L?.status===400&&Io.test(D)&&!a?.aborted)if(y==="MEDIUM"&&!sf.test(D)){of(p,"MEDIUM"),w.thinkingConfig={thinkingLevel:"LOW"},b=2;try{x=await nr({url:f,headers:u,body:{contents:[{parts:d}],generationConfig:w},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(q){let B=q?.rawBody||q?.message||"";if(q?.status===400&&Io.test(B)&&!a?.aborted)delete w.thinkingConfig,b=3,x=await nr({url:f,headers:u,body:{contents:[{parts:d}],generationConfig:w},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),Lo(p,!1);else throw q}}else delete w.thinkingConfig,b=2,x=await nr({url:f,headers:u,body:{contents:[{parts:d}],generationConfig:w},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),Lo(p,!1);else throw L}let v=(x?.candidates?.[0]?.content?.parts||[]).filter(L=>!L?.thought).map(L=>L?.text||"").join(""),A=x?.usageMetadata||{},E=Number(A.promptTokenCount||0),_=Number(A.candidatesTokenCount||0)+Number(A.thoughtsTokenCount||0),I;try{I=Ro(v)}catch(L){throw new Error(`Gemini API output parse failed: ${bt(L?.message||L,e)}`)}return{items:I,usage:{inputTokens:E,outputTokens:_,totalTokens:Number(A.totalTokenCount||E+_),apiCalls:b}}}async function gf({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=`${i}/chat/completions`,c={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},l=[{type:"text",text:r},...n.map(w=>({type:"image_url",image_url:{url:`data:${w.mimeType};base64,${w.base64}`}}))],f=await nr({url:a,headers:c,body:{model:t,temperature:.2,messages:[{role:"user",content:l}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:o}),d=f?.choices?.[0]?.message?.content,u=Array.isArray(d)?d.map(w=>typeof w=="string"?w:w?.text||"").join(""):String(d||""),p=f?.usage||{},h=Number(p.prompt_tokens||0),m=Number(p.completion_tokens||0),y;try{y=Ro(u)}catch(w){throw new Error(`OpenAI-compatible API output parse failed: ${bt(w?.message||w,e)}`)}return{items:y,usage:{inputTokens:h,outputTokens:m,totalTokens:Number(p.total_tokens||h+m),apiCalls:1}}}function mf(e,t,r){let n=[],i=[],s=new Set;for(let o of Array.isArray(e)?e:[]){if(!o||typeof o!="object")continue;let a=String(o.id||"").trim();if(!a||!t.has(a)||s.has(a))continue;if([a,o.name,o.category,o.keywords,o.lore,o.risk,o.aiPolicy,o.ai_policy].some(m=>ff(m,r))){i.push(`Sticker ${a}: rejected model output containing credential material`);continue}let c=String(o.name||"").trim(),l=String(o.keywords||"").trim();if(!c||!l){i.push(`Sticker ${a}: model omitted required name or keywords`);continue}let f=dt(o.lore,{stripPlaceholders:!0}),d=ln(o.risk),u=o.aiPolicy??o.ai_policy,p=u!==void 0&&ut(u)?Xe(u):"",h=p==="manual_only"||p==="dampen"?p:"";s.add(a),n.push({id:a,name:c,category:String(o.category||"").trim(),keywords:l,...f?{lore:f}:{},...d!=="safe"?{risk:d}:{},...h?{ai_policy:h}:{}})}return{accepted:n,rejectedErrors:i}}async function yf(e,t={}){let r=No(t),n=Fo(t.contextHint),i=t.fetchImpl||fetch,s=t.signal,o=e.listAll().filter(A=>A.pendingTag&&!A.annotated);if(o.length===0)return{done:!0,mode:r.tagMode,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Gr()};let a=o.slice(0,r.batchSize),c={},l=a.map(A=>(c[A.id]=A.updatedAt||"",{id:A.id,name:A.name,ext:A.ext,animated:!!A.animated,buffer:e.readMediaBytes(A)})),f=r.tagMode==="precision"?480:400,{pngBuffer:d,sheetItems:u,directItems:p}=xo(l,{cellSize:f,cols:4}),h=Gr(),m=[],y={manual_only:[],dampen:[]},w=0,x=r.provider==="gemini"?pf:gf,b=r.tagMode==="precision"?"MEDIUM":"LOW",C=async(A,E,_)=>{let I=df(A,{lang:r.lang,mode:_,contextHint:n,tagMode:r.tagMode}),L=await x({apiKey:r.apiKey,model:r.model,prompt:I,images:E,baseUrl:r.baseUrl,thinkingLevel:b,fetchImpl:i,signal:s});if(Uo(h,L.usage),s?.aborted){if(_==="direct")return m.push("Tagging cancelled before writing WebP batch"),!1;throw $r()}let{accepted:D,rejectedErrors:q}=mf(L.items,new Set(A.map(B=>B.id)),r.apiKey);if(m.push(...q),D.length>0){let B=e.applyBatchTags(D,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:c});w+=B.updated,m.push(...B.errors),B.safetyProtected?.manual_only?.length&&y.manual_only.push(...B.safetyProtected.manual_only),B.safetyProtected?.dampen?.length&&y.dampen.push(...B.safetyProtected.dampen)}return!0};if(d&&u.length>0){if(s?.aborted)throw $r();await C(u,[{mimeType:"image/png",base64:d.toString("base64")}],"sheet")}for(let A=0;A<p.length;A+=8){if(s?.aborted){if(w>0){m.push("Tagging cancelled before remaining WebP items completed");break}throw $r()}let E=p.slice(A,A+8),_=E.map(I=>({mimeType:cn(I.ext||"webp"),base64:I.buffer.toString("base64")}));try{if(!await C(E,_,"direct"))break}catch(I){if(w>0||h.apiCalls>0){m.push(bt(I?.message||I,r.apiKey));break}throw I}}let v=e.stats().pendingTag;return{done:v===0,mode:r.tagMode,pendingBefore:o.length,processed:a.length,updated:w,remainingPending:v,errors:m,safetyProtected:y,usage:h}}async function jo(e,t={}){let r=No(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(d=>d.pendingTag&&!d.annotated).length;if(i===0)return{mode:r.tagMode,totalPending:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Gr()};let s=Math.ceil(i/r.batchSize),o=0,a=0,c=[],l={manual_only:[],dampen:[]},f=Gr();for(let d=0;d<s+2;d++){let u=e.listAll().filter(h=>h.pendingTag&&!h.annotated).length;if(u===0)break;o++;let p=Math.min(r.batchSize,u);n({batch:o,totalBatches:s,count:p});try{let h=await yf(e,t);if(a+=h.updated,Uo(f,h.usage),c.push(...h.errors),h.safetyProtected?.manual_only?.length&&l.manual_only.push(...h.safetyProtected.manual_only),h.safetyProtected?.dampen?.length&&l.dampen.push(...h.safetyProtected.dampen),h.updated===0){h.errors.length===0&&c.push(`Batch ${o}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<p)break}catch(h){c.push(`Batch ${o}: ${bt(h?.message||h,r.apiKey)}`);break}}return{mode:r.tagMode,totalPending:i,updated:a,remainingPending:e.stats().pendingTag,errors:c,safetyProtected:l,usage:f}}import Qn from"node:crypto";import we from"node:fs";import Sf from"node:os";import st from"node:path";import{execFileSync as ea,spawn as kf}from"node:child_process";import xf from"node:crypto";function Go(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let o=JSON.parse(e.subarray(16,16+i).toString("utf8")),a=e.subarray(s);return{tree:o,payload:a}}function zo(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function _t(e,t){let{tree:r,payload:n}=Go(e),i=zo(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),o=s+Number(i.size);if(s<0||o>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,o))}function*Ho(e){for(let t of Object.values(e||{}))t&&t.files?yield*Ho(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function $o(e){return xf.createHash("sha256").update(e).digest("hex")}function bf(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push($o(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=$o(t),r.blocks=n}function Yo(e,t){let{tree:r,payload:n}=Go(e),i=new Map;for(let[p,h]of Object.entries(t||{})){let m=zo(r,p);if(!m)throw new Error(`Target entry not found in ASAR: ${p}`);let y=Number(m.offset),w=y+Number(m.size);n.subarray(y,w).equals(h)||i.set(m,{start:y,end:w,data:Buffer.from(h)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([p,h])=>({entry:p,...h})).sort((p,h)=>p.start-h.start),o=[],a=0;for(let p of s){if(p.start<a||p.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");o.push(n.subarray(a,p.start)),o.push(p.data),a=p.end}o.push(n.subarray(a));let c=Buffer.concat(o);for(let p of Ho(r.files)){let h=Number(p.offset),m=h+Number(p.size),y=0;for(let w of s)if(h>=w.end)y+=w.data.length-(w.end-w.start);else if(h<w.end&&m>w.start&&p!==w.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(p.offset=String(h+y),i.has(p)){let w=i.get(p).data;p.size=w.length,bf(p,w)}}let l=Buffer.from(JSON.stringify(r),"utf8"),f=l.length+3&-4,d=Buffer.alloc(16);d.writeUInt32LE(4,0),d.writeUInt32LE(f+8,4),d.writeUInt32LE(f+4,8),d.writeUInt32LE(l.length,12);let u=Buffer.alloc(f-l.length);return Buffer.concat([d,l,u,c])}import Nt from"node:fs";import Vn from"node:os";import Re from"node:path";import{execFileSync as wf}from"node:child_process";var ir=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,sr=`
/* AGY_STICKERS_MAIN_END_V1 */
`,or=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,ar=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function zr(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Re.resolve(t);Nt.existsSync(n)&&Nt.statSync(n).isDirectory()?r.push(Re.join(n,"resources","app.asar"),Re.join(n,"Contents","Resources","app.asar"),Re.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Re.join(Vn.homedir(),"AppData","Local");r.push(Re.join(n,"Programs","Antigravity","resources","app.asar"),Re.join(n,"Programs","antigravity","resources","app.asar"),Re.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Re.join(Vn.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=wf("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Re.dirname(Nt.realpathSync(n));r.push(Re.join(i,"resources","app.asar"),Re.join(Re.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Re.join(Vn.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Re.basename(n).toLowerCase()==="app.asar"&&Nt.existsSync(n)&&Nt.statSync(n).isFile())return Nt.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function Hr(e){let t=_t(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=_t(e,n),s=Re.posix.join(Re.posix.dirname(n),"preload.js"),o;try{o=_t(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let a=i.toString("utf8"),c=o.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(a))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!c.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let l=a.includes(ir.trim())&&a.includes(sr.trim()),f=c.includes(or.trim())&&c.includes(ar.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:l&&f,partial:l!==f}}function qo({dataDir:e}){let r=`;(() => {
  try {
    const electron = require('electron');
    const fs = require('node:fs');
    const os = require('node:os');
    const path = require('node:path');
    const cfg = ${JSON.stringify({dataDir:e})};
    const dataDir = process.env.AGY_STICKERS_DATA || cfg.dataDir || path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'agy-stickers');
    const indexPath = path.join(dataDir, 'library.json');
    const lockPath = path.join(dataDir, '.library.lock');
    const mediaDir = path.join(dataDir, 'media');
    const MIME = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };

    const sleepSync = (ms) => { try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); } catch {} };
    let perfNow = () => Date.now();
    try {
      const perfHooks = require('node:perf_hooks');
      if (typeof perfHooks?.performance?.now === 'function') perfNow = () => perfHooks.performance.now();
    } catch {}
    function writeAllSync(fd, str) {
      const buf = Buffer.from(str, 'utf8');
      let offset = 0;
      while (offset < buf.length) {
        const n = fs.writeSync(fd, buf, offset, buf.length - offset);
        if (!n || n <= 0) {
          const err = new Error('Short write on lock file');
          err.code = 'ESHORTWRITE';
          throw err;
        }
        offset += n;
      }
    }
    const isPidAlive = (pid) => {
      if (!Number.isInteger(pid) || pid <= 0) return false;
      try { process.kill(pid, 0); return true; } catch (err) { return err && err.code === 'EPERM'; }
    };

    function parseOwnerPid(raw) {
      const nl = raw.indexOf('\\n');
      const firstLine = (nl >= 0 ? raw.slice(0, nl) : raw).replace(/\\r$/, '');
      const ownerPid = /^\\d+$/.test(firstLine) ? parseInt(firstLine, 10) : 0;
      return { ownerPid: ownerPid > 0 ? ownerPid : 0, complete: ownerPid > 0 && raw.split('\\n').length >= 3 };
    }

    function inspectLockSnapshot() {
      let st;
      try { st = fs.statSync(lockPath); } catch { return { stale: false }; }
      const ageMs = Date.now() - st.mtimeMs;
      let raw = '';
      try { raw = fs.readFileSync(lockPath, 'utf8'); } catch { return { stale: false }; }
      const parsed = parseOwnerPid(raw);
      const hasValidPid = parsed.ownerPid > 0;
      const ownerAlive = hasValidPid && isPidAlive(parsed.ownerPid);
      let stale = false;
      if (hasValidPid && !ownerAlive && (ageMs > 250 || (parsed.complete && ageMs < -1000))) stale = true;
      else if (!hasValidPid && (ageMs > 15000 || ageMs < -15000)) stale = true;
      else if (!ownerAlive && ageMs > 120000) stale = true;
      return { stale, ino: st.ino, mtimeMs: st.mtimeMs, raw };
    }

    function tryReclaimStaleGcLock(gcPath) {
      try {
        const gcStat = fs.statSync(gcPath);
        const gcAge = Date.now() - gcStat.mtimeMs;
        let gcRaw = '';
        let readOk = false;
        try { gcRaw = fs.readFileSync(gcPath, 'utf8'); readOk = true; } catch {}
        if (readOk) {
          const gcPid = parseOwnerPid(gcRaw).ownerPid;
          if ((!isPidAlive(gcPid) && gcAge > 5000) || gcAge > 30000 || gcAge < -5000) {
            const reStat = fs.statSync(gcPath);
            const reRaw = fs.readFileSync(gcPath, 'utf8');
            if (reStat.ino === gcStat.ino && reRaw === gcRaw) fs.unlinkSync(gcPath);
          }
        } else if (gcAge > 30000 || gcAge < -5000) {
          fs.unlinkSync(gcPath);
        }
      } catch {}
    }

    function tryCleanupStaleLock(expectedSnap) {
      const gcPath = lockPath + '.gc';
      const gcToken = process.pid + '-' + Date.now() + '-' + Math.random().toString(16).slice(2, 8);
      let gcFd = null;
      try {
        gcFd = fs.openSync(gcPath, 'wx');
        try {
          writeAllSync(gcFd, process.pid + '\\n' + Date.now() + '\\n' + gcToken + '\\n');
        } catch {
          try { fs.closeSync(gcFd); } catch {}
          gcFd = null;
          try { fs.unlinkSync(gcPath); } catch {}
          return false;
        }
        try {
          const snap = inspectLockSnapshot();
          if (snap.stale && (!expectedSnap || (snap.ino === expectedSnap.ino && snap.raw === expectedSnap.raw))) {
            const verifyStat = fs.statSync(lockPath);
            const verifyRaw = fs.readFileSync(lockPath, 'utf8');
            if (verifyStat.ino === snap.ino && verifyRaw === snap.raw) {
              fs.unlinkSync(lockPath);
              return true;
            }
          }
        } catch {}
        return false;
      } catch (err) {
        if (err && err.code === 'EEXIST') {
          tryReclaimStaleGcLock(gcPath);
        }
        return false;
      } finally {
        if (gcFd !== null) {
          try { fs.closeSync(gcFd); } catch {}
          gcFd = null;
          try {
            if (fs.readFileSync(gcPath, 'utf8').includes(gcToken)) fs.unlinkSync(gcPath);
          } catch {}
        }
      }
    }

    function withLibraryLockSync(fn) {
      fs.mkdirSync(dataDir, { recursive: true });
      const token = process.pid + '-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10);
      const deadline = perfNow() + 4000;
      let fd = null;
      while (fd === null) {
        let openedFd = null;
        try {
          openedFd = fs.openSync(lockPath, 'wx');
          try {
            writeAllSync(openedFd, process.pid + '\\n' + Date.now() + '\\n' + token + '\\n');
          } catch (writeErr) {
            try { fs.closeSync(openedFd); } catch {}
            try { fs.unlinkSync(lockPath); } catch {}
            throw writeErr;
          }
          fd = openedFd;
        } catch (err) {
          if (err && err.code === 'EEXIST') {
            try {
              const snap = inspectLockSnapshot();
              if (snap.stale && tryCleanupStaleLock(snap)) continue;
            } catch {}
            if (perfNow() > deadline) throw new Error('Library lock timed out');
            sleepSync(25);
            continue;
          }
          throw err;
        }
      }
      try {
        return fn();
      } finally {
        try { fs.closeSync(fd); } catch {}
        try {
          if (fs.readFileSync(lockPath, 'utf8').includes(token)) fs.unlinkSync(lockPath);
        } catch {}
      }
    }

    let libCache = { mtimeMs: -1, size: -1, list: [], prefs: {}, valid: false };
    const mediaLru = new Map();
    let mediaLruBytes = 0;
    const MAX_LRU_BYTES = 48 * 1024 * 1024;
    const MAX_LRU_ITEMS = 512;

    function ensureLibraryCache() {
      try {
        const st = fs.statSync(indexPath);
        if (libCache.valid && libCache.mtimeMs === st.mtimeMs && libCache.size === st.size) return libCache;
        const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
        if (!doc || typeof doc !== 'object' || !Array.isArray(doc.stickers)) {
          return libCache.valid ? libCache : null;
        }
        const list = doc.stickers.map((s) => ({
          id: s.id,
          name: s.name,
          category: s.category || '\u65E5\u5E38\u53CD\u5E94',
          keywords: s.keywords || '',
          lore: s.lore || '',
          ext: s.ext,
          hash: s.hash,
          animated: Boolean(s.animated),
          annotated: Boolean(s.annotated),
          pendingTag: Boolean(s.pendingTag),
          pinned: Boolean(s.pinned),
          useCount: Number(s.useCount || 0),
        }));
        const rawPrefs = doc && typeof doc.prefs === 'object' && doc.prefs ? doc.prefs : {};
        const prefs = {
          ...rawPrefs,
          customAliases:
            rawPrefs.customAliases && typeof rawPrefs.customAliases === 'object' && !Array.isArray(rawPrefs.customAliases)
              ? rawPrefs.customAliases
              : {},
        };
        libCache = { mtimeMs: st.mtimeMs, size: st.size, list, prefs, valid: true };
        return libCache;
      } catch (err) {
        if (err && err.code === 'ENOENT') {
          libCache = { mtimeMs: -1, size: -1, list: [], prefs: {}, valid: true };
          return libCache;
        }
        return libCache.valid ? libCache : null;
      }
    }

    function readMediaUrl(hash, ext) {
      if (!/^[a-f0-9]{64}$/.test(hash) || !Object.hasOwn(MIME, ext)) return null;
      const key = hash + '.' + ext;
      const hit = mediaLru.get(key);
      if (hit) {
        mediaLru.delete(key);
        mediaLru.set(key, hit);
        return hit;
      }
      const fp = path.join(mediaDir, key);
      if (!fs.existsSync(fp)) return null;
      const url = 'data:' + MIME[ext] + ';base64,' + fs.readFileSync(fp).toString('base64');
      if (url.length < 4 * 1024 * 1024) {
        while ((mediaLruBytes + url.length > MAX_LRU_BYTES || mediaLru.size >= MAX_LRU_ITEMS) && mediaLru.size > 0) {
          const oldestKey = mediaLru.keys().next().value;
          const oldestVal = mediaLru.get(oldestKey);
          mediaLru.delete(oldestKey);
          mediaLruBytes -= oldestVal ? oldestVal.length : 0;
        }
        mediaLru.set(key, url);
        mediaLruBytes += url.length;
      }
      return url;
    }

    function isTrustedSender(event) {
      try {
        const frame = event?.senderFrame;
        const sender = event?.sender;
        if (!frame || !sender || !sender.mainFrame || frame !== sender.mainFrame) return false;
        if (typeof sender.isDestroyed === 'function' && sender.isDestroyed()) return false;
        if (electron.BrowserWindow && typeof electron.BrowserWindow.fromWebContents === 'function') {
          const win = electron.BrowserWindow.fromWebContents(sender);
          if (!win || (typeof win.isDestroyed === 'function' && win.isDestroyed())) return false;
        }
        const frameUrl = String(frame.url || '');
        if (typeof sender.getURL === 'function') {
          const senderUrl = String(sender.getURL() || '');
          if (senderUrl && senderUrl !== frameUrl) return false;
        }
        return /^https?:\\/\\/(?:127\\.0\\.0\\.1|localhost|\\[::1\\])(?::\\d+)?(?:\\/|$)/i.test(frameUrl);
      } catch {
        return false;
      }
    }

    function atomicReplaceSync(tmpPath, targetPath) {
      for (let i = 0; i < 8; i++) {
        try {
          fs.renameSync(tmpPath, targetPath);
          return;
        } catch (err) {
          if (i < 7 && err && (err.code === 'EPERM' || err.code === 'EBUSY' || err.code === 'EACCES')) {
            sleepSync(20 * (i + 1));
            continue;
          }
          try { fs.unlinkSync(tmpPath); } catch {}
          throw err;
        }
      }
    }

    if (electron.ipcMain && !global.__agyStickersBridgeReady) {
      global.__agyStickersBridgeReady = true;

      electron.ipcMain.handle('agy-stickers:list', (e) => {
        if (!isTrustedSender(e)) return null;
        const cache = ensureLibraryCache();
        return cache ? cache.list : null;
      });
      electron.ipcMain.handle('agy-stickers:prefs', (e) => {
        if (!isTrustedSender(e)) return {};
        const cache = ensureLibraryCache();
        return cache ? cache.prefs : {};
      });
      electron.ipcMain.handle('agy-stickers:media', (e, req) =>
        isTrustedSender(e) ? readMediaUrl(String(req?.hash || ''), String(req?.ext || '')) : null,
      );
      electron.ipcMain.handle('agy-stickers:media-batch', (e, req) => {
        if (!isTrustedSender(e)) return {};
        const out = {};
        for (const it of (Array.isArray(req?.items) ? req.items.slice(0, 32) : [])) {
          const hash = String(it?.hash || '');
          const ext = String(it?.ext || '');
          const url = readMediaUrl(hash, ext);
          if (url) out[hash + '.' + ext] = url;
        }
        return out;
      });
      electron.ipcMain.handle('agy-stickers:pin', (e, req) => {
        if (!isTrustedSender(e)) return false;
        try {
          return withLibraryLockSync(() => {
            if (!fs.existsSync(indexPath)) return false;
            const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
            const rec = (doc.stickers || []).find((s) => s.id === req?.id || s.name === req?.name);
            if (!rec) return false;
            rec.pinned = !rec.pinned;
            rec.updatedAt = doc.updatedAt = new Date().toISOString();
            const tmpPath = indexPath + '.' + process.pid + '.' + Date.now() + '.tmp';
            fs.writeFileSync(tmpPath, JSON.stringify(doc, null, 2));
            atomicReplaceSync(tmpPath, indexPath);
            libCache.mtimeMs = -1;
            broadcastChange();
            return Boolean(rec.pinned);
          });
        } catch {
          return false;
        }
      });

      let debounceTimer = null;
      function broadcastChange() {
        libCache.mtimeMs = -1;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          try {
            for (const w of (electron.BrowserWindow?.getAllWindows?.() || [])) {
              if (!w.isDestroyed()) w.webContents.send('agy-stickers:changed');
            }
          } catch {}
        }, 220);
      }

      let dirWatcher = null;
      let reattachTimer = null;
      function attachDirWatcher() {
        try {
          if (dirWatcher) {
            try { dirWatcher.close(); } catch {}
            dirWatcher = null;
          }
          fs.mkdirSync(dataDir, { recursive: true });
          dirWatcher = fs.watch(dataDir, (_evt, filename) => {
            if (!filename || filename === 'library.json') broadcastChange();
          });
          dirWatcher.on('error', () => {
            try { dirWatcher?.close(); } catch {}
            dirWatcher = null;
            clearTimeout(reattachTimer);
            reattachTimer = setTimeout(attachDirWatcher, 2000);
          });
        } catch {}
      }
      attachDirWatcher();
      // Resilient stat watcher survives dataDir recreation & atomic rename across all OSes
      try {
        fs.watchFile(indexPath, { interval: 2000, persistent: false }, (curr, prev) => {
          if (curr.mtimeMs !== prev.mtimeMs || curr.size !== prev.size) {
            if (!dirWatcher) attachDirWatcher();
            broadcastChange();
          }
        });
      } catch {}
    }
  } catch {}
})();`;return`${ir}${r}${sr}`}var Wo=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|\bdon'?t cry\b(?!-)|\bdon'?t be sad\b(?!-)|\bit'?s okay\b(?!-)|\bit'?s ok\b(?!-)|\bcheer up\b(?!-))/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|(?<!不|没|怎么|哪|岂)可以(?=(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*(?:$|[，,。.!！;；、~\s]))(?![^，。！!;\n]{0,12}[吗呢吧么?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|(?<!-)\bok\b(?!-)|(?<!-)\bokay\b(?!-)|(?<!-)\bnice\b(?!-)|(?<!-)\bgood\b(?!-)(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b(?!-)|(?<!-)\bfixed\b(?!-)|(?<!-)\bworks\b(?!-))/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b(?!-)|(?<!-)\bfire\b(?!-)|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b(?!-)|\bcinema\b)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function Ko(e,t,r,n=5,i=null){if(!Array.isArray(t)||t.length===0)return null;let s=String(e||"").replace(/\u200B/g,""),o=s.trim();if(!o)return null;let a=s;if(s.includes("`")||s.includes("~")){let g=s.length,k=0,Y="";for(;k<g;){if(k===0||s.charCodeAt(k-1)===10){let M=k;for(;M<g&&M-k<3&&s.charCodeAt(M)===32;)M++;let $=M<g?s.charCodeAt(M):-1;if($===96||$===126){let W=0;for(;M+W<g&&s.charCodeAt(M+W)===$;)W++;if(W>=3){let Z=s.indexOf(`
`,M+W),ee=!0;if($===96){let ge=Z===-1?g:Z;for(let F=M+W;F<ge;F++)if(s.charCodeAt(F)===96){ee=!1;break}}if(ee){let ge=Z===-1?g:Z+1,F=-1;for(;ge<g;){let Q=s.indexOf(`
`,ge),fe=Q===-1?g:Q,de=ge;for(;de<fe&&de-ge<3&&s.charCodeAt(de)===32;)de++;let ue=0;for(;de+ue<fe&&s.charCodeAt(de+ue)===$;)ue++;let ye=de+ue;for(;ye<fe&&(s.charCodeAt(ye)===32||s.charCodeAt(ye)===9||s.charCodeAt(ye)===13);)ye++;if(ue>=W&&ye===fe){F=Q===-1?g:Q+1;break}ge=Q===-1?g:Q+1}if(F===-1)return null;Y+=" ",k=F;continue}}}}if(s.charCodeAt(k)===96){let M=0;for(;k+M<g&&s.charCodeAt(k+M)===96;)M++;let $=k+M,W=-1,Z=!1;for(;$<g;){if(s.charCodeAt($)===10){let ee=$+1;for(;ee<g&&(s.charCodeAt(ee)===32||s.charCodeAt(ee)===9||s.charCodeAt(ee)===13);)ee++;if(ee<g&&s.charCodeAt(ee)===10){Z=!0;break}}if(s.charCodeAt($)===96){let ee=0;for(;$+ee<g&&s.charCodeAt($+ee)===96;)ee++;if(ee===M){W=$+ee;break}$+=ee;continue}$++}if(W!==-1){Y+=" ",k=W;continue}if(!Z)return null;Y+=s.slice(k,k+M),k+=M;continue}Y+=s[k++]}a=Y}let c=new Set;for(let g=0;g<t.length;g++){let k=t[g]?._nameL??String(t[g]?.name||"").toLowerCase();k&&c.add(k)}let l=(g,k)=>{if(k<=0)return!0;let Y=g[k-1];return/\s/.test(Y)||Y.charCodeAt(0)>127},f=(g,k)=>{if(!g||g.indexOf(":")===-1||c.size===0)return g;let Y=g.length,U="",M=0;for(;M<Y;){if(g.charCodeAt(M)!==58){let Z=g.indexOf(":",M);if(Z===-1){U+=g.slice(M);break}U+=g.slice(M,Z),M=Z;continue}let $=-1,W=Math.min(Y,M+66);for(let Z=M+1;Z<W;Z++){let ee=g.charCodeAt(Z);if(ee===10||ee===13)break;if(ee===58){$=Z;break}}if($>M+1&&l(g,M)){let Z=g.slice(M+1,$);if(Array.from(Z).length<=32&&c.has(Z.toLowerCase())){U+=k,M=$+1;continue}}if($>M){U+=g.slice(M,$),M=$;continue}U+=":",M++}return U},d=s.match(/:([^:\s\r\n`]{1,36})$/);if(d&&Array.from(d[1]).length<=18){let g=s.length-d[0].length,k=g>0?s[g-1]:"",Y=s.lastIndexOf(`
`,g-1)+1,U=s.slice(Y,g),M=l(s,g),$=/^[A-Za-z0-9_\u0080-\uFFFF]|^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(d[1]),W=f(U,""),Z=!1,ee=W.lastIndexOf(":");if(ee>=0&&l(W,ee)){let F=W.slice(ee+1);F.length>0&&F.length<=64&&!/^\s/.test(F)&&Array.from(F).length<=32&&c.has(F.toLowerCase())&&(Z=!0)}let ge=g>0&&!/\s/.test(k)&&Z;if(M&&$&&!ge){let F=d[1].toLowerCase(),Q=[];for(let fe=0;fe<t.length;fe++){let de=t[fe],ue=de._nameL??(de.name||"").toLowerCase(),ye=de._kwL??(de.keywords||"").toLowerCase(),ve=de._loreL??(de.lore||"").toLowerCase(),ae=de._catL??(de.category||"").toLowerCase(),oe=0;ue===F?oe+=160:ue.startsWith(F)?oe+=95:ue.includes(F)&&(oe+=65),ye.includes(F)&&(oe+=32),ve&&ve.includes(F)&&(oe+=26),ae.includes(F)&&(oe+=20),oe>0&&(oe+=de._boost??(de.annotated?16:0)+(de.pinned?14:0)+Math.min(8,de.useCount||0),Q.push({score:oe,sticker:de}))}return Q.sort((fe,de)=>de.score-fe.score),Q.length===0?null:{mode:"colon",trigger:d[0],replaceLen:d[0].length,items:Q.slice(0,n).map(fe=>fe.sticker)}}}let u=a.trim();if(/[\r\n]/.test(o)||u.length<2||u.length>48||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(u))return null;let p=u.replace(/\s+$/,"");if(p.endsWith(":")&&c.size>0){let g=p.lastIndexOf(":",p.length-2);if(g>=0&&p.length-2-g<=64&&l(p,g)){let k=p.slice(g+1,-1);if(k&&!/[\r\n]/.test(k)&&Array.from(k).length<=32&&c.has(k.toLowerCase()))return null}}let h=g=>g>=48&&g<=57||g>=97&&g<=122||g===95,m=g=>h(g)||g===45,y=g=>{for(let k=0;k<g.length;k++)if(g.charCodeAt(k)>127)return!1;return g.length>0},w=(g,k,Y=!1)=>{let U=k.length;if(!g||!U||U>g.length)return-1;let M=h(k.charCodeAt(0)),$=k.charCodeAt(U-1),W=!1;if(h($))if(Y)W=!0;else if(!k.includes(" ")&&!k.includes("-"))W=U<=3;else{let ee=0;for(let ge=U-1;ge>=0&&h(k.charCodeAt(ge));ge--)ee++;W=ee<=3}let Z=0;for(;Z<=g.length-U;){let ee=g.indexOf(k,Z);if(ee<0)return-1;let ge=!M||ee===0||!h(g.charCodeAt(ee-1)),F=!W||ee+U>=g.length||!h(g.charCodeAt(ee+U));if(ge&&F)return ee;Z=ee+1}return-1},x=(g,k)=>!g||!k?!1:y(k)?w(g,k)>=0?!0:k.includes(" ")?w(g,k.replace(/ /g,"-"))>=0:k.includes("-")?w(g,k.replace(/-/g," "))>=0:!1:g.includes(k),b=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/,C=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)){0,3}\s+$/i,v=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,A=(g,k)=>{if(k<=0)return!1;let Y=g.slice(Math.max(0,k-40),k);return Y?C.test(Y)||b.test(Y):!1},E=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),_=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),I=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),L=f(u," ").trim();if(!L)return null;let D=L.split(/[\r\n，,。.!！;；、]+/).map(g=>g.trim()).filter(Boolean),q=D[D.length-1]||L,B=q.replace(/^[\s:："'“”‘’()（）\[\]【】~～]+|[:：?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),P=B.toLowerCase();if(!P||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(P)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(P)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(P)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(P))return null;let O=P.split(/\s+/).filter(Boolean),G=O[O.length-1]||P,j=G;for(;j.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(j);)j=j.slice(0,-1);let N=new Set,z=[],ce=Array.isArray(r)?r:[],K=!1;for(let g=0;g<ce.length;g++){let k=ce[g];if(!k||!k.exclusive||!k.match)continue;if(k.match.exec(q)){K=!0;for(let U=0;U<k.expand.length;U++){let M=String(k.expand[U]||"").toLowerCase();(M.length>=2||M.length===1&&M.charCodeAt(0)>127)&&N.add(M)}break}}if(!K)for(let g=0;g<ce.length;g++){let k=ce[g];if(!k||k.exclusive||!k.match)continue;let Y=k.match.exec(q);if(Y&&!(!k.allowNegated&&A(q,Y.index))){for(let U=0;U<k.expand.length;U++){let M=String(k.expand[U]||"").toLowerCase();(M.length>=2||M.length===1&&M.charCodeAt(0)>127)&&N.add(M)}if(Array.isArray(k.branches)&&k.branches.length>1)for(let U=0;U<k.branches.length;U++){let M=k.branches[U];if(Array.isArray(M)&&M.length>0){let $=[];for(let W=0;W<M.length;W++){let Z=String(M[W]||"").toLowerCase();(Z.length>=2||Z.length===1&&Z.charCodeAt(0)>127)&&$.push(Z)}$.length>0&&z.push($)}}}}if(!K&&i&&typeof i=="object"&&!Array.isArray(i)){let g=Object.entries(i),k=Math.min(g.length,64);for(let Y=0;Y<k;Y++){let U=String(g[Y][0]||"").trim(),M=g[Y][1];if(!U||!Array.isArray(M)||M.length===0)continue;let $=U.split("|").map(ee=>ee.trim().toLowerCase()).filter(Boolean),W=!1;for(let ee=0;ee<$.length;ee++){let ge=$[ee];if(!ge)continue;let F=-1;if(y(ge)){let Q=ge.length,fe=0;for(;fe<=P.length-Q;){let de=P.indexOf(ge,fe);if(de<0)break;let ue=de===0||!m(P.charCodeAt(de-1)),ye=de+Q>=P.length||!m(P.charCodeAt(de+Q));if(ue&&ye){F=de;break}fe=de+1}}else F=P.indexOf(ge);if(F>=0&&!A(P,F)){W=!0;break}}if(!W)continue;if(M.some(ee=>Array.isArray(ee))){let ee=Math.min(M.length,8);for(let ge=0;ge<ee;ge++){let F=M[ge];if(!Array.isArray(F))continue;let Q=[],fe=Math.min(F.length,12);for(let de=0;de<fe;de++){let ue=String(F[de]||"").trim().toLowerCase();(ue.length>=2||ue.length===1&&ue.charCodeAt(0)>127)&&(Q.push(ue),N.add(ue))}Q.length>0&&z.push(Q)}}else{let ee=Math.min(M.length,24);for(let ge=0;ge<ee;ge++){let F=String(M[ge]||"").trim().toLowerCase();(F.length>=2||F.length===1&&F.charCodeAt(0)>127)&&N.add(F)}}}}if(!K&&N.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)\s+(?:(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(P)||/(?:^|[我你他她它咱这那也真都并还])(?:不是|并非)?(?:不怎么|不要|不太|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|难过|伤心|委屈|破防|急|慌|怕|累|困|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(j)))return null;let J=/(?:这样也?|那也?|这也?)?可以(?:[的了]?(?:吗|呢|吧|么)\s*[?？]*|\s*[?？]+)$/i.test(q),T=J||!/可以(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*$/.test(B),S=g=>T&&g==="\u53EF\u4EE5"||J&&/^(?:这样也?|那也?|这也?)?可以[的了]?$/.test(g),R=new Set,ne=g=>{let k=String(g||"").trim();k.length<2||k.length>24||S(k)||!k.includes(" ")&&(E.has(k)||_.has(k))||R.add(k)};if(K)P.length>=2&&P.length<=24&&ne(P);else{if(P.length>=2&&P.length<=24&&ne(P),O.length>=2){let g=[],k=0;for(let W=0;W<O.length;W++){let Z=P.indexOf(O[W],k),ee=Z>=0?Z:k;g.push(ee),k=ee+O[W].length}let Y=-1;for(let W=Math.max(0,O.length-5);W<O.length;W++)v.test(O[W])&&(Y=W);if(O.length>=3){let W=g[O.length-3];A(P,W)||ne(O.slice(-3).join(" "))}let U=g[O.length-2];Y!==O.length-3&&!A(P,U)&&ne(O.slice(-2).join(" "));let M=O[O.length-1],$=g[O.length-1];M.length>=2&&Y<0&&!A(P,$)&&ne(M)}if(j!==G&&j.length>=2&&j.length<=24){let g=P.lastIndexOf(j);(g<0||!A(P,g))&&ne(j)}if(/[^\x00-\x7f]/.test(G)){let g=/[a-z0-9_]{2,}/g,k;for(;(k=g.exec(G))!==null;)!E.has(k[0])&&!A(G,k.index)&&ne(k[0])}}let le=new Set,te=new Set;if(!K&&/[\u4e00-\u9fa5]/.test(j)){let g=Math.max(0,j.length-7),k=j.slice(g),Y=k.length;if(Y>=3){let U=k.slice(-3),M=g+Y-3;/^[\u4e00-\u9fa5]{3}$/.test(U)&&!S(U)&&!R.has(U)&&!A(j,M)&&le.add(U)}if(Y>=2){let U=k.slice(-2),M=g+Y-2;/^[\u4e00-\u9fa5]{2}$/.test(U)&&!_.has(U)&&!S(U)&&!R.has(U)&&!A(j,M)&&le.add(U)}for(let U=0;U<=Y-3;U++){let M=k.slice(U,U+3);/^[\u4e00-\u9fa5]{3}$/.test(M)&&!S(M)&&!R.has(M)&&!le.has(M)&&!A(j,g+U)&&te.add(M)}for(let U=0;U<=Y-2;U++){let M=k.slice(U,U+2);/^[\u4e00-\u9fa5]{2}$/.test(M)&&!_.has(M)&&!S(M)&&!R.has(M)&&!le.has(M)&&!A(j,g+U)&&te.add(M)}}let ie="";if(!K&&N.size===0&&j.length>=2&&j.length<=6){let g=j.slice(-2),k=j.length-2;/^([\u4e00-\u9fa5])\1$/.test(g)&&!I.has(g)&&!A(j,k)&&(ie=g[0])}let re=Array.from(R),V=Array.from(le),H=Array.from(te),he=Array.from(N);if(re.length===0&&V.length===0&&H.length===0&&he.length===0&&!ie)return null;let X=[],pe=24;for(let g=0;g<t.length;g++){let k=t[g];if(k.pendingTag)continue;let Y=k._nameL??(k.name||"").toLowerCase(),U=k._kwL??(k.keywords||"").toLowerCase(),M=k._loreL??(k.lore||"").toLowerCase(),$=k._catL??(k.category||"").toLowerCase(),W=0,Z=0,ee=0,ge=0;for(let ae=0;ae<re.length;ae++){let oe=re[ae],Se=oe.includes(" "),be=oe.length>=3;if(Y===oe)95>W&&(W=95);else if(x(Y,oe)){let Te=Se?82:be?68:58;Te>W&&(W=Te)}if(x(U,oe)){let Te=Se?64:be?50:42;Te>Z&&(Z=Te)}if(M&&x(M,oe)){let Te=Se?56:be?42:36;Te>ee&&(ee=Te)}x($,oe)&&18>ge&&(ge=18)}let F=W>0||Z>0||ee>0,Q=0,fe=0,de=0;for(let ae=0;ae<V.length;ae++){let oe=V[ae],Se=oe.length>=3;if(x(Y,oe)){let be=Se?52:42;be>Q&&(Q=be)}if(x(U,oe)){let be=Se?38:30;be>fe&&(fe=be)}if(M&&x(M,oe)){let be=Se?34:26;be>de&&(de=be)}}let ue=0;for(let ae=0;ae<H.length;ae++){let oe=H[ae],Se=oe.length>=3;x(Y,oe)&&(ue+=Se?40:24),x(U,oe)&&(ue+=Se?30:18),M&&x(M,oe)&&(ue+=Se?26:16)}ue>64&&(ue=64);let ye=0;for(let ae=0;ae<he.length;ae++){let oe=he[ae];R.has(oe)&&F||(x(Y,oe)&&(ye+=28),x(U,oe)&&(ye+=24),M&&x(M,oe)&&(ye+=24),x($,oe)&&!(ge>0&&R.has(oe))&&(ye+=12))}ye>120&&(ye=120);let ve=W+Z+ee+ge+Q+fe+de+ue+ye;if(ve>=pe){let ae=null;if(z.length>1){ae=[];for(let Te=0;Te<z.length;Te++){let ze=z[Te];for(let Ve=0;Ve<ze.length;Ve++){let et=ze[Ve];if(x(Y,et)||x(U,et)||M&&x(M,et)){ae.push(Te);break}}}}let oe=k._boost??(k.annotated?18:0)+(k.pinned?14:0)+Math.min(8,k.useCount||0),Se=k.category||"\u65E5\u5E38\u53CD\u5E94",be=M?"L:"+Se+":"+M.slice(0,8):"C:"+Se;X.push({score:ve+oe,matchScore:ve,sticker:k,directHit:F,hitBranches:ae,bucket:be})}}if(X.length===0&&ie)for(let g=0;g<t.length;g++){let k=t[g];if(k.pendingTag)continue;let U=(k._nameL??(k.name||"").toLowerCase()).indexOf(ie);if(U<0)continue;let M=U<=2?36:26,$=k._boost??(k.annotated?18:0)+(k.pinned?14:0)+Math.min(8,k.useCount||0),W=k._loreL??(k.lore||"").toLowerCase(),Z=k.category||"\u65E5\u5E38\u53CD\u5E94",ee=W?"L:"+Z+":"+W.slice(0,8):"C:"+Z;X.push({score:M+$,matchScore:M,sticker:k,directHit:!1,hitBranches:null,bucket:ee})}if(X.sort((g,k)=>k.score-g.score),X.length===0)return null;let _e;if(z.length>1&&X.length>1){let g=[],k=new Set,Y=new Set,U=$=>{if(g.push($.sticker),k.add($.sticker),$.hitBranches)for(let W=0;W<$.hitBranches.length;W++)Y.add($.hitBranches[W])};X[0].directHit&&U(X[0]);let M=[];for(let $=0;$<z.length;$++)if(!Y.has($))for(let W=0;W<X.length;W++){let Z=X[W];if(!k.has(Z.sticker)&&Z.hitBranches&&Z.hitBranches.includes($)){M.push({b:$,entry:Z});break}}M.sort(($,W)=>W.entry.score-$.entry.score);for(let $=0;$<M.length&&g.length<n;$++){let{b:W,entry:Z}=M[$];Y.has(W)||k.has(Z.sticker)||U(Z)}for(let $=0;$<X.length&&g.length<n;$++)k.has(X[$].sticker)||U(X[$]);_e=g}else if(X.length>2&&n>2){let g=[X[0].sticker],k=new Set([X[0].sticker]),Y=new Set([X[0].bucket]),U=Math.max(pe,X[0].matchScore*.5);for(let M=1;M<X.length&&g.length<n;M++){let $=X[M];$.matchScore<U||Y.has($.bucket)||(g.push($.sticker),k.add($.sticker),Y.add($.bucket))}for(let M=1;M<X.length&&g.length<n;M++){let $=X[M];k.has($.sticker)||(g.push($.sticker),k.add($.sticker))}_e=g}else _e=X.slice(0,n).map(g=>g.sticker);let Pe=B||q;if(Pe.length>18)if(O.length>=2){let g=O.slice(-2).join(" ");Pe=g.length<=18?g:O[O.length-1].slice(0,18)}else Pe=Pe.slice(-12);return{mode:"phrase",trigger:Pe,replaceLen:D.length===1&&o.length<=16?o.length:0,items:_e}}function vf({mode:e="ipc",baseUrl:t="",token:r="",instanceId:n=""}={}){let i=Wo.map(l=>{let f=[];return l.allowNegated&&f.push("allowNegated: true"),l.exclusive&&f.push("exclusive: true"),Array.isArray(l.branches)&&f.push(`branches: ${JSON.stringify(l.branches)}`),`{ match: ${l.match.toString()}, expand: ${JSON.stringify(l.expand)}${f.length?`, ${f.join(", ")}`:""} }`}).join(`,
      `),s=JSON.stringify(Object.fromEntries(br.map(l=>[l.key,l.en]))),o=e==="http",a=String(n||(o?"sidecar":"ipc"));return`;(() => {
  try {${o?`
    const HTTP_BASE = ${JSON.stringify(String(t||"").replace(/\/+$/,""))};
    const HTTP_TOKEN = ${JSON.stringify(String(r||""))};
    const INSTANCE_ID = ${JSON.stringify(a)};
    const SIDECAR_TAG = 'sidecar:' + INSTANCE_ID;
    if (!HTTP_BASE || !HTTP_TOKEN) return;
    const rootEl = document.documentElement;
    const domTag = rootEl?.getAttribute?.('data-agy-stickers-overlay') || '';
    if (domTag === 'ipc' || domTag.startsWith('ipc:')) return;
    if (domTag === SIDECAR_TAG && globalThis.__agyStickersOverlayReady) return;
    // Claim shared DOM ownership FIRST, then broadcast teardown across ALL isolated worlds
    if (rootEl?.setAttribute) {
      rootEl.setAttribute('data-agy-stickers-overlay', SIDECAR_TAG);
    }
    if (typeof globalThis.__agyStickersCleanup === 'function') {
      try { globalThis.__agyStickersCleanup(); } catch {}
      if (rootEl?.setAttribute) rootEl.setAttribute('data-agy-stickers-overlay', SIDECAR_TAG);
    }
    try {
      if (typeof Event === 'function' && typeof document.dispatchEvent === 'function') {
        document.dispatchEvent(new Event('agy-stickers:teardown'));
      }
    } catch {}
    // Defensive sweep in case a prior isolated world disappeared before cleanup ran
    try { document.getElementById('agy-stickers-shadow-host')?.remove?.(); } catch {}
    try {
      for (const oldBtn of document.querySelectorAll('.agy-stk-composer-btn')) oldBtn.remove?.();
    } catch {}
    globalThis.__agyStickersOverlayReady = true;
    globalThis.__agyStickersOverlayMode = 'sidecar';
    globalThis.__agyStickersInstanceId = INSTANCE_ID;

    const apiFetch = async (path, init = {}) => {
      const headers = Object.assign({ 'X-Agy-Stickers-Token': HTTP_TOKEN }, init.headers || {});
      const res = await fetch(HTTP_BASE + path, Object.assign({}, init, { headers, cache: 'no-store' }));
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    };

    const transport = {
      list: () => apiFetch('/api/list'),
      prefs: () => apiFetch('/api/prefs'),
      media: ({ hash, ext }) =>
        apiFetch('/api/media?hash=' + encodeURIComponent(hash) + '&ext=' + encodeURIComponent(ext)).then((r) => (r && r.url) || null),
      mediaBatch: ({ items }) =>
        apiFetch('/api/media-batch', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items }),
        }),
      onChanged: (cb, isSynced) => {
        let lastSig = '';
        let timer = null;
        let stopped = false;
        const poll = async () => {
          if (stopped || document.hidden) return;
          if (document.documentElement?.getAttribute?.('data-agy-stickers-overlay') !== SIDECAR_TAG) return;
          try {
            const st = await apiFetch('/api/version');
            if (stopped || document.documentElement?.getAttribute?.('data-agy-stickers-overlay') !== SIDECAR_TAG) return;
            const sig = String((st && st.sig) || '');
            if (!sig) return;
            if (typeof isSynced === 'function' && !isSynced()) {
              const ok = await cb();
              if (ok) lastSig = sig;
              return;
            }
            if (!lastSig) {
              lastSig = sig;
              return;
            }
            if (sig !== lastSig) {
              const ok = await cb();
              if (ok) lastSig = sig;
            }
          } catch {}
        };
        poll();
        timer = setInterval(poll, 4000);
        return () => {
          stopped = true;
          clearInterval(timer);
        };
      },
    };`:`
    const { ipcRenderer } = require('electron');
    const domTag = document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '';
    if (!ipcRenderer || globalThis.__agyStickersOverlayReady || domTag === 'ipc' || domTag.startsWith('ipc:')) return;
    if (document.documentElement?.setAttribute) {
      document.documentElement.setAttribute('data-agy-stickers-overlay', 'ipc');
      if (domTag.startsWith('sidecar:')) {
        try {
          if (typeof Event === 'function' && typeof document.dispatchEvent === 'function') {
            document.dispatchEvent(new Event('agy-stickers:teardown'));
          }
        } catch {}
      }
    }
    globalThis.__agyStickersOverlayReady = true;
    globalThis.__agyStickersOverlayMode = 'ipc';

    const transport = {
      list: () => ipcRenderer.invoke('agy-stickers:list'),
      prefs: () => ipcRenderer.invoke('agy-stickers:prefs'),
      media: ({ hash, ext }) => ipcRenderer.invoke('agy-stickers:media', { hash, ext }),
      mediaBatch: ({ items }) => ipcRenderer.invoke('agy-stickers:media-batch', { items }),
      onChanged: (cb, isSynced) => {
        ipcRenderer.on('agy-stickers:changed', cb);
        let retryCount = 0;
        let stopped = false;
        let retryTimer = null;
        const scheduleRetry = () => {
          if (stopped || retryCount >= 3) return;
          retryCount++;
          retryTimer = setTimeout(async () => {
            if (stopped || (typeof isSynced === 'function' && isSynced())) return;
            const ok = await cb();
            if (!ok) scheduleRetry();
          }, 1200 * retryCount);
        };
        scheduleRetry();
        return () => {
          stopped = true;
          clearTimeout(retryTimer);
          try { ipcRenderer.removeListener?.('agy-stickers:changed', cb); } catch {}
        };
      },
    };`}

    // Centralized host DOM selector registry (single source of truth for Antigravity Desktop upgrades)
    const HOST_SELECTORS = Object.freeze({
      editor: '[data-lexical-editor="true"][contenteditable="true"], [role="textbox"][contenteditable="true"]',
      editorFallback: '[contenteditable="true"]',
      composerFooter: '.agy-composer-footer, [data-testid="composer-footer"]',
      userBubble: '[data-testid="user-message-content"], [class*="user-message-content"]',
      mediaCard: '[data-carousel-media-src]',
      mediaOuter: ['.group\\\\/media', '[data-testid="media-card-frame"]'],
      hostSurface: '.agy-sheet',
      skipBubbleAncestors: 'code, pre, script, style, textarea, input, [contenteditable="true"]',
    });

    const DEBUG_ON = (() => {
      try { return localStorage.getItem('agy-stickers-debug') === '1'; } catch { return false; }
    })();
    const dbg = (...args) => {
      if (DEBUG_ON) try { console.debug('[agy-stickers]', ...args); } catch {}
    };

    const INLINE_RULES = [
      ${i}
    ];
    const CAT_EN = Object.assign(Object.create(null), ${s});
    const matchInlineSuggestionsCore = ${Ko.toString()};

    const OV_TEXT = {
      en: {
        searchPlaceholder: 'Search memes... (\u2191\u2193\u2190\u2192 + Enter)',
        diceTitle: 'Pick a random meme',
        suggestToggleTitle: 'Type-to-suggest popup while typing (press \u2193 to pick)',
        suggestOn: 'Suggest: ON',
        suggestOff: 'Suggest: OFF',
        closeTitle: 'Dismiss (Esc)',
        hintColonFocus: '<b>\u2190 \u2192</b> Switch \xB7 <b>Enter</b> Complete \xB7 Esc Cancel',
        hintPhraseFocus: '<b>\u2190 \u2192</b> Switch \xB7 <b>Enter</b> Append \xB7 <b>Shift+Enter</b> Replace',
        hintColonIdle: 'Press <b>"\u2193"</b> or <b>Tab</b> to complete',
        hintPhraseIdle: 'Press <b>"\u2193"</b> to pick a meme',
        matchTrigger: (tr) => 'Match "' + tr + '"',
        clickOrDown: 'Click or press \u2193',
        tileActionTitle: (name) => ':' + name + ': (Click to append / Shift+Click to replace)',
        tabAll: 'All',
        tabPinned: '\u2605 Pinned',
        footCount: (n) => n + (n === 1 ? ' meme' : ' memes'),
        emptyGrid: 'No matching memes \xB7 Import from sidebar Studio',
        composerTitle: 'AGY Stickers (Alt+E)',
        composerAria: 'AGY Stickers',
      },
      zh: {
        searchPlaceholder: '\u641C\u7D22\u4E2A\u4EBA\u8868\u60C5\u2026 (\u2191\u2193\u2190\u2192 + Enter)',
        diceTitle: '\u968F\u673A\u6765\u4E00\u5F20',
        suggestToggleTitle: '\u6253\u5B57\u65F6\u81EA\u52A8\u5F39\u51FA\u8868\u60C5\u8054\u60F3\uFF08\u6309 \u2193 \u952E\u9009\u56FE\uFF09',
        suggestOn: '\u6253\u5B57\u8054\u60F3: \u5F00',
        suggestOff: '\u6253\u5B57\u8054\u60F3: \u5173',
        closeTitle: '\u5FFD\u7565 (Esc)',
        hintColonFocus: '<b>\u2190 \u2192</b> \u5207\u6362 \xB7 <b>Enter</b> \u8865\u5168 \xB7 Esc \u53D6\u6D88',
        hintPhraseFocus: '<b>\u2190 \u2192</b> \u5207\u6362 \xB7 <b>Enter</b> \u8FFD\u52A0 \xB7 <b>Shift+Enter</b> \u66FF\u6362',
        hintColonIdle: '\u6309 <b>"\u2193"</b> \u6216 <b>Tab</b> \u8865\u5168\u8868\u60C5',
        hintPhraseIdle: '\u6309 <b>"\u2193"</b> \u952E\u9009\u62E9\u8868\u60C5',
        matchTrigger: (tr) => '\u5339\u914D\u300C' + tr + '\u300D',
        clickOrDown: '\u70B9\u51FB\u6216\u6309 \u2193 \u9009\u7528',
        tileActionTitle: (name) => ':' + name + ':\uFF08\u70B9\u51FB\u8FFD\u52A0 / Shift+\u70B9\u51FB\u66FF\u6362\uFF09',
        tabAll: '\u5168\u90E8',
        tabPinned: '\u2605 \u5E38\u7528',
        footCount: (n) => '\u5171 ' + n + ' \u5F20',
        emptyGrid: '\u6682\u65E0\u5339\u914D\u8868\u60C5 \xB7 \u53EF\u5728\u4FA7\u8FB9\u680F\u5BFC\u5165',
        composerTitle: 'AGY Stickers \u4E2A\u4EBA\u8868\u60C5\u5E93 (Alt+E)',
        composerAria: 'AGY Stickers \u4E2A\u4EBA\u8868\u60C5\u5E93',
      },
    };

    let prefLang = 'auto';
    let customAliases = {};
    const activeLang = () => (prefLang === 'zh' || prefLang === 'en' ? prefLang : String(navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en');
    const ot = () => OV_TEXT[activeLang()] || OV_TEXT.en;
    const catLabel = (cat) => (activeLang() === 'zh' ? cat : (CAT_EN[cat] || cat));

    let stickers = [];
    let byName = new Map();
    let byHashExt = new Set();
    let libraryRev = 0;
    const mediaCache = new Map();
    const inflight = new Map();
    const cleanups = [];
    const onEvent = (target, type, fn, opts) => {
      if (!target || typeof target.addEventListener !== 'function') return;
      target.addEventListener(type, fn, opts);
      cleanups.push(() => {
        try { target.removeEventListener?.(type, fn, opts); } catch {}
      });
    };

    let shadowHost = null;
    let shadow = null;
    let popEl = null;
    let stageEl = null;
    let suggestEl = null;
    let draftBarEl = null;

    let activeCategory = '';
    let searchText = '';
    let isOpen = false;
    let focusIndex = 0;
    let currentFiltered = [];

    let suggestEnabled = true;
    try { if (localStorage.getItem('agy-stickers-inline-suggest') === '0') suggestEnabled = false; } catch {}
    let isComposing = false;
    let suggestTimer = null;
    let suggestResult = null;
    let suggestFocusIdx = -1;
    let suggestEditor = null;
    let dismissedText = '';

    const ICON_TRIGGER =
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M6.5 3.5h11a3 3 0 0 1 3 3v8.5l-5.5 5.5H6.5a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3Z"/>' +
      '<path d="M15 20.5V16a1.5 1.5 0 0 1 1.5-1.5h4"/>' +
      '<circle cx="9.2" cy="10.2" r="1" fill="currentColor" stroke="none"/>' +
      '<circle cx="14.8" cy="10.2" r="1" fill="currentColor" stroke="none"/>' +
      '<path d="M9.2 13.6c1 1.4 3.6 1.4 4.6 0"/></svg>';
    const ICON_DICE =
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor" stroke="none"/></svg>';
    const ICON_STAR =
      '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

    const EDITOR_SEL = HOST_SELECTORS.editor;
    const findComposerEditor = (override = null) =>
      override || document.querySelector(EDITOR_SEL) || document.querySelector(HOST_SELECTORS.editorFallback);
    const readEditorText = (ed) => (ed ? (ed.innerText || ed.textContent || '').replace(/\\u200B/g, '') : '');
    const applyThemeClass = (el, dark) => {
      el.classList.toggle('dark', dark);
      el.classList.toggle('light', !dark);
    };

    function putMediaCache(key, url, cap = 460) {
      if (!url) return;
      if (mediaCache.size > cap) mediaCache.delete(mediaCache.keys().next().value);
      mediaCache.set(key, url);
    }

    async function fetchMedia(s) {
      const key = s.hash + '.' + s.ext;
      if (mediaCache.has(key)) return mediaCache.get(key);
      if (inflight.has(key)) return inflight.get(key);
      const p = transport
        .media({ hash: s.hash, ext: s.ext })
        .then((url) => {
          inflight.delete(key);
          putMediaCache(key, url, 420);
          return url;
        })
        .catch(() => {
          inflight.delete(key);
          return null;
        });
      inflight.set(key, p);
      return p;
    }

    async function prefetchMediaBatch(items) {
      const missing = [];
      const seen = new Set();
      for (const s of items) {
        const key = s.hash + '.' + s.ext;
        if (mediaCache.has(key) || seen.has(key)) continue;
        seen.add(key);
        missing.push({ hash: s.hash, ext: s.ext });
      }
      for (let i = 0; i < missing.length; i += 32) {
        try {
          const map = await transport.mediaBatch({ items: missing.slice(i, i + 32) });
          if (map && typeof map === 'object') {
            for (const [k, url] of Object.entries(map)) putMediaCache(k, url, 480);
          }
        } catch {
          break;
        }
      }
    }

    function detectHostDarkMode() {
      try {
        for (const el of [document.querySelector(HOST_SELECTORS.hostSurface), document.body, document.documentElement].filter(Boolean)) {
          const m = (getComputedStyle(el).backgroundColor || '').match(/rgba?\\(\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)(?:\\s*,\\s*([\\d.]+))?\\s*\\)/);
          if (m && (m[4] === undefined || parseFloat(m[4]) > 0.15)) {
            return 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]) < 140;
          }
        }
        const bCls = document.body?.classList;
        const hCls = document.documentElement?.classList;
        if (bCls?.contains('theme-light') && !bCls?.contains('dark')) return false;
        if (bCls?.contains('dark') || bCls?.contains('theme-dark') || bCls?.contains('dark-theme') || hCls?.contains('dark')) return true;
        const fm = (getComputedStyle(document.body).color || '').match(/rgba?\\(\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)/);
        if (fm) return 0.299 * Number(fm[1]) + 0.587 * Number(fm[2]) + 0.114 * Number(fm[3]) > 145;
      } catch {}
      return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ?? true;
    }

    function syncOverlayLocale() {
      const L = ot();
      if (popEl) {
        const searchEl = popEl.querySelector('.search');
        if (searchEl) searchEl.placeholder = L.searchPlaceholder;
        const diceEl = popEl.querySelector('.dice');
        if (diceEl) diceEl.title = L.diceTitle;
        const toggleBtn = popEl.querySelector('.foot-toggle');
        if (toggleBtn) {
          toggleBtn.title = L.suggestToggleTitle;
          toggleBtn.textContent = suggestEnabled ? L.suggestOn : L.suggestOff;
          toggleBtn.classList.toggle('on', suggestEnabled);
        }
      }
      const closeEl = suggestEl?.querySelector('.sg-close');
      if (closeEl) closeEl.title = L.closeTitle;
      for (const btn of document.querySelectorAll('.agy-stk-composer-btn')) {
        btn.title = L.composerTitle;
        btn.setAttribute('aria-label', L.composerAria);
      }
    }

    const EXPECTED_OWNER_TAG = globalThis.__agyStickersOverlayMode === 'sidecar' ? 'sidecar:' + globalThis.__agyStickersInstanceId : 'ipc';
    let tornDown = false;
    let hasSyncedList = false;
    const isAlive = () => {
      if (tornDown) return false;
      const cur = document.documentElement?.getAttribute?.('data-agy-stickers-overlay');
      return !cur || cur === EXPECTED_OWNER_TAG;
    };

    async function refreshList() {
      if (!isAlive()) return false;
      try {
        const [list, prefs] = await Promise.all([
          transport.list(),
          transport.prefs().catch(() => null),
        ]);
        if (!isAlive()) return false;
        if (!Array.isArray(list)) return false;
        if (prefs && typeof prefs === 'object') {
          if (typeof prefs.lang === 'string') {
            prefLang = prefs.lang === 'zh' || prefs.lang === 'en' ? prefs.lang : 'auto';
          }
          customAliases =
            prefs.customAliases && typeof prefs.customAliases === 'object' && !Array.isArray(prefs.customAliases)
              ? prefs.customAliases
              : {};
        }
        syncOverlayLocale();
        for (const s of list) {
          const enCat = (CAT_EN[s.category] || '').toLowerCase();
          s._nameL = (s.name || '').toLowerCase();
          s._kwL = (s.keywords || '').toLowerCase();
          s._loreL = (s.lore || '').toLowerCase();
          s._catL = (s.category || '').toLowerCase() + (enCat ? ' ' + enCat : '');
          s._hay = s._nameL + ' ' + s._catL + ' ' + s._kwL + (s._loreL ? ' ' + s._loreL : '');
          s._boost = (s.annotated ? 18 : 0) + (s.pinned ? 14 : 0) + Math.min(8, s.useCount || 0);
        }
        stickers = list;
        byName = new Map(list.map((s) => [s.name, s]));
        byHashExt = new Set(list.map((s) => (s.hash + '.' + s.ext).toLowerCase()));
        libraryRev++;
        hasSyncedList = true;
        dbg('list synced', { count: list.length, rev: libraryRev, mode: globalThis.__agyStickersOverlayMode });
        tagStickerMediaCards(document);
        scanUserBubbles(document);
        if (isOpen) renderGrid();
        if (suggestResult) renderSuggestionDock();
        return true;
      } catch {
        return false;
      }
    }

    function injectScopedPageStyles() {
      if (document.getElementById('agy-stickers-scoped-css')) return;
      const style = document.createElement('style');
      style.id = 'agy-stickers-scoped-css';
      const carouselSels = [
        '[data-carousel-media-src*="agy-stickers/media/"]',
        '[data-carousel-media-src*="agy-stickers%2Fmedia%2F"]',
        '[data-carousel-media-src*="agy-stickers\\\\\\\\media\\\\\\\\"]',
      ];
      const cardHas = [
        ...carouselSels,
        'img[src*="/agy-stickers/media/"]',
        'img[src*="agy-stickers%2Fmedia%2F"]',
        'img[alt^="agy-stickers:"]',
      ];
      const imgMatch = [...carouselSels.map((s) => s + ' img'), '[data-agy-sticker="1"] img', ...cardHas.slice(3)].join(', ');
      const frameSel = [
        '[data-agy-sticker="1"]',
        '[data-agy-sticker="1"] [data-testid="media-card-frame"]',
        '[data-agy-sticker="1"] [data-carousel-media-src]',
        ...cardHas.map((s) => '[data-testid="media-card-frame"]:has(' + s + ')'),
        ...cardHas.map((s) => '.group\\\\/media:has(' + s + ')'),
        ...carouselSels,
      ].join(', ');
      const hideSel = [
        '[data-agy-sticker="1"] > [data-testid="media-card-frame"] ~ div',
        ...cardHas.map((s) => '.group\\\\/media:has(' + s + ') > [data-testid="media-card-frame"] ~ div'),
        '[data-agy-sticker="1"] [data-testid="media-overflow-menu"]',
        ...cardHas.map((s) => '.group\\\\/media:has(' + s + ') [data-testid="media-overflow-menu"]'),
      ].join(', ');

      style.textContent = [
        imgMatch + ' { max-width: 136px !important; max-height: 136px !important; width: auto !important; height: auto !important; object-fit: contain !important; border-radius: 10px !important; border: none !important; box-shadow: none !important; background: transparent !important; display: inline-block !important; margin: 2px 0 !important; filter: drop-shadow(0 3px 8px rgba(0,0,0,0.16)); }',
        frameSel + ' { width: fit-content !important; max-width: fit-content !important; border: none !important; background: transparent !important; box-shadow: none !important; padding: 0 !important; overflow: visible !important; }',
        hideSel + ' { display: none !important; }',
        '.agy-stk-composer-btn { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto; pointer-events: auto; width: 28px; height: 28px; margin: 0 2px; padding: 0; border-radius: 9999px; border: none; background: transparent; color: var(--muted-foreground, inherit); cursor: pointer; opacity: 0.82; transition: opacity .14s, background .14s, transform .14s, color .14s; }',
        '.agy-stk-composer-btn:hover { opacity: 1; color: var(--foreground, inherit); background: rgba(128,128,128,0.16); transform: scale(1.06); }',
        '.agy-stk-composer-btn:active { transform: scale(0.92); }',
      ].join('\\n');
      document.head.appendChild(style);
    }

    function pasteTextIntoEditor(editor, text) {
      if (!editor) {
        navigator.clipboard?.writeText(text).catch(() => {});
        return;
      }
      editor.focus();
      try {
        const dt = new DataTransfer();
        dt.setData('text/plain', text);
        if (!editor.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }))) return;
      } catch {}
      try { document.execCommand('insertText', false, text); } catch {}
    }

    function countBackwardSelectionUnits(triggerStr, fallbackLen) {
      if (typeof triggerStr === 'string' && triggerStr.length > 0) {
        try {
          if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
            let count = 0;
            for (const _ of new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(triggerStr)) count++;
            return count;
          }
        } catch {}
        return Array.from(triggerStr).length;
      }
      return Math.max(0, Number(fallbackLen) || 0);
    }

    function applySuggestedSticker(sticker, { replacePhrase = false } = {}) {
      const editor = findComposerEditor(suggestEditor);
      const token = ':' + sticker.name + ':';
      const curResult = suggestResult;
      hideSuggestions();
      if (!editor) return pasteTextIntoEditor(null, token);
      editor.focus();

      let payload = token;
      if (curResult && curResult.mode === 'colon' && curResult.replaceLen > 0) {
        try {
          const sel = window.getSelection();
          if (sel && sel.rangeCount > 0 && typeof sel.modify === 'function') {
            const targetText =
              typeof curResult.trigger === 'string' && curResult.trigger.length > 0
                ? curResult.trigger
                : String(readEditorText(editor) || '').slice(-curResult.replaceLen);
            const steps = countBackwardSelectionUnits(targetText, curResult.replaceLen);
            for (let i = 0; i < steps; i++) sel.modify('extend', 'backward', 'character');
          }
        } catch {}
      } else if (replacePhrase && curResult && curResult.replaceLen > 0) {
        try { document.execCommand('selectAll', false, null); } catch {}
      } else {
        const raw = readEditorText(editor);
        payload = (raw.length > 0 && !/\\s$/.test(raw) ? ' ' : '') + token;
      }
      pasteTextIntoEditor(editor, payload);
      setTimeout(() => updateDraftPreview(editor), 45);
    }

    function ensureShadowUI() {
      if (shadow) return;
      shadowHost = document.createElement('div');
      shadowHost.id = 'agy-stickers-shadow-host';
      shadowHost.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483000;';
      shadow = shadowHost.attachShadow({ mode: 'open' });

      const style = document.createElement('style');
      style.textContent = [
        ':host { all: initial; font-family: "SF Pro Text", "PingFang SC", "Segoe UI Variable", "Microsoft YaHei", sans-serif; }',
        '.wrap, .suggest-dock, .draft-bar { position: fixed; display: none; pointer-events: auto; }',
        '.draft-bar.open { display: flex; align-items: center; gap: 6px; padding: 5px 8px; border-radius: 12px; border: 1px solid var(--bd); background: var(--bg); color: var(--fg); backdrop-filter: blur(22px) saturate(160%); -webkit-backdrop-filter: blur(22px) saturate(160%); box-shadow: var(--sh); animation: agyPop .15s ease; }',
        '.draft-chip { display: inline-flex; align-items: center; gap: 5px; padding: 2px 6px 2px 4px; border-radius: 8px; background: var(--elev); font-size: 11px; font-weight: 600; }',
        '.draft-chip img { width: 34px; height: 34px; object-fit: contain; border-radius: 6px; }',
        '.wrap.open { display: flex; align-items: flex-end; gap: 10px; animation: agyPop .18s cubic-bezier(0.34,1.56,0.64,1); }',
        '.suggest-dock.open { display: flex; flex-direction: column; gap: 7px; padding: 10px 12px 11px; border-radius: 15px; border: 1px solid var(--bd); background: var(--bg); color: var(--fg); backdrop-filter: blur(26px) saturate(165%); -webkit-backdrop-filter: blur(26px) saturate(165%); box-shadow: var(--sh); max-width: 410px; animation: agyPop .16s cubic-bezier(0.34,1.56,0.64,1); }',
        '.panel { width: 368px; max-height: 432px; display: flex; flex-direction: column; overflow: hidden; border-radius: 16px; border: 1px solid var(--bd); background: var(--bg); color: var(--fg); backdrop-filter: blur(26px) saturate(165%); -webkit-backdrop-filter: blur(26px) saturate(165%); box-shadow: var(--sh); }',
        '.dark { --bg: rgba(18, 21, 30, 0.86); --elev: rgba(255,255,255,0.07); --fg: #f4f4f5; --sub: #a1a1aa; --bd: rgba(255,255,255,0.13); --accent: #f25c3b; --sh: 0 22px 54px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.09); }',
        '.light { --bg: rgba(252, 250, 247, 0.90); --elev: rgba(24,24,27,0.055); --fg: #18181b; --sub: #71717a; --bd: rgba(24,24,27,0.12); --accent: #ea580c; --sh: 0 18px 46px rgba(15,23,42,0.16), inset 0 1px 0 rgba(255,255,255,0.75); }',
        '.head { flex: none; padding: 10px 10px 8px; display: flex; align-items: center; gap: 6px; border-bottom: 1px solid var(--bd); }',
        '.search { flex: 1; min-width: 0; padding: 6px 10px; border-radius: 9px; border: 1px solid var(--bd); background: var(--elev); color: var(--fg); font-size: 12.5px; outline: none; font-family: inherit; }',
        '.search:focus { border-color: var(--accent); }',
        '.dice { flex: none; width: 30px; height: 30px; border-radius: 9px; border: 1px solid var(--bd); background: var(--elev); color: var(--fg); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }',
        '.dice:hover { border-color: var(--accent); color: var(--accent); }',
        '.cats { flex: none; display: flex; align-items: center; gap: 5px; padding: 7px 10px; min-height: 36px; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--bd); }',
        '.cats::-webkit-scrollbar { display: none; }',
        '.cat { flex: none; padding: 4px 9px; line-height: 1.2; white-space: nowrap; border-radius: 999px; border: 1px solid transparent; background: var(--elev); color: var(--sub); font-size: 11px; font-weight: 600; cursor: pointer; font-family: inherit; }',
        '.cat:hover { color: var(--fg); }',
        '.cat.active { background: var(--accent); color: #fffdf9; }',
        '.grid { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 8px; display: grid; grid-template-columns: repeat(4, 1fr); align-content: start; gap: 6px; }',
        '.grid::-webkit-scrollbar { width: 5px; }',
        '.grid::-webkit-scrollbar-thumb { background: var(--bd); border-radius: 99px; }',
        '.tile { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 4px; border-radius: 11px; border: 1px solid transparent; background: transparent; color: var(--fg); cursor: pointer; font-family: inherit; transition: transform .15s cubic-bezier(0.34,1.56,0.64,1), background .12s, border-color .12s; }',
        '.tile:hover, .tile.focused { background: var(--elev); border-color: color-mix(in srgb, var(--accent) 60%, transparent); transform: translateY(-2px); }',
        '.tile img { width: 62px; height: 62px; object-fit: contain; border-radius: 7px; filter: drop-shadow(0 2px 5px rgba(0,0,0,0.16)); }',
        '.tile span { font-size: 10.5px; font-weight: 600; max-width: 74px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; opacity: 0.88; }',
        '.gif-tag { position: absolute; top: 4px; left: 4px; font-size: 8.5px; font-weight: 800; padding: 1px 4px; border-radius: 4px; background: #f43f5e; color: #fff; }',
        '.star-tag { position: absolute; top: 4px; right: 4px; color: #f59e0b; opacity: 0.92; }',
        '.foot { flex: none; padding: 6px 12px; border-top: 1px solid var(--bd); display: flex; justify-content: space-between; align-items: center; font-size: 10.5px; color: var(--sub); gap: 8px; }',
        '.foot-toggle { border: 1px solid var(--bd); background: var(--elev); color: var(--fg); border-radius: 999px; padding: 2px 8px; font-size: 10.5px; font-weight: 600; cursor: pointer; font-family: inherit; }',
        '.foot-toggle.on { border-color: color-mix(in srgb, var(--accent) 55%, transparent); color: var(--accent); }',
        '.stage { width: 162px; padding: 12px; border-radius: 15px; border: 1px solid var(--bd); background: var(--bg); color: var(--fg); backdrop-filter: blur(26px) saturate(165%); box-shadow: var(--sh); display: none; flex-direction: column; align-items: center; gap: 8px; }',
        '.stage.show { display: flex; animation: agyPop .14s ease; }',
        '.stage img { width: 132px; height: 132px; object-fit: contain; border-radius: 10px; filter: drop-shadow(0 6px 14px rgba(0,0,0,0.22)); }',
        '.stage-name { font-size: 12px; font-weight: 700; text-align: center; word-break: break-all; }',
        '.stage-cat { font-size: 10.5px; color: var(--sub); padding: 2px 8px; border-radius: 999px; background: var(--elev); }',
        '.sg-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11px; color: var(--sub); }',
        '.sg-hint { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
        '.sg-hint b { color: var(--fg); font-weight: 700; }',
        '.sg-close { border: none; background: transparent; color: var(--sub); cursor: pointer; font-size: 13px; padding: 0 3px; line-height: 1; }',
        '.sg-close:hover { color: var(--fg); }',
        '.sg-row { display: flex; align-items: center; gap: 7px; }',
        '.sg-item { position: relative; width: 70px; height: 70px; padding: 5px; border-radius: 12px; border: 1.5px solid transparent; background: var(--elev); cursor: pointer; display: flex; align-items: center; justify-content: center; transition: transform .15s cubic-bezier(0.34,1.56,0.64,1), border-color .12s, box-shadow .12s; }',
        '.sg-item:hover, .sg-item.active { border-color: var(--accent); transform: translateY(-2px) scale(1.05); box-shadow: 0 6px 18px rgba(0,0,0,0.24); }',
        '.sg-item img { max-width: 58px; max-height: 58px; object-fit: contain; border-radius: 7px; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.18)); }',
        '.sg-name { font-size: 10.5px; color: var(--sub); text-align: left; display: flex; justify-content: space-between; align-items: center; }',
        '.sg-name strong { color: var(--fg); font-weight: 700; }',
        '@keyframes agyPop { from { opacity: 0; transform: translateY(8px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }',
      ].join('\\n');

      popEl = document.createElement('div');
      popEl.className = 'wrap dark';
      popEl.innerHTML =
        '<div class="panel">' +
        '  <div class="head"><input class="search" placeholder="" /><button class="dice">' + ICON_DICE + '</button></div>' +
        '  <div class="cats"></div><div class="grid"></div>' +
        '  <div class="foot"><span class="foot-count"></span><button class="foot-toggle"></button><span>Alt+E</span></div>' +
        '</div>' +
        '<div class="stage"><img alt="" /><div class="stage-name"></div><div class="stage-cat"></div></div>';

      suggestEl = document.createElement('div');
      suggestEl.className = 'suggest-dock dark';
      suggestEl.innerHTML =
        '<div class="sg-head"><span class="sg-hint"></span><button class="sg-close">\u2715</button></div>' +
        '<div class="sg-row"></div><div class="sg-name"></div>';
      suggestEl.querySelector('.sg-close').addEventListener('click', (e) => {
        e.stopPropagation();
        if (suggestEditor) dismissedText = readEditorText(suggestEditor).trim();
        hideSuggestions();
      });

      stageEl = popEl.querySelector('.stage');
      const searchEl = popEl.querySelector('.search');
      searchEl.addEventListener('input', (e) => {
        searchText = e.target.value.trim().toLowerCase();
        focusIndex = 0;
        renderGrid();
      });
      searchEl.addEventListener('keydown', (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key === 'Escape') return closePopover();
        const visibleCount = Math.min(currentFiltered.length, 120);
        if (visibleCount === 0) return;
        const deltas = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 4, ArrowUp: -4 };
        if (e.key in deltas) {
          e.preventDefault();
          focusIndex = Math.max(0, Math.min(visibleCount - 1, focusIndex + deltas[e.key]));
          updateFocusTile();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (currentFiltered[focusIndex]) pickSticker(currentFiltered[focusIndex]);
        }
      });

      popEl.querySelector('.dice').addEventListener('click', () => {
        if (currentFiltered.length > 0) pickSticker(currentFiltered[Math.floor(Math.random() * currentFiltered.length)]);
      });

      const toggleBtn = popEl.querySelector('.foot-toggle');
      syncOverlayLocale();
      toggleBtn.addEventListener('click', () => {
        suggestEnabled = !suggestEnabled;
        try { localStorage.setItem('agy-stickers-inline-suggest', suggestEnabled ? '1' : '0'); } catch {}
        syncOverlayLocale();
        if (!suggestEnabled) hideSuggestions();
      });

      draftBarEl = document.createElement('div');
      draftBarEl.className = 'draft-bar dark';

      shadow.append(style, popEl, suggestEl, draftBarEl);
      document.body.appendChild(shadowHost);

      onEvent(document, 'mousedown', (e) => {
        const path = e.composedPath ? e.composedPath() : [];
        if (isOpen && !path.includes(popEl) && !e.target.closest?.('.agy-stk-composer-btn')) closePopover();
        if (suggestResult && !path.includes(suggestEl) && !e.target.closest?.(EDITOR_SEL)) hideSuggestions();
      });
    }

    function renderSuggestionDock() {
      if (!suggestResult || !suggestEditor) return hideSuggestions();
      ensureShadowUI();
      applyThemeClass(suggestEl, detectHostDarkMode());

      const hintEl = suggestEl.querySelector('.sg-hint');
      const rowEl = suggestEl.querySelector('.sg-row');
      const nameEl = suggestEl.querySelector('.sg-name');
      const setMetaLine = (leftText, rightText, boldLeft = false) => {
        nameEl.textContent = '';
        const left = document.createElement(boldLeft ? 'strong' : 'span');
        left.textContent = leftText;
        const right = document.createElement('span');
        right.textContent = rightText;
        nameEl.append(left, right);
      };

      const L = ot();
      if (suggestFocusIdx >= 0) {
        const active = suggestResult.items[suggestFocusIdx];
        hintEl.innerHTML = suggestResult.mode === 'colon' ? L.hintColonFocus : L.hintPhraseFocus;
        setMetaLine(':' + active.name + ':', (active.animated ? 'GIF \xB7 ' : '') + catLabel(active.category), true);
      } else {
        hintEl.innerHTML = suggestResult.mode === 'colon' ? L.hintColonIdle : L.hintPhraseIdle;
        setMetaLine(L.matchTrigger(suggestResult.trigger), L.clickOrDown, false);
      }

      rowEl.innerHTML = '';
      suggestResult.items.forEach((s, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sg-item' + (idx === suggestFocusIdx ? ' active' : '');
        btn.title = L.tileActionTitle(s.name);
        const img = document.createElement('img');
        img.alt = s.name;
        btn.appendChild(img);
        if (s.animated) {
          const g = document.createElement('i');
          g.className = 'gif-tag';
          g.textContent = 'GIF';
          btn.appendChild(g);
        }
        btn.onmouseenter = () => setMetaLine(':' + s.name + ':', (s.animated ? 'GIF \xB7 ' : '') + catLabel(s.category), true);
        btn.onmousedown = (e) => {
          e.preventDefault();
          applySuggestedSticker(s, { replacePhrase: e.shiftKey });
        };
        rowEl.appendChild(btn);
        fetchMedia(s).then((url) => { if (url && img.isConnected) img.src = url; });
      });

      const rect = suggestEditor.getBoundingClientRect();
      suggestEl.style.left = Math.max(12, Math.min(window.innerWidth - 420, rect.left)) + 'px';
      suggestEl.style.bottom = Math.max(20, window.innerHeight - rect.top + 10) + 'px';
      suggestEl.classList.add('open');
    }

    function hideSuggestions() {
      suggestResult = null;
      suggestFocusIdx = -1;
      suggestEl?.classList.remove('open');
    }

    function updateDraftPreview(editor) {
      if (!editor || isOpen || suggestResult || byName.size === 0) {
        draftBarEl?.classList.remove('open');
        return;
      }
      const raw = readEditorText(editor);
      const matched = [];
      const seen = new Set();
      TOKEN_RE.lastIndex = 0;
      let m;
      while ((m = TOKEN_RE.exec(raw)) !== null) {
        const stk = byName.get(m[1]);
        if (!stk) {
          TOKEN_RE.lastIndex = m.index + 1;
          continue;
        }
        if (!seen.has(stk.name)) {
          seen.add(stk.name);
          matched.push(stk);
        }
      }
      if (matched.length === 0) {
        draftBarEl?.classList.remove('open');
        return;
      }
      ensureShadowUI();
      applyThemeClass(draftBarEl, detectHostDarkMode());
      draftBarEl.innerHTML = '';
      for (const s of matched.slice(0, 4)) {
        const chip = document.createElement('div');
        chip.className = 'draft-chip';
        const img = document.createElement('img');
        img.alt = s.name;
        const txt = document.createElement('span');
        txt.textContent = s.name;
        chip.append(img, txt);
        draftBarEl.appendChild(chip);
        fetchMedia(s).then((url) => { if (url && img.isConnected) img.src = url; });
      }
      const rect = editor.getBoundingClientRect();
      draftBarEl.style.left = Math.max(12, Math.min(window.innerWidth - 280, rect.left)) + 'px';
      draftBarEl.style.bottom = Math.max(20, window.innerHeight - rect.top + 8) + 'px';
      draftBarEl.classList.add('open');
    }

    function evaluateEditorSuggestions(editor) {
      const clearAndPreview = () => {
        hideSuggestions();
        updateDraftPreview(editor);
      };
      if (!suggestEnabled || isOpen || isComposing || !editor) return clearAndPreview();
      const raw = readEditorText(editor);
      const trimmed = raw.trim();
      if (!trimmed || trimmed === dismissedText) return clearAndPreview();
      const res = matchInlineSuggestionsCore(raw, stickers, INLINE_RULES, 5, customAliases);
      if (!res) return clearAndPreview();
      draftBarEl?.classList.remove('open');
      suggestEditor = editor;
      suggestResult = res;
      suggestFocusIdx = -1;
      renderSuggestionDock();
    }

    function showHoverStage(s) {
      if (!stageEl || !s) return;
      const img = stageEl.querySelector('img');
      stageEl.querySelector('.stage-name').textContent = s.name;
      stageEl.querySelector('.stage-cat').textContent = (s.animated ? 'GIF \xB7 ' : '') + catLabel(s.category);
      stageEl.classList.add('show');
      fetchMedia(s).then((url) => { if (url && stageEl.classList.contains('show')) img.src = url; });
    }

    function pickSticker(s) {
      closePopover();
      const editor = findComposerEditor();
      pasteTextIntoEditor(editor, ':' + s.name + ':');
      setTimeout(() => updateDraftPreview(editor), 45);
    }

    function updateFocusTile() {
      const tiles = popEl.querySelectorAll('.tile');
      tiles.forEach((t, idx) => t.classList.toggle('focused', idx === focusIndex));
      tiles[focusIndex]?.scrollIntoView?.({ block: 'nearest' });
      if (currentFiltered[focusIndex]) showHoverStage(currentFiltered[focusIndex]);
    }

    function renderGrid() {
      const catsEl = popEl.querySelector('.cats');
      const gridEl = popEl.querySelector('.grid');
      const cats = Array.from(new Set(stickers.map((s) => s.category)));
      const hasPinned = stickers.some((s) => s.pinned);
      const L = ot();

      catsEl.innerHTML = '';
      for (const cat of ['', ...(hasPinned ? ['__PINNED__'] : []), ...cats]) {
        const b = document.createElement('button');
        b.className = 'cat' + (activeCategory === cat ? ' active' : '');
        b.textContent = cat === '' ? L.tabAll : cat === '__PINNED__' ? L.tabPinned : catLabel(cat);
        b.onclick = () => {
          activeCategory = cat;
          focusIndex = 0;
          renderGrid();
        };
        catsEl.appendChild(b);
      }

      currentFiltered = stickers
        .filter((s) => {
          if (activeCategory === '__PINNED__' && !s.pinned) return false;
          if (activeCategory && activeCategory !== '__PINNED__' && s.category !== activeCategory) return false;
          return !searchText || s._hay.includes(searchText);
        })
        .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.useCount || 0) - (a.useCount || 0));

      popEl.querySelector('.foot-count').textContent = L.footCount(currentFiltered.length);
      gridEl.innerHTML = '';
      stageEl?.classList.remove('show');

      if (currentFiltered.length === 0) {
        const emptyDiv = document.createElement('div');
        emptyDiv.style.cssText = 'grid-column:1/-1;text-align:center;padding:30px 10px;opacity:0.6;font-size:12px;';
        emptyDiv.textContent = L.emptyGrid;
        gridEl.appendChild(emptyDiv);
        return;
      }

      const imgPairs = [];
      const frag = document.createDocumentFragment();
      currentFiltered.slice(0, 120).forEach((s, idx) => {
        const tile = document.createElement('button');
        tile.className = 'tile' + (idx === focusIndex ? ' focused' : '');
        tile.title = ':' + s.name + ':';
        const img = document.createElement('img');
        img.alt = s.name;
        img.decoding = 'async';
        const key = s.hash + '.' + s.ext;
        if (mediaCache.has(key)) img.src = mediaCache.get(key);
        else imgPairs.push([s, img]);
        const lbl = document.createElement('span');
        lbl.textContent = s.name;
        tile.append(img, lbl);
        if (s.animated) {
          const g = document.createElement('i');
          g.className = 'gif-tag';
          g.textContent = 'GIF';
          tile.appendChild(g);
        }
        if (s.pinned) {
          const st = document.createElement('i');
          st.className = 'star-tag';
          st.innerHTML = ICON_STAR;
          tile.appendChild(st);
        }
        tile.onmouseenter = () => {
          focusIndex = idx;
          showHoverStage(s);
        };
        tile.onclick = () => pickSticker(s);
        frag.appendChild(tile);
      });
      gridEl.appendChild(frag);
      if (imgPairs.length > 0) {
        prefetchMediaBatch(imgPairs.map((p) => p[0])).then(() => {
          for (const [s, img] of imgPairs) {
            if (!img.isConnected || img.src) continue;
            const cached = mediaCache.get(s.hash + '.' + s.ext);
            if (cached) img.src = cached;
            else fetchMedia(s).then((url) => { if (url && img.isConnected) img.src = url; });
          }
        });
      }
    }

    function openPopoverNear(anchorRect) {
      hideSuggestions();
      draftBarEl?.classList.remove('open');
      ensureShadowUI();
      applyThemeClass(popEl, detectHostDarkMode());
      popEl.style.left = (anchorRect ? Math.max(12, Math.min(window.innerWidth - 384, anchorRect.left)) : Math.max(12, Math.round((window.innerWidth - 368) / 2))) + 'px';
      popEl.style.bottom = (anchorRect ? Math.max(14, window.innerHeight - anchorRect.top + 10) : 92) + 'px';
      popEl.classList.add('open');
      isOpen = true;
      focusIndex = 0;
      renderGrid();
      refreshList();
      setTimeout(() => popEl.querySelector('.search')?.focus(), 10);
    }

    function closePopover() {
      isOpen = false;
      stageEl?.classList.remove('show');
      popEl?.classList.remove('open');
    }

    function findComposerFooters(root = document) {
      const explicit = [];
      const sel = HOST_SELECTORS.composerFooter;
      if (root !== document && root.matches?.(sel)) explicit.push(root);
      if (root.querySelectorAll) explicit.push(...root.querySelectorAll(sel));
      if (explicit.length > 0 || root !== document) return explicit;
      const found = [];
      for (const ed of document.querySelectorAll(EDITOR_SEL)) {
        const bar = ed.closest('form, [class*="composer"], [class*="input"]')?.querySelector('[class*="footer"], [class*="toolbar"], [class*="actions"]');
        if (bar) found.push(bar);
      }
      return found;
    }

    function mountComposerTrigger(root = document) {
      const L = ot();
      for (const footer of findComposerFooters(root)) {
        if (footer.querySelector('.agy-stk-composer-btn')) continue;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'agy-stk-composer-btn';
        btn.title = L.composerTitle;
        btn.setAttribute('aria-label', L.composerAria);
        btn.innerHTML = ICON_TRIGGER;
        btn.onclick = (e) => {
          e.stopPropagation();
          if (isOpen) closePopover();
          else openPopoverNear(btn.getBoundingClientRect());
        };
        const first = footer.firstElementChild;
        const leftGroup = first && first.tagName === 'DIV' ? first : null;
        if (leftGroup) {
          const anchor = Array.from(leftGroup.children).find((ch) => ch.tagName !== 'INPUT') || null;
          if (anchor && anchor.nextSibling) leftGroup.insertBefore(btn, anchor.nextSibling);
          else if (anchor) leftGroup.appendChild(btn);
          else leftGroup.insertBefore(btn, leftGroup.firstChild);
        } else {
          footer.insertBefore(btn, footer.firstChild);
        }
      }
    }

    function tagStickerMediaCards(root = document) {
      if (byHashExt.size === 0) return;
      const cards = [];
      if (root !== document && root.hasAttribute?.('data-carousel-media-src')) cards.push(root);
      if (root.querySelectorAll) cards.push(...root.querySelectorAll(HOST_SELECTORS.mediaCard));
      for (const el of cards) {
        let outer = el;
        for (const outerSel of HOST_SELECTORS.mediaOuter) {
          const matchedOuter = el.closest(outerSel);
          if (matchedOuter) { outer = matchedOuter; break; }
        }
        if (outer.getAttribute('data-agy-sticker') === '1') continue;
        const src = (el.getAttribute('data-carousel-media-src') || '').toLowerCase();
        const fileMatch = src.match(/([a-f0-9]{64}\\.(?:png|jpg|jpeg|gif|webp))(?:$|[?#])/);
        if (
          src.includes('agy-stickers/media/') ||
          src.includes('agy-stickers%2fmedia%2f') ||
          src.includes('agy-stickers\\\\media\\\\') ||
          (fileMatch && byHashExt.has(fileMatch[1]))
        ) {
          outer.setAttribute('data-agy-sticker', '1');
        }
      }
    }

    // \u2500\u2500 Non-destructive Shadow DOM manual-slot User Bubble Projection (zero React DOM mutation) \u2500\u2500
    const TOKEN_RE = /:([^:\\r\\n]{1,64}):/g;
    const BUBBLE_SEL = HOST_SELECTORS.userBubble;
    const processedBubbles = new WeakMap();
    const dirtyBubbles = new WeakSet();
    const ownedBubbleShadows = new WeakSet();
    const SHADOW_ALLOWED_TAGS = new Set(['DIV', 'P', 'SPAN', 'SECTION', 'ARTICLE', 'BLOCKQUOTE', 'ASIDE', 'HEADER', 'FOOTER', 'MAIN', 'NAV']);
    const isSlotable = (n) => Boolean(n && (n.nodeType === 1 || n.nodeType === 3));
    const BUBBLE_SHADOW_CSS = [
      '.agy-stk-img { display: inline-block; object-fit: contain; vertical-align: middle; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.16)); transition: transform .15s ease; }',
      '.agy-stk-img:hover { transform: scale(1.04); }',
      '.agy-stk-solo { max-width: 112px; max-height: 112px; border-radius: 10px; margin: 2px 0; display: block; }',
      '.agy-stk-row { max-width: 88px; max-height: 88px; border-radius: 9px; margin: 2px 4px 2px 0; }',
      '.agy-stk-inline { max-width: 48px; max-height: 48px; border-radius: 6px; margin: 0 3px; }',
    ].join('\\n');

    const BACKTICK_CH = String.fromCharCode(96);
    const BLOCK_TAGS = new Set(['DIV', 'P', 'LI', 'BLOCKQUOTE', 'SECTION', 'ARTICLE', 'HEADER', 'FOOTER', 'MAIN', 'ASIDE', 'NAV', 'PRE', 'TR', 'TD', 'TH', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6']);
    const nearestBlockAncestor = (el, stopAt) => {
      let cur = el;
      while (cur && cur !== stopAt) {
        if (BLOCK_TAGS.has(cur.tagName)) return cur;
        cur = cur.parentElement;
      }
      return stopAt;
    };

    function findCodeSpanRanges(text) {
      const ranges = [];
      if (!text || (text.indexOf(BACKTICK_CH) === -1 && text.indexOf('~') === -1)) return ranges;
      const n = text.length;
      let i = 0;
      while (i < n) {
        // CommonMark fenced code block at line start (0-3 leading spaces + >=3 backticks or tildes; backtick info string may not contain backticks; unclosed consumes to end)
        const atLineStart = i === 0 || text.charCodeAt(i - 1) === 10;
        if (atLineStart) {
          let sp = i;
          while (sp < n && sp - i < 3 && text.charCodeAt(sp) === 32) sp++;
          const fenceCh = sp < n ? text.charCodeAt(sp) : -1;
          if (fenceCh === 96 || fenceCh === 126) {
            let fTicks = 0;
            while (sp + fTicks < n && text.charCodeAt(sp + fTicks) === fenceCh) fTicks++;
            if (fTicks >= 3) {
              const firstNl = text.indexOf('\\n', sp + fTicks);
              const infoEnd = firstNl === -1 ? n : firstNl;
              let validFenceOpen = true;
              if (fenceCh === 96) {
                for (let k = sp + fTicks; k < infoEnd; k++) {
                  if (text.charCodeAt(k) === 96) {
                    validFenceOpen = false;
                    break;
                  }
                }
              }
              if (validFenceOpen) {
                let pos = firstNl === -1 ? n : firstNl + 1;
                let closed = -1;
                while (pos < n) {
                  const nextNl = text.indexOf('\\n', pos);
                  const endLine = nextNl === -1 ? n : nextNl;
                  let cs = pos;
                  while (cs < endLine && cs - pos < 3 && text.charCodeAt(cs) === 32) cs++;
                  let ct = 0;
                  while (cs + ct < endLine && text.charCodeAt(cs + ct) === fenceCh) ct++;
                  let tail = cs + ct;
                  while (tail < endLine && (text.charCodeAt(tail) === 32 || text.charCodeAt(tail) === 9 || text.charCodeAt(tail) === 13)) tail++;
                  if (ct >= fTicks && tail === endLine) {
                    closed = endLine;
                    break;
                  }
                  pos = nextNl === -1 ? n : nextNl + 1;
                }
                if (closed !== -1) {
                  ranges.push([sp, closed]);
                  i = closed;
                  continue;
                }
                ranges.push([sp, n]);
                i = n;
                continue;
              }
            }
          }
        }
        if (text.charCodeAt(i) !== 96) {
          i++;
          continue;
        }
        // Inline code span: exact matching backtick count, never crossing blank lines (including CRLF / whitespace-only lines)
        let ticks = 0;
        while (i + ticks < n && text.charCodeAt(i + ticks) === 96) ticks++;
        let j = i + ticks;
        let found = -1;
        while (j < n) {
          if (text.charCodeAt(j) === 10) {
            let k = j + 1;
            while (k < n && (text.charCodeAt(k) === 32 || text.charCodeAt(k) === 9 || text.charCodeAt(k) === 13)) k++;
            if (k < n && text.charCodeAt(k) === 10) break;
          }
          if (text.charCodeAt(j) === 96) {
            let closeTicks = 0;
            while (j + closeTicks < n && text.charCodeAt(j + closeTicks) === 96) closeTicks++;
            if (closeTicks === ticks) {
              found = j + closeTicks;
              break;
            }
            j += closeTicks;
            continue;
          }
          j++;
        }
        if (found !== -1) {
          ranges.push([i, found]);
          i = found;
        } else {
          i += ticks;
        }
      }
      return ranges;
    }

    function buildBubbleCodeMasks(bubble) {
      const masks = new Map();
      const entries = [];
      let joined = '';
      let prevBlock = null;
      const walkNodes = (root) => {
        for (const ch of root.childNodes || []) {
          if (ch.nodeType === 1) {
            if (ch.matches?.(HOST_SELECTORS.skipBubbleAncestors)) continue;
            if (ch.tagName === 'BR') {
              joined += '\\n';
              continue;
            }
            walkNodes(ch);
          } else if (ch.nodeType === 3) {
            const val = ch.nodeValue || '';
            if (!val) continue;
            const blk = nearestBlockAncestor(ch.parentElement, bubble);
            if (prevBlock && prevBlock !== blk && !joined.endsWith('\\n\\n')) {
              joined += joined.endsWith('\\n') ? '\\n' : '\\n\\n';
            }
            const start = joined.length;
            joined += val;
            entries.push({ node: ch, start, end: joined.length });
            prevBlock = blk;
          }
        }
      };
      walkNodes(bubble);
      if (joined.indexOf(BACKTICK_CH) === -1 && joined.indexOf('~') === -1) return masks;
      const ranges = findCodeSpanRanges(joined);
      if (ranges.length === 0) return masks;
      for (const item of entries) {
        for (const [rs, re] of ranges) {
          if (re <= item.start) continue;
          if (rs >= item.end) break;
          const localStart = Math.max(0, rs - item.start);
          const localEnd = Math.min(item.end - item.start, re - item.start);
          if (localEnd > localStart) {
            let arr = masks.get(item.node);
            if (!arr) {
              arr = [];
              masks.set(item.node, arr);
            }
            arr.push([localStart, localEnd]);
          }
        }
      }
      return masks;
    }

    function parseStickerSegments(text, skipRanges = null) {
      const segs = [];
      let tokenCount = 0;
      let hasOtherText = false;
      TOKEN_RE.lastIndex = 0;
      let match;
      let lastIdx = 0;
      while ((match = TOKEN_RE.exec(text)) !== null) {
        const matchEnd = match.index + match[0].length;
        if (skipRanges && skipRanges.length > 0) {
          let blockedEnd = -1;
          for (let r = 0; r < skipRanges.length; r++) {
            const [rs, re] = skipRanges[r];
            if (match.index < re && matchEnd > rs) {
              blockedEnd = re;
              break;
            }
          }
          if (blockedEnd !== -1) {
            TOKEN_RE.lastIndex = Math.max(match.index + 1, blockedEnd);
            continue;
          }
        }
        if (Array.from(match[1]).length > 32) {
          TOKEN_RE.lastIndex = match.index + 1;
          continue;
        }
        const stk = byName.get(match[1]);
        if (!stk) {
          TOKEN_RE.lastIndex = match.index + 1;
          continue;
        }
        if (match.index > lastIdx) {
          const piece = text.slice(lastIdx, match.index);
          segs.push({ type: 'text', value: piece });
          if (piece.trim().length > 0) hasOtherText = true;
        }
        segs.push({ type: 'sticker', sticker: stk });
        tokenCount++;
        lastIdx = matchEnd;
      }
      if (lastIdx < text.length) {
        const tail = text.slice(lastIdx);
        segs.push({ type: 'text', value: tail });
        if (tail.trim().length > 0) hasOtherText = true;
      }
      return { segs, tokenCount, hasOtherText };
    }

    function isOwnedBubbleShadow(el) {
      if (!el?.shadowRoot) return false;
      if (ownedBubbleShadows.has(el)) return true;
      if (el.shadowRoot.querySelector?.('[data-agy-bubble="1"]')) {
        ownedBubbleShadows.add(el);
        return true;
      }
      return false;
    }

    function ensureManualShadow(el) {
      if (!el || !SHADOW_ALLOWED_TAGS.has(el.tagName)) return null;
      if (el.shadowRoot) {
        return isOwnedBubbleShadow(el) ? el.shadowRoot : null;
      }
      if (typeof el.attachShadow !== 'function') return null;
      try {
        const sr = el.attachShadow({ mode: 'open', slotAssignment: 'manual' });
        ownedBubbleShadows.add(el);
        return sr;
      } catch {
        return null;
      }
    }

    function restoreNativeShadow(el) {
      if (!isOwnedBubbleShadow(el) || !el.shadowRoot) return;
      const sr = el.shadowRoot;
      sr.innerHTML = '';
      const slot = document.createElement('slot');
      slot.setAttribute('data-agy-bubble', '1');
      sr.appendChild(slot);
      const slotables = Array.from(el.childNodes).filter(isSlotable);
      if (typeof slot.assign === 'function' && slotables.length > 0) {
        try {
          slot.assign(...slotables);
        } catch {
          sr.textContent = el.textContent || '';
        }
      }
    }

    function analyzeBubbleTier(bubble, codeMasks) {
      let totalTokens = 0;
      let hasOtherText = false;
      let hasNonTextElement = false;
      const walker = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const val = node.nodeValue || '';
        if (!val) continue;
        if (node.parentElement?.closest(HOST_SELECTORS.skipBubbleAncestors)) {
          if (val.trim().length > 0) hasOtherText = true;
          continue;
        }
        const parsed = parseStickerSegments(val, codeMasks?.get(node) || null);
        totalTokens += parsed.tokenCount;
        if (parsed.hasOtherText) hasOtherText = true;
      }
      if (bubble.querySelector && bubble.querySelector('img, video, pre, code, a, table, ul, ol')) {
        hasNonTextElement = true;
      }
      const tier =
        totalTokens === 0
          ? 'none'
          : !hasOtherText && !hasNonTextElement && totalTokens === 1
            ? 'solo'
            : !hasOtherText && !hasNonTextElement && totalTokens >= 2
              ? 'row'
              : 'inline';
      return { totalTokens, tier };
    }

    function projectHostWithManualSlots(hostEl, tier, codeMasks) {
      const sr = ensureManualShadow(hostEl);
      if (!sr) return false;
      const tierClass = tier === 'solo' ? 'agy-stk-solo' : tier === 'row' ? 'agy-stk-row' : 'agy-stk-inline';
      const frag = document.createDocumentFragment();
      const style = document.createElement('style');
      style.setAttribute('data-agy-bubble', '1');
      style.textContent = BUBBLE_SHADOW_CSS;
      frag.appendChild(style);

      const pendingSlots = [];
      let projectedCount = 0;

      for (const child of Array.from(hostEl.childNodes)) {
        if (child.nodeType === 3) {
          const text = child.nodeValue || '';
          const parsed = parseStickerSegments(text, codeMasks?.get(child) || null);
          if (parsed.tokenCount > 0) {
            projectedCount += parsed.tokenCount;
            for (const seg of parsed.segs) {
              if (seg.type === 'text') {
                if (tier !== 'inline' && !seg.value.trim()) continue;
                frag.appendChild(document.createTextNode(seg.value));
              } else {
                const img = document.createElement('img');
                img.className = 'agy-stk-img ' + tierClass;
                img.setAttribute('data-agy-tier', tier);
                img.alt = img.title = ':' + seg.sticker.name + ':';
                frag.appendChild(img);
                fetchMedia(seg.sticker).then((url) => { if (isAlive() && url && img.isConnected) img.src = url; });
              }
            }
            continue;
          }
        }
        if (isSlotable(child)) {
          const slot = document.createElement('slot');
          frag.appendChild(slot);
          pendingSlots.push([slot, child]);
        }
      }

      if (projectedCount === 0) {
        restoreNativeShadow(hostEl);
        return false;
      }

      sr.innerHTML = '';
      sr.appendChild(frag);
      for (const [slot, node] of pendingSlots) {
        if (typeof slot.assign === 'function') {
          try {
            slot.assign(node);
          } catch {
            slot.replaceWith?.(document.createTextNode(node.textContent || ''));
          }
        }
      }
      return true;
    }

    function scanUserBubbles(root = document) {
      const bubbles = [];
      if (root !== document) {
        const hit = root.matches?.(BUBBLE_SEL) ? root : root.closest?.(BUBBLE_SEL);
        if (hit) bubbles.push(hit);
      }
      if (root.querySelectorAll) bubbles.push(...root.querySelectorAll(BUBBLE_SEL));
      for (const bubble of bubbles) {
        if (bubble.closest('[contenteditable="true"]')) continue;
        const rawText = bubble.textContent || '';
        const sig = libraryRev + '|' + rawText;
        const isDirty = dirtyBubbles.has(bubble);
        if (!isDirty && processedBubbles.get(bubble) === sig) continue;
        dirtyBubbles.delete(bubble);

        const codeMasks = byName.size > 0 ? buildBubbleCodeMasks(bubble) : null;
        const { totalTokens, tier } = byName.size > 0 ? analyzeBubbleTier(bubble, codeMasks) : { totalTokens: 0, tier: 'none' };
        if (totalTokens === 0) {
          if (isOwnedBubbleShadow(bubble)) restoreNativeShadow(bubble);
          if (bubble.querySelectorAll) {
            for (const sub of bubble.querySelectorAll('*')) {
              if (isOwnedBubbleShadow(sub)) restoreNativeShadow(sub);
            }
          }
          processedBubbles.set(bubble, sig);
          continue;
        }

        // Collect direct parent elements of text nodes containing matched :token: cues
        const hosts = new Set();
        const walker = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT);
        let tn;
        while ((tn = walker.nextNode())) {
          const val = tn.nodeValue || '';
          if (!val.includes(':')) continue;
          const parent = tn.parentElement;
          if (!parent || parent.closest(HOST_SELECTORS.skipBubbleAncestors)) continue;
          if (parseStickerSegments(val, codeMasks?.get(tn) || null).tokenCount > 0) hosts.add(parent);
        }

        for (const hostEl of hosts) {
          projectHostWithManualSlots(hostEl, tier, codeMasks);
        }
        // Restore any previously projected descendants in this bubble that no longer contain sticker cues
        if (isOwnedBubbleShadow(bubble) && !hosts.has(bubble)) restoreNativeShadow(bubble);
        if (bubble.querySelectorAll) {
          for (const sub of bubble.querySelectorAll('*')) {
            if (isOwnedBubbleShadow(sub) && !hosts.has(sub)) restoreNativeShadow(sub);
          }
        }
        processedBubbles.set(bubble, sig);
      }
    }

    const activeComposerFromEvent = (e) => e.target?.closest?.(EDITOR_SEL) || null;

    function bindInlineSuggestionListeners() {
      onEvent(document, 'compositionstart', (e) => { if (activeComposerFromEvent(e)) isComposing = true; }, true);
      onEvent(document, 'compositionend', (e) => {
        const ed = activeComposerFromEvent(e);
        if (!ed) return;
        isComposing = false;
        clearTimeout(suggestTimer);
        suggestTimer = setTimeout(() => evaluateEditorSuggestions(ed), 70);
      }, true);
      onEvent(document, 'input', (e) => {
        const ed = activeComposerFromEvent(e);
        if (!ed || isComposing) return;
        dismissedText = '';
        clearTimeout(suggestTimer);
        suggestTimer = setTimeout(() => evaluateEditorSuggestions(ed), 130);
      }, true);

      onEvent(document, 'keydown', (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'e') {
          e.preventDefault();
          if (isOpen) closePopover();
          else openPopoverNear(document.querySelector('.agy-stk-composer-btn')?.getBoundingClientRect() || null);
          return;
        }
        const ed = activeComposerFromEvent(e);
        if (!suggestResult) {
          if (ed && e.key === 'Enter' && !e.shiftKey) draftBarEl?.classList.remove('open');
          return;
        }
        if (!ed) return;

        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          dismissedText = readEditorText(ed).trim();
          return hideSuggestions();
        }
        if (suggestFocusIdx === -1) {
          if (e.key === 'ArrowDown' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            e.stopPropagation();
            suggestFocusIdx = 0;
            renderSuggestionDock();
          } else if (e.key === 'Tab' && suggestResult.mode === 'colon') {
            e.preventDefault();
            e.stopPropagation();
            applySuggestedSticker(suggestResult.items[0]);
          } else if (e.key === 'Enter' && !e.shiftKey) {
            hideSuggestions();
          }
          return;
        }
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          e.stopPropagation();
          const len = suggestResult.items.length;
          suggestFocusIdx = (suggestFocusIdx + (e.key === 'ArrowRight' ? 1 : len - 1)) % len;
          renderSuggestionDock();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          e.stopPropagation();
          suggestFocusIdx = -1;
          renderSuggestionDock();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          const chosen = suggestResult.items[suggestFocusIdx];
          if (chosen) applySuggestedSticker(chosen, { replacePhrase: e.shiftKey });
        }
      }, true);
    }

    function boot() {
      // Re-verify & claim shared DOM ownership once documentElement exists (handles preload before HTML parse)
      if (document.documentElement?.setAttribute) {
        const liveTag = document.documentElement.getAttribute('data-agy-stickers-overlay') || '';
        if (globalThis.__agyStickersOverlayMode === 'ipc') {
          if (liveTag !== 'ipc') {
            document.documentElement.setAttribute('data-agy-stickers-overlay', 'ipc');
            if (liveTag.startsWith('sidecar:')) {
              try {
                if (typeof Event === 'function' && typeof document.dispatchEvent === 'function') {
                  document.dispatchEvent(new Event('agy-stickers:teardown'));
                }
              } catch {}
            }
          }
        } else if (liveTag && liveTag !== EXPECTED_OWNER_TAG) {
          tornDown = true;
          globalThis.__agyStickersOverlayReady = false;
          return;
        } else if (!liveTag) {
          document.documentElement.setAttribute('data-agy-stickers-overlay', EXPECTED_OWNER_TAG);
        }
      }
      injectScopedPageStyles();
      refreshList();
      mountComposerTrigger(document);
      bindInlineSuggestionListeners();
      let rafScheduled = false;
      const pendingRoots = new Set();
      const mo = new MutationObserver((mutations) => {
        if (!isAlive()) return;
        for (const mut of mutations) {
          if (mut.type === 'characterData') {
            const b = mut.target?.parentElement?.closest?.(BUBBLE_SEL);
            if (b) {
              dirtyBubbles.add(b);
              pendingRoots.add(b);
            }
            continue;
          }
          if (mut.type === 'childList') {
            const targetEl = mut.target?.nodeType === 1 ? mut.target : mut.target?.parentElement;
            const ownerBubble = targetEl?.closest?.(BUBBLE_SEL);
            if (ownerBubble) {
              dirtyBubbles.add(ownerBubble);
              pendingRoots.add(ownerBubble);
            }
          }
          for (const node of mut.addedNodes || []) {
            if (node.nodeType === 1 && node.id !== 'agy-stickers-shadow-host') pendingRoots.add(node);
          }
        }
        if (pendingRoots.size === 0 && !draftBarEl?.classList.contains('open')) return;
        if (rafScheduled) return;
        rafScheduled = true;
        requestAnimationFrame(() => {
          rafScheduled = false;
          if (!isAlive()) return;
          const targets = pendingRoots.size > 40 ? [document] : Array.from(pendingRoots).filter((r) => r.isConnected);
          pendingRoots.clear();
          for (const root of targets) {
            mountComposerTrigger(root);
            tagStickerMediaCards(root);
            scanUserBubbles(root);
          }
          if (draftBarEl?.classList.contains('open')) {
            const ed = document.querySelector(EDITOR_SEL);
            if (ed) updateDraftPreview(ed);
            else draftBarEl.classList.remove('open');
          }
        });
      });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
      cleanups.push(() => { try { mo.disconnect?.(); } catch {} });

      const stopChanged = transport.onChanged(() => refreshList(), () => hasSyncedList);
      if (typeof stopChanged === 'function') cleanups.push(stopChanged);

      let lastFocusSync = 0;
      const syncIfStale = () => {
        if (!isAlive() || document.hidden || Date.now() - lastFocusSync < 1500) return;
        lastFocusSync = Date.now();
        refreshList();
      };
      onEvent(window, 'focus', syncIfStale);
      onEvent(document, 'visibilitychange', syncIfStale);

      globalThis.__agyStickersCleanup = () => {
        tornDown = true;
        clearTimeout(suggestTimer);
        while (cleanups.length > 0) {
          try { cleanups.pop()(); } catch {}
        }
        try { shadowHost?.remove?.(); } catch {}
        for (const btn of document.querySelectorAll('.agy-stk-composer-btn')) {
          try { btn.remove?.(); } catch {}
        }
        shadowHost = shadow = popEl = stageEl = suggestEl = draftBarEl = null;
        isOpen = false;
        globalThis.__agyStickersOverlayReady = false;
        try {
          if (document.documentElement?.getAttribute?.('data-agy-stickers-overlay') === EXPECTED_OWNER_TAG) {
            document.documentElement.removeAttribute('data-agy-stickers-overlay');
          }
        } catch {}
      };

      onEvent(document, 'agy-stickers:teardown', () => {
        if (
          globalThis.__agyStickersOverlayMode === 'sidecar' &&
          document.documentElement?.getAttribute?.('data-agy-stickers-overlay') !== EXPECTED_OWNER_TAG
        ) {
          try { globalThis.__agyStickersCleanup?.(); } catch {}
        }
      });
    }

    if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', boot, { once: true });
    else boot();
  } catch {}
})();`}function Vo(){return`${or}${vf({mode:"ipc"})}${ar}`}function Xo(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),o=e.indexOf(i,s);if(o===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let a=s>0&&e[s-1]===`
`?s-1:s,c=o+i.length,l=c<e.length&&e[c]===`
`?c+1:c;return e.slice(0,a)+e.slice(l)}function Xn(e,t,{dataDir:r}={}){let n=Hr(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=Xo(_t(e,n.mainEntry).toString("utf8"),ir,sr),s=Xo(_t(e,n.preloadEntry).toString("utf8"),or,ar);return Yo(e,{[n.mainEntry]:Buffer.from(t==="install"?i+qo({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+Vo():s,"utf8")})}var ta=e=>st.join(pt(e),"desktop-state.json");function Yr(e){let t=ta(e);if(!we.existsSync(t))return null;try{return JSON.parse(we.readFileSync(t,"utf8"))}catch{return null}}function Ef(e,t){let r=ta(e);if(!t){try{we.unlinkSync(r)}catch{}return}Oe(r,JSON.stringify(t,null,2))}var Jn=(e,t,r)=>Ef(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function ei(){if(process.platform!=="win32")return!1;try{return ea("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var cr=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function ti(e){let t=typeof e?.target=="string"?e.target:"";return t.trim()&&we.existsSync(t)?t:void 0}function Zn(e){if(!e)return"";if(typeof e=="string")return e;if(Buffer.isBuffer(e)){let t=e.toString("utf8");if(!t.includes("\uFFFD"))return t;try{return`${t}
${new TextDecoder("gbk").decode(e)}`}catch{return t}}return String(e)}function Af({status:e=0,stdout:t="",stderr:r="",code:n=""}={}){let s=[t,r,n==="EPERM"||n==="EACCES"?"Access is denied":""].map(c=>String(c||"").trim()).filter(Boolean).join(`
`),o=/access is denied|access denied|拒绝访问/i.test(s),a=!o&&(/not found|no running instance|没有找到进程|找不到进程|未找到/i.test(s)||e===128);return{accessDenied:o,notFound:a,output:s}}function _f(e){return e?.accessDenied?'Could not close Antigravity.exe because access was denied (Antigravity is running with Administrator privileges). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.':'Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.'}function Cf({execFn:e=ea,isRunningFn:t=ei,sleepFn:r=cr,platform:n=process.platform}={}){if(n!=="win32")return{accessDenied:!1,notFound:!0,output:""};let i={accessDenied:!1,notFound:!1,output:""};try{let s=e("taskkill",["/f","/t","/im","Antigravity.exe"],{stdio:"pipe",windowsHide:!0});i.output=Zn(s).trim()}catch(s){let o=Zn(s?.stdout),a=Zn(s?.stderr),c=!o&&!a?String(s?.message||""):"";if(i=Af({status:s?.status??1,stdout:o,stderr:a||c,code:s?.code||""}),i.notFound)return i}for(let s=0;s<30&&t();s++)r(250);return r(450),i}function Tf(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[st.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),st.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[st.resolve(st.dirname(e),"..","Antigravity.exe")]:[],st.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(we.existsSync(i)){kf("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var ra=e=>st.join(Sf.tmpdir(),`agy-stickers-asar-${Qn.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function ri(e){try{let t=st.resolve(st.dirname(e),"..","Info.plist");return we.existsSync(t)&&we.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function lr(e,{target:t,dataDir:r,restart:n=!1}={}){let i=pt(r),s=Yr(i),o=zr(t||(e==="uninstall"?ti(s):void 0));if(e==="install"&&process.platform==="darwin"&&ri(o))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let a=we.readFileSync(o),c=Xn(a,e,{dataDir:i});if(a.equals(c))return Jn(e,i,o),{changed:!1,target:o};if(n&&process.platform==="win32"){let f=Cf();if(ei())throw new Error(_f(f));for(let d=0;d<40;d++)try{we.closeSync(we.openSync(o,"r+"));break}catch(u){if(u&&(u.code==="EBUSY"||u.code==="EPERM"||u.code==="EACCES"))cr(250);else break}}let l=je(ra(o),()=>{let f=we.readFileSync(o),d=Xn(f,e,{dataDir:i});if(f.equals(d))return Jn(e,i,o),{changed:!1,target:o};if(!Xn(d,e,{dataDir:i}).equals(d))throw new Error("Patch idempotency check failed; aborted write");try{Oe(o,d)}catch(u){throw u&&(u.code==="EPERM"||u.code==="EACCES"||u.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${o} (${u.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):u}return Jn(e,i,o),{changed:!0,target:o,beforeBytes:f.length,afterBytes:d.length}});return n&&process.platform==="win32"&&Tf(o),l}function fr({target:e,dataDir:t}={}){let r=Yr(t),n;try{n=zr(e||ti(r))}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}return{found:!0,target:n,enabledInState:!!r?.enabled,...Hr(we.readFileSync(n))}}var Jo=6*3600*1e3;function na(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function ia(e,t){let r=Buffer.from(t,"utf8"),n=0;for(;n<r.length;){let i=we.writeSync(e,r,n,r.length-n);if(!i||i<=0){let s=new Error("Short write on watch lock file");throw s.code="ESHORTWRITE",s}n+=i}}function Zo(e,t){let r;try{r=we.statSync(e)}catch{return{stale:!1}}let n="";try{n=we.readFileSync(e,"utf8")}catch{return{stale:!1}}let i=Date.now(),s=n.split(/\r?\n/),o=s[0]||"",a=s[1]||"",c=/^\d+$/.test(o)?Number.parseInt(o,10):0,l=/^\d+$/.test(a)?Number.parseInt(a,10):0,f=c>0&&s.length>=3&&!!s[2],d=i-r.mtimeMs,u=l>0?Math.max(d,i-l):d,p=!1;return(c>0&&!na(c)&&(f||d>250||d<-1e3)||c<=0&&(d>15e3||d<-15e3)||u>t||d<-6e4)&&(p=!0),{stale:p,ino:r.ino,raw:n}}function Qo(e,t){let r=Zo(e,t);if(!r.stale)return!1;let n=`${e}.gc`,i=`${process.pid}-${Date.now()}-${Qn.randomBytes(3).toString("hex")}`,s=null;try{s=we.openSync(n,"wx");try{ia(s,`${process.pid}
${Date.now()}
${i}
`)}catch{try{we.closeSync(s)}catch{}s=null;try{we.unlinkSync(n)}catch{}return!1}let o=Zo(e,t);if(o.stale&&o.ino===r.ino&&o.raw===r.raw){let a=we.statSync(e),c=we.readFileSync(e,"utf8");if(a.ino===r.ino&&c===r.raw)return we.unlinkSync(e),!0}return!1}catch(o){if(o?.code==="EEXIST")try{let a=we.statSync(n),c=Date.now()-a.mtimeMs,l="",f=!1;try{l=we.readFileSync(n,"utf8"),f=!0}catch{}if(f){let d=(l.split(/\r?\n/)[0]||"").trim(),u=/^\d+$/.test(d)?Number.parseInt(d,10):0;if(!na(u)&&c>5e3||c>3e4||c<-5e3){let p=we.statSync(n),h=we.readFileSync(n,"utf8");p.ino===a.ino&&h===l&&we.unlinkSync(n)}}else(c>3e4||c<-5e3)&&we.unlinkSync(n)}catch{}return!1}finally{if(s!==null){try{we.closeSync(s)}catch{}s=null;try{we.readFileSync(n,"utf8").includes(i)&&we.unlinkSync(n)}catch{}}}}function sa({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=Jo,maxLockAgeMs:i=Math.max(Jo+6e4,Number(n)||0)}={}){let s=Yr(t),o=zr(e||ti(s)),a=ra(o+":watch");we.mkdirSync(st.dirname(a),{recursive:!0});let c=`${process.pid}-${Date.now()}-${Qn.randomBytes(4).toString("hex")}`,l=null;for(let d=0;d<3&&l===null;d++){let u=null;try{u=we.openSync(a,"wx");try{ia(u,`${process.pid}
${Date.now()}
${c}
`)}catch(p){try{we.closeSync(u)}catch{}try{we.unlinkSync(a)}catch{}throw p}l=u}catch(p){if(p?.code!=="EEXIST")throw p;if(Qo(a,i)||d===0&&(cr(30),Qo(a,i)))continue;return"already_watching"}}if(l===null)return"already_watching";let f=Date.now()+n;try{for(;Date.now()<f;){let d=Yr(t);if(!d||d.enabled!==!0)return"disabled";if(!we.existsSync(o))return"missing";let u=Hr(we.readFileSync(o));if(!u.compatible)return"incompatible";if(u.installed)return"ok";if(ei()){cr(r);continue}try{return lr("install",{target:o,dataDir:t}),"repatched"}catch{cr(r)}}return"timeout"}finally{try{we.closeSync(l)}catch{}try{we.readFileSync(a,"utf8").includes(c)&&we.unlinkSync(a)}catch{}}}import oa from"node:fs";import Mf from"node:http";import If from"node:os";import Ft from"node:path";var Rd=8*1024*1024,Lf=4*1024*1024;function ni(e=process.platform,t=process.env,r=If.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return Ft.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||Ft.join(r,"AppData","Roaming");return Ft.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return Ft.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||Ft.join(r,".config");return Ft.join(n,"Antigravity","DevToolsActivePort")}function aa({portFile:e=ni(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!oa.existsSync(e))return{port:null,source:"missing",portFile:e};let n=oa.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function ca(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=!1,s=null,o=(c,l)=>{if(!i)if(i=!0,clearTimeout(a),c){try{s?.destroy()}catch{}n(c)}else r(l)},a=setTimeout(()=>o(new Error("CDP /json/list timed out")),t);s=Mf.get({host:"127.0.0.1",port:e,path:"/json/list"},c=>{if(c.statusCode!==200)return c.resume(),o(new Error(`CDP /json/list returned HTTP ${c.statusCode}`));let l=[],f=0,d=!1;c.on("data",u=>{if(f+=u.length,f>Lf)return c.destroy(),o(new Error("CDP /json/list exceeded 4 MiB limit"));l.push(u)}),c.on("aborted",()=>o(new Error("CDP /json/list response aborted"))),c.on("error",u=>o(u)),c.on("end",()=>{d=!0;try{let u=JSON.parse(Buffer.concat(l).toString("utf8"));o(null,Array.isArray(u)?u:[])}catch(u){o(u)}}),c.on("close",()=>{d||o(new Error("CDP /json/list connection closed prematurely"))})}),s.on("error",c=>o(c))})}var ii=me.dirname(Pf(import.meta.url)),dr={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). It removes itself automatically as soon as you import your first memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
[1/2] Installing official core plugin (zero edits to Antigravity files: sidebar Studio + zero-image-token replies + 16-in-1 vision tagging)...`,noDesktopCompat:`
[2/2] No compatible local desktop app.asar detected. Keeping the pure official core plugin (all core features are ready).`,macFuseSkip:`
[2/2] Detected macOS ElectronAsarIntegrity fuse on Antigravity. Skipped app.asar patching automatically for safety; the pure official core plugin is ready.`,qMacSidecarEnable:"Enable optional zero-patch Sidecar + CDP mode instead? (Requires launching Antigravity with --remote-debugging-port=9222) [y/N]: ",sidecarEnabled:e=>`[AGY Stickers] Zero-patch Sidecar + CDP mode enabled: ${e}
  Tip: launch Antigravity with --remote-debugging-port=9222 (or set AGY_CDP_PORT) so the sidecar can attach without modifying app.asar.`,sidecarDisabled:e=>`[AGY Stickers] Zero-patch Sidecar + CDP mode disabled: ${e}`,sidecarNotEnabled:e=>`[AGY Stickers] Sidecar mode is not currently enabled in: ${e}`,step2Intro:`
[2/2] Optional: Desktop UI Enhancement (pure Node.js local extension; cleanly reversible byte-for-byte via uninstall)
  Unlocks:
  - Inline type-to-suggest meme bar above the composer (auto-mutes while coding or typing URLs)
  - Quick picker button on the left of the composer toolbar (Alt+E)
  - Live full-speed GIF rendering for your own :cue: chat bubbles
  - Caption-free 136px sticker display in AI replies`,step2WinNote:"  Note: enabling updates local resources/app.asar and restarts Antigravity automatically. Please save open work first.",step2UnixNote:"  Note: enabling updates local resources/app.asar. Quit Antigravity first for a clean write.",qDesktopRefresh:`
[2/2] Existing Desktop UI enhancement detected \u2014 refreshing automatically...`,qDesktopEnable:`
Enable optional Desktop UI enhancement now? (Press Enter for Yes, or N for pure official core plugin) [Y/n]: `,desktopSkipped:"Skipped Desktop UI enhancement. Pure official core plugin is active. Re-run install anytime to enable it later.",desktopWritten:e=>`[AGY Stickers] Desktop UI enhancement applied: ${e}`,desktopUpToDate:e=>`[AGY Stickers] Desktop UI enhancement is already up to date: ${e}`,restartHint:"Please restart Antigravity for desktop changes to take effect.",notInstalled:e=>`Plugin directory not found: ${e}`,uninstalledDir:e=>`[AGY Stickers] Removed plugin directory: ${e}`,purgedData:e=>`[AGY Stickers] Cleanly removed local sticker library & data directory: ${e}`,keptData:e=>`[AGY Stickers] Local sticker library preserved at: ${e}`,desktopStillActive:'Note: optional Desktop UI enhancement appears active. Run "node dist/cli.mjs desktop uninstall" to restore app.asar.',uninstDesktopFound:`
Detected active optional Desktop UI enhancement on this machine.`,uninstWinNote:"Note: restoring app.asar byte-for-byte will close and restart Antigravity. Please save open work first.",qUninstDesktop:"Restore app.asar and remove Desktop UI enhancement? [Y/n]: ",desktopRestored:e=>`[AGY Stickers] Desktop UI enhancement removed (app.asar restored): ${e}`,desktopAlreadyStock:e=>`[AGY Stickers] Client app.asar is already stock: ${e}`,qPurgeData:e=>`
Also remove your local sticker library & index at ${e}? (Default: N keep your memes; enter Y for a clean wipe) [y/N]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${en} (MIT License \xB7 by Vort3x)

Usage:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status [--dir <path>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--mode fast|precision] [--batch-size <1-16>] [--lang en|zh] [--context-hint "<hint>"]
  node dist/cli.mjs doctor [--repair] [--data-dir <dir>]
  node dist/cli.mjs stats [--data-dir <dir>]
`},zh:{missingServer:"\u7F3A\u5C11 dist/server.mjs\uFF0C\u8BF7\u5148\u8FD0\u884C npm run build \u6216\u4E0B\u8F7D\u5B98\u65B9 Release \u538B\u7F29\u5305",alreadyInTarget:e=>`\u63D2\u4EF6\u5DF2\u4F4D\u4E8E\u76EE\u6807\u76EE\u5F55: ${e}`,missingMcpTpl:"\u7F3A\u5C11 assets/mcp.template.json\uFF0C\u65E0\u6CD5\u751F\u6210\u63D2\u4EF6 MCP \u914D\u7F6E",seededStarter:"[AGY Stickers] \u5DF2\u4E3A\u65B0\u7528\u6237\u653E\u5165 1 \u5F20\u300C\u5FEB\u4F20\u4F60\u7684\u56FE\uFF01\u300D\uFF08by Vort3x\uFF09\u9ED8\u8BA4\u5F15\u5BFC\u5360\u4F4D\u8868\u60C5\uFF08\u5BFC\u5165\u4F60\u7684\u7B2C\u4E00\u6279\u8868\u60C5\u540E\u4F1A\u81EA\u52A8\u5220\u9664\u6E05\u7406\uFF09\u3002",coreInstalled:e=>`[AGY Stickers] \u6838\u5FC3\u63D2\u4EF6\u5DF2\u5B89\u88C5\u81F3: ${e}`,nextStep:"\u4E0B\u4E00\u6B65\uFF1A\u6253\u5F00\u6216\u5237\u65B0 Antigravity\uFF0C\u5728\u63D2\u4EF6\u7BA1\u7406\u542F\u7528\u300CAGY Stickers\u300D\uFF0C\u4ECE\u4FA7\u8FB9\u680F + \u83DC\u5355\u6253\u5F00\u5373\u53EF\u4F7F\u7528\u3002",step1Core:`
[1/2] \u6B63\u5728\u5B89\u88C5\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\uFF08\u96F6\u5BA2\u6237\u7AEF\u4FEE\u6539\uFF1A\u4FA7\u8FB9\u680F\u5DE5\u4F5C\u53F0 + AI \u96F6\u5EF6\u8FDF\u53D1\u56FE + 16 \u5408 1 \u89C6\u89C9\u6253\u6807\uFF09\u2026`,noDesktopCompat:`
[2/2] \u672A\u68C0\u6D4B\u5230\u53EF\u517C\u5BB9\u7684\u672C\u5730\u684C\u9762\u7AEF app.asar\uFF0C\u5DF2\u4FDD\u7559\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\uFF08\u53EF\u6B63\u5E38\u4F7F\u7528\u5168\u90E8\u6838\u5FC3\u529F\u80FD\uFF09\u3002`,macFuseSkip:`
[2/2] \u68C0\u6D4B\u5230\u5F53\u524D macOS \u5BA2\u6237\u7AEF\u542F\u7528\u4E86 ElectronAsarIntegrity \u7B7E\u540D\u5F3A\u6821\u9A8C\uFF0C\u5DF2\u81EA\u52A8\u8DF3\u8FC7 app.asar \u4FEE\u6539\u4EE5\u4FDD\u5B89\u5168\uFF0C\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\u5DF2\u5C31\u7EEA\u3002`,qMacSidecarEnable:"\u662F\u5426\u6539\u7528\u300C\u514D\u6539\u5305 Sidecar + CDP\u300D\u53EF\u9009\u684C\u9762\u589E\u5F3A\u901A\u9053\uFF1F\uFF08\u9700\u4E3A Antigravity \u542F\u7528 --remote-debugging-port=9222\uFF09[y/N]: ",sidecarEnabled:e=>`[AGY Stickers] \u5DF2\u542F\u7528\u514D\u6539\u5305 Sidecar + CDP \u901A\u9053: ${e}
  \u63D0\u793A\uFF1A\u542F\u52A8 Antigravity \u65F6\u9644\u5E26 --remote-debugging-port=9222\uFF08\u6216\u8BBE\u7F6E\u73AF\u5883\u53D8\u91CF AGY_CDP_PORT\uFF09\uFF0C\u5373\u53EF\u96F6\u4FEE\u6539 app.asar \u81EA\u52A8\u6302\u8F7D\u684C\u9762\u589E\u5F3A\u3002`,sidecarDisabled:e=>`[AGY Stickers] \u5DF2\u505C\u7528\u514D\u6539\u5305 Sidecar + CDP \u901A\u9053: ${e}`,sidecarNotEnabled:e=>`[AGY Stickers] \u5F53\u524D\u63D2\u4EF6\u76EE\u5F55\u5C1A\u672A\u542F\u7528 Sidecar \u901A\u9053: ${e}`,step2Intro:`
[2/2] \u53EF\u9009\uFF1A\u684C\u9762 UI \u589E\u5F3A\uFF08\u7EAF Node.js \u672C\u5730\u6269\u5C55\uFF0C\u968F\u65F6\u53EF\u7531 uninstall \u4E00\u952E\u6309\u5B57\u8282\u65E0\u635F\u8FD8\u539F\uFF09
  \u53EF\u989D\u5916\u89E3\u9501\uFF1A
  - \u8F93\u5165\u6846\u5FAE\u4FE1\u540C\u6B3E\u300C\u6253\u5B57\u8054\u60F3\u6897\u56FE\u6D6E\u7A97\u300D\uFF08\u5199\u4EE3\u7801\u4E0E\u8F93\u5165\u7F51\u5740\u81EA\u52A8\u9759\u9ED8\uFF09
  - \u5E95\u680F\u5DE6\u4FA7\u5FEB\u6377\u8868\u60C5\u5165\u53E3\uFF08Alt+E\uFF0C\u7D27\u8D34 + \u6309\u94AE\u7EDD\u4E0D\u6324\u5360\u53D1\u9001\u952E\uFF09
  - \u81EA\u5DF1\u53D1\u51FA\u7684 :\u6697\u53F7: \u5728\u804A\u5929\u6C14\u6CE1\u91CC\u76F4\u63A5\u663E\u793A\u539F\u901F GIF \u52A8\u56FE
  - AI \u56DE\u590D\u8868\u60C5\u9690\u85CF\u659C\u4F53\u5C0F\u5B57\u5B57\u5E55\uFF0C\u4EE5 136px \u65E0\u8FB9\u6846\u8D34\u56FE\u5C55\u793A`,step2WinNote:"  \u6CE8\u610F\uFF1A\u542F\u7528\u5C06\u4FEE\u6539\u672C\u5730 resources/app.asar \u5E76\u81EA\u52A8\u91CD\u542F Antigravity\uFF0C\u8BF7\u5148\u4FDD\u5B58\u8FDB\u884C\u4E2D\u7684\u5DE5\u4F5C\u3002",step2UnixNote:"  \u6CE8\u610F\uFF1A\u542F\u7528\u5C06\u4FEE\u6539\u672C\u5730 resources/app.asar\uFF0C\u5EFA\u8BAE\u5148\u5B8C\u5168\u9000\u51FA Antigravity\u3002",qDesktopRefresh:`
[2/2] \u68C0\u6D4B\u5230\u684C\u9762 UI \u589E\u5F3A\u5DF2\u542F\u7528\uFF0C\u6B63\u5728\u81EA\u52A8\u5237\u65B0\u81F3\u6700\u65B0\u7248\u672C\u2026`,qDesktopEnable:`
\u662F\u5426\u73B0\u5728\u4E00\u5E76\u542F\u7528\u300C\u684C\u9762 UI \u589E\u5F3A\u300D\uFF1F(\u56DE\u8F66\u9ED8\u8BA4\u542F\u7528\uFF0C\u8F93\u5165 N \u8DF3\u8FC7\u4EC5\u4FDD\u7559\u7EAF\u5B98\u65B9\u7248) [Y/n]: `,desktopSkipped:"\u5DF2\u8DF3\u8FC7\u684C\u9762 UI \u589E\u5F3A\uFF0C\u5F53\u524D\u4E3A 100% \u96F6\u4FB5\u5165\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\u3002\u65E5\u540E\u5982\u9700\u542F\u7528\uFF0C\u91CD\u65B0\u8FD0\u884C install \u811A\u672C\u5373\u53EF\u3002",desktopWritten:e=>`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u5199\u5165: ${e}`,desktopUpToDate:e=>`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u662F\u6700\u65B0\u72B6\u6001: ${e}`,restartHint:"\u8BF7\u91CD\u65B0\u542F\u52A8 Antigravity \u751F\u6548\u3002",notInstalled:e=>`\u672A\u68C0\u6D4B\u5230\u5DF2\u5B89\u88C5\u7684\u63D2\u4EF6\u76EE\u5F55: ${e}`,uninstalledDir:e=>`[AGY Stickers] \u5DF2\u5378\u8F7D\u63D2\u4EF6\u76EE\u5F55: ${e}`,purgedData:e=>`[AGY Stickers] \u5DF2\u5F7B\u5E95\u6E05\u7A7A\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55\uFF08\u96F6\u6B8B\u7559\uFF09: ${e}`,keptData:e=>`[AGY Stickers] \u5DF2\u6309\u60A8\u7684\u9009\u62E9\u4FDD\u7559\u672C\u5730\u4E2A\u4EBA\u56FE\u5E93\u4E8E: ${e}`,desktopStillActive:"\u63D0\u793A\uFF1A\u68C0\u6D4B\u5230\u60A8\u6B64\u524D\u542F\u7528\u4E86\u53EF\u9009\u684C\u9762 UI \u589E\u5F3A\uFF0C\u5982\u9700\u4E00\u5E76\u79FB\u9664\u8BF7\u8FD0\u884C node dist/cli.mjs desktop uninstall\u3002",uninstDesktopFound:`
\u68C0\u6D4B\u5230\u672C\u673A\u5DF2\u542F\u7528\u53EF\u9009\u300C\u684C\u9762 UI \u589E\u5F3A\u300D\u3002`,uninstWinNote:"\u6CE8\u610F\uFF1A\u65E0\u635F\u8FD8\u539F\u5BA2\u6237\u7AEF app.asar \u5C06\u81EA\u52A8\u5173\u95ED\u5E76\u91CD\u542F Antigravity\uFF0C\u8BF7\u5148\u4FDD\u5B58\u8FDB\u884C\u4E2D\u7684\u5DE5\u4F5C\u3002",qUninstDesktop:"\u662F\u5426\u4E00\u5E76\u6309\u5B57\u8282\u65E0\u635F\u5378\u8F7D\u684C\u9762 UI \u589E\u5F3A\uFF1F[Y/n]: ",desktopRestored:e=>`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u65E0\u635F\u8FD8\u539F: ${e}`,desktopAlreadyStock:e=>`[AGY Stickers] \u5BA2\u6237\u7AEF\u5DF2\u662F\u539F\u7248\u72B6\u6001: ${e}`,qPurgeData:e=>`
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u4FDD\u7559\u4E2A\u4EBA\u56FE\u5E93\uFF1B\u5982\u9700\u5F7B\u5E95\u6E05\u7A7A\u8BF7\u8F93\u5165 Y) [y/N]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${en} (MIT License \xB7 by Vort3x)

\u7528\u6CD5:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status [--dir <path>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--mode fast|precision] [--batch-size <1-16>] [--lang en|zh] [--context-hint "<hint>"]
  node dist/cli.mjs doctor [--repair] [--data-dir <dir>]
  node dist/cli.mjs stats [--data-dir <dir>]
`}};function da(){for(let e of[me.resolve(ii,".."),me.resolve(ii,"..","..")])if(se.existsSync(me.join(e,"plugin.json")))return e;return me.resolve(ii,"..")}function Rt(){return me.join(si.homedir(),".gemini","config","plugins","agy-stickers")}function ha(e,t){if(se.statSync(e).isDirectory()){se.mkdirSync(t,{recursive:!0});for(let r of se.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||ha(me.join(e,r),me.join(t,r))}else se.mkdirSync(me.dirname(t),{recursive:!0}),se.copyFileSync(e,t)}function Of(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let o=e[n+1];r[i.slice(2)]=o&&!o.startsWith("--")?(n++,o):!0}}return{pos:t,flags:r}}function pa(){return String(process.execPath||"").trim()||"node"}function qr(e){try{return se.lstatSync(e)}catch{return null}}function la(e){try{se.unlinkSync(e)}catch(t){if(process.platform==="win32"&&(t?.code==="EPERM"||t?.code==="EISDIR"))se.rmdirSync(e);else throw t}}var Bf=/^(?:@?"(?:[^"]|"\^%")*"|call\s+"[^"]+"|'(?:[^']|'\\'')*'|[^\s"'=]+)\s+((?:\.[\\/])?dist[\\/]hook\.mjs(?:\s+.*)?)$/;function Df(e,t,{pinHooks:r=!0}={}){let n=pa(),i=JSON.parse(se.readFileSync(t,"utf8"));if(i?.mcpServers&&typeof i.mcpServers=="object")for(let[o,a]of Object.entries(i.mcpServers))a&&typeof a=="object"&&(a.command==="node"||o==="agy_stickers")&&(a.command=n);if(se.writeFileSync(me.join(e,"mcp_config.json"),JSON.stringify(i,null,2)+`
`,"utf8"),r){let o=me.join(e,"hooks.json");if(se.existsSync(o)){let a=JSON.parse(se.readFileSync(o,"utf8"));for(let c of Object.values(a||{}))if(!(!c||typeof c!="object")){for(let l of Object.values(c))if(Array.isArray(l))for(let f of l){if(!f||typeof f!="object"||typeof f.command!="string")continue;let d=f.command.match(/^node\s+(.+)$/),u=d?null:f.command.match(Bf),p=d?d[1]:u?u[1]:null;p&&(f.command=_i(n,p))}}se.writeFileSync(o,JSON.stringify(a,null,2)+`
`,"utf8")}}let s=me.join(e,"sidecars","agy_stickers","sidecar.json");if(se.existsSync(s))try{let o=JSON.parse(se.readFileSync(s,"utf8"));o&&typeof o=="object"&&typeof o.command=="string"&&Array.isArray(o.args)&&o.args.some(a=>String(a).includes("sidecar.mjs"))&&(o.command=n,se.writeFileSync(s,JSON.stringify(o,null,2)+`
`,"utf8"))}catch{}}function ga(e,{lang:t,dataDir:r}={}){let n=dr[qe(t)],i=da();if(!se.existsSync(me.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=me.resolve(e||Rt()),o=wr(i,s),a=o&&se.existsSync(me.join(s,".git"));if(!o){let l=["plugin.json","hooks.json","agy-market.json","LICENSE","SECURITY.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(se.existsSync(s)&&se.readdirSync(s).length>0){let d=!1,u=me.join(s,"plugin.json");if(se.existsSync(u))try{d=JSON.parse(se.readFileSync(u,"utf8"))?.name==="agy-stickers"}catch{}if(!d)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}se.mkdirSync(s,{recursive:!0});for(let f of l){let d=me.join(i,f);if(!se.existsSync(d))continue;let u=me.join(s,f);se.existsSync(u)&&se.rmSync(u,{recursive:!0,force:!0}),ha(d,u)}}if(!a){let l=qe(t),f=me.join(i,"assets",l==="zh"?"overview.zh-CN.md":"overview.en.md"),d=me.join(i,l==="zh"?"README.zh-CN.md":"README.md"),u=se.existsSync(f)?f:d,p=me.join(s,"README.md");se.existsSync(u)&&!wr(u,p)&&se.copyFileSync(u,p);for(let h of["README.en.md","README.zh-CN.md"]){let m=me.join(s,h);if(se.existsSync(m))try{se.unlinkSync(m)}catch{}}try{let h=me.join(s,"plugin.json");if(se.existsSync(h)){let m=JSON.parse(se.readFileSync(h,"utf8"));l==="zh"?(m.displayName="\u4E2A\u4EBA\u8868\u60C5\u5E93",m.description="\u672C\u5730\u4F18\u5148\u7684 Antigravity \u4E2A\u4EBA\u8868\u60C5\u5305\u4E0E GIF \u6597\u56FE\u63D2\u4EF6\uFF1AAI \u96F6\u56FE\u50CF Token \u9759\u9ED8\u81EA\u52A8\u6597\u56FE\uFF0CStudio \u4FA7\u680F\u652F\u6301\u6574\u6587\u4EF6\u5939\u62D6\u5165\u3001\u5408\u96C6\u5927\u56FE\u81EA\u7531\u5207\u56FE\u3001\u62C9\u6846\u591A\u9009\u300116 \u5408 1 \u514D Key \u89C6\u89C9\u6253\u6807\u4E0E\u53EF\u9009\u684C\u9762 Alt+E / \u8BED\u4E49\u8054\u60F3\u3002",m.suggestedPrompts=["\u6253\u5F00 AGY Stickers \u4E2A\u4EBA\u8868\u60C5\u5E93","\u628A\u6211\u672C\u5730\u6587\u4EF6\u5939\u91CC\u7684\u8868\u60C5\u5BFC\u5165\u5E76\u6279\u91CF\u6253\u6807","\u627E\u4E00\u5F20\u7591\u60D1\u6216\u9707\u60CA\u7684\u8868\u60C5\u5305"]):(m.displayName="AGY Stickers",m.description="Local-first personal meme & GIF chat MCP App for Google Antigravity: zero-token silent AI meme replies, Studio sidebar with folder drag-drop, sheet splitter, marquee select, 16-in-1 no-key vision tagging, and optional Alt+E / semantic suggest.",m.suggestedPrompts=["Open the AGY Stickers studio","Import my local meme folder into agy-stickers and batch-tag it","Find a confused or shocked reaction meme"]),se.writeFileSync(h,JSON.stringify(m,null,2)+`
`,"utf8")}}catch{}}let c=[me.join(i,"assets","mcp.template.json"),me.join(i,"mcp_config.json")].find(l=>se.existsSync(l));if(!c)throw new Error(n.missingMcpTpl);Df(s,c,{pinHooks:!a});try{new kt(pt(r)).ensureStarterSeeded(s,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(o?n.alreadyInTarget(s):n.coreInstalled(s)),console.log(n.nextStep)}async function Wr(e,t=!0){if(!process.stdin.isTTY)return t;let{createInterface:r}=await import("node:readline/promises"),n=r({input:process.stdin,output:process.stdout});try{let i=(await n.question(e)).trim().toLowerCase();return i?i==="y"||i==="yes":t}finally{n.close()}}async function Nf({targetDir:e,target:t,dataDir:r,configPath:n,coreOnly:i=!1,lang:s}={}){let o=dr[qe(s)];if(console.log(o.step1Core),ga(e,{lang:s,dataDir:r}),i||!process.stdin.isTTY)return;let a=fr({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(o.noDesktopCompat);if(process.platform==="darwin"&&ri(a.target)){if(console.log(o.macFuseSkip),await Wr(o.qMacSidecarEnable,!1)){let l=ba(e,{configPath:n});console.log(o.sidecarEnabled(l))}return}if(a.installed)console.log(o.qDesktopRefresh);else if(console.log(o.step2Intro),console.log(process.platform==="win32"?o.step2WinNote:o.step2UnixNote),!await Wr(o.qDesktopEnable,!0))return console.log(o.desktopSkipped);let c=lr("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(c.changed?o.desktopWritten(c.target):o.desktopUpToDate(c.target)),process.platform!=="win32"&&console.log(o.restartHint)}function fa(e,t){let r=me.resolve(String(e||"")),n=qr(r);if(!n)return;let i=u=>process.platform==="win32"?u.toLowerCase():u,s=me.resolve(si.homedir()),o=ot(s),a=ot(process.cwd()),c=Array.from(new Set([i(s),i(o),i(a)])),l=u=>{let p=i(u),h=i(me.parse(u).root),m=me.sep,y=p.endsWith(m)?p:p+m;return p===h?!0:c.some(w=>p===w||w.startsWith(y))};if(n.isSymbolicLink()){let u=i(r)===i(me.parse(r).root)?r:me.join(ot(me.dirname(r)),me.basename(r));if(l(u))throw new Error(`Refusing to unlink protected symlink path: ${u}`);let p=me.basename(u).toLowerCase(),h=me.resolve(o,".gemini","config","plugins","agy-stickers"),m=me.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),y=t==="plugin"?i(u)===i(h):i(u)===i(m),w=!1;if(t==="plugin"){let x=me.join(r,"plugin.json");if(se.existsSync(x))try{w=JSON.parse(se.readFileSync(x,"utf8"))?.name==="agy-stickers"}catch{}}else if(t==="data"){let x=me.join(r,"library.json");if(w=se.existsSync(me.join(r,"desktop-state.json")),!w&&se.existsSync(x))try{w=Array.isArray(JSON.parse(se.readFileSync(x,"utf8"))?.stickers)}catch{}}if(p!=="agy-stickers"&&!y&&!w)throw new Error(`Refusing to unlink "${u}": not a recognized agy-stickers ${t} path`);return}let f=ot(r);if(l(f))throw new Error(`Refusing to recursively remove protected path: ${f}`);let d=me.basename(f).toLowerCase();if(t==="plugin"){let u=!1,p=me.join(f,"plugin.json");if(se.existsSync(p))try{u=JSON.parse(se.readFileSync(p,"utf8"))?.name==="agy-stickers"}catch{}if(!u)throw new Error(`Refusing to remove "${f}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let u=me.join(f,"library.json"),p=se.existsSync(me.join(f,"desktop-state.json"));if(!p&&se.existsSync(u))try{p=Array.isArray(JSON.parse(se.readFileSync(u,"utf8"))?.stickers)}catch{}let h=me.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),m=i(f)===i(h);if(!p&&!m)throw new Error(`Refusing to purge "${f}": not a recognized agy-stickers data directory`)}}function Ff(e){return wr(e||Rt(),Rt())}function oi(e,t){return!!t||Ff(e)}function ua(e,t){let r=a=>{let c=me.resolve(String(a||""));return process.platform==="win32"||process.platform==="darwin"?c.toLowerCase():c},n=r(e),i=r(t);if(n===i)return!0;let s=me.sep,o=i.endsWith(s)?i:i+s;return n.startsWith(o)}function ma(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,configPath:i,lang:s}={}){let o=dr[qe(s)],a=me.resolve(e||Rt()),c=pt(n),l=oi(a,i),f=qr(a),d=qr(c);if(!r&&f&&d){let p=ot(a),h=ot(c),m=!f.isSymbolicLink()&&ua(h,p),y=ua(c,a);if(m||y)throw new Error(`Refusing to remove plugin directory "${p}" while preserving overlapping data directory "${h}". Move your data directory out first or pass --purge to delete both.`)}if(f?(fa(a,"plugin"),f.isSymbolicLink()?la(a):se.rmSync(a,{recursive:!0,force:!0}),console.log(o.uninstalledDir(a))):console.log(o.notInstalled(a)),l)try{ai(Kr(i),!1)}catch{}let u=qr(c);r?u&&(fa(c,"data"),u.isSymbolicLink()?la(c):se.rmSync(c,{recursive:!0,force:!0}),console.log(o.purgedData(c))):se.existsSync(c)&&(console.log(o.keptData(c)),!t&&se.existsSync(me.join(c,"desktop-state.json"))&&console.log(o.desktopStillActive))}async function Rf({targetDir:e,target:t,dataDir:r,configPath:n,purgeFlag:i,keepDataFlag:s,lang:o}={}){let a=dr[qe(o)],c=!1,l=fr({target:t,dataDir:r});if(l.found&&l.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Wr(a.qUninstDesktop,!0))){let u=lr("uninstall",{target:t||l.target,dataDir:r,restart:process.platform==="win32"});console.log(u.changed?a.desktopRestored(u.target):a.desktopAlreadyStock(u.target)),c=!0}let f=pt(r),d=!1;i?d=!0:!s&&se.existsSync(f)&&process.stdin.isTTY&&(d=await Wr(a.qPurgeData(f),!1)),ma(e,{silentDesktopHint:c,purgeData:d,dataDir:r,configPath:n,lang:o})}function Qe(e,t="",r=!1){if(e===void 0)return r;if(e===!0||e===!1)return e;let n=String(e).trim().toLowerCase();if(n==="true"||n==="1"||n==="yes"||n==="on")return!0;if(n==="false"||n==="0"||n==="no"||n==="off"||n==="")return!1;throw new Error(`Invalid boolean value for --${t}: "${e}"`)}function Kr(e){return me.resolve(e||me.join(si.homedir(),".gemini","config","config.json"))}function ya(e){let t=me.resolve(e||Rt()),r=me.join(t,"plugin.json");if(!se.existsSync(r))throw new Error(`Plugin is not installed at "${t}". Run "node dist/cli.mjs install" first.`);let n=null;try{n=JSON.parse(se.readFileSync(r,"utf8"))}catch{}if(n?.name!=="agy-stickers")throw new Error(`Refusing operation on "${t}": not a recognized agy-stickers plugin directory`);return t}var ur="agy-stickers/agy_stickers";function xa(e){if(!se.existsSync(e))return{exists:!1,data:{},valid:!0};try{let t=JSON.parse(se.readFileSync(e,"utf8"));return!t||typeof t!="object"||Array.isArray(t)?{exists:!0,data:null,valid:!1}:{exists:!0,data:t,valid:!0}}catch{return{exists:!0,data:null,valid:!1}}}function ai(e,t){let r=xa(e);if(!r.valid)throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${e}`);let n=r.data||{};return t?((!n.sidecars||typeof n.sidecars!="object"||Array.isArray(n.sidecars))&&(n.sidecars={}),n.sidecars[ur]={...n.sidecars[ur]||{},enabled:!0},Oe(e,JSON.stringify(n,null,2)+`
`),!0):n.sidecars&&typeof n.sidecars=="object"&&Object.prototype.hasOwnProperty.call(n.sidecars,ur)?(delete n.sidecars[ur],Oe(e,JSON.stringify(n,null,2)+`
`),!0):!1}function ci(e){let t=me.resolve(e||Rt());return{dest:t,dir:me.join(t,"sidecars","agy_stickers"),file:me.join(t,"sidecars","agy_stickers","sidecar.json")}}function ba(e,{configPath:t}={}){let r=da(),n=ya(e),{dir:i,file:s}=ci(n),o=[me.join(n,"assets","sidecar.template.json"),me.join(r,"assets","sidecar.template.json")].find(c=>se.existsSync(c));if(!o)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");se.mkdirSync(i,{recursive:!0});let a=JSON.parse(se.readFileSync(o,"utf8"));return a&&typeof a=="object"&&a.command==="node"&&(a.command=pa()),se.writeFileSync(s,JSON.stringify(a,null,2)+`
`,"utf8"),oi(n,t)&&ai(Kr(t),!0),s}function Uf(e,{configPath:t}={}){let r=ya(e),{dir:n,file:i}=ci(r),s=oi(r,t)?ai(Kr(t),!1):!1,o=!1;se.existsSync(i)&&(se.unlinkSync(i),o=!0);try{se.existsSync(n)&&se.readdirSync(n).length===0&&se.rmdirSync(n)}catch{}let a=me.join(r,"sidecars");try{se.existsSync(a)&&se.readdirSync(a).length===0&&se.rmdirSync(a)}catch{}return{removed:o||s,dest:i}}async function jf({targetDir:e,target:t,dataDir:r,configPath:n}={}){let{file:i}=ci(e),s=se.existsSync(i),o=Kr(n),a=xa(o),c=!!(a.valid&&a.data?.sidecars?.[ur]?.enabled===!0),l=aa({portFile:ni()}),f=!1;if(l.port)try{await ca(l.port,{timeoutMs:800}),f=!0}catch{}let d=fr({target:t,dataDir:r});return{installed:s,enabledInConfig:c,enabled:s&&c,sidecarConfigPath:i,globalConfigPath:o,devToolsPortFile:l.portFile,devToolsPort:l.port,portSource:l.source,cdpReachable:f,asarInstalled:!!d.installed}}var wt=e=>console.log(JSON.stringify(e,null,2));async function $f(){if((Number(String(process.versions?.node||"0").split(".")[0])||0)<20)throw new Error(`Node.js 20+ is required (found v${process.versions?.node||"unknown"}). Please upgrade from https://nodejs.org/`);let{pos:t,flags:r}=Of(process.argv.slice(2)),n=t[0],i=r.lang,s=dr[qe(i)];if(!n||n==="help"||r.help)return console.log(s.help);let o=r["data-dir"];if(n==="install")return Qe(r.interactive,"interactive")?Nf({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,coreOnly:Qe(r["core-only"],"core-only"),lang:i}):ga(r.dir,{lang:i,dataDir:o});if(n==="uninstall")return Qe(r.interactive,"interactive")?Rf({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,purgeFlag:Qe(r.purge,"purge"),keepDataFlag:Qe(r["keep-data"],"keep-data"),lang:i}):ma(r.dir,{purgeData:Qe(r.purge,"purge"),dataDir:o,configPath:r.config,lang:i});if(n==="desktop"){let c=t[1],l=r.target,f=Qe(r.restart,"restart");if(c==="install"||c==="uninstall"){let d=lr(c,{target:l,dataDir:o,restart:f}),u=c==="install"?d.changed?s.desktopWritten(d.target):s.desktopUpToDate(d.target):d.changed?s.desktopRestored(d.target):s.desktopAlreadyStock(d.target);console.log(u),f||console.log(s.restartHint);return}if(c==="status")return wt(fr({target:l,dataDir:o}));if(c==="watch")return void sa({target:l,dataDir:o});if(c==="sidecar-enable"){let d=ba(r.dir,{configPath:r.config});return console.log(s.sidecarEnabled(d))}if(c==="sidecar-disable"){let d=Uf(r.dir,{configPath:r.config});return console.log(d.removed?s.sidecarDisabled(d.dest):s.sidecarNotEnabled(d.dest))}if(c==="sidecar-status")return wt(await jf({targetDir:r.dir,target:l,dataDir:o,configPath:r.config}));throw new Error(`Unknown desktop subcommand: ${c}`)}if(n==="doctor"){let c=Qe(r.repair,"repair"),l=new kt(o,{createDirs:c}).doctor({repair:c});wt(l),l.healthy||(process.exitCode=1);return}if(n==="stats"){let c=new kt(o,{createDirs:!1});return wt({dataDir:c.dataDir,...c.stats()})}let a=new kt(o);if(n==="import-folder"){if(!t[1])throw new Error("Please specify a local folder path");return wt(Mo(a,t[1],{recursive:!Qe(r["no-recursive"],"no-recursive"),dedupePerceptual:!Qe(r["no-dedupe"],"no-dedupe"),limit:Number(r.limit)||300}))}if(n==="import-pack"){if(!t[1])throw new Error("Please specify a ZIP pack path");let c=me.resolve(t[1]),l;try{l=se.statSync(c)}catch{l=null}if(!l||!l.isFile())throw new Error(`ZIP pack file not found: ${c}`);if(l.size>at)throw new Error(`ZIP pack exceeds ${Math.round(at/1024/1024)} MiB limit`);return wt(Co(a,se.readFileSync(c)))}if(n==="export-pack")return wt(_o(a,{outPath:r.out}));if(n==="auto-tag"){let c="fast";if(r.mode!==void 0){if(typeof r.mode!="string")throw new Error('Missing value for --mode. Expected "fast" or "precision".');let d=r.mode.trim().toLowerCase();if(d!=="fast"&&d!=="precision")throw new Error(`Invalid --mode value: "${r.mode}". Expected "fast" or "precision".`);c=d}let l;if(r["batch-size"]!==void 0){let d=r["batch-size"];if(typeof d!="string"||!/^\d+$/.test(d.trim()))throw new Error(`Invalid --batch-size value: "${d}". Expected an integer from 1 to 16.`);let u=Number(d.trim());if(u<1||u>16)throw new Error(`Invalid --batch-size value: "${d}". Expected an integer from 1 to 16.`);l=u}let f=await jo(a,{provider:r.provider||(r["env-key"]?"":"gemini"),keySource:r["env-key"]?"env":Qe(r["no-key"],"no-key")?"none":"auto",envKeyName:r["env-key"]||"",apiKey:r["api-key"],baseUrl:r["base-url"],model:r.model,lang:qe(i),mode:c,...l!==void 0?{batchSize:l}:{},contextHint:typeof r["context-hint"]=="string"?r["context-hint"]:"",onProgress:d=>console.log(s.batchProgress(d))});wt(f),(f.errors.length>0||f.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${n}`)}$f().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
