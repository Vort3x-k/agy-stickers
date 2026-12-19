#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var $o=Object.create;var ci=Object.defineProperty;var Ho=Object.getOwnPropertyDescriptor;var Yo=Object.getOwnPropertyNames;var qo=Object.getPrototypeOf,Wo=Object.prototype.hasOwnProperty;var De=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var we=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Ko=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Yo(t))!Wo.call(e,i)&&i!==r&&ci(e,i,{get:()=>t[i],enumerable:!(n=Ho(t,i))||n.enumerable});return e};var jr=(e,t,r)=>(r=e!=null?$o(qo(e)):{},Ko(t||!e||!e.__esModule?ci(r,"default",{value:e,enumerable:!0}):r,e));var pn=we((Sf,Ri)=>{"use strict";var ja=De("util"),Fi=De("stream"),We=Ri.exports=function(){Fi.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};ja.inherits(We,Fi);We.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};We.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};We.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};We.prototype.destroySoon=We.prototype.end;We.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};We.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};We.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};We.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};We.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var mn=we(gn=>{"use strict";var lt=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];gn.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,o=(t-i)/8;for(let a=0;a<lt.length;a++){let l=lt[a],f=s*l.x.length,u=o*l.y.length;for(let c=0;c<l.x.length&&l.x[c]<n;c++)f++;for(let c=0;c<l.y.length&&l.y[c]<i;c++)u++;f>0&&u>0&&r.push({width:f,height:u,index:a})}return r};gn.getInterlaceIterator=function(e){return function(t,r,n){let i=t%lt[n].x.length,s=(t-i)/lt[n].x.length*8+lt[n].x[i],o=r%lt[n].y.length,a=(r-o)/lt[n].y.length*8+lt[n].y[o];return s*4+a*e*4}}});var yn=we((Ef,Ui)=>{"use strict";Ui.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),o=Math.abs(i-r),a=Math.abs(i-n);return s<=o&&s<=a?t:o<=a?r:n}});var xn=we((_f,Gi)=>{"use strict";var Ga=mn(),za=yn();function ji(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var It=Gi.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,o=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let a=Ga.getImagePasses(r,n);for(let l=0;l<a.length;l++)this._images.push({byteWidth:ji(a[l].width,s,o),height:a[l].height,lineIndex:0})}else this._images.push({byteWidth:ji(r,s,o),height:n,lineIndex:0});o===8?this._xComparison=s:o===16?this._xComparison=s*2:this._xComparison=1};It.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};It.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let o=e[1+s],a=s>i?t[s-n]:0;t[s]=o+a}};It.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],o=n?n[i]:0;t[i]=s+o}};It.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],l=s?s[o]:0,f=o>i?t[o-n]:0,u=Math.floor((f+l)/2);t[o]=a+u}};It.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],l=s?s[o]:0,f=o>i?t[o-n]:0,u=o>i&&s?s[o-n]:0,c=za(f,l,u);t[o]=a+c}};It.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var Hi=we((Af,$i)=>{"use strict";var $a=De("util"),zi=pn(),Ha=xn(),Ya=$i.exports=function(e){zi.call(this);let t=[],r=this;this._filter=new Ha(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};$a.inherits(Ya,zi)});var Mt=we((Cf,Yi)=>{"use strict";Yi.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var wn=we((Tf,qi)=>{"use strict";var vn=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;vn[e]=t}})();var bn=qi.exports=function(){this._crc=-1};bn.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=vn[(this._crc^e[t])&255]^this._crc>>>8;return!0};bn.prototype.crc32=function(){return this._crc^-1};bn.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=vn[(t^e[r])&255]^t>>>8;return t^-1}});var Sn=we((If,Wi)=>{"use strict";var Te=Mt(),qa=wn(),Me=Wi.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Te.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Te.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Te.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Te.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Te.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Te.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Me.prototype.start=function(){this.read(Te.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Me.prototype._parseSignature=function(e){let t=Te.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Me.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Te.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new qa,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Me.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Me.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Me.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Me.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Me.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],o=e[11],a=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Te.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(o!==0){this.error(new Error("Unsupported filter method"));return}if(a!==0&&a!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let l=Te.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!a,palette:!!(i&Te.COLORTYPE_PALETTE),color:!!(i&Te.COLORTYPE_COLOR),alpha:!!(i&Te.COLORTYPE_ALPHA),bpp:l,colorType:i}),this._handleChunkEnd()};Me.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Me.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Me.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Me.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Te.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Te.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Te.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Me.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Me.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Te.GAMMA_DIVISION),this._handleChunkEnd()};Me.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Me.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Te.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Me.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Me.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var kn=we(Vi=>{"use strict";var Ki=mn(),Wa=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],Ka=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function Va(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let o,a,l,f,u,c,d,p;switch(t){default:throw new Error("unrecognised depth");case 16:d=e[n],n++,r.push((s<<8)+d);break;case 4:d=s&15,p=s>>4,r.push(p,d);break;case 2:u=s&3,c=s>>2&3,d=s>>4&3,p=s>>6&3,r.push(p,d,c,u);break;case 1:o=s&1,a=s>>1&1,l=s>>2&1,f=s>>3&1,u=s>>4&1,c=s>>5&1,d=s>>6&1,p=s>>7&1,r.push(p,d,c,u,f,l,a,o);break}}return{get:function(s){for(;r.length<s;)i();let o=r.slice(0,s);return r=r.slice(s),o},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function Ja(e,t,r,n,i,s){let o=e.width,a=e.height,l=e.index;for(let f=0;f<a;f++)for(let u=0;u<o;u++){let c=r(u,f,l);Wa[n](t,i,c,s),s+=n}return s}function Xa(e,t,r,n,i,s){let o=e.width,a=e.height,l=e.index;for(let f=0;f<a;f++){for(let u=0;u<o;u++){let c=i.get(n),d=r(u,f,l);Ka[n](t,c,d,s)}i.resetAfterLine()}}Vi.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,o=t.interlace,a;i!==8&&(a=Va(e,i));let l;i<=8?l=Buffer.alloc(r*n*4):l=new Uint16Array(r*n*4);let f=Math.pow(2,i)-1,u=0,c,d;if(o)c=Ki.getImagePasses(r,n),d=Ki.getInterlaceIterator(r,n);else{let p=0;d=function(){let h=p;return p+=4,h},c=[{width:r,height:n}]}for(let p=0;p<c.length;p++)i===8?u=Ja(c[p],l,d,s,e,u):Xa(c[p],l,d,s,a,f);if(i===8){if(u!==e.length)throw new Error("extra data found")}else a.end();return l}});var En=we((Lf,Ji)=>{"use strict";function Za(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let l=i[e[s]];if(!l)throw new Error("index "+e[s]+" not in palette");for(let f=0;f<4;f++)t[s+f]=l[f];s+=4}}function Qa(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let l=!1;if(i.length===1?i[0]===e[s]&&(l=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(l=!0),l)for(let f=0;f<4;f++)t[s+f]=0;s+=4}}function el(e,t,r,n,i){let s=255,o=Math.pow(2,i)-1,a=0;for(let l=0;l<n;l++)for(let f=0;f<r;f++){for(let u=0;u<4;u++)t[a+u]=Math.floor(e[a+u]*s/o+.5);a+=4}}Ji.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,o=t.colorType,a=t.transColor,l=t.palette,f=e;return o===3?Za(e,f,i,s,l):(a&&Qa(e,f,i,s,a),n!==8&&!r&&(n===16&&(f=Buffer.alloc(i*s*4)),el(e,f,i,s,n))),f}});var Qi=we((Pf,Zi)=>{"use strict";var tl=De("util"),_n=De("zlib"),Xi=pn(),rl=Hi(),nl=Sn(),il=kn(),sl=En(),Qe=Zi.exports=function(e){Xi.call(this),this._parser=new nl(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};tl.inherits(Qe,Xi);Qe.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};Qe.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=_n.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,_n.Z_MIN_CHUNK);this._inflate=_n.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(a){i&&s(a)}),this._filter.on("complete",this._complete.bind(this));let o=this._filter.write.bind(this._filter);this._inflate.on("data",function(a){i&&(a.length>i&&(a=a.slice(0,i)),i-=a.length,o(a))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};Qe.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new rl(this._bitmapInfo)};Qe.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};Qe.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};Qe.prototype._simpleTransparency=function(){this._metaData.alpha=!0};Qe.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};Qe.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};Qe.prototype._complete=function(e){if(this.errord)return;let t;try{let r=il.dataToBitMap(e,this._bitmapInfo);t=sl(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var ts=we((Of,es)=>{"use strict";var Ye=Mt();es.exports=function(e,t,r,n){let i=[Ye.COLORTYPE_COLOR_ALPHA,Ye.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let h=(function(){let v=new ArrayBuffer(2);return new DataView(v).setInt16(0,256,!0),new Int16Array(v)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&h)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),o=255,a=Ye.COLORTYPE_TO_BPP_MAP[n.inputColorType];a===4&&!n.inputHasAlpha&&(a=3);let l=Ye.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(o=65535,l*=2);let f=Buffer.alloc(t*r*l),u=0,c=0,d=n.bgColor||{};d.red===void 0&&(d.red=o),d.green===void 0&&(d.green=o),d.blue===void 0&&(d.blue=o);function p(){let h,v,m,g=o;switch(n.inputColorType){case Ye.COLORTYPE_COLOR_ALPHA:g=s[u+3],h=s[u],v=s[u+1],m=s[u+2];break;case Ye.COLORTYPE_COLOR:h=s[u],v=s[u+1],m=s[u+2];break;case Ye.COLORTYPE_ALPHA:g=s[u+1],h=s[u],v=h,m=h;break;case Ye.COLORTYPE_GRAYSCALE:h=s[u],v=h,m=h;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(g/=o,h=Math.min(Math.max(Math.round((1-g)*d.red+g*h),0),o),v=Math.min(Math.max(Math.round((1-g)*d.green+g*v),0),o),m=Math.min(Math.max(Math.round((1-g)*d.blue+g*m),0),o))),{red:h,green:v,blue:m,alpha:g}}for(let h=0;h<r;h++)for(let v=0;v<t;v++){let m=p(s,u);switch(n.colorType){case Ye.COLORTYPE_COLOR_ALPHA:case Ye.COLORTYPE_COLOR:n.bitDepth===8?(f[c]=m.red,f[c+1]=m.green,f[c+2]=m.blue,i&&(f[c+3]=m.alpha)):(f.writeUInt16BE(m.red,c),f.writeUInt16BE(m.green,c+2),f.writeUInt16BE(m.blue,c+4),i&&f.writeUInt16BE(m.alpha,c+6));break;case Ye.COLORTYPE_ALPHA:case Ye.COLORTYPE_GRAYSCALE:{let g=(m.red+m.green+m.blue)/3;n.bitDepth===8?(f[c]=g,i&&(f[c+1]=m.alpha)):(f.writeUInt16BE(g,c),i&&f.writeUInt16BE(m.alpha,c+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}u+=a,c+=l}return f}});var is=we((Df,ns)=>{"use strict";var rs=yn();function ol(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function al(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function ll(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=e[t+o]-a;n[i+o]=l}}function cl(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=e[t+s]-o;i+=Math.abs(a)}return i}function fl(e,t,r,n,i){for(let s=0;s<r;s++){let o=t>0?e[t+s-r]:0,a=e[t+s]-o;n[i+s]=a}}function ul(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let o=t>0?e[s-r]:0,a=e[s]-o;n+=Math.abs(a)}return n}function dl(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=t>0?e[t+o-r]:0,f=e[t+o]-(a+l>>1);n[i+o]=f}}function hl(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,l=e[t+s]-(o+a>>1);i+=Math.abs(l)}return i}function pl(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=t>0?e[t+o-r]:0,f=t>0&&o>=s?e[t+o-(r+s)]:0,u=e[t+o]-rs(a,l,f);n[i+o]=u}}function gl(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,l=t>0&&s>=n?e[t+s-(r+n)]:0,f=e[t+s]-rs(o,a,l);i+=Math.abs(f)}return i}var ml={0:ol,1:ll,2:fl,3:dl,4:pl},yl={0:al,1:cl,2:ul,3:hl,4:gl};ns.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let o=t*i,a=0,l=0,f=Buffer.alloc((o+1)*r),u=s[0];for(let c=0;c<r;c++){if(s.length>1){let d=1/0;for(let p=0;p<s.length;p++){let h=yl[s[p]](e,l,o,i);h<d&&(u=s[p],d=h)}}f[a]=u,a++,ml[u](e,l,o,f,a,i),a+=o,l+=o}return f}});var An=we((Bf,ss)=>{"use strict";var Ne=Mt(),xl=wn(),vl=ts(),bl=is(),wl=De("zlib"),ct=ss.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||wl.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:Ne.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:Ne.COLORTYPE_COLOR_ALPHA,[Ne.COLORTYPE_GRAYSCALE,Ne.COLORTYPE_COLOR,Ne.COLORTYPE_COLOR_ALPHA,Ne.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([Ne.COLORTYPE_GRAYSCALE,Ne.COLORTYPE_COLOR,Ne.COLORTYPE_COLOR_ALPHA,Ne.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};ct.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};ct.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};ct.prototype.filterData=function(e,t,r){let n=vl(e,t,r,this._options),i=Ne.COLORTYPE_TO_BPP_MAP[this._options.colorType];return bl(n,t,r,this._options,i)};ct.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(xl.crc32(n.slice(4,n.length-4)),n.length-4),n};ct.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*Ne.GAMMA_DIVISION),0),this._packChunk(Ne.TYPE_gAMA,t)};ct.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(Ne.TYPE_IHDR,r)};ct.prototype.packIDAT=function(e){return this._packChunk(Ne.TYPE_IDAT,e)};ct.prototype.packIEND=function(){return this._packChunk(Ne.TYPE_IEND,null)}});var cs=we((Nf,ls)=>{"use strict";var Sl=De("util"),os=De("stream"),kl=Mt(),El=An(),as=ls.exports=function(e){os.call(this);let t=e||{};this._packer=new El(t),this._deflate=this._packer.createDeflate(),this.readable=!0};Sl.inherits(as,os);as.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(kl.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var gs=we((Wt,ps)=>{"use strict";var fs=De("assert").ok,Lt=De("zlib"),_l=De("util"),us=De("buffer").kMaxLength;function vt(e){if(!(this instanceof vt))return new vt(e);e&&e.chunkSize<Lt.Z_MIN_CHUNK&&(e.chunkSize=Lt.Z_MIN_CHUNK),Lt.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function Al(e){return new vt(e)}function ds(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}vt.prototype._processChunk=function(e,t,r){if(typeof r=="function")return Lt.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,o=this._maxLength,a=0,l=[],f=0,u;this.on("error",function(h){u=h});function c(h,v){if(n._hadError)return;let m=s-v;if(fs(m>=0,"have should not go down"),m>0){let g=n._buffer.slice(n._offset,n._offset+m);if(n._offset+=m,g.length>o&&(g=g.slice(0,o)),l.push(g),f+=g.length,o-=g.length,o===0)return!1}return(v===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),v===0?(a+=i-h,i=h,!0):!1}fs(this._handle,"zlib binding closed");let d;do d=this._handle.writeSync(t,e,a,i,this._buffer,this._offset,s),d=d||this._writeState;while(!this._hadError&&c(d[0],d[1]));if(this._hadError)throw u;if(f>=us)throw ds(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+us.toString(16)+" bytes");let p=Buffer.concat(l,f);return ds(this),p};_l.inherits(vt,Lt.Inflate);function Cl(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=Lt.Z_FINISH),e._processChunk(t,r)}function hs(e,t){return Cl(new vt(t),e)}ps.exports=Wt=hs;Wt.Inflate=vt;Wt.createInflate=Al;Wt.inflateSync=hs});var Cn=we((Ff,ys)=>{"use strict";var ms=ys.exports=function(e){this._buffer=e,this._reads=[]};ms.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};ms.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var vs=we(xs=>{"use strict";var Tl=Cn(),Il=xn();xs.process=function(e,t){let r=[],n=new Tl(e);return new Il(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var ks=we((Uf,Ss)=>{"use strict";var bs=!0,ws=De("zlib"),Ml=gs();ws.deflateSync||(bs=!1);var Ll=Cn(),Pl=vs(),Ol=Sn(),Dl=kn(),Bl=En();Ss.exports=function(e,t){if(!bs)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(S){r=S}let i;function s(S){i=S}function o(S){i.transColor=S}function a(S){i.palette=S}function l(){i.alpha=!0}let f;function u(S){f=S}let c=[];function d(S){c.push(S)}let p=new Ll(e);if(new Ol(t,{read:p.read.bind(p),error:n,metadata:s,gamma:u,palette:a,transColor:o,inflateData:d,simpleTransparency:l}).start(),p.process(),r)throw r;let v=Buffer.concat(c);c.length=0;let m;if(i.interlace)m=ws.inflateSync(v);else{let x=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;m=Ml(v,{chunkSize:x,maxLength:x})}if(v=null,!m||!m.length)throw new Error("bad png - invalid inflate data response");let g=Pl.process(m,i);v=null;let k=Dl.dataToBitMap(g,i);g=null;let b=Bl(k,i,t.skipRescale);return i.data=b,i.gamma=f||0,i}});var Cs=we((jf,As)=>{"use strict";var Es=!0,_s=De("zlib");_s.deflateSync||(Es=!1);var Nl=Mt(),Fl=An();As.exports=function(e,t){if(!Es)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new Fl(r),i=[];i.push(Buffer.from(Nl.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),o=_s.deflateSync(s,n.getDeflateOptions());if(s=null,!o||!o.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(o)),i.push(n.packIEND()),Buffer.concat(i)}});var Ts=we(Tn=>{"use strict";var Rl=ks(),Ul=Cs();Tn.read=function(e,t){return Rl(e,t||{})};Tn.write=function(e,t){return Ul(e,t)}});var Ls=we(Ms=>{"use strict";var jl=De("util"),Is=De("stream"),Gl=Qi(),zl=cs(),$l=Ts(),Ue=Ms.PNG=function(e){Is.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new Gl(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new zl(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};jl.inherits(Ue,Is);Ue.sync=$l;Ue.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Ue.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Ue.prototype.write=function(e){return this._parser.write(e),!0};Ue.prototype.end=function(e){this._parser.end(e)};Ue.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Ue.prototype._gamma=function(e){this.gamma=e};Ue.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Ue.bitblt=function(e,t,r,n,i,s,o,a){if(r|=0,n|=0,i|=0,s|=0,o|=0,a|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(o>t.width||a>t.height||o+i>t.width||a+s>t.height)throw new Error("bitblt writing outside image");for(let l=0;l<s;l++)e.data.copy(t.data,(a+l)*t.width+o<<2,(n+l)*e.width+r<<2,(n+l)*e.width+r+i<<2)};Ue.prototype.bitblt=function(e,t,r,n,i,s,o){return Ue.bitblt(this,e,t,r,n,i,s,o),this};Ue.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};Ue.prototype.adjustGamma=function(){Ue.adjustGamma(this)}});var Ds=we(($f,br)=>{var Os=Os||function(e){return Buffer.from(e).toString("base64")};function Hl(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),o=new Array(64),a=new Array(64),l,f,u,c,d=new Array(65535),p=new Array(65535),h=new Array(64),v=new Array(64),m=[],g=0,k=7,b=new Array(64),S=new Array(64),x=new Array(64),C=new Array(256),y=new Array(2048),E,A=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],_=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],M=[0,1,2,3,4,5,6,7,8,9,10,11],U=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],F=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],O=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],P=[0,1,2,3,4,5,6,7,8,9,10,11],R=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],B=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function D(I){for(var te=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],se=0;se<64;se++){var ie=n((te[se]*I+50)/100);ie<1?ie=1:ie>255&&(ie=255),i[A[se]]=ie}for(var le=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],fe=0;fe<64;fe++){var he=n((le[fe]*I+50)/100);he<1?he=1:he>255&&(he=255),s[A[fe]]=he}for(var pe=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],_e=0,be=0;be<8;be++)for(var z=0;z<8;z++)o[_e]=1/(i[A[_e]]*pe[be]*pe[z]*8),a[_e]=1/(s[A[_e]]*pe[be]*pe[z]*8),_e++}function j(I,te){for(var se=0,ie=0,le=new Array,fe=1;fe<=16;fe++){for(var he=1;he<=I[fe];he++)le[te[ie]]=[],le[te[ie]][0]=se,le[te[ie]][1]=fe,ie++,se++;se*=2}return le}function ne(){l=j(_,M),f=j(O,P),u=j(U,F),c=j(R,B)}function K(){for(var I=1,te=2,se=1;se<=15;se++){for(var ie=I;ie<te;ie++)p[32767+ie]=se,d[32767+ie]=[],d[32767+ie][1]=se,d[32767+ie][0]=ie;for(var le=-(te-1);le<=-I;le++)p[32767+le]=se,d[32767+le]=[],d[32767+le][1]=se,d[32767+le][0]=te-1+le;I<<=1,te<<=1}}function Y(){for(var I=0;I<256;I++)y[I]=19595*I,y[I+256>>0]=38470*I,y[I+512>>0]=7471*I+32768,y[I+768>>0]=-11059*I,y[I+1024>>0]=-21709*I,y[I+1280>>0]=32768*I+8421375,y[I+1536>>0]=-27439*I,y[I+1792>>0]=-5329*I}function T(I){for(var te=I[0],se=I[1]-1;se>=0;)te&1<<se&&(g|=1<<k),se--,k--,k<0&&(g==255?(w(255),w(0)):w(g),k=7,g=0)}function w(I){m.push(I)}function L(I){w(I>>8&255),w(I&255)}function q(I,te){var se,ie,le,fe,he,pe,_e,be,z=0,Z,ae=8,ke=64;for(Z=0;Z<ae;++Z){se=I[z],ie=I[z+1],le=I[z+2],fe=I[z+3],he=I[z+4],pe=I[z+5],_e=I[z+6],be=I[z+7];var ue=se+be,de=se-be,xe=ie+_e,oe=ie-_e,ge=le+pe,Pe=le-pe,Se=fe+he,ze=fe-he,Je=ue+Se,dt=ue-Se,wt=xe+ge,St=xe-ge;I[z]=Je+wt,I[z+4]=Je-wt;var Bt=(St+dt)*.707106781;I[z+2]=dt+Bt,I[z+6]=dt-Bt,Je=ze+Pe,wt=Pe+oe,St=oe+de;var Nt=(Je-St)*.382683433,sr=.5411961*Je+Nt,Ft=1.306562965*St+Nt,Rt=wt*.707106781,Ut=de+Rt,jt=de-Rt;I[z+5]=jt+sr,I[z+3]=jt-sr,I[z+1]=Ut+Ft,I[z+7]=Ut-Ft,z+=8}for(z=0,Z=0;Z<ae;++Z){se=I[z],ie=I[z+8],le=I[z+16],fe=I[z+24],he=I[z+32],pe=I[z+40],_e=I[z+48],be=I[z+56];var Jn=se+be,Rr=se-be,Xn=ie+_e,Zn=ie-_e,Qn=le+pe,ei=le-pe,ti=fe+he,zo=fe-he,Gt=Jn+ti,Ur=Jn-ti,or=Xn+Qn,ar=Xn-Qn;I[z]=Gt+or,I[z+32]=Gt-or;var ri=(ar+Ur)*.707106781;I[z+16]=Ur+ri,I[z+48]=Ur-ri,Gt=zo+ei,or=ei+Zn,ar=Zn+Rr;var ni=(Gt-ar)*.382683433,ii=.5411961*Gt+ni,si=1.306562965*ar+ni,oi=or*.707106781,ai=Rr+oi,li=Rr-oi;I[z+40]=li+ii,I[z+24]=li-ii,I[z+8]=ai+si,I[z+56]=ai-si,z++}var lr;for(Z=0;Z<ke;++Z)lr=I[Z]*te[Z],h[Z]=lr>0?lr+.5|0:lr-.5|0;return h}function X(){L(65504),L(16),w(74),w(70),w(73),w(70),w(0),w(1),w(1),w(0),L(1),L(1),w(0),w(0)}function $(I){if(I){L(65505),I[0]===69&&I[1]===120&&I[2]===105&&I[3]===102?L(I.length+2):(L(I.length+5+2),w(69),w(120),w(105),w(102),w(0));for(var te=0;te<I.length;te++)w(I[te])}}function W(I,te){L(65472),L(17),w(8),L(te),L(I),w(3),w(1),w(17),w(0),w(2),w(17),w(1),w(3),w(17),w(1)}function H(){L(65499),L(132),w(0);for(var I=0;I<64;I++)w(i[I]);w(1);for(var te=0;te<64;te++)w(s[te])}function G(){L(65476),L(418),w(0);for(var I=0;I<16;I++)w(_[I+1]);for(var te=0;te<=11;te++)w(M[te]);w(16);for(var se=0;se<16;se++)w(U[se+1]);for(var ie=0;ie<=161;ie++)w(F[ie]);w(1);for(var le=0;le<16;le++)w(O[le+1]);for(var fe=0;fe<=11;fe++)w(P[fe]);w(17);for(var he=0;he<16;he++)w(R[he+1]);for(var pe=0;pe<=161;pe++)w(B[pe])}function N(I){typeof I>"u"||I.constructor!==Array||I.forEach(te=>{if(typeof te=="string"){L(65534);var se=te.length;L(se+2);var ie;for(ie=0;ie<se;ie++)w(te.charCodeAt(ie))}})}function Q(){L(65498),L(12),w(3),w(1),w(0),w(2),w(17),w(3),w(17),w(0),w(63),w(0)}function V(I,te,se,ie,le){for(var fe=le[0],he=le[240],pe,_e=16,be=63,z=64,Z=q(I,te),ae=0;ae<z;++ae)v[A[ae]]=Z[ae];var ke=v[0]-se;se=v[0],ke==0?T(ie[0]):(pe=32767+ke,T(ie[p[pe]]),T(d[pe]));for(var ue=63;ue>0&&v[ue]==0;ue--);if(ue==0)return T(fe),se;for(var de=1,xe;de<=ue;){for(var oe=de;v[de]==0&&de<=ue;++de);var ge=de-oe;if(ge>=_e){xe=ge>>4;for(var Pe=1;Pe<=xe;++Pe)T(he);ge=ge&15}pe=32767+v[de],T(le[(ge<<4)+p[pe]]),T(d[pe]),de++}return ue!=be&&T(fe),se}function ee(){for(var I=String.fromCharCode,te=0;te<256;te++)C[te]=I(te)}this.encode=function(I,te){var se=new Date().getTime();te&&Ee(te),m=new Array,g=0,k=7,L(65496),X(),N(I.comments),$(I.exifBuffer),H(),W(I.width,I.height),G(),Q();var ie=0,le=0,fe=0;g=0,k=7,this.encode.displayName="_encode_";for(var he=I.data,pe=I.width,_e=I.height,be=pe*4,z=pe*3,Z,ae=0,ke,ue,de,xe,oe,ge,Pe,Se;ae<_e;){for(Z=0;Z<be;){for(xe=be*ae+Z,oe=xe,ge=-1,Pe=0,Se=0;Se<64;Se++)Pe=Se>>3,ge=(Se&7)*4,oe=xe+Pe*be+ge,ae+Pe>=_e&&(oe-=be*(ae+1+Pe-_e)),Z+ge>=be&&(oe-=Z+ge-be+4),ke=he[oe++],ue=he[oe++],de=he[oe++],b[Se]=(y[ke]+y[ue+256>>0]+y[de+512>>0]>>16)-128,S[Se]=(y[ke+768>>0]+y[ue+1024>>0]+y[de+1280>>0]>>16)-128,x[Se]=(y[ke+1280>>0]+y[ue+1536>>0]+y[de+1792>>0]>>16)-128;ie=V(b,o,ie,l,u),le=V(S,a,le,f,c),fe=V(x,a,fe,f,c),Z+=32}ae+=8}if(k>=0){var ze=[];ze[1]=k+1,ze[0]=(1<<k+1)-1,T(ze)}if(L(65497),typeof br>"u")return new Uint8Array(m);return Buffer.from(m);var Je,dt};function Ee(I){if(I<=0&&(I=1),I>100&&(I=100),E!=I){var te=0;I<50?te=Math.floor(5e3/I):te=Math.floor(200-I*2),D(te),E=I}}function Re(){var I=new Date().getTime();e||(e=50),ee(),ne(),K(),Y(),Ee(e);var te=new Date().getTime()-I}Re()}typeof br<"u"?br.exports=Ps:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=Ps);function Ps(e,t){typeof t>"u"&&(t=50);var r=new Hl(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var Ns=we((Hf,Mn)=>{var In=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,o=1567,a=3784,l=5793,f=2896;function u(){}function c(k,b){for(var S=0,x=[],C,y,E=16;E>0&&!k[E-1];)E--;x.push({children:[],index:0});var A=x[0],_;for(C=0;C<E;C++){for(y=0;y<k[C];y++){for(A=x.pop(),A.children[A.index]=b[S];A.index>0;){if(x.length===0)throw new Error("Could not recreate Huffman Table");A=x.pop()}for(A.index++,x.push(A);x.length<=C;)x.push(_={children:[],index:0}),A.children[A.index]=_.children,A=_;S++}C+1<E&&(x.push(_={children:[],index:0}),A.children[A.index]=_.children,A=_)}return x[0].children}function d(k,b,S,x,C,y,E,A,_,M){var U=S.precision,F=S.samplesPerLine,O=S.scanLines,P=S.mcusPerLine,R=S.progressive,B=S.maxH,D=S.maxV,j=b,ne=0,K=0;function Y(){if(K>0)return K--,ne>>K&1;if(ne=k[b++],ne==255){var z=k[b++];if(z)throw new Error("unexpected marker: "+(ne<<8|z).toString(16))}return K=7,ne>>>7}function T(z){for(var Z=z,ae;(ae=Y())!==null;){if(Z=Z[ae],typeof Z=="number")return Z;if(typeof Z!="object")throw new Error("invalid huffman sequence")}return null}function w(z){for(var Z=0;z>0;){var ae=Y();if(ae===null)return;Z=Z<<1|ae,z--}return Z}function L(z){var Z=w(z);return Z>=1<<z-1?Z:Z+(-1<<z)+1}function q(z,Z){var ae=T(z.huffmanTableDC),ke=ae===0?0:L(ae);Z[0]=z.pred+=ke;for(var ue=1;ue<64;){var de=T(z.huffmanTableAC),xe=de&15,oe=de>>4;if(xe===0){if(oe<15)break;ue+=16;continue}ue+=oe;var ge=t[ue];Z[ge]=L(xe),ue++}}function X(z,Z){var ae=T(z.huffmanTableDC),ke=ae===0?0:L(ae)<<_;Z[0]=z.pred+=ke}function $(z,Z){Z[0]|=Y()<<_}var W=0;function H(z,Z){if(W>0){W--;return}for(var ae=y,ke=E;ae<=ke;){var ue=T(z.huffmanTableAC),de=ue&15,xe=ue>>4;if(de===0){if(xe<15){W=w(xe)+(1<<xe)-1;break}ae+=16;continue}ae+=xe;var oe=t[ae];Z[oe]=L(de)*(1<<_),ae++}}var G=0,N;function Q(z,Z){for(var ae=y,ke=E,ue=0;ae<=ke;){var de=t[ae],xe=Z[de]<0?-1:1;switch(G){case 0:var oe=T(z.huffmanTableAC),ge=oe&15,ue=oe>>4;if(ge===0)ue<15?(W=w(ue)+(1<<ue),G=4):(ue=16,G=1);else{if(ge!==1)throw new Error("invalid ACn encoding");N=L(ge),G=ue?2:3}continue;case 1:case 2:Z[de]?Z[de]+=(Y()<<_)*xe:(ue--,ue===0&&(G=G==2?3:0));break;case 3:Z[de]?Z[de]+=(Y()<<_)*xe:(Z[de]=N<<_,G=0);break;case 4:Z[de]&&(Z[de]+=(Y()<<_)*xe);break}ae++}G===4&&(W--,W===0&&(G=0))}function V(z,Z,ae,ke,ue){var de=ae/P|0,xe=ae%P,oe=de*z.v+ke,ge=xe*z.h+ue;z.blocks[oe]===void 0&&M.tolerantDecoding||Z(z,z.blocks[oe][ge])}function ee(z,Z,ae){var ke=ae/z.blocksPerLine|0,ue=ae%z.blocksPerLine;z.blocks[ke]===void 0&&M.tolerantDecoding||Z(z,z.blocks[ke][ue])}var Ee=x.length,Re,I,te,se,ie,le;R?y===0?le=A===0?X:$:le=A===0?H:Q:le=q;var fe=0,he,pe;Ee==1?pe=x[0].blocksPerLine*x[0].blocksPerColumn:pe=P*S.mcusPerColumn,C||(C=pe);for(var _e,be;fe<pe;){for(I=0;I<Ee;I++)x[I].pred=0;if(W=0,Ee==1)for(Re=x[0],ie=0;ie<C;ie++)ee(Re,le,fe),fe++;else for(ie=0;ie<C;ie++){for(I=0;I<Ee;I++)for(Re=x[I],_e=Re.h,be=Re.v,te=0;te<be;te++)for(se=0;se<_e;se++)V(Re,le,fe,te,se);if(fe++,fe===pe)break}if(fe===pe)do{if(k[b]===255&&k[b+1]!==0)break;b+=1}while(b<k.length-2);if(K=0,he=k[b]<<8|k[b+1],he<65280)throw new Error("marker was not found");if(he>=65488&&he<=65495)b+=2;else break}return b-j}function p(k,b){var S=[],x=b.blocksPerLine,C=b.blocksPerColumn,y=x<<3,E=new Int32Array(64),A=new Uint8Array(64);function _(j,ne,K){var Y=b.quantizationTable,T,w,L,q,X,$,W,H,G,N=K,Q;for(Q=0;Q<64;Q++)N[Q]=j[Q]*Y[Q];for(Q=0;Q<8;++Q){var V=8*Q;if(N[1+V]==0&&N[2+V]==0&&N[3+V]==0&&N[4+V]==0&&N[5+V]==0&&N[6+V]==0&&N[7+V]==0){G=l*N[0+V]+512>>10,N[0+V]=G,N[1+V]=G,N[2+V]=G,N[3+V]=G,N[4+V]=G,N[5+V]=G,N[6+V]=G,N[7+V]=G;continue}T=l*N[0+V]+128>>8,w=l*N[4+V]+128>>8,L=N[2+V],q=N[6+V],X=f*(N[1+V]-N[7+V])+128>>8,H=f*(N[1+V]+N[7+V])+128>>8,$=N[3+V]<<4,W=N[5+V]<<4,G=T-w+1>>1,T=T+w+1>>1,w=G,G=L*a+q*o+128>>8,L=L*o-q*a+128>>8,q=G,G=X-W+1>>1,X=X+W+1>>1,W=G,G=H+$+1>>1,$=H-$+1>>1,H=G,G=T-q+1>>1,T=T+q+1>>1,q=G,G=w-L+1>>1,w=w+L+1>>1,L=G,G=X*s+H*i+2048>>12,X=X*i-H*s+2048>>12,H=G,G=$*n+W*r+2048>>12,$=$*r-W*n+2048>>12,W=G,N[0+V]=T+H,N[7+V]=T-H,N[1+V]=w+W,N[6+V]=w-W,N[2+V]=L+$,N[5+V]=L-$,N[3+V]=q+X,N[4+V]=q-X}for(Q=0;Q<8;++Q){var ee=Q;if(N[8+ee]==0&&N[16+ee]==0&&N[24+ee]==0&&N[32+ee]==0&&N[40+ee]==0&&N[48+ee]==0&&N[56+ee]==0){G=l*K[Q+0]+8192>>14,N[0+ee]=G,N[8+ee]=G,N[16+ee]=G,N[24+ee]=G,N[32+ee]=G,N[40+ee]=G,N[48+ee]=G,N[56+ee]=G;continue}T=l*N[0+ee]+2048>>12,w=l*N[32+ee]+2048>>12,L=N[16+ee],q=N[48+ee],X=f*(N[8+ee]-N[56+ee])+2048>>12,H=f*(N[8+ee]+N[56+ee])+2048>>12,$=N[24+ee],W=N[40+ee],G=T-w+1>>1,T=T+w+1>>1,w=G,G=L*a+q*o+2048>>12,L=L*o-q*a+2048>>12,q=G,G=X-W+1>>1,X=X+W+1>>1,W=G,G=H+$+1>>1,$=H-$+1>>1,H=G,G=T-q+1>>1,T=T+q+1>>1,q=G,G=w-L+1>>1,w=w+L+1>>1,L=G,G=X*s+H*i+2048>>12,X=X*i-H*s+2048>>12,H=G,G=$*n+W*r+2048>>12,$=$*r-W*n+2048>>12,W=G,N[0+ee]=T+H,N[56+ee]=T-H,N[8+ee]=w+W,N[48+ee]=w-W,N[16+ee]=L+$,N[40+ee]=L-$,N[24+ee]=q+X,N[32+ee]=q-X}for(Q=0;Q<64;++Q){var Ee=128+(N[Q]+8>>4);ne[Q]=Ee<0?0:Ee>255?255:Ee}}g(y*C*8);for(var M,U,F=0;F<C;F++){var O=F<<3;for(M=0;M<8;M++)S.push(new Uint8Array(y));for(var P=0;P<x;P++){_(b.blocks[F][P],A,E);var R=0,B=P<<3;for(U=0;U<8;U++){var D=S[O+U];for(M=0;M<8;M++)D[B+M]=A[R++]}}}return S}function h(k){return k<0?0:k>255?255:k}u.prototype={load:function(b){var S=new XMLHttpRequest;S.open("GET",b,!0),S.responseType="arraybuffer",S.onload=(function(){var x=new Uint8Array(S.response||S.mozResponseArrayBuffer);this.parse(x),this.onload&&this.onload()}).bind(this),S.send(null)},parse:function(b){var S=this.opts.maxResolutionInMP*1e3*1e3,x=0,C=b.length;function y(){var oe=b[x]<<8|b[x+1];return x+=2,oe}function E(){var oe=y(),ge=b.subarray(x,x+oe-2);return x+=ge.length,ge}function A(oe){var ge=1,Pe=1,Se,ze;for(ze in oe.components)oe.components.hasOwnProperty(ze)&&(Se=oe.components[ze],ge<Se.h&&(ge=Se.h),Pe<Se.v&&(Pe=Se.v));var Je=Math.ceil(oe.samplesPerLine/8/ge),dt=Math.ceil(oe.scanLines/8/Pe);for(ze in oe.components)if(oe.components.hasOwnProperty(ze)){Se=oe.components[ze];var wt=Math.ceil(Math.ceil(oe.samplesPerLine/8)*Se.h/ge),St=Math.ceil(Math.ceil(oe.scanLines/8)*Se.v/Pe),Bt=Je*Se.h,Nt=dt*Se.v,sr=Nt*Bt,Ft=[];g(sr*256);for(var Rt=0;Rt<Nt;Rt++){for(var Ut=[],jt=0;jt<Bt;jt++)Ut.push(new Int32Array(64));Ft.push(Ut)}Se.blocksPerLine=wt,Se.blocksPerColumn=St,Se.blocks=Ft}oe.maxH=ge,oe.maxV=Pe,oe.mcusPerLine=Je,oe.mcusPerColumn=dt}var _=null,M=null,U=null,F,O,P=[],R=[],B=[],D=[],j=y(),ne=-1;if(this.comments=[],j!=65496)throw new Error("SOI not found");for(j=y();j!=65497;){var K,Y,T;switch(j){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var w=E();if(j===65534){var L=String.fromCharCode.apply(null,w);this.comments.push(L)}j===65504&&w[0]===74&&w[1]===70&&w[2]===73&&w[3]===70&&w[4]===0&&(_={version:{major:w[5],minor:w[6]},densityUnits:w[7],xDensity:w[8]<<8|w[9],yDensity:w[10]<<8|w[11],thumbWidth:w[12],thumbHeight:w[13],thumbData:w.subarray(14,14+3*w[12]*w[13])}),j===65505&&w[0]===69&&w[1]===120&&w[2]===105&&w[3]===102&&w[4]===0&&(this.exifBuffer=w.subarray(5,w.length)),j===65518&&w[0]===65&&w[1]===100&&w[2]===111&&w[3]===98&&w[4]===101&&w[5]===0&&(M={version:w[6],flags0:w[7]<<8|w[8],flags1:w[9]<<8|w[10],transformCode:w[11]});break;case 65499:for(var q=y(),X=q+x-2;x<X;){var $=b[x++];g(256);var W=new Int32Array(64);if($>>4===0)for(Y=0;Y<64;Y++){var H=t[Y];W[H]=b[x++]}else if($>>4===1)for(Y=0;Y<64;Y++){var H=t[Y];W[H]=y()}else throw new Error("DQT: invalid table spec");P[$&15]=W}break;case 65472:case 65473:case 65474:y(),F={},F.extended=j===65473,F.progressive=j===65474,F.precision=b[x++],F.scanLines=y(),F.samplesPerLine=y(),F.components={},F.componentsOrder=[];var G=F.scanLines*F.samplesPerLine;if(G>S){var N=Math.ceil((G-S)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${N}MP`)}var Q=b[x++],V,ee=0,Ee=0;for(K=0;K<Q;K++){V=b[x];var Re=b[x+1]>>4,I=b[x+1]&15,te=b[x+2];if(Re<=0||I<=0)throw new Error("Invalid sampling factor, expected values above 0");F.componentsOrder.push(V),F.components[V]={h:Re,v:I,quantizationIdx:te},x+=3}A(F),R.push(F);break;case 65476:var se=y();for(K=2;K<se;){var ie=b[x++],le=new Uint8Array(16),fe=0;for(Y=0;Y<16;Y++,x++)fe+=le[Y]=b[x];g(16+fe);var he=new Uint8Array(fe);for(Y=0;Y<fe;Y++,x++)he[Y]=b[x];K+=17+fe,(ie>>4===0?D:B)[ie&15]=c(le,he)}break;case 65501:y(),O=y();break;case 65500:y(),y();break;case 65498:var pe=y(),_e=b[x++],be=[],z;for(K=0;K<_e;K++){z=F.components[b[x++]];var Z=b[x++];z.huffmanTableDC=D[Z>>4],z.huffmanTableAC=B[Z&15],be.push(z)}var ae=b[x++],ke=b[x++],ue=b[x++],de=d(b,x,F,be,O,ae,ke,ue>>4,ue&15,this.opts);x+=de;break;case 65535:b[x]!==255&&x--;break;default:if(b[x-3]==255&&b[x-2]>=192&&b[x-2]<=254){x-=3;break}else if(j===224||j==225){if(ne!==-1)throw new Error(`first unknown JPEG marker at offset ${ne.toString(16)}, second unknown JPEG marker ${j.toString(16)} at offset ${(x-1).toString(16)}`);ne=x-1;let oe=y();if(b[x+oe-2]===255){x+=oe-2;break}}throw new Error("unknown JPEG marker "+j.toString(16))}j=y()}if(R.length!=1)throw new Error("only single frame JPEGs supported");for(var K=0;K<R.length;K++){var xe=R[K].components;for(var Y in xe)xe[Y].quantizationTable=P[xe[Y].quantizationIdx],delete xe[Y].quantizationIdx}this.width=F.samplesPerLine,this.height=F.scanLines,this.jfif=_,this.adobe=M,this.components=[];for(var K=0;K<F.componentsOrder.length;K++){var z=F.components[F.componentsOrder[K]];this.components.push({lines:p(F,z),scaleX:z.h/F.maxH,scaleY:z.v/F.maxV})}},getData:function(b,S){var x=this.width/b,C=this.height/S,y,E,A,_,M,U,F,O,P,R,B=0,D,j,ne,K,Y,T,w,L,q,X,$,W=b*S*this.components.length;g(W);var H=new Uint8Array(W);switch(this.components.length){case 1:for(y=this.components[0],R=0;R<S;R++)for(M=y.lines[0|R*y.scaleY*C],P=0;P<b;P++)D=M[0|P*y.scaleX*x],H[B++]=D;break;case 2:for(y=this.components[0],E=this.components[1],R=0;R<S;R++)for(M=y.lines[0|R*y.scaleY*C],U=E.lines[0|R*E.scaleY*C],P=0;P<b;P++)D=M[0|P*y.scaleX*x],H[B++]=D,D=U[0|P*E.scaleX*x],H[B++]=D;break;case 3:for($=!0,this.adobe&&this.adobe.transformCode?$=!0:typeof this.opts.colorTransform<"u"&&($=!!this.opts.colorTransform),y=this.components[0],E=this.components[1],A=this.components[2],R=0;R<S;R++)for(M=y.lines[0|R*y.scaleY*C],U=E.lines[0|R*E.scaleY*C],F=A.lines[0|R*A.scaleY*C],P=0;P<b;P++)$?(D=M[0|P*y.scaleX*x],j=U[0|P*E.scaleX*x],ne=F[0|P*A.scaleX*x],L=h(D+1.402*(ne-128)),q=h(D-.3441363*(j-128)-.71413636*(ne-128)),X=h(D+1.772*(j-128))):(L=M[0|P*y.scaleX*x],q=U[0|P*E.scaleX*x],X=F[0|P*A.scaleX*x]),H[B++]=L,H[B++]=q,H[B++]=X;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for($=!1,this.adobe&&this.adobe.transformCode?$=!0:typeof this.opts.colorTransform<"u"&&($=!!this.opts.colorTransform),y=this.components[0],E=this.components[1],A=this.components[2],_=this.components[3],R=0;R<S;R++)for(M=y.lines[0|R*y.scaleY*C],U=E.lines[0|R*E.scaleY*C],F=A.lines[0|R*A.scaleY*C],O=_.lines[0|R*_.scaleY*C],P=0;P<b;P++)$?(D=M[0|P*y.scaleX*x],j=U[0|P*E.scaleX*x],ne=F[0|P*A.scaleX*x],K=O[0|P*_.scaleX*x],Y=255-h(D+1.402*(ne-128)),T=255-h(D-.3441363*(j-128)-.71413636*(ne-128)),w=255-h(D+1.772*(j-128))):(Y=M[0|P*y.scaleX*x],T=U[0|P*E.scaleX*x],w=F[0|P*A.scaleX*x],K=O[0|P*_.scaleX*x]),H[B++]=255-Y,H[B++]=255-T,H[B++]=255-w,H[B++]=255-K;break;default:throw new Error("Unsupported color mode")}return H},copyToImageData:function(b,S){var x=b.width,C=b.height,y=b.data,E=this.getData(x,C),A=0,_=0,M,U,F,O,P,R,B,D,j;switch(this.components.length){case 1:for(U=0;U<C;U++)for(M=0;M<x;M++)F=E[A++],y[_++]=F,y[_++]=F,y[_++]=F,S&&(y[_++]=255);break;case 3:for(U=0;U<C;U++)for(M=0;M<x;M++)B=E[A++],D=E[A++],j=E[A++],y[_++]=B,y[_++]=D,y[_++]=j,S&&(y[_++]=255);break;case 4:for(U=0;U<C;U++)for(M=0;M<x;M++)P=E[A++],R=E[A++],F=E[A++],O=E[A++],B=255-h(P*(1-O/255)+O),D=255-h(R*(1-O/255)+O),j=255-h(F*(1-O/255)+O),y[_++]=B,y[_++]=D,y[_++]=j,S&&(y[_++]=255);break;default:throw new Error("Unsupported color mode")}}};var v=0,m=0;function g(k=0){var b=v+k;if(b>m){var S=Math.ceil((b-m)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${S}MB`)}v=b}return u.resetMaxMemoryUsage=function(k){v=0,m=k},u.getBytesAllocated=function(){return v},u.requestMemoryAllocation=g,u})();typeof Mn<"u"?Mn.exports=Bs:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=Bs);function Bs(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new In;s.opts=n,In.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var o=n.formatAsRGBA?4:3,a=s.width*s.height*o;try{In.requestMemoryAllocation(a);var l={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(a):Buffer.alloc(a)};s.comments.length>0&&(l.comments=s.comments)}catch(f){throw f instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+a):f instanceof ReferenceError&&f.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):f}return s.copyToImageData(l,n.formatAsRGBA),l}});var Rs=we((Yf,Fs)=>{var Yl=Ds(),ql=Ns();Fs.exports={encode:Yl,decode:ql}});var js=we(Ln=>{"use strict";function Wl(e,t,r,s){var i=0,s=s===void 0?{}:s,o=s.loop===void 0?null:s.loop,a=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function l(m){var g=m.length;if(g<2||g>256||g&g-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return g}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var f=0,u=0;if(a!==null){for(var c=l(a);c>>=1;)++f;if(c=1<<f,--f,s.background!==void 0){if(u=s.background,u>=c)throw new Error("Background index out of range.");if(u===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(a!==null?128:0)|f,e[i++]=u,e[i++]=0,a!==null)for(var d=0,p=a.length;d<p;++d){var h=a[d];e[i++]=h>>16&255,e[i++]=h>>8&255,e[i++]=h&255}if(o!==null){if(o<0||o>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=o&255,e[i++]=o>>8&255,e[i++]=0}var v=!1;this.addFrame=function(m,g,k,b,S,x){if(v===!0&&(--i,v=!1),x=x===void 0?{}:x,m<0||g<0||m>65535||g>65535)throw new Error("x/y invalid.");if(k<=0||b<=0||k>65535||b>65535)throw new Error("Width/Height invalid.");if(S.length<k*b)throw new Error("Not enough pixels for the frame size.");var C=!0,y=x.palette;if(y==null&&(C=!1,y=a),y==null)throw new Error("Must supply either a local or global palette.");for(var E=l(y),A=0;E>>=1;)++A;E=1<<A;var _=x.delay===void 0?0:x.delay,M=x.disposal===void 0?0:x.disposal;if(M<0||M>3)throw new Error("Disposal out of range.");var U=!1,F=0;if(x.transparent!==void 0&&x.transparent!==null&&(U=!0,F=x.transparent,F<0||F>=E))throw new Error("Transparent color index.");if((M!==0||U||_!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=M<<2|(U===!0?1:0),e[i++]=_&255,e[i++]=_>>8&255,e[i++]=F,e[i++]=0),e[i++]=44,e[i++]=m&255,e[i++]=m>>8&255,e[i++]=g&255,e[i++]=g>>8&255,e[i++]=k&255,e[i++]=k>>8&255,e[i++]=b&255,e[i++]=b>>8&255,e[i++]=C===!0?128|A-1:0,C===!0)for(var O=0,P=y.length;O<P;++O){var R=y[O];e[i++]=R>>16&255,e[i++]=R>>8&255,e[i++]=R&255}return i=Kl(e,i,A<2?2:A,S),i},this.end=function(){return v===!1&&(e[i++]=59,v=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(m){e=m},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(m){i=m}}function Kl(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,o=s-1,a=s+1,l=a+1,f=r+1,u=0,c=0;function d(x){for(;u>=x;)e[t++]=c&255,c>>=8,u-=8,t===i+256&&(e[i]=255,i=t++)}function p(x){c|=x<<u,u+=f,d(8)}var h=n[0]&o,v={};p(s);for(var m=1,g=n.length;m<g;++m){var k=n[m]&o,b=h<<8|k,S=v[b];if(S===void 0){for(c|=h<<u,u+=f;u>=8;)e[t++]=c&255,c>>=8,u-=8,t===i+256&&(e[i]=255,i=t++);l===4096?(p(s),l=a+1,f=r+1,v={}):(l>=1<<f&&++f,v[b]=l++),h=k}else h=S}return p(h),p(a),d(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function Vl(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,o=i&7,a=1<<o+1,l=e[t++];e[t++];var f=null,u=null;s&&(f=t,u=a,t+=a*3);var c=!0,d=[],p=0,h=null,v=0,m=null;for(this.width=r,this.height=n;c&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,m=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var g=e[t++];if(!(g>=0))throw Error("Invalid block size");if(g===0)break;t+=g}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var k=e[t++];p=e[t++]|e[t++]<<8,h=e[t++],(k&1)===0&&(h=null),v=k>>2&7,t++;break;case 254:for(;;){var g=e[t++];if(!(g>=0))throw Error("Invalid block size");if(g===0)break;t+=g}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var b=e[t++]|e[t++]<<8,S=e[t++]|e[t++]<<8,x=e[t++]|e[t++]<<8,C=e[t++]|e[t++]<<8,y=e[t++],E=y>>7,A=y>>6&1,_=y&7,M=1<<_+1,U=f,F=u,O=!1;if(E){var O=!0;U=t,F=M,t+=M*3}var P=t;for(t++;;){var g=e[t++];if(!(g>=0))throw Error("Invalid block size");if(g===0)break;t+=g}d.push({x:b,y:S,width:x,height:C,has_local_palette:O,palette_offset:U,palette_size:F,data_offset:P,data_length:t-P,transparent_index:h,interlaced:!!A,delay:p,disposal:v});break;case 59:c=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return d.length},this.loopCount=function(){return m},this.frameInfo=function(R){if(R<0||R>=d.length)throw new Error("Frame index out of range.");return d[R]},this.decodeAndBlitFrameBGRA=function(R,B){var D=this.frameInfo(R),j=D.width*D.height,ne=new Uint8Array(j);Us(e,D.data_offset,ne,j);var K=D.palette_offset,Y=D.transparent_index;Y===null&&(Y=256);var T=D.width,w=r-T,L=T,q=(D.y*r+D.x)*4,X=((D.y+D.height)*r+D.x)*4,$=q,W=w*4;D.interlaced===!0&&(W+=r*4*7);for(var H=8,G=0,N=ne.length;G<N;++G){var Q=ne[G];if(L===0&&($+=W,L=T,$>=X&&(W=w*4+r*4*(H-1),$=q+(T+w)*(H<<1),H>>=1)),Q===Y)$+=4;else{var V=e[K+Q*3],ee=e[K+Q*3+1],Ee=e[K+Q*3+2];B[$++]=Ee,B[$++]=ee,B[$++]=V,B[$++]=255}--L}},this.decodeAndBlitFrameRGBA=function(R,B){var D=this.frameInfo(R),j=D.width*D.height,ne=new Uint8Array(j);Us(e,D.data_offset,ne,j);var K=D.palette_offset,Y=D.transparent_index;Y===null&&(Y=256);var T=D.width,w=r-T,L=T,q=(D.y*r+D.x)*4,X=((D.y+D.height)*r+D.x)*4,$=q,W=w*4;D.interlaced===!0&&(W+=r*4*7);for(var H=8,G=0,N=ne.length;G<N;++G){var Q=ne[G];if(L===0&&($+=W,L=T,$>=X&&(W=w*4+r*4*(H-1),$=q+(T+w)*(H<<1),H>>=1)),Q===Y)$+=4;else{var V=e[K+Q*3],ee=e[K+Q*3+1],Ee=e[K+Q*3+2];B[$++]=V,B[$++]=ee,B[$++]=Ee,B[$++]=255}--L}}}function Us(e,t,r,n){for(var i=e[t++],s=1<<i,o=s+1,a=o+1,l=i+1,f=(1<<l)-1,u=0,c=0,d=0,p=e[t++],h=new Int32Array(4096),v=null;;){for(;u<16&&p!==0;)c|=e[t++]<<u,u+=8,p===1?p=e[t++]:--p;if(u<l)break;var m=c&f;if(c>>=l,u-=l,m===s){a=o+1,l=i+1,f=(1<<l)-1,v=null;continue}else if(m===o)break;for(var g=m<a?m:v,k=0,b=g;b>s;)b=h[b]>>8,++k;var S=b,x=d+k+(g!==m?1:0);if(x>n){console.log("Warning, gif stream longer than expected.");return}r[d++]=S,d+=k;var C=d;for(g!==m&&(r[d++]=S),b=g;k--;)b=h[b],r[--C]=b&255,b>>=8;v!==null&&a<4096&&(h[a++]=v<<8|S,a>=f+1&&l<12&&(++l,f=f<<1|1)),v=m}return d!==n&&console.log("Warning, gif stream shorter than expected."),r}try{Ln.GifWriter=Wl,Ln.GifReader=Vl}catch{}});import J from"node:fs";import qn from"node:os";import re from"node:path";import{fileURLToPath as Bc}from"node:url";var ur=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],cr=new Map;for(let e of ur){cr.set(e.key.toLowerCase(),e.key),cr.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)cr.set(t.toLowerCase(),e.key)}function fr(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function $e(e){let t=fr(e);if(t!=="auto")return t;let r=fr(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function dr(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return t?cr.get(t.toLowerCase())||t.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}function fi(e="en"){return ur.map(t=>e==="zh"?t.zh:t.en)}function Gr(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var Vo=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function ui(e){let t=String(e||"").trim();return Vo.find(r=>r.envName===t)||null}import zr from"node:fs";import Jo from"node:path";function ht(e){let t=Jo.resolve(String(e||""));try{return typeof zr.realpathSync.native=="function"?zr.realpathSync.native(t):zr.realpathSync(t)}catch{return t}}function $r(e,t){let r=ht(e),n=ht(t);return process.platform==="win32"?r.toLowerCase()===n.toLowerCase():r===n}function di(e,t="./dist/hook.mjs",r=process.platform){let n=String(e||"node").trim()||"node",i=String(t||"").trim();if(/[\r\n\0]/.test(n)||/[\r\n\0]/.test(i))throw new Error("Shell command must not contain control characters (CR, LF, or NUL)");if(r==="win32"){if(/^[A-Za-z0-9_.:\\/-]+$/.test(n))return i?`${n} ${i}`:n;if(n.includes('"'))throw new Error("Windows Node executable path must not contain double quotes");let o=`"${n.replace(/%/g,'"^%"')}"`,l=/[&<>()@^|%;,=]/.test(n)||!n.includes(" ")||i.includes('"')?`@${o}`:o;return i?`${l} ${i}`:l}let s=/^[A-Za-z0-9_./:@+-]+$/.test(n)?n:`'${n.replace(/'/g,"'\\''")}'`;return i?`${s} ${i}`:s}var Hr="1.2.1";import pr from"node:crypto";import ce from"node:fs";import la from"node:os";import ye from"node:path";import{pathToFileURL as ca}from"node:url";import Xo from"node:crypto";import je from"node:fs";import hi from"node:path";function pi(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function Zo(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Ie(e,t,{maxRetries:r=10,retryBaseMs:n=35}={}){je.mkdirSync(hi.dirname(e),{recursive:!0});let i=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;je.writeFileSync(i,t);let s=Math.max(1,Number(r)||1),o=Math.max(5,Number(n)||35),a=null;for(let l=0;l<s;l++)try{je.renameSync(i,e),a=null;break}catch(f){if(a=f,f&&(f.code==="EPERM"||f.code==="EBUSY"||f.code==="EACCES")){pi(o*(l+1));continue}break}if(a){try{je.unlinkSync(i)}catch{}throw a}}function Be(e,t,{timeoutMs:r=8e3,retryMs:n=25}={}){je.mkdirSync(hi.dirname(e),{recursive:!0});let i=`${process.pid}-${Date.now()}-${Xo.randomBytes(4).toString("hex")}`,s=Math.max(5,Number(n)||25),o=null,a=Date.now()+r;for(;o===null;)try{o=je.openSync(e,"wx"),je.writeSync(o,`${process.pid}
${Date.now()}
${i}
`)}catch(l){if(l?.code!=="EEXIST")throw l;try{let f=je.statSync(e),u=Date.now()-f.mtimeMs,c=0;try{c=Number.parseInt(je.readFileSync(e,"utf8").split(/\r?\n/,1)[0],10)}catch{}let d=Number.isInteger(c)&&c>0,p=d&&Zo(c),h=d&&!p&&u>250,v=!d&&u>15e3;if(h||v||!p&&u>12e4){je.unlinkSync(e);continue}}catch{}if(Date.now()>a){let f=new Error("Library lock timed out; please retry");throw f.code="ELOCKTIMEOUT",f}pi(s)}try{return t()}finally{try{je.closeSync(o)}catch{}try{je.readFileSync(e,"utf8").includes(i)&&je.unlinkSync(e)}catch{}}}import qr from"node:fs";import gi from"node:path";var mi=1,Qo="usage-state.json",ea=".usage.lock";var yi=24;var sf=7200*1e3,of=10080*60*1e3,xi=Object.freeze(["boost","normal","dampen","manual_only"]),ta=Object.freeze(["relaxed","balanced","strict"]),af=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),lf=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),cf=Object.freeze({relaxed:10,balanced:8,strict:4});function it(e){let t=String(e||"").trim().toLowerCase();return xi.includes(t)?t:"normal"}function kt(e){return xi.includes(String(e||"").trim().toLowerCase())}function vi(e){let t=String(e||"").trim().toLowerCase();return ta.includes(t)?t:"balanced"}function et(){return{schemaVersion:mi,globalTau:0,totalExp:0,items:{},sessions:{}}}var ra=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function He(e,t=1/0){let r=Number(e);return!Number.isFinite(r)||r<=0?0:Math.min(t,r)}function na(e,t=0){let r=He(t);if(!e||typeof e!="object"||Array.isArray(e))return{fSent:0,fExp:0,fEcho:0,lastTau:r,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let n=Number(e.lastTau),i=Number(e.lastSentTau);return{fSent:He(e.fSent,4.5),fExp:He(e.fExp,3),fEcho:He(e.fEcho,2),lastTau:e.lastTau===void 0?r:Number.isFinite(n)&&n>=0?n:r,lastTs:He(e.lastTs),lastSentTau:Number.isFinite(i)&&i>=0?i:-1,lastSentTs:He(e.lastSentTs),expTotal:He(e.expTotal),userSent:He(e.userSent),aiSentTotal:He(e.aiSentTotal),muteUntilMs:He(e.muteUntilMs)}}function Yr(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=0}function ia(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=-1}function sa(e){if(!e||typeof e!="object"||Array.isArray(e))return et();let t=He(e.globalTau),r=He(e.totalExp),n={};if(e.items&&typeof e.items=="object"&&!Array.isArray(e.items))for(let[s,o]of Object.entries(e.items))o&&typeof o=="object"&&!Array.isArray(o)&&(n[s]=na(o,t));let i=e.sessions&&typeof e.sessions=="object"&&!Array.isArray(e.sessions)?{...e.sessions}:{};return{schemaVersion:mi,globalTau:t,totalExp:r,items:n,sessions:i}}function bi(e){return gi.join(e,Qo)}function oa(e){return gi.join(e,ea)}function Wr(e){let t=bi(e);if(!qr.existsSync(t))return{exists:!1,corrupted:!1,state:et()};try{let r=JSON.parse(qr.readFileSync(t,"utf8"));if(!r||typeof r!="object"||Array.isArray(r))return{exists:!0,corrupted:!0,state:et()};if(r.items!==void 0&&(typeof r.items!="object"||r.items===null||Array.isArray(r.items))||r.sessions!==void 0&&(typeof r.sessions!="object"||r.sessions===null||Array.isArray(r.sessions))||!Yr(r.globalTau)||!Yr(r.totalExp))return{exists:!0,corrupted:!0,state:et()};if(r.items)for(let n of Object.values(r.items)){if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,state:et()};for(let i of ra)if(!Yr(n[i]))return{exists:!0,corrupted:!0,state:et()};if(!ia(n.lastSentTau))return{exists:!0,corrupted:!0,state:et()}}return{exists:!0,corrupted:!1,state:sa(r)}}catch{return{exists:!0,corrupted:!0,state:et()}}}function aa(e,t=yi){if(!e||typeof e!="object")return;let r=Object.keys(e);if(r.length<=t)return;r.sort((i,s)=>(Number(e[i]?.ts)||0)-(Number(e[s]?.ts)||0));let n=r.length-t;for(let i=0;i<n;i++)delete e[r[i]]}function hr(e,t,{timeoutMs:r=400}={}){let n=bi(e);if(!qr.existsSync(n))return{pruned:0,sessionPruned:0,resetCorrupted:!1};let i=t===null,s=i?null:t instanceof Set?t:new Set(t||[]),o=oa(e);try{return Be(o,()=>{let a=Wr(e);if(a.corrupted)return Ie(n,JSON.stringify(et())),{pruned:0,sessionPruned:0,resetCorrupted:!0};if(i)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let l=a.state,f=0;for(let d of Object.keys(l.items||{}))s.has(d)||(delete l.items[d],f++);let u=!1,c=0;for(let d of Object.values(l.sessions||{}))if(!(!d||typeof d!="object")){for(let p of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(d[p])){let h=d[p].filter(v=>s.has(v));h.length!==d[p].length&&(c+=d[p].length-h.length,d[p]=h,u=!0)}}return(f>0||u)&&(aa(l.sessions,yi),Ie(n,JSON.stringify(l))),{pruned:f,sessionPruned:c,resetCorrupted:!1}},{timeoutMs:r,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var wi=1,mt=8*1024*1024,_t=64*1024*1024,zt=512,fa=80;var Kr=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1,aiCooldownLevel:"balanced"}),ua={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},da=Buffer.from([137,80,78,71,13,10,26,10]);function pt(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function Si(e){return e.endsWith(".tmp")||e.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(e)}function st(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||ye.join(la.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return ye.resolve(t)}function Xe(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(da)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function Xr(e){return ua[e]||"application/octet-stream"}function Et(e){let t=pt(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?t.slice(0,32).trim():t}function Vr(e){return String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}var ha=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function gt(e,{stripPlaceholders:t=!1}={}){let r=String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,fa);return t&&ha.test(r)?"":r}function Zr(e){let t=String(e||"").trim().toLowerCase();return t==="high"||t==="edgy"||t==="safe"?t:"safe"}function pa(e){let t=Zr(e);return t==="high"?"manual_only":t==="edgy"?"dampen":"normal"}function gr(e){return pr.createHash("sha256").update(e).digest("hex")}function Jr(e,t){let r=Et(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=r.slice(0,Math.max(1,32-i.length))+i;if(!e(s.toLowerCase()))return s}return`stk_${pr.randomBytes(4).toString("hex")}`}var yt=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=st(t),this.indexPath=ye.join(this.dataDir,"library.json"),this.fingerprintsPath=ye.join(this.dataDir,"fingerprints.json"),this.mediaDir=ye.join(this.dataDir,"media"),this.batchesDir=ye.join(this.dataDir,"batches"),this.exportsDir=ye.join(this.dataDir,"exports"),this.lockPath=ye.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){ce.mkdirSync(this.mediaDir,{recursive:!0}),ce.mkdirSync(this.batchesDir,{recursive:!0}),ce.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:wi,updatedAt:new Date().toISOString(),prefs:{...Kr},stickers:[]}}getPrefs(){return{...Kr,...this.readIndex().prefs||{}}}savePrefs(t={}){return Be(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n={...Kr,...r.prefs||{},...t};return t.lang!==void 0&&(n.lang=fr(t.lang)),t.autoTagGuided!==void 0&&(n.autoTagGuided=!!t.autoTagGuided),t.aiCooldownLevel!==void 0&&(n.aiCooldownLevel=vi(t.aiCooldownLevel)),r.prefs=n,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,o=new Map,a={},l=0,f=0,u=0,c=0;for(let d of t.stickers)i.set(d.id,d),s.set(d.name,d),d.hash&&!o.has(d.hash)&&o.set(d.hash,d),a[d.category]=(a[d.category]||0)+1,d.animated&&l++,d.annotated&&f++,d.pendingTag&&u++,d.pinned&&c++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:o,stats:{total:t.stickers.length,animated:l,annotated:f,pendingTag:u,pinned:c,categories:a}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=ce.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(ce.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=wi,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);try{Ie(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=ce.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!ce.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(ce.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[o,a]of Object.entries(i))o.startsWith("_")||(s[o]=a);r[n]=s}Ie(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=ye.resolve(this.mediaDir,this._safeMediaFilename(t)),n=ye.relative(this.mediaDir,r);if(!n||n.startsWith("..")||ye.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return ca(this.mediaPathFor(t)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll(){return this._loadCache().doc.stickers}getById(t){return this._loadCache().byId.get(t)||null}getByName(t){return this._loadCache().byName.get(pt(t))||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!ce.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return ce.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(l=>`${l.hash}.${l.ext}`)),s=new Set(t.map(l=>l.hash)),o=n||this.readFingerprints(),a=!1;for(let l of r){let f="";try{f=this._safeMediaFilename(l)}catch{continue}if(!i.has(f)){this._evictMediaLru(f);try{ce.unlinkSync(this.mediaPathFor(l))}catch{}}l.hash&&!s.has(l.hash)&&o[l.hash]&&(delete o[l.hash],a=!0)}if(!n&&a)try{this.writeFingerprints(o)}catch{}return a}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${Xr(t.ext)};base64,${i.toString("base64")}`,o=s.length,a=32*1024*1024;if(o<4*1024*1024){for(;(this._mediaLruBytes+o>a||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=o}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,lore:t.lore||"",ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,aiPolicy:it(t.aiPolicy),useCount:Number(t.useCount||0),token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return Jr(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:Be(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let p of r.stickers)n.set(p.name.toLowerCase(),p),i.add(p.id),p.hash&&!s.has(p.hash)&&s.set(p.hash,p);let o=this.readFingerprints(),a=!1,l=[],f=[],u=[],c=new Date().toISOString();for(let p of t)try{let{name:h,category:v="\u65E5\u5E38\u53CD\u5E94",keywords:m="",lore:g="",aiPolicy:k,buffer:b,meta:S={},annotated:x=!1,pendingTag:C=!1,dedupeByHash:y=!0,autoRename:E=!0}=p;if(!Buffer.isBuffer(b)||b.length===0)throw new Error("Image buffer is empty");if(b.length>mt)throw new Error(`Sticker exceeds maximum size of ${Math.round(mt/1024/1024)} MiB`);let A=S.ext||Xe(b);if(!A)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let _=p.hash||gr(b);if(y&&s.has(_)){f.push(s.get(_));continue}let M=Et(h||(E?`sticker_${_.slice(0,6)}`:"")),U=n.get(M.toLowerCase());if(U){if(!E){if(U.hash===_){f.push(U);continue}throw new Error(`Sticker name "${M}" already exists`)}M=Jr(D=>n.has(D),M)}let F=ye.join(this.mediaDir,`${_}.${A}`);ce.existsSync(F)||Ie(F,b);let O=`stk_${_.slice(0,12)}`;i.has(O)&&(O=`stk_${_.slice(0,8)}_${pr.randomBytes(2).toString("hex")}`);let P=gt(g),R=k!==void 0&&kt(k)?it(k):"normal",B={id:O,name:M,category:dr(v||"\u65E5\u5E38\u53CD\u5E94"),keywords:Vr(m),...P?{lore:P}:{},...R!=="normal"?{aiPolicy:R}:{},hash:_,dhash:S.dhash||null,ext:A,animated:!!(S.animated??A==="gif"),width:Number(S.width||0),height:Number(S.height||0),bytes:b.length,annotated:!!x,pendingTag:!!C,pinned:!1,useCount:0,createdAt:c,updatedAt:c};r.stickers.push(B),n.set(M.toLowerCase(),B),i.add(O),s.set(_,B),l.push(B),S.fingerprint&&(o[_]=S.fingerprint,a=!0)}catch(h){u.push(h.message)}let d=[];if(l.length>0){let p=new Set(l.map(v=>v.id)),h=[];for(let v of r.stickers)v.isStarter&&!v.pinned&&!v.annotated&&!p.has(v.id)?d.push(v):h.push(v);d.length>0&&(r.stickers=h),this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,d,o)&&(a=!0)}return a&&this.writeFingerprints(o),{added:l,duplicates:f,errors:u,removedStarter:d.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,lore:s,annotated:o,pendingTag:a,aiPolicy:l}={}){return Be(this.lockPath,()=>{let f=this.readIndex({fresh:!0}),u=pt(t),c=this._findByKey(f.stickers,u);if(!c)throw new Error(`Sticker not found: "${u}"`);let d=c.name;if(l!==void 0&&!kt(l))throw new Error(`Invalid aiPolicy: "${l}"`);let p=c.name;if(r!==void 0&&String(r).trim()&&(p=Et(r),p.toLowerCase()!==c.name.toLowerCase()&&f.stickers.some(g=>g.id!==c.id&&g.name.toLowerCase()===p.toLowerCase())))throw new Error(`Sticker name "${p}" already exists`);let h=r!==void 0||n!==void 0||i!==void 0||s!==void 0,v=i!==void 0?Vr(i):c.keywords;if(c.name=p,c.category=n!==void 0?dr(n):c.category,c.keywords=v,s!==void 0){let g=gt(s);g?c.lore=g:delete c.lore}if(l!==void 0){let g=it(l);g==="normal"?delete c.aiPolicy:c.aiPolicy=g}let m=o!==void 0?!!o:h?!0:void 0;return m!==void 0&&(c.annotated=m),a!==void 0?c.pendingTag=!!a:h&&(v.length>0||m===!0)&&(c.pendingTag=!1),c.updatedAt=new Date().toISOString(),this._writeIndex(f),{oldName:d,sticker:c}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:Be(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=0,a=[],l={manual_only:[],dampen:[]};for(let f of t){let u=pt(f?.id||f?.name),c=this._findByKey(s.stickers,u);if(!c){a.push(`Sticker not found: ${u}`);continue}if(!(n&&(!c.pendingTag||c.annotated||i&&Object.prototype.hasOwnProperty.call(i,c.id)&&(c.updatedAt||"")!==i[c.id])))try{let d=f.name&&String(f.name).trim()?Et(f.name):"",p=f.keywords!==void 0?Vr(f.keywords):void 0;if(n&&(!d||!p)){a.push(`${u}: missing required name or keywords`);continue}if(d&&(c.name=this._allocateUniqueName(s.stickers,d,c.id)),f.category&&String(f.category).trim()&&(c.category=dr(f.category)),p!==void 0&&(c.keywords=p),f.lore!==void 0){let h=gt(f.lore,{stripPlaceholders:!r});h?c.lore=h:delete c.lore}if(!c.aiPolicy&&(!c.annotated||r)){let h=f.aiPolicy??f.ai_policy,v="normal";h!==void 0&&kt(h)?v=it(h):f.risk!==void 0&&(v=pa(f.risk)),v==="manual_only"||v==="dampen"?(c.aiPolicy=v,l[v].push({id:c.id,name:c.name,lore:c.lore||""})):v==="boost"&&r&&(c.aiPolicy="boost")}c.pendingTag=!1,r&&(c.annotated=!0),c.updatedAt=new Date().toISOString(),o++}catch(d){a.push(`${u}: ${d.message}`)}}return o>0&&this._writeIndex(s),{updated:o,errors:a,safetyProtected:l}})}togglePin(t){return Be(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=pt(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=new Date().toISOString(),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=pt(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return Be(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Be(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,o]of t){let a=r.stickers.find(l=>l.id===s);a&&(a.useCount=(a.useCount||0)+o,a.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t){return Be(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=pt(t),i=this._findByKey(r.stickers,n),s=i?r.stickers.indexOf(i):-1;if(s===-1)throw new Error(`Sticker not found: "${n}"`);let[o]=r.stickers.splice(s,1);return this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,[o]),hr(this.dataDir,new Set(r.stickers.map(a=>a.id))),o})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:Be(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=[],a=[];for(let l of s.stickers)n||i.has(l.id)?o.push(l):a.push(l);return o.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=a,this._writeIndex(s),this._cleanupOrphanMedia(a,o),hr(this.dataDir,new Set(a.map(l=>l.id))),{deletedCount:o.length,deletedIds:o.map(l=>l.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1}={}){let r=process.platform==="win32"||process.platform==="darwin",n=o=>r?String(o||"").toLowerCase():String(o||""),i=()=>{let o=ce.existsSync(this.indexPath),a=ce.existsSync(this.mediaDir),l=ce.existsSync(this.fingerprintsPath),f=ce.existsSync(this.batchesDir),u=Wr(this.dataDir),c=u.exists;if(!o&&!a&&!l&&!f&&!c)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let d=[],p=new Map;if(a)for(let T of ce.readdirSync(this.mediaDir)){if(Si(T))continue;let w=ye.join(this.mediaDir,T);try{if(ce.statSync(w).isFile()){d.push(T);let L=T.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(L){let q=L[1].toLowerCase();p.has(q)||p.set(q,[]),p.get(q).push(T)}}}catch{}}let h=!1,v=null;if(o)try{v=this.readIndex({fresh:!0})}catch{h=!0}let m=!o&&d.length>0,g=v&&Array.isArray(v.stickers)?v.stickers:[],k=[],b=[],S=[],x=[],C=[],y=[],E=new Set,A=new Set;if(!h&&!m)for(let T of g){let w="",L=!1;try{w=this._safeMediaFilename(T),L=ce.existsSync(ye.join(this.mediaDir,w))}catch{L=!1}let q=null,X=null;if(!L&&typeof T?.hash=="string"&&/^[a-f0-9]{64}$/i.test(T.hash)){let N=p.get(T.hash.toLowerCase())||[];for(let Q of N)try{let V=Xe(ce.readFileSync(ye.join(this.mediaDir,Q))),ee=ye.extname(Q).slice(1).toLowerCase();if(V&&V===ee){q=ee,X=Q,L=!0,b.push({id:T.id||"",name:T.name||"",hash:T.hash,oldExt:T.ext||"",actualExt:ee});break}}catch{}}if(!L){k.push({id:T.id||"",name:T.name||"",hash:T.hash||"",ext:T.ext||""});continue}y.push(q?{...T,hash:T.hash.toLowerCase(),ext:q,_repairedExt:!0,_actualFile:X,_origRecord:T}:T);let $=String(T.id||"").trim();!$||E.has($)?x.push({id:$,name:T.name||""}):E.add($);let W=String(T.name||""),H="",G=!1;try{H=Et(W),G=!!W&&H===W}catch{H="",G=!1}if(G||C.push({id:$,name:W}),H){let N=H.toLowerCase();A.has(N)?S.push({id:$,name:W}):A.add(N)}}let _=new Set,M=new Set;for(let T of y){try{_.add(n(this._safeMediaFilename(T)))}catch{}T._actualFile&&_.add(n(T._actualFile)),T.hash&&M.add(String(T.hash).toLowerCase())}let U=h||m?[]:d.filter(T=>!_.has(n(T))),F=!1,O={};if(l)try{let T=JSON.parse(ce.readFileSync(this.fingerprintsPath,"utf8"));T&&typeof T=="object"&&!Array.isArray(T)?O=T:F=!0}catch{F=!0}let P=h||m||F?[]:Object.keys(O).filter(T=>!M.has(T)),R=h||m||F?[]:Object.entries(O).filter(([T,w])=>M.has(T)&&w&&typeof w=="object"&&Object.keys(w).some(L=>L.startsWith("_"))).map(([T])=>T),B=[];if(f)for(let T of ce.readdirSync(this.batchesDir)){let w=ye.join(this.batchesDir,T);try{ce.statSync(w).isFile()&&(/^(?:tag_batch_|sheet_).*\.(png|jpg|webp)$/i.test(T)||T.endsWith(".tmp"))&&B.push(T)}catch{}}let D=c&&u.corrupted,j=new Set(y.map(T=>T.id)),ne=h||m||!c||D?[]:Object.keys(u.state.items||{}).filter(T=>!j.has(T)),K={corruptedIndex:h,missingIndexWithMedia:m,corruptedFingerprints:F,corruptedUsageState:D,missingMedia:k,extMismatches:b,orphanMedia:U,staleFingerprints:P,bloatedFingerprints:R,staleUsageItems:ne,duplicateNames:S,duplicateIds:x,invalidNames:C,staleBatches:B},Y=(h?1:0)+(m?1:0)+(F?1:0)+(D?1:0)+k.length+b.length+U.length+P.length+R.length+ne.length+S.length+x.length+C.length+B.length;return{empty:!1,doc:v,hasIndex:o,corruptedIndex:h,missingIndexWithMedia:m,corruptedFingerprints:F,corruptedUsageState:D,stickers:g,keptStickers:y,fps:O,issues:K,issueCount:Y}},s=()=>{let o=i(),a={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(o.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:o.issues,repairedCounts:a,backupPath:null};let l=null,f=null,u=!1;if(t&&o.issueCount>0){let{doc:d,hasIndex:p,corruptedIndex:h,missingIndexWithMedia:v,corruptedFingerprints:m,keptStickers:g,fps:k,issues:b}=o;if(!h&&!v){if((b.missingMedia.length>0||b.extMismatches.length>0||b.duplicateIds.length>0||b.invalidNames.length>0||b.duplicateNames.length>0)&&d){if(p){let E=new Date().toISOString().replace(/[:.]/g,"-");l=ye.join(this.dataDir,`library.json.bak.${E}`),Ie(l,ce.readFileSync(this.indexPath))}let x=new Set,C=new Set,y=[];for(let E of g){let A={...E},_=A._actualFile||null,M=A._origRecord||null,U=!!A._repairedExt;if(delete A._repairedExt,delete A._actualFile,delete A._origRecord,_){let R=`${A.hash}.${A.ext}`;if(_!==R){let B=ye.join(this.mediaDir,_),D=ye.join(this.mediaDir,R);if(!ce.existsSync(D))try{ce.renameSync(B,D),this._evictMediaLru(_)}catch{let j=M?{...M}:{...A};j.id&&x.add(String(j.id).trim()),j.name&&C.add(String(j.name).toLowerCase()),y.push(j);continue}}}let F=String(A.id||"").trim();(!F||x.has(F))&&(A.id=`stk_${pr.randomBytes(6).toString("hex")}`,U=!0),x.add(A.id);let O="";try{O=Et(A.name||"")}catch{O=`sticker_${A.id.slice(-6)}`}let P=Jr(R=>C.has(R),O);C.add(P.toLowerCase()),P!==A.name&&(A.name=P,U=!0),U&&(A.updatedAt=new Date().toISOString(),a.fixedMetadata++),y.push(A)}a.removedBrokenEntries=b.missingMedia.length,d.stickers=y,this._writeIndex(d),u=!0}if(b.orphanMedia.length>0){let x=new Date().toISOString().replace(/[:.]/g,"-");f=ye.join(this.dataDir,`orphan_media.bak.${x}`),ce.mkdirSync(f,{recursive:!0});for(let C of b.orphanMedia){let y=ye.join(this.mediaDir,C),E=ye.join(f,C);try{try{ce.renameSync(y,E)}catch{ce.copyFileSync(y,E),ce.unlinkSync(y)}this._evictMediaLru(C),a.removedOrphanMedia++,u=!0}catch{}}}if(m){let x=new Date().toISOString().replace(/[:.]/g,"-");try{Ie(ye.join(this.dataDir,`fingerprints.json.bak.${x}`),ce.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),a.resetCorruptedFingerprints=1,u=!0}else if(b.staleFingerprints.length>0||b.bloatedFingerprints.length>0){for(let x of b.staleFingerprints)delete k[x];this.writeFingerprints(k),a.prunedFingerprints=b.staleFingerprints.length,a.compactedFingerprints=b.bloatedFingerprints.length,u=!0}}if(b.corruptedUsageState||!h&&!v&&b.staleUsageItems.length>0){let S=h||v?null:new Set((d?d.stickers:g).map(C=>C.id)),x=hr(this.dataDir,S);x.resetCorrupted&&(a.resetCorruptedUsageState=1,u=!0),x.pruned>0&&(a.prunedUsageItems=x.pruned,u=!0)}for(let S of b.staleBatches)try{ce.unlinkSync(ye.join(this.batchesDir,S)),a.cleanedBatches++,u=!0}catch{}}let c=t&&u?i():o;return{healthy:c.issueCount===0,hadIssues:o.issueCount>0,repaired:u,dataDir:this.dataDir,totalStickers:c.stickers.length,issueCount:c.issueCount,issues:c.issues,repairedCounts:a,backupPath:l,orphanBackupDir:f}};return t?(this._ensureDirs(),Be(this.lockPath,s)):s()}_hasExistingMediaFiles(){if(!ce.existsSync(this.mediaDir))return!1;try{for(let t of ce.readdirSync(this.mediaDir))if(!Si(t))try{if(ce.statSync(ye.join(this.mediaDir,t)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(t,{lang:r}={}){if(!t||ce.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let n=$e(r),i=ye.join(t,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),s=ye.join(t,"assets","starter","welcome_sticker.png"),o=ce.existsSync(i)?i:s;return ce.existsSync(o)?Be(this.lockPath,()=>{if(ce.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let a=ce.readFileSync(o),l=Xe(a);if(!l)return!1;let f=gr(a),u=ye.join(this.mediaDir,`${f}.${l}`);ce.existsSync(u)||Ie(u,a);let c=new Date().toISOString(),d=this._emptyIndex();return d.seededStarter=!0,d.stickers.push({id:`stk_${f.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:f,dhash:null,ext:l,animated:!1,width:256,height:256,bytes:a.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:c,updatedAt:c}),this._writeIndex(d),!0}):!1}};import ic from"node:crypto";import Kt from"node:fs";import Ke from"node:path";import{createRequire as ga}from"module";var ma=ga("/"),Ct,ya,xa;try{Ct=ma("worker_threads"),ya=Ct.Worker,xa=Ct.isMarkedAsUntransferable}catch{}var ve=Uint8Array,Ge=Uint16Array,fn=Int32Array,xr=new ve([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),vr=new ve([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),nn=new ve([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ti=function(e,t){for(var r=new Ge(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new fn(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},Ct=Ti(xr,2),Ii=Ct.b,sn=Ct.r;Ii[28]=258,sn[258]=28;var Mi=Ti(vr,0),va=Mi.b,ki=Mi.r,on=new Ge(32768);for(me=0;me<32768;++me)tt=(me&43690)>>1|(me&21845)<<1,tt=(tt&52428)>>2|(tt&13107)<<2,tt=(tt&61680)>>4|(tt&3855)<<4,on[me]=((tt&65280)>>8|(tt&255)<<8)>>1;var tt,me,Ze=(function(e,t,r){for(var n=e.length,i=0,s=new Ge(t);i<n;++i)e[i]&&++s[e[i]-1];var o=new Ge(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(r){a=new Ge(1<<t);var l=15-t;for(i=0;i<n;++i)if(e[i])for(var f=i<<4|e[i],u=t-e[i],c=o[e[i]-1]++<<u,d=c|(1<<u)-1;c<=d;++c)a[on[c]>>l]=f}else for(a=new Ge(n),i=0;i<n;++i)e[i]&&(a[i]=on[o[e[i]-1]++]>>15-e[i]);return a}),at=new ve(288);for(me=0;me<144;++me)at[me]=8;var me;for(me=144;me<256;++me)at[me]=9;var me;for(me=256;me<280;++me)at[me]=7;var me;for(me=280;me<288;++me)at[me]=8;var me,qt=new ve(32);for(me=0;me<32;++me)qt[me]=5;var me,ba=Ze(at,9,0),wa=Ze(at,9,1),Sa=Ze(qt,5,0),ka=Ze(qt,5,1),Qr=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},qe=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},en=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},un=function(e){return(e+7)/8|0},Tt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new ve(e.subarray(t,r))};var Ea=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ae=function(e,t,r){var n=new Error(t||Ea[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ae),!r)throw n;return n},_a=function(e,t,r,n){var i=e.length,s=n?n.length:0,o=i*8,a=!r,l=t.i,f=a||l!=2,u=t.f||0,c=t.p||0,d=t.b||0,p=t.l,h=t.d,v=t.m,m=t.n;if(!i||u&&!p)return a?new ve(0):r.subarray(0,t.b||0);a&&(r=new ve(i*3));var g=function(G){var N=r.length;if(G>N){var Q=new ve(Math.max(N*2,G));Q.set(r),r=Q}};do{if(!p){u=qe(e,c,1);var k=qe(e,c+1,3);if(c+=3,k)if(k==1)p=wa,h=ka,v=9,m=5;else if(k==2){var C=qe(e,c,31)+257,y=qe(e,c+10,15)+4,E=C+qe(e,c+5,31)+1;c+=14;for(var A=new ve(E),_=new ve(19),M=0;M<y;++M)_[nn[M]]=qe(e,c+M*3,7);c+=y*3;for(var U=Qr(_),F=(1<<U)-1,O=Ze(_,U,1),M=0;M<E;){var P=O[qe(e,c,F)];c+=P&15;var b=P>>4;if(b<16)A[M++]=b;else{var R=0,B=0;for(b==16?(B=3+qe(e,c,3),c+=2,R=A[M-1]):b==17?(B=3+qe(e,c,7),c+=3):b==18&&(B=11+qe(e,c,127),c+=7);B--;)A[M++]=R}}var D=A.subarray(0,C),j=A.subarray(C);v=Qr(D),m=Qr(j),p=Ze(D,v,1),h=Ze(j,m,1)}else Ae(1);else{var b=un(c)+4,S=e[b-4]|e[b-3]<<8,x=b+S;if(x>i){l&&Ae(0);break}f&&g(d+S),r.set(e.subarray(b,Math.min(x,b+r.length-d)),d),t.b=d+=S,t.p=c=x*8,t.f=u;continue}if(c>o){l&&Ae(0);break}}f&&g(d+131072);for(var ne=(1<<v)-1,K=(1<<m)-1,Y=c;;Y=c){var R=p[en(e,c)&ne],T=R>>4;if(c+=R&15,c>o){l&&Ae(0);break}if(R||Ae(2),T<256)r[d++]=T;else if(T==256){Y=c,p=null;break}else{var w=T-254;if(T>264){var M=T-257,L=xr[M];w=qe(e,c,(1<<L)-1)+Ii[M],c+=L}var q=h[en(e,c)&K],X=q>>4;q||Ae(3),c+=q&15;var j=va[X];if(X>3){var L=vr[X];j+=en(e,c)&(1<<L)-1,c+=L}if(c>o){l&&Ae(0);break}f&&g(d+131072);var $=d+w;if(d<j){var W=s-j,H=Math.min(j,$);for(W+d<0&&Ae(3);d<H;++d)r[d]=n[W+d]}for(;d<$;++d)r[d]=r[d-j]}}t.l=p,t.p=Y,t.b=d,t.f=u,p&&(u=1,t.m=v,t.d=h,t.n=m)}while(!u&&(f||d<r.length));return d!=r.length&&a?Tt(r,0,d):r.subarray(0,d)},rt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},$t=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},tn=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var o=i&&r[0].s,a=new ve(o+1);return a[o]=1,{t:a,l:1}}r.sort(function(C,y){return C.f-y.f}),r.push({s:-1,f:25001});var l=r[0],f=r[1],u=0,c=1,d=2;for(r[0]={s:-1,f:l.f+f.f,l,r:f};c!=i-1;)l=r[r[u].f<r[d].f?u++:d++],f=r[u!=c&&r[u].f<r[d].f?u++:d++],r[c++]={s:-1,f:l.f+f.f,l,r:f};for(var p=s[0].s,n=1;n<i;++n)s[n].s>p&&(p=s[n].s);var h=new Ge(p+1),v=an(r[c-1],h,0);if(v>t){var n=0,m=0,g=v-t,k=1<<g;for(s.sort(function(y,E){return h[E.s]-h[y.s]||y.f-E.f});n<i;++n){var b=s[n].s;if(h[b]>t)m+=k-(1<<v-h[b]),h[b]=t;else break}for(m>>=g;m>0;){var S=s[n].s;h[S]<t?m-=1<<t-h[S]++-1:++n}for(;n>=0&&m;--n){var x=s[n].s;h[x]==t&&(--h[x],++m)}v=t}return{t:new ve(h),l:v}},an=function(e,t,r){return e.s==-1?Math.max(an(e.l,t,r+1),an(e.r,t,r+1)):t[e.s]=r},Ei=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new Ge(++t),n=0,i=e[0],s=1,o=function(l){r[n++]=l},a=1;a<=t;++a)if(e[a]==i&&a!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=e[a]}return{c:r.subarray(0,n),n:t}},Ht=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},Li=function(e,t,r){var n=r.length,i=un(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},_i=function(e,t,r,n,i,s,o,a,l,f,u){rt(t,u++,r),++i[256];for(var c=tn(i,15),d=c.t,p=c.l,h=tn(s,15),v=h.t,m=h.l,g=Ei(d),k=g.c,b=g.n,S=Ei(v),x=S.c,C=S.n,y=new Ge(19),E=0;E<k.length;++E)++y[k[E]&31];for(var E=0;E<x.length;++E)++y[x[E]&31];for(var A=tn(y,7),_=A.t,M=A.l,U=19;U>4&&!_[nn[U-1]];--U);var F=f+5<<3,O=Ht(i,at)+Ht(s,qt)+o,P=Ht(i,d)+Ht(s,v)+o+14+3*U+Ht(y,_)+2*y[16]+3*y[17]+7*y[18];if(l>=0&&F<=O&&F<=P)return Li(t,u,e.subarray(l,l+f));var R,B,D,j;if(rt(t,u,1+(P<O)),u+=2,P<O){R=Ze(d,p,0),B=d,D=Ze(v,m,0),j=v;var ne=Ze(_,M,0);rt(t,u,b-257),rt(t,u+5,C-1),rt(t,u+10,U-4),u+=14;for(var E=0;E<U;++E)rt(t,u+3*E,_[nn[E]]);u+=3*U;for(var K=[k,x],Y=0;Y<2;++Y)for(var T=K[Y],E=0;E<T.length;++E){var w=T[E]&31;rt(t,u,ne[w]),u+=_[w],w>15&&(rt(t,u,T[E]>>5&127),u+=T[E]>>12)}}else R=ba,B=at,D=Sa,j=qt;for(var E=0;E<a;++E){var L=n[E];if(L>255){var w=L>>18&31;$t(t,u,R[w+257]),u+=B[w+257],w>7&&(rt(t,u,L>>23&31),u+=xr[w]);var q=L&31;$t(t,u,D[q]),u+=j[q],q>3&&($t(t,u,L>>5&8191),u+=vr[q])}else $t(t,u,R[L]),u+=B[L]}return $t(t,u,R[256]),u+B[256]},Aa=new fn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Yt=new ve(0),Ca=function(e,t,r,n,i,s){var o=s.z==null?e.length:s.z,a=new ve(n+o+5*(1+Math.ceil(o/7e3))+i),l=a.subarray(n,a.length-i),f=s.l,u=(s.r||0)&7,c=s.w||0;if(t){u&&(l[0]=s.r>>3);for(var d=Aa[t-1],p=d>>13,h=d&8191,v=(1<<r)-1,m=s.p||new Ge(32768),g=s.h||new Ge(v+1),k=Math.ceil(r/3),b=2*k,S=function(ee){return(e[ee]^e[ee+1]<<k^e[ee+2]<<b)&v},x=new fn(25e3),C=new Ge(288),y=new Ge(32),E=0,A=0,_=s.i||0,M=0,U=c;_+2<o;++_){var F=S(_),O=_&32767,P=g[F];if(m[O]=P,g[F]=O,c<=_){var R=o-_;if((E>7e3||M>24576)&&(R>423||!f)){u=_i(e,l,0,x,C,y,A,M,U,_-U,u),M=E=A=0,U=_;for(var B=0;B<286;++B)C[B]=0;for(var B=0;B<30;++B)y[B]=0}var D=2,j=0,ne=h,K=O-P&32767;if(R>2&&F==S(_-K))for(var Y=Math.min(p,R)-1,T=Math.min(32767,_),w=Math.min(258,R);K<=T&&--ne&&O!=P;){if(e[_+D]==e[_+D-K]){for(var L=0;L<w&&e[_+L]==e[_+L-K];++L);if(L>D){if(D=L,j=K,L>Y)break;for(var q=Math.min(K,L-2),X=0,B=0;B<q;++B){var $=_-K+B&32767,W=m[$],H=$-W&32767;H>X&&(X=H,P=$)}}}O=P,P=m[O],K+=O-P&32767}if(j){x[M++]=268435456|sn[D]<<18|ki[j];var G=sn[D]&31,N=ki[j]&31;A+=xr[G]+vr[N],++C[257+G],++y[N],c=_+D,++E}else x[M++]=e[_],++C[e[_]]}}for(_=Math.max(_,c);_<o;++_)x[M++]=e[_],++C[e[_]];u=_i(e,l,f,x,C,y,A,M,U,_-U,u),f||(s.r=u&7|l[u/8|0]<<3,u-=7,s.h=g,s.p=m,s.i=_)}else{for(var Q=Math.max(o,c+f),_=c;_<Q;_+=65535){var V=_+65535;V>=o&&(l[u/8|0]=f,V=o),u=Li(l,u+1,e.subarray(_,V))}s.i=o}return Tt(a,0,n+un(u)+i)},Ta=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),Ia=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=Ta[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Ma=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new ve(s.length+e.length);o.set(s),o.set(e,s.length),e=o,i.w=s.length}return Ca(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},dn=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var At=function(e,t){return e[t]|e[t+1]<<8},xt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},rn=function(e,t){return xt(e,t)+xt(e,t+4)*4294967296},Ce=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},ot=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function La(e,t){return Ma(e,t||{},0,0)}var Pa=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new ve(32768),this.p=new ve(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Ae(5),this.d&&Ae(4),!this.p.length)this.p=t;else if(t.length){var r=new ve(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=_a(this.p,this.s,this.o);if(this.ondata(Tt(n,r,this.s.b),this.d),this.o=new ve(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new ve(524288)),this.o.set(i),this.s.b=32768}this.p=Tt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var Pi=function(e,t,r,n){for(var i in e){var s=e[i],o=t+i,a=n;Array.isArray(s)&&(a=dn(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[o]=[s,a]:(r[o+="/"]=[new ve(0),a],Pi(s,o,r,n))}},Ai=typeof TextEncoder<"u"&&new TextEncoder,ln=typeof TextDecoder<"u"&&new TextDecoder,Oa=0;try{ln.decode(Yt,{stream:!0}),Oa=1}catch{}var Da=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:Tt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function mr(e,t){if(t){for(var r=new ve(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(Ai)return Ai.encode(e);for(var i=e.length,s=new ve(e.length+(e.length>>1)),o=0,a=function(u){s[o++]=u},n=0;n<i;++n){if(o+5>s.length){var l=new ve(o+8+(i-n<<1));l.set(s),s=l}var f=e.charCodeAt(n);f<128||t?a(f):f<2048?(a(192|f>>6),a(128|f&63)):f>55295&&f<57344?(f=65536+((f&1023)<<10)|e.charCodeAt(++n)&1023,a(240|f>>18),a(128|f>>12&63),a(128|f>>6&63),a(128|f&63)):(a(224|f>>12),a(128|f>>6&63),a(128|f&63))}return Tt(s,0,o)}function yr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(ln)return ln.decode(e);var i=Da(e),s=i.s,r=i.r;return r.length&&Ae(8),s}}var Ba=function(e,t,r){return t?yr(e):r?r(e):yr(e,!0)},Na=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var Fa=function(e,t,r,n,i,s){var o=n==4294967295,a=i==4294967295,l=s==4294967295,f=t+r,u=o+a+l;if(u){for(;t+4<f;t+=4+At(e,t+2))if(At(e,t)==1)return[o?rn(e,t+4+8*a):n,a?rn(e,t+4):i,l?rn(e,t+4+8*(a+o)):s,1]}return[n,i,s,0]},Oi=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Ae(9),t},cn=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},Ci=function(e,t,r,n,i,s,o,a){var l=n.length,f=a&&a.length,u=r.extra,c=r.size;u&&u[1]&&Ae(9),Ce(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var d=new Date(r.mtime==null?Date.now():r.mtime),p=d.getFullYear()-1980;if((p<0||p>119)&&Ae(10),Ce(e,t,p<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,s>=0){var h=cn(c,s,o);if(h){var v=new ve(h-4);u=dn(u||{},{1:v}),ot(v,0,c),ot(v,8,s),o>=0&&(ot(v,16,o),o=4294967295),c=s=4294967295}Ce(e,t,r.crc),Ce(e,t+4,s),Ce(e,t+8,c)}Ce(e,t+12,l),Ce(e,t+14,Oi(u)),t+=16,o>=0&&(Ce(e,t,f),Ce(e,t+6,r.attrs),Ce(e,t+10,o),t+=14),e.set(n,t),t+=l;for(var m in u){var g=u[m],k=g.length;Ce(e,t,+m),Ce(e,t+2,k),e.set(g,t+4),t+=4+k}return f&&(e.set(a,t),t+=f),t},Ra=function(e,t){return e>65535||t>4294967295?98:22},Ua=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Ce(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,ot(e,t+24,n),ot(e,t+32,n),ot(e,t+40,i),ot(e,t+48,s),Ce(e,t+56,117853008),ot(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Ce(e,t,101010256),Ce(e,t+8,n),Ce(e,t+10,n),Ce(e,t+12,i),Ce(e,t+16,s)};function Di(e,t){t||(t={});var r=Object.create(null),n=[];Pi(e,"",r,t);var i=0,s=0;for(var o in r){var a=r[o],l=a[0],f=a[1],u=f.level==0?0:8,c=mr(o),d=c.length,p=f.comment,h=p&&mr(p),v=h?h.length:0,m=Oi(f.extra);d>65535&&Ae(11),v>65535&&Ae(15);var g=u?La(l,f):l,k=g.length,b=Ia();b.p(l),n.push(dn(f,{size:l.length,crc:b.d(),c:g,f:c,m:h,u:d!=o.length||h&&p.length!=v,o:i,compression:u}));var S=30+d+m+cn(l.length,k,-1)+k;s+=S+46+d+m+cn(l.length,k,i)+v,i+=S}for(var x=new ve(s+Ra(n.length,i)),C=i,y=s-i,E=0;E<n.length;++E){var c=n[E];x.set(c.c,Ci(x,c.o,c,c.f,c.u,c.c.length,-1)),i=Ci(x,i,c,c.f,c.u,c.c.length,c.o,c.m)}return Ua(x,i,0,n.length,y,C),x}var hn=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var Bi=(function(){function e(){var t=this;this.i=new Pa(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var Ni=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:hn},this.c=0,this.p=Yt}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Ae(5),this.p||Ae(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var o=0,a=0,l=void 0,f=void 0;this.p.length?t.length?(f=new ve(this.p.length+t.length),f.set(this.p),f.set(t,this.p.length)):f=this.p:f=t;for(var u=f.length,c=this.c,d=c&&this.d,p=function(){var g=xt(f,a);if(g==67324752){o=1,l=a,h.d=null,h.c=0;var k=At(f,a+6),b=At(f,a+8),S=k&2048,x=k&8,C=At(f,a+26),y=At(f,a+28);if(u>a+30+C+y){var E=[];h.k[1]=h.k[0],h.k[0]=E,o=2;var A=Na(xt(f,a+10)),_=xt(f,a+18),M=xt(f,a+22),U=Ba(f.subarray(a+30,a+=30+C),S,h.filenameDecoder),F=Fa(f,a,y,_,M,0),O=F[0],P=F[1],R=F[3];x&&(O=-1-R),a+=y,h.c=O;var B,D={name:U,compression:b,mtime:A,start:function(){if(D.ondata||Ae(5),!O)D.ondata(null,Yt,!0);else{var j=n.o[b];j||D.ondata(Ae(14,"unknown compression type "+b,1),null,null),B=O<0?new j(U):new j(U,O,P),B.ondata=function(T,w,L){D.ondata(T,w,L)};for(var ne=0,K=E;ne<K.length;ne++){var Y=K[ne];B.push(Y,!1)}n.k[0]==E&&n.c?n.d=B:B.push(Yt,!0)}},terminate:function(){B&&B.terminate&&B.terminate()}};O>=0&&(D.size=O,D.originalSize=P),h.onfile(D)}return"break"}else if(c){if(g==134695760)return l=a+=12+(c==-2&&8),o=3,h.c=0,"break";if(g==33639248)return l=a,o=3,h.c=0,"break"}},h=this;a<u-4;++a){var v=p();if(v==="break")break}if(this.p=Yt,c<0){var m=o?f.subarray(0,l-12-(c==-2&&8)-(xt(f,l-16)==134695760&&4)):f.subarray(0,a);d?d.push(m,!!o):this.k[+(o==2)].push(m)}if(t=f.subarray(a),o<2){this.p=t;break}}r&&(this.c&&Ae(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var Cr=jr(Ls(),1),Hs=jr(Rs(),1),Ys=jr(js(),1);function wr(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function Sr(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let o=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(o))return null;n[s]=o>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),o=parseInt(s.slice(0,2),16),a=parseInt(s.slice(2,4),16),l=parseInt(s.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(a)&&!Number.isNaN(l)&&(i=[o,a,l])}return{words:n,rgb:i}}function On(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return wr(r[0]^n[0])+wr(r[1]^n[1])+wr(r[2]^n[2])+wr(r[3]^n[3])}function Dn(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,o=new Uint8Array(t*r*3);for(let a=0;a<r;a++){let l=Math.floor(a*i/r),f=Math.max(l+1,Math.floor((a+1)*i/r)),u=Math.max(1,Math.floor((f-l)/8));for(let c=0;c<t;c++){let d=Math.floor(c*n/t),p=Math.max(d+1,Math.floor((c+1)*n/t)),h=Math.max(1,Math.floor((p-d)/8)),v=0,m=0,g=0,k=0;for(let x=l;x<f;x+=u){let C=x*n;for(let y=d;y<p;y+=h){let E=C+y<<2,A=s[E+3];if(A===255)v+=s[E],m+=s[E+1],g+=s[E+2];else if(A===0)v+=255,m+=255,g+=255;else{let _=A/255,M=255*(1-_);v+=s[E]*_+M,m+=s[E+1]*_+M,g+=s[E+2]*_+M}k++}}let b=(a*t+c)*3,S=k>0?1/k:1;o[b]=Math.round(v*S),o[b+1]=Math.round(m*S),o[b+2]=Math.round(g*S)}}return o}function Bn(e){return Dn(e,16,16)}function zs(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function Pn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function Er(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),o=new Uint16Array(16);for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++){i.fill(0),s.fill(0),o.fill(0);let f=0,u=0,c=0,d=0,p=0,h=0,v=0,m=0,g=0,k=0,b=Math.max(0,-a),S=Math.min(16,16-a),x=Math.max(0,-l),C=Math.min(16,16-l);for(let O=b;O<S;O++){let P=O+a,R=O>>2;for(let B=x;B<C;B++){let D=B+l,j=(O*16+B)*3,ne=(P*16+D)*3,K=e[j],Y=e[j+1],T=e[j+2],w=t[ne],L=t[ne+1],q=t[ne+2];c+=K,d+=Y,p+=T,h+=w,v+=L,m+=q;let X=Math.abs(K-w),$=Math.abs(Y-L),W=Math.abs(T-q),H=(X+$+W)/3,G=K-Y,N=w-L,Q=T-(K+Y>>1),V=q-(w+L>>1),ee=(Math.abs(G-N)+Math.abs(Q-V))*.5;f+=H,u+=ee,X+$+W>96&&g++;let Ee=R<<2|B>>2;i[Ee]+=H,s[Ee]+=ee,o[Ee]++,k++}}let y=f/k,E=u/k,A=Math.max(Math.abs(c-h),Math.abs(d-v),Math.abs(p-m))/k,_=g/k,M=0,U=0;for(let O=0;O<16;O++){if(o[O]<6)continue;let P=i[O]/o[O],R=s[O]/o[O];P>M&&(M=P),R>U&&(U=R)}let F=y+M*.45+E*.5+(l===0&&a===0?0:.25);(!n||F<n.score)&&(n={score:F,dx:l,dy:a,globalRgbMad:y,chromaMad:E,maxChannelMeanDiff:A,peakBlockMad:M,peakBlockChroma:U,outlierRatio:_})}return n}var _r={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function Gs(e,t,r=_r){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let u=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(u>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:u}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let u=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(u>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:u}}let n=e._parsedDHash||Sr(e.dhash),i=t._parsedDHash||Sr(t.dhash),s=On(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let o=e._grids||(e.grids||[]).map(Pn).filter(Boolean),a=t._grids||(t.grids||[]).map(Pn).filter(Boolean);if(o.length===0||a.length===0){if(n?.rgb&&i?.rgb){let u=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(u>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:u}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&o.length!==a.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let l=Math.min(o.length,a.length),f=null;for(let u=0;u<l;u++){let c=Er(o[u],a[u]);if((!f||c.score>f.score)&&(f=c),c.chromaMad>r.maxChromaMad||c.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:u,dhashDist:s,metrics:c};if(c.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:u,dhashDist:s,metrics:c};if(c.peakBlockMad>r.maxPeakBlockMad||c.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:u,dhashDist:s,metrics:c};if(c.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:u,dhashDist:s,metrics:c}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:f}}var kr=class{constructor(t=[],r=_r){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:Sr(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:Pn(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),o=this.thresholds.maxDHashDist,a=!!s.animated,l=s.aspect||0;for(let f=0;f<this.entries.length;f++){let u=this.entries[f];if(!!u.animated!==a||l>0&&u.aspect>0&&Math.abs(l-u.aspect)/Math.max(l,u.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&u._parsedDHash&&On(s._parsedDHash,u._parsedDHash)>o)continue;let c=Gs(s,u,this.thresholds);if((c.duplicate||c.reason==="gif_keyframe_count_mismatch")&&a&&n&&(!s.fullKeyframes||!u.fullKeyframes)){if(!s.fullKeyframes&&i){let d=n(i());d&&(Object.assign(s,d),delete s._grids),this._prepare(s)}if(!u.fullKeyframes&&u._getBuffer){let d=n(u._getBuffer());d&&(Object.assign(u,d),delete u._grids),this._prepare(u)}c=Gs(s,u,this.thresholds)}if(c.duplicate)return c}return{duplicate:!1,reason:"unique"}}};var Ir=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,Jl={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function Xl(e){let t=0,r=0,n=!1;if(e.length<30)return{width:t,height:r,animated:n};let i=e.toString("ascii",12,16);if(i==="VP8X"&&e.length>=30)n=!!(e[20]&2),t=1+(e[24]|e[25]<<8|e[26]<<16),r=1+(e[27]|e[28]<<8|e[29]<<16);else if(i==="VP8 "&&e.length>=30)t=e.readUInt16LE(26)&16383,r=e.readUInt16LE(28)&16383;else if(i==="VP8L"&&e.length>=25){let s=e.readUInt32LE(21);t=(s&16383)+1,r=(s>>14&16383)+1}return{width:t,height:r,animated:n}}function Zl(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let o=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let a=0;a<8;a++){let l=o+Math.min(t-1,Math.floor((a+.5)*t/8))<<2;n[i++]=e[l],n[i++]=e[l+1],n[i++]=e[l+2]}}return n}function Nn(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function $s(e,t,r,n,i,s,o,a,l,f,u){let c=e.frameInfo(t);c.disposal===3&&o.set(i);let{x:d,y:p,width:h,height:v}=c,m=Math.min(r,d+h),g=Math.min(n,p+v);if(h===r&&v===n)l.fill(0);else for(let k=p;k<g;k++)l.fill(0,k*r+d,k*r+m);e.decodeAndBlitFrameRGBA(t,a);for(let k=p;k<g;k++){let b=k*r;for(let S=d;S<m;S++){let x=b+S;a[(x<<2)+3]>0&&(s[x]=l[x])}}if(u(c),c.disposal===2){let k=c.transparent_index===null||c.transparent_index<0?f:0;for(let b=p;b<g;b++)s.fill(k,b*r+d,b*r+m)}else c.disposal===3&&i.set(o)}function Ql(e){if(!Ir||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}function ec(e,t=3,{densePeaks:r=!1}={}){let n=new Ys.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),{width:i,height:s}=n;if(i<=0||s<=0||i*s>16e6)throw new Error("GIF dimensions exceed safety limit");let o=Ql(e),a=n.numFrames(),l=0;for(let y=0;y<a;y++){let E=n.frameInfo(y)?.delay||0;l+=(E>0?E:6)*10}let f=i*s>5e5?6:12,u;if(t<=1||a<=1)u=[0];else if(a<=(r?i*s>5e5?6:16:t))u=Array.from({length:a},(y,E)=>E);else{let y=r?Math.min(a,f):Math.min(a,t>=3?6:t),E=new Set([0]);for(let A=1;A<y;A++)E.add(r?Math.min(a-1,Math.round(A*(a-1)/y)):Math.floor(A*a/y));u=Array.from(E).sort((A,_)=>A-_)}let c=r&&a>1?a-1:Math.max(...u),d=new Uint8Array(i*s*4),p=new Uint32Array(d.buffer),h=new Uint8Array(i*s*4),v=new Uint8Array(i*s*4),m=new Uint32Array(v.buffer),g=new Set(u),k=[],b=r&&a>1,S=b?new Array(a):null,x=b?new Float64Array(a):null,C=b?new Float64Array(a):null;for(let y=0;y<=c;y++)$s(n,y,i,s,d,p,h,v,m,o,E=>{if(b){let A=Zl(d,i,s);S[y]=A;let _=E.delay||0;x[y]=(_>0?_:6)*10,C[y]=y>0?Nn(A,S[y-1]):0}g.has(y)&&k.push({width:i,height:s,frameIdx:y,stepMad:b?C[y]:0,dwellRatio:1,data:new Uint8Array(d)})});if(b&&S.length>1){let y=Math.max(1,Math.floor(a/48)),E=[];for(let U=0;U<a;U+=y)E.push(U);let A=l/a||60,_=new Float64Array(a),M=new Array(a);for(let U=0;U<a;U++){let F=0,O=S[U];for(let D=0;D<E.length;D++){let j=E[D];Nn(O,S[j])<5&&(F+=x[j]*y)}let P=Math.max(1,F/A);_[U]=P;let R=U>0?Nn(O,S[0]):0,B=1/(1+Math.max(0,C[U]-2.2)*.14);M[U]={idx:U,diff0:R,stepMad:C[U],dwellRatio:P,score:R*B*Math.min(2.6,Math.sqrt(P))}}for(let U of k)typeof U.frameIdx=="number"&&U.frameIdx>=0&&U.frameIdx<a&&(U.dwellRatio=_[U.frameIdx]);if(a>16){let U=Math.max(2,Math.floor(a/10)),F=[],O=M.slice(1).filter(P=>P&&P.diff0>=3.5).sort((P,R)=>R.score-P.score);for(let P of O){if(F.length>=4)break;g.has(P.idx)||F.some(R=>Math.abs(R.idx-P.idx)<U)||F.push(P)}if(F.length>0){let P=new Map(F.map(B=>[B.idx,B])),R=Math.max(...P.keys());p.fill(0),h.fill(0);for(let B=0;B<=R;B++)$s(n,B,i,s,d,p,h,v,m,o,()=>{let D=P.get(B);D&&k.push({width:i,height:s,frameIdx:B,stepMad:D.stepMad||0,dwellRatio:D.dwellRatio||1,data:new Uint8Array(d)})});k.sort((B,D)=>(B.frameIdx??0)-(D.frameIdx??0))}}}return{width:i,height:s,animated:a>1,frameCount:a,durationMs:l,samples:k}}function qs(e,{maxGifSamples:t=3,densePeaks:r=!1}={}){let n=Xe(e);if(!n)throw new Error("Unsupported image format");if(n==="png"){let i=Cr.PNG.sync.read(e);return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="jpg"){let i=Hs.default.decode(e,{useTArray:!0,formatAsRGBA:!0});return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="gif")return{ext:n,...ec(e,t,{densePeaks:r})};if(n==="webp")return{ext:n,...Xl(e),samples:[]};throw new Error(`Unknown image format: ${n}`)}function tc(e){let t=Dn(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let c=0;c<81;c++){let d=t[c*3],p=t[c*3+1],h=t[c*3+2];n+=d,i+=p,s+=h,r[c]=.299*d+.587*p+.114*h}let o=0,a=0,l=0,f=0;for(let c=0;c<8;c++)for(let d=0;d<8;d++){let p=c*8+d,h=r[c*9+d]>r[c*9+d+1]?1:0,v=r[c*9+d]>r[(c+1)*9+d]?1:0;p<32?(o=(o<<1|h)>>>0,l=(l<<1|v)>>>0):(a=(a<<1|h)>>>0,f=(f<<1|v)>>>0)}let u=[n/81,i/81,s/81].map(c=>Math.max(0,Math.min(255,Math.round(c))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+a.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+f.toString(16).padStart(8,"0")+":"+u}function Mr(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=Xe(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=qs(e,{maxGifSamples:i}),o=s.samples.length>0?tc(s.samples[0]):null,a=null;if(t&&s.samples.length>0){let l=[];for(let f of s.samples){let u=Bn(f);u&&l.push(zs(u))}a={dhash:o,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:l}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:o,fingerprint:a}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Le(e,t,r,n,i,s,o,a,l,f=255){let u=Math.max(0,r),c=Math.max(0,n),d=Math.min(e.width,r+i),p=Math.min(e.height,n+s);if(!(u>=d||c>=p)){if(Ir&&t){let h=(f<<24|l<<16|a<<8|o)>>>0;for(let v=c;v<p;v++){let m=v*e.width;t.fill(h,m+u,m+d)}return}for(let h=c;h<p;h++)for(let v=u;v<d;v++){let m=h*e.width+v<<2;e.data[m]=o,e.data[m+1]=a,e.data[m+2]=l,e.data[m+3]=f}}}function Ws(e,t,r,n,i,s,o,a,l,f){Le(e,t,r,n,i,o,a,l,f),Le(e,t,r,n+s-o,i,o,a,l,f),Le(e,t,r,n,o,s,a,l,f),Le(e,t,r+i-o,n,o,s,a,l,f)}function Tr(e,t,r,n,i,s,o,a,l){let f=n;for(let u of r){let c=Jl[u];if(!c){f+=4*s;continue}for(let d=0;d<c.length;d++){let p=c[d];for(let h=0;h<p.length;h++)p[h]==="1"&&Le(e,t,f+h*s,i+d*s,s,s,o,a,l)}f+=6*s}}function Ks(e,t,r,n,i,s){if(!t||!t.width||!t.height)return;let o=t.width,a=t.height,l=t.data,f=e.data,u=e.width,c=Math.min(i/o,s/a),d=Math.max(1,Math.round(o*c)),p=Math.max(1,Math.round(a*c)),h=r+Math.floor((i-d)/2),v=n+Math.floor((s-p)/2),m=new Int32Array(d),g=new Int32Array(d),k=new Float32Array(d),b=o-1,S=a-1;for(let C=0;C<d;C++){let y=(C+.5)*o/d-.5,E=y<0?0:y>b?b:y|0,A=E<b?E+1:b;m[C]=E<<2,g[C]=A<<2,k[C]=y<0||y>b?0:y-E}let x=o<<2;for(let C=0;C<p;C++){let y=(C+.5)*a/p-.5,E=y<0?0:y>S?S:y|0,A=E<S?E+1:S,_=y<0||y>S?0:y-E,M=1-_,U=E*x,F=A*x,O=(v+C)*u+h<<2;for(let P=0;P<d;P++,O+=4){let R=k[P],B=1-R,D=B*M,j=R*M,ne=B*_,K=R*_,Y=m[P],T=g[P],w=U+Y,L=U+T,q=F+Y,X=F+T,$=l[w+3],W=l[L+3],H=l[q+3],G=l[X+3];if($===255&&W===255&&H===255&&G===255){let N=l[w]*D+l[L]*j+l[q]*ne+l[X]*K,Q=l[w+1]*D+l[L+1]*j+l[q+1]*ne+l[X+1]*K,V=l[w+2]*D+l[L+2]*j+l[q+2]*ne+l[X+2]*K;f[O]=N+.5|0,f[O+1]=Q+.5|0,f[O+2]=V+.5|0,f[O+3]=255}else{let N=D*$,Q=j*W,V=ne*H,ee=K*G,Ee=N+Q+V+ee;if(Ee>0){let Re=1-Ee/255,I=(l[w]*N+l[L]*Q+l[q]*V+l[X]*ee)/255,te=(l[w+1]*N+l[L+1]*Q+l[q+1]*V+l[X+1]*ee)/255,se=(l[w+2]*N+l[L+2]*Q+l[q+2]*V+l[X+2]*ee)/255;f[O]=I+f[O]*Re+.5|0,f[O+1]=te+f[O+1]*Re+.5|0,f[O+2]=se+f[O+2]*Re+.5|0}f[O+3]=255}}}}function Vs(e,t,r,n,i,s,o=10){let a=Math.max(0,r),l=Math.max(0,n),f=Math.min(e.width,r+i),u=Math.min(e.height,n+s);if(Ir&&t){for(let p=l;p<u;p++){let h=Math.floor((p-n)/o),v=p*e.width;for(let m=a;m<f;){let g=Math.floor((m-r)/o),k=Math.min(f,r+(g+1)*o);t.fill((h+g&1)===0?4294110956:4293058268,v+m,v+k),m=k}}return}for(let c=l;c<u;c++){let d=Math.floor((c-n)/o);for(let p=a;p<f;p++){let h=(d+Math.floor((p-r)/o)&1)===0?236:220,v=c*e.width+p<<2;e.data[v]=h,e.data[v+1]=h+2,e.data[v+2]=h+6,e.data[v+3]=255}}}function rc(e){let t=0,r=0;for(let n=0;n<16;n++)for(let i=0;i<16;i++){let s=(n*16+i)*3;if(i+1<16){let o=s+3;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}if(n+1<16){let o=s+48;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}}return r>0?t/r:0}function nc(e,t=3){if(!e||e.length<=1)return{frames:e||[],heroIndex:0,hasMotion:!1};let r=e.map(h=>Bn(h)),n=r.map(rc),i=Math.max(...n),s=e.map((h,v)=>{let m=Number(h.stepMad||0),g=Math.max(1,Number(h.dwellRatio||1)),k=i>=6&&n[v]<3?.05:1;return 1/(1+Math.max(0,m-2.2)*.14)*Math.min(2.6,Math.sqrt(g))*k}),o=0;if(n[0]<3&&i>=6){let h=Math.min(6,i*.45),v=n.findIndex(m=>m>=h);v>0&&(o=v)}let a=0,l=o===0?1:0,f=-1;for(let h=0;h<e.length;h++){if(h===o)continue;let v=Er(r[o],r[h],{shiftRange:0}),m=v.globalRgbMad+v.peakBlockMad*.5;m>a&&(a=m);let g=m*s[h];g>f&&(f=g,l=h)}if(a<4.5){let h=o,v=-1;for(let m=0;m<e.length;m++){let g=n[m]*s[m];g>v&&(v=g,h=m)}return{frames:[e[h]],heroIndex:0,hasMotion:!1}}let u=[o,l],c=Math.min(t,e.length);for(;u.length<c;){let h=-1,v=-1,m=0;for(let g=0;g<e.length;g++){if(u.includes(g))continue;let k=1/0;for(let S of u){let x=Er(r[S],r[g],{shiftRange:0}),C=x.globalRgbMad+x.peakBlockMad*.4;C<k&&(k=C)}let b=k*s[g];b>v&&(v=b,m=k,h=g)}if(h===-1||m<3.6)break;u.push(h)}u.sort((h,v)=>h-v);let d=0,p=-1;for(let h=0;h<u.length;h++){let v=u[h],m=n[v]*s[v];m>p&&(p=m,d=h)}return{frames:u.map(h=>e[h]),heroIndex:d,hasMotion:!0}}function Ar(e,t,r,n,i,s,o,a,l){Vs(e,t,i,s,o,a,l.tile),Ws(e,t,i,s,o,a,1,l.borderR??148,l.borderG??163,l.borderB??184),Ks(e,r,i+l.padX,s+l.padTop,o-l.padX*2,a-l.padTop-l.padX),Le(e,t,i+2,s+2,l.pillW,l.pillH,l.pillBgR??15,l.pillBgG??23,l.pillBgB??42,255),Tr(e,t,`F${n+1}`,i+l.pillTextX,s+l.pillTextY,1,248,250,252),l.drawArrow&&Tr(e,t,">",i+o+2,s+Math.floor((a-l.arrowOff)/2),2,244,63,94)}function Js(e,{cellSize:t=400,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let m of e)try{let g=qs(m.buffer,{maxGifSamples:4,densePeaks:!0});if(g.samples.length>0){let k=g.animated?nc(g.samples,3):{frames:[g.samples[0]],heroIndex:0,hasMotion:!1};g.samples=k.frames,i.push({...m,decoded:g,displayFrames:k.frames,heroIndex:k.heroIndex||0,hasMotion:k.hasMotion})}else Xe(m.buffer)==="webp"&&s.push(m)}catch{Xe(m.buffer)==="webp"&&s.push(m)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let o=Math.min(r,i.length),a=Math.ceil(i.length/o),l=38,f=Math.max(240,t),u=Math.round(f*.94)+l,c=n+o*(f+n),d=n+a*(u+n),p=new Cr.PNG({width:c,height:d}),h=Ir&&p.data.byteOffset%4===0?new Uint32Array(p.data.buffer,p.data.byteOffset,p.data.byteLength>>2):null;return Le(p,h,0,0,c,d,241,245,249,255),i.forEach((m,g)=>{let k=g+1;m.cellNumber=k;let b=n+g%o*(f+n),S=n+Math.floor(g/o)*(u+n);Le(p,h,b,S,f,u,255,255,255,255),Ws(p,h,b,S,f,u,2,203,213,225),Le(p,h,b+2,S+2,f-4,l-2,248,250,252,255),Le(p,h,b+2,S+l,f-4,1,226,232,240,255);let x=`#${k}`;Le(p,h,b+8,S+6,x.length*18+14,26,37,99,235,255),Tr(p,h,x,b+15,S+9,3,255,255,255);let C=m.displayFrames||m.decoded.samples,y=!!(m.hasMotion&&C.length>1),E=b+8,A=S+l+7,_=f-16,M=u-l-14;if(y){let U=C.length>=3?"GIF 1>2>3":"GIF 1>2",F=U.length*12+12;Le(p,h,b+f-F-8,S+7,F,24,219,39,119,255),Tr(p,h,U,b+f-F-2,S+12,2,255,255,255),Le(p,h,E,A,_,M,30,41,59,255);for(let Y=E+8;Y<E+_-10;Y+=18)Le(p,h,Y,A+3,8,5,226,232,240,255),Le(p,h,Y,A+M-8,8,5,226,232,240,255);let O=E+6,P=A+12,R=_-12,B=M-24,D=Math.min(C.length-1,Math.max(0,Number(m.heroIndex||0))),j=C[D]||C[0];if((j&&j.height>0?j.width/j.height:1.5)<1.32){let T=Math.max(76,Math.round((R-8)*.285)),w=R-T-8,L=O+w+8;Ar(p,h,j,D,O,P,w,B,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let q=8,X=Math.floor((B-q*(C.length-1))/C.length);C.forEach(($,W)=>{let H=W===D,G=P+W*(X+q);if(Ar(p,h,$,W,L,G,T,X,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:H?217:15,pillBgG:H?119:23,pillBgB:H?6:42,borderR:H?245:148,borderG:H?158:163,borderB:H?11:184,drawArrow:!1}),W<C.length-1){let N=L+Math.floor(T/2),Q=G+X+2;Le(p,h,N-4,Q,9,2,248,250,252,255),Le(p,h,N-2,Q+2,5,2,248,250,252,255),Le(p,h,N,Q+4,1,1,248,250,252,255)}})}else{let T=Math.round((B-8)*.64),w=P+T+8,L=Math.max(48,B-T-8);Ar(p,h,j,D,O,P,R,T,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let q=12,X=Math.floor((R-q*(C.length-1))/C.length);C.forEach(($,W)=>{let H=W===D;Ar(p,h,$,W,O+W*(X+q),w,X,L,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:H?217:15,pillBgG:H?119:23,pillBgB:H?6:42,borderR:H?245:148,borderG:H?158:163,borderB:H?11:184,arrowOff:12,drawArrow:W<C.length-1})})}}else Vs(p,h,E,A,_,M,10),Ks(p,C[0],E+4,A+4,_-8,M-8)}),{pngBuffer:Cr.PNG.sync.write(p,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}var sc="agy-stickers/1",Xs=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function Zs(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function Qs(e,{includePerceptual:t=!0,thresholds:r=_r}={}){let n=e.listAll(),i=t?e.readFingerprints():{},s=!1,o=new kr([],r);for(let a of n){if(!t){o.add(null,a.hash);continue}let l=i[a.hash];if(!l&&a.hash&&a.ext&&a.ext!=="webp")try{let f=Mr(e.readMediaBytes(a),{includeFingerprint:!0,fullGifKeyframes:!1});f.fingerprint&&(l=f.fingerprint,i[a.hash]=l,s=!0)}catch{}!l&&a.dhash&&(l={dhash:a.dhash,aspect:a.height>0?Math.round(a.width/a.height*1e3):0,animated:!!a.animated,frameCount:1,fullKeyframes:!a.animated,grids:[]}),o.add(l,a.hash,a.animated?()=>e.readMediaBytes(a):null)}if(s)try{e.writeFingerprints(i)}catch{}return o}function eo(e,t,{dedupePerceptual:r=!0,...n}={}){let i=Xe(t);if(!i||t.length>mt)return{status:"unsupported"};let s=gr(t);if(e.hasExactHash(s))return{status:"exact_dup"};let o=Mr(t,{includeFingerprint:!0,fullGifKeyframes:!1});return i!=="webp"&&(!o.width||!o.height)?{status:"unsupported"}:r&&o.fingerprint&&e.findDuplicate(o.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:l=>Mr(l,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(o.fingerprint,s,o.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:o}})}function to(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function ro(e,{outPath:t}={}){let r=e.listAll();if(r.length===0)throw new Error("Library is empty; add at least one sticker first");if(r.length>zt)throw new Error(`A pack can contain at most ${zt} stickers`);let n={},i=[],s=0;r.forEach((f,u)=>{let c=e.readMediaBytes(f);if(s+=c.length,s>_t-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(_t/1024/1024)} MiB)`);let d=`media/${u}.${f.ext}`;n[d]=new Uint8Array(c.buffer,c.byteOffset,c.byteLength);let p=it(f.aiPolicy);i.push({name:f.name,category:f.category,keywords:f.keywords,...f.lore?{lore:f.lore}:{},...p!=="normal"?{aiPolicy:p}:{},annotated:!!f.annotated,pendingTag:!!f.pendingTag,file:d})}),n["manifest.json"]=mr(JSON.stringify({format:sc,exportedAt:new Date().toISOString(),count:i.length,stickers:i},null,2));let o=Buffer.from(Di(n,{level:6})),a=ic.createHash("sha256").update(o).digest("hex").slice(0,12),l=t?Ke.resolve(t):Ke.join(e.exportsDir,`agy-stickers-${a}.zip`);return Ie(l,o),{path:l,count:i.length,bytes:o.length}}function oc(e,{maxEntries:t=zt+5,maxTotalBytes:r=_t*2,maxEntryBytes:n=mt}={}){let i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s={},o=0,a=0,l=0,f=new Ni(c=>{let d=String(c.name||"");if(d.endsWith("/"))return;if(Zs(d),++o>t)throw new Error(`Too many entries in pack (limit ${zt})`);let p=d==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof c.originalSize=="number"&&c.originalSize>=0){if(c.originalSize>p)throw new Error(`${d} exceeds per-image size limit`);if(a+=c.originalSize,a>r)throw new Error("Uncompressed pack size exceeds safety limit")}let h=[],v=0;c.ondata=(m,g,k)=>{if(m)throw m;if(g&&g.byteLength>0){if(v+=g.byteLength,l+=g.byteLength,v>p)throw new Error(`${d} exceeds per-image size limit`);if(l>r)throw new Error("Uncompressed pack size exceeds safety limit");h.push(g)}k&&(s[d]=h.length===1?h[0]:new Uint8Array(Buffer.concat(h)))},c.start()});f.register(Bi),f.register(hn);let u=65536;for(let c=0;c<i.length;c+=u){let d=Math.min(i.length,c+u);f.push(i.subarray(c,d),d>=i.length)}return s}function no(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>_t)throw new Error(`Pack archive is too large (limit ${Math.round(_t/1024/1024)} MiB)`);let n=oc(t),i=c=>String(c||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=n["manifest.json"]?(JSON.parse(yr(n["manifest.json"]))?.stickers||[]).map(c=>({rel:Zs(c.file),name:i(c.name),category:i(c.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(c.keywords),lore:gt(c.lore),aiPolicy:c.aiPolicy!==void 0&&kt(c.aiPolicy)?it(c.aiPolicy):void 0,annotated:!!c.annotated,pendingTag:c.pendingTag!==void 0?!!c.pendingTag:!i(c.keywords)})):Object.keys(n).filter(c=>Xs.has(Ke.extname(c).toLowerCase())).map(c=>({rel:c,name:`untagged_${Ke.parse(c).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0})),o=Qs(e,{includePerceptual:r}),a=[],l={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},f=[];for(let c of s)try{let d=n[c.rel];if(!d)throw new Error(`Missing image file ${c.rel}`);let p=Buffer.from(d.buffer,d.byteOffset,d.byteLength);if(p.length>mt)throw new Error(`${c.rel} exceeds per-image size limit`);let h=eo(o,p,{dedupePerceptual:r,name:c.name||Ke.parse(c.rel).name,category:c.category,keywords:c.keywords,...c.lore?{lore:c.lore}:{},...c.aiPolicy?{aiPolicy:c.aiPolicy}:{},annotated:c.annotated,pendingTag:c.pendingTag});to(h,l,a,!0)}catch(d){f.push(d.message)}let u=e.addStickersBatch(a);return l.skippedDuplicate+=u.duplicates.length,f.push(...u.errors),{added:u.added.length,skippedDuplicate:l.skippedDuplicate,skippedExact:l.skippedExact,skippedPerceptual:l.skippedPerceptual,pendingTag:l.pendingTag,total:s.length,errors:f}}function io(e,t=!0,r=[]){for(let n of Kt.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Ke.join(e,n.name);if(n.isDirectory())t&&io(i,!0,r);else if(n.isFile()){let s=Ke.extname(n.name).toLowerCase();(Xs.has(s)||s==="")&&r.push(i)}}return r}function so(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Ke.resolve(t);if(!Kt.existsSync(s)||!Kt.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let o=io(s,r),a=Qs(e,{includePerceptual:n}),l=0,f={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},u=[],c=[];for(let p of o){if(u.length>=i)break;l++;try{let h=Kt.statSync(p);if(h.size===0||h.size>mt){f.skippedUnsupported++;continue}let v=Kt.readFileSync(p),m=Ke.parse(p).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),g=eo(a,v,{dedupePerceptual:n,name:m?m.slice(0,20):`untagged_${u.length+1}`});to(g,f,u)}catch(h){c.push(`${Ke.basename(p)}: ${h.message}`)}}let d=e.addStickersBatch(u);return f.skippedDuplicate+=d.duplicates.length,c.push(...d.errors),{folder:s,folderHint:Ke.basename(s),scanned:l,added:d.added.length,skippedDuplicate:f.skippedDuplicate,skippedExact:f.skippedExact,skippedPerceptual:f.skippedPerceptual,skippedUnsupported:f.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:c.slice(0,20)}}var ac="https://generativelanguage.googleapis.com/v1beta",lc="https://api.openai.com/v1",cc=/^gemini-(?:1(?:\.\d+)?|2(?:\.[05])?)(?:-|$)/i,fc=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,Vt=new Map;function uc(e,t){Vt.size>=256&&!Vt.has(e)&&Vt.clear(),Vt.set(e,!!t)}function dc(e,t){let r=Vt.get(t);if(r!==void 0)return r;let n=String(e||"").trim().replace(/^models\//i,"");return cc.test(n)?!1:/^gemini-/i.test(n)||/thinking/i.test(n)}function hc(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&Gr(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function lo(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function ft(e,t){let r=String(e||"");for(let n of lo(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function pc(e,t){let r=String(e||"").trim().replace(/\/+$/,"");try{let i=new URL(r);r=`${i.origin.toLowerCase()}${i.pathname.replace(/\/+$/,"")}`}catch{r=r.toLowerCase()}let n=String(t||"").trim().replace(/^models\//i,"").toLowerCase();return`${r}|${n}`}function oo(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function gc(e,t){let r=String(e||"");return r?lo(t,4).some(n=>r.includes(n)):!1}function Lr(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function ao(e,t,r){let n=new Set([oo(t)]);if(r.trim()){let i=oo(r);i&&n.add(i)}return n.has(e)}function co({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:o,batchSize:a=16,allowEmptyModel:l=!1}={}){let f=String(t||(r?"env":"auto")).trim().toLowerCase();if(!["auto","manual","env","none"].includes(f))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let u=null;if((f==="env"||f==="auto"&&r)&&(u=ui(r),!u))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let c=String(e||u?.provider||"openai").trim().toLowerCase();if(c!=="gemini"&&c!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let d=c==="gemini",p=u?.defaultBaseUrl||(d?ac:lc),h=u?process.env[u.baseUrlEnv]||"":(d?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",v=u?process.env[u.modelEnv]||"":(d?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",m=hc(i||h||p),g=new URL(m),k=g.origin.toLowerCase(),b=Gr(g.hostname),S="";if(f==="none"){if(!b)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${g.host}.`)}else if(f==="manual"){if(S=String(n||"").trim(),!S&&!b)throw new Error(`Please paste a session API key for ${g.host}, or choose a detected environment variable.`)}else if(f==="env"||u){if(b)throw new Error(`Refusing to send environment variable ${u.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!ao(k,u.defaultBaseUrl,h))throw new Error(`Refusing to send ${u.envName} to unrecognized host "${g.host}". Match the endpoint to ${new URL(u.defaultBaseUrl).host}, set ${u.baseUrlEnv}, or paste a manual session key.`);if(S=String(process.env[u.envName]||"").trim(),!S)throw new Error(`Environment variable ${u.envName} is empty or not set.`)}else{let C=(d?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",y=!b&&ao(k,p,h);if(S=String(n||"").trim()||(y?String(C).trim():""),!S&&!b)throw new Error(`Missing API key for ${g.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${d?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let x=String(s||(f==="env"||!i&&f==="auto"?v:"")||"").trim();if(!x&&!l)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");return{provider:c,keySource:f,envKeyName:u?.envName||"",apiKey:S,baseUrl:m,model:x,lang:$e(o),batchSize:Math.max(1,Math.min(16,Number(a)||16))}}function fo(e){return String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,240)}function mc(e,{lang:t="en",mode:r="sheet",contextHint:n=""}={}){let i=t==="zh",s=fi(t).join(i?"\u3001":", "),o=fo(n),a=e.map((f,u)=>{let c=r==="sheet"?`#${f.cellNumber}`:`Image ${u+1}`,d=!!(f.decoded?.animated??f.animated),p=f.decoded?.frameCount||0,h=d?i?` [GIF${p?`\xB7${p}f`:""}\xB7F1\u2192F3\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${p?` ${p}f`:""}; F1->F3 one subject]`:"";return`${c} -> id="${f.id}"${h}`}).join(`
`);if(i){let f=[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2\u300D\u683C\u5185\u91D1\u8272\u8FB9\u6846\u5927\u56FE(\u4E0A\u65B9\u6216\u5DE6\u4FA7)\u662F\u76F8\u90BB\u8FDE\u5E27\u7684\u9AD8\u6E05\u4E3B\u5E27\u653E\u5927\uFF0C\u6574\u683C\u540C\u5C5E\u540C\u4E00\u52A8\u56FE\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u517C\u770B\u5927\u4E3B\u5E27\u4E94\u5B98\u7EC6\u8282\u4E0E F1\u2192F3 \u52A8\u4F5C\u548C\u5B57\u5E55\u6F14\u53D8\u3002","2. \u8BA4\u4EBA/\u8BA4\u89D2\u8272\u4F18\u5148\uFF1A\u51FA\u73B0\u53EF\u8FA8\u8BC6\u7684\u771F\u5B9E\u4EBA\u7269(\u660E\u661F/\u6B4C\u624B/\u7231\u8C46/\u4E3B\u64AD/\u9009\u624B)\u3001\u52A8\u6F2B\u6216\u6E38\u620F\u89D2\u8272\u3001\u865A\u62DF\u4E3B\u64AD\u3001\u5F71\u89C6\u5267\u540D\u573A\u9762\u6216\u70ED\u6897\u539F\u578B\u65F6\uFF0C\u52A1\u5FC5\u5C06\u51C6\u786E\u59D3\u540D/\u89D2\u8272\u540D/\u4F5C\u54C1\u540D\u5199\u5165 name \u6216 keywords\uFF08\u6709\u5B57\u5E55\u6216\u5DF2\u8BA4\u51FA\u5267\u540D\u4E5F\u7EDD\u4E0D\u53EA\u6284\u5B57\uFF0C\u5FC5\u8865\u5177\u4F53\u4EBA\u7269/\u89D2\u8272\u540D\u4E0E\u51FA\u5904\uFF09\uFF1B\u771F\u4EBA\u649E\u8138\u65E0\u961F\u670D/\u5267\u96C6\u94C1\u8BC1\u65F6\u5B81\u5199\u6218\u961F/\u4F5C\u54C1\u540D+\u5916\u8C8C\uFF0C\u4E25\u7981\u5F20\u51A0\u674E\u6234\u9519\u8BA4\u4ED6\u4EBA\u6216\u865A\u62DF\u4E3B\u64AD\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${s}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4EBA\u7269/\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD\uFF1B\u82E5\u5C5E\u77E5\u540D\u70ED\u6897\uFF0C\u52A1\u5FC5\u8865\u51652~4\u4E2A\u804A\u5929\u5E38\u7528\u63A5\u6897\u53E3\u5934\u7985/\u5BF9\u6697\u53F7\u77ED\u8BCD/\u539F\u53F0\u8BCD\u3002","5. lore(\u9009\u586B\uFF0C\u226418\u5B57\uFF0C\u7981\u5FCC\u524D\u7F6E\uFF1B\u666E\u901A\u56FE\u6216\u62FF\u4E0D\u51C6\u5FC5\u7559\u7A7A\u4E25\u7981\u778E\u7F16): \u4EC5\u9AD8\u7F6E\u4FE1\u8BA4\u51FA\u77E5\u540D\u6897/\u53CD\u8BBD/\u5708\u5C42\u9ED1\u6897\u65F6\u586B\u5199\uFF0C\u5148\u628A\u7981\u5FCC/\u8BED\u6C14\u653E\u6700\u524D(\u5982\u201C\u7981\u4E3B\u52A8\u4EC5\u63A5\u6897\uFF1B\u53CD\u8BBD\u5439\u6367\u975E\u771F\u5938\u201D)\u3002",'6. risk(\u9009\u586B\uFF0C\u9ED8\u8BA4"safe"): \u4EC7\u6068\u6781\u7AEF/\u79CD\u65CF\u6B67\u89C6/\u5730\u57DF\u9ED1/\u6076\u6027\u4EBA\u8EAB\u653B\u51FB\u586B"high"\uFF1B\u7C89\u9ED1\u53CD\u8BBD/\u5F3A\u9634\u9633/\u5DF2\u9AD8\u5EA6\u89E3\u6784\u7684\u4F53\u80B2\u6216\u4E9A\u6587\u5316\u6076\u641E\u6897\u586B"edgy"(lore\u4EE5\u201C\u7981\u4E3B\u52A8\u4EC5\u63A5\u6897\uFF1B\u201D\u5F00\u5934)\uFF1B\u666E\u901A\u56FE\u7701\u7565\u3002'];return o&&f.push(`[\u4E00\u6B21\u6027\u5708\u5B50\u53C2\u8003] ${o}\u3002\u8BF7\u79EF\u6781\u5728\u8BE5\u5708\u5B50\u8303\u56F4\u5185\u8FA8\u8BA4\u7279\u5F81\u543B\u5408\u7684\u4EBA\u7269\u3001\u89D2\u8272\u4E0E\u5708\u5185\u6897\u5E76\u5199\u5165\u51C6\u786E\u540D\u5B57\uFF1B\u540C\u65F6\u5B88\u4F4F\u53CD\u951A\u70B9\u7EA2\u7EBF\uFF1A\u4EC5\u5BF9\u660E\u663E\u65E0\u5173\u6216\u4EC5\u5916\u89C2\u7565\u4F3C\u7684\u6DF7\u5165\u56FE/\u8DEF\u4EBA\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\u5E76\u7559\u7A7Alore\uFF0C\u4E25\u7981\u786C\u5957\u9519\u8BA4\u3002`),f.push(a,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4(\u666E\u901A\u5B89\u5168\u56FE\u53EF\u7701\u7565lore\u4E0Erisk)\uFF1A[{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),f.join(`
`)}let l=[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2" cells show a gold-bordered enlarged Hero keyframe (top or left) beside the chronological F1->F3 strip\u2014all ONE animated subject (never count multiples); use the Hero frame for crisp faces/text and the strip for motion & caption punchlines.',"2. Identity-first: whenever a cell depicts a recognizable real person (celebrity/idol/streamer/athlete/pro), anime/game character, VTuber, film/TV scene, or known meme, put their accurate name/character/source in name or keywords (never merely copy on-screen captions or stop at only the show name\u2014include the character/actor/figure too); when live-action faces look similar without matching jersey/show proof, prefer team/show + objective appearance rather than misattributing a teammate or VTuber.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${s}.`,"4. keywords: 6-10 space-separated words (person/subject + emotion/text + chat slang; for known memes, include 2-4 real reply catchphrases, slang triggers, or iconic quote words people type in chat).",'5. lore (optional, <=35 chars, boundary FIRST; OMIT for ordinary memes or when unsure\u2014never hallucinate): only for high-confidence memes/irony/subculture jokes, put usage boundary first (e.g., "mirror-only; ironic praise").','6. risk (optional, default "safe"): "high" for hate speech/racism/extremist figures/regional-hate/slurs/direct personal attacks; "edgy" for fandom/hater irony or widely deconstructed dark/sports parody memes (start lore with "mirror-only;"); omit for normal memes.'];return o&&l.push(`[One-time circle hint] ${o}. Actively identify matching figures, characters, and subculture memes within this circle and put accurate names in name/keywords; uphold ANTI-ANCHORING RULE: NEVER force-fit lookalikes (similar glasses/build), other figures, or ordinary memes\u2014tag them objectively and omit lore.`),l.push(a,'Return ONLY JSON array (omit lore & risk for ordinary safe memes): [{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),l.join(`
`)}function uo(e){let t=String(e||"").trim(),r=t.match(/```(?:json)?\s*([\s\S]*?)```/i),n=r?r[1].trim():t,i=n.indexOf("["),s=n.lastIndexOf("]");if(i===-1||s===-1||s<=i)throw new Error("Model response did not contain a valid JSON array");let o;try{o=JSON.parse(n.slice(i,s+1))}catch{throw new Error("Model response contained malformed JSON")}if(!Array.isArray(o))throw new Error("Model response JSON root was not an array");return o}function Pr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function ho(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function yc(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${ft(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${ft(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function Fn({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:o=fetch,signal:a}){let l;try{l=await o(e,{method:t,headers:r,redirect:"error",signal:a,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(f){throw a?.aborted||f?.name==="AbortError"?Lr():new Error(`${i} request failed: ${ft(f?.message||f,s)}`)}if(!l.ok){let f=typeof l.text=="function"?await l.text():"",u=new Error(`${i} HTTP ${l.status}: ${ft(f,s)}`);throw u.status=l.status,u.rawBody=f,u}return yc(l,i,s)}async function xc({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=String(t||"").trim().replace(/^models\//i,"");if(!a)throw new Error("Model ID is required.");let l=String(i||"").trim().replace(/\/+$/,""),f=`${l}/models/${encodeURIComponent(a)}:generateContent`,u=[{text:r},...n.map(y=>({inline_data:{mime_type:y.mimeType,data:y.base64}}))],c={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},d=pc(l,a),p=dc(a,d),h={temperature:.2,responseMimeType:"application/json",...p?{thinkingConfig:{thinkingLevel:"LOW"}}:{}},v,m=1;try{v=await Fn({url:f,headers:c,body:{contents:[{parts:u}],generationConfig:h},label:"Gemini API",apiKey:e,fetchImpl:s,signal:o})}catch(y){if(p&&y?.status===400&&fc.test(y.rawBody||y.message||"")&&!o?.aborted)delete h.thinkingConfig,m=2,v=await Fn({url:f,headers:c,body:{contents:[{parts:u}],generationConfig:h},label:"Gemini API",apiKey:e,fetchImpl:s,signal:o}),uc(d,!1);else throw y}let k=(v?.candidates?.[0]?.content?.parts||[]).filter(y=>!y?.thought).map(y=>y?.text||"").join(""),b=v?.usageMetadata||{},S=Number(b.promptTokenCount||0),x=Number(b.candidatesTokenCount||0)+Number(b.thoughtsTokenCount||0),C;try{C=uo(k)}catch(y){throw new Error(`Gemini API output parse failed: ${ft(y?.message||y,e)}`)}return{items:C,usage:{inputTokens:S,outputTokens:x,totalTokens:Number(b.totalTokenCount||S+x),apiCalls:m}}}async function vc({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=`${i}/chat/completions`,l={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},f=[{type:"text",text:r},...n.map(g=>({type:"image_url",image_url:{url:`data:${g.mimeType};base64,${g.base64}`}}))],u=await Fn({url:a,headers:l,body:{model:t,temperature:.2,messages:[{role:"user",content:f}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:o}),c=u?.choices?.[0]?.message?.content,d=Array.isArray(c)?c.map(g=>typeof g=="string"?g:g?.text||"").join(""):String(c||""),p=u?.usage||{},h=Number(p.prompt_tokens||0),v=Number(p.completion_tokens||0),m;try{m=uo(d)}catch(g){throw new Error(`OpenAI-compatible API output parse failed: ${ft(g?.message||g,e)}`)}return{items:m,usage:{inputTokens:h,outputTokens:v,totalTokens:Number(p.total_tokens||h+v),apiCalls:1}}}function bc(e,t,r){let n=[],i=[],s=new Set;for(let o of Array.isArray(e)?e:[]){if(!o||typeof o!="object")continue;let a=String(o.id||"").trim();if(!a||!t.has(a)||s.has(a))continue;if([a,o.name,o.category,o.keywords,o.lore,o.risk,o.aiPolicy,o.ai_policy].some(d=>gc(d,r))){i.push(`Sticker ${a}: rejected model output containing credential material`);continue}let l=String(o.name||"").trim(),f=String(o.keywords||"").trim();if(!l||!f){i.push(`Sticker ${a}: model omitted required name or keywords`);continue}let u=gt(o.lore,{stripPlaceholders:!0}),c=Zr(o.risk);s.add(a),n.push({id:a,name:l,category:String(o.category||"").trim(),keywords:f,...u?{lore:u}:{},...c!=="safe"?{risk:c}:{}})}return{accepted:n,rejectedErrors:i}}async function wc(e,t={}){let r=co(t),n=fo(t.contextHint),i=t.fetchImpl||fetch,s=t.signal,o=e.listAll().filter(S=>S.pendingTag);if(o.length===0)return{done:!0,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Pr()};let a=o.slice(0,r.batchSize),l={},f=a.map(S=>(l[S.id]=S.updatedAt||"",{id:S.id,name:S.name,ext:S.ext,animated:!!S.animated,buffer:e.readMediaBytes(S)})),{pngBuffer:u,sheetItems:c,directItems:d}=Js(f,{cellSize:400,cols:4}),p=Pr(),h=[],v={manual_only:[],dampen:[]},m=0,g=r.provider==="gemini"?xc:vc,k=async(S,x,C)=>{let y=mc(S,{lang:r.lang,mode:C,contextHint:n}),E=await g({apiKey:r.apiKey,model:r.model,prompt:y,images:x,baseUrl:r.baseUrl,fetchImpl:i,signal:s});if(ho(p,E.usage),s?.aborted){if(C==="direct")return h.push("Tagging cancelled before writing WebP batch"),!1;throw Lr()}let{accepted:A,rejectedErrors:_}=bc(E.items,new Set(S.map(M=>M.id)),r.apiKey);if(h.push(..._),A.length>0){let M=e.applyBatchTags(A,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:l});m+=M.updated,h.push(...M.errors),M.safetyProtected?.manual_only?.length&&v.manual_only.push(...M.safetyProtected.manual_only),M.safetyProtected?.dampen?.length&&v.dampen.push(...M.safetyProtected.dampen)}return!0};if(u&&c.length>0){if(s?.aborted)throw Lr();await k(c,[{mimeType:"image/png",base64:u.toString("base64")}],"sheet")}for(let S=0;S<d.length;S+=8){if(s?.aborted){if(m>0){h.push("Tagging cancelled before remaining WebP items completed");break}throw Lr()}let x=d.slice(S,S+8),C=x.map(y=>({mimeType:Xr(y.ext||"webp"),base64:y.buffer.toString("base64")}));try{if(!await k(x,C,"direct"))break}catch(y){if(m>0||p.apiCalls>0){h.push(ft(y?.message||y,r.apiKey));break}throw y}}let b=e.stats().pendingTag;return{done:b===0,pendingBefore:o.length,processed:a.length,updated:m,remainingPending:b,errors:h,safetyProtected:v,usage:p}}async function po(e,t={}){let r=co(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(c=>c.pendingTag).length;if(i===0)return{totalPending:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Pr()};let s=Math.ceil(i/r.batchSize),o=0,a=0,l=[],f={manual_only:[],dampen:[]},u=Pr();for(let c=0;c<s+2;c++){let d=e.listAll().filter(h=>h.pendingTag).length;if(d===0)break;o++;let p=Math.min(r.batchSize,d);n({batch:o,totalBatches:s,count:p});try{let h=await wc(e,t);if(a+=h.updated,ho(u,h.usage),l.push(...h.errors),h.safetyProtected?.manual_only?.length&&f.manual_only.push(...h.safetyProtected.manual_only),h.safetyProtected?.dampen?.length&&f.dampen.push(...h.safetyProtected.dampen),h.updated===0){h.errors.length===0&&l.push(`Batch ${o}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<p)break}catch(h){l.push(`Batch ${o}: ${ft(h?.message||h,r.apiKey)}`);break}}return{totalPending:i,updated:a,remainingPending:e.stats().pendingTag,errors:l,safetyProtected:f,usage:u}}import Ac from"node:crypto";import Fe from"node:fs";import Cc from"node:os";import nt from"node:path";import{execFileSync as _o,spawn as Tc}from"node:child_process";import Sc from"node:crypto";function mo(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let o=JSON.parse(e.subarray(16,16+i).toString("utf8")),a=e.subarray(s);return{tree:o,payload:a}}function yo(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function bt(e,t){let{tree:r,payload:n}=mo(e),i=yo(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),o=s+Number(i.size);if(s<0||o>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,o))}function*xo(e){for(let t of Object.values(e||{}))t&&t.files?yield*xo(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function go(e){return Sc.createHash("sha256").update(e).digest("hex")}function kc(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(go(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=go(t),r.blocks=n}function vo(e,t){let{tree:r,payload:n}=mo(e),i=new Map;for(let[p,h]of Object.entries(t||{})){let v=yo(r,p);if(!v)throw new Error(`Target entry not found in ASAR: ${p}`);let m=Number(v.offset),g=m+Number(v.size);n.subarray(m,g).equals(h)||i.set(v,{start:m,end:g,data:Buffer.from(h)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([p,h])=>({entry:p,...h})).sort((p,h)=>p.start-h.start),o=[],a=0;for(let p of s){if(p.start<a||p.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");o.push(n.subarray(a,p.start)),o.push(p.data),a=p.end}o.push(n.subarray(a));let l=Buffer.concat(o);for(let p of xo(r.files)){let h=Number(p.offset),v=h+Number(p.size),m=0;for(let g of s)if(h>=g.end)m+=g.data.length-(g.end-g.start);else if(h<g.end&&v>g.start&&p!==g.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(p.offset=String(h+m),i.has(p)){let g=i.get(p).data;p.size=g.length,kc(p,g)}}let f=Buffer.from(JSON.stringify(r),"utf8"),u=f.length+3&-4,c=Buffer.alloc(16);c.writeUInt32LE(4,0),c.writeUInt32LE(u+8,4),c.writeUInt32LE(u+4,8),c.writeUInt32LE(f.length,12);let d=Buffer.alloc(u-f.length);return Buffer.concat([c,f,d,l])}import Pt from"node:fs";import Rn from"node:os";import Oe from"node:path";import{execFileSync as Ec}from"node:child_process";var Jt=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,Xt=`
/* AGY_STICKERS_MAIN_END_V1 */
`,Zt=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,Qt=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function Or(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Oe.resolve(t);Pt.existsSync(n)&&Pt.statSync(n).isDirectory()?r.push(Oe.join(n,"resources","app.asar"),Oe.join(n,"Contents","Resources","app.asar"),Oe.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Oe.join(Rn.homedir(),"AppData","Local");r.push(Oe.join(n,"Programs","Antigravity","resources","app.asar"),Oe.join(n,"Programs","antigravity","resources","app.asar"),Oe.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Oe.join(Rn.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=Ec("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Oe.dirname(Pt.realpathSync(n));r.push(Oe.join(i,"resources","app.asar"),Oe.join(Oe.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Oe.join(Rn.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Oe.basename(n).toLowerCase()==="app.asar"&&Pt.existsSync(n)&&Pt.statSync(n).isFile())return Pt.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function Dr(e){let t=bt(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=bt(e,n),s=Oe.posix.join(Oe.posix.dirname(n),"preload.js"),o;try{o=bt(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let a=i.toString("utf8"),l=o.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(a))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!l.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let f=a.includes(Jt.trim())&&a.includes(Xt.trim()),u=l.includes(Zt.trim())&&l.includes(Qt.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:f&&u,partial:f!==u}}function bo({dataDir:e}){let r=`;(() => {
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
})();`;return`${Jt}${r}${Xt}`}var wo=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","bye","wave","goodbye"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","sad","cry","panic","cooked","help","sweat"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","smirk","teasing","troll","cheeky"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]}];function So(e,t,r,n=5){if(!Array.isArray(t)||t.length===0)return null;let i=String(e||"").replace(/\u200B/g,""),s=i.trim();if(!s)return null;if(i.includes("`")){let m=i.length,g=0,k=0,b=0;for(;g<m;){let S=g===0||i.charCodeAt(g-1)===10;if(!b&&S){let x=g;for(;x<m&&x-g<3&&i.charCodeAt(x)===32;)x++;if(x<m&&i.charCodeAt(x)===96){let C=0;for(;x+C<m&&i.charCodeAt(x+C)===96;)C++;if(C>=3){let y=i.indexOf(`
`,x+C),E=y===-1?m:y;if(!k){k=C,g=y===-1?m:y+1;continue}let A=x+C;for(;A<E&&(i.charCodeAt(A)===32||i.charCodeAt(A)===9||i.charCodeAt(A)===13);)A++;if(C>=k&&A===E){k=0,g=y===-1?m:y+1;continue}}}}if(k){let x=i.indexOf(`
`,g);g=x===-1?m:x+1;continue}if(i.charCodeAt(g)===96){let x=0;for(;g+x<m&&i.charCodeAt(g+x)===96;)x++;b?x===b&&(b=0):b=x,g+=x;continue}g++}if(k||b)return null}let o=i.match(/:([^:\s\r\n`]{1,18})$/);if(o){let m=i.length-o[0].length,g=m>0?i[m-1]:"",k=i.lastIndexOf(`
`,m-1)+1,b=i.slice(k,m),S=m===0||/\s/.test(g)||g.charCodeAt(0)>127,x=/^[A-Za-z0-9_\u0080-\uFFFF]/.test(o[1]),C=m>0&&!/\s/.test(g)&&/:[^:\s\r\n][^:\r\n]{0,31}$/.test(b.replace(/:[^:\r\n]{1,32}:/g,""));if(S&&x&&!C){let y=o[1].toLowerCase(),E=[];for(let A=0;A<t.length;A++){let _=t[A],M=_._nameL??(_.name||"").toLowerCase(),U=_._kwL??(_.keywords||"").toLowerCase(),F=_._catL??(_.category||"").toLowerCase(),O=0;M===y?O+=160:M.startsWith(y)?O+=95:M.includes(y)&&(O+=65),U.includes(y)&&(O+=32),F.includes(y)&&(O+=20),O>0&&(O+=_._boost??(_.annotated?16:0)+(_.pinned?14:0)+Math.min(8,_.useCount||0),E.push({score:O,sticker:_}))}return E.sort((A,_)=>_.score-A.score),E.length===0?null:{mode:"colon",trigger:o[0],replaceLen:o[0].length,items:E.slice(0,n).map(A=>A.sticker)}}}if(s.length<2||s.length>48||/[\r\n]/.test(s)||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(s)||/:[^:\r\n]{1,32}:\s*$/.test(s))return null;let a=s.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),l=(a[a.length-1]||s).slice(-10),f=l.toLowerCase(),u=new Set;f.length>=2&&u.add(f);let c=f.replace(/[?!？！]+/g,"");c.length>=2&&c.length<=6&&u.add(c);for(let m=0;m<=c.length-2;m++){let g=c.slice(m,m+2);/[\u4e00-\u9fa5]{2}/.test(g)&&u.add(g)}let d=!1;for(let m=0;m<r.length;m++){let g=r[m];if(g.match.test(l)||g.match.test(s.slice(-14))){d=!0;for(let k=0;k<g.expand.length;k++)u.add(g.expand[k].toLowerCase())}}let p=[],h=d?28:40,v=Array.from(u);for(let m=0;m<t.length;m++){let g=t[m],k=g._nameL??(g.name||"").toLowerCase(),b=g._kwL??(g.keywords||"").toLowerCase(),S=g._catL??(g.category||"").toLowerCase(),x=0;c.length>=2&&k.includes(c)&&(x+=65),c.length>=2&&b.includes(c)&&(x+=45);for(let C=0;C<v.length;C++){let y=v[C];y.length<2||(k.includes(y)&&(x+=26),b.includes(y)&&(x+=18),S.includes(y)&&(x+=10))}x>=h&&(x+=g._boost??(g.annotated?18:0)+(g.pinned?14:0)+Math.min(8,g.useCount||0),p.push({score:x,sticker:g}))}return p.sort((m,g)=>g.score-m.score),p.length===0?null:{mode:"phrase",trigger:l,replaceLen:s.length<=8?s.length:0,items:p.slice(0,n).map(m=>m.sticker)}}function _c({mode:e="ipc",baseUrl:t="",token:r="",instanceId:n=""}={}){let i=wo.map(f=>`{ match: ${f.match.toString()}, expand: ${JSON.stringify(f.expand)} }`).join(`,
      `),s=JSON.stringify(Object.fromEntries(ur.map(f=>[f.key,f.en]))),o=e==="http",a=String(n||(o?"sidecar":"ipc"));return`;(() => {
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
    const matchInlineSuggestionsCore = ${So.toString()};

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
          s._catL = (s.category || '').toLowerCase() + (enCat ? ' ' + enCat : '');
          s._hay = s._nameL + ' ' + s._catL + ' ' + s._kwL;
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
})();`}function ko(){return`${Zt}${_c({mode:"ipc"})}${Qt}`}function Eo(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),o=e.indexOf(i,s);if(o===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let a=s>0&&e[s-1]===`
`?s-1:s,l=o+i.length,f=l<e.length&&e[l]===`
`?l+1:l;return e.slice(0,a)+e.slice(f)}function Un(e,t,{dataDir:r}={}){let n=Dr(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=Eo(bt(e,n.mainEntry).toString("utf8"),Jt,Xt),s=Eo(bt(e,n.preloadEntry).toString("utf8"),Zt,Qt);return vo(e,{[n.mainEntry]:Buffer.from(t==="install"?i+bo({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+ko():s,"utf8")})}var Ao=e=>nt.join(st(e),"desktop-state.json");function Br(e){let t=Ao(e);if(!Fe.existsSync(t))return null;try{return JSON.parse(Fe.readFileSync(t,"utf8"))}catch{return null}}function Ic(e,t){let r=Ao(e);if(!t){try{Fe.unlinkSync(r)}catch{}return}Ie(r,JSON.stringify(t,null,2))}var jn=(e,t,r)=>Ic(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function Gn(){if(process.platform!=="win32")return!1;try{return _o("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var er=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function Mc(){if(process.platform==="win32"){try{_o("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&Gn();e++)er(250);er(450)}}function Lc(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[nt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),nt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[nt.resolve(nt.dirname(e),"..","Antigravity.exe")]:[],nt.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(Fe.existsSync(i)){Tc("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var Co=e=>nt.join(Cc.tmpdir(),`agy-stickers-asar-${Ac.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function zn(e){try{let t=nt.resolve(nt.dirname(e),"..","Info.plist");return Fe.existsSync(t)&&Fe.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function tr(e,{target:t,dataDir:r,restart:n=!1}={}){let i=st(r),s=Br(i),o=Or(t||(e==="uninstall"?s?.target:void 0));if(e==="install"&&process.platform==="darwin"&&zn(o))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let a=Fe.readFileSync(o),l=Un(a,e,{dataDir:i});if(a.equals(l))return jn(e,i,o),{changed:!1,target:o};if(n&&process.platform==="win32"){if(Mc(),Gn())throw new Error('Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.');for(let u=0;u<20;u++)try{Fe.closeSync(Fe.openSync(o,"r+"));break}catch(c){if(c&&(c.code==="EBUSY"||c.code==="EPERM"||c.code==="EACCES"))er(250);else break}}let f=Be(Co(o),()=>{let u=Fe.readFileSync(o),c=Un(u,e,{dataDir:i});if(u.equals(c))return jn(e,i,o),{changed:!1,target:o};if(!Un(c,e,{dataDir:i}).equals(c))throw new Error("Patch idempotency check failed; aborted write");try{Ie(o,c)}catch(d){throw d&&(d.code==="EPERM"||d.code==="EACCES"||d.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${o} (${d.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):d}return jn(e,i,o),{changed:!0,target:o,beforeBytes:u.length,afterBytes:c.length}});return n&&process.platform==="win32"&&Lc(o),f}function rr({target:e,dataDir:t}={}){let r=Br(t),n;try{n=Or(e||r?.target)}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}return{found:!0,target:n,enabledInState:!!r?.enabled,...Dr(Fe.readFileSync(n))}}function To({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let i=Br(t),s=Or(e||i?.target),o=Co(s+":watch"),a;try{a=Fe.openSync(o,"wx")}catch{return"already_watching"}let l=Date.now()+n;try{for(;Date.now()<l;){let f=Br(t);if(!f||f.enabled!==!0)return"disabled";if(!Fe.existsSync(s))return"missing";let u=Dr(Fe.readFileSync(s));if(!u.compatible)return"incompatible";if(u.installed)return"ok";if(Gn()){er(r);continue}try{return tr("install",{target:s,dataDir:t}),"repatched"}catch{er(r)}}return"timeout"}finally{try{Fe.closeSync(a)}catch{}try{Fe.unlinkSync(o)}catch{}}}import Io from"node:fs";import Pc from"node:http";import Oc from"node:os";import Ot from"node:path";var ju=8*1024*1024,Dc=4*1024*1024;function $n(e=process.platform,t=process.env,r=Oc.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return Ot.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||Ot.join(r,"AppData","Roaming");return Ot.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return Ot.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||Ot.join(r,".config");return Ot.join(n,"Antigravity","DevToolsActivePort")}function Mo({portFile:e=$n(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!Io.existsSync(e))return{port:null,source:"missing",portFile:e};let n=Io.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function Lo(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=!1,s=null,o=(l,f)=>{if(!i)if(i=!0,clearTimeout(a),l){try{s?.destroy()}catch{}n(l)}else r(f)},a=setTimeout(()=>o(new Error("CDP /json/list timed out")),t);s=Pc.get({host:"127.0.0.1",port:e,path:"/json/list"},l=>{if(l.statusCode!==200)return l.resume(),o(new Error(`CDP /json/list returned HTTP ${l.statusCode}`));let f=[],u=0,c=!1;l.on("data",d=>{if(u+=d.length,u>Dc)return l.destroy(),o(new Error("CDP /json/list exceeded 4 MiB limit"));f.push(d)}),l.on("aborted",()=>o(new Error("CDP /json/list response aborted"))),l.on("error",d=>o(d)),l.on("end",()=>{c=!0;try{let d=JSON.parse(Buffer.concat(f).toString("utf8"));o(null,Array.isArray(d)?d:[])}catch(d){o(d)}}),l.on("close",()=>{c||o(new Error("CDP /json/list connection closed prematurely"))})}),s.on("error",l=>o(l))})}var Hn=re.dirname(Bc(import.meta.url)),ir={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). It removes itself automatically as soon as you import your first memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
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
Also remove your local sticker library & index at ${e}? (Default: Y clean wipe; enter N to keep your memes) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${Hr} (MIT License \xB7 by Vort3x)

Usage:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status [--dir <path>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--lang en|zh] [--context-hint "<hint>"]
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
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u5F7B\u5E95\u6E05\u7A7A\u4E0D\u7559\u5783\u573E\uFF1B\u5982\u9700\u4FDD\u7559\u8BF7\u8F93\u5165 N) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${Hr} (MIT License \xB7 by Vort3x)

\u7528\u6CD5:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status [--dir <path>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--lang en|zh] [--context-hint "<hint>"]
  node dist/cli.mjs doctor [--repair] [--data-dir <dir>]
  node dist/cli.mjs stats [--data-dir <dir>]
`}};function Do(){for(let e of[re.resolve(Hn,".."),re.resolve(Hn,"..","..")])if(J.existsSync(re.join(e,"plugin.json")))return e;return re.resolve(Hn,"..")}function Dt(){return re.join(qn.homedir(),".gemini","config","plugins","agy-stickers")}function Bo(e,t){if(J.statSync(e).isDirectory()){J.mkdirSync(t,{recursive:!0});for(let r of J.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||Bo(re.join(e,r),re.join(t,r))}else J.mkdirSync(re.dirname(t),{recursive:!0}),J.copyFileSync(e,t)}function Nc(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let o=e[n+1];r[i.slice(2)]=o&&!o.startsWith("--")?(n++,o):!0}}return{pos:t,flags:r}}function No(){return String(process.execPath||"").trim()||"node"}function Yn(e){try{return J.lstatSync(e)}catch{return null}}function Po(e){try{J.unlinkSync(e)}catch(t){if(process.platform==="win32"&&(t?.code==="EPERM"||t?.code==="EISDIR"))J.rmdirSync(e);else throw t}}var Fc=/^(?:@?"(?:[^"]|"\^%")*"|call\s+"[^"]+"|'(?:[^']|'\\'')*'|[^\s"'=]+)\s+((?:\.[\\/])?dist[\\/]hook\.mjs(?:\s+.*)?)$/;function Rc(e,t,{pinHooks:r=!0}={}){let n=No(),i=JSON.parse(J.readFileSync(t,"utf8"));if(i?.mcpServers&&typeof i.mcpServers=="object")for(let[o,a]of Object.entries(i.mcpServers))a&&typeof a=="object"&&(a.command==="node"||o==="agy_stickers")&&(a.command=n);if(J.writeFileSync(re.join(e,"mcp_config.json"),JSON.stringify(i,null,2)+`
`,"utf8"),r){let o=re.join(e,"hooks.json");if(J.existsSync(o)){let a=JSON.parse(J.readFileSync(o,"utf8"));for(let l of Object.values(a||{}))if(!(!l||typeof l!="object")){for(let f of Object.values(l))if(Array.isArray(f))for(let u of f){if(!u||typeof u!="object"||typeof u.command!="string")continue;let c=u.command.match(/^node\s+(.+)$/),d=c?null:u.command.match(Fc),p=c?c[1]:d?d[1]:null;p&&(u.command=di(n,p))}}J.writeFileSync(o,JSON.stringify(a,null,2)+`
`,"utf8")}}let s=re.join(e,"sidecars","agy_stickers","sidecar.json");if(J.existsSync(s))try{let o=JSON.parse(J.readFileSync(s,"utf8"));o&&typeof o=="object"&&typeof o.command=="string"&&Array.isArray(o.args)&&o.args.some(a=>String(a).includes("sidecar.mjs"))&&(o.command=n,J.writeFileSync(s,JSON.stringify(o,null,2)+`
`,"utf8"))}catch{}}function Fo(e,{lang:t,dataDir:r}={}){let n=ir[$e(t)],i=Do();if(!J.existsSync(re.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=re.resolve(e||Dt()),o=$r(i,s),a=o&&J.existsSync(re.join(s,".git"));if(!o){let f=["plugin.json","hooks.json","agy-market.json","LICENSE","SECURITY.md","README.md","README.zh-CN.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(J.existsSync(s)&&J.readdirSync(s).length>0){let c=!1,d=re.join(s,"plugin.json");if(J.existsSync(d))try{c=JSON.parse(J.readFileSync(d,"utf8"))?.name==="agy-stickers"}catch{}if(!c)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}J.mkdirSync(s,{recursive:!0});for(let u of f){let c=re.join(i,u);if(!J.existsSync(c))continue;let d=re.join(s,u);J.existsSync(d)&&J.rmSync(d,{recursive:!0,force:!0}),Bo(c,d)}try{let u=re.join(s,"plugin.json");if(J.existsSync(u)){let c=JSON.parse(J.readFileSync(u,"utf8"));c.displayName=$e(t)==="zh"?"\u4E2A\u4EBA\u8868\u60C5\u5E93":"AGY Stickers",J.writeFileSync(u,JSON.stringify(c,null,2)+`
`,"utf8")}}catch{}}let l=[re.join(i,"assets","mcp.template.json"),re.join(i,"mcp_config.json")].find(f=>J.existsSync(f));if(!l)throw new Error(n.missingMcpTpl);Rc(s,l,{pinHooks:!a});try{new yt(st(r)).ensureStarterSeeded(s,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(o?n.alreadyInTarget(s):n.coreInstalled(s)),console.log(n.nextStep)}async function Nr(e,t=!0){if(!process.stdin.isTTY)return t;let{createInterface:r}=await import("node:readline/promises"),n=r({input:process.stdin,output:process.stdout});try{let i=(await n.question(e)).trim().toLowerCase();return i?i==="y"||i==="yes":t}finally{n.close()}}async function Uc({targetDir:e,target:t,dataDir:r,configPath:n,coreOnly:i=!1,lang:s}={}){let o=ir[$e(s)];if(console.log(o.step1Core),Fo(e,{lang:s,dataDir:r}),i||!process.stdin.isTTY)return;let a=rr({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(o.noDesktopCompat);if(process.platform==="darwin"&&zn(a.target)){if(console.log(o.macFuseSkip),await Nr(o.qMacSidecarEnable,!1)){let f=Go(e,{configPath:n});console.log(o.sidecarEnabled(f))}return}if(a.installed)console.log(o.qDesktopRefresh);else if(console.log(o.step2Intro),console.log(process.platform==="win32"?o.step2WinNote:o.step2UnixNote),!await Nr(o.qDesktopEnable,!0))return console.log(o.desktopSkipped);let l=tr("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(l.changed?o.desktopWritten(l.target):o.desktopUpToDate(l.target)),process.platform!=="win32"&&console.log(o.restartHint)}function Oo(e,t){let r=re.resolve(String(e||"")),n=Yn(r);if(!n)return;let i=d=>process.platform==="win32"?d.toLowerCase():d,s=re.resolve(qn.homedir()),o=ht(s),a=ht(process.cwd()),l=Array.from(new Set([i(s),i(o),i(a)])),f=d=>{let p=i(d),h=i(re.parse(d).root),v=re.sep,m=p.endsWith(v)?p:p+v;return p===h?!0:l.some(g=>p===g||g.startsWith(m))};if(n.isSymbolicLink()){let d=i(r)===i(re.parse(r).root)?r:re.join(ht(re.dirname(r)),re.basename(r));if(f(d))throw new Error(`Refusing to unlink protected symlink path: ${d}`);let p=re.basename(d).toLowerCase(),h=re.resolve(o,".gemini","config","plugins","agy-stickers"),v=re.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),m=t==="plugin"?i(d)===i(h):i(d)===i(v),g=!1;if(t==="plugin"){let k=re.join(r,"plugin.json");if(J.existsSync(k))try{g=JSON.parse(J.readFileSync(k,"utf8"))?.name==="agy-stickers"}catch{}}else if(t==="data"){let k=re.join(r,"library.json");if(g=J.existsSync(re.join(r,"desktop-state.json")),!g&&J.existsSync(k))try{g=Array.isArray(JSON.parse(J.readFileSync(k,"utf8"))?.stickers)}catch{}}if(p!=="agy-stickers"&&!m&&!g)throw new Error(`Refusing to unlink "${d}": not a recognized agy-stickers ${t} path`);return}let u=ht(r);if(f(u))throw new Error(`Refusing to recursively remove protected path: ${u}`);let c=re.basename(u).toLowerCase();if(t==="plugin"){let d=!1,p=re.join(u,"plugin.json");if(J.existsSync(p))try{d=JSON.parse(J.readFileSync(p,"utf8"))?.name==="agy-stickers"}catch{}if(c!=="agy-stickers"&&!d)throw new Error(`Refusing to remove "${u}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let d=re.join(u,"library.json"),p=J.existsSync(re.join(u,"desktop-state.json"));if(!p&&J.existsSync(d))try{p=Array.isArray(JSON.parse(J.readFileSync(d,"utf8"))?.stickers)}catch{}let h=re.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),v=i(u)===i(h);if(c!=="agy-stickers"&&!p&&!v)throw new Error(`Refusing to purge "${u}": not a recognized agy-stickers data directory`)}}function jc(e){return $r(e||Dt(),Dt())}function Wn(e,t){return!!t||jc(e)}function Ro(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,configPath:i,lang:s}={}){let o=ir[$e(s)],a=re.resolve(e||Dt()),l=Wn(a,i),f=Yn(a);if(f?(Oo(a,"plugin"),f.isSymbolicLink()?Po(a):J.rmSync(a,{recursive:!0,force:!0}),console.log(o.uninstalledDir(a))):console.log(o.notInstalled(a)),l)try{Kn(Fr(i),!1)}catch{}let u=st(n),c=Yn(u);r?c&&(Oo(u,"data"),c.isSymbolicLink()?Po(u):J.rmSync(u,{recursive:!0,force:!0}),console.log(o.purgedData(u))):J.existsSync(u)&&(console.log(o.keptData(u)),!t&&J.existsSync(re.join(u,"desktop-state.json"))&&console.log(o.desktopStillActive))}async function Gc({targetDir:e,target:t,dataDir:r,configPath:n,purgeFlag:i,keepDataFlag:s,lang:o}={}){let a=ir[$e(o)],l=!1,f=rr({target:t,dataDir:r});if(f.found&&f.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Nr(a.qUninstDesktop,!0))){let d=tr("uninstall",{target:t||f.target,dataDir:r,restart:process.platform==="win32"});console.log(d.changed?a.desktopRestored(d.target):a.desktopAlreadyStock(d.target)),l=!0}let u=st(r),c=!1;i?c=!0:!s&&J.existsSync(u)&&process.stdin.isTTY&&(c=await Nr(a.qPurgeData(u),!0)),Ro(e,{silentDesktopHint:l,purgeData:c,dataDir:r,configPath:n,lang:o})}function Ve(e,t="",r=!1){if(e===void 0)return r;if(e===!0||e===!1)return e;let n=String(e).trim().toLowerCase();if(n==="true"||n==="1"||n==="yes"||n==="on")return!0;if(n==="false"||n==="0"||n==="no"||n==="off"||n==="")return!1;throw new Error(`Invalid boolean value for --${t}: "${e}"`)}function Fr(e){return re.resolve(e||re.join(qn.homedir(),".gemini","config","config.json"))}function Uo(e){let t=re.resolve(e||Dt()),r=re.join(t,"plugin.json");if(!J.existsSync(r))throw new Error(`Plugin is not installed at "${t}". Run "node dist/cli.mjs install" first.`);let n=null;try{n=JSON.parse(J.readFileSync(r,"utf8"))}catch{}if(n?.name!=="agy-stickers")throw new Error(`Refusing operation on "${t}": not a recognized agy-stickers plugin directory`);return t}var nr="agy-stickers/agy_stickers";function jo(e){if(!J.existsSync(e))return{exists:!1,data:{},valid:!0};try{let t=JSON.parse(J.readFileSync(e,"utf8"));return!t||typeof t!="object"||Array.isArray(t)?{exists:!0,data:null,valid:!1}:{exists:!0,data:t,valid:!0}}catch{return{exists:!0,data:null,valid:!1}}}function Kn(e,t){let r=jo(e);if(!r.valid)throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${e}`);let n=r.data||{};return t?((!n.sidecars||typeof n.sidecars!="object"||Array.isArray(n.sidecars))&&(n.sidecars={}),n.sidecars[nr]={...n.sidecars[nr]||{},enabled:!0},Ie(e,JSON.stringify(n,null,2)+`
`),!0):n.sidecars&&typeof n.sidecars=="object"&&Object.prototype.hasOwnProperty.call(n.sidecars,nr)?(delete n.sidecars[nr],Ie(e,JSON.stringify(n,null,2)+`
`),!0):!1}function Vn(e){let t=re.resolve(e||Dt());return{dest:t,dir:re.join(t,"sidecars","agy_stickers"),file:re.join(t,"sidecars","agy_stickers","sidecar.json")}}function Go(e,{configPath:t}={}){let r=Do(),n=Uo(e),{dir:i,file:s}=Vn(n),o=[re.join(n,"assets","sidecar.template.json"),re.join(r,"assets","sidecar.template.json")].find(l=>J.existsSync(l));if(!o)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");J.mkdirSync(i,{recursive:!0});let a=JSON.parse(J.readFileSync(o,"utf8"));return a&&typeof a=="object"&&a.command==="node"&&(a.command=No()),J.writeFileSync(s,JSON.stringify(a,null,2)+`
`,"utf8"),Wn(n,t)&&Kn(Fr(t),!0),s}function zc(e,{configPath:t}={}){let r=Uo(e),{dir:n,file:i}=Vn(r),s=Wn(r,t)?Kn(Fr(t),!1):!1,o=!1;J.existsSync(i)&&(J.unlinkSync(i),o=!0);try{J.existsSync(n)&&J.readdirSync(n).length===0&&J.rmdirSync(n)}catch{}let a=re.join(r,"sidecars");try{J.existsSync(a)&&J.readdirSync(a).length===0&&J.rmdirSync(a)}catch{}return{removed:o||s,dest:i}}async function $c({targetDir:e,target:t,dataDir:r,configPath:n}={}){let{file:i}=Vn(e),s=J.existsSync(i),o=Fr(n),a=jo(o),l=!!(a.valid&&a.data?.sidecars?.[nr]?.enabled===!0),f=Mo({portFile:$n()}),u=!1;if(f.port)try{await Lo(f.port,{timeoutMs:800}),u=!0}catch{}let c=rr({target:t,dataDir:r});return{installed:s,enabledInConfig:l,enabled:s&&l,sidecarConfigPath:i,globalConfigPath:o,devToolsPortFile:f.portFile,devToolsPort:f.port,portSource:f.source,cdpReachable:u,asarInstalled:!!c.installed}}var ut=e=>console.log(JSON.stringify(e,null,2));async function Hc(){if((Number(String(process.versions?.node||"0").split(".")[0])||0)<20)throw new Error(`Node.js 20+ is required (found v${process.versions?.node||"unknown"}). Please upgrade from https://nodejs.org/`);let{pos:t,flags:r}=Nc(process.argv.slice(2)),n=t[0],i=r.lang,s=ir[$e(i)];if(!n||n==="help"||r.help)return console.log(s.help);let o=r["data-dir"];if(n==="install")return Ve(r.interactive,"interactive")?Uc({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,coreOnly:Ve(r["core-only"],"core-only"),lang:i}):Fo(r.dir,{lang:i,dataDir:o});if(n==="uninstall")return Ve(r.interactive,"interactive")?Gc({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,purgeFlag:Ve(r.purge,"purge"),keepDataFlag:Ve(r["keep-data"],"keep-data"),lang:i}):Ro(r.dir,{purgeData:Ve(r.purge,"purge"),dataDir:o,configPath:r.config,lang:i});if(n==="desktop"){let l=t[1],f=r.target,u=Ve(r.restart,"restart");if(l==="install"||l==="uninstall"){let c=tr(l,{target:f,dataDir:o,restart:u}),d=l==="install"?c.changed?s.desktopWritten(c.target):s.desktopUpToDate(c.target):c.changed?s.desktopRestored(c.target):s.desktopAlreadyStock(c.target);console.log(d),u||console.log(s.restartHint);return}if(l==="status")return ut(rr({target:f,dataDir:o}));if(l==="watch")return void To({target:f,dataDir:o});if(l==="sidecar-enable"){let c=Go(r.dir,{configPath:r.config});return console.log(s.sidecarEnabled(c))}if(l==="sidecar-disable"){let c=zc(r.dir,{configPath:r.config});return console.log(c.removed?s.sidecarDisabled(c.dest):s.sidecarNotEnabled(c.dest))}if(l==="sidecar-status")return ut(await $c({targetDir:r.dir,target:f,dataDir:o,configPath:r.config}));throw new Error(`Unknown desktop subcommand: ${l}`)}if(n==="doctor"){let l=Ve(r.repair,"repair"),f=new yt(o,{createDirs:l}).doctor({repair:l});ut(f),f.healthy||(process.exitCode=1);return}if(n==="stats"){let l=new yt(o,{createDirs:!1});return ut({dataDir:l.dataDir,...l.stats()})}let a=new yt(o);if(n==="import-folder"){if(!t[1])throw new Error("Please specify a local folder path");return ut(so(a,t[1],{recursive:!Ve(r["no-recursive"],"no-recursive"),dedupePerceptual:!Ve(r["no-dedupe"],"no-dedupe"),limit:Number(r.limit)||300}))}if(n==="import-pack"){if(!t[1])throw new Error("Please specify a ZIP pack path");return ut(no(a,J.readFileSync(re.resolve(t[1]))))}if(n==="export-pack")return ut(ro(a,{outPath:r.out}));if(n==="auto-tag"){let l=await po(a,{provider:r.provider||(r["env-key"]?"":"gemini"),keySource:r["env-key"]?"env":Ve(r["no-key"],"no-key")?"none":"auto",envKeyName:r["env-key"]||"",apiKey:r["api-key"],baseUrl:r["base-url"],model:r.model,lang:$e(i),batchSize:Number(r["batch-size"])||16,contextHint:typeof r["context-hint"]=="string"?r["context-hint"]:"",onProgress:f=>console.log(s.batchProgress(f))});ut(l),(l.errors.length>0||l.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${n}`)}Hc().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
