#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var _s=Object.create;var dn=Object.defineProperty;var ks=Object.getOwnPropertyDescriptor;var Es=Object.getOwnPropertyNames;var Ss=Object.getPrototypeOf,Cs=Object.prototype.hasOwnProperty;var Le=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var ve=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var As=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Es(t))!Cs.call(e,i)&&i!==r&&dn(e,i,{get:()=>t[i],enumerable:!(n=ks(t,i))||n.enumerable});return e};var hr=(e,t,r)=>(r=e!=null?_s(Ss(e)):{},As(t||!e||!e.__esModule?dn(r,"default",{value:e,enumerable:!0}):r,e));var Ar=ve((Zo,Fn)=>{"use strict";var na=Le("util"),Ln=Le("stream"),je=Fn.exports=function(){Ln.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};na.inherits(je,Ln);je.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};je.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};je.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};je.prototype.destroySoon=je.prototype.end;je.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};je.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};je.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};je.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};je.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var Mr=ve(Ir=>{"use strict";var Qe=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];Ir.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,a=(t-i)/8;for(let o=0;o<Qe.length;o++){let l=Qe[o],c=s*l.x.length,f=a*l.y.length;for(let h=0;h<l.x.length&&l.x[h]<n;h++)c++;for(let h=0;h<l.y.length&&l.y[h]<i;h++)f++;c>0&&f>0&&r.push({width:c,height:f,index:o})}return r};Ir.getInterlaceIterator=function(e){return function(t,r,n){let i=t%Qe[n].x.length,s=(t-i)/Qe[n].x.length*8+Qe[n].x[i],a=r%Qe[n].y.length,o=(r-a)/Qe[n].y.length*8+Qe[n].y[a];return s*4+o*e*4}}});var Tr=ve((el,Bn)=>{"use strict";Bn.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),a=Math.abs(i-r),o=Math.abs(i-n);return s<=a&&s<=o?t:a<=o?r:n}});var Lr=ve((tl,Dn)=>{"use strict";var ia=Mr(),sa=Tr();function Pn(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var gt=Dn.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,a=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let o=ia.getImagePasses(r,n);for(let l=0;l<o.length;l++)this._images.push({byteWidth:Pn(o[l].width,s,a),height:o[l].height,lineIndex:0})}else this._images.push({byteWidth:Pn(r,s,a),height:n,lineIndex:0});a===8?this._xComparison=s:a===16?this._xComparison=s*2:this._xComparison=1};gt.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};gt.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let a=e[1+s],o=s>i?t[s-n]:0;t[s]=a+o}};gt.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],a=n?n[i]:0;t[i]=s+a}};gt.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let a=0;a<r;a++){let o=e[1+a],l=s?s[a]:0,c=a>i?t[a-n]:0,f=Math.floor((c+l)/2);t[a]=o+f}};gt.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let a=0;a<r;a++){let o=e[1+a],l=s?s[a]:0,c=a>i?t[a-n]:0,f=a>i&&s?s[a-n]:0,h=sa(c,l,f);t[a]=o+h}};gt.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var Nn=ve((rl,Rn)=>{"use strict";var aa=Le("util"),On=Ar(),oa=Lr(),la=Rn.exports=function(e){On.call(this);let t=[],r=this;this._filter=new oa(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};aa.inherits(la,On)});var mt=ve((nl,Un)=>{"use strict";Un.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var Pr=ve((il,Gn)=>{"use strict";var Fr=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;Fr[e]=t}})();var Br=Gn.exports=function(){this._crc=-1};Br.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=Fr[(this._crc^e[t])&255]^this._crc>>>8;return!0};Br.prototype.crc32=function(){return this._crc^-1};Br.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=Fr[(t^e[r])&255]^t>>>8;return t^-1}});var Dr=ve((sl,Hn)=>{"use strict";var Se=mt(),ca=Pr(),Ce=Hn.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Se.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Se.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Se.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Se.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Se.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Se.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Ce.prototype.start=function(){this.read(Se.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Ce.prototype._parseSignature=function(e){let t=Se.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Ce.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Se.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new ca,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Ce.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Ce.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Ce.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Ce.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Ce.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],a=e[11],o=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Se.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(a!==0){this.error(new Error("Unsupported filter method"));return}if(o!==0&&o!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let l=Se.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!o,palette:!!(i&Se.COLORTYPE_PALETTE),color:!!(i&Se.COLORTYPE_COLOR),alpha:!!(i&Se.COLORTYPE_ALPHA),bpp:l,colorType:i}),this._handleChunkEnd()};Ce.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Ce.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Ce.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Ce.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Se.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Se.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Se.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Ce.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Ce.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Se.GAMMA_DIVISION),this._handleChunkEnd()};Ce.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Ce.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Se.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Ce.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Ce.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var Or=ve(jn=>{"use strict";var zn=Mr(),fa=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],ha=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function ua(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let a,o,l,c,f,h,u,g;switch(t){default:throw new Error("unrecognised depth");case 16:u=e[n],n++,r.push((s<<8)+u);break;case 4:u=s&15,g=s>>4,r.push(g,u);break;case 2:f=s&3,h=s>>2&3,u=s>>4&3,g=s>>6&3,r.push(g,u,h,f);break;case 1:a=s&1,o=s>>1&1,l=s>>2&1,c=s>>3&1,f=s>>4&1,h=s>>5&1,u=s>>6&1,g=s>>7&1,r.push(g,u,h,f,c,l,o,a);break}}return{get:function(s){for(;r.length<s;)i();let a=r.slice(0,s);return r=r.slice(s),a},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function da(e,t,r,n,i,s){let a=e.width,o=e.height,l=e.index;for(let c=0;c<o;c++)for(let f=0;f<a;f++){let h=r(f,c,l);fa[n](t,i,h,s),s+=n}return s}function pa(e,t,r,n,i,s){let a=e.width,o=e.height,l=e.index;for(let c=0;c<o;c++){for(let f=0;f<a;f++){let h=i.get(n),u=r(f,c,l);ha[n](t,h,u,s)}i.resetAfterLine()}}jn.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,a=t.interlace,o;i!==8&&(o=ua(e,i));let l;i<=8?l=Buffer.alloc(r*n*4):l=new Uint16Array(r*n*4);let c=Math.pow(2,i)-1,f=0,h,u;if(a)h=zn.getImagePasses(r,n),u=zn.getInterlaceIterator(r,n);else{let g=0;u=function(){let b=g;return g+=4,b},h=[{width:r,height:n}]}for(let g=0;g<h.length;g++)i===8?f=da(h[g],l,u,s,e,f):pa(h[g],l,u,s,o,c);if(i===8){if(f!==e.length)throw new Error("extra data found")}else o.end();return l}});var Rr=ve((ol,$n)=>{"use strict";function ga(e,t,r,n,i){let s=0;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let l=i[e[s]];if(!l)throw new Error("index "+e[s]+" not in palette");for(let c=0;c<4;c++)t[s+c]=l[c];s+=4}}function ma(e,t,r,n,i){let s=0;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let l=!1;if(i.length===1?i[0]===e[s]&&(l=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(l=!0),l)for(let c=0;c<4;c++)t[s+c]=0;s+=4}}function xa(e,t,r,n,i){let s=255,a=Math.pow(2,i)-1,o=0;for(let l=0;l<n;l++)for(let c=0;c<r;c++){for(let f=0;f<4;f++)t[o+f]=Math.floor(e[o+f]*s/a+.5);o+=4}}$n.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,a=t.colorType,o=t.transColor,l=t.palette,c=e;return a===3?ga(e,c,i,s,l):(o&&ma(e,c,i,s,o),n!==8&&!r&&(n===16&&(c=Buffer.alloc(i*s*4)),xa(e,c,i,s,n))),c}});var Kn=ve((ll,qn)=>{"use strict";var va=Le("util"),Nr=Le("zlib"),Yn=Ar(),ya=Nn(),wa=Dr(),ba=Or(),_a=Rr(),qe=qn.exports=function(e){Yn.call(this),this._parser=new wa(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};va.inherits(qe,Yn);qe.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};qe.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=Nr.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,Nr.Z_MIN_CHUNK);this._inflate=Nr.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(o){i&&s(o)}),this._filter.on("complete",this._complete.bind(this));let a=this._filter.write.bind(this._filter);this._inflate.on("data",function(o){i&&(o.length>i&&(o=o.slice(0,i)),i-=o.length,a(o))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};qe.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new ya(this._bitmapInfo)};qe.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};qe.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};qe.prototype._simpleTransparency=function(){this._metaData.alpha=!0};qe.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};qe.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};qe.prototype._complete=function(e){if(this.errord)return;let t;try{let r=ba.dataToBitMap(e,this._bitmapInfo);t=_a(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var Vn=ve((cl,Wn)=>{"use strict";var Ue=mt();Wn.exports=function(e,t,r,n){let i=[Ue.COLORTYPE_COLOR_ALPHA,Ue.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let b=(function(){let x=new ArrayBuffer(2);return new DataView(x).setInt16(0,256,!0),new Int16Array(x)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&b)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),a=255,o=Ue.COLORTYPE_TO_BPP_MAP[n.inputColorType];o===4&&!n.inputHasAlpha&&(o=3);let l=Ue.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(a=65535,l*=2);let c=Buffer.alloc(t*r*l),f=0,h=0,u=n.bgColor||{};u.red===void 0&&(u.red=a),u.green===void 0&&(u.green=a),u.blue===void 0&&(u.blue=a);function g(){let b,x,d,p=a;switch(n.inputColorType){case Ue.COLORTYPE_COLOR_ALPHA:p=s[f+3],b=s[f],x=s[f+1],d=s[f+2];break;case Ue.COLORTYPE_COLOR:b=s[f],x=s[f+1],d=s[f+2];break;case Ue.COLORTYPE_ALPHA:p=s[f+1],b=s[f],x=b,d=b;break;case Ue.COLORTYPE_GRAYSCALE:b=s[f],x=b,d=b;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(p/=a,b=Math.min(Math.max(Math.round((1-p)*u.red+p*b),0),a),x=Math.min(Math.max(Math.round((1-p)*u.green+p*x),0),a),d=Math.min(Math.max(Math.round((1-p)*u.blue+p*d),0),a))),{red:b,green:x,blue:d,alpha:p}}for(let b=0;b<r;b++)for(let x=0;x<t;x++){let d=g(s,f);switch(n.colorType){case Ue.COLORTYPE_COLOR_ALPHA:case Ue.COLORTYPE_COLOR:n.bitDepth===8?(c[h]=d.red,c[h+1]=d.green,c[h+2]=d.blue,i&&(c[h+3]=d.alpha)):(c.writeUInt16BE(d.red,h),c.writeUInt16BE(d.green,h+2),c.writeUInt16BE(d.blue,h+4),i&&c.writeUInt16BE(d.alpha,h+6));break;case Ue.COLORTYPE_ALPHA:case Ue.COLORTYPE_GRAYSCALE:{let p=(d.red+d.green+d.blue)/3;n.bitDepth===8?(c[h]=p,i&&(c[h+1]=d.alpha)):(c.writeUInt16BE(p,h),i&&c.writeUInt16BE(d.alpha,h+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}f+=o,h+=l}return c}});var Zn=ve((fl,Xn)=>{"use strict";var Jn=Tr();function ka(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function Ea(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function Sa(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,l=e[t+a]-o;n[i+a]=l}}function Ca(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=e[t+s]-a;i+=Math.abs(o)}return i}function Aa(e,t,r,n,i){for(let s=0;s<r;s++){let a=t>0?e[t+s-r]:0,o=e[t+s]-a;n[i+s]=o}}function Ia(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let a=t>0?e[s-r]:0,o=e[s]-a;n+=Math.abs(o)}return n}function Ma(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,l=t>0?e[t+a-r]:0,c=e[t+a]-(o+l>>1);n[i+a]=c}}function Ta(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=t>0?e[t+s-r]:0,l=e[t+s]-(a+o>>1);i+=Math.abs(l)}return i}function La(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,l=t>0?e[t+a-r]:0,c=t>0&&a>=s?e[t+a-(r+s)]:0,f=e[t+a]-Jn(o,l,c);n[i+a]=f}}function Fa(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=t>0?e[t+s-r]:0,l=t>0&&s>=n?e[t+s-(r+n)]:0,c=e[t+s]-Jn(a,o,l);i+=Math.abs(c)}return i}var Ba={0:ka,1:Sa,2:Aa,3:Ma,4:La},Pa={0:Ea,1:Ca,2:Ia,3:Ta,4:Fa};Xn.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let a=t*i,o=0,l=0,c=Buffer.alloc((a+1)*r),f=s[0];for(let h=0;h<r;h++){if(s.length>1){let u=1/0;for(let g=0;g<s.length;g++){let b=Pa[s[g]](e,l,a,i);b<u&&(f=s[g],u=b)}}c[o]=f,o++,Ba[f](e,l,a,c,o,i),o+=a,l+=a}return c}});var Ur=ve((hl,Qn)=>{"use strict";var Fe=mt(),Da=Pr(),Oa=Vn(),Ra=Zn(),Na=Le("zlib"),et=Qn.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||Na.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:Fe.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:Fe.COLORTYPE_COLOR_ALPHA,[Fe.COLORTYPE_GRAYSCALE,Fe.COLORTYPE_COLOR,Fe.COLORTYPE_COLOR_ALPHA,Fe.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([Fe.COLORTYPE_GRAYSCALE,Fe.COLORTYPE_COLOR,Fe.COLORTYPE_COLOR_ALPHA,Fe.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};et.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};et.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};et.prototype.filterData=function(e,t,r){let n=Oa(e,t,r,this._options),i=Fe.COLORTYPE_TO_BPP_MAP[this._options.colorType];return Ra(n,t,r,this._options,i)};et.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(Da.crc32(n.slice(4,n.length-4)),n.length-4),n};et.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*Fe.GAMMA_DIVISION),0),this._packChunk(Fe.TYPE_gAMA,t)};et.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(Fe.TYPE_IHDR,r)};et.prototype.packIDAT=function(e){return this._packChunk(Fe.TYPE_IDAT,e)};et.prototype.packIEND=function(){return this._packChunk(Fe.TYPE_IEND,null)}});var ni=ve((ul,ri)=>{"use strict";var Ua=Le("util"),ei=Le("stream"),Ga=mt(),Ha=Ur(),ti=ri.exports=function(e){ei.call(this);let t=e||{};this._packer=new Ha(t),this._deflate=this._packer.createDeflate(),this.readable=!0};Ua.inherits(ti,ei);ti.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(Ga.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var ci=ve((Pt,li)=>{"use strict";var ii=Le("assert").ok,xt=Le("zlib"),za=Le("util"),si=Le("buffer").kMaxLength;function at(e){if(!(this instanceof at))return new at(e);e&&e.chunkSize<xt.Z_MIN_CHUNK&&(e.chunkSize=xt.Z_MIN_CHUNK),xt.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function ja(e){return new at(e)}function ai(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}at.prototype._processChunk=function(e,t,r){if(typeof r=="function")return xt.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,a=this._maxLength,o=0,l=[],c=0,f;this.on("error",function(b){f=b});function h(b,x){if(n._hadError)return;let d=s-x;if(ii(d>=0,"have should not go down"),d>0){let p=n._buffer.slice(n._offset,n._offset+d);if(n._offset+=d,p.length>a&&(p=p.slice(0,a)),l.push(p),c+=p.length,a-=p.length,a===0)return!1}return(x===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),x===0?(o+=i-b,i=b,!0):!1}ii(this._handle,"zlib binding closed");let u;do u=this._handle.writeSync(t,e,o,i,this._buffer,this._offset,s),u=u||this._writeState;while(!this._hadError&&h(u[0],u[1]));if(this._hadError)throw f;if(c>=si)throw ai(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+si.toString(16)+" bytes");let g=Buffer.concat(l,c);return ai(this),g};za.inherits(at,xt.Inflate);function $a(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=xt.Z_FINISH),e._processChunk(t,r)}function oi(e,t){return $a(new at(t),e)}li.exports=Pt=oi;Pt.Inflate=at;Pt.createInflate=ja;Pt.inflateSync=oi});var Gr=ve((dl,hi)=>{"use strict";var fi=hi.exports=function(e){this._buffer=e,this._reads=[]};fi.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};fi.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var di=ve(ui=>{"use strict";var Ya=Gr(),qa=Lr();ui.process=function(e,t){let r=[],n=new Ya(e);return new qa(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var xi=ve((gl,mi)=>{"use strict";var pi=!0,gi=Le("zlib"),Ka=ci();gi.deflateSync||(pi=!1);var Wa=Gr(),Va=di(),Ja=Dr(),Xa=Or(),Za=Rr();mi.exports=function(e,t){if(!pi)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(S){r=S}let i;function s(S){i=S}function a(S){i.transColor=S}function o(S){i.palette=S}function l(){i.alpha=!0}let c;function f(S){c=S}let h=[];function u(S){h.push(S)}let g=new Wa(e);if(new Ja(t,{read:g.read.bind(g),error:n,metadata:s,gamma:f,palette:o,transColor:a,inflateData:u,simpleTransparency:l}).start(),g.process(),r)throw r;let x=Buffer.concat(h);h.length=0;let d;if(i.interlace)d=gi.inflateSync(x);else{let m=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;d=Ka(x,{chunkSize:m,maxLength:m})}if(x=null,!d||!d.length)throw new Error("bad png - invalid inflate data response");let p=Va.process(d,i);x=null;let E=Xa.dataToBitMap(p,i);p=null;let w=Za(E,i,t.skipRescale);return i.data=w,i.gamma=c||0,i}});var bi=ve((ml,wi)=>{"use strict";var vi=!0,yi=Le("zlib");yi.deflateSync||(vi=!1);var Qa=mt(),eo=Ur();wi.exports=function(e,t){if(!vi)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new eo(r),i=[];i.push(Buffer.from(Qa.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),a=yi.deflateSync(s,n.getDeflateOptions());if(s=null,!a||!a.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(a)),i.push(n.packIEND()),Buffer.concat(i)}});var _i=ve(Hr=>{"use strict";var to=xi(),ro=bi();Hr.read=function(e,t){return to(e,t||{})};Hr.write=function(e,t){return ro(e,t)}});var Si=ve(Ei=>{"use strict";var no=Le("util"),ki=Le("stream"),io=Kn(),so=ni(),ao=_i(),Be=Ei.PNG=function(e){ki.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new io(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new so(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};no.inherits(Be,ki);Be.sync=ao;Be.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Be.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Be.prototype.write=function(e){return this._parser.write(e),!0};Be.prototype.end=function(e){this._parser.end(e)};Be.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Be.prototype._gamma=function(e){this.gamma=e};Be.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Be.bitblt=function(e,t,r,n,i,s,a,o){if(r|=0,n|=0,i|=0,s|=0,a|=0,o|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(a>t.width||o>t.height||a+i>t.width||o+s>t.height)throw new Error("bitblt writing outside image");for(let l=0;l<s;l++)e.data.copy(t.data,(o+l)*t.width+a<<2,(n+l)*e.width+r<<2,(n+l)*e.width+r+i<<2)};Be.prototype.bitblt=function(e,t,r,n,i,s,a){return Be.bitblt(this,e,t,r,n,i,s,a),this};Be.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};Be.prototype.adjustGamma=function(){Be.adjustGamma(this)}});var Ii=ve((yl,Jt)=>{var Ai=Ai||function(e){return Buffer.from(e).toString("base64")};function oo(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),a=new Array(64),o=new Array(64),l,c,f,h,u=new Array(65535),g=new Array(65535),b=new Array(64),x=new Array(64),d=[],p=0,E=7,w=new Array(64),S=new Array(64),m=new Array(64),T=new Array(256),v=new Array(2048),_,I=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],C=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],A=[0,1,2,3,4,5,6,7,8,9,10,11],U=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],M=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],$=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],O=[0,1,2,3,4,5,6,7,8,9,10,11],D=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],N=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function L(k){for(var W=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],te=0;te<64;te++){var Q=n((W[te]*k+50)/100);Q<1?Q=1:Q>255&&(Q=255),i[I[te]]=Q}for(var ae=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],oe=0;oe<64;oe++){var fe=n((ae[oe]*k+50)/100);fe<1?fe=1:fe>255&&(fe=255),s[I[oe]]=fe}for(var he=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],be=0,xe=0;xe<8;xe++)for(var P=0;P<8;P++)a[be]=1/(i[I[be]]*he[xe]*he[P]*8),o[be]=1/(s[I[be]]*he[xe]*he[P]*8),be++}function H(k,W){for(var te=0,Q=0,ae=new Array,oe=1;oe<=16;oe++){for(var fe=1;fe<=k[oe];fe++)ae[W[Q]]=[],ae[W[Q]][0]=te,ae[W[Q]][1]=oe,Q++,te++;te*=2}return ae}function ee(){l=H(C,A),c=H($,O),f=H(U,M),h=H(D,N)}function z(){for(var k=1,W=2,te=1;te<=15;te++){for(var Q=k;Q<W;Q++)g[32767+Q]=te,u[32767+Q]=[],u[32767+Q][1]=te,u[32767+Q][0]=Q;for(var ae=-(W-1);ae<=-k;ae++)g[32767+ae]=te,u[32767+ae]=[],u[32767+ae][1]=te,u[32767+ae][0]=W-1+ae;k<<=1,W<<=1}}function j(){for(var k=0;k<256;k++)v[k]=19595*k,v[k+256>>0]=38470*k,v[k+512>>0]=7471*k+32768,v[k+768>>0]=-11059*k,v[k+1024>>0]=-21709*k,v[k+1280>>0]=32768*k+8421375,v[k+1536>>0]=-27439*k,v[k+1792>>0]=-5329*k}function G(k){for(var W=k[0],te=k[1]-1;te>=0;)W&1<<te&&(p|=1<<E),te--,E--,E<0&&(p==255?(y(255),y(0)):y(p),E=7,p=0)}function y(k){d.push(k)}function F(k){y(k>>8&255),y(k&255)}function X(k,W){var te,Q,ae,oe,fe,he,be,xe,P=0,q,se=8,we=64;for(q=0;q<se;++q){te=k[P],Q=k[P+1],ae=k[P+2],oe=k[P+3],fe=k[P+4],he=k[P+5],be=k[P+6],xe=k[P+7];var le=te+xe,ce=te-xe,ge=Q+be,re=Q-be,ue=ae+he,Ae=ae-he,ye=oe+fe,Ne=oe-fe,$e=le+ye,tt=le-ye,ct=ge+ue,ft=ge-ue;k[P]=$e+ct,k[P+4]=$e-ct;var wt=(ft+tt)*.707106781;k[P+2]=tt+wt,k[P+6]=tt-wt,$e=Ne+Ae,ct=Ae+re,ft=re+ce;var bt=($e-ft)*.382683433,Ht=.5411961*$e+bt,_t=1.306562965*ft+bt,kt=ct*.707106781,Et=ce+kt,St=ce-kt;k[P+5]=St+Ht,k[P+3]=St-Ht,k[P+1]=Et+_t,k[P+7]=Et-_t,P+=8}for(P=0,q=0;q<se;++q){te=k[P],Q=k[P+8],ae=k[P+16],oe=k[P+24],fe=k[P+32],he=k[P+40],be=k[P+48],xe=k[P+56];var Qr=te+xe,cr=te-xe,en=Q+be,tn=Q-be,rn=ae+he,nn=ae-he,sn=oe+fe,bs=oe-fe,Ct=Qr+sn,fr=Qr-sn,zt=en+rn,jt=en-rn;k[P]=Ct+zt,k[P+32]=Ct-zt;var an=(jt+fr)*.707106781;k[P+16]=fr+an,k[P+48]=fr-an,Ct=bs+nn,zt=nn+tn,jt=tn+cr;var on=(Ct-jt)*.382683433,ln=.5411961*Ct+on,cn=1.306562965*jt+on,fn=zt*.707106781,hn=cr+fn,un=cr-fn;k[P+40]=un+ln,k[P+24]=un-ln,k[P+8]=hn+cn,k[P+56]=hn-cn,P++}var $t;for(q=0;q<we;++q)$t=k[q]*W[q],b[q]=$t>0?$t+.5|0:$t-.5|0;return b}function ne(){F(65504),F(16),y(74),y(70),y(73),y(70),y(0),y(1),y(1),y(0),F(1),F(1),y(0),y(0)}function Y(k){if(k){F(65505),k[0]===69&&k[1]===120&&k[2]===105&&k[3]===102?F(k.length+2):(F(k.length+5+2),y(69),y(120),y(105),y(102),y(0));for(var W=0;W<k.length;W++)y(k[W])}}function J(k,W){F(65472),F(17),y(8),F(W),F(k),y(3),y(1),y(17),y(0),y(2),y(17),y(1),y(3),y(17),y(1)}function V(){F(65499),F(132),y(0);for(var k=0;k<64;k++)y(i[k]);y(1);for(var W=0;W<64;W++)y(s[W])}function R(){F(65476),F(418),y(0);for(var k=0;k<16;k++)y(C[k+1]);for(var W=0;W<=11;W++)y(A[W]);y(16);for(var te=0;te<16;te++)y(U[te+1]);for(var Q=0;Q<=161;Q++)y(M[Q]);y(1);for(var ae=0;ae<16;ae++)y($[ae+1]);for(var oe=0;oe<=11;oe++)y(O[oe]);y(17);for(var fe=0;fe<16;fe++)y(D[fe+1]);for(var he=0;he<=161;he++)y(N[he])}function B(k){typeof k>"u"||k.constructor!==Array||k.forEach(W=>{if(typeof W=="string"){F(65534);var te=W.length;F(te+2);var Q;for(Q=0;Q<te;Q++)y(W.charCodeAt(Q))}})}function ie(){F(65498),F(12),y(3),y(1),y(0),y(2),y(17),y(3),y(17),y(0),y(63),y(0)}function K(k,W,te,Q,ae){for(var oe=ae[0],fe=ae[240],he,be=16,xe=63,P=64,q=X(k,W),se=0;se<P;++se)x[I[se]]=q[se];var we=x[0]-te;te=x[0],we==0?G(Q[0]):(he=32767+we,G(Q[g[he]]),G(u[he]));for(var le=63;le>0&&x[le]==0;le--);if(le==0)return G(oe),te;for(var ce=1,ge;ce<=le;){for(var re=ce;x[ce]==0&&ce<=le;++ce);var ue=ce-re;if(ue>=be){ge=ue>>4;for(var Ae=1;Ae<=ge;++Ae)G(fe);ue=ue&15}he=32767+x[ce],G(ae[(ue<<4)+g[he]]),G(u[he]),ce++}return le!=xe&&G(oe),te}function Z(){for(var k=String.fromCharCode,W=0;W<256;W++)T[W]=k(W)}this.encode=function(k,W){var te=new Date().getTime();W&&Te(W),d=new Array,p=0,E=7,F(65496),ne(),B(k.comments),Y(k.exifBuffer),V(),J(k.width,k.height),R(),ie();var Q=0,ae=0,oe=0;p=0,E=7,this.encode.displayName="_encode_";for(var fe=k.data,he=k.width,be=k.height,xe=he*4,P=he*3,q,se=0,we,le,ce,ge,re,ue,Ae,ye;se<be;){for(q=0;q<xe;){for(ge=xe*se+q,re=ge,ue=-1,Ae=0,ye=0;ye<64;ye++)Ae=ye>>3,ue=(ye&7)*4,re=ge+Ae*xe+ue,se+Ae>=be&&(re-=xe*(se+1+Ae-be)),q+ue>=xe&&(re-=q+ue-xe+4),we=fe[re++],le=fe[re++],ce=fe[re++],w[ye]=(v[we]+v[le+256>>0]+v[ce+512>>0]>>16)-128,S[ye]=(v[we+768>>0]+v[le+1024>>0]+v[ce+1280>>0]>>16)-128,m[ye]=(v[we+1280>>0]+v[le+1536>>0]+v[ce+1792>>0]>>16)-128;Q=K(w,a,Q,l,f),ae=K(S,o,ae,c,h),oe=K(m,o,oe,c,h),q+=32}se+=8}if(E>=0){var Ne=[];Ne[1]=E+1,Ne[0]=(1<<E+1)-1,G(Ne)}if(F(65497),typeof Jt>"u")return new Uint8Array(d);return Buffer.from(d);var $e,tt};function Te(k){if(k<=0&&(k=1),k>100&&(k=100),_!=k){var W=0;k<50?W=Math.floor(5e3/k):W=Math.floor(200-k*2),L(W),_=k}}function Ge(){var k=new Date().getTime();e||(e=50),Z(),ee(),z(),j(),Te(e);var W=new Date().getTime()-k}Ge()}typeof Jt<"u"?Jt.exports=Ci:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=Ci);function Ci(e,t){typeof t>"u"&&(t=50);var r=new oo(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var Ti=ve((wl,jr)=>{var zr=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,a=1567,o=3784,l=5793,c=2896;function f(){}function h(E,w){for(var S=0,m=[],T,v,_=16;_>0&&!E[_-1];)_--;m.push({children:[],index:0});var I=m[0],C;for(T=0;T<_;T++){for(v=0;v<E[T];v++){for(I=m.pop(),I.children[I.index]=w[S];I.index>0;){if(m.length===0)throw new Error("Could not recreate Huffman Table");I=m.pop()}for(I.index++,m.push(I);m.length<=T;)m.push(C={children:[],index:0}),I.children[I.index]=C.children,I=C;S++}T+1<_&&(m.push(C={children:[],index:0}),I.children[I.index]=C.children,I=C)}return m[0].children}function u(E,w,S,m,T,v,_,I,C,A){var U=S.precision,M=S.samplesPerLine,$=S.scanLines,O=S.mcusPerLine,D=S.progressive,N=S.maxH,L=S.maxV,H=w,ee=0,z=0;function j(){if(z>0)return z--,ee>>z&1;if(ee=E[w++],ee==255){var P=E[w++];if(P)throw new Error("unexpected marker: "+(ee<<8|P).toString(16))}return z=7,ee>>>7}function G(P){for(var q=P,se;(se=j())!==null;){if(q=q[se],typeof q=="number")return q;if(typeof q!="object")throw new Error("invalid huffman sequence")}return null}function y(P){for(var q=0;P>0;){var se=j();if(se===null)return;q=q<<1|se,P--}return q}function F(P){var q=y(P);return q>=1<<P-1?q:q+(-1<<P)+1}function X(P,q){var se=G(P.huffmanTableDC),we=se===0?0:F(se);q[0]=P.pred+=we;for(var le=1;le<64;){var ce=G(P.huffmanTableAC),ge=ce&15,re=ce>>4;if(ge===0){if(re<15)break;le+=16;continue}le+=re;var ue=t[le];q[ue]=F(ge),le++}}function ne(P,q){var se=G(P.huffmanTableDC),we=se===0?0:F(se)<<C;q[0]=P.pred+=we}function Y(P,q){q[0]|=j()<<C}var J=0;function V(P,q){if(J>0){J--;return}for(var se=v,we=_;se<=we;){var le=G(P.huffmanTableAC),ce=le&15,ge=le>>4;if(ce===0){if(ge<15){J=y(ge)+(1<<ge)-1;break}se+=16;continue}se+=ge;var re=t[se];q[re]=F(ce)*(1<<C),se++}}var R=0,B;function ie(P,q){for(var se=v,we=_,le=0;se<=we;){var ce=t[se],ge=q[ce]<0?-1:1;switch(R){case 0:var re=G(P.huffmanTableAC),ue=re&15,le=re>>4;if(ue===0)le<15?(J=y(le)+(1<<le),R=4):(le=16,R=1);else{if(ue!==1)throw new Error("invalid ACn encoding");B=F(ue),R=le?2:3}continue;case 1:case 2:q[ce]?q[ce]+=(j()<<C)*ge:(le--,le===0&&(R=R==2?3:0));break;case 3:q[ce]?q[ce]+=(j()<<C)*ge:(q[ce]=B<<C,R=0);break;case 4:q[ce]&&(q[ce]+=(j()<<C)*ge);break}se++}R===4&&(J--,J===0&&(R=0))}function K(P,q,se,we,le){var ce=se/O|0,ge=se%O,re=ce*P.v+we,ue=ge*P.h+le;P.blocks[re]===void 0&&A.tolerantDecoding||q(P,P.blocks[re][ue])}function Z(P,q,se){var we=se/P.blocksPerLine|0,le=se%P.blocksPerLine;P.blocks[we]===void 0&&A.tolerantDecoding||q(P,P.blocks[we][le])}var Te=m.length,Ge,k,W,te,Q,ae;D?v===0?ae=I===0?ne:Y:ae=I===0?V:ie:ae=X;var oe=0,fe,he;Te==1?he=m[0].blocksPerLine*m[0].blocksPerColumn:he=O*S.mcusPerColumn,T||(T=he);for(var be,xe;oe<he;){for(k=0;k<Te;k++)m[k].pred=0;if(J=0,Te==1)for(Ge=m[0],Q=0;Q<T;Q++)Z(Ge,ae,oe),oe++;else for(Q=0;Q<T;Q++){for(k=0;k<Te;k++)for(Ge=m[k],be=Ge.h,xe=Ge.v,W=0;W<xe;W++)for(te=0;te<be;te++)K(Ge,ae,oe,W,te);if(oe++,oe===he)break}if(oe===he)do{if(E[w]===255&&E[w+1]!==0)break;w+=1}while(w<E.length-2);if(z=0,fe=E[w]<<8|E[w+1],fe<65280)throw new Error("marker was not found");if(fe>=65488&&fe<=65495)w+=2;else break}return w-H}function g(E,w){var S=[],m=w.blocksPerLine,T=w.blocksPerColumn,v=m<<3,_=new Int32Array(64),I=new Uint8Array(64);function C(H,ee,z){var j=w.quantizationTable,G,y,F,X,ne,Y,J,V,R,B=z,ie;for(ie=0;ie<64;ie++)B[ie]=H[ie]*j[ie];for(ie=0;ie<8;++ie){var K=8*ie;if(B[1+K]==0&&B[2+K]==0&&B[3+K]==0&&B[4+K]==0&&B[5+K]==0&&B[6+K]==0&&B[7+K]==0){R=l*B[0+K]+512>>10,B[0+K]=R,B[1+K]=R,B[2+K]=R,B[3+K]=R,B[4+K]=R,B[5+K]=R,B[6+K]=R,B[7+K]=R;continue}G=l*B[0+K]+128>>8,y=l*B[4+K]+128>>8,F=B[2+K],X=B[6+K],ne=c*(B[1+K]-B[7+K])+128>>8,V=c*(B[1+K]+B[7+K])+128>>8,Y=B[3+K]<<4,J=B[5+K]<<4,R=G-y+1>>1,G=G+y+1>>1,y=R,R=F*o+X*a+128>>8,F=F*a-X*o+128>>8,X=R,R=ne-J+1>>1,ne=ne+J+1>>1,J=R,R=V+Y+1>>1,Y=V-Y+1>>1,V=R,R=G-X+1>>1,G=G+X+1>>1,X=R,R=y-F+1>>1,y=y+F+1>>1,F=R,R=ne*s+V*i+2048>>12,ne=ne*i-V*s+2048>>12,V=R,R=Y*n+J*r+2048>>12,Y=Y*r-J*n+2048>>12,J=R,B[0+K]=G+V,B[7+K]=G-V,B[1+K]=y+J,B[6+K]=y-J,B[2+K]=F+Y,B[5+K]=F-Y,B[3+K]=X+ne,B[4+K]=X-ne}for(ie=0;ie<8;++ie){var Z=ie;if(B[8+Z]==0&&B[16+Z]==0&&B[24+Z]==0&&B[32+Z]==0&&B[40+Z]==0&&B[48+Z]==0&&B[56+Z]==0){R=l*z[ie+0]+8192>>14,B[0+Z]=R,B[8+Z]=R,B[16+Z]=R,B[24+Z]=R,B[32+Z]=R,B[40+Z]=R,B[48+Z]=R,B[56+Z]=R;continue}G=l*B[0+Z]+2048>>12,y=l*B[32+Z]+2048>>12,F=B[16+Z],X=B[48+Z],ne=c*(B[8+Z]-B[56+Z])+2048>>12,V=c*(B[8+Z]+B[56+Z])+2048>>12,Y=B[24+Z],J=B[40+Z],R=G-y+1>>1,G=G+y+1>>1,y=R,R=F*o+X*a+2048>>12,F=F*a-X*o+2048>>12,X=R,R=ne-J+1>>1,ne=ne+J+1>>1,J=R,R=V+Y+1>>1,Y=V-Y+1>>1,V=R,R=G-X+1>>1,G=G+X+1>>1,X=R,R=y-F+1>>1,y=y+F+1>>1,F=R,R=ne*s+V*i+2048>>12,ne=ne*i-V*s+2048>>12,V=R,R=Y*n+J*r+2048>>12,Y=Y*r-J*n+2048>>12,J=R,B[0+Z]=G+V,B[56+Z]=G-V,B[8+Z]=y+J,B[48+Z]=y-J,B[16+Z]=F+Y,B[40+Z]=F-Y,B[24+Z]=X+ne,B[32+Z]=X-ne}for(ie=0;ie<64;++ie){var Te=128+(B[ie]+8>>4);ee[ie]=Te<0?0:Te>255?255:Te}}p(v*T*8);for(var A,U,M=0;M<T;M++){var $=M<<3;for(A=0;A<8;A++)S.push(new Uint8Array(v));for(var O=0;O<m;O++){C(w.blocks[M][O],I,_);var D=0,N=O<<3;for(U=0;U<8;U++){var L=S[$+U];for(A=0;A<8;A++)L[N+A]=I[D++]}}}return S}function b(E){return E<0?0:E>255?255:E}f.prototype={load:function(w){var S=new XMLHttpRequest;S.open("GET",w,!0),S.responseType="arraybuffer",S.onload=(function(){var m=new Uint8Array(S.response||S.mozResponseArrayBuffer);this.parse(m),this.onload&&this.onload()}).bind(this),S.send(null)},parse:function(w){var S=this.opts.maxResolutionInMP*1e3*1e3,m=0,T=w.length;function v(){var re=w[m]<<8|w[m+1];return m+=2,re}function _(){var re=v(),ue=w.subarray(m,m+re-2);return m+=ue.length,ue}function I(re){var ue=1,Ae=1,ye,Ne;for(Ne in re.components)re.components.hasOwnProperty(Ne)&&(ye=re.components[Ne],ue<ye.h&&(ue=ye.h),Ae<ye.v&&(Ae=ye.v));var $e=Math.ceil(re.samplesPerLine/8/ue),tt=Math.ceil(re.scanLines/8/Ae);for(Ne in re.components)if(re.components.hasOwnProperty(Ne)){ye=re.components[Ne];var ct=Math.ceil(Math.ceil(re.samplesPerLine/8)*ye.h/ue),ft=Math.ceil(Math.ceil(re.scanLines/8)*ye.v/Ae),wt=$e*ye.h,bt=tt*ye.v,Ht=bt*wt,_t=[];p(Ht*256);for(var kt=0;kt<bt;kt++){for(var Et=[],St=0;St<wt;St++)Et.push(new Int32Array(64));_t.push(Et)}ye.blocksPerLine=ct,ye.blocksPerColumn=ft,ye.blocks=_t}re.maxH=ue,re.maxV=Ae,re.mcusPerLine=$e,re.mcusPerColumn=tt}var C=null,A=null,U=null,M,$,O=[],D=[],N=[],L=[],H=v(),ee=-1;if(this.comments=[],H!=65496)throw new Error("SOI not found");for(H=v();H!=65497;){var z,j,G;switch(H){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var y=_();if(H===65534){var F=String.fromCharCode.apply(null,y);this.comments.push(F)}H===65504&&y[0]===74&&y[1]===70&&y[2]===73&&y[3]===70&&y[4]===0&&(C={version:{major:y[5],minor:y[6]},densityUnits:y[7],xDensity:y[8]<<8|y[9],yDensity:y[10]<<8|y[11],thumbWidth:y[12],thumbHeight:y[13],thumbData:y.subarray(14,14+3*y[12]*y[13])}),H===65505&&y[0]===69&&y[1]===120&&y[2]===105&&y[3]===102&&y[4]===0&&(this.exifBuffer=y.subarray(5,y.length)),H===65518&&y[0]===65&&y[1]===100&&y[2]===111&&y[3]===98&&y[4]===101&&y[5]===0&&(A={version:y[6],flags0:y[7]<<8|y[8],flags1:y[9]<<8|y[10],transformCode:y[11]});break;case 65499:for(var X=v(),ne=X+m-2;m<ne;){var Y=w[m++];p(256);var J=new Int32Array(64);if(Y>>4===0)for(j=0;j<64;j++){var V=t[j];J[V]=w[m++]}else if(Y>>4===1)for(j=0;j<64;j++){var V=t[j];J[V]=v()}else throw new Error("DQT: invalid table spec");O[Y&15]=J}break;case 65472:case 65473:case 65474:v(),M={},M.extended=H===65473,M.progressive=H===65474,M.precision=w[m++],M.scanLines=v(),M.samplesPerLine=v(),M.components={},M.componentsOrder=[];var R=M.scanLines*M.samplesPerLine;if(R>S){var B=Math.ceil((R-S)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${B}MP`)}var ie=w[m++],K,Z=0,Te=0;for(z=0;z<ie;z++){K=w[m];var Ge=w[m+1]>>4,k=w[m+1]&15,W=w[m+2];if(Ge<=0||k<=0)throw new Error("Invalid sampling factor, expected values above 0");M.componentsOrder.push(K),M.components[K]={h:Ge,v:k,quantizationIdx:W},m+=3}I(M),D.push(M);break;case 65476:var te=v();for(z=2;z<te;){var Q=w[m++],ae=new Uint8Array(16),oe=0;for(j=0;j<16;j++,m++)oe+=ae[j]=w[m];p(16+oe);var fe=new Uint8Array(oe);for(j=0;j<oe;j++,m++)fe[j]=w[m];z+=17+oe,(Q>>4===0?L:N)[Q&15]=h(ae,fe)}break;case 65501:v(),$=v();break;case 65500:v(),v();break;case 65498:var he=v(),be=w[m++],xe=[],P;for(z=0;z<be;z++){P=M.components[w[m++]];var q=w[m++];P.huffmanTableDC=L[q>>4],P.huffmanTableAC=N[q&15],xe.push(P)}var se=w[m++],we=w[m++],le=w[m++],ce=u(w,m,M,xe,$,se,we,le>>4,le&15,this.opts);m+=ce;break;case 65535:w[m]!==255&&m--;break;default:if(w[m-3]==255&&w[m-2]>=192&&w[m-2]<=254){m-=3;break}else if(H===224||H==225){if(ee!==-1)throw new Error(`first unknown JPEG marker at offset ${ee.toString(16)}, second unknown JPEG marker ${H.toString(16)} at offset ${(m-1).toString(16)}`);ee=m-1;let re=v();if(w[m+re-2]===255){m+=re-2;break}}throw new Error("unknown JPEG marker "+H.toString(16))}H=v()}if(D.length!=1)throw new Error("only single frame JPEGs supported");for(var z=0;z<D.length;z++){var ge=D[z].components;for(var j in ge)ge[j].quantizationTable=O[ge[j].quantizationIdx],delete ge[j].quantizationIdx}this.width=M.samplesPerLine,this.height=M.scanLines,this.jfif=C,this.adobe=A,this.components=[];for(var z=0;z<M.componentsOrder.length;z++){var P=M.components[M.componentsOrder[z]];this.components.push({lines:g(M,P),scaleX:P.h/M.maxH,scaleY:P.v/M.maxV})}},getData:function(w,S){var m=this.width/w,T=this.height/S,v,_,I,C,A,U,M,$,O,D,N=0,L,H,ee,z,j,G,y,F,X,ne,Y,J=w*S*this.components.length;p(J);var V=new Uint8Array(J);switch(this.components.length){case 1:for(v=this.components[0],D=0;D<S;D++)for(A=v.lines[0|D*v.scaleY*T],O=0;O<w;O++)L=A[0|O*v.scaleX*m],V[N++]=L;break;case 2:for(v=this.components[0],_=this.components[1],D=0;D<S;D++)for(A=v.lines[0|D*v.scaleY*T],U=_.lines[0|D*_.scaleY*T],O=0;O<w;O++)L=A[0|O*v.scaleX*m],V[N++]=L,L=U[0|O*_.scaleX*m],V[N++]=L;break;case 3:for(Y=!0,this.adobe&&this.adobe.transformCode?Y=!0:typeof this.opts.colorTransform<"u"&&(Y=!!this.opts.colorTransform),v=this.components[0],_=this.components[1],I=this.components[2],D=0;D<S;D++)for(A=v.lines[0|D*v.scaleY*T],U=_.lines[0|D*_.scaleY*T],M=I.lines[0|D*I.scaleY*T],O=0;O<w;O++)Y?(L=A[0|O*v.scaleX*m],H=U[0|O*_.scaleX*m],ee=M[0|O*I.scaleX*m],F=b(L+1.402*(ee-128)),X=b(L-.3441363*(H-128)-.71413636*(ee-128)),ne=b(L+1.772*(H-128))):(F=A[0|O*v.scaleX*m],X=U[0|O*_.scaleX*m],ne=M[0|O*I.scaleX*m]),V[N++]=F,V[N++]=X,V[N++]=ne;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(Y=!1,this.adobe&&this.adobe.transformCode?Y=!0:typeof this.opts.colorTransform<"u"&&(Y=!!this.opts.colorTransform),v=this.components[0],_=this.components[1],I=this.components[2],C=this.components[3],D=0;D<S;D++)for(A=v.lines[0|D*v.scaleY*T],U=_.lines[0|D*_.scaleY*T],M=I.lines[0|D*I.scaleY*T],$=C.lines[0|D*C.scaleY*T],O=0;O<w;O++)Y?(L=A[0|O*v.scaleX*m],H=U[0|O*_.scaleX*m],ee=M[0|O*I.scaleX*m],z=$[0|O*C.scaleX*m],j=255-b(L+1.402*(ee-128)),G=255-b(L-.3441363*(H-128)-.71413636*(ee-128)),y=255-b(L+1.772*(H-128))):(j=A[0|O*v.scaleX*m],G=U[0|O*_.scaleX*m],y=M[0|O*I.scaleX*m],z=$[0|O*C.scaleX*m]),V[N++]=255-j,V[N++]=255-G,V[N++]=255-y,V[N++]=255-z;break;default:throw new Error("Unsupported color mode")}return V},copyToImageData:function(w,S){var m=w.width,T=w.height,v=w.data,_=this.getData(m,T),I=0,C=0,A,U,M,$,O,D,N,L,H;switch(this.components.length){case 1:for(U=0;U<T;U++)for(A=0;A<m;A++)M=_[I++],v[C++]=M,v[C++]=M,v[C++]=M,S&&(v[C++]=255);break;case 3:for(U=0;U<T;U++)for(A=0;A<m;A++)N=_[I++],L=_[I++],H=_[I++],v[C++]=N,v[C++]=L,v[C++]=H,S&&(v[C++]=255);break;case 4:for(U=0;U<T;U++)for(A=0;A<m;A++)O=_[I++],D=_[I++],M=_[I++],$=_[I++],N=255-b(O*(1-$/255)+$),L=255-b(D*(1-$/255)+$),H=255-b(M*(1-$/255)+$),v[C++]=N,v[C++]=L,v[C++]=H,S&&(v[C++]=255);break;default:throw new Error("Unsupported color mode")}}};var x=0,d=0;function p(E=0){var w=x+E;if(w>d){var S=Math.ceil((w-d)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${S}MB`)}x=w}return f.resetMaxMemoryUsage=function(E){x=0,d=E},f.getBytesAllocated=function(){return x},f.requestMemoryAllocation=p,f})();typeof jr<"u"?jr.exports=Mi:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=Mi);function Mi(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new zr;s.opts=n,zr.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var a=n.formatAsRGBA?4:3,o=s.width*s.height*a;try{zr.requestMemoryAllocation(o);var l={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(o):Buffer.alloc(o)};s.comments.length>0&&(l.comments=s.comments)}catch(c){throw c instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+o):c instanceof ReferenceError&&c.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):c}return s.copyToImageData(l,n.formatAsRGBA),l}});var Fi=ve((bl,Li)=>{var lo=Ii(),co=Ti();Li.exports={encode:lo,decode:co}});var Pi=ve($r=>{"use strict";function fo(e,t,r,s){var i=0,s=s===void 0?{}:s,a=s.loop===void 0?null:s.loop,o=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function l(d){var p=d.length;if(p<2||p>256||p&p-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return p}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var c=0,f=0;if(o!==null){for(var h=l(o);h>>=1;)++c;if(h=1<<c,--c,s.background!==void 0){if(f=s.background,f>=h)throw new Error("Background index out of range.");if(f===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(o!==null?128:0)|c,e[i++]=f,e[i++]=0,o!==null)for(var u=0,g=o.length;u<g;++u){var b=o[u];e[i++]=b>>16&255,e[i++]=b>>8&255,e[i++]=b&255}if(a!==null){if(a<0||a>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=a&255,e[i++]=a>>8&255,e[i++]=0}var x=!1;this.addFrame=function(d,p,E,w,S,m){if(x===!0&&(--i,x=!1),m=m===void 0?{}:m,d<0||p<0||d>65535||p>65535)throw new Error("x/y invalid.");if(E<=0||w<=0||E>65535||w>65535)throw new Error("Width/Height invalid.");if(S.length<E*w)throw new Error("Not enough pixels for the frame size.");var T=!0,v=m.palette;if(v==null&&(T=!1,v=o),v==null)throw new Error("Must supply either a local or global palette.");for(var _=l(v),I=0;_>>=1;)++I;_=1<<I;var C=m.delay===void 0?0:m.delay,A=m.disposal===void 0?0:m.disposal;if(A<0||A>3)throw new Error("Disposal out of range.");var U=!1,M=0;if(m.transparent!==void 0&&m.transparent!==null&&(U=!0,M=m.transparent,M<0||M>=_))throw new Error("Transparent color index.");if((A!==0||U||C!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=A<<2|(U===!0?1:0),e[i++]=C&255,e[i++]=C>>8&255,e[i++]=M,e[i++]=0),e[i++]=44,e[i++]=d&255,e[i++]=d>>8&255,e[i++]=p&255,e[i++]=p>>8&255,e[i++]=E&255,e[i++]=E>>8&255,e[i++]=w&255,e[i++]=w>>8&255,e[i++]=T===!0?128|I-1:0,T===!0)for(var $=0,O=v.length;$<O;++$){var D=v[$];e[i++]=D>>16&255,e[i++]=D>>8&255,e[i++]=D&255}return i=ho(e,i,I<2?2:I,S),i},this.end=function(){return x===!1&&(e[i++]=59,x=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(d){e=d},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(d){i=d}}function ho(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,a=s-1,o=s+1,l=o+1,c=r+1,f=0,h=0;function u(m){for(;f>=m;)e[t++]=h&255,h>>=8,f-=8,t===i+256&&(e[i]=255,i=t++)}function g(m){h|=m<<f,f+=c,u(8)}var b=n[0]&a,x={};g(s);for(var d=1,p=n.length;d<p;++d){var E=n[d]&a,w=b<<8|E,S=x[w];if(S===void 0){for(h|=b<<f,f+=c;f>=8;)e[t++]=h&255,h>>=8,f-=8,t===i+256&&(e[i]=255,i=t++);l===4096?(g(s),l=o+1,c=r+1,x={}):(l>=1<<c&&++c,x[w]=l++),b=E}else b=S}return g(b),g(o),u(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function uo(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,a=i&7,o=1<<a+1,l=e[t++];e[t++];var c=null,f=null;s&&(c=t,f=o,t+=o*3);var h=!0,u=[],g=0,b=null,x=0,d=null;for(this.width=r,this.height=n;h&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,d=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var E=e[t++];g=e[t++]|e[t++]<<8,b=e[t++],(E&1)===0&&(b=null),x=E>>2&7,t++;break;case 254:for(;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var w=e[t++]|e[t++]<<8,S=e[t++]|e[t++]<<8,m=e[t++]|e[t++]<<8,T=e[t++]|e[t++]<<8,v=e[t++],_=v>>7,I=v>>6&1,C=v&7,A=1<<C+1,U=c,M=f,$=!1;if(_){var $=!0;U=t,M=A,t+=A*3}var O=t;for(t++;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}u.push({x:w,y:S,width:m,height:T,has_local_palette:$,palette_offset:U,palette_size:M,data_offset:O,data_length:t-O,transparent_index:b,interlaced:!!I,delay:g,disposal:x});break;case 59:h=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return u.length},this.loopCount=function(){return d},this.frameInfo=function(D){if(D<0||D>=u.length)throw new Error("Frame index out of range.");return u[D]},this.decodeAndBlitFrameBGRA=function(D,N){var L=this.frameInfo(D),H=L.width*L.height,ee=new Uint8Array(H);Bi(e,L.data_offset,ee,H);var z=L.palette_offset,j=L.transparent_index;j===null&&(j=256);var G=L.width,y=r-G,F=G,X=(L.y*r+L.x)*4,ne=((L.y+L.height)*r+L.x)*4,Y=X,J=y*4;L.interlaced===!0&&(J+=r*4*7);for(var V=8,R=0,B=ee.length;R<B;++R){var ie=ee[R];if(F===0&&(Y+=J,F=G,Y>=ne&&(J=y*4+r*4*(V-1),Y=X+(G+y)*(V<<1),V>>=1)),ie===j)Y+=4;else{var K=e[z+ie*3],Z=e[z+ie*3+1],Te=e[z+ie*3+2];N[Y++]=Te,N[Y++]=Z,N[Y++]=K,N[Y++]=255}--F}},this.decodeAndBlitFrameRGBA=function(D,N){var L=this.frameInfo(D),H=L.width*L.height,ee=new Uint8Array(H);Bi(e,L.data_offset,ee,H);var z=L.palette_offset,j=L.transparent_index;j===null&&(j=256);var G=L.width,y=r-G,F=G,X=(L.y*r+L.x)*4,ne=((L.y+L.height)*r+L.x)*4,Y=X,J=y*4;L.interlaced===!0&&(J+=r*4*7);for(var V=8,R=0,B=ee.length;R<B;++R){var ie=ee[R];if(F===0&&(Y+=J,F=G,Y>=ne&&(J=y*4+r*4*(V-1),Y=X+(G+y)*(V<<1),V>>=1)),ie===j)Y+=4;else{var K=e[z+ie*3],Z=e[z+ie*3+1],Te=e[z+ie*3+2];N[Y++]=K,N[Y++]=Z,N[Y++]=Te,N[Y++]=255}--F}}}function Bi(e,t,r,n){for(var i=e[t++],s=1<<i,a=s+1,o=a+1,l=i+1,c=(1<<l)-1,f=0,h=0,u=0,g=e[t++],b=new Int32Array(4096),x=null;;){for(;f<16&&g!==0;)h|=e[t++]<<f,f+=8,g===1?g=e[t++]:--g;if(f<l)break;var d=h&c;if(h>>=l,f-=l,d===s){o=a+1,l=i+1,c=(1<<l)-1,x=null;continue}else if(d===a)break;for(var p=d<o?d:x,E=0,w=p;w>s;)w=b[w]>>8,++E;var S=w,m=u+E+(p!==d?1:0);if(m>n){console.log("Warning, gif stream longer than expected.");return}r[u++]=S,u+=E;var T=u;for(p!==d&&(r[u++]=S),w=p;E--;)w=b[w],r[--T]=w&255,w>>=8;x!==null&&o<4096&&(b[o++]=x<<8|S,o>=c+1&&l<12&&(++l,c=c<<1|1)),x=d}return u!==n&&console.log("Warning, gif stream shorter than expected."),r}try{$r.GifWriter=fo,$r.GifReader=uo}catch{}});import Me from"node:fs";import Bo from"node:os";import ke from"node:path";import Po from"node:readline/promises";import{fileURLToPath as Do}from"node:url";import At from"node:crypto";import pe from"node:fs";import Is from"node:os";import De from"node:path";import{pathToFileURL as Ms}from"node:url";var pn=1,rt=8*1024*1024,ht=64*1024*1024,Mt=512,gn=["\u5F00\u5FC3\u5927\u7B11","\u53EF\u7231\u5356\u840C","\u7591\u60D1\u601D\u8003","\u65E0\u8BED\u5410\u69FD","\u9707\u60CA\u79BB\u8C31","\u70B9\u8D5E\u6536\u5230","\u59D4\u5C48\u5D29\u6E83","\u8C03\u4F83\u9634\u9633","\u6577\u884D\u6478\u9C7C","\u65E5\u5E38\u53CD\u5E94"];function it(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||De.join(Is.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return De.resolve(t)}function nt(e){return!Buffer.isBuffer(e)||e.length<12?null:e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e[0]===82&&e[1]===73&&e[2]===70&&e[3]===70&&e[8]===87&&e[9]===69&&e[10]===66&&e[11]===80?"webp":null}function Ts(e){switch(e){case"png":return"image/png";case"jpg":return"image/jpeg";case"gif":return"image/gif";case"webp":return"image/webp";default:return"application/octet-stream"}}function ur(e){let t=String(e??"").trim().replace(/^:+|:+$/g,"").replace(/[\r\n\t\0<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("\u8868\u60C5\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A");return t.length>32?t.slice(0,32).trim():t}function Yt(e){return At.createHash("sha256").update(e).digest("hex")}function mn(e){let t=new SharedArrayBuffer(4);Atomics.wait(new Int32Array(t),0,0,e)}function We(e,t){pe.mkdirSync(De.dirname(e),{recursive:!0});let r=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;pe.writeFileSync(r,t);let n=null;for(let i=0;i<10;i++)try{pe.renameSync(r,e),n=null;break}catch(s){if(n=s,s&&(s.code==="EPERM"||s.code==="EBUSY"||s.code==="EACCES")){mn(35*(i+1));continue}break}if(n){try{pe.unlinkSync(r)}catch{}throw n}}function Ls(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function He(e,t,{timeoutMs:r=8e3}={}){pe.mkdirSync(De.dirname(e),{recursive:!0});let n=`${process.pid}-${Date.now()}-${At.randomBytes(4).toString("hex")}`,i=null,s=Date.now()+r;for(;i===null;)try{i=pe.openSync(e,"wx"),pe.writeSync(i,`${process.pid}
${Date.now()}
${n}
`)}catch(a){if(a?.code!=="EEXIST")throw a;try{let o=pe.statSync(e),l=Date.now()-o.mtimeMs,c=0;try{let b=pe.readFileSync(e,"utf8").split(/\r?\n/,1)[0];c=Number.parseInt(b,10)}catch{}let h=Number.isInteger(c)&&c>0&&!Ls(c)&&l>250,u=(!Number.isInteger(c)||c<=0)&&l>15e3,g=l>12e4;if(h||u||g){pe.unlinkSync(e);continue}}catch{}if(Date.now()>s)throw new Error("\u56FE\u5E93\u9501\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");mn(25)}try{return t()}finally{try{pe.closeSync(i)}catch{}try{pe.readFileSync(e,"utf8").includes(n)&&pe.unlinkSync(e)}catch{}}}var It=class{constructor(t){this.dataDir=it(t),this.indexPath=De.join(this.dataDir,"library.json"),this.fingerprintsPath=De.join(this.dataDir,"fingerprints.json"),this.mediaDir=De.join(this.dataDir,"media"),this.batchesDir=De.join(this.dataDir,"batches"),this.exportsDir=De.join(this.dataDir,"exports"),this.lockPath=De.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,this._ensureDirs()}_ensureDirs(){pe.mkdirSync(this.mediaDir,{recursive:!0}),pe.mkdirSync(this.batchesDir,{recursive:!0}),pe.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:pn,updatedAt:new Date().toISOString(),prefs:{surface:"auto",density:"cozy",clickMode:"attach"},stickers:[]}}getPrefs(){return{surface:"auto",density:"cozy",clickMode:"attach",...this.readIndex().prefs||{}}}savePrefs(t={}){return He(this.lockPath,()=>{let r=this.readIndex({fresh:!0});return r.prefs={surface:"auto",density:"cozy",clickMode:"attach",...r.prefs||{},...t},this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,a=new Map,o={},l=0,c=0,f=0,h=0;for(let u of t.stickers)i.set(u.id,u),s.set(u.name,u),u.hash&&!a.has(u.hash)&&a.set(u.hash,u),o[u.category]=(o[u.category]||0)+1,u.animated&&l++,u.annotated&&c++,u.pendingTag&&f++,u.pinned&&h++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:a,stats:{total:t.stickers.length,animated:l,annotated:c,pendingTag:f,pinned:h,categories:o}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=pe.statSync(this.indexPath)}catch{return this._rebuildCache(this._emptyIndex(),-1,-1)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;try{let i=pe.readFileSync(this.indexPath,"utf8"),s=JSON.parse(i);return!s||!Array.isArray(s.stickers)?this._rebuildCache(this._emptyIndex(),n.mtimeMs,n.size):this._rebuildCache(s,n.mtimeMs,n.size)}catch{return this._rebuildCache(this._emptyIndex(),n.mtimeMs,n.size)}}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=pn,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);We(this.indexPath,r);let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=pe.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!pe.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(pe.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){We(this.fingerprintsPath,JSON.stringify(t))}mediaPathFor(t){return De.join(this.mediaDir,`${t.hash}.${t.ext}`)}mediaUriFor(t){return Ms(this.mediaPathFor(t)).href}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll(){return this._loadCache().doc.stickers}getById(t){return this._loadCache().byId.get(t)||null}getByName(t){let r=String(t??"").trim().replace(/^:+|:+$/g,"");return this._loadCache().byName.get(r)||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!pe.existsSync(r))throw new Error(`\u627E\u4E0D\u5230\u672C\u5730\u5A92\u4F53\u6587\u4EF6: ${t.name}`);return pe.readFileSync(r)}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${Ts(t.ext)};base64,${i.toString("base64")}`,a=s.length,o=32*1024*1024;if(a<4*1024*1024){for(;(this._mediaLruBytes+a>o||this._mediaLru.size>=256)&&this._mediaLru.size>0;){let l=this._mediaLru.keys().next().value,c=this._mediaLru.get(l);this._mediaLru.delete(l),this._mediaLruBytes-=c?c.length:0}this._mediaLru.set(r,s),this._mediaLruBytes+=a}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,useCount:Number(t.useCount||0),token:`:${t.name}:`,original:r,reply:this.formatReply(t)}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(a=>a.id!==n).map(a=>a.name.toLowerCase())),s=ur(r);if(!i.has(s.toLowerCase()))return s;for(let a=2;a<1e4;a++){let o=`_${a}`,l=s.slice(0,Math.max(1,32-o.length))+o;if(!i.has(l.toLowerCase()))return l}return`stk_${At.randomBytes(4).toString("hex")}`}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:He(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let u of r.stickers)n.set(u.name.toLowerCase(),u),i.add(u.id),u.hash&&!s.has(u.hash)&&s.set(u.hash,u);let a=this.readFingerprints(),o=!1,l=[],c=[],f=[],h=new Date().toISOString();for(let u of t)try{let{name:g,category:b="\u65E5\u5E38\u53CD\u5E94",keywords:x="",buffer:d,meta:p={},annotated:E=!1,pendingTag:w=!1,dedupeByHash:S=!0,autoRename:m=!0}=u;if(!Buffer.isBuffer(d)||d.length===0)throw new Error("\u56FE\u7247\u6570\u636E\u4E3A\u7A7A");if(d.length>rt)throw new Error(`\u5355\u5F20\u8868\u60C5\u4E0D\u80FD\u8D85\u8FC7 ${Math.round(rt/1024/1024)} MiB`);let T=p.ext||nt(d);if(!T)throw new Error("\u4EC5\u652F\u6301 PNG\u3001JPEG\u3001GIF \u6216 WebP \u56FE\u7247\u683C\u5F0F");let v=u.hash||Yt(d);if(S&&s.has(v)){c.push(s.get(v));continue}let _=ur(g||(m?`\u8868\u60C5_${v.slice(0,6)}`:"")),I=n.get(_.toLowerCase());if(I){if(!m){if(I.hash===v){c.push(I);continue}throw new Error(`\u5DF2\u5B58\u5728\u540C\u540D\u8868\u60C5\u300C${_}\u300D\uFF0C\u8BF7\u6362\u4E2A\u540D\u79F0`)}let M=null;for(let $=2;$<1e4;$++){let O=`_${$}`,D=_.slice(0,Math.max(1,32-O.length))+O;if(!n.has(D.toLowerCase())){M=D;break}}_=M||`stk_${At.randomBytes(4).toString("hex")}`}let C=De.join(this.mediaDir,`${v}.${T}`);pe.existsSync(C)||We(C,d);let A=`stk_${v.slice(0,12)}`;i.has(A)&&(A=`stk_${v.slice(0,8)}_${At.randomBytes(2).toString("hex")}`);let U={id:A,name:_,category:String(b||"\u65E5\u5E38\u53CD\u5E94").trim().slice(0,40)||"\u65E5\u5E38\u53CD\u5E94",keywords:String(x||"").trim().slice(0,500),hash:v,dhash:p.dhash||null,ext:T,animated:!!(p.animated??T==="gif"),width:Number(p.width||0),height:Number(p.height||0),bytes:d.length,annotated:!!E,pendingTag:!!w,pinned:!1,useCount:0,createdAt:h,updatedAt:h};r.stickers.push(U),n.set(_.toLowerCase(),U),i.add(A),s.set(v,U),l.push(U),p.fingerprint&&(a[v]=p.fingerprint,o=!0)}catch(g){f.push(g.message)}return l.length>0&&this._writeIndex(r),o&&this.writeFingerprints(a),{added:l,duplicates:c,errors:f}})}updateSticker(t,{newName:r,category:n,keywords:i,annotated:s=!0,pendingTag:a}={}){return He(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),l=String(t??"").trim().replace(/^:+|:+$/g,""),c=o.stickers.findIndex(x=>x.id===l||x.name===l);if(c===-1)throw new Error(`\u672A\u627E\u5230\u8868\u60C5\u300C${l}\u300D`);let f=o.stickers[c],h=f.name,u=f.name;if(r!==void 0&&String(r).trim()&&(u=ur(r),u.toLowerCase()!==f.name.toLowerCase()&&o.stickers.find(d=>d.id!==f.id&&d.name.toLowerCase()===u.toLowerCase())))throw new Error(`\u5DF2\u5B58\u5728\u540D\u4E3A\u300C${u}\u300D\u7684\u8868\u60C5\uFF0C\u8BF7\u6362\u4E00\u4E2A\u6697\u53F7\u540D`);let g=n!==void 0?String(n).trim().slice(0,40)||"\u65E5\u5E38\u53CD\u5E94":f.category,b=i!==void 0?String(i).trim().slice(0,500):f.keywords;return f.name=u,f.category=g,f.keywords=b,s!==void 0&&(f.annotated=!!s),a!==void 0?f.pendingTag=!!a:b.length>0&&(f.pendingTag=!1),f.updatedAt=new Date().toISOString(),this._writeIndex(o),{oldName:h,sticker:f}})}applyBatchTags(t,{markAnnotated:r=!1}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[]}:He(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),i=0,s=[];for(let a of t){let o=String(a?.id||a?.name||"").trim().replace(/^:+|:+$/g,""),l=n.stickers.find(c=>c.id===o||c.name===o);if(!l){s.push(`\u672A\u627E\u5230\u6761\u76EE: ${o}`);continue}try{a.name&&String(a.name).trim()&&(l.name=this._allocateUniqueName(n.stickers,a.name,l.id)),a.category&&String(a.category).trim()&&(l.category=String(a.category).trim().slice(0,40)),a.keywords!==void 0&&(l.keywords=String(a.keywords).trim().slice(0,500)),l.pendingTag=!1,r&&(l.annotated=!0),l.updatedAt=new Date().toISOString(),i++}catch(c){s.push(`${o}: ${c.message}`)}}return i>0&&this._writeIndex(n),{updated:i,errors:s}})}togglePin(t){return He(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=String(t??"").trim().replace(/^:+|:+$/g,""),i=r.stickers.find(s=>s.id===n||s.name===n);if(!i)throw new Error(`\u672A\u627E\u5230\u8868\u60C5\u300C${n}\u300D`);return i.pinned=!i.pinned,i.updatedAt=new Date().toISOString(),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=String(t??"").trim().replace(/^:+|:+$/g,"");if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return He(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=i.stickers.find(a=>a.id===n||a.name===n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{He(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,a]of t){let o=r.stickers.find(l=>l.id===s);o&&(o.useCount=(o.useCount||0)+a,o.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t){return He(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=String(t??"").trim().replace(/^:+|:+$/g,""),i=r.stickers.findIndex(o=>o.id===n||o.name===n);if(i===-1)throw new Error(`\u672A\u627E\u5230\u8868\u60C5\u300C${n}\u300D`);let[s]=r.stickers.splice(i,1);if(this._writeIndex(r),!r.stickers.some(o=>o.hash===s.hash&&o.ext===s.ext)){this._mediaLru.delete(`${s.hash}.${s.ext}`);try{pe.unlinkSync(this.mediaPathFor(s))}catch{}try{let o=this.readFingerprints();o[s.hash]&&(delete o[s.hash],this.writeFingerprints(o))}catch{}}return s})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}ensureStarterSeeded(t){if(!t||pe.existsSync(this.indexPath))return!1;let r=De.join(t,"assets","starter","welcome_sticker.png");return pe.existsSync(r)?He(this.lockPath,()=>{if(pe.existsSync(this.indexPath))return!1;let n=pe.readFileSync(r),i=nt(n);if(!i)return!1;let s=Yt(n),a=De.join(this.mediaDir,`${s}.${i}`);pe.existsSync(a)||We(a,n);let o=new Date().toISOString(),l=this._emptyIndex();return l.seededStarter=!0,l.stickers.push({id:`stk_${s.slice(0,12)}`,name:"\u5FEB\u4F20\u4F60\u7684\u56FE",category:"\u65E5\u5E38\u53CD\u5E94",keywords:"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1",hash:s,dhash:null,ext:i,animated:!1,width:256,height:256,bytes:n.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:o,updatedAt:o}),this._writeIndex(l),!0}):!1}};import yo from"node:crypto";import Ot from"node:fs";import Ke from"node:path";import{createRequire as Fs}from"module";var Bs=Fs("/"),dt,Ps,Ds;try{dt=Bs("worker_threads"),Ps=dt.Worker,Ds=dt.isMarkedAsUntransferable}catch{}var me=Uint8Array,Oe=Uint16Array,kr=Int32Array,Wt=new me([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Vt=new me([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xr=new me([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_n=function(e,t){for(var r=new Oe(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new kr(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},dt=_n(Wt,2),kn=dt.b,vr=dt.r;kn[28]=258,vr[258]=28;var En=_n(Vt,0),Os=En.b,xn=En.r,yr=new Oe(32768);for(de=0;de<32768;++de)Ve=(de&43690)>>1|(de&21845)<<1,Ve=(Ve&52428)>>2|(Ve&13107)<<2,Ve=(Ve&61680)>>4|(Ve&3855)<<4,yr[de]=((Ve&65280)>>8|(Ve&255)<<8)>>1;var Ve,de,Ye=(function(e,t,r){for(var n=e.length,i=0,s=new Oe(t);i<n;++i)e[i]&&++s[e[i]-1];var a=new Oe(t);for(i=1;i<t;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(r){o=new Oe(1<<t);var l=15-t;for(i=0;i<n;++i)if(e[i])for(var c=i<<4|e[i],f=t-e[i],h=a[e[i]-1]++<<f,u=h|(1<<f)-1;h<=u;++h)o[yr[h]>>l]=c}else for(o=new Oe(n),i=0;i<n;++i)e[i]&&(o[i]=yr[a[e[i]-1]++]>>15-e[i]);return o}),Ze=new me(288);for(de=0;de<144;++de)Ze[de]=8;var de;for(de=144;de<256;++de)Ze[de]=9;var de;for(de=256;de<280;++de)Ze[de]=7;var de;for(de=280;de<288;++de)Ze[de]=8;var de,Bt=new me(32);for(de=0;de<32;++de)Bt[de]=5;var de,Rs=Ye(Ze,9,0),Ns=Ye(Ze,9,1),Us=Ye(Bt,5,0),Gs=Ye(Bt,5,1),dr=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},ze=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},pr=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},Er=function(e){return(e+7)/8|0},pt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new me(e.subarray(t,r))};var Hs=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],_e=function(e,t,r){var n=new Error(t||Hs[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,_e),!r)throw n;return n},zs=function(e,t,r,n){var i=e.length,s=n?n.length:0,a=i*8,o=!r,l=t.i,c=o||l!=2,f=t.f||0,h=t.p||0,u=t.b||0,g=t.l,b=t.d,x=t.m,d=t.n;if(!i||f&&!g)return o?new me(0):r.subarray(0,t.b||0);o&&(r=new me(i*3));var p=function(R){var B=r.length;if(R>B){var ie=new me(Math.max(B*2,R));ie.set(r),r=ie}};do{if(!g){f=ze(e,h,1);var E=ze(e,h+1,3);if(h+=3,E)if(E==1)g=Ns,b=Gs,x=9,d=5;else if(E==2){var T=ze(e,h,31)+257,v=ze(e,h+10,15)+4,_=T+ze(e,h+5,31)+1;h+=14;for(var I=new me(_),C=new me(19),A=0;A<v;++A)C[xr[A]]=ze(e,h+A*3,7);h+=v*3;for(var U=dr(C),M=(1<<U)-1,$=Ye(C,U,1),A=0;A<_;){var O=$[ze(e,h,M)];h+=O&15;var w=O>>4;if(w<16)I[A++]=w;else{var D=0,N=0;for(w==16?(N=3+ze(e,h,3),h+=2,D=I[A-1]):w==17?(N=3+ze(e,h,7),h+=3):w==18&&(N=11+ze(e,h,127),h+=7);N--;)I[A++]=D}}var L=I.subarray(0,T),H=I.subarray(T);x=dr(L),d=dr(H),g=Ye(L,x,1),b=Ye(H,d,1)}else _e(1);else{var w=Er(h)+4,S=e[w-4]|e[w-3]<<8,m=w+S;if(m>i){l&&_e(0);break}c&&p(u+S),r.set(e.subarray(w,Math.min(m,w+r.length-u)),u),t.b=u+=S,t.p=h=m*8,t.f=f;continue}if(h>a){l&&_e(0);break}}c&&p(u+131072);for(var ee=(1<<x)-1,z=(1<<d)-1,j=h;;j=h){var D=g[pr(e,h)&ee],G=D>>4;if(h+=D&15,h>a){l&&_e(0);break}if(D||_e(2),G<256)r[u++]=G;else if(G==256){j=h,g=null;break}else{var y=G-254;if(G>264){var A=G-257,F=Wt[A];y=ze(e,h,(1<<F)-1)+kn[A],h+=F}var X=b[pr(e,h)&z],ne=X>>4;X||_e(3),h+=X&15;var H=Os[ne];if(ne>3){var F=Vt[ne];H+=pr(e,h)&(1<<F)-1,h+=F}if(h>a){l&&_e(0);break}c&&p(u+131072);var Y=u+y;if(u<H){var J=s-H,V=Math.min(H,Y);for(J+u<0&&_e(3);u<V;++u)r[u]=n[J+u]}for(;u<Y;++u)r[u]=r[u-H]}}t.l=g,t.p=j,t.b=u,t.f=f,g&&(f=1,t.m=x,t.d=b,t.n=d)}while(!f&&(c||u<r.length));return u!=r.length&&o?pt(r,0,u):r.subarray(0,u)},Je=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},Tt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},gr=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var a=i&&r[0].s,o=new me(a+1);return o[a]=1,{t:o,l:1}}r.sort(function(T,v){return T.f-v.f}),r.push({s:-1,f:25001});var l=r[0],c=r[1],f=0,h=1,u=2;for(r[0]={s:-1,f:l.f+c.f,l,r:c};h!=i-1;)l=r[r[f].f<r[u].f?f++:u++],c=r[f!=h&&r[f].f<r[u].f?f++:u++],r[h++]={s:-1,f:l.f+c.f,l,r:c};for(var g=s[0].s,n=1;n<i;++n)s[n].s>g&&(g=s[n].s);var b=new Oe(g+1),x=wr(r[h-1],b,0);if(x>t){var n=0,d=0,p=x-t,E=1<<p;for(s.sort(function(v,_){return b[_.s]-b[v.s]||v.f-_.f});n<i;++n){var w=s[n].s;if(b[w]>t)d+=E-(1<<x-b[w]),b[w]=t;else break}for(d>>=p;d>0;){var S=s[n].s;b[S]<t?d-=1<<t-b[S]++-1:++n}for(;n>=0&&d;--n){var m=s[n].s;b[m]==t&&(--b[m],++d)}x=t}return{t:new me(b),l:x}},wr=function(e,t,r){return e.s==-1?Math.max(wr(e.l,t,r+1),wr(e.r,t,r+1)):t[e.s]=r},vn=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new Oe(++t),n=0,i=e[0],s=1,a=function(l){r[n++]=l},o=1;o<=t;++o)if(e[o]==i&&o!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(i),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(i);s=1,i=e[o]}return{c:r.subarray(0,n),n:t}},Lt=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},Sn=function(e,t,r){var n=r.length,i=Er(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},yn=function(e,t,r,n,i,s,a,o,l,c,f){Je(t,f++,r),++i[256];for(var h=gr(i,15),u=h.t,g=h.l,b=gr(s,15),x=b.t,d=b.l,p=vn(u),E=p.c,w=p.n,S=vn(x),m=S.c,T=S.n,v=new Oe(19),_=0;_<E.length;++_)++v[E[_]&31];for(var _=0;_<m.length;++_)++v[m[_]&31];for(var I=gr(v,7),C=I.t,A=I.l,U=19;U>4&&!C[xr[U-1]];--U);var M=c+5<<3,$=Lt(i,Ze)+Lt(s,Bt)+a,O=Lt(i,u)+Lt(s,x)+a+14+3*U+Lt(v,C)+2*v[16]+3*v[17]+7*v[18];if(l>=0&&M<=$&&M<=O)return Sn(t,f,e.subarray(l,l+c));var D,N,L,H;if(Je(t,f,1+(O<$)),f+=2,O<$){D=Ye(u,g,0),N=u,L=Ye(x,d,0),H=x;var ee=Ye(C,A,0);Je(t,f,w-257),Je(t,f+5,T-1),Je(t,f+10,U-4),f+=14;for(var _=0;_<U;++_)Je(t,f+3*_,C[xr[_]]);f+=3*U;for(var z=[E,m],j=0;j<2;++j)for(var G=z[j],_=0;_<G.length;++_){var y=G[_]&31;Je(t,f,ee[y]),f+=C[y],y>15&&(Je(t,f,G[_]>>5&127),f+=G[_]>>12)}}else D=Rs,N=Ze,L=Us,H=Bt;for(var _=0;_<o;++_){var F=n[_];if(F>255){var y=F>>18&31;Tt(t,f,D[y+257]),f+=N[y+257],y>7&&(Je(t,f,F>>23&31),f+=Wt[y]);var X=F&31;Tt(t,f,L[X]),f+=H[X],X>3&&(Tt(t,f,F>>5&8191),f+=Vt[X])}else Tt(t,f,D[F]),f+=N[F]}return Tt(t,f,D[256]),f+N[256]},js=new kr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ft=new me(0),$s=function(e,t,r,n,i,s){var a=s.z==null?e.length:s.z,o=new me(n+a+5*(1+Math.ceil(a/7e3))+i),l=o.subarray(n,o.length-i),c=s.l,f=(s.r||0)&7,h=s.w||0;if(t){f&&(l[0]=s.r>>3);for(var u=js[t-1],g=u>>13,b=u&8191,x=(1<<r)-1,d=s.p||new Oe(32768),p=s.h||new Oe(x+1),E=Math.ceil(r/3),w=2*E,S=function(Z){return(e[Z]^e[Z+1]<<E^e[Z+2]<<w)&x},m=new kr(25e3),T=new Oe(288),v=new Oe(32),_=0,I=0,C=s.i||0,A=0,U=h;C+2<a;++C){var M=S(C),$=C&32767,O=p[M];if(d[$]=O,p[M]=$,h<=C){var D=a-C;if((_>7e3||A>24576)&&(D>423||!c)){f=yn(e,l,0,m,T,v,I,A,U,C-U,f),A=_=I=0,U=C;for(var N=0;N<286;++N)T[N]=0;for(var N=0;N<30;++N)v[N]=0}var L=2,H=0,ee=b,z=$-O&32767;if(D>2&&M==S(C-z))for(var j=Math.min(g,D)-1,G=Math.min(32767,C),y=Math.min(258,D);z<=G&&--ee&&$!=O;){if(e[C+L]==e[C+L-z]){for(var F=0;F<y&&e[C+F]==e[C+F-z];++F);if(F>L){if(L=F,H=z,F>j)break;for(var X=Math.min(z,F-2),ne=0,N=0;N<X;++N){var Y=C-z+N&32767,J=d[Y],V=Y-J&32767;V>ne&&(ne=V,O=Y)}}}$=O,O=d[$],z+=$-O&32767}if(H){m[A++]=268435456|vr[L]<<18|xn[H];var R=vr[L]&31,B=xn[H]&31;I+=Wt[R]+Vt[B],++T[257+R],++v[B],h=C+L,++_}else m[A++]=e[C],++T[e[C]]}}for(C=Math.max(C,h);C<a;++C)m[A++]=e[C],++T[e[C]];f=yn(e,l,c,m,T,v,I,A,U,C-U,f),c||(s.r=f&7|l[f/8|0]<<3,f-=7,s.h=p,s.p=d,s.i=C)}else{for(var ie=Math.max(a,h+c),C=h;C<ie;C+=65535){var K=C+65535;K>=a&&(l[f/8|0]=c,K=a),f=Sn(l,f+1,e.subarray(C,K))}s.i=a}return pt(o,0,n+Er(f)+i)},Ys=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),qs=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=Ys[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Ks=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),a=new me(s.length+e.length);a.set(s),a.set(e,s.length),e=a,i.w=s.length}return $s(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},Sr=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var ut=function(e,t){return e[t]|e[t+1]<<8},st=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},mr=function(e,t){return st(e,t)+st(e,t+4)*4294967296},Ee=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},Xe=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function Ws(e,t){return Ks(e,t||{},0,0)}var Vs=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new me(32768),this.p=new me(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||_e(5),this.d&&_e(4),!this.p.length)this.p=t;else if(t.length){var r=new me(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=zs(this.p,this.s,this.o);if(this.ondata(pt(n,r,this.s.b),this.d),this.o=new me(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new me(524288)),this.o.set(i),this.s.b=32768}this.p=pt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var Cn=function(e,t,r,n){for(var i in e){var s=e[i],a=t+i,o=n;Array.isArray(s)&&(o=Sr(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[a]=[s,o]:(r[a+="/"]=[new me(0),o],Cn(s,a,r,n))}},wn=typeof TextEncoder<"u"&&new TextEncoder,br=typeof TextDecoder<"u"&&new TextDecoder,Js=0;try{br.decode(Ft,{stream:!0}),Js=1}catch{}var Xs=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:pt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function qt(e,t){if(t){for(var r=new me(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(wn)return wn.encode(e);for(var i=e.length,s=new me(e.length+(e.length>>1)),a=0,o=function(f){s[a++]=f},n=0;n<i;++n){if(a+5>s.length){var l=new me(a+8+(i-n<<1));l.set(s),s=l}var c=e.charCodeAt(n);c<128||t?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++n)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return pt(s,0,a)}function Kt(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(br)return br.decode(e);var i=Xs(e),s=i.s,r=i.r;return r.length&&_e(8),s}}var Zs=function(e,t,r){return t?Kt(e):r?r(e):Kt(e,!0)},Qs=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var ea=function(e,t,r,n,i,s){var a=n==4294967295,o=i==4294967295,l=s==4294967295,c=t+r,f=a+o+l;if(f){for(;t+4<c;t+=4+ut(e,t+2))if(ut(e,t)==1)return[a?mr(e,t+4+8*o):n,o?mr(e,t+4):i,l?mr(e,t+4+8*(o+a)):s,1]}return[n,i,s,0]},An=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&_e(9),t},_r=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},bn=function(e,t,r,n,i,s,a,o){var l=n.length,c=o&&o.length,f=r.extra,h=r.size;f&&f[1]&&_e(9),Ee(e,t,a>=0?33639248:67324752),t+=4,a>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var u=new Date(r.mtime==null?Date.now():r.mtime),g=u.getFullYear()-1980;if((g<0||g>119)&&_e(10),Ee(e,t,g<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),t+=4,s>=0){var b=_r(h,s,a);if(b){var x=new me(b-4);f=Sr(f||{},{1:x}),Xe(x,0,h),Xe(x,8,s),a>=0&&(Xe(x,16,a),a=4294967295),h=s=4294967295}Ee(e,t,r.crc),Ee(e,t+4,s),Ee(e,t+8,h)}Ee(e,t+12,l),Ee(e,t+14,An(f)),t+=16,a>=0&&(Ee(e,t,c),Ee(e,t+6,r.attrs),Ee(e,t+10,a),t+=14),e.set(n,t),t+=l;for(var d in f){var p=f[d],E=p.length;Ee(e,t,+d),Ee(e,t+2,E),e.set(p,t+4),t+=4+E}return c&&(e.set(o,t),t+=c),t},ta=function(e,t){return e>65535||t>4294967295?98:22},ra=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Ee(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,Xe(e,t+24,n),Xe(e,t+32,n),Xe(e,t+40,i),Xe(e,t+48,s),Ee(e,t+56,117853008),Xe(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Ee(e,t,101010256),Ee(e,t+8,n),Ee(e,t+10,n),Ee(e,t+12,i),Ee(e,t+16,s)};function In(e,t){t||(t={});var r=Object.create(null),n=[];Cn(e,"",r,t);var i=0,s=0;for(var a in r){var o=r[a],l=o[0],c=o[1],f=c.level==0?0:8,h=qt(a),u=h.length,g=c.comment,b=g&&qt(g),x=b?b.length:0,d=An(c.extra);u>65535&&_e(11),x>65535&&_e(15);var p=f?Ws(l,c):l,E=p.length,w=qs();w.p(l),n.push(Sr(c,{size:l.length,crc:w.d(),c:p,f:h,m:b,u:u!=a.length||b&&g.length!=x,o:i,compression:f}));var S=30+u+d+_r(l.length,E,-1)+E;s+=S+46+u+d+_r(l.length,E,i)+x,i+=S}for(var m=new me(s+ta(n.length,i)),T=i,v=s-i,_=0;_<n.length;++_){var h=n[_];m.set(h.c,bn(m,h.o,h,h.f,h.u,h.c.length,-1)),i=bn(m,i,h,h.f,h.u,h.c.length,h.o,h.m)}return ra(m,i,0,n.length,v,T),m}var Cr=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var Mn=(function(){function e(){var t=this;this.i=new Vs(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var Tn=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:Cr},this.c=0,this.p=Ft}return e.prototype.push=function(t,r){var n=this;for(this.onfile||_e(5),this.p||_e(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var a=0,o=0,l=void 0,c=void 0;this.p.length?t.length?(c=new me(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var f=c.length,h=this.c,u=h&&this.d,g=function(){var p=st(c,o);if(p==67324752){a=1,l=o,b.d=null,b.c=0;var E=ut(c,o+6),w=ut(c,o+8),S=E&2048,m=E&8,T=ut(c,o+26),v=ut(c,o+28);if(f>o+30+T+v){var _=[];b.k[1]=b.k[0],b.k[0]=_,a=2;var I=Qs(st(c,o+10)),C=st(c,o+18),A=st(c,o+22),U=Zs(c.subarray(o+30,o+=30+T),S,b.filenameDecoder),M=ea(c,o,v,C,A,0),$=M[0],O=M[1],D=M[3];m&&($=-1-D),o+=v,b.c=$;var N,L={name:U,compression:w,mtime:I,start:function(){if(L.ondata||_e(5),!$)L.ondata(null,Ft,!0);else{var H=n.o[w];H||L.ondata(_e(14,"unknown compression type "+w,1),null,null),N=$<0?new H(U):new H(U,$,O),N.ondata=function(G,y,F){L.ondata(G,y,F)};for(var ee=0,z=_;ee<z.length;ee++){var j=z[ee];N.push(j,!1)}n.k[0]==_&&n.c?n.d=N:N.push(Ft,!0)}},terminate:function(){N&&N.terminate&&N.terminate()}};$>=0&&(L.size=$,L.originalSize=O),b.onfile(L)}return"break"}else if(h){if(p==134695760)return l=o+=12+(h==-2&&8),a=3,b.c=0,"break";if(p==33639248)return l=o,a=3,b.c=0,"break"}},b=this;o<f-4;++o){var x=g();if(x==="break")break}if(this.p=Ft,h<0){var d=a?c.subarray(0,l-12-(h==-2&&8)-(st(c,l-16)==134695760&&4)):c.subarray(0,o);u?u.push(d,!!a):this.k[+(a==2)].push(d)}if(t=c.subarray(o),a<2){this.p=t;break}}r&&(this.c&&_e(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var rr=hr(Si(),1),Gi=hr(Fi(),1),Hi=hr(Pi(),1);function Xt(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function Zt(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let a=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(a))return null;n[s]=a>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),a=parseInt(s.slice(0,2),16),o=parseInt(s.slice(2,4),16),l=parseInt(s.slice(4,6),16);!Number.isNaN(a)&&!Number.isNaN(o)&&!Number.isNaN(l)&&(i=[a,o,l])}return{words:n,rgb:i}}function qr(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return Xt(r[0]^n[0])+Xt(r[1]^n[1])+Xt(r[2]^n[2])+Xt(r[3]^n[3])}function Kr(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,a=new Uint8Array(t*r*3);for(let o=0;o<r;o++){let l=Math.floor(o*i/r),c=Math.max(l+1,Math.floor((o+1)*i/r)),f=Math.max(1,Math.floor((c-l)/8));for(let h=0;h<t;h++){let u=Math.floor(h*n/t),g=Math.max(u+1,Math.floor((h+1)*n/t)),b=Math.max(1,Math.floor((g-u)/8)),x=0,d=0,p=0,E=0;for(let m=l;m<c;m+=f){let T=m*n;for(let v=u;v<g;v+=b){let _=T+v<<2,I=s[_+3];if(I===255)x+=s[_],d+=s[_+1],p+=s[_+2];else if(I===0)x+=255,d+=255,p+=255;else{let C=I/255,A=255*(1-C);x+=s[_]*C+A,d+=s[_+1]*C+A,p+=s[_+2]*C+A}E++}}let w=(o*t+h)*3,S=E>0?1/E:1;a[w]=Math.round(x*S),a[w+1]=Math.round(d*S),a[w+2]=Math.round(p*S)}}return a}function Wr(e){return Kr(e,16,16)}function Oi(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function Yr(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function Dt(e,t){let r=null,n=new Float32Array(16),i=new Float32Array(16),s=new Uint16Array(16);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){n.fill(0),i.fill(0),s.fill(0);let l=0,c=0,f=0,h=0,u=0,g=0,b=0,x=0,d=0,p=0,E=Math.max(0,-a),w=Math.min(16,16-a),S=Math.max(0,-o),m=Math.min(16,16-o);for(let M=E;M<w;M++){let $=M+a,O=M>>2;for(let D=S;D<m;D++){let N=D+o,L=(M*16+D)*3,H=($*16+N)*3,ee=e[L],z=e[L+1],j=e[L+2],G=t[H],y=t[H+1],F=t[H+2];f+=ee,h+=z,u+=j,g+=G,b+=y,x+=F;let X=Math.abs(ee-G),ne=Math.abs(z-y),Y=Math.abs(j-F),J=(X+ne+Y)/3,V=ee-z,R=G-y,B=j-(ee+z>>1),ie=F-(G+y>>1),K=(Math.abs(V-R)+Math.abs(B-ie))*.5;l+=J,c+=K,X+ne+Y>96&&d++;let Z=O<<2|D>>2;n[Z]+=J,i[Z]+=K,s[Z]++,p++}}let T=l/p,v=c/p,_=Math.max(Math.abs(f-g),Math.abs(h-b),Math.abs(u-x))/p,I=d/p,C=0,A=0;for(let M=0;M<16;M++){if(s[M]<6)continue;let $=n[M]/s[M],O=i[M]/s[M];$>C&&(C=$),O>A&&(A=O)}let U=T+C*.45+v*.5+(o===0&&a===0?0:.25);(!r||U<r.score)&&(r={score:U,dx:o,dy:a,globalRgbMad:T,chromaMad:v,maxChannelMeanDiff:_,peakBlockMad:C,peakBlockChroma:A,outlierRatio:I})}return r}var er={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function Di(e,t,r=er){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let f=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(f>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:f}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let f=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(f>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:f}}let n=e._parsedDHash||Zt(e.dhash),i=t._parsedDHash||Zt(t.dhash),s=qr(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let a=e._grids||(e.grids||[]).map(Yr).filter(Boolean),o=t._grids||(t.grids||[]).map(Yr).filter(Boolean);if(a.length===0||o.length===0){if(n?.rgb&&i?.rgb){let f=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(f>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:f}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&a.length!==o.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let l=Math.min(a.length,o.length),c=null;for(let f=0;f<l;f++){let h=Dt(a[f],o[f]);if((!c||h.score>c.score)&&(c=h),h.chromaMad>r.maxChromaMad||h.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:f,dhashDist:s,metrics:h};if(h.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:f,dhashDist:s,metrics:h};if(h.peakBlockMad>r.maxPeakBlockMad||h.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:f,dhashDist:s,metrics:h};if(h.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:f,dhashDist:s,metrics:h}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:c}}var Qt=class{constructor(t=[],r=er){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!t._parsedDHash&&t.dhash&&(t._parsedDHash=Zt(t.dhash)),!t._grids&&Array.isArray(t.grids)&&(t._grids=t.grids.map(r=>r instanceof Uint8Array?r:Yr(r)).filter(Boolean)),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&(t._getBuffer=n),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),a=this.thresholds.maxDHashDist,o=!!s.animated,l=s.aspect||0;for(let c=0;c<this.entries.length;c++){let f=this.entries[c];if(!!f.animated!==o||l>0&&f.aspect>0&&Math.abs(l-f.aspect)/Math.max(l,f.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&f._parsedDHash&&qr(s._parsedDHash,f._parsedDHash)>a)continue;let h=Di(s,f,this.thresholds);if(h.duplicate&&o&&n&&(!s.fullKeyframes||!f.fullKeyframes)){if(!s.fullKeyframes&&i){let u=n(i());u&&Object.assign(s,u,{_grids:null,_parsedDHash:s._parsedDHash}),this._prepare(s)}if(!f.fullKeyframes&&f._getBuffer){let u=n(f._getBuffer());u&&Object.assign(f,u,{_grids:null,_parsedDHash:f._parsedDHash}),this._prepare(f)}h=Di(s,f,this.thresholds)}if(h.duplicate)return h}return{duplicate:!1,reason:"unique"}}};var po={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function go(e){let t=0,r=0,n=!1;if(e.length<30)return{width:t,height:r,animated:n};let i=e.toString("ascii",12,16);if(i==="VP8X"&&e.length>=30)n=!!(e[20]&2),t=1+(e[24]|e[25]<<8|e[26]<<16),r=1+(e[27]|e[28]<<8|e[29]<<16);else if(i==="VP8 "&&e.length>=30)t=e.readUInt16LE(26)&16383,r=e.readUInt16LE(28)&16383;else if(i==="VP8L"&&e.length>=25){let s=e.readUInt32LE(21);t=(s&16383)+1,r=(s>>14&16383)+1}return{width:t,height:r,animated:n}}function mo(e,t=3){let r=new Hi.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),n=r.width,i=r.height,s=r.numFrames(),a=0;for(let d=0;d<s;d++){let p=r.frameInfo(d)?.delay||0;a+=(p>0?p:6)*10}let o;if(t<=1||s<=1)o=[0];else if(s<=t)o=Array.from({length:s},(d,p)=>p);else{let d=Math.min(s,t>=3?6:t),p=new Set;for(let E=0;E<d;E++)p.add(Math.floor(E*s/d));o=Array.from(p).sort((E,w)=>E-w)}let l=Math.max(...o),c=new Uint8Array(n*i*4),f=new Uint32Array(c.buffer),h=new Uint8Array(n*i*4),u=new Uint8Array(n*i*4),g=new Uint32Array(u.buffer),b=new Set(o),x=[];for(let d=0;d<=l;d++){let p=r.frameInfo(d);p.disposal===3&&h.set(c);let E=p.x,w=p.y,S=p.width,m=p.height,T=Math.min(n,E+S),v=Math.min(i,w+m);if(S===n&&m===i)g.fill(0);else for(let _=w;_<v;_++)g.fill(0,_*n+E,_*n+T);r.decodeAndBlitFrameRGBA(d,u);for(let _=w;_<v;_++){let I=_*n;for(let C=E;C<T;C++){let A=I+C;u[(A<<2)+3]>0&&(f[A]=g[A])}}if(b.has(d)&&x.push({width:n,height:i,data:new Uint8Array(c)}),p.disposal===2)for(let _=w;_<v;_++)f.fill(0,_*n+E,_*n+T);else p.disposal===3&&c.set(h)}return{width:n,height:i,animated:s>1,frameCount:s,durationMs:a,samples:x}}function zi(e,{maxGifSamples:t=3}={}){let r=nt(e);if(!r)throw new Error("\u4E0D\u652F\u6301\u7684\u56FE\u7247\u683C\u5F0F");if(r==="png"){let n=rr.PNG.sync.read(e);return{ext:r,width:n.width,height:n.height,animated:!1,samples:[{width:n.width,height:n.height,data:n.data}]}}if(r==="jpg"){let n=Gi.default.decode(e,{useTArray:!0,formatAsRGBA:!0});return{ext:r,width:n.width,height:n.height,animated:!1,samples:[{width:n.width,height:n.height,data:n.data}]}}if(r==="gif"){let n=mo(e,t);return{ext:r,...n}}if(r==="webp"){let n=go(e);return{ext:r,...n,samples:[]}}throw new Error(`\u672A\u77E5\u683C\u5F0F: ${r}`)}function xo(e){let t=Kr(e,9,9);if(!t)return null;let r=9,n=new Float64Array(81),i=0,s=0,a=0;for(let u=0;u<81;u++){let g=t[u*3],b=t[u*3+1],x=t[u*3+2];i+=g,s+=b,a+=x,n[u]=.299*g+.587*b+.114*x}let o=0,l=0,c=0,f=0;for(let u=0;u<8;u++)for(let g=0;g<8;g++){let b=u*8+g,x=n[u*r+g]>n[u*r+g+1]?1:0,d=n[u*r+g]>n[(u+1)*r+g]?1:0;b<32?(o=(o<<1|x)>>>0,c=(c<<1|d)>>>0):(l=(l<<1|x)>>>0,f=(f<<1|d)>>>0)}let h=[i/81,s/81,a/81].map(u=>Math.max(0,Math.min(255,Math.round(u))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+f.toString(16).padStart(8,"0")+":"+h}function nr(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=nt(e);if(!n)throw new Error("\u4EC5\u652F\u6301 PNG\u3001JPEG\u3001GIF \u6216 WebP \u56FE\u7247");try{let i=t&&r?3:1,s=zi(e,{maxGifSamples:i}),a=s.samples.length>0?xo(s.samples[0]):null,o=null;if(t&&s.samples.length>0){let l=[];for(let c of s.samples){let f=Wr(c);f&&l.push(Oi(f))}o={dhash:a,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:l}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:a,fingerprint:o}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Pe(e,t,r,n,i,s,a,o,l=255){let c=Math.min(e.width,t+n),f=Math.min(e.height,r+i);for(let h=Math.max(0,r);h<f;h++)for(let u=Math.max(0,t);u<c;u++){let g=(h*e.width+u)*4;e.data[g]=s,e.data[g+1]=a,e.data[g+2]=o,e.data[g+3]=l}}function Ri(e,t,r,n,i,s,a,o,l){Pe(e,t,r,n,s,a,o,l),Pe(e,t,r+i-s,n,s,a,o,l),Pe(e,t,r,s,i,a,o,l),Pe(e,t+n-s,r,s,i,a,o,l)}function tr(e,t,r,n,i,s,a,o){let l=r;for(let c of t){let f=po[c];if(!f){l+=4*i;continue}for(let h=0;h<f.length;h++){let u=f[h];for(let g=0;g<u.length;g++)u[g]==="1"&&Pe(e,l+g*i,n+h*i,i,i,s,a,o)}l+=6*i}}function Ni(e,t,r,n,i,s){if(!t||!t.width||!t.height)return;let a=Math.min(i/t.width,s/t.height),o=Math.max(1,Math.round(t.width*a)),l=Math.max(1,Math.round(t.height*a)),c=r+Math.floor((i-o)/2),f=n+Math.floor((s-l)/2);for(let h=0;h<l;h++){let u=(h+.5)*t.height/l-.5,g=Math.max(0,Math.min(t.height-1,Math.floor(u))),b=Math.max(0,Math.min(t.height-1,g+1)),x=Math.max(0,Math.min(1,u-g));for(let d=0;d<o;d++){let p=(d+.5)*t.width/o-.5,E=Math.max(0,Math.min(t.width-1,Math.floor(p))),w=Math.max(0,Math.min(t.width-1,E+1)),S=Math.max(0,Math.min(1,p-E)),m=(g*t.width+E)*4,T=(g*t.width+w)*4,v=(b*t.width+E)*4,_=(b*t.width+w)*4,I=(1-S)*(1-x),C=S*(1-x),A=(1-S)*x,U=S*x,M=t.data[m]*I+t.data[T]*C+t.data[v]*A+t.data[_]*U,$=t.data[m+1]*I+t.data[T+1]*C+t.data[v+1]*A+t.data[_+1]*U,O=t.data[m+2]*I+t.data[T+2]*C+t.data[v+2]*A+t.data[_+2]*U,D=(t.data[m+3]*I+t.data[T+3]*C+t.data[v+3]*A+t.data[_+3]*U)/255,N=((f+h)*e.width+(c+d))*4,L=1-D;e.data[N]=Math.round(M*D+e.data[N]*L),e.data[N+1]=Math.round($*D+e.data[N+1]*L),e.data[N+2]=Math.round(O*D+e.data[N+2]*L),e.data[N+3]=255}}}function Ui(e,t,r,n,i,s=10){let a=Math.min(e.width,t+n),o=Math.min(e.height,r+i);for(let l=Math.max(0,r);l<o;l++){let c=Math.floor((l-r)/s);for(let f=Math.max(0,t);f<a;f++){let h=(c+Math.floor((f-t)/s)&1)===0,u=l*e.width+f<<2,g=h?236:220;e.data[u]=g,e.data[u+1]=g+2,e.data[u+2]=g+6,e.data[u+3]=255}}}function vo(e,t=3){if(!e||e.length<=1)return{frames:e||[],hasMotion:!1};let r=e.map(l=>Wr(l)),n=0,i=1;for(let l=1;l<e.length;l++){let c=Dt(r[0],r[l]),f=c.globalRgbMad+c.peakBlockMad*.5;f>n&&(n=f,i=l)}if(n<4.5)return{frames:[e[0]],hasMotion:!1};if(e.length===2||t<=2)return{frames:[e[0],e[i]],hasMotion:!0};let s=-1,a=-1;for(let l=1;l<e.length;l++){if(l===i)continue;let c=Dt(r[0],r[l]),f=Dt(r[i],r[l]),h=Math.min(c.globalRgbMad+c.peakBlockMad*.4,f.globalRgbMad+f.peakBlockMad*.4);h>a&&(a=h,s=l)}return{frames:(s!==-1&&a>=4?[0,i,s].sort((l,c)=>l-c):[0,i].sort((l,c)=>l-c)).map(l=>e[l]),hasMotion:!0}}function ji(e,{cellSize:t=280,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let x of e)try{let d=zi(x.buffer,{maxGifSamples:3});if(d.samples.length>0){let p=d.animated?vo(d.samples,3):{frames:[d.samples[0]],hasMotion:!1};i.push({...x,decoded:d,displayFrames:p.frames,hasMotion:p.hasMotion})}else s.push(x)}catch{s.push(x)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let a=Math.min(r,i.length),o=Math.ceil(i.length/a),l=38,c=Math.max(240,t),f=Math.round(c*.86)+l,h=n+a*(c+n),u=n+o*(f+n),g=new rr.PNG({width:h,height:u});return Pe(g,0,0,h,u,241,245,249,255),i.forEach((x,d)=>{let p=d+1;x.cellNumber=p;let E=d%a,w=Math.floor(d/a),S=n+E*(c+n),m=n+w*(f+n);Pe(g,S,m,c,f,255,255,255,255),Ri(g,S,m,c,f,2,203,213,225),Pe(g,S+2,m+2,c-4,l-2,248,250,252,255),Pe(g,S+2,m+l,c-4,1,226,232,240,255);let T=`#${p}`,v=T.length*18+14;Pe(g,S+8,m+6,v,26,37,99,235,255),tr(g,T,S+15,m+9,3,255,255,255);let _=x.displayFrames||x.decoded.samples,I=!!(x.hasMotion&&_.length>1),C=S+10,A=m+l+8,U=c-20,M=f-l-16;if(I){let $=_.length===2?"GIF 1>2":"GIF 1>2>3",O=$.length*12+16;Pe(g,S+c-O-8,m+7,O,24,219,39,119,255),tr(g,$,S+c-O,m+12,2,255,255,255),Pe(g,C,A,U,M,30,41,59,255);for(let j=C+8;j<C+U-10;j+=18)Pe(g,j,A+4,8,6,226,232,240,255),Pe(g,j,A+M-10,8,6,226,232,240,255);let D=14,N=C+6,L=A+14,H=U-12,ee=M-28,z=Math.floor((H-D*(_.length-1))/_.length);_.forEach((j,G)=>{let y=N+G*(z+D);Ui(g,y,L,z,ee,8),Ri(g,y,L,z,ee,1,148,163,184),Ni(g,j,y+2,L+18,z-4,ee-20);let F=`F${G+1}`;if(Pe(g,y+2,L+2,26,15,15,23,42,255),tr(g,F,y+5,L+6,1,248,250,252),G<_.length-1){let X=y+z+2,ne=L+Math.floor((ee-14)/2);tr(g,">",X,ne,2,244,63,94)}})}else Ui(g,C,A,U,M,10),Ni(g,_[0],C+4,A+4,U-8,M-8)}),{pngBuffer:rr.PNG.sync.write(g,{colorType:6}),sheetItems:i,directItems:s}}var wo="agy-stickers/1",$i=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function Yi(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`\u975E\u6CD5\u538B\u7F29\u5305\u8DEF\u5F84: ${e}`);return t}function qi(e,{includePerceptual:t=!0,thresholds:r=er}={}){let n=e.listAll(),i=t?e.readFingerprints():{},s=!1,a=new Qt([],r);for(let o of n){if(!t){a.add(null,o.hash);continue}let l=i[o.hash];if(!l&&o.hash&&o.ext&&o.ext!=="webp")try{let c=nr(e.readMediaBytes(o),{includeFingerprint:!0,fullGifKeyframes:!1});c.fingerprint&&(l=c.fingerprint,i[o.hash]=l,s=!0)}catch{}!l&&o.dhash&&(l={dhash:o.dhash,aspect:o.height>0?Math.round(o.width/o.height*1e3):0,animated:!!o.animated,frameCount:1,fullKeyframes:!o.animated,grids:[]}),a.add(l,o.hash,o.animated?()=>e.readMediaBytes(o):null)}if(s)try{e.writeFingerprints(i)}catch{}return a}function Ki(e,t,{dedupePerceptual:r=!0,...n}={}){if(!nt(t)||t.length>rt)return{status:"unsupported"};let i=Yt(t);if(e.hasExactHash(i))return{status:"exact_dup"};let s=nr(t,{includeFingerprint:!0,fullGifKeyframes:!1});return r&&s.fingerprint&&e.findDuplicate(s.fingerprint,i,{getCandidateBuffer:()=>t,upgradeGifFp:o=>nr(o,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(s.fingerprint,i,s.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:i,meta:s}})}function Wi(e,{outPath:t}={}){let r=e.listAll();if(r.length===0)throw new Error("\u56FE\u5E93\u4E3A\u7A7A\uFF0C\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u5F20\u8868\u60C5");if(r.length>Mt)throw new Error(`\u5355\u4E2A\u56FE\u5305\u6700\u591A\u5BFC\u51FA ${Mt} \u5F20\u8868\u60C5`);let n={},i=[],s=0;r.forEach((c,f)=>{let h=e.readMediaBytes(c);if(s+=h.length,s>ht-1024*1024)throw new Error(`\u56FE\u5305\u603B\u5927\u5C0F\u8D85\u8FC7\u4E0A\u9650\uFF08${Math.round(ht/1024/1024)} MiB\uFF09`);let u=`media/${f}.${c.ext}`;n[u]=new Uint8Array(h.buffer,h.byteOffset,h.byteLength),i.push({name:c.name,category:c.category,keywords:c.keywords,annotated:!!c.annotated,pendingTag:!!c.pendingTag,file:u})}),n["manifest.json"]=qt(JSON.stringify({format:wo,exportedAt:new Date().toISOString(),count:i.length,stickers:i},null,2));let a=Buffer.from(In(n,{level:6})),o=yo.createHash("sha256").update(a).digest("hex").slice(0,12),l=t?Ke.resolve(t):Ke.join(e.exportsDir,`agy-stickers-${o}.zip`);return We(l,a),{path:l,count:i.length,bytes:a.length}}function bo(e,{maxEntries:t=Mt+5,maxTotalBytes:r=ht*2,maxEntryBytes:n=rt}={}){let i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s={},a=0,o=0,l=0,c=new Tn(h=>{let u=String(h.name||"");if(u.endsWith("/"))return;if(Yi(u),a++,a>t)throw new Error(`\u56FE\u5305\u6761\u76EE\u8FC7\u591A\uFF08\u4E0A\u9650 ${Mt}\uFF09`);let g=u==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof h.originalSize=="number"&&h.originalSize>=0){if(h.originalSize>g)throw new Error(`${u} \u8D85\u8FC7\u5355\u56FE\u5927\u5C0F\u9650\u5236`);if(o+=h.originalSize,o>r)throw new Error("\u56FE\u5305\u89E3\u538B\u540E\u4F53\u79EF\u8D85\u51FA\u5B89\u5168\u9650\u5236")}let b=[],x=0;h.ondata=(d,p,E)=>{if(d)throw d;if(p&&p.byteLength>0){if(x+=p.byteLength,l+=p.byteLength,x>g)throw new Error(`${u} \u8D85\u8FC7\u5355\u56FE\u5927\u5C0F\u9650\u5236`);if(l>r)throw new Error("\u56FE\u5305\u89E3\u538B\u540E\u4F53\u79EF\u8D85\u51FA\u5B89\u5168\u9650\u5236");b.push(p)}E&&(s[u]=b.length===1?b[0]:new Uint8Array(Buffer.concat(b)))},h.start()});c.register(Mn),c.register(Cr);let f=65536;for(let h=0;h<i.length;h+=f){let u=Math.min(i.length,h+f);c.push(i.subarray(h,u),u>=i.length)}return s}function Vi(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("\u56FE\u5305\u6570\u636E\u4E3A\u7A7A");if(t.length>ht)throw new Error(`\u56FE\u5305\u8FC7\u5927\uFF08\u4E0A\u9650 ${Math.round(ht/1024/1024)} MiB\uFF09`);let n=bo(t),i=Object.keys(n),s=n["manifest.json"]?"manifest.json":null,a=s?(JSON.parse(Kt(n[s]))?.stickers||[]).map(x=>({rel:Yi(x.file),name:x.name,category:x.category||"\u65E5\u5E38\u53CD\u5E94",keywords:String(x.keywords||"").trim(),annotated:!!x.annotated,pendingTag:x.pendingTag!==void 0?!!x.pendingTag:!String(x.keywords||"").trim()})):i.filter(x=>$i.has(Ke.extname(x).toLowerCase())).map(x=>({rel:x,name:`\u5F85\u6253\u6807_${Ke.parse(x).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0})),o=qi(e,{includePerceptual:r}),l=[],c=0,f=0,h=0,u=0,g=[];for(let x of a)try{let d=n[x.rel];if(!d)throw new Error(`\u7F3A\u5931\u56FE\u7247\u6587\u4EF6 ${x.rel}`);let p=Buffer.from(d.buffer,d.byteOffset,d.byteLength);if(p.length>rt)throw new Error(`${x.rel} \u8D85\u8FC7\u5355\u56FE\u5927\u5C0F\u9650\u5236`);let E=Ki(o,p,{dedupePerceptual:r,name:x.name||Ke.parse(x.rel).name,category:x.category,keywords:x.keywords,annotated:x.annotated,pendingTag:x.pendingTag});E.status==="ok"?(x.pendingTag&&u++,l.push(E.entry)):E.status==="exact_dup"?(c++,f++):E.status==="perceptual_dup"&&(c++,h++)}catch(d){g.push(d.message)}let b=e.addStickersBatch(l);return c+=b.duplicates.length,g.push(...b.errors),{added:b.added.length,skippedDuplicate:c,skippedExact:f,skippedPerceptual:h,pendingTag:u,total:a.length,errors:g}}function Ji(e,t=!0,r=[]){for(let n of Ot.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Ke.join(e,n.name);if(n.isDirectory())t&&Ji(i,!0,r);else if(n.isFile()){let s=Ke.extname(n.name).toLowerCase();($i.has(s)||s==="")&&r.push(i)}}return r}function Xi(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Ke.resolve(t);if(!Ot.existsSync(s)||!Ot.statSync(s).isDirectory())throw new Error(`\u627E\u4E0D\u5230\u6587\u4EF6\u5939: ${s}`);let a=Ji(s,r),o=qi(e,{includePerceptual:n}),l=0,c=0,f=0,h=0,u=0,g=[],b=[];for(let d of a){if(g.length>=i)break;l++;try{let p=Ot.statSync(d);if(p.size===0||p.size>rt){u++;continue}let E=Ot.readFileSync(d),w=Ke.parse(d).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),S=Ki(o,E,{dedupePerceptual:n,name:w?w.slice(0,20):`\u5F85\u6253\u6807_${g.length+1}`});S.status==="ok"?g.push(S.entry):S.status==="exact_dup"?(c++,f++):S.status==="perceptual_dup"?(c++,h++):u++}catch(p){b.push(`${Ke.basename(d)}: ${p.message}`)}}let x=e.addStickersBatch(g);return c+=x.duplicates.length,b.push(...x.errors),{folder:s,scanned:l,added:x.added.length,skippedDuplicate:c,skippedExact:f,skippedPerceptual:h,skippedUnsupported:u,pendingTagTotal:e.stats().pendingTag,errors:b.slice(0,20)}}function _o(e){let t=gn.join("\u3001"),r=e.map(n=>{let i=n.decoded?.animated?` [\u5355\u5F20GIF\u52A8\u56FE \xB7 \u5171${n.decoded.frameCount}\u5E27 \xB7 \u683C\u5185F1>F2>F3\u662F\u540C\u4E00\u4E3B\u89D2\u76843\u4E2A\u65F6\u95F4\u70B9\uFF0C\u4E25\u7981\u6570\u62103\u4E2A\u7269\u4F53\uFF01]`:" [\u5355\u5F20\u9759\u6001\u56FE]";return`#${n.cellNumber} -> id="${n.id}"${i}`}).join(`
`);return["\u4F60\u662F\u4E00\u4E2A\u7CBE\u51C6\u61C2\u4E2D\u6587\u4E92\u8054\u7F51\u6897\u7684\u8D44\u6DF1\u8868\u60C5\u5305\u6807\u6CE8\u4E13\u5BB6\u3002\u4E0B\u56FE\u662F\u4E00\u5F20\u5E26\u84DD\u8272\u7F16\u53F7\uFF08#1, #2, ...\uFF09\u7684\u8868\u60C5\u5305\u63A5\u89E6\u8868\u3002","","\u3010\u6838\u5FC3\u8BC6\u56FE\u94C1\u5F8B\uFF08\u4E25\u7981\u72AF\u9519\uFF09\u3011","1. GIF\u80F6\u7247\u94C1\u5F8B\uFF1A\u5E26\u7C89\u8272\u300CGIF 1>2>3\u300D\u89D2\u6807\u548C\u6DF1\u8272\u80F6\u7247\u9F7F\u5B54\u8FB9\u6846\u7684\u683C\u5B50\uFF0C\u91CC\u9762\u7684 F1 \u2192 F2 \u2192 F3 \u662F\u300C\u540C\u4E00\u5F20\u52A8\u56FE\u3001\u540C\u4E00\u4E2A\u4E3B\u89D2\u300D\u5728 0% / 33% / 67% \u4E09\u4E2A\u65F6\u95F4\u70B9\u7684\u8FDE\u7EED\u622A\u56FE\uFF01\u7EDD\u4E0D\u80FD\u628A 3 \u5E27\u91CC\u7684\u540C\u4E00\u4E2A\u4E3B\u89D2\u6570\u6210\u201C\u4E09\u4E2A\u95EE\u53F7/\u4E09\u53EA\u732B\u201D\uFF0C\u5FC5\u987B\u901A\u8FC7 F1\u2192F2\u2192F3 \u7684\u59FF\u6001\u53D8\u5316\u5224\u65AD\u771F\u5B9E\u52A8\u4F5C\uFF08\u5982\u65CB\u8F6C\u3001\u6643\u52A8\u3001\u70B9\u5934\u3001\u7728\u773C\u3001\u98A4\u6296\u3001\u7838\u9524\u3001\u95EA\u5149\uFF09\u3002","2. \u6587\u5B57\u4E0E\u5FAE\u8868\u60C5\u94C1\u5F8B\uFF1A\u4F18\u5148\u9010\u5B57\u8BFB\u51C6\u56FE\u5185\u4E2D\u82F1\u6587\u6587\u5B57\uFF1B\u65E0\u5B57\u56FE\u4ED4\u7EC6\u770B\u773C\u795E\u65B9\u5411\uFF08\u659C\u773C\u5BA1\u89C6/\u7FFB\u767D\u773C/\u77AA\u773C\uFF09\u3001\u5634\u89D2\u4E0E\u624B\u52BF\uFF08\u6276\u989D\u6342\u773C/\u6342\u5634/\u70B9\u8D5E\uFF09\uFF0C\u51C6\u786E\u533A\u5206\u300C\u6000\u7591\u8D28\u7591 vs \u59D4\u5C48\u4F4E\u5934\u300D\u300C\u7EF7\u4E0D\u4F4F/\u65E0\u5948\u7B11\u563B\u4E86 vs \u9634\u9669\u51B7\u7B11\u300D\u300C\u9707\u60CA\u5446\u4F4F vs \u5F00\u5FC3\u5927\u7B11\u300D\u3002","3. \u547D\u540D\u89C4\u8303\uFF08name\uFF09\uFF1A3~8 \u5B57\u987A\u53E3\u4E2D\u6587\u6697\u53F7\uFF08\u4E3B\u4F53+\u52A8\u4F5C/\u60C5\u7EEA/\u56FE\u5185\u6587\u5B57\uFF0C\u5982\u300C\u65CB\u8F6C\u7EA2\u95EE\u53F7\u300D\u300C\u5C0F\u72D7\u6000\u7591\u8D28\u7591\u300D\u300C\u9EC4\u8138\u6276\u989D\u7EF7\u4E0D\u4F4F\u300D\uFF09\uFF0C\u4E25\u7981\u542B\u5192\u53F7\u6807\u70B9\u3001\u4E25\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\uFF0C\u540C\u6279\u4E0D\u91CD\u540D\u3002",`4. \u5206\u7C7B\uFF08category\uFF09\uFF1A\u4EC5\u4ECE\u4EE5\u4E0B 10 \u7C7B\u4E2D\u5355\u9009\uFF1A${t}\u3002`,"5. \u5173\u952E\u8BCD\uFF08keywords\uFF09\uFF1A8~12 \u4E2A\u7A7A\u683C\u5206\u9694\u4E2D\u6587\u8BCD = \u753B\u9762\u4E3B\u4F53\u4E0E\u989C\u8272\uFF082~3\u8BCD\uFF09+ \u52A8\u4F5C/\u56FE\u5185\u5B57\uFF082\u8BCD\uFF09+ \u771F\u5B9E\u804A\u5929\u53E3\u8BED\u89E6\u53D1\u8BCD\uFF085~7\u8BCD\uFF0C\u5982 \u4E3A\u4EC0\u4E48 \u5565\u610F\u601D \u7EF7\u4E0D\u4F4F \u7B11\u6B7B \u771F\u7684\u5047\u7684 \u7A33\u4E86\uFF09\u3002","","\u7F16\u53F7\u4E0E\u6761\u76EE ID \u5BF9\u5E94\u5173\u7CFB\uFF1A",r,"","\u8BF7\u4EC5\u8F93\u51FA\u5408\u6CD5 JSON \u6570\u7EC4\uFF08\u4E0D\u8981\u4EFB\u4F55\u989D\u5916\u89E3\u91CA\u6587\u5B57\uFF09\uFF0C\u683C\u5F0F\uFF1A",'[{"id":"stk_xxx","name":"...","category":"...","keywords":"..."}]'].join(`
`)}function Zi(e){let t=String(e||"").trim(),r=t.match(/```(?:json)?\s*([\s\S]*?)```/i),n=r?r[1].trim():t,i=n.indexOf("["),s=n.lastIndexOf("]");if(i===-1||s===-1||s<=i)throw new Error("\u6A21\u578B\u672A\u8FD4\u56DE\u6709\u6548 JSON \u6570\u7EC4");return JSON.parse(n.slice(i,s+1))}async function ko({apiKey:e,model:t,prompt:r,pngBase64:n,baseUrl:i}){let a=`${(i||"https://generativelanguage.googleapis.com/v1beta").replace(/\/+$/,"")}/models/${encodeURIComponent(t)}:generateContent`,o=await fetch(a,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":e},body:JSON.stringify({contents:[{parts:[{text:r},{inline_data:{mime_type:"image/png",data:n}}]}],generationConfig:{temperature:.2,responseMimeType:"application/json"}})});if(!o.ok)throw new Error(`Gemini API HTTP ${o.status}: ${(await o.text()).slice(0,300)}`);let c=(await o.json())?.candidates?.[0]?.content?.parts?.map(f=>f.text||"").join("")||"";return Zi(c)}async function Eo({apiKey:e,model:t,prompt:r,pngBase64:n,baseUrl:i}){let a=`${(i||"https://api.openai.com/v1").replace(/\/+$/,"")}/chat/completions`,o={"Content-Type":"application/json"};e&&(o.Authorization=`Bearer ${e}`);let l=await fetch(a,{method:"POST",headers:o,body:JSON.stringify({model:t,temperature:.2,messages:[{role:"user",content:[{type:"text",text:r},{type:"image_url",image_url:{url:`data:image/png;base64,${n}`}}]}]})});if(!l.ok)throw new Error(`OpenAI-Compatible API HTTP ${l.status}: ${(await l.text()).slice(0,300)}`);let f=(await l.json())?.choices?.[0]?.message?.content||"";return Zi(f)}async function Qi(e,{provider:t="gemini",apiKey:r,baseUrl:n,model:i,batchSize:s=16,onProgress:a=()=>{}}={}){let o=e.listAll().filter(d=>d.pendingTag);if(o.length===0)return{totalPending:0,updated:0,skipped:0,errors:[]};let l=String(t||"gemini").toLowerCase(),c=r||(l==="gemini"?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY||""),f=n||(l==="gemini"?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL||"https://api.openai.com/v1"),h=i||(l==="gemini"?process.env.GEMINI_MODEL||"gemini-2.5-flash":process.env.OPENAI_MODEL||"gpt-4o-mini");if(l==="gemini"&&!c)throw new Error("\u7F3A\u5C11 GEMINI_API_KEY\uFF08\u6216\u53EF\u76F4\u63A5\u6539\u7528\u514D Key \u7684 Antigravity \u804A\u5929\u6253\u6807\u6A21\u5F0F\uFF09");let u=0,g=0,b=[],x=Math.max(1,Math.min(16,Number(s)||16));for(let d=0;d<o.length;d+=x){let E=o.slice(d,d+x).map(_=>({id:_.id,name:_.name,buffer:e.readMediaBytes(_)})),{pngBuffer:w,sheetItems:S,directItems:m}=ji(E,{cellSize:280,cols:4});if(g+=m.length,!w||S.length===0)continue;let T=_o(S),v=w.toString("base64");a({batch:Math.floor(d/x)+1,totalBatches:Math.ceil(o.length/x),count:S.length});try{let _=l==="gemini"?await ko({apiKey:c,model:h,prompt:T,pngBase64:v,baseUrl:f}):await Eo({apiKey:c,model:h,prompt:T,pngBase64:v,baseUrl:f}),I=e.applyBatchTags(_,{markAnnotated:!1});u+=I.updated,b.push(...I.errors)}catch(_){b.push(`\u6279\u6B21 ${Math.floor(d/x)+1}: ${_.message}`)}}return{totalPending:o.length,updated:u,skipped:g,errors:b}}import Io from"node:crypto";import Re from"node:fs";import Mo from"node:os";import lt from"node:path";import{execFileSync as hs,spawn as To}from"node:child_process";import So from"node:crypto";function ts(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("\u65E0\u6548\u7684 ASAR \u5F52\u6863\u6587\u4EF6");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR \u6587\u4EF6\u5934\u7ED3\u6784\u6821\u9A8C\u5931\u8D25");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR \u6587\u4EF6\u5934\u957F\u5EA6\u8D8A\u754C");let a=JSON.parse(e.subarray(16,16+i).toString("utf8")),o=e.subarray(s);return{tree:a,payload:o}}function rs(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function ot(e,t){let{tree:r,payload:n}=ts(e),i=rs(r,t);if(!i)throw new Error(`ASAR \u4E2D\u4E0D\u5B58\u5728\u6587\u4EF6: ${t}`);let s=Number(i.offset),a=s+Number(i.size);if(s<0||a>n.length)throw new Error(`ASAR \u6761\u76EE\u504F\u79FB\u8D8A\u754C: ${t}`);return Buffer.from(n.subarray(s,a))}function*ns(e){for(let t of Object.values(e||{}))t&&t.files?yield*ns(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function es(e){return So.createHash("sha256").update(e).digest("hex")}function Co(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`\u4E0D\u652F\u6301\u7684 ASAR \u5B8C\u6574\u6027\u683C\u5F0F: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(es(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=es(t),r.blocks=n}function is(e,t){let{tree:r,payload:n}=ts(e),i=new Map;for(let[g,b]of Object.entries(t||{})){let x=rs(r,g);if(!x)throw new Error(`ASAR \u4E2D\u627E\u4E0D\u5230\u76EE\u6807\u5165\u53E3: ${g}`);let d=Number(x.offset),p=d+Number(x.size);n.subarray(d,p).equals(b)||i.set(x,{start:d,end:p,data:Buffer.from(b)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([g,b])=>({entry:g,...b})).sort((g,b)=>g.start-b.start),a=[],o=0;for(let g of s){if(g.start<o||g.end>n.length)throw new Error("ASAR \u6587\u4EF6\u66FF\u6362\u533A\u95F4\u91CD\u53E0\u6216\u8D8A\u754C");a.push(n.subarray(o,g.start)),a.push(g.data),o=g.end}a.push(n.subarray(o));let l=Buffer.concat(a);for(let g of ns(r.files)){let b=Number(g.offset),x=b+Number(g.size),d=0;for(let p of s)if(b>=p.end)d+=p.data.length-(p.end-p.start);else if(b<p.end&&x>p.start&&g!==p.entry)throw new Error("ASAR \u6761\u76EE\u5171\u4EAB\u540C\u4E00\u6570\u636E\u533A\u95F4\uFF0C\u5B89\u5168\u4E2D\u6B62");if(g.offset=String(b+d),i.has(g)){let p=i.get(g).data;g.size=p.length,Co(g,p)}}let c=Buffer.from(JSON.stringify(r),"utf8"),f=c.length+3&-4,h=Buffer.alloc(16);h.writeUInt32LE(4,0),h.writeUInt32LE(f+8,4),h.writeUInt32LE(f+4,8),h.writeUInt32LE(c.length,12);let u=Buffer.alloc(f-c.length);return Buffer.concat([h,c,u,l])}import vt from"node:fs";import Vr from"node:os";import Ie from"node:path";import{execFileSync as Ao}from"node:child_process";var Rt=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,Nt=`
/* AGY_STICKERS_MAIN_END_V1 */
`,Ut=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,Gt=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function ir(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Ie.resolve(t);vt.existsSync(n)&&vt.statSync(n).isDirectory()?r.push(Ie.join(n,"resources","app.asar"),Ie.join(n,"Contents","Resources","app.asar"),Ie.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Ie.join(Vr.homedir(),"AppData","Local");r.push(Ie.join(n,"Programs","Antigravity","resources","app.asar"),Ie.join(n,"Programs","antigravity","resources","app.asar"),Ie.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Ie.join(Vr.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=Ao("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Ie.dirname(vt.realpathSync(n));r.push(Ie.join(i,"resources","app.asar"),Ie.join(Ie.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Ie.join(Vr.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Ie.basename(n).toLowerCase()==="app.asar"&&vt.existsSync(n)&&vt.statSync(n).isFile())return vt.realpathSync(n);throw new Error("\u672A\u81EA\u52A8\u627E\u5230 Antigravity \u7684 app.asar\uFF0C\u8BF7\u901A\u8FC7 --target \u53C2\u6570\u6307\u5B9A\u5B89\u88C5\u76EE\u5F55\u6216 app.asar \u8DEF\u5F84")}function sr(e){let t=ot(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"\u76EE\u6807 app.asar \u4E0D\u662F\u6807\u51C6\u7684 Antigravity \u684C\u9762\u5305"};let i=ot(e,n),s=Ie.posix.join(Ie.posix.dirname(n),"preload.js"),a;try{a=ot(e,s)}catch{return{compatible:!1,reason:`\u627E\u4E0D\u5230\u9884\u52A0\u8F7D\u811A\u672C\u5165\u53E3 ${s}`}}let o=i.toString("utf8"),l=a.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(o))return{compatible:!1,reason:"\u4E3B\u8FDB\u7A0B\u5165\u53E3\u672A\u68C0\u6D4B\u5230 Electron \u6A21\u5757\u5F15\u7528"};if(!l.includes("ipcRenderer"))return{compatible:!1,reason:"\u9884\u52A0\u8F7D\u811A\u672C\u672A\u68C0\u6D4B\u5230 ipcRenderer \u63A5\u53E3"};let c=o.includes(Rt.trim())&&o.includes(Nt.trim()),f=l.includes(Ut.trim())&&l.includes(Gt.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:c&&f,partial:c!==f}}function ss({dataDir:e}){let r=`(() => {
  try {
    const electron = require('electron');
    const fs = require('node:fs');
    const os = require('node:os');
    const path = require('node:path');
    const cfg = ${JSON.stringify({dataDir:e})};
    const dataDir = process.env.AGY_STICKERS_DATA || cfg.dataDir || path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'agy-stickers');
    const indexPath = path.join(dataDir, 'library.json');
    const mediaDir = path.join(dataDir, 'media');
    const MIME = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' };

    let libCache = { mtimeMs: -1, size: -1, list: [] };
    const mediaLru = new Map();
    let mediaLruBytes = 0;
    const MAX_LRU_BYTES = 48 * 1024 * 1024;
    const MAX_LRU_ITEMS = 512;

    function readLibraryCached() {
      try {
        const st = fs.statSync(indexPath);
        if (libCache.mtimeMs === st.mtimeMs && libCache.size === st.size) {
          return libCache.list;
        }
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
        libCache = { mtimeMs: st.mtimeMs, size: st.size, list };
        return list;
      } catch {
        return [];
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
      const buf = fs.readFileSync(fp);
      const url = 'data:' + MIME[ext] + ';base64,' + buf.toString('base64');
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

    if (electron.ipcMain && !global.__agyStickersBridgeReady) {
      global.__agyStickersBridgeReady = true;

      electron.ipcMain.handle('agy-stickers:list', () => readLibraryCached());

      electron.ipcMain.handle('agy-stickers:pin', (_evt, req) => {
        try {
          if (!fs.existsSync(indexPath)) return false;
          const doc = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
          const rec = (doc.stickers || []).find((s) => s.id === req?.id || s.name === req?.name);
          if (!rec) return false;
          rec.pinned = !rec.pinned;
          rec.updatedAt = new Date().toISOString();
          doc.updatedAt = rec.updatedAt;
          const tmpPath = indexPath + '.' + process.pid + '.' + Date.now() + '.tmp';
          fs.writeFileSync(tmpPath, JSON.stringify(doc, null, 2));
          fs.renameSync(tmpPath, indexPath);
          libCache.mtimeMs = -1;
          broadcastChange();
          return Boolean(rec.pinned);
        } catch {
          return false;
        }
      });

      electron.ipcMain.handle('agy-stickers:media', (_evt, req) => {
        return readMediaUrl(String(req?.hash || ''), String(req?.ext || ''));
      });

      electron.ipcMain.handle('agy-stickers:media-batch', (_evt, req) => {
        const items = Array.isArray(req?.items) ? req.items.slice(0, 32) : [];
        const out = {};
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          const hash = String(it?.hash || '');
          const ext = String(it?.ext || '');
          const url = readMediaUrl(hash, ext);
          if (url) out[hash + '.' + ext] = url;
        }
        return out;
      });

      let debounceTimer = null;
      function broadcastChange() {
        libCache.mtimeMs = -1;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          try {
            const wins = electron.BrowserWindow?.getAllWindows?.() || [];
            for (const w of wins) {
              if (!w.isDestroyed()) w.webContents.send('agy-stickers:changed');
            }
          } catch {}
        }, 220);
      }

      try {
        fs.mkdirSync(dataDir, { recursive: true });
        fs.watch(dataDir, (_event, filename) => {
          if (!filename || filename === 'library.json') broadcastChange();
        });
      } catch {}
    }
  } catch {}
})();`;return`${Rt}${r}${Nt}`}var as=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|wtf|why|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|haha|lol)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|ok\b|nice|good)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|thanks|thx)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|bye)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83"]},{match:/(学习|看书|写作业|复习|记笔记|认真)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B"]}];function os(e,t,r,n=5){if(!Array.isArray(t)||t.length===0)return null;let i=String(e||"").replace(/\u200B/g,""),s=i.trim();if(!s)return null;let a=i.match(/:([^:\s\r\n]{1,18})$/);if(a){let d=a[1].toLowerCase(),p=[];for(let E=0;E<t.length;E++){let w=t[E],S=w._nameL??(w.name||"").toLowerCase(),m=w._kwL??(w.keywords||"").toLowerCase(),T=w._catL??(w.category||"").toLowerCase(),v=0;S===d?v+=160:S.startsWith(d)?v+=95:S.includes(d)&&(v+=65),m.includes(d)&&(v+=32),T.includes(d)&&(v+=20),v>0&&(v+=w._boost??(w.annotated?16:0)+(w.pinned?14:0)+Math.min(8,w.useCount||0),p.push({score:v,sticker:w}))}return p.sort((E,w)=>w.score-E.score),p.length===0?null:{mode:"colon",trigger:a[0],replaceLen:a[0].length,items:p.slice(0,n).map(E=>E.sticker)}}if(s.length<2||s.length>48||/[\r\n]/.test(s)||/```|https?:\/\/|[a-zA-Z]:\\|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(s)||/:[^:\s]{1,32}:\s*$/.test(s))return null;let o=s.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),l=(o[o.length-1]||s).slice(-10),c=l.toLowerCase(),f=new Set;c.length>=2&&f.add(c);let h=c.replace(/[?!？！]+/g,"");h.length>=2&&h.length<=6&&f.add(h);for(let d=0;d<=h.length-2;d++){let p=h.slice(d,d+2);/[\u4e00-\u9fa5]{2}/.test(p)&&f.add(p)}let u=!1;for(let d=0;d<r.length;d++){let p=r[d];if(p.match.test(l)||p.match.test(s.slice(-14))){u=!0;for(let E=0;E<p.expand.length;E++)f.add(p.expand[E].toLowerCase())}}let g=[],b=u?28:40,x=Array.from(f);for(let d=0;d<t.length;d++){let p=t[d],E=p._nameL??(p.name||"").toLowerCase(),w=p._kwL??(p.keywords||"").toLowerCase(),S=p._catL??(p.category||"").toLowerCase(),m=0;h.length>=2&&E.includes(h)&&(m+=65),h.length>=2&&w.includes(h)&&(m+=45);for(let T=0;T<x.length;T++){let v=x[T];v.length<2||(E.includes(v)&&(m+=26),w.includes(v)&&(m+=18),S.includes(v)&&(m+=10))}m>=b&&(m+=p._boost??(p.annotated?18:0)+(p.pinned?14:0)+Math.min(8,p.useCount||0),g.push({score:m,sticker:p}))}return g.sort((d,p)=>p.score-d.score),g.length===0?null:{mode:"phrase",trigger:l,replaceLen:s.length<=8?s.length:0,items:g.slice(0,n).map(d=>d.sticker)}}function ls(){let t=`(() => {
  try {
    const { ipcRenderer } = require('electron');
    if (!ipcRenderer || globalThis.__agyStickersOverlayReady) return;
    globalThis.__agyStickersOverlayReady = true;

    const INLINE_RULES = [
      ${as.map(r=>`{ match: ${r.match.toString()}, expand: ${JSON.stringify(r.expand)} }`).join(`,
      `)}
    ];
    const matchInlineSuggestionsCore = ${os.toString()};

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

    // Inline type-to-suggest state
    let suggestEnabled = true;
    try {
      if (localStorage.getItem('agy-stickers-inline-suggest') === '0') suggestEnabled = false;
    } catch {}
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
      '<path d="M9.2 13.6c1 1.4 3.6 1.4 4.6 0"/>' +
      '</svg>';

    const ICON_DICE =
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor" stroke="none"/></svg>';

    const ICON_STAR =
      '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

    async function fetchMedia(s) {
      const key = s.hash + '.' + s.ext;
      if (mediaCache.has(key)) return mediaCache.get(key);
      if (inflight.has(key)) return inflight.get(key);
      const p = ipcRenderer
        .invoke('agy-stickers:media', { hash: s.hash, ext: s.ext })
        .then((url) => {
          inflight.delete(key);
          if (url) {
            if (mediaCache.size > 420) {
              const first = mediaCache.keys().next().value;
              mediaCache.delete(first);
            }
            mediaCache.set(key, url);
          }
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
      for (let i = 0; i < items.length; i++) {
        const s = items[i];
        const key = s.hash + '.' + s.ext;
        if (mediaCache.has(key) || seen.has(key)) continue;
        seen.add(key);
        missing.push({ hash: s.hash, ext: s.ext });
      }
      if (missing.length === 0) return;
      for (let i = 0; i < missing.length; i += 32) {
        const chunk = missing.slice(i, i + 32);
        try {
          const map = await ipcRenderer.invoke('agy-stickers:media-batch', { items: chunk });
          if (map && typeof map === 'object') {
            for (const [k, url] of Object.entries(map)) {
              if (!url) continue;
              if (mediaCache.size > 480) {
                const first = mediaCache.keys().next().value;
                mediaCache.delete(first);
              }
              mediaCache.set(k, url);
            }
          }
        } catch {
          break;
        }
      }
    }

    function detectHostDarkMode() {
      try {
        const probeNodes = [
          document.querySelector('.agy-sheet'),
          document.body,
          document.documentElement,
        ].filter(Boolean);
        for (const el of probeNodes) {
          const bg = getComputedStyle(el).backgroundColor || '';
          const m = bg.match(/rgba?\\(\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)(?:\\s*,\\s*([\\d.]+))?\\s*\\)/);
          if (m) {
            const alpha = m[4] !== undefined ? parseFloat(m[4]) : 1;
            if (alpha > 0.15) {
              const lum = 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]);
              return lum < 140;
            }
          }
        }
        const bCls = document.body?.classList;
        const hCls = document.documentElement?.classList;
        if (bCls?.contains('theme-light') && !bCls?.contains('dark')) return false;
        if (bCls?.contains('dark') || bCls?.contains('theme-dark') || bCls?.contains('dark-theme') || hCls?.contains('dark')) {
          return true;
        }
        const fg = getComputedStyle(document.body).color || '';
        const fm = fg.match(/rgba?\\(\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)/);
        if (fm) {
          const flum = 0.299 * Number(fm[1]) + 0.587 * Number(fm[2]) + 0.114 * Number(fm[3]);
          return flum > 145;
        }
      } catch {}
      return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ?? true;
    }

    function computeSuggestions(rawText) {
      return matchInlineSuggestionsCore(rawText, stickers, INLINE_RULES, 5);
    }

    async function refreshList() {
      try {
        const list = await ipcRenderer.invoke('agy-stickers:list');
        if (!Array.isArray(list)) return;
        for (let i = 0; i < list.length; i++) {
          const s = list[i];
          s._nameL = (s.name || '').toLowerCase();
          s._kwL = (s.keywords || '').toLowerCase();
          s._catL = (s.category || '').toLowerCase();
          s._hay = s._nameL + ' ' + s._catL + ' ' + s._kwL;
          s._boost = (s.annotated ? 18 : 0) + (s.pinned ? 14 : 0) + Math.min(8, s.useCount || 0);
        }
        stickers = list;
        byName = new Map(list.map((s) => [s.name, s]));
        byHashExt = new Set(list.map((s) => (s.hash + '.' + s.ext).toLowerCase()));
        tagStickerMediaCards(document);
        scanUserBubbles(document);
        if (isOpen) renderGrid();
      } catch {}
    }

    function injectScopedPageStyles() {
      if (document.getElementById('agy-stickers-scoped-css')) return;
      const style = document.createElement('style');
      style.id = 'agy-stickers-scoped-css';
      const imgMatch = [
        '[data-carousel-media-src*="agy-stickers/media/"] img',
        '[data-carousel-media-src*="agy-stickers%2Fmedia%2F"] img',
        '[data-carousel-media-src*="agy-stickers\\\\\\\\media\\\\\\\\"] img',
        '[data-agy-sticker="1"] img',
        'img[src*="/agy-stickers/media/"]',
        'img[src*="agy-stickers%2Fmedia%2F"]',
        'img[alt^="agy-stickers:"]',
      ].join(', ');
      const cardHas = [
        '[data-carousel-media-src*="agy-stickers/media/"]',
        '[data-carousel-media-src*="agy-stickers%2Fmedia%2F"]',
        '[data-carousel-media-src*="agy-stickers\\\\\\\\media\\\\\\\\"]',
        'img[src*="/agy-stickers/media/"]',
        'img[src*="agy-stickers%2Fmedia%2F"]',
        'img[alt^="agy-stickers:"]',
      ];
      const frameSel = [
        '[data-agy-sticker="1"]',
        '[data-agy-sticker="1"] [data-testid="media-card-frame"]',
        '[data-agy-sticker="1"] [data-carousel-media-src]',
        ...cardHas.map((s) => '[data-testid="media-card-frame"]:has(' + s + ')'),
        ...cardHas.map((s) => '.group\\\\/media:has(' + s + ')'),
        '[data-carousel-media-src*="agy-stickers/media/"]',
        '[data-carousel-media-src*="agy-stickers%2Fmedia%2F"]',
        '[data-carousel-media-src*="agy-stickers\\\\\\\\media\\\\\\\\"]',
      ].join(', ');
      const captionHideSel = [
        '[data-agy-sticker="1"] > [data-testid="media-card-frame"] ~ div',
        ...cardHas.map((s) => '.group\\\\/media:has(' + s + ') > [data-testid="media-card-frame"] ~ div'),
      ].join(', ');
      const menuHideSel = [
        '[data-agy-sticker="1"] [data-testid="media-overflow-menu"]',
        ...cardHas.map((s) => '.group\\\\/media:has(' + s + ') [data-testid="media-overflow-menu"]'),
      ].join(', ');
      style.textContent = [
        imgMatch + ' {',
        '  max-width: 136px !important;',
        '  max-height: 136px !important;',
        '  width: auto !important;',
        '  height: auto !important;',
        '  object-fit: contain !important;',
        '  border-radius: 10px !important;',
        '  border: none !important;',
        '  box-shadow: none !important;',
        '  background: transparent !important;',
        '  display: inline-block !important;',
        '  margin: 2px 0 !important;',
        '  filter: drop-shadow(0 3px 8px rgba(0,0,0,0.16));',
        '}',
        frameSel + ' {',
        '  width: fit-content !important;',
        '  max-width: fit-content !important;',
        '  border: none !important;',
        '  background: transparent !important;',
        '  box-shadow: none !important;',
        '  padding: 0 !important;',
        '  overflow: visible !important;',
        '}',
        captionHideSel + ', ' + menuHideSel + ' {',
        '  display: none !important;',
        '}',
        '.agy-stk-bubble-img {',
        '  display: inline-block;',
        '  vertical-align: middle;',
        '  max-width: 72px;',
        '  max-height: 72px;',
        '  border-radius: 8px;',
        '  margin: 0 3px;',
        '  object-fit: contain;',
        '  filter: drop-shadow(0 2px 6px rgba(0,0,0,0.15));',
        '}',
        '.agy-stk-composer-btn {',
        '  display: inline-flex; align-items: center; justify-content: center;',
        '  flex: 0 0 auto; pointer-events: auto;',
        '  width: 28px; height: 28px; margin: 0 2px; padding: 0;',
        '  border-radius: 9999px; border: none;',
        '  background: transparent; color: var(--muted-foreground, inherit); cursor: pointer;',
        '  opacity: 0.82; transition: opacity .14s, background .14s, transform .14s, color .14s;',
        '}',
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
        const evt = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true });
        if (!editor.dispatchEvent(evt)) return;
      } catch {}
      try {
        document.execCommand('insertText', false, text);
      } catch {}
    }

    function insertTokenIntoComposer(token, editorOverride = null) {
      const editor =
        editorOverride ||
        document.querySelector('[data-lexical-editor="true"][contenteditable="true"]') ||
        document.querySelector('[role="textbox"][contenteditable="true"]') ||
        document.querySelector('[contenteditable="true"]');
      pasteTextIntoEditor(editor, token);
    }

    function applySuggestedSticker(sticker, { replacePhrase = false } = {}) {
      const editor =
        suggestEditor ||
        document.querySelector('[data-lexical-editor="true"][contenteditable="true"]') ||
        document.querySelector('[role="textbox"][contenteditable="true"]');
      const token = ':' + sticker.name + ':';
      const curResult = suggestResult;
      hideSuggestions();
      if (!editor) {
        insertTokenIntoComposer(token);
        return;
      }
      editor.focus();

      if (curResult && curResult.mode === 'colon' && curResult.replaceLen > 0) {
        try {
          const sel = window.getSelection();
          if (sel && sel.rangeCount > 0 && typeof sel.modify === 'function') {
            for (let i = 0; i < curResult.replaceLen; i++) {
              sel.modify('extend', 'backward', 'character');
            }
          }
        } catch {}
        pasteTextIntoEditor(editor, token);
        setTimeout(() => updateDraftPreview(editor), 45);
        return;
      }

      if (replacePhrase && curResult && curResult.replaceLen > 0) {
        try {
          document.execCommand('selectAll', false, null);
        } catch {}
        pasteTextIntoEditor(editor, token);
        setTimeout(() => updateDraftPreview(editor), 45);
        return;
      }

      // Default for natural phrase: keep user's text and neatly append " :\u8868\u60C5\u540D:"
      const raw = (editor.innerText || editor.textContent || '').replace(/\\u200B/g, '');
      const prefix = raw.length > 0 && !/\\s$/.test(raw) ? ' ' : '';
      pasteTextIntoEditor(editor, prefix + token);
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
        '.panel {',
        '  width: 368px; max-height: 432px; display: flex; flex-direction: column; overflow: hidden;',
        '  border-radius: 16px; border: 1px solid var(--bd);',
        '  background: var(--bg); color: var(--fg);',
        '  backdrop-filter: blur(26px) saturate(165%); -webkit-backdrop-filter: blur(26px) saturate(165%);',
        '  box-shadow: var(--sh);',
        '}',
        '.dark {',
        '  --bg: rgba(18, 21, 30, 0.86); --elev: rgba(255,255,255,0.07); --fg: #f4f4f5; --sub: #a1a1aa;',
        '  --bd: rgba(255,255,255,0.13); --accent: #f25c3b; --sh: 0 22px 54px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.09);',
        '}',
        '.light {',
        '  --bg: rgba(252, 250, 247, 0.90); --elev: rgba(24,24,27,0.055); --fg: #18181b; --sub: #71717a;',
        '  --bd: rgba(24,24,27,0.12); --accent: #ea580c; --sh: 0 18px 46px rgba(15,23,42,0.16), inset 0 1px 0 rgba(255,255,255,0.75);',
        '}',
        '.head { padding: 10px 10px 8px; display: flex; align-items: center; gap: 6px; border-bottom: 1px solid var(--bd); }',
        '.search { flex: 1; padding: 6px 10px; border-radius: 9px; border: 1px solid var(--bd); background: var(--elev); color: var(--fg); font-size: 12.5px; outline: none; font-family: inherit; }',
        '.search:focus { border-color: var(--accent); }',
        '.dice { width: 30px; height: 30px; border-radius: 9px; border: 1px solid var(--bd); background: var(--elev); color: var(--fg); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; }',
        '.dice:hover { border-color: var(--accent); color: var(--accent); }',
        '.cats { display: flex; gap: 5px; padding: 7px 10px; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--bd); }',
        '.cats::-webkit-scrollbar { display: none; }',
        '.cat { flex: none; padding: 3px 9px; border-radius: 999px; border: 1px solid transparent; background: var(--elev); color: var(--sub); font-size: 11px; font-weight: 600; cursor: pointer; font-family: inherit; }',
        '.cat:hover { color: var(--fg); }',
        '.cat.active { background: var(--accent); color: #fffdf9; }',
        '.grid { flex: 1; overflow-y: auto; padding: 8px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }',
        '.grid::-webkit-scrollbar { width: 5px; }',
        '.grid::-webkit-scrollbar-thumb { background: var(--bd); border-radius: 99px; }',
        '.tile { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 4px; border-radius: 11px; border: 1px solid transparent; background: transparent; color: var(--fg); cursor: pointer; font-family: inherit; transition: transform .15s cubic-bezier(0.34,1.56,0.64,1), background .12s, border-color .12s; }',
        '.tile:hover, .tile.focused { background: var(--elev); border-color: color-mix(in srgb, var(--accent) 60%, transparent); transform: translateY(-2px); }',
        '.tile img { width: 62px; height: 62px; object-fit: contain; border-radius: 7px; filter: drop-shadow(0 2px 5px rgba(0,0,0,0.16)); }',
        '.tile span { font-size: 10.5px; font-weight: 600; max-width: 74px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; opacity: 0.88; }',
        '.gif-tag { position: absolute; top: 4px; left: 4px; font-size: 8.5px; font-weight: 800; padding: 1px 4px; border-radius: 4px; background: #f43f5e; color: #fff; }',
        '.star-tag { position: absolute; top: 4px; right: 4px; color: #f59e0b; opacity: 0.92; }',
        '.foot { padding: 6px 12px; border-top: 1px solid var(--bd); display: flex; justify-content: space-between; align-items: center; font-size: 10.5px; color: var(--sub); gap: 8px; }',
        '.foot-toggle { border: 1px solid var(--bd); background: var(--elev); color: var(--fg); border-radius: 999px; padding: 2px 8px; font-size: 10.5px; font-weight: 600; cursor: pointer; font-family: inherit; }',
        '.foot-toggle.on { border-color: color-mix(in srgb, var(--accent) 55%, transparent); color: var(--accent); }',
        '.stage { width: 162px; padding: 12px; border-radius: 15px; border: 1px solid var(--bd); background: var(--bg); color: var(--fg); backdrop-filter: blur(26px) saturate(165%); box-shadow: var(--sh); display: none; flex-direction: column; align-items: center; gap: 8px; }',
        '.stage.show { display: flex; animation: agyPop .14s ease; }',
        '.stage img { width: 132px; height: 132px; object-fit: contain; border-radius: 10px; filter: drop-shadow(0 6px 14px rgba(0,0,0,0.22)); }',
        '.stage-name { font-size: 12px; font-weight: 700; text-align: center; word-break: break-all; }',
        '.stage-cat { font-size: 10.5px; color: var(--sub); padding: 2px 8px; border-radius: 999px; background: var(--elev); }',
        /* Inline Type-to-Suggest Floating Dock */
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
        '  <div class="head">' +
        '    <input class="search" placeholder="\u641C\u7D22\u4E2A\u4EBA\u8868\u60C5\u2026 (\u2191\u2193\u2190\u2192 + Enter)" />' +
        '    <button class="dice" title="\u968F\u673A\u6765\u4E00\u5F20">' + ICON_DICE + '</button>' +
        '  </div>' +
        '  <div class="cats"></div>' +
        '  <div class="grid"></div>' +
        '  <div class="foot">' +
        '    <span class="foot-count"></span>' +
        '    <button class="foot-toggle" title="\u6253\u5B57\u65F6\u81EA\u52A8\u5F39\u51FA\u8868\u60C5\u8054\u60F3\uFF08\u6309 \u2193 \u952E\u9009\u56FE\uFF09"></button>' +
        '    <span>Alt+E</span>' +
        '  </div>' +
        '</div>' +
        '<div class="stage"><img alt="" /><div class="stage-name"></div><div class="stage-cat"></div></div>';

      suggestEl = document.createElement('div');
      suggestEl.className = 'suggest-dock dark';
      suggestEl.innerHTML =
        '<div class="sg-head"><span class="sg-hint"></span><button class="sg-close" title="\u5FFD\u7565 (Esc)">\u2715</button></div>' +
        '<div class="sg-row"></div>' +
        '<div class="sg-name"></div>';
      suggestEl.querySelector('.sg-close').addEventListener('click', (e) => {
        e.stopPropagation();
        if (suggestEditor) {
          dismissedText = (suggestEditor.innerText || suggestEditor.textContent || '').replace(/\\u200B/g, '').trim();
        }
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
        if (e.key === 'Escape') { closePopover(); return; }
        if (currentFiltered.length === 0) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); focusIndex = Math.min(currentFiltered.length - 1, focusIndex + 1); updateFocusTile(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); focusIndex = Math.max(0, focusIndex - 1); updateFocusTile(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); focusIndex = Math.min(currentFiltered.length - 1, focusIndex + 4); updateFocusTile(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); focusIndex = Math.max(0, focusIndex - 4); updateFocusTile(); }
        else if (e.key === 'Enter') {
          e.preventDefault();
          const chosen = currentFiltered[focusIndex];
          if (chosen) pickSticker(chosen);
        }
      });

      popEl.querySelector('.dice').addEventListener('click', () => {
        if (currentFiltered.length === 0) return;
        const chosen = currentFiltered[Math.floor(Math.random() * currentFiltered.length)];
        pickSticker(chosen);
      });

      const toggleBtn = popEl.querySelector('.foot-toggle');
      const syncToggleBtn = () => {
        toggleBtn.textContent = suggestEnabled ? '\u6253\u5B57\u8054\u60F3: \u5F00' : '\u6253\u5B57\u8054\u60F3: \u5173';
        toggleBtn.classList.toggle('on', suggestEnabled);
      };
      syncToggleBtn();
      toggleBtn.addEventListener('click', () => {
        suggestEnabled = !suggestEnabled;
        try { localStorage.setItem('agy-stickers-inline-suggest', suggestEnabled ? '1' : '0'); } catch {}
        syncToggleBtn();
        if (!suggestEnabled) hideSuggestions();
      });

      draftBarEl = document.createElement('div');
      draftBarEl.className = 'draft-bar dark';

      shadow.append(style, popEl, suggestEl, draftBarEl);
      document.body.appendChild(shadowHost);

      document.addEventListener('mousedown', (e) => {
        const path = e.composedPath ? e.composedPath() : [];
        if (isOpen && !path.includes(popEl) && !e.target.closest?.('.agy-stk-composer-btn')) {
          closePopover();
        }
        if (suggestResult && !path.includes(suggestEl) && !e.target.closest?.('[data-lexical-editor="true"]')) {
          hideSuggestions();
        }
      });
    }

    function renderSuggestionDock() {
      if (!suggestResult || !suggestEditor) {
        hideSuggestions();
        return;
      }
      ensureShadowUI();
      const dark = detectHostDarkMode();
      suggestEl.classList.toggle('dark', dark);
      suggestEl.classList.toggle('light', !dark);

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

      if (suggestFocusIdx >= 0) {
        const active = suggestResult.items[suggestFocusIdx];
        hintEl.innerHTML =
          suggestResult.mode === 'colon'
            ? '<b>\u2190 \u2192</b> \u5207\u6362 \xB7 <b>Enter</b> \u8865\u5168 \xB7 Esc \u53D6\u6D88'
            : '<b>\u2190 \u2192</b> \u5207\u6362 \xB7 <b>Enter</b> \u8FFD\u52A0 \xB7 <b>Shift+Enter</b> \u66FF\u6362';
        setMetaLine(':' + active.name + ':', (active.animated ? 'GIF \xB7 ' : '') + active.category, true);
      } else {
        hintEl.innerHTML =
          suggestResult.mode === 'colon'
            ? '\u6309 <b>"\u2193"</b> \u6216 <b>Tab</b> \u8865\u5168\u8868\u60C5'
            : '\u6309 <b>"\u2193"</b> \u952E\u9009\u62E9\u8868\u60C5';
        setMetaLine('\u5339\u914D\u300C' + suggestResult.trigger + '\u300D', '\u70B9\u51FB\u6216\u6309 \u2193 \u9009\u7528', false);
      }

      rowEl.innerHTML = '';
      suggestResult.items.forEach((s, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sg-item' + (idx === suggestFocusIdx ? ' active' : '');
        btn.title = ':' + s.name + ':\uFF08\u70B9\u51FB\u8FFD\u52A0 / Shift+\u70B9\u51FB\u66FF\u6362\uFF09';
        const img = document.createElement('img');
        img.alt = s.name;
        btn.appendChild(img);
        if (s.animated) {
          const g = document.createElement('i');
          g.className = 'gif-tag';
          g.textContent = 'GIF';
          btn.appendChild(g);
        }
        btn.onmouseenter = () => {
          setMetaLine(':' + s.name + ':', (s.animated ? 'GIF \xB7 ' : '') + s.category, true);
        };
        btn.onmousedown = (e) => {
          e.preventDefault(); // Keep Lexical focus & selection intact
          applySuggestedSticker(s, { replacePhrase: e.shiftKey });
        };
        rowEl.appendChild(btn);
        fetchMedia(s).then((url) => {
          if (url && img.isConnected) img.src = url;
        });
      });

      const rect = suggestEditor.getBoundingClientRect();
      const left = Math.max(12, Math.min(window.innerWidth - 420, rect.left));
      const bottom = Math.max(20, window.innerHeight - rect.top + 10);
      suggestEl.style.left = left + 'px';
      suggestEl.style.bottom = bottom + 'px';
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
      const raw = (editor.innerText || editor.textContent || '').replace(/\\u200B/g, '');
      const matched = [];
      const seen = new Set();
      TOKEN_RE.lastIndex = 0;
      let m;
      while ((m = TOKEN_RE.exec(raw)) !== null) {
        const stk = byName.get(m[1]);
        if (stk && !seen.has(stk.name)) {
          seen.add(stk.name);
          matched.push(stk);
        }
      }
      if (matched.length === 0) {
        draftBarEl?.classList.remove('open');
        return;
      }
      ensureShadowUI();
      const dark = detectHostDarkMode();
      draftBarEl.classList.toggle('dark', dark);
      draftBarEl.classList.toggle('light', !dark);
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
        fetchMedia(s).then((url) => {
          if (url && img.isConnected) img.src = url;
        });
      }
      const rect = editor.getBoundingClientRect();
      draftBarEl.style.left = Math.max(12, Math.min(window.innerWidth - 280, rect.left)) + 'px';
      draftBarEl.style.bottom = Math.max(20, window.innerHeight - rect.top + 8) + 'px';
      draftBarEl.classList.add('open');
    }

    function evaluateEditorSuggestions(editor) {
      if (!suggestEnabled || isOpen || isComposing || !editor) {
        hideSuggestions();
        updateDraftPreview(editor);
        return;
      }
      const raw = (editor.innerText || editor.textContent || '').replace(/\\u200B/g, '');
      const trimmed = raw.trim();
      if (!trimmed || trimmed === dismissedText) {
        hideSuggestions();
        updateDraftPreview(editor);
        return;
      }
      const res = computeSuggestions(raw);
      if (!res) {
        hideSuggestions();
        updateDraftPreview(editor);
        return;
      }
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
      stageEl.querySelector('.stage-cat').textContent = (s.animated ? 'GIF \xB7 ' : '') + s.category;
      stageEl.classList.add('show');
      fetchMedia(s).then((url) => {
        if (url && stageEl.classList.contains('show')) img.src = url;
      });
    }

    function hideHoverStage() {
      stageEl?.classList.remove('show');
    }

    function pickSticker(s) {
      closePopover();
      const editor =
        document.querySelector('[data-lexical-editor="true"][contenteditable="true"]') ||
        document.querySelector('[role="textbox"][contenteditable="true"]') ||
        document.querySelector('[contenteditable="true"]');
      insertTokenIntoComposer(':' + s.name + ':', editor);
      setTimeout(() => updateDraftPreview(editor), 45);
    }

    function updateFocusTile() {
      const tiles = popEl.querySelectorAll('.tile');
      tiles.forEach((t, idx) => t.classList.toggle('focused', idx === focusIndex));
      const focused = currentFiltered[focusIndex];
      if (focused) showHoverStage(focused);
    }

    function renderGrid() {
      const catsEl = popEl.querySelector('.cats');
      const gridEl = popEl.querySelector('.grid');
      const cats = Array.from(new Set(stickers.map((s) => s.category)));
      const hasPinned = stickers.some((s) => s.pinned);

      catsEl.innerHTML = '';
      const tabs = ['', ...(hasPinned ? ['__PINNED__'] : []), ...cats];
      for (const cat of tabs) {
        const b = document.createElement('button');
        b.className = 'cat' + (activeCategory === cat ? ' active' : '');
        b.textContent = cat === '' ? '\u5168\u90E8' : cat === '__PINNED__' ? '\u2605 \u5E38\u7528' : cat;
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
          if (searchText && !s._hay.includes(searchText)) return false;
          return true;
        })
        .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.useCount || 0) - (a.useCount || 0));

      popEl.querySelector('.foot-count').textContent = '\u5171 ' + currentFiltered.length + ' \u5F20';
      gridEl.innerHTML = '';
      hideHoverStage();

      if (currentFiltered.length === 0) {
        gridEl.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:30px 10px;opacity:0.6;font-size:12px;">\u6682\u65E0\u5339\u914D\u8868\u60C5 \xB7 \u53EF\u5728\u4FA7\u8FB9\u680F\u5BFC\u5165</div>';
        return;
      }

      const visible = currentFiltered.slice(0, 120);
      const imgPairs = [];
      const frag = document.createDocumentFragment();
      visible.forEach((s, idx) => {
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
          for (let i = 0; i < imgPairs.length; i++) {
            const [s, img] = imgPairs[i];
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
      const dark = detectHostDarkMode();
      popEl.classList.toggle('dark', dark);
      popEl.classList.toggle('light', !dark);
      const left = anchorRect
        ? Math.max(12, Math.min(window.innerWidth - 384, anchorRect.left))
        : Math.max(12, Math.round((window.innerWidth - 368) / 2));
      const bottom = anchorRect
        ? Math.max(14, window.innerHeight - anchorRect.top + 10)
        : 92;
      popEl.style.left = left + 'px';
      popEl.style.bottom = bottom + 'px';
      popEl.classList.add('open');
      isOpen = true;
      focusIndex = 0;
      renderGrid();
      setTimeout(() => popEl.querySelector('.search')?.focus(), 10);
    }

    function closePopover() {
      isOpen = false;
      hideHoverStage();
      popEl?.classList.remove('open');
    }

    const processedBubbles = new WeakMap();

    function findComposerFooters(root = document) {
      const explicit = [];
      if (root !== document && root.matches?.('.agy-composer-footer, [data-testid="composer-footer"]')) {
        explicit.push(root);
      }
      if (root.querySelectorAll) {
        const list = root.querySelectorAll('.agy-composer-footer, [data-testid="composer-footer"]');
        for (let i = 0; i < list.length; i++) explicit.push(list[i]);
      }
      if (explicit.length > 0) return explicit;
      if (root !== document) return [];
      const editors = document.querySelectorAll('[data-lexical-editor="true"][contenteditable="true"]');
      const found = [];
      for (const ed of editors) {
        const box = ed.closest('form, [class*="composer"], [class*="input"]');
        if (!box) continue;
        const bar = box.querySelector('[class*="footer"], [class*="toolbar"], [class*="actions"]');
        if (bar) found.push(bar);
      }
      return found;
    }

    function mountComposerTrigger(root = document) {
      for (const footer of findComposerFooters(root)) {
        if (footer.querySelector('.agy-stk-composer-btn')) continue;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'agy-stk-composer-btn';
        btn.title = 'AGY Stickers \u4E2A\u4EBA\u8868\u60C5\u5E93 (Alt+E)';
        btn.setAttribute('aria-label', 'AGY Stickers \u4E2A\u4EBA\u8868\u60C5\u5E93');
        btn.innerHTML = ICON_TRIGGER;
        btn.onclick = (e) => {
          e.stopPropagation();
          if (isOpen) closePopover();
          else openPopoverNear(btn.getBoundingClientRect());
        };
        const first = footer.firstElementChild;
        const leftGroup = first && first.tagName === 'DIV' ? first : null;
        if (leftGroup) {
          let anchor = null;
          for (const ch of leftGroup.children) {
            if (ch.tagName === 'INPUT') continue;
            anchor = ch;
            break;
          }
          if (anchor && anchor.nextSibling) {
            leftGroup.insertBefore(btn, anchor.nextSibling);
          } else if (anchor) {
            leftGroup.appendChild(btn);
          } else {
            leftGroup.insertBefore(btn, leftGroup.firstChild);
          }
        } else {
          footer.insertBefore(btn, footer.firstChild);
        }
      }
    }

    function tagStickerMediaCards(root = document) {
      if (byHashExt.size === 0) return;
      const cards = [];
      if (root !== document && root.hasAttribute?.('data-carousel-media-src')) cards.push(root);
      if (root.querySelectorAll) {
        const list = root.querySelectorAll('[data-carousel-media-src]');
        for (let i = 0; i < list.length; i++) cards.push(list[i]);
      }
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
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
        if (root.matches?.(BUBBLE_SEL)) bubbles.push(root);
        else {
          const ancestor = root.closest?.(BUBBLE_SEL);
          if (ancestor) bubbles.push(ancestor);
        }
      }
      if (root.querySelectorAll) {
        const list = root.querySelectorAll(BUBBLE_SEL);
        for (let i = 0; i < list.length; i++) bubbles.push(list[i]);
      }
      for (let bi = 0; bi < bubbles.length; bi++) {
        const bubble = bubbles[bi];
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
          if (!n.nodeValue || !n.nodeValue.includes(':')) continue;
          if (n.parentElement?.closest('code, pre, script, style, textarea, input, [contenteditable="true"]')) continue;
          nodes.push(n);
        }
        for (let ni = 0; ni < nodes.length; ni++) {
          const textNode = nodes[ni];
          const text = textNode.nodeValue;
          TOKEN_RE.lastIndex = 0;
          let match;
          let lastIdx = 0;
          let replaced = false;
          const frag = document.createDocumentFragment();

          while ((match = TOKEN_RE.exec(text)) !== null) {
            const stk = byName.get(match[1]);
            if (!stk) continue;
            replaced = true;
            if (match.index > lastIdx) {
              frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
            }
            const img = document.createElement('img');
            img.className = 'agy-stk-bubble-img';
            img.alt = ':' + stk.name + ':';
            img.title = ':' + stk.name + ':';
            frag.appendChild(img);
            fetchMedia(stk).then((url) => {
              if (url && img.isConnected) img.src = url;
            });
            lastIdx = match.index + match[0].length;
          }
          if (replaced) {
            if (lastIdx < text.length) {
              frag.appendChild(document.createTextNode(text.slice(lastIdx)));
            }
            textNode.parentNode?.replaceChild(frag, textNode);
          }
        }
        processedBubbles.set(bubble, bubble.textContent || '');
      }
    }

    function activeComposerFromEvent(e) {
      const t = e.target;
      if (!t || !t.closest) return null;
      return t.closest('[data-lexical-editor="true"][contenteditable="true"], [role="textbox"][contenteditable="true"]');
    }

    function bindInlineSuggestionListeners() {
      document.addEventListener('compositionstart', (e) => {
        if (activeComposerFromEvent(e)) isComposing = true;
      }, true);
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

      // Capture-phase key handler so ArrowDown / ArrowLeft / ArrowRight / Enter cleanly drive suggestion dock ONLY when engaged
      document.addEventListener('keydown', (e) => {
        if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'e') {
          e.preventDefault();
          if (isOpen) closePopover();
          else {
            const btn = document.querySelector('.agy-stk-composer-btn');
            openPopoverNear(btn?.getBoundingClientRect() || null);
          }
          return;
        }

        if (!suggestResult) {
          const ed0 = activeComposerFromEvent(e);
          if (ed0 && e.key === 'Enter' && !e.shiftKey) {
            draftBarEl?.classList.remove('open');
          }
          return;
        }
        const ed = activeComposerFromEvent(e);
        if (!ed) return;

        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          dismissedText = (ed.innerText || ed.textContent || '').replace(/\\u200B/g, '').trim();
          hideSuggestions();
          return;
        }

        if (suggestFocusIdx === -1) {
          if (e.key === 'ArrowDown' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            e.stopPropagation();
            suggestFocusIdx = 0;
            renderSuggestionDock();
            return;
          }
          if (e.key === 'Tab' && suggestResult.mode === 'colon') {
            e.preventDefault();
            e.stopPropagation();
            applySuggestedSticker(suggestResult.items[0]);
            return;
          }
          // Let Enter / normal typing pass through untouched; hide dock after sending
          if (e.key === 'Enter' && !e.shiftKey) {
            hideSuggestions();
          }
          return;
        }

        // Focused inside the suggestion strip
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          e.stopPropagation();
          suggestFocusIdx = (suggestFocusIdx + 1) % suggestResult.items.length;
          renderSuggestionDock();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          e.stopPropagation();
          suggestFocusIdx = (suggestFocusIdx - 1 + suggestResult.items.length) % suggestResult.items.length;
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
        for (let i = 0; i < mutations.length; i++) {
          const added = mutations[i].addedNodes;
          for (let j = 0; j < added.length; j++) {
            const node = added[j];
            if (node.nodeType === 1) {
              if (node.id === 'agy-stickers-shadow-host') continue;
              pendingRoots.add(node);
            }
          }
        }
        if (pendingRoots.size === 0 && !draftBarEl?.classList.contains('open')) return;
        if (rafScheduled) return;
        rafScheduled = true;
        requestAnimationFrame(() => {
          rafScheduled = false;
          if (pendingRoots.size > 40) {
            pendingRoots.clear();
            mountComposerTrigger(document);
            tagStickerMediaCards(document);
            scanUserBubbles(document);
          } else {
            for (const root of pendingRoots) {
              if (!root.isConnected) continue;
              mountComposerTrigger(root);
              tagStickerMediaCards(root);
              scanUserBubbles(root);
            }
            pendingRoots.clear();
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
    }

    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', boot, { once: true });
    } else {
      boot();
    }
  } catch {}
})();`;return`${Ut}${t}${Gt}`}function cs(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),a=e.indexOf(i,s);if(a===-1)throw new Error("\u68C0\u6D4B\u5230\u4E0D\u5B8C\u6574\u7684 AGY Stickers \u684C\u9762\u6807\u8BB0\u5757\uFF0C\u5DF2\u5B89\u5168\u4E2D\u6B62");let o=s;o>0&&e[o-1]===`
`&&o--;let l=a+i.length;return l<e.length&&e[l]===`
`&&l++,e.slice(0,o)+e.slice(l)}function fs(e,t,{dataDir:r}={}){let n=sr(e);if(t==="install"&&!n.compatible)throw new Error(`\u5BA2\u6237\u7AEF\u4E0D\u517C\u5BB9\uFF1A${n.reason}`);let i=ot(e,n.mainEntry).toString("utf8"),s=ot(e,n.preloadEntry).toString("utf8"),a=cs(i,Rt,Nt),o=cs(s,Ut,Gt),l=t==="install"?a+ss({dataDir:r}):a,c=t==="install"?o+ls():o;return is(e,{[n.mainEntry]:Buffer.from(l,"utf8"),[n.preloadEntry]:Buffer.from(c,"utf8")})}function us(e){return lt.join(it(e),"desktop-state.json")}function Jr(e){let t=us(e);if(!Re.existsSync(t))return null;try{return JSON.parse(Re.readFileSync(t,"utf8"))}catch{return null}}function ar(e,t){let r=us(e);if(!t){try{Re.unlinkSync(r)}catch{}return}We(r,JSON.stringify(t,null,2))}function ds(){if(process.platform!=="win32")return!1;try{return hs("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}function or(e){let t=new SharedArrayBuffer(4);Atomics.wait(new Int32Array(t),0,0,e)}function Lo(){if(process.platform==="win32"){try{hs("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&ds();e++)or(250);or(450)}}function Fo(){if(process.platform!=="win32")return;let e=process.env.APPDATA||"",t=process.env.LOCALAPPDATA||"",r=[lt.join(e,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),lt.join(e,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),lt.join(t,"Programs","Antigravity","Antigravity.exe")];for(let n of r)if(Re.existsSync(n)){To("cmd.exe",["/c","start","",n],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}function ps(e){let t=Io.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16);return lt.join(Mo.tmpdir(),`agy-stickers-asar-${t}.lock`)}function Xr(e){try{let t=lt.resolve(lt.dirname(e),"..","Info.plist");return Re.existsSync(t)?Re.readFileSync(t,"utf8").includes("ElectronAsarIntegrity"):!1}catch{return!1}}function yt(e,{target:t,dataDir:r,restart:n=!1}={}){let i=it(r),s=ir(t);if(e==="install"&&process.platform==="darwin"&&Xr(s))throw new Error("\u68C0\u6D4B\u5230\u5F53\u524D macOS Antigravity \u542F\u7528\u4E86 ElectronAsarIntegrity \u7B7E\u540D\u5F3A\u6821\u9A8C\uFF0C\u4E3A\u907F\u514D\u5BA2\u6237\u7AEF\u65E0\u6CD5\u542F\u52A8\u5DF2\u5B89\u5168\u4E2D\u6B62\u4FEE\u6539\u3002\u8BF7\u76F4\u63A5\u4F7F\u7528\u96F6\u4FB5\u5165\u7684\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\uFF08Studio + \u9759\u9ED8 Hook + \u514D Key \u8BC6\u56FE\uFF09\u5373\u53EF\u3002");n&&process.platform==="win32"&&Lo();let a=He(ps(s),()=>{let o=Re.readFileSync(s),l=fs(o,e,{dataDir:i});if(o.equals(l))return e==="install"?ar(i,{enabled:!0,target:s,updatedAt:new Date().toISOString()}):ar(i,null),{changed:!1,target:s};if(!fs(l,e,{dataDir:i}).equals(l))throw new Error("\u8865\u4E01\u5E42\u7B49\u6821\u9A8C\u672A\u901A\u8FC7\uFF0C\u5DF2\u4E2D\u6B62\u5199\u5165");return We(s,l),e==="install"?ar(i,{enabled:!0,target:s,updatedAt:new Date().toISOString()}):ar(i,null),{changed:!0,target:s,beforeBytes:o.length,afterBytes:l.length}});return n&&process.platform==="win32"&&Fo(),a}function lr({target:e,dataDir:t}={}){let r=Jr(t),n=null;try{n=ir(e||r?.target)}catch(a){return{found:!1,error:a.message,enabledInState:!!r?.enabled}}let i=Re.readFileSync(n),s=sr(i);return{found:!0,target:n,enabledInState:!!r?.enabled,...s}}function gs({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let i=Jr(t),s=ir(e||i?.target),a=ps(s+":watch"),o;try{o=Re.openSync(a,"wx")}catch{return"already_watching"}let l=Date.now()+n;try{for(;Date.now()<l;){let c=Jr(t);if(!c||c.enabled!==!0)return"disabled";if(!Re.existsSync(s))return"missing";let f=sr(Re.readFileSync(s));if(!f.compatible)return"incompatible";if(f.installed)return"ok";if(ds()){or(r);continue}try{return yt("install",{target:s,dataDir:t}),"repatched"}catch{or(r)}}return"timeout"}finally{try{Re.closeSync(o)}catch{}try{Re.unlinkSync(a)}catch{}}}var Oo=Do(import.meta.url),Zr=ke.dirname(Oo);function Ro(){for(let e of[ke.resolve(Zr,".."),ke.resolve(Zr,"..","..")])if(Me.existsSync(ke.join(e,"plugin.json")))return e;return ke.resolve(Zr,"..")}function ms(){return ke.join(Bo.homedir(),".gemini","config","plugins","agy-stickers")}function xs(e,t){if(Me.statSync(e).isDirectory()){Me.mkdirSync(t,{recursive:!0});for(let n of Me.readdirSync(e))n==="node_modules"||n===".git"||n==="release"||xs(ke.join(e,n),ke.join(t,n))}else Me.mkdirSync(ke.dirname(t),{recursive:!0}),Me.copyFileSync(e,t)}function No(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(i.startsWith("--")){let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let a=i.slice(2),o=e[n+1];o&&!o.startsWith("--")?(r[a]=o,n++):r[a]=!0}}else t.push(i)}return{pos:t,flags:r}}function vs(e){let t=Ro(),r=ke.join(t,"dist","server.mjs");if(!Me.existsSync(r))throw new Error("\u7F3A\u5C11 dist/server.mjs\uFF0C\u8BF7\u5148\u8FD0\u884C npm run build \u6216\u4E0B\u8F7D\u5B98\u65B9 Release \u538B\u7F29\u5305");let n=ke.resolve(e||ms());if(ke.resolve(t).toLowerCase()===n.toLowerCase()){console.log(`\u63D2\u4EF6\u5DF2\u4F4D\u4E8E\u76EE\u6807\u76EE\u5F55: ${n}`);return}let i=["plugin.json","hooks.json","LICENSE","README.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];Me.mkdirSync(n,{recursive:!0});for(let a of i){let o=ke.join(t,a);if(Me.existsSync(o)){let l=ke.join(n,a);Me.existsSync(l)&&Me.rmSync(l,{recursive:!0,force:!0}),xs(o,l)}}let s=[ke.join(t,"assets","mcp.template.json"),ke.join(t,"mcp_config.json")].find(a=>Me.existsSync(a));if(!s)throw new Error("\u7F3A\u5C11 assets/mcp.template.json\uFF0C\u65E0\u6CD5\u751F\u6210\u63D2\u4EF6 MCP \u914D\u7F6E");Me.copyFileSync(s,ke.join(n,"mcp_config.json"));try{new It().ensureStarterSeeded(n)&&console.log("[AGY Stickers] \u5DF2\u4E3A\u65B0\u7528\u6237\u653E\u5165 1 \u5F20\u300C\u5FEB\u4F20\u4F60\u7684\u56FE\uFF01\u300D\u9ED8\u8BA4\u5F15\u5BFC\u5360\u4F4D\u8868\u60C5\uFF08\u5BFC\u5165\u4E2A\u4EBA\u56FE\u540E\u53EF\u968F\u65F6\u5220\u9664\uFF09\u3002")}catch{}console.log(`[AGY Stickers] \u6838\u5FC3\u63D2\u4EF6\u5DF2\u5B89\u88C5\u81F3: ${n}`),console.log("\u4E0B\u4E00\u6B65\uFF1A\u6253\u5F00\u6216\u5237\u65B0 Antigravity\uFF0C\u5728\u63D2\u4EF6\u7BA1\u7406\u542F\u7528\u300CAGY Stickers \u4E2A\u4EBA\u8868\u60C5\u5E93\u300D\u5373\u53EF\u5F00\u7528\u3002")}async function ys(e,t=!0){if(!process.stdin.isTTY)return!1;let r=Po.createInterface({input:process.stdin,output:process.stdout});try{let n=(await r.question(e)).trim().toLowerCase();return n?n==="y"||n==="yes":t}finally{r.close()}}async function Uo({targetDir:e,target:t,dataDir:r,coreOnly:n=!1}={}){if(console.log(`
[1/2] \u6B63\u5728\u5B89\u88C5\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\uFF08\u96F6\u5BA2\u6237\u7AEF\u4FEE\u6539\uFF1A\u4FA7\u8FB9\u680F\u5DE5\u4F5C\u53F0 + AI \u96F6\u5EF6\u8FDF\u53D1\u56FE + \u514D Key \u8BC6\u56FE\uFF09\u2026`),vs(e),n||!process.stdin.isTTY)return;let i=lr({target:t,dataDir:r});if(!i.found||!i.compatible){console.log(`
[2/2] \u672A\u68C0\u6D4B\u5230\u53EF\u517C\u5BB9\u7684\u672C\u5730\u684C\u9762\u7AEF app.asar\uFF0C\u5DF2\u4FDD\u7559\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\uFF08\u53EF\u6B63\u5E38\u4F7F\u7528\u5168\u90E8\u6838\u5FC3\u529F\u80FD\uFF09\u3002`);return}if(process.platform==="darwin"&&Xr(i.target)){console.log(`
[2/2] \u68C0\u6D4B\u5230\u5F53\u524D macOS \u5BA2\u6237\u7AEF\u542F\u7528\u4E86 ElectronAsarIntegrity \u7B7E\u540D\u5F3A\u6821\u9A8C\uFF0C\u5DF2\u81EA\u52A8\u8DF3\u8FC7\u684C\u9762\u4FEE\u6539\u4EE5\u4FDD\u5B89\u5168\uFF0C\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\u5DF2\u5C31\u7EEA\u3002`);return}if(console.log(`
[2/2] \u53EF\u9009\uFF1A\u684C\u9762 UI \u589E\u5F3A\uFF08\u7EAF Node.js \u672C\u5730\u6269\u5C55\uFF0C\u968F\u65F6\u53EF\u7531 uninstall \u4E00\u952E\u6309\u5B57\u8282\u65E0\u635F\u8FD8\u539F\uFF09`),console.log("  \u53EF\u989D\u5916\u89E3\u9501\uFF1A"),console.log("  - \u8F93\u5165\u6846\u5FAE\u4FE1\u540C\u6B3E\u300C\u6253\u5B57\u8054\u60F3\u8868\u60C5\u6D6E\u7A97\u300D\uFF08\u5199\u4EE3\u7801\u4E0E\u6253\u62FC\u97F3\u81EA\u52A8\u9759\u9ED8\uFF09"),console.log("  - \u5E95\u680F\u5DE6\u4FA7\u5FEB\u6377\u8868\u60C5\u5165\u53E3\uFF08Alt+E\uFF0C\u7D27\u8D34 + \u6309\u94AE\u7EDD\u4E0D\u6324\u5360\u53D1\u9001\u952E\uFF09"),console.log("  - \u81EA\u5DF1\u53D1\u51FA\u7684 :\u6697\u53F7: \u5728\u804A\u5929\u6C14\u6CE1\u91CC\u76F4\u63A5\u663E\u793A\u539F\u901F GIF \u52A8\u56FE"),console.log("  - AI \u56DE\u590D\u8868\u60C5\u9690\u85CF\u659C\u4F53\u5C0F\u5B57\u5B57\u5E55\uFF0C\u4EE5 136px \u65E0\u8FB9\u6846\u8D34\u56FE\u5C55\u793A"),process.platform==="win32"?console.log("  \u6CE8\u610F\uFF1A\u542F\u7528\u5C06\u4FEE\u6539\u672C\u5730 resources/app.asar \u5E76\u81EA\u52A8\u91CD\u542F Antigravity\uFF0C\u8BF7\u5148\u4FDD\u5B58\u8FDB\u884C\u4E2D\u7684\u5DE5\u4F5C\u3002"):console.log("  \u6CE8\u610F\uFF1A\u542F\u7528\u5C06\u4FEE\u6539\u672C\u5730 resources/app.asar\uFF0C\u5EFA\u8BAE\u5148\u5B8C\u5168\u9000\u51FA Antigravity\u3002"),!await ys(i.installed?`
\u68C0\u6D4B\u5230\u684C\u9762 UI \u589E\u5F3A\u5DF2\u5B89\u88C5\uFF0C\u662F\u5426\u5237\u65B0\u81F3\u6700\u65B0\u7248\u672C\uFF1F[Y/n]: `:`
\u662F\u5426\u73B0\u5728\u4E00\u5E76\u542F\u7528\u300C\u684C\u9762 UI \u589E\u5F3A\u300D\uFF1F(\u56DE\u8F66\u9ED8\u8BA4\u542F\u7528\uFF0C\u8F93\u5165 N \u8DF3\u8FC7\u4EC5\u4FDD\u7559\u7EAF\u5B98\u65B9\u7248) [Y/n]: `,!0)){console.log("\u5DF2\u8DF3\u8FC7\u684C\u9762 UI \u589E\u5F3A\uFF0C\u5F53\u524D\u4E3A 100% \u96F6\u4FB5\u5165\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\u3002\u65E5\u540E\u5982\u9700\u542F\u7528\uFF0C\u91CD\u65B0\u8FD0\u884C install \u811A\u672C\u5373\u53EF\u3002");return}let a=yt("install",{target:t,dataDir:r,restart:process.platform==="win32"});console.log(a.changed?`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u5199\u5165: ${a.target}`:`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u662F\u6700\u65B0\u72B6\u6001: ${a.target}`),process.platform!=="win32"&&console.log("\u8BF7\u91CD\u65B0\u542F\u52A8 Antigravity \u751F\u6548\u3002")}function ws(e,{silentDesktopHint:t=!1}={}){let r=ke.resolve(e||ms());if(!Me.existsSync(r)){console.log(`\u672A\u68C0\u6D4B\u5230\u5DF2\u5B89\u88C5\u7684\u63D2\u4EF6\u76EE\u5F55: ${r}`);return}Me.rmSync(r,{recursive:!0,force:!0}),console.log(`[AGY Stickers] \u5DF2\u5378\u8F7D\u63D2\u4EF6\u76EE\u5F55: ${r}`),console.log(`\u60A8\u7684\u4E2A\u4EBA\u8868\u60C5\u6570\u636E\u5DF2\u5B89\u5168\u4FDD\u7559\u4E8E: ${it()}`),!t&&Me.existsSync(ke.join(it(),"desktop-state.json"))&&console.log("\u63D0\u793A\uFF1A\u68C0\u6D4B\u5230\u60A8\u6B64\u524D\u542F\u7528\u4E86\u53EF\u9009\u684C\u9762 UI \u589E\u5F3A\uFF0C\u5982\u9700\u4E00\u5E76\u79FB\u9664\u8BF7\u8FD0\u884C node dist/cli.mjs desktop uninstall\u3002")}async function Go({targetDir:e,target:t,dataDir:r}={}){let n=!1,i=lr({target:t,dataDir:r});if(i.found&&i.installed&&process.stdin.isTTY&&(console.log(`
\u68C0\u6D4B\u5230\u672C\u673A\u5DF2\u542F\u7528\u53EF\u9009\u300C\u684C\u9762 UI \u589E\u5F3A\u300D\u3002`),process.platform==="win32"&&console.log("\u6CE8\u610F\uFF1A\u65E0\u635F\u8FD8\u539F\u5BA2\u6237\u7AEF app.asar \u5C06\u81EA\u52A8\u5173\u95ED\u5E76\u91CD\u542F Antigravity\uFF0C\u8BF7\u5148\u4FDD\u5B58\u8FDB\u884C\u4E2D\u7684\u5DE5\u4F5C\u3002"),await ys("\u662F\u5426\u4E00\u5E76\u6309\u5B57\u8282\u65E0\u635F\u5378\u8F7D\u684C\u9762 UI \u589E\u5F3A\uFF1F[Y/n]: ",!0))){let a=yt("uninstall",{target:t,dataDir:r,restart:process.platform==="win32"});console.log(a.changed?`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u65E0\u635F\u8FD8\u539F: ${a.target}`:`[AGY Stickers] \u5BA2\u6237\u7AEF\u5DF2\u662F\u539F\u7248\u72B6\u6001: ${a.target}`),n=!0}ws(e,{silentDesktopHint:n})}function Ho(){console.log(`AGY Stickers CLI v1.0.0 (MIT License)

\u7528\u6CD5:
  node dist/cli.mjs install [--interactive] [--core-only] [--dir <path>]   \u5B89\u88C5\u6838\u5FC3\u63D2\u4EF6\uFF08--interactive \u4E00\u4F53\u5316\u5411\u5BFC\u542B\u53EF\u9009\u684C\u9762\u589E\u5F3A\uFF09
  node dist/cli.mjs uninstall [--interactive] [--dir <path>]               \u5378\u8F7D\u63D2\u4EF6\uFF08\u4FDD\u7559\u4E2A\u4EBA\u8868\u60C5\u6570\u636E\uFF1B--interactive \u53EF\u4E00\u5E76\u8FD8\u539F\u684C\u9762\u589E\u5F3A\uFF09
  node dist/cli.mjs desktop install [--restart] [--target <app.asar>]      \u5355\u72EC\u542F\u7528\u53EF\u9009\u684C\u9762 UI \u589E\u5F3A
  node dist/cli.mjs desktop uninstall [--restart] [--target <app.asar>]    \u5355\u72EC\u5378\u8F7D\u684C\u9762 UI \u589E\u5F3A\u5E76\u65E0\u635F\u8FD8\u539F
  node dist/cli.mjs desktop status [--target <app.asar>]                   \u67E5\u770B\u684C\u9762\u589E\u5F3A\u72B6\u6001
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]              \u6279\u91CF\u626B\u63CF\u53BB\u91CD\u5BFC\u5165\u672C\u5730\u8868\u60C5\u6587\u4EF6\u5939
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]                   \u5BFC\u5165 ZIP \u56FE\u5305
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]           \u5BFC\u51FA\u53EF\u5206\u4EAB ZIP \u56FE\u5305
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model ...]      \u53EF\u9009 BYOK \u6279\u91CF\u89C6\u89C9\u6253\u6807
  node dist/cli.mjs stats [--data-dir <dir>]                               \u67E5\u770B\u5F53\u524D\u56FE\u5E93\u7EDF\u8BA1
`)}async function zo(){let{pos:e,flags:t}=No(process.argv.slice(2)),r=e[0];if(!r||r==="help"||t.help){Ho();return}let n=t["data-dir"];if(r==="install"){t.interactive?await Uo({targetDir:t.dir,target:t.target,dataDir:n,coreOnly:!!t["core-only"]}):vs(t.dir);return}if(r==="uninstall"){t.interactive?await Go({targetDir:t.dir,target:t.target,dataDir:n}):ws(t.dir);return}if(r==="desktop"){let s=e[1],a=t.target,o=!!t.restart;if(s==="install"){let l=yt("install",{target:a,dataDir:n,restart:o});console.log(l.changed?`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u5199\u5165: ${l.target}`:`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u662F\u6700\u65B0\u72B6\u6001: ${l.target}`),o||console.log("\u8BF7\u91CD\u542F Antigravity \u751F\u6548\u3002");return}if(s==="uninstall"){let l=yt("uninstall",{target:a,dataDir:n,restart:o});console.log(l.changed?`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u65E0\u635F\u5378\u8F7D: ${l.target}`:`[AGY Stickers] \u684C\u9762\u7AEF\u672A\u5B89\u88C5\u8865\u4E01\uFF0C\u65E0\u9700\u6539\u52A8: ${l.target}`),o||console.log("\u8BF7\u91CD\u542F Antigravity \u751F\u6548\u3002");return}if(s==="status"){console.log(JSON.stringify(lr({target:a,dataDir:n}),null,2));return}if(s==="watch"){gs({target:a,dataDir:n});return}throw new Error(`\u672A\u77E5 desktop \u5B50\u547D\u4EE4: ${s}`)}let i=new It(n);if(r==="stats"){console.log(JSON.stringify({dataDir:i.dataDir,...i.stats()},null,2));return}if(r==="import-folder"){let s=e[1];if(!s)throw new Error("\u8BF7\u6307\u5B9A\u672C\u5730\u6587\u4EF6\u5939\u8DEF\u5F84");let a=Xi(i,s,{recursive:!t["no-recursive"],dedupePerceptual:!t["no-dedupe"],limit:Number(t.limit)||300});console.log(JSON.stringify(a,null,2));return}if(r==="import-pack"){let s=e[1];if(!s)throw new Error("\u8BF7\u6307\u5B9A ZIP \u56FE\u5305\u8DEF\u5F84");let a=Vi(i,Me.readFileSync(ke.resolve(s)));console.log(JSON.stringify(a,null,2));return}if(r==="export-pack"){let s=Wi(i,{outPath:t.out});console.log(JSON.stringify(s,null,2));return}if(r==="auto-tag"){let s=await Qi(i,{provider:t.provider||"gemini",apiKey:t["api-key"],baseUrl:t["base-url"],model:t.model,batchSize:Number(t["batch-size"])||16,onProgress:({batch:a,totalBatches:o,count:l})=>{console.log(`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${a}/${o} \u6279\uFF08${l} \u5F20\uFF09\u2026`)}});console.log(JSON.stringify(s,null,2));return}throw new Error(`\u672A\u77E5\u547D\u4EE4: ${r}`)}zo().catch(e=>{console.error(`[AGY Stickers \u9519\u8BEF] ${e.message}`),process.exit(1)});
