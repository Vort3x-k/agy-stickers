#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var Eo=Object.create;var Xn=Object.defineProperty;var _o=Object.getOwnPropertyDescriptor;var Ao=Object.getOwnPropertyNames;var Co=Object.getPrototypeOf,To=Object.prototype.hasOwnProperty;var Pe=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var be=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Io=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Ao(t))!To.call(e,i)&&i!==r&&Xn(e,i,{get:()=>t[i],enumerable:!(n=_o(t,i))||n.enumerable});return e};var Pr=(e,t,r)=>(r=e!=null?Eo(Co(e)):{},Io(t||!e||!e.__esModule?Xn(r,"default",{value:e,enumerable:!0}):r,e));var tn=be((Cc,vi)=>{"use strict";var la=Pe("util"),xi=Pe("stream"),Ye=vi.exports=function(){xi.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};la.inherits(Ye,xi);Ye.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};Ye.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};Ye.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};Ye.prototype.destroySoon=Ye.prototype.end;Ye.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};Ye.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};Ye.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};Ye.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};Ye.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var nn=be(rn=>{"use strict";var it=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];rn.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,o=(t-i)/8;for(let a=0;a<it.length;a++){let l=it[a],c=s*l.x.length,d=o*l.y.length;for(let f=0;f<l.x.length&&l.x[f]<n;f++)c++;for(let f=0;f<l.y.length&&l.y[f]<i;f++)d++;c>0&&d>0&&r.push({width:c,height:d,index:a})}return r};rn.getInterlaceIterator=function(e){return function(t,r,n){let i=t%it[n].x.length,s=(t-i)/it[n].x.length*8+it[n].x[i],o=r%it[n].y.length,a=(r-o)/it[n].y.length*8+it[n].y[o];return s*4+a*e*4}}});var sn=be((Ic,wi)=>{"use strict";wi.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),o=Math.abs(i-r),a=Math.abs(i-n);return s<=o&&s<=a?t:o<=a?r:n}});var on=be((Mc,ki)=>{"use strict";var ca=nn(),fa=sn();function bi(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var St=ki.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,o=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let a=ca.getImagePasses(r,n);for(let l=0;l<a.length;l++)this._images.push({byteWidth:bi(a[l].width,s,o),height:a[l].height,lineIndex:0})}else this._images.push({byteWidth:bi(r,s,o),height:n,lineIndex:0});o===8?this._xComparison=s:o===16?this._xComparison=s*2:this._xComparison=1};St.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};St.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let o=e[1+s],a=s>i?t[s-n]:0;t[s]=o+a}};St.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],o=n?n[i]:0;t[i]=s+o}};St.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],l=s?s[o]:0,c=o>i?t[o-n]:0,d=Math.floor((c+l)/2);t[o]=a+d}};St.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],l=s?s[o]:0,c=o>i?t[o-n]:0,d=o>i&&s?s[o-n]:0,f=fa(c,l,d);t[o]=a+f}};St.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var _i=be((Lc,Ei)=>{"use strict";var da=Pe("util"),Si=tn(),ua=on(),ha=Ei.exports=function(e){Si.call(this);let t=[],r=this;this._filter=new ua(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};da.inherits(ha,Si)});var Et=be((Pc,Ai)=>{"use strict";Ai.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var cn=be((Oc,Ci)=>{"use strict";var an=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;an[e]=t}})();var ln=Ci.exports=function(){this._crc=-1};ln.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=an[(this._crc^e[t])&255]^this._crc>>>8;return!0};ln.prototype.crc32=function(){return this._crc^-1};ln.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=an[(t^e[r])&255]^t>>>8;return t^-1}});var fn=be((Dc,Ti)=>{"use strict";var Te=Et(),pa=cn(),Ie=Ti.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Te.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Te.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Te.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Te.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Te.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Te.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Ie.prototype.start=function(){this.read(Te.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Ie.prototype._parseSignature=function(e){let t=Te.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Ie.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Te.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new pa,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Ie.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Ie.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Ie.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Ie.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Ie.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],o=e[11],a=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Te.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(o!==0){this.error(new Error("Unsupported filter method"));return}if(a!==0&&a!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let l=Te.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!a,palette:!!(i&Te.COLORTYPE_PALETTE),color:!!(i&Te.COLORTYPE_COLOR),alpha:!!(i&Te.COLORTYPE_ALPHA),bpp:l,colorType:i}),this._handleChunkEnd()};Ie.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Ie.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Ie.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Ie.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Te.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Te.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Te.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Ie.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Ie.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Te.GAMMA_DIVISION),this._handleChunkEnd()};Ie.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Ie.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Te.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Ie.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Ie.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var dn=be(Mi=>{"use strict";var Ii=nn(),ga=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],ma=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function ya(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let o,a,l,c,d,f,u,h;switch(t){default:throw new Error("unrecognised depth");case 16:u=e[n],n++,r.push((s<<8)+u);break;case 4:u=s&15,h=s>>4,r.push(h,u);break;case 2:d=s&3,f=s>>2&3,u=s>>4&3,h=s>>6&3,r.push(h,u,f,d);break;case 1:o=s&1,a=s>>1&1,l=s>>2&1,c=s>>3&1,d=s>>4&1,f=s>>5&1,u=s>>6&1,h=s>>7&1,r.push(h,u,f,d,c,l,a,o);break}}return{get:function(s){for(;r.length<s;)i();let o=r.slice(0,s);return r=r.slice(s),o},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function xa(e,t,r,n,i,s){let o=e.width,a=e.height,l=e.index;for(let c=0;c<a;c++)for(let d=0;d<o;d++){let f=r(d,c,l);ga[n](t,i,f,s),s+=n}return s}function va(e,t,r,n,i,s){let o=e.width,a=e.height,l=e.index;for(let c=0;c<a;c++){for(let d=0;d<o;d++){let f=i.get(n),u=r(d,c,l);ma[n](t,f,u,s)}i.resetAfterLine()}}Mi.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,o=t.interlace,a;i!==8&&(a=ya(e,i));let l;i<=8?l=Buffer.alloc(r*n*4):l=new Uint16Array(r*n*4);let c=Math.pow(2,i)-1,d=0,f,u;if(o)f=Ii.getImagePasses(r,n),u=Ii.getInterlaceIterator(r,n);else{let h=0;u=function(){let g=h;return h+=4,g},f=[{width:r,height:n}]}for(let h=0;h<f.length;h++)i===8?d=xa(f[h],l,u,s,e,d):va(f[h],l,u,s,a,c);if(i===8){if(d!==e.length)throw new Error("extra data found")}else a.end();return l}});var un=be((Fc,Li)=>{"use strict";function wa(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let l=i[e[s]];if(!l)throw new Error("index "+e[s]+" not in palette");for(let c=0;c<4;c++)t[s+c]=l[c];s+=4}}function ba(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let l=!1;if(i.length===1?i[0]===e[s]&&(l=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(l=!0),l)for(let c=0;c<4;c++)t[s+c]=0;s+=4}}function ka(e,t,r,n,i){let s=255,o=Math.pow(2,i)-1,a=0;for(let l=0;l<n;l++)for(let c=0;c<r;c++){for(let d=0;d<4;d++)t[a+d]=Math.floor(e[a+d]*s/o+.5);a+=4}}Li.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,o=t.colorType,a=t.transColor,l=t.palette,c=e;return o===3?wa(e,c,i,s,l):(a&&ba(e,c,i,s,a),n!==8&&!r&&(n===16&&(c=Buffer.alloc(i*s*4)),ka(e,c,i,s,n))),c}});var Di=be((Rc,Oi)=>{"use strict";var Sa=Pe("util"),hn=Pe("zlib"),Pi=tn(),Ea=_i(),_a=fn(),Aa=dn(),Ca=un(),Je=Oi.exports=function(e){Pi.call(this),this._parser=new _a(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};Sa.inherits(Je,Pi);Je.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};Je.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=hn.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,hn.Z_MIN_CHUNK);this._inflate=hn.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(a){i&&s(a)}),this._filter.on("complete",this._complete.bind(this));let o=this._filter.write.bind(this._filter);this._inflate.on("data",function(a){i&&(a.length>i&&(a=a.slice(0,i)),i-=a.length,o(a))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};Je.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new Ea(this._bitmapInfo)};Je.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};Je.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};Je.prototype._simpleTransparency=function(){this._metaData.alpha=!0};Je.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};Je.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};Je.prototype._complete=function(e){if(this.errord)return;let t;try{let r=Aa.dataToBitMap(e,this._bitmapInfo);t=Ca(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var Fi=be((Nc,Bi)=>{"use strict";var ze=Et();Bi.exports=function(e,t,r,n){let i=[ze.COLORTYPE_COLOR_ALPHA,ze.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let g=(function(){let b=new ArrayBuffer(2);return new DataView(b).setInt16(0,256,!0),new Int16Array(b)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&g)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),o=255,a=ze.COLORTYPE_TO_BPP_MAP[n.inputColorType];a===4&&!n.inputHasAlpha&&(a=3);let l=ze.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(o=65535,l*=2);let c=Buffer.alloc(t*r*l),d=0,f=0,u=n.bgColor||{};u.red===void 0&&(u.red=o),u.green===void 0&&(u.green=o),u.blue===void 0&&(u.blue=o);function h(){let g,b,x,p=o;switch(n.inputColorType){case ze.COLORTYPE_COLOR_ALPHA:p=s[d+3],g=s[d],b=s[d+1],x=s[d+2];break;case ze.COLORTYPE_COLOR:g=s[d],b=s[d+1],x=s[d+2];break;case ze.COLORTYPE_ALPHA:p=s[d+1],g=s[d],b=g,x=g;break;case ze.COLORTYPE_GRAYSCALE:g=s[d],b=g,x=g;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(p/=o,g=Math.min(Math.max(Math.round((1-p)*u.red+p*g),0),o),b=Math.min(Math.max(Math.round((1-p)*u.green+p*b),0),o),x=Math.min(Math.max(Math.round((1-p)*u.blue+p*x),0),o))),{red:g,green:b,blue:x,alpha:p}}for(let g=0;g<r;g++)for(let b=0;b<t;b++){let x=h(s,d);switch(n.colorType){case ze.COLORTYPE_COLOR_ALPHA:case ze.COLORTYPE_COLOR:n.bitDepth===8?(c[f]=x.red,c[f+1]=x.green,c[f+2]=x.blue,i&&(c[f+3]=x.alpha)):(c.writeUInt16BE(x.red,f),c.writeUInt16BE(x.green,f+2),c.writeUInt16BE(x.blue,f+4),i&&c.writeUInt16BE(x.alpha,f+6));break;case ze.COLORTYPE_ALPHA:case ze.COLORTYPE_GRAYSCALE:{let p=(x.red+x.green+x.blue)/3;n.bitDepth===8?(c[f]=p,i&&(c[f+1]=x.alpha)):(c.writeUInt16BE(p,f),i&&c.writeUInt16BE(x.alpha,f+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}d+=a,f+=l}return c}});var Ui=be((Uc,Ni)=>{"use strict";var Ri=sn();function Ta(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function Ia(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function Ma(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=e[t+o]-a;n[i+o]=l}}function La(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=e[t+s]-o;i+=Math.abs(a)}return i}function Pa(e,t,r,n,i){for(let s=0;s<r;s++){let o=t>0?e[t+s-r]:0,a=e[t+s]-o;n[i+s]=a}}function Oa(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let o=t>0?e[s-r]:0,a=e[s]-o;n+=Math.abs(a)}return n}function Da(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=t>0?e[t+o-r]:0,c=e[t+o]-(a+l>>1);n[i+o]=c}}function Ba(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,l=e[t+s]-(o+a>>1);i+=Math.abs(l)}return i}function Fa(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=t>0?e[t+o-r]:0,c=t>0&&o>=s?e[t+o-(r+s)]:0,d=e[t+o]-Ri(a,l,c);n[i+o]=d}}function Ra(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,l=t>0&&s>=n?e[t+s-(r+n)]:0,c=e[t+s]-Ri(o,a,l);i+=Math.abs(c)}return i}var Na={0:Ta,1:Ma,2:Pa,3:Da,4:Fa},Ua={0:Ia,1:La,2:Oa,3:Ba,4:Ra};Ni.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let o=t*i,a=0,l=0,c=Buffer.alloc((o+1)*r),d=s[0];for(let f=0;f<r;f++){if(s.length>1){let u=1/0;for(let h=0;h<s.length;h++){let g=Ua[s[h]](e,l,o,i);g<u&&(d=s[h],u=g)}}c[a]=d,a++,Na[d](e,l,o,c,a,i),a+=o,l+=o}return c}});var pn=be((jc,ji)=>{"use strict";var Oe=Et(),ja=cn(),Ga=Fi(),$a=Ui(),za=Pe("zlib"),st=ji.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||za.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:Oe.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:Oe.COLORTYPE_COLOR_ALPHA,[Oe.COLORTYPE_GRAYSCALE,Oe.COLORTYPE_COLOR,Oe.COLORTYPE_COLOR_ALPHA,Oe.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([Oe.COLORTYPE_GRAYSCALE,Oe.COLORTYPE_COLOR,Oe.COLORTYPE_COLOR_ALPHA,Oe.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};st.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};st.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};st.prototype.filterData=function(e,t,r){let n=Ga(e,t,r,this._options),i=Oe.COLORTYPE_TO_BPP_MAP[this._options.colorType];return $a(n,t,r,this._options,i)};st.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(ja.crc32(n.slice(4,n.length-4)),n.length-4),n};st.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*Oe.GAMMA_DIVISION),0),this._packChunk(Oe.TYPE_gAMA,t)};st.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(Oe.TYPE_IHDR,r)};st.prototype.packIDAT=function(e){return this._packChunk(Oe.TYPE_IDAT,e)};st.prototype.packIEND=function(){return this._packChunk(Oe.TYPE_IEND,null)}});var Hi=be((Gc,zi)=>{"use strict";var Ha=Pe("util"),Gi=Pe("stream"),Ya=Et(),qa=pn(),$i=zi.exports=function(e){Gi.call(this);let t=e||{};this._packer=new qa(t),this._deflate=this._packer.createDeflate(),this.readable=!0};Ha.inherits($i,Gi);$i.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(Ya.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var Ji=be(($t,Vi)=>{"use strict";var Yi=Pe("assert").ok,_t=Pe("zlib"),Wa=Pe("util"),qi=Pe("buffer").kMaxLength;function pt(e){if(!(this instanceof pt))return new pt(e);e&&e.chunkSize<_t.Z_MIN_CHUNK&&(e.chunkSize=_t.Z_MIN_CHUNK),_t.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function Ka(e){return new pt(e)}function Wi(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}pt.prototype._processChunk=function(e,t,r){if(typeof r=="function")return _t.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,o=this._maxLength,a=0,l=[],c=0,d;this.on("error",function(g){d=g});function f(g,b){if(n._hadError)return;let x=s-b;if(Yi(x>=0,"have should not go down"),x>0){let p=n._buffer.slice(n._offset,n._offset+x);if(n._offset+=x,p.length>o&&(p=p.slice(0,o)),l.push(p),c+=p.length,o-=p.length,o===0)return!1}return(b===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),b===0?(a+=i-g,i=g,!0):!1}Yi(this._handle,"zlib binding closed");let u;do u=this._handle.writeSync(t,e,a,i,this._buffer,this._offset,s),u=u||this._writeState;while(!this._hadError&&f(u[0],u[1]));if(this._hadError)throw d;if(c>=qi)throw Wi(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+qi.toString(16)+" bytes");let h=Buffer.concat(l,c);return Wi(this),h};Wa.inherits(pt,_t.Inflate);function Va(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=_t.Z_FINISH),e._processChunk(t,r)}function Ki(e,t){return Va(new pt(t),e)}Vi.exports=$t=Ki;$t.Inflate=pt;$t.createInflate=Ka;$t.inflateSync=Ki});var gn=be(($c,Zi)=>{"use strict";var Xi=Zi.exports=function(e){this._buffer=e,this._reads=[]};Xi.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};Xi.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var es=be(Qi=>{"use strict";var Ja=gn(),Xa=on();Qi.process=function(e,t){let r=[],n=new Ja(e);return new Xa(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var is=be((Hc,ns)=>{"use strict";var ts=!0,rs=Pe("zlib"),Za=Ji();rs.deflateSync||(ts=!1);var Qa=gn(),el=es(),tl=fn(),rl=dn(),nl=un();ns.exports=function(e,t){if(!ts)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(_){r=_}let i;function s(_){i=_}function o(_){i.transColor=_}function a(_){i.palette=_}function l(){i.alpha=!0}let c;function d(_){c=_}let f=[];function u(_){f.push(_)}let h=new Qa(e);if(new tl(t,{read:h.read.bind(h),error:n,metadata:s,gamma:d,palette:a,transColor:o,inflateData:u,simpleTransparency:l}).start(),h.process(),r)throw r;let b=Buffer.concat(f);f.length=0;let x;if(i.interlace)x=rs.inflateSync(b);else{let m=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;x=Za(b,{chunkSize:m,maxLength:m})}if(b=null,!x||!x.length)throw new Error("bad png - invalid inflate data response");let p=el.process(x,i);b=null;let w=rl.dataToBitMap(p,i);p=null;let v=nl(w,i,t.skipRescale);return i.data=v,i.gamma=c||0,i}});var ls=be((Yc,as)=>{"use strict";var ss=!0,os=Pe("zlib");os.deflateSync||(ss=!1);var il=Et(),sl=pn();as.exports=function(e,t){if(!ss)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new sl(r),i=[];i.push(Buffer.from(il.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),o=os.deflateSync(s,n.getDeflateOptions());if(s=null,!o||!o.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(o)),i.push(n.packIEND()),Buffer.concat(i)}});var cs=be(mn=>{"use strict";var ol=is(),al=ls();mn.read=function(e,t){return ol(e,t||{})};mn.write=function(e,t){return al(e,t)}});var us=be(ds=>{"use strict";var ll=Pe("util"),fs=Pe("stream"),cl=Di(),fl=Hi(),dl=cs(),Fe=ds.PNG=function(e){fs.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new cl(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new fl(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};ll.inherits(Fe,fs);Fe.sync=dl;Fe.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Fe.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Fe.prototype.write=function(e){return this._parser.write(e),!0};Fe.prototype.end=function(e){this._parser.end(e)};Fe.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Fe.prototype._gamma=function(e){this.gamma=e};Fe.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Fe.bitblt=function(e,t,r,n,i,s,o,a){if(r|=0,n|=0,i|=0,s|=0,o|=0,a|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(o>t.width||a>t.height||o+i>t.width||a+s>t.height)throw new Error("bitblt writing outside image");for(let l=0;l<s;l++)e.data.copy(t.data,(a+l)*t.width+o<<2,(n+l)*e.width+r<<2,(n+l)*e.width+r+i<<2)};Fe.prototype.bitblt=function(e,t,r,n,i,s,o){return Fe.bitblt(this,e,t,r,n,i,s,o),this};Fe.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};Fe.prototype.adjustGamma=function(){Fe.adjustGamma(this)}});var gs=be((Kc,hr)=>{var ps=ps||function(e){return Buffer.from(e).toString("base64")};function ul(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),o=new Array(64),a=new Array(64),l,c,d,f,u=new Array(65535),h=new Array(65535),g=new Array(64),b=new Array(64),x=[],p=0,w=7,v=new Array(64),_=new Array(64),m=new Array(64),I=new Array(256),y=new Array(2048),S,A=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],C=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],M=[0,1,2,3,4,5,6,7,8,9,10,11],P=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],B=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],D=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],L=[0,1,2,3,4,5,6,7,8,9,10,11],R=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],N=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function E(T){for(var Q=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],oe=0;oe<64;oe++){var se=n((Q[oe]*T+50)/100);se<1?se=1:se>255&&(se=255),i[A[oe]]=se}for(var ce=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],fe=0;fe<64;fe++){var he=n((ce[fe]*T+50)/100);he<1?he=1:he>255&&(he=255),s[A[fe]]=he}for(var pe=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],_e=0,we=0;we<8;we++)for(var j=0;j<8;j++)o[_e]=1/(i[A[_e]]*pe[we]*pe[j]*8),a[_e]=1/(s[A[_e]]*pe[we]*pe[j]*8),_e++}function F(T,Q){for(var oe=0,se=0,ce=new Array,fe=1;fe<=16;fe++){for(var he=1;he<=T[fe];he++)ce[Q[se]]=[],ce[Q[se]][0]=oe,ce[Q[se]][1]=fe,se++,oe++;oe*=2}return ce}function q(){l=F(C,M),c=F(D,L),d=F(P,B),f=F(R,N)}function z(){for(var T=1,Q=2,oe=1;oe<=15;oe++){for(var se=T;se<Q;se++)h[32767+se]=oe,u[32767+se]=[],u[32767+se][1]=oe,u[32767+se][0]=se;for(var ce=-(Q-1);ce<=-T;ce++)h[32767+ce]=oe,u[32767+ce]=[],u[32767+ce][1]=oe,u[32767+ce][0]=Q-1+ce;T<<=1,Q<<=1}}function Y(){for(var T=0;T<256;T++)y[T]=19595*T,y[T+256>>0]=38470*T,y[T+512>>0]=7471*T+32768,y[T+768>>0]=-11059*T,y[T+1024>>0]=-21709*T,y[T+1280>>0]=32768*T+8421375,y[T+1536>>0]=-27439*T,y[T+1792>>0]=-5329*T}function $(T){for(var Q=T[0],oe=T[1]-1;oe>=0;)Q&1<<oe&&(p|=1<<w),oe--,w--,w<0&&(p==255?(k(255),k(0)):k(p),w=7,p=0)}function k(T){x.push(T)}function O(T){k(T>>8&255),k(T&255)}function K(T,Q){var oe,se,ce,fe,he,pe,_e,we,j=0,X,le=8,Se=64;for(X=0;X<le;++X){oe=T[j],se=T[j+1],ce=T[j+2],fe=T[j+3],he=T[j+4],pe=T[j+5],_e=T[j+6],we=T[j+7];var de=oe+we,ue=oe-we,xe=se+_e,ae=se-_e,ge=ce+pe,Me=ce-pe,ke=fe+he,Ge=fe-he,We=de+ke,lt=de-ke,mt=xe+ge,yt=xe-ge;T[j]=We+mt,T[j+4]=We-mt;var It=(yt+lt)*.707106781;T[j+2]=lt+It,T[j+6]=lt-It,We=Ge+Me,mt=Me+ae,yt=ae+ue;var Mt=(We-yt)*.382683433,er=.5411961*We+Mt,Lt=1.306562965*yt+Mt,Pt=mt*.707106781,Ot=ue+Pt,Dt=ue-Pt;T[j+5]=Dt+er,T[j+3]=Dt-er,T[j+1]=Ot+Lt,T[j+7]=Ot-Lt,j+=8}for(j=0,X=0;X<le;++X){oe=T[j],se=T[j+8],ce=T[j+16],fe=T[j+24],he=T[j+32],pe=T[j+40],_e=T[j+48],we=T[j+56];var Nn=oe+we,Mr=oe-we,Un=se+_e,jn=se-_e,Gn=ce+pe,$n=ce-pe,zn=fe+he,So=fe-he,Bt=Nn+zn,Lr=Nn-zn,tr=Un+Gn,rr=Un-Gn;T[j]=Bt+tr,T[j+32]=Bt-tr;var Hn=(rr+Lr)*.707106781;T[j+16]=Lr+Hn,T[j+48]=Lr-Hn,Bt=So+$n,tr=$n+jn,rr=jn+Mr;var Yn=(Bt-rr)*.382683433,qn=.5411961*Bt+Yn,Wn=1.306562965*rr+Yn,Kn=tr*.707106781,Vn=Mr+Kn,Jn=Mr-Kn;T[j+40]=Jn+qn,T[j+24]=Jn-qn,T[j+8]=Vn+Wn,T[j+56]=Vn-Wn,j++}var nr;for(X=0;X<Se;++X)nr=T[X]*Q[X],g[X]=nr>0?nr+.5|0:nr-.5|0;return g}function ee(){O(65504),O(16),k(74),k(70),k(73),k(70),k(0),k(1),k(1),k(0),O(1),O(1),k(0),k(0)}function H(T){if(T){O(65505),T[0]===69&&T[1]===120&&T[2]===105&&T[3]===102?O(T.length+2):(O(T.length+5+2),k(69),k(120),k(105),k(102),k(0));for(var Q=0;Q<T.length;Q++)k(T[Q])}}function Z(T,Q){O(65472),O(17),k(8),O(Q),O(T),k(3),k(1),k(17),k(0),k(2),k(17),k(1),k(3),k(17),k(1)}function V(){O(65499),O(132),k(0);for(var T=0;T<64;T++)k(i[T]);k(1);for(var Q=0;Q<64;Q++)k(s[Q])}function G(){O(65476),O(418),k(0);for(var T=0;T<16;T++)k(C[T+1]);for(var Q=0;Q<=11;Q++)k(M[Q]);k(16);for(var oe=0;oe<16;oe++)k(P[oe+1]);for(var se=0;se<=161;se++)k(B[se]);k(1);for(var ce=0;ce<16;ce++)k(D[ce+1]);for(var fe=0;fe<=11;fe++)k(L[fe]);k(17);for(var he=0;he<16;he++)k(R[he+1]);for(var pe=0;pe<=161;pe++)k(N[pe])}function U(T){typeof T>"u"||T.constructor!==Array||T.forEach(Q=>{if(typeof Q=="string"){O(65534);var oe=Q.length;O(oe+2);var se;for(se=0;se<oe;se++)k(Q.charCodeAt(se))}})}function ie(){O(65498),O(12),k(3),k(1),k(0),k(2),k(17),k(3),k(17),k(0),k(63),k(0)}function J(T,Q,oe,se,ce){for(var fe=ce[0],he=ce[240],pe,_e=16,we=63,j=64,X=K(T,Q),le=0;le<j;++le)b[A[le]]=X[le];var Se=b[0]-oe;oe=b[0],Se==0?$(se[0]):(pe=32767+Se,$(se[h[pe]]),$(u[pe]));for(var de=63;de>0&&b[de]==0;de--);if(de==0)return $(fe),oe;for(var ue=1,xe;ue<=de;){for(var ae=ue;b[ue]==0&&ue<=de;++ue);var ge=ue-ae;if(ge>=_e){xe=ge>>4;for(var Me=1;Me<=xe;++Me)$(he);ge=ge&15}pe=32767+b[ue],$(ce[(ge<<4)+h[pe]]),$(u[pe]),ue++}return de!=we&&$(fe),oe}function te(){for(var T=String.fromCharCode,Q=0;Q<256;Q++)I[Q]=T(Q)}this.encode=function(T,Q){var oe=new Date().getTime();Q&&Ee(Q),x=new Array,p=0,w=7,O(65496),ee(),U(T.comments),H(T.exifBuffer),V(),Z(T.width,T.height),G(),ie();var se=0,ce=0,fe=0;p=0,w=7,this.encode.displayName="_encode_";for(var he=T.data,pe=T.width,_e=T.height,we=pe*4,j=pe*3,X,le=0,Se,de,ue,xe,ae,ge,Me,ke;le<_e;){for(X=0;X<we;){for(xe=we*le+X,ae=xe,ge=-1,Me=0,ke=0;ke<64;ke++)Me=ke>>3,ge=(ke&7)*4,ae=xe+Me*we+ge,le+Me>=_e&&(ae-=we*(le+1+Me-_e)),X+ge>=we&&(ae-=X+ge-we+4),Se=he[ae++],de=he[ae++],ue=he[ae++],v[ke]=(y[Se]+y[de+256>>0]+y[ue+512>>0]>>16)-128,_[ke]=(y[Se+768>>0]+y[de+1024>>0]+y[ue+1280>>0]>>16)-128,m[ke]=(y[Se+1280>>0]+y[de+1536>>0]+y[ue+1792>>0]>>16)-128;se=J(v,o,se,l,d),ce=J(_,a,ce,c,f),fe=J(m,a,fe,c,f),X+=32}le+=8}if(w>=0){var Ge=[];Ge[1]=w+1,Ge[0]=(1<<w+1)-1,$(Ge)}if(O(65497),typeof hr>"u")return new Uint8Array(x);return Buffer.from(x);var We,lt};function Ee(T){if(T<=0&&(T=1),T>100&&(T=100),S!=T){var Q=0;T<50?Q=Math.floor(5e3/T):Q=Math.floor(200-T*2),E(Q),S=T}}function Be(){var T=new Date().getTime();e||(e=50),te(),q(),z(),Y(),Ee(e);var Q=new Date().getTime()-T}Be()}typeof hr<"u"?hr.exports=hs:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=hs);function hs(e,t){typeof t>"u"&&(t=50);var r=new ul(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var ys=be((Vc,xn)=>{var yn=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,o=1567,a=3784,l=5793,c=2896;function d(){}function f(w,v){for(var _=0,m=[],I,y,S=16;S>0&&!w[S-1];)S--;m.push({children:[],index:0});var A=m[0],C;for(I=0;I<S;I++){for(y=0;y<w[I];y++){for(A=m.pop(),A.children[A.index]=v[_];A.index>0;){if(m.length===0)throw new Error("Could not recreate Huffman Table");A=m.pop()}for(A.index++,m.push(A);m.length<=I;)m.push(C={children:[],index:0}),A.children[A.index]=C.children,A=C;_++}I+1<S&&(m.push(C={children:[],index:0}),A.children[A.index]=C.children,A=C)}return m[0].children}function u(w,v,_,m,I,y,S,A,C,M){var P=_.precision,B=_.samplesPerLine,D=_.scanLines,L=_.mcusPerLine,R=_.progressive,N=_.maxH,E=_.maxV,F=v,q=0,z=0;function Y(){if(z>0)return z--,q>>z&1;if(q=w[v++],q==255){var j=w[v++];if(j)throw new Error("unexpected marker: "+(q<<8|j).toString(16))}return z=7,q>>>7}function $(j){for(var X=j,le;(le=Y())!==null;){if(X=X[le],typeof X=="number")return X;if(typeof X!="object")throw new Error("invalid huffman sequence")}return null}function k(j){for(var X=0;j>0;){var le=Y();if(le===null)return;X=X<<1|le,j--}return X}function O(j){var X=k(j);return X>=1<<j-1?X:X+(-1<<j)+1}function K(j,X){var le=$(j.huffmanTableDC),Se=le===0?0:O(le);X[0]=j.pred+=Se;for(var de=1;de<64;){var ue=$(j.huffmanTableAC),xe=ue&15,ae=ue>>4;if(xe===0){if(ae<15)break;de+=16;continue}de+=ae;var ge=t[de];X[ge]=O(xe),de++}}function ee(j,X){var le=$(j.huffmanTableDC),Se=le===0?0:O(le)<<C;X[0]=j.pred+=Se}function H(j,X){X[0]|=Y()<<C}var Z=0;function V(j,X){if(Z>0){Z--;return}for(var le=y,Se=S;le<=Se;){var de=$(j.huffmanTableAC),ue=de&15,xe=de>>4;if(ue===0){if(xe<15){Z=k(xe)+(1<<xe)-1;break}le+=16;continue}le+=xe;var ae=t[le];X[ae]=O(ue)*(1<<C),le++}}var G=0,U;function ie(j,X){for(var le=y,Se=S,de=0;le<=Se;){var ue=t[le],xe=X[ue]<0?-1:1;switch(G){case 0:var ae=$(j.huffmanTableAC),ge=ae&15,de=ae>>4;if(ge===0)de<15?(Z=k(de)+(1<<de),G=4):(de=16,G=1);else{if(ge!==1)throw new Error("invalid ACn encoding");U=O(ge),G=de?2:3}continue;case 1:case 2:X[ue]?X[ue]+=(Y()<<C)*xe:(de--,de===0&&(G=G==2?3:0));break;case 3:X[ue]?X[ue]+=(Y()<<C)*xe:(X[ue]=U<<C,G=0);break;case 4:X[ue]&&(X[ue]+=(Y()<<C)*xe);break}le++}G===4&&(Z--,Z===0&&(G=0))}function J(j,X,le,Se,de){var ue=le/L|0,xe=le%L,ae=ue*j.v+Se,ge=xe*j.h+de;j.blocks[ae]===void 0&&M.tolerantDecoding||X(j,j.blocks[ae][ge])}function te(j,X,le){var Se=le/j.blocksPerLine|0,de=le%j.blocksPerLine;j.blocks[Se]===void 0&&M.tolerantDecoding||X(j,j.blocks[Se][de])}var Ee=m.length,Be,T,Q,oe,se,ce;R?y===0?ce=A===0?ee:H:ce=A===0?V:ie:ce=K;var fe=0,he,pe;Ee==1?pe=m[0].blocksPerLine*m[0].blocksPerColumn:pe=L*_.mcusPerColumn,I||(I=pe);for(var _e,we;fe<pe;){for(T=0;T<Ee;T++)m[T].pred=0;if(Z=0,Ee==1)for(Be=m[0],se=0;se<I;se++)te(Be,ce,fe),fe++;else for(se=0;se<I;se++){for(T=0;T<Ee;T++)for(Be=m[T],_e=Be.h,we=Be.v,Q=0;Q<we;Q++)for(oe=0;oe<_e;oe++)J(Be,ce,fe,Q,oe);if(fe++,fe===pe)break}if(fe===pe)do{if(w[v]===255&&w[v+1]!==0)break;v+=1}while(v<w.length-2);if(z=0,he=w[v]<<8|w[v+1],he<65280)throw new Error("marker was not found");if(he>=65488&&he<=65495)v+=2;else break}return v-F}function h(w,v){var _=[],m=v.blocksPerLine,I=v.blocksPerColumn,y=m<<3,S=new Int32Array(64),A=new Uint8Array(64);function C(F,q,z){var Y=v.quantizationTable,$,k,O,K,ee,H,Z,V,G,U=z,ie;for(ie=0;ie<64;ie++)U[ie]=F[ie]*Y[ie];for(ie=0;ie<8;++ie){var J=8*ie;if(U[1+J]==0&&U[2+J]==0&&U[3+J]==0&&U[4+J]==0&&U[5+J]==0&&U[6+J]==0&&U[7+J]==0){G=l*U[0+J]+512>>10,U[0+J]=G,U[1+J]=G,U[2+J]=G,U[3+J]=G,U[4+J]=G,U[5+J]=G,U[6+J]=G,U[7+J]=G;continue}$=l*U[0+J]+128>>8,k=l*U[4+J]+128>>8,O=U[2+J],K=U[6+J],ee=c*(U[1+J]-U[7+J])+128>>8,V=c*(U[1+J]+U[7+J])+128>>8,H=U[3+J]<<4,Z=U[5+J]<<4,G=$-k+1>>1,$=$+k+1>>1,k=G,G=O*a+K*o+128>>8,O=O*o-K*a+128>>8,K=G,G=ee-Z+1>>1,ee=ee+Z+1>>1,Z=G,G=V+H+1>>1,H=V-H+1>>1,V=G,G=$-K+1>>1,$=$+K+1>>1,K=G,G=k-O+1>>1,k=k+O+1>>1,O=G,G=ee*s+V*i+2048>>12,ee=ee*i-V*s+2048>>12,V=G,G=H*n+Z*r+2048>>12,H=H*r-Z*n+2048>>12,Z=G,U[0+J]=$+V,U[7+J]=$-V,U[1+J]=k+Z,U[6+J]=k-Z,U[2+J]=O+H,U[5+J]=O-H,U[3+J]=K+ee,U[4+J]=K-ee}for(ie=0;ie<8;++ie){var te=ie;if(U[8+te]==0&&U[16+te]==0&&U[24+te]==0&&U[32+te]==0&&U[40+te]==0&&U[48+te]==0&&U[56+te]==0){G=l*z[ie+0]+8192>>14,U[0+te]=G,U[8+te]=G,U[16+te]=G,U[24+te]=G,U[32+te]=G,U[40+te]=G,U[48+te]=G,U[56+te]=G;continue}$=l*U[0+te]+2048>>12,k=l*U[32+te]+2048>>12,O=U[16+te],K=U[48+te],ee=c*(U[8+te]-U[56+te])+2048>>12,V=c*(U[8+te]+U[56+te])+2048>>12,H=U[24+te],Z=U[40+te],G=$-k+1>>1,$=$+k+1>>1,k=G,G=O*a+K*o+2048>>12,O=O*o-K*a+2048>>12,K=G,G=ee-Z+1>>1,ee=ee+Z+1>>1,Z=G,G=V+H+1>>1,H=V-H+1>>1,V=G,G=$-K+1>>1,$=$+K+1>>1,K=G,G=k-O+1>>1,k=k+O+1>>1,O=G,G=ee*s+V*i+2048>>12,ee=ee*i-V*s+2048>>12,V=G,G=H*n+Z*r+2048>>12,H=H*r-Z*n+2048>>12,Z=G,U[0+te]=$+V,U[56+te]=$-V,U[8+te]=k+Z,U[48+te]=k-Z,U[16+te]=O+H,U[40+te]=O-H,U[24+te]=K+ee,U[32+te]=K-ee}for(ie=0;ie<64;++ie){var Ee=128+(U[ie]+8>>4);q[ie]=Ee<0?0:Ee>255?255:Ee}}p(y*I*8);for(var M,P,B=0;B<I;B++){var D=B<<3;for(M=0;M<8;M++)_.push(new Uint8Array(y));for(var L=0;L<m;L++){C(v.blocks[B][L],A,S);var R=0,N=L<<3;for(P=0;P<8;P++){var E=_[D+P];for(M=0;M<8;M++)E[N+M]=A[R++]}}}return _}function g(w){return w<0?0:w>255?255:w}d.prototype={load:function(v){var _=new XMLHttpRequest;_.open("GET",v,!0),_.responseType="arraybuffer",_.onload=(function(){var m=new Uint8Array(_.response||_.mozResponseArrayBuffer);this.parse(m),this.onload&&this.onload()}).bind(this),_.send(null)},parse:function(v){var _=this.opts.maxResolutionInMP*1e3*1e3,m=0,I=v.length;function y(){var ae=v[m]<<8|v[m+1];return m+=2,ae}function S(){var ae=y(),ge=v.subarray(m,m+ae-2);return m+=ge.length,ge}function A(ae){var ge=1,Me=1,ke,Ge;for(Ge in ae.components)ae.components.hasOwnProperty(Ge)&&(ke=ae.components[Ge],ge<ke.h&&(ge=ke.h),Me<ke.v&&(Me=ke.v));var We=Math.ceil(ae.samplesPerLine/8/ge),lt=Math.ceil(ae.scanLines/8/Me);for(Ge in ae.components)if(ae.components.hasOwnProperty(Ge)){ke=ae.components[Ge];var mt=Math.ceil(Math.ceil(ae.samplesPerLine/8)*ke.h/ge),yt=Math.ceil(Math.ceil(ae.scanLines/8)*ke.v/Me),It=We*ke.h,Mt=lt*ke.v,er=Mt*It,Lt=[];p(er*256);for(var Pt=0;Pt<Mt;Pt++){for(var Ot=[],Dt=0;Dt<It;Dt++)Ot.push(new Int32Array(64));Lt.push(Ot)}ke.blocksPerLine=mt,ke.blocksPerColumn=yt,ke.blocks=Lt}ae.maxH=ge,ae.maxV=Me,ae.mcusPerLine=We,ae.mcusPerColumn=lt}var C=null,M=null,P=null,B,D,L=[],R=[],N=[],E=[],F=y(),q=-1;if(this.comments=[],F!=65496)throw new Error("SOI not found");for(F=y();F!=65497;){var z,Y,$;switch(F){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var k=S();if(F===65534){var O=String.fromCharCode.apply(null,k);this.comments.push(O)}F===65504&&k[0]===74&&k[1]===70&&k[2]===73&&k[3]===70&&k[4]===0&&(C={version:{major:k[5],minor:k[6]},densityUnits:k[7],xDensity:k[8]<<8|k[9],yDensity:k[10]<<8|k[11],thumbWidth:k[12],thumbHeight:k[13],thumbData:k.subarray(14,14+3*k[12]*k[13])}),F===65505&&k[0]===69&&k[1]===120&&k[2]===105&&k[3]===102&&k[4]===0&&(this.exifBuffer=k.subarray(5,k.length)),F===65518&&k[0]===65&&k[1]===100&&k[2]===111&&k[3]===98&&k[4]===101&&k[5]===0&&(M={version:k[6],flags0:k[7]<<8|k[8],flags1:k[9]<<8|k[10],transformCode:k[11]});break;case 65499:for(var K=y(),ee=K+m-2;m<ee;){var H=v[m++];p(256);var Z=new Int32Array(64);if(H>>4===0)for(Y=0;Y<64;Y++){var V=t[Y];Z[V]=v[m++]}else if(H>>4===1)for(Y=0;Y<64;Y++){var V=t[Y];Z[V]=y()}else throw new Error("DQT: invalid table spec");L[H&15]=Z}break;case 65472:case 65473:case 65474:y(),B={},B.extended=F===65473,B.progressive=F===65474,B.precision=v[m++],B.scanLines=y(),B.samplesPerLine=y(),B.components={},B.componentsOrder=[];var G=B.scanLines*B.samplesPerLine;if(G>_){var U=Math.ceil((G-_)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${U}MP`)}var ie=v[m++],J,te=0,Ee=0;for(z=0;z<ie;z++){J=v[m];var Be=v[m+1]>>4,T=v[m+1]&15,Q=v[m+2];if(Be<=0||T<=0)throw new Error("Invalid sampling factor, expected values above 0");B.componentsOrder.push(J),B.components[J]={h:Be,v:T,quantizationIdx:Q},m+=3}A(B),R.push(B);break;case 65476:var oe=y();for(z=2;z<oe;){var se=v[m++],ce=new Uint8Array(16),fe=0;for(Y=0;Y<16;Y++,m++)fe+=ce[Y]=v[m];p(16+fe);var he=new Uint8Array(fe);for(Y=0;Y<fe;Y++,m++)he[Y]=v[m];z+=17+fe,(se>>4===0?E:N)[se&15]=f(ce,he)}break;case 65501:y(),D=y();break;case 65500:y(),y();break;case 65498:var pe=y(),_e=v[m++],we=[],j;for(z=0;z<_e;z++){j=B.components[v[m++]];var X=v[m++];j.huffmanTableDC=E[X>>4],j.huffmanTableAC=N[X&15],we.push(j)}var le=v[m++],Se=v[m++],de=v[m++],ue=u(v,m,B,we,D,le,Se,de>>4,de&15,this.opts);m+=ue;break;case 65535:v[m]!==255&&m--;break;default:if(v[m-3]==255&&v[m-2]>=192&&v[m-2]<=254){m-=3;break}else if(F===224||F==225){if(q!==-1)throw new Error(`first unknown JPEG marker at offset ${q.toString(16)}, second unknown JPEG marker ${F.toString(16)} at offset ${(m-1).toString(16)}`);q=m-1;let ae=y();if(v[m+ae-2]===255){m+=ae-2;break}}throw new Error("unknown JPEG marker "+F.toString(16))}F=y()}if(R.length!=1)throw new Error("only single frame JPEGs supported");for(var z=0;z<R.length;z++){var xe=R[z].components;for(var Y in xe)xe[Y].quantizationTable=L[xe[Y].quantizationIdx],delete xe[Y].quantizationIdx}this.width=B.samplesPerLine,this.height=B.scanLines,this.jfif=C,this.adobe=M,this.components=[];for(var z=0;z<B.componentsOrder.length;z++){var j=B.components[B.componentsOrder[z]];this.components.push({lines:h(B,j),scaleX:j.h/B.maxH,scaleY:j.v/B.maxV})}},getData:function(v,_){var m=this.width/v,I=this.height/_,y,S,A,C,M,P,B,D,L,R,N=0,E,F,q,z,Y,$,k,O,K,ee,H,Z=v*_*this.components.length;p(Z);var V=new Uint8Array(Z);switch(this.components.length){case 1:for(y=this.components[0],R=0;R<_;R++)for(M=y.lines[0|R*y.scaleY*I],L=0;L<v;L++)E=M[0|L*y.scaleX*m],V[N++]=E;break;case 2:for(y=this.components[0],S=this.components[1],R=0;R<_;R++)for(M=y.lines[0|R*y.scaleY*I],P=S.lines[0|R*S.scaleY*I],L=0;L<v;L++)E=M[0|L*y.scaleX*m],V[N++]=E,E=P[0|L*S.scaleX*m],V[N++]=E;break;case 3:for(H=!0,this.adobe&&this.adobe.transformCode?H=!0:typeof this.opts.colorTransform<"u"&&(H=!!this.opts.colorTransform),y=this.components[0],S=this.components[1],A=this.components[2],R=0;R<_;R++)for(M=y.lines[0|R*y.scaleY*I],P=S.lines[0|R*S.scaleY*I],B=A.lines[0|R*A.scaleY*I],L=0;L<v;L++)H?(E=M[0|L*y.scaleX*m],F=P[0|L*S.scaleX*m],q=B[0|L*A.scaleX*m],O=g(E+1.402*(q-128)),K=g(E-.3441363*(F-128)-.71413636*(q-128)),ee=g(E+1.772*(F-128))):(O=M[0|L*y.scaleX*m],K=P[0|L*S.scaleX*m],ee=B[0|L*A.scaleX*m]),V[N++]=O,V[N++]=K,V[N++]=ee;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(H=!1,this.adobe&&this.adobe.transformCode?H=!0:typeof this.opts.colorTransform<"u"&&(H=!!this.opts.colorTransform),y=this.components[0],S=this.components[1],A=this.components[2],C=this.components[3],R=0;R<_;R++)for(M=y.lines[0|R*y.scaleY*I],P=S.lines[0|R*S.scaleY*I],B=A.lines[0|R*A.scaleY*I],D=C.lines[0|R*C.scaleY*I],L=0;L<v;L++)H?(E=M[0|L*y.scaleX*m],F=P[0|L*S.scaleX*m],q=B[0|L*A.scaleX*m],z=D[0|L*C.scaleX*m],Y=255-g(E+1.402*(q-128)),$=255-g(E-.3441363*(F-128)-.71413636*(q-128)),k=255-g(E+1.772*(F-128))):(Y=M[0|L*y.scaleX*m],$=P[0|L*S.scaleX*m],k=B[0|L*A.scaleX*m],z=D[0|L*C.scaleX*m]),V[N++]=255-Y,V[N++]=255-$,V[N++]=255-k,V[N++]=255-z;break;default:throw new Error("Unsupported color mode")}return V},copyToImageData:function(v,_){var m=v.width,I=v.height,y=v.data,S=this.getData(m,I),A=0,C=0,M,P,B,D,L,R,N,E,F;switch(this.components.length){case 1:for(P=0;P<I;P++)for(M=0;M<m;M++)B=S[A++],y[C++]=B,y[C++]=B,y[C++]=B,_&&(y[C++]=255);break;case 3:for(P=0;P<I;P++)for(M=0;M<m;M++)N=S[A++],E=S[A++],F=S[A++],y[C++]=N,y[C++]=E,y[C++]=F,_&&(y[C++]=255);break;case 4:for(P=0;P<I;P++)for(M=0;M<m;M++)L=S[A++],R=S[A++],B=S[A++],D=S[A++],N=255-g(L*(1-D/255)+D),E=255-g(R*(1-D/255)+D),F=255-g(B*(1-D/255)+D),y[C++]=N,y[C++]=E,y[C++]=F,_&&(y[C++]=255);break;default:throw new Error("Unsupported color mode")}}};var b=0,x=0;function p(w=0){var v=b+w;if(v>x){var _=Math.ceil((v-x)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${_}MB`)}b=v}return d.resetMaxMemoryUsage=function(w){b=0,x=w},d.getBytesAllocated=function(){return b},d.requestMemoryAllocation=p,d})();typeof xn<"u"?xn.exports=ms:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=ms);function ms(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new yn;s.opts=n,yn.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var o=n.formatAsRGBA?4:3,a=s.width*s.height*o;try{yn.requestMemoryAllocation(a);var l={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(a):Buffer.alloc(a)};s.comments.length>0&&(l.comments=s.comments)}catch(c){throw c instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+a):c instanceof ReferenceError&&c.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):c}return s.copyToImageData(l,n.formatAsRGBA),l}});var vs=be((Jc,xs)=>{var hl=gs(),pl=ys();xs.exports={encode:hl,decode:pl}});var bs=be(vn=>{"use strict";function gl(e,t,r,s){var i=0,s=s===void 0?{}:s,o=s.loop===void 0?null:s.loop,a=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function l(x){var p=x.length;if(p<2||p>256||p&p-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return p}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var c=0,d=0;if(a!==null){for(var f=l(a);f>>=1;)++c;if(f=1<<c,--c,s.background!==void 0){if(d=s.background,d>=f)throw new Error("Background index out of range.");if(d===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(a!==null?128:0)|c,e[i++]=d,e[i++]=0,a!==null)for(var u=0,h=a.length;u<h;++u){var g=a[u];e[i++]=g>>16&255,e[i++]=g>>8&255,e[i++]=g&255}if(o!==null){if(o<0||o>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=o&255,e[i++]=o>>8&255,e[i++]=0}var b=!1;this.addFrame=function(x,p,w,v,_,m){if(b===!0&&(--i,b=!1),m=m===void 0?{}:m,x<0||p<0||x>65535||p>65535)throw new Error("x/y invalid.");if(w<=0||v<=0||w>65535||v>65535)throw new Error("Width/Height invalid.");if(_.length<w*v)throw new Error("Not enough pixels for the frame size.");var I=!0,y=m.palette;if(y==null&&(I=!1,y=a),y==null)throw new Error("Must supply either a local or global palette.");for(var S=l(y),A=0;S>>=1;)++A;S=1<<A;var C=m.delay===void 0?0:m.delay,M=m.disposal===void 0?0:m.disposal;if(M<0||M>3)throw new Error("Disposal out of range.");var P=!1,B=0;if(m.transparent!==void 0&&m.transparent!==null&&(P=!0,B=m.transparent,B<0||B>=S))throw new Error("Transparent color index.");if((M!==0||P||C!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=M<<2|(P===!0?1:0),e[i++]=C&255,e[i++]=C>>8&255,e[i++]=B,e[i++]=0),e[i++]=44,e[i++]=x&255,e[i++]=x>>8&255,e[i++]=p&255,e[i++]=p>>8&255,e[i++]=w&255,e[i++]=w>>8&255,e[i++]=v&255,e[i++]=v>>8&255,e[i++]=I===!0?128|A-1:0,I===!0)for(var D=0,L=y.length;D<L;++D){var R=y[D];e[i++]=R>>16&255,e[i++]=R>>8&255,e[i++]=R&255}return i=ml(e,i,A<2?2:A,_),i},this.end=function(){return b===!1&&(e[i++]=59,b=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(x){e=x},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(x){i=x}}function ml(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,o=s-1,a=s+1,l=a+1,c=r+1,d=0,f=0;function u(m){for(;d>=m;)e[t++]=f&255,f>>=8,d-=8,t===i+256&&(e[i]=255,i=t++)}function h(m){f|=m<<d,d+=c,u(8)}var g=n[0]&o,b={};h(s);for(var x=1,p=n.length;x<p;++x){var w=n[x]&o,v=g<<8|w,_=b[v];if(_===void 0){for(f|=g<<d,d+=c;d>=8;)e[t++]=f&255,f>>=8,d-=8,t===i+256&&(e[i]=255,i=t++);l===4096?(h(s),l=a+1,c=r+1,b={}):(l>=1<<c&&++c,b[v]=l++),g=w}else g=_}return h(g),h(a),u(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function yl(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,o=i&7,a=1<<o+1,l=e[t++];e[t++];var c=null,d=null;s&&(c=t,d=a,t+=a*3);var f=!0,u=[],h=0,g=null,b=0,x=null;for(this.width=r,this.height=n;f&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,x=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var w=e[t++];h=e[t++]|e[t++]<<8,g=e[t++],(w&1)===0&&(g=null),b=w>>2&7,t++;break;case 254:for(;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var v=e[t++]|e[t++]<<8,_=e[t++]|e[t++]<<8,m=e[t++]|e[t++]<<8,I=e[t++]|e[t++]<<8,y=e[t++],S=y>>7,A=y>>6&1,C=y&7,M=1<<C+1,P=c,B=d,D=!1;if(S){var D=!0;P=t,B=M,t+=M*3}var L=t;for(t++;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}u.push({x:v,y:_,width:m,height:I,has_local_palette:D,palette_offset:P,palette_size:B,data_offset:L,data_length:t-L,transparent_index:g,interlaced:!!A,delay:h,disposal:b});break;case 59:f=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return u.length},this.loopCount=function(){return x},this.frameInfo=function(R){if(R<0||R>=u.length)throw new Error("Frame index out of range.");return u[R]},this.decodeAndBlitFrameBGRA=function(R,N){var E=this.frameInfo(R),F=E.width*E.height,q=new Uint8Array(F);ws(e,E.data_offset,q,F);var z=E.palette_offset,Y=E.transparent_index;Y===null&&(Y=256);var $=E.width,k=r-$,O=$,K=(E.y*r+E.x)*4,ee=((E.y+E.height)*r+E.x)*4,H=K,Z=k*4;E.interlaced===!0&&(Z+=r*4*7);for(var V=8,G=0,U=q.length;G<U;++G){var ie=q[G];if(O===0&&(H+=Z,O=$,H>=ee&&(Z=k*4+r*4*(V-1),H=K+($+k)*(V<<1),V>>=1)),ie===Y)H+=4;else{var J=e[z+ie*3],te=e[z+ie*3+1],Ee=e[z+ie*3+2];N[H++]=Ee,N[H++]=te,N[H++]=J,N[H++]=255}--O}},this.decodeAndBlitFrameRGBA=function(R,N){var E=this.frameInfo(R),F=E.width*E.height,q=new Uint8Array(F);ws(e,E.data_offset,q,F);var z=E.palette_offset,Y=E.transparent_index;Y===null&&(Y=256);var $=E.width,k=r-$,O=$,K=(E.y*r+E.x)*4,ee=((E.y+E.height)*r+E.x)*4,H=K,Z=k*4;E.interlaced===!0&&(Z+=r*4*7);for(var V=8,G=0,U=q.length;G<U;++G){var ie=q[G];if(O===0&&(H+=Z,O=$,H>=ee&&(Z=k*4+r*4*(V-1),H=K+($+k)*(V<<1),V>>=1)),ie===Y)H+=4;else{var J=e[z+ie*3],te=e[z+ie*3+1],Ee=e[z+ie*3+2];N[H++]=J,N[H++]=te,N[H++]=Ee,N[H++]=255}--O}}}function ws(e,t,r,n){for(var i=e[t++],s=1<<i,o=s+1,a=o+1,l=i+1,c=(1<<l)-1,d=0,f=0,u=0,h=e[t++],g=new Int32Array(4096),b=null;;){for(;d<16&&h!==0;)f|=e[t++]<<d,d+=8,h===1?h=e[t++]:--h;if(d<l)break;var x=f&c;if(f>>=l,d-=l,x===s){a=o+1,l=i+1,c=(1<<l)-1,b=null;continue}else if(x===o)break;for(var p=x<a?x:b,w=0,v=p;v>s;)v=g[v]>>8,++w;var _=v,m=u+w+(p!==x?1:0);if(m>n){console.log("Warning, gif stream longer than expected.");return}r[u++]=_,u+=w;var I=u;for(p!==x&&(r[u++]=_),v=p;w--;)v=g[v],r[--I]=v&255,v>>=8;b!==null&&a<4096&&(g[a++]=b<<8|_,a>=c+1&&l<12&&(++l,c=c<<1|1)),b=x}return u!==n&&console.log("Warning, gif stream shorter than expected."),r}try{vn.GifWriter=gl,vn.GifReader=yl}catch{}});import W from"node:fs";import Dn from"node:os";import ne from"node:path";import{fileURLToPath as rc}from"node:url";var or=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],ir=new Map;for(let e of or){ir.set(e.key.toLowerCase(),e.key),ir.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)ir.set(t.toLowerCase(),e.key)}function sr(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function $e(e){let t=sr(e);if(t!=="auto")return t;let r=sr(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function ar(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return t?ir.get(t.toLowerCase())||t.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}function Zn(e="en"){return or.map(t=>e==="zh"?t.zh:t.en)}function Or(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var Mo=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function Qn(e){let t=String(e||"").trim();return Mo.find(r=>r.envName===t)||null}import Dr from"node:fs";import Lo from"node:path";function ct(e){let t=Lo.resolve(String(e||""));try{return typeof Dr.realpathSync.native=="function"?Dr.realpathSync.native(t):Dr.realpathSync(t)}catch{return t}}function Br(e,t){let r=ct(e),n=ct(t);return process.platform==="win32"?r.toLowerCase()===n.toLowerCase():r===n}function ei(e,t="./dist/hook.mjs",r=process.platform){let n=String(e||"node").trim()||"node",i=String(t||"").trim();if(/[\r\n\0]/.test(n)||/[\r\n\0]/.test(i))throw new Error("Shell command must not contain control characters (CR, LF, or NUL)");if(r==="win32"){if(/^[A-Za-z0-9_.:\\/-]+$/.test(n))return i?`${n} ${i}`:n;if(n.includes('"'))throw new Error("Windows Node executable path must not contain double quotes");let o=`"${n.replace(/%/g,'"^%"')}"`,l=/[&<>()@^|%;,=]/.test(n)||!n.includes(" ")||i.includes('"')?`@${o}`:o;return i?`${l} ${i}`:l}let s=/^[A-Za-z0-9_./:@+-]+$/.test(n)?n:`'${n.replace(/'/g,"'\\''")}'`;return i?`${s} ${i}`:s}var Fr="1.2.1";import Ft from"node:crypto";import re from"node:fs";import Po from"node:os";import me from"node:path";import{pathToFileURL as Oo}from"node:url";var ti=1,dt=8*1024*1024,vt=64*1024*1024,Rt=512;var Rr=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1}),Do={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Bo=Buffer.from([137,80,78,71,13,10,26,10]);function ft(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function ri(e){return e.endsWith(".tmp")||e.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(e)}function tt(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||me.join(Po.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return me.resolve(t)}function Ke(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(Bo)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function jr(e){return Do[e]||"application/octet-stream"}function xt(e){let t=ft(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?t.slice(0,32).trim():t}function Nr(e){return String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}function lr(e){return Ft.createHash("sha256").update(e).digest("hex")}function ni(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function Ne(e,t){re.mkdirSync(me.dirname(e),{recursive:!0});let r=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;re.writeFileSync(r,t);let n=null;for(let i=0;i<10;i++)try{re.renameSync(r,e),n=null;break}catch(s){if(n=s,s&&(s.code==="EPERM"||s.code==="EBUSY"||s.code==="EACCES")){ni(35*(i+1));continue}break}if(n){try{re.unlinkSync(r)}catch{}throw n}}function Fo(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Ue(e,t,{timeoutMs:r=8e3}={}){re.mkdirSync(me.dirname(e),{recursive:!0});let n=`${process.pid}-${Date.now()}-${Ft.randomBytes(4).toString("hex")}`,i=null,s=Date.now()+r;for(;i===null;)try{i=re.openSync(e,"wx"),re.writeSync(i,`${process.pid}
${Date.now()}
${n}
`)}catch(o){if(o?.code!=="EEXIST")throw o;try{let a=re.statSync(e),l=Date.now()-a.mtimeMs,c=0;try{c=Number.parseInt(re.readFileSync(e,"utf8").split(/\r?\n/,1)[0],10)}catch{}let d=Number.isInteger(c)&&c>0,f=d&&Fo(c),u=d&&!f&&l>250,h=!d&&l>15e3;if(u||h||!f&&l>12e4){re.unlinkSync(e);continue}}catch{}if(Date.now()>s)throw new Error("Library lock timed out; please retry");ni(25)}try{return t()}finally{try{re.closeSync(i)}catch{}try{re.readFileSync(e,"utf8").includes(n)&&re.unlinkSync(e)}catch{}}}function Ur(e,t){let r=xt(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=r.slice(0,Math.max(1,32-i.length))+i;if(!e(s.toLowerCase()))return s}return`stk_${Ft.randomBytes(4).toString("hex")}`}var ut=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=tt(t),this.indexPath=me.join(this.dataDir,"library.json"),this.fingerprintsPath=me.join(this.dataDir,"fingerprints.json"),this.mediaDir=me.join(this.dataDir,"media"),this.batchesDir=me.join(this.dataDir,"batches"),this.exportsDir=me.join(this.dataDir,"exports"),this.lockPath=me.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){re.mkdirSync(this.mediaDir,{recursive:!0}),re.mkdirSync(this.batchesDir,{recursive:!0}),re.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:ti,updatedAt:new Date().toISOString(),prefs:{...Rr},stickers:[]}}getPrefs(){return{...Rr,...this.readIndex().prefs||{}}}savePrefs(t={}){return Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n={...Rr,...r.prefs||{},...t};return t.lang!==void 0&&(n.lang=sr(t.lang)),t.autoTagGuided!==void 0&&(n.autoTagGuided=!!t.autoTagGuided),r.prefs=n,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,o=new Map,a={},l=0,c=0,d=0,f=0;for(let u of t.stickers)i.set(u.id,u),s.set(u.name,u),u.hash&&!o.has(u.hash)&&o.set(u.hash,u),a[u.category]=(a[u.category]||0)+1,u.animated&&l++,u.annotated&&c++,u.pendingTag&&d++,u.pinned&&f++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:o,stats:{total:t.stickers.length,animated:l,annotated:c,pendingTag:d,pinned:f,categories:a}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=re.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(re.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=ti,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);try{Ne(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=re.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!re.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(re.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[o,a]of Object.entries(i))o.startsWith("_")||(s[o]=a);r[n]=s}Ne(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=me.resolve(this.mediaDir,this._safeMediaFilename(t)),n=me.relative(this.mediaDir,r);if(!n||n.startsWith("..")||me.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return Oo(this.mediaPathFor(t)).href}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll(){return this._loadCache().doc.stickers}getById(t){return this._loadCache().byId.get(t)||null}getByName(t){return this._loadCache().byName.get(ft(t))||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!re.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return re.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(l=>`${l.hash}.${l.ext}`)),s=new Set(t.map(l=>l.hash)),o=n||this.readFingerprints(),a=!1;for(let l of r){let c="";try{c=this._safeMediaFilename(l)}catch{continue}if(!i.has(c)){this._evictMediaLru(c);try{re.unlinkSync(this.mediaPathFor(l))}catch{}}l.hash&&!s.has(l.hash)&&o[l.hash]&&(delete o[l.hash],a=!0)}if(!n&&a)try{this.writeFingerprints(o)}catch{}return a}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${jr(t.ext)};base64,${i.toString("base64")}`,o=s.length,a=32*1024*1024;if(o<4*1024*1024){for(;(this._mediaLruBytes+o>a||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=o}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,useCount:Number(t.useCount||0),token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return Ur(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let h of r.stickers)n.set(h.name.toLowerCase(),h),i.add(h.id),h.hash&&!s.has(h.hash)&&s.set(h.hash,h);let o=this.readFingerprints(),a=!1,l=[],c=[],d=[],f=new Date().toISOString();for(let h of t)try{let{name:g,category:b="\u65E5\u5E38\u53CD\u5E94",keywords:x="",buffer:p,meta:w={},annotated:v=!1,pendingTag:_=!1,dedupeByHash:m=!0,autoRename:I=!0}=h;if(!Buffer.isBuffer(p)||p.length===0)throw new Error("Image buffer is empty");if(p.length>dt)throw new Error(`Sticker exceeds maximum size of ${Math.round(dt/1024/1024)} MiB`);let y=w.ext||Ke(p);if(!y)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let S=h.hash||lr(p);if(m&&s.has(S)){c.push(s.get(S));continue}let A=xt(g||(I?`sticker_${S.slice(0,6)}`:"")),C=n.get(A.toLowerCase());if(C){if(!I){if(C.hash===S){c.push(C);continue}throw new Error(`Sticker name "${A}" already exists`)}A=Ur(D=>n.has(D),A)}let M=me.join(this.mediaDir,`${S}.${y}`);re.existsSync(M)||Ne(M,p);let P=`stk_${S.slice(0,12)}`;i.has(P)&&(P=`stk_${S.slice(0,8)}_${Ft.randomBytes(2).toString("hex")}`);let B={id:P,name:A,category:ar(b||"\u65E5\u5E38\u53CD\u5E94"),keywords:Nr(x),hash:S,dhash:w.dhash||null,ext:y,animated:!!(w.animated??y==="gif"),width:Number(w.width||0),height:Number(w.height||0),bytes:p.length,annotated:!!v,pendingTag:!!_,pinned:!1,useCount:0,createdAt:f,updatedAt:f};r.stickers.push(B),n.set(A.toLowerCase(),B),i.add(P),s.set(S,B),l.push(B),w.fingerprint&&(o[S]=w.fingerprint,a=!0)}catch(g){d.push(g.message)}let u=[];if(l.length>0){let h=new Set(l.map(b=>b.id)),g=[];for(let b of r.stickers)b.isStarter&&!b.pinned&&!b.annotated&&!h.has(b.id)?u.push(b):g.push(b);u.length>0&&(r.stickers=g),this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,u,o)&&(a=!0)}return a&&this.writeFingerprints(o),{added:l,duplicates:c,errors:d,removedStarter:u.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,annotated:s=!0,pendingTag:o}={}){return Ue(this.lockPath,()=>{let a=this.readIndex({fresh:!0}),l=ft(t),c=this._findByKey(a.stickers,l);if(!c)throw new Error(`Sticker not found: "${l}"`);let d=c.name,f=c.name;if(r!==void 0&&String(r).trim()&&(f=xt(r),f.toLowerCase()!==c.name.toLowerCase()&&a.stickers.some(h=>h.id!==c.id&&h.name.toLowerCase()===f.toLowerCase())))throw new Error(`Sticker name "${f}" already exists`);let u=i!==void 0?Nr(i):c.keywords;return c.name=f,c.category=n!==void 0?ar(n):c.category,c.keywords=u,s!==void 0&&(c.annotated=!!s),o!==void 0?c.pendingTag=!!o:(u.length>0||s===!0)&&(c.pendingTag=!1),c.updatedAt=new Date().toISOString(),this._writeIndex(a),{oldName:d,sticker:c}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[]}:Ue(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=0,a=[];for(let l of t){let c=ft(l?.id||l?.name),d=this._findByKey(s.stickers,c);if(!d){a.push(`Sticker not found: ${c}`);continue}if(!(n&&(!d.pendingTag||d.annotated||i&&Object.prototype.hasOwnProperty.call(i,d.id)&&(d.updatedAt||"")!==i[d.id])))try{let f=l.name&&String(l.name).trim()?xt(l.name):"",u=l.keywords!==void 0?Nr(l.keywords):void 0;if(n&&(!f||!u)){a.push(`${c}: missing required name or keywords`);continue}f&&(d.name=this._allocateUniqueName(s.stickers,f,d.id)),l.category&&String(l.category).trim()&&(d.category=ar(l.category)),u!==void 0&&(d.keywords=u),d.pendingTag=!1,r&&(d.annotated=!0),d.updatedAt=new Date().toISOString(),o++}catch(f){a.push(`${c}: ${f.message}`)}}return o>0&&this._writeIndex(s),{updated:o,errors:a}})}togglePin(t){return Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=ft(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=new Date().toISOString(),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=ft(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return Ue(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,o]of t){let a=r.stickers.find(l=>l.id===s);a&&(a.useCount=(a.useCount||0)+o,a.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t){return Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=ft(t),i=this._findByKey(r.stickers,n),s=i?r.stickers.indexOf(i):-1;if(s===-1)throw new Error(`Sticker not found: "${n}"`);let[o]=r.stickers.splice(s,1);return this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,[o]),o})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:Ue(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=[],a=[];for(let l of s.stickers)n||i.has(l.id)?o.push(l):a.push(l);return o.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=a,this._writeIndex(s),this._cleanupOrphanMedia(a,o),{deletedCount:o.length,deletedIds:o.map(l=>l.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1}={}){let r=process.platform==="win32"||process.platform==="darwin",n=o=>r?String(o||"").toLowerCase():String(o||""),i=()=>{let o=re.existsSync(this.indexPath),a=re.existsSync(this.mediaDir),l=re.existsSync(this.fingerprintsPath),c=re.existsSync(this.batchesDir);if(!o&&!a&&!l&&!c)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let d=[],f=new Map;if(a)for(let E of re.readdirSync(this.mediaDir)){if(ri(E))continue;let F=me.join(this.mediaDir,E);try{if(re.statSync(F).isFile()){d.push(E);let q=E.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(q){let z=q[1].toLowerCase();f.has(z)||f.set(z,[]),f.get(z).push(E)}}}catch{}}let u=!1,h=null;if(o)try{h=this.readIndex({fresh:!0})}catch{u=!0}let g=!o&&d.length>0,b=h&&Array.isArray(h.stickers)?h.stickers:[],x=[],p=[],w=[],v=[],_=[],m=[],I=new Set,y=new Set;if(!u&&!g)for(let E of b){let F="",q=!1;try{F=this._safeMediaFilename(E),q=re.existsSync(me.join(this.mediaDir,F))}catch{q=!1}let z=null,Y=null;if(!q&&typeof E?.hash=="string"&&/^[a-f0-9]{64}$/i.test(E.hash)){let ee=f.get(E.hash.toLowerCase())||[];for(let H of ee)try{let Z=Ke(re.readFileSync(me.join(this.mediaDir,H))),V=me.extname(H).slice(1).toLowerCase();if(Z&&Z===V){z=V,Y=H,q=!0,p.push({id:E.id||"",name:E.name||"",hash:E.hash,oldExt:E.ext||"",actualExt:V});break}}catch{}}if(!q){x.push({id:E.id||"",name:E.name||"",hash:E.hash||"",ext:E.ext||""});continue}m.push(z?{...E,hash:E.hash.toLowerCase(),ext:z,_repairedExt:!0,_actualFile:Y,_origRecord:E}:E);let $=String(E.id||"").trim();!$||I.has($)?v.push({id:$,name:E.name||""}):I.add($);let k=String(E.name||""),O="",K=!1;try{O=xt(k),K=!!k&&O===k}catch{O="",K=!1}if(K||_.push({id:$,name:k}),O){let ee=O.toLowerCase();y.has(ee)?w.push({id:$,name:k}):y.add(ee)}}let S=new Set,A=new Set;for(let E of m){try{S.add(n(this._safeMediaFilename(E)))}catch{}E._actualFile&&S.add(n(E._actualFile)),E.hash&&A.add(String(E.hash).toLowerCase())}let C=u||g?[]:d.filter(E=>!S.has(n(E))),M=!1,P={};if(l)try{let E=JSON.parse(re.readFileSync(this.fingerprintsPath,"utf8"));E&&typeof E=="object"&&!Array.isArray(E)?P=E:M=!0}catch{M=!0}let B=u||g||M?[]:Object.keys(P).filter(E=>!A.has(E)),D=u||g||M?[]:Object.entries(P).filter(([E,F])=>A.has(E)&&F&&typeof F=="object"&&Object.keys(F).some(q=>q.startsWith("_"))).map(([E])=>E),L=[];if(c)for(let E of re.readdirSync(this.batchesDir)){let F=me.join(this.batchesDir,E);try{re.statSync(F).isFile()&&(/^(?:tag_batch_|sheet_).*\.(png|jpg|webp)$/i.test(E)||E.endsWith(".tmp"))&&L.push(E)}catch{}}let R={corruptedIndex:u,missingIndexWithMedia:g,corruptedFingerprints:M,missingMedia:x,extMismatches:p,orphanMedia:C,staleFingerprints:B,bloatedFingerprints:D,duplicateNames:w,duplicateIds:v,invalidNames:_,staleBatches:L},N=(u?1:0)+(g?1:0)+(M?1:0)+x.length+p.length+C.length+B.length+D.length+w.length+v.length+_.length+L.length;return{empty:!1,doc:h,hasIndex:o,corruptedIndex:u,missingIndexWithMedia:g,corruptedFingerprints:M,stickers:b,keptStickers:m,fps:P,issues:R,issueCount:N}},s=()=>{let o=i(),a={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,fixedMetadata:0,cleanedBatches:0};if(o.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:o.issues,repairedCounts:a,backupPath:null};let l=null,c=null,d=!1;if(t&&o.issueCount>0){let{doc:u,hasIndex:h,corruptedIndex:g,missingIndexWithMedia:b,corruptedFingerprints:x,keptStickers:p,fps:w,issues:v}=o;if(!g&&!b){if((v.missingMedia.length>0||v.extMismatches.length>0||v.duplicateIds.length>0||v.invalidNames.length>0||v.duplicateNames.length>0)&&u){if(h){let S=new Date().toISOString().replace(/[:.]/g,"-");l=me.join(this.dataDir,`library.json.bak.${S}`),Ne(l,re.readFileSync(this.indexPath))}let m=new Set,I=new Set,y=[];for(let S of p){let A={...S},C=A._actualFile||null,M=A._origRecord||null,P=!!A._repairedExt;if(delete A._repairedExt,delete A._actualFile,delete A._origRecord,C){let R=`${A.hash}.${A.ext}`;if(C!==R){let N=me.join(this.mediaDir,C),E=me.join(this.mediaDir,R);if(!re.existsSync(E))try{re.renameSync(N,E),this._evictMediaLru(C)}catch{let F=M?{...M}:{...A};F.id&&m.add(String(F.id).trim()),F.name&&I.add(String(F.name).toLowerCase()),y.push(F);continue}}}let B=String(A.id||"").trim();(!B||m.has(B))&&(A.id=`stk_${Ft.randomBytes(6).toString("hex")}`,P=!0),m.add(A.id);let D="";try{D=xt(A.name||"")}catch{D=`sticker_${A.id.slice(-6)}`}let L=Ur(R=>I.has(R),D);I.add(L.toLowerCase()),L!==A.name&&(A.name=L,P=!0),P&&(A.updatedAt=new Date().toISOString(),a.fixedMetadata++),y.push(A)}a.removedBrokenEntries=v.missingMedia.length,u.stickers=y,this._writeIndex(u),d=!0}if(v.orphanMedia.length>0){let m=new Date().toISOString().replace(/[:.]/g,"-");c=me.join(this.dataDir,`orphan_media.bak.${m}`),re.mkdirSync(c,{recursive:!0});for(let I of v.orphanMedia){let y=me.join(this.mediaDir,I),S=me.join(c,I);try{try{re.renameSync(y,S)}catch{re.copyFileSync(y,S),re.unlinkSync(y)}this._evictMediaLru(I),a.removedOrphanMedia++,d=!0}catch{}}}if(x){let m=new Date().toISOString().replace(/[:.]/g,"-");try{Ne(me.join(this.dataDir,`fingerprints.json.bak.${m}`),re.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),a.resetCorruptedFingerprints=1,d=!0}else if(v.staleFingerprints.length>0||v.bloatedFingerprints.length>0){for(let m of v.staleFingerprints)delete w[m];this.writeFingerprints(w),a.prunedFingerprints=v.staleFingerprints.length,a.compactedFingerprints=v.bloatedFingerprints.length,d=!0}}for(let _ of v.staleBatches)try{re.unlinkSync(me.join(this.batchesDir,_)),a.cleanedBatches++,d=!0}catch{}}let f=t&&d?i():o;return{healthy:f.issueCount===0,hadIssues:o.issueCount>0,repaired:d,dataDir:this.dataDir,totalStickers:f.stickers.length,issueCount:f.issueCount,issues:f.issues,repairedCounts:a,backupPath:l,orphanBackupDir:c}};return t?(this._ensureDirs(),Ue(this.lockPath,s)):s()}_hasExistingMediaFiles(){if(!re.existsSync(this.mediaDir))return!1;try{for(let t of re.readdirSync(this.mediaDir))if(!ri(t))try{if(re.statSync(me.join(this.mediaDir,t)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(t,{lang:r}={}){if(!t||re.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let n=$e(r),i=me.join(t,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),s=me.join(t,"assets","starter","welcome_sticker.png"),o=re.existsSync(i)?i:s;return re.existsSync(o)?Ue(this.lockPath,()=>{if(re.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let a=re.readFileSync(o),l=Ke(a);if(!l)return!1;let c=lr(a),d=me.join(this.mediaDir,`${c}.${l}`);re.existsSync(d)||Ne(d,a);let f=new Date().toISOString(),u=this._emptyIndex();return u.seededStarter=!0,u.stickers.push({id:`stk_${c.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:c,dhash:null,ext:l,animated:!1,width:256,height:256,bytes:a.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:f,updatedAt:f}),this._writeIndex(u),!0}):!1}};import _l from"node:crypto";import zt from"node:fs";import Xe from"node:path";import{createRequire as Ro}from"module";var No=Ro("/"),bt,Uo,jo;try{bt=No("worker_threads"),Uo=bt.Worker,jo=bt.isMarkedAsUntransferable}catch{}var ve=Uint8Array,je=Uint16Array,Xr=Int32Array,dr=new ve([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ur=new ve([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Yr=new ve([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ci=function(e,t){for(var r=new je(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new Xr(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},bt=ci(dr,2),fi=bt.b,qr=bt.r;fi[28]=258,qr[258]=28;var di=ci(ur,0),Go=di.b,ii=di.r,Wr=new je(32768);for(ye=0;ye<32768;++ye)Ze=(ye&43690)>>1|(ye&21845)<<1,Ze=(Ze&52428)>>2|(Ze&13107)<<2,Ze=(Ze&61680)>>4|(Ze&3855)<<4,Wr[ye]=((Ze&65280)>>8|(Ze&255)<<8)>>1;var Ze,ye,Ve=(function(e,t,r){for(var n=e.length,i=0,s=new je(t);i<n;++i)e[i]&&++s[e[i]-1];var o=new je(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(r){a=new je(1<<t);var l=15-t;for(i=0;i<n;++i)if(e[i])for(var c=i<<4|e[i],d=t-e[i],f=o[e[i]-1]++<<d,u=f|(1<<d)-1;f<=u;++f)a[Wr[f]>>l]=c}else for(a=new je(n),i=0;i<n;++i)e[i]&&(a[i]=Wr[o[e[i]-1]++]>>15-e[i]);return a}),nt=new ve(288);for(ye=0;ye<144;++ye)nt[ye]=8;var ye;for(ye=144;ye<256;++ye)nt[ye]=9;var ye;for(ye=256;ye<280;++ye)nt[ye]=7;var ye;for(ye=280;ye<288;++ye)nt[ye]=8;var ye,Gt=new ve(32);for(ye=0;ye<32;++ye)Gt[ye]=5;var ye,$o=Ve(nt,9,0),zo=Ve(nt,9,1),Ho=Ve(Gt,5,0),Yo=Ve(Gt,5,1),Gr=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},He=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},$r=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},Zr=function(e){return(e+7)/8|0},kt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new ve(e.subarray(t,r))};var qo=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ae=function(e,t,r){var n=new Error(t||qo[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ae),!r)throw n;return n},Wo=function(e,t,r,n){var i=e.length,s=n?n.length:0,o=i*8,a=!r,l=t.i,c=a||l!=2,d=t.f||0,f=t.p||0,u=t.b||0,h=t.l,g=t.d,b=t.m,x=t.n;if(!i||d&&!h)return a?new ve(0):r.subarray(0,t.b||0);a&&(r=new ve(i*3));var p=function(G){var U=r.length;if(G>U){var ie=new ve(Math.max(U*2,G));ie.set(r),r=ie}};do{if(!h){d=He(e,f,1);var w=He(e,f+1,3);if(f+=3,w)if(w==1)h=zo,g=Yo,b=9,x=5;else if(w==2){var I=He(e,f,31)+257,y=He(e,f+10,15)+4,S=I+He(e,f+5,31)+1;f+=14;for(var A=new ve(S),C=new ve(19),M=0;M<y;++M)C[Yr[M]]=He(e,f+M*3,7);f+=y*3;for(var P=Gr(C),B=(1<<P)-1,D=Ve(C,P,1),M=0;M<S;){var L=D[He(e,f,B)];f+=L&15;var v=L>>4;if(v<16)A[M++]=v;else{var R=0,N=0;for(v==16?(N=3+He(e,f,3),f+=2,R=A[M-1]):v==17?(N=3+He(e,f,7),f+=3):v==18&&(N=11+He(e,f,127),f+=7);N--;)A[M++]=R}}var E=A.subarray(0,I),F=A.subarray(I);b=Gr(E),x=Gr(F),h=Ve(E,b,1),g=Ve(F,x,1)}else Ae(1);else{var v=Zr(f)+4,_=e[v-4]|e[v-3]<<8,m=v+_;if(m>i){l&&Ae(0);break}c&&p(u+_),r.set(e.subarray(v,Math.min(m,v+r.length-u)),u),t.b=u+=_,t.p=f=m*8,t.f=d;continue}if(f>o){l&&Ae(0);break}}c&&p(u+131072);for(var q=(1<<b)-1,z=(1<<x)-1,Y=f;;Y=f){var R=h[$r(e,f)&q],$=R>>4;if(f+=R&15,f>o){l&&Ae(0);break}if(R||Ae(2),$<256)r[u++]=$;else if($==256){Y=f,h=null;break}else{var k=$-254;if($>264){var M=$-257,O=dr[M];k=He(e,f,(1<<O)-1)+fi[M],f+=O}var K=g[$r(e,f)&z],ee=K>>4;K||Ae(3),f+=K&15;var F=Go[ee];if(ee>3){var O=ur[ee];F+=$r(e,f)&(1<<O)-1,f+=O}if(f>o){l&&Ae(0);break}c&&p(u+131072);var H=u+k;if(u<F){var Z=s-F,V=Math.min(F,H);for(Z+u<0&&Ae(3);u<V;++u)r[u]=n[Z+u]}for(;u<H;++u)r[u]=r[u-F]}}t.l=h,t.p=Y,t.b=u,t.f=d,h&&(d=1,t.m=b,t.d=g,t.n=x)}while(!d&&(c||u<r.length));return u!=r.length&&a?kt(r,0,u):r.subarray(0,u)},Qe=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},Nt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},zr=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var o=i&&r[0].s,a=new ve(o+1);return a[o]=1,{t:a,l:1}}r.sort(function(I,y){return I.f-y.f}),r.push({s:-1,f:25001});var l=r[0],c=r[1],d=0,f=1,u=2;for(r[0]={s:-1,f:l.f+c.f,l,r:c};f!=i-1;)l=r[r[d].f<r[u].f?d++:u++],c=r[d!=f&&r[d].f<r[u].f?d++:u++],r[f++]={s:-1,f:l.f+c.f,l,r:c};for(var h=s[0].s,n=1;n<i;++n)s[n].s>h&&(h=s[n].s);var g=new je(h+1),b=Kr(r[f-1],g,0);if(b>t){var n=0,x=0,p=b-t,w=1<<p;for(s.sort(function(y,S){return g[S.s]-g[y.s]||y.f-S.f});n<i;++n){var v=s[n].s;if(g[v]>t)x+=w-(1<<b-g[v]),g[v]=t;else break}for(x>>=p;x>0;){var _=s[n].s;g[_]<t?x-=1<<t-g[_]++-1:++n}for(;n>=0&&x;--n){var m=s[n].s;g[m]==t&&(--g[m],++x)}b=t}return{t:new ve(g),l:b}},Kr=function(e,t,r){return e.s==-1?Math.max(Kr(e.l,t,r+1),Kr(e.r,t,r+1)):t[e.s]=r},si=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new je(++t),n=0,i=e[0],s=1,o=function(l){r[n++]=l},a=1;a<=t;++a)if(e[a]==i&&a!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=e[a]}return{c:r.subarray(0,n),n:t}},Ut=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},ui=function(e,t,r){var n=r.length,i=Zr(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},oi=function(e,t,r,n,i,s,o,a,l,c,d){Qe(t,d++,r),++i[256];for(var f=zr(i,15),u=f.t,h=f.l,g=zr(s,15),b=g.t,x=g.l,p=si(u),w=p.c,v=p.n,_=si(b),m=_.c,I=_.n,y=new je(19),S=0;S<w.length;++S)++y[w[S]&31];for(var S=0;S<m.length;++S)++y[m[S]&31];for(var A=zr(y,7),C=A.t,M=A.l,P=19;P>4&&!C[Yr[P-1]];--P);var B=c+5<<3,D=Ut(i,nt)+Ut(s,Gt)+o,L=Ut(i,u)+Ut(s,b)+o+14+3*P+Ut(y,C)+2*y[16]+3*y[17]+7*y[18];if(l>=0&&B<=D&&B<=L)return ui(t,d,e.subarray(l,l+c));var R,N,E,F;if(Qe(t,d,1+(L<D)),d+=2,L<D){R=Ve(u,h,0),N=u,E=Ve(b,x,0),F=b;var q=Ve(C,M,0);Qe(t,d,v-257),Qe(t,d+5,I-1),Qe(t,d+10,P-4),d+=14;for(var S=0;S<P;++S)Qe(t,d+3*S,C[Yr[S]]);d+=3*P;for(var z=[w,m],Y=0;Y<2;++Y)for(var $=z[Y],S=0;S<$.length;++S){var k=$[S]&31;Qe(t,d,q[k]),d+=C[k],k>15&&(Qe(t,d,$[S]>>5&127),d+=$[S]>>12)}}else R=$o,N=nt,E=Ho,F=Gt;for(var S=0;S<a;++S){var O=n[S];if(O>255){var k=O>>18&31;Nt(t,d,R[k+257]),d+=N[k+257],k>7&&(Qe(t,d,O>>23&31),d+=dr[k]);var K=O&31;Nt(t,d,E[K]),d+=F[K],K>3&&(Nt(t,d,O>>5&8191),d+=ur[K])}else Nt(t,d,R[O]),d+=N[O]}return Nt(t,d,R[256]),d+N[256]},Ko=new Xr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),jt=new ve(0),Vo=function(e,t,r,n,i,s){var o=s.z==null?e.length:s.z,a=new ve(n+o+5*(1+Math.ceil(o/7e3))+i),l=a.subarray(n,a.length-i),c=s.l,d=(s.r||0)&7,f=s.w||0;if(t){d&&(l[0]=s.r>>3);for(var u=Ko[t-1],h=u>>13,g=u&8191,b=(1<<r)-1,x=s.p||new je(32768),p=s.h||new je(b+1),w=Math.ceil(r/3),v=2*w,_=function(te){return(e[te]^e[te+1]<<w^e[te+2]<<v)&b},m=new Xr(25e3),I=new je(288),y=new je(32),S=0,A=0,C=s.i||0,M=0,P=f;C+2<o;++C){var B=_(C),D=C&32767,L=p[B];if(x[D]=L,p[B]=D,f<=C){var R=o-C;if((S>7e3||M>24576)&&(R>423||!c)){d=oi(e,l,0,m,I,y,A,M,P,C-P,d),M=S=A=0,P=C;for(var N=0;N<286;++N)I[N]=0;for(var N=0;N<30;++N)y[N]=0}var E=2,F=0,q=g,z=D-L&32767;if(R>2&&B==_(C-z))for(var Y=Math.min(h,R)-1,$=Math.min(32767,C),k=Math.min(258,R);z<=$&&--q&&D!=L;){if(e[C+E]==e[C+E-z]){for(var O=0;O<k&&e[C+O]==e[C+O-z];++O);if(O>E){if(E=O,F=z,O>Y)break;for(var K=Math.min(z,O-2),ee=0,N=0;N<K;++N){var H=C-z+N&32767,Z=x[H],V=H-Z&32767;V>ee&&(ee=V,L=H)}}}D=L,L=x[D],z+=D-L&32767}if(F){m[M++]=268435456|qr[E]<<18|ii[F];var G=qr[E]&31,U=ii[F]&31;A+=dr[G]+ur[U],++I[257+G],++y[U],f=C+E,++S}else m[M++]=e[C],++I[e[C]]}}for(C=Math.max(C,f);C<o;++C)m[M++]=e[C],++I[e[C]];d=oi(e,l,c,m,I,y,A,M,P,C-P,d),c||(s.r=d&7|l[d/8|0]<<3,d-=7,s.h=p,s.p=x,s.i=C)}else{for(var ie=Math.max(o,f+c),C=f;C<ie;C+=65535){var J=C+65535;J>=o&&(l[d/8|0]=c,J=o),d=ui(l,d+1,e.subarray(C,J))}s.i=o}return kt(a,0,n+Zr(d)+i)},Jo=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),Xo=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=Jo[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Zo=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new ve(s.length+e.length);o.set(s),o.set(e,s.length),e=o,i.w=s.length}return Vo(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},Qr=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var wt=function(e,t){return e[t]|e[t+1]<<8},ht=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Hr=function(e,t){return ht(e,t)+ht(e,t+4)*4294967296},Ce=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},rt=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function Qo(e,t){return Zo(e,t||{},0,0)}var ea=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new ve(32768),this.p=new ve(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Ae(5),this.d&&Ae(4),!this.p.length)this.p=t;else if(t.length){var r=new ve(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=Wo(this.p,this.s,this.o);if(this.ondata(kt(n,r,this.s.b),this.d),this.o=new ve(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new ve(524288)),this.o.set(i),this.s.b=32768}this.p=kt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var hi=function(e,t,r,n){for(var i in e){var s=e[i],o=t+i,a=n;Array.isArray(s)&&(a=Qr(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[o]=[s,a]:(r[o+="/"]=[new ve(0),a],hi(s,o,r,n))}},ai=typeof TextEncoder<"u"&&new TextEncoder,Vr=typeof TextDecoder<"u"&&new TextDecoder,ta=0;try{Vr.decode(jt,{stream:!0}),ta=1}catch{}var ra=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:kt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function cr(e,t){if(t){for(var r=new ve(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(ai)return ai.encode(e);for(var i=e.length,s=new ve(e.length+(e.length>>1)),o=0,a=function(d){s[o++]=d},n=0;n<i;++n){if(o+5>s.length){var l=new ve(o+8+(i-n<<1));l.set(s),s=l}var c=e.charCodeAt(n);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++n)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return kt(s,0,o)}function fr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(Vr)return Vr.decode(e);var i=ra(e),s=i.s,r=i.r;return r.length&&Ae(8),s}}var na=function(e,t,r){return t?fr(e):r?r(e):fr(e,!0)},ia=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var sa=function(e,t,r,n,i,s){var o=n==4294967295,a=i==4294967295,l=s==4294967295,c=t+r,d=o+a+l;if(d){for(;t+4<c;t+=4+wt(e,t+2))if(wt(e,t)==1)return[o?Hr(e,t+4+8*a):n,a?Hr(e,t+4):i,l?Hr(e,t+4+8*(a+o)):s,1]}return[n,i,s,0]},pi=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Ae(9),t},Jr=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},li=function(e,t,r,n,i,s,o,a){var l=n.length,c=a&&a.length,d=r.extra,f=r.size;d&&d[1]&&Ae(9),Ce(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var u=new Date(r.mtime==null?Date.now():r.mtime),h=u.getFullYear()-1980;if((h<0||h>119)&&Ae(10),Ce(e,t,h<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),t+=4,s>=0){var g=Jr(f,s,o);if(g){var b=new ve(g-4);d=Qr(d||{},{1:b}),rt(b,0,f),rt(b,8,s),o>=0&&(rt(b,16,o),o=4294967295),f=s=4294967295}Ce(e,t,r.crc),Ce(e,t+4,s),Ce(e,t+8,f)}Ce(e,t+12,l),Ce(e,t+14,pi(d)),t+=16,o>=0&&(Ce(e,t,c),Ce(e,t+6,r.attrs),Ce(e,t+10,o),t+=14),e.set(n,t),t+=l;for(var x in d){var p=d[x],w=p.length;Ce(e,t,+x),Ce(e,t+2,w),e.set(p,t+4),t+=4+w}return c&&(e.set(a,t),t+=c),t},oa=function(e,t){return e>65535||t>4294967295?98:22},aa=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Ce(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,rt(e,t+24,n),rt(e,t+32,n),rt(e,t+40,i),rt(e,t+48,s),Ce(e,t+56,117853008),rt(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Ce(e,t,101010256),Ce(e,t+8,n),Ce(e,t+10,n),Ce(e,t+12,i),Ce(e,t+16,s)};function gi(e,t){t||(t={});var r=Object.create(null),n=[];hi(e,"",r,t);var i=0,s=0;for(var o in r){var a=r[o],l=a[0],c=a[1],d=c.level==0?0:8,f=cr(o),u=f.length,h=c.comment,g=h&&cr(h),b=g?g.length:0,x=pi(c.extra);u>65535&&Ae(11),b>65535&&Ae(15);var p=d?Qo(l,c):l,w=p.length,v=Xo();v.p(l),n.push(Qr(c,{size:l.length,crc:v.d(),c:p,f,m:g,u:u!=o.length||g&&h.length!=b,o:i,compression:d}));var _=30+u+x+Jr(l.length,w,-1)+w;s+=_+46+u+x+Jr(l.length,w,i)+b,i+=_}for(var m=new ve(s+oa(n.length,i)),I=i,y=s-i,S=0;S<n.length;++S){var f=n[S];m.set(f.c,li(m,f.o,f,f.f,f.u,f.c.length,-1)),i=li(m,i,f,f.f,f.u,f.c.length,f.o,f.m)}return aa(m,i,0,n.length,y,I),m}var en=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var mi=(function(){function e(){var t=this;this.i=new ea(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var yi=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:en},this.c=0,this.p=jt}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Ae(5),this.p||Ae(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var o=0,a=0,l=void 0,c=void 0;this.p.length?t.length?(c=new ve(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var d=c.length,f=this.c,u=f&&this.d,h=function(){var p=ht(c,a);if(p==67324752){o=1,l=a,g.d=null,g.c=0;var w=wt(c,a+6),v=wt(c,a+8),_=w&2048,m=w&8,I=wt(c,a+26),y=wt(c,a+28);if(d>a+30+I+y){var S=[];g.k[1]=g.k[0],g.k[0]=S,o=2;var A=ia(ht(c,a+10)),C=ht(c,a+18),M=ht(c,a+22),P=na(c.subarray(a+30,a+=30+I),_,g.filenameDecoder),B=sa(c,a,y,C,M,0),D=B[0],L=B[1],R=B[3];m&&(D=-1-R),a+=y,g.c=D;var N,E={name:P,compression:v,mtime:A,start:function(){if(E.ondata||Ae(5),!D)E.ondata(null,jt,!0);else{var F=n.o[v];F||E.ondata(Ae(14,"unknown compression type "+v,1),null,null),N=D<0?new F(P):new F(P,D,L),N.ondata=function($,k,O){E.ondata($,k,O)};for(var q=0,z=S;q<z.length;q++){var Y=z[q];N.push(Y,!1)}n.k[0]==S&&n.c?n.d=N:N.push(jt,!0)}},terminate:function(){N&&N.terminate&&N.terminate()}};D>=0&&(E.size=D,E.originalSize=L),g.onfile(E)}return"break"}else if(f){if(p==134695760)return l=a+=12+(f==-2&&8),o=3,g.c=0,"break";if(p==33639248)return l=a,o=3,g.c=0,"break"}},g=this;a<d-4;++a){var b=h();if(b==="break")break}if(this.p=jt,f<0){var x=o?c.subarray(0,l-12-(f==-2&&8)-(ht(c,l-16)==134695760&&4)):c.subarray(0,a);u?u.push(x,!!o):this.k[+(o==2)].push(x)}if(t=c.subarray(a),o<2){this.p=t;break}}r&&(this.c&&Ae(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var vr=Pr(us(),1),As=Pr(vs(),1),Cs=Pr(bs(),1);function pr(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function gr(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let o=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(o))return null;n[s]=o>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),o=parseInt(s.slice(0,2),16),a=parseInt(s.slice(2,4),16),l=parseInt(s.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(a)&&!Number.isNaN(l)&&(i=[o,a,l])}return{words:n,rgb:i}}function bn(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return pr(r[0]^n[0])+pr(r[1]^n[1])+pr(r[2]^n[2])+pr(r[3]^n[3])}function kn(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,o=new Uint8Array(t*r*3);for(let a=0;a<r;a++){let l=Math.floor(a*i/r),c=Math.max(l+1,Math.floor((a+1)*i/r)),d=Math.max(1,Math.floor((c-l)/8));for(let f=0;f<t;f++){let u=Math.floor(f*n/t),h=Math.max(u+1,Math.floor((f+1)*n/t)),g=Math.max(1,Math.floor((h-u)/8)),b=0,x=0,p=0,w=0;for(let m=l;m<c;m+=d){let I=m*n;for(let y=u;y<h;y+=g){let S=I+y<<2,A=s[S+3];if(A===255)b+=s[S],x+=s[S+1],p+=s[S+2];else if(A===0)b+=255,x+=255,p+=255;else{let C=A/255,M=255*(1-C);b+=s[S]*C+M,x+=s[S+1]*C+M,p+=s[S+2]*C+M}w++}}let v=(a*t+f)*3,_=w>0?1/w:1;o[v]=Math.round(b*_),o[v+1]=Math.round(x*_),o[v+2]=Math.round(p*_)}}return o}function Sn(e){return kn(e,16,16)}function Ss(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function wn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function yr(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),o=new Uint16Array(16);for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++){i.fill(0),s.fill(0),o.fill(0);let c=0,d=0,f=0,u=0,h=0,g=0,b=0,x=0,p=0,w=0,v=Math.max(0,-a),_=Math.min(16,16-a),m=Math.max(0,-l),I=Math.min(16,16-l);for(let D=v;D<_;D++){let L=D+a,R=D>>2;for(let N=m;N<I;N++){let E=N+l,F=(D*16+N)*3,q=(L*16+E)*3,z=e[F],Y=e[F+1],$=e[F+2],k=t[q],O=t[q+1],K=t[q+2];f+=z,u+=Y,h+=$,g+=k,b+=O,x+=K;let ee=Math.abs(z-k),H=Math.abs(Y-O),Z=Math.abs($-K),V=(ee+H+Z)/3,G=z-Y,U=k-O,ie=$-(z+Y>>1),J=K-(k+O>>1),te=(Math.abs(G-U)+Math.abs(ie-J))*.5;c+=V,d+=te,ee+H+Z>96&&p++;let Ee=R<<2|N>>2;i[Ee]+=V,s[Ee]+=te,o[Ee]++,w++}}let y=c/w,S=d/w,A=Math.max(Math.abs(f-g),Math.abs(u-b),Math.abs(h-x))/w,C=p/w,M=0,P=0;for(let D=0;D<16;D++){if(o[D]<6)continue;let L=i[D]/o[D],R=s[D]/o[D];L>M&&(M=L),R>P&&(P=R)}let B=y+M*.45+S*.5+(l===0&&a===0?0:.25);(!n||B<n.score)&&(n={score:B,dx:l,dy:a,globalRgbMad:y,chromaMad:S,maxChannelMeanDiff:A,peakBlockMad:M,peakBlockChroma:P,outlierRatio:C})}return n}var xr={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function ks(e,t,r=xr){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let d=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(d>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:d}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let d=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(d>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:d}}let n=e._parsedDHash||gr(e.dhash),i=t._parsedDHash||gr(t.dhash),s=bn(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let o=e._grids||(e.grids||[]).map(wn).filter(Boolean),a=t._grids||(t.grids||[]).map(wn).filter(Boolean);if(o.length===0||a.length===0){if(n?.rgb&&i?.rgb){let d=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(d>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:d}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&o.length!==a.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let l=Math.min(o.length,a.length),c=null;for(let d=0;d<l;d++){let f=yr(o[d],a[d]);if((!c||f.score>c.score)&&(c=f),f.chromaMad>r.maxChromaMad||f.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:d,dhashDist:s,metrics:f};if(f.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:d,dhashDist:s,metrics:f};if(f.peakBlockMad>r.maxPeakBlockMad||f.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:d,dhashDist:s,metrics:f};if(f.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:d,dhashDist:s,metrics:f}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:c}}var mr=class{constructor(t=[],r=xr){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:gr(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:wn(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),o=this.thresholds.maxDHashDist,a=!!s.animated,l=s.aspect||0;for(let c=0;c<this.entries.length;c++){let d=this.entries[c];if(!!d.animated!==a||l>0&&d.aspect>0&&Math.abs(l-d.aspect)/Math.max(l,d.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&d._parsedDHash&&bn(s._parsedDHash,d._parsedDHash)>o)continue;let f=ks(s,d,this.thresholds);if((f.duplicate||f.reason==="gif_keyframe_count_mismatch")&&a&&n&&(!s.fullKeyframes||!d.fullKeyframes)){if(!s.fullKeyframes&&i){let u=n(i());u&&(Object.assign(s,u),delete s._grids),this._prepare(s)}if(!d.fullKeyframes&&d._getBuffer){let u=n(d._getBuffer());u&&(Object.assign(d,u),delete d._grids),this._prepare(d)}f=ks(s,d,this.thresholds)}if(f.duplicate)return f}return{duplicate:!1,reason:"unique"}}};var br=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,xl={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function vl(e){let t=0,r=0,n=!1;if(e.length<30)return{width:t,height:r,animated:n};let i=e.toString("ascii",12,16);if(i==="VP8X"&&e.length>=30)n=!!(e[20]&2),t=1+(e[24]|e[25]<<8|e[26]<<16),r=1+(e[27]|e[28]<<8|e[29]<<16);else if(i==="VP8 "&&e.length>=30)t=e.readUInt16LE(26)&16383,r=e.readUInt16LE(28)&16383;else if(i==="VP8L"&&e.length>=25){let s=e.readUInt32LE(21);t=(s&16383)+1,r=(s>>14&16383)+1}return{width:t,height:r,animated:n}}function wl(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let o=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let a=0;a<8;a++){let l=o+Math.min(t-1,Math.floor((a+.5)*t/8))<<2;n[i++]=e[l],n[i++]=e[l+1],n[i++]=e[l+2]}}return n}function En(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function Es(e,t,r,n,i,s,o,a,l,c,d){let f=e.frameInfo(t);f.disposal===3&&o.set(i);let{x:u,y:h,width:g,height:b}=f,x=Math.min(r,u+g),p=Math.min(n,h+b);if(g===r&&b===n)l.fill(0);else for(let w=h;w<p;w++)l.fill(0,w*r+u,w*r+x);e.decodeAndBlitFrameRGBA(t,a);for(let w=h;w<p;w++){let v=w*r;for(let _=u;_<x;_++){let m=v+_;a[(m<<2)+3]>0&&(s[m]=l[m])}}if(d(f),f.disposal===2){let w=f.transparent_index===null||f.transparent_index<0?c:0;for(let v=h;v<p;v++)s.fill(w,v*r+u,v*r+x)}else f.disposal===3&&i.set(o)}function bl(e){if(!br||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}function kl(e,t=3,{densePeaks:r=!1}={}){let n=new Cs.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),{width:i,height:s}=n;if(i<=0||s<=0||i*s>16e6)throw new Error("GIF dimensions exceed safety limit");let o=bl(e),a=n.numFrames(),l=0;for(let y=0;y<a;y++){let S=n.frameInfo(y)?.delay||0;l+=(S>0?S:6)*10}let c=i*s>5e5?6:12,d;if(t<=1||a<=1)d=[0];else if(a<=(r?i*s>5e5?6:16:t))d=Array.from({length:a},(y,S)=>S);else{let y=r?Math.min(a,c):Math.min(a,t>=3?6:t),S=new Set([0]);for(let A=1;A<y;A++)S.add(r?Math.min(a-1,Math.round(A*(a-1)/y)):Math.floor(A*a/y));d=Array.from(S).sort((A,C)=>A-C)}let f=r&&a>1?a-1:Math.max(...d),u=new Uint8Array(i*s*4),h=new Uint32Array(u.buffer),g=new Uint8Array(i*s*4),b=new Uint8Array(i*s*4),x=new Uint32Array(b.buffer),p=new Set(d),w=[],v=r&&a>1,_=v?new Array(a):null,m=v?new Float64Array(a):null,I=v?new Float64Array(a):null;for(let y=0;y<=f;y++)Es(n,y,i,s,u,h,g,b,x,o,S=>{if(v){let A=wl(u,i,s);_[y]=A;let C=S.delay||0;m[y]=(C>0?C:6)*10,I[y]=y>0?En(A,_[y-1]):0}p.has(y)&&w.push({width:i,height:s,frameIdx:y,stepMad:v?I[y]:0,dwellRatio:1,data:new Uint8Array(u)})});if(v&&_.length>1){let y=Math.max(1,Math.floor(a/48)),S=[];for(let P=0;P<a;P+=y)S.push(P);let A=l/a||60,C=new Float64Array(a),M=new Array(a);for(let P=0;P<a;P++){let B=0,D=_[P];for(let E=0;E<S.length;E++){let F=S[E];En(D,_[F])<5&&(B+=m[F]*y)}let L=Math.max(1,B/A);C[P]=L;let R=P>0?En(D,_[0]):0,N=1/(1+Math.max(0,I[P]-2.2)*.14);M[P]={idx:P,diff0:R,stepMad:I[P],dwellRatio:L,score:R*N*Math.min(2.6,Math.sqrt(L))}}for(let P of w)typeof P.frameIdx=="number"&&P.frameIdx>=0&&P.frameIdx<a&&(P.dwellRatio=C[P.frameIdx]);if(a>16){let P=Math.max(2,Math.floor(a/10)),B=[],D=M.slice(1).filter(L=>L&&L.diff0>=3.5).sort((L,R)=>R.score-L.score);for(let L of D){if(B.length>=4)break;p.has(L.idx)||B.some(R=>Math.abs(R.idx-L.idx)<P)||B.push(L)}if(B.length>0){let L=new Map(B.map(N=>[N.idx,N])),R=Math.max(...L.keys());h.fill(0),g.fill(0);for(let N=0;N<=R;N++)Es(n,N,i,s,u,h,g,b,x,o,()=>{let E=L.get(N);E&&w.push({width:i,height:s,frameIdx:N,stepMad:E.stepMad||0,dwellRatio:E.dwellRatio||1,data:new Uint8Array(u)})});w.sort((N,E)=>(N.frameIdx??0)-(E.frameIdx??0))}}}return{width:i,height:s,animated:a>1,frameCount:a,durationMs:l,samples:w}}function Ts(e,{maxGifSamples:t=3,densePeaks:r=!1}={}){let n=Ke(e);if(!n)throw new Error("Unsupported image format");if(n==="png"){let i=vr.PNG.sync.read(e);return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="jpg"){let i=As.default.decode(e,{useTArray:!0,formatAsRGBA:!0});return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="gif")return{ext:n,...kl(e,t,{densePeaks:r})};if(n==="webp")return{ext:n,...vl(e),samples:[]};throw new Error(`Unknown image format: ${n}`)}function Sl(e){let t=kn(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let f=0;f<81;f++){let u=t[f*3],h=t[f*3+1],g=t[f*3+2];n+=u,i+=h,s+=g,r[f]=.299*u+.587*h+.114*g}let o=0,a=0,l=0,c=0;for(let f=0;f<8;f++)for(let u=0;u<8;u++){let h=f*8+u,g=r[f*9+u]>r[f*9+u+1]?1:0,b=r[f*9+u]>r[(f+1)*9+u]?1:0;h<32?(o=(o<<1|g)>>>0,l=(l<<1|b)>>>0):(a=(a<<1|g)>>>0,c=(c<<1|b)>>>0)}let d=[n/81,i/81,s/81].map(f=>Math.max(0,Math.min(255,Math.round(f))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+a.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+":"+d}function kr(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=Ke(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=Ts(e,{maxGifSamples:i}),o=s.samples.length>0?Sl(s.samples[0]):null,a=null;if(t&&s.samples.length>0){let l=[];for(let c of s.samples){let d=Sn(c);d&&l.push(Ss(d))}a={dhash:o,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:l}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:o,fingerprint:a}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Re(e,t,r,n,i,s,o,a,l,c=255){let d=Math.max(0,r),f=Math.max(0,n),u=Math.min(e.width,r+i),h=Math.min(e.height,n+s);if(!(d>=u||f>=h)){if(br&&t){let g=(c<<24|l<<16|a<<8|o)>>>0;for(let b=f;b<h;b++){let x=b*e.width;t.fill(g,x+d,x+u)}return}for(let g=f;g<h;g++)for(let b=d;b<u;b++){let x=g*e.width+b<<2;e.data[x]=o,e.data[x+1]=a,e.data[x+2]=l,e.data[x+3]=c}}}function Is(e,t,r,n,i,s,o,a,l,c){Re(e,t,r,n,i,o,a,l,c),Re(e,t,r,n+s-o,i,o,a,l,c),Re(e,t,r,n,o,s,a,l,c),Re(e,t,r+i-o,n,o,s,a,l,c)}function wr(e,t,r,n,i,s,o,a,l){let c=n;for(let d of r){let f=xl[d];if(!f){c+=4*s;continue}for(let u=0;u<f.length;u++){let h=f[u];for(let g=0;g<h.length;g++)h[g]==="1"&&Re(e,t,c+g*s,i+u*s,s,s,o,a,l)}c+=6*s}}function Ms(e,t,r,n,i,s){if(!t||!t.width||!t.height)return;let o=t.width,a=t.height,l=t.data,c=e.data,d=e.width,f=Math.min(i/o,s/a),u=Math.max(1,Math.round(o*f)),h=Math.max(1,Math.round(a*f)),g=r+Math.floor((i-u)/2),b=n+Math.floor((s-h)/2),x=new Int32Array(u),p=new Int32Array(u),w=new Float32Array(u),v=o-1,_=a-1;for(let I=0;I<u;I++){let y=(I+.5)*o/u-.5,S=y<0?0:y>v?v:y|0,A=S<v?S+1:v;x[I]=S<<2,p[I]=A<<2,w[I]=y<0||y>v?0:y-S}let m=o<<2;for(let I=0;I<h;I++){let y=(I+.5)*a/h-.5,S=y<0?0:y>_?_:y|0,A=S<_?S+1:_,C=y<0||y>_?0:y-S,M=1-C,P=S*m,B=A*m,D=(b+I)*d+g<<2;for(let L=0;L<u;L++,D+=4){let R=w[L],N=1-R,E=N*M,F=R*M,q=N*C,z=R*C,Y=x[L],$=p[L],k=P+Y,O=P+$,K=B+Y,ee=B+$,H=l[k+3],Z=l[O+3],V=l[K+3],G=l[ee+3];if(H===255&&Z===255&&V===255&&G===255){let U=l[k]*E+l[O]*F+l[K]*q+l[ee]*z,ie=l[k+1]*E+l[O+1]*F+l[K+1]*q+l[ee+1]*z,J=l[k+2]*E+l[O+2]*F+l[K+2]*q+l[ee+2]*z;c[D]=U+.5|0,c[D+1]=ie+.5|0,c[D+2]=J+.5|0,c[D+3]=255}else{let U=E*H,ie=F*Z,J=q*V,te=z*G,Ee=U+ie+J+te;if(Ee>0){let Be=1-Ee/255,T=(l[k]*U+l[O]*ie+l[K]*J+l[ee]*te)/255,Q=(l[k+1]*U+l[O+1]*ie+l[K+1]*J+l[ee+1]*te)/255,oe=(l[k+2]*U+l[O+2]*ie+l[K+2]*J+l[ee+2]*te)/255;c[D]=T+c[D]*Be+.5|0,c[D+1]=Q+c[D+1]*Be+.5|0,c[D+2]=oe+c[D+2]*Be+.5|0}c[D+3]=255}}}}function Ls(e,t,r,n,i,s,o=10){let a=Math.max(0,r),l=Math.max(0,n),c=Math.min(e.width,r+i),d=Math.min(e.height,n+s);if(br&&t){for(let h=l;h<d;h++){let g=Math.floor((h-n)/o),b=h*e.width;for(let x=a;x<c;){let p=Math.floor((x-r)/o),w=Math.min(c,r+(p+1)*o);t.fill((g+p&1)===0?4294110956:4293058268,b+x,b+w),x=w}}return}for(let f=l;f<d;f++){let u=Math.floor((f-n)/o);for(let h=a;h<c;h++){let g=(u+Math.floor((h-r)/o)&1)===0?236:220,b=f*e.width+h<<2;e.data[b]=g,e.data[b+1]=g+2,e.data[b+2]=g+6,e.data[b+3]=255}}}function El(e,t=4){if(!e||e.length<=1)return{frames:e||[],hasMotion:!1};let r=e.map(c=>Sn(c)),n=e.map(c=>{let d=Number(c.stepMad||0),f=Math.max(1,Number(c.dwellRatio||1));return 1/(1+Math.max(0,d-2.2)*.14)*Math.min(2.6,Math.sqrt(f))}),i=0,s=1,o=-1;for(let c=1;c<e.length;c++){let d=yr(r[0],r[c],{shiftRange:0}),f=d.globalRgbMad+d.peakBlockMad*.5;f>i&&(i=f);let u=f*n[c];u>o&&(o=u,s=c)}if(i<4.5)return{frames:[e[0]],hasMotion:!1};let a=[0,s],l=Math.min(t,e.length);for(;a.length<l;){let c=-1,d=-1,f=0;for(let u=1;u<e.length;u++){if(a.includes(u))continue;let h=1/0;for(let b of a){let x=yr(r[b],r[u],{shiftRange:0}),p=x.globalRgbMad+x.peakBlockMad*.4;p<h&&(h=p)}let g=h*n[u];g>d&&(d=g,f=h,c=u)}if(c===-1||f<3.6)break;a.push(c)}return a.sort((c,d)=>c-d),{frames:a.map(c=>e[c]),hasMotion:!0}}function _s(e,t,r,n,i,s,o,a,l){Ls(e,t,i,s,o,a,l.tile),Is(e,t,i,s,o,a,1,148,163,184),Ms(e,r,i+l.padX,s+l.padTop,o-l.padX*2,a-l.padTop-l.padX),Re(e,t,i+2,s+2,l.pillW,l.pillH,15,23,42,255),wr(e,t,`F${n+1}`,i+l.pillTextX,s+l.pillTextY,1,248,250,252),l.drawArrow&&wr(e,t,">",i+o+2,s+Math.floor((a-l.arrowOff)/2),2,244,63,94)}function Ps(e,{cellSize:t=280,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let x of e)try{let p=Ts(x.buffer,{maxGifSamples:4,densePeaks:!0});if(p.samples.length>0){let v=(p.height>0?p.width/p.height:1)>=.72?4:3,_=p.animated?El(p.samples,v):{frames:[p.samples[0]],hasMotion:!1};p.samples=_.frames,i.push({...x,decoded:p,displayFrames:_.frames,hasMotion:_.hasMotion})}else Ke(x.buffer)==="webp"&&s.push(x)}catch{Ke(x.buffer)==="webp"&&s.push(x)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let o=Math.min(r,i.length),a=Math.ceil(i.length/o),l=38,c=Math.max(240,t),d=Math.round(c*.86)+l,f=n+o*(c+n),u=n+a*(d+n),h=new vr.PNG({width:f,height:u}),g=br&&h.data.byteOffset%4===0?new Uint32Array(h.data.buffer,h.data.byteOffset,h.data.byteLength>>2):null;return Re(h,g,0,0,f,u,241,245,249,255),i.forEach((x,p)=>{let w=p+1;x.cellNumber=w;let v=n+p%o*(c+n),_=n+Math.floor(p/o)*(d+n);Re(h,g,v,_,c,d,255,255,255,255),Is(h,g,v,_,c,d,2,203,213,225),Re(h,g,v+2,_+2,c-4,l-2,248,250,252,255),Re(h,g,v+2,_+l,c-4,1,226,232,240,255);let m=`#${w}`;Re(h,g,v+8,_+6,m.length*18+14,26,37,99,235,255),wr(h,g,m,v+15,_+9,3,255,255,255);let I=x.displayFrames||x.decoded.samples,y=!!(x.hasMotion&&I.length>1),S=v+10,A=_+l+8,C=c-20,M=d-l-16;if(y){let P=I.length>=4?"GIF 1>2>3>4":I.length===3?"GIF 1>2>3":"GIF 1>2",B=P.length*12+12;Re(h,g,v+c-B-8,_+7,B,24,219,39,119,255),wr(h,g,P,v+c-B-2,_+12,2,255,255,255),Re(h,g,S,A,C,M,30,41,59,255);for(let E=S+8;E<S+C-10;E+=18)Re(h,g,E,A+4,8,6,226,232,240,255),Re(h,g,E,A+M-10,8,6,226,232,240,255);let D=S+6,L=A+14,R=C-12,N=M-28;if(I.length===4){let E=Math.floor((R-12)/2),F=Math.floor((N-6)/2);I.forEach((q,z)=>{let Y=z%2;_s(h,g,q,z,D+Y*(E+12),L+Math.floor(z/2)*(F+6),E,F,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,arrowOff:12,drawArrow:Y===0})})}else{let E=Math.floor((R-14*(I.length-1))/I.length);I.forEach((F,q)=>{_s(h,g,F,q,D+q*(E+14),L,E,N,{tile:8,padX:2,padTop:18,pillW:26,pillH:15,pillTextX:5,pillTextY:6,arrowOff:14,drawArrow:q<I.length-1})})}}else Ls(h,g,S,A,C,M,10),Ms(h,I[0],S+4,A+4,C-8,M-8)}),{pngBuffer:vr.PNG.sync.write(h,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}var Al="agy-stickers/1",Os=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function Ds(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function Bs(e,{includePerceptual:t=!0,thresholds:r=xr}={}){let n=e.listAll(),i=t?e.readFingerprints():{},s=!1,o=new mr([],r);for(let a of n){if(!t){o.add(null,a.hash);continue}let l=i[a.hash];if(!l&&a.hash&&a.ext&&a.ext!=="webp")try{let c=kr(e.readMediaBytes(a),{includeFingerprint:!0,fullGifKeyframes:!1});c.fingerprint&&(l=c.fingerprint,i[a.hash]=l,s=!0)}catch{}!l&&a.dhash&&(l={dhash:a.dhash,aspect:a.height>0?Math.round(a.width/a.height*1e3):0,animated:!!a.animated,frameCount:1,fullKeyframes:!a.animated,grids:[]}),o.add(l,a.hash,a.animated?()=>e.readMediaBytes(a):null)}if(s)try{e.writeFingerprints(i)}catch{}return o}function Fs(e,t,{dedupePerceptual:r=!0,...n}={}){let i=Ke(t);if(!i||t.length>dt)return{status:"unsupported"};let s=lr(t);if(e.hasExactHash(s))return{status:"exact_dup"};let o=kr(t,{includeFingerprint:!0,fullGifKeyframes:!1});return i!=="webp"&&(!o.width||!o.height)?{status:"unsupported"}:r&&o.fingerprint&&e.findDuplicate(o.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:l=>kr(l,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(o.fingerprint,s,o.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:o}})}function Rs(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function Ns(e,{outPath:t}={}){let r=e.listAll();if(r.length===0)throw new Error("Library is empty; add at least one sticker first");if(r.length>Rt)throw new Error(`A pack can contain at most ${Rt} stickers`);let n={},i=[],s=0;r.forEach((c,d)=>{let f=e.readMediaBytes(c);if(s+=f.length,s>vt-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(vt/1024/1024)} MiB)`);let u=`media/${d}.${c.ext}`;n[u]=new Uint8Array(f.buffer,f.byteOffset,f.byteLength),i.push({name:c.name,category:c.category,keywords:c.keywords,annotated:!!c.annotated,pendingTag:!!c.pendingTag,file:u})}),n["manifest.json"]=cr(JSON.stringify({format:Al,exportedAt:new Date().toISOString(),count:i.length,stickers:i},null,2));let o=Buffer.from(gi(n,{level:6})),a=_l.createHash("sha256").update(o).digest("hex").slice(0,12),l=t?Xe.resolve(t):Xe.join(e.exportsDir,`agy-stickers-${a}.zip`);return Ne(l,o),{path:l,count:i.length,bytes:o.length}}function Cl(e,{maxEntries:t=Rt+5,maxTotalBytes:r=vt*2,maxEntryBytes:n=dt}={}){let i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s={},o=0,a=0,l=0,c=new yi(f=>{let u=String(f.name||"");if(u.endsWith("/"))return;if(Ds(u),++o>t)throw new Error(`Too many entries in pack (limit ${Rt})`);let h=u==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof f.originalSize=="number"&&f.originalSize>=0){if(f.originalSize>h)throw new Error(`${u} exceeds per-image size limit`);if(a+=f.originalSize,a>r)throw new Error("Uncompressed pack size exceeds safety limit")}let g=[],b=0;f.ondata=(x,p,w)=>{if(x)throw x;if(p&&p.byteLength>0){if(b+=p.byteLength,l+=p.byteLength,b>h)throw new Error(`${u} exceeds per-image size limit`);if(l>r)throw new Error("Uncompressed pack size exceeds safety limit");g.push(p)}w&&(s[u]=g.length===1?g[0]:new Uint8Array(Buffer.concat(g)))},f.start()});c.register(mi),c.register(en);let d=65536;for(let f=0;f<i.length;f+=d){let u=Math.min(i.length,f+d);c.push(i.subarray(f,u),u>=i.length)}return s}function Us(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>vt)throw new Error(`Pack archive is too large (limit ${Math.round(vt/1024/1024)} MiB)`);let n=Cl(t),i=f=>String(f||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=n["manifest.json"]?(JSON.parse(fr(n["manifest.json"]))?.stickers||[]).map(f=>({rel:Ds(f.file),name:i(f.name),category:i(f.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(f.keywords),annotated:!!f.annotated,pendingTag:f.pendingTag!==void 0?!!f.pendingTag:!i(f.keywords)})):Object.keys(n).filter(f=>Os.has(Xe.extname(f).toLowerCase())).map(f=>({rel:f,name:`untagged_${Xe.parse(f).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0})),o=Bs(e,{includePerceptual:r}),a=[],l={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},c=[];for(let f of s)try{let u=n[f.rel];if(!u)throw new Error(`Missing image file ${f.rel}`);let h=Buffer.from(u.buffer,u.byteOffset,u.byteLength);if(h.length>dt)throw new Error(`${f.rel} exceeds per-image size limit`);let g=Fs(o,h,{dedupePerceptual:r,name:f.name||Xe.parse(f.rel).name,category:f.category,keywords:f.keywords,annotated:f.annotated,pendingTag:f.pendingTag});Rs(g,l,a,!0)}catch(u){c.push(u.message)}let d=e.addStickersBatch(a);return l.skippedDuplicate+=d.duplicates.length,c.push(...d.errors),{added:d.added.length,skippedDuplicate:l.skippedDuplicate,skippedExact:l.skippedExact,skippedPerceptual:l.skippedPerceptual,pendingTag:l.pendingTag,total:s.length,errors:c}}function js(e,t=!0,r=[]){for(let n of zt.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Xe.join(e,n.name);if(n.isDirectory())t&&js(i,!0,r);else if(n.isFile()){let s=Xe.extname(n.name).toLowerCase();(Os.has(s)||s==="")&&r.push(i)}}return r}function Gs(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Xe.resolve(t);if(!zt.existsSync(s)||!zt.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let o=js(s,r),a=Bs(e,{includePerceptual:n}),l=0,c={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},d=[],f=[];for(let h of o){if(d.length>=i)break;l++;try{let g=zt.statSync(h);if(g.size===0||g.size>dt){c.skippedUnsupported++;continue}let b=zt.readFileSync(h),x=Xe.parse(h).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),p=Fs(a,b,{dedupePerceptual:n,name:x?x.slice(0,20):`untagged_${d.length+1}`});Rs(p,c,d)}catch(g){f.push(`${Xe.basename(h)}: ${g.message}`)}}let u=e.addStickersBatch(d);return c.skippedDuplicate+=u.duplicates.length,f.push(...u.errors),{folder:s,scanned:l,added:u.added.length,skippedDuplicate:c.skippedDuplicate,skippedExact:c.skippedExact,skippedPerceptual:c.skippedPerceptual,skippedUnsupported:c.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:f.slice(0,20)}}var Tl="https://generativelanguage.googleapis.com/v1beta",Il="https://api.openai.com/v1",Ml=/^gemini-(?:1(?:\.\d+)?|2(?:\.[05])?)(?:-|$)/i,Ll=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,Ht=new Map;function Pl(e,t){Ht.size>=256&&!Ht.has(e)&&Ht.clear(),Ht.set(e,!!t)}function Ol(e,t){let r=Ht.get(t);if(r!==void 0)return r;let n=String(e||"").trim().replace(/^models\//i,"");return Ml.test(n)?!1:/^gemini-/i.test(n)||/thinking/i.test(n)}function Dl(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&Or(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function Hs(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function ot(e,t){let r=String(e||"");for(let n of Hs(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function Bl(e,t){let r=String(e||"").trim().replace(/\/+$/,"");try{let i=new URL(r);r=`${i.origin.toLowerCase()}${i.pathname.replace(/\/+$/,"")}`}catch{r=r.toLowerCase()}let n=String(t||"").trim().replace(/^models\//i,"").toLowerCase();return`${r}|${n}`}function $s(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function Fl(e,t){let r=String(e||"");return r?Hs(t,4).some(n=>r.includes(n)):!1}function Sr(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function zs(e,t,r){let n=new Set([$s(t)]);if(r.trim()){let i=$s(r);i&&n.add(i)}return n.has(e)}function Ys({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:o,batchSize:a=16,allowEmptyModel:l=!1}={}){let c=String(t||(r?"env":"auto")).trim().toLowerCase();if(!["auto","manual","env","none"].includes(c))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let d=null;if((c==="env"||c==="auto"&&r)&&(d=Qn(r),!d))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let f=String(e||d?.provider||"openai").trim().toLowerCase();if(f!=="gemini"&&f!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let u=f==="gemini",h=d?.defaultBaseUrl||(u?Tl:Il),g=d?process.env[d.baseUrlEnv]||"":(u?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",b=d?process.env[d.modelEnv]||"":(u?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",x=Dl(i||g||h),p=new URL(x),w=p.origin.toLowerCase(),v=Or(p.hostname),_="";if(c==="none"){if(!v)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${p.host}.`)}else if(c==="manual"){if(_=String(n||"").trim(),!_&&!v)throw new Error(`Please paste a session API key for ${p.host}, or choose a detected environment variable.`)}else if(c==="env"||d){if(v)throw new Error(`Refusing to send environment variable ${d.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!zs(w,d.defaultBaseUrl,g))throw new Error(`Refusing to send ${d.envName} to unrecognized host "${p.host}". Match the endpoint to ${new URL(d.defaultBaseUrl).host}, set ${d.baseUrlEnv}, or paste a manual session key.`);if(_=String(process.env[d.envName]||"").trim(),!_)throw new Error(`Environment variable ${d.envName} is empty or not set.`)}else{let I=(u?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",y=!v&&zs(w,h,g);if(_=String(n||"").trim()||(y?String(I).trim():""),!_&&!v)throw new Error(`Missing API key for ${p.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${u?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let m=String(s||(c==="env"||!i&&c==="auto"?b:"")||"").trim();if(!m&&!l)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");return{provider:f,keySource:c,envKeyName:d?.envName||"",apiKey:_,baseUrl:x,model:m,lang:$e(o),batchSize:Math.max(1,Math.min(16,Number(a)||16))}}function Rl(e,{lang:t="en",mode:r="sheet"}={}){let n=t==="zh",i=Zn(t).join(n?"\u3001":", "),s=e.map((o,a)=>{let l=r==="sheet"?`#${o.cellNumber}`:`Image ${a+1}`,c=!!(o.decoded?.animated??o.animated),d=o.decoded?.frameCount||0,f=c?n?` [GIF${d?`\xB7${d}f`:""}\xB7F1\u2192F4\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${d?` ${d}f`:""}; F1->F4 one subject]`:"";return`${l} -> id="${o.id}"${f}`}).join(`
`);return n?[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2>3>4\u300D\u80F6\u7247\u683C\u5185 F1\u2192F4 \u662F\u540C\u4E00\u52A8\u56FE\u8FDE\u7EED\u5E27\uFF0C\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u8BFB\u51FA\u52A8\u4F5C\u4E0E\u60C5\u7EEA\u8F6C\u6298\u3002","2. \u4F18\u5148\u8BFB\u56FE\u5185\u5B57\uFF1B\u65E0\u5B57\u56FE\u7EC6\u5224\u5FAE\u8868\u60C5(\u6000\u7591vs\u59D4\u5C48\uFF0C\u618B\u7B11vs\u51B7\u7B11)\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${i}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD(\u5982 \u4E3A\u4EC0\u4E48 \u7EF7\u4E0D\u4F4F \u7A33\u4E86 \u7B11\u6B7B)\u3002",s,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4\uFF1A[{"id":"...","name":"...","category":"...","keywords":"..."}]'].join(`
`):[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2>3>4" filmstrips show F1->F4 of ONE animated subject\u2014never count multiples; read motion & punchline.',"2. Read caption text first; else read subtle eyes/mouth/gesture accurately.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${i}.`,"4. keywords: 6-10 space-separated lowercase words (subject + emotion/text + chat slang like why wtf lmao ok bruh).",s,'Return ONLY JSON array: [{"id":"...","name":"...","category":"...","keywords":"..."}]'].join(`
`)}function qs(e){let t=String(e||"").trim(),r=t.match(/```(?:json)?\s*([\s\S]*?)```/i),n=r?r[1].trim():t,i=n.indexOf("["),s=n.lastIndexOf("]");if(i===-1||s===-1||s<=i)throw new Error("Model response did not contain a valid JSON array");let o;try{o=JSON.parse(n.slice(i,s+1))}catch{throw new Error("Model response contained malformed JSON")}if(!Array.isArray(o))throw new Error("Model response JSON root was not an array");return o}function Er(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function Ws(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function Nl(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${ot(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${ot(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function _n({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:o=fetch,signal:a}){let l;try{l=await o(e,{method:t,headers:r,redirect:"error",signal:a,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(c){throw a?.aborted||c?.name==="AbortError"?Sr():new Error(`${i} request failed: ${ot(c?.message||c,s)}`)}if(!l.ok){let c=typeof l.text=="function"?await l.text():"",d=new Error(`${i} HTTP ${l.status}: ${ot(c,s)}`);throw d.status=l.status,d.rawBody=c,d}return Nl(l,i,s)}async function Ul({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=String(t||"").trim().replace(/^models\//i,"");if(!a)throw new Error("Model ID is required.");let l=String(i||"").trim().replace(/\/+$/,""),c=`${l}/models/${encodeURIComponent(a)}:generateContent`,d=[{text:r},...n.map(y=>({inline_data:{mime_type:y.mimeType,data:y.base64}}))],f={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},u=Bl(l,a),h=Ol(a,u),g={temperature:.2,responseMimeType:"application/json",...h?{thinkingConfig:{thinkingLevel:"LOW"}}:{}},b,x=1;try{b=await _n({url:c,headers:f,body:{contents:[{parts:d}],generationConfig:g},label:"Gemini API",apiKey:e,fetchImpl:s,signal:o})}catch(y){if(h&&y?.status===400&&Ll.test(y.rawBody||y.message||"")&&!o?.aborted)delete g.thinkingConfig,x=2,b=await _n({url:c,headers:f,body:{contents:[{parts:d}],generationConfig:g},label:"Gemini API",apiKey:e,fetchImpl:s,signal:o}),Pl(u,!1);else throw y}let w=(b?.candidates?.[0]?.content?.parts||[]).filter(y=>!y?.thought).map(y=>y?.text||"").join(""),v=b?.usageMetadata||{},_=Number(v.promptTokenCount||0),m=Number(v.candidatesTokenCount||0)+Number(v.thoughtsTokenCount||0),I;try{I=qs(w)}catch(y){throw new Error(`Gemini API output parse failed: ${ot(y?.message||y,e)}`)}return{items:I,usage:{inputTokens:_,outputTokens:m,totalTokens:Number(v.totalTokenCount||_+m),apiCalls:x}}}async function jl({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=`${i}/chat/completions`,l={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},c=[{type:"text",text:r},...n.map(p=>({type:"image_url",image_url:{url:`data:${p.mimeType};base64,${p.base64}`}}))],d=await _n({url:a,headers:l,body:{model:t,temperature:.2,messages:[{role:"user",content:c}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:o}),f=d?.choices?.[0]?.message?.content,u=Array.isArray(f)?f.map(p=>typeof p=="string"?p:p?.text||"").join(""):String(f||""),h=d?.usage||{},g=Number(h.prompt_tokens||0),b=Number(h.completion_tokens||0),x;try{x=qs(u)}catch(p){throw new Error(`OpenAI-compatible API output parse failed: ${ot(p?.message||p,e)}`)}return{items:x,usage:{inputTokens:g,outputTokens:b,totalTokens:Number(h.total_tokens||g+b),apiCalls:1}}}function Gl(e,t,r){let n=[],i=[],s=new Set;for(let o of Array.isArray(e)?e:[]){if(!o||typeof o!="object")continue;let a=String(o.id||"").trim();if(!a||!t.has(a)||s.has(a))continue;if([a,o.name,o.category,o.keywords].some(d=>Fl(d,r))){i.push(`Sticker ${a}: rejected model output containing credential material`);continue}let l=String(o.name||"").trim(),c=String(o.keywords||"").trim();if(!l||!c){i.push(`Sticker ${a}: model omitted required name or keywords`);continue}s.add(a),n.push({id:a,name:l,category:String(o.category||"").trim(),keywords:c})}return{accepted:n,rejectedErrors:i}}async function $l(e,t={}){let r=Ys(t),n=t.fetchImpl||fetch,i=t.signal,s=e.listAll().filter(w=>w.pendingTag);if(s.length===0)return{done:!0,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],usage:Er()};let o=s.slice(0,r.batchSize),a={},l=o.map(w=>(a[w.id]=w.updatedAt||"",{id:w.id,name:w.name,ext:w.ext,animated:!!w.animated,buffer:e.readMediaBytes(w)})),{pngBuffer:c,sheetItems:d,directItems:f}=Ps(l,{cellSize:280,cols:4}),u=Er(),h=[],g=0,b=r.provider==="gemini"?Ul:jl,x=async(w,v,_)=>{let m=Rl(w,{lang:r.lang,mode:_}),I=await b({apiKey:r.apiKey,model:r.model,prompt:m,images:v,baseUrl:r.baseUrl,fetchImpl:n,signal:i});if(Ws(u,I.usage),i?.aborted){if(_==="direct")return h.push("Tagging cancelled before writing WebP batch"),!1;throw Sr()}let{accepted:y,rejectedErrors:S}=Gl(I.items,new Set(w.map(A=>A.id)),r.apiKey);if(h.push(...S),y.length>0){let A=e.applyBatchTags(y,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:a});g+=A.updated,h.push(...A.errors)}return!0};if(c&&d.length>0){if(i?.aborted)throw Sr();await x(d,[{mimeType:"image/png",base64:c.toString("base64")}],"sheet")}for(let w=0;w<f.length;w+=8){if(i?.aborted){if(g>0){h.push("Tagging cancelled before remaining WebP items completed");break}throw Sr()}let v=f.slice(w,w+8),_=v.map(m=>({mimeType:jr(m.ext||"webp"),base64:m.buffer.toString("base64")}));try{if(!await x(v,_,"direct"))break}catch(m){if(g>0||u.apiCalls>0){h.push(ot(m?.message||m,r.apiKey));break}throw m}}let p=e.stats().pendingTag;return{done:p===0,pendingBefore:s.length,processed:o.length,updated:g,remainingPending:p,errors:h,usage:u}}async function Ks(e,t={}){let r=Ys(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(d=>d.pendingTag).length;if(i===0)return{totalPending:0,updated:0,remainingPending:0,errors:[],usage:Er()};let s=Math.ceil(i/r.batchSize),o=0,a=0,l=[],c=Er();for(let d=0;d<s+2;d++){let f=e.listAll().filter(h=>h.pendingTag).length;if(f===0)break;o++;let u=Math.min(r.batchSize,f);n({batch:o,totalBatches:s,count:u});try{let h=await $l(e,t);if(a+=h.updated,Ws(c,h.usage),l.push(...h.errors),h.updated===0){h.errors.length===0&&l.push(`Batch ${o}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<u)break}catch(h){l.push(`Batch ${o}: ${ot(h?.message||h,r.apiKey)}`);break}}return{totalPending:i,updated:a,remainingPending:e.stats().pendingTag,errors:l,usage:c}}import Wl from"node:crypto";import De from"node:fs";import Kl from"node:os";import et from"node:path";import{execFileSync as so,spawn as Vl}from"node:child_process";import zl from"node:crypto";function Js(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let o=JSON.parse(e.subarray(16,16+i).toString("utf8")),a=e.subarray(s);return{tree:o,payload:a}}function Xs(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function gt(e,t){let{tree:r,payload:n}=Js(e),i=Xs(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),o=s+Number(i.size);if(s<0||o>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,o))}function*Zs(e){for(let t of Object.values(e||{}))t&&t.files?yield*Zs(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function Vs(e){return zl.createHash("sha256").update(e).digest("hex")}function Hl(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(Vs(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=Vs(t),r.blocks=n}function Qs(e,t){let{tree:r,payload:n}=Js(e),i=new Map;for(let[h,g]of Object.entries(t||{})){let b=Xs(r,h);if(!b)throw new Error(`Target entry not found in ASAR: ${h}`);let x=Number(b.offset),p=x+Number(b.size);n.subarray(x,p).equals(g)||i.set(b,{start:x,end:p,data:Buffer.from(g)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([h,g])=>({entry:h,...g})).sort((h,g)=>h.start-g.start),o=[],a=0;for(let h of s){if(h.start<a||h.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");o.push(n.subarray(a,h.start)),o.push(h.data),a=h.end}o.push(n.subarray(a));let l=Buffer.concat(o);for(let h of Zs(r.files)){let g=Number(h.offset),b=g+Number(h.size),x=0;for(let p of s)if(g>=p.end)x+=p.data.length-(p.end-p.start);else if(g<p.end&&b>p.start&&h!==p.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(h.offset=String(g+x),i.has(h)){let p=i.get(h).data;h.size=p.length,Hl(h,p)}}let c=Buffer.from(JSON.stringify(r),"utf8"),d=c.length+3&-4,f=Buffer.alloc(16);f.writeUInt32LE(4,0),f.writeUInt32LE(d+8,4),f.writeUInt32LE(d+4,8),f.writeUInt32LE(c.length,12);let u=Buffer.alloc(d-c.length);return Buffer.concat([f,c,u,l])}import At from"node:fs";import An from"node:os";import Le from"node:path";import{execFileSync as Yl}from"node:child_process";var Yt=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,qt=`
/* AGY_STICKERS_MAIN_END_V1 */
`,Wt=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,Kt=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function _r(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Le.resolve(t);At.existsSync(n)&&At.statSync(n).isDirectory()?r.push(Le.join(n,"resources","app.asar"),Le.join(n,"Contents","Resources","app.asar"),Le.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Le.join(An.homedir(),"AppData","Local");r.push(Le.join(n,"Programs","Antigravity","resources","app.asar"),Le.join(n,"Programs","antigravity","resources","app.asar"),Le.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Le.join(An.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=Yl("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Le.dirname(At.realpathSync(n));r.push(Le.join(i,"resources","app.asar"),Le.join(Le.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Le.join(An.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Le.basename(n).toLowerCase()==="app.asar"&&At.existsSync(n)&&At.statSync(n).isFile())return At.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function Ar(e){let t=gt(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=gt(e,n),s=Le.posix.join(Le.posix.dirname(n),"preload.js"),o;try{o=gt(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let a=i.toString("utf8"),l=o.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(a))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!l.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let c=a.includes(Yt.trim())&&a.includes(qt.trim()),d=l.includes(Wt.trim())&&l.includes(Kt.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:c&&d,partial:c!==d}}function eo({dataDir:e}){let r=`;(() => {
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
})();`;return`${Yt}${r}${qt}`}var to=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","bye","wave","goodbye"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","sad","cry","panic","cooked","help","sweat"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","smirk","teasing","troll","cheeky"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]}];function ro(e,t,r,n=5){if(!Array.isArray(t)||t.length===0)return null;let i=String(e||"").replace(/\u200B/g,""),s=i.trim();if(!s)return null;if(i.includes("`")){let x=i.length,p=0,w=0,v=0;for(;p<x;){let _=p===0||i.charCodeAt(p-1)===10;if(!v&&_){let m=p;for(;m<x&&m-p<3&&i.charCodeAt(m)===32;)m++;if(m<x&&i.charCodeAt(m)===96){let I=0;for(;m+I<x&&i.charCodeAt(m+I)===96;)I++;if(I>=3){let y=i.indexOf(`
`,m+I),S=y===-1?x:y;if(!w){w=I,p=y===-1?x:y+1;continue}let A=m+I;for(;A<S&&(i.charCodeAt(A)===32||i.charCodeAt(A)===9||i.charCodeAt(A)===13);)A++;if(I>=w&&A===S){w=0,p=y===-1?x:y+1;continue}}}}if(w){let m=i.indexOf(`
`,p);p=m===-1?x:m+1;continue}if(i.charCodeAt(p)===96){let m=0;for(;p+m<x&&i.charCodeAt(p+m)===96;)m++;v?m===v&&(v=0):v=m,p+=m;continue}p++}if(w||v)return null}let o=i.match(/:([^:\s\r\n`]{1,18})$/);if(o){let x=i.length-o[0].length,p=x>0?i[x-1]:"",w=i.lastIndexOf(`
`,x-1)+1,v=i.slice(w,x),_=x===0||/\s/.test(p)||p.charCodeAt(0)>127,m=/^[A-Za-z0-9_\u0080-\uFFFF]/.test(o[1]),I=x>0&&!/\s/.test(p)&&/:[^:\s\r\n][^:\r\n]{0,31}$/.test(v.replace(/:[^:\r\n]{1,32}:/g,""));if(_&&m&&!I){let y=o[1].toLowerCase(),S=[];for(let A=0;A<t.length;A++){let C=t[A],M=C._nameL??(C.name||"").toLowerCase(),P=C._kwL??(C.keywords||"").toLowerCase(),B=C._catL??(C.category||"").toLowerCase(),D=0;M===y?D+=160:M.startsWith(y)?D+=95:M.includes(y)&&(D+=65),P.includes(y)&&(D+=32),B.includes(y)&&(D+=20),D>0&&(D+=C._boost??(C.annotated?16:0)+(C.pinned?14:0)+Math.min(8,C.useCount||0),S.push({score:D,sticker:C}))}return S.sort((A,C)=>C.score-A.score),S.length===0?null:{mode:"colon",trigger:o[0],replaceLen:o[0].length,items:S.slice(0,n).map(A=>A.sticker)}}}if(s.length<2||s.length>48||/[\r\n]/.test(s)||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(s)||/:[^:\r\n]{1,32}:\s*$/.test(s))return null;let a=s.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),l=(a[a.length-1]||s).slice(-10),c=l.toLowerCase(),d=new Set;c.length>=2&&d.add(c);let f=c.replace(/[?!？！]+/g,"");f.length>=2&&f.length<=6&&d.add(f);for(let x=0;x<=f.length-2;x++){let p=f.slice(x,x+2);/[\u4e00-\u9fa5]{2}/.test(p)&&d.add(p)}let u=!1;for(let x=0;x<r.length;x++){let p=r[x];if(p.match.test(l)||p.match.test(s.slice(-14))){u=!0;for(let w=0;w<p.expand.length;w++)d.add(p.expand[w].toLowerCase())}}let h=[],g=u?28:40,b=Array.from(d);for(let x=0;x<t.length;x++){let p=t[x],w=p._nameL??(p.name||"").toLowerCase(),v=p._kwL??(p.keywords||"").toLowerCase(),_=p._catL??(p.category||"").toLowerCase(),m=0;f.length>=2&&w.includes(f)&&(m+=65),f.length>=2&&v.includes(f)&&(m+=45);for(let I=0;I<b.length;I++){let y=b[I];y.length<2||(w.includes(y)&&(m+=26),v.includes(y)&&(m+=18),_.includes(y)&&(m+=10))}m>=g&&(m+=p._boost??(p.annotated?18:0)+(p.pinned?14:0)+Math.min(8,p.useCount||0),h.push({score:m,sticker:p}))}return h.sort((x,p)=>p.score-x.score),h.length===0?null:{mode:"phrase",trigger:l,replaceLen:s.length<=8?s.length:0,items:h.slice(0,n).map(x=>x.sticker)}}function ql({mode:e="ipc",baseUrl:t="",token:r="",instanceId:n=""}={}){let i=to.map(c=>`{ match: ${c.match.toString()}, expand: ${JSON.stringify(c.expand)} }`).join(`,
      `),s=JSON.stringify(Object.fromEntries(or.map(c=>[c.key,c.en]))),o=e==="http",a=String(n||(o?"sidecar":"ipc"));return`;(() => {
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
    const matchInlineSuggestionsCore = ${ro.toString()};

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
})();`}function no(){return`${Wt}${ql({mode:"ipc"})}${Kt}`}function io(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),o=e.indexOf(i,s);if(o===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let a=s>0&&e[s-1]===`
`?s-1:s,l=o+i.length,c=l<e.length&&e[l]===`
`?l+1:l;return e.slice(0,a)+e.slice(c)}function Cn(e,t,{dataDir:r}={}){let n=Ar(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=io(gt(e,n.mainEntry).toString("utf8"),Yt,qt),s=io(gt(e,n.preloadEntry).toString("utf8"),Wt,Kt);return Qs(e,{[n.mainEntry]:Buffer.from(t==="install"?i+eo({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+no():s,"utf8")})}var oo=e=>et.join(tt(e),"desktop-state.json");function Cr(e){let t=oo(e);if(!De.existsSync(t))return null;try{return JSON.parse(De.readFileSync(t,"utf8"))}catch{return null}}function Jl(e,t){let r=oo(e);if(!t){try{De.unlinkSync(r)}catch{}return}Ne(r,JSON.stringify(t,null,2))}var Tn=(e,t,r)=>Jl(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function In(){if(process.platform!=="win32")return!1;try{return so("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var Vt=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function Xl(){if(process.platform==="win32"){try{so("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&In();e++)Vt(250);Vt(450)}}function Zl(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[et.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),et.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[et.resolve(et.dirname(e),"..","Antigravity.exe")]:[],et.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(De.existsSync(i)){Vl("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var ao=e=>et.join(Kl.tmpdir(),`agy-stickers-asar-${Wl.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function Mn(e){try{let t=et.resolve(et.dirname(e),"..","Info.plist");return De.existsSync(t)&&De.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function Jt(e,{target:t,dataDir:r,restart:n=!1}={}){let i=tt(r),s=Cr(i),o=_r(t||(e==="uninstall"?s?.target:void 0));if(e==="install"&&process.platform==="darwin"&&Mn(o))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let a=De.readFileSync(o),l=Cn(a,e,{dataDir:i});if(a.equals(l))return Tn(e,i,o),{changed:!1,target:o};if(n&&process.platform==="win32"){if(Xl(),In())throw new Error('Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.');for(let d=0;d<20;d++)try{De.closeSync(De.openSync(o,"r+"));break}catch(f){if(f&&(f.code==="EBUSY"||f.code==="EPERM"||f.code==="EACCES"))Vt(250);else break}}let c=Ue(ao(o),()=>{let d=De.readFileSync(o),f=Cn(d,e,{dataDir:i});if(d.equals(f))return Tn(e,i,o),{changed:!1,target:o};if(!Cn(f,e,{dataDir:i}).equals(f))throw new Error("Patch idempotency check failed; aborted write");try{Ne(o,f)}catch(u){throw u&&(u.code==="EPERM"||u.code==="EACCES"||u.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${o} (${u.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):u}return Tn(e,i,o),{changed:!0,target:o,beforeBytes:d.length,afterBytes:f.length}});return n&&process.platform==="win32"&&Zl(o),c}function Xt({target:e,dataDir:t}={}){let r=Cr(t),n;try{n=_r(e||r?.target)}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}return{found:!0,target:n,enabledInState:!!r?.enabled,...Ar(De.readFileSync(n))}}function lo({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let i=Cr(t),s=_r(e||i?.target),o=ao(s+":watch"),a;try{a=De.openSync(o,"wx")}catch{return"already_watching"}let l=Date.now()+n;try{for(;Date.now()<l;){let c=Cr(t);if(!c||c.enabled!==!0)return"disabled";if(!De.existsSync(s))return"missing";let d=Ar(De.readFileSync(s));if(!d.compatible)return"incompatible";if(d.installed)return"ok";if(In()){Vt(r);continue}try{return Jt("install",{target:s,dataDir:t}),"repatched"}catch{Vt(r)}}return"timeout"}finally{try{De.closeSync(a)}catch{}try{De.unlinkSync(o)}catch{}}}import co from"node:fs";import Ql from"node:http";import ec from"node:os";import Ct from"node:path";var Yf=8*1024*1024,tc=4*1024*1024;function Ln(e=process.platform,t=process.env,r=ec.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return Ct.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||Ct.join(r,"AppData","Roaming");return Ct.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return Ct.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||Ct.join(r,".config");return Ct.join(n,"Antigravity","DevToolsActivePort")}function fo({portFile:e=Ln(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!co.existsSync(e))return{port:null,source:"missing",portFile:e};let n=co.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function uo(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=!1,s=null,o=(l,c)=>{if(!i)if(i=!0,clearTimeout(a),l){try{s?.destroy()}catch{}n(l)}else r(c)},a=setTimeout(()=>o(new Error("CDP /json/list timed out")),t);s=Ql.get({host:"127.0.0.1",port:e,path:"/json/list"},l=>{if(l.statusCode!==200)return l.resume(),o(new Error(`CDP /json/list returned HTTP ${l.statusCode}`));let c=[],d=0,f=!1;l.on("data",u=>{if(d+=u.length,d>tc)return l.destroy(),o(new Error("CDP /json/list exceeded 4 MiB limit"));c.push(u)}),l.on("aborted",()=>o(new Error("CDP /json/list response aborted"))),l.on("error",u=>o(u)),l.on("end",()=>{f=!0;try{let u=JSON.parse(Buffer.concat(c).toString("utf8"));o(null,Array.isArray(u)?u:[])}catch(u){o(u)}}),l.on("close",()=>{f||o(new Error("CDP /json/list connection closed prematurely"))})}),s.on("error",l=>o(l))})}var Pn=ne.dirname(rc(import.meta.url)),Qt={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). It removes itself automatically as soon as you import your first memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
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
Also remove your local sticker library & index at ${e}? (Default: Y clean wipe; enter N to keep your memes) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${Fr} (MIT License \xB7 by Vort3x)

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
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u5F7B\u5E95\u6E05\u7A7A\u4E0D\u7559\u5783\u573E\uFF1B\u5982\u9700\u4FDD\u7559\u8BF7\u8F93\u5165 N) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${Fr} (MIT License \xB7 by Vort3x)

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
`}};function go(){for(let e of[ne.resolve(Pn,".."),ne.resolve(Pn,"..","..")])if(W.existsSync(ne.join(e,"plugin.json")))return e;return ne.resolve(Pn,"..")}function Tt(){return ne.join(Dn.homedir(),".gemini","config","plugins","agy-stickers")}function mo(e,t){if(W.statSync(e).isDirectory()){W.mkdirSync(t,{recursive:!0});for(let r of W.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||mo(ne.join(e,r),ne.join(t,r))}else W.mkdirSync(ne.dirname(t),{recursive:!0}),W.copyFileSync(e,t)}function nc(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let o=e[n+1];r[i.slice(2)]=o&&!o.startsWith("--")?(n++,o):!0}}return{pos:t,flags:r}}function yo(){return String(process.execPath||"").trim()||"node"}function On(e){try{return W.lstatSync(e)}catch{return null}}function ho(e){try{W.unlinkSync(e)}catch(t){if(process.platform==="win32"&&(t?.code==="EPERM"||t?.code==="EISDIR"))W.rmdirSync(e);else throw t}}var ic=/^(?:@?"(?:[^"]|"\^%")*"|call\s+"[^"]+"|'(?:[^']|'\\'')*'|[^\s"'=]+)\s+((?:\.[\\/])?dist[\\/]hook\.mjs(?:\s+.*)?)$/;function sc(e,t,{pinHooks:r=!0}={}){let n=yo(),i=JSON.parse(W.readFileSync(t,"utf8"));if(i?.mcpServers&&typeof i.mcpServers=="object")for(let[o,a]of Object.entries(i.mcpServers))a&&typeof a=="object"&&(a.command==="node"||o==="agy_stickers")&&(a.command=n);if(W.writeFileSync(ne.join(e,"mcp_config.json"),JSON.stringify(i,null,2)+`
`,"utf8"),r){let o=ne.join(e,"hooks.json");if(W.existsSync(o)){let a=JSON.parse(W.readFileSync(o,"utf8"));for(let l of Object.values(a||{}))if(!(!l||typeof l!="object")){for(let c of Object.values(l))if(Array.isArray(c))for(let d of c){if(!d||typeof d!="object"||typeof d.command!="string")continue;let f=d.command.match(/^node\s+(.+)$/),u=f?null:d.command.match(ic),h=f?f[1]:u?u[1]:null;h&&(d.command=ei(n,h))}}W.writeFileSync(o,JSON.stringify(a,null,2)+`
`,"utf8")}}let s=ne.join(e,"sidecars","agy_stickers","sidecar.json");if(W.existsSync(s))try{let o=JSON.parse(W.readFileSync(s,"utf8"));o&&typeof o=="object"&&typeof o.command=="string"&&Array.isArray(o.args)&&o.args.some(a=>String(a).includes("sidecar.mjs"))&&(o.command=n,W.writeFileSync(s,JSON.stringify(o,null,2)+`
`,"utf8"))}catch{}}function xo(e,{lang:t,dataDir:r}={}){let n=Qt[$e(t)],i=go();if(!W.existsSync(ne.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=ne.resolve(e||Tt()),o=Br(i,s),a=o&&W.existsSync(ne.join(s,".git"));if(!o){let c=["plugin.json","hooks.json","agy-market.json","LICENSE","SECURITY.md","README.md","README.zh-CN.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(W.existsSync(s)&&W.readdirSync(s).length>0){let f=!1,u=ne.join(s,"plugin.json");if(W.existsSync(u))try{f=JSON.parse(W.readFileSync(u,"utf8"))?.name==="agy-stickers"}catch{}if(!f)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}W.mkdirSync(s,{recursive:!0});for(let d of c){let f=ne.join(i,d);if(!W.existsSync(f))continue;let u=ne.join(s,d);W.existsSync(u)&&W.rmSync(u,{recursive:!0,force:!0}),mo(f,u)}try{let d=ne.join(s,"plugin.json");if(W.existsSync(d)){let f=JSON.parse(W.readFileSync(d,"utf8"));f.displayName=$e(t)==="zh"?"\u4E2A\u4EBA\u8868\u60C5\u5E93":"AGY Stickers",W.writeFileSync(d,JSON.stringify(f,null,2)+`
`,"utf8")}}catch{}}let l=[ne.join(i,"assets","mcp.template.json"),ne.join(i,"mcp_config.json")].find(c=>W.existsSync(c));if(!l)throw new Error(n.missingMcpTpl);sc(s,l,{pinHooks:!a});try{new ut(tt(r)).ensureStarterSeeded(s,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(o?n.alreadyInTarget(s):n.coreInstalled(s)),console.log(n.nextStep)}async function Tr(e,t=!0){if(!process.stdin.isTTY)return t;let{createInterface:r}=await import("node:readline/promises"),n=r({input:process.stdin,output:process.stdout});try{let i=(await n.question(e)).trim().toLowerCase();return i?i==="y"||i==="yes":t}finally{n.close()}}async function oc({targetDir:e,target:t,dataDir:r,configPath:n,coreOnly:i=!1,lang:s}={}){let o=Qt[$e(s)];if(console.log(o.step1Core),xo(e,{lang:s,dataDir:r}),i||!process.stdin.isTTY)return;let a=Xt({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(o.noDesktopCompat);if(process.platform==="darwin"&&Mn(a.target)){if(console.log(o.macFuseSkip),await Tr(o.qMacSidecarEnable,!1)){let c=ko(e,{configPath:n});console.log(o.sidecarEnabled(c))}return}if(a.installed)console.log(o.qDesktopRefresh);else if(console.log(o.step2Intro),console.log(process.platform==="win32"?o.step2WinNote:o.step2UnixNote),!await Tr(o.qDesktopEnable,!0))return console.log(o.desktopSkipped);let l=Jt("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(l.changed?o.desktopWritten(l.target):o.desktopUpToDate(l.target)),process.platform!=="win32"&&console.log(o.restartHint)}function po(e,t){let r=ne.resolve(String(e||"")),n=On(r);if(!n)return;let i=u=>process.platform==="win32"?u.toLowerCase():u,s=ne.resolve(Dn.homedir()),o=ct(s),a=ct(process.cwd()),l=Array.from(new Set([i(s),i(o),i(a)])),c=u=>{let h=i(u),g=i(ne.parse(u).root),b=ne.sep,x=h.endsWith(b)?h:h+b;return h===g?!0:l.some(p=>h===p||p.startsWith(x))};if(n.isSymbolicLink()){let u=i(r)===i(ne.parse(r).root)?r:ne.join(ct(ne.dirname(r)),ne.basename(r));if(c(u))throw new Error(`Refusing to unlink protected symlink path: ${u}`);let h=ne.basename(u).toLowerCase(),g=ne.resolve(o,".gemini","config","plugins","agy-stickers"),b=ne.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),x=t==="plugin"?i(u)===i(g):i(u)===i(b),p=!1;if(t==="plugin"){let w=ne.join(r,"plugin.json");if(W.existsSync(w))try{p=JSON.parse(W.readFileSync(w,"utf8"))?.name==="agy-stickers"}catch{}}else if(t==="data"){let w=ne.join(r,"library.json");if(p=W.existsSync(ne.join(r,"desktop-state.json")),!p&&W.existsSync(w))try{p=Array.isArray(JSON.parse(W.readFileSync(w,"utf8"))?.stickers)}catch{}}if(h!=="agy-stickers"&&!x&&!p)throw new Error(`Refusing to unlink "${u}": not a recognized agy-stickers ${t} path`);return}let d=ct(r);if(c(d))throw new Error(`Refusing to recursively remove protected path: ${d}`);let f=ne.basename(d).toLowerCase();if(t==="plugin"){let u=!1,h=ne.join(d,"plugin.json");if(W.existsSync(h))try{u=JSON.parse(W.readFileSync(h,"utf8"))?.name==="agy-stickers"}catch{}if(f!=="agy-stickers"&&!u)throw new Error(`Refusing to remove "${d}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let u=ne.join(d,"library.json"),h=W.existsSync(ne.join(d,"desktop-state.json"));if(!h&&W.existsSync(u))try{h=Array.isArray(JSON.parse(W.readFileSync(u,"utf8"))?.stickers)}catch{}let g=ne.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),b=i(d)===i(g);if(f!=="agy-stickers"&&!h&&!b)throw new Error(`Refusing to purge "${d}": not a recognized agy-stickers data directory`)}}function ac(e){return Br(e||Tt(),Tt())}function Bn(e,t){return!!t||ac(e)}function vo(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,configPath:i,lang:s}={}){let o=Qt[$e(s)],a=ne.resolve(e||Tt()),l=Bn(a,i),c=On(a);if(c?(po(a,"plugin"),c.isSymbolicLink()?ho(a):W.rmSync(a,{recursive:!0,force:!0}),console.log(o.uninstalledDir(a))):console.log(o.notInstalled(a)),l)try{Fn(Ir(i),!1)}catch{}let d=tt(n),f=On(d);r?f&&(po(d,"data"),f.isSymbolicLink()?ho(d):W.rmSync(d,{recursive:!0,force:!0}),console.log(o.purgedData(d))):W.existsSync(d)&&(console.log(o.keptData(d)),!t&&W.existsSync(ne.join(d,"desktop-state.json"))&&console.log(o.desktopStillActive))}async function lc({targetDir:e,target:t,dataDir:r,configPath:n,purgeFlag:i,keepDataFlag:s,lang:o}={}){let a=Qt[$e(o)],l=!1,c=Xt({target:t,dataDir:r});if(c.found&&c.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Tr(a.qUninstDesktop,!0))){let u=Jt("uninstall",{target:t||c.target,dataDir:r,restart:process.platform==="win32"});console.log(u.changed?a.desktopRestored(u.target):a.desktopAlreadyStock(u.target)),l=!0}let d=tt(r),f=!1;i?f=!0:!s&&W.existsSync(d)&&process.stdin.isTTY&&(f=await Tr(a.qPurgeData(d),!0)),vo(e,{silentDesktopHint:l,purgeData:f,dataDir:r,configPath:n,lang:o})}function qe(e,t="",r=!1){if(e===void 0)return r;if(e===!0||e===!1)return e;let n=String(e).trim().toLowerCase();if(n==="true"||n==="1"||n==="yes"||n==="on")return!0;if(n==="false"||n==="0"||n==="no"||n==="off"||n==="")return!1;throw new Error(`Invalid boolean value for --${t}: "${e}"`)}function Ir(e){return ne.resolve(e||ne.join(Dn.homedir(),".gemini","config","config.json"))}function wo(e){let t=ne.resolve(e||Tt()),r=ne.join(t,"plugin.json");if(!W.existsSync(r))throw new Error(`Plugin is not installed at "${t}". Run "node dist/cli.mjs install" first.`);let n=null;try{n=JSON.parse(W.readFileSync(r,"utf8"))}catch{}if(n?.name!=="agy-stickers")throw new Error(`Refusing operation on "${t}": not a recognized agy-stickers plugin directory`);return t}var Zt="agy-stickers/agy_stickers";function bo(e){if(!W.existsSync(e))return{exists:!1,data:{},valid:!0};try{let t=JSON.parse(W.readFileSync(e,"utf8"));return!t||typeof t!="object"||Array.isArray(t)?{exists:!0,data:null,valid:!1}:{exists:!0,data:t,valid:!0}}catch{return{exists:!0,data:null,valid:!1}}}function Fn(e,t){let r=bo(e);if(!r.valid)throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${e}`);let n=r.data||{};return t?((!n.sidecars||typeof n.sidecars!="object"||Array.isArray(n.sidecars))&&(n.sidecars={}),n.sidecars[Zt]={...n.sidecars[Zt]||{},enabled:!0},Ne(e,JSON.stringify(n,null,2)+`
`),!0):n.sidecars&&typeof n.sidecars=="object"&&Object.prototype.hasOwnProperty.call(n.sidecars,Zt)?(delete n.sidecars[Zt],Ne(e,JSON.stringify(n,null,2)+`
`),!0):!1}function Rn(e){let t=ne.resolve(e||Tt());return{dest:t,dir:ne.join(t,"sidecars","agy_stickers"),file:ne.join(t,"sidecars","agy_stickers","sidecar.json")}}function ko(e,{configPath:t}={}){let r=go(),n=wo(e),{dir:i,file:s}=Rn(n),o=[ne.join(n,"assets","sidecar.template.json"),ne.join(r,"assets","sidecar.template.json")].find(l=>W.existsSync(l));if(!o)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");W.mkdirSync(i,{recursive:!0});let a=JSON.parse(W.readFileSync(o,"utf8"));return a&&typeof a=="object"&&a.command==="node"&&(a.command=yo()),W.writeFileSync(s,JSON.stringify(a,null,2)+`
`,"utf8"),Bn(n,t)&&Fn(Ir(t),!0),s}function cc(e,{configPath:t}={}){let r=wo(e),{dir:n,file:i}=Rn(r),s=Bn(r,t)?Fn(Ir(t),!1):!1,o=!1;W.existsSync(i)&&(W.unlinkSync(i),o=!0);try{W.existsSync(n)&&W.readdirSync(n).length===0&&W.rmdirSync(n)}catch{}let a=ne.join(r,"sidecars");try{W.existsSync(a)&&W.readdirSync(a).length===0&&W.rmdirSync(a)}catch{}return{removed:o||s,dest:i}}async function fc({targetDir:e,target:t,dataDir:r,configPath:n}={}){let{file:i}=Rn(e),s=W.existsSync(i),o=Ir(n),a=bo(o),l=!!(a.valid&&a.data?.sidecars?.[Zt]?.enabled===!0),c=fo({portFile:Ln()}),d=!1;if(c.port)try{await uo(c.port,{timeoutMs:800}),d=!0}catch{}let f=Xt({target:t,dataDir:r});return{installed:s,enabledInConfig:l,enabled:s&&l,sidecarConfigPath:i,globalConfigPath:o,devToolsPortFile:c.portFile,devToolsPort:c.port,portSource:c.source,cdpReachable:d,asarInstalled:!!f.installed}}var at=e=>console.log(JSON.stringify(e,null,2));async function dc(){if((Number(String(process.versions?.node||"0").split(".")[0])||0)<20)throw new Error(`Node.js 20+ is required (found v${process.versions?.node||"unknown"}). Please upgrade from https://nodejs.org/`);let{pos:t,flags:r}=nc(process.argv.slice(2)),n=t[0],i=r.lang,s=Qt[$e(i)];if(!n||n==="help"||r.help)return console.log(s.help);let o=r["data-dir"];if(n==="install")return qe(r.interactive,"interactive")?oc({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,coreOnly:qe(r["core-only"],"core-only"),lang:i}):xo(r.dir,{lang:i,dataDir:o});if(n==="uninstall")return qe(r.interactive,"interactive")?lc({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,purgeFlag:qe(r.purge,"purge"),keepDataFlag:qe(r["keep-data"],"keep-data"),lang:i}):vo(r.dir,{purgeData:qe(r.purge,"purge"),dataDir:o,configPath:r.config,lang:i});if(n==="desktop"){let l=t[1],c=r.target,d=qe(r.restart,"restart");if(l==="install"||l==="uninstall"){let f=Jt(l,{target:c,dataDir:o,restart:d}),u=l==="install"?f.changed?s.desktopWritten(f.target):s.desktopUpToDate(f.target):f.changed?s.desktopRestored(f.target):s.desktopAlreadyStock(f.target);console.log(u),d||console.log(s.restartHint);return}if(l==="status")return at(Xt({target:c,dataDir:o}));if(l==="watch")return void lo({target:c,dataDir:o});if(l==="sidecar-enable"){let f=ko(r.dir,{configPath:r.config});return console.log(s.sidecarEnabled(f))}if(l==="sidecar-disable"){let f=cc(r.dir,{configPath:r.config});return console.log(f.removed?s.sidecarDisabled(f.dest):s.sidecarNotEnabled(f.dest))}if(l==="sidecar-status")return at(await fc({targetDir:r.dir,target:c,dataDir:o,configPath:r.config}));throw new Error(`Unknown desktop subcommand: ${l}`)}if(n==="doctor"){let l=qe(r.repair,"repair"),c=new ut(o,{createDirs:l}).doctor({repair:l});at(c),c.healthy||(process.exitCode=1);return}if(n==="stats"){let l=new ut(o,{createDirs:!1});return at({dataDir:l.dataDir,...l.stats()})}let a=new ut(o);if(n==="import-folder"){if(!t[1])throw new Error("Please specify a local folder path");return at(Gs(a,t[1],{recursive:!qe(r["no-recursive"],"no-recursive"),dedupePerceptual:!qe(r["no-dedupe"],"no-dedupe"),limit:Number(r.limit)||300}))}if(n==="import-pack"){if(!t[1])throw new Error("Please specify a ZIP pack path");return at(Us(a,W.readFileSync(ne.resolve(t[1]))))}if(n==="export-pack")return at(Ns(a,{outPath:r.out}));if(n==="auto-tag"){let l=await Ks(a,{provider:r.provider||(r["env-key"]?"":"gemini"),keySource:r["env-key"]?"env":qe(r["no-key"],"no-key")?"none":"auto",envKeyName:r["env-key"]||"",apiKey:r["api-key"],baseUrl:r["base-url"],model:r.model,lang:$e(i),batchSize:Number(r["batch-size"])||16,onProgress:c=>console.log(s.batchProgress(c))});at(l),(l.errors.length>0||l.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${n}`)}dc().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
