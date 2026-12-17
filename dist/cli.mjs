#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var Cs=Object.create;var vn=Object.defineProperty;var Is=Object.getOwnPropertyDescriptor;var Ms=Object.getOwnPropertyNames;var Ts=Object.getPrototypeOf,Ls=Object.prototype.hasOwnProperty;var Le=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var ye=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Bs=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ms(t))!Ls.call(e,s)&&s!==r&&vn(e,s,{get:()=>t[s],enumerable:!(n=Is(t,s))||n.enumerable});return e};var gr=(e,t,r)=>(r=e!=null?Cs(Ts(e)):{},Bs(t||!e||!e.__esModule?vn(r,"default",{value:e,enumerable:!0}):r,e));var Br=ye((al,Nn)=>{"use strict";var ca=Le("util"),On=Le("stream"),Ye=Nn.exports=function(){On.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};ca.inherits(Ye,On);Ye.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};Ye.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};Ye.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};Ye.prototype.destroySoon=Ye.prototype.end;Ye.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};Ye.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};Ye.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};Ye.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let s=this._buffers[r++],i=Math.min(s.length,e.length-t);s.copy(n,t,0,i),t+=i,i!==s.length&&(this._buffers[--r]=s.slice(i))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};Ye.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var Dr=ye(Fr=>{"use strict";var tt=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];Fr.getImagePasses=function(e,t){let r=[],n=e%8,s=t%8,i=(e-n)/8,a=(t-s)/8;for(let o=0;o<tt.length;o++){let l=tt[o],c=i*l.x.length,f=a*l.y.length;for(let h=0;h<l.x.length&&l.x[h]<n;h++)c++;for(let h=0;h<l.y.length&&l.y[h]<s;h++)f++;c>0&&f>0&&r.push({width:c,height:f,index:o})}return r};Fr.getInterlaceIterator=function(e){return function(t,r,n){let s=t%tt[n].x.length,i=(t-s)/tt[n].x.length*8+tt[n].x[s],a=r%tt[n].y.length,o=(r-a)/tt[n].y.length*8+tt[n].y[a];return i*4+o*e*4}}});var Pr=ye((ll,Un)=>{"use strict";Un.exports=function(t,r,n){let s=t+r-n,i=Math.abs(s-t),a=Math.abs(s-r),o=Math.abs(s-n);return i<=a&&i<=o?t:a<=o?r:n}});var Rr=ye((cl,Gn)=>{"use strict";var fa=Dr(),ha=Pr();function zn(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var mt=Gn.exports=function(e,t){let r=e.width,n=e.height,s=e.interlace,i=e.bpp,a=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],s){let o=fa.getImagePasses(r,n);for(let l=0;l<o.length;l++)this._images.push({byteWidth:zn(o[l].width,i,a),height:o[l].height,lineIndex:0})}else this._images.push({byteWidth:zn(r,i,a),height:n,lineIndex:0});a===8?this._xComparison=i:a===16?this._xComparison=i*2:this._xComparison=1};mt.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};mt.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,s=n-1;for(let i=0;i<r;i++){let a=e[1+i],o=i>s?t[i-n]:0;t[i]=a+o}};mt.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let s=0;s<r;s++){let i=e[1+s],a=n?n[s]:0;t[s]=i+a}};mt.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,s=n-1,i=this._lastLine;for(let a=0;a<r;a++){let o=e[1+a],l=i?i[a]:0,c=a>s?t[a-n]:0,f=Math.floor((c+l)/2);t[a]=o+f}};mt.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,s=n-1,i=this._lastLine;for(let a=0;a<r;a++){let o=e[1+a],l=i?i[a]:0,c=a>s?t[a-n]:0,f=a>s&&i?i[a-n]:0,h=ha(c,l,f);t[a]=o+h}};mt.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],s=n.byteWidth;if(t===0)r=e.slice(1,s+1);else switch(r=Buffer.alloc(s),t){case 1:this._unFilterType1(e,r,s);break;case 2:this._unFilterType2(e,r,s);break;case 3:this._unFilterType3(e,r,s);break;case 4:this._unFilterType4(e,r,s);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var jn=ye((fl,Yn)=>{"use strict";var ua=Le("util"),Hn=Br(),da=Rr(),pa=Yn.exports=function(e){Hn.call(this);let t=[],r=this;this._filter=new da(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};ua.inherits(pa,Hn)});var xt=ye((hl,$n)=>{"use strict";$n.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var Ur=ye((ul,qn)=>{"use strict";var Or=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;Or[e]=t}})();var Nr=qn.exports=function(){this._crc=-1};Nr.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=Or[(this._crc^e[t])&255]^this._crc>>>8;return!0};Nr.prototype.crc32=function(){return this._crc^-1};Nr.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=Or[(t^e[r])&255]^t>>>8;return t^-1}});var zr=ye((dl,Kn)=>{"use strict";var Ae=xt(),ga=Ur(),Ce=Kn.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Ae.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Ae.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Ae.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Ae.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Ae.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Ae.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Ce.prototype.start=function(){this.read(Ae.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Ce.prototype._parseSignature=function(e){let t=Ae.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Ce.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let i=4;i<8;i++)n+=String.fromCharCode(e[i]);let s=!!(e[4]&32);if(!this._hasIHDR&&r!==Ae.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new ga,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!s){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Ce.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Ce.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Ce.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Ce.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Ce.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],s=e[9],i=e[10],a=e[11],o=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(s in Ae.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(i!==0){this.error(new Error("Unsupported compression method"));return}if(a!==0){this.error(new Error("Unsupported filter method"));return}if(o!==0&&o!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=s;let l=Ae.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!o,palette:!!(s&Ae.COLORTYPE_PALETTE),color:!!(s&Ae.COLORTYPE_COLOR),alpha:!!(s&Ae.COLORTYPE_ALPHA),bpp:l,colorType:s}),this._handleChunkEnd()};Ce.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Ce.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Ce.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Ce.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Ae.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Ae.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Ae.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Ce.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Ce.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Ae.GAMMA_DIVISION),this._handleChunkEnd()};Ce.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Ce.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Ae.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Ce.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Ce.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var Gr=ye(Vn=>{"use strict";var Wn=Dr(),ma=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let s=t[n];e[r]=s,e[r+1]=s,e[r+2]=s,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let s=t[n];e[r]=s,e[r+1]=s,e[r+2]=s,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],xa=[function(){},function(e,t,r,n){let s=t[0];e[r]=s,e[r+1]=s,e[r+2]=s,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function ya(e,t){let r=[],n=0;function s(){if(n===e.length)throw new Error("Ran out of data");let i=e[n];n++;let a,o,l,c,f,h,u,g;switch(t){default:throw new Error("unrecognised depth");case 16:u=e[n],n++,r.push((i<<8)+u);break;case 4:u=i&15,g=i>>4,r.push(g,u);break;case 2:f=i&3,h=i>>2&3,u=i>>4&3,g=i>>6&3,r.push(g,u,h,f);break;case 1:a=i&1,o=i>>1&1,l=i>>2&1,c=i>>3&1,f=i>>4&1,h=i>>5&1,u=i>>6&1,g=i>>7&1,r.push(g,u,h,f,c,l,o,a);break}}return{get:function(i){for(;r.length<i;)s();let a=r.slice(0,i);return r=r.slice(i),a},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function va(e,t,r,n,s,i){let a=e.width,o=e.height,l=e.index;for(let c=0;c<o;c++)for(let f=0;f<a;f++){let h=r(f,c,l);ma[n](t,s,h,i),i+=n}return i}function wa(e,t,r,n,s,i){let a=e.width,o=e.height,l=e.index;for(let c=0;c<o;c++){for(let f=0;f<a;f++){let h=s.get(n),u=r(f,c,l);xa[n](t,h,u,i)}s.resetAfterLine()}}Vn.dataToBitMap=function(e,t){let r=t.width,n=t.height,s=t.depth,i=t.bpp,a=t.interlace,o;s!==8&&(o=ya(e,s));let l;s<=8?l=Buffer.alloc(r*n*4):l=new Uint16Array(r*n*4);let c=Math.pow(2,s)-1,f=0,h,u;if(a)h=Wn.getImagePasses(r,n),u=Wn.getInterlaceIterator(r,n);else{let g=0;u=function(){let b=g;return g+=4,b},h=[{width:r,height:n}]}for(let g=0;g<h.length;g++)s===8?f=va(h[g],l,u,i,e,f):wa(h[g],l,u,i,o,c);if(s===8){if(f!==e.length)throw new Error("extra data found")}else o.end();return l}});var Hr=ye((gl,Zn)=>{"use strict";function ba(e,t,r,n,s){let i=0;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let l=s[e[i]];if(!l)throw new Error("index "+e[i]+" not in palette");for(let c=0;c<4;c++)t[i+c]=l[c];i+=4}}function ka(e,t,r,n,s){let i=0;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let l=!1;if(s.length===1?s[0]===e[i]&&(l=!0):s[0]===e[i]&&s[1]===e[i+1]&&s[2]===e[i+2]&&(l=!0),l)for(let c=0;c<4;c++)t[i+c]=0;i+=4}}function _a(e,t,r,n,s){let i=255,a=Math.pow(2,s)-1,o=0;for(let l=0;l<n;l++)for(let c=0;c<r;c++){for(let f=0;f<4;f++)t[o+f]=Math.floor(e[o+f]*i/a+.5);o+=4}}Zn.exports=function(e,t,r=!1){let n=t.depth,s=t.width,i=t.height,a=t.colorType,o=t.transColor,l=t.palette,c=e;return a===3?ba(e,c,s,i,l):(o&&ka(e,c,s,i,o),n!==8&&!r&&(n===16&&(c=Buffer.alloc(s*i*4)),_a(e,c,s,i,n))),c}});var Qn=ye((ml,Xn)=>{"use strict";var Ea=Le("util"),Yr=Le("zlib"),Jn=Br(),Sa=jn(),Aa=zr(),Ca=Gr(),Ia=Hr(),qe=Xn.exports=function(e){Jn.call(this),this._parser=new Aa(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};Ea.inherits(qe,Jn);qe.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};qe.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=Yr.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,Yr.Z_MIN_CHUNK);this._inflate=Yr.createInflate({chunkSize:n});let s=r,i=this.emit.bind(this,"error");this._inflate.on("error",function(o){s&&i(o)}),this._filter.on("complete",this._complete.bind(this));let a=this._filter.write.bind(this._filter);this._inflate.on("data",function(o){s&&(o.length>s&&(o=o.slice(0,s)),s-=o.length,a(o))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};qe.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new Sa(this._bitmapInfo)};qe.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};qe.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};qe.prototype._simpleTransparency=function(){this._metaData.alpha=!0};qe.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};qe.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};qe.prototype._complete=function(e){if(this.errord)return;let t;try{let r=Ca.dataToBitMap(e,this._bitmapInfo);t=Ia(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var ti=ye((xl,ei)=>{"use strict";var Ue=xt();ei.exports=function(e,t,r,n){let s=[Ue.COLORTYPE_COLOR_ALPHA,Ue.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let b=(function(){let x=new ArrayBuffer(2);return new DataView(x).setInt16(0,256,!0),new Int16Array(x)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&b)return e}let i=n.bitDepth!==16?e:new Uint16Array(e.buffer),a=255,o=Ue.COLORTYPE_TO_BPP_MAP[n.inputColorType];o===4&&!n.inputHasAlpha&&(o=3);let l=Ue.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(a=65535,l*=2);let c=Buffer.alloc(t*r*l),f=0,h=0,u=n.bgColor||{};u.red===void 0&&(u.red=a),u.green===void 0&&(u.green=a),u.blue===void 0&&(u.blue=a);function g(){let b,x,d,p=a;switch(n.inputColorType){case Ue.COLORTYPE_COLOR_ALPHA:p=i[f+3],b=i[f],x=i[f+1],d=i[f+2];break;case Ue.COLORTYPE_COLOR:b=i[f],x=i[f+1],d=i[f+2];break;case Ue.COLORTYPE_ALPHA:p=i[f+1],b=i[f],x=b,d=b;break;case Ue.COLORTYPE_GRAYSCALE:b=i[f],x=b,d=b;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(s||(p/=a,b=Math.min(Math.max(Math.round((1-p)*u.red+p*b),0),a),x=Math.min(Math.max(Math.round((1-p)*u.green+p*x),0),a),d=Math.min(Math.max(Math.round((1-p)*u.blue+p*d),0),a))),{red:b,green:x,blue:d,alpha:p}}for(let b=0;b<r;b++)for(let x=0;x<t;x++){let d=g(i,f);switch(n.colorType){case Ue.COLORTYPE_COLOR_ALPHA:case Ue.COLORTYPE_COLOR:n.bitDepth===8?(c[h]=d.red,c[h+1]=d.green,c[h+2]=d.blue,s&&(c[h+3]=d.alpha)):(c.writeUInt16BE(d.red,h),c.writeUInt16BE(d.green,h+2),c.writeUInt16BE(d.blue,h+4),s&&c.writeUInt16BE(d.alpha,h+6));break;case Ue.COLORTYPE_ALPHA:case Ue.COLORTYPE_GRAYSCALE:{let p=(d.red+d.green+d.blue)/3;n.bitDepth===8?(c[h]=p,s&&(c[h+1]=d.alpha)):(c.writeUInt16BE(p,h),s&&c.writeUInt16BE(d.alpha,h+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}f+=o,h+=l}return c}});var ii=ye((yl,ni)=>{"use strict";var ri=Pr();function Ma(e,t,r,n,s){for(let i=0;i<r;i++)n[s+i]=e[t+i]}function Ta(e,t,r){let n=0,s=t+r;for(let i=t;i<s;i++)n+=Math.abs(e[i]);return n}function La(e,t,r,n,s,i){for(let a=0;a<r;a++){let o=a>=i?e[t+a-i]:0,l=e[t+a]-o;n[s+a]=l}}function Ba(e,t,r,n){let s=0;for(let i=0;i<r;i++){let a=i>=n?e[t+i-n]:0,o=e[t+i]-a;s+=Math.abs(o)}return s}function Fa(e,t,r,n,s){for(let i=0;i<r;i++){let a=t>0?e[t+i-r]:0,o=e[t+i]-a;n[s+i]=o}}function Da(e,t,r){let n=0,s=t+r;for(let i=t;i<s;i++){let a=t>0?e[i-r]:0,o=e[i]-a;n+=Math.abs(o)}return n}function Pa(e,t,r,n,s,i){for(let a=0;a<r;a++){let o=a>=i?e[t+a-i]:0,l=t>0?e[t+a-r]:0,c=e[t+a]-(o+l>>1);n[s+a]=c}}function Ra(e,t,r,n){let s=0;for(let i=0;i<r;i++){let a=i>=n?e[t+i-n]:0,o=t>0?e[t+i-r]:0,l=e[t+i]-(a+o>>1);s+=Math.abs(l)}return s}function Oa(e,t,r,n,s,i){for(let a=0;a<r;a++){let o=a>=i?e[t+a-i]:0,l=t>0?e[t+a-r]:0,c=t>0&&a>=i?e[t+a-(r+i)]:0,f=e[t+a]-ri(o,l,c);n[s+a]=f}}function Na(e,t,r,n){let s=0;for(let i=0;i<r;i++){let a=i>=n?e[t+i-n]:0,o=t>0?e[t+i-r]:0,l=t>0&&i>=n?e[t+i-(r+n)]:0,c=e[t+i]-ri(a,o,l);s+=Math.abs(c)}return s}var Ua={0:Ma,1:La,2:Fa,3:Pa,4:Oa},za={0:Ta,1:Ba,2:Da,3:Ra,4:Na};ni.exports=function(e,t,r,n,s){let i;if(!("filterType"in n)||n.filterType===-1)i=[0,1,2,3,4];else if(typeof n.filterType=="number")i=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(s*=2);let a=t*s,o=0,l=0,c=Buffer.alloc((a+1)*r),f=i[0];for(let h=0;h<r;h++){if(i.length>1){let u=1/0;for(let g=0;g<i.length;g++){let b=za[i[g]](e,l,a,s);b<u&&(f=i[g],u=b)}}c[o]=f,o++,Ua[f](e,l,a,c,o,s),o+=a,l+=a}return c}});var jr=ye((vl,si)=>{"use strict";var Be=xt(),Ga=Ur(),Ha=ti(),Ya=ii(),ja=Le("zlib"),rt=si.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||ja.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:Be.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:Be.COLORTYPE_COLOR_ALPHA,[Be.COLORTYPE_GRAYSCALE,Be.COLORTYPE_COLOR,Be.COLORTYPE_COLOR_ALPHA,Be.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([Be.COLORTYPE_GRAYSCALE,Be.COLORTYPE_COLOR,Be.COLORTYPE_COLOR_ALPHA,Be.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};rt.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};rt.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};rt.prototype.filterData=function(e,t,r){let n=Ha(e,t,r,this._options),s=Be.COLORTYPE_TO_BPP_MAP[this._options.colorType];return Ya(n,t,r,this._options,s)};rt.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(Ga.crc32(n.slice(4,n.length-4)),n.length-4),n};rt.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*Be.GAMMA_DIVISION),0),this._packChunk(Be.TYPE_gAMA,t)};rt.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(Be.TYPE_IHDR,r)};rt.prototype.packIDAT=function(e){return this._packChunk(Be.TYPE_IDAT,e)};rt.prototype.packIEND=function(){return this._packChunk(Be.TYPE_IEND,null)}});var ci=ye((wl,li)=>{"use strict";var $a=Le("util"),ai=Le("stream"),qa=xt(),Ka=jr(),oi=li.exports=function(e){ai.call(this);let t=e||{};this._packer=new Ka(t),this._deflate=this._packer.createDeflate(),this.readable=!0};$a.inherits(oi,ai);oi.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(qa.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let s=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(i){this.emit("data",this._packer.packIDAT(i))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(s)}});var gi=ye((Rt,pi)=>{"use strict";var fi=Le("assert").ok,yt=Le("zlib"),Wa=Le("util"),hi=Le("buffer").kMaxLength;function ot(e){if(!(this instanceof ot))return new ot(e);e&&e.chunkSize<yt.Z_MIN_CHUNK&&(e.chunkSize=yt.Z_MIN_CHUNK),yt.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function Va(e){return new ot(e)}function ui(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}ot.prototype._processChunk=function(e,t,r){if(typeof r=="function")return yt.Inflate._processChunk.call(this,e,t,r);let n=this,s=e&&e.length,i=this._chunkSize-this._offset,a=this._maxLength,o=0,l=[],c=0,f;this.on("error",function(b){f=b});function h(b,x){if(n._hadError)return;let d=i-x;if(fi(d>=0,"have should not go down"),d>0){let p=n._buffer.slice(n._offset,n._offset+d);if(n._offset+=d,p.length>a&&(p=p.slice(0,a)),l.push(p),c+=p.length,a-=p.length,a===0)return!1}return(x===0||n._offset>=n._chunkSize)&&(i=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),x===0?(o+=s-b,s=b,!0):!1}fi(this._handle,"zlib binding closed");let u;do u=this._handle.writeSync(t,e,o,s,this._buffer,this._offset,i),u=u||this._writeState;while(!this._hadError&&h(u[0],u[1]));if(this._hadError)throw f;if(c>=hi)throw ui(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+hi.toString(16)+" bytes");let g=Buffer.concat(l,c);return ui(this),g};Wa.inherits(ot,yt.Inflate);function Za(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=yt.Z_FINISH),e._processChunk(t,r)}function di(e,t){return Za(new ot(t),e)}pi.exports=Rt=di;Rt.Inflate=ot;Rt.createInflate=Va;Rt.inflateSync=di});var $r=ye((bl,xi)=>{"use strict";var mi=xi.exports=function(e){this._buffer=e,this._reads=[]};mi.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};mi.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var vi=ye(yi=>{"use strict";var Ja=$r(),Xa=Rr();yi.process=function(e,t){let r=[],n=new Ja(e);return new Xa(t,{read:n.read.bind(n),write:function(i){r.push(i)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var _i=ye((_l,ki)=>{"use strict";var wi=!0,bi=Le("zlib"),Qa=gi();bi.deflateSync||(wi=!1);var eo=$r(),to=vi(),ro=zr(),no=Gr(),io=Hr();ki.exports=function(e,t){if(!wi)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(S){r=S}let s;function i(S){s=S}function a(S){s.transColor=S}function o(S){s.palette=S}function l(){s.alpha=!0}let c;function f(S){c=S}let h=[];function u(S){h.push(S)}let g=new eo(e);if(new ro(t,{read:g.read.bind(g),error:n,metadata:i,gamma:f,palette:o,transColor:a,inflateData:u,simpleTransparency:l}).start(),g.process(),r)throw r;let x=Buffer.concat(h);h.length=0;let d;if(s.interlace)d=bi.inflateSync(x);else{let m=((s.width*s.bpp*s.depth+7>>3)+1)*s.height;d=Qa(x,{chunkSize:m,maxLength:m})}if(x=null,!d||!d.length)throw new Error("bad png - invalid inflate data response");let p=to.process(d,s);x=null;let E=no.dataToBitMap(p,s);p=null;let w=io(E,s,t.skipRescale);return s.data=w,s.gamma=c||0,s}});var Ci=ye((El,Ai)=>{"use strict";var Ei=!0,Si=Le("zlib");Si.deflateSync||(Ei=!1);var so=xt(),ao=jr();Ai.exports=function(e,t){if(!Ei)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new ao(r),s=[];s.push(Buffer.from(so.PNG_SIGNATURE)),s.push(n.packIHDR(e.width,e.height)),e.gamma&&s.push(n.packGAMA(e.gamma));let i=n.filterData(e.data,e.width,e.height),a=Si.deflateSync(i,n.getDeflateOptions());if(i=null,!a||!a.length)throw new Error("bad png - invalid compressed data response");return s.push(n.packIDAT(a)),s.push(n.packIEND()),Buffer.concat(s)}});var Ii=ye(qr=>{"use strict";var oo=_i(),lo=Ci();qr.read=function(e,t){return oo(e,t||{})};qr.write=function(e,t){return lo(e,t)}});var Li=ye(Ti=>{"use strict";var co=Le("util"),Mi=Le("stream"),fo=Qn(),ho=ci(),uo=Ii(),Fe=Ti.PNG=function(e){Mi.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new fo(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new ho(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};co.inherits(Fe,Mi);Fe.sync=uo;Fe.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Fe.prototype.parse=function(e,t){if(t){let r,n;r=function(s){this.removeListener("error",n),this.data=s,t(null,this)}.bind(this),n=function(s){this.removeListener("parsed",r),t(s,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Fe.prototype.write=function(e){return this._parser.write(e),!0};Fe.prototype.end=function(e){this._parser.end(e)};Fe.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Fe.prototype._gamma=function(e){this.gamma=e};Fe.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Fe.bitblt=function(e,t,r,n,s,i,a,o){if(r|=0,n|=0,s|=0,i|=0,a|=0,o|=0,r>e.width||n>e.height||r+s>e.width||n+i>e.height)throw new Error("bitblt reading outside image");if(a>t.width||o>t.height||a+s>t.width||o+i>t.height)throw new Error("bitblt writing outside image");for(let l=0;l<i;l++)e.data.copy(t.data,(o+l)*t.width+a<<2,(n+l)*e.width+r<<2,(n+l)*e.width+r+s<<2)};Fe.prototype.bitblt=function(e,t,r,n,s,i,a){return Fe.bitblt(this,e,t,r,n,s,i,a),this};Fe.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let s=0;s<3;s++){let i=e.data[n+s]/255;i=Math.pow(i,1/2.2/e.gamma),e.data[n+s]=Math.round(i*255)}}e.gamma=0}};Fe.prototype.adjustGamma=function(){Fe.adjustGamma(this)}});var Di=ye((Cl,er)=>{var Fi=Fi||function(e){return Buffer.from(e).toString("base64")};function po(e){var t=this,r=Math.round,n=Math.floor,s=new Array(64),i=new Array(64),a=new Array(64),o=new Array(64),l,c,f,h,u=new Array(65535),g=new Array(65535),b=new Array(64),x=new Array(64),d=[],p=0,E=7,w=new Array(64),S=new Array(64),m=new Array(64),T=new Array(256),y=new Array(2048),k,I=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],A=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],C=[0,1,2,3,4,5,6,7,8,9,10,11],U=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],M=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],j=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],R=[0,1,2,3,4,5,6,7,8,9,10,11],P=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],N=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function L(_){for(var W=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],te=0;te<64;te++){var Q=n((W[te]*_+50)/100);Q<1?Q=1:Q>255&&(Q=255),s[I[te]]=Q}for(var ae=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],oe=0;oe<64;oe++){var fe=n((ae[oe]*_+50)/100);fe<1?fe=1:fe>255&&(fe=255),i[I[oe]]=fe}for(var he=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],be=0,xe=0;xe<8;xe++)for(var D=0;D<8;D++)a[be]=1/(s[I[be]]*he[xe]*he[D]*8),o[be]=1/(i[I[be]]*he[xe]*he[D]*8),be++}function G(_,W){for(var te=0,Q=0,ae=new Array,oe=1;oe<=16;oe++){for(var fe=1;fe<=_[oe];fe++)ae[W[Q]]=[],ae[W[Q]][0]=te,ae[W[Q]][1]=oe,Q++,te++;te*=2}return ae}function ee(){l=G(A,C),c=G(j,R),f=G(U,M),h=G(P,N)}function H(){for(var _=1,W=2,te=1;te<=15;te++){for(var Q=_;Q<W;Q++)g[32767+Q]=te,u[32767+Q]=[],u[32767+Q][1]=te,u[32767+Q][0]=Q;for(var ae=-(W-1);ae<=-_;ae++)g[32767+ae]=te,u[32767+ae]=[],u[32767+ae][1]=te,u[32767+ae][0]=W-1+ae;_<<=1,W<<=1}}function Y(){for(var _=0;_<256;_++)y[_]=19595*_,y[_+256>>0]=38470*_,y[_+512>>0]=7471*_+32768,y[_+768>>0]=-11059*_,y[_+1024>>0]=-21709*_,y[_+1280>>0]=32768*_+8421375,y[_+1536>>0]=-27439*_,y[_+1792>>0]=-5329*_}function z(_){for(var W=_[0],te=_[1]-1;te>=0;)W&1<<te&&(p|=1<<E),te--,E--,E<0&&(p==255?(v(255),v(0)):v(p),E=7,p=0)}function v(_){d.push(_)}function B(_){v(_>>8&255),v(_&255)}function J(_,W){var te,Q,ae,oe,fe,he,be,xe,D=0,q,se=8,we=64;for(q=0;q<se;++q){te=_[D],Q=_[D+1],ae=_[D+2],oe=_[D+3],fe=_[D+4],he=_[D+5],be=_[D+6],xe=_[D+7];var le=te+xe,ce=te-xe,ge=Q+be,re=Q-be,ue=ae+he,Ie=ae-he,ve=oe+fe,Ne=oe-fe,je=le+ve,nt=le-ve,ft=ge+ue,ht=ge-ue;_[D]=je+ft,_[D+4]=je-ft;var kt=(ht+nt)*.707106781;_[D+2]=nt+kt,_[D+6]=nt-kt,je=Ne+Ie,ft=Ie+re,ht=re+ce;var _t=(je-ht)*.382683433,Yt=.5411961*je+_t,Et=1.306562965*ht+_t,St=ft*.707106781,At=ce+St,Ct=ce-St;_[D+5]=Ct+Yt,_[D+3]=Ct-Yt,_[D+1]=At+Et,_[D+7]=At-Et,D+=8}for(D=0,q=0;q<se;++q){te=_[D],Q=_[D+8],ae=_[D+16],oe=_[D+24],fe=_[D+32],he=_[D+40],be=_[D+48],xe=_[D+56];var an=te+xe,dr=te-xe,on=Q+be,ln=Q-be,cn=ae+he,fn=ae-he,hn=oe+fe,As=oe-fe,It=an+hn,pr=an-hn,jt=on+cn,$t=on-cn;_[D]=It+jt,_[D+32]=It-jt;var un=($t+pr)*.707106781;_[D+16]=pr+un,_[D+48]=pr-un,It=As+fn,jt=fn+ln,$t=ln+dr;var dn=(It-$t)*.382683433,pn=.5411961*It+dn,gn=1.306562965*$t+dn,mn=jt*.707106781,xn=dr+mn,yn=dr-mn;_[D+40]=yn+pn,_[D+24]=yn-pn,_[D+8]=xn+gn,_[D+56]=xn-gn,D++}var qt;for(q=0;q<we;++q)qt=_[q]*W[q],b[q]=qt>0?qt+.5|0:qt-.5|0;return b}function ne(){B(65504),B(16),v(74),v(70),v(73),v(70),v(0),v(1),v(1),v(0),B(1),B(1),v(0),v(0)}function $(_){if(_){B(65505),_[0]===69&&_[1]===120&&_[2]===105&&_[3]===102?B(_.length+2):(B(_.length+5+2),v(69),v(120),v(105),v(102),v(0));for(var W=0;W<_.length;W++)v(_[W])}}function Z(_,W){B(65472),B(17),v(8),B(W),B(_),v(3),v(1),v(17),v(0),v(2),v(17),v(1),v(3),v(17),v(1)}function V(){B(65499),B(132),v(0);for(var _=0;_<64;_++)v(s[_]);v(1);for(var W=0;W<64;W++)v(i[W])}function O(){B(65476),B(418),v(0);for(var _=0;_<16;_++)v(A[_+1]);for(var W=0;W<=11;W++)v(C[W]);v(16);for(var te=0;te<16;te++)v(U[te+1]);for(var Q=0;Q<=161;Q++)v(M[Q]);v(1);for(var ae=0;ae<16;ae++)v(j[ae+1]);for(var oe=0;oe<=11;oe++)v(R[oe]);v(17);for(var fe=0;fe<16;fe++)v(P[fe+1]);for(var he=0;he<=161;he++)v(N[he])}function F(_){typeof _>"u"||_.constructor!==Array||_.forEach(W=>{if(typeof W=="string"){B(65534);var te=W.length;B(te+2);var Q;for(Q=0;Q<te;Q++)v(W.charCodeAt(Q))}})}function ie(){B(65498),B(12),v(3),v(1),v(0),v(2),v(17),v(3),v(17),v(0),v(63),v(0)}function K(_,W,te,Q,ae){for(var oe=ae[0],fe=ae[240],he,be=16,xe=63,D=64,q=J(_,W),se=0;se<D;++se)x[I[se]]=q[se];var we=x[0]-te;te=x[0],we==0?z(Q[0]):(he=32767+we,z(Q[g[he]]),z(u[he]));for(var le=63;le>0&&x[le]==0;le--);if(le==0)return z(oe),te;for(var ce=1,ge;ce<=le;){for(var re=ce;x[ce]==0&&ce<=le;++ce);var ue=ce-re;if(ue>=be){ge=ue>>4;for(var Ie=1;Ie<=ge;++Ie)z(fe);ue=ue&15}he=32767+x[ce],z(ae[(ue<<4)+g[he]]),z(u[he]),ce++}return le!=xe&&z(oe),te}function X(){for(var _=String.fromCharCode,W=0;W<256;W++)T[W]=_(W)}this.encode=function(_,W){var te=new Date().getTime();W&&Te(W),d=new Array,p=0,E=7,B(65496),ne(),F(_.comments),$(_.exifBuffer),V(),Z(_.width,_.height),O(),ie();var Q=0,ae=0,oe=0;p=0,E=7,this.encode.displayName="_encode_";for(var fe=_.data,he=_.width,be=_.height,xe=he*4,D=he*3,q,se=0,we,le,ce,ge,re,ue,Ie,ve;se<be;){for(q=0;q<xe;){for(ge=xe*se+q,re=ge,ue=-1,Ie=0,ve=0;ve<64;ve++)Ie=ve>>3,ue=(ve&7)*4,re=ge+Ie*xe+ue,se+Ie>=be&&(re-=xe*(se+1+Ie-be)),q+ue>=xe&&(re-=q+ue-xe+4),we=fe[re++],le=fe[re++],ce=fe[re++],w[ve]=(y[we]+y[le+256>>0]+y[ce+512>>0]>>16)-128,S[ve]=(y[we+768>>0]+y[le+1024>>0]+y[ce+1280>>0]>>16)-128,m[ve]=(y[we+1280>>0]+y[le+1536>>0]+y[ce+1792>>0]>>16)-128;Q=K(w,a,Q,l,f),ae=K(S,o,ae,c,h),oe=K(m,o,oe,c,h),q+=32}se+=8}if(E>=0){var Ne=[];Ne[1]=E+1,Ne[0]=(1<<E+1)-1,z(Ne)}if(B(65497),typeof er>"u")return new Uint8Array(d);return Buffer.from(d);var je,nt};function Te(_){if(_<=0&&(_=1),_>100&&(_=100),k!=_){var W=0;_<50?W=Math.floor(5e3/_):W=Math.floor(200-_*2),L(W),k=_}}function ze(){var _=new Date().getTime();e||(e=50),X(),ee(),H(),Y(),Te(e);var W=new Date().getTime()-_}ze()}typeof er<"u"?er.exports=Bi:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=Bi);function Bi(e,t){typeof t>"u"&&(t=50);var r=new po(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var Ri=ye((Il,Wr)=>{var Kr=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,s=3406,i=2276,a=1567,o=3784,l=5793,c=2896;function f(){}function h(E,w){for(var S=0,m=[],T,y,k=16;k>0&&!E[k-1];)k--;m.push({children:[],index:0});var I=m[0],A;for(T=0;T<k;T++){for(y=0;y<E[T];y++){for(I=m.pop(),I.children[I.index]=w[S];I.index>0;){if(m.length===0)throw new Error("Could not recreate Huffman Table");I=m.pop()}for(I.index++,m.push(I);m.length<=T;)m.push(A={children:[],index:0}),I.children[I.index]=A.children,I=A;S++}T+1<k&&(m.push(A={children:[],index:0}),I.children[I.index]=A.children,I=A)}return m[0].children}function u(E,w,S,m,T,y,k,I,A,C){var U=S.precision,M=S.samplesPerLine,j=S.scanLines,R=S.mcusPerLine,P=S.progressive,N=S.maxH,L=S.maxV,G=w,ee=0,H=0;function Y(){if(H>0)return H--,ee>>H&1;if(ee=E[w++],ee==255){var D=E[w++];if(D)throw new Error("unexpected marker: "+(ee<<8|D).toString(16))}return H=7,ee>>>7}function z(D){for(var q=D,se;(se=Y())!==null;){if(q=q[se],typeof q=="number")return q;if(typeof q!="object")throw new Error("invalid huffman sequence")}return null}function v(D){for(var q=0;D>0;){var se=Y();if(se===null)return;q=q<<1|se,D--}return q}function B(D){var q=v(D);return q>=1<<D-1?q:q+(-1<<D)+1}function J(D,q){var se=z(D.huffmanTableDC),we=se===0?0:B(se);q[0]=D.pred+=we;for(var le=1;le<64;){var ce=z(D.huffmanTableAC),ge=ce&15,re=ce>>4;if(ge===0){if(re<15)break;le+=16;continue}le+=re;var ue=t[le];q[ue]=B(ge),le++}}function ne(D,q){var se=z(D.huffmanTableDC),we=se===0?0:B(se)<<A;q[0]=D.pred+=we}function $(D,q){q[0]|=Y()<<A}var Z=0;function V(D,q){if(Z>0){Z--;return}for(var se=y,we=k;se<=we;){var le=z(D.huffmanTableAC),ce=le&15,ge=le>>4;if(ce===0){if(ge<15){Z=v(ge)+(1<<ge)-1;break}se+=16;continue}se+=ge;var re=t[se];q[re]=B(ce)*(1<<A),se++}}var O=0,F;function ie(D,q){for(var se=y,we=k,le=0;se<=we;){var ce=t[se],ge=q[ce]<0?-1:1;switch(O){case 0:var re=z(D.huffmanTableAC),ue=re&15,le=re>>4;if(ue===0)le<15?(Z=v(le)+(1<<le),O=4):(le=16,O=1);else{if(ue!==1)throw new Error("invalid ACn encoding");F=B(ue),O=le?2:3}continue;case 1:case 2:q[ce]?q[ce]+=(Y()<<A)*ge:(le--,le===0&&(O=O==2?3:0));break;case 3:q[ce]?q[ce]+=(Y()<<A)*ge:(q[ce]=F<<A,O=0);break;case 4:q[ce]&&(q[ce]+=(Y()<<A)*ge);break}se++}O===4&&(Z--,Z===0&&(O=0))}function K(D,q,se,we,le){var ce=se/R|0,ge=se%R,re=ce*D.v+we,ue=ge*D.h+le;D.blocks[re]===void 0&&C.tolerantDecoding||q(D,D.blocks[re][ue])}function X(D,q,se){var we=se/D.blocksPerLine|0,le=se%D.blocksPerLine;D.blocks[we]===void 0&&C.tolerantDecoding||q(D,D.blocks[we][le])}var Te=m.length,ze,_,W,te,Q,ae;P?y===0?ae=I===0?ne:$:ae=I===0?V:ie:ae=J;var oe=0,fe,he;Te==1?he=m[0].blocksPerLine*m[0].blocksPerColumn:he=R*S.mcusPerColumn,T||(T=he);for(var be,xe;oe<he;){for(_=0;_<Te;_++)m[_].pred=0;if(Z=0,Te==1)for(ze=m[0],Q=0;Q<T;Q++)X(ze,ae,oe),oe++;else for(Q=0;Q<T;Q++){for(_=0;_<Te;_++)for(ze=m[_],be=ze.h,xe=ze.v,W=0;W<xe;W++)for(te=0;te<be;te++)K(ze,ae,oe,W,te);if(oe++,oe===he)break}if(oe===he)do{if(E[w]===255&&E[w+1]!==0)break;w+=1}while(w<E.length-2);if(H=0,fe=E[w]<<8|E[w+1],fe<65280)throw new Error("marker was not found");if(fe>=65488&&fe<=65495)w+=2;else break}return w-G}function g(E,w){var S=[],m=w.blocksPerLine,T=w.blocksPerColumn,y=m<<3,k=new Int32Array(64),I=new Uint8Array(64);function A(G,ee,H){var Y=w.quantizationTable,z,v,B,J,ne,$,Z,V,O,F=H,ie;for(ie=0;ie<64;ie++)F[ie]=G[ie]*Y[ie];for(ie=0;ie<8;++ie){var K=8*ie;if(F[1+K]==0&&F[2+K]==0&&F[3+K]==0&&F[4+K]==0&&F[5+K]==0&&F[6+K]==0&&F[7+K]==0){O=l*F[0+K]+512>>10,F[0+K]=O,F[1+K]=O,F[2+K]=O,F[3+K]=O,F[4+K]=O,F[5+K]=O,F[6+K]=O,F[7+K]=O;continue}z=l*F[0+K]+128>>8,v=l*F[4+K]+128>>8,B=F[2+K],J=F[6+K],ne=c*(F[1+K]-F[7+K])+128>>8,V=c*(F[1+K]+F[7+K])+128>>8,$=F[3+K]<<4,Z=F[5+K]<<4,O=z-v+1>>1,z=z+v+1>>1,v=O,O=B*o+J*a+128>>8,B=B*a-J*o+128>>8,J=O,O=ne-Z+1>>1,ne=ne+Z+1>>1,Z=O,O=V+$+1>>1,$=V-$+1>>1,V=O,O=z-J+1>>1,z=z+J+1>>1,J=O,O=v-B+1>>1,v=v+B+1>>1,B=O,O=ne*i+V*s+2048>>12,ne=ne*s-V*i+2048>>12,V=O,O=$*n+Z*r+2048>>12,$=$*r-Z*n+2048>>12,Z=O,F[0+K]=z+V,F[7+K]=z-V,F[1+K]=v+Z,F[6+K]=v-Z,F[2+K]=B+$,F[5+K]=B-$,F[3+K]=J+ne,F[4+K]=J-ne}for(ie=0;ie<8;++ie){var X=ie;if(F[8+X]==0&&F[16+X]==0&&F[24+X]==0&&F[32+X]==0&&F[40+X]==0&&F[48+X]==0&&F[56+X]==0){O=l*H[ie+0]+8192>>14,F[0+X]=O,F[8+X]=O,F[16+X]=O,F[24+X]=O,F[32+X]=O,F[40+X]=O,F[48+X]=O,F[56+X]=O;continue}z=l*F[0+X]+2048>>12,v=l*F[32+X]+2048>>12,B=F[16+X],J=F[48+X],ne=c*(F[8+X]-F[56+X])+2048>>12,V=c*(F[8+X]+F[56+X])+2048>>12,$=F[24+X],Z=F[40+X],O=z-v+1>>1,z=z+v+1>>1,v=O,O=B*o+J*a+2048>>12,B=B*a-J*o+2048>>12,J=O,O=ne-Z+1>>1,ne=ne+Z+1>>1,Z=O,O=V+$+1>>1,$=V-$+1>>1,V=O,O=z-J+1>>1,z=z+J+1>>1,J=O,O=v-B+1>>1,v=v+B+1>>1,B=O,O=ne*i+V*s+2048>>12,ne=ne*s-V*i+2048>>12,V=O,O=$*n+Z*r+2048>>12,$=$*r-Z*n+2048>>12,Z=O,F[0+X]=z+V,F[56+X]=z-V,F[8+X]=v+Z,F[48+X]=v-Z,F[16+X]=B+$,F[40+X]=B-$,F[24+X]=J+ne,F[32+X]=J-ne}for(ie=0;ie<64;++ie){var Te=128+(F[ie]+8>>4);ee[ie]=Te<0?0:Te>255?255:Te}}p(y*T*8);for(var C,U,M=0;M<T;M++){var j=M<<3;for(C=0;C<8;C++)S.push(new Uint8Array(y));for(var R=0;R<m;R++){A(w.blocks[M][R],I,k);var P=0,N=R<<3;for(U=0;U<8;U++){var L=S[j+U];for(C=0;C<8;C++)L[N+C]=I[P++]}}}return S}function b(E){return E<0?0:E>255?255:E}f.prototype={load:function(w){var S=new XMLHttpRequest;S.open("GET",w,!0),S.responseType="arraybuffer",S.onload=(function(){var m=new Uint8Array(S.response||S.mozResponseArrayBuffer);this.parse(m),this.onload&&this.onload()}).bind(this),S.send(null)},parse:function(w){var S=this.opts.maxResolutionInMP*1e3*1e3,m=0,T=w.length;function y(){var re=w[m]<<8|w[m+1];return m+=2,re}function k(){var re=y(),ue=w.subarray(m,m+re-2);return m+=ue.length,ue}function I(re){var ue=1,Ie=1,ve,Ne;for(Ne in re.components)re.components.hasOwnProperty(Ne)&&(ve=re.components[Ne],ue<ve.h&&(ue=ve.h),Ie<ve.v&&(Ie=ve.v));var je=Math.ceil(re.samplesPerLine/8/ue),nt=Math.ceil(re.scanLines/8/Ie);for(Ne in re.components)if(re.components.hasOwnProperty(Ne)){ve=re.components[Ne];var ft=Math.ceil(Math.ceil(re.samplesPerLine/8)*ve.h/ue),ht=Math.ceil(Math.ceil(re.scanLines/8)*ve.v/Ie),kt=je*ve.h,_t=nt*ve.v,Yt=_t*kt,Et=[];p(Yt*256);for(var St=0;St<_t;St++){for(var At=[],Ct=0;Ct<kt;Ct++)At.push(new Int32Array(64));Et.push(At)}ve.blocksPerLine=ft,ve.blocksPerColumn=ht,ve.blocks=Et}re.maxH=ue,re.maxV=Ie,re.mcusPerLine=je,re.mcusPerColumn=nt}var A=null,C=null,U=null,M,j,R=[],P=[],N=[],L=[],G=y(),ee=-1;if(this.comments=[],G!=65496)throw new Error("SOI not found");for(G=y();G!=65497;){var H,Y,z;switch(G){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var v=k();if(G===65534){var B=String.fromCharCode.apply(null,v);this.comments.push(B)}G===65504&&v[0]===74&&v[1]===70&&v[2]===73&&v[3]===70&&v[4]===0&&(A={version:{major:v[5],minor:v[6]},densityUnits:v[7],xDensity:v[8]<<8|v[9],yDensity:v[10]<<8|v[11],thumbWidth:v[12],thumbHeight:v[13],thumbData:v.subarray(14,14+3*v[12]*v[13])}),G===65505&&v[0]===69&&v[1]===120&&v[2]===105&&v[3]===102&&v[4]===0&&(this.exifBuffer=v.subarray(5,v.length)),G===65518&&v[0]===65&&v[1]===100&&v[2]===111&&v[3]===98&&v[4]===101&&v[5]===0&&(C={version:v[6],flags0:v[7]<<8|v[8],flags1:v[9]<<8|v[10],transformCode:v[11]});break;case 65499:for(var J=y(),ne=J+m-2;m<ne;){var $=w[m++];p(256);var Z=new Int32Array(64);if($>>4===0)for(Y=0;Y<64;Y++){var V=t[Y];Z[V]=w[m++]}else if($>>4===1)for(Y=0;Y<64;Y++){var V=t[Y];Z[V]=y()}else throw new Error("DQT: invalid table spec");R[$&15]=Z}break;case 65472:case 65473:case 65474:y(),M={},M.extended=G===65473,M.progressive=G===65474,M.precision=w[m++],M.scanLines=y(),M.samplesPerLine=y(),M.components={},M.componentsOrder=[];var O=M.scanLines*M.samplesPerLine;if(O>S){var F=Math.ceil((O-S)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${F}MP`)}var ie=w[m++],K,X=0,Te=0;for(H=0;H<ie;H++){K=w[m];var ze=w[m+1]>>4,_=w[m+1]&15,W=w[m+2];if(ze<=0||_<=0)throw new Error("Invalid sampling factor, expected values above 0");M.componentsOrder.push(K),M.components[K]={h:ze,v:_,quantizationIdx:W},m+=3}I(M),P.push(M);break;case 65476:var te=y();for(H=2;H<te;){var Q=w[m++],ae=new Uint8Array(16),oe=0;for(Y=0;Y<16;Y++,m++)oe+=ae[Y]=w[m];p(16+oe);var fe=new Uint8Array(oe);for(Y=0;Y<oe;Y++,m++)fe[Y]=w[m];H+=17+oe,(Q>>4===0?L:N)[Q&15]=h(ae,fe)}break;case 65501:y(),j=y();break;case 65500:y(),y();break;case 65498:var he=y(),be=w[m++],xe=[],D;for(H=0;H<be;H++){D=M.components[w[m++]];var q=w[m++];D.huffmanTableDC=L[q>>4],D.huffmanTableAC=N[q&15],xe.push(D)}var se=w[m++],we=w[m++],le=w[m++],ce=u(w,m,M,xe,j,se,we,le>>4,le&15,this.opts);m+=ce;break;case 65535:w[m]!==255&&m--;break;default:if(w[m-3]==255&&w[m-2]>=192&&w[m-2]<=254){m-=3;break}else if(G===224||G==225){if(ee!==-1)throw new Error(`first unknown JPEG marker at offset ${ee.toString(16)}, second unknown JPEG marker ${G.toString(16)} at offset ${(m-1).toString(16)}`);ee=m-1;let re=y();if(w[m+re-2]===255){m+=re-2;break}}throw new Error("unknown JPEG marker "+G.toString(16))}G=y()}if(P.length!=1)throw new Error("only single frame JPEGs supported");for(var H=0;H<P.length;H++){var ge=P[H].components;for(var Y in ge)ge[Y].quantizationTable=R[ge[Y].quantizationIdx],delete ge[Y].quantizationIdx}this.width=M.samplesPerLine,this.height=M.scanLines,this.jfif=A,this.adobe=C,this.components=[];for(var H=0;H<M.componentsOrder.length;H++){var D=M.components[M.componentsOrder[H]];this.components.push({lines:g(M,D),scaleX:D.h/M.maxH,scaleY:D.v/M.maxV})}},getData:function(w,S){var m=this.width/w,T=this.height/S,y,k,I,A,C,U,M,j,R,P,N=0,L,G,ee,H,Y,z,v,B,J,ne,$,Z=w*S*this.components.length;p(Z);var V=new Uint8Array(Z);switch(this.components.length){case 1:for(y=this.components[0],P=0;P<S;P++)for(C=y.lines[0|P*y.scaleY*T],R=0;R<w;R++)L=C[0|R*y.scaleX*m],V[N++]=L;break;case 2:for(y=this.components[0],k=this.components[1],P=0;P<S;P++)for(C=y.lines[0|P*y.scaleY*T],U=k.lines[0|P*k.scaleY*T],R=0;R<w;R++)L=C[0|R*y.scaleX*m],V[N++]=L,L=U[0|R*k.scaleX*m],V[N++]=L;break;case 3:for($=!0,this.adobe&&this.adobe.transformCode?$=!0:typeof this.opts.colorTransform<"u"&&($=!!this.opts.colorTransform),y=this.components[0],k=this.components[1],I=this.components[2],P=0;P<S;P++)for(C=y.lines[0|P*y.scaleY*T],U=k.lines[0|P*k.scaleY*T],M=I.lines[0|P*I.scaleY*T],R=0;R<w;R++)$?(L=C[0|R*y.scaleX*m],G=U[0|R*k.scaleX*m],ee=M[0|R*I.scaleX*m],B=b(L+1.402*(ee-128)),J=b(L-.3441363*(G-128)-.71413636*(ee-128)),ne=b(L+1.772*(G-128))):(B=C[0|R*y.scaleX*m],J=U[0|R*k.scaleX*m],ne=M[0|R*I.scaleX*m]),V[N++]=B,V[N++]=J,V[N++]=ne;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for($=!1,this.adobe&&this.adobe.transformCode?$=!0:typeof this.opts.colorTransform<"u"&&($=!!this.opts.colorTransform),y=this.components[0],k=this.components[1],I=this.components[2],A=this.components[3],P=0;P<S;P++)for(C=y.lines[0|P*y.scaleY*T],U=k.lines[0|P*k.scaleY*T],M=I.lines[0|P*I.scaleY*T],j=A.lines[0|P*A.scaleY*T],R=0;R<w;R++)$?(L=C[0|R*y.scaleX*m],G=U[0|R*k.scaleX*m],ee=M[0|R*I.scaleX*m],H=j[0|R*A.scaleX*m],Y=255-b(L+1.402*(ee-128)),z=255-b(L-.3441363*(G-128)-.71413636*(ee-128)),v=255-b(L+1.772*(G-128))):(Y=C[0|R*y.scaleX*m],z=U[0|R*k.scaleX*m],v=M[0|R*I.scaleX*m],H=j[0|R*A.scaleX*m]),V[N++]=255-Y,V[N++]=255-z,V[N++]=255-v,V[N++]=255-H;break;default:throw new Error("Unsupported color mode")}return V},copyToImageData:function(w,S){var m=w.width,T=w.height,y=w.data,k=this.getData(m,T),I=0,A=0,C,U,M,j,R,P,N,L,G;switch(this.components.length){case 1:for(U=0;U<T;U++)for(C=0;C<m;C++)M=k[I++],y[A++]=M,y[A++]=M,y[A++]=M,S&&(y[A++]=255);break;case 3:for(U=0;U<T;U++)for(C=0;C<m;C++)N=k[I++],L=k[I++],G=k[I++],y[A++]=N,y[A++]=L,y[A++]=G,S&&(y[A++]=255);break;case 4:for(U=0;U<T;U++)for(C=0;C<m;C++)R=k[I++],P=k[I++],M=k[I++],j=k[I++],N=255-b(R*(1-j/255)+j),L=255-b(P*(1-j/255)+j),G=255-b(M*(1-j/255)+j),y[A++]=N,y[A++]=L,y[A++]=G,S&&(y[A++]=255);break;default:throw new Error("Unsupported color mode")}}};var x=0,d=0;function p(E=0){var w=x+E;if(w>d){var S=Math.ceil((w-d)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${S}MB`)}x=w}return f.resetMaxMemoryUsage=function(E){x=0,d=E},f.getBytesAllocated=function(){return x},f.requestMemoryAllocation=p,f})();typeof Wr<"u"?Wr.exports=Pi:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=Pi);function Pi(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},s=new Uint8Array(e),i=new Kr;i.opts=n,Kr.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),i.parse(s);var a=n.formatAsRGBA?4:3,o=i.width*i.height*a;try{Kr.requestMemoryAllocation(o);var l={width:i.width,height:i.height,exifBuffer:i.exifBuffer,data:n.useTArray?new Uint8Array(o):Buffer.alloc(o)};i.comments.length>0&&(l.comments=i.comments)}catch(c){throw c instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+o):c instanceof ReferenceError&&c.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):c}return i.copyToImageData(l,n.formatAsRGBA),l}});var Ni=ye((Ml,Oi)=>{var go=Di(),mo=Ri();Oi.exports={encode:go,decode:mo}});var zi=ye(Vr=>{"use strict";function xo(e,t,r,i){var s=0,i=i===void 0?{}:i,a=i.loop===void 0?null:i.loop,o=i.palette===void 0?null:i.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function l(d){var p=d.length;if(p<2||p>256||p&p-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return p}e[s++]=71,e[s++]=73,e[s++]=70,e[s++]=56,e[s++]=57,e[s++]=97;var c=0,f=0;if(o!==null){for(var h=l(o);h>>=1;)++c;if(h=1<<c,--c,i.background!==void 0){if(f=i.background,f>=h)throw new Error("Background index out of range.");if(f===0)throw new Error("Background index explicitly passed as 0.")}}if(e[s++]=t&255,e[s++]=t>>8&255,e[s++]=r&255,e[s++]=r>>8&255,e[s++]=(o!==null?128:0)|c,e[s++]=f,e[s++]=0,o!==null)for(var u=0,g=o.length;u<g;++u){var b=o[u];e[s++]=b>>16&255,e[s++]=b>>8&255,e[s++]=b&255}if(a!==null){if(a<0||a>65535)throw new Error("Loop count invalid.");e[s++]=33,e[s++]=255,e[s++]=11,e[s++]=78,e[s++]=69,e[s++]=84,e[s++]=83,e[s++]=67,e[s++]=65,e[s++]=80,e[s++]=69,e[s++]=50,e[s++]=46,e[s++]=48,e[s++]=3,e[s++]=1,e[s++]=a&255,e[s++]=a>>8&255,e[s++]=0}var x=!1;this.addFrame=function(d,p,E,w,S,m){if(x===!0&&(--s,x=!1),m=m===void 0?{}:m,d<0||p<0||d>65535||p>65535)throw new Error("x/y invalid.");if(E<=0||w<=0||E>65535||w>65535)throw new Error("Width/Height invalid.");if(S.length<E*w)throw new Error("Not enough pixels for the frame size.");var T=!0,y=m.palette;if(y==null&&(T=!1,y=o),y==null)throw new Error("Must supply either a local or global palette.");for(var k=l(y),I=0;k>>=1;)++I;k=1<<I;var A=m.delay===void 0?0:m.delay,C=m.disposal===void 0?0:m.disposal;if(C<0||C>3)throw new Error("Disposal out of range.");var U=!1,M=0;if(m.transparent!==void 0&&m.transparent!==null&&(U=!0,M=m.transparent,M<0||M>=k))throw new Error("Transparent color index.");if((C!==0||U||A!==0)&&(e[s++]=33,e[s++]=249,e[s++]=4,e[s++]=C<<2|(U===!0?1:0),e[s++]=A&255,e[s++]=A>>8&255,e[s++]=M,e[s++]=0),e[s++]=44,e[s++]=d&255,e[s++]=d>>8&255,e[s++]=p&255,e[s++]=p>>8&255,e[s++]=E&255,e[s++]=E>>8&255,e[s++]=w&255,e[s++]=w>>8&255,e[s++]=T===!0?128|I-1:0,T===!0)for(var j=0,R=y.length;j<R;++j){var P=y[j];e[s++]=P>>16&255,e[s++]=P>>8&255,e[s++]=P&255}return s=yo(e,s,I<2?2:I,S),s},this.end=function(){return x===!1&&(e[s++]=59,x=!0),s},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(d){e=d},this.getOutputBufferPosition=function(){return s},this.setOutputBufferPosition=function(d){s=d}}function yo(e,t,r,n){e[t++]=r;var s=t++,i=1<<r,a=i-1,o=i+1,l=o+1,c=r+1,f=0,h=0;function u(m){for(;f>=m;)e[t++]=h&255,h>>=8,f-=8,t===s+256&&(e[s]=255,s=t++)}function g(m){h|=m<<f,f+=c,u(8)}var b=n[0]&a,x={};g(i);for(var d=1,p=n.length;d<p;++d){var E=n[d]&a,w=b<<8|E,S=x[w];if(S===void 0){for(h|=b<<f,f+=c;f>=8;)e[t++]=h&255,h>>=8,f-=8,t===s+256&&(e[s]=255,s=t++);l===4096?(g(i),l=o+1,c=r+1,x={}):(l>=1<<c&&++c,x[w]=l++),b=E}else b=S}return g(b),g(o),u(1),s+1===t?e[s]=0:(e[s]=t-s-1,e[t++]=0),t}function vo(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,s=e[t++],i=s>>7,a=s&7,o=1<<a+1,l=e[t++];e[t++];var c=null,f=null;i&&(c=t,f=o,t+=o*3);var h=!0,u=[],g=0,b=null,x=0,d=null;for(this.width=r,this.height=n;h&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,d=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var E=e[t++];g=e[t++]|e[t++]<<8,b=e[t++],(E&1)===0&&(b=null),x=E>>2&7,t++;break;case 254:for(;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var w=e[t++]|e[t++]<<8,S=e[t++]|e[t++]<<8,m=e[t++]|e[t++]<<8,T=e[t++]|e[t++]<<8,y=e[t++],k=y>>7,I=y>>6&1,A=y&7,C=1<<A+1,U=c,M=f,j=!1;if(k){var j=!0;U=t,M=C,t+=C*3}var R=t;for(t++;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}u.push({x:w,y:S,width:m,height:T,has_local_palette:j,palette_offset:U,palette_size:M,data_offset:R,data_length:t-R,transparent_index:b,interlaced:!!I,delay:g,disposal:x});break;case 59:h=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return u.length},this.loopCount=function(){return d},this.frameInfo=function(P){if(P<0||P>=u.length)throw new Error("Frame index out of range.");return u[P]},this.decodeAndBlitFrameBGRA=function(P,N){var L=this.frameInfo(P),G=L.width*L.height,ee=new Uint8Array(G);Ui(e,L.data_offset,ee,G);var H=L.palette_offset,Y=L.transparent_index;Y===null&&(Y=256);var z=L.width,v=r-z,B=z,J=(L.y*r+L.x)*4,ne=((L.y+L.height)*r+L.x)*4,$=J,Z=v*4;L.interlaced===!0&&(Z+=r*4*7);for(var V=8,O=0,F=ee.length;O<F;++O){var ie=ee[O];if(B===0&&($+=Z,B=z,$>=ne&&(Z=v*4+r*4*(V-1),$=J+(z+v)*(V<<1),V>>=1)),ie===Y)$+=4;else{var K=e[H+ie*3],X=e[H+ie*3+1],Te=e[H+ie*3+2];N[$++]=Te,N[$++]=X,N[$++]=K,N[$++]=255}--B}},this.decodeAndBlitFrameRGBA=function(P,N){var L=this.frameInfo(P),G=L.width*L.height,ee=new Uint8Array(G);Ui(e,L.data_offset,ee,G);var H=L.palette_offset,Y=L.transparent_index;Y===null&&(Y=256);var z=L.width,v=r-z,B=z,J=(L.y*r+L.x)*4,ne=((L.y+L.height)*r+L.x)*4,$=J,Z=v*4;L.interlaced===!0&&(Z+=r*4*7);for(var V=8,O=0,F=ee.length;O<F;++O){var ie=ee[O];if(B===0&&($+=Z,B=z,$>=ne&&(Z=v*4+r*4*(V-1),$=J+(z+v)*(V<<1),V>>=1)),ie===Y)$+=4;else{var K=e[H+ie*3],X=e[H+ie*3+1],Te=e[H+ie*3+2];N[$++]=K,N[$++]=X,N[$++]=Te,N[$++]=255}--B}}}function Ui(e,t,r,n){for(var s=e[t++],i=1<<s,a=i+1,o=a+1,l=s+1,c=(1<<l)-1,f=0,h=0,u=0,g=e[t++],b=new Int32Array(4096),x=null;;){for(;f<16&&g!==0;)h|=e[t++]<<f,f+=8,g===1?g=e[t++]:--g;if(f<l)break;var d=h&c;if(h>>=l,f-=l,d===i){o=a+1,l=s+1,c=(1<<l)-1,x=null;continue}else if(d===a)break;for(var p=d<o?d:x,E=0,w=p;w>i;)w=b[w]>>8,++E;var S=w,m=u+E+(p!==d?1:0);if(m>n){console.log("Warning, gif stream longer than expected.");return}r[u++]=S,u+=E;var T=u;for(p!==d&&(r[u++]=S),w=p;E--;)w=b[w],r[--T]=w&255,w>>=8;x!==null&&o<4096&&(b[o++]=x<<8|S,o>=c+1&&l<12&&(++l,c=c<<1|1)),x=d}return u!==n&&console.log("Warning, gif stream shorter than expected."),r}try{Vr.GifWriter=xo,Vr.GifReader=vo}catch{}});import _e from"node:fs";import Uo from"node:os";import Ee from"node:path";import zo from"node:readline/promises";import{fileURLToPath as Go}from"node:url";var Fs=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],Kt=new Map;for(let e of Fs){Kt.set(e.key.toLowerCase(),e.key),Kt.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)Kt.set(t.toLowerCase(),e.key)}function mr(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function Je(e){let t=mr(e||process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let r=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(r){let n=r.toLowerCase();if(n.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(n)&&!n.startsWith("c.")&&n!=="c"&&n!=="posix")return"en"}try{let n=Intl.DateTimeFormat().resolvedOptions().locale||"";return String(n).toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function Wt(e){let t=String(e||"").trim();return t?Kt.get(t.toLowerCase())||t.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}import Mt from"node:crypto";import pe from"node:fs";import Ds from"node:os";import Pe from"node:path";import{pathToFileURL as Ps}from"node:url";var wn=1,it=8*1024*1024,ut=64*1024*1024,Lt=512,bn=["\u5F00\u5FC3\u5927\u7B11","\u53EF\u7231\u5356\u840C","\u7591\u60D1\u601D\u8003","\u65E0\u8BED\u5410\u69FD","\u9707\u60CA\u79BB\u8C31","\u70B9\u8D5E\u6536\u5230","\u59D4\u5C48\u5D29\u6E83","\u8C03\u4F83\u9634\u9633","\u6577\u884D\u6478\u9C7C","\u65E5\u5E38\u53CD\u5E94"];function Xe(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||Pe.join(Ds.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return Pe.resolve(t)}function st(e){return!Buffer.isBuffer(e)||e.length<12?null:e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71&&e[4]===13&&e[5]===10&&e[6]===26&&e[7]===10?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e[0]===82&&e[1]===73&&e[2]===70&&e[3]===70&&e[8]===87&&e[9]===69&&e[10]===66&&e[11]===80?"webp":null}function Rs(e){switch(e){case"png":return"image/png";case"jpg":return"image/jpeg";case"gif":return"image/gif";case"webp":return"image/webp";default:return"application/octet-stream"}}function xr(e){let t=String(e??"").trim().replace(/^:+|:+$/g,"").replace(/[\r\n\t\0<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?t.slice(0,32).trim():t}function Vt(e){return Mt.createHash("sha256").update(e).digest("hex")}function kn(e){let t=new SharedArrayBuffer(4);Atomics.wait(new Int32Array(t),0,0,e)}function We(e,t){pe.mkdirSync(Pe.dirname(e),{recursive:!0});let r=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;pe.writeFileSync(r,t);let n=null;for(let s=0;s<10;s++)try{pe.renameSync(r,e),n=null;break}catch(i){if(n=i,i&&(i.code==="EPERM"||i.code==="EBUSY"||i.code==="EACCES")){kn(35*(s+1));continue}break}if(n){try{pe.unlinkSync(r)}catch{}throw n}}function Os(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Ge(e,t,{timeoutMs:r=8e3}={}){pe.mkdirSync(Pe.dirname(e),{recursive:!0});let n=`${process.pid}-${Date.now()}-${Mt.randomBytes(4).toString("hex")}`,s=null,i=Date.now()+r;for(;s===null;)try{s=pe.openSync(e,"wx"),pe.writeSync(s,`${process.pid}
${Date.now()}
${n}
`)}catch(a){if(a?.code!=="EEXIST")throw a;try{let o=pe.statSync(e),l=Date.now()-o.mtimeMs,c=0;try{let b=pe.readFileSync(e,"utf8").split(/\r?\n/,1)[0];c=Number.parseInt(b,10)}catch{}let h=Number.isInteger(c)&&c>0&&!Os(c)&&l>250,u=(!Number.isInteger(c)||c<=0)&&l>15e3,g=l>12e4;if(h||u||g){pe.unlinkSync(e);continue}}catch{}if(Date.now()>i)throw new Error("\u56FE\u5E93\u9501\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");kn(25)}try{return t()}finally{try{pe.closeSync(s)}catch{}try{pe.readFileSync(e,"utf8").includes(n)&&pe.unlinkSync(e)}catch{}}}var Tt=class{constructor(t){this.dataDir=Xe(t),this.indexPath=Pe.join(this.dataDir,"library.json"),this.fingerprintsPath=Pe.join(this.dataDir,"fingerprints.json"),this.mediaDir=Pe.join(this.dataDir,"media"),this.batchesDir=Pe.join(this.dataDir,"batches"),this.exportsDir=Pe.join(this.dataDir,"exports"),this.lockPath=Pe.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,this._ensureDirs()}_ensureDirs(){pe.mkdirSync(this.mediaDir,{recursive:!0}),pe.mkdirSync(this.batchesDir,{recursive:!0}),pe.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:wn,updatedAt:new Date().toISOString(),prefs:{surface:"auto",density:"cozy",clickMode:"attach",lang:"auto"},stickers:[]}}getPrefs(){return{surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",...this.readIndex().prefs||{}}}savePrefs(t={}){return Ge(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n={surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",...r.prefs||{},...t};return t.lang!==void 0&&(n.lang=mr(t.lang)),r.prefs=n,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let s=new Map,i=new Map,a=new Map,o={},l=0,c=0,f=0,h=0;for(let u of t.stickers)s.set(u.id,u),i.set(u.name,u),u.hash&&!a.has(u.hash)&&a.set(u.hash,u),o[u.category]=(o[u.category]||0)+1,u.animated&&l++,u.annotated&&c++,u.pendingTag&&f++,u.pinned&&h++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:s,byName:i,byHash:a,stats:{total:t.stickers.length,animated:l,annotated:c,pendingTag:f,pinned:h,categories:o}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=pe.statSync(this.indexPath)}catch{return this._rebuildCache(this._emptyIndex(),-1,-1)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;try{let s=pe.readFileSync(this.indexPath,"utf8"),i=JSON.parse(s);return!i||!Array.isArray(i.stickers)?this._rebuildCache(this._emptyIndex(),n.mtimeMs,n.size):this._rebuildCache(i,n.mtimeMs,n.size)}catch{return this._rebuildCache(this._emptyIndex(),n.mtimeMs,n.size)}}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=wn,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);We(this.indexPath,r);let n=Date.now(),s=Buffer.byteLength(r,"utf8");try{let i=pe.statSync(this.indexPath);n=i.mtimeMs,s=i.size}catch{}this._rebuildCache(t,n,s)}readFingerprints(){if(!pe.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(pe.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){We(this.fingerprintsPath,JSON.stringify(t))}mediaPathFor(t){return Pe.join(this.mediaDir,`${t.hash}.${t.ext}`)}mediaUriFor(t){return Ps(this.mediaPathFor(t)).href}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll(){return this._loadCache().doc.stickers}getById(t){return this._loadCache().byId.get(t)||null}getByName(t){let r=String(t??"").trim().replace(/^:+|:+$/g,"");return this._loadCache().byName.get(r)||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!pe.existsSync(r))throw new Error(`\u627E\u4E0D\u5230\u672C\u5730\u5A92\u4F53\u6587\u4EF6: ${t.name}`);return pe.readFileSync(r)}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let s=this.readMediaBytes(t),i=`data:${Rs(t.ext)};base64,${s.toString("base64")}`,a=i.length,o=32*1024*1024;if(a<4*1024*1024){for(;(this._mediaLruBytes+a>o||this._mediaLru.size>=256)&&this._mediaLru.size>0;){let l=this._mediaLru.keys().next().value,c=this._mediaLru.get(l);this._mediaLru.delete(l),this._mediaLruBytes-=c?c.length:0}this._mediaLru.set(r,i),this._mediaLruBytes+=a}return i}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,useCount:Number(t.useCount||0),token:`:${t.name}:`,original:r,reply:this.formatReply(t)}}_allocateUniqueName(t,r,n=null){let s=new Set(t.filter(a=>a.id!==n).map(a=>a.name.toLowerCase())),i=xr(r);if(!s.has(i.toLowerCase()))return i;for(let a=2;a<1e4;a++){let o=`_${a}`,l=i.slice(0,Math.max(1,32-o.length))+o;if(!s.has(l.toLowerCase()))return l}return`stk_${Mt.randomBytes(4).toString("hex")}`}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:Ge(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,s=new Set,i=new Map;for(let u of r.stickers)n.set(u.name.toLowerCase(),u),s.add(u.id),u.hash&&!i.has(u.hash)&&i.set(u.hash,u);let a=this.readFingerprints(),o=!1,l=[],c=[],f=[],h=new Date().toISOString();for(let u of t)try{let{name:g,category:b="\u65E5\u5E38\u53CD\u5E94",keywords:x="",buffer:d,meta:p={},annotated:E=!1,pendingTag:w=!1,dedupeByHash:S=!0,autoRename:m=!0}=u;if(!Buffer.isBuffer(d)||d.length===0)throw new Error("Image buffer is empty");if(d.length>it)throw new Error(`Sticker exceeds maximum size of ${Math.round(it/1024/1024)} MiB`);let T=p.ext||st(d);if(!T)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let y=u.hash||Vt(d);if(S&&i.has(y)){c.push(i.get(y));continue}let k=xr(g||(m?`sticker_${y.slice(0,6)}`:"")),I=n.get(k.toLowerCase());if(I){if(!m){if(I.hash===y){c.push(I);continue}throw new Error(`Sticker name "${k}" already exists`)}let M=null;for(let j=2;j<1e4;j++){let R=`_${j}`,P=k.slice(0,Math.max(1,32-R.length))+R;if(!n.has(P.toLowerCase())){M=P;break}}k=M||`stk_${Mt.randomBytes(4).toString("hex")}`}let A=Pe.join(this.mediaDir,`${y}.${T}`);pe.existsSync(A)||We(A,d);let C=`stk_${y.slice(0,12)}`;s.has(C)&&(C=`stk_${y.slice(0,8)}_${Mt.randomBytes(2).toString("hex")}`);let U={id:C,name:k,category:Wt(b||"\u65E5\u5E38\u53CD\u5E94"),keywords:String(x||"").trim().slice(0,500),hash:y,dhash:p.dhash||null,ext:T,animated:!!(p.animated??T==="gif"),width:Number(p.width||0),height:Number(p.height||0),bytes:d.length,annotated:!!E,pendingTag:!!w,pinned:!1,useCount:0,createdAt:h,updatedAt:h};r.stickers.push(U),n.set(k.toLowerCase(),U),s.add(C),i.set(y,U),l.push(U),p.fingerprint&&(a[y]=p.fingerprint,o=!0)}catch(g){f.push(g.message)}return l.length>0&&this._writeIndex(r),o&&this.writeFingerprints(a),{added:l,duplicates:c,errors:f}})}updateSticker(t,{newName:r,category:n,keywords:s,annotated:i=!0,pendingTag:a}={}){return Ge(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),l=String(t??"").trim().replace(/^:+|:+$/g,""),c=o.stickers.findIndex(x=>x.id===l||x.name===l);if(c===-1)throw new Error(`Sticker not found: "${l}"`);let f=o.stickers[c],h=f.name,u=f.name;if(r!==void 0&&String(r).trim()&&(u=xr(r),u.toLowerCase()!==f.name.toLowerCase()&&o.stickers.find(d=>d.id!==f.id&&d.name.toLowerCase()===u.toLowerCase())))throw new Error(`Sticker name "${u}" already exists`);let g=n!==void 0?Wt(n):f.category,b=s!==void 0?String(s).trim().slice(0,500):f.keywords;return f.name=u,f.category=g,f.keywords=b,i!==void 0&&(f.annotated=!!i),a!==void 0?f.pendingTag=!!a:b.length>0&&(f.pendingTag=!1),f.updatedAt=new Date().toISOString(),this._writeIndex(o),{oldName:h,sticker:f}})}applyBatchTags(t,{markAnnotated:r=!1}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[]}:Ge(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),s=0,i=[];for(let a of t){let o=String(a?.id||a?.name||"").trim().replace(/^:+|:+$/g,""),l=n.stickers.find(c=>c.id===o||c.name===o);if(!l){i.push(`Sticker not found: ${o}`);continue}try{a.name&&String(a.name).trim()&&(l.name=this._allocateUniqueName(n.stickers,a.name,l.id)),a.category&&String(a.category).trim()&&(l.category=Wt(a.category)),a.keywords!==void 0&&(l.keywords=String(a.keywords).trim().slice(0,500)),l.pendingTag=!1,r&&(l.annotated=!0),l.updatedAt=new Date().toISOString(),s++}catch(c){i.push(`${o}: ${c.message}`)}}return s>0&&this._writeIndex(n),{updated:s,errors:i}})}togglePin(t){return Ge(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=String(t??"").trim().replace(/^:+|:+$/g,""),s=r.stickers.find(i=>i.id===n||i.name===n);if(!s)throw new Error(`\u672A\u627E\u5230\u8868\u60C5\u300C${n}\u300D`);return s.pinned=!s.pinned,s.updatedAt=new Date().toISOString(),this._writeIndex(r),s})}recordUsage(t,{defer:r=!1}={}){let n=String(t??"").trim().replace(/^:+|:+$/g,"");if(r){let s=this.getById(n)||this.getByName(n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(s.id,(this._pendingUsage.get(s.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),s):null}return Ge(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),i=s.stickers.find(a=>a.id===n||a.name===n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._writeIndex(s),i):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Ge(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,s=new Date().toISOString();for(let[i,a]of t){let o=r.stickers.find(l=>l.id===i);o&&(o.useCount=(o.useCount||0)+a,o.lastUsedAt=s,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t){return Ge(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=String(t??"").trim().replace(/^:+|:+$/g,""),s=r.stickers.findIndex(o=>o.id===n||o.name===n);if(s===-1)throw new Error(`\u672A\u627E\u5230\u8868\u60C5\u300C${n}\u300D`);let[i]=r.stickers.splice(s,1);if(this._writeIndex(r),!r.stickers.some(o=>o.hash===i.hash&&o.ext===i.ext)){this._mediaLru.delete(`${i.hash}.${i.ext}`);try{pe.unlinkSync(this.mediaPathFor(i))}catch{}try{let o=this.readFingerprints();o[i.hash]&&(delete o[i.hash],this.writeFingerprints(o))}catch{}}return i})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}ensureStarterSeeded(t){if(!t||pe.existsSync(this.indexPath))return!1;let r=Pe.join(t,"assets","starter","welcome_sticker.png");return pe.existsSync(r)?Ge(this.lockPath,()=>{if(pe.existsSync(this.indexPath))return!1;let n=pe.readFileSync(r),s=st(n);if(!s)return!1;let i=Vt(n),a=Pe.join(this.mediaDir,`${i}.${s}`);pe.existsSync(a)||We(a,n);let o=new Date().toISOString(),l=this._emptyIndex();return l.seededStarter=!0,l.stickers.push({id:`stk_${i.slice(0,12)}`,name:"\u5FEB\u4F20\u4F60\u7684\u56FE",category:"\u65E5\u5E38\u53CD\u5E94",keywords:"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter",hash:i,dhash:null,ext:s,animated:!1,width:256,height:256,bytes:n.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:o,updatedAt:o}),this._writeIndex(l),!0}):!1}};import So from"node:crypto";import Nt from"node:fs";import Ke from"node:path";import{createRequire as Ns}from"module";var Us=Ns("/"),pt,zs,Gs;try{pt=Us("worker_threads"),zs=pt.Worker,Gs=pt.isMarkedAsUntransferable}catch{}var me=Uint8Array,Re=Uint16Array,Ir=Int32Array,Xt=new me([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Qt=new me([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),kr=new me([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),In=function(e,t){for(var r=new Re(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var s=new Ir(r[30]),n=1;n<30;++n)for(var i=r[n];i<r[n+1];++i)s[i]=i-r[n]<<5|n;return{b:r,r:s}},pt=In(Xt,2),Mn=pt.b,_r=pt.r;Mn[28]=258,_r[258]=28;var Tn=In(Qt,0),Hs=Tn.b,_n=Tn.r,Er=new Re(32768);for(de=0;de<32768;++de)Ve=(de&43690)>>1|(de&21845)<<1,Ve=(Ve&52428)>>2|(Ve&13107)<<2,Ve=(Ve&61680)>>4|(Ve&3855)<<4,Er[de]=((Ve&65280)>>8|(Ve&255)<<8)>>1;var Ve,de,$e=(function(e,t,r){for(var n=e.length,s=0,i=new Re(t);s<n;++s)e[s]&&++i[e[s]-1];var a=new Re(t);for(s=1;s<t;++s)a[s]=a[s-1]+i[s-1]<<1;var o;if(r){o=new Re(1<<t);var l=15-t;for(s=0;s<n;++s)if(e[s])for(var c=s<<4|e[s],f=t-e[s],h=a[e[s]-1]++<<f,u=h|(1<<f)-1;h<=u;++h)o[Er[h]>>l]=c}else for(o=new Re(n),s=0;s<n;++s)e[s]&&(o[s]=Er[a[e[s]-1]++]>>15-e[s]);return o}),et=new me(288);for(de=0;de<144;++de)et[de]=8;var de;for(de=144;de<256;++de)et[de]=9;var de;for(de=256;de<280;++de)et[de]=7;var de;for(de=280;de<288;++de)et[de]=8;var de,Pt=new me(32);for(de=0;de<32;++de)Pt[de]=5;var de,Ys=$e(et,9,0),js=$e(et,9,1),$s=$e(Pt,5,0),qs=$e(Pt,5,1),yr=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},He=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},vr=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},Mr=function(e){return(e+7)/8|0},gt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new me(e.subarray(t,r))};var Ks=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ke=function(e,t,r){var n=new Error(t||Ks[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,ke),!r)throw n;return n},Ws=function(e,t,r,n){var s=e.length,i=n?n.length:0,a=s*8,o=!r,l=t.i,c=o||l!=2,f=t.f||0,h=t.p||0,u=t.b||0,g=t.l,b=t.d,x=t.m,d=t.n;if(!s||f&&!g)return o?new me(0):r.subarray(0,t.b||0);o&&(r=new me(s*3));var p=function(O){var F=r.length;if(O>F){var ie=new me(Math.max(F*2,O));ie.set(r),r=ie}};do{if(!g){f=He(e,h,1);var E=He(e,h+1,3);if(h+=3,E)if(E==1)g=js,b=qs,x=9,d=5;else if(E==2){var T=He(e,h,31)+257,y=He(e,h+10,15)+4,k=T+He(e,h+5,31)+1;h+=14;for(var I=new me(k),A=new me(19),C=0;C<y;++C)A[kr[C]]=He(e,h+C*3,7);h+=y*3;for(var U=yr(A),M=(1<<U)-1,j=$e(A,U,1),C=0;C<k;){var R=j[He(e,h,M)];h+=R&15;var w=R>>4;if(w<16)I[C++]=w;else{var P=0,N=0;for(w==16?(N=3+He(e,h,3),h+=2,P=I[C-1]):w==17?(N=3+He(e,h,7),h+=3):w==18&&(N=11+He(e,h,127),h+=7);N--;)I[C++]=P}}var L=I.subarray(0,T),G=I.subarray(T);x=yr(L),d=yr(G),g=$e(L,x,1),b=$e(G,d,1)}else ke(1);else{var w=Mr(h)+4,S=e[w-4]|e[w-3]<<8,m=w+S;if(m>s){l&&ke(0);break}c&&p(u+S),r.set(e.subarray(w,Math.min(m,w+r.length-u)),u),t.b=u+=S,t.p=h=m*8,t.f=f;continue}if(h>a){l&&ke(0);break}}c&&p(u+131072);for(var ee=(1<<x)-1,H=(1<<d)-1,Y=h;;Y=h){var P=g[vr(e,h)&ee],z=P>>4;if(h+=P&15,h>a){l&&ke(0);break}if(P||ke(2),z<256)r[u++]=z;else if(z==256){Y=h,g=null;break}else{var v=z-254;if(z>264){var C=z-257,B=Xt[C];v=He(e,h,(1<<B)-1)+Mn[C],h+=B}var J=b[vr(e,h)&H],ne=J>>4;J||ke(3),h+=J&15;var G=Hs[ne];if(ne>3){var B=Qt[ne];G+=vr(e,h)&(1<<B)-1,h+=B}if(h>a){l&&ke(0);break}c&&p(u+131072);var $=u+v;if(u<G){var Z=i-G,V=Math.min(G,$);for(Z+u<0&&ke(3);u<V;++u)r[u]=n[Z+u]}for(;u<$;++u)r[u]=r[u-G]}}t.l=g,t.p=Y,t.b=u,t.f=f,g&&(f=1,t.m=x,t.d=b,t.n=d)}while(!f&&(c||u<r.length));return u!=r.length&&o?gt(r,0,u):r.subarray(0,u)},Ze=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},Bt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},wr=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var s=r.length,i=r.slice();if(s<=1){var a=s&&r[0].s,o=new me(a+1);return o[a]=1,{t:o,l:1}}r.sort(function(T,y){return T.f-y.f}),r.push({s:-1,f:25001});var l=r[0],c=r[1],f=0,h=1,u=2;for(r[0]={s:-1,f:l.f+c.f,l,r:c};h!=s-1;)l=r[r[f].f<r[u].f?f++:u++],c=r[f!=h&&r[f].f<r[u].f?f++:u++],r[h++]={s:-1,f:l.f+c.f,l,r:c};for(var g=i[0].s,n=1;n<s;++n)i[n].s>g&&(g=i[n].s);var b=new Re(g+1),x=Sr(r[h-1],b,0);if(x>t){var n=0,d=0,p=x-t,E=1<<p;for(i.sort(function(y,k){return b[k.s]-b[y.s]||y.f-k.f});n<s;++n){var w=i[n].s;if(b[w]>t)d+=E-(1<<x-b[w]),b[w]=t;else break}for(d>>=p;d>0;){var S=i[n].s;b[S]<t?d-=1<<t-b[S]++-1:++n}for(;n>=0&&d;--n){var m=i[n].s;b[m]==t&&(--b[m],++d)}x=t}return{t:new me(b),l:x}},Sr=function(e,t,r){return e.s==-1?Math.max(Sr(e.l,t,r+1),Sr(e.r,t,r+1)):t[e.s]=r},En=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new Re(++t),n=0,s=e[0],i=1,a=function(l){r[n++]=l},o=1;o<=t;++o)if(e[o]==s&&o!=t)++i;else{if(!s&&i>2){for(;i>138;i-=138)a(32754);i>2&&(a(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(a(s),--i;i>6;i-=6)a(8304);i>2&&(a(i-3<<5|8208),i=0)}for(;i--;)a(s);i=1,s=e[o]}return{c:r.subarray(0,n),n:t}},Ft=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},Ln=function(e,t,r){var n=r.length,s=Mr(t+2);e[s]=n,e[s+1]=n>>8,e[s+2]=e[s]^255,e[s+3]=e[s+1]^255;for(var i=0;i<n;++i)e[s+i+4]=r[i];return(s+4+n)*8},Sn=function(e,t,r,n,s,i,a,o,l,c,f){Ze(t,f++,r),++s[256];for(var h=wr(s,15),u=h.t,g=h.l,b=wr(i,15),x=b.t,d=b.l,p=En(u),E=p.c,w=p.n,S=En(x),m=S.c,T=S.n,y=new Re(19),k=0;k<E.length;++k)++y[E[k]&31];for(var k=0;k<m.length;++k)++y[m[k]&31];for(var I=wr(y,7),A=I.t,C=I.l,U=19;U>4&&!A[kr[U-1]];--U);var M=c+5<<3,j=Ft(s,et)+Ft(i,Pt)+a,R=Ft(s,u)+Ft(i,x)+a+14+3*U+Ft(y,A)+2*y[16]+3*y[17]+7*y[18];if(l>=0&&M<=j&&M<=R)return Ln(t,f,e.subarray(l,l+c));var P,N,L,G;if(Ze(t,f,1+(R<j)),f+=2,R<j){P=$e(u,g,0),N=u,L=$e(x,d,0),G=x;var ee=$e(A,C,0);Ze(t,f,w-257),Ze(t,f+5,T-1),Ze(t,f+10,U-4),f+=14;for(var k=0;k<U;++k)Ze(t,f+3*k,A[kr[k]]);f+=3*U;for(var H=[E,m],Y=0;Y<2;++Y)for(var z=H[Y],k=0;k<z.length;++k){var v=z[k]&31;Ze(t,f,ee[v]),f+=A[v],v>15&&(Ze(t,f,z[k]>>5&127),f+=z[k]>>12)}}else P=Ys,N=et,L=$s,G=Pt;for(var k=0;k<o;++k){var B=n[k];if(B>255){var v=B>>18&31;Bt(t,f,P[v+257]),f+=N[v+257],v>7&&(Ze(t,f,B>>23&31),f+=Xt[v]);var J=B&31;Bt(t,f,L[J]),f+=G[J],J>3&&(Bt(t,f,B>>5&8191),f+=Qt[J])}else Bt(t,f,P[B]),f+=N[B]}return Bt(t,f,P[256]),f+N[256]},Vs=new Ir([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Dt=new me(0),Zs=function(e,t,r,n,s,i){var a=i.z==null?e.length:i.z,o=new me(n+a+5*(1+Math.ceil(a/7e3))+s),l=o.subarray(n,o.length-s),c=i.l,f=(i.r||0)&7,h=i.w||0;if(t){f&&(l[0]=i.r>>3);for(var u=Vs[t-1],g=u>>13,b=u&8191,x=(1<<r)-1,d=i.p||new Re(32768),p=i.h||new Re(x+1),E=Math.ceil(r/3),w=2*E,S=function(X){return(e[X]^e[X+1]<<E^e[X+2]<<w)&x},m=new Ir(25e3),T=new Re(288),y=new Re(32),k=0,I=0,A=i.i||0,C=0,U=h;A+2<a;++A){var M=S(A),j=A&32767,R=p[M];if(d[j]=R,p[M]=j,h<=A){var P=a-A;if((k>7e3||C>24576)&&(P>423||!c)){f=Sn(e,l,0,m,T,y,I,C,U,A-U,f),C=k=I=0,U=A;for(var N=0;N<286;++N)T[N]=0;for(var N=0;N<30;++N)y[N]=0}var L=2,G=0,ee=b,H=j-R&32767;if(P>2&&M==S(A-H))for(var Y=Math.min(g,P)-1,z=Math.min(32767,A),v=Math.min(258,P);H<=z&&--ee&&j!=R;){if(e[A+L]==e[A+L-H]){for(var B=0;B<v&&e[A+B]==e[A+B-H];++B);if(B>L){if(L=B,G=H,B>Y)break;for(var J=Math.min(H,B-2),ne=0,N=0;N<J;++N){var $=A-H+N&32767,Z=d[$],V=$-Z&32767;V>ne&&(ne=V,R=$)}}}j=R,R=d[j],H+=j-R&32767}if(G){m[C++]=268435456|_r[L]<<18|_n[G];var O=_r[L]&31,F=_n[G]&31;I+=Xt[O]+Qt[F],++T[257+O],++y[F],h=A+L,++k}else m[C++]=e[A],++T[e[A]]}}for(A=Math.max(A,h);A<a;++A)m[C++]=e[A],++T[e[A]];f=Sn(e,l,c,m,T,y,I,C,U,A-U,f),c||(i.r=f&7|l[f/8|0]<<3,f-=7,i.h=p,i.p=d,i.i=A)}else{for(var ie=Math.max(a,h+c),A=h;A<ie;A+=65535){var K=A+65535;K>=a&&(l[f/8|0]=c,K=a),f=Ln(l,f+1,e.subarray(A,K))}i.i=a}return gt(o,0,n+Mr(f)+s)},Js=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),Xs=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=Js[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Qs=function(e,t,r,n,s){if(!s&&(s={l:1},t.dictionary)){var i=t.dictionary.subarray(-32768),a=new me(i.length+e.length);a.set(i),a.set(e,i.length),e=a,s.w=i.length}return Zs(e,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,s)},Tr=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var dt=function(e,t){return e[t]|e[t+1]<<8},at=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},br=function(e,t){return at(e,t)+at(e,t+4)*4294967296},Se=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},Qe=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function ea(e,t){return Qs(e,t||{},0,0)}var ta=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new me(32768),this.p=new me(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||ke(5),this.d&&ke(4),!this.p.length)this.p=t;else if(t.length){var r=new me(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=Ws(this.p,this.s,this.o);if(this.ondata(gt(n,r,this.s.b),this.d),this.o=new me(n.buffer,n.byteOffset),this.s.b>262144){var s=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new me(524288)),this.o.set(s),this.s.b=32768}this.p=gt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var Bn=function(e,t,r,n){for(var s in e){var i=e[s],a=t+s,o=n;Array.isArray(i)&&(o=Tr(n,i[1]),i=i[0]),ArrayBuffer.isView(i)?r[a]=[i,o]:(r[a+="/"]=[new me(0),o],Bn(i,a,r,n))}},An=typeof TextEncoder<"u"&&new TextEncoder,Ar=typeof TextDecoder<"u"&&new TextDecoder,ra=0;try{Ar.decode(Dt,{stream:!0}),ra=1}catch{}var na=function(e){for(var t="",r=0;;){var n=e[r++],s=(n>127)+(n>223)+(n>239);if(r+s>e.length)return{s:t,r:gt(e,r-1)};s?s==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):s&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function Zt(e,t){if(t){for(var r=new me(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(An)return An.encode(e);for(var s=e.length,i=new me(e.length+(e.length>>1)),a=0,o=function(f){i[a++]=f},n=0;n<s;++n){if(a+5>i.length){var l=new me(a+8+(s-n<<1));l.set(i),i=l}var c=e.charCodeAt(n);c<128||t?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++n)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return gt(i,0,a)}function Jt(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(Ar)return Ar.decode(e);var s=na(e),i=s.s,r=s.r;return r.length&&ke(8),i}}var ia=function(e,t,r){return t?Jt(e):r?r(e):Jt(e,!0)},sa=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var aa=function(e,t,r,n,s,i){var a=n==4294967295,o=s==4294967295,l=i==4294967295,c=t+r,f=a+o+l;if(f){for(;t+4<c;t+=4+dt(e,t+2))if(dt(e,t)==1)return[a?br(e,t+4+8*o):n,o?br(e,t+4):s,l?br(e,t+4+8*(o+a)):i,1]}return[n,s,i,0]},Fn=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&ke(9),t},Cr=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},Cn=function(e,t,r,n,s,i,a,o){var l=n.length,c=o&&o.length,f=r.extra,h=r.size;f&&f[1]&&ke(9),Se(e,t,a>=0?33639248:67324752),t+=4,a>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(i<0&&8),e[t++]=s&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var u=new Date(r.mtime==null?Date.now():r.mtime),g=u.getFullYear()-1980;if((g<0||g>119)&&ke(10),Se(e,t,g<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),t+=4,i>=0){var b=Cr(h,i,a);if(b){var x=new me(b-4);f=Tr(f||{},{1:x}),Qe(x,0,h),Qe(x,8,i),a>=0&&(Qe(x,16,a),a=4294967295),h=i=4294967295}Se(e,t,r.crc),Se(e,t+4,i),Se(e,t+8,h)}Se(e,t+12,l),Se(e,t+14,Fn(f)),t+=16,a>=0&&(Se(e,t,c),Se(e,t+6,r.attrs),Se(e,t+10,a),t+=14),e.set(n,t),t+=l;for(var d in f){var p=f[d],E=p.length;Se(e,t,+d),Se(e,t+2,E),e.set(p,t+4),t+=4+E}return c&&(e.set(o,t),t+=c),t},oa=function(e,t){return e>65535||t>4294967295?98:22},la=function(e,t,r,n,s,i){(n>65535||i>4294967295)&&(Se(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,Qe(e,t+24,n),Qe(e,t+32,n),Qe(e,t+40,s),Qe(e,t+48,i),Se(e,t+56,117853008),Qe(e,t+64,t+r),e[t+72]=1,n=65535,s=i=4294967295,t+=76),Se(e,t,101010256),Se(e,t+8,n),Se(e,t+10,n),Se(e,t+12,s),Se(e,t+16,i)};function Dn(e,t){t||(t={});var r=Object.create(null),n=[];Bn(e,"",r,t);var s=0,i=0;for(var a in r){var o=r[a],l=o[0],c=o[1],f=c.level==0?0:8,h=Zt(a),u=h.length,g=c.comment,b=g&&Zt(g),x=b?b.length:0,d=Fn(c.extra);u>65535&&ke(11),x>65535&&ke(15);var p=f?ea(l,c):l,E=p.length,w=Xs();w.p(l),n.push(Tr(c,{size:l.length,crc:w.d(),c:p,f:h,m:b,u:u!=a.length||b&&g.length!=x,o:s,compression:f}));var S=30+u+d+Cr(l.length,E,-1)+E;i+=S+46+u+d+Cr(l.length,E,s)+x,s+=S}for(var m=new me(i+oa(n.length,s)),T=s,y=i-s,k=0;k<n.length;++k){var h=n[k];m.set(h.c,Cn(m,h.o,h,h.f,h.u,h.c.length,-1)),s=Cn(m,s,h,h.f,h.u,h.c.length,h.o,h.m)}return la(m,s,0,n.length,y,T),m}var Lr=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var Pn=(function(){function e(){var t=this;this.i=new ta(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var Rn=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:Lr},this.c=0,this.p=Dt}return e.prototype.push=function(t,r){var n=this;for(this.onfile||ke(5),this.p||ke(4);;)if(this.c>0){var s=Math.min(this.c,t.length),i=t.subarray(0,s);if(this.c-=s,this.d?this.d.push(i,!this.c):this.k[0].push(i),t=t.subarray(s),!t.length)break}else{var a=0,o=0,l=void 0,c=void 0;this.p.length?t.length?(c=new me(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var f=c.length,h=this.c,u=h&&this.d,g=function(){var p=at(c,o);if(p==67324752){a=1,l=o,b.d=null,b.c=0;var E=dt(c,o+6),w=dt(c,o+8),S=E&2048,m=E&8,T=dt(c,o+26),y=dt(c,o+28);if(f>o+30+T+y){var k=[];b.k[1]=b.k[0],b.k[0]=k,a=2;var I=sa(at(c,o+10)),A=at(c,o+18),C=at(c,o+22),U=ia(c.subarray(o+30,o+=30+T),S,b.filenameDecoder),M=aa(c,o,y,A,C,0),j=M[0],R=M[1],P=M[3];m&&(j=-1-P),o+=y,b.c=j;var N,L={name:U,compression:w,mtime:I,start:function(){if(L.ondata||ke(5),!j)L.ondata(null,Dt,!0);else{var G=n.o[w];G||L.ondata(ke(14,"unknown compression type "+w,1),null,null),N=j<0?new G(U):new G(U,j,R),N.ondata=function(z,v,B){L.ondata(z,v,B)};for(var ee=0,H=k;ee<H.length;ee++){var Y=H[ee];N.push(Y,!1)}n.k[0]==k&&n.c?n.d=N:N.push(Dt,!0)}},terminate:function(){N&&N.terminate&&N.terminate()}};j>=0&&(L.size=j,L.originalSize=R),b.onfile(L)}return"break"}else if(h){if(p==134695760)return l=o+=12+(h==-2&&8),a=3,b.c=0,"break";if(p==33639248)return l=o,a=3,b.c=0,"break"}},b=this;o<f-4;++o){var x=g();if(x==="break")break}if(this.p=Dt,h<0){var d=a?c.subarray(0,l-12-(h==-2&&8)-(at(c,l-16)==134695760&&4)):c.subarray(0,o);u?u.push(d,!!a):this.k[+(a==2)].push(d)}if(t=c.subarray(o),a<2){this.p=t;break}}r&&(this.c&&ke(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var ar=gr(Li(),1),qi=gr(Ni(),1),Ki=gr(zi(),1);function tr(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function rr(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let i=0;i<4;i++){let a=parseInt(r.slice(i*8,i*8+8),16);if(Number.isNaN(a))return null;n[i]=a>>>0}let s=null;if(t!==-1&&e.length-t-1===6){let i=e.slice(t+1),a=parseInt(i.slice(0,2),16),o=parseInt(i.slice(2,4),16),l=parseInt(i.slice(4,6),16);!Number.isNaN(a)&&!Number.isNaN(o)&&!Number.isNaN(l)&&(s=[a,o,l])}return{words:n,rgb:s}}function Jr(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return tr(r[0]^n[0])+tr(r[1]^n[1])+tr(r[2]^n[2])+tr(r[3]^n[3])}function Xr(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:s,data:i}=e,a=new Uint8Array(t*r*3);for(let o=0;o<r;o++){let l=Math.floor(o*s/r),c=Math.max(l+1,Math.floor((o+1)*s/r)),f=Math.max(1,Math.floor((c-l)/8));for(let h=0;h<t;h++){let u=Math.floor(h*n/t),g=Math.max(u+1,Math.floor((h+1)*n/t)),b=Math.max(1,Math.floor((g-u)/8)),x=0,d=0,p=0,E=0;for(let m=l;m<c;m+=f){let T=m*n;for(let y=u;y<g;y+=b){let k=T+y<<2,I=i[k+3];if(I===255)x+=i[k],d+=i[k+1],p+=i[k+2];else if(I===0)x+=255,d+=255,p+=255;else{let A=I/255,C=255*(1-A);x+=i[k]*A+C,d+=i[k+1]*A+C,p+=i[k+2]*A+C}E++}}let w=(o*t+h)*3,S=E>0?1/E:1;a[w]=Math.round(x*S),a[w+1]=Math.round(d*S),a[w+2]=Math.round(p*S)}}return a}function Qr(e){return Xr(e,16,16)}function Hi(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function Zr(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function Ot(e,t){let r=null,n=new Float32Array(16),s=new Float32Array(16),i=new Uint16Array(16);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){n.fill(0),s.fill(0),i.fill(0);let l=0,c=0,f=0,h=0,u=0,g=0,b=0,x=0,d=0,p=0,E=Math.max(0,-a),w=Math.min(16,16-a),S=Math.max(0,-o),m=Math.min(16,16-o);for(let M=E;M<w;M++){let j=M+a,R=M>>2;for(let P=S;P<m;P++){let N=P+o,L=(M*16+P)*3,G=(j*16+N)*3,ee=e[L],H=e[L+1],Y=e[L+2],z=t[G],v=t[G+1],B=t[G+2];f+=ee,h+=H,u+=Y,g+=z,b+=v,x+=B;let J=Math.abs(ee-z),ne=Math.abs(H-v),$=Math.abs(Y-B),Z=(J+ne+$)/3,V=ee-H,O=z-v,F=Y-(ee+H>>1),ie=B-(z+v>>1),K=(Math.abs(V-O)+Math.abs(F-ie))*.5;l+=Z,c+=K,J+ne+$>96&&d++;let X=R<<2|P>>2;n[X]+=Z,s[X]+=K,i[X]++,p++}}let T=l/p,y=c/p,k=Math.max(Math.abs(f-g),Math.abs(h-b),Math.abs(u-x))/p,I=d/p,A=0,C=0;for(let M=0;M<16;M++){if(i[M]<6)continue;let j=n[M]/i[M],R=s[M]/i[M];j>A&&(A=j),R>C&&(C=R)}let U=T+A*.45+y*.5+(o===0&&a===0?0:.25);(!r||U<r.score)&&(r={score:U,dx:o,dy:a,globalRgbMad:T,chromaMad:y,maxChannelMeanDiff:k,peakBlockMad:A,peakBlockChroma:C,outlierRatio:I})}return r}var ir={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function Gi(e,t,r=ir){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let f=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(f>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:f}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let f=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(f>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:f}}let n=e._parsedDHash||rr(e.dhash),s=t._parsedDHash||rr(t.dhash),i=Jr(n,s);if(i>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:i};let a=e._grids||(e.grids||[]).map(Zr).filter(Boolean),o=t._grids||(t.grids||[]).map(Zr).filter(Boolean);if(a.length===0||o.length===0){if(n?.rgb&&s?.rgb){let f=Math.abs(n.rgb[0]-s.rgb[0])+Math.abs(n.rgb[1]-s.rgb[1])+Math.abs(n.rgb[2]-s.rgb[2]);if(f>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:f}}return{duplicate:i<=3,reason:i<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:i}}if(e.animated&&a.length!==o.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let l=Math.min(a.length,o.length),c=null;for(let f=0;f<l;f++){let h=Ot(a[f],o[f]);if((!c||h.score>c.score)&&(c=h),h.chromaMad>r.maxChromaMad||h.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:f,dhashDist:i,metrics:h};if(h.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:f,dhashDist:i,metrics:h};if(h.peakBlockMad>r.maxPeakBlockMad||h.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:f,dhashDist:i,metrics:h};if(h.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:f,dhashDist:i,metrics:h}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:i,metrics:c}}var nr=class{constructor(t=[],r=ir){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!t._parsedDHash&&t.dhash&&(t._parsedDHash=rr(t.dhash)),!t._grids&&Array.isArray(t.grids)&&(t._grids=t.grids.map(r=>r instanceof Uint8Array?r:Zr(r)).filter(Boolean)),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&(t._getBuffer=n),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:s=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let i=this._prepare(t),a=this.thresholds.maxDHashDist,o=!!i.animated,l=i.aspect||0;for(let c=0;c<this.entries.length;c++){let f=this.entries[c];if(!!f.animated!==o||l>0&&f.aspect>0&&Math.abs(l-f.aspect)/Math.max(l,f.aspect)>this.thresholds.maxAspectDelta||i._parsedDHash&&f._parsedDHash&&Jr(i._parsedDHash,f._parsedDHash)>a)continue;let h=Gi(i,f,this.thresholds);if(h.duplicate&&o&&n&&(!i.fullKeyframes||!f.fullKeyframes)){if(!i.fullKeyframes&&s){let u=n(s());u&&Object.assign(i,u,{_grids:null,_parsedDHash:i._parsedDHash}),this._prepare(i)}if(!f.fullKeyframes&&f._getBuffer){let u=n(f._getBuffer());u&&Object.assign(f,u,{_grids:null,_parsedDHash:f._parsedDHash}),this._prepare(f)}h=Gi(i,f,this.thresholds)}if(h.duplicate)return h}return{duplicate:!1,reason:"unique"}}};var wo={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function bo(e){let t=0,r=0,n=!1;if(e.length<30)return{width:t,height:r,animated:n};let s=e.toString("ascii",12,16);if(s==="VP8X"&&e.length>=30)n=!!(e[20]&2),t=1+(e[24]|e[25]<<8|e[26]<<16),r=1+(e[27]|e[28]<<8|e[29]<<16);else if(s==="VP8 "&&e.length>=30)t=e.readUInt16LE(26)&16383,r=e.readUInt16LE(28)&16383;else if(s==="VP8L"&&e.length>=25){let i=e.readUInt32LE(21);t=(i&16383)+1,r=(i>>14&16383)+1}return{width:t,height:r,animated:n}}function ko(e,t=3){let r=new Ki.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),n=r.width,s=r.height,i=r.numFrames(),a=0;for(let d=0;d<i;d++){let p=r.frameInfo(d)?.delay||0;a+=(p>0?p:6)*10}let o;if(t<=1||i<=1)o=[0];else if(i<=t)o=Array.from({length:i},(d,p)=>p);else{let d=Math.min(i,t>=3?6:t),p=new Set;for(let E=0;E<d;E++)p.add(Math.floor(E*i/d));o=Array.from(p).sort((E,w)=>E-w)}let l=Math.max(...o),c=new Uint8Array(n*s*4),f=new Uint32Array(c.buffer),h=new Uint8Array(n*s*4),u=new Uint8Array(n*s*4),g=new Uint32Array(u.buffer),b=new Set(o),x=[];for(let d=0;d<=l;d++){let p=r.frameInfo(d);p.disposal===3&&h.set(c);let E=p.x,w=p.y,S=p.width,m=p.height,T=Math.min(n,E+S),y=Math.min(s,w+m);if(S===n&&m===s)g.fill(0);else for(let k=w;k<y;k++)g.fill(0,k*n+E,k*n+T);r.decodeAndBlitFrameRGBA(d,u);for(let k=w;k<y;k++){let I=k*n;for(let A=E;A<T;A++){let C=I+A;u[(C<<2)+3]>0&&(f[C]=g[C])}}if(b.has(d)&&x.push({width:n,height:s,data:new Uint8Array(c)}),p.disposal===2)for(let k=w;k<y;k++)f.fill(0,k*n+E,k*n+T);else p.disposal===3&&c.set(h)}return{width:n,height:s,animated:i>1,frameCount:i,durationMs:a,samples:x}}function Wi(e,{maxGifSamples:t=3}={}){let r=st(e);if(!r)throw new Error("\u4E0D\u652F\u6301\u7684\u56FE\u7247\u683C\u5F0F");if(r==="png"){let n=ar.PNG.sync.read(e);return{ext:r,width:n.width,height:n.height,animated:!1,samples:[{width:n.width,height:n.height,data:n.data}]}}if(r==="jpg"){let n=qi.default.decode(e,{useTArray:!0,formatAsRGBA:!0});return{ext:r,width:n.width,height:n.height,animated:!1,samples:[{width:n.width,height:n.height,data:n.data}]}}if(r==="gif"){let n=ko(e,t);return{ext:r,...n}}if(r==="webp"){let n=bo(e);return{ext:r,...n,samples:[]}}throw new Error(`\u672A\u77E5\u683C\u5F0F: ${r}`)}function _o(e){let t=Xr(e,9,9);if(!t)return null;let r=9,n=new Float64Array(81),s=0,i=0,a=0;for(let u=0;u<81;u++){let g=t[u*3],b=t[u*3+1],x=t[u*3+2];s+=g,i+=b,a+=x,n[u]=.299*g+.587*b+.114*x}let o=0,l=0,c=0,f=0;for(let u=0;u<8;u++)for(let g=0;g<8;g++){let b=u*8+g,x=n[u*r+g]>n[u*r+g+1]?1:0,d=n[u*r+g]>n[(u+1)*r+g]?1:0;b<32?(o=(o<<1|x)>>>0,c=(c<<1|d)>>>0):(l=(l<<1|x)>>>0,f=(f<<1|d)>>>0)}let h=[s/81,i/81,a/81].map(u=>Math.max(0,Math.min(255,Math.round(u))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+f.toString(16).padStart(8,"0")+":"+h}function or(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=st(e);if(!n)throw new Error("\u4EC5\u652F\u6301 PNG\u3001JPEG\u3001GIF \u6216 WebP \u56FE\u7247");try{let s=t&&r?3:1,i=Wi(e,{maxGifSamples:s}),a=i.samples.length>0?_o(i.samples[0]):null,o=null;if(t&&i.samples.length>0){let l=[];for(let c of i.samples){let f=Qr(c);f&&l.push(Hi(f))}o={dhash:a,aspect:i.height>0?Math.round(i.width/i.height*1e3):0,animated:!!i.animated,frameCount:i.frameCount||1,fullKeyframes:!i.animated||s>=3||(i.frameCount||1)<=1,grids:l}}return{ext:n,width:i.width,height:i.height,animated:!!i.animated,frameCount:i.frameCount||1,dhash:a,fingerprint:o}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function De(e,t,r,n,s,i,a,o,l=255){let c=Math.min(e.width,t+n),f=Math.min(e.height,r+s);for(let h=Math.max(0,r);h<f;h++)for(let u=Math.max(0,t);u<c;u++){let g=(h*e.width+u)*4;e.data[g]=i,e.data[g+1]=a,e.data[g+2]=o,e.data[g+3]=l}}function Yi(e,t,r,n,s,i,a,o,l){De(e,t,r,n,i,a,o,l),De(e,t,r+s-i,n,i,a,o,l),De(e,t,r,i,s,a,o,l),De(e,t+n-i,r,i,s,a,o,l)}function sr(e,t,r,n,s,i,a,o){let l=r;for(let c of t){let f=wo[c];if(!f){l+=4*s;continue}for(let h=0;h<f.length;h++){let u=f[h];for(let g=0;g<u.length;g++)u[g]==="1"&&De(e,l+g*s,n+h*s,s,s,i,a,o)}l+=6*s}}function ji(e,t,r,n,s,i){if(!t||!t.width||!t.height)return;let a=Math.min(s/t.width,i/t.height),o=Math.max(1,Math.round(t.width*a)),l=Math.max(1,Math.round(t.height*a)),c=r+Math.floor((s-o)/2),f=n+Math.floor((i-l)/2);for(let h=0;h<l;h++){let u=(h+.5)*t.height/l-.5,g=Math.max(0,Math.min(t.height-1,Math.floor(u))),b=Math.max(0,Math.min(t.height-1,g+1)),x=Math.max(0,Math.min(1,u-g));for(let d=0;d<o;d++){let p=(d+.5)*t.width/o-.5,E=Math.max(0,Math.min(t.width-1,Math.floor(p))),w=Math.max(0,Math.min(t.width-1,E+1)),S=Math.max(0,Math.min(1,p-E)),m=(g*t.width+E)*4,T=(g*t.width+w)*4,y=(b*t.width+E)*4,k=(b*t.width+w)*4,I=(1-S)*(1-x),A=S*(1-x),C=(1-S)*x,U=S*x,M=t.data[m]*I+t.data[T]*A+t.data[y]*C+t.data[k]*U,j=t.data[m+1]*I+t.data[T+1]*A+t.data[y+1]*C+t.data[k+1]*U,R=t.data[m+2]*I+t.data[T+2]*A+t.data[y+2]*C+t.data[k+2]*U,P=(t.data[m+3]*I+t.data[T+3]*A+t.data[y+3]*C+t.data[k+3]*U)/255,N=((f+h)*e.width+(c+d))*4,L=1-P;e.data[N]=Math.round(M*P+e.data[N]*L),e.data[N+1]=Math.round(j*P+e.data[N+1]*L),e.data[N+2]=Math.round(R*P+e.data[N+2]*L),e.data[N+3]=255}}}function $i(e,t,r,n,s,i=10){let a=Math.min(e.width,t+n),o=Math.min(e.height,r+s);for(let l=Math.max(0,r);l<o;l++){let c=Math.floor((l-r)/i);for(let f=Math.max(0,t);f<a;f++){let h=(c+Math.floor((f-t)/i)&1)===0,u=l*e.width+f<<2,g=h?236:220;e.data[u]=g,e.data[u+1]=g+2,e.data[u+2]=g+6,e.data[u+3]=255}}}function Eo(e,t=3){if(!e||e.length<=1)return{frames:e||[],hasMotion:!1};let r=e.map(l=>Qr(l)),n=0,s=1;for(let l=1;l<e.length;l++){let c=Ot(r[0],r[l]),f=c.globalRgbMad+c.peakBlockMad*.5;f>n&&(n=f,s=l)}if(n<4.5)return{frames:[e[0]],hasMotion:!1};if(e.length===2||t<=2)return{frames:[e[0],e[s]],hasMotion:!0};let i=-1,a=-1;for(let l=1;l<e.length;l++){if(l===s)continue;let c=Ot(r[0],r[l]),f=Ot(r[s],r[l]),h=Math.min(c.globalRgbMad+c.peakBlockMad*.4,f.globalRgbMad+f.peakBlockMad*.4);h>a&&(a=h,i=l)}return{frames:(i!==-1&&a>=4?[0,s,i].sort((l,c)=>l-c):[0,s].sort((l,c)=>l-c)).map(l=>e[l]),hasMotion:!0}}function Vi(e,{cellSize:t=280,cols:r=4,pad:n=16}={}){let s=[],i=[];for(let x of e)try{let d=Wi(x.buffer,{maxGifSamples:3});if(d.samples.length>0){let p=d.animated?Eo(d.samples,3):{frames:[d.samples[0]],hasMotion:!1};s.push({...x,decoded:d,displayFrames:p.frames,hasMotion:p.hasMotion})}else i.push(x)}catch{i.push(x)}if(s.length===0)return{pngBuffer:null,sheetItems:[],directItems:i};let a=Math.min(r,s.length),o=Math.ceil(s.length/a),l=38,c=Math.max(240,t),f=Math.round(c*.86)+l,h=n+a*(c+n),u=n+o*(f+n),g=new ar.PNG({width:h,height:u});return De(g,0,0,h,u,241,245,249,255),s.forEach((x,d)=>{let p=d+1;x.cellNumber=p;let E=d%a,w=Math.floor(d/a),S=n+E*(c+n),m=n+w*(f+n);De(g,S,m,c,f,255,255,255,255),Yi(g,S,m,c,f,2,203,213,225),De(g,S+2,m+2,c-4,l-2,248,250,252,255),De(g,S+2,m+l,c-4,1,226,232,240,255);let T=`#${p}`,y=T.length*18+14;De(g,S+8,m+6,y,26,37,99,235,255),sr(g,T,S+15,m+9,3,255,255,255);let k=x.displayFrames||x.decoded.samples,I=!!(x.hasMotion&&k.length>1),A=S+10,C=m+l+8,U=c-20,M=f-l-16;if(I){let j=k.length===2?"GIF 1>2":"GIF 1>2>3",R=j.length*12+16;De(g,S+c-R-8,m+7,R,24,219,39,119,255),sr(g,j,S+c-R,m+12,2,255,255,255),De(g,A,C,U,M,30,41,59,255);for(let Y=A+8;Y<A+U-10;Y+=18)De(g,Y,C+4,8,6,226,232,240,255),De(g,Y,C+M-10,8,6,226,232,240,255);let P=14,N=A+6,L=C+14,G=U-12,ee=M-28,H=Math.floor((G-P*(k.length-1))/k.length);k.forEach((Y,z)=>{let v=N+z*(H+P);$i(g,v,L,H,ee,8),Yi(g,v,L,H,ee,1,148,163,184),ji(g,Y,v+2,L+18,H-4,ee-20);let B=`F${z+1}`;if(De(g,v+2,L+2,26,15,15,23,42,255),sr(g,B,v+5,L+6,1,248,250,252),z<k.length-1){let J=v+H+2,ne=L+Math.floor((ee-14)/2);sr(g,">",J,ne,2,244,63,94)}})}else $i(g,A,C,U,M,10),ji(g,k[0],A+4,C+4,U-8,M-8)}),{pngBuffer:ar.PNG.sync.write(g,{colorType:6}),sheetItems:s,directItems:i}}var Ao="agy-stickers/1",Zi=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function Ji(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`\u975E\u6CD5\u538B\u7F29\u5305\u8DEF\u5F84: ${e}`);return t}function Xi(e,{includePerceptual:t=!0,thresholds:r=ir}={}){let n=e.listAll(),s=t?e.readFingerprints():{},i=!1,a=new nr([],r);for(let o of n){if(!t){a.add(null,o.hash);continue}let l=s[o.hash];if(!l&&o.hash&&o.ext&&o.ext!=="webp")try{let c=or(e.readMediaBytes(o),{includeFingerprint:!0,fullGifKeyframes:!1});c.fingerprint&&(l=c.fingerprint,s[o.hash]=l,i=!0)}catch{}!l&&o.dhash&&(l={dhash:o.dhash,aspect:o.height>0?Math.round(o.width/o.height*1e3):0,animated:!!o.animated,frameCount:1,fullKeyframes:!o.animated,grids:[]}),a.add(l,o.hash,o.animated?()=>e.readMediaBytes(o):null)}if(i)try{e.writeFingerprints(s)}catch{}return a}function Qi(e,t,{dedupePerceptual:r=!0,...n}={}){if(!st(t)||t.length>it)return{status:"unsupported"};let s=Vt(t);if(e.hasExactHash(s))return{status:"exact_dup"};let i=or(t,{includeFingerprint:!0,fullGifKeyframes:!1});return r&&i.fingerprint&&e.findDuplicate(i.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:o=>or(o,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(i.fingerprint,s,i.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:i}})}function es(e,{outPath:t}={}){let r=e.listAll();if(r.length===0)throw new Error("\u56FE\u5E93\u4E3A\u7A7A\uFF0C\u8BF7\u5148\u6DFB\u52A0\u81F3\u5C11\u4E00\u5F20\u8868\u60C5");if(r.length>Lt)throw new Error(`\u5355\u4E2A\u56FE\u5305\u6700\u591A\u5BFC\u51FA ${Lt} \u5F20\u8868\u60C5`);let n={},s=[],i=0;r.forEach((c,f)=>{let h=e.readMediaBytes(c);if(i+=h.length,i>ut-1024*1024)throw new Error(`\u56FE\u5305\u603B\u5927\u5C0F\u8D85\u8FC7\u4E0A\u9650\uFF08${Math.round(ut/1024/1024)} MiB\uFF09`);let u=`media/${f}.${c.ext}`;n[u]=new Uint8Array(h.buffer,h.byteOffset,h.byteLength),s.push({name:c.name,category:c.category,keywords:c.keywords,annotated:!!c.annotated,pendingTag:!!c.pendingTag,file:u})}),n["manifest.json"]=Zt(JSON.stringify({format:Ao,exportedAt:new Date().toISOString(),count:s.length,stickers:s},null,2));let a=Buffer.from(Dn(n,{level:6})),o=So.createHash("sha256").update(a).digest("hex").slice(0,12),l=t?Ke.resolve(t):Ke.join(e.exportsDir,`agy-stickers-${o}.zip`);return We(l,a),{path:l,count:s.length,bytes:a.length}}function Co(e,{maxEntries:t=Lt+5,maxTotalBytes:r=ut*2,maxEntryBytes:n=it}={}){let s=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),i={},a=0,o=0,l=0,c=new Rn(h=>{let u=String(h.name||"");if(u.endsWith("/"))return;if(Ji(u),a++,a>t)throw new Error(`\u56FE\u5305\u6761\u76EE\u8FC7\u591A\uFF08\u4E0A\u9650 ${Lt}\uFF09`);let g=u==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof h.originalSize=="number"&&h.originalSize>=0){if(h.originalSize>g)throw new Error(`${u} \u8D85\u8FC7\u5355\u56FE\u5927\u5C0F\u9650\u5236`);if(o+=h.originalSize,o>r)throw new Error("\u56FE\u5305\u89E3\u538B\u540E\u4F53\u79EF\u8D85\u51FA\u5B89\u5168\u9650\u5236")}let b=[],x=0;h.ondata=(d,p,E)=>{if(d)throw d;if(p&&p.byteLength>0){if(x+=p.byteLength,l+=p.byteLength,x>g)throw new Error(`${u} \u8D85\u8FC7\u5355\u56FE\u5927\u5C0F\u9650\u5236`);if(l>r)throw new Error("\u56FE\u5305\u89E3\u538B\u540E\u4F53\u79EF\u8D85\u51FA\u5B89\u5168\u9650\u5236");b.push(p)}E&&(i[u]=b.length===1?b[0]:new Uint8Array(Buffer.concat(b)))},h.start()});c.register(Pn),c.register(Lr);let f=65536;for(let h=0;h<s.length;h+=f){let u=Math.min(s.length,h+f);c.push(s.subarray(h,u),u>=s.length)}return i}function ts(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("\u56FE\u5305\u6570\u636E\u4E3A\u7A7A");if(t.length>ut)throw new Error(`\u56FE\u5305\u8FC7\u5927\uFF08\u4E0A\u9650 ${Math.round(ut/1024/1024)} MiB\uFF09`);let n=Co(t),s=Object.keys(n),i=n["manifest.json"]?"manifest.json":null,a=i?(JSON.parse(Jt(n[i]))?.stickers||[]).map(x=>({rel:Ji(x.file),name:x.name,category:x.category||"\u65E5\u5E38\u53CD\u5E94",keywords:String(x.keywords||"").trim(),annotated:!!x.annotated,pendingTag:x.pendingTag!==void 0?!!x.pendingTag:!String(x.keywords||"").trim()})):s.filter(x=>Zi.has(Ke.extname(x).toLowerCase())).map(x=>({rel:x,name:`\u5F85\u6253\u6807_${Ke.parse(x).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0})),o=Xi(e,{includePerceptual:r}),l=[],c=0,f=0,h=0,u=0,g=[];for(let x of a)try{let d=n[x.rel];if(!d)throw new Error(`\u7F3A\u5931\u56FE\u7247\u6587\u4EF6 ${x.rel}`);let p=Buffer.from(d.buffer,d.byteOffset,d.byteLength);if(p.length>it)throw new Error(`${x.rel} \u8D85\u8FC7\u5355\u56FE\u5927\u5C0F\u9650\u5236`);let E=Qi(o,p,{dedupePerceptual:r,name:x.name||Ke.parse(x.rel).name,category:x.category,keywords:x.keywords,annotated:x.annotated,pendingTag:x.pendingTag});E.status==="ok"?(x.pendingTag&&u++,l.push(E.entry)):E.status==="exact_dup"?(c++,f++):E.status==="perceptual_dup"&&(c++,h++)}catch(d){g.push(d.message)}let b=e.addStickersBatch(l);return c+=b.duplicates.length,g.push(...b.errors),{added:b.added.length,skippedDuplicate:c,skippedExact:f,skippedPerceptual:h,pendingTag:u,total:a.length,errors:g}}function rs(e,t=!0,r=[]){for(let n of Nt.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let s=Ke.join(e,n.name);if(n.isDirectory())t&&rs(s,!0,r);else if(n.isFile()){let i=Ke.extname(n.name).toLowerCase();(Zi.has(i)||i==="")&&r.push(s)}}return r}function ns(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:s=300}={}){let i=Ke.resolve(t);if(!Nt.existsSync(i)||!Nt.statSync(i).isDirectory())throw new Error(`\u627E\u4E0D\u5230\u6587\u4EF6\u5939: ${i}`);let a=rs(i,r),o=Xi(e,{includePerceptual:n}),l=0,c=0,f=0,h=0,u=0,g=[],b=[];for(let d of a){if(g.length>=s)break;l++;try{let p=Nt.statSync(d);if(p.size===0||p.size>it){u++;continue}let E=Nt.readFileSync(d),w=Ke.parse(d).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),S=Qi(o,E,{dedupePerceptual:n,name:w?w.slice(0,20):`\u5F85\u6253\u6807_${g.length+1}`});S.status==="ok"?g.push(S.entry):S.status==="exact_dup"?(c++,f++):S.status==="perceptual_dup"?(c++,h++):u++}catch(p){b.push(`${Ke.basename(d)}: ${p.message}`)}}let x=e.addStickersBatch(g);return c+=x.duplicates.length,b.push(...x.errors),{folder:i,scanned:l,added:x.added.length,skippedDuplicate:c,skippedExact:f,skippedPerceptual:h,skippedUnsupported:u,pendingTagTotal:e.stats().pendingTag,errors:b.slice(0,20)}}function Io(e){let t=bn.join("\u3001"),r=e.map(n=>{let s=n.decoded?.animated?` [\u5355\u5F20GIF\u52A8\u56FE \xB7 \u5171${n.decoded.frameCount}\u5E27 \xB7 \u683C\u5185F1>F2>F3\u662F\u540C\u4E00\u4E3B\u89D2\u76843\u4E2A\u65F6\u95F4\u70B9\uFF0C\u4E25\u7981\u6570\u62103\u4E2A\u7269\u4F53\uFF01]`:" [\u5355\u5F20\u9759\u6001\u56FE]";return`#${n.cellNumber} -> id="${n.id}"${s}`}).join(`
`);return["\u4F60\u662F\u4E00\u4E2A\u7CBE\u51C6\u61C2\u4E2D\u6587\u4E92\u8054\u7F51\u6897\u7684\u8D44\u6DF1\u8868\u60C5\u5305\u6807\u6CE8\u4E13\u5BB6\u3002\u4E0B\u56FE\u662F\u4E00\u5F20\u5E26\u84DD\u8272\u7F16\u53F7\uFF08#1, #2, ...\uFF09\u7684\u8868\u60C5\u5305\u63A5\u89E6\u8868\u3002","","\u3010\u6838\u5FC3\u8BC6\u56FE\u94C1\u5F8B\uFF08\u4E25\u7981\u72AF\u9519\uFF09\u3011","1. GIF\u80F6\u7247\u94C1\u5F8B\uFF1A\u5E26\u7C89\u8272\u300CGIF 1>2>3\u300D\u89D2\u6807\u548C\u6DF1\u8272\u80F6\u7247\u9F7F\u5B54\u8FB9\u6846\u7684\u683C\u5B50\uFF0C\u91CC\u9762\u7684 F1 \u2192 F2 \u2192 F3 \u662F\u300C\u540C\u4E00\u5F20\u52A8\u56FE\u3001\u540C\u4E00\u4E2A\u4E3B\u89D2\u300D\u5728 0% / 33% / 67% \u4E09\u4E2A\u65F6\u95F4\u70B9\u7684\u8FDE\u7EED\u622A\u56FE\uFF01\u7EDD\u4E0D\u80FD\u628A 3 \u5E27\u91CC\u7684\u540C\u4E00\u4E2A\u4E3B\u89D2\u6570\u6210\u201C\u4E09\u4E2A\u95EE\u53F7/\u4E09\u53EA\u732B\u201D\uFF0C\u5FC5\u987B\u901A\u8FC7 F1\u2192F2\u2192F3 \u7684\u59FF\u6001\u53D8\u5316\u5224\u65AD\u771F\u5B9E\u52A8\u4F5C\uFF08\u5982\u65CB\u8F6C\u3001\u6643\u52A8\u3001\u70B9\u5934\u3001\u7728\u773C\u3001\u98A4\u6296\u3001\u7838\u9524\u3001\u95EA\u5149\uFF09\u3002","2. \u6587\u5B57\u4E0E\u5FAE\u8868\u60C5\u94C1\u5F8B\uFF1A\u4F18\u5148\u9010\u5B57\u8BFB\u51C6\u56FE\u5185\u4E2D\u82F1\u6587\u6587\u5B57\uFF1B\u65E0\u5B57\u56FE\u4ED4\u7EC6\u770B\u773C\u795E\u65B9\u5411\uFF08\u659C\u773C\u5BA1\u89C6/\u7FFB\u767D\u773C/\u77AA\u773C\uFF09\u3001\u5634\u89D2\u4E0E\u624B\u52BF\uFF08\u6276\u989D\u6342\u773C/\u6342\u5634/\u70B9\u8D5E\uFF09\uFF0C\u51C6\u786E\u533A\u5206\u300C\u6000\u7591\u8D28\u7591 vs \u59D4\u5C48\u4F4E\u5934\u300D\u300C\u7EF7\u4E0D\u4F4F/\u65E0\u5948\u7B11\u563B\u4E86 vs \u9634\u9669\u51B7\u7B11\u300D\u300C\u9707\u60CA\u5446\u4F4F vs \u5F00\u5FC3\u5927\u7B11\u300D\u3002","3. \u547D\u540D\u89C4\u8303\uFF08name\uFF09\uFF1A3~8 \u5B57\u987A\u53E3\u4E2D\u6587\u6697\u53F7\uFF08\u4E3B\u4F53+\u52A8\u4F5C/\u60C5\u7EEA/\u56FE\u5185\u6587\u5B57\uFF0C\u5982\u300C\u65CB\u8F6C\u7EA2\u95EE\u53F7\u300D\u300C\u5C0F\u72D7\u6000\u7591\u8D28\u7591\u300D\u300C\u9EC4\u8138\u6276\u989D\u7EF7\u4E0D\u4F4F\u300D\uFF09\uFF0C\u4E25\u7981\u542B\u5192\u53F7\u6807\u70B9\u3001\u4E25\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\uFF0C\u540C\u6279\u4E0D\u91CD\u540D\u3002",`4. \u5206\u7C7B\uFF08category\uFF09\uFF1A\u4EC5\u4ECE\u4EE5\u4E0B 10 \u7C7B\u4E2D\u5355\u9009\uFF1A${t}\u3002`,"5. \u5173\u952E\u8BCD\uFF08keywords\uFF09\uFF1A8~12 \u4E2A\u7A7A\u683C\u5206\u9694\u4E2D\u6587\u8BCD = \u753B\u9762\u4E3B\u4F53\u4E0E\u989C\u8272\uFF082~3\u8BCD\uFF09+ \u52A8\u4F5C/\u56FE\u5185\u5B57\uFF082\u8BCD\uFF09+ \u771F\u5B9E\u804A\u5929\u53E3\u8BED\u89E6\u53D1\u8BCD\uFF085~7\u8BCD\uFF0C\u5982 \u4E3A\u4EC0\u4E48 \u5565\u610F\u601D \u7EF7\u4E0D\u4F4F \u7B11\u6B7B \u771F\u7684\u5047\u7684 \u7A33\u4E86\uFF09\u3002","","\u7F16\u53F7\u4E0E\u6761\u76EE ID \u5BF9\u5E94\u5173\u7CFB\uFF1A",r,"","\u8BF7\u4EC5\u8F93\u51FA\u5408\u6CD5 JSON \u6570\u7EC4\uFF08\u4E0D\u8981\u4EFB\u4F55\u989D\u5916\u89E3\u91CA\u6587\u5B57\uFF09\uFF0C\u683C\u5F0F\uFF1A",'[{"id":"stk_xxx","name":"...","category":"...","keywords":"..."}]'].join(`
`)}function is(e){let t=String(e||"").trim(),r=t.match(/```(?:json)?\s*([\s\S]*?)```/i),n=r?r[1].trim():t,s=n.indexOf("["),i=n.lastIndexOf("]");if(s===-1||i===-1||i<=s)throw new Error("\u6A21\u578B\u672A\u8FD4\u56DE\u6709\u6548 JSON \u6570\u7EC4");return JSON.parse(n.slice(s,i+1))}async function Mo({apiKey:e,model:t,prompt:r,pngBase64:n,baseUrl:s}){let a=`${(s||"https://generativelanguage.googleapis.com/v1beta").replace(/\/+$/,"")}/models/${encodeURIComponent(t)}:generateContent`,o=await fetch(a,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":e},body:JSON.stringify({contents:[{parts:[{text:r},{inline_data:{mime_type:"image/png",data:n}}]}],generationConfig:{temperature:.2,responseMimeType:"application/json"}})});if(!o.ok)throw new Error(`Gemini API HTTP ${o.status}: ${(await o.text()).slice(0,300)}`);let c=(await o.json())?.candidates?.[0]?.content?.parts?.map(f=>f.text||"").join("")||"";return is(c)}async function To({apiKey:e,model:t,prompt:r,pngBase64:n,baseUrl:s}){let a=`${(s||"https://api.openai.com/v1").replace(/\/+$/,"")}/chat/completions`,o={"Content-Type":"application/json"};e&&(o.Authorization=`Bearer ${e}`);let l=await fetch(a,{method:"POST",headers:o,body:JSON.stringify({model:t,temperature:.2,messages:[{role:"user",content:[{type:"text",text:r},{type:"image_url",image_url:{url:`data:image/png;base64,${n}`}}]}]})});if(!l.ok)throw new Error(`OpenAI-Compatible API HTTP ${l.status}: ${(await l.text()).slice(0,300)}`);let f=(await l.json())?.choices?.[0]?.message?.content||"";return is(f)}async function ss(e,{provider:t="gemini",apiKey:r,baseUrl:n,model:s,batchSize:i=16,onProgress:a=()=>{}}={}){let o=e.listAll().filter(d=>d.pendingTag);if(o.length===0)return{totalPending:0,updated:0,skipped:0,errors:[]};let l=String(t||"gemini").toLowerCase(),c=r||(l==="gemini"?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY||""),f=n||(l==="gemini"?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL||"https://api.openai.com/v1"),h=s||(l==="gemini"?process.env.GEMINI_MODEL||"gemini-2.5-flash":process.env.OPENAI_MODEL||"gpt-4o-mini");if(l==="gemini"&&!c)throw new Error("\u7F3A\u5C11 GEMINI_API_KEY\uFF08\u6216\u53EF\u76F4\u63A5\u6539\u7528\u514D Key \u7684 Antigravity \u804A\u5929\u6253\u6807\u6A21\u5F0F\uFF09");let u=0,g=0,b=[],x=Math.max(1,Math.min(16,Number(i)||16));for(let d=0;d<o.length;d+=x){let E=o.slice(d,d+x).map(k=>({id:k.id,name:k.name,buffer:e.readMediaBytes(k)})),{pngBuffer:w,sheetItems:S,directItems:m}=Vi(E,{cellSize:280,cols:4});if(g+=m.length,!w||S.length===0)continue;let T=Io(S),y=w.toString("base64");a({batch:Math.floor(d/x)+1,totalBatches:Math.ceil(o.length/x),count:S.length});try{let k=l==="gemini"?await Mo({apiKey:c,model:h,prompt:T,pngBase64:y,baseUrl:f}):await To({apiKey:c,model:h,prompt:T,pngBase64:y,baseUrl:f}),I=e.applyBatchTags(k,{markAnnotated:!1});u+=I.updated,b.push(...I.errors)}catch(k){b.push(`\u6279\u6B21 ${Math.floor(d/x)+1}: ${k.message}`)}}return{totalPending:o.length,updated:u,skipped:g,errors:b}}import Do from"node:crypto";import Oe from"node:fs";import Po from"node:os";import ct from"node:path";import{execFileSync as xs,spawn as Ro}from"node:child_process";import Lo from"node:crypto";function os(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("\u65E0\u6548\u7684 ASAR \u5F52\u6863\u6587\u4EF6");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),s=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR \u6587\u4EF6\u5934\u7ED3\u6784\u6821\u9A8C\u5931\u8D25");let i=8+r;if(16+s>i||i>e.length)throw new Error("ASAR \u6587\u4EF6\u5934\u957F\u5EA6\u8D8A\u754C");let a=JSON.parse(e.subarray(16,16+s).toString("utf8")),o=e.subarray(i);return{tree:a,payload:o}}function ls(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let s of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,s))return null;n=n.files[s]}return!n||n.offset===void 0||n.size===void 0?null:n}function lt(e,t){let{tree:r,payload:n}=os(e),s=ls(r,t);if(!s)throw new Error(`ASAR \u4E2D\u4E0D\u5B58\u5728\u6587\u4EF6: ${t}`);let i=Number(s.offset),a=i+Number(s.size);if(i<0||a>n.length)throw new Error(`ASAR \u6761\u76EE\u504F\u79FB\u8D8A\u754C: ${t}`);return Buffer.from(n.subarray(i,a))}function*cs(e){for(let t of Object.values(e||{}))t&&t.files?yield*cs(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function as(e){return Lo.createHash("sha256").update(e).digest("hex")}function Bo(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`\u4E0D\u652F\u6301\u7684 ASAR \u5B8C\u6574\u6027\u683C\u5F0F: ${r.algorithm}`);let n=[];for(let s=0;s<t.length;s+=r.blockSize)n.push(as(t.subarray(s,Math.min(t.length,s+r.blockSize))));r.hash=as(t),r.blocks=n}function fs(e,t){let{tree:r,payload:n}=os(e),s=new Map;for(let[g,b]of Object.entries(t||{})){let x=ls(r,g);if(!x)throw new Error(`ASAR \u4E2D\u627E\u4E0D\u5230\u76EE\u6807\u5165\u53E3: ${g}`);let d=Number(x.offset),p=d+Number(x.size);n.subarray(d,p).equals(b)||s.set(x,{start:d,end:p,data:Buffer.from(b)})}if(s.size===0)return Buffer.from(e);let i=Array.from(s.entries()).map(([g,b])=>({entry:g,...b})).sort((g,b)=>g.start-b.start),a=[],o=0;for(let g of i){if(g.start<o||g.end>n.length)throw new Error("ASAR \u6587\u4EF6\u66FF\u6362\u533A\u95F4\u91CD\u53E0\u6216\u8D8A\u754C");a.push(n.subarray(o,g.start)),a.push(g.data),o=g.end}a.push(n.subarray(o));let l=Buffer.concat(a);for(let g of cs(r.files)){let b=Number(g.offset),x=b+Number(g.size),d=0;for(let p of i)if(b>=p.end)d+=p.data.length-(p.end-p.start);else if(b<p.end&&x>p.start&&g!==p.entry)throw new Error("ASAR \u6761\u76EE\u5171\u4EAB\u540C\u4E00\u6570\u636E\u533A\u95F4\uFF0C\u5B89\u5168\u4E2D\u6B62");if(g.offset=String(b+d),s.has(g)){let p=s.get(g).data;g.size=p.length,Bo(g,p)}}let c=Buffer.from(JSON.stringify(r),"utf8"),f=c.length+3&-4,h=Buffer.alloc(16);h.writeUInt32LE(4,0),h.writeUInt32LE(f+8,4),h.writeUInt32LE(f+4,8),h.writeUInt32LE(c.length,12);let u=Buffer.alloc(f-c.length);return Buffer.concat([h,c,u,l])}import vt from"node:fs";import en from"node:os";import Me from"node:path";import{execFileSync as Fo}from"node:child_process";var Ut=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,zt=`
/* AGY_STICKERS_MAIN_END_V1 */
`,Gt=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,Ht=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function lr(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Me.resolve(t);vt.existsSync(n)&&vt.statSync(n).isDirectory()?r.push(Me.join(n,"resources","app.asar"),Me.join(n,"Contents","Resources","app.asar"),Me.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Me.join(en.homedir(),"AppData","Local");r.push(Me.join(n,"Programs","Antigravity","resources","app.asar"),Me.join(n,"Programs","antigravity","resources","app.asar"),Me.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Me.join(en.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=Fo("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let s=Me.dirname(vt.realpathSync(n));r.push(Me.join(s,"resources","app.asar"),Me.join(Me.dirname(s),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Me.join(en.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Me.basename(n).toLowerCase()==="app.asar"&&vt.existsSync(n)&&vt.statSync(n).isFile())return vt.realpathSync(n);throw new Error("\u672A\u81EA\u52A8\u627E\u5230 Antigravity \u7684 app.asar\uFF0C\u8BF7\u901A\u8FC7 --target \u53C2\u6570\u6307\u5B9A\u5B89\u88C5\u76EE\u5F55\u6216 app.asar \u8DEF\u5F84")}function cr(e){let t=lt(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"\u76EE\u6807 app.asar \u4E0D\u662F\u6807\u51C6\u7684 Antigravity \u684C\u9762\u5305"};let s=lt(e,n),i=Me.posix.join(Me.posix.dirname(n),"preload.js"),a;try{a=lt(e,i)}catch{return{compatible:!1,reason:`\u627E\u4E0D\u5230\u9884\u52A0\u8F7D\u811A\u672C\u5165\u53E3 ${i}`}}let o=s.toString("utf8"),l=a.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(o))return{compatible:!1,reason:"\u4E3B\u8FDB\u7A0B\u5165\u53E3\u672A\u68C0\u6D4B\u5230 Electron \u6A21\u5757\u5F15\u7528"};if(!l.includes("ipcRenderer"))return{compatible:!1,reason:"\u9884\u52A0\u8F7D\u811A\u672C\u672A\u68C0\u6D4B\u5230 ipcRenderer \u63A5\u53E3"};let c=o.includes(Ut.trim())&&o.includes(zt.trim()),f=l.includes(Gt.trim())&&l.includes(Ht.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:i,installed:c&&f,partial:c!==f}}function hs({dataDir:e}){let r=`(() => {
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
})();`;return`${Ut}${r}${zt}`}var us=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","bye","wave","goodbye"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","sad","cry","panic","cooked","help","sweat"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","smirk","teasing","troll","cheeky"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]}];function ds(e,t,r,n=5){if(!Array.isArray(t)||t.length===0)return null;let s=String(e||"").replace(/\u200B/g,""),i=s.trim();if(!i)return null;let a=s.match(/:([^:\s\r\n]{1,18})$/);if(a){let d=a[1].toLowerCase(),p=[];for(let E=0;E<t.length;E++){let w=t[E],S=w._nameL??(w.name||"").toLowerCase(),m=w._kwL??(w.keywords||"").toLowerCase(),T=w._catL??(w.category||"").toLowerCase(),y=0;S===d?y+=160:S.startsWith(d)?y+=95:S.includes(d)&&(y+=65),m.includes(d)&&(y+=32),T.includes(d)&&(y+=20),y>0&&(y+=w._boost??(w.annotated?16:0)+(w.pinned?14:0)+Math.min(8,w.useCount||0),p.push({score:y,sticker:w}))}return p.sort((E,w)=>w.score-E.score),p.length===0?null:{mode:"colon",trigger:a[0],replaceLen:a[0].length,items:p.slice(0,n).map(E=>E.sticker)}}if(i.length<2||i.length>48||/[\r\n]/.test(i)||/```|https?:\/\/|[a-zA-Z]:\\|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(i)||/:[^:\s]{1,32}:\s*$/.test(i))return null;let o=i.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),l=(o[o.length-1]||i).slice(-10),c=l.toLowerCase(),f=new Set;c.length>=2&&f.add(c);let h=c.replace(/[?!？！]+/g,"");h.length>=2&&h.length<=6&&f.add(h);for(let d=0;d<=h.length-2;d++){let p=h.slice(d,d+2);/[\u4e00-\u9fa5]{2}/.test(p)&&f.add(p)}let u=!1;for(let d=0;d<r.length;d++){let p=r[d];if(p.match.test(l)||p.match.test(i.slice(-14))){u=!0;for(let E=0;E<p.expand.length;E++)f.add(p.expand[E].toLowerCase())}}let g=[],b=u?28:40,x=Array.from(f);for(let d=0;d<t.length;d++){let p=t[d],E=p._nameL??(p.name||"").toLowerCase(),w=p._kwL??(p.keywords||"").toLowerCase(),S=p._catL??(p.category||"").toLowerCase(),m=0;h.length>=2&&E.includes(h)&&(m+=65),h.length>=2&&w.includes(h)&&(m+=45);for(let T=0;T<x.length;T++){let y=x[T];y.length<2||(E.includes(y)&&(m+=26),w.includes(y)&&(m+=18),S.includes(y)&&(m+=10))}m>=b&&(m+=p._boost??(p.annotated?18:0)+(p.pinned?14:0)+Math.min(8,p.useCount||0),g.push({score:m,sticker:p}))}return g.sort((d,p)=>p.score-d.score),g.length===0?null:{mode:"phrase",trigger:l,replaceLen:i.length<=8?i.length:0,items:g.slice(0,n).map(d=>d.sticker)}}function ps(){let t=`(() => {
  try {
    const { ipcRenderer } = require('electron');
    if (!ipcRenderer || globalThis.__agyStickersOverlayReady) return;
    globalThis.__agyStickersOverlayReady = true;

    const INLINE_RULES = [
      ${us.map(r=>`{ match: ${r.match.toString()}, expand: ${JSON.stringify(r.expand)} }`).join(`,
      `)}
    ];
    const matchInlineSuggestionsCore = ${ds.toString()};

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
})();`;return`${Gt}${t}${Ht}`}function gs(e,t,r){let n=t.trim(),s=r.trim();if(!e.includes(n))return e;let i=e.indexOf(n),a=e.indexOf(s,i);if(a===-1)throw new Error("\u68C0\u6D4B\u5230\u4E0D\u5B8C\u6574\u7684 AGY Stickers \u684C\u9762\u6807\u8BB0\u5757\uFF0C\u5DF2\u5B89\u5168\u4E2D\u6B62");let o=i;o>0&&e[o-1]===`
`&&o--;let l=a+s.length;return l<e.length&&e[l]===`
`&&l++,e.slice(0,o)+e.slice(l)}function ms(e,t,{dataDir:r}={}){let n=cr(e);if(t==="install"&&!n.compatible)throw new Error(`\u5BA2\u6237\u7AEF\u4E0D\u517C\u5BB9\uFF1A${n.reason}`);let s=lt(e,n.mainEntry).toString("utf8"),i=lt(e,n.preloadEntry).toString("utf8"),a=gs(s,Ut,zt),o=gs(i,Gt,Ht),l=t==="install"?a+hs({dataDir:r}):a,c=t==="install"?o+ps():o;return fs(e,{[n.mainEntry]:Buffer.from(l,"utf8"),[n.preloadEntry]:Buffer.from(c,"utf8")})}function ys(e){return ct.join(Xe(e),"desktop-state.json")}function tn(e){let t=ys(e);if(!Oe.existsSync(t))return null;try{return JSON.parse(Oe.readFileSync(t,"utf8"))}catch{return null}}function fr(e,t){let r=ys(e);if(!t){try{Oe.unlinkSync(r)}catch{}return}We(r,JSON.stringify(t,null,2))}function vs(){if(process.platform!=="win32")return!1;try{return xs("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}function hr(e){let t=new SharedArrayBuffer(4);Atomics.wait(new Int32Array(t),0,0,e)}function Oo(){if(process.platform==="win32"){try{xs("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&vs();e++)hr(250);hr(450)}}function No(){if(process.platform!=="win32")return;let e=process.env.APPDATA||"",t=process.env.LOCALAPPDATA||"",r=[ct.join(e,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),ct.join(e,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),ct.join(t,"Programs","Antigravity","Antigravity.exe")];for(let n of r)if(Oe.existsSync(n)){Ro("cmd.exe",["/c","start","",n],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}function ws(e){let t=Do.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16);return ct.join(Po.tmpdir(),`agy-stickers-asar-${t}.lock`)}function rn(e){try{let t=ct.resolve(ct.dirname(e),"..","Info.plist");return Oe.existsSync(t)?Oe.readFileSync(t,"utf8").includes("ElectronAsarIntegrity"):!1}catch{return!1}}function wt(e,{target:t,dataDir:r,restart:n=!1}={}){let s=Xe(r),i=lr(t);if(e==="install"&&process.platform==="darwin"&&rn(i))throw new Error("\u68C0\u6D4B\u5230\u5F53\u524D macOS Antigravity \u542F\u7528\u4E86 ElectronAsarIntegrity \u7B7E\u540D\u5F3A\u6821\u9A8C\uFF0C\u4E3A\u907F\u514D\u5BA2\u6237\u7AEF\u65E0\u6CD5\u542F\u52A8\u5DF2\u5B89\u5168\u4E2D\u6B62\u4FEE\u6539\u3002\u8BF7\u76F4\u63A5\u4F7F\u7528\u96F6\u4FB5\u5165\u7684\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\uFF08Studio + \u9759\u9ED8 Hook + \u514D Key \u8BC6\u56FE\uFF09\u5373\u53EF\u3002");n&&process.platform==="win32"&&Oo();let a=Ge(ws(i),()=>{let o=Oe.readFileSync(i),l=ms(o,e,{dataDir:s});if(o.equals(l))return e==="install"?fr(s,{enabled:!0,target:i,updatedAt:new Date().toISOString()}):fr(s,null),{changed:!1,target:i};if(!ms(l,e,{dataDir:s}).equals(l))throw new Error("\u8865\u4E01\u5E42\u7B49\u6821\u9A8C\u672A\u901A\u8FC7\uFF0C\u5DF2\u4E2D\u6B62\u5199\u5165");return We(i,l),e==="install"?fr(s,{enabled:!0,target:i,updatedAt:new Date().toISOString()}):fr(s,null),{changed:!0,target:i,beforeBytes:o.length,afterBytes:l.length}});return n&&process.platform==="win32"&&No(),a}function ur({target:e,dataDir:t}={}){let r=tn(t),n=null;try{n=lr(e||r?.target)}catch(a){return{found:!1,error:a.message,enabledInState:!!r?.enabled}}let s=Oe.readFileSync(n),i=cr(s);return{found:!0,target:n,enabledInState:!!r?.enabled,...i}}function bs({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let s=tn(t),i=lr(e||s?.target),a=ws(i+":watch"),o;try{o=Oe.openSync(a,"wx")}catch{return"already_watching"}let l=Date.now()+n;try{for(;Date.now()<l;){let c=tn(t);if(!c||c.enabled!==!0)return"disabled";if(!Oe.existsSync(i))return"missing";let f=cr(Oe.readFileSync(i));if(!f.compatible)return"incompatible";if(f.installed)return"ok";if(vs()){hr(r);continue}try{return wt("install",{target:i,dataDir:t}),"repatched"}catch{hr(r)}}return"timeout"}finally{try{Oe.closeSync(o)}catch{}try{Oe.unlinkSync(a)}catch{}}}var Ho=Go(import.meta.url),nn=Ee.dirname(Ho),bt={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). Delete it anytime after importing your own memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
[1/2] Installing official core plugin (zero edits to Antigravity files: sidebar Studio + zero-image-token replies + 16-in-1 vision tagging)...`,noDesktopCompat:`
[2/2] No compatible local desktop app.asar detected. Keeping the pure official core plugin (all core features are ready).`,macFuseSkip:`
[2/2] Detected macOS ElectronAsarIntegrity fuse on Antigravity. Skipped desktop patching automatically for safety; the pure official core plugin is ready.`,step2Header:`
[2/2] Optional: Desktop UI Enhancement (pure Node.js local extension; cleanly reversible byte-for-byte via uninstall)`,step2Unlock:"  Unlocks:",step2Bullet1:"  - Inline type-to-suggest meme bar above the composer (auto-mutes while coding or typing URLs)",step2Bullet2:"  - Quick picker button on the left of the composer toolbar (Alt+E)",step2Bullet3:"  - Live full-speed GIF rendering for your own :cue: chat bubbles",step2Bullet4:"  - Caption-free 136px sticker display in AI replies",step2WinNote:"  Note: enabling updates local resources/app.asar and restarts Antigravity automatically. Please save open work first.",step2UnixNote:"  Note: enabling updates local resources/app.asar. Quit Antigravity first for a clean write.",qDesktopRefresh:`
Desktop UI enhancement is already installed. Refresh it to the latest version? [Y/n]: `,qDesktopEnable:`
Enable optional Desktop UI enhancement now? (Press Enter for Yes, or N for pure official core plugin) [Y/n]: `,desktopSkipped:"Skipped Desktop UI enhancement. Pure official core plugin is active. Re-run install anytime to enable it later.",desktopWritten:e=>`[AGY Stickers] Desktop UI enhancement applied: ${e}`,desktopUpToDate:e=>`[AGY Stickers] Desktop UI enhancement is already up to date: ${e}`,restartHint:"Please restart Antigravity for desktop changes to take effect.",notInstalled:e=>`Plugin directory not found: ${e}`,uninstalledDir:e=>`[AGY Stickers] Removed plugin directory: ${e}`,purgedData:e=>`[AGY Stickers] Cleanly removed local sticker library & data directory: ${e}`,keptData:e=>`[AGY Stickers] Local sticker library preserved at: ${e}`,desktopStillActive:'Note: optional Desktop UI enhancement appears active. Run "node dist/cli.mjs desktop uninstall" to restore app.asar.',uninstDesktopFound:`
Detected active optional Desktop UI enhancement on this machine.`,uninstWinNote:"Note: restoring app.asar byte-for-byte will close and restart Antigravity. Please save open work first.",qUninstDesktop:"Restore app.asar and remove Desktop UI enhancement? [Y/n]: ",desktopRestored:e=>`[AGY Stickers] Desktop UI enhancement removed (app.asar restored): ${e}`,desktopAlreadyStock:e=>`[AGY Stickers] Client app.asar is already stock: ${e}`,qPurgeData:e=>`
Also remove your local sticker library & index at ${e}? (Default: Y clean wipe; enter N to keep your memes) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v1.0.0 (MIT License \xB7 by Vort3x)

Usage:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
      Install core plugin (--interactive runs the guided setup with optional Desktop UI enhancement)
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
      Uninstall plugin (--interactive defaults to clean wipe including local library; press N to keep data)
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
      Manage the optional Desktop UI enhancement directly
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
      Recursively import a local folder with 4-stage pixel deduplication
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
      Import a portable agy-stickers/1 ZIP pack or plain image ZIP
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
      Export your library as a portable ZIP pack
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--lang en|zh]
      Run token-saving 16-in-1 contact-sheet tagging via standard env vars (GEMINI_API_KEY / OPENAI_API_KEY)
  node dist/cli.mjs stats [--data-dir <dir>]
      Print local library statistics
`},zh:{missingServer:"\u7F3A\u5C11 dist/server.mjs\uFF0C\u8BF7\u5148\u8FD0\u884C npm run build \u6216\u4E0B\u8F7D\u5B98\u65B9 Release \u538B\u7F29\u5305",alreadyInTarget:e=>`\u63D2\u4EF6\u5DF2\u4F4D\u4E8E\u76EE\u6807\u76EE\u5F55: ${e}`,missingMcpTpl:"\u7F3A\u5C11 assets/mcp.template.json\uFF0C\u65E0\u6CD5\u751F\u6210\u63D2\u4EF6 MCP \u914D\u7F6E",seededStarter:"[AGY Stickers] \u5DF2\u4E3A\u65B0\u7528\u6237\u653E\u5165 1 \u5F20\u300C\u5FEB\u4F20\u4F60\u7684\u56FE\uFF01\u300D\uFF08by Vort3x\uFF09\u9ED8\u8BA4\u5F15\u5BFC\u5360\u4F4D\u8868\u60C5\uFF08\u5BFC\u5165\u4E2A\u4EBA\u56FE\u540E\u53EF\u968F\u65F6\u5220\u9664\uFF09\u3002",coreInstalled:e=>`[AGY Stickers] \u6838\u5FC3\u63D2\u4EF6\u5DF2\u5B89\u88C5\u81F3: ${e}`,nextStep:"\u4E0B\u4E00\u6B65\uFF1A\u6253\u5F00\u6216\u5237\u65B0 Antigravity\uFF0C\u5728\u63D2\u4EF6\u7BA1\u7406\u542F\u7528\u300CAGY Stickers\u300D\uFF0C\u4ECE\u4FA7\u8FB9\u680F + \u83DC\u5355\u6253\u5F00\u5373\u53EF\u4F7F\u7528\u3002",step1Core:`
[1/2] \u6B63\u5728\u5B89\u88C5\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\uFF08\u96F6\u5BA2\u6237\u7AEF\u4FEE\u6539\uFF1A\u4FA7\u8FB9\u680F\u5DE5\u4F5C\u53F0 + AI \u96F6\u5EF6\u8FDF\u53D1\u56FE + 16 \u5408 1 \u89C6\u89C9\u6253\u6807\uFF09\u2026`,noDesktopCompat:`
[2/2] \u672A\u68C0\u6D4B\u5230\u53EF\u517C\u5BB9\u7684\u672C\u5730\u684C\u9762\u7AEF app.asar\uFF0C\u5DF2\u4FDD\u7559\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\uFF08\u53EF\u6B63\u5E38\u4F7F\u7528\u5168\u90E8\u6838\u5FC3\u529F\u80FD\uFF09\u3002`,macFuseSkip:`
[2/2] \u68C0\u6D4B\u5230\u5F53\u524D macOS \u5BA2\u6237\u7AEF\u542F\u7528\u4E86 ElectronAsarIntegrity \u7B7E\u540D\u5F3A\u6821\u9A8C\uFF0C\u5DF2\u81EA\u52A8\u8DF3\u8FC7\u684C\u9762\u4FEE\u6539\u4EE5\u4FDD\u5B89\u5168\uFF0C\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\u5DF2\u5C31\u7EEA\u3002`,step2Header:`
[2/2] \u53EF\u9009\uFF1A\u684C\u9762 UI \u589E\u5F3A\uFF08\u7EAF Node.js \u672C\u5730\u6269\u5C55\uFF0C\u968F\u65F6\u53EF\u7531 uninstall \u4E00\u952E\u6309\u5B57\u8282\u65E0\u635F\u8FD8\u539F\uFF09`,step2Unlock:"  \u53EF\u989D\u5916\u89E3\u9501\uFF1A",step2Bullet1:"  - \u8F93\u5165\u6846\u5FAE\u4FE1\u540C\u6B3E\u300C\u6253\u5B57\u8054\u60F3\u6897\u56FE\u6D6E\u7A97\u300D\uFF08\u5199\u4EE3\u7801\u4E0E\u8F93\u5165\u7F51\u5740\u81EA\u52A8\u9759\u9ED8\uFF09",step2Bullet2:"  - \u5E95\u680F\u5DE6\u4FA7\u5FEB\u6377\u8868\u60C5\u5165\u53E3\uFF08Alt+E\uFF0C\u7D27\u8D34 + \u6309\u94AE\u7EDD\u4E0D\u6324\u5360\u53D1\u9001\u952E\uFF09",step2Bullet3:"  - \u81EA\u5DF1\u53D1\u51FA\u7684 :\u6697\u53F7: \u5728\u804A\u5929\u6C14\u6CE1\u91CC\u76F4\u63A5\u663E\u793A\u539F\u901F GIF \u52A8\u56FE",step2Bullet4:"  - AI \u56DE\u590D\u8868\u60C5\u9690\u85CF\u659C\u4F53\u5C0F\u5B57\u5B57\u5E55\uFF0C\u4EE5 136px \u65E0\u8FB9\u6846\u8D34\u56FE\u5C55\u793A",step2WinNote:"  \u6CE8\u610F\uFF1A\u542F\u7528\u5C06\u4FEE\u6539\u672C\u5730 resources/app.asar \u5E76\u81EA\u52A8\u91CD\u542F Antigravity\uFF0C\u8BF7\u5148\u4FDD\u5B58\u8FDB\u884C\u4E2D\u7684\u5DE5\u4F5C\u3002",step2UnixNote:"  \u6CE8\u610F\uFF1A\u542F\u7528\u5C06\u4FEE\u6539\u672C\u5730 resources/app.asar\uFF0C\u5EFA\u8BAE\u5148\u5B8C\u5168\u9000\u51FA Antigravity\u3002",qDesktopRefresh:`
\u68C0\u6D4B\u5230\u684C\u9762 UI \u589E\u5F3A\u5DF2\u5B89\u88C5\uFF0C\u662F\u5426\u5237\u65B0\u81F3\u6700\u65B0\u7248\u672C\uFF1F[Y/n]: `,qDesktopEnable:`
\u662F\u5426\u73B0\u5728\u4E00\u5E76\u542F\u7528\u300C\u684C\u9762 UI \u589E\u5F3A\u300D\uFF1F(\u56DE\u8F66\u9ED8\u8BA4\u542F\u7528\uFF0C\u8F93\u5165 N \u8DF3\u8FC7\u4EC5\u4FDD\u7559\u7EAF\u5B98\u65B9\u7248) [Y/n]: `,desktopSkipped:"\u5DF2\u8DF3\u8FC7\u684C\u9762 UI \u589E\u5F3A\uFF0C\u5F53\u524D\u4E3A 100% \u96F6\u4FB5\u5165\u7EAF\u5B98\u65B9\u6838\u5FC3\u63D2\u4EF6\u3002\u65E5\u540E\u5982\u9700\u542F\u7528\uFF0C\u91CD\u65B0\u8FD0\u884C install \u811A\u672C\u5373\u53EF\u3002",desktopWritten:e=>`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u5199\u5165: ${e}`,desktopUpToDate:e=>`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u662F\u6700\u65B0\u72B6\u6001: ${e}`,restartHint:"\u8BF7\u91CD\u65B0\u542F\u52A8 Antigravity \u751F\u6548\u3002",notInstalled:e=>`\u672A\u68C0\u6D4B\u5230\u5DF2\u5B89\u88C5\u7684\u63D2\u4EF6\u76EE\u5F55: ${e}`,uninstalledDir:e=>`[AGY Stickers] \u5DF2\u5378\u8F7D\u63D2\u4EF6\u76EE\u5F55: ${e}`,purgedData:e=>`[AGY Stickers] \u5DF2\u5F7B\u5E95\u6E05\u7A7A\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55\uFF08\u96F6\u6B8B\u7559\uFF09: ${e}`,keptData:e=>`[AGY Stickers] \u5DF2\u6309\u60A8\u7684\u9009\u62E9\u4FDD\u7559\u672C\u5730\u4E2A\u4EBA\u56FE\u5E93\u4E8E: ${e}`,desktopStillActive:"\u63D0\u793A\uFF1A\u68C0\u6D4B\u5230\u60A8\u6B64\u524D\u542F\u7528\u4E86\u53EF\u9009\u684C\u9762 UI \u589E\u5F3A\uFF0C\u5982\u9700\u4E00\u5E76\u79FB\u9664\u8BF7\u8FD0\u884C node dist/cli.mjs desktop uninstall\u3002",uninstDesktopFound:`
\u68C0\u6D4B\u5230\u672C\u673A\u5DF2\u542F\u7528\u53EF\u9009\u300C\u684C\u9762 UI \u589E\u5F3A\u300D\u3002`,uninstWinNote:"\u6CE8\u610F\uFF1A\u65E0\u635F\u8FD8\u539F\u5BA2\u6237\u7AEF app.asar \u5C06\u81EA\u52A8\u5173\u95ED\u5E76\u91CD\u542F Antigravity\uFF0C\u8BF7\u5148\u4FDD\u5B58\u8FDB\u884C\u4E2D\u7684\u5DE5\u4F5C\u3002",qUninstDesktop:"\u662F\u5426\u4E00\u5E76\u6309\u5B57\u8282\u65E0\u635F\u5378\u8F7D\u684C\u9762 UI \u589E\u5F3A\uFF1F[Y/n]: ",desktopRestored:e=>`[AGY Stickers] \u684C\u9762 UI \u589E\u5F3A\u5DF2\u65E0\u635F\u8FD8\u539F: ${e}`,desktopAlreadyStock:e=>`[AGY Stickers] \u5BA2\u6237\u7AEF\u5DF2\u662F\u539F\u7248\u72B6\u6001: ${e}`,qPurgeData:e=>`
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u5F7B\u5E95\u6E05\u7A7A\u4E0D\u7559\u5783\u573E\uFF1B\u5982\u9700\u4FDD\u7559\u8BF7\u8F93\u5165 N) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v1.0.0 (MIT License \xB7 by Vort3x)

