#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var ea=Object.create;var Nn=Object.defineProperty;var ta=Object.getOwnPropertyDescriptor;var ra=Object.getOwnPropertyNames;var na=Object.getPrototypeOf,ia=Object.prototype.hasOwnProperty;var Pe=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var we=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var sa=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of ra(t))!ia.call(e,i)&&i!==r&&Nn(e,i,{get:()=>t[i],enumerable:!(n=ta(t,i))||n.enumerable});return e};var Sr=(e,t,r)=>(r=e!=null?ea(na(e)):{},sa(t||!e||!e.__esModule?Nn(r,"default",{value:e,enumerable:!0}):r,e));var Yr=we((Hl,ii)=>{"use strict";var Ra=Pe("util"),ni=Pe("stream"),He=ii.exports=function(){ni.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};Ra.inherits(He,ni);He.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};He.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};He.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};He.prototype.destroySoon=He.prototype.end;He.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};He.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};He.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};He.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};He.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var Wr=we(qr=>{"use strict";var nt=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];qr.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,a=(t-i)/8;for(let o=0;o<nt.length;o++){let c=nt[o],l=s*c.x.length,f=a*c.y.length;for(let h=0;h<c.x.length&&c.x[h]<n;h++)l++;for(let h=0;h<c.y.length&&c.y[h]<i;h++)f++;l>0&&f>0&&r.push({width:l,height:f,index:o})}return r};qr.getInterlaceIterator=function(e){return function(t,r,n){let i=t%nt[n].x.length,s=(t-i)/nt[n].x.length*8+nt[n].x[i],a=r%nt[n].y.length,o=(r-a)/nt[n].y.length*8+nt[n].y[a];return s*4+o*e*4}}});var Kr=we((ql,si)=>{"use strict";si.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),a=Math.abs(i-r),o=Math.abs(i-n);return s<=a&&s<=o?t:a<=o?r:n}});var Vr=we((Wl,oi)=>{"use strict";var Na=Wr(),Ua=Kr();function ai(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var bt=oi.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,a=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let o=Na.getImagePasses(r,n);for(let c=0;c<o.length;c++)this._images.push({byteWidth:ai(o[c].width,s,a),height:o[c].height,lineIndex:0})}else this._images.push({byteWidth:ai(r,s,a),height:n,lineIndex:0});a===8?this._xComparison=s:a===16?this._xComparison=s*2:this._xComparison=1};bt.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};bt.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let a=e[1+s],o=s>i?t[s-n]:0;t[s]=a+o}};bt.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],a=n?n[i]:0;t[i]=s+a}};bt.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let a=0;a<r;a++){let o=e[1+a],c=s?s[a]:0,l=a>i?t[a-n]:0,f=Math.floor((l+c)/2);t[a]=o+f}};bt.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let a=0;a<r;a++){let o=e[1+a],c=s?s[a]:0,l=a>i?t[a-n]:0,f=a>i&&s?s[a-n]:0,h=Ua(l,c,f);t[a]=o+h}};bt.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var fi=we((Kl,ci)=>{"use strict";var Ga=Pe("util"),li=Yr(),za=Vr(),$a=ci.exports=function(e){li.call(this);let t=[],r=this;this._filter=new za(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};Ga.inherits($a,li)});var kt=we((Vl,hi)=>{"use strict";hi.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var Zr=we((Xl,ui)=>{"use strict";var Xr=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;Xr[e]=t}})();var Jr=ui.exports=function(){this._crc=-1};Jr.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=Xr[(this._crc^e[t])&255]^this._crc>>>8;return!0};Jr.prototype.crc32=function(){return this._crc^-1};Jr.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=Xr[(t^e[r])&255]^t>>>8;return t^-1}});var Qr=we((Jl,di)=>{"use strict";var Ie=kt(),ja=Zr(),Te=di.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Ie.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Ie.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Ie.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Ie.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Ie.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Ie.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Te.prototype.start=function(){this.read(Ie.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Te.prototype._parseSignature=function(e){let t=Ie.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Te.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Ie.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new ja,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Te.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Te.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Te.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Te.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Te.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],a=e[11],o=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Ie.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(a!==0){this.error(new Error("Unsupported filter method"));return}if(o!==0&&o!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let c=Ie.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!o,palette:!!(i&Ie.COLORTYPE_PALETTE),color:!!(i&Ie.COLORTYPE_COLOR),alpha:!!(i&Ie.COLORTYPE_ALPHA),bpp:c,colorType:i}),this._handleChunkEnd()};Te.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Te.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Te.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Te.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Ie.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Ie.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Ie.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Te.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Te.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Ie.GAMMA_DIVISION),this._handleChunkEnd()};Te.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Te.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Ie.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Te.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Te.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var en=we(gi=>{"use strict";var pi=Wr(),Ha=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],Ya=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function qa(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let a,o,c,l,f,h,u,d;switch(t){default:throw new Error("unrecognised depth");case 16:u=e[n],n++,r.push((s<<8)+u);break;case 4:u=s&15,d=s>>4,r.push(d,u);break;case 2:f=s&3,h=s>>2&3,u=s>>4&3,d=s>>6&3,r.push(d,u,h,f);break;case 1:a=s&1,o=s>>1&1,c=s>>2&1,l=s>>3&1,f=s>>4&1,h=s>>5&1,u=s>>6&1,d=s>>7&1,r.push(d,u,h,f,l,c,o,a);break}}return{get:function(s){for(;r.length<s;)i();let a=r.slice(0,s);return r=r.slice(s),a},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function Wa(e,t,r,n,i,s){let a=e.width,o=e.height,c=e.index;for(let l=0;l<o;l++)for(let f=0;f<a;f++){let h=r(f,l,c);Ha[n](t,i,h,s),s+=n}return s}function Ka(e,t,r,n,i,s){let a=e.width,o=e.height,c=e.index;for(let l=0;l<o;l++){for(let f=0;f<a;f++){let h=i.get(n),u=r(f,l,c);Ya[n](t,h,u,s)}i.resetAfterLine()}}gi.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,a=t.interlace,o;i!==8&&(o=qa(e,i));let c;i<=8?c=Buffer.alloc(r*n*4):c=new Uint16Array(r*n*4);let l=Math.pow(2,i)-1,f=0,h,u;if(a)h=pi.getImagePasses(r,n),u=pi.getInterlaceIterator(r,n);else{let d=0;u=function(){let g=d;return d+=4,g},h=[{width:r,height:n}]}for(let d=0;d<h.length;d++)i===8?f=Wa(h[d],c,u,s,e,f):Ka(h[d],c,u,s,o,l);if(i===8){if(f!==e.length)throw new Error("extra data found")}else o.end();return c}});var tn=we((Ql,mi)=>{"use strict";function Va(e,t,r,n,i){let s=0;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let c=i[e[s]];if(!c)throw new Error("index "+e[s]+" not in palette");for(let l=0;l<4;l++)t[s+l]=c[l];s+=4}}function Xa(e,t,r,n,i){let s=0;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let c=!1;if(i.length===1?i[0]===e[s]&&(c=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(c=!0),c)for(let l=0;l<4;l++)t[s+l]=0;s+=4}}function Ja(e,t,r,n,i){let s=255,a=Math.pow(2,i)-1,o=0;for(let c=0;c<n;c++)for(let l=0;l<r;l++){for(let f=0;f<4;f++)t[o+f]=Math.floor(e[o+f]*s/a+.5);o+=4}}mi.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,a=t.colorType,o=t.transColor,c=t.palette,l=e;return a===3?Va(e,l,i,s,c):(o&&Xa(e,l,i,s,o),n!==8&&!r&&(n===16&&(l=Buffer.alloc(i*s*4)),Ja(e,l,i,s,n))),l}});var vi=we((ec,xi)=>{"use strict";var Za=Pe("util"),rn=Pe("zlib"),yi=Yr(),Qa=fi(),eo=Qr(),to=en(),ro=tn(),Ke=xi.exports=function(e){yi.call(this),this._parser=new eo(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};Za.inherits(Ke,yi);Ke.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};Ke.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=rn.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,rn.Z_MIN_CHUNK);this._inflate=rn.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(o){i&&s(o)}),this._filter.on("complete",this._complete.bind(this));let a=this._filter.write.bind(this._filter);this._inflate.on("data",function(o){i&&(o.length>i&&(o=o.slice(0,i)),i-=o.length,a(o))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};Ke.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new Qa(this._bitmapInfo)};Ke.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};Ke.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};Ke.prototype._simpleTransparency=function(){this._metaData.alpha=!0};Ke.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};Ke.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};Ke.prototype._complete=function(e){if(this.errord)return;let t;try{let r=to.dataToBitMap(e,this._bitmapInfo);t=ro(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var bi=we((tc,wi)=>{"use strict";var $e=kt();wi.exports=function(e,t,r,n){let i=[$e.COLORTYPE_COLOR_ALPHA,$e.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let g=(function(){let k=new ArrayBuffer(2);return new DataView(k).setInt16(0,256,!0),new Int16Array(k)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&g)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),a=255,o=$e.COLORTYPE_TO_BPP_MAP[n.inputColorType];o===4&&!n.inputHasAlpha&&(o=3);let c=$e.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(a=65535,c*=2);let l=Buffer.alloc(t*r*c),f=0,h=0,u=n.bgColor||{};u.red===void 0&&(u.red=a),u.green===void 0&&(u.green=a),u.blue===void 0&&(u.blue=a);function d(){let g,k,y,p=a;switch(n.inputColorType){case $e.COLORTYPE_COLOR_ALPHA:p=s[f+3],g=s[f],k=s[f+1],y=s[f+2];break;case $e.COLORTYPE_COLOR:g=s[f],k=s[f+1],y=s[f+2];break;case $e.COLORTYPE_ALPHA:p=s[f+1],g=s[f],k=g,y=g;break;case $e.COLORTYPE_GRAYSCALE:g=s[f],k=g,y=g;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(p/=a,g=Math.min(Math.max(Math.round((1-p)*u.red+p*g),0),a),k=Math.min(Math.max(Math.round((1-p)*u.green+p*k),0),a),y=Math.min(Math.max(Math.round((1-p)*u.blue+p*y),0),a))),{red:g,green:k,blue:y,alpha:p}}for(let g=0;g<r;g++)for(let k=0;k<t;k++){let y=d(s,f);switch(n.colorType){case $e.COLORTYPE_COLOR_ALPHA:case $e.COLORTYPE_COLOR:n.bitDepth===8?(l[h]=y.red,l[h+1]=y.green,l[h+2]=y.blue,i&&(l[h+3]=y.alpha)):(l.writeUInt16BE(y.red,h),l.writeUInt16BE(y.green,h+2),l.writeUInt16BE(y.blue,h+4),i&&l.writeUInt16BE(y.alpha,h+6));break;case $e.COLORTYPE_ALPHA:case $e.COLORTYPE_GRAYSCALE:{let p=(y.red+y.green+y.blue)/3;n.bitDepth===8?(l[h]=p,i&&(l[h+1]=y.alpha)):(l.writeUInt16BE(p,h),i&&l.writeUInt16BE(y.alpha,h+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}f+=o,h+=c}return l}});var Si=we((rc,Ei)=>{"use strict";var ki=Kr();function no(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function io(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function so(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,c=e[t+a]-o;n[i+a]=c}}function ao(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=e[t+s]-a;i+=Math.abs(o)}return i}function oo(e,t,r,n,i){for(let s=0;s<r;s++){let a=t>0?e[t+s-r]:0,o=e[t+s]-a;n[i+s]=o}}function lo(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let a=t>0?e[s-r]:0,o=e[s]-a;n+=Math.abs(o)}return n}function co(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,c=t>0?e[t+a-r]:0,l=e[t+a]-(o+c>>1);n[i+a]=l}}function fo(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=t>0?e[t+s-r]:0,c=e[t+s]-(a+o>>1);i+=Math.abs(c)}return i}function ho(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,c=t>0?e[t+a-r]:0,l=t>0&&a>=s?e[t+a-(r+s)]:0,f=e[t+a]-ki(o,c,l);n[i+a]=f}}function uo(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=t>0?e[t+s-r]:0,c=t>0&&s>=n?e[t+s-(r+n)]:0,l=e[t+s]-ki(a,o,c);i+=Math.abs(l)}return i}var po={0:no,1:so,2:oo,3:co,4:ho},go={0:io,1:ao,2:lo,3:fo,4:uo};Ei.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let a=t*i,o=0,c=0,l=Buffer.alloc((a+1)*r),f=s[0];for(let h=0;h<r;h++){if(s.length>1){let u=1/0;for(let d=0;d<s.length;d++){let g=go[s[d]](e,c,a,i);g<u&&(f=s[d],u=g)}}l[o]=f,o++,po[f](e,c,a,l,o,i),o+=a,c+=a}return l}});var nn=we((nc,_i)=>{"use strict";var De=kt(),mo=Zr(),yo=bi(),xo=Si(),vo=Pe("zlib"),it=_i.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||vo.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:De.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:De.COLORTYPE_COLOR_ALPHA,[De.COLORTYPE_GRAYSCALE,De.COLORTYPE_COLOR,De.COLORTYPE_COLOR_ALPHA,De.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([De.COLORTYPE_GRAYSCALE,De.COLORTYPE_COLOR,De.COLORTYPE_COLOR_ALPHA,De.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};it.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};it.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};it.prototype.filterData=function(e,t,r){let n=yo(e,t,r,this._options),i=De.COLORTYPE_TO_BPP_MAP[this._options.colorType];return xo(n,t,r,this._options,i)};it.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(mo.crc32(n.slice(4,n.length-4)),n.length-4),n};it.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*De.GAMMA_DIVISION),0),this._packChunk(De.TYPE_gAMA,t)};it.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(De.TYPE_IHDR,r)};it.prototype.packIDAT=function(e){return this._packChunk(De.TYPE_IDAT,e)};it.prototype.packIEND=function(){return this._packChunk(De.TYPE_IEND,null)}});var Ti=we((ic,Ii)=>{"use strict";var wo=Pe("util"),Ai=Pe("stream"),bo=kt(),ko=nn(),Ci=Ii.exports=function(e){Ai.call(this);let t=e||{};this._packer=new ko(t),this._deflate=this._packer.createDeflate(),this.readable=!0};wo.inherits(Ci,Ai);Ci.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(bo.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var Bi=we((Nt,Fi)=>{"use strict";var Mi=Pe("assert").ok,Et=Pe("zlib"),Eo=Pe("util"),Li=Pe("buffer").kMaxLength;function ft(e){if(!(this instanceof ft))return new ft(e);e&&e.chunkSize<Et.Z_MIN_CHUNK&&(e.chunkSize=Et.Z_MIN_CHUNK),Et.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function So(e){return new ft(e)}function Pi(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}ft.prototype._processChunk=function(e,t,r){if(typeof r=="function")return Et.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,a=this._maxLength,o=0,c=[],l=0,f;this.on("error",function(g){f=g});function h(g,k){if(n._hadError)return;let y=s-k;if(Mi(y>=0,"have should not go down"),y>0){let p=n._buffer.slice(n._offset,n._offset+y);if(n._offset+=y,p.length>a&&(p=p.slice(0,a)),c.push(p),l+=p.length,a-=p.length,a===0)return!1}return(k===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),k===0?(o+=i-g,i=g,!0):!1}Mi(this._handle,"zlib binding closed");let u;do u=this._handle.writeSync(t,e,o,i,this._buffer,this._offset,s),u=u||this._writeState;while(!this._hadError&&h(u[0],u[1]));if(this._hadError)throw f;if(l>=Li)throw Pi(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+Li.toString(16)+" bytes");let d=Buffer.concat(c,l);return Pi(this),d};Eo.inherits(ft,Et.Inflate);function _o(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=Et.Z_FINISH),e._processChunk(t,r)}function Di(e,t){return _o(new ft(t),e)}Fi.exports=Nt=Di;Nt.Inflate=ft;Nt.createInflate=So;Nt.inflateSync=Di});var sn=we((sc,Ri)=>{"use strict";var Oi=Ri.exports=function(e){this._buffer=e,this._reads=[]};Oi.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};Oi.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var Ui=we(Ni=>{"use strict";var Ao=sn(),Co=Vr();Ni.process=function(e,t){let r=[],n=new Ao(e);return new Co(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var ji=we((oc,$i)=>{"use strict";var Gi=!0,zi=Pe("zlib"),Io=Bi();zi.deflateSync||(Gi=!1);var To=sn(),Mo=Ui(),Lo=Qr(),Po=en(),Do=tn();$i.exports=function(e,t){if(!Gi)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(E){r=E}let i;function s(E){i=E}function a(E){i.transColor=E}function o(E){i.palette=E}function c(){i.alpha=!0}let l;function f(E){l=E}let h=[];function u(E){h.push(E)}let d=new To(e);if(new Lo(t,{read:d.read.bind(d),error:n,metadata:s,gamma:f,palette:o,transColor:a,inflateData:u,simpleTransparency:c}).start(),d.process(),r)throw r;let k=Buffer.concat(h);h.length=0;let y;if(i.interlace)y=zi.inflateSync(k);else{let m=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;y=Io(k,{chunkSize:m,maxLength:m})}if(k=null,!y||!y.length)throw new Error("bad png - invalid inflate data response");let p=Mo.process(y,i);k=null;let w=Po.dataToBitMap(p,i);p=null;let v=Do(w,i,t.skipRescale);return i.data=v,i.gamma=l||0,i}});var Wi=we((lc,qi)=>{"use strict";var Hi=!0,Yi=Pe("zlib");Yi.deflateSync||(Hi=!1);var Fo=kt(),Bo=nn();qi.exports=function(e,t){if(!Hi)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new Bo(r),i=[];i.push(Buffer.from(Fo.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),a=Yi.deflateSync(s,n.getDeflateOptions());if(s=null,!a||!a.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(a)),i.push(n.packIEND()),Buffer.concat(i)}});var Ki=we(an=>{"use strict";var Oo=ji(),Ro=Wi();an.read=function(e,t){return Oo(e,t||{})};an.write=function(e,t){return Ro(e,t)}});var Ji=we(Xi=>{"use strict";var No=Pe("util"),Vi=Pe("stream"),Uo=vi(),Go=Ti(),zo=Ki(),Oe=Xi.PNG=function(e){Vi.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new Uo(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new Go(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};No.inherits(Oe,Vi);Oe.sync=zo;Oe.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Oe.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Oe.prototype.write=function(e){return this._parser.write(e),!0};Oe.prototype.end=function(e){this._parser.end(e)};Oe.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Oe.prototype._gamma=function(e){this.gamma=e};Oe.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Oe.bitblt=function(e,t,r,n,i,s,a,o){if(r|=0,n|=0,i|=0,s|=0,a|=0,o|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(a>t.width||o>t.height||a+i>t.width||o+s>t.height)throw new Error("bitblt writing outside image");for(let c=0;c<s;c++)e.data.copy(t.data,(o+c)*t.width+a<<2,(n+c)*e.width+r<<2,(n+c)*e.width+r+i<<2)};Oe.prototype.bitblt=function(e,t,r,n,i,s,a){return Oe.bitblt(this,e,t,r,n,i,s,a),this};Oe.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};Oe.prototype.adjustGamma=function(){Oe.adjustGamma(this)}});var es=we((hc,ar)=>{var Qi=Qi||function(e){return Buffer.from(e).toString("base64")};function $o(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),a=new Array(64),o=new Array(64),c,l,f,h,u=new Array(65535),d=new Array(65535),g=new Array(64),k=new Array(64),y=[],p=0,w=7,v=new Array(64),E=new Array(64),m=new Array(64),L=new Array(256),x=new Array(2048),S,I=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],A=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],C=[0,1,2,3,4,5,6,7,8,9,10,11],T=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],F=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],R=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],M=[0,1,2,3,4,5,6,7,8,9,10,11],D=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],B=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function P(_){for(var J=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],ne=0;ne<64;ne++){var re=n((J[ne]*_+50)/100);re<1?re=1:re>255&&(re=255),i[I[ne]]=re}for(var oe=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],le=0;le<64;le++){var ue=n((oe[le]*_+50)/100);ue<1?ue=1:ue>255&&(ue=255),s[I[le]]=ue}for(var de=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],Se=0,ve=0;ve<8;ve++)for(var U=0;U<8;U++)a[Se]=1/(i[I[Se]]*de[ve]*de[U]*8),o[Se]=1/(s[I[Se]]*de[ve]*de[U]*8),Se++}function z(_,J){for(var ne=0,re=0,oe=new Array,le=1;le<=16;le++){for(var ue=1;ue<=_[le];ue++)oe[J[re]]=[],oe[J[re]][0]=ne,oe[J[re]][1]=le,re++,ne++;ne*=2}return oe}function K(){c=z(A,C),l=z(R,M),f=z(T,F),h=z(D,B)}function $(){for(var _=1,J=2,ne=1;ne<=15;ne++){for(var re=_;re<J;re++)d[32767+re]=ne,u[32767+re]=[],u[32767+re][1]=ne,u[32767+re][0]=re;for(var oe=-(J-1);oe<=-_;oe++)d[32767+oe]=ne,u[32767+oe]=[],u[32767+oe][1]=ne,u[32767+oe][0]=J-1+oe;_<<=1,J<<=1}}function H(){for(var _=0;_<256;_++)x[_]=19595*_,x[_+256>>0]=38470*_,x[_+512>>0]=7471*_+32768,x[_+768>>0]=-11059*_,x[_+1024>>0]=-21709*_,x[_+1280>>0]=32768*_+8421375,x[_+1536>>0]=-27439*_,x[_+1792>>0]=-5329*_}function j(_){for(var J=_[0],ne=_[1]-1;ne>=0;)J&1<<ne&&(p|=1<<w),ne--,w--,w<0&&(p==255?(b(255),b(0)):b(p),w=7,p=0)}function b(_){y.push(_)}function O(_){b(_>>8&255),b(_&255)}function V(_,J){var ne,re,oe,le,ue,de,Se,ve,U=0,W,se=8,ke=64;for(W=0;W<se;++W){ne=_[U],re=_[U+1],oe=_[U+2],le=_[U+3],ue=_[U+4],de=_[U+5],Se=_[U+6],ve=_[U+7];var ce=ne+ve,he=ne-ve,ye=re+Se,ie=re-Se,pe=oe+de,Me=oe-de,be=le+ue,Ge=le-ue,Ye=ce+be,at=ce-be,dt=ye+pe,pt=ye-pe;_[U]=Ye+dt,_[U+4]=Ye-dt;var _t=(pt+at)*.707106781;_[U+2]=at+_t,_[U+6]=at-_t,Ye=Ge+Me,dt=Me+ie,pt=ie+he;var At=(Ye-pt)*.382683433,Wt=.5411961*Ye+At,Ct=1.306562965*pt+At,It=dt*.707106781,Tt=he+It,Mt=he-It;_[U+5]=Mt+Wt,_[U+3]=Mt-Wt,_[U+1]=Tt+Ct,_[U+7]=Tt-Ct,U+=8}for(U=0,W=0;W<se;++W){ne=_[U],re=_[U+8],oe=_[U+16],le=_[U+24],ue=_[U+32],de=_[U+40],Se=_[U+48],ve=_[U+56];var _n=ne+ve,kr=ne-ve,An=re+Se,Cn=re-Se,In=oe+de,Tn=oe-de,Mn=le+ue,Qs=le-ue,Lt=_n+Mn,Er=_n-Mn,Kt=An+In,Vt=An-In;_[U]=Lt+Kt,_[U+32]=Lt-Kt;var Ln=(Vt+Er)*.707106781;_[U+16]=Er+Ln,_[U+48]=Er-Ln,Lt=Qs+Tn,Kt=Tn+Cn,Vt=Cn+kr;var Pn=(Lt-Vt)*.382683433,Dn=.5411961*Lt+Pn,Fn=1.306562965*Vt+Pn,Bn=Kt*.707106781,On=kr+Bn,Rn=kr-Bn;_[U+40]=Rn+Dn,_[U+24]=Rn-Dn,_[U+8]=On+Fn,_[U+56]=On-Fn,U++}var Xt;for(W=0;W<ke;++W)Xt=_[W]*J[W],g[W]=Xt>0?Xt+.5|0:Xt-.5|0;return g}function ee(){O(65504),O(16),b(74),b(70),b(73),b(70),b(0),b(1),b(1),b(0),O(1),O(1),b(0),b(0)}function Y(_){if(_){O(65505),_[0]===69&&_[1]===120&&_[2]===105&&_[3]===102?O(_.length+2):(O(_.length+5+2),b(69),b(120),b(105),b(102),b(0));for(var J=0;J<_.length;J++)b(_[J])}}function Z(_,J){O(65472),O(17),b(8),O(J),O(_),b(3),b(1),b(17),b(0),b(2),b(17),b(1),b(3),b(17),b(1)}function X(){O(65499),O(132),b(0);for(var _=0;_<64;_++)b(i[_]);b(1);for(var J=0;J<64;J++)b(s[J])}function G(){O(65476),O(418),b(0);for(var _=0;_<16;_++)b(A[_+1]);for(var J=0;J<=11;J++)b(C[J]);b(16);for(var ne=0;ne<16;ne++)b(T[ne+1]);for(var re=0;re<=161;re++)b(F[re]);b(1);for(var oe=0;oe<16;oe++)b(R[oe+1]);for(var le=0;le<=11;le++)b(M[le]);b(17);for(var ue=0;ue<16;ue++)b(D[ue+1]);for(var de=0;de<=161;de++)b(B[de])}function N(_){typeof _>"u"||_.constructor!==Array||_.forEach(J=>{if(typeof J=="string"){O(65534);var ne=J.length;O(ne+2);var re;for(re=0;re<ne;re++)b(J.charCodeAt(re))}})}function te(){O(65498),O(12),b(3),b(1),b(0),b(2),b(17),b(3),b(17),b(0),b(63),b(0)}function q(_,J,ne,re,oe){for(var le=oe[0],ue=oe[240],de,Se=16,ve=63,U=64,W=V(_,J),se=0;se<U;++se)k[I[se]]=W[se];var ke=k[0]-ne;ne=k[0],ke==0?j(re[0]):(de=32767+ke,j(re[d[de]]),j(u[de]));for(var ce=63;ce>0&&k[ce]==0;ce--);if(ce==0)return j(le),ne;for(var he=1,ye;he<=ce;){for(var ie=he;k[he]==0&&he<=ce;++he);var pe=he-ie;if(pe>=Se){ye=pe>>4;for(var Me=1;Me<=ye;++Me)j(ue);pe=pe&15}de=32767+k[he],j(oe[(pe<<4)+d[de]]),j(u[de]),he++}return ce!=ve&&j(le),ne}function Q(){for(var _=String.fromCharCode,J=0;J<256;J++)L[J]=_(J)}this.encode=function(_,J){var ne=new Date().getTime();J&&Ee(J),y=new Array,p=0,w=7,O(65496),ee(),N(_.comments),Y(_.exifBuffer),X(),Z(_.width,_.height),G(),te();var re=0,oe=0,le=0;p=0,w=7,this.encode.displayName="_encode_";for(var ue=_.data,de=_.width,Se=_.height,ve=de*4,U=de*3,W,se=0,ke,ce,he,ye,ie,pe,Me,be;se<Se;){for(W=0;W<ve;){for(ye=ve*se+W,ie=ye,pe=-1,Me=0,be=0;be<64;be++)Me=be>>3,pe=(be&7)*4,ie=ye+Me*ve+pe,se+Me>=Se&&(ie-=ve*(se+1+Me-Se)),W+pe>=ve&&(ie-=W+pe-ve+4),ke=ue[ie++],ce=ue[ie++],he=ue[ie++],v[be]=(x[ke]+x[ce+256>>0]+x[he+512>>0]>>16)-128,E[be]=(x[ke+768>>0]+x[ce+1024>>0]+x[he+1280>>0]>>16)-128,m[be]=(x[ke+1280>>0]+x[ce+1536>>0]+x[he+1792>>0]>>16)-128;re=q(v,a,re,c,f),oe=q(E,o,oe,l,h),le=q(m,o,le,l,h),W+=32}se+=8}if(w>=0){var Ge=[];Ge[1]=w+1,Ge[0]=(1<<w+1)-1,j(Ge)}if(O(65497),typeof ar>"u")return new Uint8Array(y);return Buffer.from(y);var Ye,at};function Ee(_){if(_<=0&&(_=1),_>100&&(_=100),S!=_){var J=0;_<50?J=Math.floor(5e3/_):J=Math.floor(200-_*2),P(J),S=_}}function Be(){var _=new Date().getTime();e||(e=50),Q(),K(),$(),H(),Ee(e);var J=new Date().getTime()-_}Be()}typeof ar<"u"?ar.exports=Zi:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=Zi);function Zi(e,t){typeof t>"u"&&(t=50);var r=new $o(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var rs=we((uc,ln)=>{var on=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,a=1567,o=3784,c=5793,l=2896;function f(){}function h(w,v){for(var E=0,m=[],L,x,S=16;S>0&&!w[S-1];)S--;m.push({children:[],index:0});var I=m[0],A;for(L=0;L<S;L++){for(x=0;x<w[L];x++){for(I=m.pop(),I.children[I.index]=v[E];I.index>0;){if(m.length===0)throw new Error("Could not recreate Huffman Table");I=m.pop()}for(I.index++,m.push(I);m.length<=L;)m.push(A={children:[],index:0}),I.children[I.index]=A.children,I=A;E++}L+1<S&&(m.push(A={children:[],index:0}),I.children[I.index]=A.children,I=A)}return m[0].children}function u(w,v,E,m,L,x,S,I,A,C){var T=E.precision,F=E.samplesPerLine,R=E.scanLines,M=E.mcusPerLine,D=E.progressive,B=E.maxH,P=E.maxV,z=v,K=0,$=0;function H(){if($>0)return $--,K>>$&1;if(K=w[v++],K==255){var U=w[v++];if(U)throw new Error("unexpected marker: "+(K<<8|U).toString(16))}return $=7,K>>>7}function j(U){for(var W=U,se;(se=H())!==null;){if(W=W[se],typeof W=="number")return W;if(typeof W!="object")throw new Error("invalid huffman sequence")}return null}function b(U){for(var W=0;U>0;){var se=H();if(se===null)return;W=W<<1|se,U--}return W}function O(U){var W=b(U);return W>=1<<U-1?W:W+(-1<<U)+1}function V(U,W){var se=j(U.huffmanTableDC),ke=se===0?0:O(se);W[0]=U.pred+=ke;for(var ce=1;ce<64;){var he=j(U.huffmanTableAC),ye=he&15,ie=he>>4;if(ye===0){if(ie<15)break;ce+=16;continue}ce+=ie;var pe=t[ce];W[pe]=O(ye),ce++}}function ee(U,W){var se=j(U.huffmanTableDC),ke=se===0?0:O(se)<<A;W[0]=U.pred+=ke}function Y(U,W){W[0]|=H()<<A}var Z=0;function X(U,W){if(Z>0){Z--;return}for(var se=x,ke=S;se<=ke;){var ce=j(U.huffmanTableAC),he=ce&15,ye=ce>>4;if(he===0){if(ye<15){Z=b(ye)+(1<<ye)-1;break}se+=16;continue}se+=ye;var ie=t[se];W[ie]=O(he)*(1<<A),se++}}var G=0,N;function te(U,W){for(var se=x,ke=S,ce=0;se<=ke;){var he=t[se],ye=W[he]<0?-1:1;switch(G){case 0:var ie=j(U.huffmanTableAC),pe=ie&15,ce=ie>>4;if(pe===0)ce<15?(Z=b(ce)+(1<<ce),G=4):(ce=16,G=1);else{if(pe!==1)throw new Error("invalid ACn encoding");N=O(pe),G=ce?2:3}continue;case 1:case 2:W[he]?W[he]+=(H()<<A)*ye:(ce--,ce===0&&(G=G==2?3:0));break;case 3:W[he]?W[he]+=(H()<<A)*ye:(W[he]=N<<A,G=0);break;case 4:W[he]&&(W[he]+=(H()<<A)*ye);break}se++}G===4&&(Z--,Z===0&&(G=0))}function q(U,W,se,ke,ce){var he=se/M|0,ye=se%M,ie=he*U.v+ke,pe=ye*U.h+ce;U.blocks[ie]===void 0&&C.tolerantDecoding||W(U,U.blocks[ie][pe])}function Q(U,W,se){var ke=se/U.blocksPerLine|0,ce=se%U.blocksPerLine;U.blocks[ke]===void 0&&C.tolerantDecoding||W(U,U.blocks[ke][ce])}var Ee=m.length,Be,_,J,ne,re,oe;D?x===0?oe=I===0?ee:Y:oe=I===0?X:te:oe=V;var le=0,ue,de;Ee==1?de=m[0].blocksPerLine*m[0].blocksPerColumn:de=M*E.mcusPerColumn,L||(L=de);for(var Se,ve;le<de;){for(_=0;_<Ee;_++)m[_].pred=0;if(Z=0,Ee==1)for(Be=m[0],re=0;re<L;re++)Q(Be,oe,le),le++;else for(re=0;re<L;re++){for(_=0;_<Ee;_++)for(Be=m[_],Se=Be.h,ve=Be.v,J=0;J<ve;J++)for(ne=0;ne<Se;ne++)q(Be,oe,le,J,ne);if(le++,le===de)break}if(le===de)do{if(w[v]===255&&w[v+1]!==0)break;v+=1}while(v<w.length-2);if($=0,ue=w[v]<<8|w[v+1],ue<65280)throw new Error("marker was not found");if(ue>=65488&&ue<=65495)v+=2;else break}return v-z}function d(w,v){var E=[],m=v.blocksPerLine,L=v.blocksPerColumn,x=m<<3,S=new Int32Array(64),I=new Uint8Array(64);function A(z,K,$){var H=v.quantizationTable,j,b,O,V,ee,Y,Z,X,G,N=$,te;for(te=0;te<64;te++)N[te]=z[te]*H[te];for(te=0;te<8;++te){var q=8*te;if(N[1+q]==0&&N[2+q]==0&&N[3+q]==0&&N[4+q]==0&&N[5+q]==0&&N[6+q]==0&&N[7+q]==0){G=c*N[0+q]+512>>10,N[0+q]=G,N[1+q]=G,N[2+q]=G,N[3+q]=G,N[4+q]=G,N[5+q]=G,N[6+q]=G,N[7+q]=G;continue}j=c*N[0+q]+128>>8,b=c*N[4+q]+128>>8,O=N[2+q],V=N[6+q],ee=l*(N[1+q]-N[7+q])+128>>8,X=l*(N[1+q]+N[7+q])+128>>8,Y=N[3+q]<<4,Z=N[5+q]<<4,G=j-b+1>>1,j=j+b+1>>1,b=G,G=O*o+V*a+128>>8,O=O*a-V*o+128>>8,V=G,G=ee-Z+1>>1,ee=ee+Z+1>>1,Z=G,G=X+Y+1>>1,Y=X-Y+1>>1,X=G,G=j-V+1>>1,j=j+V+1>>1,V=G,G=b-O+1>>1,b=b+O+1>>1,O=G,G=ee*s+X*i+2048>>12,ee=ee*i-X*s+2048>>12,X=G,G=Y*n+Z*r+2048>>12,Y=Y*r-Z*n+2048>>12,Z=G,N[0+q]=j+X,N[7+q]=j-X,N[1+q]=b+Z,N[6+q]=b-Z,N[2+q]=O+Y,N[5+q]=O-Y,N[3+q]=V+ee,N[4+q]=V-ee}for(te=0;te<8;++te){var Q=te;if(N[8+Q]==0&&N[16+Q]==0&&N[24+Q]==0&&N[32+Q]==0&&N[40+Q]==0&&N[48+Q]==0&&N[56+Q]==0){G=c*$[te+0]+8192>>14,N[0+Q]=G,N[8+Q]=G,N[16+Q]=G,N[24+Q]=G,N[32+Q]=G,N[40+Q]=G,N[48+Q]=G,N[56+Q]=G;continue}j=c*N[0+Q]+2048>>12,b=c*N[32+Q]+2048>>12,O=N[16+Q],V=N[48+Q],ee=l*(N[8+Q]-N[56+Q])+2048>>12,X=l*(N[8+Q]+N[56+Q])+2048>>12,Y=N[24+Q],Z=N[40+Q],G=j-b+1>>1,j=j+b+1>>1,b=G,G=O*o+V*a+2048>>12,O=O*a-V*o+2048>>12,V=G,G=ee-Z+1>>1,ee=ee+Z+1>>1,Z=G,G=X+Y+1>>1,Y=X-Y+1>>1,X=G,G=j-V+1>>1,j=j+V+1>>1,V=G,G=b-O+1>>1,b=b+O+1>>1,O=G,G=ee*s+X*i+2048>>12,ee=ee*i-X*s+2048>>12,X=G,G=Y*n+Z*r+2048>>12,Y=Y*r-Z*n+2048>>12,Z=G,N[0+Q]=j+X,N[56+Q]=j-X,N[8+Q]=b+Z,N[48+Q]=b-Z,N[16+Q]=O+Y,N[40+Q]=O-Y,N[24+Q]=V+ee,N[32+Q]=V-ee}for(te=0;te<64;++te){var Ee=128+(N[te]+8>>4);K[te]=Ee<0?0:Ee>255?255:Ee}}p(x*L*8);for(var C,T,F=0;F<L;F++){var R=F<<3;for(C=0;C<8;C++)E.push(new Uint8Array(x));for(var M=0;M<m;M++){A(v.blocks[F][M],I,S);var D=0,B=M<<3;for(T=0;T<8;T++){var P=E[R+T];for(C=0;C<8;C++)P[B+C]=I[D++]}}}return E}function g(w){return w<0?0:w>255?255:w}f.prototype={load:function(v){var E=new XMLHttpRequest;E.open("GET",v,!0),E.responseType="arraybuffer",E.onload=(function(){var m=new Uint8Array(E.response||E.mozResponseArrayBuffer);this.parse(m),this.onload&&this.onload()}).bind(this),E.send(null)},parse:function(v){var E=this.opts.maxResolutionInMP*1e3*1e3,m=0,L=v.length;function x(){var ie=v[m]<<8|v[m+1];return m+=2,ie}function S(){var ie=x(),pe=v.subarray(m,m+ie-2);return m+=pe.length,pe}function I(ie){var pe=1,Me=1,be,Ge;for(Ge in ie.components)ie.components.hasOwnProperty(Ge)&&(be=ie.components[Ge],pe<be.h&&(pe=be.h),Me<be.v&&(Me=be.v));var Ye=Math.ceil(ie.samplesPerLine/8/pe),at=Math.ceil(ie.scanLines/8/Me);for(Ge in ie.components)if(ie.components.hasOwnProperty(Ge)){be=ie.components[Ge];var dt=Math.ceil(Math.ceil(ie.samplesPerLine/8)*be.h/pe),pt=Math.ceil(Math.ceil(ie.scanLines/8)*be.v/Me),_t=Ye*be.h,At=at*be.v,Wt=At*_t,Ct=[];p(Wt*256);for(var It=0;It<At;It++){for(var Tt=[],Mt=0;Mt<_t;Mt++)Tt.push(new Int32Array(64));Ct.push(Tt)}be.blocksPerLine=dt,be.blocksPerColumn=pt,be.blocks=Ct}ie.maxH=pe,ie.maxV=Me,ie.mcusPerLine=Ye,ie.mcusPerColumn=at}var A=null,C=null,T=null,F,R,M=[],D=[],B=[],P=[],z=x(),K=-1;if(this.comments=[],z!=65496)throw new Error("SOI not found");for(z=x();z!=65497;){var $,H,j;switch(z){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var b=S();if(z===65534){var O=String.fromCharCode.apply(null,b);this.comments.push(O)}z===65504&&b[0]===74&&b[1]===70&&b[2]===73&&b[3]===70&&b[4]===0&&(A={version:{major:b[5],minor:b[6]},densityUnits:b[7],xDensity:b[8]<<8|b[9],yDensity:b[10]<<8|b[11],thumbWidth:b[12],thumbHeight:b[13],thumbData:b.subarray(14,14+3*b[12]*b[13])}),z===65505&&b[0]===69&&b[1]===120&&b[2]===105&&b[3]===102&&b[4]===0&&(this.exifBuffer=b.subarray(5,b.length)),z===65518&&b[0]===65&&b[1]===100&&b[2]===111&&b[3]===98&&b[4]===101&&b[5]===0&&(C={version:b[6],flags0:b[7]<<8|b[8],flags1:b[9]<<8|b[10],transformCode:b[11]});break;case 65499:for(var V=x(),ee=V+m-2;m<ee;){var Y=v[m++];p(256);var Z=new Int32Array(64);if(Y>>4===0)for(H=0;H<64;H++){var X=t[H];Z[X]=v[m++]}else if(Y>>4===1)for(H=0;H<64;H++){var X=t[H];Z[X]=x()}else throw new Error("DQT: invalid table spec");M[Y&15]=Z}break;case 65472:case 65473:case 65474:x(),F={},F.extended=z===65473,F.progressive=z===65474,F.precision=v[m++],F.scanLines=x(),F.samplesPerLine=x(),F.components={},F.componentsOrder=[];var G=F.scanLines*F.samplesPerLine;if(G>E){var N=Math.ceil((G-E)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${N}MP`)}var te=v[m++],q,Q=0,Ee=0;for($=0;$<te;$++){q=v[m];var Be=v[m+1]>>4,_=v[m+1]&15,J=v[m+2];if(Be<=0||_<=0)throw new Error("Invalid sampling factor, expected values above 0");F.componentsOrder.push(q),F.components[q]={h:Be,v:_,quantizationIdx:J},m+=3}I(F),D.push(F);break;case 65476:var ne=x();for($=2;$<ne;){var re=v[m++],oe=new Uint8Array(16),le=0;for(H=0;H<16;H++,m++)le+=oe[H]=v[m];p(16+le);var ue=new Uint8Array(le);for(H=0;H<le;H++,m++)ue[H]=v[m];$+=17+le,(re>>4===0?P:B)[re&15]=h(oe,ue)}break;case 65501:x(),R=x();break;case 65500:x(),x();break;case 65498:var de=x(),Se=v[m++],ve=[],U;for($=0;$<Se;$++){U=F.components[v[m++]];var W=v[m++];U.huffmanTableDC=P[W>>4],U.huffmanTableAC=B[W&15],ve.push(U)}var se=v[m++],ke=v[m++],ce=v[m++],he=u(v,m,F,ve,R,se,ke,ce>>4,ce&15,this.opts);m+=he;break;case 65535:v[m]!==255&&m--;break;default:if(v[m-3]==255&&v[m-2]>=192&&v[m-2]<=254){m-=3;break}else if(z===224||z==225){if(K!==-1)throw new Error(`first unknown JPEG marker at offset ${K.toString(16)}, second unknown JPEG marker ${z.toString(16)} at offset ${(m-1).toString(16)}`);K=m-1;let ie=x();if(v[m+ie-2]===255){m+=ie-2;break}}throw new Error("unknown JPEG marker "+z.toString(16))}z=x()}if(D.length!=1)throw new Error("only single frame JPEGs supported");for(var $=0;$<D.length;$++){var ye=D[$].components;for(var H in ye)ye[H].quantizationTable=M[ye[H].quantizationIdx],delete ye[H].quantizationIdx}this.width=F.samplesPerLine,this.height=F.scanLines,this.jfif=A,this.adobe=C,this.components=[];for(var $=0;$<F.componentsOrder.length;$++){var U=F.components[F.componentsOrder[$]];this.components.push({lines:d(F,U),scaleX:U.h/F.maxH,scaleY:U.v/F.maxV})}},getData:function(v,E){var m=this.width/v,L=this.height/E,x,S,I,A,C,T,F,R,M,D,B=0,P,z,K,$,H,j,b,O,V,ee,Y,Z=v*E*this.components.length;p(Z);var X=new Uint8Array(Z);switch(this.components.length){case 1:for(x=this.components[0],D=0;D<E;D++)for(C=x.lines[0|D*x.scaleY*L],M=0;M<v;M++)P=C[0|M*x.scaleX*m],X[B++]=P;break;case 2:for(x=this.components[0],S=this.components[1],D=0;D<E;D++)for(C=x.lines[0|D*x.scaleY*L],T=S.lines[0|D*S.scaleY*L],M=0;M<v;M++)P=C[0|M*x.scaleX*m],X[B++]=P,P=T[0|M*S.scaleX*m],X[B++]=P;break;case 3:for(Y=!0,this.adobe&&this.adobe.transformCode?Y=!0:typeof this.opts.colorTransform<"u"&&(Y=!!this.opts.colorTransform),x=this.components[0],S=this.components[1],I=this.components[2],D=0;D<E;D++)for(C=x.lines[0|D*x.scaleY*L],T=S.lines[0|D*S.scaleY*L],F=I.lines[0|D*I.scaleY*L],M=0;M<v;M++)Y?(P=C[0|M*x.scaleX*m],z=T[0|M*S.scaleX*m],K=F[0|M*I.scaleX*m],O=g(P+1.402*(K-128)),V=g(P-.3441363*(z-128)-.71413636*(K-128)),ee=g(P+1.772*(z-128))):(O=C[0|M*x.scaleX*m],V=T[0|M*S.scaleX*m],ee=F[0|M*I.scaleX*m]),X[B++]=O,X[B++]=V,X[B++]=ee;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(Y=!1,this.adobe&&this.adobe.transformCode?Y=!0:typeof this.opts.colorTransform<"u"&&(Y=!!this.opts.colorTransform),x=this.components[0],S=this.components[1],I=this.components[2],A=this.components[3],D=0;D<E;D++)for(C=x.lines[0|D*x.scaleY*L],T=S.lines[0|D*S.scaleY*L],F=I.lines[0|D*I.scaleY*L],R=A.lines[0|D*A.scaleY*L],M=0;M<v;M++)Y?(P=C[0|M*x.scaleX*m],z=T[0|M*S.scaleX*m],K=F[0|M*I.scaleX*m],$=R[0|M*A.scaleX*m],H=255-g(P+1.402*(K-128)),j=255-g(P-.3441363*(z-128)-.71413636*(K-128)),b=255-g(P+1.772*(z-128))):(H=C[0|M*x.scaleX*m],j=T[0|M*S.scaleX*m],b=F[0|M*I.scaleX*m],$=R[0|M*A.scaleX*m]),X[B++]=255-H,X[B++]=255-j,X[B++]=255-b,X[B++]=255-$;break;default:throw new Error("Unsupported color mode")}return X},copyToImageData:function(v,E){var m=v.width,L=v.height,x=v.data,S=this.getData(m,L),I=0,A=0,C,T,F,R,M,D,B,P,z;switch(this.components.length){case 1:for(T=0;T<L;T++)for(C=0;C<m;C++)F=S[I++],x[A++]=F,x[A++]=F,x[A++]=F,E&&(x[A++]=255);break;case 3:for(T=0;T<L;T++)for(C=0;C<m;C++)B=S[I++],P=S[I++],z=S[I++],x[A++]=B,x[A++]=P,x[A++]=z,E&&(x[A++]=255);break;case 4:for(T=0;T<L;T++)for(C=0;C<m;C++)M=S[I++],D=S[I++],F=S[I++],R=S[I++],B=255-g(M*(1-R/255)+R),P=255-g(D*(1-R/255)+R),z=255-g(F*(1-R/255)+R),x[A++]=B,x[A++]=P,x[A++]=z,E&&(x[A++]=255);break;default:throw new Error("Unsupported color mode")}}};var k=0,y=0;function p(w=0){var v=k+w;if(v>y){var E=Math.ceil((v-y)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${E}MB`)}k=v}return f.resetMaxMemoryUsage=function(w){k=0,y=w},f.getBytesAllocated=function(){return k},f.requestMemoryAllocation=p,f})();typeof ln<"u"?ln.exports=ts:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=ts);function ts(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new on;s.opts=n,on.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var a=n.formatAsRGBA?4:3,o=s.width*s.height*a;try{on.requestMemoryAllocation(o);var c={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(o):Buffer.alloc(o)};s.comments.length>0&&(c.comments=s.comments)}catch(l){throw l instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+o):l instanceof ReferenceError&&l.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):l}return s.copyToImageData(c,n.formatAsRGBA),c}});var is=we((dc,ns)=>{var jo=es(),Ho=rs();ns.exports={encode:jo,decode:Ho}});var as=we(cn=>{"use strict";function Yo(e,t,r,s){var i=0,s=s===void 0?{}:s,a=s.loop===void 0?null:s.loop,o=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function c(y){var p=y.length;if(p<2||p>256||p&p-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return p}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var l=0,f=0;if(o!==null){for(var h=c(o);h>>=1;)++l;if(h=1<<l,--l,s.background!==void 0){if(f=s.background,f>=h)throw new Error("Background index out of range.");if(f===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(o!==null?128:0)|l,e[i++]=f,e[i++]=0,o!==null)for(var u=0,d=o.length;u<d;++u){var g=o[u];e[i++]=g>>16&255,e[i++]=g>>8&255,e[i++]=g&255}if(a!==null){if(a<0||a>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=a&255,e[i++]=a>>8&255,e[i++]=0}var k=!1;this.addFrame=function(y,p,w,v,E,m){if(k===!0&&(--i,k=!1),m=m===void 0?{}:m,y<0||p<0||y>65535||p>65535)throw new Error("x/y invalid.");if(w<=0||v<=0||w>65535||v>65535)throw new Error("Width/Height invalid.");if(E.length<w*v)throw new Error("Not enough pixels for the frame size.");var L=!0,x=m.palette;if(x==null&&(L=!1,x=o),x==null)throw new Error("Must supply either a local or global palette.");for(var S=c(x),I=0;S>>=1;)++I;S=1<<I;var A=m.delay===void 0?0:m.delay,C=m.disposal===void 0?0:m.disposal;if(C<0||C>3)throw new Error("Disposal out of range.");var T=!1,F=0;if(m.transparent!==void 0&&m.transparent!==null&&(T=!0,F=m.transparent,F<0||F>=S))throw new Error("Transparent color index.");if((C!==0||T||A!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=C<<2|(T===!0?1:0),e[i++]=A&255,e[i++]=A>>8&255,e[i++]=F,e[i++]=0),e[i++]=44,e[i++]=y&255,e[i++]=y>>8&255,e[i++]=p&255,e[i++]=p>>8&255,e[i++]=w&255,e[i++]=w>>8&255,e[i++]=v&255,e[i++]=v>>8&255,e[i++]=L===!0?128|I-1:0,L===!0)for(var R=0,M=x.length;R<M;++R){var D=x[R];e[i++]=D>>16&255,e[i++]=D>>8&255,e[i++]=D&255}return i=qo(e,i,I<2?2:I,E),i},this.end=function(){return k===!1&&(e[i++]=59,k=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(y){e=y},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(y){i=y}}function qo(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,a=s-1,o=s+1,c=o+1,l=r+1,f=0,h=0;function u(m){for(;f>=m;)e[t++]=h&255,h>>=8,f-=8,t===i+256&&(e[i]=255,i=t++)}function d(m){h|=m<<f,f+=l,u(8)}var g=n[0]&a,k={};d(s);for(var y=1,p=n.length;y<p;++y){var w=n[y]&a,v=g<<8|w,E=k[v];if(E===void 0){for(h|=g<<f,f+=l;f>=8;)e[t++]=h&255,h>>=8,f-=8,t===i+256&&(e[i]=255,i=t++);c===4096?(d(s),c=o+1,l=r+1,k={}):(c>=1<<l&&++l,k[v]=c++),g=w}else g=E}return d(g),d(o),u(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function Wo(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,a=i&7,o=1<<a+1,c=e[t++];e[t++];var l=null,f=null;s&&(l=t,f=o,t+=o*3);var h=!0,u=[],d=0,g=null,k=0,y=null;for(this.width=r,this.height=n;h&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,y=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var w=e[t++];d=e[t++]|e[t++]<<8,g=e[t++],(w&1)===0&&(g=null),k=w>>2&7,t++;break;case 254:for(;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var v=e[t++]|e[t++]<<8,E=e[t++]|e[t++]<<8,m=e[t++]|e[t++]<<8,L=e[t++]|e[t++]<<8,x=e[t++],S=x>>7,I=x>>6&1,A=x&7,C=1<<A+1,T=l,F=f,R=!1;if(S){var R=!0;T=t,F=C,t+=C*3}var M=t;for(t++;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}u.push({x:v,y:E,width:m,height:L,has_local_palette:R,palette_offset:T,palette_size:F,data_offset:M,data_length:t-M,transparent_index:g,interlaced:!!I,delay:d,disposal:k});break;case 59:h=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return u.length},this.loopCount=function(){return y},this.frameInfo=function(D){if(D<0||D>=u.length)throw new Error("Frame index out of range.");return u[D]},this.decodeAndBlitFrameBGRA=function(D,B){var P=this.frameInfo(D),z=P.width*P.height,K=new Uint8Array(z);ss(e,P.data_offset,K,z);var $=P.palette_offset,H=P.transparent_index;H===null&&(H=256);var j=P.width,b=r-j,O=j,V=(P.y*r+P.x)*4,ee=((P.y+P.height)*r+P.x)*4,Y=V,Z=b*4;P.interlaced===!0&&(Z+=r*4*7);for(var X=8,G=0,N=K.length;G<N;++G){var te=K[G];if(O===0&&(Y+=Z,O=j,Y>=ee&&(Z=b*4+r*4*(X-1),Y=V+(j+b)*(X<<1),X>>=1)),te===H)Y+=4;else{var q=e[$+te*3],Q=e[$+te*3+1],Ee=e[$+te*3+2];B[Y++]=Ee,B[Y++]=Q,B[Y++]=q,B[Y++]=255}--O}},this.decodeAndBlitFrameRGBA=function(D,B){var P=this.frameInfo(D),z=P.width*P.height,K=new Uint8Array(z);ss(e,P.data_offset,K,z);var $=P.palette_offset,H=P.transparent_index;H===null&&(H=256);var j=P.width,b=r-j,O=j,V=(P.y*r+P.x)*4,ee=((P.y+P.height)*r+P.x)*4,Y=V,Z=b*4;P.interlaced===!0&&(Z+=r*4*7);for(var X=8,G=0,N=K.length;G<N;++G){var te=K[G];if(O===0&&(Y+=Z,O=j,Y>=ee&&(Z=b*4+r*4*(X-1),Y=V+(j+b)*(X<<1),X>>=1)),te===H)Y+=4;else{var q=e[$+te*3],Q=e[$+te*3+1],Ee=e[$+te*3+2];B[Y++]=q,B[Y++]=Q,B[Y++]=Ee,B[Y++]=255}--O}}}function ss(e,t,r,n){for(var i=e[t++],s=1<<i,a=s+1,o=a+1,c=i+1,l=(1<<c)-1,f=0,h=0,u=0,d=e[t++],g=new Int32Array(4096),k=null;;){for(;f<16&&d!==0;)h|=e[t++]<<f,f+=8,d===1?d=e[t++]:--d;if(f<c)break;var y=h&l;if(h>>=c,f-=c,y===s){o=a+1,c=i+1,l=(1<<c)-1,k=null;continue}else if(y===a)break;for(var p=y<o?y:k,w=0,v=p;v>s;)v=g[v]>>8,++w;var E=v,m=u+w+(p!==y?1:0);if(m>n){console.log("Warning, gif stream longer than expected.");return}r[u++]=E,u+=w;var L=u;for(p!==y&&(r[u++]=E),v=p;w--;)v=g[v],r[--L]=v&255,v>>=8;k!==null&&o<4096&&(g[o++]=k<<8|E,o>=l+1&&c<12&&(++c,l=l<<1|1)),k=y}return u!==n&&console.log("Warning, gif stream shorter than expected."),r}try{cn.GifWriter=Yo,cn.GifReader=Wo}catch{}});import fe from"node:fs";import En from"node:os";import me from"node:path";import _l from"node:readline/promises";import{fileURLToPath as Al}from"node:url";var Qt=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],Jt=new Map;for(let e of Qt){Jt.set(e.key.toLowerCase(),e.key),Jt.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)Jt.set(t.toLowerCase(),e.key)}function Zt(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function ze(e){let t=Zt(e);if(t!=="auto")return t;let r=Zt(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function er(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return t?Jt.get(t.toLowerCase())||t.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}function Un(e="en"){return Qt.map(t=>e==="zh"?t.zh:t.en)}function _r(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var aa=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function Gn(e){let t=String(e||"").trim();return aa.find(r=>r.envName===t)||null}var Ar="1.1.0";import Pt from"node:crypto";import ae from"node:fs";import oa from"node:os";import _e from"node:path";import{pathToFileURL as la}from"node:url";var zn=1,lt=8*1024*1024,yt=64*1024*1024,Dt=512;var Cr=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1}),ca={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},fa=Buffer.from([137,80,78,71,13,10,26,10]);function ot(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function et(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||_e.join(oa.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return _e.resolve(t)}function Xe(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(fa)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function Mr(e){return ca[e]||"application/octet-stream"}function gt(e){let t=ot(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?t.slice(0,32).trim():t}function Ir(e){return String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}function tr(e){return Pt.createHash("sha256").update(e).digest("hex")}function $n(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function qe(e,t){ae.mkdirSync(_e.dirname(e),{recursive:!0});let r=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;ae.writeFileSync(r,t);let n=null;for(let i=0;i<10;i++)try{ae.renameSync(r,e),n=null;break}catch(s){if(n=s,s&&(s.code==="EPERM"||s.code==="EBUSY"||s.code==="EACCES")){$n(35*(i+1));continue}break}if(n){try{ae.unlinkSync(r)}catch{}throw n}}function ha(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Ne(e,t,{timeoutMs:r=8e3}={}){ae.mkdirSync(_e.dirname(e),{recursive:!0});let n=`${process.pid}-${Date.now()}-${Pt.randomBytes(4).toString("hex")}`,i=null,s=Date.now()+r;for(;i===null;)try{i=ae.openSync(e,"wx"),ae.writeSync(i,`${process.pid}
${Date.now()}
${n}
`)}catch(a){if(a?.code!=="EEXIST")throw a;try{let o=ae.statSync(e),c=Date.now()-o.mtimeMs,l=0;try{l=Number.parseInt(ae.readFileSync(e,"utf8").split(/\r?\n/,1)[0],10)}catch{}let f=Number.isInteger(l)&&l>0,h=f&&ha(l),u=f&&!h&&c>250,d=!f&&c>15e3;if(u||d||!h&&c>12e4){ae.unlinkSync(e);continue}}catch{}if(Date.now()>s)throw new Error("Library lock timed out; please retry");$n(25)}try{return t()}finally{try{ae.closeSync(i)}catch{}try{ae.readFileSync(e,"utf8").includes(n)&&ae.unlinkSync(e)}catch{}}}function Tr(e,t){let r=gt(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=r.slice(0,Math.max(1,32-i.length))+i;if(!e(s.toLowerCase()))return s}return`stk_${Pt.randomBytes(4).toString("hex")}`}var mt=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=et(t),this.indexPath=_e.join(this.dataDir,"library.json"),this.fingerprintsPath=_e.join(this.dataDir,"fingerprints.json"),this.mediaDir=_e.join(this.dataDir,"media"),this.batchesDir=_e.join(this.dataDir,"batches"),this.exportsDir=_e.join(this.dataDir,"exports"),this.lockPath=_e.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){ae.mkdirSync(this.mediaDir,{recursive:!0}),ae.mkdirSync(this.batchesDir,{recursive:!0}),ae.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:zn,updatedAt:new Date().toISOString(),prefs:{...Cr},stickers:[]}}getPrefs(){return{...Cr,...this.readIndex().prefs||{}}}savePrefs(t={}){return Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n={...Cr,...r.prefs||{},...t};return t.lang!==void 0&&(n.lang=Zt(t.lang)),t.autoTagGuided!==void 0&&(n.autoTagGuided=!!t.autoTagGuided),r.prefs=n,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,a=new Map,o={},c=0,l=0,f=0,h=0;for(let u of t.stickers)i.set(u.id,u),s.set(u.name,u),u.hash&&!a.has(u.hash)&&a.set(u.hash,u),o[u.category]=(o[u.category]||0)+1,u.animated&&c++,u.annotated&&l++,u.pendingTag&&f++,u.pinned&&h++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:a,stats:{total:t.stickers.length,animated:c,annotated:l,pendingTag:f,pinned:h,categories:o}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=ae.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(ae.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=zn,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);try{qe(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=ae.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!ae.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(ae.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){qe(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=_e.resolve(this.mediaDir,this._safeMediaFilename(t)),n=_e.relative(this.mediaDir,r);if(!n||n.startsWith("..")||_e.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return la(this.mediaPathFor(t)).href}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll(){return this._loadCache().doc.stickers}getById(t){return this._loadCache().byId.get(t)||null}getByName(t){return this._loadCache().byName.get(ot(t))||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!ae.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return ae.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(c=>`${c.hash}.${c.ext}`)),s=new Set(t.map(c=>c.hash)),a=n||this.readFingerprints(),o=!1;for(let c of r){let l="";try{l=this._safeMediaFilename(c)}catch{continue}if(!i.has(l)){this._evictMediaLru(l);try{ae.unlinkSync(this.mediaPathFor(c))}catch{}}c.hash&&!s.has(c.hash)&&a[c.hash]&&(delete a[c.hash],o=!0)}if(!n&&o)try{this.writeFingerprints(a)}catch{}return o}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${Mr(t.ext)};base64,${i.toString("base64")}`,a=s.length,o=32*1024*1024;if(a<4*1024*1024){for(;(this._mediaLruBytes+a>o||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=a}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,useCount:Number(t.useCount||0),token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return Tr(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let d of r.stickers)n.set(d.name.toLowerCase(),d),i.add(d.id),d.hash&&!s.has(d.hash)&&s.set(d.hash,d);let a=this.readFingerprints(),o=!1,c=[],l=[],f=[],h=new Date().toISOString();for(let d of t)try{let{name:g,category:k="\u65E5\u5E38\u53CD\u5E94",keywords:y="",buffer:p,meta:w={},annotated:v=!1,pendingTag:E=!1,dedupeByHash:m=!0,autoRename:L=!0}=d;if(!Buffer.isBuffer(p)||p.length===0)throw new Error("Image buffer is empty");if(p.length>lt)throw new Error(`Sticker exceeds maximum size of ${Math.round(lt/1024/1024)} MiB`);let x=w.ext||Xe(p);if(!x)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let S=d.hash||tr(p);if(m&&s.has(S)){l.push(s.get(S));continue}let I=gt(g||(L?`sticker_${S.slice(0,6)}`:"")),A=n.get(I.toLowerCase());if(A){if(!L){if(A.hash===S){l.push(A);continue}throw new Error(`Sticker name "${I}" already exists`)}I=Tr(R=>n.has(R),I)}let C=_e.join(this.mediaDir,`${S}.${x}`);ae.existsSync(C)||qe(C,p);let T=`stk_${S.slice(0,12)}`;i.has(T)&&(T=`stk_${S.slice(0,8)}_${Pt.randomBytes(2).toString("hex")}`);let F={id:T,name:I,category:er(k||"\u65E5\u5E38\u53CD\u5E94"),keywords:Ir(y),hash:S,dhash:w.dhash||null,ext:x,animated:!!(w.animated??x==="gif"),width:Number(w.width||0),height:Number(w.height||0),bytes:p.length,annotated:!!v,pendingTag:!!E,pinned:!1,useCount:0,createdAt:h,updatedAt:h};r.stickers.push(F),n.set(I.toLowerCase(),F),i.add(T),s.set(S,F),c.push(F),w.fingerprint&&(a[S]=w.fingerprint,o=!0)}catch(g){f.push(g.message)}let u=[];if(c.length>0){let d=new Set(c.map(k=>k.id)),g=[];for(let k of r.stickers)k.isStarter&&!k.pinned&&!k.annotated&&!d.has(k.id)?u.push(k):g.push(k);u.length>0&&(r.stickers=g),this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,u,a)&&(o=!0)}return o&&this.writeFingerprints(a),{added:c,duplicates:l,errors:f,removedStarter:u.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,annotated:s=!0,pendingTag:a}={}){return Ne(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),c=ot(t),l=this._findByKey(o.stickers,c);if(!l)throw new Error(`Sticker not found: "${c}"`);let f=l.name,h=l.name;if(r!==void 0&&String(r).trim()&&(h=gt(r),h.toLowerCase()!==l.name.toLowerCase()&&o.stickers.some(d=>d.id!==l.id&&d.name.toLowerCase()===h.toLowerCase())))throw new Error(`Sticker name "${h}" already exists`);let u=i!==void 0?Ir(i):l.keywords;return l.name=h,l.category=n!==void 0?er(n):l.category,l.keywords=u,s!==void 0&&(l.annotated=!!s),a!==void 0?l.pendingTag=!!a:(u.length>0||s===!0)&&(l.pendingTag=!1),l.updatedAt=new Date().toISOString(),this._writeIndex(o),{oldName:f,sticker:l}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[]}:Ne(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),a=0,o=[];for(let c of t){let l=ot(c?.id||c?.name),f=this._findByKey(s.stickers,l);if(!f){o.push(`Sticker not found: ${l}`);continue}if(!(n&&(!f.pendingTag||f.annotated||i&&Object.prototype.hasOwnProperty.call(i,f.id)&&(f.updatedAt||"")!==i[f.id])))try{let h=c.name&&String(c.name).trim()?gt(c.name):"",u=c.keywords!==void 0?Ir(c.keywords):void 0;if(n&&(!h||!u)){o.push(`${l}: missing required name or keywords`);continue}h&&(f.name=this._allocateUniqueName(s.stickers,h,f.id)),c.category&&String(c.category).trim()&&(f.category=er(c.category)),u!==void 0&&(f.keywords=u),f.pendingTag=!1,r&&(f.annotated=!0),f.updatedAt=new Date().toISOString(),a++}catch(h){o.push(`${l}: ${h.message}`)}}return a>0&&this._writeIndex(s),{updated:a,errors:o}})}togglePin(t){return Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=ot(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=new Date().toISOString(),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=ot(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return Ne(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,a]of t){let o=r.stickers.find(c=>c.id===s);o&&(o.useCount=(o.useCount||0)+a,o.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t){return Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=ot(t),i=this._findByKey(r.stickers,n),s=i?r.stickers.indexOf(i):-1;if(s===-1)throw new Error(`Sticker not found: "${n}"`);let[a]=r.stickers.splice(s,1);return this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,[a]),a})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:Ne(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),a=[],o=[];for(let c of s.stickers)n||i.has(c.id)?a.push(c):o.push(c);return a.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=o,this._writeIndex(s),this._cleanupOrphanMedia(o,a),{deletedCount:a.length,deletedIds:a.map(c=>c.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1}={}){let r=()=>{let n=ae.existsSync(this.indexPath),i=ae.existsSync(this.mediaDir),s=ae.existsSync(this.fingerprintsPath),a=ae.existsSync(this.batchesDir);if(!n&&!i&&!s&&!a)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:{missingMedia:[],orphanMedia:[],staleFingerprints:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},repairedCounts:{removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,fixedMetadata:0,cleanedBatches:0},backupPath:null};let o=n?this.readIndex({fresh:!0}):this._emptyIndex(),c=Array.isArray(o.stickers)?o.stickers:[],l=[],f=[],h=[],u=[],d=[],g=new Set,k=new Set;for(let C of c){let T="",F=!1;try{T=this._safeMediaFilename(C),F=ae.existsSync(_e.join(this.mediaDir,T))}catch{F=!1}if(!F){l.push({id:C.id||"",name:C.name||"",hash:C.hash||"",ext:C.ext||""});continue}d.push(C);let R=String(C.id||"").trim();!R||g.has(R)?h.push({id:R,name:C.name||""}):g.add(R);let M=String(C.name||""),D=gt(M);(!M||D!==M)&&u.push({id:R,name:M});let B=D.toLowerCase();k.has(B)?f.push({id:R,name:M}):k.add(B)}let y=new Set,p=new Set;for(let C of d){try{y.add(this._safeMediaFilename(C))}catch{}C.hash&&p.add(C.hash)}let w=[];if(i)for(let C of ae.readdirSync(this.mediaDir)){if(C.endsWith(".tmp"))continue;let T=_e.join(this.mediaDir,C);try{if(!ae.statSync(T).isFile())continue}catch{continue}y.has(C)||w.push(C)}let v=s?this.readFingerprints():{},E=Object.keys(v).filter(C=>!p.has(C)),m=[];if(a)for(let C of ae.readdirSync(this.batchesDir)){let T=_e.join(this.batchesDir,C);try{ae.statSync(T).isFile()&&(/^sheet_.*\.(png|jpg|webp)$/i.test(C)||C.endsWith(".tmp"))&&m.push(C)}catch{}}let L={missingMedia:l,orphanMedia:w,staleFingerprints:E,duplicateNames:f,duplicateIds:h,invalidNames:u,staleBatches:m},x=l.length+w.length+E.length+f.length+h.length+u.length+m.length,S={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,fixedMetadata:0,cleanedBatches:0},I=null,A=!1;if(t&&x>0){if(l.length>0||h.length>0||u.length>0||f.length>0){if(n){let M=new Date().toISOString().replace(/[:.]/g,"-");I=_e.join(this.dataDir,`library.json.bak.${M}`),qe(I,ae.readFileSync(this.indexPath))}let T=new Set,F=new Set,R=[];for(let M of d){let D={...M},B=!1,P=String(D.id||"").trim();(!P||T.has(P))&&(D.id=`stk_${Pt.randomBytes(6).toString("hex")}`,B=!0),T.add(D.id);let z=gt(D.name||`sticker_${D.id.slice(-6)}`),K=Tr($=>F.has($),z);F.add(K.toLowerCase()),K!==D.name&&(D.name=K,B=!0),B&&(D.updatedAt=new Date().toISOString(),S.fixedMetadata++),R.push(D)}S.removedBrokenEntries=l.length,o.stickers=R,this._writeIndex(o),A=!0}for(let T of w)try{ae.unlinkSync(_e.join(this.mediaDir,T)),this._evictMediaLru(T),S.removedOrphanMedia++,A=!0}catch{}if(E.length>0){for(let T of E)delete v[T];this.writeFingerprints(v),S.prunedFingerprints=E.length,A=!0}for(let T of m)try{ae.unlinkSync(_e.join(this.batchesDir,T)),S.cleanedBatches++,A=!0}catch{}}return{healthy:x===0||A,hadIssues:x>0,repaired:A,dataDir:this.dataDir,totalStickers:t&&A?d.length:c.length,issueCount:x,issues:L,repairedCounts:S,backupPath:I}};return t?(this._ensureDirs(),Ne(this.lockPath,r)):r()}ensureStarterSeeded(t,{lang:r}={}){if(!t||ae.existsSync(this.indexPath))return!1;let n=ze(r),i=_e.join(t,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),s=_e.join(t,"assets","starter","welcome_sticker.png"),a=ae.existsSync(i)?i:s;return ae.existsSync(a)?Ne(this.lockPath,()=>{if(ae.existsSync(this.indexPath))return!1;let o=ae.readFileSync(a),c=Xe(o);if(!c)return!1;let l=tr(o),f=_e.join(this.mediaDir,`${l}.${c}`);ae.existsSync(f)||qe(f,o);let h=new Date().toISOString(),u=this._emptyIndex();return u.seededStarter=!0,u.stickers.push({id:`stk_${l.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:l,dhash:null,ext:c,animated:!1,width:256,height:256,bytes:o.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:h,updatedAt:h}),this._writeIndex(u),!0}):!1}};import tl from"node:crypto";import Ut from"node:fs";import Ve from"node:path";import{createRequire as ua}from"module";var da=ua("/"),vt,pa,ga;try{vt=da("worker_threads"),pa=vt.Worker,ga=vt.isMarkedAsUntransferable}catch{}var xe=Uint8Array,Ue=Uint16Array,zr=Int32Array,ir=new xe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),sr=new xe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Br=new xe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Kn=function(e,t){for(var r=new Ue(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new zr(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},vt=Kn(ir,2),Vn=vt.b,Or=vt.r;Vn[28]=258,Or[258]=28;var Xn=Kn(sr,0),ma=Xn.b,jn=Xn.r,Rr=new Ue(32768);for(ge=0;ge<32768;++ge)Je=(ge&43690)>>1|(ge&21845)<<1,Je=(Je&52428)>>2|(Je&13107)<<2,Je=(Je&61680)>>4|(Je&3855)<<4,Rr[ge]=((Je&65280)>>8|(Je&255)<<8)>>1;var Je,ge,We=(function(e,t,r){for(var n=e.length,i=0,s=new Ue(t);i<n;++i)e[i]&&++s[e[i]-1];var a=new Ue(t);for(i=1;i<t;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(r){o=new Ue(1<<t);var c=15-t;for(i=0;i<n;++i)if(e[i])for(var l=i<<4|e[i],f=t-e[i],h=a[e[i]-1]++<<f,u=h|(1<<f)-1;h<=u;++h)o[Rr[h]>>c]=l}else for(o=new Ue(n),i=0;i<n;++i)e[i]&&(o[i]=Rr[a[e[i]-1]++]>>15-e[i]);return o}),rt=new xe(288);for(ge=0;ge<144;++ge)rt[ge]=8;var ge;for(ge=144;ge<256;++ge)rt[ge]=9;var ge;for(ge=256;ge<280;++ge)rt[ge]=7;var ge;for(ge=280;ge<288;++ge)rt[ge]=8;var ge,Rt=new xe(32);for(ge=0;ge<32;++ge)Rt[ge]=5;var ge,ya=We(rt,9,0),xa=We(rt,9,1),va=We(Rt,5,0),wa=We(Rt,5,1),Lr=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},je=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},Pr=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},$r=function(e){return(e+7)/8|0},wt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new xe(e.subarray(t,r))};var ba=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ae=function(e,t,r){var n=new Error(t||ba[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ae),!r)throw n;return n},ka=function(e,t,r,n){var i=e.length,s=n?n.length:0,a=i*8,o=!r,c=t.i,l=o||c!=2,f=t.f||0,h=t.p||0,u=t.b||0,d=t.l,g=t.d,k=t.m,y=t.n;if(!i||f&&!d)return o?new xe(0):r.subarray(0,t.b||0);o&&(r=new xe(i*3));var p=function(G){var N=r.length;if(G>N){var te=new xe(Math.max(N*2,G));te.set(r),r=te}};do{if(!d){f=je(e,h,1);var w=je(e,h+1,3);if(h+=3,w)if(w==1)d=xa,g=wa,k=9,y=5;else if(w==2){var L=je(e,h,31)+257,x=je(e,h+10,15)+4,S=L+je(e,h+5,31)+1;h+=14;for(var I=new xe(S),A=new xe(19),C=0;C<x;++C)A[Br[C]]=je(e,h+C*3,7);h+=x*3;for(var T=Lr(A),F=(1<<T)-1,R=We(A,T,1),C=0;C<S;){var M=R[je(e,h,F)];h+=M&15;var v=M>>4;if(v<16)I[C++]=v;else{var D=0,B=0;for(v==16?(B=3+je(e,h,3),h+=2,D=I[C-1]):v==17?(B=3+je(e,h,7),h+=3):v==18&&(B=11+je(e,h,127),h+=7);B--;)I[C++]=D}}var P=I.subarray(0,L),z=I.subarray(L);k=Lr(P),y=Lr(z),d=We(P,k,1),g=We(z,y,1)}else Ae(1);else{var v=$r(h)+4,E=e[v-4]|e[v-3]<<8,m=v+E;if(m>i){c&&Ae(0);break}l&&p(u+E),r.set(e.subarray(v,Math.min(m,v+r.length-u)),u),t.b=u+=E,t.p=h=m*8,t.f=f;continue}if(h>a){c&&Ae(0);break}}l&&p(u+131072);for(var K=(1<<k)-1,$=(1<<y)-1,H=h;;H=h){var D=d[Pr(e,h)&K],j=D>>4;if(h+=D&15,h>a){c&&Ae(0);break}if(D||Ae(2),j<256)r[u++]=j;else if(j==256){H=h,d=null;break}else{var b=j-254;if(j>264){var C=j-257,O=ir[C];b=je(e,h,(1<<O)-1)+Vn[C],h+=O}var V=g[Pr(e,h)&$],ee=V>>4;V||Ae(3),h+=V&15;var z=ma[ee];if(ee>3){var O=sr[ee];z+=Pr(e,h)&(1<<O)-1,h+=O}if(h>a){c&&Ae(0);break}l&&p(u+131072);var Y=u+b;if(u<z){var Z=s-z,X=Math.min(z,Y);for(Z+u<0&&Ae(3);u<X;++u)r[u]=n[Z+u]}for(;u<Y;++u)r[u]=r[u-z]}}t.l=d,t.p=H,t.b=u,t.f=f,d&&(f=1,t.m=k,t.d=g,t.n=y)}while(!f&&(l||u<r.length));return u!=r.length&&o?wt(r,0,u):r.subarray(0,u)},Ze=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},Ft=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},Dr=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var a=i&&r[0].s,o=new xe(a+1);return o[a]=1,{t:o,l:1}}r.sort(function(L,x){return L.f-x.f}),r.push({s:-1,f:25001});var c=r[0],l=r[1],f=0,h=1,u=2;for(r[0]={s:-1,f:c.f+l.f,l:c,r:l};h!=i-1;)c=r[r[f].f<r[u].f?f++:u++],l=r[f!=h&&r[f].f<r[u].f?f++:u++],r[h++]={s:-1,f:c.f+l.f,l:c,r:l};for(var d=s[0].s,n=1;n<i;++n)s[n].s>d&&(d=s[n].s);var g=new Ue(d+1),k=Nr(r[h-1],g,0);if(k>t){var n=0,y=0,p=k-t,w=1<<p;for(s.sort(function(x,S){return g[S.s]-g[x.s]||x.f-S.f});n<i;++n){var v=s[n].s;if(g[v]>t)y+=w-(1<<k-g[v]),g[v]=t;else break}for(y>>=p;y>0;){var E=s[n].s;g[E]<t?y-=1<<t-g[E]++-1:++n}for(;n>=0&&y;--n){var m=s[n].s;g[m]==t&&(--g[m],++y)}k=t}return{t:new xe(g),l:k}},Nr=function(e,t,r){return e.s==-1?Math.max(Nr(e.l,t,r+1),Nr(e.r,t,r+1)):t[e.s]=r},Hn=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new Ue(++t),n=0,i=e[0],s=1,a=function(c){r[n++]=c},o=1;o<=t;++o)if(e[o]==i&&o!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(i),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(i);s=1,i=e[o]}return{c:r.subarray(0,n),n:t}},Bt=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},Jn=function(e,t,r){var n=r.length,i=$r(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},Yn=function(e,t,r,n,i,s,a,o,c,l,f){Ze(t,f++,r),++i[256];for(var h=Dr(i,15),u=h.t,d=h.l,g=Dr(s,15),k=g.t,y=g.l,p=Hn(u),w=p.c,v=p.n,E=Hn(k),m=E.c,L=E.n,x=new Ue(19),S=0;S<w.length;++S)++x[w[S]&31];for(var S=0;S<m.length;++S)++x[m[S]&31];for(var I=Dr(x,7),A=I.t,C=I.l,T=19;T>4&&!A[Br[T-1]];--T);var F=l+5<<3,R=Bt(i,rt)+Bt(s,Rt)+a,M=Bt(i,u)+Bt(s,k)+a+14+3*T+Bt(x,A)+2*x[16]+3*x[17]+7*x[18];if(c>=0&&F<=R&&F<=M)return Jn(t,f,e.subarray(c,c+l));var D,B,P,z;if(Ze(t,f,1+(M<R)),f+=2,M<R){D=We(u,d,0),B=u,P=We(k,y,0),z=k;var K=We(A,C,0);Ze(t,f,v-257),Ze(t,f+5,L-1),Ze(t,f+10,T-4),f+=14;for(var S=0;S<T;++S)Ze(t,f+3*S,A[Br[S]]);f+=3*T;for(var $=[w,m],H=0;H<2;++H)for(var j=$[H],S=0;S<j.length;++S){var b=j[S]&31;Ze(t,f,K[b]),f+=A[b],b>15&&(Ze(t,f,j[S]>>5&127),f+=j[S]>>12)}}else D=ya,B=rt,P=va,z=Rt;for(var S=0;S<o;++S){var O=n[S];if(O>255){var b=O>>18&31;Ft(t,f,D[b+257]),f+=B[b+257],b>7&&(Ze(t,f,O>>23&31),f+=ir[b]);var V=O&31;Ft(t,f,P[V]),f+=z[V],V>3&&(Ft(t,f,O>>5&8191),f+=sr[V])}else Ft(t,f,D[O]),f+=B[O]}return Ft(t,f,D[256]),f+B[256]},Ea=new zr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ot=new xe(0),Sa=function(e,t,r,n,i,s){var a=s.z==null?e.length:s.z,o=new xe(n+a+5*(1+Math.ceil(a/7e3))+i),c=o.subarray(n,o.length-i),l=s.l,f=(s.r||0)&7,h=s.w||0;if(t){f&&(c[0]=s.r>>3);for(var u=Ea[t-1],d=u>>13,g=u&8191,k=(1<<r)-1,y=s.p||new Ue(32768),p=s.h||new Ue(k+1),w=Math.ceil(r/3),v=2*w,E=function(Q){return(e[Q]^e[Q+1]<<w^e[Q+2]<<v)&k},m=new zr(25e3),L=new Ue(288),x=new Ue(32),S=0,I=0,A=s.i||0,C=0,T=h;A+2<a;++A){var F=E(A),R=A&32767,M=p[F];if(y[R]=M,p[F]=R,h<=A){var D=a-A;if((S>7e3||C>24576)&&(D>423||!l)){f=Yn(e,c,0,m,L,x,I,C,T,A-T,f),C=S=I=0,T=A;for(var B=0;B<286;++B)L[B]=0;for(var B=0;B<30;++B)x[B]=0}var P=2,z=0,K=g,$=R-M&32767;if(D>2&&F==E(A-$))for(var H=Math.min(d,D)-1,j=Math.min(32767,A),b=Math.min(258,D);$<=j&&--K&&R!=M;){if(e[A+P]==e[A+P-$]){for(var O=0;O<b&&e[A+O]==e[A+O-$];++O);if(O>P){if(P=O,z=$,O>H)break;for(var V=Math.min($,O-2),ee=0,B=0;B<V;++B){var Y=A-$+B&32767,Z=y[Y],X=Y-Z&32767;X>ee&&(ee=X,M=Y)}}}R=M,M=y[R],$+=R-M&32767}if(z){m[C++]=268435456|Or[P]<<18|jn[z];var G=Or[P]&31,N=jn[z]&31;I+=ir[G]+sr[N],++L[257+G],++x[N],h=A+P,++S}else m[C++]=e[A],++L[e[A]]}}for(A=Math.max(A,h);A<a;++A)m[C++]=e[A],++L[e[A]];f=Yn(e,c,l,m,L,x,I,C,T,A-T,f),l||(s.r=f&7|c[f/8|0]<<3,f-=7,s.h=p,s.p=y,s.i=A)}else{for(var te=Math.max(a,h+l),A=h;A<te;A+=65535){var q=A+65535;q>=a&&(c[f/8|0]=l,q=a),f=Jn(c,f+1,e.subarray(A,q))}s.i=a}return wt(o,0,n+$r(f)+i)},_a=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),Aa=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=_a[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Ca=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),a=new xe(s.length+e.length);a.set(s),a.set(e,s.length),e=a,i.w=s.length}return Sa(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},jr=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var xt=function(e,t){return e[t]|e[t+1]<<8},ct=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Fr=function(e,t){return ct(e,t)+ct(e,t+4)*4294967296},Ce=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},tt=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function Ia(e,t){return Ca(e,t||{},0,0)}var Ta=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new xe(32768),this.p=new xe(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Ae(5),this.d&&Ae(4),!this.p.length)this.p=t;else if(t.length){var r=new xe(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=ka(this.p,this.s,this.o);if(this.ondata(wt(n,r,this.s.b),this.d),this.o=new xe(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new xe(524288)),this.o.set(i),this.s.b=32768}this.p=wt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var Zn=function(e,t,r,n){for(var i in e){var s=e[i],a=t+i,o=n;Array.isArray(s)&&(o=jr(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[a]=[s,o]:(r[a+="/"]=[new xe(0),o],Zn(s,a,r,n))}},qn=typeof TextEncoder<"u"&&new TextEncoder,Ur=typeof TextDecoder<"u"&&new TextDecoder,Ma=0;try{Ur.decode(Ot,{stream:!0}),Ma=1}catch{}var La=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:wt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function rr(e,t){if(t){for(var r=new xe(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(qn)return qn.encode(e);for(var i=e.length,s=new xe(e.length+(e.length>>1)),a=0,o=function(f){s[a++]=f},n=0;n<i;++n){if(a+5>s.length){var c=new xe(a+8+(i-n<<1));c.set(s),s=c}var l=e.charCodeAt(n);l<128||t?o(l):l<2048?(o(192|l>>6),o(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++n)&1023,o(240|l>>18),o(128|l>>12&63),o(128|l>>6&63),o(128|l&63)):(o(224|l>>12),o(128|l>>6&63),o(128|l&63))}return wt(s,0,a)}function nr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(Ur)return Ur.decode(e);var i=La(e),s=i.s,r=i.r;return r.length&&Ae(8),s}}var Pa=function(e,t,r){return t?nr(e):r?r(e):nr(e,!0)},Da=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var Fa=function(e,t,r,n,i,s){var a=n==4294967295,o=i==4294967295,c=s==4294967295,l=t+r,f=a+o+c;if(f){for(;t+4<l;t+=4+xt(e,t+2))if(xt(e,t)==1)return[a?Fr(e,t+4+8*o):n,o?Fr(e,t+4):i,c?Fr(e,t+4+8*(o+a)):s,1]}return[n,i,s,0]},Qn=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Ae(9),t},Gr=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},Wn=function(e,t,r,n,i,s,a,o){var c=n.length,l=o&&o.length,f=r.extra,h=r.size;f&&f[1]&&Ae(9),Ce(e,t,a>=0?33639248:67324752),t+=4,a>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var u=new Date(r.mtime==null?Date.now():r.mtime),d=u.getFullYear()-1980;if((d<0||d>119)&&Ae(10),Ce(e,t,d<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),t+=4,s>=0){var g=Gr(h,s,a);if(g){var k=new xe(g-4);f=jr(f||{},{1:k}),tt(k,0,h),tt(k,8,s),a>=0&&(tt(k,16,a),a=4294967295),h=s=4294967295}Ce(e,t,r.crc),Ce(e,t+4,s),Ce(e,t+8,h)}Ce(e,t+12,c),Ce(e,t+14,Qn(f)),t+=16,a>=0&&(Ce(e,t,l),Ce(e,t+6,r.attrs),Ce(e,t+10,a),t+=14),e.set(n,t),t+=c;for(var y in f){var p=f[y],w=p.length;Ce(e,t,+y),Ce(e,t+2,w),e.set(p,t+4),t+=4+w}return l&&(e.set(o,t),t+=l),t},Ba=function(e,t){return e>65535||t>4294967295?98:22},Oa=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Ce(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,tt(e,t+24,n),tt(e,t+32,n),tt(e,t+40,i),tt(e,t+48,s),Ce(e,t+56,117853008),tt(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Ce(e,t,101010256),Ce(e,t+8,n),Ce(e,t+10,n),Ce(e,t+12,i),Ce(e,t+16,s)};function ei(e,t){t||(t={});var r=Object.create(null),n=[];Zn(e,"",r,t);var i=0,s=0;for(var a in r){var o=r[a],c=o[0],l=o[1],f=l.level==0?0:8,h=rr(a),u=h.length,d=l.comment,g=d&&rr(d),k=g?g.length:0,y=Qn(l.extra);u>65535&&Ae(11),k>65535&&Ae(15);var p=f?Ia(c,l):c,w=p.length,v=Aa();v.p(c),n.push(jr(l,{size:c.length,crc:v.d(),c:p,f:h,m:g,u:u!=a.length||g&&d.length!=k,o:i,compression:f}));var E=30+u+y+Gr(c.length,w,-1)+w;s+=E+46+u+y+Gr(c.length,w,i)+k,i+=E}for(var m=new xe(s+Ba(n.length,i)),L=i,x=s-i,S=0;S<n.length;++S){var h=n[S];m.set(h.c,Wn(m,h.o,h,h.f,h.u,h.c.length,-1)),i=Wn(m,i,h,h.f,h.u,h.c.length,h.o,h.m)}return Oa(m,i,0,n.length,x,L),m}var Hr=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var ti=(function(){function e(){var t=this;this.i=new Ta(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var ri=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:Hr},this.c=0,this.p=Ot}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Ae(5),this.p||Ae(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var a=0,o=0,c=void 0,l=void 0;this.p.length?t.length?(l=new xe(this.p.length+t.length),l.set(this.p),l.set(t,this.p.length)):l=this.p:l=t;for(var f=l.length,h=this.c,u=h&&this.d,d=function(){var p=ct(l,o);if(p==67324752){a=1,c=o,g.d=null,g.c=0;var w=xt(l,o+6),v=xt(l,o+8),E=w&2048,m=w&8,L=xt(l,o+26),x=xt(l,o+28);if(f>o+30+L+x){var S=[];g.k[1]=g.k[0],g.k[0]=S,a=2;var I=Da(ct(l,o+10)),A=ct(l,o+18),C=ct(l,o+22),T=Pa(l.subarray(o+30,o+=30+L),E,g.filenameDecoder),F=Fa(l,o,x,A,C,0),R=F[0],M=F[1],D=F[3];m&&(R=-1-D),o+=x,g.c=R;var B,P={name:T,compression:v,mtime:I,start:function(){if(P.ondata||Ae(5),!R)P.ondata(null,Ot,!0);else{var z=n.o[v];z||P.ondata(Ae(14,"unknown compression type "+v,1),null,null),B=R<0?new z(T):new z(T,R,M),B.ondata=function(j,b,O){P.ondata(j,b,O)};for(var K=0,$=S;K<$.length;K++){var H=$[K];B.push(H,!1)}n.k[0]==S&&n.c?n.d=B:B.push(Ot,!0)}},terminate:function(){B&&B.terminate&&B.terminate()}};R>=0&&(P.size=R,P.originalSize=M),g.onfile(P)}return"break"}else if(h){if(p==134695760)return c=o+=12+(h==-2&&8),a=3,g.c=0,"break";if(p==33639248)return c=o,a=3,g.c=0,"break"}},g=this;o<f-4;++o){var k=d();if(k==="break")break}if(this.p=Ot,h<0){var y=a?l.subarray(0,c-12-(h==-2&&8)-(ct(l,c-16)==134695760&&4)):l.subarray(0,o);u?u.push(y,!!a):this.k[+(a==2)].push(y)}if(t=l.subarray(o),a<2){this.p=t;break}}r&&(this.c&&Ae(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var ur=Sr(Ji(),1),hs=Sr(is(),1),us=Sr(as(),1);function or(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function lr(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let a=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(a))return null;n[s]=a>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),a=parseInt(s.slice(0,2),16),o=parseInt(s.slice(2,4),16),c=parseInt(s.slice(4,6),16);!Number.isNaN(a)&&!Number.isNaN(o)&&!Number.isNaN(c)&&(i=[a,o,c])}return{words:n,rgb:i}}function hn(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return or(r[0]^n[0])+or(r[1]^n[1])+or(r[2]^n[2])+or(r[3]^n[3])}function un(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,a=new Uint8Array(t*r*3);for(let o=0;o<r;o++){let c=Math.floor(o*i/r),l=Math.max(c+1,Math.floor((o+1)*i/r)),f=Math.max(1,Math.floor((l-c)/8));for(let h=0;h<t;h++){let u=Math.floor(h*n/t),d=Math.max(u+1,Math.floor((h+1)*n/t)),g=Math.max(1,Math.floor((d-u)/8)),k=0,y=0,p=0,w=0;for(let m=c;m<l;m+=f){let L=m*n;for(let x=u;x<d;x+=g){let S=L+x<<2,I=s[S+3];if(I===255)k+=s[S],y+=s[S+1],p+=s[S+2];else if(I===0)k+=255,y+=255,p+=255;else{let A=I/255,C=255*(1-A);k+=s[S]*A+C,y+=s[S+1]*A+C,p+=s[S+2]*A+C}w++}}let v=(o*t+h)*3,E=w>0?1/w:1;a[v]=Math.round(k*E),a[v+1]=Math.round(y*E),a[v+2]=Math.round(p*E)}}return a}function dn(e){return un(e,16,16)}function ls(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function fn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function fr(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),a=new Uint16Array(16);for(let o=-r;o<=r;o++)for(let c=-r;c<=r;c++){i.fill(0),s.fill(0),a.fill(0);let l=0,f=0,h=0,u=0,d=0,g=0,k=0,y=0,p=0,w=0,v=Math.max(0,-o),E=Math.min(16,16-o),m=Math.max(0,-c),L=Math.min(16,16-c);for(let R=v;R<E;R++){let M=R+o,D=R>>2;for(let B=m;B<L;B++){let P=B+c,z=(R*16+B)*3,K=(M*16+P)*3,$=e[z],H=e[z+1],j=e[z+2],b=t[K],O=t[K+1],V=t[K+2];h+=$,u+=H,d+=j,g+=b,k+=O,y+=V;let ee=Math.abs($-b),Y=Math.abs(H-O),Z=Math.abs(j-V),X=(ee+Y+Z)/3,G=$-H,N=b-O,te=j-($+H>>1),q=V-(b+O>>1),Q=(Math.abs(G-N)+Math.abs(te-q))*.5;l+=X,f+=Q,ee+Y+Z>96&&p++;let Ee=D<<2|B>>2;i[Ee]+=X,s[Ee]+=Q,a[Ee]++,w++}}let x=l/w,S=f/w,I=Math.max(Math.abs(h-g),Math.abs(u-k),Math.abs(d-y))/w,A=p/w,C=0,T=0;for(let R=0;R<16;R++){if(a[R]<6)continue;let M=i[R]/a[R],D=s[R]/a[R];M>C&&(C=M),D>T&&(T=D)}let F=x+C*.45+S*.5+(c===0&&o===0?0:.25);(!n||F<n.score)&&(n={score:F,dx:c,dy:o,globalRgbMad:x,chromaMad:S,maxChannelMeanDiff:I,peakBlockMad:C,peakBlockChroma:T,outlierRatio:A})}return n}var hr={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function os(e,t,r=hr){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let f=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(f>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:f}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let f=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(f>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:f}}let n=e._parsedDHash||lr(e.dhash),i=t._parsedDHash||lr(t.dhash),s=hn(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let a=e._grids||(e.grids||[]).map(fn).filter(Boolean),o=t._grids||(t.grids||[]).map(fn).filter(Boolean);if(a.length===0||o.length===0){if(n?.rgb&&i?.rgb){let f=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(f>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:f}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&a.length!==o.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let c=Math.min(a.length,o.length),l=null;for(let f=0;f<c;f++){let h=fr(a[f],o[f]);if((!l||h.score>l.score)&&(l=h),h.chromaMad>r.maxChromaMad||h.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:f,dhashDist:s,metrics:h};if(h.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:f,dhashDist:s,metrics:h};if(h.peakBlockMad>r.maxPeakBlockMad||h.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:f,dhashDist:s,metrics:h};if(h.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:f,dhashDist:s,metrics:h}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:l}}var cr=class{constructor(t=[],r=hr){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!t._parsedDHash&&t.dhash&&(t._parsedDHash=lr(t.dhash)),!t._grids&&Array.isArray(t.grids)&&(t._grids=t.grids.map(r=>r instanceof Uint8Array?r:fn(r)).filter(Boolean)),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&(t._getBuffer=n),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),a=this.thresholds.maxDHashDist,o=!!s.animated,c=s.aspect||0;for(let l=0;l<this.entries.length;l++){let f=this.entries[l];if(!!f.animated!==o||c>0&&f.aspect>0&&Math.abs(c-f.aspect)/Math.max(c,f.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&f._parsedDHash&&hn(s._parsedDHash,f._parsedDHash)>a)continue;let h=os(s,f,this.thresholds);if((h.duplicate||h.reason==="gif_keyframe_count_mismatch")&&o&&n&&(!s.fullKeyframes||!f.fullKeyframes)){if(!s.fullKeyframes&&i){let u=n(i());u&&Object.assign(s,u,{_grids:null,_parsedDHash:s._parsedDHash}),this._prepare(s)}if(!f.fullKeyframes&&f._getBuffer){let u=n(f._getBuffer());u&&Object.assign(f,u,{_grids:null,_parsedDHash:f._parsedDHash}),this._prepare(f)}h=os(s,f,this.thresholds)}if(h.duplicate)return h}return{duplicate:!1,reason:"unique"}}};var pr=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,Ko={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function Vo(e){let t=0,r=0,n=!1;if(e.length<30)return{width:t,height:r,animated:n};let i=e.toString("ascii",12,16);if(i==="VP8X"&&e.length>=30)n=!!(e[20]&2),t=1+(e[24]|e[25]<<8|e[26]<<16),r=1+(e[27]|e[28]<<8|e[29]<<16);else if(i==="VP8 "&&e.length>=30)t=e.readUInt16LE(26)&16383,r=e.readUInt16LE(28)&16383;else if(i==="VP8L"&&e.length>=25){let s=e.readUInt32LE(21);t=(s&16383)+1,r=(s>>14&16383)+1}return{width:t,height:r,animated:n}}function Xo(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let a=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let o=0;o<8;o++){let c=a+Math.min(t-1,Math.floor((o+.5)*t/8))<<2;n[i++]=e[c],n[i++]=e[c+1],n[i++]=e[c+2]}}return n}function pn(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function cs(e,t,r,n,i,s,a,o,c,l,f){let h=e.frameInfo(t);h.disposal===3&&a.set(i);let{x:u,y:d,width:g,height:k}=h,y=Math.min(r,u+g),p=Math.min(n,d+k);if(g===r&&k===n)c.fill(0);else for(let w=d;w<p;w++)c.fill(0,w*r+u,w*r+y);e.decodeAndBlitFrameRGBA(t,o);for(let w=d;w<p;w++){let v=w*r;for(let E=u;E<y;E++){let m=v+E;o[(m<<2)+3]>0&&(s[m]=c[m])}}if(f(h),h.disposal===2){let w=h.transparent_index===null||h.transparent_index<0?l:0;for(let v=d;v<p;v++)s.fill(w,v*r+u,v*r+y)}else h.disposal===3&&i.set(a)}function Jo(e){if(!pr||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}function Zo(e,t=3,{densePeaks:r=!1}={}){let n=new us.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),{width:i,height:s}=n;if(i<=0||s<=0||i*s>16e6)throw new Error("GIF dimensions exceed safety limit");let a=Jo(e),o=n.numFrames(),c=0;for(let x=0;x<o;x++){let S=n.frameInfo(x)?.delay||0;c+=(S>0?S:6)*10}let l=i*s>5e5?6:12,f;if(t<=1||o<=1)f=[0];else if(o<=(r?i*s>5e5?6:16:t))f=Array.from({length:o},(x,S)=>S);else{let x=r?Math.min(o,l):Math.min(o,t>=3?6:t),S=new Set([0]);for(let I=1;I<x;I++)S.add(r?Math.min(o-1,Math.round(I*(o-1)/x)):Math.floor(I*o/x));f=Array.from(S).sort((I,A)=>I-A)}let h=r&&o>1?o-1:Math.max(...f),u=new Uint8Array(i*s*4),d=new Uint32Array(u.buffer),g=new Uint8Array(i*s*4),k=new Uint8Array(i*s*4),y=new Uint32Array(k.buffer),p=new Set(f),w=[],v=r&&o>1,E=v?new Array(o):null,m=v?new Float64Array(o):null,L=v?new Float64Array(o):null;for(let x=0;x<=h;x++)cs(n,x,i,s,u,d,g,k,y,a,S=>{if(v){let I=Xo(u,i,s);E[x]=I;let A=S.delay||0;m[x]=(A>0?A:6)*10,L[x]=x>0?pn(I,E[x-1]):0}p.has(x)&&w.push({width:i,height:s,frameIdx:x,stepMad:v?L[x]:0,dwellRatio:1,data:new Uint8Array(u)})});if(v&&E.length>1){let x=Math.max(1,Math.floor(o/48)),S=[];for(let T=0;T<o;T+=x)S.push(T);let I=c/o||60,A=new Float64Array(o),C=new Array(o);for(let T=0;T<o;T++){let F=0,R=E[T];for(let P=0;P<S.length;P++){let z=S[P];pn(R,E[z])<5&&(F+=m[z]*x)}let M=Math.max(1,F/I);A[T]=M;let D=T>0?pn(R,E[0]):0,B=1/(1+Math.max(0,L[T]-2.2)*.14);C[T]={idx:T,diff0:D,stepMad:L[T],dwellRatio:M,score:D*B*Math.min(2.6,Math.sqrt(M))}}for(let T of w)typeof T.frameIdx=="number"&&T.frameIdx>=0&&T.frameIdx<o&&(T.dwellRatio=A[T.frameIdx]);if(o>16){let T=Math.max(2,Math.floor(o/10)),F=[],R=C.slice(1).filter(M=>M&&M.diff0>=3.5).sort((M,D)=>D.score-M.score);for(let M of R){if(F.length>=4)break;p.has(M.idx)||F.some(D=>Math.abs(D.idx-M.idx)<T)||F.push(M)}if(F.length>0){let M=new Map(F.map(B=>[B.idx,B])),D=Math.max(...M.keys());d.fill(0),g.fill(0);for(let B=0;B<=D;B++)cs(n,B,i,s,u,d,g,k,y,a,()=>{let P=M.get(B);P&&w.push({width:i,height:s,frameIdx:B,stepMad:P.stepMad||0,dwellRatio:P.dwellRatio||1,data:new Uint8Array(u)})});w.sort((B,P)=>(B.frameIdx??0)-(P.frameIdx??0))}}}return{width:i,height:s,animated:o>1,frameCount:o,durationMs:c,samples:w}}function ds(e,{maxGifSamples:t=3,densePeaks:r=!1}={}){let n=Xe(e);if(!n)throw new Error("Unsupported image format");if(n==="png"){let i=ur.PNG.sync.read(e);return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="jpg"){let i=hs.default.decode(e,{useTArray:!0,formatAsRGBA:!0});return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="gif")return{ext:n,...Zo(e,t,{densePeaks:r})};if(n==="webp")return{ext:n,...Vo(e),samples:[]};throw new Error(`Unknown image format: ${n}`)}function Qo(e){let t=un(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let h=0;h<81;h++){let u=t[h*3],d=t[h*3+1],g=t[h*3+2];n+=u,i+=d,s+=g,r[h]=.299*u+.587*d+.114*g}let a=0,o=0,c=0,l=0;for(let h=0;h<8;h++)for(let u=0;u<8;u++){let d=h*8+u,g=r[h*9+u]>r[h*9+u+1]?1:0,k=r[h*9+u]>r[(h+1)*9+u]?1:0;d<32?(a=(a<<1|g)>>>0,c=(c<<1|k)>>>0):(o=(o<<1|g)>>>0,l=(l<<1|k)>>>0)}let f=[n/81,i/81,s/81].map(h=>Math.max(0,Math.min(255,Math.round(h))).toString(16).padStart(2,"0")).join("");return a.toString(16).padStart(8,"0")+o.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+":"+f}function gr(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=Xe(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=ds(e,{maxGifSamples:i}),a=s.samples.length>0?Qo(s.samples[0]):null,o=null;if(t&&s.samples.length>0){let c=[];for(let l of s.samples){let f=dn(l);f&&c.push(ls(f))}o={dhash:a,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:c}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:a,fingerprint:o}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Re(e,t,r,n,i,s,a,o,c,l=255){let f=Math.max(0,r),h=Math.max(0,n),u=Math.min(e.width,r+i),d=Math.min(e.height,n+s);if(!(f>=u||h>=d)){if(pr&&t){let g=(l<<24|c<<16|o<<8|a)>>>0;for(let k=h;k<d;k++){let y=k*e.width;t.fill(g,y+f,y+u)}return}for(let g=h;g<d;g++)for(let k=f;k<u;k++){let y=g*e.width+k<<2;e.data[y]=a,e.data[y+1]=o,e.data[y+2]=c,e.data[y+3]=l}}}function ps(e,t,r,n,i,s,a,o,c,l){Re(e,t,r,n,i,a,o,c,l),Re(e,t,r,n+s-a,i,a,o,c,l),Re(e,t,r,n,a,s,o,c,l),Re(e,t,r+i-a,n,a,s,o,c,l)}function dr(e,t,r,n,i,s,a,o,c){let l=n;for(let f of r){let h=Ko[f];if(!h){l+=4*s;continue}for(let u=0;u<h.length;u++){let d=h[u];for(let g=0;g<d.length;g++)d[g]==="1"&&Re(e,t,l+g*s,i+u*s,s,s,a,o,c)}l+=6*s}}function gs(e,t,r,n,i,s){if(!t||!t.width||!t.height)return;let a=t.width,o=t.height,c=t.data,l=e.data,f=e.width,h=Math.min(i/a,s/o),u=Math.max(1,Math.round(a*h)),d=Math.max(1,Math.round(o*h)),g=r+Math.floor((i-u)/2),k=n+Math.floor((s-d)/2),y=new Int32Array(u),p=new Int32Array(u),w=new Float32Array(u),v=a-1,E=o-1;for(let L=0;L<u;L++){let x=(L+.5)*a/u-.5,S=x<0?0:x>v?v:x|0,I=S<v?S+1:v;y[L]=S<<2,p[L]=I<<2,w[L]=x<0||x>v?0:x-S}let m=a<<2;for(let L=0;L<d;L++){let x=(L+.5)*o/d-.5,S=x<0?0:x>E?E:x|0,I=S<E?S+1:E,A=x<0||x>E?0:x-S,C=1-A,T=S*m,F=I*m,R=(k+L)*f+g<<2;for(let M=0;M<u;M++,R+=4){let D=w[M],B=1-D,P=B*C,z=D*C,K=B*A,$=D*A,H=y[M],j=p[M],b=T+H,O=T+j,V=F+H,ee=F+j,Y=c[b+3],Z=c[O+3],X=c[V+3],G=c[ee+3];if(Y===255&&Z===255&&X===255&&G===255){let N=c[b]*P+c[O]*z+c[V]*K+c[ee]*$,te=c[b+1]*P+c[O+1]*z+c[V+1]*K+c[ee+1]*$,q=c[b+2]*P+c[O+2]*z+c[V+2]*K+c[ee+2]*$;l[R]=N+.5|0,l[R+1]=te+.5|0,l[R+2]=q+.5|0,l[R+3]=255}else{let N=P*Y,te=z*Z,q=K*X,Q=$*G,Ee=N+te+q+Q;if(Ee>0){let Be=1-Ee/255,_=(c[b]*N+c[O]*te+c[V]*q+c[ee]*Q)/255,J=(c[b+1]*N+c[O+1]*te+c[V+1]*q+c[ee+1]*Q)/255,ne=(c[b+2]*N+c[O+2]*te+c[V+2]*q+c[ee+2]*Q)/255;l[R]=_+l[R]*Be+.5|0,l[R+1]=J+l[R+1]*Be+.5|0,l[R+2]=ne+l[R+2]*Be+.5|0}l[R+3]=255}}}}function ms(e,t,r,n,i,s,a=10){let o=Math.max(0,r),c=Math.max(0,n),l=Math.min(e.width,r+i),f=Math.min(e.height,n+s);if(pr&&t){for(let d=c;d<f;d++){let g=Math.floor((d-n)/a),k=d*e.width;for(let y=o;y<l;){let p=Math.floor((y-r)/a),w=Math.min(l,r+(p+1)*a);t.fill((g+p&1)===0?4294110956:4293058268,k+y,k+w),y=w}}return}for(let h=c;h<f;h++){let u=Math.floor((h-n)/a);for(let d=o;d<l;d++){let g=(u+Math.floor((d-r)/a)&1)===0?236:220,k=h*e.width+d<<2;e.data[k]=g,e.data[k+1]=g+2,e.data[k+2]=g+6,e.data[k+3]=255}}}function el(e,t=4){if(!e||e.length<=1)return{frames:e||[],hasMotion:!1};let r=e.map(l=>dn(l)),n=e.map(l=>{let f=Number(l.stepMad||0),h=Math.max(1,Number(l.dwellRatio||1));return 1/(1+Math.max(0,f-2.2)*.14)*Math.min(2.6,Math.sqrt(h))}),i=0,s=1,a=-1;for(let l=1;l<e.length;l++){let f=fr(r[0],r[l],{shiftRange:0}),h=f.globalRgbMad+f.peakBlockMad*.5;h>i&&(i=h);let u=h*n[l];u>a&&(a=u,s=l)}if(i<4.5)return{frames:[e[0]],hasMotion:!1};let o=[0,s],c=Math.min(t,e.length);for(;o.length<c;){let l=-1,f=-1,h=0;for(let u=1;u<e.length;u++){if(o.includes(u))continue;let d=1/0;for(let k of o){let y=fr(r[k],r[u],{shiftRange:0}),p=y.globalRgbMad+y.peakBlockMad*.4;p<d&&(d=p)}let g=d*n[u];g>f&&(f=g,h=d,l=u)}if(l===-1||h<3.6)break;o.push(l)}return o.sort((l,f)=>l-f),{frames:o.map(l=>e[l]),hasMotion:!0}}function fs(e,t,r,n,i,s,a,o,c){ms(e,t,i,s,a,o,c.tile),ps(e,t,i,s,a,o,1,148,163,184),gs(e,r,i+c.padX,s+c.padTop,a-c.padX*2,o-c.padTop-c.padX),Re(e,t,i+2,s+2,c.pillW,c.pillH,15,23,42,255),dr(e,t,`F${n+1}`,i+c.pillTextX,s+c.pillTextY,1,248,250,252),c.drawArrow&&dr(e,t,">",i+a+2,s+Math.floor((o-c.arrowOff)/2),2,244,63,94)}function ys(e,{cellSize:t=280,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let y of e)try{let p=ds(y.buffer,{maxGifSamples:4,densePeaks:!0});if(p.samples.length>0){let v=(p.height>0?p.width/p.height:1)>=.72?4:3,E=p.animated?el(p.samples,v):{frames:[p.samples[0]],hasMotion:!1};p.samples=E.frames,i.push({...y,decoded:p,displayFrames:E.frames,hasMotion:E.hasMotion})}else Xe(y.buffer)==="webp"&&s.push(y)}catch{Xe(y.buffer)==="webp"&&s.push(y)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let a=Math.min(r,i.length),o=Math.ceil(i.length/a),c=38,l=Math.max(240,t),f=Math.round(l*.86)+c,h=n+a*(l+n),u=n+o*(f+n),d=new ur.PNG({width:h,height:u}),g=pr&&d.data.byteOffset%4===0?new Uint32Array(d.data.buffer,d.data.byteOffset,d.data.byteLength>>2):null;return Re(d,g,0,0,h,u,241,245,249,255),i.forEach((y,p)=>{let w=p+1;y.cellNumber=w;let v=n+p%a*(l+n),E=n+Math.floor(p/a)*(f+n);Re(d,g,v,E,l,f,255,255,255,255),ps(d,g,v,E,l,f,2,203,213,225),Re(d,g,v+2,E+2,l-4,c-2,248,250,252,255),Re(d,g,v+2,E+c,l-4,1,226,232,240,255);let m=`#${w}`;Re(d,g,v+8,E+6,m.length*18+14,26,37,99,235,255),dr(d,g,m,v+15,E+9,3,255,255,255);let L=y.displayFrames||y.decoded.samples,x=!!(y.hasMotion&&L.length>1),S=v+10,I=E+c+8,A=l-20,C=f-c-16;if(x){let T=L.length>=4?"GIF 1>2>3>4":L.length===3?"GIF 1>2>3":"GIF 1>2",F=T.length*12+12;Re(d,g,v+l-F-8,E+7,F,24,219,39,119,255),dr(d,g,T,v+l-F-2,E+12,2,255,255,255),Re(d,g,S,I,A,C,30,41,59,255);for(let P=S+8;P<S+A-10;P+=18)Re(d,g,P,I+4,8,6,226,232,240,255),Re(d,g,P,I+C-10,8,6,226,232,240,255);let R=S+6,M=I+14,D=A-12,B=C-28;if(L.length===4){let P=Math.floor((D-12)/2),z=Math.floor((B-6)/2);L.forEach((K,$)=>{let H=$%2;fs(d,g,K,$,R+H*(P+12),M+Math.floor($/2)*(z+6),P,z,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,arrowOff:12,drawArrow:H===0})})}else{let P=Math.floor((D-14*(L.length-1))/L.length);L.forEach((z,K)=>{fs(d,g,z,K,R+K*(P+14),M,P,B,{tile:8,padX:2,padTop:18,pillW:26,pillH:15,pillTextX:5,pillTextY:6,arrowOff:14,drawArrow:K<L.length-1})})}}else ms(d,g,S,I,A,C,10),gs(d,L[0],S+4,I+4,A-8,C-8)}),{pngBuffer:ur.PNG.sync.write(d,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}var rl="agy-stickers/1",xs=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function vs(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function ws(e,{includePerceptual:t=!0,thresholds:r=hr}={}){let n=e.listAll(),i=t?e.readFingerprints():{},s=!1,a=new cr([],r);for(let o of n){if(!t){a.add(null,o.hash);continue}let c=i[o.hash];if(!c&&o.hash&&o.ext&&o.ext!=="webp")try{let l=gr(e.readMediaBytes(o),{includeFingerprint:!0,fullGifKeyframes:!1});l.fingerprint&&(c=l.fingerprint,i[o.hash]=c,s=!0)}catch{}!c&&o.dhash&&(c={dhash:o.dhash,aspect:o.height>0?Math.round(o.width/o.height*1e3):0,animated:!!o.animated,frameCount:1,fullKeyframes:!o.animated,grids:[]}),a.add(c,o.hash,o.animated?()=>e.readMediaBytes(o):null)}if(s)try{e.writeFingerprints(i)}catch{}return a}function bs(e,t,{dedupePerceptual:r=!0,...n}={}){let i=Xe(t);if(!i||t.length>lt)return{status:"unsupported"};let s=tr(t);if(e.hasExactHash(s))return{status:"exact_dup"};let a=gr(t,{includeFingerprint:!0,fullGifKeyframes:!1});return i!=="webp"&&(!a.width||!a.height)?{status:"unsupported"}:r&&a.fingerprint&&e.findDuplicate(a.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:c=>gr(c,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(a.fingerprint,s,a.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:a}})}function ks(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function Es(e,{outPath:t}={}){let r=e.listAll();if(r.length===0)throw new Error("Library is empty; add at least one sticker first");if(r.length>Dt)throw new Error(`A pack can contain at most ${Dt} stickers`);let n={},i=[],s=0;r.forEach((l,f)=>{let h=e.readMediaBytes(l);if(s+=h.length,s>yt-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(yt/1024/1024)} MiB)`);let u=`media/${f}.${l.ext}`;n[u]=new Uint8Array(h.buffer,h.byteOffset,h.byteLength),i.push({name:l.name,category:l.category,keywords:l.keywords,annotated:!!l.annotated,pendingTag:!!l.pendingTag,file:u})}),n["manifest.json"]=rr(JSON.stringify({format:rl,exportedAt:new Date().toISOString(),count:i.length,stickers:i},null,2));let a=Buffer.from(ei(n,{level:6})),o=tl.createHash("sha256").update(a).digest("hex").slice(0,12),c=t?Ve.resolve(t):Ve.join(e.exportsDir,`agy-stickers-${o}.zip`);return qe(c,a),{path:c,count:i.length,bytes:a.length}}function nl(e,{maxEntries:t=Dt+5,maxTotalBytes:r=yt*2,maxEntryBytes:n=lt}={}){let i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s={},a=0,o=0,c=0,l=new ri(h=>{let u=String(h.name||"");if(u.endsWith("/"))return;if(vs(u),++a>t)throw new Error(`Too many entries in pack (limit ${Dt})`);let d=u==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof h.originalSize=="number"&&h.originalSize>=0){if(h.originalSize>d)throw new Error(`${u} exceeds per-image size limit`);if(o+=h.originalSize,o>r)throw new Error("Uncompressed pack size exceeds safety limit")}let g=[],k=0;h.ondata=(y,p,w)=>{if(y)throw y;if(p&&p.byteLength>0){if(k+=p.byteLength,c+=p.byteLength,k>d)throw new Error(`${u} exceeds per-image size limit`);if(c>r)throw new Error("Uncompressed pack size exceeds safety limit");g.push(p)}w&&(s[u]=g.length===1?g[0]:new Uint8Array(Buffer.concat(g)))},h.start()});l.register(ti),l.register(Hr);let f=65536;for(let h=0;h<i.length;h+=f){let u=Math.min(i.length,h+f);l.push(i.subarray(h,u),u>=i.length)}return s}function Ss(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>yt)throw new Error(`Pack archive is too large (limit ${Math.round(yt/1024/1024)} MiB)`);let n=nl(t),i=h=>String(h||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=n["manifest.json"]?(JSON.parse(nr(n["manifest.json"]))?.stickers||[]).map(h=>({rel:vs(h.file),name:i(h.name),category:i(h.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(h.keywords),annotated:!!h.annotated,pendingTag:h.pendingTag!==void 0?!!h.pendingTag:!i(h.keywords)})):Object.keys(n).filter(h=>xs.has(Ve.extname(h).toLowerCase())).map(h=>({rel:h,name:`untagged_${Ve.parse(h).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0})),a=ws(e,{includePerceptual:r}),o=[],c={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},l=[];for(let h of s)try{let u=n[h.rel];if(!u)throw new Error(`Missing image file ${h.rel}`);let d=Buffer.from(u.buffer,u.byteOffset,u.byteLength);if(d.length>lt)throw new Error(`${h.rel} exceeds per-image size limit`);let g=bs(a,d,{dedupePerceptual:r,name:h.name||Ve.parse(h.rel).name,category:h.category,keywords:h.keywords,annotated:h.annotated,pendingTag:h.pendingTag});ks(g,c,o,!0)}catch(u){l.push(u.message)}let f=e.addStickersBatch(o);return c.skippedDuplicate+=f.duplicates.length,l.push(...f.errors),{added:f.added.length,skippedDuplicate:c.skippedDuplicate,skippedExact:c.skippedExact,skippedPerceptual:c.skippedPerceptual,pendingTag:c.pendingTag,total:s.length,errors:l}}function _s(e,t=!0,r=[]){for(let n of Ut.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Ve.join(e,n.name);if(n.isDirectory())t&&_s(i,!0,r);else if(n.isFile()){let s=Ve.extname(n.name).toLowerCase();(xs.has(s)||s==="")&&r.push(i)}}return r}function As(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Ve.resolve(t);if(!Ut.existsSync(s)||!Ut.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let a=_s(s,r),o=ws(e,{includePerceptual:n}),c=0,l={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},f=[],h=[];for(let d of a){if(f.length>=i)break;c++;try{let g=Ut.statSync(d);if(g.size===0||g.size>lt){l.skippedUnsupported++;continue}let k=Ut.readFileSync(d),y=Ve.parse(d).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),p=bs(o,k,{dedupePerceptual:n,name:y?y.slice(0,20):`untagged_${f.length+1}`});ks(p,l,f)}catch(g){h.push(`${Ve.basename(d)}: ${g.message}`)}}let u=e.addStickersBatch(f);return l.skippedDuplicate+=u.duplicates.length,h.push(...u.errors),{folder:s,scanned:c,added:u.added.length,skippedDuplicate:l.skippedDuplicate,skippedExact:l.skippedExact,skippedPerceptual:l.skippedPerceptual,skippedUnsupported:l.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:h.slice(0,20)}}var il="https://generativelanguage.googleapis.com/v1beta",sl="https://api.openai.com/v1",al=/gemini-(?:[3-9]|\d{2,})|thinking/i,ol=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,Cs=new Set;function ll(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&_r(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function Ts(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function st(e,t){let r=String(e||"");for(let n of Ts(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function gn(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function cl(e,t){let r=String(e||"");return r?Ts(t,4).some(n=>r.includes(n)):!1}function mr(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function Is(e,t,r){let n=new Set([gn(t)]);if(r.trim()){let i=gn(r);i&&n.add(i)}return n.has(e)}function Ms({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:a,batchSize:o=16,allowEmptyModel:c=!1}={}){let l=String(t||(r?"env":"auto")).trim().toLowerCase();if(!["auto","manual","env","none"].includes(l))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let f=null;if((l==="env"||l==="auto"&&r)&&(f=Gn(r),!f))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let h=String(e||f?.provider||"openai").trim().toLowerCase();if(h!=="gemini"&&h!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let u=h==="gemini",d=f?.defaultBaseUrl||(u?il:sl),g=f?process.env[f.baseUrlEnv]||"":(u?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",k=f?process.env[f.modelEnv]||"":(u?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",y=ll(i||g||d),p=new URL(y),w=p.origin.toLowerCase(),v=_r(p.hostname),E="";if(l==="none"){if(!v)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${p.host}.`)}else if(l==="manual"){if(E=String(n||"").trim(),!E&&!v)throw new Error(`Please paste a session API key for ${p.host}, or choose a detected environment variable.`)}else if(l==="env"||f){if(v)throw new Error(`Refusing to send environment variable ${f.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!Is(w,f.defaultBaseUrl,g))throw new Error(`Refusing to send ${f.envName} to unrecognized host "${p.host}". Match the endpoint to ${new URL(f.defaultBaseUrl).host}, set ${f.baseUrlEnv}, or paste a manual session key.`);if(E=String(process.env[f.envName]||"").trim(),!E)throw new Error(`Environment variable ${f.envName} is empty or not set.`)}else{let L=(u?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",x=!v&&Is(w,d,g);if(E=String(n||"").trim()||(x?String(L).trim():""),!E&&!v)throw new Error(`Missing API key for ${p.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${u?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let m=String(s||(l==="env"||!i&&l==="auto"?k:"")||"").trim();if(!m&&!c)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");return{provider:h,keySource:l,envKeyName:f?.envName||"",apiKey:E,baseUrl:y,model:m,lang:ze(a),batchSize:Math.max(1,Math.min(16,Number(o)||16))}}function fl(e,{lang:t="en",mode:r="sheet"}={}){let n=t==="zh",i=Un(t).join(n?"\u3001":", "),s=e.map((a,o)=>{let c=r==="sheet"?`#${a.cellNumber}`:`Image ${o+1}`,l=!!(a.decoded?.animated??a.animated),f=a.decoded?.frameCount||0,h=l?n?` [GIF${f?`\xB7${f}f`:""}\xB7F1\u2192F4\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${f?` ${f}f`:""}; F1->F4 one subject]`:"";return`${c} -> id="${a.id}"${h}`}).join(`
`);return n?[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2>3>4\u300D\u80F6\u7247\u683C\u5185 F1\u2192F4 \u662F\u540C\u4E00\u52A8\u56FE\u8FDE\u7EED\u5E27\uFF0C\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u8BFB\u51FA\u52A8\u4F5C\u4E0E\u60C5\u7EEA\u8F6C\u6298\u3002","2. \u4F18\u5148\u8BFB\u56FE\u5185\u5B57\uFF1B\u65E0\u5B57\u56FE\u7EC6\u5224\u5FAE\u8868\u60C5(\u6000\u7591vs\u59D4\u5C48\uFF0C\u618B\u7B11vs\u51B7\u7B11)\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${i}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD(\u5982 \u4E3A\u4EC0\u4E48 \u7EF7\u4E0D\u4F4F \u7A33\u4E86 \u7B11\u6B7B)\u3002",s,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4\uFF1A[{"id":"...","name":"...","category":"...","keywords":"..."}]'].join(`
`):[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2>3>4" filmstrips show F1->F4 of ONE animated subject\u2014never count multiples; read motion & punchline.',"2. Read caption text first; else read subtle eyes/mouth/gesture accurately.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${i}.`,"4. keywords: 6-10 space-separated lowercase words (subject + emotion/text + chat slang like why wtf lmao ok bruh).",s,'Return ONLY JSON array: [{"id":"...","name":"...","category":"...","keywords":"..."}]'].join(`
`)}function Ls(e){let t=String(e||"").trim(),r=t.match(/```(?:json)?\s*([\s\S]*?)```/i),n=r?r[1].trim():t,i=n.indexOf("["),s=n.lastIndexOf("]");if(i===-1||s===-1||s<=i)throw new Error("Model response did not contain a valid JSON array");let a;try{a=JSON.parse(n.slice(i,s+1))}catch{throw new Error("Model response contained malformed JSON")}if(!Array.isArray(a))throw new Error("Model response JSON root was not an array");return a}function yr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function Ps(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function hl(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${st(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${st(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function mn({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:a=fetch,signal:o}){let c;try{c=await a(e,{method:t,headers:r,redirect:"error",signal:o,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(l){throw o?.aborted||l?.name==="AbortError"?mr():new Error(`${i} request failed: ${st(l?.message||l,s)}`)}if(!c.ok){let l=typeof c.text=="function"?await c.text():"",f=new Error(`${i} HTTP ${c.status}: ${st(l,s)}`);throw f.status=c.status,f.rawBody=l,f}return hl(c,i,s)}async function ul({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:a}){let o=`${i}/models/${encodeURIComponent(t)}:generateContent`,c=[{text:r},...n.map(m=>({inline_data:{mime_type:m.mimeType,data:m.base64}}))],l={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},f=`${gn(i)}|${t.toLowerCase()}`,h=al.test(t)&&!Cs.has(f),u={temperature:.2,responseMimeType:"application/json",...h?{thinkingConfig:{thinkingLevel:"LOW"}}:{}},d,g=1;try{d=await mn({url:o,headers:l,body:{contents:[{parts:c}],generationConfig:u},label:"Gemini API",apiKey:e,fetchImpl:s,signal:a})}catch(m){if(h&&m?.status===400&&ol.test(m.rawBody||m.message||"")&&!a?.aborted)delete u.thinkingConfig,g=2,d=await mn({url:o,headers:l,body:{contents:[{parts:c}],generationConfig:u},label:"Gemini API",apiKey:e,fetchImpl:s,signal:a}),Cs.add(f);else throw m}let y=(d?.candidates?.[0]?.content?.parts||[]).filter(m=>!m?.thought).map(m=>m?.text||"").join(""),p=d?.usageMetadata||{},w=Number(p.promptTokenCount||0),v=Number(p.candidatesTokenCount||0)+Number(p.thoughtsTokenCount||0),E;try{E=Ls(y)}catch(m){throw new Error(`Gemini API output parse failed: ${st(m?.message||m,e)}`)}return{items:E,usage:{inputTokens:w,outputTokens:v,totalTokens:Number(p.totalTokenCount||w+v),apiCalls:g}}}async function dl({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:a}){let o=`${i}/chat/completions`,c={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},l=[{type:"text",text:r},...n.map(p=>({type:"image_url",image_url:{url:`data:${p.mimeType};base64,${p.base64}`}}))],f=await mn({url:o,headers:c,body:{model:t,temperature:.2,messages:[{role:"user",content:l}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:a}),h=f?.choices?.[0]?.message?.content,u=Array.isArray(h)?h.map(p=>typeof p=="string"?p:p?.text||"").join(""):String(h||""),d=f?.usage||{},g=Number(d.prompt_tokens||0),k=Number(d.completion_tokens||0),y;try{y=Ls(u)}catch(p){throw new Error(`OpenAI-compatible API output parse failed: ${st(p?.message||p,e)}`)}return{items:y,usage:{inputTokens:g,outputTokens:k,totalTokens:Number(d.total_tokens||g+k),apiCalls:1}}}function pl(e,t,r){let n=[],i=[],s=new Set;for(let a of Array.isArray(e)?e:[]){if(!a||typeof a!="object")continue;let o=String(a.id||"").trim();if(!o||!t.has(o)||s.has(o))continue;if([o,a.name,a.category,a.keywords].some(f=>cl(f,r))){i.push(`Sticker ${o}: rejected model output containing credential material`);continue}let c=String(a.name||"").trim(),l=String(a.keywords||"").trim();if(!c||!l){i.push(`Sticker ${o}: model omitted required name or keywords`);continue}s.add(o),n.push({id:o,name:c,category:String(a.category||"").trim(),keywords:l})}return{accepted:n,rejectedErrors:i}}async function gl(e,t={}){let r=Ms(t),n=t.fetchImpl||fetch,i=t.signal,s=e.listAll().filter(w=>w.pendingTag);if(s.length===0)return{done:!0,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],usage:yr()};let a=s.slice(0,r.batchSize),o={},c=a.map(w=>(o[w.id]=w.updatedAt||"",{id:w.id,name:w.name,ext:w.ext,animated:!!w.animated,buffer:e.readMediaBytes(w)})),{pngBuffer:l,sheetItems:f,directItems:h}=ys(c,{cellSize:280,cols:4}),u=yr(),d=[],g=0,k=r.provider==="gemini"?ul:dl,y=async(w,v,E)=>{let m=fl(w,{lang:r.lang,mode:E}),L=await k({apiKey:r.apiKey,model:r.model,prompt:m,images:v,baseUrl:r.baseUrl,fetchImpl:n,signal:i});if(Ps(u,L.usage),i?.aborted){if(E==="direct")return d.push("Tagging cancelled before writing WebP batch"),!1;throw mr()}let{accepted:x,rejectedErrors:S}=pl(L.items,new Set(w.map(I=>I.id)),r.apiKey);if(d.push(...S),x.length>0){let I=e.applyBatchTags(x,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:o});g+=I.updated,d.push(...I.errors)}return!0};if(l&&f.length>0){if(i?.aborted)throw mr();await y(f,[{mimeType:"image/png",base64:l.toString("base64")}],"sheet")}for(let w=0;w<h.length;w+=8){if(i?.aborted){if(g>0){d.push("Tagging cancelled before remaining WebP items completed");break}throw mr()}let v=h.slice(w,w+8),E=v.map(m=>({mimeType:Mr(m.ext||"webp"),base64:m.buffer.toString("base64")}));try{if(!await y(v,E,"direct"))break}catch(m){if(g>0||u.apiCalls>0){d.push(st(m?.message||m,r.apiKey));break}throw m}}let p=e.stats().pendingTag;return{done:p===0,pendingBefore:s.length,processed:a.length,updated:g,remainingPending:p,errors:d,usage:u}}async function Ds(e,t={}){let r=Ms(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(f=>f.pendingTag).length;if(i===0)return{totalPending:0,updated:0,remainingPending:0,errors:[],usage:yr()};let s=Math.ceil(i/r.batchSize),a=0,o=0,c=[],l=yr();for(let f=0;f<s+2;f++){let h=e.listAll().filter(d=>d.pendingTag).length;if(h===0)break;a++;let u=Math.min(r.batchSize,h);n({batch:a,totalBatches:s,count:u});try{let d=await gl(e,t);if(o+=d.updated,Ps(l,d.usage),c.push(...d.errors),d.updated===0){d.errors.length===0&&c.push(`Batch ${a}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(d.errors.length>0&&d.remainingPending>0&&d.updated<u)break}catch(d){c.push(`Batch ${a}: ${st(d?.message||d,r.apiKey)}`);break}}return{totalPending:i,updated:o,remainingPending:e.stats().pendingTag,errors:c,usage:l}}import vl from"node:crypto";import Fe from"node:fs";import wl from"node:os";import Qe from"node:path";import{execFileSync as Hs,spawn as bl}from"node:child_process";import ml from"node:crypto";function Bs(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let a=JSON.parse(e.subarray(16,16+i).toString("utf8")),o=e.subarray(s);return{tree:a,payload:o}}function Os(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function ht(e,t){let{tree:r,payload:n}=Bs(e),i=Os(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),a=s+Number(i.size);if(s<0||a>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,a))}function*Rs(e){for(let t of Object.values(e||{}))t&&t.files?yield*Rs(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function Fs(e){return ml.createHash("sha256").update(e).digest("hex")}function yl(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(Fs(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=Fs(t),r.blocks=n}function Ns(e,t){let{tree:r,payload:n}=Bs(e),i=new Map;for(let[d,g]of Object.entries(t||{})){let k=Os(r,d);if(!k)throw new Error(`Target entry not found in ASAR: ${d}`);let y=Number(k.offset),p=y+Number(k.size);n.subarray(y,p).equals(g)||i.set(k,{start:y,end:p,data:Buffer.from(g)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([d,g])=>({entry:d,...g})).sort((d,g)=>d.start-g.start),a=[],o=0;for(let d of s){if(d.start<o||d.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");a.push(n.subarray(o,d.start)),a.push(d.data),o=d.end}a.push(n.subarray(o));let c=Buffer.concat(a);for(let d of Rs(r.files)){let g=Number(d.offset),k=g+Number(d.size),y=0;for(let p of s)if(g>=p.end)y+=p.data.length-(p.end-p.start);else if(g<p.end&&k>p.start&&d!==p.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(d.offset=String(g+y),i.has(d)){let p=i.get(d).data;d.size=p.length,yl(d,p)}}let l=Buffer.from(JSON.stringify(r),"utf8"),f=l.length+3&-4,h=Buffer.alloc(16);h.writeUInt32LE(4,0),h.writeUInt32LE(f+8,4),h.writeUInt32LE(f+4,8),h.writeUInt32LE(l.length,12);let u=Buffer.alloc(f-l.length);return Buffer.concat([h,l,u,c])}import St from"node:fs";import yn from"node:os";import Le from"node:path";import{execFileSync as xl}from"node:child_process";var Gt=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,zt=`
/* AGY_STICKERS_MAIN_END_V1 */
`,$t=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,jt=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function xr(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Le.resolve(t);St.existsSync(n)&&St.statSync(n).isDirectory()?r.push(Le.join(n,"resources","app.asar"),Le.join(n,"Contents","Resources","app.asar"),Le.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Le.join(yn.homedir(),"AppData","Local");r.push(Le.join(n,"Programs","Antigravity","resources","app.asar"),Le.join(n,"Programs","antigravity","resources","app.asar"),Le.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Le.join(yn.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=xl("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Le.dirname(St.realpathSync(n));r.push(Le.join(i,"resources","app.asar"),Le.join(Le.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Le.join(yn.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Le.basename(n).toLowerCase()==="app.asar"&&St.existsSync(n)&&St.statSync(n).isFile())return St.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function vr(e){let t=ht(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=ht(e,n),s=Le.posix.join(Le.posix.dirname(n),"preload.js"),a;try{a=ht(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let o=i.toString("utf8"),c=a.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(o))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!c.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let l=o.includes(Gt.trim())&&o.includes(zt.trim()),f=c.includes($t.trim())&&c.includes(jt.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:l&&f,partial:l!==f}}function Us({dataDir:e}){let r=`;(() => {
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
        if (!frame || !sender) return false;
        if (sender.mainFrame && frame !== sender.mainFrame) return false;
        const url = String(frame.url || '');
        return /^https?:\\/\\/(?:127\\.0\\.0\\.1|localhost|\\[::1\\])(?::\\d+)?(?:\\/|$)/i.test(url);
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
})();`;return`${Gt}${r}${zt}`}var Gs=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","bye","wave","goodbye"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","sad","cry","panic","cooked","help","sweat"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","smirk","teasing","troll","cheeky"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]}];function zs(e,t,r,n=5){if(!Array.isArray(t)||t.length===0)return null;let i=String(e||"").replace(/\u200B/g,""),s=i.trim();if(!s)return null;let a=i.match(/:([^:\s\r\n]{1,18})$/);if(a){let y=a[1].toLowerCase(),p=[];for(let w=0;w<t.length;w++){let v=t[w],E=v._nameL??(v.name||"").toLowerCase(),m=v._kwL??(v.keywords||"").toLowerCase(),L=v._catL??(v.category||"").toLowerCase(),x=0;E===y?x+=160:E.startsWith(y)?x+=95:E.includes(y)&&(x+=65),m.includes(y)&&(x+=32),L.includes(y)&&(x+=20),x>0&&(x+=v._boost??(v.annotated?16:0)+(v.pinned?14:0)+Math.min(8,v.useCount||0),p.push({score:x,sticker:v}))}return p.sort((w,v)=>v.score-w.score),p.length===0?null:{mode:"colon",trigger:a[0],replaceLen:a[0].length,items:p.slice(0,n).map(w=>w.sticker)}}if(s.length<2||s.length>48||/[\r\n]/.test(s)||/```|https?:\/\/|[a-zA-Z]:\\|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(s)||/:[^:\r\n]{1,32}:\s*$/.test(s))return null;let o=s.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),c=(o[o.length-1]||s).slice(-10),l=c.toLowerCase(),f=new Set;l.length>=2&&f.add(l);let h=l.replace(/[?!？！]+/g,"");h.length>=2&&h.length<=6&&f.add(h);for(let y=0;y<=h.length-2;y++){let p=h.slice(y,y+2);/[\u4e00-\u9fa5]{2}/.test(p)&&f.add(p)}let u=!1;for(let y=0;y<r.length;y++){let p=r[y];if(p.match.test(c)||p.match.test(s.slice(-14))){u=!0;for(let w=0;w<p.expand.length;w++)f.add(p.expand[w].toLowerCase())}}let d=[],g=u?28:40,k=Array.from(f);for(let y=0;y<t.length;y++){let p=t[y],w=p._nameL??(p.name||"").toLowerCase(),v=p._kwL??(p.keywords||"").toLowerCase(),E=p._catL??(p.category||"").toLowerCase(),m=0;h.length>=2&&w.includes(h)&&(m+=65),h.length>=2&&v.includes(h)&&(m+=45);for(let L=0;L<k.length;L++){let x=k[L];x.length<2||(w.includes(x)&&(m+=26),v.includes(x)&&(m+=18),E.includes(x)&&(m+=10))}m>=g&&(m+=p._boost??(p.annotated?18:0)+(p.pinned?14:0)+Math.min(8,p.useCount||0),d.push({score:m,sticker:p}))}return d.sort((y,p)=>p.score-y.score),d.length===0?null:{mode:"phrase",trigger:c,replaceLen:s.length<=8?s.length:0,items:d.slice(0,n).map(y=>y.sticker)}}function $s(){let e=Gs.map(n=>`{ match: ${n.match.toString()}, expand: ${JSON.stringify(n.expand)} }`).join(`,
      `),t=JSON.stringify(Object.fromEntries(Qt.map(n=>[n.key,n.en]))),r=`;(() => {
  try {
    const { ipcRenderer } = require('electron');
    if (!ipcRenderer || globalThis.__agyStickersOverlayReady) return;
    globalThis.__agyStickersOverlayReady = true;

    const INLINE_RULES = [
      ${e}
    ];
    const CAT_EN = Object.assign(Object.create(null), ${t});
    const matchInlineSuggestionsCore = ${zs.toString()};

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
    const mediaCache = new Map();
    const inflight = new Map();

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

    const EDITOR_SEL = '[data-lexical-editor="true"][contenteditable="true"], [role="textbox"][contenteditable="true"]';
    const findComposerEditor = (override = null) =>
      override || document.querySelector(EDITOR_SEL) || document.querySelector('[contenteditable="true"]');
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
      const p = ipcRenderer
        .invoke('agy-stickers:media', { hash: s.hash, ext: s.ext })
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
          const map = await ipcRenderer.invoke('agy-stickers:media-batch', { items: missing.slice(i, i + 32) });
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
        for (const el of [document.querySelector('.agy-sheet'), document.body, document.documentElement].filter(Boolean)) {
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

    async function refreshList() {
      try {
        const [list, prefs] = await Promise.all([
          ipcRenderer.invoke('agy-stickers:list'),
          ipcRenderer.invoke('agy-stickers:prefs').catch(() => null),
        ]);
        if (prefs && typeof prefs.lang === 'string') {
          prefLang = prefs.lang === 'zh' || prefs.lang === 'en' ? prefs.lang : 'auto';
        }
        syncOverlayLocale();
        if (!Array.isArray(list)) return;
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
        tagStickerMediaCards(document);
        scanUserBubbles(document);
        if (isOpen) renderGrid();
        if (suggestResult) renderSuggestionDock();
      } catch {}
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
        '.agy-stk-bubble-img { display: inline-block; vertical-align: middle; max-width: 72px; max-height: 72px; border-radius: 8px; margin: 0 3px; object-fit: contain; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.15)); }',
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

      document.addEventListener('mousedown', (e) => {
        const path = e.composedPath ? e.composedPath() : [];
        if (isOpen && !path.includes(popEl) && !e.target.closest?.('.agy-stk-composer-btn')) closePopover();
        if (suggestResult && !path.includes(suggestEl) && !e.target.closest?.('[data-lexical-editor="true"]')) hideSuggestions();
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

    const processedBubbles = new WeakMap();

    function findComposerFooters(root = document) {
      const explicit = [];
      const sel = '.agy-composer-footer, [data-testid="composer-footer"]';
      if (root !== document && root.matches?.(sel)) explicit.push(root);
      if (root.querySelectorAll) explicit.push(...root.querySelectorAll(sel));
      if (explicit.length > 0 || root !== document) return explicit;
      const found = [];
      for (const ed of document.querySelectorAll('[data-lexical-editor="true"][contenteditable="true"]')) {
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
      if (root.querySelectorAll) cards.push(...root.querySelectorAll('[data-carousel-media-src]'));
      for (const el of cards) {
        const outer = el.closest('.group\\\\/media') || el.closest('[data-testid="media-card-frame"]') || el;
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

    const TOKEN_RE = /:([^:\\r\\n]{1,32}):/g;
    const BUBBLE_SEL = '[data-testid="user-message-content"], [class*="user-message-content"]';

    function scanUserBubbles(root = document) {
      if (byName.size === 0) return;
      const bubbles = [];
      if (root !== document) {
        const hit = root.matches?.(BUBBLE_SEL) ? root : root.closest?.(BUBBLE_SEL);
        if (hit) bubbles.push(hit);
      }
      if (root.querySelectorAll) bubbles.push(...root.querySelectorAll(BUBBLE_SEL));
      for (const bubble of bubbles) {
        if (bubble.closest('[contenteditable="true"]')) continue;
        const sig = bubble.textContent || '';
        if (!sig.includes(':')) {
          processedBubbles.set(bubble, sig);
          continue;
        }
        if (processedBubbles.get(bubble) === sig) continue;
        const walker = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT);
        const nodes = [];
        let n;
        while ((n = walker.nextNode())) {
          if (n.nodeValue?.includes(':') && !n.parentElement?.closest('code, pre, script, style, textarea, input, [contenteditable="true"]')) {
            nodes.push(n);
          }
        }
        for (const textNode of nodes) {
          const text = textNode.nodeValue;
          TOKEN_RE.lastIndex = 0;
          let match;
          let lastIdx = 0;
          let replaced = false;
          const frag = document.createDocumentFragment();
          while ((match = TOKEN_RE.exec(text)) !== null) {
            const stk = byName.get(match[1]);
            if (!stk) {
              TOKEN_RE.lastIndex = match.index + 1;
              continue;
            }
            replaced = true;
            if (match.index > lastIdx) frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
            const img = document.createElement('img');
            img.className = 'agy-stk-bubble-img';
            img.alt = img.title = ':' + stk.name + ':';
            frag.appendChild(img);
            fetchMedia(stk).then((url) => { if (url && img.isConnected) img.src = url; });
            lastIdx = match.index + match[0].length;
          }
          if (replaced) {
            if (lastIdx < text.length) frag.appendChild(document.createTextNode(text.slice(lastIdx)));
            textNode.parentNode?.replaceChild(frag, textNode);
          }
        }
        processedBubbles.set(bubble, bubble.textContent || '');
      }
    }

    const activeComposerFromEvent = (e) => e.target?.closest?.(EDITOR_SEL) || null;

    function bindInlineSuggestionListeners() {
      document.addEventListener('compositionstart', (e) => { if (activeComposerFromEvent(e)) isComposing = true; }, true);
      document.addEventListener('compositionend', (e) => {
        const ed = activeComposerFromEvent(e);
        if (!ed) return;
        isComposing = false;
        clearTimeout(suggestTimer);
        suggestTimer = setTimeout(() => evaluateEditorSuggestions(ed), 70);
      }, true);
      document.addEventListener('input', (e) => {
        const ed = activeComposerFromEvent(e);
        if (!ed || isComposing) return;
        dismissedText = '';
        clearTimeout(suggestTimer);
        suggestTimer = setTimeout(() => evaluateEditorSuggestions(ed), 130);
      }, true);

      document.addEventListener('keydown', (e) => {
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
      injectScopedPageStyles();
      refreshList();
      mountComposerTrigger(document);
      bindInlineSuggestionListeners();
      let rafScheduled = false;
      const pendingRoots = new Set();
      const mo = new MutationObserver((mutations) => {
        for (const mut of mutations) {
          for (const node of mut.addedNodes) {
            if (node.nodeType === 1 && node.id !== 'agy-stickers-shadow-host') pendingRoots.add(node);
          }
        }
        if (pendingRoots.size === 0 && !draftBarEl?.classList.contains('open')) return;
        if (rafScheduled) return;
        rafScheduled = true;
        requestAnimationFrame(() => {
          rafScheduled = false;
          const targets = pendingRoots.size > 40 ? [document] : Array.from(pendingRoots).filter((r) => r.isConnected);
          pendingRoots.clear();
          for (const root of targets) {
            mountComposerTrigger(root);
            tagStickerMediaCards(root);
            scanUserBubbles(root);
          }
          if (draftBarEl?.classList.contains('open')) {
            const ed = document.querySelector('[data-lexical-editor="true"][contenteditable="true"]');
            if (ed) updateDraftPreview(ed);
            else draftBarEl.classList.remove('open');
          }
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
      ipcRenderer.on('agy-stickers:changed', () => refreshList());
      let lastFocusSync = 0;
      const syncIfStale = () => {
        if (document.hidden || Date.now() - lastFocusSync < 1500) return;
        lastFocusSync = Date.now();
        refreshList();
      };
      window.addEventListener('focus', syncIfStale);
      document.addEventListener('visibilitychange', syncIfStale);
    }

    if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', boot, { once: true });
    else boot();
  } catch {}
})();`;return`${$t}${r}${jt}`}function js(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),a=e.indexOf(i,s);if(a===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let o=s>0&&e[s-1]===`
`?s-1:s,c=a+i.length,l=c<e.length&&e[c]===`
`?c+1:c;return e.slice(0,o)+e.slice(l)}function xn(e,t,{dataDir:r}={}){let n=vr(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=js(ht(e,n.mainEntry).toString("utf8"),Gt,zt),s=js(ht(e,n.preloadEntry).toString("utf8"),$t,jt);return Ns(e,{[n.mainEntry]:Buffer.from(t==="install"?i+Us({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+$s():s,"utf8")})}var Ys=e=>Qe.join(et(e),"desktop-state.json");function wr(e){let t=Ys(e);if(!Fe.existsSync(t))return null;try{return JSON.parse(Fe.readFileSync(t,"utf8"))}catch{return null}}function kl(e,t){let r=Ys(e);if(!t){try{Fe.unlinkSync(r)}catch{}return}qe(r,JSON.stringify(t,null,2))}var vn=(e,t,r)=>kl(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function wn(){if(process.platform!=="win32")return!1;try{return Hs("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var Ht=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function El(){if(process.platform==="win32"){try{Hs("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&wn();e++)Ht(250);Ht(450)}}function Sl(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[Qe.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),Qe.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[Qe.resolve(Qe.dirname(e),"..","Antigravity.exe")]:[],Qe.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(Fe.existsSync(i)){bl("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var qs=e=>Qe.join(wl.tmpdir(),`agy-stickers-asar-${vl.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function bn(e){try{let t=Qe.resolve(Qe.dirname(e),"..","Info.plist");return Fe.existsSync(t)&&Fe.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function Yt(e,{target:t,dataDir:r,restart:n=!1}={}){let i=et(r),s=wr(i),a=xr(t||(e==="uninstall"?s?.target:void 0));if(e==="install"&&process.platform==="darwin"&&bn(a))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let o=Fe.readFileSync(a),c=xn(o,e,{dataDir:i});if(o.equals(c))return vn(e,i,a),{changed:!1,target:a};if(n&&process.platform==="win32"){if(El(),wn())throw new Error('Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.');for(let f=0;f<20;f++)try{Fe.closeSync(Fe.openSync(a,"r+"));break}catch(h){if(h&&(h.code==="EBUSY"||h.code==="EPERM"||h.code==="EACCES"))Ht(250);else break}}let l=Ne(qs(a),()=>{let f=Fe.readFileSync(a),h=xn(f,e,{dataDir:i});if(f.equals(h))return vn(e,i,a),{changed:!1,target:a};if(!xn(h,e,{dataDir:i}).equals(h))throw new Error("Patch idempotency check failed; aborted write");try{qe(a,h)}catch(u){throw u&&(u.code==="EPERM"||u.code==="EACCES"||u.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${a} (${u.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):u}return vn(e,i,a),{changed:!0,target:a,beforeBytes:f.length,afterBytes:h.length}});return n&&process.platform==="win32"&&Sl(a),l}function br({target:e,dataDir:t}={}){let r=wr(t),n;try{n=xr(e||r?.target)}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}return{found:!0,target:n,enabledInState:!!r?.enabled,...vr(Fe.readFileSync(n))}}function Ws({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let i=wr(t),s=xr(e||i?.target),a=qs(s+":watch"),o;try{o=Fe.openSync(a,"wx")}catch{return"already_watching"}let c=Date.now()+n;try{for(;Date.now()<c;){let l=wr(t);if(!l||l.enabled!==!0)return"disabled";if(!Fe.existsSync(s))return"missing";let f=vr(Fe.readFileSync(s));if(!f.compatible)return"incompatible";if(f.installed)return"ok";if(wn()){Ht(r);continue}try{return Yt("install",{target:s,dataDir:t}),"repatched"}catch{Ht(r)}}return"timeout"}finally{try{Fe.closeSync(o)}catch{}try{Fe.unlinkSync(a)}catch{}}}var kn=me.dirname(Al(import.meta.url)),qt={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). It removes itself automatically as soon as you import your first memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
[1/2] Installing official core plugin (zero edits to Antigravity files: sidebar Studio + zero-image-token replies + 16-in-1 vision tagging)...`,noDesktopCompat:`
[2/2] No compatible local desktop app.asar detected. Keeping the pure official core plugin (all core features are ready).`,macFuseSkip:`
[2/2] Detected macOS ElectronAsarIntegrity fuse on Antigravity. Skipped desktop patching automatically for safety; the pure official core plugin is ready.`,step2Intro:`
[2/2] Optional: Desktop UI Enhancement (pure Node.js local extension; cleanly reversible byte-for-byte via uninstall)
  Unlocks:
  - Inline type-to-suggest meme bar above the composer (auto-mutes while coding or typing URLs)
  - Quick picker button on the left of the composer toolbar (Alt+E)
  - Live full-speed GIF rendering for your own :cue: chat bubbles
  - Caption-free 136px sticker display in AI replies`,step2WinNote:"  Note: enabling updates local resources/app.asar and restarts Antigravity automatically. Please save open work first.",step2UnixNote:"  Note: enabling updates local resources/app.asar. Quit Antigravity first for a clean write.",qDesktopRefresh:`
[2/2] Existing Desktop UI enhancement detected \u2014 refreshing automatically...`,qDesktopEnable:`
Enable optional Desktop UI enhancement now? (Press Enter for Yes, or N for pure official core plugin) [Y/n]: `,desktopSkipped:"Skipped Desktop UI enhancement. Pure official core plugin is active. Re-run install anytime to enable it later.",desktopWritten:e=>`[AGY Stickers] Desktop UI enhancement applied: ${e}`,desktopUpToDate:e=>`[AGY Stickers] Desktop UI enhancement is already up to date: ${e}`,restartHint:"Please restart Antigravity for desktop changes to take effect.",notInstalled:e=>`Plugin directory not found: ${e}`,uninstalledDir:e=>`[AGY Stickers] Removed plugin directory: ${e}`,purgedData:e=>`[AGY Stickers] Cleanly removed local sticker library & data directory: ${e}`,keptData:e=>`[AGY Stickers] Local sticker library preserved at: ${e}`,desktopStillActive:'Note: optional Desktop UI enhancement appears active. Run "node dist/cli.mjs desktop uninstall" to restore app.asar.',uninstDesktopFound:`
Detected active optional Desktop UI enhancement on this machine.`,uninstWinNote:"Note: restoring app.asar byte-for-byte will close and restart Antigravity. Please save open work first.",qUninstDesktop:"Restore app.asar and remove Desktop UI enhancement? [Y/n]: ",desktopRestored:e=>`[AGY Stickers] Desktop UI enhancement removed (app.asar restored): ${e}`,desktopAlreadyStock:e=>`[AGY Stickers] Client app.asar is already stock: ${e}`,qPurgeData:e=>`
Also remove your local sticker library & index at ${e}? (Default: Y clean wipe; enter N to keep your memes) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${Ar} (MIT License \xB7 by Vort3x)

Usage:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--lang en|zh]
  node dist/cli.mjs doctor [--repair] [--data-dir <dir>]
  node dist/cli.mjs stats [--data-dir <dir>]
`},zh:{missingServer:"\u7F3A\u5C11 dist/server.mjs\uFF0C\u8BF7\u5148\u8FD0\u884C npm run build \u6216\u4E0B\u8F7D\u5B98\u65B9 Release \u538B\u7F29\u5305",alreadyInTarget:e=>`\u63D2\u4EF6\u5DF2\u4F4D\u4E8E\u76EE\u6807\u76EE\u5F55: ${e}`,missingMcpTpl:"\u7F3A\u5C11 assets/mcp.template.json\uFF0C\u65E0\u6CD5\u751F\u6210\u63D2\u4EF6 MCP \u914D\u7F6E",seededStarter:"[AGY Stickers] \u5DF2\u4E3A\u65B0\u7528\u6237\u653E\u5165 1 \u5F20\u300C\u5FEB\u4F20\u4F60\u7684\u56FE\uFF01\u300D\uFF08by Vort3x\uFF09\u9ED8\u8BA4\u5F15\u5BFC\u5360\u4F4D\u8868\u60C5\uFF08\u5BFC\u5165\u4F60\u7684\u7B2C\u4E00\u6279\u8868\u60C5\u540E\u4F1A\u81EA\u52A8\u5220\u9664\u6E05\u7406\uFF09\u3002",coreInstalled:e=>`[AGY Stickers] \u6838\u5FC3\u63D2\u4EF6\u5DF2\u5B89\u88C5\u81F3: ${e}`,nextStep:"\u4E0B\u4E00\u6B65\uFF1A\u6253\u5F00\u6216\u5237\u65B0 Antigravity\uFF0C\u5728\u63D2\u4EF6\u7BA1\u7406\u542F\u7528\u300CAGY Stickers\u300D\uFF0C\u4ECE\u4FA7\u8FB9\u680F + \u83DC\u5355\u6253\u5F00\u5373\u53EF\u4F7F\u7528\u3002",step1Core:`
[1/2] \u6B63\u5728\u5B89\u88C5\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\uFF08\u96F6\u5BA2\u6237\u7AEF\u4FEE\u6539\uFF1A\u4FA7\u8FB9\u680F\u5DE5\u4F5C\u53F0 + AI \u96F6\u5EF6\u8FDF\u53D1\u56FE + 16 \u5408 1 \u89C6\u89C9\u6253\u6807\uFF09\u2026`,noDesktopCompat:`
[2/2] \u672A\u68C0\u6D4B\u5230\u53EF\u517C\u5BB9\u7684\u672C\u5730\u684C\u9762\u7AEF app.asar\uFF0C\u5DF2\u4FDD\u7559\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\uFF08\u53EF\u6B63\u5E38\u4F7F\u7528\u5168\u90E8\u6838\u5FC3\u529F\u80FD\uFF09\u3002`,macFuseSkip:`
[2/2] \u68C0\u6D4B\u5230\u5F53\u524D macOS \u5BA2\u6237\u7AEF\u542F\u7528\u4E86 ElectronAsarIntegrity \u7B7E\u540D\u5F3A\u6821\u9A8C\uFF0C\u5DF2\u81EA\u52A8\u8DF3\u8FC7\u684C\u9762\u4FEE\u6539\u4EE5\u4FDD\u5B89\u5168\uFF0C\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\u5DF2\u5C31\u7EEA\u3002`,step2Intro:`
[2/2] \u53EF\u9009\uFF1A\u684C\u9762 UI \u589E\u5F3A\uFF08\u7EAF Node.js \u672C\u5730\u6269\u5C55\uFF0C\u968F\u65F6\u53EF\u7531 uninstall \u4E00\u952E\u6309\u5B57\u8282\u65E0\u635F\u8FD8\u539F\uFF09
  \u53EF\u989D\u5916\u89E3\u9501\uFF1A
  - \u8F93\u5165\u6846\u5FAE\u4FE1\u540C\u6B3E\u300C\u6253\u5B57\u8054\u60F3\u6897\u56FE\u6D6E\u7A97\u300D\uFF08\u5199\u4EE3\u7801\u4E0E\u8F93\u5165\u7F51\u5740\u81EA\u52A8\u9759\u9ED8\uFF09
  - \u5E95\u680F\u5DE6\u4FA7\u5FEB\u6377\u8868\u60C5\u5165\u53E3\uFF08Alt+E\uFF0C\u7D27\u8D34 + \u6309\u94AE\u7EDD\u4E0D\u6324\u5360\u53D1\u9001\u952E\uFF09
  - \u81EA\u5DF1\u53D1\u51FA\u7684 :\u6697\u53F7: \u5728\u804A\u5929\u6C14\u6CE1\u91CC\u76F4\u63A5\u663E\u793A\u539F\u901F GIF \u52A8\u56FE
  - AI \u56DE\u590D\u8868\u60C5\u9690\u85CF\u659C\u4F53\u5C0F\u5B57\u5B57\u5E55\uFF0C\u4EE5 136px \u65E0\u8FB9\u6846\u8D34\u56FE\u5C55\u793A`,step2WinNote:"  \u6CE8\u610F\uFF1A\u542F\u7528\u5C06\u4FEE\u6539\u672C\u5730 resources/app.asar \u5E76\u81EA\u52A8\u91CD\u542F Antigravity\uFF0C\u8BF7\u5148\u4FDD\u5B58\u8FDB\u884C\u4E2D\u7684\u5DE5\u4F5C\u3002",step2UnixNote:"  \u6CE8\u610F\uFF1A\u542F\u7528\u5C06\u4FEE\u6539\u672C\u5730 resources/app.asar\uFF0C\u5EFA\u8BAE\u5148\u5B8C\u5168\u9000\u51FA Antigravity\u3002",qDesktopRefresh:`
[2/2] \u68C0\u6D4B\u5230\u684C\u9762 UI \u589E\u5F3A\u5DF2\u542F\u7528\uFF0C\u6B63\u5728\u81EA\u52A8\u5237\u65B0\u81F3\u6700\u65B0\u7248\u672C\u2026`,qDesktopEnable:`
\u662F\u5426\u73B0\u5728\u4E00\u5E76\u542F\u7528\u300C\u684C\u9762 UI \u589E\u5F3A\u300D\uFF1F(\u56DE\u8F66\u9ED8\u8BA4\u542F\u7528\uFF0C\u8F93\u5165 N \u8DF3\u8FC7\u4EC5\u4FDD\u7559\u7EAF\u5B98\u65B9\u7248) [Y/n]: `,desktopSkipped:"\u5DF2\u8DF3\u8FC7\u684C\u9762 UI \u589E\u5F3A\uFF0C\u5F53\u524D\u4E3A 100% \u96F6\u4FB5\u5165\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\u3002\u65E5\u540E\u5982\u9700\u542F\u7528\uFF0C\u91CD\u65B0\u8FD0\u884C install \u811A\u672C\u5373\u53EF\u3002",desktopWritten:e=>`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u5199\u5165: ${e}`,desktopUpToDate:e=>`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u662F\u6700\u65B0\u72B6\u6001: ${e}`,restartHint:"\u8BF7\u91CD\u65B0\u542F\u52A8 Antigravity \u751F\u6548\u3002",notInstalled:e=>`\u672A\u68C0\u6D4B\u5230\u5DF2\u5B89\u88C5\u7684\u63D2\u4EF6\u76EE\u5F55: ${e}`,uninstalledDir:e=>`[AGY Stickers] \u5DF2\u5378\u8F7D\u63D2\u4EF6\u76EE\u5F55: ${e}`,purgedData:e=>`[AGY Stickers] \u5DF2\u5F7B\u5E95\u6E05\u7A7A\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55\uFF08\u96F6\u6B8B\u7559\uFF09: ${e}`,keptData:e=>`[AGY Stickers] \u5DF2\u6309\u60A8\u7684\u9009\u62E9\u4FDD\u7559\u672C\u5730\u4E2A\u4EBA\u56FE\u5E93\u4E8E: ${e}`,desktopStillActive:"\u63D0\u793A\uFF1A\u68C0\u6D4B\u5230\u60A8\u6B64\u524D\u542F\u7528\u4E86\u53EF\u9009\u684C\u9762 UI \u589E\u5F3A\uFF0C\u5982\u9700\u4E00\u5E76\u79FB\u9664\u8BF7\u8FD0\u884C node dist/cli.mjs desktop uninstall\u3002",uninstDesktopFound:`
\u68C0\u6D4B\u5230\u672C\u673A\u5DF2\u542F\u7528\u53EF\u9009\u300C\u684C\u9762 UI \u589E\u5F3A\u300D\u3002`,uninstWinNote:"\u6CE8\u610F\uFF1A\u65E0\u635F\u8FD8\u539F\u5BA2\u6237\u7AEF app.asar \u5C06\u81EA\u52A8\u5173\u95ED\u5E76\u91CD\u542F Antigravity\uFF0C\u8BF7\u5148\u4FDD\u5B58\u8FDB\u884C\u4E2D\u7684\u5DE5\u4F5C\u3002",qUninstDesktop:"\u662F\u5426\u4E00\u5E76\u6309\u5B57\u8282\u65E0\u635F\u5378\u8F7D\u684C\u9762 UI \u589E\u5F3A\uFF1F[Y/n]: ",desktopRestored:e=>`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u65E0\u635F\u8FD8\u539F: ${e}`,desktopAlreadyStock:e=>`[AGY Stickers] \u5BA2\u6237\u7AEF\u5DF2\u662F\u539F\u7248\u72B6\u6001: ${e}`,qPurgeData:e=>`
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u5F7B\u5E95\u6E05\u7A7A\u4E0D\u7559\u5783\u573E\uFF1B\u5982\u9700\u4FDD\u7559\u8BF7\u8F93\u5165 N) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${Ar} (MIT License \xB7 by Vort3x)

\u7528\u6CD5:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--lang en|zh]
  node dist/cli.mjs doctor [--repair] [--data-dir <dir>]
  node dist/cli.mjs stats [--data-dir <dir>]
`}};function Cl(){for(let e of[me.resolve(kn,".."),me.resolve(kn,"..","..")])if(fe.existsSync(me.join(e,"plugin.json")))return e;return me.resolve(kn,"..")}function Vs(){return me.join(En.homedir(),".gemini","config","plugins","agy-stickers")}function Xs(e,t){if(fe.statSync(e).isDirectory()){fe.mkdirSync(t,{recursive:!0});for(let r of fe.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||Xs(me.join(e,r),me.join(t,r))}else fe.mkdirSync(me.dirname(t),{recursive:!0}),fe.copyFileSync(e,t)}function Il(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let a=e[n+1];r[i.slice(2)]=a&&!a.startsWith("--")?(n++,a):!0}}return{pos:t,flags:r}}function Js(e,{lang:t,dataDir:r}={}){let n=qt[ze(t)],i=Cl();if(!fe.existsSync(me.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=me.resolve(e||Vs());if(me.resolve(i).toLowerCase()===s.toLowerCase()){console.log(n.alreadyInTarget(s));return}let a=["plugin.json","hooks.json","LICENSE","README.md","README.en.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(fe.existsSync(s)&&fe.readdirSync(s).length>0){let l=!1,f=me.join(s,"plugin.json");if(fe.existsSync(f))try{l=JSON.parse(fe.readFileSync(f,"utf8"))?.name==="agy-stickers"}catch{}if(!l)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}fe.mkdirSync(s,{recursive:!0});for(let c of a){let l=me.join(i,c);if(!fe.existsSync(l))continue;let f=me.join(s,c);fe.existsSync(f)&&fe.rmSync(f,{recursive:!0,force:!0}),Xs(l,f)}try{let c=me.join(s,"plugin.json");if(fe.existsSync(c)){let l=JSON.parse(fe.readFileSync(c,"utf8"));l.displayName=ze(t)==="zh"?"\u4E2A\u4EBA\u8868\u60C5\u5E93":"AGY Stickers",fe.writeFileSync(c,JSON.stringify(l,null,2)+`
`,"utf8")}}catch{}let o=[me.join(i,"assets","mcp.template.json"),me.join(i,"mcp_config.json")].find(c=>fe.existsSync(c));if(!o)throw new Error(n.missingMcpTpl);fe.copyFileSync(o,me.join(s,"mcp_config.json"));try{new mt(et(r)).ensureStarterSeeded(s,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(n.coreInstalled(s)),console.log(n.nextStep)}async function Sn(e,t=!0){if(!process.stdin.isTTY)return t;let r=_l.createInterface({input:process.stdin,output:process.stdout});try{let n=(await r.question(e)).trim().toLowerCase();return n?n==="y"||n==="yes":t}finally{r.close()}}async function Tl({targetDir:e,target:t,dataDir:r,coreOnly:n=!1,lang:i}={}){let s=qt[ze(i)];if(console.log(s.step1Core),Js(e,{lang:i,dataDir:r}),n||!process.stdin.isTTY)return;let a=br({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(s.noDesktopCompat);if(process.platform==="darwin"&&bn(a.target))return console.log(s.macFuseSkip);if(a.installed)console.log(s.qDesktopRefresh);else if(console.log(s.step2Intro),console.log(process.platform==="win32"?s.step2WinNote:s.step2UnixNote),!await Sn(s.qDesktopEnable,!0))return console.log(s.desktopSkipped);let o=Yt("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(o.changed?s.desktopWritten(o.target):s.desktopUpToDate(o.target)),process.platform!=="win32"&&console.log(s.restartHint)}function Ks(e,t){let r=me.resolve(String(e||""));if(!fe.existsSync(r))return;let n=fe.realpathSync(r),i=l=>process.platform==="win32"?l.toLowerCase():l,s=me.parse(n).root,a=fe.realpathSync(En.homedir()),o=fe.realpathSync(process.cwd());if(i(n)===i(s)||i(n)===i(a)||i(n)===i(o)||i(o).startsWith(i(n)+me.sep))throw new Error(`Refusing to recursively remove protected path: ${n}`);let c=me.basename(n).toLowerCase();if(t==="plugin"){let l=!1,f=me.join(n,"plugin.json");if(fe.existsSync(f))try{l=JSON.parse(fe.readFileSync(f,"utf8"))?.name==="agy-stickers"}catch{}if(c!=="agy-stickers"&&!l)throw new Error(`Refusing to remove "${n}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let l=me.join(n,"library.json"),f=fe.existsSync(me.join(n,"desktop-state.json"));if(!f&&fe.existsSync(l))try{f=Array.isArray(JSON.parse(fe.readFileSync(l,"utf8"))?.stickers)}catch{}let h=me.resolve(En.homedir(),".gemini","antigravity","plugin_data","agy-stickers"),u=i(n)===i(h);if(c!=="agy-stickers"&&!f&&!u)throw new Error(`Refusing to purge "${n}": not a recognized agy-stickers data directory`)}}function Zs(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,lang:i}={}){let s=qt[ze(i)],a=me.resolve(e||Vs());fe.existsSync(a)?(Ks(a,"plugin"),fe.rmSync(a,{recursive:!0,force:!0}),console.log(s.uninstalledDir(a))):console.log(s.notInstalled(a));let o=et(n);r?fe.existsSync(o)&&(Ks(o,"data"),fe.rmSync(o,{recursive:!0,force:!0}),console.log(s.purgedData(o))):fe.existsSync(o)&&(console.log(s.keptData(o)),!t&&fe.existsSync(me.join(o,"desktop-state.json"))&&console.log(s.desktopStillActive))}async function Ml({targetDir:e,target:t,dataDir:r,purgeFlag:n,keepDataFlag:i,lang:s}={}){let a=qt[ze(s)],o=!1,c=br({target:t,dataDir:r});if(c.found&&c.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Sn(a.qUninstDesktop,!0))){let h=Yt("uninstall",{target:t||c.target,dataDir:r,restart:process.platform==="win32"});console.log(h.changed?a.desktopRestored(h.target):a.desktopAlreadyStock(h.target)),o=!0}let l=et(r),f=!1;n?f=!0:!i&&fe.existsSync(l)&&process.stdin.isTTY&&(f=await Sn(a.qPurgeData(l),!0)),Zs(e,{silentDesktopHint:o,purgeData:f,dataDir:r,lang:s})}var ut=e=>console.log(JSON.stringify(e,null,2));async function Ll(){let{pos:e,flags:t}=Il(process.argv.slice(2)),r=e[0],n=t.lang,i=qt[ze(n)];if(!r||r==="help"||t.help)return console.log(i.help);let s=t["data-dir"];if(r==="install")return t.interactive?Tl({targetDir:t.dir,target:t.target,dataDir:s,coreOnly:!!t["core-only"],lang:n}):Js(t.dir,{lang:n,dataDir:s});if(r==="uninstall")return t.interactive?Ml({targetDir:t.dir,target:t.target,dataDir:s,purgeFlag:!!t.purge,keepDataFlag:!!t["keep-data"],lang:n}):Zs(t.dir,{purgeData:!!t.purge,dataDir:s,lang:n});if(r==="desktop"){let o=e[1],c=t.target,l=!!t.restart;if(o==="install"||o==="uninstall"){let f=Yt(o,{target:c,dataDir:s,restart:l}),h=o==="install"?f.changed?i.desktopWritten(f.target):i.desktopUpToDate(f.target):f.changed?i.desktopRestored(f.target):i.desktopAlreadyStock(f.target);console.log(h),l||console.log(i.restartHint);return}if(o==="status")return ut(br({target:c,dataDir:s}));if(o==="watch")return void Ws({target:c,dataDir:s});throw new Error(`Unknown desktop subcommand: ${o}`)}if(r==="doctor"){let o=!!t.repair,c=new mt(s,{createDirs:o}).doctor({repair:o});ut(c),c.healthy||(process.exitCode=1);return}let a=new mt(s);if(r==="stats")return ut({dataDir:a.dataDir,...a.stats()});if(r==="import-folder"){if(!e[1])throw new Error("Please specify a local folder path");return ut(As(a,e[1],{recursive:!t["no-recursive"],dedupePerceptual:!t["no-dedupe"],limit:Number(t.limit)||300}))}if(r==="import-pack"){if(!e[1])throw new Error("Please specify a ZIP pack path");return ut(Ss(a,fe.readFileSync(me.resolve(e[1]))))}if(r==="export-pack")return ut(Es(a,{outPath:t.out}));if(r==="auto-tag"){let o=await Ds(a,{provider:t.provider||(t["env-key"]?"":"gemini"),keySource:t["env-key"]?"env":t["no-key"]?"none":"auto",envKeyName:t["env-key"]||"",apiKey:t["api-key"],baseUrl:t["base-url"],model:t.model,lang:ze(n),batchSize:Number(t["batch-size"])||16,onProgress:c=>console.log(i.batchProgress(c))});ut(o),(o.errors.length>0||o.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${r}`)}Ll().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
