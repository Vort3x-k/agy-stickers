#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var jo=Object.create;var si=Object.defineProperty;var Go=Object.getOwnPropertyDescriptor;var $o=Object.getOwnPropertyNames;var zo=Object.getPrototypeOf,Ho=Object.prototype.hasOwnProperty;var Pe=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var we=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var qo=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of $o(t))!Ho.call(e,i)&&i!==r&&si(e,i,{get:()=>t[i],enumerable:!(n=Go(t,i))||n.enumerable});return e};var Br=(e,t,r)=>(r=e!=null?jo(zo(e)):{},qo(t||!e||!e.__esModule?si(r,"default",{value:e,enumerable:!0}):r,e));var fn=we((gf,Fi)=>{"use strict";var Da=Pe("util"),Di=Pe("stream"),We=Fi.exports=function(){Di.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};Da.inherits(We,Di);We.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};We.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};We.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};We.prototype.destroySoon=We.prototype.end;We.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};We.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};We.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};We.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};We.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var dn=we(un=>{"use strict";var at=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];un.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,o=(t-i)/8;for(let a=0;a<at.length;a++){let l=at[a],c=s*l.x.length,f=o*l.y.length;for(let u=0;u<l.x.length&&l.x[u]<n;u++)c++;for(let u=0;u<l.y.length&&l.y[u]<i;u++)f++;c>0&&f>0&&r.push({width:c,height:f,index:a})}return r};un.getInterlaceIterator=function(e){return function(t,r,n){let i=t%at[n].x.length,s=(t-i)/at[n].x.length*8+at[n].x[i],o=r%at[n].y.length,a=(r-o)/at[n].y.length*8+at[n].y[o];return s*4+a*e*4}}});var hn=we((yf,Bi)=>{"use strict";Bi.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),o=Math.abs(i-r),a=Math.abs(i-n);return s<=o&&s<=a?t:o<=a?r:n}});var pn=we((xf,Ri)=>{"use strict";var Fa=dn(),Ba=hn();function Ni(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var At=Ri.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,o=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let a=Fa.getImagePasses(r,n);for(let l=0;l<a.length;l++)this._images.push({byteWidth:Ni(a[l].width,s,o),height:a[l].height,lineIndex:0})}else this._images.push({byteWidth:Ni(r,s,o),height:n,lineIndex:0});o===8?this._xComparison=s:o===16?this._xComparison=s*2:this._xComparison=1};At.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};At.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let o=e[1+s],a=s>i?t[s-n]:0;t[s]=o+a}};At.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],o=n?n[i]:0;t[i]=s+o}};At.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],l=s?s[o]:0,c=o>i?t[o-n]:0,f=Math.floor((c+l)/2);t[o]=a+f}};At.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],l=s?s[o]:0,c=o>i?t[o-n]:0,f=o>i&&s?s[o-n]:0,u=Ba(c,l,f);t[o]=a+u}};At.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var Gi=we((vf,ji)=>{"use strict";var Na=Pe("util"),Ui=fn(),Ra=pn(),Ua=ji.exports=function(e){Ui.call(this);let t=[],r=this;this._filter=new Ra(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};Na.inherits(Ua,Ui)});var Ct=we((bf,$i)=>{"use strict";$i.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var yn=we((wf,zi)=>{"use strict";var gn=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;gn[e]=t}})();var mn=zi.exports=function(){this._crc=-1};mn.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=gn[(this._crc^e[t])&255]^this._crc>>>8;return!0};mn.prototype.crc32=function(){return this._crc^-1};mn.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=gn[(t^e[r])&255]^t>>>8;return t^-1}});var xn=we((Sf,Hi)=>{"use strict";var Te=Ct(),ja=yn(),Me=Hi.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Te.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Te.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Te.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Te.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Te.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Te.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Me.prototype.start=function(){this.read(Te.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Me.prototype._parseSignature=function(e){let t=Te.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Me.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Te.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new ja,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Me.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Me.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Me.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Me.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Me.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],o=e[11],a=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Te.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(o!==0){this.error(new Error("Unsupported filter method"));return}if(a!==0&&a!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let l=Te.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!a,palette:!!(i&Te.COLORTYPE_PALETTE),color:!!(i&Te.COLORTYPE_COLOR),alpha:!!(i&Te.COLORTYPE_ALPHA),bpp:l,colorType:i}),this._handleChunkEnd()};Me.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Me.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Me.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Me.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Te.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Te.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Te.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Me.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Me.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Te.GAMMA_DIVISION),this._handleChunkEnd()};Me.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Me.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Te.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Me.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Me.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var vn=we(Yi=>{"use strict";var qi=dn(),Ga=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],$a=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function za(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let o,a,l,c,f,u,d,h;switch(t){default:throw new Error("unrecognised depth");case 16:d=e[n],n++,r.push((s<<8)+d);break;case 4:d=s&15,h=s>>4,r.push(h,d);break;case 2:f=s&3,u=s>>2&3,d=s>>4&3,h=s>>6&3,r.push(h,d,u,f);break;case 1:o=s&1,a=s>>1&1,l=s>>2&1,c=s>>3&1,f=s>>4&1,u=s>>5&1,d=s>>6&1,h=s>>7&1,r.push(h,d,u,f,c,l,a,o);break}}return{get:function(s){for(;r.length<s;)i();let o=r.slice(0,s);return r=r.slice(s),o},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function Ha(e,t,r,n,i,s){let o=e.width,a=e.height,l=e.index;for(let c=0;c<a;c++)for(let f=0;f<o;f++){let u=r(f,c,l);Ga[n](t,i,u,s),s+=n}return s}function qa(e,t,r,n,i,s){let o=e.width,a=e.height,l=e.index;for(let c=0;c<a;c++){for(let f=0;f<o;f++){let u=i.get(n),d=r(f,c,l);$a[n](t,u,d,s)}i.resetAfterLine()}}Yi.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,o=t.interlace,a;i!==8&&(a=za(e,i));let l;i<=8?l=Buffer.alloc(r*n*4):l=new Uint16Array(r*n*4);let c=Math.pow(2,i)-1,f=0,u,d;if(o)u=qi.getImagePasses(r,n),d=qi.getInterlaceIterator(r,n);else{let h=0;d=function(){let g=h;return h+=4,g},u=[{width:r,height:n}]}for(let h=0;h<u.length;h++)i===8?f=Ha(u[h],l,d,s,e,f):qa(u[h],l,d,s,a,c);if(i===8){if(f!==e.length)throw new Error("extra data found")}else a.end();return l}});var bn=we((Ef,Wi)=>{"use strict";function Ya(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let l=i[e[s]];if(!l)throw new Error("index "+e[s]+" not in palette");for(let c=0;c<4;c++)t[s+c]=l[c];s+=4}}function Wa(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let l=!1;if(i.length===1?i[0]===e[s]&&(l=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(l=!0),l)for(let c=0;c<4;c++)t[s+c]=0;s+=4}}function Ka(e,t,r,n,i){let s=255,o=Math.pow(2,i)-1,a=0;for(let l=0;l<n;l++)for(let c=0;c<r;c++){for(let f=0;f<4;f++)t[a+f]=Math.floor(e[a+f]*s/o+.5);a+=4}}Wi.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,o=t.colorType,a=t.transColor,l=t.palette,c=e;return o===3?Ya(e,c,i,s,l):(a&&Wa(e,c,i,s,a),n!==8&&!r&&(n===16&&(c=Buffer.alloc(i*s*4)),Ka(e,c,i,s,n))),c}});var Ji=we((_f,Vi)=>{"use strict";var Va=Pe("util"),wn=Pe("zlib"),Ki=fn(),Ja=Gi(),Xa=xn(),Za=vn(),Qa=bn(),Ze=Vi.exports=function(e){Ki.call(this),this._parser=new Xa(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};Va.inherits(Ze,Ki);Ze.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};Ze.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=wn.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,wn.Z_MIN_CHUNK);this._inflate=wn.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(a){i&&s(a)}),this._filter.on("complete",this._complete.bind(this));let o=this._filter.write.bind(this._filter);this._inflate.on("data",function(a){i&&(a.length>i&&(a=a.slice(0,i)),i-=a.length,o(a))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};Ze.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new Ja(this._bitmapInfo)};Ze.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};Ze.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};Ze.prototype._simpleTransparency=function(){this._metaData.alpha=!0};Ze.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};Ze.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};Ze.prototype._complete=function(e){if(this.errord)return;let t;try{let r=Za.dataToBitMap(e,this._bitmapInfo);t=Qa(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var Zi=we((Af,Xi)=>{"use strict";var qe=Ct();Xi.exports=function(e,t,r,n){let i=[qe.COLORTYPE_COLOR_ALPHA,qe.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let g=(function(){let b=new ArrayBuffer(2);return new DataView(b).setInt16(0,256,!0),new Int16Array(b)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&g)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),o=255,a=qe.COLORTYPE_TO_BPP_MAP[n.inputColorType];a===4&&!n.inputHasAlpha&&(a=3);let l=qe.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(o=65535,l*=2);let c=Buffer.alloc(t*r*l),f=0,u=0,d=n.bgColor||{};d.red===void 0&&(d.red=o),d.green===void 0&&(d.green=o),d.blue===void 0&&(d.blue=o);function h(){let g,b,m,p=o;switch(n.inputColorType){case qe.COLORTYPE_COLOR_ALPHA:p=s[f+3],g=s[f],b=s[f+1],m=s[f+2];break;case qe.COLORTYPE_COLOR:g=s[f],b=s[f+1],m=s[f+2];break;case qe.COLORTYPE_ALPHA:p=s[f+1],g=s[f],b=g,m=g;break;case qe.COLORTYPE_GRAYSCALE:g=s[f],b=g,m=g;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(p/=o,g=Math.min(Math.max(Math.round((1-p)*d.red+p*g),0),o),b=Math.min(Math.max(Math.round((1-p)*d.green+p*b),0),o),m=Math.min(Math.max(Math.round((1-p)*d.blue+p*m),0),o))),{red:g,green:b,blue:m,alpha:p}}for(let g=0;g<r;g++)for(let b=0;b<t;b++){let m=h(s,f);switch(n.colorType){case qe.COLORTYPE_COLOR_ALPHA:case qe.COLORTYPE_COLOR:n.bitDepth===8?(c[u]=m.red,c[u+1]=m.green,c[u+2]=m.blue,i&&(c[u+3]=m.alpha)):(c.writeUInt16BE(m.red,u),c.writeUInt16BE(m.green,u+2),c.writeUInt16BE(m.blue,u+4),i&&c.writeUInt16BE(m.alpha,u+6));break;case qe.COLORTYPE_ALPHA:case qe.COLORTYPE_GRAYSCALE:{let p=(m.red+m.green+m.blue)/3;n.bitDepth===8?(c[u]=p,i&&(c[u+1]=m.alpha)):(c.writeUInt16BE(p,u),i&&c.writeUInt16BE(m.alpha,u+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}f+=a,u+=l}return c}});var ts=we((Cf,es)=>{"use strict";var Qi=hn();function el(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function tl(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function rl(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=e[t+o]-a;n[i+o]=l}}function nl(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=e[t+s]-o;i+=Math.abs(a)}return i}function il(e,t,r,n,i){for(let s=0;s<r;s++){let o=t>0?e[t+s-r]:0,a=e[t+s]-o;n[i+s]=a}}function sl(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let o=t>0?e[s-r]:0,a=e[s]-o;n+=Math.abs(a)}return n}function ol(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=t>0?e[t+o-r]:0,c=e[t+o]-(a+l>>1);n[i+o]=c}}function al(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,l=e[t+s]-(o+a>>1);i+=Math.abs(l)}return i}function ll(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=t>0?e[t+o-r]:0,c=t>0&&o>=s?e[t+o-(r+s)]:0,f=e[t+o]-Qi(a,l,c);n[i+o]=f}}function cl(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,l=t>0&&s>=n?e[t+s-(r+n)]:0,c=e[t+s]-Qi(o,a,l);i+=Math.abs(c)}return i}var fl={0:el,1:rl,2:il,3:ol,4:ll},ul={0:tl,1:nl,2:sl,3:al,4:cl};es.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let o=t*i,a=0,l=0,c=Buffer.alloc((o+1)*r),f=s[0];for(let u=0;u<r;u++){if(s.length>1){let d=1/0;for(let h=0;h<s.length;h++){let g=ul[s[h]](e,l,o,i);g<d&&(f=s[h],d=g)}}c[a]=f,a++,fl[f](e,l,o,c,a,i),a+=o,l+=o}return c}});var Sn=we((Tf,rs)=>{"use strict";var Fe=Ct(),dl=yn(),hl=Zi(),pl=ts(),gl=Pe("zlib"),lt=rs.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||gl.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:Fe.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:Fe.COLORTYPE_COLOR_ALPHA,[Fe.COLORTYPE_GRAYSCALE,Fe.COLORTYPE_COLOR,Fe.COLORTYPE_COLOR_ALPHA,Fe.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([Fe.COLORTYPE_GRAYSCALE,Fe.COLORTYPE_COLOR,Fe.COLORTYPE_COLOR_ALPHA,Fe.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};lt.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};lt.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};lt.prototype.filterData=function(e,t,r){let n=hl(e,t,r,this._options),i=Fe.COLORTYPE_TO_BPP_MAP[this._options.colorType];return pl(n,t,r,this._options,i)};lt.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(dl.crc32(n.slice(4,n.length-4)),n.length-4),n};lt.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*Fe.GAMMA_DIVISION),0),this._packChunk(Fe.TYPE_gAMA,t)};lt.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(Fe.TYPE_IHDR,r)};lt.prototype.packIDAT=function(e){return this._packChunk(Fe.TYPE_IDAT,e)};lt.prototype.packIEND=function(){return this._packChunk(Fe.TYPE_IEND,null)}});var os=we((If,ss)=>{"use strict";var ml=Pe("util"),ns=Pe("stream"),yl=Ct(),xl=Sn(),is=ss.exports=function(e){ns.call(this);let t=e||{};this._packer=new xl(t),this._deflate=this._packer.createDeflate(),this.readable=!0};ml.inherits(is,ns);is.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(yl.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var ds=we((Ht,us)=>{"use strict";var as=Pe("assert").ok,Tt=Pe("zlib"),vl=Pe("util"),ls=Pe("buffer").kMaxLength;function yt(e){if(!(this instanceof yt))return new yt(e);e&&e.chunkSize<Tt.Z_MIN_CHUNK&&(e.chunkSize=Tt.Z_MIN_CHUNK),Tt.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function bl(e){return new yt(e)}function cs(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}yt.prototype._processChunk=function(e,t,r){if(typeof r=="function")return Tt.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,o=this._maxLength,a=0,l=[],c=0,f;this.on("error",function(g){f=g});function u(g,b){if(n._hadError)return;let m=s-b;if(as(m>=0,"have should not go down"),m>0){let p=n._buffer.slice(n._offset,n._offset+m);if(n._offset+=m,p.length>o&&(p=p.slice(0,o)),l.push(p),c+=p.length,o-=p.length,o===0)return!1}return(b===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),b===0?(a+=i-g,i=g,!0):!1}as(this._handle,"zlib binding closed");let d;do d=this._handle.writeSync(t,e,a,i,this._buffer,this._offset,s),d=d||this._writeState;while(!this._hadError&&u(d[0],d[1]));if(this._hadError)throw f;if(c>=ls)throw cs(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+ls.toString(16)+" bytes");let h=Buffer.concat(l,c);return cs(this),h};vl.inherits(yt,Tt.Inflate);function wl(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=Tt.Z_FINISH),e._processChunk(t,r)}function fs(e,t){return wl(new yt(t),e)}us.exports=Ht=fs;Ht.Inflate=yt;Ht.createInflate=bl;Ht.inflateSync=fs});var kn=we((Mf,ps)=>{"use strict";var hs=ps.exports=function(e){this._buffer=e,this._reads=[]};hs.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};hs.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var ms=we(gs=>{"use strict";var Sl=kn(),kl=pn();gs.process=function(e,t){let r=[],n=new Sl(e);return new kl(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var bs=we((Of,vs)=>{"use strict";var ys=!0,xs=Pe("zlib"),El=ds();xs.deflateSync||(ys=!1);var _l=kn(),Al=ms(),Cl=xn(),Tl=vn(),Il=bn();vs.exports=function(e,t){if(!ys)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(E){r=E}let i;function s(E){i=E}function o(E){i.transColor=E}function a(E){i.palette=E}function l(){i.alpha=!0}let c;function f(E){c=E}let u=[];function d(E){u.push(E)}let h=new _l(e);if(new Cl(t,{read:h.read.bind(h),error:n,metadata:s,gamma:f,palette:a,transColor:o,inflateData:d,simpleTransparency:l}).start(),h.process(),r)throw r;let b=Buffer.concat(u);u.length=0;let m;if(i.interlace)m=xs.inflateSync(b);else{let y=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;m=El(b,{chunkSize:y,maxLength:y})}if(b=null,!m||!m.length)throw new Error("bad png - invalid inflate data response");let p=Al.process(m,i);b=null;let w=Tl.dataToBitMap(p,i);p=null;let v=Il(w,i,t.skipRescale);return i.data=v,i.gamma=c||0,i}});var Es=we((Pf,ks)=>{"use strict";var ws=!0,Ss=Pe("zlib");Ss.deflateSync||(ws=!1);var Ml=Ct(),Ll=Sn();ks.exports=function(e,t){if(!ws)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new Ll(r),i=[];i.push(Buffer.from(Ml.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),o=Ss.deflateSync(s,n.getDeflateOptions());if(s=null,!o||!o.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(o)),i.push(n.packIEND()),Buffer.concat(i)}});var _s=we(En=>{"use strict";var Ol=bs(),Pl=Es();En.read=function(e,t){return Ol(e,t||{})};En.write=function(e,t){return Pl(e,t)}});var Ts=we(Cs=>{"use strict";var Dl=Pe("util"),As=Pe("stream"),Fl=Ji(),Bl=os(),Nl=_s(),Re=Cs.PNG=function(e){As.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new Fl(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new Bl(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};Dl.inherits(Re,As);Re.sync=Nl;Re.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Re.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Re.prototype.write=function(e){return this._parser.write(e),!0};Re.prototype.end=function(e){this._parser.end(e)};Re.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Re.prototype._gamma=function(e){this.gamma=e};Re.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Re.bitblt=function(e,t,r,n,i,s,o,a){if(r|=0,n|=0,i|=0,s|=0,o|=0,a|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(o>t.width||a>t.height||o+i>t.width||a+s>t.height)throw new Error("bitblt writing outside image");for(let l=0;l<s;l++)e.data.copy(t.data,(a+l)*t.width+o<<2,(n+l)*e.width+r<<2,(n+l)*e.width+r+i<<2)};Re.prototype.bitblt=function(e,t,r,n,i,s,o){return Re.bitblt(this,e,t,r,n,i,s,o),this};Re.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};Re.prototype.adjustGamma=function(){Re.adjustGamma(this)}});var Ls=we((Bf,yr)=>{var Ms=Ms||function(e){return Buffer.from(e).toString("base64")};function Rl(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),o=new Array(64),a=new Array(64),l,c,f,u,d=new Array(65535),h=new Array(65535),g=new Array(64),b=new Array(64),m=[],p=0,w=7,v=new Array(64),E=new Array(64),y=new Array(64),C=new Array(256),x=new Array(2048),k,_=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],A=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],P=[0,1,2,3,4,5,6,7,8,9,10,11],B=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],D=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],F=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],O=[0,1,2,3,4,5,6,7,8,9,10,11],R=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],U=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function M(T){for(var ee=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],se=0;se<64;se++){var ie=n((ee[se]*T+50)/100);ie<1?ie=1:ie>255&&(ie=255),i[_[se]]=ie}for(var le=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],fe=0;fe<64;fe++){var he=n((le[fe]*T+50)/100);he<1?he=1:he>255&&(he=255),s[_[fe]]=he}for(var pe=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],_e=0,be=0;be<8;be++)for(var $=0;$<8;$++)o[_e]=1/(i[_[_e]]*pe[be]*pe[$]*8),a[_e]=1/(s[_[_e]]*pe[be]*pe[$]*8),_e++}function j(T,ee){for(var se=0,ie=0,le=new Array,fe=1;fe<=16;fe++){for(var he=1;he<=T[fe];he++)le[ee[ie]]=[],le[ee[ie]][0]=se,le[ee[ie]][1]=fe,ie++,se++;se*=2}return le}function Q(){l=j(A,P),c=j(F,O),f=j(B,D),u=j(R,U)}function H(){for(var T=1,ee=2,se=1;se<=15;se++){for(var ie=T;ie<ee;ie++)h[32767+ie]=se,d[32767+ie]=[],d[32767+ie][1]=se,d[32767+ie][0]=ie;for(var le=-(ee-1);le<=-T;le++)h[32767+le]=se,d[32767+le]=[],d[32767+le][1]=se,d[32767+le][0]=ee-1+le;T<<=1,ee<<=1}}function q(){for(var T=0;T<256;T++)x[T]=19595*T,x[T+256>>0]=38470*T,x[T+512>>0]=7471*T+32768,x[T+768>>0]=-11059*T,x[T+1024>>0]=-21709*T,x[T+1280>>0]=32768*T+8421375,x[T+1536>>0]=-27439*T,x[T+1792>>0]=-5329*T}function I(T){for(var ee=T[0],se=T[1]-1;se>=0;)ee&1<<se&&(p|=1<<w),se--,w--,w<0&&(p==255?(S(255),S(0)):S(p),w=7,p=0)}function S(T){m.push(T)}function L(T){S(T>>8&255),S(T&255)}function Y(T,ee){var se,ie,le,fe,he,pe,_e,be,$=0,X,ae=8,ke=64;for(X=0;X<ae;++X){se=T[$],ie=T[$+1],le=T[$+2],fe=T[$+3],he=T[$+4],pe=T[$+5],_e=T[$+6],be=T[$+7];var ue=se+be,de=se-be,xe=ie+_e,oe=ie-_e,ge=le+pe,Le=le-pe,Se=fe+he,$e=fe-he,Ve=ue+Se,ut=ue-Se,vt=xe+ge,bt=xe-ge;T[$]=Ve+vt,T[$+4]=Ve-vt;var Ot=(bt+ut)*.707106781;T[$+2]=ut+Ot,T[$+6]=ut-Ot,Ve=$e+Le,vt=Le+oe,bt=oe+de;var Pt=(Ve-bt)*.382683433,rr=.5411961*Ve+Pt,Dt=1.306562965*bt+Pt,Ft=vt*.707106781,Bt=de+Ft,Nt=de-Ft;T[$+5]=Nt+rr,T[$+3]=Nt-rr,T[$+1]=Bt+Dt,T[$+7]=Bt-Dt,$+=8}for($=0,X=0;X<ae;++X){se=T[$],ie=T[$+8],le=T[$+16],fe=T[$+24],he=T[$+32],pe=T[$+40],_e=T[$+48],be=T[$+56];var Yn=se+be,Dr=se-be,Wn=ie+_e,Kn=ie-_e,Vn=le+pe,Jn=le-pe,Xn=fe+he,Uo=fe-he,Rt=Yn+Xn,Fr=Yn-Xn,nr=Wn+Vn,ir=Wn-Vn;T[$]=Rt+nr,T[$+32]=Rt-nr;var Zn=(ir+Fr)*.707106781;T[$+16]=Fr+Zn,T[$+48]=Fr-Zn,Rt=Uo+Jn,nr=Jn+Kn,ir=Kn+Dr;var Qn=(Rt-ir)*.382683433,ei=.5411961*Rt+Qn,ti=1.306562965*ir+Qn,ri=nr*.707106781,ni=Dr+ri,ii=Dr-ri;T[$+40]=ii+ei,T[$+24]=ii-ei,T[$+8]=ni+ti,T[$+56]=ni-ti,$++}var sr;for(X=0;X<ke;++X)sr=T[X]*ee[X],g[X]=sr>0?sr+.5|0:sr-.5|0;return g}function re(){L(65504),L(16),S(74),S(70),S(73),S(70),S(0),S(1),S(1),S(0),L(1),L(1),S(0),S(0)}function z(T){if(T){L(65505),T[0]===69&&T[1]===120&&T[2]===105&&T[3]===102?L(T.length+2):(L(T.length+5+2),S(69),S(120),S(105),S(102),S(0));for(var ee=0;ee<T.length;ee++)S(T[ee])}}function J(T,ee){L(65472),L(17),S(8),L(ee),L(T),S(3),S(1),S(17),S(0),S(2),S(17),S(1),S(3),S(17),S(1)}function V(){L(65499),L(132),S(0);for(var T=0;T<64;T++)S(i[T]);S(1);for(var ee=0;ee<64;ee++)S(s[ee])}function G(){L(65476),L(418),S(0);for(var T=0;T<16;T++)S(A[T+1]);for(var ee=0;ee<=11;ee++)S(P[ee]);S(16);for(var se=0;se<16;se++)S(B[se+1]);for(var ie=0;ie<=161;ie++)S(D[ie]);S(1);for(var le=0;le<16;le++)S(F[le+1]);for(var fe=0;fe<=11;fe++)S(O[fe]);S(17);for(var he=0;he<16;he++)S(R[he+1]);for(var pe=0;pe<=161;pe++)S(U[pe])}function N(T){typeof T>"u"||T.constructor!==Array||T.forEach(ee=>{if(typeof ee=="string"){L(65534);var se=ee.length;L(se+2);var ie;for(ie=0;ie<se;ie++)S(ee.charCodeAt(ie))}})}function te(){L(65498),L(12),S(3),S(1),S(0),S(2),S(17),S(3),S(17),S(0),S(63),S(0)}function W(T,ee,se,ie,le){for(var fe=le[0],he=le[240],pe,_e=16,be=63,$=64,X=Y(T,ee),ae=0;ae<$;++ae)b[_[ae]]=X[ae];var ke=b[0]-se;se=b[0],ke==0?I(ie[0]):(pe=32767+ke,I(ie[h[pe]]),I(d[pe]));for(var ue=63;ue>0&&b[ue]==0;ue--);if(ue==0)return I(fe),se;for(var de=1,xe;de<=ue;){for(var oe=de;b[de]==0&&de<=ue;++de);var ge=de-oe;if(ge>=_e){xe=ge>>4;for(var Le=1;Le<=xe;++Le)I(he);ge=ge&15}pe=32767+b[de],I(le[(ge<<4)+h[pe]]),I(d[pe]),de++}return ue!=be&&I(fe),se}function Z(){for(var T=String.fromCharCode,ee=0;ee<256;ee++)C[ee]=T(ee)}this.encode=function(T,ee){var se=new Date().getTime();ee&&Ee(ee),m=new Array,p=0,w=7,L(65496),re(),N(T.comments),z(T.exifBuffer),V(),J(T.width,T.height),G(),te();var ie=0,le=0,fe=0;p=0,w=7,this.encode.displayName="_encode_";for(var he=T.data,pe=T.width,_e=T.height,be=pe*4,$=pe*3,X,ae=0,ke,ue,de,xe,oe,ge,Le,Se;ae<_e;){for(X=0;X<be;){for(xe=be*ae+X,oe=xe,ge=-1,Le=0,Se=0;Se<64;Se++)Le=Se>>3,ge=(Se&7)*4,oe=xe+Le*be+ge,ae+Le>=_e&&(oe-=be*(ae+1+Le-_e)),X+ge>=be&&(oe-=X+ge-be+4),ke=he[oe++],ue=he[oe++],de=he[oe++],v[Se]=(x[ke]+x[ue+256>>0]+x[de+512>>0]>>16)-128,E[Se]=(x[ke+768>>0]+x[ue+1024>>0]+x[de+1280>>0]>>16)-128,y[Se]=(x[ke+1280>>0]+x[ue+1536>>0]+x[de+1792>>0]>>16)-128;ie=W(v,o,ie,l,f),le=W(E,a,le,c,u),fe=W(y,a,fe,c,u),X+=32}ae+=8}if(w>=0){var $e=[];$e[1]=w+1,$e[0]=(1<<w+1)-1,I($e)}if(L(65497),typeof yr>"u")return new Uint8Array(m);return Buffer.from(m);var Ve,ut};function Ee(T){if(T<=0&&(T=1),T>100&&(T=100),k!=T){var ee=0;T<50?ee=Math.floor(5e3/T):ee=Math.floor(200-T*2),M(ee),k=T}}function Ne(){var T=new Date().getTime();e||(e=50),Z(),Q(),H(),q(),Ee(e);var ee=new Date().getTime()-T}Ne()}typeof yr<"u"?yr.exports=Is:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=Is);function Is(e,t){typeof t>"u"&&(t=50);var r=new Rl(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var Ps=we((Nf,An)=>{var _n=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,o=1567,a=3784,l=5793,c=2896;function f(){}function u(w,v){for(var E=0,y=[],C,x,k=16;k>0&&!w[k-1];)k--;y.push({children:[],index:0});var _=y[0],A;for(C=0;C<k;C++){for(x=0;x<w[C];x++){for(_=y.pop(),_.children[_.index]=v[E];_.index>0;){if(y.length===0)throw new Error("Could not recreate Huffman Table");_=y.pop()}for(_.index++,y.push(_);y.length<=C;)y.push(A={children:[],index:0}),_.children[_.index]=A.children,_=A;E++}C+1<k&&(y.push(A={children:[],index:0}),_.children[_.index]=A.children,_=A)}return y[0].children}function d(w,v,E,y,C,x,k,_,A,P){var B=E.precision,D=E.samplesPerLine,F=E.scanLines,O=E.mcusPerLine,R=E.progressive,U=E.maxH,M=E.maxV,j=v,Q=0,H=0;function q(){if(H>0)return H--,Q>>H&1;if(Q=w[v++],Q==255){var $=w[v++];if($)throw new Error("unexpected marker: "+(Q<<8|$).toString(16))}return H=7,Q>>>7}function I($){for(var X=$,ae;(ae=q())!==null;){if(X=X[ae],typeof X=="number")return X;if(typeof X!="object")throw new Error("invalid huffman sequence")}return null}function S($){for(var X=0;$>0;){var ae=q();if(ae===null)return;X=X<<1|ae,$--}return X}function L($){var X=S($);return X>=1<<$-1?X:X+(-1<<$)+1}function Y($,X){var ae=I($.huffmanTableDC),ke=ae===0?0:L(ae);X[0]=$.pred+=ke;for(var ue=1;ue<64;){var de=I($.huffmanTableAC),xe=de&15,oe=de>>4;if(xe===0){if(oe<15)break;ue+=16;continue}ue+=oe;var ge=t[ue];X[ge]=L(xe),ue++}}function re($,X){var ae=I($.huffmanTableDC),ke=ae===0?0:L(ae)<<A;X[0]=$.pred+=ke}function z($,X){X[0]|=q()<<A}var J=0;function V($,X){if(J>0){J--;return}for(var ae=x,ke=k;ae<=ke;){var ue=I($.huffmanTableAC),de=ue&15,xe=ue>>4;if(de===0){if(xe<15){J=S(xe)+(1<<xe)-1;break}ae+=16;continue}ae+=xe;var oe=t[ae];X[oe]=L(de)*(1<<A),ae++}}var G=0,N;function te($,X){for(var ae=x,ke=k,ue=0;ae<=ke;){var de=t[ae],xe=X[de]<0?-1:1;switch(G){case 0:var oe=I($.huffmanTableAC),ge=oe&15,ue=oe>>4;if(ge===0)ue<15?(J=S(ue)+(1<<ue),G=4):(ue=16,G=1);else{if(ge!==1)throw new Error("invalid ACn encoding");N=L(ge),G=ue?2:3}continue;case 1:case 2:X[de]?X[de]+=(q()<<A)*xe:(ue--,ue===0&&(G=G==2?3:0));break;case 3:X[de]?X[de]+=(q()<<A)*xe:(X[de]=N<<A,G=0);break;case 4:X[de]&&(X[de]+=(q()<<A)*xe);break}ae++}G===4&&(J--,J===0&&(G=0))}function W($,X,ae,ke,ue){var de=ae/O|0,xe=ae%O,oe=de*$.v+ke,ge=xe*$.h+ue;$.blocks[oe]===void 0&&P.tolerantDecoding||X($,$.blocks[oe][ge])}function Z($,X,ae){var ke=ae/$.blocksPerLine|0,ue=ae%$.blocksPerLine;$.blocks[ke]===void 0&&P.tolerantDecoding||X($,$.blocks[ke][ue])}var Ee=y.length,Ne,T,ee,se,ie,le;R?x===0?le=_===0?re:z:le=_===0?V:te:le=Y;var fe=0,he,pe;Ee==1?pe=y[0].blocksPerLine*y[0].blocksPerColumn:pe=O*E.mcusPerColumn,C||(C=pe);for(var _e,be;fe<pe;){for(T=0;T<Ee;T++)y[T].pred=0;if(J=0,Ee==1)for(Ne=y[0],ie=0;ie<C;ie++)Z(Ne,le,fe),fe++;else for(ie=0;ie<C;ie++){for(T=0;T<Ee;T++)for(Ne=y[T],_e=Ne.h,be=Ne.v,ee=0;ee<be;ee++)for(se=0;se<_e;se++)W(Ne,le,fe,ee,se);if(fe++,fe===pe)break}if(fe===pe)do{if(w[v]===255&&w[v+1]!==0)break;v+=1}while(v<w.length-2);if(H=0,he=w[v]<<8|w[v+1],he<65280)throw new Error("marker was not found");if(he>=65488&&he<=65495)v+=2;else break}return v-j}function h(w,v){var E=[],y=v.blocksPerLine,C=v.blocksPerColumn,x=y<<3,k=new Int32Array(64),_=new Uint8Array(64);function A(j,Q,H){var q=v.quantizationTable,I,S,L,Y,re,z,J,V,G,N=H,te;for(te=0;te<64;te++)N[te]=j[te]*q[te];for(te=0;te<8;++te){var W=8*te;if(N[1+W]==0&&N[2+W]==0&&N[3+W]==0&&N[4+W]==0&&N[5+W]==0&&N[6+W]==0&&N[7+W]==0){G=l*N[0+W]+512>>10,N[0+W]=G,N[1+W]=G,N[2+W]=G,N[3+W]=G,N[4+W]=G,N[5+W]=G,N[6+W]=G,N[7+W]=G;continue}I=l*N[0+W]+128>>8,S=l*N[4+W]+128>>8,L=N[2+W],Y=N[6+W],re=c*(N[1+W]-N[7+W])+128>>8,V=c*(N[1+W]+N[7+W])+128>>8,z=N[3+W]<<4,J=N[5+W]<<4,G=I-S+1>>1,I=I+S+1>>1,S=G,G=L*a+Y*o+128>>8,L=L*o-Y*a+128>>8,Y=G,G=re-J+1>>1,re=re+J+1>>1,J=G,G=V+z+1>>1,z=V-z+1>>1,V=G,G=I-Y+1>>1,I=I+Y+1>>1,Y=G,G=S-L+1>>1,S=S+L+1>>1,L=G,G=re*s+V*i+2048>>12,re=re*i-V*s+2048>>12,V=G,G=z*n+J*r+2048>>12,z=z*r-J*n+2048>>12,J=G,N[0+W]=I+V,N[7+W]=I-V,N[1+W]=S+J,N[6+W]=S-J,N[2+W]=L+z,N[5+W]=L-z,N[3+W]=Y+re,N[4+W]=Y-re}for(te=0;te<8;++te){var Z=te;if(N[8+Z]==0&&N[16+Z]==0&&N[24+Z]==0&&N[32+Z]==0&&N[40+Z]==0&&N[48+Z]==0&&N[56+Z]==0){G=l*H[te+0]+8192>>14,N[0+Z]=G,N[8+Z]=G,N[16+Z]=G,N[24+Z]=G,N[32+Z]=G,N[40+Z]=G,N[48+Z]=G,N[56+Z]=G;continue}I=l*N[0+Z]+2048>>12,S=l*N[32+Z]+2048>>12,L=N[16+Z],Y=N[48+Z],re=c*(N[8+Z]-N[56+Z])+2048>>12,V=c*(N[8+Z]+N[56+Z])+2048>>12,z=N[24+Z],J=N[40+Z],G=I-S+1>>1,I=I+S+1>>1,S=G,G=L*a+Y*o+2048>>12,L=L*o-Y*a+2048>>12,Y=G,G=re-J+1>>1,re=re+J+1>>1,J=G,G=V+z+1>>1,z=V-z+1>>1,V=G,G=I-Y+1>>1,I=I+Y+1>>1,Y=G,G=S-L+1>>1,S=S+L+1>>1,L=G,G=re*s+V*i+2048>>12,re=re*i-V*s+2048>>12,V=G,G=z*n+J*r+2048>>12,z=z*r-J*n+2048>>12,J=G,N[0+Z]=I+V,N[56+Z]=I-V,N[8+Z]=S+J,N[48+Z]=S-J,N[16+Z]=L+z,N[40+Z]=L-z,N[24+Z]=Y+re,N[32+Z]=Y-re}for(te=0;te<64;++te){var Ee=128+(N[te]+8>>4);Q[te]=Ee<0?0:Ee>255?255:Ee}}p(x*C*8);for(var P,B,D=0;D<C;D++){var F=D<<3;for(P=0;P<8;P++)E.push(new Uint8Array(x));for(var O=0;O<y;O++){A(v.blocks[D][O],_,k);var R=0,U=O<<3;for(B=0;B<8;B++){var M=E[F+B];for(P=0;P<8;P++)M[U+P]=_[R++]}}}return E}function g(w){return w<0?0:w>255?255:w}f.prototype={load:function(v){var E=new XMLHttpRequest;E.open("GET",v,!0),E.responseType="arraybuffer",E.onload=(function(){var y=new Uint8Array(E.response||E.mozResponseArrayBuffer);this.parse(y),this.onload&&this.onload()}).bind(this),E.send(null)},parse:function(v){var E=this.opts.maxResolutionInMP*1e3*1e3,y=0,C=v.length;function x(){var oe=v[y]<<8|v[y+1];return y+=2,oe}function k(){var oe=x(),ge=v.subarray(y,y+oe-2);return y+=ge.length,ge}function _(oe){var ge=1,Le=1,Se,$e;for($e in oe.components)oe.components.hasOwnProperty($e)&&(Se=oe.components[$e],ge<Se.h&&(ge=Se.h),Le<Se.v&&(Le=Se.v));var Ve=Math.ceil(oe.samplesPerLine/8/ge),ut=Math.ceil(oe.scanLines/8/Le);for($e in oe.components)if(oe.components.hasOwnProperty($e)){Se=oe.components[$e];var vt=Math.ceil(Math.ceil(oe.samplesPerLine/8)*Se.h/ge),bt=Math.ceil(Math.ceil(oe.scanLines/8)*Se.v/Le),Ot=Ve*Se.h,Pt=ut*Se.v,rr=Pt*Ot,Dt=[];p(rr*256);for(var Ft=0;Ft<Pt;Ft++){for(var Bt=[],Nt=0;Nt<Ot;Nt++)Bt.push(new Int32Array(64));Dt.push(Bt)}Se.blocksPerLine=vt,Se.blocksPerColumn=bt,Se.blocks=Dt}oe.maxH=ge,oe.maxV=Le,oe.mcusPerLine=Ve,oe.mcusPerColumn=ut}var A=null,P=null,B=null,D,F,O=[],R=[],U=[],M=[],j=x(),Q=-1;if(this.comments=[],j!=65496)throw new Error("SOI not found");for(j=x();j!=65497;){var H,q,I;switch(j){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var S=k();if(j===65534){var L=String.fromCharCode.apply(null,S);this.comments.push(L)}j===65504&&S[0]===74&&S[1]===70&&S[2]===73&&S[3]===70&&S[4]===0&&(A={version:{major:S[5],minor:S[6]},densityUnits:S[7],xDensity:S[8]<<8|S[9],yDensity:S[10]<<8|S[11],thumbWidth:S[12],thumbHeight:S[13],thumbData:S.subarray(14,14+3*S[12]*S[13])}),j===65505&&S[0]===69&&S[1]===120&&S[2]===105&&S[3]===102&&S[4]===0&&(this.exifBuffer=S.subarray(5,S.length)),j===65518&&S[0]===65&&S[1]===100&&S[2]===111&&S[3]===98&&S[4]===101&&S[5]===0&&(P={version:S[6],flags0:S[7]<<8|S[8],flags1:S[9]<<8|S[10],transformCode:S[11]});break;case 65499:for(var Y=x(),re=Y+y-2;y<re;){var z=v[y++];p(256);var J=new Int32Array(64);if(z>>4===0)for(q=0;q<64;q++){var V=t[q];J[V]=v[y++]}else if(z>>4===1)for(q=0;q<64;q++){var V=t[q];J[V]=x()}else throw new Error("DQT: invalid table spec");O[z&15]=J}break;case 65472:case 65473:case 65474:x(),D={},D.extended=j===65473,D.progressive=j===65474,D.precision=v[y++],D.scanLines=x(),D.samplesPerLine=x(),D.components={},D.componentsOrder=[];var G=D.scanLines*D.samplesPerLine;if(G>E){var N=Math.ceil((G-E)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${N}MP`)}var te=v[y++],W,Z=0,Ee=0;for(H=0;H<te;H++){W=v[y];var Ne=v[y+1]>>4,T=v[y+1]&15,ee=v[y+2];if(Ne<=0||T<=0)throw new Error("Invalid sampling factor, expected values above 0");D.componentsOrder.push(W),D.components[W]={h:Ne,v:T,quantizationIdx:ee},y+=3}_(D),R.push(D);break;case 65476:var se=x();for(H=2;H<se;){var ie=v[y++],le=new Uint8Array(16),fe=0;for(q=0;q<16;q++,y++)fe+=le[q]=v[y];p(16+fe);var he=new Uint8Array(fe);for(q=0;q<fe;q++,y++)he[q]=v[y];H+=17+fe,(ie>>4===0?M:U)[ie&15]=u(le,he)}break;case 65501:x(),F=x();break;case 65500:x(),x();break;case 65498:var pe=x(),_e=v[y++],be=[],$;for(H=0;H<_e;H++){$=D.components[v[y++]];var X=v[y++];$.huffmanTableDC=M[X>>4],$.huffmanTableAC=U[X&15],be.push($)}var ae=v[y++],ke=v[y++],ue=v[y++],de=d(v,y,D,be,F,ae,ke,ue>>4,ue&15,this.opts);y+=de;break;case 65535:v[y]!==255&&y--;break;default:if(v[y-3]==255&&v[y-2]>=192&&v[y-2]<=254){y-=3;break}else if(j===224||j==225){if(Q!==-1)throw new Error(`first unknown JPEG marker at offset ${Q.toString(16)}, second unknown JPEG marker ${j.toString(16)} at offset ${(y-1).toString(16)}`);Q=y-1;let oe=x();if(v[y+oe-2]===255){y+=oe-2;break}}throw new Error("unknown JPEG marker "+j.toString(16))}j=x()}if(R.length!=1)throw new Error("only single frame JPEGs supported");for(var H=0;H<R.length;H++){var xe=R[H].components;for(var q in xe)xe[q].quantizationTable=O[xe[q].quantizationIdx],delete xe[q].quantizationIdx}this.width=D.samplesPerLine,this.height=D.scanLines,this.jfif=A,this.adobe=P,this.components=[];for(var H=0;H<D.componentsOrder.length;H++){var $=D.components[D.componentsOrder[H]];this.components.push({lines:h(D,$),scaleX:$.h/D.maxH,scaleY:$.v/D.maxV})}},getData:function(v,E){var y=this.width/v,C=this.height/E,x,k,_,A,P,B,D,F,O,R,U=0,M,j,Q,H,q,I,S,L,Y,re,z,J=v*E*this.components.length;p(J);var V=new Uint8Array(J);switch(this.components.length){case 1:for(x=this.components[0],R=0;R<E;R++)for(P=x.lines[0|R*x.scaleY*C],O=0;O<v;O++)M=P[0|O*x.scaleX*y],V[U++]=M;break;case 2:for(x=this.components[0],k=this.components[1],R=0;R<E;R++)for(P=x.lines[0|R*x.scaleY*C],B=k.lines[0|R*k.scaleY*C],O=0;O<v;O++)M=P[0|O*x.scaleX*y],V[U++]=M,M=B[0|O*k.scaleX*y],V[U++]=M;break;case 3:for(z=!0,this.adobe&&this.adobe.transformCode?z=!0:typeof this.opts.colorTransform<"u"&&(z=!!this.opts.colorTransform),x=this.components[0],k=this.components[1],_=this.components[2],R=0;R<E;R++)for(P=x.lines[0|R*x.scaleY*C],B=k.lines[0|R*k.scaleY*C],D=_.lines[0|R*_.scaleY*C],O=0;O<v;O++)z?(M=P[0|O*x.scaleX*y],j=B[0|O*k.scaleX*y],Q=D[0|O*_.scaleX*y],L=g(M+1.402*(Q-128)),Y=g(M-.3441363*(j-128)-.71413636*(Q-128)),re=g(M+1.772*(j-128))):(L=P[0|O*x.scaleX*y],Y=B[0|O*k.scaleX*y],re=D[0|O*_.scaleX*y]),V[U++]=L,V[U++]=Y,V[U++]=re;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(z=!1,this.adobe&&this.adobe.transformCode?z=!0:typeof this.opts.colorTransform<"u"&&(z=!!this.opts.colorTransform),x=this.components[0],k=this.components[1],_=this.components[2],A=this.components[3],R=0;R<E;R++)for(P=x.lines[0|R*x.scaleY*C],B=k.lines[0|R*k.scaleY*C],D=_.lines[0|R*_.scaleY*C],F=A.lines[0|R*A.scaleY*C],O=0;O<v;O++)z?(M=P[0|O*x.scaleX*y],j=B[0|O*k.scaleX*y],Q=D[0|O*_.scaleX*y],H=F[0|O*A.scaleX*y],q=255-g(M+1.402*(Q-128)),I=255-g(M-.3441363*(j-128)-.71413636*(Q-128)),S=255-g(M+1.772*(j-128))):(q=P[0|O*x.scaleX*y],I=B[0|O*k.scaleX*y],S=D[0|O*_.scaleX*y],H=F[0|O*A.scaleX*y]),V[U++]=255-q,V[U++]=255-I,V[U++]=255-S,V[U++]=255-H;break;default:throw new Error("Unsupported color mode")}return V},copyToImageData:function(v,E){var y=v.width,C=v.height,x=v.data,k=this.getData(y,C),_=0,A=0,P,B,D,F,O,R,U,M,j;switch(this.components.length){case 1:for(B=0;B<C;B++)for(P=0;P<y;P++)D=k[_++],x[A++]=D,x[A++]=D,x[A++]=D,E&&(x[A++]=255);break;case 3:for(B=0;B<C;B++)for(P=0;P<y;P++)U=k[_++],M=k[_++],j=k[_++],x[A++]=U,x[A++]=M,x[A++]=j,E&&(x[A++]=255);break;case 4:for(B=0;B<C;B++)for(P=0;P<y;P++)O=k[_++],R=k[_++],D=k[_++],F=k[_++],U=255-g(O*(1-F/255)+F),M=255-g(R*(1-F/255)+F),j=255-g(D*(1-F/255)+F),x[A++]=U,x[A++]=M,x[A++]=j,E&&(x[A++]=255);break;default:throw new Error("Unsupported color mode")}}};var b=0,m=0;function p(w=0){var v=b+w;if(v>m){var E=Math.ceil((v-m)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${E}MB`)}b=v}return f.resetMaxMemoryUsage=function(w){b=0,m=w},f.getBytesAllocated=function(){return b},f.requestMemoryAllocation=p,f})();typeof An<"u"?An.exports=Os:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=Os);function Os(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new _n;s.opts=n,_n.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var o=n.formatAsRGBA?4:3,a=s.width*s.height*o;try{_n.requestMemoryAllocation(a);var l={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(a):Buffer.alloc(a)};s.comments.length>0&&(l.comments=s.comments)}catch(c){throw c instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+a):c instanceof ReferenceError&&c.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):c}return s.copyToImageData(l,n.formatAsRGBA),l}});var Fs=we((Rf,Ds)=>{var Ul=Ls(),jl=Ps();Ds.exports={encode:Ul,decode:jl}});var Ns=we(Cn=>{"use strict";function Gl(e,t,r,s){var i=0,s=s===void 0?{}:s,o=s.loop===void 0?null:s.loop,a=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function l(m){var p=m.length;if(p<2||p>256||p&p-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return p}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var c=0,f=0;if(a!==null){for(var u=l(a);u>>=1;)++c;if(u=1<<c,--c,s.background!==void 0){if(f=s.background,f>=u)throw new Error("Background index out of range.");if(f===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(a!==null?128:0)|c,e[i++]=f,e[i++]=0,a!==null)for(var d=0,h=a.length;d<h;++d){var g=a[d];e[i++]=g>>16&255,e[i++]=g>>8&255,e[i++]=g&255}if(o!==null){if(o<0||o>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=o&255,e[i++]=o>>8&255,e[i++]=0}var b=!1;this.addFrame=function(m,p,w,v,E,y){if(b===!0&&(--i,b=!1),y=y===void 0?{}:y,m<0||p<0||m>65535||p>65535)throw new Error("x/y invalid.");if(w<=0||v<=0||w>65535||v>65535)throw new Error("Width/Height invalid.");if(E.length<w*v)throw new Error("Not enough pixels for the frame size.");var C=!0,x=y.palette;if(x==null&&(C=!1,x=a),x==null)throw new Error("Must supply either a local or global palette.");for(var k=l(x),_=0;k>>=1;)++_;k=1<<_;var A=y.delay===void 0?0:y.delay,P=y.disposal===void 0?0:y.disposal;if(P<0||P>3)throw new Error("Disposal out of range.");var B=!1,D=0;if(y.transparent!==void 0&&y.transparent!==null&&(B=!0,D=y.transparent,D<0||D>=k))throw new Error("Transparent color index.");if((P!==0||B||A!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=P<<2|(B===!0?1:0),e[i++]=A&255,e[i++]=A>>8&255,e[i++]=D,e[i++]=0),e[i++]=44,e[i++]=m&255,e[i++]=m>>8&255,e[i++]=p&255,e[i++]=p>>8&255,e[i++]=w&255,e[i++]=w>>8&255,e[i++]=v&255,e[i++]=v>>8&255,e[i++]=C===!0?128|_-1:0,C===!0)for(var F=0,O=x.length;F<O;++F){var R=x[F];e[i++]=R>>16&255,e[i++]=R>>8&255,e[i++]=R&255}return i=$l(e,i,_<2?2:_,E),i},this.end=function(){return b===!1&&(e[i++]=59,b=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(m){e=m},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(m){i=m}}function $l(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,o=s-1,a=s+1,l=a+1,c=r+1,f=0,u=0;function d(y){for(;f>=y;)e[t++]=u&255,u>>=8,f-=8,t===i+256&&(e[i]=255,i=t++)}function h(y){u|=y<<f,f+=c,d(8)}var g=n[0]&o,b={};h(s);for(var m=1,p=n.length;m<p;++m){var w=n[m]&o,v=g<<8|w,E=b[v];if(E===void 0){for(u|=g<<f,f+=c;f>=8;)e[t++]=u&255,u>>=8,f-=8,t===i+256&&(e[i]=255,i=t++);l===4096?(h(s),l=a+1,c=r+1,b={}):(l>=1<<c&&++c,b[v]=l++),g=w}else g=E}return h(g),h(a),d(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function zl(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,o=i&7,a=1<<o+1,l=e[t++];e[t++];var c=null,f=null;s&&(c=t,f=a,t+=a*3);var u=!0,d=[],h=0,g=null,b=0,m=null;for(this.width=r,this.height=n;u&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,m=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var w=e[t++];h=e[t++]|e[t++]<<8,g=e[t++],(w&1)===0&&(g=null),b=w>>2&7,t++;break;case 254:for(;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var v=e[t++]|e[t++]<<8,E=e[t++]|e[t++]<<8,y=e[t++]|e[t++]<<8,C=e[t++]|e[t++]<<8,x=e[t++],k=x>>7,_=x>>6&1,A=x&7,P=1<<A+1,B=c,D=f,F=!1;if(k){var F=!0;B=t,D=P,t+=P*3}var O=t;for(t++;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}d.push({x:v,y:E,width:y,height:C,has_local_palette:F,palette_offset:B,palette_size:D,data_offset:O,data_length:t-O,transparent_index:g,interlaced:!!_,delay:h,disposal:b});break;case 59:u=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return d.length},this.loopCount=function(){return m},this.frameInfo=function(R){if(R<0||R>=d.length)throw new Error("Frame index out of range.");return d[R]},this.decodeAndBlitFrameBGRA=function(R,U){var M=this.frameInfo(R),j=M.width*M.height,Q=new Uint8Array(j);Bs(e,M.data_offset,Q,j);var H=M.palette_offset,q=M.transparent_index;q===null&&(q=256);var I=M.width,S=r-I,L=I,Y=(M.y*r+M.x)*4,re=((M.y+M.height)*r+M.x)*4,z=Y,J=S*4;M.interlaced===!0&&(J+=r*4*7);for(var V=8,G=0,N=Q.length;G<N;++G){var te=Q[G];if(L===0&&(z+=J,L=I,z>=re&&(J=S*4+r*4*(V-1),z=Y+(I+S)*(V<<1),V>>=1)),te===q)z+=4;else{var W=e[H+te*3],Z=e[H+te*3+1],Ee=e[H+te*3+2];U[z++]=Ee,U[z++]=Z,U[z++]=W,U[z++]=255}--L}},this.decodeAndBlitFrameRGBA=function(R,U){var M=this.frameInfo(R),j=M.width*M.height,Q=new Uint8Array(j);Bs(e,M.data_offset,Q,j);var H=M.palette_offset,q=M.transparent_index;q===null&&(q=256);var I=M.width,S=r-I,L=I,Y=(M.y*r+M.x)*4,re=((M.y+M.height)*r+M.x)*4,z=Y,J=S*4;M.interlaced===!0&&(J+=r*4*7);for(var V=8,G=0,N=Q.length;G<N;++G){var te=Q[G];if(L===0&&(z+=J,L=I,z>=re&&(J=S*4+r*4*(V-1),z=Y+(I+S)*(V<<1),V>>=1)),te===q)z+=4;else{var W=e[H+te*3],Z=e[H+te*3+1],Ee=e[H+te*3+2];U[z++]=W,U[z++]=Z,U[z++]=Ee,U[z++]=255}--L}}}function Bs(e,t,r,n){for(var i=e[t++],s=1<<i,o=s+1,a=o+1,l=i+1,c=(1<<l)-1,f=0,u=0,d=0,h=e[t++],g=new Int32Array(4096),b=null;;){for(;f<16&&h!==0;)u|=e[t++]<<f,f+=8,h===1?h=e[t++]:--h;if(f<l)break;var m=u&c;if(u>>=l,f-=l,m===s){a=o+1,l=i+1,c=(1<<l)-1,b=null;continue}else if(m===o)break;for(var p=m<a?m:b,w=0,v=p;v>s;)v=g[v]>>8,++w;var E=v,y=d+w+(p!==m?1:0);if(y>n){console.log("Warning, gif stream longer than expected.");return}r[d++]=E,d+=w;var C=d;for(p!==m&&(r[d++]=E),v=p;w--;)v=g[v],r[--C]=v&255,v>>=8;b!==null&&a<4096&&(g[a++]=b<<8|E,a>=c+1&&l<12&&(++l,c=c<<1|1)),b=m}return d!==n&&console.log("Warning, gif stream shorter than expected."),r}try{Cn.GifWriter=Gl,Cn.GifReader=zl}catch{}});import K from"node:fs";import $n from"node:os";import ne from"node:path";import{fileURLToPath as Tc}from"node:url";var lr=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],or=new Map;for(let e of lr){or.set(e.key.toLowerCase(),e.key),or.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)or.set(t.toLowerCase(),e.key)}function ar(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function ze(e){let t=ar(e);if(t!=="auto")return t;let r=ar(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function cr(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return t?or.get(t.toLowerCase())||t.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}function oi(e="en"){return lr.map(t=>e==="zh"?t.zh:t.en)}function Nr(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var Yo=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function ai(e){let t=String(e||"").trim();return Yo.find(r=>r.envName===t)||null}import Rr from"node:fs";import Wo from"node:path";function dt(e){let t=Wo.resolve(String(e||""));try{return typeof Rr.realpathSync.native=="function"?Rr.realpathSync.native(t):Rr.realpathSync(t)}catch{return t}}function Ur(e,t){let r=dt(e),n=dt(t);return process.platform==="win32"?r.toLowerCase()===n.toLowerCase():r===n}function li(e,t="./dist/hook.mjs",r=process.platform){let n=String(e||"node").trim()||"node",i=String(t||"").trim();if(/[\r\n\0]/.test(n)||/[\r\n\0]/.test(i))throw new Error("Shell command must not contain control characters (CR, LF, or NUL)");if(r==="win32"){if(/^[A-Za-z0-9_.:\\/-]+$/.test(n))return i?`${n} ${i}`:n;if(n.includes('"'))throw new Error("Windows Node executable path must not contain double quotes");let o=`"${n.replace(/%/g,'"^%"')}"`,l=/[&<>()@^|%;,=]/.test(n)||!n.includes(" ")||i.includes('"')?`@${o}`:o;return i?`${l} ${i}`:l}let s=/^[A-Za-z0-9_./:@+-]+$/.test(n)?n:`'${n.replace(/'/g,"'\\''")}'`;return i?`${s} ${i}`:s}var jr="1.2.1";import ur from"node:crypto";import ce from"node:fs";import sa from"node:os";import ye from"node:path";import{pathToFileURL as oa}from"node:url";import Ko from"node:crypto";import je from"node:fs";import ci from"node:path";function fi(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function Vo(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Ie(e,t,{maxRetries:r=10,retryBaseMs:n=35}={}){je.mkdirSync(ci.dirname(e),{recursive:!0});let i=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;je.writeFileSync(i,t);let s=Math.max(1,Number(r)||1),o=Math.max(5,Number(n)||35),a=null;for(let l=0;l<s;l++)try{je.renameSync(i,e),a=null;break}catch(c){if(a=c,c&&(c.code==="EPERM"||c.code==="EBUSY"||c.code==="EACCES")){fi(o*(l+1));continue}break}if(a){try{je.unlinkSync(i)}catch{}throw a}}function De(e,t,{timeoutMs:r=8e3,retryMs:n=25}={}){je.mkdirSync(ci.dirname(e),{recursive:!0});let i=`${process.pid}-${Date.now()}-${Ko.randomBytes(4).toString("hex")}`,s=Math.max(5,Number(n)||25),o=null,a=Date.now()+r;for(;o===null;)try{o=je.openSync(e,"wx"),je.writeSync(o,`${process.pid}
${Date.now()}
${i}
`)}catch(l){if(l?.code!=="EEXIST")throw l;try{let c=je.statSync(e),f=Date.now()-c.mtimeMs,u=0;try{u=Number.parseInt(je.readFileSync(e,"utf8").split(/\r?\n/,1)[0],10)}catch{}let d=Number.isInteger(u)&&u>0,h=d&&Vo(u),g=d&&!h&&f>250,b=!d&&f>15e3;if(g||b||!h&&f>12e4){je.unlinkSync(e);continue}}catch{}if(Date.now()>a){let c=new Error("Library lock timed out; please retry");throw c.code="ELOCKTIMEOUT",c}fi(s)}try{return t()}finally{try{je.closeSync(o)}catch{}try{je.readFileSync(e,"utf8").includes(i)&&je.unlinkSync(e)}catch{}}}import $r from"node:fs";import ui from"node:path";var di=1,Jo="usage-state.json",Xo=".usage.lock";var hi=24;var Xc=7200*1e3,Zc=10080*60*1e3,pi=Object.freeze(["boost","normal","dampen","manual_only"]),Zo=Object.freeze(["relaxed","balanced","strict"]),Qc=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),ef=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),tf=Object.freeze({relaxed:10,balanced:8,strict:4});function zr(e){let t=String(e||"").trim().toLowerCase();return pi.includes(t)?t:"normal"}function gi(e){return pi.includes(String(e||"").trim().toLowerCase())}function mi(e){let t=String(e||"").trim().toLowerCase();return Zo.includes(t)?t:"balanced"}function et(){return{schemaVersion:di,globalTau:0,totalExp:0,items:{},sessions:{}}}var Qo=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function He(e,t=1/0){let r=Number(e);return!Number.isFinite(r)||r<=0?0:Math.min(t,r)}function ea(e,t=0){let r=He(t);if(!e||typeof e!="object"||Array.isArray(e))return{fSent:0,fExp:0,fEcho:0,lastTau:r,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let n=Number(e.lastTau),i=Number(e.lastSentTau);return{fSent:He(e.fSent,4.5),fExp:He(e.fExp,3),fEcho:He(e.fEcho,2),lastTau:e.lastTau===void 0?r:Number.isFinite(n)&&n>=0?n:r,lastTs:He(e.lastTs),lastSentTau:Number.isFinite(i)&&i>=0?i:-1,lastSentTs:He(e.lastSentTs),expTotal:He(e.expTotal),userSent:He(e.userSent),aiSentTotal:He(e.aiSentTotal),muteUntilMs:He(e.muteUntilMs)}}function Gr(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=0}function ta(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=-1}function ra(e){if(!e||typeof e!="object"||Array.isArray(e))return et();let t=He(e.globalTau),r=He(e.totalExp),n={};if(e.items&&typeof e.items=="object"&&!Array.isArray(e.items))for(let[s,o]of Object.entries(e.items))o&&typeof o=="object"&&!Array.isArray(o)&&(n[s]=ea(o,t));let i=e.sessions&&typeof e.sessions=="object"&&!Array.isArray(e.sessions)?{...e.sessions}:{};return{schemaVersion:di,globalTau:t,totalExp:r,items:n,sessions:i}}function yi(e){return ui.join(e,Jo)}function na(e){return ui.join(e,Xo)}function Hr(e){let t=yi(e);if(!$r.existsSync(t))return{exists:!1,corrupted:!1,state:et()};try{let r=JSON.parse($r.readFileSync(t,"utf8"));if(!r||typeof r!="object"||Array.isArray(r))return{exists:!0,corrupted:!0,state:et()};if(r.items!==void 0&&(typeof r.items!="object"||r.items===null||Array.isArray(r.items))||r.sessions!==void 0&&(typeof r.sessions!="object"||r.sessions===null||Array.isArray(r.sessions))||!Gr(r.globalTau)||!Gr(r.totalExp))return{exists:!0,corrupted:!0,state:et()};if(r.items)for(let n of Object.values(r.items)){if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,state:et()};for(let i of Qo)if(!Gr(n[i]))return{exists:!0,corrupted:!0,state:et()};if(!ta(n.lastSentTau))return{exists:!0,corrupted:!0,state:et()}}return{exists:!0,corrupted:!1,state:ra(r)}}catch{return{exists:!0,corrupted:!0,state:et()}}}function ia(e,t=hi){if(!e||typeof e!="object")return;let r=Object.keys(e);if(r.length<=t)return;r.sort((i,s)=>(Number(e[i]?.ts)||0)-(Number(e[s]?.ts)||0));let n=r.length-t;for(let i=0;i<n;i++)delete e[r[i]]}function fr(e,t,{timeoutMs:r=400}={}){let n=yi(e);if(!$r.existsSync(n))return{pruned:0,sessionPruned:0,resetCorrupted:!1};let i=t===null,s=i?null:t instanceof Set?t:new Set(t||[]),o=na(e);try{return De(o,()=>{let a=Hr(e);if(a.corrupted)return Ie(n,JSON.stringify(et())),{pruned:0,sessionPruned:0,resetCorrupted:!0};if(i)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let l=a.state,c=0;for(let d of Object.keys(l.items||{}))s.has(d)||(delete l.items[d],c++);let f=!1,u=0;for(let d of Object.values(l.sessions||{}))if(!(!d||typeof d!="object")){for(let h of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(d[h])){let g=d[h].filter(b=>s.has(b));g.length!==d[h].length&&(u+=d[h].length-g.length,d[h]=g,f=!0)}}return(c>0||f)&&(ia(l.sessions,hi),Ie(n,JSON.stringify(l))),{pruned:c,sessionPruned:u,resetCorrupted:!1}},{timeoutMs:r,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var xi=1,pt=8*1024*1024,St=64*1024*1024,Ut=512;var qr=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1,aiCooldownLevel:"balanced"}),aa={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},la=Buffer.from([137,80,78,71,13,10,26,10]);function ht(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function vi(e){return e.endsWith(".tmp")||e.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(e)}function it(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||ye.join(sa.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return ye.resolve(t)}function Je(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(la)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function Kr(e){return aa[e]||"application/octet-stream"}function wt(e){let t=ht(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?t.slice(0,32).trim():t}function Yr(e){return String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}function dr(e){return ur.createHash("sha256").update(e).digest("hex")}function Wr(e,t){let r=wt(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=r.slice(0,Math.max(1,32-i.length))+i;if(!e(s.toLowerCase()))return s}return`stk_${ur.randomBytes(4).toString("hex")}`}var gt=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=it(t),this.indexPath=ye.join(this.dataDir,"library.json"),this.fingerprintsPath=ye.join(this.dataDir,"fingerprints.json"),this.mediaDir=ye.join(this.dataDir,"media"),this.batchesDir=ye.join(this.dataDir,"batches"),this.exportsDir=ye.join(this.dataDir,"exports"),this.lockPath=ye.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){ce.mkdirSync(this.mediaDir,{recursive:!0}),ce.mkdirSync(this.batchesDir,{recursive:!0}),ce.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:xi,updatedAt:new Date().toISOString(),prefs:{...qr},stickers:[]}}getPrefs(){return{...qr,...this.readIndex().prefs||{}}}savePrefs(t={}){return De(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n={...qr,...r.prefs||{},...t};return t.lang!==void 0&&(n.lang=ar(t.lang)),t.autoTagGuided!==void 0&&(n.autoTagGuided=!!t.autoTagGuided),t.aiCooldownLevel!==void 0&&(n.aiCooldownLevel=mi(t.aiCooldownLevel)),r.prefs=n,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,o=new Map,a={},l=0,c=0,f=0,u=0;for(let d of t.stickers)i.set(d.id,d),s.set(d.name,d),d.hash&&!o.has(d.hash)&&o.set(d.hash,d),a[d.category]=(a[d.category]||0)+1,d.animated&&l++,d.annotated&&c++,d.pendingTag&&f++,d.pinned&&u++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:o,stats:{total:t.stickers.length,animated:l,annotated:c,pendingTag:f,pinned:u,categories:a}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=ce.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(ce.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=xi,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);try{Ie(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=ce.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!ce.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(ce.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[o,a]of Object.entries(i))o.startsWith("_")||(s[o]=a);r[n]=s}Ie(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=ye.resolve(this.mediaDir,this._safeMediaFilename(t)),n=ye.relative(this.mediaDir,r);if(!n||n.startsWith("..")||ye.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return oa(this.mediaPathFor(t)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll(){return this._loadCache().doc.stickers}getById(t){return this._loadCache().byId.get(t)||null}getByName(t){return this._loadCache().byName.get(ht(t))||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!ce.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return ce.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(l=>`${l.hash}.${l.ext}`)),s=new Set(t.map(l=>l.hash)),o=n||this.readFingerprints(),a=!1;for(let l of r){let c="";try{c=this._safeMediaFilename(l)}catch{continue}if(!i.has(c)){this._evictMediaLru(c);try{ce.unlinkSync(this.mediaPathFor(l))}catch{}}l.hash&&!s.has(l.hash)&&o[l.hash]&&(delete o[l.hash],a=!0)}if(!n&&a)try{this.writeFingerprints(o)}catch{}return a}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${Kr(t.ext)};base64,${i.toString("base64")}`,o=s.length,a=32*1024*1024;if(o<4*1024*1024){for(;(this._mediaLruBytes+o>a||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=o}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,aiPolicy:zr(t.aiPolicy),useCount:Number(t.useCount||0),token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return Wr(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:De(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let h of r.stickers)n.set(h.name.toLowerCase(),h),i.add(h.id),h.hash&&!s.has(h.hash)&&s.set(h.hash,h);let o=this.readFingerprints(),a=!1,l=[],c=[],f=[],u=new Date().toISOString();for(let h of t)try{let{name:g,category:b="\u65E5\u5E38\u53CD\u5E94",keywords:m="",buffer:p,meta:w={},annotated:v=!1,pendingTag:E=!1,dedupeByHash:y=!0,autoRename:C=!0}=h;if(!Buffer.isBuffer(p)||p.length===0)throw new Error("Image buffer is empty");if(p.length>pt)throw new Error(`Sticker exceeds maximum size of ${Math.round(pt/1024/1024)} MiB`);let x=w.ext||Je(p);if(!x)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let k=h.hash||dr(p);if(y&&s.has(k)){c.push(s.get(k));continue}let _=wt(g||(C?`sticker_${k.slice(0,6)}`:"")),A=n.get(_.toLowerCase());if(A){if(!C){if(A.hash===k){c.push(A);continue}throw new Error(`Sticker name "${_}" already exists`)}_=Wr(F=>n.has(F),_)}let P=ye.join(this.mediaDir,`${k}.${x}`);ce.existsSync(P)||Ie(P,p);let B=`stk_${k.slice(0,12)}`;i.has(B)&&(B=`stk_${k.slice(0,8)}_${ur.randomBytes(2).toString("hex")}`);let D={id:B,name:_,category:cr(b||"\u65E5\u5E38\u53CD\u5E94"),keywords:Yr(m),hash:k,dhash:w.dhash||null,ext:x,animated:!!(w.animated??x==="gif"),width:Number(w.width||0),height:Number(w.height||0),bytes:p.length,annotated:!!v,pendingTag:!!E,pinned:!1,useCount:0,createdAt:u,updatedAt:u};r.stickers.push(D),n.set(_.toLowerCase(),D),i.add(B),s.set(k,D),l.push(D),w.fingerprint&&(o[k]=w.fingerprint,a=!0)}catch(g){f.push(g.message)}let d=[];if(l.length>0){let h=new Set(l.map(b=>b.id)),g=[];for(let b of r.stickers)b.isStarter&&!b.pinned&&!b.annotated&&!h.has(b.id)?d.push(b):g.push(b);d.length>0&&(r.stickers=g),this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,d,o)&&(a=!0)}return a&&this.writeFingerprints(o),{added:l,duplicates:c,errors:f,removedStarter:d.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,annotated:s,pendingTag:o,aiPolicy:a}={}){return De(this.lockPath,()=>{let l=this.readIndex({fresh:!0}),c=ht(t),f=this._findByKey(l.stickers,c);if(!f)throw new Error(`Sticker not found: "${c}"`);let u=f.name;if(a!==void 0&&!gi(a))throw new Error(`Invalid aiPolicy: "${a}"`);let d=f.name;if(r!==void 0&&String(r).trim()&&(d=wt(r),d.toLowerCase()!==f.name.toLowerCase()&&l.stickers.some(m=>m.id!==f.id&&m.name.toLowerCase()===d.toLowerCase())))throw new Error(`Sticker name "${d}" already exists`);let h=r!==void 0||n!==void 0||i!==void 0,g=i!==void 0?Yr(i):f.keywords;if(f.name=d,f.category=n!==void 0?cr(n):f.category,f.keywords=g,a!==void 0){let m=zr(a);m==="normal"?delete f.aiPolicy:f.aiPolicy=m}let b=s!==void 0?!!s:h?!0:void 0;return b!==void 0&&(f.annotated=b),o!==void 0?f.pendingTag=!!o:h&&(g.length>0||b===!0)&&(f.pendingTag=!1),f.updatedAt=new Date().toISOString(),this._writeIndex(l),{oldName:u,sticker:f}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[]}:De(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=0,a=[];for(let l of t){let c=ht(l?.id||l?.name),f=this._findByKey(s.stickers,c);if(!f){a.push(`Sticker not found: ${c}`);continue}if(!(n&&(!f.pendingTag||f.annotated||i&&Object.prototype.hasOwnProperty.call(i,f.id)&&(f.updatedAt||"")!==i[f.id])))try{let u=l.name&&String(l.name).trim()?wt(l.name):"",d=l.keywords!==void 0?Yr(l.keywords):void 0;if(n&&(!u||!d)){a.push(`${c}: missing required name or keywords`);continue}u&&(f.name=this._allocateUniqueName(s.stickers,u,f.id)),l.category&&String(l.category).trim()&&(f.category=cr(l.category)),d!==void 0&&(f.keywords=d),f.pendingTag=!1,r&&(f.annotated=!0),f.updatedAt=new Date().toISOString(),o++}catch(u){a.push(`${c}: ${u.message}`)}}return o>0&&this._writeIndex(s),{updated:o,errors:a}})}togglePin(t){return De(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=ht(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=new Date().toISOString(),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=ht(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return De(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{De(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,o]of t){let a=r.stickers.find(l=>l.id===s);a&&(a.useCount=(a.useCount||0)+o,a.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t){return De(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=ht(t),i=this._findByKey(r.stickers,n),s=i?r.stickers.indexOf(i):-1;if(s===-1)throw new Error(`Sticker not found: "${n}"`);let[o]=r.stickers.splice(s,1);return this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,[o]),fr(this.dataDir,new Set(r.stickers.map(a=>a.id))),o})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:De(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=[],a=[];for(let l of s.stickers)n||i.has(l.id)?o.push(l):a.push(l);return o.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=a,this._writeIndex(s),this._cleanupOrphanMedia(a,o),fr(this.dataDir,new Set(a.map(l=>l.id))),{deletedCount:o.length,deletedIds:o.map(l=>l.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1}={}){let r=process.platform==="win32"||process.platform==="darwin",n=o=>r?String(o||"").toLowerCase():String(o||""),i=()=>{let o=ce.existsSync(this.indexPath),a=ce.existsSync(this.mediaDir),l=ce.existsSync(this.fingerprintsPath),c=ce.existsSync(this.batchesDir),f=Hr(this.dataDir),u=f.exists;if(!o&&!a&&!l&&!c&&!u)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let d=[],h=new Map;if(a)for(let I of ce.readdirSync(this.mediaDir)){if(vi(I))continue;let S=ye.join(this.mediaDir,I);try{if(ce.statSync(S).isFile()){d.push(I);let L=I.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(L){let Y=L[1].toLowerCase();h.has(Y)||h.set(Y,[]),h.get(Y).push(I)}}}catch{}}let g=!1,b=null;if(o)try{b=this.readIndex({fresh:!0})}catch{g=!0}let m=!o&&d.length>0,p=b&&Array.isArray(b.stickers)?b.stickers:[],w=[],v=[],E=[],y=[],C=[],x=[],k=new Set,_=new Set;if(!g&&!m)for(let I of p){let S="",L=!1;try{S=this._safeMediaFilename(I),L=ce.existsSync(ye.join(this.mediaDir,S))}catch{L=!1}let Y=null,re=null;if(!L&&typeof I?.hash=="string"&&/^[a-f0-9]{64}$/i.test(I.hash)){let N=h.get(I.hash.toLowerCase())||[];for(let te of N)try{let W=Je(ce.readFileSync(ye.join(this.mediaDir,te))),Z=ye.extname(te).slice(1).toLowerCase();if(W&&W===Z){Y=Z,re=te,L=!0,v.push({id:I.id||"",name:I.name||"",hash:I.hash,oldExt:I.ext||"",actualExt:Z});break}}catch{}}if(!L){w.push({id:I.id||"",name:I.name||"",hash:I.hash||"",ext:I.ext||""});continue}x.push(Y?{...I,hash:I.hash.toLowerCase(),ext:Y,_repairedExt:!0,_actualFile:re,_origRecord:I}:I);let z=String(I.id||"").trim();!z||k.has(z)?y.push({id:z,name:I.name||""}):k.add(z);let J=String(I.name||""),V="",G=!1;try{V=wt(J),G=!!J&&V===J}catch{V="",G=!1}if(G||C.push({id:z,name:J}),V){let N=V.toLowerCase();_.has(N)?E.push({id:z,name:J}):_.add(N)}}let A=new Set,P=new Set;for(let I of x){try{A.add(n(this._safeMediaFilename(I)))}catch{}I._actualFile&&A.add(n(I._actualFile)),I.hash&&P.add(String(I.hash).toLowerCase())}let B=g||m?[]:d.filter(I=>!A.has(n(I))),D=!1,F={};if(l)try{let I=JSON.parse(ce.readFileSync(this.fingerprintsPath,"utf8"));I&&typeof I=="object"&&!Array.isArray(I)?F=I:D=!0}catch{D=!0}let O=g||m||D?[]:Object.keys(F).filter(I=>!P.has(I)),R=g||m||D?[]:Object.entries(F).filter(([I,S])=>P.has(I)&&S&&typeof S=="object"&&Object.keys(S).some(L=>L.startsWith("_"))).map(([I])=>I),U=[];if(c)for(let I of ce.readdirSync(this.batchesDir)){let S=ye.join(this.batchesDir,I);try{ce.statSync(S).isFile()&&(/^(?:tag_batch_|sheet_).*\.(png|jpg|webp)$/i.test(I)||I.endsWith(".tmp"))&&U.push(I)}catch{}}let M=u&&f.corrupted,j=new Set(x.map(I=>I.id)),Q=g||m||!u||M?[]:Object.keys(f.state.items||{}).filter(I=>!j.has(I)),H={corruptedIndex:g,missingIndexWithMedia:m,corruptedFingerprints:D,corruptedUsageState:M,missingMedia:w,extMismatches:v,orphanMedia:B,staleFingerprints:O,bloatedFingerprints:R,staleUsageItems:Q,duplicateNames:E,duplicateIds:y,invalidNames:C,staleBatches:U},q=(g?1:0)+(m?1:0)+(D?1:0)+(M?1:0)+w.length+v.length+B.length+O.length+R.length+Q.length+E.length+y.length+C.length+U.length;return{empty:!1,doc:b,hasIndex:o,corruptedIndex:g,missingIndexWithMedia:m,corruptedFingerprints:D,corruptedUsageState:M,stickers:p,keptStickers:x,fps:F,issues:H,issueCount:q}},s=()=>{let o=i(),a={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(o.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:o.issues,repairedCounts:a,backupPath:null};let l=null,c=null,f=!1;if(t&&o.issueCount>0){let{doc:d,hasIndex:h,corruptedIndex:g,missingIndexWithMedia:b,corruptedFingerprints:m,keptStickers:p,fps:w,issues:v}=o;if(!g&&!b){if((v.missingMedia.length>0||v.extMismatches.length>0||v.duplicateIds.length>0||v.invalidNames.length>0||v.duplicateNames.length>0)&&d){if(h){let k=new Date().toISOString().replace(/[:.]/g,"-");l=ye.join(this.dataDir,`library.json.bak.${k}`),Ie(l,ce.readFileSync(this.indexPath))}let y=new Set,C=new Set,x=[];for(let k of p){let _={...k},A=_._actualFile||null,P=_._origRecord||null,B=!!_._repairedExt;if(delete _._repairedExt,delete _._actualFile,delete _._origRecord,A){let R=`${_.hash}.${_.ext}`;if(A!==R){let U=ye.join(this.mediaDir,A),M=ye.join(this.mediaDir,R);if(!ce.existsSync(M))try{ce.renameSync(U,M),this._evictMediaLru(A)}catch{let j=P?{...P}:{..._};j.id&&y.add(String(j.id).trim()),j.name&&C.add(String(j.name).toLowerCase()),x.push(j);continue}}}let D=String(_.id||"").trim();(!D||y.has(D))&&(_.id=`stk_${ur.randomBytes(6).toString("hex")}`,B=!0),y.add(_.id);let F="";try{F=wt(_.name||"")}catch{F=`sticker_${_.id.slice(-6)}`}let O=Wr(R=>C.has(R),F);C.add(O.toLowerCase()),O!==_.name&&(_.name=O,B=!0),B&&(_.updatedAt=new Date().toISOString(),a.fixedMetadata++),x.push(_)}a.removedBrokenEntries=v.missingMedia.length,d.stickers=x,this._writeIndex(d),f=!0}if(v.orphanMedia.length>0){let y=new Date().toISOString().replace(/[:.]/g,"-");c=ye.join(this.dataDir,`orphan_media.bak.${y}`),ce.mkdirSync(c,{recursive:!0});for(let C of v.orphanMedia){let x=ye.join(this.mediaDir,C),k=ye.join(c,C);try{try{ce.renameSync(x,k)}catch{ce.copyFileSync(x,k),ce.unlinkSync(x)}this._evictMediaLru(C),a.removedOrphanMedia++,f=!0}catch{}}}if(m){let y=new Date().toISOString().replace(/[:.]/g,"-");try{Ie(ye.join(this.dataDir,`fingerprints.json.bak.${y}`),ce.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),a.resetCorruptedFingerprints=1,f=!0}else if(v.staleFingerprints.length>0||v.bloatedFingerprints.length>0){for(let y of v.staleFingerprints)delete w[y];this.writeFingerprints(w),a.prunedFingerprints=v.staleFingerprints.length,a.compactedFingerprints=v.bloatedFingerprints.length,f=!0}}if(v.corruptedUsageState||!g&&!b&&v.staleUsageItems.length>0){let E=g||b?null:new Set((d?d.stickers:p).map(C=>C.id)),y=fr(this.dataDir,E);y.resetCorrupted&&(a.resetCorruptedUsageState=1,f=!0),y.pruned>0&&(a.prunedUsageItems=y.pruned,f=!0)}for(let E of v.staleBatches)try{ce.unlinkSync(ye.join(this.batchesDir,E)),a.cleanedBatches++,f=!0}catch{}}let u=t&&f?i():o;return{healthy:u.issueCount===0,hadIssues:o.issueCount>0,repaired:f,dataDir:this.dataDir,totalStickers:u.stickers.length,issueCount:u.issueCount,issues:u.issues,repairedCounts:a,backupPath:l,orphanBackupDir:c}};return t?(this._ensureDirs(),De(this.lockPath,s)):s()}_hasExistingMediaFiles(){if(!ce.existsSync(this.mediaDir))return!1;try{for(let t of ce.readdirSync(this.mediaDir))if(!vi(t))try{if(ce.statSync(ye.join(this.mediaDir,t)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(t,{lang:r}={}){if(!t||ce.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let n=ze(r),i=ye.join(t,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),s=ye.join(t,"assets","starter","welcome_sticker.png"),o=ce.existsSync(i)?i:s;return ce.existsSync(o)?De(this.lockPath,()=>{if(ce.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let a=ce.readFileSync(o),l=Je(a);if(!l)return!1;let c=dr(a),f=ye.join(this.mediaDir,`${c}.${l}`);ce.existsSync(f)||Ie(f,a);let u=new Date().toISOString(),d=this._emptyIndex();return d.seededStarter=!0,d.stickers.push({id:`stk_${c.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:c,dhash:null,ext:l,animated:!1,width:256,height:256,bytes:a.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:u,updatedAt:u}),this._writeIndex(d),!0}):!1}};import Xl from"node:crypto";import qt from"node:fs";import Qe from"node:path";import{createRequire as ca}from"module";var fa=ca("/"),Et,ua,da;try{Et=fa("worker_threads"),ua=Et.Worker,da=Et.isMarkedAsUntransferable}catch{}var ve=Uint8Array,Ge=Uint16Array,on=Int32Array,gr=new ve([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),mr=new ve([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Qr=new ve([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),_i=function(e,t){for(var r=new Ge(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new on(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},Et=_i(gr,2),Ai=Et.b,en=Et.r;Ai[28]=258,en[258]=28;var Ci=_i(mr,0),ha=Ci.b,bi=Ci.r,tn=new Ge(32768);for(me=0;me<32768;++me)tt=(me&43690)>>1|(me&21845)<<1,tt=(tt&52428)>>2|(tt&13107)<<2,tt=(tt&61680)>>4|(tt&3855)<<4,tn[me]=((tt&65280)>>8|(tt&255)<<8)>>1;var tt,me,Xe=(function(e,t,r){for(var n=e.length,i=0,s=new Ge(t);i<n;++i)e[i]&&++s[e[i]-1];var o=new Ge(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(r){a=new Ge(1<<t);var l=15-t;for(i=0;i<n;++i)if(e[i])for(var c=i<<4|e[i],f=t-e[i],u=o[e[i]-1]++<<f,d=u|(1<<f)-1;u<=d;++u)a[tn[u]>>l]=c}else for(a=new Ge(n),i=0;i<n;++i)e[i]&&(a[i]=tn[o[e[i]-1]++]>>15-e[i]);return a}),ot=new ve(288);for(me=0;me<144;++me)ot[me]=8;var me;for(me=144;me<256;++me)ot[me]=9;var me;for(me=256;me<280;++me)ot[me]=7;var me;for(me=280;me<288;++me)ot[me]=8;var me,zt=new ve(32);for(me=0;me<32;++me)zt[me]=5;var me,pa=Xe(ot,9,0),ga=Xe(ot,9,1),ma=Xe(zt,5,0),ya=Xe(zt,5,1),Vr=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},Ye=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},Jr=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},an=function(e){return(e+7)/8|0},_t=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new ve(e.subarray(t,r))};var xa=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ae=function(e,t,r){var n=new Error(t||xa[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ae),!r)throw n;return n},va=function(e,t,r,n){var i=e.length,s=n?n.length:0,o=i*8,a=!r,l=t.i,c=a||l!=2,f=t.f||0,u=t.p||0,d=t.b||0,h=t.l,g=t.d,b=t.m,m=t.n;if(!i||f&&!h)return a?new ve(0):r.subarray(0,t.b||0);a&&(r=new ve(i*3));var p=function(G){var N=r.length;if(G>N){var te=new ve(Math.max(N*2,G));te.set(r),r=te}};do{if(!h){f=Ye(e,u,1);var w=Ye(e,u+1,3);if(u+=3,w)if(w==1)h=ga,g=ya,b=9,m=5;else if(w==2){var C=Ye(e,u,31)+257,x=Ye(e,u+10,15)+4,k=C+Ye(e,u+5,31)+1;u+=14;for(var _=new ve(k),A=new ve(19),P=0;P<x;++P)A[Qr[P]]=Ye(e,u+P*3,7);u+=x*3;for(var B=Vr(A),D=(1<<B)-1,F=Xe(A,B,1),P=0;P<k;){var O=F[Ye(e,u,D)];u+=O&15;var v=O>>4;if(v<16)_[P++]=v;else{var R=0,U=0;for(v==16?(U=3+Ye(e,u,3),u+=2,R=_[P-1]):v==17?(U=3+Ye(e,u,7),u+=3):v==18&&(U=11+Ye(e,u,127),u+=7);U--;)_[P++]=R}}var M=_.subarray(0,C),j=_.subarray(C);b=Vr(M),m=Vr(j),h=Xe(M,b,1),g=Xe(j,m,1)}else Ae(1);else{var v=an(u)+4,E=e[v-4]|e[v-3]<<8,y=v+E;if(y>i){l&&Ae(0);break}c&&p(d+E),r.set(e.subarray(v,Math.min(y,v+r.length-d)),d),t.b=d+=E,t.p=u=y*8,t.f=f;continue}if(u>o){l&&Ae(0);break}}c&&p(d+131072);for(var Q=(1<<b)-1,H=(1<<m)-1,q=u;;q=u){var R=h[Jr(e,u)&Q],I=R>>4;if(u+=R&15,u>o){l&&Ae(0);break}if(R||Ae(2),I<256)r[d++]=I;else if(I==256){q=u,h=null;break}else{var S=I-254;if(I>264){var P=I-257,L=gr[P];S=Ye(e,u,(1<<L)-1)+Ai[P],u+=L}var Y=g[Jr(e,u)&H],re=Y>>4;Y||Ae(3),u+=Y&15;var j=ha[re];if(re>3){var L=mr[re];j+=Jr(e,u)&(1<<L)-1,u+=L}if(u>o){l&&Ae(0);break}c&&p(d+131072);var z=d+S;if(d<j){var J=s-j,V=Math.min(j,z);for(J+d<0&&Ae(3);d<V;++d)r[d]=n[J+d]}for(;d<z;++d)r[d]=r[d-j]}}t.l=h,t.p=q,t.b=d,t.f=f,h&&(f=1,t.m=b,t.d=g,t.n=m)}while(!f&&(c||d<r.length));return d!=r.length&&a?_t(r,0,d):r.subarray(0,d)},rt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},jt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},Xr=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var o=i&&r[0].s,a=new ve(o+1);return a[o]=1,{t:a,l:1}}r.sort(function(C,x){return C.f-x.f}),r.push({s:-1,f:25001});var l=r[0],c=r[1],f=0,u=1,d=2;for(r[0]={s:-1,f:l.f+c.f,l,r:c};u!=i-1;)l=r[r[f].f<r[d].f?f++:d++],c=r[f!=u&&r[f].f<r[d].f?f++:d++],r[u++]={s:-1,f:l.f+c.f,l,r:c};for(var h=s[0].s,n=1;n<i;++n)s[n].s>h&&(h=s[n].s);var g=new Ge(h+1),b=rn(r[u-1],g,0);if(b>t){var n=0,m=0,p=b-t,w=1<<p;for(s.sort(function(x,k){return g[k.s]-g[x.s]||x.f-k.f});n<i;++n){var v=s[n].s;if(g[v]>t)m+=w-(1<<b-g[v]),g[v]=t;else break}for(m>>=p;m>0;){var E=s[n].s;g[E]<t?m-=1<<t-g[E]++-1:++n}for(;n>=0&&m;--n){var y=s[n].s;g[y]==t&&(--g[y],++m)}b=t}return{t:new ve(g),l:b}},rn=function(e,t,r){return e.s==-1?Math.max(rn(e.l,t,r+1),rn(e.r,t,r+1)):t[e.s]=r},wi=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new Ge(++t),n=0,i=e[0],s=1,o=function(l){r[n++]=l},a=1;a<=t;++a)if(e[a]==i&&a!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=e[a]}return{c:r.subarray(0,n),n:t}},Gt=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},Ti=function(e,t,r){var n=r.length,i=an(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},Si=function(e,t,r,n,i,s,o,a,l,c,f){rt(t,f++,r),++i[256];for(var u=Xr(i,15),d=u.t,h=u.l,g=Xr(s,15),b=g.t,m=g.l,p=wi(d),w=p.c,v=p.n,E=wi(b),y=E.c,C=E.n,x=new Ge(19),k=0;k<w.length;++k)++x[w[k]&31];for(var k=0;k<y.length;++k)++x[y[k]&31];for(var _=Xr(x,7),A=_.t,P=_.l,B=19;B>4&&!A[Qr[B-1]];--B);var D=c+5<<3,F=Gt(i,ot)+Gt(s,zt)+o,O=Gt(i,d)+Gt(s,b)+o+14+3*B+Gt(x,A)+2*x[16]+3*x[17]+7*x[18];if(l>=0&&D<=F&&D<=O)return Ti(t,f,e.subarray(l,l+c));var R,U,M,j;if(rt(t,f,1+(O<F)),f+=2,O<F){R=Xe(d,h,0),U=d,M=Xe(b,m,0),j=b;var Q=Xe(A,P,0);rt(t,f,v-257),rt(t,f+5,C-1),rt(t,f+10,B-4),f+=14;for(var k=0;k<B;++k)rt(t,f+3*k,A[Qr[k]]);f+=3*B;for(var H=[w,y],q=0;q<2;++q)for(var I=H[q],k=0;k<I.length;++k){var S=I[k]&31;rt(t,f,Q[S]),f+=A[S],S>15&&(rt(t,f,I[k]>>5&127),f+=I[k]>>12)}}else R=pa,U=ot,M=ma,j=zt;for(var k=0;k<a;++k){var L=n[k];if(L>255){var S=L>>18&31;jt(t,f,R[S+257]),f+=U[S+257],S>7&&(rt(t,f,L>>23&31),f+=gr[S]);var Y=L&31;jt(t,f,M[Y]),f+=j[Y],Y>3&&(jt(t,f,L>>5&8191),f+=mr[Y])}else jt(t,f,R[L]),f+=U[L]}return jt(t,f,R[256]),f+U[256]},ba=new on([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),$t=new ve(0),wa=function(e,t,r,n,i,s){var o=s.z==null?e.length:s.z,a=new ve(n+o+5*(1+Math.ceil(o/7e3))+i),l=a.subarray(n,a.length-i),c=s.l,f=(s.r||0)&7,u=s.w||0;if(t){f&&(l[0]=s.r>>3);for(var d=ba[t-1],h=d>>13,g=d&8191,b=(1<<r)-1,m=s.p||new Ge(32768),p=s.h||new Ge(b+1),w=Math.ceil(r/3),v=2*w,E=function(Z){return(e[Z]^e[Z+1]<<w^e[Z+2]<<v)&b},y=new on(25e3),C=new Ge(288),x=new Ge(32),k=0,_=0,A=s.i||0,P=0,B=u;A+2<o;++A){var D=E(A),F=A&32767,O=p[D];if(m[F]=O,p[D]=F,u<=A){var R=o-A;if((k>7e3||P>24576)&&(R>423||!c)){f=Si(e,l,0,y,C,x,_,P,B,A-B,f),P=k=_=0,B=A;for(var U=0;U<286;++U)C[U]=0;for(var U=0;U<30;++U)x[U]=0}var M=2,j=0,Q=g,H=F-O&32767;if(R>2&&D==E(A-H))for(var q=Math.min(h,R)-1,I=Math.min(32767,A),S=Math.min(258,R);H<=I&&--Q&&F!=O;){if(e[A+M]==e[A+M-H]){for(var L=0;L<S&&e[A+L]==e[A+L-H];++L);if(L>M){if(M=L,j=H,L>q)break;for(var Y=Math.min(H,L-2),re=0,U=0;U<Y;++U){var z=A-H+U&32767,J=m[z],V=z-J&32767;V>re&&(re=V,O=z)}}}F=O,O=m[F],H+=F-O&32767}if(j){y[P++]=268435456|en[M]<<18|bi[j];var G=en[M]&31,N=bi[j]&31;_+=gr[G]+mr[N],++C[257+G],++x[N],u=A+M,++k}else y[P++]=e[A],++C[e[A]]}}for(A=Math.max(A,u);A<o;++A)y[P++]=e[A],++C[e[A]];f=Si(e,l,c,y,C,x,_,P,B,A-B,f),c||(s.r=f&7|l[f/8|0]<<3,f-=7,s.h=p,s.p=m,s.i=A)}else{for(var te=Math.max(o,u+c),A=u;A<te;A+=65535){var W=A+65535;W>=o&&(l[f/8|0]=c,W=o),f=Ti(l,f+1,e.subarray(A,W))}s.i=o}return _t(a,0,n+an(f)+i)},Sa=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),ka=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=Sa[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Ea=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new ve(s.length+e.length);o.set(s),o.set(e,s.length),e=o,i.w=s.length}return wa(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},ln=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var kt=function(e,t){return e[t]|e[t+1]<<8},mt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Zr=function(e,t){return mt(e,t)+mt(e,t+4)*4294967296},Ce=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},st=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function _a(e,t){return Ea(e,t||{},0,0)}var Aa=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new ve(32768),this.p=new ve(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Ae(5),this.d&&Ae(4),!this.p.length)this.p=t;else if(t.length){var r=new ve(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=va(this.p,this.s,this.o);if(this.ondata(_t(n,r,this.s.b),this.d),this.o=new ve(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new ve(524288)),this.o.set(i),this.s.b=32768}this.p=_t(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var Ii=function(e,t,r,n){for(var i in e){var s=e[i],o=t+i,a=n;Array.isArray(s)&&(a=ln(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[o]=[s,a]:(r[o+="/"]=[new ve(0),a],Ii(s,o,r,n))}},ki=typeof TextEncoder<"u"&&new TextEncoder,nn=typeof TextDecoder<"u"&&new TextDecoder,Ca=0;try{nn.decode($t,{stream:!0}),Ca=1}catch{}var Ta=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:_t(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function hr(e,t){if(t){for(var r=new ve(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(ki)return ki.encode(e);for(var i=e.length,s=new ve(e.length+(e.length>>1)),o=0,a=function(f){s[o++]=f},n=0;n<i;++n){if(o+5>s.length){var l=new ve(o+8+(i-n<<1));l.set(s),s=l}var c=e.charCodeAt(n);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++n)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return _t(s,0,o)}function pr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(nn)return nn.decode(e);var i=Ta(e),s=i.s,r=i.r;return r.length&&Ae(8),s}}var Ia=function(e,t,r){return t?pr(e):r?r(e):pr(e,!0)},Ma=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var La=function(e,t,r,n,i,s){var o=n==4294967295,a=i==4294967295,l=s==4294967295,c=t+r,f=o+a+l;if(f){for(;t+4<c;t+=4+kt(e,t+2))if(kt(e,t)==1)return[o?Zr(e,t+4+8*a):n,a?Zr(e,t+4):i,l?Zr(e,t+4+8*(a+o)):s,1]}return[n,i,s,0]},Mi=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Ae(9),t},sn=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},Ei=function(e,t,r,n,i,s,o,a){var l=n.length,c=a&&a.length,f=r.extra,u=r.size;f&&f[1]&&Ae(9),Ce(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var d=new Date(r.mtime==null?Date.now():r.mtime),h=d.getFullYear()-1980;if((h<0||h>119)&&Ae(10),Ce(e,t,h<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,s>=0){var g=sn(u,s,o);if(g){var b=new ve(g-4);f=ln(f||{},{1:b}),st(b,0,u),st(b,8,s),o>=0&&(st(b,16,o),o=4294967295),u=s=4294967295}Ce(e,t,r.crc),Ce(e,t+4,s),Ce(e,t+8,u)}Ce(e,t+12,l),Ce(e,t+14,Mi(f)),t+=16,o>=0&&(Ce(e,t,c),Ce(e,t+6,r.attrs),Ce(e,t+10,o),t+=14),e.set(n,t),t+=l;for(var m in f){var p=f[m],w=p.length;Ce(e,t,+m),Ce(e,t+2,w),e.set(p,t+4),t+=4+w}return c&&(e.set(a,t),t+=c),t},Oa=function(e,t){return e>65535||t>4294967295?98:22},Pa=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Ce(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,st(e,t+24,n),st(e,t+32,n),st(e,t+40,i),st(e,t+48,s),Ce(e,t+56,117853008),st(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Ce(e,t,101010256),Ce(e,t+8,n),Ce(e,t+10,n),Ce(e,t+12,i),Ce(e,t+16,s)};function Li(e,t){t||(t={});var r=Object.create(null),n=[];Ii(e,"",r,t);var i=0,s=0;for(var o in r){var a=r[o],l=a[0],c=a[1],f=c.level==0?0:8,u=hr(o),d=u.length,h=c.comment,g=h&&hr(h),b=g?g.length:0,m=Mi(c.extra);d>65535&&Ae(11),b>65535&&Ae(15);var p=f?_a(l,c):l,w=p.length,v=ka();v.p(l),n.push(ln(c,{size:l.length,crc:v.d(),c:p,f:u,m:g,u:d!=o.length||g&&h.length!=b,o:i,compression:f}));var E=30+d+m+sn(l.length,w,-1)+w;s+=E+46+d+m+sn(l.length,w,i)+b,i+=E}for(var y=new ve(s+Oa(n.length,i)),C=i,x=s-i,k=0;k<n.length;++k){var u=n[k];y.set(u.c,Ei(y,u.o,u,u.f,u.u,u.c.length,-1)),i=Ei(y,i,u,u.f,u.u,u.c.length,u.o,u.m)}return Pa(y,i,0,n.length,x,C),y}var cn=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var Oi=(function(){function e(){var t=this;this.i=new Aa(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var Pi=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:cn},this.c=0,this.p=$t}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Ae(5),this.p||Ae(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var o=0,a=0,l=void 0,c=void 0;this.p.length?t.length?(c=new ve(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var f=c.length,u=this.c,d=u&&this.d,h=function(){var p=mt(c,a);if(p==67324752){o=1,l=a,g.d=null,g.c=0;var w=kt(c,a+6),v=kt(c,a+8),E=w&2048,y=w&8,C=kt(c,a+26),x=kt(c,a+28);if(f>a+30+C+x){var k=[];g.k[1]=g.k[0],g.k[0]=k,o=2;var _=Ma(mt(c,a+10)),A=mt(c,a+18),P=mt(c,a+22),B=Ia(c.subarray(a+30,a+=30+C),E,g.filenameDecoder),D=La(c,a,x,A,P,0),F=D[0],O=D[1],R=D[3];y&&(F=-1-R),a+=x,g.c=F;var U,M={name:B,compression:v,mtime:_,start:function(){if(M.ondata||Ae(5),!F)M.ondata(null,$t,!0);else{var j=n.o[v];j||M.ondata(Ae(14,"unknown compression type "+v,1),null,null),U=F<0?new j(B):new j(B,F,O),U.ondata=function(I,S,L){M.ondata(I,S,L)};for(var Q=0,H=k;Q<H.length;Q++){var q=H[Q];U.push(q,!1)}n.k[0]==k&&n.c?n.d=U:U.push($t,!0)}},terminate:function(){U&&U.terminate&&U.terminate()}};F>=0&&(M.size=F,M.originalSize=O),g.onfile(M)}return"break"}else if(u){if(p==134695760)return l=a+=12+(u==-2&&8),o=3,g.c=0,"break";if(p==33639248)return l=a,o=3,g.c=0,"break"}},g=this;a<f-4;++a){var b=h();if(b==="break")break}if(this.p=$t,u<0){var m=o?c.subarray(0,l-12-(u==-2&&8)-(mt(c,l-16)==134695760&&4)):c.subarray(0,a);d?d.push(m,!!o):this.k[+(o==2)].push(m)}if(t=c.subarray(a),o<2){this.p=t;break}}r&&(this.c&&Ae(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var kr=Br(Ts(),1),$s=Br(Fs(),1),zs=Br(Ns(),1);function xr(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function vr(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let o=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(o))return null;n[s]=o>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),o=parseInt(s.slice(0,2),16),a=parseInt(s.slice(2,4),16),l=parseInt(s.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(a)&&!Number.isNaN(l)&&(i=[o,a,l])}return{words:n,rgb:i}}function In(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return xr(r[0]^n[0])+xr(r[1]^n[1])+xr(r[2]^n[2])+xr(r[3]^n[3])}function Mn(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,o=new Uint8Array(t*r*3);for(let a=0;a<r;a++){let l=Math.floor(a*i/r),c=Math.max(l+1,Math.floor((a+1)*i/r)),f=Math.max(1,Math.floor((c-l)/8));for(let u=0;u<t;u++){let d=Math.floor(u*n/t),h=Math.max(d+1,Math.floor((u+1)*n/t)),g=Math.max(1,Math.floor((h-d)/8)),b=0,m=0,p=0,w=0;for(let y=l;y<c;y+=f){let C=y*n;for(let x=d;x<h;x+=g){let k=C+x<<2,_=s[k+3];if(_===255)b+=s[k],m+=s[k+1],p+=s[k+2];else if(_===0)b+=255,m+=255,p+=255;else{let A=_/255,P=255*(1-A);b+=s[k]*A+P,m+=s[k+1]*A+P,p+=s[k+2]*A+P}w++}}let v=(a*t+u)*3,E=w>0?1/w:1;o[v]=Math.round(b*E),o[v+1]=Math.round(m*E),o[v+2]=Math.round(p*E)}}return o}function Ln(e){return Mn(e,16,16)}function Us(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function Tn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function wr(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),o=new Uint16Array(16);for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++){i.fill(0),s.fill(0),o.fill(0);let c=0,f=0,u=0,d=0,h=0,g=0,b=0,m=0,p=0,w=0,v=Math.max(0,-a),E=Math.min(16,16-a),y=Math.max(0,-l),C=Math.min(16,16-l);for(let F=v;F<E;F++){let O=F+a,R=F>>2;for(let U=y;U<C;U++){let M=U+l,j=(F*16+U)*3,Q=(O*16+M)*3,H=e[j],q=e[j+1],I=e[j+2],S=t[Q],L=t[Q+1],Y=t[Q+2];u+=H,d+=q,h+=I,g+=S,b+=L,m+=Y;let re=Math.abs(H-S),z=Math.abs(q-L),J=Math.abs(I-Y),V=(re+z+J)/3,G=H-q,N=S-L,te=I-(H+q>>1),W=Y-(S+L>>1),Z=(Math.abs(G-N)+Math.abs(te-W))*.5;c+=V,f+=Z,re+z+J>96&&p++;let Ee=R<<2|U>>2;i[Ee]+=V,s[Ee]+=Z,o[Ee]++,w++}}let x=c/w,k=f/w,_=Math.max(Math.abs(u-g),Math.abs(d-b),Math.abs(h-m))/w,A=p/w,P=0,B=0;for(let F=0;F<16;F++){if(o[F]<6)continue;let O=i[F]/o[F],R=s[F]/o[F];O>P&&(P=O),R>B&&(B=R)}let D=x+P*.45+k*.5+(l===0&&a===0?0:.25);(!n||D<n.score)&&(n={score:D,dx:l,dy:a,globalRgbMad:x,chromaMad:k,maxChannelMeanDiff:_,peakBlockMad:P,peakBlockChroma:B,outlierRatio:A})}return n}var Sr={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function Rs(e,t,r=Sr){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let f=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(f>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:f}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let f=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(f>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:f}}let n=e._parsedDHash||vr(e.dhash),i=t._parsedDHash||vr(t.dhash),s=In(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let o=e._grids||(e.grids||[]).map(Tn).filter(Boolean),a=t._grids||(t.grids||[]).map(Tn).filter(Boolean);if(o.length===0||a.length===0){if(n?.rgb&&i?.rgb){let f=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(f>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:f}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&o.length!==a.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let l=Math.min(o.length,a.length),c=null;for(let f=0;f<l;f++){let u=wr(o[f],a[f]);if((!c||u.score>c.score)&&(c=u),u.chromaMad>r.maxChromaMad||u.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:f,dhashDist:s,metrics:u};if(u.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:f,dhashDist:s,metrics:u};if(u.peakBlockMad>r.maxPeakBlockMad||u.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:f,dhashDist:s,metrics:u};if(u.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:f,dhashDist:s,metrics:u}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:c}}var br=class{constructor(t=[],r=Sr){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:vr(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:Tn(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),o=this.thresholds.maxDHashDist,a=!!s.animated,l=s.aspect||0;for(let c=0;c<this.entries.length;c++){let f=this.entries[c];if(!!f.animated!==a||l>0&&f.aspect>0&&Math.abs(l-f.aspect)/Math.max(l,f.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&f._parsedDHash&&In(s._parsedDHash,f._parsedDHash)>o)continue;let u=Rs(s,f,this.thresholds);if((u.duplicate||u.reason==="gif_keyframe_count_mismatch")&&a&&n&&(!s.fullKeyframes||!f.fullKeyframes)){if(!s.fullKeyframes&&i){let d=n(i());d&&(Object.assign(s,d),delete s._grids),this._prepare(s)}if(!f.fullKeyframes&&f._getBuffer){let d=n(f._getBuffer());d&&(Object.assign(f,d),delete f._grids),this._prepare(f)}u=Rs(s,f,this.thresholds)}if(u.duplicate)return u}return{duplicate:!1,reason:"unique"}}};var _r=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,Hl={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function ql(e){let t=0,r=0,n=!1;if(e.length<30)return{width:t,height:r,animated:n};let i=e.toString("ascii",12,16);if(i==="VP8X"&&e.length>=30)n=!!(e[20]&2),t=1+(e[24]|e[25]<<8|e[26]<<16),r=1+(e[27]|e[28]<<8|e[29]<<16);else if(i==="VP8 "&&e.length>=30)t=e.readUInt16LE(26)&16383,r=e.readUInt16LE(28)&16383;else if(i==="VP8L"&&e.length>=25){let s=e.readUInt32LE(21);t=(s&16383)+1,r=(s>>14&16383)+1}return{width:t,height:r,animated:n}}function Yl(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let o=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let a=0;a<8;a++){let l=o+Math.min(t-1,Math.floor((a+.5)*t/8))<<2;n[i++]=e[l],n[i++]=e[l+1],n[i++]=e[l+2]}}return n}function On(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function js(e,t,r,n,i,s,o,a,l,c,f){let u=e.frameInfo(t);u.disposal===3&&o.set(i);let{x:d,y:h,width:g,height:b}=u,m=Math.min(r,d+g),p=Math.min(n,h+b);if(g===r&&b===n)l.fill(0);else for(let w=h;w<p;w++)l.fill(0,w*r+d,w*r+m);e.decodeAndBlitFrameRGBA(t,a);for(let w=h;w<p;w++){let v=w*r;for(let E=d;E<m;E++){let y=v+E;a[(y<<2)+3]>0&&(s[y]=l[y])}}if(f(u),u.disposal===2){let w=u.transparent_index===null||u.transparent_index<0?c:0;for(let v=h;v<p;v++)s.fill(w,v*r+d,v*r+m)}else u.disposal===3&&i.set(o)}function Wl(e){if(!_r||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}function Kl(e,t=3,{densePeaks:r=!1}={}){let n=new zs.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),{width:i,height:s}=n;if(i<=0||s<=0||i*s>16e6)throw new Error("GIF dimensions exceed safety limit");let o=Wl(e),a=n.numFrames(),l=0;for(let x=0;x<a;x++){let k=n.frameInfo(x)?.delay||0;l+=(k>0?k:6)*10}let c=i*s>5e5?6:12,f;if(t<=1||a<=1)f=[0];else if(a<=(r?i*s>5e5?6:16:t))f=Array.from({length:a},(x,k)=>k);else{let x=r?Math.min(a,c):Math.min(a,t>=3?6:t),k=new Set([0]);for(let _=1;_<x;_++)k.add(r?Math.min(a-1,Math.round(_*(a-1)/x)):Math.floor(_*a/x));f=Array.from(k).sort((_,A)=>_-A)}let u=r&&a>1?a-1:Math.max(...f),d=new Uint8Array(i*s*4),h=new Uint32Array(d.buffer),g=new Uint8Array(i*s*4),b=new Uint8Array(i*s*4),m=new Uint32Array(b.buffer),p=new Set(f),w=[],v=r&&a>1,E=v?new Array(a):null,y=v?new Float64Array(a):null,C=v?new Float64Array(a):null;for(let x=0;x<=u;x++)js(n,x,i,s,d,h,g,b,m,o,k=>{if(v){let _=Yl(d,i,s);E[x]=_;let A=k.delay||0;y[x]=(A>0?A:6)*10,C[x]=x>0?On(_,E[x-1]):0}p.has(x)&&w.push({width:i,height:s,frameIdx:x,stepMad:v?C[x]:0,dwellRatio:1,data:new Uint8Array(d)})});if(v&&E.length>1){let x=Math.max(1,Math.floor(a/48)),k=[];for(let B=0;B<a;B+=x)k.push(B);let _=l/a||60,A=new Float64Array(a),P=new Array(a);for(let B=0;B<a;B++){let D=0,F=E[B];for(let M=0;M<k.length;M++){let j=k[M];On(F,E[j])<5&&(D+=y[j]*x)}let O=Math.max(1,D/_);A[B]=O;let R=B>0?On(F,E[0]):0,U=1/(1+Math.max(0,C[B]-2.2)*.14);P[B]={idx:B,diff0:R,stepMad:C[B],dwellRatio:O,score:R*U*Math.min(2.6,Math.sqrt(O))}}for(let B of w)typeof B.frameIdx=="number"&&B.frameIdx>=0&&B.frameIdx<a&&(B.dwellRatio=A[B.frameIdx]);if(a>16){let B=Math.max(2,Math.floor(a/10)),D=[],F=P.slice(1).filter(O=>O&&O.diff0>=3.5).sort((O,R)=>R.score-O.score);for(let O of F){if(D.length>=4)break;p.has(O.idx)||D.some(R=>Math.abs(R.idx-O.idx)<B)||D.push(O)}if(D.length>0){let O=new Map(D.map(U=>[U.idx,U])),R=Math.max(...O.keys());h.fill(0),g.fill(0);for(let U=0;U<=R;U++)js(n,U,i,s,d,h,g,b,m,o,()=>{let M=O.get(U);M&&w.push({width:i,height:s,frameIdx:U,stepMad:M.stepMad||0,dwellRatio:M.dwellRatio||1,data:new Uint8Array(d)})});w.sort((U,M)=>(U.frameIdx??0)-(M.frameIdx??0))}}}return{width:i,height:s,animated:a>1,frameCount:a,durationMs:l,samples:w}}function Hs(e,{maxGifSamples:t=3,densePeaks:r=!1}={}){let n=Je(e);if(!n)throw new Error("Unsupported image format");if(n==="png"){let i=kr.PNG.sync.read(e);return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="jpg"){let i=$s.default.decode(e,{useTArray:!0,formatAsRGBA:!0});return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="gif")return{ext:n,...Kl(e,t,{densePeaks:r})};if(n==="webp")return{ext:n,...ql(e),samples:[]};throw new Error(`Unknown image format: ${n}`)}function Vl(e){let t=Mn(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let u=0;u<81;u++){let d=t[u*3],h=t[u*3+1],g=t[u*3+2];n+=d,i+=h,s+=g,r[u]=.299*d+.587*h+.114*g}let o=0,a=0,l=0,c=0;for(let u=0;u<8;u++)for(let d=0;d<8;d++){let h=u*8+d,g=r[u*9+d]>r[u*9+d+1]?1:0,b=r[u*9+d]>r[(u+1)*9+d]?1:0;h<32?(o=(o<<1|g)>>>0,l=(l<<1|b)>>>0):(a=(a<<1|g)>>>0,c=(c<<1|b)>>>0)}let f=[n/81,i/81,s/81].map(u=>Math.max(0,Math.min(255,Math.round(u))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+a.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+":"+f}function Ar(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=Je(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=Hs(e,{maxGifSamples:i}),o=s.samples.length>0?Vl(s.samples[0]):null,a=null;if(t&&s.samples.length>0){let l=[];for(let c of s.samples){let f=Ln(c);f&&l.push(Us(f))}a={dhash:o,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:l}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:o,fingerprint:a}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Ue(e,t,r,n,i,s,o,a,l,c=255){let f=Math.max(0,r),u=Math.max(0,n),d=Math.min(e.width,r+i),h=Math.min(e.height,n+s);if(!(f>=d||u>=h)){if(_r&&t){let g=(c<<24|l<<16|a<<8|o)>>>0;for(let b=u;b<h;b++){let m=b*e.width;t.fill(g,m+f,m+d)}return}for(let g=u;g<h;g++)for(let b=f;b<d;b++){let m=g*e.width+b<<2;e.data[m]=o,e.data[m+1]=a,e.data[m+2]=l,e.data[m+3]=c}}}function qs(e,t,r,n,i,s,o,a,l,c){Ue(e,t,r,n,i,o,a,l,c),Ue(e,t,r,n+s-o,i,o,a,l,c),Ue(e,t,r,n,o,s,a,l,c),Ue(e,t,r+i-o,n,o,s,a,l,c)}function Er(e,t,r,n,i,s,o,a,l){let c=n;for(let f of r){let u=Hl[f];if(!u){c+=4*s;continue}for(let d=0;d<u.length;d++){let h=u[d];for(let g=0;g<h.length;g++)h[g]==="1"&&Ue(e,t,c+g*s,i+d*s,s,s,o,a,l)}c+=6*s}}function Ys(e,t,r,n,i,s){if(!t||!t.width||!t.height)return;let o=t.width,a=t.height,l=t.data,c=e.data,f=e.width,u=Math.min(i/o,s/a),d=Math.max(1,Math.round(o*u)),h=Math.max(1,Math.round(a*u)),g=r+Math.floor((i-d)/2),b=n+Math.floor((s-h)/2),m=new Int32Array(d),p=new Int32Array(d),w=new Float32Array(d),v=o-1,E=a-1;for(let C=0;C<d;C++){let x=(C+.5)*o/d-.5,k=x<0?0:x>v?v:x|0,_=k<v?k+1:v;m[C]=k<<2,p[C]=_<<2,w[C]=x<0||x>v?0:x-k}let y=o<<2;for(let C=0;C<h;C++){let x=(C+.5)*a/h-.5,k=x<0?0:x>E?E:x|0,_=k<E?k+1:E,A=x<0||x>E?0:x-k,P=1-A,B=k*y,D=_*y,F=(b+C)*f+g<<2;for(let O=0;O<d;O++,F+=4){let R=w[O],U=1-R,M=U*P,j=R*P,Q=U*A,H=R*A,q=m[O],I=p[O],S=B+q,L=B+I,Y=D+q,re=D+I,z=l[S+3],J=l[L+3],V=l[Y+3],G=l[re+3];if(z===255&&J===255&&V===255&&G===255){let N=l[S]*M+l[L]*j+l[Y]*Q+l[re]*H,te=l[S+1]*M+l[L+1]*j+l[Y+1]*Q+l[re+1]*H,W=l[S+2]*M+l[L+2]*j+l[Y+2]*Q+l[re+2]*H;c[F]=N+.5|0,c[F+1]=te+.5|0,c[F+2]=W+.5|0,c[F+3]=255}else{let N=M*z,te=j*J,W=Q*V,Z=H*G,Ee=N+te+W+Z;if(Ee>0){let Ne=1-Ee/255,T=(l[S]*N+l[L]*te+l[Y]*W+l[re]*Z)/255,ee=(l[S+1]*N+l[L+1]*te+l[Y+1]*W+l[re+1]*Z)/255,se=(l[S+2]*N+l[L+2]*te+l[Y+2]*W+l[re+2]*Z)/255;c[F]=T+c[F]*Ne+.5|0,c[F+1]=ee+c[F+1]*Ne+.5|0,c[F+2]=se+c[F+2]*Ne+.5|0}c[F+3]=255}}}}function Ws(e,t,r,n,i,s,o=10){let a=Math.max(0,r),l=Math.max(0,n),c=Math.min(e.width,r+i),f=Math.min(e.height,n+s);if(_r&&t){for(let h=l;h<f;h++){let g=Math.floor((h-n)/o),b=h*e.width;for(let m=a;m<c;){let p=Math.floor((m-r)/o),w=Math.min(c,r+(p+1)*o);t.fill((g+p&1)===0?4294110956:4293058268,b+m,b+w),m=w}}return}for(let u=l;u<f;u++){let d=Math.floor((u-n)/o);for(let h=a;h<c;h++){let g=(d+Math.floor((h-r)/o)&1)===0?236:220,b=u*e.width+h<<2;e.data[b]=g,e.data[b+1]=g+2,e.data[b+2]=g+6,e.data[b+3]=255}}}function Jl(e,t=4){if(!e||e.length<=1)return{frames:e||[],hasMotion:!1};let r=e.map(c=>Ln(c)),n=e.map(c=>{let f=Number(c.stepMad||0),u=Math.max(1,Number(c.dwellRatio||1));return 1/(1+Math.max(0,f-2.2)*.14)*Math.min(2.6,Math.sqrt(u))}),i=0,s=1,o=-1;for(let c=1;c<e.length;c++){let f=wr(r[0],r[c],{shiftRange:0}),u=f.globalRgbMad+f.peakBlockMad*.5;u>i&&(i=u);let d=u*n[c];d>o&&(o=d,s=c)}if(i<4.5)return{frames:[e[0]],hasMotion:!1};let a=[0,s],l=Math.min(t,e.length);for(;a.length<l;){let c=-1,f=-1,u=0;for(let d=1;d<e.length;d++){if(a.includes(d))continue;let h=1/0;for(let b of a){let m=wr(r[b],r[d],{shiftRange:0}),p=m.globalRgbMad+m.peakBlockMad*.4;p<h&&(h=p)}let g=h*n[d];g>f&&(f=g,u=h,c=d)}if(c===-1||u<3.6)break;a.push(c)}return a.sort((c,f)=>c-f),{frames:a.map(c=>e[c]),hasMotion:!0}}function Gs(e,t,r,n,i,s,o,a,l){Ws(e,t,i,s,o,a,l.tile),qs(e,t,i,s,o,a,1,148,163,184),Ys(e,r,i+l.padX,s+l.padTop,o-l.padX*2,a-l.padTop-l.padX),Ue(e,t,i+2,s+2,l.pillW,l.pillH,15,23,42,255),Er(e,t,`F${n+1}`,i+l.pillTextX,s+l.pillTextY,1,248,250,252),l.drawArrow&&Er(e,t,">",i+o+2,s+Math.floor((a-l.arrowOff)/2),2,244,63,94)}function Ks(e,{cellSize:t=280,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let m of e)try{let p=Hs(m.buffer,{maxGifSamples:4,densePeaks:!0});if(p.samples.length>0){let v=(p.height>0?p.width/p.height:1)>=.72?4:3,E=p.animated?Jl(p.samples,v):{frames:[p.samples[0]],hasMotion:!1};p.samples=E.frames,i.push({...m,decoded:p,displayFrames:E.frames,hasMotion:E.hasMotion})}else Je(m.buffer)==="webp"&&s.push(m)}catch{Je(m.buffer)==="webp"&&s.push(m)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let o=Math.min(r,i.length),a=Math.ceil(i.length/o),l=38,c=Math.max(240,t),f=Math.round(c*.86)+l,u=n+o*(c+n),d=n+a*(f+n),h=new kr.PNG({width:u,height:d}),g=_r&&h.data.byteOffset%4===0?new Uint32Array(h.data.buffer,h.data.byteOffset,h.data.byteLength>>2):null;return Ue(h,g,0,0,u,d,241,245,249,255),i.forEach((m,p)=>{let w=p+1;m.cellNumber=w;let v=n+p%o*(c+n),E=n+Math.floor(p/o)*(f+n);Ue(h,g,v,E,c,f,255,255,255,255),qs(h,g,v,E,c,f,2,203,213,225),Ue(h,g,v+2,E+2,c-4,l-2,248,250,252,255),Ue(h,g,v+2,E+l,c-4,1,226,232,240,255);let y=`#${w}`;Ue(h,g,v+8,E+6,y.length*18+14,26,37,99,235,255),Er(h,g,y,v+15,E+9,3,255,255,255);let C=m.displayFrames||m.decoded.samples,x=!!(m.hasMotion&&C.length>1),k=v+10,_=E+l+8,A=c-20,P=f-l-16;if(x){let B=C.length>=4?"GIF 1>2>3>4":C.length===3?"GIF 1>2>3":"GIF 1>2",D=B.length*12+12;Ue(h,g,v+c-D-8,E+7,D,24,219,39,119,255),Er(h,g,B,v+c-D-2,E+12,2,255,255,255),Ue(h,g,k,_,A,P,30,41,59,255);for(let M=k+8;M<k+A-10;M+=18)Ue(h,g,M,_+4,8,6,226,232,240,255),Ue(h,g,M,_+P-10,8,6,226,232,240,255);let F=k+6,O=_+14,R=A-12,U=P-28;if(C.length===4){let M=Math.floor((R-12)/2),j=Math.floor((U-6)/2);C.forEach((Q,H)=>{let q=H%2;Gs(h,g,Q,H,F+q*(M+12),O+Math.floor(H/2)*(j+6),M,j,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,arrowOff:12,drawArrow:q===0})})}else{let M=Math.floor((R-14*(C.length-1))/C.length);C.forEach((j,Q)=>{Gs(h,g,j,Q,F+Q*(M+14),O,M,U,{tile:8,padX:2,padTop:18,pillW:26,pillH:15,pillTextX:5,pillTextY:6,arrowOff:14,drawArrow:Q<C.length-1})})}}else Ws(h,g,k,_,A,P,10),Ys(h,C[0],k+4,_+4,A-8,P-8)}),{pngBuffer:kr.PNG.sync.write(h,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}var Zl="agy-stickers/1",Vs=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function Js(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function Xs(e,{includePerceptual:t=!0,thresholds:r=Sr}={}){let n=e.listAll(),i=t?e.readFingerprints():{},s=!1,o=new br([],r);for(let a of n){if(!t){o.add(null,a.hash);continue}let l=i[a.hash];if(!l&&a.hash&&a.ext&&a.ext!=="webp")try{let c=Ar(e.readMediaBytes(a),{includeFingerprint:!0,fullGifKeyframes:!1});c.fingerprint&&(l=c.fingerprint,i[a.hash]=l,s=!0)}catch{}!l&&a.dhash&&(l={dhash:a.dhash,aspect:a.height>0?Math.round(a.width/a.height*1e3):0,animated:!!a.animated,frameCount:1,fullKeyframes:!a.animated,grids:[]}),o.add(l,a.hash,a.animated?()=>e.readMediaBytes(a):null)}if(s)try{e.writeFingerprints(i)}catch{}return o}function Zs(e,t,{dedupePerceptual:r=!0,...n}={}){let i=Je(t);if(!i||t.length>pt)return{status:"unsupported"};let s=dr(t);if(e.hasExactHash(s))return{status:"exact_dup"};let o=Ar(t,{includeFingerprint:!0,fullGifKeyframes:!1});return i!=="webp"&&(!o.width||!o.height)?{status:"unsupported"}:r&&o.fingerprint&&e.findDuplicate(o.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:l=>Ar(l,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(o.fingerprint,s,o.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:o}})}function Qs(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function eo(e,{outPath:t}={}){let r=e.listAll();if(r.length===0)throw new Error("Library is empty; add at least one sticker first");if(r.length>Ut)throw new Error(`A pack can contain at most ${Ut} stickers`);let n={},i=[],s=0;r.forEach((c,f)=>{let u=e.readMediaBytes(c);if(s+=u.length,s>St-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(St/1024/1024)} MiB)`);let d=`media/${f}.${c.ext}`;n[d]=new Uint8Array(u.buffer,u.byteOffset,u.byteLength),i.push({name:c.name,category:c.category,keywords:c.keywords,annotated:!!c.annotated,pendingTag:!!c.pendingTag,file:d})}),n["manifest.json"]=hr(JSON.stringify({format:Zl,exportedAt:new Date().toISOString(),count:i.length,stickers:i},null,2));let o=Buffer.from(Li(n,{level:6})),a=Xl.createHash("sha256").update(o).digest("hex").slice(0,12),l=t?Qe.resolve(t):Qe.join(e.exportsDir,`agy-stickers-${a}.zip`);return Ie(l,o),{path:l,count:i.length,bytes:o.length}}function Ql(e,{maxEntries:t=Ut+5,maxTotalBytes:r=St*2,maxEntryBytes:n=pt}={}){let i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s={},o=0,a=0,l=0,c=new Pi(u=>{let d=String(u.name||"");if(d.endsWith("/"))return;if(Js(d),++o>t)throw new Error(`Too many entries in pack (limit ${Ut})`);let h=d==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof u.originalSize=="number"&&u.originalSize>=0){if(u.originalSize>h)throw new Error(`${d} exceeds per-image size limit`);if(a+=u.originalSize,a>r)throw new Error("Uncompressed pack size exceeds safety limit")}let g=[],b=0;u.ondata=(m,p,w)=>{if(m)throw m;if(p&&p.byteLength>0){if(b+=p.byteLength,l+=p.byteLength,b>h)throw new Error(`${d} exceeds per-image size limit`);if(l>r)throw new Error("Uncompressed pack size exceeds safety limit");g.push(p)}w&&(s[d]=g.length===1?g[0]:new Uint8Array(Buffer.concat(g)))},u.start()});c.register(Oi),c.register(cn);let f=65536;for(let u=0;u<i.length;u+=f){let d=Math.min(i.length,u+f);c.push(i.subarray(u,d),d>=i.length)}return s}function to(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>St)throw new Error(`Pack archive is too large (limit ${Math.round(St/1024/1024)} MiB)`);let n=Ql(t),i=u=>String(u||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=n["manifest.json"]?(JSON.parse(pr(n["manifest.json"]))?.stickers||[]).map(u=>({rel:Js(u.file),name:i(u.name),category:i(u.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(u.keywords),annotated:!!u.annotated,pendingTag:u.pendingTag!==void 0?!!u.pendingTag:!i(u.keywords)})):Object.keys(n).filter(u=>Vs.has(Qe.extname(u).toLowerCase())).map(u=>({rel:u,name:`untagged_${Qe.parse(u).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0})),o=Xs(e,{includePerceptual:r}),a=[],l={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},c=[];for(let u of s)try{let d=n[u.rel];if(!d)throw new Error(`Missing image file ${u.rel}`);let h=Buffer.from(d.buffer,d.byteOffset,d.byteLength);if(h.length>pt)throw new Error(`${u.rel} exceeds per-image size limit`);let g=Zs(o,h,{dedupePerceptual:r,name:u.name||Qe.parse(u.rel).name,category:u.category,keywords:u.keywords,annotated:u.annotated,pendingTag:u.pendingTag});Qs(g,l,a,!0)}catch(d){c.push(d.message)}let f=e.addStickersBatch(a);return l.skippedDuplicate+=f.duplicates.length,c.push(...f.errors),{added:f.added.length,skippedDuplicate:l.skippedDuplicate,skippedExact:l.skippedExact,skippedPerceptual:l.skippedPerceptual,pendingTag:l.pendingTag,total:s.length,errors:c}}function ro(e,t=!0,r=[]){for(let n of qt.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Qe.join(e,n.name);if(n.isDirectory())t&&ro(i,!0,r);else if(n.isFile()){let s=Qe.extname(n.name).toLowerCase();(Vs.has(s)||s==="")&&r.push(i)}}return r}function no(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Qe.resolve(t);if(!qt.existsSync(s)||!qt.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let o=ro(s,r),a=Xs(e,{includePerceptual:n}),l=0,c={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},f=[],u=[];for(let h of o){if(f.length>=i)break;l++;try{let g=qt.statSync(h);if(g.size===0||g.size>pt){c.skippedUnsupported++;continue}let b=qt.readFileSync(h),m=Qe.parse(h).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),p=Zs(a,b,{dedupePerceptual:n,name:m?m.slice(0,20):`untagged_${f.length+1}`});Qs(p,c,f)}catch(g){u.push(`${Qe.basename(h)}: ${g.message}`)}}let d=e.addStickersBatch(f);return c.skippedDuplicate+=d.duplicates.length,u.push(...d.errors),{folder:s,scanned:l,added:d.added.length,skippedDuplicate:c.skippedDuplicate,skippedExact:c.skippedExact,skippedPerceptual:c.skippedPerceptual,skippedUnsupported:c.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:u.slice(0,20)}}var ec="https://generativelanguage.googleapis.com/v1beta",tc="https://api.openai.com/v1",rc=/^gemini-(?:1(?:\.\d+)?|2(?:\.[05])?)(?:-|$)/i,nc=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,Yt=new Map;function ic(e,t){Yt.size>=256&&!Yt.has(e)&&Yt.clear(),Yt.set(e,!!t)}function sc(e,t){let r=Yt.get(t);if(r!==void 0)return r;let n=String(e||"").trim().replace(/^models\//i,"");return rc.test(n)?!1:/^gemini-/i.test(n)||/thinking/i.test(n)}function oc(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&Nr(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function oo(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function ct(e,t){let r=String(e||"");for(let n of oo(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function ac(e,t){let r=String(e||"").trim().replace(/\/+$/,"");try{let i=new URL(r);r=`${i.origin.toLowerCase()}${i.pathname.replace(/\/+$/,"")}`}catch{r=r.toLowerCase()}let n=String(t||"").trim().replace(/^models\//i,"").toLowerCase();return`${r}|${n}`}function io(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function lc(e,t){let r=String(e||"");return r?oo(t,4).some(n=>r.includes(n)):!1}function Cr(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function so(e,t,r){let n=new Set([io(t)]);if(r.trim()){let i=io(r);i&&n.add(i)}return n.has(e)}function ao({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:o,batchSize:a=16,allowEmptyModel:l=!1}={}){let c=String(t||(r?"env":"auto")).trim().toLowerCase();if(!["auto","manual","env","none"].includes(c))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let f=null;if((c==="env"||c==="auto"&&r)&&(f=ai(r),!f))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let u=String(e||f?.provider||"openai").trim().toLowerCase();if(u!=="gemini"&&u!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let d=u==="gemini",h=f?.defaultBaseUrl||(d?ec:tc),g=f?process.env[f.baseUrlEnv]||"":(d?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",b=f?process.env[f.modelEnv]||"":(d?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",m=oc(i||g||h),p=new URL(m),w=p.origin.toLowerCase(),v=Nr(p.hostname),E="";if(c==="none"){if(!v)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${p.host}.`)}else if(c==="manual"){if(E=String(n||"").trim(),!E&&!v)throw new Error(`Please paste a session API key for ${p.host}, or choose a detected environment variable.`)}else if(c==="env"||f){if(v)throw new Error(`Refusing to send environment variable ${f.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!so(w,f.defaultBaseUrl,g))throw new Error(`Refusing to send ${f.envName} to unrecognized host "${p.host}". Match the endpoint to ${new URL(f.defaultBaseUrl).host}, set ${f.baseUrlEnv}, or paste a manual session key.`);if(E=String(process.env[f.envName]||"").trim(),!E)throw new Error(`Environment variable ${f.envName} is empty or not set.`)}else{let C=(d?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",x=!v&&so(w,h,g);if(E=String(n||"").trim()||(x?String(C).trim():""),!E&&!v)throw new Error(`Missing API key for ${p.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${d?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let y=String(s||(c==="env"||!i&&c==="auto"?b:"")||"").trim();if(!y&&!l)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");return{provider:u,keySource:c,envKeyName:f?.envName||"",apiKey:E,baseUrl:m,model:y,lang:ze(o),batchSize:Math.max(1,Math.min(16,Number(a)||16))}}function cc(e,{lang:t="en",mode:r="sheet"}={}){let n=t==="zh",i=oi(t).join(n?"\u3001":", "),s=e.map((o,a)=>{let l=r==="sheet"?`#${o.cellNumber}`:`Image ${a+1}`,c=!!(o.decoded?.animated??o.animated),f=o.decoded?.frameCount||0,u=c?n?` [GIF${f?`\xB7${f}f`:""}\xB7F1\u2192F4\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${f?` ${f}f`:""}; F1->F4 one subject]`:"";return`${l} -> id="${o.id}"${u}`}).join(`
`);return n?[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2>3>4\u300D\u80F6\u7247\u683C\u5185 F1\u2192F4 \u662F\u540C\u4E00\u52A8\u56FE\u8FDE\u7EED\u5E27\uFF0C\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u8BFB\u51FA\u52A8\u4F5C\u4E0E\u60C5\u7EEA\u8F6C\u6298\u3002","2. \u4F18\u5148\u8BFB\u56FE\u5185\u5B57\uFF1B\u65E0\u5B57\u56FE\u7EC6\u5224\u5FAE\u8868\u60C5(\u6000\u7591vs\u59D4\u5C48\uFF0C\u618B\u7B11vs\u51B7\u7B11)\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${i}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD(\u5982 \u4E3A\u4EC0\u4E48 \u7EF7\u4E0D\u4F4F \u7A33\u4E86 \u7B11\u6B7B)\u3002",s,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4\uFF1A[{"id":"...","name":"...","category":"...","keywords":"..."}]'].join(`
`):[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2>3>4" filmstrips show F1->F4 of ONE animated subject\u2014never count multiples; read motion & punchline.',"2. Read caption text first; else read subtle eyes/mouth/gesture accurately.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${i}.`,"4. keywords: 6-10 space-separated lowercase words (subject + emotion/text + chat slang like why wtf lmao ok bruh).",s,'Return ONLY JSON array: [{"id":"...","name":"...","category":"...","keywords":"..."}]'].join(`
`)}function lo(e){let t=String(e||"").trim(),r=t.match(/```(?:json)?\s*([\s\S]*?)```/i),n=r?r[1].trim():t,i=n.indexOf("["),s=n.lastIndexOf("]");if(i===-1||s===-1||s<=i)throw new Error("Model response did not contain a valid JSON array");let o;try{o=JSON.parse(n.slice(i,s+1))}catch{throw new Error("Model response contained malformed JSON")}if(!Array.isArray(o))throw new Error("Model response JSON root was not an array");return o}function Tr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function co(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function fc(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${ct(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${ct(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function Pn({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:o=fetch,signal:a}){let l;try{l=await o(e,{method:t,headers:r,redirect:"error",signal:a,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(c){throw a?.aborted||c?.name==="AbortError"?Cr():new Error(`${i} request failed: ${ct(c?.message||c,s)}`)}if(!l.ok){let c=typeof l.text=="function"?await l.text():"",f=new Error(`${i} HTTP ${l.status}: ${ct(c,s)}`);throw f.status=l.status,f.rawBody=c,f}return fc(l,i,s)}async function uc({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=String(t||"").trim().replace(/^models\//i,"");if(!a)throw new Error("Model ID is required.");let l=String(i||"").trim().replace(/\/+$/,""),c=`${l}/models/${encodeURIComponent(a)}:generateContent`,f=[{text:r},...n.map(x=>({inline_data:{mime_type:x.mimeType,data:x.base64}}))],u={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},d=ac(l,a),h=sc(a,d),g={temperature:.2,responseMimeType:"application/json",...h?{thinkingConfig:{thinkingLevel:"LOW"}}:{}},b,m=1;try{b=await Pn({url:c,headers:u,body:{contents:[{parts:f}],generationConfig:g},label:"Gemini API",apiKey:e,fetchImpl:s,signal:o})}catch(x){if(h&&x?.status===400&&nc.test(x.rawBody||x.message||"")&&!o?.aborted)delete g.thinkingConfig,m=2,b=await Pn({url:c,headers:u,body:{contents:[{parts:f}],generationConfig:g},label:"Gemini API",apiKey:e,fetchImpl:s,signal:o}),ic(d,!1);else throw x}let w=(b?.candidates?.[0]?.content?.parts||[]).filter(x=>!x?.thought).map(x=>x?.text||"").join(""),v=b?.usageMetadata||{},E=Number(v.promptTokenCount||0),y=Number(v.candidatesTokenCount||0)+Number(v.thoughtsTokenCount||0),C;try{C=lo(w)}catch(x){throw new Error(`Gemini API output parse failed: ${ct(x?.message||x,e)}`)}return{items:C,usage:{inputTokens:E,outputTokens:y,totalTokens:Number(v.totalTokenCount||E+y),apiCalls:m}}}async function dc({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=`${i}/chat/completions`,l={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},c=[{type:"text",text:r},...n.map(p=>({type:"image_url",image_url:{url:`data:${p.mimeType};base64,${p.base64}`}}))],f=await Pn({url:a,headers:l,body:{model:t,temperature:.2,messages:[{role:"user",content:c}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:o}),u=f?.choices?.[0]?.message?.content,d=Array.isArray(u)?u.map(p=>typeof p=="string"?p:p?.text||"").join(""):String(u||""),h=f?.usage||{},g=Number(h.prompt_tokens||0),b=Number(h.completion_tokens||0),m;try{m=lo(d)}catch(p){throw new Error(`OpenAI-compatible API output parse failed: ${ct(p?.message||p,e)}`)}return{items:m,usage:{inputTokens:g,outputTokens:b,totalTokens:Number(h.total_tokens||g+b),apiCalls:1}}}function hc(e,t,r){let n=[],i=[],s=new Set;for(let o of Array.isArray(e)?e:[]){if(!o||typeof o!="object")continue;let a=String(o.id||"").trim();if(!a||!t.has(a)||s.has(a))continue;if([a,o.name,o.category,o.keywords].some(f=>lc(f,r))){i.push(`Sticker ${a}: rejected model output containing credential material`);continue}let l=String(o.name||"").trim(),c=String(o.keywords||"").trim();if(!l||!c){i.push(`Sticker ${a}: model omitted required name or keywords`);continue}s.add(a),n.push({id:a,name:l,category:String(o.category||"").trim(),keywords:c})}return{accepted:n,rejectedErrors:i}}async function pc(e,t={}){let r=ao(t),n=t.fetchImpl||fetch,i=t.signal,s=e.listAll().filter(w=>w.pendingTag);if(s.length===0)return{done:!0,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],usage:Tr()};let o=s.slice(0,r.batchSize),a={},l=o.map(w=>(a[w.id]=w.updatedAt||"",{id:w.id,name:w.name,ext:w.ext,animated:!!w.animated,buffer:e.readMediaBytes(w)})),{pngBuffer:c,sheetItems:f,directItems:u}=Ks(l,{cellSize:280,cols:4}),d=Tr(),h=[],g=0,b=r.provider==="gemini"?uc:dc,m=async(w,v,E)=>{let y=cc(w,{lang:r.lang,mode:E}),C=await b({apiKey:r.apiKey,model:r.model,prompt:y,images:v,baseUrl:r.baseUrl,fetchImpl:n,signal:i});if(co(d,C.usage),i?.aborted){if(E==="direct")return h.push("Tagging cancelled before writing WebP batch"),!1;throw Cr()}let{accepted:x,rejectedErrors:k}=hc(C.items,new Set(w.map(_=>_.id)),r.apiKey);if(h.push(...k),x.length>0){let _=e.applyBatchTags(x,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:a});g+=_.updated,h.push(..._.errors)}return!0};if(c&&f.length>0){if(i?.aborted)throw Cr();await m(f,[{mimeType:"image/png",base64:c.toString("base64")}],"sheet")}for(let w=0;w<u.length;w+=8){if(i?.aborted){if(g>0){h.push("Tagging cancelled before remaining WebP items completed");break}throw Cr()}let v=u.slice(w,w+8),E=v.map(y=>({mimeType:Kr(y.ext||"webp"),base64:y.buffer.toString("base64")}));try{if(!await m(v,E,"direct"))break}catch(y){if(g>0||d.apiCalls>0){h.push(ct(y?.message||y,r.apiKey));break}throw y}}let p=e.stats().pendingTag;return{done:p===0,pendingBefore:s.length,processed:o.length,updated:g,remainingPending:p,errors:h,usage:d}}async function fo(e,t={}){let r=ao(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(f=>f.pendingTag).length;if(i===0)return{totalPending:0,updated:0,remainingPending:0,errors:[],usage:Tr()};let s=Math.ceil(i/r.batchSize),o=0,a=0,l=[],c=Tr();for(let f=0;f<s+2;f++){let u=e.listAll().filter(h=>h.pendingTag).length;if(u===0)break;o++;let d=Math.min(r.batchSize,u);n({batch:o,totalBatches:s,count:d});try{let h=await pc(e,t);if(a+=h.updated,co(c,h.usage),l.push(...h.errors),h.updated===0){h.errors.length===0&&l.push(`Batch ${o}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<d)break}catch(h){l.push(`Batch ${o}: ${ct(h?.message||h,r.apiKey)}`);break}}return{totalPending:i,updated:a,remainingPending:e.stats().pendingTag,errors:l,usage:c}}import vc from"node:crypto";import Be from"node:fs";import bc from"node:os";import nt from"node:path";import{execFileSync as So,spawn as wc}from"node:child_process";import gc from"node:crypto";function ho(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let o=JSON.parse(e.subarray(16,16+i).toString("utf8")),a=e.subarray(s);return{tree:o,payload:a}}function po(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function xt(e,t){let{tree:r,payload:n}=ho(e),i=po(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),o=s+Number(i.size);if(s<0||o>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,o))}function*go(e){for(let t of Object.values(e||{}))t&&t.files?yield*go(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function uo(e){return gc.createHash("sha256").update(e).digest("hex")}function mc(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(uo(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=uo(t),r.blocks=n}function mo(e,t){let{tree:r,payload:n}=ho(e),i=new Map;for(let[h,g]of Object.entries(t||{})){let b=po(r,h);if(!b)throw new Error(`Target entry not found in ASAR: ${h}`);let m=Number(b.offset),p=m+Number(b.size);n.subarray(m,p).equals(g)||i.set(b,{start:m,end:p,data:Buffer.from(g)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([h,g])=>({entry:h,...g})).sort((h,g)=>h.start-g.start),o=[],a=0;for(let h of s){if(h.start<a||h.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");o.push(n.subarray(a,h.start)),o.push(h.data),a=h.end}o.push(n.subarray(a));let l=Buffer.concat(o);for(let h of go(r.files)){let g=Number(h.offset),b=g+Number(h.size),m=0;for(let p of s)if(g>=p.end)m+=p.data.length-(p.end-p.start);else if(g<p.end&&b>p.start&&h!==p.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(h.offset=String(g+m),i.has(h)){let p=i.get(h).data;h.size=p.length,mc(h,p)}}let c=Buffer.from(JSON.stringify(r),"utf8"),f=c.length+3&-4,u=Buffer.alloc(16);u.writeUInt32LE(4,0),u.writeUInt32LE(f+8,4),u.writeUInt32LE(f+4,8),u.writeUInt32LE(c.length,12);let d=Buffer.alloc(f-c.length);return Buffer.concat([u,c,d,l])}import It from"node:fs";import Dn from"node:os";import Oe from"node:path";import{execFileSync as yc}from"node:child_process";var Wt=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,Kt=`
/* AGY_STICKERS_MAIN_END_V1 */
`,Vt=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,Jt=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function Ir(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Oe.resolve(t);It.existsSync(n)&&It.statSync(n).isDirectory()?r.push(Oe.join(n,"resources","app.asar"),Oe.join(n,"Contents","Resources","app.asar"),Oe.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Oe.join(Dn.homedir(),"AppData","Local");r.push(Oe.join(n,"Programs","Antigravity","resources","app.asar"),Oe.join(n,"Programs","antigravity","resources","app.asar"),Oe.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Oe.join(Dn.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=yc("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Oe.dirname(It.realpathSync(n));r.push(Oe.join(i,"resources","app.asar"),Oe.join(Oe.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Oe.join(Dn.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Oe.basename(n).toLowerCase()==="app.asar"&&It.existsSync(n)&&It.statSync(n).isFile())return It.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function Mr(e){let t=xt(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=xt(e,n),s=Oe.posix.join(Oe.posix.dirname(n),"preload.js"),o;try{o=xt(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let a=i.toString("utf8"),l=o.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(a))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!l.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let c=a.includes(Wt.trim())&&a.includes(Kt.trim()),f=l.includes(Vt.trim())&&l.includes(Jt.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:c&&f,partial:c!==f}}function yo({dataDir:e}){let r=`;(() => {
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
})();`;return`${Wt}${r}${Kt}`}var xo=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","bye","wave","goodbye"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","sad","cry","panic","cooked","help","sweat"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","smirk","teasing","troll","cheeky"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]}];function vo(e,t,r,n=5){if(!Array.isArray(t)||t.length===0)return null;let i=String(e||"").replace(/\u200B/g,""),s=i.trim();if(!s)return null;if(i.includes("`")){let m=i.length,p=0,w=0,v=0;for(;p<m;){let E=p===0||i.charCodeAt(p-1)===10;if(!v&&E){let y=p;for(;y<m&&y-p<3&&i.charCodeAt(y)===32;)y++;if(y<m&&i.charCodeAt(y)===96){let C=0;for(;y+C<m&&i.charCodeAt(y+C)===96;)C++;if(C>=3){let x=i.indexOf(`
`,y+C),k=x===-1?m:x;if(!w){w=C,p=x===-1?m:x+1;continue}let _=y+C;for(;_<k&&(i.charCodeAt(_)===32||i.charCodeAt(_)===9||i.charCodeAt(_)===13);)_++;if(C>=w&&_===k){w=0,p=x===-1?m:x+1;continue}}}}if(w){let y=i.indexOf(`
`,p);p=y===-1?m:y+1;continue}if(i.charCodeAt(p)===96){let y=0;for(;p+y<m&&i.charCodeAt(p+y)===96;)y++;v?y===v&&(v=0):v=y,p+=y;continue}p++}if(w||v)return null}let o=i.match(/:([^:\s\r\n`]{1,18})$/);if(o){let m=i.length-o[0].length,p=m>0?i[m-1]:"",w=i.lastIndexOf(`
`,m-1)+1,v=i.slice(w,m),E=m===0||/\s/.test(p)||p.charCodeAt(0)>127,y=/^[A-Za-z0-9_\u0080-\uFFFF]/.test(o[1]),C=m>0&&!/\s/.test(p)&&/:[^:\s\r\n][^:\r\n]{0,31}$/.test(v.replace(/:[^:\r\n]{1,32}:/g,""));if(E&&y&&!C){let x=o[1].toLowerCase(),k=[];for(let _=0;_<t.length;_++){let A=t[_],P=A._nameL??(A.name||"").toLowerCase(),B=A._kwL??(A.keywords||"").toLowerCase(),D=A._catL??(A.category||"").toLowerCase(),F=0;P===x?F+=160:P.startsWith(x)?F+=95:P.includes(x)&&(F+=65),B.includes(x)&&(F+=32),D.includes(x)&&(F+=20),F>0&&(F+=A._boost??(A.annotated?16:0)+(A.pinned?14:0)+Math.min(8,A.useCount||0),k.push({score:F,sticker:A}))}return k.sort((_,A)=>A.score-_.score),k.length===0?null:{mode:"colon",trigger:o[0],replaceLen:o[0].length,items:k.slice(0,n).map(_=>_.sticker)}}}if(s.length<2||s.length>48||/[\r\n]/.test(s)||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(s)||/:[^:\r\n]{1,32}:\s*$/.test(s))return null;let a=s.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),l=(a[a.length-1]||s).slice(-10),c=l.toLowerCase(),f=new Set;c.length>=2&&f.add(c);let u=c.replace(/[?!？！]+/g,"");u.length>=2&&u.length<=6&&f.add(u);for(let m=0;m<=u.length-2;m++){let p=u.slice(m,m+2);/[\u4e00-\u9fa5]{2}/.test(p)&&f.add(p)}let d=!1;for(let m=0;m<r.length;m++){let p=r[m];if(p.match.test(l)||p.match.test(s.slice(-14))){d=!0;for(let w=0;w<p.expand.length;w++)f.add(p.expand[w].toLowerCase())}}let h=[],g=d?28:40,b=Array.from(f);for(let m=0;m<t.length;m++){let p=t[m],w=p._nameL??(p.name||"").toLowerCase(),v=p._kwL??(p.keywords||"").toLowerCase(),E=p._catL??(p.category||"").toLowerCase(),y=0;u.length>=2&&w.includes(u)&&(y+=65),u.length>=2&&v.includes(u)&&(y+=45);for(let C=0;C<b.length;C++){let x=b[C];x.length<2||(w.includes(x)&&(y+=26),v.includes(x)&&(y+=18),E.includes(x)&&(y+=10))}y>=g&&(y+=p._boost??(p.annotated?18:0)+(p.pinned?14:0)+Math.min(8,p.useCount||0),h.push({score:y,sticker:p}))}return h.sort((m,p)=>p.score-m.score),h.length===0?null:{mode:"phrase",trigger:l,replaceLen:s.length<=8?s.length:0,items:h.slice(0,n).map(m=>m.sticker)}}function xc({mode:e="ipc",baseUrl:t="",token:r="",instanceId:n=""}={}){let i=xo.map(c=>`{ match: ${c.match.toString()}, expand: ${JSON.stringify(c.expand)} }`).join(`,
      `),s=JSON.stringify(Object.fromEntries(lr.map(c=>[c.key,c.en]))),o=e==="http",a=String(n||(o?"sidecar":"ipc"));return`;(() => {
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
    const matchInlineSuggestionsCore = ${vo.toString()};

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
})();`}function bo(){return`${Vt}${xc({mode:"ipc"})}${Jt}`}function wo(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),o=e.indexOf(i,s);if(o===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let a=s>0&&e[s-1]===`
`?s-1:s,l=o+i.length,c=l<e.length&&e[l]===`
`?l+1:l;return e.slice(0,a)+e.slice(c)}function Fn(e,t,{dataDir:r}={}){let n=Mr(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=wo(xt(e,n.mainEntry).toString("utf8"),Wt,Kt),s=wo(xt(e,n.preloadEntry).toString("utf8"),Vt,Jt);return mo(e,{[n.mainEntry]:Buffer.from(t==="install"?i+yo({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+bo():s,"utf8")})}var ko=e=>nt.join(it(e),"desktop-state.json");function Lr(e){let t=ko(e);if(!Be.existsSync(t))return null;try{return JSON.parse(Be.readFileSync(t,"utf8"))}catch{return null}}function Sc(e,t){let r=ko(e);if(!t){try{Be.unlinkSync(r)}catch{}return}Ie(r,JSON.stringify(t,null,2))}var Bn=(e,t,r)=>Sc(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function Nn(){if(process.platform!=="win32")return!1;try{return So("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var Xt=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function kc(){if(process.platform==="win32"){try{So("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&Nn();e++)Xt(250);Xt(450)}}function Ec(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[nt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),nt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[nt.resolve(nt.dirname(e),"..","Antigravity.exe")]:[],nt.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(Be.existsSync(i)){wc("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var Eo=e=>nt.join(bc.tmpdir(),`agy-stickers-asar-${vc.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function Rn(e){try{let t=nt.resolve(nt.dirname(e),"..","Info.plist");return Be.existsSync(t)&&Be.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function Zt(e,{target:t,dataDir:r,restart:n=!1}={}){let i=it(r),s=Lr(i),o=Ir(t||(e==="uninstall"?s?.target:void 0));if(e==="install"&&process.platform==="darwin"&&Rn(o))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let a=Be.readFileSync(o),l=Fn(a,e,{dataDir:i});if(a.equals(l))return Bn(e,i,o),{changed:!1,target:o};if(n&&process.platform==="win32"){if(kc(),Nn())throw new Error('Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.');for(let f=0;f<20;f++)try{Be.closeSync(Be.openSync(o,"r+"));break}catch(u){if(u&&(u.code==="EBUSY"||u.code==="EPERM"||u.code==="EACCES"))Xt(250);else break}}let c=De(Eo(o),()=>{let f=Be.readFileSync(o),u=Fn(f,e,{dataDir:i});if(f.equals(u))return Bn(e,i,o),{changed:!1,target:o};if(!Fn(u,e,{dataDir:i}).equals(u))throw new Error("Patch idempotency check failed; aborted write");try{Ie(o,u)}catch(d){throw d&&(d.code==="EPERM"||d.code==="EACCES"||d.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${o} (${d.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):d}return Bn(e,i,o),{changed:!0,target:o,beforeBytes:f.length,afterBytes:u.length}});return n&&process.platform==="win32"&&Ec(o),c}function Qt({target:e,dataDir:t}={}){let r=Lr(t),n;try{n=Ir(e||r?.target)}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}return{found:!0,target:n,enabledInState:!!r?.enabled,...Mr(Be.readFileSync(n))}}function _o({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let i=Lr(t),s=Ir(e||i?.target),o=Eo(s+":watch"),a;try{a=Be.openSync(o,"wx")}catch{return"already_watching"}let l=Date.now()+n;try{for(;Date.now()<l;){let c=Lr(t);if(!c||c.enabled!==!0)return"disabled";if(!Be.existsSync(s))return"missing";let f=Mr(Be.readFileSync(s));if(!f.compatible)return"incompatible";if(f.installed)return"ok";if(Nn()){Xt(r);continue}try{return Zt("install",{target:s,dataDir:t}),"repatched"}catch{Xt(r)}}return"timeout"}finally{try{Be.closeSync(a)}catch{}try{Be.unlinkSync(o)}catch{}}}import Ao from"node:fs";import _c from"node:http";import Ac from"node:os";import Mt from"node:path";var Ou=8*1024*1024,Cc=4*1024*1024;function Un(e=process.platform,t=process.env,r=Ac.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return Mt.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||Mt.join(r,"AppData","Roaming");return Mt.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return Mt.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||Mt.join(r,".config");return Mt.join(n,"Antigravity","DevToolsActivePort")}function Co({portFile:e=Un(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!Ao.existsSync(e))return{port:null,source:"missing",portFile:e};let n=Ao.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function To(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=!1,s=null,o=(l,c)=>{if(!i)if(i=!0,clearTimeout(a),l){try{s?.destroy()}catch{}n(l)}else r(c)},a=setTimeout(()=>o(new Error("CDP /json/list timed out")),t);s=_c.get({host:"127.0.0.1",port:e,path:"/json/list"},l=>{if(l.statusCode!==200)return l.resume(),o(new Error(`CDP /json/list returned HTTP ${l.statusCode}`));let c=[],f=0,u=!1;l.on("data",d=>{if(f+=d.length,f>Cc)return l.destroy(),o(new Error("CDP /json/list exceeded 4 MiB limit"));c.push(d)}),l.on("aborted",()=>o(new Error("CDP /json/list response aborted"))),l.on("error",d=>o(d)),l.on("end",()=>{u=!0;try{let d=JSON.parse(Buffer.concat(c).toString("utf8"));o(null,Array.isArray(d)?d:[])}catch(d){o(d)}}),l.on("close",()=>{u||o(new Error("CDP /json/list connection closed prematurely"))})}),s.on("error",l=>o(l))})}var jn=ne.dirname(Tc(import.meta.url)),tr={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). It removes itself automatically as soon as you import your first memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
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
Also remove your local sticker library & index at ${e}? (Default: Y clean wipe; enter N to keep your memes) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${jr} (MIT License \xB7 by Vort3x)

Usage:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status [--dir <path>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--lang en|zh]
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
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u5F7B\u5E95\u6E05\u7A7A\u4E0D\u7559\u5783\u573E\uFF1B\u5982\u9700\u4FDD\u7559\u8BF7\u8F93\u5165 N) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${jr} (MIT License \xB7 by Vort3x)

\u7528\u6CD5:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status [--dir <path>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--lang en|zh]
  node dist/cli.mjs doctor [--repair] [--data-dir <dir>]
  node dist/cli.mjs stats [--data-dir <dir>]
`}};function Lo(){for(let e of[ne.resolve(jn,".."),ne.resolve(jn,"..","..")])if(K.existsSync(ne.join(e,"plugin.json")))return e;return ne.resolve(jn,"..")}function Lt(){return ne.join($n.homedir(),".gemini","config","plugins","agy-stickers")}function Oo(e,t){if(K.statSync(e).isDirectory()){K.mkdirSync(t,{recursive:!0});for(let r of K.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||Oo(ne.join(e,r),ne.join(t,r))}else K.mkdirSync(ne.dirname(t),{recursive:!0}),K.copyFileSync(e,t)}function Ic(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let o=e[n+1];r[i.slice(2)]=o&&!o.startsWith("--")?(n++,o):!0}}return{pos:t,flags:r}}function Po(){return String(process.execPath||"").trim()||"node"}function Gn(e){try{return K.lstatSync(e)}catch{return null}}function Io(e){try{K.unlinkSync(e)}catch(t){if(process.platform==="win32"&&(t?.code==="EPERM"||t?.code==="EISDIR"))K.rmdirSync(e);else throw t}}var Mc=/^(?:@?"(?:[^"]|"\^%")*"|call\s+"[^"]+"|'(?:[^']|'\\'')*'|[^\s"'=]+)\s+((?:\.[\\/])?dist[\\/]hook\.mjs(?:\s+.*)?)$/;function Lc(e,t,{pinHooks:r=!0}={}){let n=Po(),i=JSON.parse(K.readFileSync(t,"utf8"));if(i?.mcpServers&&typeof i.mcpServers=="object")for(let[o,a]of Object.entries(i.mcpServers))a&&typeof a=="object"&&(a.command==="node"||o==="agy_stickers")&&(a.command=n);if(K.writeFileSync(ne.join(e,"mcp_config.json"),JSON.stringify(i,null,2)+`
`,"utf8"),r){let o=ne.join(e,"hooks.json");if(K.existsSync(o)){let a=JSON.parse(K.readFileSync(o,"utf8"));for(let l of Object.values(a||{}))if(!(!l||typeof l!="object")){for(let c of Object.values(l))if(Array.isArray(c))for(let f of c){if(!f||typeof f!="object"||typeof f.command!="string")continue;let u=f.command.match(/^node\s+(.+)$/),d=u?null:f.command.match(Mc),h=u?u[1]:d?d[1]:null;h&&(f.command=li(n,h))}}K.writeFileSync(o,JSON.stringify(a,null,2)+`
`,"utf8")}}let s=ne.join(e,"sidecars","agy_stickers","sidecar.json");if(K.existsSync(s))try{let o=JSON.parse(K.readFileSync(s,"utf8"));o&&typeof o=="object"&&typeof o.command=="string"&&Array.isArray(o.args)&&o.args.some(a=>String(a).includes("sidecar.mjs"))&&(o.command=n,K.writeFileSync(s,JSON.stringify(o,null,2)+`
`,"utf8"))}catch{}}function Do(e,{lang:t,dataDir:r}={}){let n=tr[ze(t)],i=Lo();if(!K.existsSync(ne.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=ne.resolve(e||Lt()),o=Ur(i,s),a=o&&K.existsSync(ne.join(s,".git"));if(!o){let c=["plugin.json","hooks.json","agy-market.json","LICENSE","SECURITY.md","README.md","README.zh-CN.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(K.existsSync(s)&&K.readdirSync(s).length>0){let u=!1,d=ne.join(s,"plugin.json");if(K.existsSync(d))try{u=JSON.parse(K.readFileSync(d,"utf8"))?.name==="agy-stickers"}catch{}if(!u)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}K.mkdirSync(s,{recursive:!0});for(let f of c){let u=ne.join(i,f);if(!K.existsSync(u))continue;let d=ne.join(s,f);K.existsSync(d)&&K.rmSync(d,{recursive:!0,force:!0}),Oo(u,d)}try{let f=ne.join(s,"plugin.json");if(K.existsSync(f)){let u=JSON.parse(K.readFileSync(f,"utf8"));u.displayName=ze(t)==="zh"?"\u4E2A\u4EBA\u8868\u60C5\u5E93":"AGY Stickers",K.writeFileSync(f,JSON.stringify(u,null,2)+`
`,"utf8")}}catch{}}let l=[ne.join(i,"assets","mcp.template.json"),ne.join(i,"mcp_config.json")].find(c=>K.existsSync(c));if(!l)throw new Error(n.missingMcpTpl);Lc(s,l,{pinHooks:!a});try{new gt(it(r)).ensureStarterSeeded(s,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(o?n.alreadyInTarget(s):n.coreInstalled(s)),console.log(n.nextStep)}async function Or(e,t=!0){if(!process.stdin.isTTY)return t;let{createInterface:r}=await import("node:readline/promises"),n=r({input:process.stdin,output:process.stdout});try{let i=(await n.question(e)).trim().toLowerCase();return i?i==="y"||i==="yes":t}finally{n.close()}}async function Oc({targetDir:e,target:t,dataDir:r,configPath:n,coreOnly:i=!1,lang:s}={}){let o=tr[ze(s)];if(console.log(o.step1Core),Do(e,{lang:s,dataDir:r}),i||!process.stdin.isTTY)return;let a=Qt({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(o.noDesktopCompat);if(process.platform==="darwin"&&Rn(a.target)){if(console.log(o.macFuseSkip),await Or(o.qMacSidecarEnable,!1)){let c=Ro(e,{configPath:n});console.log(o.sidecarEnabled(c))}return}if(a.installed)console.log(o.qDesktopRefresh);else if(console.log(o.step2Intro),console.log(process.platform==="win32"?o.step2WinNote:o.step2UnixNote),!await Or(o.qDesktopEnable,!0))return console.log(o.desktopSkipped);let l=Zt("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(l.changed?o.desktopWritten(l.target):o.desktopUpToDate(l.target)),process.platform!=="win32"&&console.log(o.restartHint)}function Mo(e,t){let r=ne.resolve(String(e||"")),n=Gn(r);if(!n)return;let i=d=>process.platform==="win32"?d.toLowerCase():d,s=ne.resolve($n.homedir()),o=dt(s),a=dt(process.cwd()),l=Array.from(new Set([i(s),i(o),i(a)])),c=d=>{let h=i(d),g=i(ne.parse(d).root),b=ne.sep,m=h.endsWith(b)?h:h+b;return h===g?!0:l.some(p=>h===p||p.startsWith(m))};if(n.isSymbolicLink()){let d=i(r)===i(ne.parse(r).root)?r:ne.join(dt(ne.dirname(r)),ne.basename(r));if(c(d))throw new Error(`Refusing to unlink protected symlink path: ${d}`);let h=ne.basename(d).toLowerCase(),g=ne.resolve(o,".gemini","config","plugins","agy-stickers"),b=ne.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),m=t==="plugin"?i(d)===i(g):i(d)===i(b),p=!1;if(t==="plugin"){let w=ne.join(r,"plugin.json");if(K.existsSync(w))try{p=JSON.parse(K.readFileSync(w,"utf8"))?.name==="agy-stickers"}catch{}}else if(t==="data"){let w=ne.join(r,"library.json");if(p=K.existsSync(ne.join(r,"desktop-state.json")),!p&&K.existsSync(w))try{p=Array.isArray(JSON.parse(K.readFileSync(w,"utf8"))?.stickers)}catch{}}if(h!=="agy-stickers"&&!m&&!p)throw new Error(`Refusing to unlink "${d}": not a recognized agy-stickers ${t} path`);return}let f=dt(r);if(c(f))throw new Error(`Refusing to recursively remove protected path: ${f}`);let u=ne.basename(f).toLowerCase();if(t==="plugin"){let d=!1,h=ne.join(f,"plugin.json");if(K.existsSync(h))try{d=JSON.parse(K.readFileSync(h,"utf8"))?.name==="agy-stickers"}catch{}if(u!=="agy-stickers"&&!d)throw new Error(`Refusing to remove "${f}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let d=ne.join(f,"library.json"),h=K.existsSync(ne.join(f,"desktop-state.json"));if(!h&&K.existsSync(d))try{h=Array.isArray(JSON.parse(K.readFileSync(d,"utf8"))?.stickers)}catch{}let g=ne.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),b=i(f)===i(g);if(u!=="agy-stickers"&&!h&&!b)throw new Error(`Refusing to purge "${f}": not a recognized agy-stickers data directory`)}}function Pc(e){return Ur(e||Lt(),Lt())}function zn(e,t){return!!t||Pc(e)}function Fo(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,configPath:i,lang:s}={}){let o=tr[ze(s)],a=ne.resolve(e||Lt()),l=zn(a,i),c=Gn(a);if(c?(Mo(a,"plugin"),c.isSymbolicLink()?Io(a):K.rmSync(a,{recursive:!0,force:!0}),console.log(o.uninstalledDir(a))):console.log(o.notInstalled(a)),l)try{Hn(Pr(i),!1)}catch{}let f=it(n),u=Gn(f);r?u&&(Mo(f,"data"),u.isSymbolicLink()?Io(f):K.rmSync(f,{recursive:!0,force:!0}),console.log(o.purgedData(f))):K.existsSync(f)&&(console.log(o.keptData(f)),!t&&K.existsSync(ne.join(f,"desktop-state.json"))&&console.log(o.desktopStillActive))}async function Dc({targetDir:e,target:t,dataDir:r,configPath:n,purgeFlag:i,keepDataFlag:s,lang:o}={}){let a=tr[ze(o)],l=!1,c=Qt({target:t,dataDir:r});if(c.found&&c.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Or(a.qUninstDesktop,!0))){let d=Zt("uninstall",{target:t||c.target,dataDir:r,restart:process.platform==="win32"});console.log(d.changed?a.desktopRestored(d.target):a.desktopAlreadyStock(d.target)),l=!0}let f=it(r),u=!1;i?u=!0:!s&&K.existsSync(f)&&process.stdin.isTTY&&(u=await Or(a.qPurgeData(f),!0)),Fo(e,{silentDesktopHint:l,purgeData:u,dataDir:r,configPath:n,lang:o})}function Ke(e,t="",r=!1){if(e===void 0)return r;if(e===!0||e===!1)return e;let n=String(e).trim().toLowerCase();if(n==="true"||n==="1"||n==="yes"||n==="on")return!0;if(n==="false"||n==="0"||n==="no"||n==="off"||n==="")return!1;throw new Error(`Invalid boolean value for --${t}: "${e}"`)}function Pr(e){return ne.resolve(e||ne.join($n.homedir(),".gemini","config","config.json"))}function Bo(e){let t=ne.resolve(e||Lt()),r=ne.join(t,"plugin.json");if(!K.existsSync(r))throw new Error(`Plugin is not installed at "${t}". Run "node dist/cli.mjs install" first.`);let n=null;try{n=JSON.parse(K.readFileSync(r,"utf8"))}catch{}if(n?.name!=="agy-stickers")throw new Error(`Refusing operation on "${t}": not a recognized agy-stickers plugin directory`);return t}var er="agy-stickers/agy_stickers";function No(e){if(!K.existsSync(e))return{exists:!1,data:{},valid:!0};try{let t=JSON.parse(K.readFileSync(e,"utf8"));return!t||typeof t!="object"||Array.isArray(t)?{exists:!0,data:null,valid:!1}:{exists:!0,data:t,valid:!0}}catch{return{exists:!0,data:null,valid:!1}}}function Hn(e,t){let r=No(e);if(!r.valid)throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${e}`);let n=r.data||{};return t?((!n.sidecars||typeof n.sidecars!="object"||Array.isArray(n.sidecars))&&(n.sidecars={}),n.sidecars[er]={...n.sidecars[er]||{},enabled:!0},Ie(e,JSON.stringify(n,null,2)+`
`),!0):n.sidecars&&typeof n.sidecars=="object"&&Object.prototype.hasOwnProperty.call(n.sidecars,er)?(delete n.sidecars[er],Ie(e,JSON.stringify(n,null,2)+`
`),!0):!1}function qn(e){let t=ne.resolve(e||Lt());return{dest:t,dir:ne.join(t,"sidecars","agy_stickers"),file:ne.join(t,"sidecars","agy_stickers","sidecar.json")}}function Ro(e,{configPath:t}={}){let r=Lo(),n=Bo(e),{dir:i,file:s}=qn(n),o=[ne.join(n,"assets","sidecar.template.json"),ne.join(r,"assets","sidecar.template.json")].find(l=>K.existsSync(l));if(!o)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");K.mkdirSync(i,{recursive:!0});let a=JSON.parse(K.readFileSync(o,"utf8"));return a&&typeof a=="object"&&a.command==="node"&&(a.command=Po()),K.writeFileSync(s,JSON.stringify(a,null,2)+`
`,"utf8"),zn(n,t)&&Hn(Pr(t),!0),s}function Fc(e,{configPath:t}={}){let r=Bo(e),{dir:n,file:i}=qn(r),s=zn(r,t)?Hn(Pr(t),!1):!1,o=!1;K.existsSync(i)&&(K.unlinkSync(i),o=!0);try{K.existsSync(n)&&K.readdirSync(n).length===0&&K.rmdirSync(n)}catch{}let a=ne.join(r,"sidecars");try{K.existsSync(a)&&K.readdirSync(a).length===0&&K.rmdirSync(a)}catch{}return{removed:o||s,dest:i}}async function Bc({targetDir:e,target:t,dataDir:r,configPath:n}={}){let{file:i}=qn(e),s=K.existsSync(i),o=Pr(n),a=No(o),l=!!(a.valid&&a.data?.sidecars?.[er]?.enabled===!0),c=Co({portFile:Un()}),f=!1;if(c.port)try{await To(c.port,{timeoutMs:800}),f=!0}catch{}let u=Qt({target:t,dataDir:r});return{installed:s,enabledInConfig:l,enabled:s&&l,sidecarConfigPath:i,globalConfigPath:o,devToolsPortFile:c.portFile,devToolsPort:c.port,portSource:c.source,cdpReachable:f,asarInstalled:!!u.installed}}var ft=e=>console.log(JSON.stringify(e,null,2));async function Nc(){if((Number(String(process.versions?.node||"0").split(".")[0])||0)<20)throw new Error(`Node.js 20+ is required (found v${process.versions?.node||"unknown"}). Please upgrade from https://nodejs.org/`);let{pos:t,flags:r}=Ic(process.argv.slice(2)),n=t[0],i=r.lang,s=tr[ze(i)];if(!n||n==="help"||r.help)return console.log(s.help);let o=r["data-dir"];if(n==="install")return Ke(r.interactive,"interactive")?Oc({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,coreOnly:Ke(r["core-only"],"core-only"),lang:i}):Do(r.dir,{lang:i,dataDir:o});if(n==="uninstall")return Ke(r.interactive,"interactive")?Dc({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,purgeFlag:Ke(r.purge,"purge"),keepDataFlag:Ke(r["keep-data"],"keep-data"),lang:i}):Fo(r.dir,{purgeData:Ke(r.purge,"purge"),dataDir:o,configPath:r.config,lang:i});if(n==="desktop"){let l=t[1],c=r.target,f=Ke(r.restart,"restart");if(l==="install"||l==="uninstall"){let u=Zt(l,{target:c,dataDir:o,restart:f}),d=l==="install"?u.changed?s.desktopWritten(u.target):s.desktopUpToDate(u.target):u.changed?s.desktopRestored(u.target):s.desktopAlreadyStock(u.target);console.log(d),f||console.log(s.restartHint);return}if(l==="status")return ft(Qt({target:c,dataDir:o}));if(l==="watch")return void _o({target:c,dataDir:o});if(l==="sidecar-enable"){let u=Ro(r.dir,{configPath:r.config});return console.log(s.sidecarEnabled(u))}if(l==="sidecar-disable"){let u=Fc(r.dir,{configPath:r.config});return console.log(u.removed?s.sidecarDisabled(u.dest):s.sidecarNotEnabled(u.dest))}if(l==="sidecar-status")return ft(await Bc({targetDir:r.dir,target:c,dataDir:o,configPath:r.config}));throw new Error(`Unknown desktop subcommand: ${l}`)}if(n==="doctor"){let l=Ke(r.repair,"repair"),c=new gt(o,{createDirs:l}).doctor({repair:l});ft(c),c.healthy||(process.exitCode=1);return}if(n==="stats"){let l=new gt(o,{createDirs:!1});return ft({dataDir:l.dataDir,...l.stats()})}let a=new gt(o);if(n==="import-folder"){if(!t[1])throw new Error("Please specify a local folder path");return ft(no(a,t[1],{recursive:!Ke(r["no-recursive"],"no-recursive"),dedupePerceptual:!Ke(r["no-dedupe"],"no-dedupe"),limit:Number(r.limit)||300}))}if(n==="import-pack"){if(!t[1])throw new Error("Please specify a ZIP pack path");return ft(to(a,K.readFileSync(ne.resolve(t[1]))))}if(n==="export-pack")return ft(eo(a,{outPath:r.out}));if(n==="auto-tag"){let l=await fo(a,{provider:r.provider||(r["env-key"]?"":"gemini"),keySource:r["env-key"]?"env":Ke(r["no-key"],"no-key")?"none":"auto",envKeyName:r["env-key"]||"",apiKey:r["api-key"],baseUrl:r["base-url"],model:r.model,lang:ze(i),batchSize:Number(r["batch-size"])||16,onProgress:c=>console.log(s.batchProgress(c))});ft(l),(l.errors.length>0||l.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${n}`)}Nc().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