\u7528\u6CD5:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
      \u5B89\u88C5\u6838\u5FC3\u63D2\u4EF6\uFF08--interactive \u4E00\u4F53\u5316\u5411\u5BFC\u542B\u53EF\u9009\u684C\u9762\u589E\u5F3A\uFF09
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
      \u5378\u8F7D\u63D2\u4EF6\uFF08--interactive \u9ED8\u8BA4\u5F7B\u5E95\u6E05\u7A7A\u672C\u5730\u56FE\u5E93\u4E0D\u7559\u6B8B\u7559\uFF0C\u8F93\u5165 N \u53EF\u4FDD\u7559\u56FE\u5E93\uFF09
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
      \u5355\u72EC\u7BA1\u7406\u53EF\u9009\u684C\u9762 UI \u589E\u5F3A
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
      \u6279\u91CF\u626B\u63CF\u5E76\u56DB\u7EA7\u53BB\u91CD\u5BFC\u5165\u672C\u5730\u6897\u56FE\u6587\u4EF6\u5939
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
      \u5BFC\u5165\u4FBF\u643A ZIP \u56FE\u5305
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
      \u5BFC\u51FA\u53EF\u5206\u4EAB ZIP \u56FE\u5305
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--lang en|zh]
      \u901A\u8FC7\u6807\u51C6\u73AF\u5883\u53D8\u91CF\uFF08GEMINI_API_KEY / OPENAI_API_KEY\uFF09\u6267\u884C 16 \u5408 1 \u7701 Token \u89C6\u89C9\u6253\u6807
  node dist/cli.mjs stats [--data-dir <dir>]
      \u67E5\u770B\u5F53\u524D\u672C\u5730\u56FE\u5E93\u7EDF\u8BA1
