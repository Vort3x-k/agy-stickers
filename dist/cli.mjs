#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var Wo=Object.create;var fi=Object.defineProperty;var Ko=Object.getOwnPropertyDescriptor;var Vo=Object.getOwnPropertyNames;var Jo=Object.getPrototypeOf,Xo=Object.prototype.hasOwnProperty;var Be=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Se=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Zo=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Vo(t))!Xo.call(e,i)&&i!==r&&fi(e,i,{get:()=>t[i],enumerable:!(n=Ko(t,i))||n.enumerable});return e};var $r=(e,t,r)=>(r=e!=null?Wo(Jo(e)):{},Zo(t||!e||!e.__esModule?fi(r,"default",{value:e,enumerable:!0}):r,e));var mn=Se((Af,Ui)=>{"use strict";var Ha=Be("util"),Ri=Be("stream"),We=Ui.exports=function(){Ri.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};Ha.inherits(We,Ri);We.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};We.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};We.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};We.prototype.destroySoon=We.prototype.end;We.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};We.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};We.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};We.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};We.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var xn=Se(yn=>{"use strict";var lt=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];yn.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,o=(t-i)/8;for(let a=0;a<lt.length;a++){let f=lt[a],c=s*f.x.length,u=o*f.y.length;for(let l=0;l<f.x.length&&f.x[l]<n;l++)c++;for(let l=0;l<f.y.length&&f.y[l]<i;l++)u++;c>0&&u>0&&r.push({width:c,height:u,index:a})}return r};yn.getInterlaceIterator=function(e){return function(t,r,n){let i=t%lt[n].x.length,s=(t-i)/lt[n].x.length*8+lt[n].x[i],o=r%lt[n].y.length,a=(r-o)/lt[n].y.length*8+lt[n].y[o];return s*4+a*e*4}}});var vn=Se((Tf,ji)=>{"use strict";ji.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),o=Math.abs(i-r),a=Math.abs(i-n);return s<=o&&s<=a?t:o<=a?r:n}});var bn=Se((Mf,$i)=>{"use strict";var Ya=xn(),qa=vn();function Gi(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var Mt=$i.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,o=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let a=Ya.getImagePasses(r,n);for(let f=0;f<a.length;f++)this._images.push({byteWidth:Gi(a[f].width,s,o),height:a[f].height,lineIndex:0})}else this._images.push({byteWidth:Gi(r,s,o),height:n,lineIndex:0});o===8?this._xComparison=s:o===16?this._xComparison=s*2:this._xComparison=1};Mt.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};Mt.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let o=e[1+s],a=s>i?t[s-n]:0;t[s]=o+a}};Mt.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],o=n?n[i]:0;t[i]=s+o}};Mt.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],f=s?s[o]:0,c=o>i?t[o-n]:0,u=Math.floor((c+f)/2);t[o]=a+u}};Mt.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],f=s?s[o]:0,c=o>i?t[o-n]:0,u=o>i&&s?s[o-n]:0,l=qa(c,f,u);t[o]=a+l}};Mt.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var Yi=Se((If,Hi)=>{"use strict";var Wa=Be("util"),zi=mn(),Ka=bn(),Va=Hi.exports=function(e){zi.call(this);let t=[],r=this;this._filter=new Ka(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};Wa.inherits(Va,zi)});var It=Se((Lf,qi)=>{"use strict";qi.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var kn=Se((Pf,Wi)=>{"use strict";var wn=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;wn[e]=t}})();var Sn=Wi.exports=function(){this._crc=-1};Sn.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=wn[(this._crc^e[t])&255]^this._crc>>>8;return!0};Sn.prototype.crc32=function(){return this._crc^-1};Sn.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=wn[(t^e[r])&255]^t>>>8;return t^-1}});var En=Se((Of,Ki)=>{"use strict";var Me=It(),Ja=kn(),Le=Ki.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Me.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Me.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Me.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Me.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Me.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Me.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Le.prototype.start=function(){this.read(Me.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Le.prototype._parseSignature=function(e){let t=Me.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Le.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Me.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new Ja,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Le.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Le.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Le.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Le.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Le.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],o=e[11],a=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Me.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(o!==0){this.error(new Error("Unsupported filter method"));return}if(a!==0&&a!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let f=Me.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!a,palette:!!(i&Me.COLORTYPE_PALETTE),color:!!(i&Me.COLORTYPE_COLOR),alpha:!!(i&Me.COLORTYPE_ALPHA),bpp:f,colorType:i}),this._handleChunkEnd()};Le.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Le.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Le.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Le.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Me.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Me.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Me.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Le.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Le.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Me.GAMMA_DIVISION),this._handleChunkEnd()};Le.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Le.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Me.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Le.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Le.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var _n=Se(Ji=>{"use strict";var Vi=xn(),Xa=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],Za=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function Qa(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let o,a,f,c,u,l,d,p;switch(t){default:throw new Error("unrecognised depth");case 16:d=e[n],n++,r.push((s<<8)+d);break;case 4:d=s&15,p=s>>4,r.push(p,d);break;case 2:u=s&3,l=s>>2&3,d=s>>4&3,p=s>>6&3,r.push(p,d,l,u);break;case 1:o=s&1,a=s>>1&1,f=s>>2&1,c=s>>3&1,u=s>>4&1,l=s>>5&1,d=s>>6&1,p=s>>7&1,r.push(p,d,l,u,c,f,a,o);break}}return{get:function(s){for(;r.length<s;)i();let o=r.slice(0,s);return r=r.slice(s),o},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function el(e,t,r,n,i,s){let o=e.width,a=e.height,f=e.index;for(let c=0;c<a;c++)for(let u=0;u<o;u++){let l=r(u,c,f);Xa[n](t,i,l,s),s+=n}return s}function tl(e,t,r,n,i,s){let o=e.width,a=e.height,f=e.index;for(let c=0;c<a;c++){for(let u=0;u<o;u++){let l=i.get(n),d=r(u,c,f);Za[n](t,l,d,s)}i.resetAfterLine()}}Ji.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,o=t.interlace,a;i!==8&&(a=Qa(e,i));let f;i<=8?f=Buffer.alloc(r*n*4):f=new Uint16Array(r*n*4);let c=Math.pow(2,i)-1,u=0,l,d;if(o)l=Vi.getImagePasses(r,n),d=Vi.getInterlaceIterator(r,n);else{let p=0;d=function(){let h=p;return p+=4,h},l=[{width:r,height:n}]}for(let p=0;p<l.length;p++)i===8?u=el(l[p],f,d,s,e,u):tl(l[p],f,d,s,a,c);if(i===8){if(u!==e.length)throw new Error("extra data found")}else a.end();return f}});var An=Se((Bf,Xi)=>{"use strict";function rl(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let f=i[e[s]];if(!f)throw new Error("index "+e[s]+" not in palette");for(let c=0;c<4;c++)t[s+c]=f[c];s+=4}}function nl(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let f=!1;if(i.length===1?i[0]===e[s]&&(f=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(f=!0),f)for(let c=0;c<4;c++)t[s+c]=0;s+=4}}function il(e,t,r,n,i){let s=255,o=Math.pow(2,i)-1,a=0;for(let f=0;f<n;f++)for(let c=0;c<r;c++){for(let u=0;u<4;u++)t[a+u]=Math.floor(e[a+u]*s/o+.5);a+=4}}Xi.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,o=t.colorType,a=t.transColor,f=t.palette,c=e;return o===3?rl(e,c,i,s,f):(a&&nl(e,c,i,s,a),n!==8&&!r&&(n===16&&(c=Buffer.alloc(i*s*4)),il(e,c,i,s,n))),c}});var es=Se((Nf,Qi)=>{"use strict";var sl=Be("util"),Cn=Be("zlib"),Zi=mn(),ol=Yi(),al=En(),ll=_n(),cl=An(),Qe=Qi.exports=function(e){Zi.call(this),this._parser=new al(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};sl.inherits(Qe,Zi);Qe.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};Qe.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=Cn.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,Cn.Z_MIN_CHUNK);this._inflate=Cn.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(a){i&&s(a)}),this._filter.on("complete",this._complete.bind(this));let o=this._filter.write.bind(this._filter);this._inflate.on("data",function(a){i&&(a.length>i&&(a=a.slice(0,i)),i-=a.length,o(a))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};Qe.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new ol(this._bitmapInfo)};Qe.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};Qe.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};Qe.prototype._simpleTransparency=function(){this._metaData.alpha=!0};Qe.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};Qe.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};Qe.prototype._complete=function(e){if(this.errord)return;let t;try{let r=ll.dataToBitMap(e,this._bitmapInfo);t=cl(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var rs=Se((Ff,ts)=>{"use strict";var Ye=It();ts.exports=function(e,t,r,n){let i=[Ye.COLORTYPE_COLOR_ALPHA,Ye.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let h=(function(){let g=new ArrayBuffer(2);return new DataView(g).setInt16(0,256,!0),new Int16Array(g)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&h)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),o=255,a=Ye.COLORTYPE_TO_BPP_MAP[n.inputColorType];a===4&&!n.inputHasAlpha&&(a=3);let f=Ye.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(o=65535,f*=2);let c=Buffer.alloc(t*r*f),u=0,l=0,d=n.bgColor||{};d.red===void 0&&(d.red=o),d.green===void 0&&(d.green=o),d.blue===void 0&&(d.blue=o);function p(){let h,g,x,y=o;switch(n.inputColorType){case Ye.COLORTYPE_COLOR_ALPHA:y=s[u+3],h=s[u],g=s[u+1],x=s[u+2];break;case Ye.COLORTYPE_COLOR:h=s[u],g=s[u+1],x=s[u+2];break;case Ye.COLORTYPE_ALPHA:y=s[u+1],h=s[u],g=h,x=h;break;case Ye.COLORTYPE_GRAYSCALE:h=s[u],g=h,x=h;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(y/=o,h=Math.min(Math.max(Math.round((1-y)*d.red+y*h),0),o),g=Math.min(Math.max(Math.round((1-y)*d.green+y*g),0),o),x=Math.min(Math.max(Math.round((1-y)*d.blue+y*x),0),o))),{red:h,green:g,blue:x,alpha:y}}for(let h=0;h<r;h++)for(let g=0;g<t;g++){let x=p(s,u);switch(n.colorType){case Ye.COLORTYPE_COLOR_ALPHA:case Ye.COLORTYPE_COLOR:n.bitDepth===8?(c[l]=x.red,c[l+1]=x.green,c[l+2]=x.blue,i&&(c[l+3]=x.alpha)):(c.writeUInt16BE(x.red,l),c.writeUInt16BE(x.green,l+2),c.writeUInt16BE(x.blue,l+4),i&&c.writeUInt16BE(x.alpha,l+6));break;case Ye.COLORTYPE_ALPHA:case Ye.COLORTYPE_GRAYSCALE:{let y=(x.red+x.green+x.blue)/3;n.bitDepth===8?(c[l]=y,i&&(c[l+1]=x.alpha)):(c.writeUInt16BE(y,l),i&&c.writeUInt16BE(x.alpha,l+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}u+=a,l+=f}return c}});var ss=Se((Rf,is)=>{"use strict";var ns=vn();function fl(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function ul(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function dl(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,f=e[t+o]-a;n[i+o]=f}}function hl(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=e[t+s]-o;i+=Math.abs(a)}return i}function pl(e,t,r,n,i){for(let s=0;s<r;s++){let o=t>0?e[t+s-r]:0,a=e[t+s]-o;n[i+s]=a}}function gl(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let o=t>0?e[s-r]:0,a=e[s]-o;n+=Math.abs(a)}return n}function ml(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,f=t>0?e[t+o-r]:0,c=e[t+o]-(a+f>>1);n[i+o]=c}}function yl(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,f=e[t+s]-(o+a>>1);i+=Math.abs(f)}return i}function xl(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,f=t>0?e[t+o-r]:0,c=t>0&&o>=s?e[t+o-(r+s)]:0,u=e[t+o]-ns(a,f,c);n[i+o]=u}}function vl(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,f=t>0&&s>=n?e[t+s-(r+n)]:0,c=e[t+s]-ns(o,a,f);i+=Math.abs(c)}return i}var bl={0:fl,1:dl,2:pl,3:ml,4:xl},wl={0:ul,1:hl,2:gl,3:yl,4:vl};is.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let o=t*i,a=0,f=0,c=Buffer.alloc((o+1)*r),u=s[0];for(let l=0;l<r;l++){if(s.length>1){let d=1/0;for(let p=0;p<s.length;p++){let h=wl[s[p]](e,f,o,i);h<d&&(u=s[p],d=h)}}c[a]=u,a++,bl[u](e,f,o,c,a,i),a+=o,f+=o}return c}});var Tn=Se((Uf,os)=>{"use strict";var Fe=It(),Sl=kn(),kl=rs(),El=ss(),_l=Be("zlib"),ct=os.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||_l.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:Fe.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:Fe.COLORTYPE_COLOR_ALPHA,[Fe.COLORTYPE_GRAYSCALE,Fe.COLORTYPE_COLOR,Fe.COLORTYPE_COLOR_ALPHA,Fe.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([Fe.COLORTYPE_GRAYSCALE,Fe.COLORTYPE_COLOR,Fe.COLORTYPE_COLOR_ALPHA,Fe.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};ct.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};ct.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};ct.prototype.filterData=function(e,t,r){let n=kl(e,t,r,this._options),i=Fe.COLORTYPE_TO_BPP_MAP[this._options.colorType];return El(n,t,r,this._options,i)};ct.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(Sl.crc32(n.slice(4,n.length-4)),n.length-4),n};ct.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*Fe.GAMMA_DIVISION),0),this._packChunk(Fe.TYPE_gAMA,t)};ct.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(Fe.TYPE_IHDR,r)};ct.prototype.packIDAT=function(e){return this._packChunk(Fe.TYPE_IDAT,e)};ct.prototype.packIEND=function(){return this._packChunk(Fe.TYPE_IEND,null)}});var fs=Se((jf,cs)=>{"use strict";var Al=Be("util"),as=Be("stream"),Cl=It(),Tl=Tn(),ls=cs.exports=function(e){as.call(this);let t=e||{};this._packer=new Tl(t),this._deflate=this._packer.createDeflate(),this.readable=!0};Al.inherits(ls,as);ls.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(Cl.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var ms=Se((Wt,gs)=>{"use strict";var us=Be("assert").ok,Lt=Be("zlib"),Ml=Be("util"),ds=Be("buffer").kMaxLength;function vt(e){if(!(this instanceof vt))return new vt(e);e&&e.chunkSize<Lt.Z_MIN_CHUNK&&(e.chunkSize=Lt.Z_MIN_CHUNK),Lt.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function Il(e){return new vt(e)}function hs(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}vt.prototype._processChunk=function(e,t,r){if(typeof r=="function")return Lt.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,o=this._maxLength,a=0,f=[],c=0,u;this.on("error",function(h){u=h});function l(h,g){if(n._hadError)return;let x=s-g;if(us(x>=0,"have should not go down"),x>0){let y=n._buffer.slice(n._offset,n._offset+x);if(n._offset+=x,y.length>o&&(y=y.slice(0,o)),f.push(y),c+=y.length,o-=y.length,o===0)return!1}return(g===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),g===0?(a+=i-h,i=h,!0):!1}us(this._handle,"zlib binding closed");let d;do d=this._handle.writeSync(t,e,a,i,this._buffer,this._offset,s),d=d||this._writeState;while(!this._hadError&&l(d[0],d[1]));if(this._hadError)throw u;if(c>=ds)throw hs(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+ds.toString(16)+" bytes");let p=Buffer.concat(f,c);return hs(this),p};Ml.inherits(vt,Lt.Inflate);function Ll(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=Lt.Z_FINISH),e._processChunk(t,r)}function ps(e,t){return Ll(new vt(t),e)}gs.exports=Wt=ps;Wt.Inflate=vt;Wt.createInflate=Il;Wt.inflateSync=ps});var Mn=Se((Gf,xs)=>{"use strict";var ys=xs.exports=function(e){this._buffer=e,this._reads=[]};ys.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};ys.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var bs=Se(vs=>{"use strict";var Pl=Mn(),Ol=bn();vs.process=function(e,t){let r=[],n=new Pl(e);return new Ol(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var Es=Se((zf,ks)=>{"use strict";var ws=!0,Ss=Be("zlib"),Dl=ms();Ss.deflateSync||(ws=!1);var Bl=Mn(),Nl=bs(),Fl=En(),Rl=_n(),Ul=An();ks.exports=function(e,t){if(!ws)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(M){r=M}let i;function s(M){i=M}function o(M){i.transColor=M}function a(M){i.palette=M}function f(){i.alpha=!0}let c;function u(M){c=M}let l=[];function d(M){l.push(M)}let p=new Bl(e);if(new Fl(t,{read:p.read.bind(p),error:n,metadata:s,gamma:u,palette:a,transColor:o,inflateData:d,simpleTransparency:f}).start(),p.process(),r)throw r;let g=Buffer.concat(l);l.length=0;let x;if(i.interlace)x=Ss.inflateSync(g);else{let w=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;x=Dl(g,{chunkSize:w,maxLength:w})}if(g=null,!x||!x.length)throw new Error("bad png - invalid inflate data response");let y=Nl.process(x,i);g=null;let k=Rl.dataToBitMap(y,i);y=null;let v=Ul(k,i,t.skipRescale);return i.data=v,i.gamma=c||0,i}});var Ts=Se((Hf,Cs)=>{"use strict";var _s=!0,As=Be("zlib");As.deflateSync||(_s=!1);var jl=It(),Gl=Tn();Cs.exports=function(e,t){if(!_s)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new Gl(r),i=[];i.push(Buffer.from(jl.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),o=As.deflateSync(s,n.getDeflateOptions());if(s=null,!o||!o.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(o)),i.push(n.packIEND()),Buffer.concat(i)}});var Ms=Se(In=>{"use strict";var $l=Es(),zl=Ts();In.read=function(e,t){return $l(e,t||{})};In.write=function(e,t){return zl(e,t)}});var Ps=Se(Ls=>{"use strict";var Hl=Be("util"),Is=Be("stream"),Yl=es(),ql=fs(),Wl=Ms(),Ue=Ls.PNG=function(e){Is.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new Yl(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new ql(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};Hl.inherits(Ue,Is);Ue.sync=Wl;Ue.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Ue.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Ue.prototype.write=function(e){return this._parser.write(e),!0};Ue.prototype.end=function(e){this._parser.end(e)};Ue.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Ue.prototype._gamma=function(e){this.gamma=e};Ue.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Ue.bitblt=function(e,t,r,n,i,s,o,a){if(r|=0,n|=0,i|=0,s|=0,o|=0,a|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(o>t.width||a>t.height||o+i>t.width||a+s>t.height)throw new Error("bitblt writing outside image");for(let f=0;f<s;f++)e.data.copy(t.data,(a+f)*t.width+o<<2,(n+f)*e.width+r<<2,(n+f)*e.width+r+i<<2)};Ue.prototype.bitblt=function(e,t,r,n,i,s,o){return Ue.bitblt(this,e,t,r,n,i,s,o),this};Ue.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};Ue.prototype.adjustGamma=function(){Ue.adjustGamma(this)}});var Bs=Se((Wf,Sr)=>{var Ds=Ds||function(e){return Buffer.from(e).toString("base64")};function Kl(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),o=new Array(64),a=new Array(64),f,c,u,l,d=new Array(65535),p=new Array(65535),h=new Array(64),g=new Array(64),x=[],y=0,k=7,v=new Array(64),M=new Array(64),w=new Array(64),C=new Array(256),b=new Array(2048),_,L=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],A=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],D=[0,1,2,3,4,5,6,7,8,9,10,11],j=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],B=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],H=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],F=[0,1,2,3,4,5,6,7,8,9,10,11],z=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],N=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function G(T){for(var J=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],te=0;te<64;te++){var Q=n((J[te]*T+50)/100);Q<1?Q=1:Q>255&&(Q=255),i[L[te]]=Q}for(var se=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],ue=0;ue<64;ue++){var pe=n((se[ue]*T+50)/100);pe<1?pe=1:pe>255&&(pe=255),s[L[ue]]=pe}for(var ge=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],_e=0,we=0;we<8;we++)for(var V=0;V<8;V++)o[_e]=1/(i[L[_e]]*ge[we]*ge[V]*8),a[_e]=1/(s[L[_e]]*ge[we]*ge[V]*8),_e++}function W(T,J){for(var te=0,Q=0,se=new Array,ue=1;ue<=16;ue++){for(var pe=1;pe<=T[ue];pe++)se[J[Q]]=[],se[J[Q]][0]=te,se[J[Q]][1]=ue,Q++,te++;te*=2}return se}function ie(){f=W(A,D),c=W(H,F),u=W(j,B),l=W(z,N)}function I(){for(var T=1,J=2,te=1;te<=15;te++){for(var Q=T;Q<J;Q++)p[32767+Q]=te,d[32767+Q]=[],d[32767+Q][1]=te,d[32767+Q][0]=Q;for(var se=-(J-1);se<=-T;se++)p[32767+se]=te,d[32767+se]=[],d[32767+se][1]=te,d[32767+se][0]=J-1+se;T<<=1,J<<=1}}function E(){for(var T=0;T<256;T++)b[T]=19595*T,b[T+256>>0]=38470*T,b[T+512>>0]=7471*T+32768,b[T+768>>0]=-11059*T,b[T+1024>>0]=-21709*T,b[T+1280>>0]=32768*T+8421375,b[T+1536>>0]=-27439*T,b[T+1792>>0]=-5329*T}function S(T){for(var J=T[0],te=T[1]-1;te>=0;)J&1<<te&&(y|=1<<k),te--,k--,k<0&&(y==255?(m(255),m(0)):m(y),k=7,y=0)}function m(T){x.push(T)}function P(T){m(T>>8&255),m(T&255)}function O(T,J){var te,Q,se,ue,pe,ge,_e,we,V=0,ne,le=8,Ee=64;for(ne=0;ne<le;++ne){te=T[V],Q=T[V+1],se=T[V+2],ue=T[V+3],pe=T[V+4],ge=T[V+5],_e=T[V+6],we=T[V+7];var de=te+we,he=te-we,ve=Q+_e,ae=Q-_e,me=se+ge,Oe=se-ge,ke=ue+pe,$e=ue-pe,Je=de+ke,dt=de-ke,wt=ve+me,St=ve-me;T[V]=Je+wt,T[V+4]=Je-wt;var Bt=(St+dt)*.707106781;T[V+2]=dt+Bt,T[V+6]=dt-Bt,Je=$e+Oe,wt=Oe+ae,St=ae+he;var Nt=(Je-St)*.382683433,ar=.5411961*Je+Nt,Ft=1.306562965*St+Nt,Rt=wt*.707106781,Ut=he+Rt,jt=he-Rt;T[V+5]=jt+ar,T[V+3]=jt-ar,T[V+1]=Ut+Ft,T[V+7]=Ut-Ft,V+=8}for(V=0,ne=0;ne<le;++ne){te=T[V],Q=T[V+8],se=T[V+16],ue=T[V+24],pe=T[V+32],ge=T[V+40],_e=T[V+48],we=T[V+56];var Xn=te+we,jr=te-we,Zn=Q+_e,Qn=Q-_e,ei=se+ge,ti=se-ge,ri=ue+pe,qo=ue-pe,Gt=Xn+ri,Gr=Xn-ri,lr=Zn+ei,cr=Zn-ei;T[V]=Gt+lr,T[V+32]=Gt-lr;var ni=(cr+Gr)*.707106781;T[V+16]=Gr+ni,T[V+48]=Gr-ni,Gt=qo+ti,lr=ti+Qn,cr=Qn+jr;var ii=(Gt-cr)*.382683433,si=.5411961*Gt+ii,oi=1.306562965*cr+ii,ai=lr*.707106781,li=jr+ai,ci=jr-ai;T[V+40]=ci+si,T[V+24]=ci-si,T[V+8]=li+oi,T[V+56]=li-oi,V++}var fr;for(ne=0;ne<Ee;++ne)fr=T[ne]*J[ne],h[ne]=fr>0?fr+.5|0:fr-.5|0;return h}function Y(){P(65504),P(16),m(74),m(70),m(73),m(70),m(0),m(1),m(1),m(0),P(1),P(1),m(0),m(0)}function R(T){if(T){P(65505),T[0]===69&&T[1]===120&&T[2]===105&&T[3]===102?P(T.length+2):(P(T.length+5+2),m(69),m(120),m(105),m(102),m(0));for(var J=0;J<T.length;J++)m(T[J])}}function K(T,J){P(65472),P(17),m(8),P(J),P(T),m(3),m(1),m(17),m(0),m(2),m(17),m(1),m(3),m(17),m(1)}function q(){P(65499),P(132),m(0);for(var T=0;T<64;T++)m(i[T]);m(1);for(var J=0;J<64;J++)m(s[J])}function $(){P(65476),P(418),m(0);for(var T=0;T<16;T++)m(A[T+1]);for(var J=0;J<=11;J++)m(D[J]);m(16);for(var te=0;te<16;te++)m(j[te+1]);for(var Q=0;Q<=161;Q++)m(B[Q]);m(1);for(var se=0;se<16;se++)m(H[se+1]);for(var ue=0;ue<=11;ue++)m(F[ue]);m(17);for(var pe=0;pe<16;pe++)m(z[pe+1]);for(var ge=0;ge<=161;ge++)m(N[ge])}function U(T){typeof T>"u"||T.constructor!==Array||T.forEach(J=>{if(typeof J=="string"){P(65534);var te=J.length;P(te+2);var Q;for(Q=0;Q<te;Q++)m(J.charCodeAt(Q))}})}function ee(){P(65498),P(12),m(3),m(1),m(0),m(2),m(17),m(3),m(17),m(0),m(63),m(0)}function X(T,J,te,Q,se){for(var ue=se[0],pe=se[240],ge,_e=16,we=63,V=64,ne=O(T,J),le=0;le<V;++le)g[L[le]]=ne[le];var Ee=g[0]-te;te=g[0],Ee==0?S(Q[0]):(ge=32767+Ee,S(Q[p[ge]]),S(d[ge]));for(var de=63;de>0&&g[de]==0;de--);if(de==0)return S(ue),te;for(var he=1,ve;he<=de;){for(var ae=he;g[he]==0&&he<=de;++he);var me=he-ae;if(me>=_e){ve=me>>4;for(var Oe=1;Oe<=ve;++Oe)S(pe);me=me&15}ge=32767+g[he],S(se[(me<<4)+p[ge]]),S(d[ge]),he++}return de!=we&&S(ue),te}function Z(){for(var T=String.fromCharCode,J=0;J<256;J++)C[J]=T(J)}this.encode=function(T,J){var te=new Date().getTime();J&&ce(J),x=new Array,y=0,k=7,P(65496),Y(),U(T.comments),R(T.exifBuffer),q(),K(T.width,T.height),$(),ee();var Q=0,se=0,ue=0;y=0,k=7,this.encode.displayName="_encode_";for(var pe=T.data,ge=T.width,_e=T.height,we=ge*4,V=ge*3,ne,le=0,Ee,de,he,ve,ae,me,Oe,ke;le<_e;){for(ne=0;ne<we;){for(ve=we*le+ne,ae=ve,me=-1,Oe=0,ke=0;ke<64;ke++)Oe=ke>>3,me=(ke&7)*4,ae=ve+Oe*we+me,le+Oe>=_e&&(ae-=we*(le+1+Oe-_e)),ne+me>=we&&(ae-=ne+me-we+4),Ee=pe[ae++],de=pe[ae++],he=pe[ae++],v[ke]=(b[Ee]+b[de+256>>0]+b[he+512>>0]>>16)-128,M[ke]=(b[Ee+768>>0]+b[de+1024>>0]+b[he+1280>>0]>>16)-128,w[ke]=(b[Ee+1280>>0]+b[de+1536>>0]+b[he+1792>>0]>>16)-128;Q=X(v,o,Q,f,u),se=X(M,a,se,c,l),ue=X(w,a,ue,c,l),ne+=32}le+=8}if(k>=0){var $e=[];$e[1]=k+1,$e[0]=(1<<k+1)-1,S($e)}if(P(65497),typeof Sr>"u")return new Uint8Array(x);return Buffer.from(x);var Je,dt};function ce(T){if(T<=0&&(T=1),T>100&&(T=100),_!=T){var J=0;T<50?J=Math.floor(5e3/T):J=Math.floor(200-T*2),G(J),_=T}}function Ce(){var T=new Date().getTime();e||(e=50),Z(),ie(),I(),E(),ce(e);var J=new Date().getTime()-T}Ce()}typeof Sr<"u"?Sr.exports=Os:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=Os);function Os(e,t){typeof t>"u"&&(t=50);var r=new Kl(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var Fs=Se((Kf,Pn)=>{var Ln=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,o=1567,a=3784,f=5793,c=2896;function u(){}function l(k,v){for(var M=0,w=[],C,b,_=16;_>0&&!k[_-1];)_--;w.push({children:[],index:0});var L=w[0],A;for(C=0;C<_;C++){for(b=0;b<k[C];b++){for(L=w.pop(),L.children[L.index]=v[M];L.index>0;){if(w.length===0)throw new Error("Could not recreate Huffman Table");L=w.pop()}for(L.index++,w.push(L);w.length<=C;)w.push(A={children:[],index:0}),L.children[L.index]=A.children,L=A;M++}C+1<_&&(w.push(A={children:[],index:0}),L.children[L.index]=A.children,L=A)}return w[0].children}function d(k,v,M,w,C,b,_,L,A,D){var j=M.precision,B=M.samplesPerLine,H=M.scanLines,F=M.mcusPerLine,z=M.progressive,N=M.maxH,G=M.maxV,W=v,ie=0,I=0;function E(){if(I>0)return I--,ie>>I&1;if(ie=k[v++],ie==255){var V=k[v++];if(V)throw new Error("unexpected marker: "+(ie<<8|V).toString(16))}return I=7,ie>>>7}function S(V){for(var ne=V,le;(le=E())!==null;){if(ne=ne[le],typeof ne=="number")return ne;if(typeof ne!="object")throw new Error("invalid huffman sequence")}return null}function m(V){for(var ne=0;V>0;){var le=E();if(le===null)return;ne=ne<<1|le,V--}return ne}function P(V){var ne=m(V);return ne>=1<<V-1?ne:ne+(-1<<V)+1}function O(V,ne){var le=S(V.huffmanTableDC),Ee=le===0?0:P(le);ne[0]=V.pred+=Ee;for(var de=1;de<64;){var he=S(V.huffmanTableAC),ve=he&15,ae=he>>4;if(ve===0){if(ae<15)break;de+=16;continue}de+=ae;var me=t[de];ne[me]=P(ve),de++}}function Y(V,ne){var le=S(V.huffmanTableDC),Ee=le===0?0:P(le)<<A;ne[0]=V.pred+=Ee}function R(V,ne){ne[0]|=E()<<A}var K=0;function q(V,ne){if(K>0){K--;return}for(var le=b,Ee=_;le<=Ee;){var de=S(V.huffmanTableAC),he=de&15,ve=de>>4;if(he===0){if(ve<15){K=m(ve)+(1<<ve)-1;break}le+=16;continue}le+=ve;var ae=t[le];ne[ae]=P(he)*(1<<A),le++}}var $=0,U;function ee(V,ne){for(var le=b,Ee=_,de=0;le<=Ee;){var he=t[le],ve=ne[he]<0?-1:1;switch($){case 0:var ae=S(V.huffmanTableAC),me=ae&15,de=ae>>4;if(me===0)de<15?(K=m(de)+(1<<de),$=4):(de=16,$=1);else{if(me!==1)throw new Error("invalid ACn encoding");U=P(me),$=de?2:3}continue;case 1:case 2:ne[he]?ne[he]+=(E()<<A)*ve:(de--,de===0&&($=$==2?3:0));break;case 3:ne[he]?ne[he]+=(E()<<A)*ve:(ne[he]=U<<A,$=0);break;case 4:ne[he]&&(ne[he]+=(E()<<A)*ve);break}le++}$===4&&(K--,K===0&&($=0))}function X(V,ne,le,Ee,de){var he=le/F|0,ve=le%F,ae=he*V.v+Ee,me=ve*V.h+de;V.blocks[ae]===void 0&&D.tolerantDecoding||ne(V,V.blocks[ae][me])}function Z(V,ne,le){var Ee=le/V.blocksPerLine|0,de=le%V.blocksPerLine;V.blocks[Ee]===void 0&&D.tolerantDecoding||ne(V,V.blocks[Ee][de])}var ce=w.length,Ce,T,J,te,Q,se;z?b===0?se=L===0?Y:R:se=L===0?q:ee:se=O;var ue=0,pe,ge;ce==1?ge=w[0].blocksPerLine*w[0].blocksPerColumn:ge=F*M.mcusPerColumn,C||(C=ge);for(var _e,we;ue<ge;){for(T=0;T<ce;T++)w[T].pred=0;if(K=0,ce==1)for(Ce=w[0],Q=0;Q<C;Q++)Z(Ce,se,ue),ue++;else for(Q=0;Q<C;Q++){for(T=0;T<ce;T++)for(Ce=w[T],_e=Ce.h,we=Ce.v,J=0;J<we;J++)for(te=0;te<_e;te++)X(Ce,se,ue,J,te);if(ue++,ue===ge)break}if(ue===ge)do{if(k[v]===255&&k[v+1]!==0)break;v+=1}while(v<k.length-2);if(I=0,pe=k[v]<<8|k[v+1],pe<65280)throw new Error("marker was not found");if(pe>=65488&&pe<=65495)v+=2;else break}return v-W}function p(k,v){var M=[],w=v.blocksPerLine,C=v.blocksPerColumn,b=w<<3,_=new Int32Array(64),L=new Uint8Array(64);function A(W,ie,I){var E=v.quantizationTable,S,m,P,O,Y,R,K,q,$,U=I,ee;for(ee=0;ee<64;ee++)U[ee]=W[ee]*E[ee];for(ee=0;ee<8;++ee){var X=8*ee;if(U[1+X]==0&&U[2+X]==0&&U[3+X]==0&&U[4+X]==0&&U[5+X]==0&&U[6+X]==0&&U[7+X]==0){$=f*U[0+X]+512>>10,U[0+X]=$,U[1+X]=$,U[2+X]=$,U[3+X]=$,U[4+X]=$,U[5+X]=$,U[6+X]=$,U[7+X]=$;continue}S=f*U[0+X]+128>>8,m=f*U[4+X]+128>>8,P=U[2+X],O=U[6+X],Y=c*(U[1+X]-U[7+X])+128>>8,q=c*(U[1+X]+U[7+X])+128>>8,R=U[3+X]<<4,K=U[5+X]<<4,$=S-m+1>>1,S=S+m+1>>1,m=$,$=P*a+O*o+128>>8,P=P*o-O*a+128>>8,O=$,$=Y-K+1>>1,Y=Y+K+1>>1,K=$,$=q+R+1>>1,R=q-R+1>>1,q=$,$=S-O+1>>1,S=S+O+1>>1,O=$,$=m-P+1>>1,m=m+P+1>>1,P=$,$=Y*s+q*i+2048>>12,Y=Y*i-q*s+2048>>12,q=$,$=R*n+K*r+2048>>12,R=R*r-K*n+2048>>12,K=$,U[0+X]=S+q,U[7+X]=S-q,U[1+X]=m+K,U[6+X]=m-K,U[2+X]=P+R,U[5+X]=P-R,U[3+X]=O+Y,U[4+X]=O-Y}for(ee=0;ee<8;++ee){var Z=ee;if(U[8+Z]==0&&U[16+Z]==0&&U[24+Z]==0&&U[32+Z]==0&&U[40+Z]==0&&U[48+Z]==0&&U[56+Z]==0){$=f*I[ee+0]+8192>>14,U[0+Z]=$,U[8+Z]=$,U[16+Z]=$,U[24+Z]=$,U[32+Z]=$,U[40+Z]=$,U[48+Z]=$,U[56+Z]=$;continue}S=f*U[0+Z]+2048>>12,m=f*U[32+Z]+2048>>12,P=U[16+Z],O=U[48+Z],Y=c*(U[8+Z]-U[56+Z])+2048>>12,q=c*(U[8+Z]+U[56+Z])+2048>>12,R=U[24+Z],K=U[40+Z],$=S-m+1>>1,S=S+m+1>>1,m=$,$=P*a+O*o+2048>>12,P=P*o-O*a+2048>>12,O=$,$=Y-K+1>>1,Y=Y+K+1>>1,K=$,$=q+R+1>>1,R=q-R+1>>1,q=$,$=S-O+1>>1,S=S+O+1>>1,O=$,$=m-P+1>>1,m=m+P+1>>1,P=$,$=Y*s+q*i+2048>>12,Y=Y*i-q*s+2048>>12,q=$,$=R*n+K*r+2048>>12,R=R*r-K*n+2048>>12,K=$,U[0+Z]=S+q,U[56+Z]=S-q,U[8+Z]=m+K,U[48+Z]=m-K,U[16+Z]=P+R,U[40+Z]=P-R,U[24+Z]=O+Y,U[32+Z]=O-Y}for(ee=0;ee<64;++ee){var ce=128+(U[ee]+8>>4);ie[ee]=ce<0?0:ce>255?255:ce}}y(b*C*8);for(var D,j,B=0;B<C;B++){var H=B<<3;for(D=0;D<8;D++)M.push(new Uint8Array(b));for(var F=0;F<w;F++){A(v.blocks[B][F],L,_);var z=0,N=F<<3;for(j=0;j<8;j++){var G=M[H+j];for(D=0;D<8;D++)G[N+D]=L[z++]}}}return M}function h(k){return k<0?0:k>255?255:k}u.prototype={load:function(v){var M=new XMLHttpRequest;M.open("GET",v,!0),M.responseType="arraybuffer",M.onload=(function(){var w=new Uint8Array(M.response||M.mozResponseArrayBuffer);this.parse(w),this.onload&&this.onload()}).bind(this),M.send(null)},parse:function(v){var M=this.opts.maxResolutionInMP*1e3*1e3,w=0,C=v.length;function b(){var ae=v[w]<<8|v[w+1];return w+=2,ae}function _(){var ae=b(),me=v.subarray(w,w+ae-2);return w+=me.length,me}function L(ae){var me=1,Oe=1,ke,$e;for($e in ae.components)ae.components.hasOwnProperty($e)&&(ke=ae.components[$e],me<ke.h&&(me=ke.h),Oe<ke.v&&(Oe=ke.v));var Je=Math.ceil(ae.samplesPerLine/8/me),dt=Math.ceil(ae.scanLines/8/Oe);for($e in ae.components)if(ae.components.hasOwnProperty($e)){ke=ae.components[$e];var wt=Math.ceil(Math.ceil(ae.samplesPerLine/8)*ke.h/me),St=Math.ceil(Math.ceil(ae.scanLines/8)*ke.v/Oe),Bt=Je*ke.h,Nt=dt*ke.v,ar=Nt*Bt,Ft=[];y(ar*256);for(var Rt=0;Rt<Nt;Rt++){for(var Ut=[],jt=0;jt<Bt;jt++)Ut.push(new Int32Array(64));Ft.push(Ut)}ke.blocksPerLine=wt,ke.blocksPerColumn=St,ke.blocks=Ft}ae.maxH=me,ae.maxV=Oe,ae.mcusPerLine=Je,ae.mcusPerColumn=dt}var A=null,D=null,j=null,B,H,F=[],z=[],N=[],G=[],W=b(),ie=-1;if(this.comments=[],W!=65496)throw new Error("SOI not found");for(W=b();W!=65497;){var I,E,S;switch(W){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var m=_();if(W===65534){var P=String.fromCharCode.apply(null,m);this.comments.push(P)}W===65504&&m[0]===74&&m[1]===70&&m[2]===73&&m[3]===70&&m[4]===0&&(A={version:{major:m[5],minor:m[6]},densityUnits:m[7],xDensity:m[8]<<8|m[9],yDensity:m[10]<<8|m[11],thumbWidth:m[12],thumbHeight:m[13],thumbData:m.subarray(14,14+3*m[12]*m[13])}),W===65505&&m[0]===69&&m[1]===120&&m[2]===105&&m[3]===102&&m[4]===0&&(this.exifBuffer=m.subarray(5,m.length)),W===65518&&m[0]===65&&m[1]===100&&m[2]===111&&m[3]===98&&m[4]===101&&m[5]===0&&(D={version:m[6],flags0:m[7]<<8|m[8],flags1:m[9]<<8|m[10],transformCode:m[11]});break;case 65499:for(var O=b(),Y=O+w-2;w<Y;){var R=v[w++];y(256);var K=new Int32Array(64);if(R>>4===0)for(E=0;E<64;E++){var q=t[E];K[q]=v[w++]}else if(R>>4===1)for(E=0;E<64;E++){var q=t[E];K[q]=b()}else throw new Error("DQT: invalid table spec");F[R&15]=K}break;case 65472:case 65473:case 65474:b(),B={},B.extended=W===65473,B.progressive=W===65474,B.precision=v[w++],B.scanLines=b(),B.samplesPerLine=b(),B.components={},B.componentsOrder=[];var $=B.scanLines*B.samplesPerLine;if($>M){var U=Math.ceil(($-M)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${U}MP`)}var ee=v[w++],X,Z=0,ce=0;for(I=0;I<ee;I++){X=v[w];var Ce=v[w+1]>>4,T=v[w+1]&15,J=v[w+2];if(Ce<=0||T<=0)throw new Error("Invalid sampling factor, expected values above 0");B.componentsOrder.push(X),B.components[X]={h:Ce,v:T,quantizationIdx:J},w+=3}L(B),z.push(B);break;case 65476:var te=b();for(I=2;I<te;){var Q=v[w++],se=new Uint8Array(16),ue=0;for(E=0;E<16;E++,w++)ue+=se[E]=v[w];y(16+ue);var pe=new Uint8Array(ue);for(E=0;E<ue;E++,w++)pe[E]=v[w];I+=17+ue,(Q>>4===0?G:N)[Q&15]=l(se,pe)}break;case 65501:b(),H=b();break;case 65500:b(),b();break;case 65498:var ge=b(),_e=v[w++],we=[],V;for(I=0;I<_e;I++){V=B.components[v[w++]];var ne=v[w++];V.huffmanTableDC=G[ne>>4],V.huffmanTableAC=N[ne&15],we.push(V)}var le=v[w++],Ee=v[w++],de=v[w++],he=d(v,w,B,we,H,le,Ee,de>>4,de&15,this.opts);w+=he;break;case 65535:v[w]!==255&&w--;break;default:if(v[w-3]==255&&v[w-2]>=192&&v[w-2]<=254){w-=3;break}else if(W===224||W==225){if(ie!==-1)throw new Error(`first unknown JPEG marker at offset ${ie.toString(16)}, second unknown JPEG marker ${W.toString(16)} at offset ${(w-1).toString(16)}`);ie=w-1;let ae=b();if(v[w+ae-2]===255){w+=ae-2;break}}throw new Error("unknown JPEG marker "+W.toString(16))}W=b()}if(z.length!=1)throw new Error("only single frame JPEGs supported");for(var I=0;I<z.length;I++){var ve=z[I].components;for(var E in ve)ve[E].quantizationTable=F[ve[E].quantizationIdx],delete ve[E].quantizationIdx}this.width=B.samplesPerLine,this.height=B.scanLines,this.jfif=A,this.adobe=D,this.components=[];for(var I=0;I<B.componentsOrder.length;I++){var V=B.components[B.componentsOrder[I]];this.components.push({lines:p(B,V),scaleX:V.h/B.maxH,scaleY:V.v/B.maxV})}},getData:function(v,M){var w=this.width/v,C=this.height/M,b,_,L,A,D,j,B,H,F,z,N=0,G,W,ie,I,E,S,m,P,O,Y,R,K=v*M*this.components.length;y(K);var q=new Uint8Array(K);switch(this.components.length){case 1:for(b=this.components[0],z=0;z<M;z++)for(D=b.lines[0|z*b.scaleY*C],F=0;F<v;F++)G=D[0|F*b.scaleX*w],q[N++]=G;break;case 2:for(b=this.components[0],_=this.components[1],z=0;z<M;z++)for(D=b.lines[0|z*b.scaleY*C],j=_.lines[0|z*_.scaleY*C],F=0;F<v;F++)G=D[0|F*b.scaleX*w],q[N++]=G,G=j[0|F*_.scaleX*w],q[N++]=G;break;case 3:for(R=!0,this.adobe&&this.adobe.transformCode?R=!0:typeof this.opts.colorTransform<"u"&&(R=!!this.opts.colorTransform),b=this.components[0],_=this.components[1],L=this.components[2],z=0;z<M;z++)for(D=b.lines[0|z*b.scaleY*C],j=_.lines[0|z*_.scaleY*C],B=L.lines[0|z*L.scaleY*C],F=0;F<v;F++)R?(G=D[0|F*b.scaleX*w],W=j[0|F*_.scaleX*w],ie=B[0|F*L.scaleX*w],P=h(G+1.402*(ie-128)),O=h(G-.3441363*(W-128)-.71413636*(ie-128)),Y=h(G+1.772*(W-128))):(P=D[0|F*b.scaleX*w],O=j[0|F*_.scaleX*w],Y=B[0|F*L.scaleX*w]),q[N++]=P,q[N++]=O,q[N++]=Y;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(R=!1,this.adobe&&this.adobe.transformCode?R=!0:typeof this.opts.colorTransform<"u"&&(R=!!this.opts.colorTransform),b=this.components[0],_=this.components[1],L=this.components[2],A=this.components[3],z=0;z<M;z++)for(D=b.lines[0|z*b.scaleY*C],j=_.lines[0|z*_.scaleY*C],B=L.lines[0|z*L.scaleY*C],H=A.lines[0|z*A.scaleY*C],F=0;F<v;F++)R?(G=D[0|F*b.scaleX*w],W=j[0|F*_.scaleX*w],ie=B[0|F*L.scaleX*w],I=H[0|F*A.scaleX*w],E=255-h(G+1.402*(ie-128)),S=255-h(G-.3441363*(W-128)-.71413636*(ie-128)),m=255-h(G+1.772*(W-128))):(E=D[0|F*b.scaleX*w],S=j[0|F*_.scaleX*w],m=B[0|F*L.scaleX*w],I=H[0|F*A.scaleX*w]),q[N++]=255-E,q[N++]=255-S,q[N++]=255-m,q[N++]=255-I;break;default:throw new Error("Unsupported color mode")}return q},copyToImageData:function(v,M){var w=v.width,C=v.height,b=v.data,_=this.getData(w,C),L=0,A=0,D,j,B,H,F,z,N,G,W;switch(this.components.length){case 1:for(j=0;j<C;j++)for(D=0;D<w;D++)B=_[L++],b[A++]=B,b[A++]=B,b[A++]=B,M&&(b[A++]=255);break;case 3:for(j=0;j<C;j++)for(D=0;D<w;D++)N=_[L++],G=_[L++],W=_[L++],b[A++]=N,b[A++]=G,b[A++]=W,M&&(b[A++]=255);break;case 4:for(j=0;j<C;j++)for(D=0;D<w;D++)F=_[L++],z=_[L++],B=_[L++],H=_[L++],N=255-h(F*(1-H/255)+H),G=255-h(z*(1-H/255)+H),W=255-h(B*(1-H/255)+H),b[A++]=N,b[A++]=G,b[A++]=W,M&&(b[A++]=255);break;default:throw new Error("Unsupported color mode")}}};var g=0,x=0;function y(k=0){var v=g+k;if(v>x){var M=Math.ceil((v-x)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${M}MB`)}g=v}return u.resetMaxMemoryUsage=function(k){g=0,x=k},u.getBytesAllocated=function(){return g},u.requestMemoryAllocation=y,u})();typeof Pn<"u"?Pn.exports=Ns:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=Ns);function Ns(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new Ln;s.opts=n,Ln.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var o=n.formatAsRGBA?4:3,a=s.width*s.height*o;try{Ln.requestMemoryAllocation(a);var f={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(a):Buffer.alloc(a)};s.comments.length>0&&(f.comments=s.comments)}catch(c){throw c instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+a):c instanceof ReferenceError&&c.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):c}return s.copyToImageData(f,n.formatAsRGBA),f}});var Us=Se((Vf,Rs)=>{var Vl=Bs(),Jl=Fs();Rs.exports={encode:Vl,decode:Jl}});var Gs=Se(On=>{"use strict";function Xl(e,t,r,s){var i=0,s=s===void 0?{}:s,o=s.loop===void 0?null:s.loop,a=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function f(x){var y=x.length;if(y<2||y>256||y&y-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return y}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var c=0,u=0;if(a!==null){for(var l=f(a);l>>=1;)++c;if(l=1<<c,--c,s.background!==void 0){if(u=s.background,u>=l)throw new Error("Background index out of range.");if(u===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(a!==null?128:0)|c,e[i++]=u,e[i++]=0,a!==null)for(var d=0,p=a.length;d<p;++d){var h=a[d];e[i++]=h>>16&255,e[i++]=h>>8&255,e[i++]=h&255}if(o!==null){if(o<0||o>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=o&255,e[i++]=o>>8&255,e[i++]=0}var g=!1;this.addFrame=function(x,y,k,v,M,w){if(g===!0&&(--i,g=!1),w=w===void 0?{}:w,x<0||y<0||x>65535||y>65535)throw new Error("x/y invalid.");if(k<=0||v<=0||k>65535||v>65535)throw new Error("Width/Height invalid.");if(M.length<k*v)throw new Error("Not enough pixels for the frame size.");var C=!0,b=w.palette;if(b==null&&(C=!1,b=a),b==null)throw new Error("Must supply either a local or global palette.");for(var _=f(b),L=0;_>>=1;)++L;_=1<<L;var A=w.delay===void 0?0:w.delay,D=w.disposal===void 0?0:w.disposal;if(D<0||D>3)throw new Error("Disposal out of range.");var j=!1,B=0;if(w.transparent!==void 0&&w.transparent!==null&&(j=!0,B=w.transparent,B<0||B>=_))throw new Error("Transparent color index.");if((D!==0||j||A!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=D<<2|(j===!0?1:0),e[i++]=A&255,e[i++]=A>>8&255,e[i++]=B,e[i++]=0),e[i++]=44,e[i++]=x&255,e[i++]=x>>8&255,e[i++]=y&255,e[i++]=y>>8&255,e[i++]=k&255,e[i++]=k>>8&255,e[i++]=v&255,e[i++]=v>>8&255,e[i++]=C===!0?128|L-1:0,C===!0)for(var H=0,F=b.length;H<F;++H){var z=b[H];e[i++]=z>>16&255,e[i++]=z>>8&255,e[i++]=z&255}return i=Zl(e,i,L<2?2:L,M),i},this.end=function(){return g===!1&&(e[i++]=59,g=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(x){e=x},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(x){i=x}}function Zl(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,o=s-1,a=s+1,f=a+1,c=r+1,u=0,l=0;function d(w){for(;u>=w;)e[t++]=l&255,l>>=8,u-=8,t===i+256&&(e[i]=255,i=t++)}function p(w){l|=w<<u,u+=c,d(8)}var h=n[0]&o,g={};p(s);for(var x=1,y=n.length;x<y;++x){var k=n[x]&o,v=h<<8|k,M=g[v];if(M===void 0){for(l|=h<<u,u+=c;u>=8;)e[t++]=l&255,l>>=8,u-=8,t===i+256&&(e[i]=255,i=t++);f===4096?(p(s),f=a+1,c=r+1,g={}):(f>=1<<c&&++c,g[v]=f++),h=k}else h=M}return p(h),p(a),d(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function Ql(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,o=i&7,a=1<<o+1,f=e[t++];e[t++];var c=null,u=null;s&&(c=t,u=a,t+=a*3);var l=!0,d=[],p=0,h=null,g=0,x=null;for(this.width=r,this.height=n;l&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,x=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var y=e[t++];if(!(y>=0))throw Error("Invalid block size");if(y===0)break;t+=y}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var k=e[t++];p=e[t++]|e[t++]<<8,h=e[t++],(k&1)===0&&(h=null),g=k>>2&7,t++;break;case 254:for(;;){var y=e[t++];if(!(y>=0))throw Error("Invalid block size");if(y===0)break;t+=y}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var v=e[t++]|e[t++]<<8,M=e[t++]|e[t++]<<8,w=e[t++]|e[t++]<<8,C=e[t++]|e[t++]<<8,b=e[t++],_=b>>7,L=b>>6&1,A=b&7,D=1<<A+1,j=c,B=u,H=!1;if(_){var H=!0;j=t,B=D,t+=D*3}var F=t;for(t++;;){var y=e[t++];if(!(y>=0))throw Error("Invalid block size");if(y===0)break;t+=y}d.push({x:v,y:M,width:w,height:C,has_local_palette:H,palette_offset:j,palette_size:B,data_offset:F,data_length:t-F,transparent_index:h,interlaced:!!L,delay:p,disposal:g});break;case 59:l=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return d.length},this.loopCount=function(){return x},this.frameInfo=function(z){if(z<0||z>=d.length)throw new Error("Frame index out of range.");return d[z]},this.decodeAndBlitFrameBGRA=function(z,N){var G=this.frameInfo(z),W=G.width*G.height,ie=new Uint8Array(W);js(e,G.data_offset,ie,W);var I=G.palette_offset,E=G.transparent_index;E===null&&(E=256);var S=G.width,m=r-S,P=S,O=(G.y*r+G.x)*4,Y=((G.y+G.height)*r+G.x)*4,R=O,K=m*4;G.interlaced===!0&&(K+=r*4*7);for(var q=8,$=0,U=ie.length;$<U;++$){var ee=ie[$];if(P===0&&(R+=K,P=S,R>=Y&&(K=m*4+r*4*(q-1),R=O+(S+m)*(q<<1),q>>=1)),ee===E)R+=4;else{var X=e[I+ee*3],Z=e[I+ee*3+1],ce=e[I+ee*3+2];N[R++]=ce,N[R++]=Z,N[R++]=X,N[R++]=255}--P}},this.decodeAndBlitFrameRGBA=function(z,N){var G=this.frameInfo(z),W=G.width*G.height,ie=new Uint8Array(W);js(e,G.data_offset,ie,W);var I=G.palette_offset,E=G.transparent_index;E===null&&(E=256);var S=G.width,m=r-S,P=S,O=(G.y*r+G.x)*4,Y=((G.y+G.height)*r+G.x)*4,R=O,K=m*4;G.interlaced===!0&&(K+=r*4*7);for(var q=8,$=0,U=ie.length;$<U;++$){var ee=ie[$];if(P===0&&(R+=K,P=S,R>=Y&&(K=m*4+r*4*(q-1),R=O+(S+m)*(q<<1),q>>=1)),ee===E)R+=4;else{var X=e[I+ee*3],Z=e[I+ee*3+1],ce=e[I+ee*3+2];N[R++]=X,N[R++]=Z,N[R++]=ce,N[R++]=255}--P}}}function js(e,t,r,n){for(var i=e[t++],s=1<<i,o=s+1,a=o+1,f=i+1,c=(1<<f)-1,u=0,l=0,d=0,p=e[t++],h=new Int32Array(4096),g=null;;){for(;u<16&&p!==0;)l|=e[t++]<<u,u+=8,p===1?p=e[t++]:--p;if(u<f)break;var x=l&c;if(l>>=f,u-=f,x===s){a=o+1,f=i+1,c=(1<<f)-1,g=null;continue}else if(x===o)break;for(var y=x<a?x:g,k=0,v=y;v>s;)v=h[v]>>8,++k;var M=v,w=d+k+(y!==x?1:0);if(w>n){console.log("Warning, gif stream longer than expected.");return}r[d++]=M,d+=k;var C=d;for(y!==x&&(r[d++]=M),v=y;k--;)v=h[v],r[--C]=v&255,v>>=8;g!==null&&a<4096&&(h[a++]=g<<8|M,a>=c+1&&f<12&&(++f,c=c<<1|1)),g=x}return d!==n&&console.log("Warning, gif stream shorter than expected."),r}try{On.GifWriter=Xl,On.GifReader=Ql}catch{}});import re from"node:fs";import Wn from"node:os";import oe from"node:path";import{fileURLToPath as Uc}from"node:url";var hr=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],ur=new Map;for(let e of hr){ur.set(e.key.toLowerCase(),e.key),ur.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)ur.set(t.toLowerCase(),e.key)}function dr(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function ze(e){let t=dr(e);if(t!=="auto")return t;let r=dr(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function pr(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return t?ur.get(t.toLowerCase())||t.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}function ui(e="en"){return hr.map(t=>e==="zh"?t.zh:t.en)}function zr(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var Qo=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function di(e){let t=String(e||"").trim();return Qo.find(r=>r.envName===t)||null}import Hr from"node:fs";import ea from"node:path";function ht(e){let t=ea.resolve(String(e||""));try{return typeof Hr.realpathSync.native=="function"?Hr.realpathSync.native(t):Hr.realpathSync(t)}catch{return t}}function Yr(e,t){let r=ht(e),n=ht(t);return process.platform==="win32"?r.toLowerCase()===n.toLowerCase():r===n}function hi(e,t="./dist/hook.mjs",r=process.platform){let n=String(e||"node").trim()||"node",i=String(t||"").trim();if(/[\r\n\0]/.test(n)||/[\r\n\0]/.test(i))throw new Error("Shell command must not contain control characters (CR, LF, or NUL)");if(r==="win32"){if(/^[A-Za-z0-9_.:\\/-]+$/.test(n))return i?`${n} ${i}`:n;if(n.includes('"'))throw new Error("Windows Node executable path must not contain double quotes");let o=`"${n.replace(/%/g,'"^%"')}"`,f=/[&<>()@^|%;,=]/.test(n)||!n.includes(" ")||i.includes('"')?`@${o}`:o;return i?`${f} ${i}`:f}let s=/^[A-Za-z0-9_./:@+-]+$/.test(n)?n:`'${n.replace(/'/g,"'\\''")}'`;return i?`${s} ${i}`:s}var qr="1.2.1";import mr from"node:crypto";import fe from"node:fs";import da from"node:os";import xe from"node:path";import{pathToFileURL as ha}from"node:url";import ta from"node:crypto";import je from"node:fs";import pi from"node:path";function gi(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function ra(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Ie(e,t,{maxRetries:r=10,retryBaseMs:n=35}={}){je.mkdirSync(pi.dirname(e),{recursive:!0});let i=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;je.writeFileSync(i,t);let s=Math.max(1,Number(r)||1),o=Math.max(5,Number(n)||35),a=null;for(let f=0;f<s;f++)try{je.renameSync(i,e),a=null;break}catch(c){if(a=c,c&&(c.code==="EPERM"||c.code==="EBUSY"||c.code==="EACCES")){gi(o*(f+1));continue}break}if(a){try{je.unlinkSync(i)}catch{}throw a}}function Ne(e,t,{timeoutMs:r=8e3,retryMs:n=25}={}){je.mkdirSync(pi.dirname(e),{recursive:!0});let i=`${process.pid}-${Date.now()}-${ta.randomBytes(4).toString("hex")}`,s=Math.max(5,Number(n)||25),o=null,a=Date.now()+r;for(;o===null;)try{o=je.openSync(e,"wx"),je.writeSync(o,`${process.pid}
${Date.now()}
${i}
`)}catch(f){if(f?.code!=="EEXIST")throw f;try{let c=je.statSync(e),u=Date.now()-c.mtimeMs,l=0;try{l=Number.parseInt(je.readFileSync(e,"utf8").split(/\r?\n/,1)[0],10)}catch{}let d=Number.isInteger(l)&&l>0,p=d&&ra(l),h=d&&!p&&u>250,g=!d&&u>15e3;if(h||g||!p&&u>12e4){je.unlinkSync(e);continue}}catch{}if(Date.now()>a){let c=new Error("Library lock timed out; please retry");throw c.code="ELOCKTIMEOUT",c}gi(s)}try{return t()}finally{try{je.closeSync(o)}catch{}try{je.readFileSync(e,"utf8").includes(i)&&je.unlinkSync(e)}catch{}}}import Kr from"node:fs";import mi from"node:path";var yi=1,na="usage-state.json",ia=".usage.lock";var xi=24;var cf=7200*1e3,ff=10080*60*1e3,vi=Object.freeze(["boost","normal","dampen","manual_only"]),sa=Object.freeze(["relaxed","balanced","strict"]),uf=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),df=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),hf=Object.freeze({relaxed:10,balanced:8,strict:4});function it(e){let t=String(e||"").trim().toLowerCase();return vi.includes(t)?t:"normal"}function kt(e){return vi.includes(String(e||"").trim().toLowerCase())}function bi(e){let t=String(e||"").trim().toLowerCase();return sa.includes(t)?t:"balanced"}function et(){return{schemaVersion:yi,globalTau:0,totalExp:0,items:{},sessions:{}}}var oa=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function He(e,t=1/0){let r=Number(e);return!Number.isFinite(r)||r<=0?0:Math.min(t,r)}function aa(e,t=0){let r=He(t);if(!e||typeof e!="object"||Array.isArray(e))return{fSent:0,fExp:0,fEcho:0,lastTau:r,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let n=Number(e.lastTau),i=Number(e.lastSentTau);return{fSent:He(e.fSent,4.5),fExp:He(e.fExp,3),fEcho:He(e.fEcho,2),lastTau:e.lastTau===void 0?r:Number.isFinite(n)&&n>=0?n:r,lastTs:He(e.lastTs),lastSentTau:Number.isFinite(i)&&i>=0?i:-1,lastSentTs:He(e.lastSentTs),expTotal:He(e.expTotal),userSent:He(e.userSent),aiSentTotal:He(e.aiSentTotal),muteUntilMs:He(e.muteUntilMs)}}function Wr(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=0}function la(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=-1}function ca(e){if(!e||typeof e!="object"||Array.isArray(e))return et();let t=He(e.globalTau),r=He(e.totalExp),n={};if(e.items&&typeof e.items=="object"&&!Array.isArray(e.items))for(let[s,o]of Object.entries(e.items))o&&typeof o=="object"&&!Array.isArray(o)&&(n[s]=aa(o,t));let i=e.sessions&&typeof e.sessions=="object"&&!Array.isArray(e.sessions)?{...e.sessions}:{};return{schemaVersion:yi,globalTau:t,totalExp:r,items:n,sessions:i}}function wi(e){return mi.join(e,na)}function fa(e){return mi.join(e,ia)}function Vr(e){let t=wi(e);if(!Kr.existsSync(t))return{exists:!1,corrupted:!1,state:et()};try{let r=JSON.parse(Kr.readFileSync(t,"utf8"));if(!r||typeof r!="object"||Array.isArray(r))return{exists:!0,corrupted:!0,state:et()};if(r.items!==void 0&&(typeof r.items!="object"||r.items===null||Array.isArray(r.items))||r.sessions!==void 0&&(typeof r.sessions!="object"||r.sessions===null||Array.isArray(r.sessions))||!Wr(r.globalTau)||!Wr(r.totalExp))return{exists:!0,corrupted:!0,state:et()};if(r.items)for(let n of Object.values(r.items)){if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,state:et()};for(let i of oa)if(!Wr(n[i]))return{exists:!0,corrupted:!0,state:et()};if(!la(n.lastSentTau))return{exists:!0,corrupted:!0,state:et()}}return{exists:!0,corrupted:!1,state:ca(r)}}catch{return{exists:!0,corrupted:!0,state:et()}}}function ua(e,t=xi){if(!e||typeof e!="object")return;let r=Object.keys(e);if(r.length<=t)return;r.sort((i,s)=>(Number(e[i]?.ts)||0)-(Number(e[s]?.ts)||0));let n=r.length-t;for(let i=0;i<n;i++)delete e[r[i]]}function gr(e,t,{timeoutMs:r=400}={}){let n=wi(e);if(!Kr.existsSync(n))return{pruned:0,sessionPruned:0,resetCorrupted:!1};let i=t===null,s=i?null:t instanceof Set?t:new Set(t||[]),o=fa(e);try{return Ne(o,()=>{let a=Vr(e);if(a.corrupted)return Ie(n,JSON.stringify(et())),{pruned:0,sessionPruned:0,resetCorrupted:!0};if(i)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let f=a.state,c=0;for(let d of Object.keys(f.items||{}))s.has(d)||(delete f.items[d],c++);let u=!1,l=0;for(let d of Object.values(f.sessions||{}))if(!(!d||typeof d!="object")){for(let p of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(d[p])){let h=d[p].filter(g=>s.has(g));h.length!==d[p].length&&(l+=d[p].length-h.length,d[p]=h,u=!0)}}return(c>0||u)&&(ua(f.sessions,xi),Ie(n,JSON.stringify(f))),{pruned:c,sessionPruned:l,resetCorrupted:!1}},{timeoutMs:r,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var Si=1,mt=8*1024*1024,_t=64*1024*1024,$t=512,pa=80;var Jr=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1,aiCooldownLevel:"balanced"}),ga={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},ma=Buffer.from([137,80,78,71,13,10,26,10]);function pt(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function ki(e){return e.endsWith(".tmp")||e.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(e)}function st(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||xe.join(da.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return xe.resolve(t)}function Xe(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(ma)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function Qr(e){return ga[e]||"application/octet-stream"}function Et(e){let t=pt(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?t.slice(0,32).trim():t}function Xr(e){return String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}var ya=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function gt(e,{stripPlaceholders:t=!1}={}){let r=String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,pa);return t&&ya.test(r)?"":r}function en(e){let t=String(e||"").trim().toLowerCase();return t==="high"||t==="edgy"||t==="safe"?t:"safe"}function xa(e){let t=en(e);return t==="high"?"manual_only":t==="edgy"?"dampen":"normal"}function yr(e){return mr.createHash("sha256").update(e).digest("hex")}function Zr(e,t){let r=Et(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=r.slice(0,Math.max(1,32-i.length))+i;if(!e(s.toLowerCase()))return s}return`stk_${mr.randomBytes(4).toString("hex")}`}var yt=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=st(t),this.indexPath=xe.join(this.dataDir,"library.json"),this.fingerprintsPath=xe.join(this.dataDir,"fingerprints.json"),this.mediaDir=xe.join(this.dataDir,"media"),this.batchesDir=xe.join(this.dataDir,"batches"),this.exportsDir=xe.join(this.dataDir,"exports"),this.lockPath=xe.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){fe.mkdirSync(this.mediaDir,{recursive:!0}),fe.mkdirSync(this.batchesDir,{recursive:!0}),fe.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:Si,updatedAt:new Date().toISOString(),prefs:{...Jr},stickers:[]}}getPrefs(){return{...Jr,...this.readIndex().prefs||{}}}savePrefs(t={}){return Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n={...Jr,...r.prefs||{},...t};return t.lang!==void 0&&(n.lang=dr(t.lang)),t.autoTagGuided!==void 0&&(n.autoTagGuided=!!t.autoTagGuided),t.aiCooldownLevel!==void 0&&(n.aiCooldownLevel=bi(t.aiCooldownLevel)),r.prefs=n,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,o=new Map,a={},f=0,c=0,u=0,l=0;for(let d of t.stickers)i.set(d.id,d),s.set(d.name,d),d.hash&&!o.has(d.hash)&&o.set(d.hash,d),a[d.category]=(a[d.category]||0)+1,d.animated&&f++,d.annotated&&c++,d.pendingTag&&u++,d.pinned&&l++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:o,stats:{total:t.stickers.length,animated:f,annotated:c,pendingTag:u,pinned:l,categories:a}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=fe.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(fe.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=Si,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);try{Ie(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=fe.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!fe.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(fe.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[o,a]of Object.entries(i))o.startsWith("_")||(s[o]=a);r[n]=s}Ie(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=xe.resolve(this.mediaDir,this._safeMediaFilename(t)),n=xe.relative(this.mediaDir,r);if(!n||n.startsWith("..")||xe.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return ha(this.mediaPathFor(t)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll(){return this._loadCache().doc.stickers}getById(t){return this._loadCache().byId.get(t)||null}getByName(t){return this._loadCache().byName.get(pt(t))||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!fe.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return fe.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(f=>`${f.hash}.${f.ext}`)),s=new Set(t.map(f=>f.hash)),o=n||this.readFingerprints(),a=!1;for(let f of r){let c="";try{c=this._safeMediaFilename(f)}catch{continue}if(!i.has(c)){this._evictMediaLru(c);try{fe.unlinkSync(this.mediaPathFor(f))}catch{}}f.hash&&!s.has(f.hash)&&o[f.hash]&&(delete o[f.hash],a=!0)}if(!n&&a)try{this.writeFingerprints(o)}catch{}return a}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${Qr(t.ext)};base64,${i.toString("base64")}`,o=s.length,a=32*1024*1024;if(o<4*1024*1024){for(;(this._mediaLruBytes+o>a||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=o}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,lore:t.lore||"",ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,aiPolicy:it(t.aiPolicy),useCount:Number(t.useCount||0),token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return Zr(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let p of r.stickers)n.set(p.name.toLowerCase(),p),i.add(p.id),p.hash&&!s.has(p.hash)&&s.set(p.hash,p);let o=this.readFingerprints(),a=!1,f=[],c=[],u=[],l=new Date().toISOString();for(let p of t)try{let{name:h,category:g="\u65E5\u5E38\u53CD\u5E94",keywords:x="",lore:y="",aiPolicy:k,buffer:v,meta:M={},annotated:w=!1,pendingTag:C=!1,dedupeByHash:b=!0,autoRename:_=!0}=p;if(!Buffer.isBuffer(v)||v.length===0)throw new Error("Image buffer is empty");if(v.length>mt)throw new Error(`Sticker exceeds maximum size of ${Math.round(mt/1024/1024)} MiB`);let L=M.ext||Xe(v);if(!L)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let A=p.hash||yr(v);if(b&&s.has(A)){c.push(s.get(A));continue}let D=Et(h||(_?`sticker_${A.slice(0,6)}`:"")),j=n.get(D.toLowerCase());if(j){if(!_){if(j.hash===A){c.push(j);continue}throw new Error(`Sticker name "${D}" already exists`)}D=Zr(G=>n.has(G),D)}let B=xe.join(this.mediaDir,`${A}.${L}`);fe.existsSync(B)||Ie(B,v);let H=`stk_${A.slice(0,12)}`;i.has(H)&&(H=`stk_${A.slice(0,8)}_${mr.randomBytes(2).toString("hex")}`);let F=gt(y),z=k!==void 0&&kt(k)?it(k):"normal",N={id:H,name:D,category:pr(g||"\u65E5\u5E38\u53CD\u5E94"),keywords:Xr(x),...F?{lore:F}:{},...z!=="normal"?{aiPolicy:z}:{},hash:A,dhash:M.dhash||null,ext:L,animated:!!(M.animated??L==="gif"),width:Number(M.width||0),height:Number(M.height||0),bytes:v.length,annotated:!!w,pendingTag:!!C,pinned:!1,useCount:0,createdAt:l,updatedAt:l};r.stickers.push(N),n.set(D.toLowerCase(),N),i.add(H),s.set(A,N),f.push(N),M.fingerprint&&(o[A]=M.fingerprint,a=!0)}catch(h){u.push(h.message)}let d=[];if(f.length>0){let p=new Set(f.map(g=>g.id)),h=[];for(let g of r.stickers)g.isStarter&&!g.pinned&&!g.annotated&&!p.has(g.id)?d.push(g):h.push(g);d.length>0&&(r.stickers=h),this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,d,o)&&(a=!0)}return a&&this.writeFingerprints(o),{added:f,duplicates:c,errors:u,removedStarter:d.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,lore:s,annotated:o,pendingTag:a,aiPolicy:f}={}){return Ne(this.lockPath,()=>{let c=this.readIndex({fresh:!0}),u=pt(t),l=this._findByKey(c.stickers,u);if(!l)throw new Error(`Sticker not found: "${u}"`);let d=l.name;if(f!==void 0&&!kt(f))throw new Error(`Invalid aiPolicy: "${f}"`);let p=l.name;if(r!==void 0&&String(r).trim()&&(p=Et(r),p.toLowerCase()!==l.name.toLowerCase()&&c.stickers.some(y=>y.id!==l.id&&y.name.toLowerCase()===p.toLowerCase())))throw new Error(`Sticker name "${p}" already exists`);let h=r!==void 0||n!==void 0||i!==void 0||s!==void 0,g=i!==void 0?Xr(i):l.keywords;if(l.name=p,l.category=n!==void 0?pr(n):l.category,l.keywords=g,s!==void 0){let y=gt(s);y?l.lore=y:delete l.lore}if(f!==void 0){let y=it(f);y==="normal"?delete l.aiPolicy:l.aiPolicy=y}let x=o!==void 0?!!o:h?!0:void 0;return x!==void 0&&(l.annotated=x),a!==void 0?l.pendingTag=!!a:h&&(g.length>0||x===!0)&&(l.pendingTag=!1),l.updatedAt=new Date().toISOString(),this._writeIndex(c),{oldName:d,sticker:l}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:Ne(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=0,a=[],f={manual_only:[],dampen:[]};for(let c of t){let u=pt(c?.id||c?.name),l=this._findByKey(s.stickers,u);if(!l){a.push(`Sticker not found: ${u}`);continue}if(!(n&&(!l.pendingTag||l.annotated||i&&Object.prototype.hasOwnProperty.call(i,l.id)&&(l.updatedAt||"")!==i[l.id])))try{let d=c.name&&String(c.name).trim()?Et(c.name):"",p=c.keywords!==void 0?Xr(c.keywords):void 0;if(n&&(!d||!p)){a.push(`${u}: missing required name or keywords`);continue}if(d&&(l.name=this._allocateUniqueName(s.stickers,d,l.id)),c.category&&String(c.category).trim()&&(l.category=pr(c.category)),p!==void 0&&(l.keywords=p),c.lore!==void 0){let h=gt(c.lore,{stripPlaceholders:!r});h?l.lore=h:delete l.lore}if(!l.aiPolicy&&(!l.annotated||r)){let h=c.aiPolicy??c.ai_policy,g="normal";h!==void 0&&kt(h)?g=it(h):c.risk!==void 0&&(g=xa(c.risk)),g==="manual_only"||g==="dampen"?(l.aiPolicy=g,f[g].push({id:l.id,name:l.name,lore:l.lore||""})):g==="boost"&&r&&(l.aiPolicy="boost")}l.pendingTag=!1,r&&(l.annotated=!0),l.updatedAt=new Date().toISOString(),o++}catch(d){a.push(`${u}: ${d.message}`)}}return o>0&&this._writeIndex(s),{updated:o,errors:a,safetyProtected:f}})}togglePin(t){return Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=pt(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=new Date().toISOString(),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=pt(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return Ne(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,o]of t){let a=r.stickers.find(f=>f.id===s);a&&(a.useCount=(a.useCount||0)+o,a.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t){return Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=pt(t),i=this._findByKey(r.stickers,n),s=i?r.stickers.indexOf(i):-1;if(s===-1)throw new Error(`Sticker not found: "${n}"`);let[o]=r.stickers.splice(s,1);return this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,[o]),gr(this.dataDir,new Set(r.stickers.map(a=>a.id))),o})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:Ne(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=[],a=[];for(let f of s.stickers)n||i.has(f.id)?o.push(f):a.push(f);return o.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=a,this._writeIndex(s),this._cleanupOrphanMedia(a,o),gr(this.dataDir,new Set(a.map(f=>f.id))),{deletedCount:o.length,deletedIds:o.map(f=>f.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1}={}){let r=process.platform==="win32"||process.platform==="darwin",n=o=>r?String(o||"").toLowerCase():String(o||""),i=()=>{let o=fe.existsSync(this.indexPath),a=fe.existsSync(this.mediaDir),f=fe.existsSync(this.fingerprintsPath),c=fe.existsSync(this.batchesDir),u=Vr(this.dataDir),l=u.exists;if(!o&&!a&&!f&&!c&&!l)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let d=[],p=new Map;if(a)for(let S of fe.readdirSync(this.mediaDir)){if(ki(S))continue;let m=xe.join(this.mediaDir,S);try{if(fe.statSync(m).isFile()){d.push(S);let P=S.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(P){let O=P[1].toLowerCase();p.has(O)||p.set(O,[]),p.get(O).push(S)}}}catch{}}let h=!1,g=null;if(o)try{g=this.readIndex({fresh:!0})}catch{h=!0}let x=!o&&d.length>0,y=g&&Array.isArray(g.stickers)?g.stickers:[],k=[],v=[],M=[],w=[],C=[],b=[],_=new Set,L=new Set;if(!h&&!x)for(let S of y){let m="",P=!1;try{m=this._safeMediaFilename(S),P=fe.existsSync(xe.join(this.mediaDir,m))}catch{P=!1}let O=null,Y=null;if(!P&&typeof S?.hash=="string"&&/^[a-f0-9]{64}$/i.test(S.hash)){let U=p.get(S.hash.toLowerCase())||[];for(let ee of U)try{let X=Xe(fe.readFileSync(xe.join(this.mediaDir,ee))),Z=xe.extname(ee).slice(1).toLowerCase();if(X&&X===Z){O=Z,Y=ee,P=!0,v.push({id:S.id||"",name:S.name||"",hash:S.hash,oldExt:S.ext||"",actualExt:Z});break}}catch{}}if(!P){k.push({id:S.id||"",name:S.name||"",hash:S.hash||"",ext:S.ext||""});continue}b.push(O?{...S,hash:S.hash.toLowerCase(),ext:O,_repairedExt:!0,_actualFile:Y,_origRecord:S}:S);let R=String(S.id||"").trim();!R||_.has(R)?w.push({id:R,name:S.name||""}):_.add(R);let K=String(S.name||""),q="",$=!1;try{q=Et(K),$=!!K&&q===K}catch{q="",$=!1}if($||C.push({id:R,name:K}),q){let U=q.toLowerCase();L.has(U)?M.push({id:R,name:K}):L.add(U)}}let A=new Set,D=new Set;for(let S of b){try{A.add(n(this._safeMediaFilename(S)))}catch{}S._actualFile&&A.add(n(S._actualFile)),S.hash&&D.add(String(S.hash).toLowerCase())}let j=h||x?[]:d.filter(S=>!A.has(n(S))),B=!1,H={};if(f)try{let S=JSON.parse(fe.readFileSync(this.fingerprintsPath,"utf8"));S&&typeof S=="object"&&!Array.isArray(S)?H=S:B=!0}catch{B=!0}let F=h||x||B?[]:Object.keys(H).filter(S=>!D.has(S)),z=h||x||B?[]:Object.entries(H).filter(([S,m])=>D.has(S)&&m&&typeof m=="object"&&Object.keys(m).some(P=>P.startsWith("_"))).map(([S])=>S),N=[];if(c)for(let S of fe.readdirSync(this.batchesDir)){let m=xe.join(this.batchesDir,S);try{fe.statSync(m).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(png|jpg|webp)$/i.test(S)||S.endsWith(".tmp"))&&N.push(S)}catch{}}let G=l&&u.corrupted,W=new Set(b.map(S=>S.id)),ie=h||x||!l||G?[]:Object.keys(u.state.items||{}).filter(S=>!W.has(S)),I={corruptedIndex:h,missingIndexWithMedia:x,corruptedFingerprints:B,corruptedUsageState:G,missingMedia:k,extMismatches:v,orphanMedia:j,staleFingerprints:F,bloatedFingerprints:z,staleUsageItems:ie,duplicateNames:M,duplicateIds:w,invalidNames:C,staleBatches:N},E=(h?1:0)+(x?1:0)+(B?1:0)+(G?1:0)+k.length+v.length+j.length+F.length+z.length+ie.length+M.length+w.length+C.length+N.length;return{empty:!1,doc:g,hasIndex:o,corruptedIndex:h,missingIndexWithMedia:x,corruptedFingerprints:B,corruptedUsageState:G,stickers:y,keptStickers:b,fps:H,issues:I,issueCount:E}},s=()=>{let o=i(),a={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(o.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:o.issues,repairedCounts:a,backupPath:null};let f=null,c=null,u=!1;if(t&&o.issueCount>0){let{doc:d,hasIndex:p,corruptedIndex:h,missingIndexWithMedia:g,corruptedFingerprints:x,keptStickers:y,fps:k,issues:v}=o;if(!h&&!g){if((v.missingMedia.length>0||v.extMismatches.length>0||v.duplicateIds.length>0||v.invalidNames.length>0||v.duplicateNames.length>0)&&d){if(p){let _=new Date().toISOString().replace(/[:.]/g,"-");f=xe.join(this.dataDir,`library.json.bak.${_}`),Ie(f,fe.readFileSync(this.indexPath))}let w=new Set,C=new Set,b=[];for(let _ of y){let L={..._},A=L._actualFile||null,D=L._origRecord||null,j=!!L._repairedExt;if(delete L._repairedExt,delete L._actualFile,delete L._origRecord,A){let z=`${L.hash}.${L.ext}`;if(A!==z){let N=xe.join(this.mediaDir,A),G=xe.join(this.mediaDir,z);if(!fe.existsSync(G))try{fe.renameSync(N,G),this._evictMediaLru(A)}catch{let W=D?{...D}:{...L};W.id&&w.add(String(W.id).trim()),W.name&&C.add(String(W.name).toLowerCase()),b.push(W);continue}}}let B=String(L.id||"").trim();(!B||w.has(B))&&(L.id=`stk_${mr.randomBytes(6).toString("hex")}`,j=!0),w.add(L.id);let H="";try{H=Et(L.name||"")}catch{H=`sticker_${L.id.slice(-6)}`}let F=Zr(z=>C.has(z),H);C.add(F.toLowerCase()),F!==L.name&&(L.name=F,j=!0),j&&(L.updatedAt=new Date().toISOString(),a.fixedMetadata++),b.push(L)}a.removedBrokenEntries=v.missingMedia.length,d.stickers=b,this._writeIndex(d),u=!0}if(v.orphanMedia.length>0){let w=new Date().toISOString().replace(/[:.]/g,"-");c=xe.join(this.dataDir,`orphan_media.bak.${w}`),fe.mkdirSync(c,{recursive:!0});for(let C of v.orphanMedia){let b=xe.join(this.mediaDir,C),_=xe.join(c,C);try{try{fe.renameSync(b,_)}catch{fe.copyFileSync(b,_),fe.unlinkSync(b)}this._evictMediaLru(C),a.removedOrphanMedia++,u=!0}catch{}}}if(x){let w=new Date().toISOString().replace(/[:.]/g,"-");try{Ie(xe.join(this.dataDir,`fingerprints.json.bak.${w}`),fe.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),a.resetCorruptedFingerprints=1,u=!0}else if(v.staleFingerprints.length>0||v.bloatedFingerprints.length>0){for(let w of v.staleFingerprints)delete k[w];this.writeFingerprints(k),a.prunedFingerprints=v.staleFingerprints.length,a.compactedFingerprints=v.bloatedFingerprints.length,u=!0}}if(v.corruptedUsageState||!h&&!g&&v.staleUsageItems.length>0){let M=h||g?null:new Set((d?d.stickers:y).map(C=>C.id)),w=gr(this.dataDir,M);w.resetCorrupted&&(a.resetCorruptedUsageState=1,u=!0),w.pruned>0&&(a.prunedUsageItems=w.pruned,u=!0)}for(let M of v.staleBatches)try{fe.unlinkSync(xe.join(this.batchesDir,M)),a.cleanedBatches++,u=!0}catch{}}let l=t&&u?i():o;return{healthy:l.issueCount===0,hadIssues:o.issueCount>0,repaired:u,dataDir:this.dataDir,totalStickers:l.stickers.length,issueCount:l.issueCount,issues:l.issues,repairedCounts:a,backupPath:f,orphanBackupDir:c}};return t?(this._ensureDirs(),Ne(this.lockPath,s)):s()}_hasExistingMediaFiles(){if(!fe.existsSync(this.mediaDir))return!1;try{for(let t of fe.readdirSync(this.mediaDir))if(!ki(t))try{if(fe.statSync(xe.join(this.mediaDir,t)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(t,{lang:r}={}){if(!t||fe.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let n=ze(r),i=xe.join(t,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),s=xe.join(t,"assets","starter","welcome_sticker.png"),o=fe.existsSync(i)?i:s;return fe.existsSync(o)?Ne(this.lockPath,()=>{if(fe.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let a=fe.readFileSync(o),f=Xe(a);if(!f)return!1;let c=yr(a),u=xe.join(this.mediaDir,`${c}.${f}`);fe.existsSync(u)||Ie(u,a);let l=new Date().toISOString(),d=this._emptyIndex();return d.seededStarter=!0,d.stickers.push({id:`stk_${c.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:c,dhash:null,ext:f,animated:!1,width:256,height:256,bytes:a.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:l,updatedAt:l}),this._writeIndex(d),!0}):!1}};import lc from"node:crypto";import Kt from"node:fs";import Ke from"node:path";import{createRequire as va}from"module";var ba=va("/"),Ct,wa,Sa;try{Ct=ba("worker_threads"),wa=Ct.Worker,Sa=Ct.isMarkedAsUntransferable}catch{}var be=Uint8Array,Ge=Uint16Array,dn=Int32Array,br=new be([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),wr=new be([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),on=new be([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Mi=function(e,t){for(var r=new Ge(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new dn(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},Ct=Mi(br,2),Ii=Ct.b,an=Ct.r;Ii[28]=258,an[258]=28;var Li=Mi(wr,0),ka=Li.b,Ei=Li.r,ln=new Ge(32768);for(ye=0;ye<32768;++ye)tt=(ye&43690)>>1|(ye&21845)<<1,tt=(tt&52428)>>2|(tt&13107)<<2,tt=(tt&61680)>>4|(tt&3855)<<4,ln[ye]=((tt&65280)>>8|(tt&255)<<8)>>1;var tt,ye,Ze=(function(e,t,r){for(var n=e.length,i=0,s=new Ge(t);i<n;++i)e[i]&&++s[e[i]-1];var o=new Ge(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(r){a=new Ge(1<<t);var f=15-t;for(i=0;i<n;++i)if(e[i])for(var c=i<<4|e[i],u=t-e[i],l=o[e[i]-1]++<<u,d=l|(1<<u)-1;l<=d;++l)a[ln[l]>>f]=c}else for(a=new Ge(n),i=0;i<n;++i)e[i]&&(a[i]=ln[o[e[i]-1]++]>>15-e[i]);return a}),at=new be(288);for(ye=0;ye<144;++ye)at[ye]=8;var ye;for(ye=144;ye<256;++ye)at[ye]=9;var ye;for(ye=256;ye<280;++ye)at[ye]=7;var ye;for(ye=280;ye<288;++ye)at[ye]=8;var ye,qt=new be(32);for(ye=0;ye<32;++ye)qt[ye]=5;var ye,Ea=Ze(at,9,0),_a=Ze(at,9,1),Aa=Ze(qt,5,0),Ca=Ze(qt,5,1),tn=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},qe=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},rn=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},hn=function(e){return(e+7)/8|0},Tt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new be(e.subarray(t,r))};var Ta=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ae=function(e,t,r){var n=new Error(t||Ta[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ae),!r)throw n;return n},Ma=function(e,t,r,n){var i=e.length,s=n?n.length:0,o=i*8,a=!r,f=t.i,c=a||f!=2,u=t.f||0,l=t.p||0,d=t.b||0,p=t.l,h=t.d,g=t.m,x=t.n;if(!i||u&&!p)return a?new be(0):r.subarray(0,t.b||0);a&&(r=new be(i*3));var y=function($){var U=r.length;if($>U){var ee=new be(Math.max(U*2,$));ee.set(r),r=ee}};do{if(!p){u=qe(e,l,1);var k=qe(e,l+1,3);if(l+=3,k)if(k==1)p=_a,h=Ca,g=9,x=5;else if(k==2){var C=qe(e,l,31)+257,b=qe(e,l+10,15)+4,_=C+qe(e,l+5,31)+1;l+=14;for(var L=new be(_),A=new be(19),D=0;D<b;++D)A[on[D]]=qe(e,l+D*3,7);l+=b*3;for(var j=tn(A),B=(1<<j)-1,H=Ze(A,j,1),D=0;D<_;){var F=H[qe(e,l,B)];l+=F&15;var v=F>>4;if(v<16)L[D++]=v;else{var z=0,N=0;for(v==16?(N=3+qe(e,l,3),l+=2,z=L[D-1]):v==17?(N=3+qe(e,l,7),l+=3):v==18&&(N=11+qe(e,l,127),l+=7);N--;)L[D++]=z}}var G=L.subarray(0,C),W=L.subarray(C);g=tn(G),x=tn(W),p=Ze(G,g,1),h=Ze(W,x,1)}else Ae(1);else{var v=hn(l)+4,M=e[v-4]|e[v-3]<<8,w=v+M;if(w>i){f&&Ae(0);break}c&&y(d+M),r.set(e.subarray(v,Math.min(w,v+r.length-d)),d),t.b=d+=M,t.p=l=w*8,t.f=u;continue}if(l>o){f&&Ae(0);break}}c&&y(d+131072);for(var ie=(1<<g)-1,I=(1<<x)-1,E=l;;E=l){var z=p[rn(e,l)&ie],S=z>>4;if(l+=z&15,l>o){f&&Ae(0);break}if(z||Ae(2),S<256)r[d++]=S;else if(S==256){E=l,p=null;break}else{var m=S-254;if(S>264){var D=S-257,P=br[D];m=qe(e,l,(1<<P)-1)+Ii[D],l+=P}var O=h[rn(e,l)&I],Y=O>>4;O||Ae(3),l+=O&15;var W=ka[Y];if(Y>3){var P=wr[Y];W+=rn(e,l)&(1<<P)-1,l+=P}if(l>o){f&&Ae(0);break}c&&y(d+131072);var R=d+m;if(d<W){var K=s-W,q=Math.min(W,R);for(K+d<0&&Ae(3);d<q;++d)r[d]=n[K+d]}for(;d<R;++d)r[d]=r[d-W]}}t.l=p,t.p=E,t.b=d,t.f=u,p&&(u=1,t.m=g,t.d=h,t.n=x)}while(!u&&(c||d<r.length));return d!=r.length&&a?Tt(r,0,d):r.subarray(0,d)},rt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},zt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},nn=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var o=i&&r[0].s,a=new be(o+1);return a[o]=1,{t:a,l:1}}r.sort(function(C,b){return C.f-b.f}),r.push({s:-1,f:25001});var f=r[0],c=r[1],u=0,l=1,d=2;for(r[0]={s:-1,f:f.f+c.f,l:f,r:c};l!=i-1;)f=r[r[u].f<r[d].f?u++:d++],c=r[u!=l&&r[u].f<r[d].f?u++:d++],r[l++]={s:-1,f:f.f+c.f,l:f,r:c};for(var p=s[0].s,n=1;n<i;++n)s[n].s>p&&(p=s[n].s);var h=new Ge(p+1),g=cn(r[l-1],h,0);if(g>t){var n=0,x=0,y=g-t,k=1<<y;for(s.sort(function(b,_){return h[_.s]-h[b.s]||b.f-_.f});n<i;++n){var v=s[n].s;if(h[v]>t)x+=k-(1<<g-h[v]),h[v]=t;else break}for(x>>=y;x>0;){var M=s[n].s;h[M]<t?x-=1<<t-h[M]++-1:++n}for(;n>=0&&x;--n){var w=s[n].s;h[w]==t&&(--h[w],++x)}g=t}return{t:new be(h),l:g}},cn=function(e,t,r){return e.s==-1?Math.max(cn(e.l,t,r+1),cn(e.r,t,r+1)):t[e.s]=r},_i=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new Ge(++t),n=0,i=e[0],s=1,o=function(f){r[n++]=f},a=1;a<=t;++a)if(e[a]==i&&a!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=e[a]}return{c:r.subarray(0,n),n:t}},Ht=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},Pi=function(e,t,r){var n=r.length,i=hn(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},Ai=function(e,t,r,n,i,s,o,a,f,c,u){rt(t,u++,r),++i[256];for(var l=nn(i,15),d=l.t,p=l.l,h=nn(s,15),g=h.t,x=h.l,y=_i(d),k=y.c,v=y.n,M=_i(g),w=M.c,C=M.n,b=new Ge(19),_=0;_<k.length;++_)++b[k[_]&31];for(var _=0;_<w.length;++_)++b[w[_]&31];for(var L=nn(b,7),A=L.t,D=L.l,j=19;j>4&&!A[on[j-1]];--j);var B=c+5<<3,H=Ht(i,at)+Ht(s,qt)+o,F=Ht(i,d)+Ht(s,g)+o+14+3*j+Ht(b,A)+2*b[16]+3*b[17]+7*b[18];if(f>=0&&B<=H&&B<=F)return Pi(t,u,e.subarray(f,f+c));var z,N,G,W;if(rt(t,u,1+(F<H)),u+=2,F<H){z=Ze(d,p,0),N=d,G=Ze(g,x,0),W=g;var ie=Ze(A,D,0);rt(t,u,v-257),rt(t,u+5,C-1),rt(t,u+10,j-4),u+=14;for(var _=0;_<j;++_)rt(t,u+3*_,A[on[_]]);u+=3*j;for(var I=[k,w],E=0;E<2;++E)for(var S=I[E],_=0;_<S.length;++_){var m=S[_]&31;rt(t,u,ie[m]),u+=A[m],m>15&&(rt(t,u,S[_]>>5&127),u+=S[_]>>12)}}else z=Ea,N=at,G=Aa,W=qt;for(var _=0;_<a;++_){var P=n[_];if(P>255){var m=P>>18&31;zt(t,u,z[m+257]),u+=N[m+257],m>7&&(rt(t,u,P>>23&31),u+=br[m]);var O=P&31;zt(t,u,G[O]),u+=W[O],O>3&&(zt(t,u,P>>5&8191),u+=wr[O])}else zt(t,u,z[P]),u+=N[P]}return zt(t,u,z[256]),u+N[256]},Ia=new dn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Yt=new be(0),La=function(e,t,r,n,i,s){var o=s.z==null?e.length:s.z,a=new be(n+o+5*(1+Math.ceil(o/7e3))+i),f=a.subarray(n,a.length-i),c=s.l,u=(s.r||0)&7,l=s.w||0;if(t){u&&(f[0]=s.r>>3);for(var d=Ia[t-1],p=d>>13,h=d&8191,g=(1<<r)-1,x=s.p||new Ge(32768),y=s.h||new Ge(g+1),k=Math.ceil(r/3),v=2*k,M=function(Z){return(e[Z]^e[Z+1]<<k^e[Z+2]<<v)&g},w=new dn(25e3),C=new Ge(288),b=new Ge(32),_=0,L=0,A=s.i||0,D=0,j=l;A+2<o;++A){var B=M(A),H=A&32767,F=y[B];if(x[H]=F,y[B]=H,l<=A){var z=o-A;if((_>7e3||D>24576)&&(z>423||!c)){u=Ai(e,f,0,w,C,b,L,D,j,A-j,u),D=_=L=0,j=A;for(var N=0;N<286;++N)C[N]=0;for(var N=0;N<30;++N)b[N]=0}var G=2,W=0,ie=h,I=H-F&32767;if(z>2&&B==M(A-I))for(var E=Math.min(p,z)-1,S=Math.min(32767,A),m=Math.min(258,z);I<=S&&--ie&&H!=F;){if(e[A+G]==e[A+G-I]){for(var P=0;P<m&&e[A+P]==e[A+P-I];++P);if(P>G){if(G=P,W=I,P>E)break;for(var O=Math.min(I,P-2),Y=0,N=0;N<O;++N){var R=A-I+N&32767,K=x[R],q=R-K&32767;q>Y&&(Y=q,F=R)}}}H=F,F=x[H],I+=H-F&32767}if(W){w[D++]=268435456|an[G]<<18|Ei[W];var $=an[G]&31,U=Ei[W]&31;L+=br[$]+wr[U],++C[257+$],++b[U],l=A+G,++_}else w[D++]=e[A],++C[e[A]]}}for(A=Math.max(A,l);A<o;++A)w[D++]=e[A],++C[e[A]];u=Ai(e,f,c,w,C,b,L,D,j,A-j,u),c||(s.r=u&7|f[u/8|0]<<3,u-=7,s.h=y,s.p=x,s.i=A)}else{for(var ee=Math.max(o,l+c),A=l;A<ee;A+=65535){var X=A+65535;X>=o&&(f[u/8|0]=c,X=o),u=Pi(f,u+1,e.subarray(A,X))}s.i=o}return Tt(a,0,n+hn(u)+i)},Pa=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),Oa=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=Pa[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Da=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new be(s.length+e.length);o.set(s),o.set(e,s.length),e=o,i.w=s.length}return La(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},pn=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var At=function(e,t){return e[t]|e[t+1]<<8},xt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},sn=function(e,t){return xt(e,t)+xt(e,t+4)*4294967296},Te=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},ot=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function Ba(e,t){return Da(e,t||{},0,0)}var Na=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new be(32768),this.p=new be(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Ae(5),this.d&&Ae(4),!this.p.length)this.p=t;else if(t.length){var r=new be(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=Ma(this.p,this.s,this.o);if(this.ondata(Tt(n,r,this.s.b),this.d),this.o=new be(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new be(524288)),this.o.set(i),this.s.b=32768}this.p=Tt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var Oi=function(e,t,r,n){for(var i in e){var s=e[i],o=t+i,a=n;Array.isArray(s)&&(a=pn(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[o]=[s,a]:(r[o+="/"]=[new be(0),a],Oi(s,o,r,n))}},Ci=typeof TextEncoder<"u"&&new TextEncoder,fn=typeof TextDecoder<"u"&&new TextDecoder,Fa=0;try{fn.decode(Yt,{stream:!0}),Fa=1}catch{}var Ra=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:Tt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function xr(e,t){if(t){for(var r=new be(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(Ci)return Ci.encode(e);for(var i=e.length,s=new be(e.length+(e.length>>1)),o=0,a=function(u){s[o++]=u},n=0;n<i;++n){if(o+5>s.length){var f=new be(o+8+(i-n<<1));f.set(s),s=f}var c=e.charCodeAt(n);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++n)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return Tt(s,0,o)}function vr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(fn)return fn.decode(e);var i=Ra(e),s=i.s,r=i.r;return r.length&&Ae(8),s}}var Ua=function(e,t,r){return t?vr(e):r?r(e):vr(e,!0)},ja=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var Ga=function(e,t,r,n,i,s){var o=n==4294967295,a=i==4294967295,f=s==4294967295,c=t+r,u=o+a+f;if(u){for(;t+4<c;t+=4+At(e,t+2))if(At(e,t)==1)return[o?sn(e,t+4+8*a):n,a?sn(e,t+4):i,f?sn(e,t+4+8*(a+o)):s,1]}return[n,i,s,0]},Di=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Ae(9),t},un=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},Ti=function(e,t,r,n,i,s,o,a){var f=n.length,c=a&&a.length,u=r.extra,l=r.size;u&&u[1]&&Ae(9),Te(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var d=new Date(r.mtime==null?Date.now():r.mtime),p=d.getFullYear()-1980;if((p<0||p>119)&&Ae(10),Te(e,t,p<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,s>=0){var h=un(l,s,o);if(h){var g=new be(h-4);u=pn(u||{},{1:g}),ot(g,0,l),ot(g,8,s),o>=0&&(ot(g,16,o),o=4294967295),l=s=4294967295}Te(e,t,r.crc),Te(e,t+4,s),Te(e,t+8,l)}Te(e,t+12,f),Te(e,t+14,Di(u)),t+=16,o>=0&&(Te(e,t,c),Te(e,t+6,r.attrs),Te(e,t+10,o),t+=14),e.set(n,t),t+=f;for(var x in u){var y=u[x],k=y.length;Te(e,t,+x),Te(e,t+2,k),e.set(y,t+4),t+=4+k}return c&&(e.set(a,t),t+=c),t},$a=function(e,t){return e>65535||t>4294967295?98:22},za=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Te(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,ot(e,t+24,n),ot(e,t+32,n),ot(e,t+40,i),ot(e,t+48,s),Te(e,t+56,117853008),ot(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Te(e,t,101010256),Te(e,t+8,n),Te(e,t+10,n),Te(e,t+12,i),Te(e,t+16,s)};function Bi(e,t){t||(t={});var r=Object.create(null),n=[];Oi(e,"",r,t);var i=0,s=0;for(var o in r){var a=r[o],f=a[0],c=a[1],u=c.level==0?0:8,l=xr(o),d=l.length,p=c.comment,h=p&&xr(p),g=h?h.length:0,x=Di(c.extra);d>65535&&Ae(11),g>65535&&Ae(15);var y=u?Ba(f,c):f,k=y.length,v=Oa();v.p(f),n.push(pn(c,{size:f.length,crc:v.d(),c:y,f:l,m:h,u:d!=o.length||h&&p.length!=g,o:i,compression:u}));var M=30+d+x+un(f.length,k,-1)+k;s+=M+46+d+x+un(f.length,k,i)+g,i+=M}for(var w=new be(s+$a(n.length,i)),C=i,b=s-i,_=0;_<n.length;++_){var l=n[_];w.set(l.c,Ti(w,l.o,l,l.f,l.u,l.c.length,-1)),i=Ti(w,i,l,l.f,l.u,l.c.length,l.o,l.m)}return za(w,i,0,n.length,b,C),w}var gn=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var Ni=(function(){function e(){var t=this;this.i=new Na(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var Fi=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:gn},this.c=0,this.p=Yt}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Ae(5),this.p||Ae(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var o=0,a=0,f=void 0,c=void 0;this.p.length?t.length?(c=new be(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var u=c.length,l=this.c,d=l&&this.d,p=function(){var y=xt(c,a);if(y==67324752){o=1,f=a,h.d=null,h.c=0;var k=At(c,a+6),v=At(c,a+8),M=k&2048,w=k&8,C=At(c,a+26),b=At(c,a+28);if(u>a+30+C+b){var _=[];h.k[1]=h.k[0],h.k[0]=_,o=2;var L=ja(xt(c,a+10)),A=xt(c,a+18),D=xt(c,a+22),j=Ua(c.subarray(a+30,a+=30+C),M,h.filenameDecoder),B=Ga(c,a,b,A,D,0),H=B[0],F=B[1],z=B[3];w&&(H=-1-z),a+=b,h.c=H;var N,G={name:j,compression:v,mtime:L,start:function(){if(G.ondata||Ae(5),!H)G.ondata(null,Yt,!0);else{var W=n.o[v];W||G.ondata(Ae(14,"unknown compression type "+v,1),null,null),N=H<0?new W(j):new W(j,H,F),N.ondata=function(S,m,P){G.ondata(S,m,P)};for(var ie=0,I=_;ie<I.length;ie++){var E=I[ie];N.push(E,!1)}n.k[0]==_&&n.c?n.d=N:N.push(Yt,!0)}},terminate:function(){N&&N.terminate&&N.terminate()}};H>=0&&(G.size=H,G.originalSize=F),h.onfile(G)}return"break"}else if(l){if(y==134695760)return f=a+=12+(l==-2&&8),o=3,h.c=0,"break";if(y==33639248)return f=a,o=3,h.c=0,"break"}},h=this;a<u-4;++a){var g=p();if(g==="break")break}if(this.p=Yt,l<0){var x=o?c.subarray(0,f-12-(l==-2&&8)-(xt(c,f-16)==134695760&&4)):c.subarray(0,a);d?d.push(x,!!o):this.k[+(o==2)].push(x)}if(t=c.subarray(a),o<2){this.p=t;break}}r&&(this.c&&Ae(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var Mr=$r(Ps(),1),Ys=$r(Us(),1),qs=$r(Gs(),1);function kr(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function Er(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let o=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(o))return null;n[s]=o>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),o=parseInt(s.slice(0,2),16),a=parseInt(s.slice(2,4),16),f=parseInt(s.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(a)&&!Number.isNaN(f)&&(i=[o,a,f])}return{words:n,rgb:i}}function Bn(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return kr(r[0]^n[0])+kr(r[1]^n[1])+kr(r[2]^n[2])+kr(r[3]^n[3])}function Nn(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,o=new Uint8Array(t*r*3);for(let a=0;a<r;a++){let f=Math.floor(a*i/r),c=Math.max(f+1,Math.floor((a+1)*i/r)),u=Math.max(1,Math.floor((c-f)/8));for(let l=0;l<t;l++){let d=Math.floor(l*n/t),p=Math.max(d+1,Math.floor((l+1)*n/t)),h=Math.max(1,Math.floor((p-d)/8)),g=0,x=0,y=0,k=0;for(let w=f;w<c;w+=u){let C=w*n;for(let b=d;b<p;b+=h){let _=C+b<<2,L=s[_+3];if(L===255)g+=s[_],x+=s[_+1],y+=s[_+2];else if(L===0)g+=255,x+=255,y+=255;else{let A=L/255,D=255*(1-A);g+=s[_]*A+D,x+=s[_+1]*A+D,y+=s[_+2]*A+D}k++}}let v=(a*t+l)*3,M=k>0?1/k:1;o[v]=Math.round(g*M),o[v+1]=Math.round(x*M),o[v+2]=Math.round(y*M)}}return o}function Fn(e){return Nn(e,16,16)}function zs(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function Dn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function Ar(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),o=new Uint16Array(16);for(let a=-r;a<=r;a++)for(let f=-r;f<=r;f++){i.fill(0),s.fill(0),o.fill(0);let c=0,u=0,l=0,d=0,p=0,h=0,g=0,x=0,y=0,k=0,v=Math.max(0,-a),M=Math.min(16,16-a),w=Math.max(0,-f),C=Math.min(16,16-f);for(let H=v;H<M;H++){let F=H+a,z=H>>2;for(let N=w;N<C;N++){let G=N+f,W=(H*16+N)*3,ie=(F*16+G)*3,I=e[W],E=e[W+1],S=e[W+2],m=t[ie],P=t[ie+1],O=t[ie+2];l+=I,d+=E,p+=S,h+=m,g+=P,x+=O;let Y=Math.abs(I-m),R=Math.abs(E-P),K=Math.abs(S-O),q=(Y+R+K)/3,$=I-E,U=m-P,ee=S-(I+E>>1),X=O-(m+P>>1),Z=(Math.abs($-U)+Math.abs(ee-X))*.5;c+=q,u+=Z,Y+R+K>96&&y++;let ce=z<<2|N>>2;i[ce]+=q,s[ce]+=Z,o[ce]++,k++}}let b=c/k,_=u/k,L=Math.max(Math.abs(l-h),Math.abs(d-g),Math.abs(p-x))/k,A=y/k,D=0,j=0;for(let H=0;H<16;H++){if(o[H]<6)continue;let F=i[H]/o[H],z=s[H]/o[H];F>D&&(D=F),z>j&&(j=z)}let B=b+D*.45+_*.5+(f===0&&a===0?0:.25);(!n||B<n.score)&&(n={score:B,dx:f,dy:a,globalRgbMad:b,chromaMad:_,maxChannelMeanDiff:L,peakBlockMad:D,peakBlockChroma:j,outlierRatio:A})}return n}var Cr={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function $s(e,t,r=Cr){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let u=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(u>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:u}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let u=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(u>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:u}}let n=e._parsedDHash||Er(e.dhash),i=t._parsedDHash||Er(t.dhash),s=Bn(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let o=e._grids||(e.grids||[]).map(Dn).filter(Boolean),a=t._grids||(t.grids||[]).map(Dn).filter(Boolean);if(o.length===0||a.length===0){if(n?.rgb&&i?.rgb){let u=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(u>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:u}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&o.length!==a.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let f=Math.min(o.length,a.length),c=null;for(let u=0;u<f;u++){let l=Ar(o[u],a[u]);if((!c||l.score>c.score)&&(c=l),l.chromaMad>r.maxChromaMad||l.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:u,dhashDist:s,metrics:l};if(l.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:u,dhashDist:s,metrics:l};if(l.peakBlockMad>r.maxPeakBlockMad||l.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:u,dhashDist:s,metrics:l};if(l.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:u,dhashDist:s,metrics:l}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:c}}var _r=class{constructor(t=[],r=Cr){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:Er(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:Dn(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),o=this.thresholds.maxDHashDist,a=!!s.animated,f=s.aspect||0;for(let c=0;c<this.entries.length;c++){let u=this.entries[c];if(!!u.animated!==a||f>0&&u.aspect>0&&Math.abs(f-u.aspect)/Math.max(f,u.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&u._parsedDHash&&Bn(s._parsedDHash,u._parsedDHash)>o)continue;let l=$s(s,u,this.thresholds);if((l.duplicate||l.reason==="gif_keyframe_count_mismatch")&&a&&n&&(!s.fullKeyframes||!u.fullKeyframes)){if(!s.fullKeyframes&&i){let d=n(i());d&&(Object.assign(s,d),delete s._grids),this._prepare(s)}if(!u.fullKeyframes&&u._getBuffer){let d=n(u._getBuffer());d&&(Object.assign(u,d),delete u._grids),this._prepare(u)}l=$s(s,u,this.thresholds)}if(l.duplicate)return l}return{duplicate:!1,reason:"unique"}}};var Lr=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,ec={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function tc(e){let t=0,r=0,n=!1;if(e.length<30)return{width:t,height:r,animated:n};let i=e.toString("ascii",12,16);if(i==="VP8X"&&e.length>=30)n=!!(e[20]&2),t=1+(e[24]|e[25]<<8|e[26]<<16),r=1+(e[27]|e[28]<<8|e[29]<<16);else if(i==="VP8 "&&e.length>=30)t=e.readUInt16LE(26)&16383,r=e.readUInt16LE(28)&16383;else if(i==="VP8L"&&e.length>=25){let s=e.readUInt32LE(21);t=(s&16383)+1,r=(s>>14&16383)+1}return{width:t,height:r,animated:n}}function rc(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let o=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let a=0;a<8;a++){let f=o+Math.min(t-1,Math.floor((a+.5)*t/8))<<2;n[i++]=e[f],n[i++]=e[f+1],n[i++]=e[f+2]}}return n}function Rn(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function Hs(e,t,r,n,i,s,o,a,f,c,u){let l=e.frameInfo(t);l.disposal===3&&o.set(i);let{x:d,y:p,width:h,height:g}=l,x=Math.min(r,d+h),y=Math.min(n,p+g);if(h===r&&g===n)f.fill(0);else for(let k=p;k<y;k++)f.fill(0,k*r+d,k*r+x);e.decodeAndBlitFrameRGBA(t,a);for(let k=p;k<y;k++){let v=k*r;for(let M=d;M<x;M++){let w=v+M;a[(w<<2)+3]>0&&(s[w]=f[w])}}if(u(l),l.disposal===2){let k=l.transparent_index===null||l.transparent_index<0?c:0;for(let v=p;v<y;v++)s.fill(k,v*r+d,v*r+x)}else l.disposal===3&&i.set(o)}function nc(e){if(!Lr||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}function ic(e,t=3,{densePeaks:r=!1}={}){let n=new qs.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),{width:i,height:s}=n;if(i<=0||s<=0||i*s>16e6)throw new Error("GIF dimensions exceed safety limit");let o=nc(e),a=n.numFrames(),f=0;for(let b=0;b<a;b++){let _=n.frameInfo(b)?.delay||0;f+=(_>0?_:6)*10}let c=i*s>5e5?6:12,u;if(t<=1||a<=1)u=[0];else if(a<=(r?i*s>5e5?6:16:t))u=Array.from({length:a},(b,_)=>_);else{let b=r?Math.min(a,c):Math.min(a,t>=3?6:t),_=new Set([0]);for(let L=1;L<b;L++)_.add(r?Math.min(a-1,Math.round(L*(a-1)/b)):Math.floor(L*a/b));u=Array.from(_).sort((L,A)=>L-A)}let l=r&&a>1?a-1:Math.max(...u),d=new Uint8Array(i*s*4),p=new Uint32Array(d.buffer),h=new Uint8Array(i*s*4),g=new Uint8Array(i*s*4),x=new Uint32Array(g.buffer),y=new Set(u),k=[],v=r&&a>1,M=v?new Array(a):null,w=v?new Float64Array(a):null,C=v?new Float64Array(a):null;for(let b=0;b<=l;b++)Hs(n,b,i,s,d,p,h,g,x,o,_=>{if(v){let L=rc(d,i,s);M[b]=L;let A=_.delay||0;w[b]=(A>0?A:6)*10,C[b]=b>0?Rn(L,M[b-1]):0}y.has(b)&&k.push({width:i,height:s,frameIdx:b,stepMad:v?C[b]:0,dwellRatio:1,data:new Uint8Array(d)})});if(v&&M.length>1){let b=Math.max(1,Math.floor(a/48)),_=[];for(let j=0;j<a;j+=b)_.push(j);let L=f/a||60,A=new Float64Array(a),D=new Array(a);for(let j=0;j<a;j++){let B=0,H=M[j];for(let G=0;G<_.length;G++){let W=_[G];Rn(H,M[W])<5&&(B+=w[W]*b)}let F=Math.max(1,B/L);A[j]=F;let z=j>0?Rn(H,M[0]):0,N=1/(1+Math.max(0,C[j]-2.2)*.14);D[j]={idx:j,diff0:z,stepMad:C[j],dwellRatio:F,score:z*N*Math.min(2.6,Math.sqrt(F))}}for(let j of k)typeof j.frameIdx=="number"&&j.frameIdx>=0&&j.frameIdx<a&&(j.dwellRatio=A[j.frameIdx]);if(a>16){let j=Math.max(2,Math.floor(a/10)),B=[],H=D.slice(1).filter(F=>F&&F.diff0>=3.5).sort((F,z)=>z.score-F.score);for(let F of H){if(B.length>=4)break;y.has(F.idx)||B.some(z=>Math.abs(z.idx-F.idx)<j)||B.push(F)}if(B.length>0){let F=new Map(B.map(N=>[N.idx,N])),z=Math.max(...F.keys());p.fill(0),h.fill(0);for(let N=0;N<=z;N++)Hs(n,N,i,s,d,p,h,g,x,o,()=>{let G=F.get(N);G&&k.push({width:i,height:s,frameIdx:N,stepMad:G.stepMad||0,dwellRatio:G.dwellRatio||1,data:new Uint8Array(d)})});k.sort((N,G)=>(N.frameIdx??0)-(G.frameIdx??0))}}}return{width:i,height:s,animated:a>1,frameCount:a,durationMs:f,samples:k}}function Ws(e,{maxGifSamples:t=3,densePeaks:r=!1}={}){let n=Xe(e);if(!n)throw new Error("Unsupported image format");if(n==="png"){let i=Mr.PNG.sync.read(e);return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="jpg"){let i=Ys.default.decode(e,{useTArray:!0,formatAsRGBA:!0});return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="gif")return{ext:n,...ic(e,t,{densePeaks:r})};if(n==="webp")return{ext:n,...tc(e),samples:[]};throw new Error(`Unknown image format: ${n}`)}function sc(e){let t=Nn(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let l=0;l<81;l++){let d=t[l*3],p=t[l*3+1],h=t[l*3+2];n+=d,i+=p,s+=h,r[l]=.299*d+.587*p+.114*h}let o=0,a=0,f=0,c=0;for(let l=0;l<8;l++)for(let d=0;d<8;d++){let p=l*8+d,h=r[l*9+d]>r[l*9+d+1]?1:0,g=r[l*9+d]>r[(l+1)*9+d]?1:0;p<32?(o=(o<<1|h)>>>0,f=(f<<1|g)>>>0):(a=(a<<1|h)>>>0,c=(c<<1|g)>>>0)}let u=[n/81,i/81,s/81].map(l=>Math.max(0,Math.min(255,Math.round(l))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+a.toString(16).padStart(8,"0")+f.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+":"+u}function Pr(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=Xe(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=Ws(e,{maxGifSamples:i}),o=s.samples.length>0?sc(s.samples[0]):null,a=null;if(t&&s.samples.length>0){let f=[];for(let c of s.samples){let u=Fn(c);u&&f.push(zs(u))}a={dhash:o,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:f}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:o,fingerprint:a}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Pe(e,t,r,n,i,s,o,a,f,c=255){let u=Math.max(0,r),l=Math.max(0,n),d=Math.min(e.width,r+i),p=Math.min(e.height,n+s);if(!(u>=d||l>=p)){if(Lr&&t){let h=(c<<24|f<<16|a<<8|o)>>>0;for(let g=l;g<p;g++){let x=g*e.width;t.fill(h,x+u,x+d)}return}for(let h=l;h<p;h++)for(let g=u;g<d;g++){let x=h*e.width+g<<2;e.data[x]=o,e.data[x+1]=a,e.data[x+2]=f,e.data[x+3]=c}}}function Ks(e,t,r,n,i,s,o,a,f,c){Pe(e,t,r,n,i,o,a,f,c),Pe(e,t,r,n+s-o,i,o,a,f,c),Pe(e,t,r,n,o,s,a,f,c),Pe(e,t,r+i-o,n,o,s,a,f,c)}function Ir(e,t,r,n,i,s,o,a,f){let c=n;for(let u of r){let l=ec[u];if(!l){c+=4*s;continue}for(let d=0;d<l.length;d++){let p=l[d];for(let h=0;h<p.length;h++)p[h]==="1"&&Pe(e,t,c+h*s,i+d*s,s,s,o,a,f)}c+=6*s}}function Vs(e,t,r,n,i,s,{exactFit:o=!1}={}){if(!t||!t.width||!t.height)return;let a=t.width,f=t.height,c=t.data,u=e.data,l=e.width,d,p,h,g;if(o)d=Math.max(1,i),p=Math.max(1,s),h=r,g=n;else{let C=Math.min(i/a,s/f);d=Math.max(1,Math.round(a*C)),p=Math.max(1,Math.round(f*C)),h=r+Math.floor((i-d)/2),g=n+Math.floor((s-p)/2)}let x=new Int32Array(d),y=new Int32Array(d),k=new Float32Array(d),v=a-1,M=f-1;for(let C=0;C<d;C++){let b=(C+.5)*a/d-.5,_=b<0?0:b>v?v:b|0,L=_<v?_+1:v;x[C]=_<<2,y[C]=L<<2,k[C]=b<0||b>v?0:b-_}let w=a<<2;for(let C=0;C<p;C++){let b=(C+.5)*f/p-.5,_=b<0?0:b>M?M:b|0,L=_<M?_+1:M,A=b<0||b>M?0:b-_,D=1-A,j=_*w,B=L*w,H=(g+C)*l+h<<2;for(let F=0;F<d;F++,H+=4){let z=k[F],N=1-z,G=N*D,W=z*D,ie=N*A,I=z*A,E=x[F],S=y[F],m=j+E,P=j+S,O=B+E,Y=B+S,R=c[m+3],K=c[P+3],q=c[O+3],$=c[Y+3];if(R===255&&K===255&&q===255&&$===255){let U=c[m]*G+c[P]*W+c[O]*ie+c[Y]*I,ee=c[m+1]*G+c[P+1]*W+c[O+1]*ie+c[Y+1]*I,X=c[m+2]*G+c[P+2]*W+c[O+2]*ie+c[Y+2]*I;u[H]=U+.5|0,u[H+1]=ee+.5|0,u[H+2]=X+.5|0,u[H+3]=255}else{let U=G*R,ee=W*K,X=ie*q,Z=I*$,ce=U+ee+X+Z;if(ce>0){let Ce=1-ce/255,T=(c[m]*U+c[P]*ee+c[O]*X+c[Y]*Z)/255,J=(c[m+1]*U+c[P+1]*ee+c[O+1]*X+c[Y+1]*Z)/255,te=(c[m+2]*U+c[P+2]*ee+c[O+2]*X+c[Y+2]*Z)/255;u[H]=T+u[H]*Ce+.5|0,u[H+1]=J+u[H+1]*Ce+.5|0,u[H+2]=te+u[H+2]*Ce+.5|0}u[H+3]=255}}}}function Js(e,t,r,n,i,s,o=10){let a=Math.max(0,r),f=Math.max(0,n),c=Math.min(e.width,r+i),u=Math.min(e.height,n+s);if(Lr&&t){for(let p=f;p<u;p++){let h=Math.floor((p-n)/o),g=p*e.width;for(let x=a;x<c;){let y=Math.floor((x-r)/o),k=Math.min(c,r+(y+1)*o);t.fill((h+y&1)===0?4294110956:4293058268,g+x,g+k),x=k}}return}for(let l=f;l<u;l++){let d=Math.floor((l-n)/o);for(let p=a;p<c;p++){let h=(d+Math.floor((p-r)/o)&1)===0?236:220,g=l*e.width+p<<2;e.data[g]=h,e.data[g+1]=h+2,e.data[g+2]=h+6,e.data[g+3]=255}}}function oc(e){let t=0,r=0;for(let n=0;n<16;n++)for(let i=0;i<16;i++){let s=(n*16+i)*3;if(i+1<16){let o=s+3;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}if(n+1<16){let o=s+48;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}}return r>0?t/r:0}function ac(e,t=3){if(!e||e.length<=1)return{frames:e||[],heroIndex:0,hasMotion:!1};let r=e.map(h=>Fn(h)),n=r.map(oc),i=Math.max(...n),s=e.map((h,g)=>{let x=Number(h.stepMad||0),y=Math.max(1,Number(h.dwellRatio||1)),k=i>=6&&n[g]<3?.05:1;return 1/(1+Math.max(0,x-2.2)*.14)*Math.min(2.6,Math.sqrt(y))*k}),o=0;if(n[0]<3&&i>=6){let h=Math.min(6,i*.45),g=n.findIndex(x=>x>=h);g>0&&(o=g)}let a=0,f=o===0?1:0,c=-1;for(let h=0;h<e.length;h++){if(h===o)continue;let g=Ar(r[o],r[h],{shiftRange:0}),x=g.globalRgbMad+g.peakBlockMad*.5;x>a&&(a=x);let y=x*s[h];y>c&&(c=y,f=h)}if(a<4.5){let h=o,g=-1;for(let x=0;x<e.length;x++){let y=n[x]*s[x];y>g&&(g=y,h=x)}return{frames:[e[h]],heroIndex:0,hasMotion:!1}}let u=[o,f],l=Math.min(t,e.length);for(;u.length<l;){let h=-1,g=-1,x=0;for(let y=0;y<e.length;y++){if(u.includes(y))continue;let k=1/0;for(let M of u){let w=Ar(r[M],r[y],{shiftRange:0}),C=w.globalRgbMad+w.peakBlockMad*.4;C<k&&(k=C)}let v=k*s[y];v>g&&(g=v,x=k,h=y)}if(h===-1||x<3.6)break;u.push(h)}u.sort((h,g)=>h-g);let d=0,p=-1;for(let h=0;h<u.length;h++){let g=u[h],x=n[g]*s[g];x>p&&(p=x,d=h)}return{frames:u.map(h=>e[h]),heroIndex:d,hasMotion:!0}}function Tr(e,t,r,n,i,s,o,a,f){Js(e,t,i,s,o,a,f.tile),Ks(e,t,i,s,o,a,1,f.borderR??148,f.borderG??163,f.borderB??184),Vs(e,r,i+f.padX,s+f.padTop,o-f.padX*2,a-f.padTop-f.padX),Pe(e,t,i+2,s+2,f.pillW,f.pillH,f.pillBgR??15,f.pillBgG??23,f.pillBgB??42,255),Ir(e,t,`F${n+1}`,i+f.pillTextX,s+f.pillTextY,1,248,250,252),f.drawArrow&&Ir(e,t,">",i+o+2,s+Math.floor((a-f.arrowOff)/2),2,244,63,94)}function Xs(e,{cellSize:t=400,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let x of e)try{let y=Ws(x.buffer,{maxGifSamples:4,densePeaks:!0});if(y.samples.length>0){let k=y.animated?ac(y.samples,3):{frames:[y.samples[0]],heroIndex:0,hasMotion:!1};y.samples=k.frames;let v=k.heroIndex||0;i.push({...x,decoded:y,displayFrames:k.frames,heroIndex:v,heroFrame:k.frames[v]||k.frames[0]||null,hasMotion:k.hasMotion})}else Xe(x.buffer)==="webp"&&s.push(x)}catch{Xe(x.buffer)==="webp"&&s.push(x)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let o=Math.min(r,i.length),a=Math.ceil(i.length/o),f=38,c=Math.max(240,t),u=Math.round(c*.94)+f,l=n+o*(c+n),d=n+a*(u+n),p=new Mr.PNG({width:l,height:d}),h=Lr&&p.data.byteOffset%4===0?new Uint32Array(p.data.buffer,p.data.byteOffset,p.data.byteLength>>2):null;return Pe(p,h,0,0,l,d,241,245,249,255),i.forEach((x,y)=>{let k=y+1;x.cellNumber=k;let v=n+y%o*(c+n),M=n+Math.floor(y/o)*(u+n);Pe(p,h,v,M,c,u,255,255,255,255),Ks(p,h,v,M,c,u,2,203,213,225),Pe(p,h,v+2,M+2,c-4,f-2,248,250,252,255),Pe(p,h,v+2,M+f,c-4,1,226,232,240,255);let w=`#${k}`;Pe(p,h,v+8,M+6,w.length*18+14,26,37,99,235,255),Ir(p,h,w,v+15,M+9,3,255,255,255);let C=x.displayFrames||x.decoded.samples,b=!!(x.hasMotion&&C.length>1),_=v+8,L=M+f+7,A=c-16,D=u-f-14;if(b){let j=C.length>=3?"GIF 1>2>3":"GIF 1>2",B=j.length*12+12;Pe(p,h,v+c-B-8,M+7,B,24,219,39,119,255),Ir(p,h,j,v+c-B-2,M+12,2,255,255,255),Pe(p,h,_,L,A,D,30,41,59,255);for(let E=_+8;E<_+A-10;E+=18)Pe(p,h,E,L+3,8,5,226,232,240,255),Pe(p,h,E,L+D-8,8,5,226,232,240,255);let H=_+6,F=L+12,z=A-12,N=D-24,G=Math.min(C.length-1,Math.max(0,Number(x.heroIndex||0))),W=C[G]||C[0];if((W&&W.height>0?W.width/W.height:1.5)<1.32){let S=Math.max(76,Math.round((z-8)*.285)),m=z-S-8,P=H+m+8;Tr(p,h,W,G,H,F,m,N,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let O=8,Y=Math.floor((N-O*(C.length-1))/C.length);C.forEach((R,K)=>{let q=K===G,$=F+K*(Y+O);if(Tr(p,h,R,K,P,$,S,Y,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:q?217:15,pillBgG:q?119:23,pillBgB:q?6:42,borderR:q?245:148,borderG:q?158:163,borderB:q?11:184,drawArrow:!1}),K<C.length-1){let U=P+Math.floor(S/2),ee=$+Y+2;Pe(p,h,U-4,ee,9,2,248,250,252,255),Pe(p,h,U-2,ee+2,5,2,248,250,252,255),Pe(p,h,U,ee+4,1,1,248,250,252,255)}})}else{let S=Math.round((N-8)*.64),m=F+S+8,P=Math.max(48,N-S-8);Tr(p,h,W,G,H,F,z,S,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let O=12,Y=Math.floor((z-O*(C.length-1))/C.length);C.forEach((R,K)=>{let q=K===G;Tr(p,h,R,K,H+K*(Y+O),m,Y,P,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:q?217:15,pillBgG:q?119:23,pillBgB:q?6:42,borderR:q?245:148,borderG:q?158:163,borderB:q?11:184,arrowOff:12,drawArrow:K<C.length-1})})}}else Js(p,h,_,L,A,D,10),Vs(p,C[0],_+4,L+4,A-8,D-8)}),{pngBuffer:Mr.PNG.sync.write(p,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}var cc="agy-stickers/1",Zs=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function Qs(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function eo(e,{includePerceptual:t=!0,thresholds:r=Cr}={}){let n=e.listAll(),i=t?e.readFingerprints():{},s=!1,o=new _r([],r);for(let a of n){if(!t){o.add(null,a.hash);continue}let f=i[a.hash];if(!f&&a.hash&&a.ext&&a.ext!=="webp")try{let c=Pr(e.readMediaBytes(a),{includeFingerprint:!0,fullGifKeyframes:!1});c.fingerprint&&(f=c.fingerprint,i[a.hash]=f,s=!0)}catch{}!f&&a.dhash&&(f={dhash:a.dhash,aspect:a.height>0?Math.round(a.width/a.height*1e3):0,animated:!!a.animated,frameCount:1,fullKeyframes:!a.animated,grids:[]}),o.add(f,a.hash,a.animated?()=>e.readMediaBytes(a):null)}if(s)try{e.writeFingerprints(i)}catch{}return o}function to(e,t,{dedupePerceptual:r=!0,...n}={}){let i=Xe(t);if(!i||t.length>mt)return{status:"unsupported"};let s=yr(t);if(e.hasExactHash(s))return{status:"exact_dup"};let o=Pr(t,{includeFingerprint:!0,fullGifKeyframes:!1});return i!=="webp"&&(!o.width||!o.height)?{status:"unsupported"}:r&&o.fingerprint&&e.findDuplicate(o.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:f=>Pr(f,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(o.fingerprint,s,o.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:o}})}function ro(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function no(e,{outPath:t}={}){let r=e.listAll();if(r.length===0)throw new Error("Library is empty; add at least one sticker first");if(r.length>$t)throw new Error(`A pack can contain at most ${$t} stickers`);let n={},i=[],s=0;r.forEach((c,u)=>{let l=e.readMediaBytes(c);if(s+=l.length,s>_t-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(_t/1024/1024)} MiB)`);let d=`media/${u}.${c.ext}`;n[d]=new Uint8Array(l.buffer,l.byteOffset,l.byteLength);let p=it(c.aiPolicy);i.push({name:c.name,category:c.category,keywords:c.keywords,...c.lore?{lore:c.lore}:{},...p!=="normal"?{aiPolicy:p}:{},annotated:!!c.annotated,pendingTag:!!c.pendingTag,file:d})}),n["manifest.json"]=xr(JSON.stringify({format:cc,exportedAt:new Date().toISOString(),count:i.length,stickers:i},null,2));let o=Buffer.from(Bi(n,{level:6})),a=lc.createHash("sha256").update(o).digest("hex").slice(0,12),f=t?Ke.resolve(t):Ke.join(e.exportsDir,`agy-stickers-${a}.zip`);return Ie(f,o),{path:f,count:i.length,bytes:o.length}}function fc(e,{maxEntries:t=$t+5,maxTotalBytes:r=_t*2,maxEntryBytes:n=mt}={}){let i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s={},o=0,a=0,f=0,c=new Fi(l=>{let d=String(l.name||"");if(d.endsWith("/"))return;if(Qs(d),++o>t)throw new Error(`Too many entries in pack (limit ${$t})`);let p=d==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof l.originalSize=="number"&&l.originalSize>=0){if(l.originalSize>p)throw new Error(`${d} exceeds per-image size limit`);if(a+=l.originalSize,a>r)throw new Error("Uncompressed pack size exceeds safety limit")}let h=[],g=0;l.ondata=(x,y,k)=>{if(x)throw x;if(y&&y.byteLength>0){if(g+=y.byteLength,f+=y.byteLength,g>p)throw new Error(`${d} exceeds per-image size limit`);if(f>r)throw new Error("Uncompressed pack size exceeds safety limit");h.push(y)}k&&(s[d]=h.length===1?h[0]:new Uint8Array(Buffer.concat(h)))},l.start()});c.register(Ni),c.register(gn);let u=65536;for(let l=0;l<i.length;l+=u){let d=Math.min(i.length,l+u);c.push(i.subarray(l,d),d>=i.length)}return s}function io(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>_t)throw new Error(`Pack archive is too large (limit ${Math.round(_t/1024/1024)} MiB)`);let n=fc(t),i=l=>String(l||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=n["manifest.json"]?(JSON.parse(vr(n["manifest.json"]))?.stickers||[]).map(l=>({rel:Qs(l.file),name:i(l.name),category:i(l.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(l.keywords),lore:gt(l.lore),aiPolicy:l.aiPolicy!==void 0&&kt(l.aiPolicy)?it(l.aiPolicy):void 0,annotated:!!l.annotated,pendingTag:l.pendingTag!==void 0?!!l.pendingTag:!i(l.keywords)})):Object.keys(n).filter(l=>Zs.has(Ke.extname(l).toLowerCase())).map(l=>({rel:l,name:`untagged_${Ke.parse(l).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0})),o=eo(e,{includePerceptual:r}),a=[],f={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},c=[];for(let l of s)try{let d=n[l.rel];if(!d)throw new Error(`Missing image file ${l.rel}`);let p=Buffer.from(d.buffer,d.byteOffset,d.byteLength);if(p.length>mt)throw new Error(`${l.rel} exceeds per-image size limit`);let h=to(o,p,{dedupePerceptual:r,name:l.name||Ke.parse(l.rel).name,category:l.category,keywords:l.keywords,...l.lore?{lore:l.lore}:{},...l.aiPolicy?{aiPolicy:l.aiPolicy}:{},annotated:l.annotated,pendingTag:l.pendingTag});ro(h,f,a,!0)}catch(d){c.push(d.message)}let u=e.addStickersBatch(a);return f.skippedDuplicate+=u.duplicates.length,c.push(...u.errors),{added:u.added.length,skippedDuplicate:f.skippedDuplicate,skippedExact:f.skippedExact,skippedPerceptual:f.skippedPerceptual,pendingTag:f.pendingTag,total:s.length,errors:c}}function so(e,t=!0,r=[]){for(let n of Kt.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Ke.join(e,n.name);if(n.isDirectory())t&&so(i,!0,r);else if(n.isFile()){let s=Ke.extname(n.name).toLowerCase();(Zs.has(s)||s==="")&&r.push(i)}}return r}function oo(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Ke.resolve(t);if(!Kt.existsSync(s)||!Kt.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let o=so(s,r),a=eo(e,{includePerceptual:n}),f=0,c={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},u=[],l=[];for(let p of o){if(u.length>=i)break;f++;try{let h=Kt.statSync(p);if(h.size===0||h.size>mt){c.skippedUnsupported++;continue}let g=Kt.readFileSync(p),x=Ke.parse(p).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),y=to(a,g,{dedupePerceptual:n,name:x?x.slice(0,20):`untagged_${u.length+1}`});ro(y,c,u)}catch(h){l.push(`${Ke.basename(p)}: ${h.message}`)}}let d=e.addStickersBatch(u);return c.skippedDuplicate+=d.duplicates.length,l.push(...d.errors),{folder:s,folderHint:Ke.basename(s),scanned:f,added:d.added.length,skippedDuplicate:c.skippedDuplicate,skippedExact:c.skippedExact,skippedPerceptual:c.skippedPerceptual,skippedUnsupported:c.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:l.slice(0,20)}}var uc="https://generativelanguage.googleapis.com/v1beta",dc="https://api.openai.com/v1",hc=/^gemini-(?:1(?:\.\d+)?|2(?:\.[05])?)(?:-|$)/i,ao=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,pc=/unknown name\s*["']?thinking/i,Vt=new Map,Jt=new Set;function lo(e,t){Vt.size>=256&&!Vt.has(e)&&Vt.clear(),Vt.set(e,!!t)}function gc(e,t){let r=`${e}|${String(t||"").toUpperCase()}`;Jt.size>=512&&!Jt.has(r)&&Jt.clear(),Jt.add(r)}function mc(e,t){let r=Vt.get(t);if(r!==void 0)return r;let n=String(e||"").trim().replace(/^models\//i,"");return hc.test(n)?!1:/^gemini-/i.test(n)||/thinking/i.test(n)}function yc(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&zr(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function uo(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function ft(e,t){let r=String(e||"");for(let n of uo(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function xc(e,t){let r=String(e||"").trim().replace(/\/+$/,"");try{let i=new URL(r);r=`${i.origin.toLowerCase()}${i.pathname.replace(/\/+$/,"")}`}catch{r=r.toLowerCase()}let n=String(t||"").trim().replace(/^models\//i,"").toLowerCase();return`${r}|${n}`}function co(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function vc(e,t){let r=String(e||"");return r?uo(t,4).some(n=>r.includes(n)):!1}function Or(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function fo(e,t,r){let n=new Set([co(t)]);if(r.trim()){let i=co(r);i&&n.add(i)}return n.has(e)}function ho(e){return String(e??"").trim().toLowerCase()==="precision"?"precision":"fast"}function po({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:o,mode:a,tagMode:f,batchSize:c,allowEmptyModel:u=!1}={}){let l=String(t||(r?"env":"auto")).trim().toLowerCase(),d=ho(a??f),p=d==="precision"?8:16;if(!["auto","manual","env","none"].includes(l))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let h=null;if((l==="env"||l==="auto"&&r)&&(h=di(r),!h))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let g=String(e||h?.provider||"openai").trim().toLowerCase();if(g!=="gemini"&&g!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let x=g==="gemini",y=h?.defaultBaseUrl||(x?uc:dc),k=h?process.env[h.baseUrlEnv]||"":(x?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",v=h?process.env[h.modelEnv]||"":(x?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",M=yc(i||k||y),w=new URL(M),C=w.origin.toLowerCase(),b=zr(w.hostname),_="";if(l==="none"){if(!b)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${w.host}.`)}else if(l==="manual"){if(_=String(n||"").trim(),!_&&!b)throw new Error(`Please paste a session API key for ${w.host}, or choose a detected environment variable.`)}else if(l==="env"||h){if(b)throw new Error(`Refusing to send environment variable ${h.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!fo(C,h.defaultBaseUrl,k))throw new Error(`Refusing to send ${h.envName} to unrecognized host "${w.host}". Match the endpoint to ${new URL(h.defaultBaseUrl).host}, set ${h.baseUrlEnv}, or paste a manual session key.`);if(_=String(process.env[h.envName]||"").trim(),!_)throw new Error(`Environment variable ${h.envName} is empty or not set.`)}else{let B=(x?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",H=!b&&fo(C,y,k);if(_=String(n||"").trim()||(H?String(B).trim():""),!_&&!b)throw new Error(`Missing API key for ${w.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${x?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let L=String(s||(l==="env"||!i&&l==="auto"?v:"")||"").trim();if(!L&&!u)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");let D=c!=null&&c!==""&&typeof c!="boolean"?Number(c):NaN,j=Number.isFinite(D)&&D>=1?Math.max(1,Math.min(16,Math.floor(D))):p;return{provider:g,keySource:l,envKeyName:h?.envName||"",apiKey:_,baseUrl:M,model:L,lang:ze(o),tagMode:d,batchSize:j}}function go(e){return String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,240)}function bc(e,{lang:t="en",mode:r="sheet",contextHint:n="",tagMode:i="fast"}={}){let s=t==="zh",o=ho(i)==="precision",a=ui(t).join(s?"\u3001":", "),f=go(n),c=e.map((l,d)=>{let p=r==="sheet"?`#${l.cellNumber}`:`Image ${d+1}`,h=!!(l.decoded?.animated??l.animated),g=l.decoded?.frameCount||0,x=h?s?` [GIF${g?`\xB7${g}f`:""}\xB7F1\u2192F3\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${g?` ${g}f`:""}; F1->F3 one subject]`:"";return`${p} -> id="${l.id}"${x}`}).join(`
`);if(s){let l=[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2\u300D\u683C\u5185\u91D1\u8272\u8FB9\u6846\u5927\u56FE(\u4E0A\u65B9\u6216\u5DE6\u4FA7)\u662F\u76F8\u90BB\u8FDE\u5E27\u7684\u9AD8\u6E05\u4E3B\u5E27\u653E\u5927\uFF0C\u6574\u683C\u540C\u5C5E\u540C\u4E00\u52A8\u56FE\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u517C\u770B\u5927\u4E3B\u5E27\u4E94\u5B98\u7EC6\u8282\u4E0E F1\u2192F3 \u52A8\u4F5C\u548C\u5B57\u5E55\u6F14\u53D8\u3002","2. \u8BA4\u4EBA/\u8BA4\u89D2\u8272\u4F18\u5148\uFF1A\u51FA\u73B0\u53EF\u8FA8\u8BC6\u7684\u771F\u5B9E\u4EBA\u7269(\u660E\u661F/\u6B4C\u624B/\u7231\u8C46/\u4E3B\u64AD/\u9009\u624B)\u3001\u52A8\u6F2B\u6216\u6E38\u620F\u89D2\u8272\u3001\u865A\u62DF\u4E3B\u64AD\u3001\u5F71\u89C6\u5267\u540D\u573A\u9762\u6216\u70ED\u6897\u539F\u578B\u65F6\uFF0C\u52A1\u5FC5\u5C06\u51C6\u786E\u59D3\u540D/\u89D2\u8272\u540D/\u4F5C\u54C1\u540D\u5199\u5165 name \u6216 keywords\uFF08\u6709\u5B57\u5E55\u6216\u5DF2\u8BA4\u51FA\u5267\u540D\u4E5F\u7EDD\u4E0D\u53EA\u6284\u5B57\uFF0C\u5FC5\u8865\u5177\u4F53\u4EBA\u7269/\u89D2\u8272\u540D\u4E0E\u51FA\u5904\uFF09\uFF1B\u771F\u4EBA\u649E\u8138\u65E0\u961F\u670D/\u5267\u96C6\u94C1\u8BC1\u65F6\u5B81\u5199\u6218\u961F/\u4F5C\u54C1\u540D+\u5916\u8C8C\uFF0C\u4E25\u7981\u5F20\u51A0\u674E\u6234\u9519\u8BA4\u4ED6\u4EBA\u6216\u865A\u62DF\u4E3B\u64AD\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${a}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4EBA\u7269/\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD\uFF1B\u82E5\u5C5E\u77E5\u540D\u70ED\u6897\uFF0C\u52A1\u5FC5\u8865\u51652~4\u4E2A\u804A\u5929\u5E38\u7528\u63A5\u6897\u53E3\u5934\u7985/\u5BF9\u6697\u53F7\u77ED\u8BCD/\u539F\u53F0\u8BCD\u3002","5. lore(\u9009\u586B\uFF0C\u226418\u5B57\uFF0C\u7981\u5FCC\u524D\u7F6E\uFF1B\u666E\u901A\u56FE\u6216\u62FF\u4E0D\u51C6\u5FC5\u7559\u7A7A\u4E25\u7981\u778E\u7F16): \u4EC5\u9AD8\u7F6E\u4FE1\u8BA4\u51FA\u77E5\u540D\u6897/\u53CD\u8BBD/\u5708\u5C42\u9ED1\u6897\u65F6\u586B\u5199\uFF0C\u5148\u628A\u7981\u5FCC/\u8BED\u6C14\u653E\u6700\u524D(\u5982\u201C\u7981\u4E3B\u52A8\u4EC5\u63A5\u6897\uFF1B\u53CD\u8BBD\u5439\u6367\u975E\u771F\u5938\u201D)\u3002",'6. risk(\u9009\u586B\uFF0C\u9ED8\u8BA4"safe"): \u4EC7\u6068\u6781\u7AEF/\u79CD\u65CF\u6B67\u89C6/\u5730\u57DF\u9ED1/\u6076\u6027\u4EBA\u8EAB\u653B\u51FB\u586B"high"\uFF1B\u7C89\u9ED1\u53CD\u8BBD/\u5F3A\u9634\u9633/\u5DF2\u9AD8\u5EA6\u89E3\u6784\u7684\u4F53\u80B2\u6216\u4E9A\u6587\u5316\u6076\u641E\u6897\u586B"edgy"(lore\u4EE5\u201C\u7981\u4E3B\u52A8\u4EC5\u63A5\u6897\uFF1B\u201D\u5F00\u5934)\uFF1B\u666E\u901A\u56FE\u7701\u7565\u3002'];return o&&l.push("[\u7CBE\u51C6\u6A21\u5F0F] \u672C\u6279\u5DF2\u5207\u6362\u9AD8\u6E05\u5927\u683C\u5E03\u5C40\uFF1A\u8BF7\u7EC6\u770B\u6BCF\u683C\u4E94\u5B98\u7279\u5F81\u3001\u670D\u9970/\u961F\u670D\u3001\u80CC\u666F\u9053\u5177\u3001\u89D2\u843D\u6C34\u5370\u4E0E\u5FAE\u5C0F\u5B57\u5E55\uFF0C\u5C3D\u91CF\u7ED9\u51FA\u7CBE\u786E\u7684\u4EBA\u7269/\u89D2\u8272/\u4F5C\u54C1\u540D\u4E0E\u9AD8\u9891\u63A5\u6897\u8BCD\uFF1B\u62FF\u4E0D\u51C6\u65F6\u4F9D\u7136\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\uFF0C\u7EDD\u4E0D\u76F2\u731C\u9519\u8BA4\u3002"),f&&l.push(`[\u4E00\u6B21\u6027\u5708\u5B50\u53C2\u8003] ${f}\u3002\u8BF7\u79EF\u6781\u5728\u8BE5\u5708\u5B50\u8303\u56F4\u5185\u8FA8\u8BA4\u7279\u5F81\u543B\u5408\u7684\u4EBA\u7269\u3001\u89D2\u8272\u4E0E\u5708\u5185\u6897\u5E76\u5199\u5165\u51C6\u786E\u540D\u5B57\uFF1B\u540C\u65F6\u5B88\u4F4F\u53CD\u951A\u70B9\u7EA2\u7EBF\uFF1A\u4EC5\u5BF9\u660E\u663E\u65E0\u5173\u6216\u4EC5\u5916\u89C2\u7565\u4F3C\u7684\u6DF7\u5165\u56FE/\u8DEF\u4EBA\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\u5E76\u7559\u7A7Alore\uFF0C\u4E25\u7981\u786C\u5957\u9519\u8BA4\u3002`),l.push(c,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4(\u666E\u901A\u5B89\u5168\u56FE\u53EF\u7701\u7565lore\u4E0Erisk)\uFF1A[{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),l.join(`
`)}let u=[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2" cells show a gold-bordered enlarged Hero keyframe (top or left) beside the chronological F1->F3 strip\u2014all ONE animated subject (never count multiples); use the Hero frame for crisp faces/text and the strip for motion & caption punchlines.',"2. Identity-first: whenever a cell depicts a recognizable real person (celebrity/idol/streamer/athlete/pro), anime/game character, VTuber, film/TV scene, or known meme, put their accurate name/character/source in name or keywords (never merely copy on-screen captions or stop at only the show name\u2014include the character/actor/figure too); when live-action faces look similar without matching jersey/show proof, prefer team/show + objective appearance rather than misattributing a teammate or VTuber.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${a}.`,"4. keywords: 6-10 space-separated words (person/subject + emotion/text + chat slang; for known memes, include 2-4 real reply catchphrases, slang triggers, or iconic quote words people type in chat).",'5. lore (optional, <=35 chars, boundary FIRST; OMIT for ordinary memes or when unsure\u2014never hallucinate): only for high-confidence memes/irony/subculture jokes, put usage boundary first (e.g., "mirror-only; ironic praise").','6. risk (optional, default "safe"): "high" for hate speech/racism/extremist figures/regional-hate/slurs/direct personal attacks; "edgy" for fandom/hater irony or widely deconstructed dark/sports parody memes (start lore with "mirror-only;"); omit for normal memes.'];return o&&u.push("[Precision mode] Higher-resolution cells provided: inspect faces, jerseys/costumes, props, watermarks, and tiny captions carefully for accurate person/character/source names and real chat slang; stay objective whenever uncertain rather than misattributing."),f&&u.push(`[One-time circle hint] ${f}. Actively identify matching figures, characters, and subculture memes within this circle and put accurate names in name/keywords; uphold ANTI-ANCHORING RULE: NEVER force-fit lookalikes (similar glasses/build), other figures, or ordinary memes\u2014tag them objectively and omit lore.`),u.push(c,'Return ONLY JSON array (omit lore & risk for ordinary safe memes): [{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),u.join(`
`)}function mo(e){let t=String(e||"").trim(),r=t.match(/```(?:json)?\s*([\s\S]*?)```/i),n=r?r[1].trim():t,i=n.indexOf("["),s=n.lastIndexOf("]");if(i===-1||s===-1||s<=i)throw new Error("Model response did not contain a valid JSON array");let o;try{o=JSON.parse(n.slice(i,s+1))}catch{throw new Error("Model response contained malformed JSON")}if(!Array.isArray(o))throw new Error("Model response JSON root was not an array");return o}function Dr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function yo(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function wc(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${ft(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${ft(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function Xt({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:o=fetch,signal:a}){let f;try{f=await o(e,{method:t,headers:r,redirect:"error",signal:a,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(c){throw a?.aborted||c?.name==="AbortError"?Or():new Error(`${i} request failed: ${ft(c?.message||c,s)}`)}if(!f.ok){let c=typeof f.text=="function"?await f.text():"",u=new Error(`${i} HTTP ${f.status}: ${ft(c,s)}`);throw u.status=f.status,u.rawBody=c,u}return wc(f,i,s)}async function Sc({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,thinkingLevel:s="LOW",fetchImpl:o=fetch,signal:a}){let f=String(t||"").trim().replace(/^models\//i,"");if(!f)throw new Error("Model ID is required.");let c=String(i||"").trim().replace(/\/+$/,""),u=`${c}/models/${encodeURIComponent(f)}:generateContent`,l=[{text:r},...n.map(A=>({inline_data:{mime_type:A.mimeType,data:A.base64}}))],d={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},p=xc(c,f),h=mc(f,p),g=String(s||"LOW").toUpperCase(),x=g==="MEDIUM"&&Jt.has(`${p}|MEDIUM`)?"LOW":g,y={temperature:.2,responseMimeType:"application/json",...h?{thinkingConfig:{thinkingLevel:x}}:{}},k,v=1;try{k=await Xt({url:u,headers:d,body:{contents:[{parts:l}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(A){let D=A?.rawBody||A?.message||"";if(h&&A?.status===400&&ao.test(D)&&!a?.aborted)if(x==="MEDIUM"&&!pc.test(D)){gc(p,"MEDIUM"),y.thinkingConfig={thinkingLevel:"LOW"},v=2;try{k=await Xt({url:u,headers:d,body:{contents:[{parts:l}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(j){let B=j?.rawBody||j?.message||"";if(j?.status===400&&ao.test(B)&&!a?.aborted)delete y.thinkingConfig,v=3,k=await Xt({url:u,headers:d,body:{contents:[{parts:l}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),lo(p,!1);else throw j}}else delete y.thinkingConfig,v=2,k=await Xt({url:u,headers:d,body:{contents:[{parts:l}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),lo(p,!1);else throw A}let w=(k?.candidates?.[0]?.content?.parts||[]).filter(A=>!A?.thought).map(A=>A?.text||"").join(""),C=k?.usageMetadata||{},b=Number(C.promptTokenCount||0),_=Number(C.candidatesTokenCount||0)+Number(C.thoughtsTokenCount||0),L;try{L=mo(w)}catch(A){throw new Error(`Gemini API output parse failed: ${ft(A?.message||A,e)}`)}return{items:L,usage:{inputTokens:b,outputTokens:_,totalTokens:Number(C.totalTokenCount||b+_),apiCalls:v}}}async function kc({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=`${i}/chat/completions`,f={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},c=[{type:"text",text:r},...n.map(y=>({type:"image_url",image_url:{url:`data:${y.mimeType};base64,${y.base64}`}}))],u=await Xt({url:a,headers:f,body:{model:t,temperature:.2,messages:[{role:"user",content:c}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:o}),l=u?.choices?.[0]?.message?.content,d=Array.isArray(l)?l.map(y=>typeof y=="string"?y:y?.text||"").join(""):String(l||""),p=u?.usage||{},h=Number(p.prompt_tokens||0),g=Number(p.completion_tokens||0),x;try{x=mo(d)}catch(y){throw new Error(`OpenAI-compatible API output parse failed: ${ft(y?.message||y,e)}`)}return{items:x,usage:{inputTokens:h,outputTokens:g,totalTokens:Number(p.total_tokens||h+g),apiCalls:1}}}function Ec(e,t,r){let n=[],i=[],s=new Set;for(let o of Array.isArray(e)?e:[]){if(!o||typeof o!="object")continue;let a=String(o.id||"").trim();if(!a||!t.has(a)||s.has(a))continue;if([a,o.name,o.category,o.keywords,o.lore,o.risk,o.aiPolicy,o.ai_policy].some(d=>vc(d,r))){i.push(`Sticker ${a}: rejected model output containing credential material`);continue}let f=String(o.name||"").trim(),c=String(o.keywords||"").trim();if(!f||!c){i.push(`Sticker ${a}: model omitted required name or keywords`);continue}let u=gt(o.lore,{stripPlaceholders:!0}),l=en(o.risk);s.add(a),n.push({id:a,name:f,category:String(o.category||"").trim(),keywords:c,...u?{lore:u}:{},...l!=="safe"?{risk:l}:{}})}return{accepted:n,rejectedErrors:i}}async function _c(e,t={}){let r=po(t),n=go(t.contextHint),i=t.fetchImpl||fetch,s=t.signal,o=e.listAll().filter(C=>C.pendingTag);if(o.length===0)return{done:!0,mode:r.tagMode,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Dr()};let a=o.slice(0,r.batchSize),f={},c=a.map(C=>(f[C.id]=C.updatedAt||"",{id:C.id,name:C.name,ext:C.ext,animated:!!C.animated,buffer:e.readMediaBytes(C)})),u=r.tagMode==="precision"?480:400,{pngBuffer:l,sheetItems:d,directItems:p}=Xs(c,{cellSize:u,cols:4}),h=Dr(),g=[],x={manual_only:[],dampen:[]},y=0,k=r.provider==="gemini"?Sc:kc,v=r.tagMode==="precision"?"MEDIUM":"LOW",M=async(C,b,_)=>{let L=bc(C,{lang:r.lang,mode:_,contextHint:n,tagMode:r.tagMode}),A=await k({apiKey:r.apiKey,model:r.model,prompt:L,images:b,baseUrl:r.baseUrl,thinkingLevel:v,fetchImpl:i,signal:s});if(yo(h,A.usage),s?.aborted){if(_==="direct")return g.push("Tagging cancelled before writing WebP batch"),!1;throw Or()}let{accepted:D,rejectedErrors:j}=Ec(A.items,new Set(C.map(B=>B.id)),r.apiKey);if(g.push(...j),D.length>0){let B=e.applyBatchTags(D,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:f});y+=B.updated,g.push(...B.errors),B.safetyProtected?.manual_only?.length&&x.manual_only.push(...B.safetyProtected.manual_only),B.safetyProtected?.dampen?.length&&x.dampen.push(...B.safetyProtected.dampen)}return!0};if(l&&d.length>0){if(s?.aborted)throw Or();await M(d,[{mimeType:"image/png",base64:l.toString("base64")}],"sheet")}for(let C=0;C<p.length;C+=8){if(s?.aborted){if(y>0){g.push("Tagging cancelled before remaining WebP items completed");break}throw Or()}let b=p.slice(C,C+8),_=b.map(L=>({mimeType:Qr(L.ext||"webp"),base64:L.buffer.toString("base64")}));try{if(!await M(b,_,"direct"))break}catch(L){if(y>0||h.apiCalls>0){g.push(ft(L?.message||L,r.apiKey));break}throw L}}let w=e.stats().pendingTag;return{done:w===0,mode:r.tagMode,pendingBefore:o.length,processed:a.length,updated:y,remainingPending:w,errors:g,safetyProtected:x,usage:h}}async function xo(e,t={}){let r=po(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(l=>l.pendingTag).length;if(i===0)return{mode:r.tagMode,totalPending:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Dr()};let s=Math.ceil(i/r.batchSize),o=0,a=0,f=[],c={manual_only:[],dampen:[]},u=Dr();for(let l=0;l<s+2;l++){let d=e.listAll().filter(h=>h.pendingTag).length;if(d===0)break;o++;let p=Math.min(r.batchSize,d);n({batch:o,totalBatches:s,count:p});try{let h=await _c(e,t);if(a+=h.updated,yo(u,h.usage),f.push(...h.errors),h.safetyProtected?.manual_only?.length&&c.manual_only.push(...h.safetyProtected.manual_only),h.safetyProtected?.dampen?.length&&c.dampen.push(...h.safetyProtected.dampen),h.updated===0){h.errors.length===0&&f.push(`Batch ${o}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<p)break}catch(h){f.push(`Batch ${o}: ${ft(h?.message||h,r.apiKey)}`);break}}return{mode:r.tagMode,totalPending:i,updated:a,remainingPending:e.stats().pendingTag,errors:f,safetyProtected:c,usage:u}}import Ic from"node:crypto";import Re from"node:fs";import Lc from"node:os";import nt from"node:path";import{execFileSync as Mo,spawn as Pc}from"node:child_process";import Ac from"node:crypto";function bo(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let o=JSON.parse(e.subarray(16,16+i).toString("utf8")),a=e.subarray(s);return{tree:o,payload:a}}function wo(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function bt(e,t){let{tree:r,payload:n}=bo(e),i=wo(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),o=s+Number(i.size);if(s<0||o>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,o))}function*So(e){for(let t of Object.values(e||{}))t&&t.files?yield*So(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function vo(e){return Ac.createHash("sha256").update(e).digest("hex")}function Cc(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(vo(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=vo(t),r.blocks=n}function ko(e,t){let{tree:r,payload:n}=bo(e),i=new Map;for(let[p,h]of Object.entries(t||{})){let g=wo(r,p);if(!g)throw new Error(`Target entry not found in ASAR: ${p}`);let x=Number(g.offset),y=x+Number(g.size);n.subarray(x,y).equals(h)||i.set(g,{start:x,end:y,data:Buffer.from(h)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([p,h])=>({entry:p,...h})).sort((p,h)=>p.start-h.start),o=[],a=0;for(let p of s){if(p.start<a||p.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");o.push(n.subarray(a,p.start)),o.push(p.data),a=p.end}o.push(n.subarray(a));let f=Buffer.concat(o);for(let p of So(r.files)){let h=Number(p.offset),g=h+Number(p.size),x=0;for(let y of s)if(h>=y.end)x+=y.data.length-(y.end-y.start);else if(h<y.end&&g>y.start&&p!==y.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(p.offset=String(h+x),i.has(p)){let y=i.get(p).data;p.size=y.length,Cc(p,y)}}let c=Buffer.from(JSON.stringify(r),"utf8"),u=c.length+3&-4,l=Buffer.alloc(16);l.writeUInt32LE(4,0),l.writeUInt32LE(u+8,4),l.writeUInt32LE(u+4,8),l.writeUInt32LE(c.length,12);let d=Buffer.alloc(u-c.length);return Buffer.concat([l,c,d,f])}import Pt from"node:fs";import Un from"node:os";import De from"node:path";import{execFileSync as Tc}from"node:child_process";var Zt=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,Qt=`
/* AGY_STICKERS_MAIN_END_V1 */
`,er=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,tr=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function Br(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=De.resolve(t);Pt.existsSync(n)&&Pt.statSync(n).isDirectory()?r.push(De.join(n,"resources","app.asar"),De.join(n,"Contents","Resources","app.asar"),De.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||De.join(Un.homedir(),"AppData","Local");r.push(De.join(n,"Programs","Antigravity","resources","app.asar"),De.join(n,"Programs","antigravity","resources","app.asar"),De.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",De.join(Un.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=Tc("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=De.dirname(Pt.realpathSync(n));r.push(De.join(i,"resources","app.asar"),De.join(De.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",De.join(Un.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(De.basename(n).toLowerCase()==="app.asar"&&Pt.existsSync(n)&&Pt.statSync(n).isFile())return Pt.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function Nr(e){let t=bt(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=bt(e,n),s=De.posix.join(De.posix.dirname(n),"preload.js"),o;try{o=bt(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let a=i.toString("utf8"),f=o.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(a))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!f.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let c=a.includes(Zt.trim())&&a.includes(Qt.trim()),u=f.includes(er.trim())&&f.includes(tr.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:c&&u,partial:c!==u}}function Eo({dataDir:e}){let r=`;(() => {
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
    const isPidAlive = (pid) => {
      if (!Number.isInteger(pid) || pid <= 0) return false;
      try { process.kill(pid, 0); return true; } catch (err) { return err && err.code === 'EPERM'; }
    };

    function withLibraryLockSync(fn) {
      fs.mkdirSync(dataDir, { recursive: true });
      const token = process.pid + '-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10);
      const deadline = Date.now() + 4000;
      let fd = null;
      while (fd === null) {
        try {
          fd = fs.openSync(lockPath, 'wx');
          fs.writeFileSync(fd, process.pid + '\\n' + Date.now() + '\\n' + token + '\\n');
        } catch (err) {
          if (err && err.code === 'EEXIST') {
            try {
              const ownerPid = parseInt(fs.readFileSync(lockPath, 'utf8').split(/\\r?\\n/)[0], 10);
              const st = fs.statSync(lockPath);
              if (ownerPid > 0 && !isPidAlive(ownerPid) && Date.now() - st.mtimeMs > 1000) {
                fs.unlinkSync(lockPath);
                continue;
              }
            } catch {}
            if (Date.now() > deadline) throw new Error('Library lock timed out');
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

    let libCache = { mtimeMs: -1, size: -1, list: [], prefs: {} };
    const mediaLru = new Map();
    let mediaLruBytes = 0;
    const MAX_LRU_BYTES = 48 * 1024 * 1024;
    const MAX_LRU_ITEMS = 512;

    function ensureLibraryCache() {
      try {
        const st = fs.statSync(indexPath);
        if (libCache.mtimeMs === st.mtimeMs && libCache.size === st.size) return libCache;
        const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
        const list = (Array.isArray(doc.stickers) ? doc.stickers : []).map((s) => ({
          id: s.id,
          name: s.name,
          category: s.category || '\u65E5\u5E38\u53CD\u5E94',
          keywords: s.keywords || '',
          lore: s.lore || '',
          ext: s.ext,
          hash: s.hash,
          animated: Boolean(s.animated),
          annotated: Boolean(s.annotated),
          pinned: Boolean(s.pinned),
          useCount: Number(s.useCount || 0),
        }));
        const prefs = doc && typeof doc.prefs === 'object' && doc.prefs ? doc.prefs : {};
        libCache = { mtimeMs: st.mtimeMs, size: st.size, list, prefs };
        return libCache;
      } catch {
        return { mtimeMs: -1, size: -1, list: [], prefs: {} };
      }
    }

    function readMediaUrl(hash, ext) {
      if (!/^[a-f0-9]{64}$/.test(hash) || !MIME[ext]) return null;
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

      electron.ipcMain.handle('agy-stickers:list', (e) => (isTrustedSender(e) ? ensureLibraryCache().list : []));
      electron.ipcMain.handle('agy-stickers:prefs', (e) => (isTrustedSender(e) ? ensureLibraryCache().prefs : {}));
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
})();`;return`${Zt}${r}${Qt}`}var _o=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|doubt|really\?|sure\?|side[- ]?eye|skeptical)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|没毛病|好耶|\bok\b|\bokay\b|\bnice\b|(?<!\bnot\s+)\bgood\b(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|ship it|sounds good|all good|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|yyds|\bgoat\b|awesome|amazing|based|fire|cracked|let (?:him|her|them) cook|peak|cinema)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|speechless|shocked|\bomg\b|no way|insane|unbelievable)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|thank you|\bthx\b|\bty\b|\btysm\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|睡了|困了|下班|\bbye\b|\bcya\b|good ?night|\bgn\b|see ya|sleepy)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","\u665A\u5B89","\u7761\u89C9","bye","wave","goodbye","sleep"]},{match:/(早安|早上好|你好|哈喽|贴贴|抱抱|摸摸|可爱|萌死|\bhi\b|\bhello\b|\bhey\b|good morning|\bgm\b|cute|adorable|hug)/i,expand:["\u65E9\u5B89","\u4F60\u597D","\u6325\u624B","\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","hi","hello","morning","cute","hug","wave"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|crying|panic|cooked|tired|exhausted|this is fine|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|生气|气死|愤怒|炸毛|血压|\bmad\b|angry|rage|tilted|furious|salty|malding)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|hype|let'?s go|lessgo|\blfg\b|cheers|congrats|congratulations|party|celebrate|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|smirk|troll|cheeky|evil|he+he+|popcorn)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|slacking|procrastinat|burnout|overtime|lazy)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]},{match:/(哈基米|hajimi|hakimi)/i,expand:["\u54C8\u57FA\u7C73","\u8702\u871C","\u8D5B\u9A6C\u5A18","\u66FC\u6CE2","\u732B","\u8004\u800B","gemini","\u8001\u5434","\u574F\u732B"],branches:[["\u8702\u871C","\u871C\u7CD6","honey"],["\u8D5B\u9A6C\u5A18","\u66FC\u6CE2","\u4E1C\u6D77\u5E1D\u738B","uma","mambo"],["\u8004\u800B","\u574F\u732B","\u54C8\u6C14","\u732B\u732B","\u5C0F\u732B","\u732B","cat","kitty"],["gemini","\u53CC\u5B50\u5EA7"],["\u8001\u5434"]]}];function Ao(e,t,r,n=5){if(!Array.isArray(t)||t.length===0)return null;let i=String(e||"").replace(/\u200B/g,""),s=i.trim();if(!s)return null;if(i.includes("`")){let I=i.length,E=0,S=0,m=0;for(;E<I;){let P=E===0||i.charCodeAt(E-1)===10;if(!m&&P){let O=E;for(;O<I&&O-E<3&&i.charCodeAt(O)===32;)O++;if(O<I&&i.charCodeAt(O)===96){let Y=0;for(;O+Y<I&&i.charCodeAt(O+Y)===96;)Y++;if(Y>=3){let R=i.indexOf(`
`,O+Y),K=R===-1?I:R;if(!S){S=Y,E=R===-1?I:R+1;continue}let q=O+Y;for(;q<K&&(i.charCodeAt(q)===32||i.charCodeAt(q)===9||i.charCodeAt(q)===13);)q++;if(Y>=S&&q===K){S=0,E=R===-1?I:R+1;continue}}}}if(S){let O=i.indexOf(`
`,E);E=O===-1?I:O+1;continue}if(i.charCodeAt(E)===96){let O=0;for(;E+O<I&&i.charCodeAt(E+O)===96;)O++;m?O===m&&(m=0):m=O,E+=O;continue}E++}if(S||m)return null}let o=i.match(/:([^:\s\r\n`]{1,18})$/);if(o){let I=i.length-o[0].length,E=I>0?i[I-1]:"",S=i.lastIndexOf(`
`,I-1)+1,m=i.slice(S,I),P=I===0||/\s/.test(E)||E.charCodeAt(0)>127,O=/^[A-Za-z0-9_\u0080-\uFFFF]/.test(o[1]),Y=I>0&&!/\s/.test(E)&&/:[^:\s\r\n][^:\r\n]{0,31}$/.test(m.replace(/:[^:\r\n]{1,32}:/g,""));if(P&&O&&!Y){let R=o[1].toLowerCase(),K=[];for(let q=0;q<t.length;q++){let $=t[q],U=$._nameL??($.name||"").toLowerCase(),ee=$._kwL??($.keywords||"").toLowerCase(),X=$._loreL??($.lore||"").toLowerCase(),Z=$._catL??($.category||"").toLowerCase(),ce=0;U===R?ce+=160:U.startsWith(R)?ce+=95:U.includes(R)&&(ce+=65),ee.includes(R)&&(ce+=32),X&&X.includes(R)&&(ce+=26),Z.includes(R)&&(ce+=20),ce>0&&(ce+=$._boost??($.annotated?16:0)+($.pinned?14:0)+Math.min(8,$.useCount||0),K.push({score:ce,sticker:$}))}return K.sort((q,$)=>$.score-q.score),K.length===0?null:{mode:"colon",trigger:o[0],replaceLen:o[0].length,items:K.slice(0,n).map(q=>q.sticker)}}}if(s.length<2||s.length>48||/[\r\n]/.test(s)||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(s)||/:[^:\r\n]{1,32}:\s*$/.test(s))return null;let a=I=>I>=48&&I<=57||I>=97&&I<=122,f=I=>{for(let E=0;E<I.length;E++)if(I.charCodeAt(E)>127)return!1;return I.length>0},c=(I,E)=>{let S=E.length;if(!I||!S||S>I.length)return!1;let m=a(E.charCodeAt(0)),P=E.charCodeAt(S-1),O=!1;if(a(P))if(!E.includes(" ")&&!E.includes("-"))O=S<=3;else{let R=0;for(let K=S-1;K>=0&&a(E.charCodeAt(K));K--)R++;O=R<=3}let Y=0;for(;Y<=I.length-S;){let R=I.indexOf(E,Y);if(R<0)return!1;let K=!m||R===0||!a(I.charCodeAt(R-1)),q=!O||R+S>=I.length||!a(I.charCodeAt(R+S));if(K&&q)return!0;Y=R+1}return!1},u=(I,E)=>!I||!E?!1:f(E)?c(I,E)?!0:E.includes(" ")?c(I,E.replace(/ /g,"-")):E.includes("-")?c(I,E.replace(/-/g," ")):!1:I.includes(E),l=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void"]),d=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u5E2E\u6211","\u770B\u770B","\u4FEE\u6539","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5"]),p=s.replace(/:[^:\r\n]{1,32}:/g," ").trim();if(!p)return null;let h=p.split(/[\r\n，,。.!！;；、]+/).map(I=>I.trim()).filter(Boolean),g=h[h.length-1]||p,x=g.replace(/^[\s"'“”‘’()（）\[\]【】~～]+|[?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),y=x.toLowerCase(),k=y.split(/\s+/).filter(Boolean),v=new Set,M=I=>{let E=String(I||"").trim();E.length<2||E.length>24||!E.includes(" ")&&(l.has(E)||d.has(E))||v.add(E)};if(y.length>=2&&y.length<=24&&M(y),k.length>=2){k.length>=3&&M(k.slice(-3).join(" ")),M(k.slice(-2).join(" "));let I=k[k.length-2],E=k[k.length-1],S=/^(?:not|no|never|don't|dont|isn't|isnt|aren't|arent|ain't|aint)$/.test(I);E.length>=2&&!S&&M(E)}let w=k[k.length-1]||y,C=w;for(;C.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(C);)C=C.slice(0,-1);if(C!==w&&C.length>=2&&C.length<=24&&M(C),/[^\x00-\x7f]/.test(w)){let I=w.match(/[a-z0-9]{2,}/g);if(I)for(let E=0;E<I.length;E++)l.has(I[E])||M(I[E])}let b=new Set,_=new Set;if(/[\u4e00-\u9fa5]/.test(C)){let I=C.slice(-7),E=I.length;if(E>=3){let S=I.slice(-3);/^[\u4e00-\u9fa5]{3}$/.test(S)&&!v.has(S)&&b.add(S)}if(E>=2){let S=I.slice(-2);/^[\u4e00-\u9fa5]{2}$/.test(S)&&!d.has(S)&&!v.has(S)&&b.add(S)}for(let S=0;S<=E-3;S++){let m=I.slice(S,S+3);/^[\u4e00-\u9fa5]{3}$/.test(m)&&!v.has(m)&&!b.has(m)&&_.add(m)}for(let S=0;S<=E-2;S++){let m=I.slice(S,S+2);/^[\u4e00-\u9fa5]{2}$/.test(m)&&!d.has(m)&&!v.has(m)&&!b.has(m)&&_.add(m)}}let L=p.slice(-24),A=new Set,D=[],j=Array.isArray(r)?r:[];for(let I=0;I<j.length;I++){let E=j[I];if(E.match.test(g)||E.match.test(L)){for(let S=0;S<E.expand.length;S++){let m=String(E.expand[S]||"").toLowerCase();(m.length>=2||m.length===1&&m.charCodeAt(0)>127)&&A.add(m)}if(Array.isArray(E.branches)&&E.branches.length>1)for(let S=0;S<E.branches.length;S++){let m=E.branches[S];if(Array.isArray(m)&&m.length>0){let P=[];for(let O=0;O<m.length;O++){let Y=String(m[O]||"").toLowerCase();(Y.length>=2||Y.length===1&&Y.charCodeAt(0)>127)&&P.push(Y)}P.length>0&&D.push(P)}}}}let B=Array.from(v),H=Array.from(b),F=Array.from(_),z=Array.from(A);if(B.length===0&&H.length===0&&F.length===0&&z.length===0)return null;let N=[],G=24;for(let I=0;I<t.length;I++){let E=t[I],S=E._nameL??(E.name||"").toLowerCase(),m=E._kwL??(E.keywords||"").toLowerCase(),P=E._loreL??(E.lore||"").toLowerCase(),O=E._catL??(E.category||"").toLowerCase(),Y=0,R=0,K=0,q=0;for(let T=0;T<B.length;T++){let J=B[T],te=J.includes(" "),Q=J.length>=3;if(S===J)95>Y&&(Y=95);else if(u(S,J)){let se=te?82:Q?68:58;se>Y&&(Y=se)}if(u(m,J)){let se=te?64:Q?50:42;se>R&&(R=se)}if(P&&u(P,J)){let se=te?56:Q?42:36;se>K&&(K=se)}u(O,J)&&24>q&&(q=24)}let $=Y>0||R>0||K>0,U=0,ee=0,X=0;for(let T=0;T<H.length;T++){let J=H[T],te=J.length>=3;if(u(S,J)){let Q=te?52:42;Q>U&&(U=Q)}if(u(m,J)){let Q=te?38:30;Q>ee&&(ee=Q)}if(P&&u(P,J)){let Q=te?34:26;Q>X&&(X=Q)}}let Z=0;for(let T=0;T<F.length;T++){let J=F[T],te=J.length>=3;u(S,J)&&(Z+=te?40:24),u(m,J)&&(Z+=te?30:18),P&&u(P,J)&&(Z+=te?26:16)}Z>64&&(Z=64);let ce=0;for(let T=0;T<z.length;T++){let J=z[T];v.has(J)&&$||(u(S,J)&&(ce+=28),u(m,J)&&(ce+=24),P&&u(P,J)&&(ce+=24),u(O,J)&&(ce+=12))}ce>120&&(ce=120);let Ce=Y+R+K+q+U+ee+X+Z+ce;if(Ce>=G){let T=null;if(D.length>1){T=[];for(let J=0;J<D.length;J++){let te=D[J];for(let Q=0;Q<te.length;Q++){let se=te[Q];if(u(S,se)||u(m,se)||P&&u(P,se)){T.push(J);break}}}}Ce+=E._boost??(E.annotated?18:0)+(E.pinned?14:0)+Math.min(8,E.useCount||0),N.push({score:Ce,sticker:E,directHit:$,hitBranches:T})}}if(N.sort((I,E)=>E.score-I.score),N.length===0)return null;let W;if(D.length>1&&N.length>1){let I=[],E=new Set,S=new Set,m=O=>{if(I.push(O.sticker),E.add(O.sticker),O.hitBranches)for(let Y=0;Y<O.hitBranches.length;Y++)S.add(O.hitBranches[Y])};N[0].directHit&&m(N[0]);let P=[];for(let O=0;O<D.length;O++)if(!S.has(O))for(let Y=0;Y<N.length;Y++){let R=N[Y];if(!E.has(R.sticker)&&R.hitBranches&&R.hitBranches.includes(O)){P.push({b:O,entry:R});break}}P.sort((O,Y)=>Y.entry.score-O.entry.score);for(let O=0;O<P.length&&I.length<n;O++){let{b:Y,entry:R}=P[O];S.has(Y)||E.has(R.sticker)||m(R)}for(let O=0;O<N.length&&I.length<n;O++)E.has(N[O].sticker)||m(N[O]);W=I}else W=N.slice(0,n).map(I=>I.sticker);let ie=x||g;if(ie.length>18)if(k.length>=2){let I=k.slice(-2).join(" ");ie=I.length<=18?I:k[k.length-1].slice(0,18)}else ie=ie.slice(-12);return{mode:"phrase",trigger:ie,replaceLen:h.length===1&&s.length<=16?s.length:0,items:W}}function Mc({mode:e="ipc",baseUrl:t="",token:r="",instanceId:n=""}={}){let i=_o.map(c=>`{ match: ${c.match.toString()}, expand: ${JSON.stringify(c.expand)}${Array.isArray(c.branches)?`, branches: ${JSON.stringify(c.branches)}`:""} }`).join(`,
      `),s=JSON.stringify(Object.fromEntries(hr.map(c=>[c.key,c.en]))),o=e==="http",a=String(n||(o?"sidecar":"ipc"));return`;(() => {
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
      onChanged: (cb) => {
        ipcRenderer.on('agy-stickers:changed', cb);
        return () => {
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
    const matchInlineSuggestionsCore = ${Ao.toString()};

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
        if (prefs && typeof prefs.lang === 'string') {
          prefLang = prefs.lang === 'zh' || prefs.lang === 'en' ? prefs.lang : 'auto';
        }
        syncOverlayLocale();
        if (!Array.isArray(list)) return false;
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
            for (let i = 0; i < curResult.replaceLen; i++) sel.modify('extend', 'backward', 'character');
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
      const res = matchInlineSuggestionsCore(raw, stickers, INLINE_RULES, 5);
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
    const TOKEN_RE = /:([^:\\r\\n]{1,32}):/g;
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
      if (!text || text.indexOf(BACKTICK_CH) === -1) return ranges;
      const n = text.length;
      let i = 0;
      while (i < n) {
        // CommonMark fenced code block at line start (0-3 leading spaces + >=3 backticks; closes on line with >= ticks)
        const atLineStart = i === 0 || text.charCodeAt(i - 1) === 10;
        if (atLineStart) {
          let sp = i;
          while (sp < n && sp - i < 3 && text.charCodeAt(sp) === 32) sp++;
          if (sp < n && text.charCodeAt(sp) === 96) {
            let fTicks = 0;
            while (sp + fTicks < n && text.charCodeAt(sp + fTicks) === 96) fTicks++;
            if (fTicks >= 3) {
              const firstNl = text.indexOf('\\n', sp + fTicks);
              let pos = firstNl === -1 ? n : firstNl + 1;
              let closed = -1;
              while (pos < n) {
                const nextNl = text.indexOf('\\n', pos);
                const endLine = nextNl === -1 ? n : nextNl;
                let cs = pos;
                while (cs < endLine && cs - pos < 3 && text.charCodeAt(cs) === 32) cs++;
                let ct = 0;
                while (cs + ct < endLine && text.charCodeAt(cs + ct) === 96) ct++;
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
            }
          }
        }
        if (text.charCodeAt(i) !== 96) {
          i++;
          continue;
        }
        // Inline code span: exact matching backtick count, never crossing blank lines
        let ticks = 0;
        while (i + ticks < n && text.charCodeAt(i + ticks) === 96) ticks++;
        let j = i + ticks;
        let found = -1;
        while (j < n) {
          if (text.charCodeAt(j) === 10 && j + 1 < n && text.charCodeAt(j + 1) === 10) break;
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
            if (prevBlock && prevBlock !== blk && !joined.endsWith('\\n')) joined += '\\n';
            const start = joined.length;
            joined += val;
            entries.push({ node: ch, start, end: joined.length });
            prevBlock = blk;
          }
        }
      };
      walkNodes(bubble);
      if (joined.indexOf(BACKTICK_CH) === -1) return masks;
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
          if (liveTag === 'ipc' || liveTag.startsWith('ipc:')) {
            if (!liveTag) document.documentElement.setAttribute('data-agy-stickers-overlay', 'ipc');
          } else {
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
})();`}function Co(){return`${er}${Mc({mode:"ipc"})}${tr}`}function To(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),o=e.indexOf(i,s);if(o===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let a=s>0&&e[s-1]===`
`?s-1:s,f=o+i.length,c=f<e.length&&e[f]===`
`?f+1:f;return e.slice(0,a)+e.slice(c)}function jn(e,t,{dataDir:r}={}){let n=Nr(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=To(bt(e,n.mainEntry).toString("utf8"),Zt,Qt),s=To(bt(e,n.preloadEntry).toString("utf8"),er,tr);return ko(e,{[n.mainEntry]:Buffer.from(t==="install"?i+Eo({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+Co():s,"utf8")})}var Io=e=>nt.join(st(e),"desktop-state.json");function Fr(e){let t=Io(e);if(!Re.existsSync(t))return null;try{return JSON.parse(Re.readFileSync(t,"utf8"))}catch{return null}}function Oc(e,t){let r=Io(e);if(!t){try{Re.unlinkSync(r)}catch{}return}Ie(r,JSON.stringify(t,null,2))}var Gn=(e,t,r)=>Oc(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function $n(){if(process.platform!=="win32")return!1;try{return Mo("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var rr=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function Dc(){if(process.platform==="win32"){try{Mo("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&$n();e++)rr(250);rr(450)}}function Bc(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[nt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),nt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[nt.resolve(nt.dirname(e),"..","Antigravity.exe")]:[],nt.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(Re.existsSync(i)){Pc("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var Lo=e=>nt.join(Lc.tmpdir(),`agy-stickers-asar-${Ic.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function zn(e){try{let t=nt.resolve(nt.dirname(e),"..","Info.plist");return Re.existsSync(t)&&Re.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function nr(e,{target:t,dataDir:r,restart:n=!1}={}){let i=st(r),s=Fr(i),o=Br(t||(e==="uninstall"?s?.target:void 0));if(e==="install"&&process.platform==="darwin"&&zn(o))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let a=Re.readFileSync(o),f=jn(a,e,{dataDir:i});if(a.equals(f))return Gn(e,i,o),{changed:!1,target:o};if(n&&process.platform==="win32"){if(Dc(),$n())throw new Error('Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.');for(let u=0;u<20;u++)try{Re.closeSync(Re.openSync(o,"r+"));break}catch(l){if(l&&(l.code==="EBUSY"||l.code==="EPERM"||l.code==="EACCES"))rr(250);else break}}let c=Ne(Lo(o),()=>{let u=Re.readFileSync(o),l=jn(u,e,{dataDir:i});if(u.equals(l))return Gn(e,i,o),{changed:!1,target:o};if(!jn(l,e,{dataDir:i}).equals(l))throw new Error("Patch idempotency check failed; aborted write");try{Ie(o,l)}catch(d){throw d&&(d.code==="EPERM"||d.code==="EACCES"||d.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${o} (${d.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):d}return Gn(e,i,o),{changed:!0,target:o,beforeBytes:u.length,afterBytes:l.length}});return n&&process.platform==="win32"&&Bc(o),c}function ir({target:e,dataDir:t}={}){let r=Fr(t),n;try{n=Br(e||r?.target)}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}return{found:!0,target:n,enabledInState:!!r?.enabled,...Nr(Re.readFileSync(n))}}function Po({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let i=Fr(t),s=Br(e||i?.target),o=Lo(s+":watch"),a;try{a=Re.openSync(o,"wx")}catch{return"already_watching"}let f=Date.now()+n;try{for(;Date.now()<f;){let c=Fr(t);if(!c||c.enabled!==!0)return"disabled";if(!Re.existsSync(s))return"missing";let u=Nr(Re.readFileSync(s));if(!u.compatible)return"incompatible";if(u.installed)return"ok";if($n()){rr(r);continue}try{return nr("install",{target:s,dataDir:t}),"repatched"}catch{rr(r)}}return"timeout"}finally{try{Re.closeSync(a)}catch{}try{Re.unlinkSync(o)}catch{}}}import Oo from"node:fs";import Nc from"node:http";import Fc from"node:os";import Ot from"node:path";var Hu=8*1024*1024,Rc=4*1024*1024;function Hn(e=process.platform,t=process.env,r=Fc.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return Ot.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||Ot.join(r,"AppData","Roaming");return Ot.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return Ot.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||Ot.join(r,".config");return Ot.join(n,"Antigravity","DevToolsActivePort")}function Do({portFile:e=Hn(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!Oo.existsSync(e))return{port:null,source:"missing",portFile:e};let n=Oo.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function Bo(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=!1,s=null,o=(f,c)=>{if(!i)if(i=!0,clearTimeout(a),f){try{s?.destroy()}catch{}n(f)}else r(c)},a=setTimeout(()=>o(new Error("CDP /json/list timed out")),t);s=Nc.get({host:"127.0.0.1",port:e,path:"/json/list"},f=>{if(f.statusCode!==200)return f.resume(),o(new Error(`CDP /json/list returned HTTP ${f.statusCode}`));let c=[],u=0,l=!1;f.on("data",d=>{if(u+=d.length,u>Rc)return f.destroy(),o(new Error("CDP /json/list exceeded 4 MiB limit"));c.push(d)}),f.on("aborted",()=>o(new Error("CDP /json/list response aborted"))),f.on("error",d=>o(d)),f.on("end",()=>{l=!0;try{let d=JSON.parse(Buffer.concat(c).toString("utf8"));o(null,Array.isArray(d)?d:[])}catch(d){o(d)}}),f.on("close",()=>{l||o(new Error("CDP /json/list connection closed prematurely"))})}),s.on("error",f=>o(f))})}var Yn=oe.dirname(Uc(import.meta.url)),or={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). It removes itself automatically as soon as you import your first memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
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
Also remove your local sticker library & index at ${e}? (Default: Y clean wipe; enter N to keep your memes) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${qr} (MIT License \xB7 by Vort3x)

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
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u5F7B\u5E95\u6E05\u7A7A\u4E0D\u7559\u5783\u573E\uFF1B\u5982\u9700\u4FDD\u7559\u8BF7\u8F93\u5165 N) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${qr} (MIT License \xB7 by Vort3x)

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
`}};function Ro(){for(let e of[oe.resolve(Yn,".."),oe.resolve(Yn,"..","..")])if(re.existsSync(oe.join(e,"plugin.json")))return e;return oe.resolve(Yn,"..")}function Dt(){return oe.join(Wn.homedir(),".gemini","config","plugins","agy-stickers")}function Uo(e,t){if(re.statSync(e).isDirectory()){re.mkdirSync(t,{recursive:!0});for(let r of re.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||Uo(oe.join(e,r),oe.join(t,r))}else re.mkdirSync(oe.dirname(t),{recursive:!0}),re.copyFileSync(e,t)}function jc(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let o=e[n+1];r[i.slice(2)]=o&&!o.startsWith("--")?(n++,o):!0}}return{pos:t,flags:r}}function jo(){return String(process.execPath||"").trim()||"node"}function qn(e){try{return re.lstatSync(e)}catch{return null}}function No(e){try{re.unlinkSync(e)}catch(t){if(process.platform==="win32"&&(t?.code==="EPERM"||t?.code==="EISDIR"))re.rmdirSync(e);else throw t}}var Gc=/^(?:@?"(?:[^"]|"\^%")*"|call\s+"[^"]+"|'(?:[^']|'\\'')*'|[^\s"'=]+)\s+((?:\.[\\/])?dist[\\/]hook\.mjs(?:\s+.*)?)$/;function $c(e,t,{pinHooks:r=!0}={}){let n=jo(),i=JSON.parse(re.readFileSync(t,"utf8"));if(i?.mcpServers&&typeof i.mcpServers=="object")for(let[o,a]of Object.entries(i.mcpServers))a&&typeof a=="object"&&(a.command==="node"||o==="agy_stickers")&&(a.command=n);if(re.writeFileSync(oe.join(e,"mcp_config.json"),JSON.stringify(i,null,2)+`
`,"utf8"),r){let o=oe.join(e,"hooks.json");if(re.existsSync(o)){let a=JSON.parse(re.readFileSync(o,"utf8"));for(let f of Object.values(a||{}))if(!(!f||typeof f!="object")){for(let c of Object.values(f))if(Array.isArray(c))for(let u of c){if(!u||typeof u!="object"||typeof u.command!="string")continue;let l=u.command.match(/^node\s+(.+)$/),d=l?null:u.command.match(Gc),p=l?l[1]:d?d[1]:null;p&&(u.command=hi(n,p))}}re.writeFileSync(o,JSON.stringify(a,null,2)+`
`,"utf8")}}let s=oe.join(e,"sidecars","agy_stickers","sidecar.json");if(re.existsSync(s))try{let o=JSON.parse(re.readFileSync(s,"utf8"));o&&typeof o=="object"&&typeof o.command=="string"&&Array.isArray(o.args)&&o.args.some(a=>String(a).includes("sidecar.mjs"))&&(o.command=n,re.writeFileSync(s,JSON.stringify(o,null,2)+`
`,"utf8"))}catch{}}function Go(e,{lang:t,dataDir:r}={}){let n=or[ze(t)],i=Ro();if(!re.existsSync(oe.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=oe.resolve(e||Dt()),o=Yr(i,s),a=o&&re.existsSync(oe.join(s,".git"));if(!o){let c=["plugin.json","hooks.json","agy-market.json","LICENSE","SECURITY.md","README.md","README.zh-CN.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(re.existsSync(s)&&re.readdirSync(s).length>0){let l=!1,d=oe.join(s,"plugin.json");if(re.existsSync(d))try{l=JSON.parse(re.readFileSync(d,"utf8"))?.name==="agy-stickers"}catch{}if(!l)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}re.mkdirSync(s,{recursive:!0});for(let u of c){let l=oe.join(i,u);if(!re.existsSync(l))continue;let d=oe.join(s,u);re.existsSync(d)&&re.rmSync(d,{recursive:!0,force:!0}),Uo(l,d)}try{let u=oe.join(s,"plugin.json");if(re.existsSync(u)){let l=JSON.parse(re.readFileSync(u,"utf8"));l.displayName=ze(t)==="zh"?"\u4E2A\u4EBA\u8868\u60C5\u5E93":"AGY Stickers",re.writeFileSync(u,JSON.stringify(l,null,2)+`
`,"utf8")}}catch{}}let f=[oe.join(i,"assets","mcp.template.json"),oe.join(i,"mcp_config.json")].find(c=>re.existsSync(c));if(!f)throw new Error(n.missingMcpTpl);$c(s,f,{pinHooks:!a});try{new yt(st(r)).ensureStarterSeeded(s,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(o?n.alreadyInTarget(s):n.coreInstalled(s)),console.log(n.nextStep)}async function Rr(e,t=!0){if(!process.stdin.isTTY)return t;let{createInterface:r}=await import("node:readline/promises"),n=r({input:process.stdin,output:process.stdout});try{let i=(await n.question(e)).trim().toLowerCase();return i?i==="y"||i==="yes":t}finally{n.close()}}async function zc({targetDir:e,target:t,dataDir:r,configPath:n,coreOnly:i=!1,lang:s}={}){let o=or[ze(s)];if(console.log(o.step1Core),Go(e,{lang:s,dataDir:r}),i||!process.stdin.isTTY)return;let a=ir({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(o.noDesktopCompat);if(process.platform==="darwin"&&zn(a.target)){if(console.log(o.macFuseSkip),await Rr(o.qMacSidecarEnable,!1)){let c=Yo(e,{configPath:n});console.log(o.sidecarEnabled(c))}return}if(a.installed)console.log(o.qDesktopRefresh);else if(console.log(o.step2Intro),console.log(process.platform==="win32"?o.step2WinNote:o.step2UnixNote),!await Rr(o.qDesktopEnable,!0))return console.log(o.desktopSkipped);let f=nr("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(f.changed?o.desktopWritten(f.target):o.desktopUpToDate(f.target)),process.platform!=="win32"&&console.log(o.restartHint)}function Fo(e,t){let r=oe.resolve(String(e||"")),n=qn(r);if(!n)return;let i=d=>process.platform==="win32"?d.toLowerCase():d,s=oe.resolve(Wn.homedir()),o=ht(s),a=ht(process.cwd()),f=Array.from(new Set([i(s),i(o),i(a)])),c=d=>{let p=i(d),h=i(oe.parse(d).root),g=oe.sep,x=p.endsWith(g)?p:p+g;return p===h?!0:f.some(y=>p===y||y.startsWith(x))};if(n.isSymbolicLink()){let d=i(r)===i(oe.parse(r).root)?r:oe.join(ht(oe.dirname(r)),oe.basename(r));if(c(d))throw new Error(`Refusing to unlink protected symlink path: ${d}`);let p=oe.basename(d).toLowerCase(),h=oe.resolve(o,".gemini","config","plugins","agy-stickers"),g=oe.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),x=t==="plugin"?i(d)===i(h):i(d)===i(g),y=!1;if(t==="plugin"){let k=oe.join(r,"plugin.json");if(re.existsSync(k))try{y=JSON.parse(re.readFileSync(k,"utf8"))?.name==="agy-stickers"}catch{}}else if(t==="data"){let k=oe.join(r,"library.json");if(y=re.existsSync(oe.join(r,"desktop-state.json")),!y&&re.existsSync(k))try{y=Array.isArray(JSON.parse(re.readFileSync(k,"utf8"))?.stickers)}catch{}}if(p!=="agy-stickers"&&!x&&!y)throw new Error(`Refusing to unlink "${d}": not a recognized agy-stickers ${t} path`);return}let u=ht(r);if(c(u))throw new Error(`Refusing to recursively remove protected path: ${u}`);let l=oe.basename(u).toLowerCase();if(t==="plugin"){let d=!1,p=oe.join(u,"plugin.json");if(re.existsSync(p))try{d=JSON.parse(re.readFileSync(p,"utf8"))?.name==="agy-stickers"}catch{}if(l!=="agy-stickers"&&!d)throw new Error(`Refusing to remove "${u}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let d=oe.join(u,"library.json"),p=re.existsSync(oe.join(u,"desktop-state.json"));if(!p&&re.existsSync(d))try{p=Array.isArray(JSON.parse(re.readFileSync(d,"utf8"))?.stickers)}catch{}let h=oe.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),g=i(u)===i(h);if(l!=="agy-stickers"&&!p&&!g)throw new Error(`Refusing to purge "${u}": not a recognized agy-stickers data directory`)}}function Hc(e){return Yr(e||Dt(),Dt())}function Kn(e,t){return!!t||Hc(e)}function $o(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,configPath:i,lang:s}={}){let o=or[ze(s)],a=oe.resolve(e||Dt()),f=Kn(a,i),c=qn(a);if(c?(Fo(a,"plugin"),c.isSymbolicLink()?No(a):re.rmSync(a,{recursive:!0,force:!0}),console.log(o.uninstalledDir(a))):console.log(o.notInstalled(a)),f)try{Vn(Ur(i),!1)}catch{}let u=st(n),l=qn(u);r?l&&(Fo(u,"data"),l.isSymbolicLink()?No(u):re.rmSync(u,{recursive:!0,force:!0}),console.log(o.purgedData(u))):re.existsSync(u)&&(console.log(o.keptData(u)),!t&&re.existsSync(oe.join(u,"desktop-state.json"))&&console.log(o.desktopStillActive))}async function Yc({targetDir:e,target:t,dataDir:r,configPath:n,purgeFlag:i,keepDataFlag:s,lang:o}={}){let a=or[ze(o)],f=!1,c=ir({target:t,dataDir:r});if(c.found&&c.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Rr(a.qUninstDesktop,!0))){let d=nr("uninstall",{target:t||c.target,dataDir:r,restart:process.platform==="win32"});console.log(d.changed?a.desktopRestored(d.target):a.desktopAlreadyStock(d.target)),f=!0}let u=st(r),l=!1;i?l=!0:!s&&re.existsSync(u)&&process.stdin.isTTY&&(l=await Rr(a.qPurgeData(u),!0)),$o(e,{silentDesktopHint:f,purgeData:l,dataDir:r,configPath:n,lang:o})}function Ve(e,t="",r=!1){if(e===void 0)return r;if(e===!0||e===!1)return e;let n=String(e).trim().toLowerCase();if(n==="true"||n==="1"||n==="yes"||n==="on")return!0;if(n==="false"||n==="0"||n==="no"||n==="off"||n==="")return!1;throw new Error(`Invalid boolean value for --${t}: "${e}"`)}function Ur(e){return oe.resolve(e||oe.join(Wn.homedir(),".gemini","config","config.json"))}function zo(e){let t=oe.resolve(e||Dt()),r=oe.join(t,"plugin.json");if(!re.existsSync(r))throw new Error(`Plugin is not installed at "${t}". Run "node dist/cli.mjs install" first.`);let n=null;try{n=JSON.parse(re.readFileSync(r,"utf8"))}catch{}if(n?.name!=="agy-stickers")throw new Error(`Refusing operation on "${t}": not a recognized agy-stickers plugin directory`);return t}var sr="agy-stickers/agy_stickers";function Ho(e){if(!re.existsSync(e))return{exists:!1,data:{},valid:!0};try{let t=JSON.parse(re.readFileSync(e,"utf8"));return!t||typeof t!="object"||Array.isArray(t)?{exists:!0,data:null,valid:!1}:{exists:!0,data:t,valid:!0}}catch{return{exists:!0,data:null,valid:!1}}}function Vn(e,t){let r=Ho(e);if(!r.valid)throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${e}`);let n=r.data||{};return t?((!n.sidecars||typeof n.sidecars!="object"||Array.isArray(n.sidecars))&&(n.sidecars={}),n.sidecars[sr]={...n.sidecars[sr]||{},enabled:!0},Ie(e,JSON.stringify(n,null,2)+`
`),!0):n.sidecars&&typeof n.sidecars=="object"&&Object.prototype.hasOwnProperty.call(n.sidecars,sr)?(delete n.sidecars[sr],Ie(e,JSON.stringify(n,null,2)+`
`),!0):!1}function Jn(e){let t=oe.resolve(e||Dt());return{dest:t,dir:oe.join(t,"sidecars","agy_stickers"),file:oe.join(t,"sidecars","agy_stickers","sidecar.json")}}function Yo(e,{configPath:t}={}){let r=Ro(),n=zo(e),{dir:i,file:s}=Jn(n),o=[oe.join(n,"assets","sidecar.template.json"),oe.join(r,"assets","sidecar.template.json")].find(f=>re.existsSync(f));if(!o)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");re.mkdirSync(i,{recursive:!0});let a=JSON.parse(re.readFileSync(o,"utf8"));return a&&typeof a=="object"&&a.command==="node"&&(a.command=jo()),re.writeFileSync(s,JSON.stringify(a,null,2)+`
`,"utf8"),Kn(n,t)&&Vn(Ur(t),!0),s}function qc(e,{configPath:t}={}){let r=zo(e),{dir:n,file:i}=Jn(r),s=Kn(r,t)?Vn(Ur(t),!1):!1,o=!1;re.existsSync(i)&&(re.unlinkSync(i),o=!0);try{re.existsSync(n)&&re.readdirSync(n).length===0&&re.rmdirSync(n)}catch{}let a=oe.join(r,"sidecars");try{re.existsSync(a)&&re.readdirSync(a).length===0&&re.rmdirSync(a)}catch{}return{removed:o||s,dest:i}}async function Wc({targetDir:e,target:t,dataDir:r,configPath:n}={}){let{file:i}=Jn(e),s=re.existsSync(i),o=Ur(n),a=Ho(o),f=!!(a.valid&&a.data?.sidecars?.[sr]?.enabled===!0),c=Do({portFile:Hn()}),u=!1;if(c.port)try{await Bo(c.port,{timeoutMs:800}),u=!0}catch{}let l=ir({target:t,dataDir:r});return{installed:s,enabledInConfig:f,enabled:s&&f,sidecarConfigPath:i,globalConfigPath:o,devToolsPortFile:c.portFile,devToolsPort:c.port,portSource:c.source,cdpReachable:u,asarInstalled:!!l.installed}}var ut=e=>console.log(JSON.stringify(e,null,2));async function Kc(){if((Number(String(process.versions?.node||"0").split(".")[0])||0)<20)throw new Error(`Node.js 20+ is required (found v${process.versions?.node||"unknown"}). Please upgrade from https://nodejs.org/`);let{pos:t,flags:r}=jc(process.argv.slice(2)),n=t[0],i=r.lang,s=or[ze(i)];if(!n||n==="help"||r.help)return console.log(s.help);let o=r["data-dir"];if(n==="install")return Ve(r.interactive,"interactive")?zc({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,coreOnly:Ve(r["core-only"],"core-only"),lang:i}):Go(r.dir,{lang:i,dataDir:o});if(n==="uninstall")return Ve(r.interactive,"interactive")?Yc({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,purgeFlag:Ve(r.purge,"purge"),keepDataFlag:Ve(r["keep-data"],"keep-data"),lang:i}):$o(r.dir,{purgeData:Ve(r.purge,"purge"),dataDir:o,configPath:r.config,lang:i});if(n==="desktop"){let f=t[1],c=r.target,u=Ve(r.restart,"restart");if(f==="install"||f==="uninstall"){let l=nr(f,{target:c,dataDir:o,restart:u}),d=f==="install"?l.changed?s.desktopWritten(l.target):s.desktopUpToDate(l.target):l.changed?s.desktopRestored(l.target):s.desktopAlreadyStock(l.target);console.log(d),u||console.log(s.restartHint);return}if(f==="status")return ut(ir({target:c,dataDir:o}));if(f==="watch")return void Po({target:c,dataDir:o});if(f==="sidecar-enable"){let l=Yo(r.dir,{configPath:r.config});return console.log(s.sidecarEnabled(l))}if(f==="sidecar-disable"){let l=qc(r.dir,{configPath:r.config});return console.log(l.removed?s.sidecarDisabled(l.dest):s.sidecarNotEnabled(l.dest))}if(f==="sidecar-status")return ut(await Wc({targetDir:r.dir,target:c,dataDir:o,configPath:r.config}));throw new Error(`Unknown desktop subcommand: ${f}`)}if(n==="doctor"){let f=Ve(r.repair,"repair"),c=new yt(o,{createDirs:f}).doctor({repair:f});ut(c),c.healthy||(process.exitCode=1);return}if(n==="stats"){let f=new yt(o,{createDirs:!1});return ut({dataDir:f.dataDir,...f.stats()})}let a=new yt(o);if(n==="import-folder"){if(!t[1])throw new Error("Please specify a local folder path");return ut(oo(a,t[1],{recursive:!Ve(r["no-recursive"],"no-recursive"),dedupePerceptual:!Ve(r["no-dedupe"],"no-dedupe"),limit:Number(r.limit)||300}))}if(n==="import-pack"){if(!t[1])throw new Error("Please specify a ZIP pack path");return ut(io(a,re.readFileSync(oe.resolve(t[1]))))}if(n==="export-pack")return ut(no(a,{outPath:r.out}));if(n==="auto-tag"){let f="fast";if(r.mode!==void 0){if(typeof r.mode!="string")throw new Error('Missing value for --mode. Expected "fast" or "precision".');let l=r.mode.trim().toLowerCase();if(l!=="fast"&&l!=="precision")throw new Error(`Invalid --mode value: "${r.mode}". Expected "fast" or "precision".`);f=l}let c;if(r["batch-size"]!==void 0){let l=r["batch-size"];if(typeof l!="string"||!/^\d+$/.test(l.trim()))throw new Error(`Invalid --batch-size value: "${l}". Expected an integer from 1 to 16.`);let d=Number(l.trim());if(d<1||d>16)throw new Error(`Invalid --batch-size value: "${l}". Expected an integer from 1 to 16.`);c=d}let u=await xo(a,{provider:r.provider||(r["env-key"]?"":"gemini"),keySource:r["env-key"]?"env":Ve(r["no-key"],"no-key")?"none":"auto",envKeyName:r["env-key"]||"",apiKey:r["api-key"],baseUrl:r["base-url"],model:r.model,lang:ze(i),mode:f,...c!==void 0?{batchSize:c}:{},contextHint:typeof r["context-hint"]=="string"?r["context-hint"]:"",onProgress:l=>console.log(s.batchProgress(l))});ut(u),(u.errors.length>0||u.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${n}`)}Kc().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