`}};function Yo(){for(let e of[Ee.resolve(nn,".."),Ee.resolve(nn,"..","..")])if(_e.existsSync(Ee.join(e,"plugin.json")))return e;return Ee.resolve(nn,"..")}function ks(){return Ee.join(Uo.homedir(),".gemini","config","plugins","agy-stickers")}function _s(e,t){if(_e.statSync(e).isDirectory()){_e.mkdirSync(t,{recursive:!0});for(let n of _e.readdirSync(e))n==="node_modules"||n===".git"||n==="release"||_s(Ee.join(e,n),Ee.join(t,n))}else _e.mkdirSync(Ee.dirname(t),{recursive:!0}),_e.copyFileSync(e,t)}function jo(e){let t=[],r={};for(let n=0;n<e.length;n++){let s=e[n];if(s.startsWith("--")){let i=s.indexOf("=");if(i!==-1)r[s.slice(2,i)]=s.slice(i+1);else{let a=s.slice(2),o=e[n+1];o&&!o.startsWith("--")?(r[a]=o,n++):r[a]=!0}}else t.push(s)}return{pos:t,flags:r}}function Es(e,{lang:t,dataDir:r}={}){let n=bt[Je(t)],s=Yo(),i=Ee.join(s,"dist","server.mjs");if(!_e.existsSync(i))throw new Error(n.missingServer);let a=Ee.resolve(e||ks());if(Ee.resolve(s).toLowerCase()===a.toLowerCase()){console.log(n.alreadyInTarget(a));return}let o=["plugin.json","hooks.json","LICENSE","README.md","README.en.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];_e.mkdirSync(a,{recursive:!0});for(let c of o){let f=Ee.join(s,c);if(_e.existsSync(f)){let h=Ee.join(a,c);_e.existsSync(h)&&_e.rmSync(h,{recursive:!0,force:!0}),_s(f,h)}}let l=[Ee.join(s,"assets","mcp.template.json"),Ee.join(s,"mcp_config.json")].find(c=>_e.existsSync(c));if(!l)throw new Error(n.missingMcpTpl);_e.copyFileSync(l,Ee.join(a,"mcp_config.json"));try{new Tt(Xe(r)).ensureStarterSeeded(a,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(n.coreInstalled(a)),console.log(n.nextStep)}async function sn(e,t=!0){if(!process.stdin.isTTY)return t;let r=zo.createInterface({input:process.stdin,output:process.stdout});try{let n=(await r.question(e)).trim().toLowerCase();return n?n==="y"||n==="yes":t}finally{r.close()}}async function $o({targetDir:e,target:t,dataDir:r,coreOnly:n=!1,lang:s}={}){let i=bt[Je(s)];if(console.log(i.step1Core),Es(e,{lang:s,dataDir:r}),n||!process.stdin.isTTY)return;let a=ur({target:t,dataDir:r});if(!a.found||!a.compatible){console.log(i.noDesktopCompat);return}if(process.platform==="darwin"&&rn(a.target)){console.log(i.macFuseSkip);return}if(console.log(i.step2Header),console.log(i.step2Unlock),console.log(i.step2Bullet1),console.log(i.step2Bullet2),console.log(i.step2Bullet3),console.log(i.step2Bullet4),console.log(process.platform==="win32"?i.step2WinNote:i.step2UnixNote),!await sn(a.installed?i.qDesktopRefresh:i.qDesktopEnable,!0)){console.log(i.desktopSkipped);return}let l=wt("install",{target:t,dataDir:r,restart:process.platform==="win32"});console.log(l.changed?i.desktopWritten(l.target):i.desktopUpToDate(l.target)),process.platform!=="win32"&&console.log(i.restartHint)}function Ss(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,lang:s}={}){let i=bt[Je(s)],a=Ee.resolve(e||ks());_e.existsSync(a)?(_e.rmSync(a,{recursive:!0,force:!0}),console.log(i.uninstalledDir(a))):console.log(i.notInstalled(a));let o=Xe(n);r?_e.existsSync(o)&&(_e.rmSync(o,{recursive:!0,force:!0}),console.log(i.purgedData(o))):_e.existsSync(o)&&(console.log(i.keptData(o)),!t&&_e.existsSync(Ee.join(o,"desktop-state.json"))&&console.log(i.desktopStillActive))}async function qo({targetDir:e,target:t,dataDir:r,purgeFlag:n,keepDataFlag:s,lang:i}={}){let a=bt[Je(i)],o=!1,l=ur({target:t,dataDir:r});if(l.found&&l.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await sn(a.qUninstDesktop,!0))){let u=wt("uninstall",{target:t,dataDir:r,restart:process.platform==="win32"});console.log(u.changed?a.desktopRestored(u.target):a.desktopAlreadyStock(u.target)),o=!0}let c=Xe(r),f=!1;n?f=!0:s?f=!1:_e.existsSync(c)&&process.stdin.isTTY&&(f=await sn(a.qPurgeData(c),!0)),Ss(e,{silentDesktopHint:o,purgeData:f,dataDir:r,lang:i})}function Ko(e){let t=bt[Je(e)];console.log(t.help)}async function Wo(){let{pos:e,flags:t}=jo(process.argv.slice(2)),r=e[0],n=t.lang,s=bt[Je(n)];if(!r||r==="help"||t.help){Ko(n);return}let i=t["data-dir"];if(r==="install"){t.interactive?await $o({targetDir:t.dir,target:t.target,dataDir:i,coreOnly:!!t["core-only"],lang:n}):Es(t.dir,{lang:n,dataDir:i});return}if(r==="uninstall"){t.interactive?await qo({targetDir:t.dir,target:t.target,dataDir:i,purgeFlag:!!t.purge,keepDataFlag:!!t["keep-data"],lang:n}):Ss(t.dir,{purgeData:!!t.purge,dataDir:i,lang:n});return}if(r==="desktop"){let o=e[1],l=t.target,c=!!t.restart;if(o==="install"){let f=wt("install",{target:l,dataDir:i,restart:c});console.log(f.changed?s.desktopWritten(f.target):s.desktopUpToDate(f.target)),c||console.log(s.restartHint);return}if(o==="uninstall"){let f=wt("uninstall",{target:l,dataDir:i,restart:c});console.log(f.changed?s.desktopRestored(f.target):s.desktopAlreadyStock(f.target)),c||console.log(s.restartHint);return}if(o==="status"){console.log(JSON.stringify(ur({target:l,dataDir:i}),null,2));return}if(o==="watch"){bs({target:l,dataDir:i});return}throw new Error(`Unknown desktop subcommand: ${o}`)}let a=new Tt(i);if(r==="stats"){console.log(JSON.stringify({dataDir:a.dataDir,...a.stats()},null,2));return}if(r==="import-folder"){let o=e[1];if(!o)throw new Error("Please specify a local folder path");let l=ns(a,o,{recursive:!t["no-recursive"],dedupePerceptual:!t["no-dedupe"],limit:Number(t.limit)||300});console.log(JSON.stringify(l,null,2));return}if(r==="import-pack"){let o=e[1];if(!o)throw new Error("Please specify a ZIP pack path");let l=ts(a,_e.readFileSync(Ee.resolve(o)));console.log(JSON.stringify(l,null,2));return}if(r==="export-pack"){let o=es(a,{outPath:t.out});console.log(JSON.stringify(o,null,2));return}if(r==="auto-tag"){let o=await ss(a,{provider:t.provider||"gemini",apiKey:t["api-key"],baseUrl:t["base-url"],model:t.model,lang:Je(n),batchSize:Number(t["batch-size"])||16,onProgress:l=>console.log(s.batchProgress(l))});console.log(JSON.stringify(o,null,2));return}throw new Error(`Unknown command: ${r}`)}Wo().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
