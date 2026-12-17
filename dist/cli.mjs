#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var pa=Object.create;var qn=Object.defineProperty;var ga=Object.getOwnPropertyDescriptor;var ma=Object.getOwnPropertyNames;var ya=Object.getPrototypeOf,xa=Object.prototype.hasOwnProperty;var Pe=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var we=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var va=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of ma(t))!xa.call(e,i)&&i!==r&&qn(e,i,{get:()=>t[i],enumerable:!(n=ga(t,i))||n.enumerable});return e};var Lr=(e,t,r)=>(r=e!=null?pa(ya(e)):{},va(t||!e||!e.__esModule?qn(r,"default",{value:e,enumerable:!0}):r,e));var Zr=we((cc,ui)=>{"use strict";var Xa=Pe("util"),di=Pe("stream"),Ye=ui.exports=function(){di.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};Xa.inherits(Ye,di);Ye.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};Ye.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};Ye.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};Ye.prototype.destroySoon=Ye.prototype.end;Ye.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};Ye.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};Ye.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};Ye.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};Ye.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var en=we(Qr=>{"use strict";var it=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];Qr.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,a=(t-i)/8;for(let o=0;o<it.length;o++){let l=it[o],c=s*l.x.length,f=a*l.y.length;for(let d=0;d<l.x.length&&l.x[d]<n;d++)c++;for(let d=0;d<l.y.length&&l.y[d]<i;d++)f++;c>0&&f>0&&r.push({width:c,height:f,index:o})}return r};Qr.getInterlaceIterator=function(e){return function(t,r,n){let i=t%it[n].x.length,s=(t-i)/it[n].x.length*8+it[n].x[i],a=r%it[n].y.length,o=(r-a)/it[n].y.length*8+it[n].y[a];return s*4+o*e*4}}});var tn=we((dc,hi)=>{"use strict";hi.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),a=Math.abs(i-r),o=Math.abs(i-n);return s<=a&&s<=o?t:a<=o?r:n}});var rn=we((uc,gi)=>{"use strict";var Za=en(),Qa=tn();function pi(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var kt=gi.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,a=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let o=Za.getImagePasses(r,n);for(let l=0;l<o.length;l++)this._images.push({byteWidth:pi(o[l].width,s,a),height:o[l].height,lineIndex:0})}else this._images.push({byteWidth:pi(r,s,a),height:n,lineIndex:0});a===8?this._xComparison=s:a===16?this._xComparison=s*2:this._xComparison=1};kt.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};kt.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let a=e[1+s],o=s>i?t[s-n]:0;t[s]=a+o}};kt.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],a=n?n[i]:0;t[i]=s+a}};kt.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let a=0;a<r;a++){let o=e[1+a],l=s?s[a]:0,c=a>i?t[a-n]:0,f=Math.floor((c+l)/2);t[a]=o+f}};kt.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let a=0;a<r;a++){let o=e[1+a],l=s?s[a]:0,c=a>i?t[a-n]:0,f=a>i&&s?s[a-n]:0,d=Qa(c,l,f);t[a]=o+d}};kt.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var xi=we((hc,yi)=>{"use strict";var eo=Pe("util"),mi=Zr(),to=rn(),ro=yi.exports=function(e){mi.call(this);let t=[],r=this;this._filter=new to(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};eo.inherits(ro,mi)});var St=we((pc,vi)=>{"use strict";vi.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var an=we((gc,wi)=>{"use strict";var nn=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;nn[e]=t}})();var sn=wi.exports=function(){this._crc=-1};sn.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=nn[(this._crc^e[t])&255]^this._crc>>>8;return!0};sn.prototype.crc32=function(){return this._crc^-1};sn.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=nn[(t^e[r])&255]^t>>>8;return t^-1}});var on=we((mc,bi)=>{"use strict";var Te=St(),no=an(),Ie=bi.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Te.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Te.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Te.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Te.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Te.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Te.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Ie.prototype.start=function(){this.read(Te.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Ie.prototype._parseSignature=function(e){let t=Te.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Ie.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Te.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new no,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Ie.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Ie.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Ie.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Ie.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Ie.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],a=e[11],o=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Te.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(a!==0){this.error(new Error("Unsupported filter method"));return}if(o!==0&&o!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let l=Te.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!o,palette:!!(i&Te.COLORTYPE_PALETTE),color:!!(i&Te.COLORTYPE_COLOR),alpha:!!(i&Te.COLORTYPE_ALPHA),bpp:l,colorType:i}),this._handleChunkEnd()};Ie.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Ie.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Ie.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Ie.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Te.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Te.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Te.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Ie.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Ie.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Te.GAMMA_DIVISION),this._handleChunkEnd()};Ie.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Ie.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Te.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Ie.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Ie.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var ln=we(Si=>{"use strict";var ki=en(),io=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],so=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function ao(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let a,o,l,c,f,d,u,h;switch(t){default:throw new Error("unrecognised depth");case 16:u=e[n],n++,r.push((s<<8)+u);break;case 4:u=s&15,h=s>>4,r.push(h,u);break;case 2:f=s&3,d=s>>2&3,u=s>>4&3,h=s>>6&3,r.push(h,u,d,f);break;case 1:a=s&1,o=s>>1&1,l=s>>2&1,c=s>>3&1,f=s>>4&1,d=s>>5&1,u=s>>6&1,h=s>>7&1,r.push(h,u,d,f,c,l,o,a);break}}return{get:function(s){for(;r.length<s;)i();let a=r.slice(0,s);return r=r.slice(s),a},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function oo(e,t,r,n,i,s){let a=e.width,o=e.height,l=e.index;for(let c=0;c<o;c++)for(let f=0;f<a;f++){let d=r(f,c,l);io[n](t,i,d,s),s+=n}return s}function lo(e,t,r,n,i,s){let a=e.width,o=e.height,l=e.index;for(let c=0;c<o;c++){for(let f=0;f<a;f++){let d=i.get(n),u=r(f,c,l);so[n](t,d,u,s)}i.resetAfterLine()}}Si.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,a=t.interlace,o;i!==8&&(o=ao(e,i));let l;i<=8?l=Buffer.alloc(r*n*4):l=new Uint16Array(r*n*4);let c=Math.pow(2,i)-1,f=0,d,u;if(a)d=ki.getImagePasses(r,n),u=ki.getInterlaceIterator(r,n);else{let h=0;u=function(){let g=h;return h+=4,g},d=[{width:r,height:n}]}for(let h=0;h<d.length;h++)i===8?f=oo(d[h],l,u,s,e,f):lo(d[h],l,u,s,o,c);if(i===8){if(f!==e.length)throw new Error("extra data found")}else o.end();return l}});var cn=we((xc,Ei)=>{"use strict";function co(e,t,r,n,i){let s=0;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let l=i[e[s]];if(!l)throw new Error("index "+e[s]+" not in palette");for(let c=0;c<4;c++)t[s+c]=l[c];s+=4}}function fo(e,t,r,n,i){let s=0;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let l=!1;if(i.length===1?i[0]===e[s]&&(l=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(l=!0),l)for(let c=0;c<4;c++)t[s+c]=0;s+=4}}function uo(e,t,r,n,i){let s=255,a=Math.pow(2,i)-1,o=0;for(let l=0;l<n;l++)for(let c=0;c<r;c++){for(let f=0;f<4;f++)t[o+f]=Math.floor(e[o+f]*s/a+.5);o+=4}}Ei.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,a=t.colorType,o=t.transColor,l=t.palette,c=e;return a===3?co(e,c,i,s,l):(o&&fo(e,c,i,s,o),n!==8&&!r&&(n===16&&(c=Buffer.alloc(i*s*4)),uo(e,c,i,s,n))),c}});var Ci=we((vc,Ai)=>{"use strict";var ho=Pe("util"),fn=Pe("zlib"),_i=Zr(),po=xi(),go=on(),mo=ln(),yo=cn(),Ve=Ai.exports=function(e){_i.call(this),this._parser=new go(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};ho.inherits(Ve,_i);Ve.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};Ve.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=fn.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,fn.Z_MIN_CHUNK);this._inflate=fn.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(o){i&&s(o)}),this._filter.on("complete",this._complete.bind(this));let a=this._filter.write.bind(this._filter);this._inflate.on("data",function(o){i&&(o.length>i&&(o=o.slice(0,i)),i-=o.length,a(o))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};Ve.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new po(this._bitmapInfo)};Ve.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};Ve.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};Ve.prototype._simpleTransparency=function(){this._metaData.alpha=!0};Ve.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};Ve.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};Ve.prototype._complete=function(e){if(this.errord)return;let t;try{let r=mo.dataToBitMap(e,this._bitmapInfo);t=yo(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var Ii=we((wc,Ti)=>{"use strict";var $e=St();Ti.exports=function(e,t,r,n){let i=[$e.COLORTYPE_COLOR_ALPHA,$e.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let g=(function(){let b=new ArrayBuffer(2);return new DataView(b).setInt16(0,256,!0),new Int16Array(b)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&g)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),a=255,o=$e.COLORTYPE_TO_BPP_MAP[n.inputColorType];o===4&&!n.inputHasAlpha&&(o=3);let l=$e.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(a=65535,l*=2);let c=Buffer.alloc(t*r*l),f=0,d=0,u=n.bgColor||{};u.red===void 0&&(u.red=a),u.green===void 0&&(u.green=a),u.blue===void 0&&(u.blue=a);function h(){let g,b,y,p=a;switch(n.inputColorType){case $e.COLORTYPE_COLOR_ALPHA:p=s[f+3],g=s[f],b=s[f+1],y=s[f+2];break;case $e.COLORTYPE_COLOR:g=s[f],b=s[f+1],y=s[f+2];break;case $e.COLORTYPE_ALPHA:p=s[f+1],g=s[f],b=g,y=g;break;case $e.COLORTYPE_GRAYSCALE:g=s[f],b=g,y=g;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(p/=a,g=Math.min(Math.max(Math.round((1-p)*u.red+p*g),0),a),b=Math.min(Math.max(Math.round((1-p)*u.green+p*b),0),a),y=Math.min(Math.max(Math.round((1-p)*u.blue+p*y),0),a))),{red:g,green:b,blue:y,alpha:p}}for(let g=0;g<r;g++)for(let b=0;b<t;b++){let y=h(s,f);switch(n.colorType){case $e.COLORTYPE_COLOR_ALPHA:case $e.COLORTYPE_COLOR:n.bitDepth===8?(c[d]=y.red,c[d+1]=y.green,c[d+2]=y.blue,i&&(c[d+3]=y.alpha)):(c.writeUInt16BE(y.red,d),c.writeUInt16BE(y.green,d+2),c.writeUInt16BE(y.blue,d+4),i&&c.writeUInt16BE(y.alpha,d+6));break;case $e.COLORTYPE_ALPHA:case $e.COLORTYPE_GRAYSCALE:{let p=(y.red+y.green+y.blue)/3;n.bitDepth===8?(c[d]=p,i&&(c[d+1]=y.alpha)):(c.writeUInt16BE(p,d),i&&c.writeUInt16BE(y.alpha,d+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}f+=o,d+=l}return c}});var Pi=we((bc,Li)=>{"use strict";var Mi=tn();function xo(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function vo(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function wo(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,l=e[t+a]-o;n[i+a]=l}}function bo(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=e[t+s]-a;i+=Math.abs(o)}return i}function ko(e,t,r,n,i){for(let s=0;s<r;s++){let a=t>0?e[t+s-r]:0,o=e[t+s]-a;n[i+s]=o}}function So(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let a=t>0?e[s-r]:0,o=e[s]-a;n+=Math.abs(o)}return n}function Eo(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,l=t>0?e[t+a-r]:0,c=e[t+a]-(o+l>>1);n[i+a]=c}}function _o(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=t>0?e[t+s-r]:0,l=e[t+s]-(a+o>>1);i+=Math.abs(l)}return i}function Ao(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,l=t>0?e[t+a-r]:0,c=t>0&&a>=s?e[t+a-(r+s)]:0,f=e[t+a]-Mi(o,l,c);n[i+a]=f}}function Co(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=t>0?e[t+s-r]:0,l=t>0&&s>=n?e[t+s-(r+n)]:0,c=e[t+s]-Mi(a,o,l);i+=Math.abs(c)}return i}var To={0:xo,1:wo,2:ko,3:Eo,4:Ao},Io={0:vo,1:bo,2:So,3:_o,4:Co};Li.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let a=t*i,o=0,l=0,c=Buffer.alloc((a+1)*r),f=s[0];for(let d=0;d<r;d++){if(s.length>1){let u=1/0;for(let h=0;h<s.length;h++){let g=Io[s[h]](e,l,a,i);g<u&&(f=s[h],u=g)}}c[o]=f,o++,To[f](e,l,a,c,o,i),o+=a,l+=a}return c}});var dn=we((kc,Oi)=>{"use strict";var Oe=St(),Mo=an(),Lo=Ii(),Po=Pi(),Oo=Pe("zlib"),st=Oi.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||Oo.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:Oe.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:Oe.COLORTYPE_COLOR_ALPHA,[Oe.COLORTYPE_GRAYSCALE,Oe.COLORTYPE_COLOR,Oe.COLORTYPE_COLOR_ALPHA,Oe.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([Oe.COLORTYPE_GRAYSCALE,Oe.COLORTYPE_COLOR,Oe.COLORTYPE_COLOR_ALPHA,Oe.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};st.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};st.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};st.prototype.filterData=function(e,t,r){let n=Lo(e,t,r,this._options),i=Oe.COLORTYPE_TO_BPP_MAP[this._options.colorType];return Po(n,t,r,this._options,i)};st.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(Mo.crc32(n.slice(4,n.length-4)),n.length-4),n};st.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*Oe.GAMMA_DIVISION),0),this._packChunk(Oe.TYPE_gAMA,t)};st.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(Oe.TYPE_IHDR,r)};st.prototype.packIDAT=function(e){return this._packChunk(Oe.TYPE_IDAT,e)};st.prototype.packIEND=function(){return this._packChunk(Oe.TYPE_IEND,null)}});var Ri=we((Sc,Fi)=>{"use strict";var Do=Pe("util"),Di=Pe("stream"),Bo=St(),Fo=dn(),Bi=Fi.exports=function(e){Di.call(this);let t=e||{};this._packer=new Fo(t),this._deflate=this._packer.createDeflate(),this.readable=!0};Do.inherits(Bi,Di);Bi.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(Bo.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var $i=we((jt,zi)=>{"use strict";var Ni=Pe("assert").ok,Et=Pe("zlib"),Ro=Pe("util"),Ui=Pe("buffer").kMaxLength;function ut(e){if(!(this instanceof ut))return new ut(e);e&&e.chunkSize<Et.Z_MIN_CHUNK&&(e.chunkSize=Et.Z_MIN_CHUNK),Et.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function No(e){return new ut(e)}function ji(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}ut.prototype._processChunk=function(e,t,r){if(typeof r=="function")return Et.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,a=this._maxLength,o=0,l=[],c=0,f;this.on("error",function(g){f=g});function d(g,b){if(n._hadError)return;let y=s-b;if(Ni(y>=0,"have should not go down"),y>0){let p=n._buffer.slice(n._offset,n._offset+y);if(n._offset+=y,p.length>a&&(p=p.slice(0,a)),l.push(p),c+=p.length,a-=p.length,a===0)return!1}return(b===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),b===0?(o+=i-g,i=g,!0):!1}Ni(this._handle,"zlib binding closed");let u;do u=this._handle.writeSync(t,e,o,i,this._buffer,this._offset,s),u=u||this._writeState;while(!this._hadError&&d(u[0],u[1]));if(this._hadError)throw f;if(c>=Ui)throw ji(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+Ui.toString(16)+" bytes");let h=Buffer.concat(l,c);return ji(this),h};Ro.inherits(ut,Et.Inflate);function Uo(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=Et.Z_FINISH),e._processChunk(t,r)}function Gi(e,t){return Uo(new ut(t),e)}zi.exports=jt=Gi;jt.Inflate=ut;jt.createInflate=No;jt.inflateSync=Gi});var un=we((Ec,Yi)=>{"use strict";var Hi=Yi.exports=function(e){this._buffer=e,this._reads=[]};Hi.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};Hi.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var Wi=we(qi=>{"use strict";var jo=un(),Go=rn();qi.process=function(e,t){let r=[],n=new jo(e);return new Go(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var Xi=we((Ac,Ji)=>{"use strict";var Ki=!0,Vi=Pe("zlib"),zo=$i();Vi.deflateSync||(Ki=!1);var $o=un(),Ho=Wi(),Yo=on(),qo=ln(),Wo=cn();Ji.exports=function(e,t){if(!Ki)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(S){r=S}let i;function s(S){i=S}function a(S){i.transColor=S}function o(S){i.palette=S}function l(){i.alpha=!0}let c;function f(S){c=S}let d=[];function u(S){d.push(S)}let h=new $o(e);if(new Yo(t,{read:h.read.bind(h),error:n,metadata:s,gamma:f,palette:o,transColor:a,inflateData:u,simpleTransparency:l}).start(),h.process(),r)throw r;let b=Buffer.concat(d);d.length=0;let y;if(i.interlace)y=Vi.inflateSync(b);else{let m=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;y=zo(b,{chunkSize:m,maxLength:m})}if(b=null,!y||!y.length)throw new Error("bad png - invalid inflate data response");let p=Ho.process(y,i);b=null;let w=qo.dataToBitMap(p,i);p=null;let v=Wo(w,i,t.skipRescale);return i.data=v,i.gamma=c||0,i}});var ts=we((Cc,es)=>{"use strict";var Zi=!0,Qi=Pe("zlib");Qi.deflateSync||(Zi=!1);var Ko=St(),Vo=dn();es.exports=function(e,t){if(!Zi)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new Vo(r),i=[];i.push(Buffer.from(Ko.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),a=Qi.deflateSync(s,n.getDeflateOptions());if(s=null,!a||!a.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(a)),i.push(n.packIEND()),Buffer.concat(i)}});var rs=we(hn=>{"use strict";var Jo=Xi(),Xo=ts();hn.read=function(e,t){return Jo(e,t||{})};hn.write=function(e,t){return Xo(e,t)}});var ss=we(is=>{"use strict";var Zo=Pe("util"),ns=Pe("stream"),Qo=Ci(),el=Ri(),tl=rs(),Fe=is.PNG=function(e){ns.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new Qo(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new el(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};Zo.inherits(Fe,ns);Fe.sync=tl;Fe.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Fe.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Fe.prototype.write=function(e){return this._parser.write(e),!0};Fe.prototype.end=function(e){this._parser.end(e)};Fe.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Fe.prototype._gamma=function(e){this.gamma=e};Fe.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Fe.bitblt=function(e,t,r,n,i,s,a,o){if(r|=0,n|=0,i|=0,s|=0,a|=0,o|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(a>t.width||o>t.height||a+i>t.width||o+s>t.height)throw new Error("bitblt writing outside image");for(let l=0;l<s;l++)e.data.copy(t.data,(o+l)*t.width+a<<2,(n+l)*e.width+r<<2,(n+l)*e.width+r+i<<2)};Fe.prototype.bitblt=function(e,t,r,n,i,s,a){return Fe.bitblt(this,e,t,r,n,i,s,a),this};Fe.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};Fe.prototype.adjustGamma=function(){Fe.adjustGamma(this)}});var ls=we((Mc,dr)=>{var os=os||function(e){return Buffer.from(e).toString("base64")};function rl(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),a=new Array(64),o=new Array(64),l,c,f,d,u=new Array(65535),h=new Array(65535),g=new Array(64),b=new Array(64),y=[],p=0,w=7,v=new Array(64),S=new Array(64),m=new Array(64),I=new Array(256),x=new Array(2048),E,T=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],A=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],O=[0,1,2,3,4,5,6,7,8,9,10,11],D=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],B=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],N=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],L=[0,1,2,3,4,5,6,7,8,9,10,11],C=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],P=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function M(_){for(var X=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],ie=0;ie<64;ie++){var ne=n((X[ie]*_+50)/100);ne<1?ne=1:ne>255&&(ne=255),i[T[ie]]=ne}for(var le=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],fe=0;fe<64;fe++){var he=n((le[fe]*_+50)/100);he<1?he=1:he>255&&(he=255),s[T[fe]]=he}for(var pe=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],_e=0,ve=0;ve<8;ve++)for(var j=0;j<8;j++)a[_e]=1/(i[T[_e]]*pe[ve]*pe[j]*8),o[_e]=1/(s[T[_e]]*pe[ve]*pe[j]*8),_e++}function U(_,X){for(var ie=0,ne=0,le=new Array,fe=1;fe<=16;fe++){for(var he=1;he<=_[fe];he++)le[X[ne]]=[],le[X[ne]][0]=ie,le[X[ne]][1]=fe,ne++,ie++;ie*=2}return le}function K(){l=U(A,O),c=U(N,L),f=U(D,B),d=U(C,P)}function z(){for(var _=1,X=2,ie=1;ie<=15;ie++){for(var ne=_;ne<X;ne++)h[32767+ne]=ie,u[32767+ne]=[],u[32767+ne][1]=ie,u[32767+ne][0]=ne;for(var le=-(X-1);le<=-_;le++)h[32767+le]=ie,u[32767+le]=[],u[32767+le][1]=ie,u[32767+le][0]=X-1+le;_<<=1,X<<=1}}function H(){for(var _=0;_<256;_++)x[_]=19595*_,x[_+256>>0]=38470*_,x[_+512>>0]=7471*_+32768,x[_+768>>0]=-11059*_,x[_+1024>>0]=-21709*_,x[_+1280>>0]=32768*_+8421375,x[_+1536>>0]=-27439*_,x[_+1792>>0]=-5329*_}function $(_){for(var X=_[0],ie=_[1]-1;ie>=0;)X&1<<ie&&(p|=1<<w),ie--,w--,w<0&&(p==255?(k(255),k(0)):k(p),w=7,p=0)}function k(_){y.push(_)}function F(_){k(_>>8&255),k(_&255)}function V(_,X){var ie,ne,le,fe,he,pe,_e,ve,j=0,W,oe=8,ke=64;for(W=0;W<oe;++W){ie=_[j],ne=_[j+1],le=_[j+2],fe=_[j+3],he=_[j+4],pe=_[j+5],_e=_[j+6],ve=_[j+7];var de=ie+ve,ue=ie-ve,ye=ne+_e,se=ne-_e,ge=le+pe,Me=le-pe,be=fe+he,Ge=fe-he,We=de+be,lt=de-be,pt=ye+ge,gt=ye-ge;_[j]=We+pt,_[j+4]=We-pt;var Ct=(gt+lt)*.707106781;_[j+2]=lt+Ct,_[j+6]=lt-Ct,We=Ge+Me,pt=Me+se,gt=se+ue;var Tt=(We-gt)*.382683433,Zt=.5411961*We+Tt,It=1.306562965*gt+Tt,Mt=pt*.707106781,Lt=ue+Mt,Pt=ue-Mt;_[j+5]=Pt+Zt,_[j+3]=Pt-Zt,_[j+1]=Lt+It,_[j+7]=Lt-It,j+=8}for(j=0,W=0;W<oe;++W){ie=_[j],ne=_[j+8],le=_[j+16],fe=_[j+24],he=_[j+32],pe=_[j+40],_e=_[j+48],ve=_[j+56];var On=ie+ve,Ir=ie-ve,Dn=ne+_e,Bn=ne-_e,Fn=le+pe,Rn=le-pe,Nn=fe+he,ha=fe-he,Ot=On+Nn,Mr=On-Nn,Qt=Dn+Fn,er=Dn-Fn;_[j]=Ot+Qt,_[j+32]=Ot-Qt;var Un=(er+Mr)*.707106781;_[j+16]=Mr+Un,_[j+48]=Mr-Un,Ot=ha+Rn,Qt=Rn+Bn,er=Bn+Ir;var jn=(Ot-er)*.382683433,Gn=.5411961*Ot+jn,zn=1.306562965*er+jn,$n=Qt*.707106781,Hn=Ir+$n,Yn=Ir-$n;_[j+40]=Yn+Gn,_[j+24]=Yn-Gn,_[j+8]=Hn+zn,_[j+56]=Hn-zn,j++}var tr;for(W=0;W<ke;++W)tr=_[W]*X[W],g[W]=tr>0?tr+.5|0:tr-.5|0;return g}function te(){F(65504),F(16),k(74),k(70),k(73),k(70),k(0),k(1),k(1),k(0),F(1),F(1),k(0),k(0)}function Y(_){if(_){F(65505),_[0]===69&&_[1]===120&&_[2]===105&&_[3]===102?F(_.length+2):(F(_.length+5+2),k(69),k(120),k(105),k(102),k(0));for(var X=0;X<_.length;X++)k(_[X])}}function Z(_,X){F(65472),F(17),k(8),F(X),F(_),k(3),k(1),k(17),k(0),k(2),k(17),k(1),k(3),k(17),k(1)}function J(){F(65499),F(132),k(0);for(var _=0;_<64;_++)k(i[_]);k(1);for(var X=0;X<64;X++)k(s[X])}function G(){F(65476),F(418),k(0);for(var _=0;_<16;_++)k(A[_+1]);for(var X=0;X<=11;X++)k(O[X]);k(16);for(var ie=0;ie<16;ie++)k(D[ie+1]);for(var ne=0;ne<=161;ne++)k(B[ne]);k(1);for(var le=0;le<16;le++)k(N[le+1]);for(var fe=0;fe<=11;fe++)k(L[fe]);k(17);for(var he=0;he<16;he++)k(C[he+1]);for(var pe=0;pe<=161;pe++)k(P[pe])}function R(_){typeof _>"u"||_.constructor!==Array||_.forEach(X=>{if(typeof X=="string"){F(65534);var ie=X.length;F(ie+2);var ne;for(ne=0;ne<ie;ne++)k(X.charCodeAt(ne))}})}function re(){F(65498),F(12),k(3),k(1),k(0),k(2),k(17),k(3),k(17),k(0),k(63),k(0)}function q(_,X,ie,ne,le){for(var fe=le[0],he=le[240],pe,_e=16,ve=63,j=64,W=V(_,X),oe=0;oe<j;++oe)b[T[oe]]=W[oe];var ke=b[0]-ie;ie=b[0],ke==0?$(ne[0]):(pe=32767+ke,$(ne[h[pe]]),$(u[pe]));for(var de=63;de>0&&b[de]==0;de--);if(de==0)return $(fe),ie;for(var ue=1,ye;ue<=de;){for(var se=ue;b[ue]==0&&ue<=de;++ue);var ge=ue-se;if(ge>=_e){ye=ge>>4;for(var Me=1;Me<=ye;++Me)$(he);ge=ge&15}pe=32767+b[ue],$(le[(ge<<4)+h[pe]]),$(u[pe]),ue++}return de!=ve&&$(fe),ie}function Q(){for(var _=String.fromCharCode,X=0;X<256;X++)I[X]=_(X)}this.encode=function(_,X){var ie=new Date().getTime();X&&Ee(X),y=new Array,p=0,w=7,F(65496),te(),R(_.comments),Y(_.exifBuffer),J(),Z(_.width,_.height),G(),re();var ne=0,le=0,fe=0;p=0,w=7,this.encode.displayName="_encode_";for(var he=_.data,pe=_.width,_e=_.height,ve=pe*4,j=pe*3,W,oe=0,ke,de,ue,ye,se,ge,Me,be;oe<_e;){for(W=0;W<ve;){for(ye=ve*oe+W,se=ye,ge=-1,Me=0,be=0;be<64;be++)Me=be>>3,ge=(be&7)*4,se=ye+Me*ve+ge,oe+Me>=_e&&(se-=ve*(oe+1+Me-_e)),W+ge>=ve&&(se-=W+ge-ve+4),ke=he[se++],de=he[se++],ue=he[se++],v[be]=(x[ke]+x[de+256>>0]+x[ue+512>>0]>>16)-128,S[be]=(x[ke+768>>0]+x[de+1024>>0]+x[ue+1280>>0]>>16)-128,m[be]=(x[ke+1280>>0]+x[de+1536>>0]+x[ue+1792>>0]>>16)-128;ne=q(v,a,ne,l,f),le=q(S,o,le,c,d),fe=q(m,o,fe,c,d),W+=32}oe+=8}if(w>=0){var Ge=[];Ge[1]=w+1,Ge[0]=(1<<w+1)-1,$(Ge)}if(F(65497),typeof dr>"u")return new Uint8Array(y);return Buffer.from(y);var We,lt};function Ee(_){if(_<=0&&(_=1),_>100&&(_=100),E!=_){var X=0;_<50?X=Math.floor(5e3/_):X=Math.floor(200-_*2),M(X),E=_}}function Be(){var _=new Date().getTime();e||(e=50),Q(),K(),z(),H(),Ee(e);var X=new Date().getTime()-_}Be()}typeof dr<"u"?dr.exports=as:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=as);function as(e,t){typeof t>"u"&&(t=50);var r=new rl(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var fs=we((Lc,gn)=>{var pn=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,a=1567,o=3784,l=5793,c=2896;function f(){}function d(w,v){for(var S=0,m=[],I,x,E=16;E>0&&!w[E-1];)E--;m.push({children:[],index:0});var T=m[0],A;for(I=0;I<E;I++){for(x=0;x<w[I];x++){for(T=m.pop(),T.children[T.index]=v[S];T.index>0;){if(m.length===0)throw new Error("Could not recreate Huffman Table");T=m.pop()}for(T.index++,m.push(T);m.length<=I;)m.push(A={children:[],index:0}),T.children[T.index]=A.children,T=A;S++}I+1<E&&(m.push(A={children:[],index:0}),T.children[T.index]=A.children,T=A)}return m[0].children}function u(w,v,S,m,I,x,E,T,A,O){var D=S.precision,B=S.samplesPerLine,N=S.scanLines,L=S.mcusPerLine,C=S.progressive,P=S.maxH,M=S.maxV,U=v,K=0,z=0;function H(){if(z>0)return z--,K>>z&1;if(K=w[v++],K==255){var j=w[v++];if(j)throw new Error("unexpected marker: "+(K<<8|j).toString(16))}return z=7,K>>>7}function $(j){for(var W=j,oe;(oe=H())!==null;){if(W=W[oe],typeof W=="number")return W;if(typeof W!="object")throw new Error("invalid huffman sequence")}return null}function k(j){for(var W=0;j>0;){var oe=H();if(oe===null)return;W=W<<1|oe,j--}return W}function F(j){var W=k(j);return W>=1<<j-1?W:W+(-1<<j)+1}function V(j,W){var oe=$(j.huffmanTableDC),ke=oe===0?0:F(oe);W[0]=j.pred+=ke;for(var de=1;de<64;){var ue=$(j.huffmanTableAC),ye=ue&15,se=ue>>4;if(ye===0){if(se<15)break;de+=16;continue}de+=se;var ge=t[de];W[ge]=F(ye),de++}}function te(j,W){var oe=$(j.huffmanTableDC),ke=oe===0?0:F(oe)<<A;W[0]=j.pred+=ke}function Y(j,W){W[0]|=H()<<A}var Z=0;function J(j,W){if(Z>0){Z--;return}for(var oe=x,ke=E;oe<=ke;){var de=$(j.huffmanTableAC),ue=de&15,ye=de>>4;if(ue===0){if(ye<15){Z=k(ye)+(1<<ye)-1;break}oe+=16;continue}oe+=ye;var se=t[oe];W[se]=F(ue)*(1<<A),oe++}}var G=0,R;function re(j,W){for(var oe=x,ke=E,de=0;oe<=ke;){var ue=t[oe],ye=W[ue]<0?-1:1;switch(G){case 0:var se=$(j.huffmanTableAC),ge=se&15,de=se>>4;if(ge===0)de<15?(Z=k(de)+(1<<de),G=4):(de=16,G=1);else{if(ge!==1)throw new Error("invalid ACn encoding");R=F(ge),G=de?2:3}continue;case 1:case 2:W[ue]?W[ue]+=(H()<<A)*ye:(de--,de===0&&(G=G==2?3:0));break;case 3:W[ue]?W[ue]+=(H()<<A)*ye:(W[ue]=R<<A,G=0);break;case 4:W[ue]&&(W[ue]+=(H()<<A)*ye);break}oe++}G===4&&(Z--,Z===0&&(G=0))}function q(j,W,oe,ke,de){var ue=oe/L|0,ye=oe%L,se=ue*j.v+ke,ge=ye*j.h+de;j.blocks[se]===void 0&&O.tolerantDecoding||W(j,j.blocks[se][ge])}function Q(j,W,oe){var ke=oe/j.blocksPerLine|0,de=oe%j.blocksPerLine;j.blocks[ke]===void 0&&O.tolerantDecoding||W(j,j.blocks[ke][de])}var Ee=m.length,Be,_,X,ie,ne,le;C?x===0?le=T===0?te:Y:le=T===0?J:re:le=V;var fe=0,he,pe;Ee==1?pe=m[0].blocksPerLine*m[0].blocksPerColumn:pe=L*S.mcusPerColumn,I||(I=pe);for(var _e,ve;fe<pe;){for(_=0;_<Ee;_++)m[_].pred=0;if(Z=0,Ee==1)for(Be=m[0],ne=0;ne<I;ne++)Q(Be,le,fe),fe++;else for(ne=0;ne<I;ne++){for(_=0;_<Ee;_++)for(Be=m[_],_e=Be.h,ve=Be.v,X=0;X<ve;X++)for(ie=0;ie<_e;ie++)q(Be,le,fe,X,ie);if(fe++,fe===pe)break}if(fe===pe)do{if(w[v]===255&&w[v+1]!==0)break;v+=1}while(v<w.length-2);if(z=0,he=w[v]<<8|w[v+1],he<65280)throw new Error("marker was not found");if(he>=65488&&he<=65495)v+=2;else break}return v-U}function h(w,v){var S=[],m=v.blocksPerLine,I=v.blocksPerColumn,x=m<<3,E=new Int32Array(64),T=new Uint8Array(64);function A(U,K,z){var H=v.quantizationTable,$,k,F,V,te,Y,Z,J,G,R=z,re;for(re=0;re<64;re++)R[re]=U[re]*H[re];for(re=0;re<8;++re){var q=8*re;if(R[1+q]==0&&R[2+q]==0&&R[3+q]==0&&R[4+q]==0&&R[5+q]==0&&R[6+q]==0&&R[7+q]==0){G=l*R[0+q]+512>>10,R[0+q]=G,R[1+q]=G,R[2+q]=G,R[3+q]=G,R[4+q]=G,R[5+q]=G,R[6+q]=G,R[7+q]=G;continue}$=l*R[0+q]+128>>8,k=l*R[4+q]+128>>8,F=R[2+q],V=R[6+q],te=c*(R[1+q]-R[7+q])+128>>8,J=c*(R[1+q]+R[7+q])+128>>8,Y=R[3+q]<<4,Z=R[5+q]<<4,G=$-k+1>>1,$=$+k+1>>1,k=G,G=F*o+V*a+128>>8,F=F*a-V*o+128>>8,V=G,G=te-Z+1>>1,te=te+Z+1>>1,Z=G,G=J+Y+1>>1,Y=J-Y+1>>1,J=G,G=$-V+1>>1,$=$+V+1>>1,V=G,G=k-F+1>>1,k=k+F+1>>1,F=G,G=te*s+J*i+2048>>12,te=te*i-J*s+2048>>12,J=G,G=Y*n+Z*r+2048>>12,Y=Y*r-Z*n+2048>>12,Z=G,R[0+q]=$+J,R[7+q]=$-J,R[1+q]=k+Z,R[6+q]=k-Z,R[2+q]=F+Y,R[5+q]=F-Y,R[3+q]=V+te,R[4+q]=V-te}for(re=0;re<8;++re){var Q=re;if(R[8+Q]==0&&R[16+Q]==0&&R[24+Q]==0&&R[32+Q]==0&&R[40+Q]==0&&R[48+Q]==0&&R[56+Q]==0){G=l*z[re+0]+8192>>14,R[0+Q]=G,R[8+Q]=G,R[16+Q]=G,R[24+Q]=G,R[32+Q]=G,R[40+Q]=G,R[48+Q]=G,R[56+Q]=G;continue}$=l*R[0+Q]+2048>>12,k=l*R[32+Q]+2048>>12,F=R[16+Q],V=R[48+Q],te=c*(R[8+Q]-R[56+Q])+2048>>12,J=c*(R[8+Q]+R[56+Q])+2048>>12,Y=R[24+Q],Z=R[40+Q],G=$-k+1>>1,$=$+k+1>>1,k=G,G=F*o+V*a+2048>>12,F=F*a-V*o+2048>>12,V=G,G=te-Z+1>>1,te=te+Z+1>>1,Z=G,G=J+Y+1>>1,Y=J-Y+1>>1,J=G,G=$-V+1>>1,$=$+V+1>>1,V=G,G=k-F+1>>1,k=k+F+1>>1,F=G,G=te*s+J*i+2048>>12,te=te*i-J*s+2048>>12,J=G,G=Y*n+Z*r+2048>>12,Y=Y*r-Z*n+2048>>12,Z=G,R[0+Q]=$+J,R[56+Q]=$-J,R[8+Q]=k+Z,R[48+Q]=k-Z,R[16+Q]=F+Y,R[40+Q]=F-Y,R[24+Q]=V+te,R[32+Q]=V-te}for(re=0;re<64;++re){var Ee=128+(R[re]+8>>4);K[re]=Ee<0?0:Ee>255?255:Ee}}p(x*I*8);for(var O,D,B=0;B<I;B++){var N=B<<3;for(O=0;O<8;O++)S.push(new Uint8Array(x));for(var L=0;L<m;L++){A(v.blocks[B][L],T,E);var C=0,P=L<<3;for(D=0;D<8;D++){var M=S[N+D];for(O=0;O<8;O++)M[P+O]=T[C++]}}}return S}function g(w){return w<0?0:w>255?255:w}f.prototype={load:function(v){var S=new XMLHttpRequest;S.open("GET",v,!0),S.responseType="arraybuffer",S.onload=(function(){var m=new Uint8Array(S.response||S.mozResponseArrayBuffer);this.parse(m),this.onload&&this.onload()}).bind(this),S.send(null)},parse:function(v){var S=this.opts.maxResolutionInMP*1e3*1e3,m=0,I=v.length;function x(){var se=v[m]<<8|v[m+1];return m+=2,se}function E(){var se=x(),ge=v.subarray(m,m+se-2);return m+=ge.length,ge}function T(se){var ge=1,Me=1,be,Ge;for(Ge in se.components)se.components.hasOwnProperty(Ge)&&(be=se.components[Ge],ge<be.h&&(ge=be.h),Me<be.v&&(Me=be.v));var We=Math.ceil(se.samplesPerLine/8/ge),lt=Math.ceil(se.scanLines/8/Me);for(Ge in se.components)if(se.components.hasOwnProperty(Ge)){be=se.components[Ge];var pt=Math.ceil(Math.ceil(se.samplesPerLine/8)*be.h/ge),gt=Math.ceil(Math.ceil(se.scanLines/8)*be.v/Me),Ct=We*be.h,Tt=lt*be.v,Zt=Tt*Ct,It=[];p(Zt*256);for(var Mt=0;Mt<Tt;Mt++){for(var Lt=[],Pt=0;Pt<Ct;Pt++)Lt.push(new Int32Array(64));It.push(Lt)}be.blocksPerLine=pt,be.blocksPerColumn=gt,be.blocks=It}se.maxH=ge,se.maxV=Me,se.mcusPerLine=We,se.mcusPerColumn=lt}var A=null,O=null,D=null,B,N,L=[],C=[],P=[],M=[],U=x(),K=-1;if(this.comments=[],U!=65496)throw new Error("SOI not found");for(U=x();U!=65497;){var z,H,$;switch(U){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var k=E();if(U===65534){var F=String.fromCharCode.apply(null,k);this.comments.push(F)}U===65504&&k[0]===74&&k[1]===70&&k[2]===73&&k[3]===70&&k[4]===0&&(A={version:{major:k[5],minor:k[6]},densityUnits:k[7],xDensity:k[8]<<8|k[9],yDensity:k[10]<<8|k[11],thumbWidth:k[12],thumbHeight:k[13],thumbData:k.subarray(14,14+3*k[12]*k[13])}),U===65505&&k[0]===69&&k[1]===120&&k[2]===105&&k[3]===102&&k[4]===0&&(this.exifBuffer=k.subarray(5,k.length)),U===65518&&k[0]===65&&k[1]===100&&k[2]===111&&k[3]===98&&k[4]===101&&k[5]===0&&(O={version:k[6],flags0:k[7]<<8|k[8],flags1:k[9]<<8|k[10],transformCode:k[11]});break;case 65499:for(var V=x(),te=V+m-2;m<te;){var Y=v[m++];p(256);var Z=new Int32Array(64);if(Y>>4===0)for(H=0;H<64;H++){var J=t[H];Z[J]=v[m++]}else if(Y>>4===1)for(H=0;H<64;H++){var J=t[H];Z[J]=x()}else throw new Error("DQT: invalid table spec");L[Y&15]=Z}break;case 65472:case 65473:case 65474:x(),B={},B.extended=U===65473,B.progressive=U===65474,B.precision=v[m++],B.scanLines=x(),B.samplesPerLine=x(),B.components={},B.componentsOrder=[];var G=B.scanLines*B.samplesPerLine;if(G>S){var R=Math.ceil((G-S)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${R}MP`)}var re=v[m++],q,Q=0,Ee=0;for(z=0;z<re;z++){q=v[m];var Be=v[m+1]>>4,_=v[m+1]&15,X=v[m+2];if(Be<=0||_<=0)throw new Error("Invalid sampling factor, expected values above 0");B.componentsOrder.push(q),B.components[q]={h:Be,v:_,quantizationIdx:X},m+=3}T(B),C.push(B);break;case 65476:var ie=x();for(z=2;z<ie;){var ne=v[m++],le=new Uint8Array(16),fe=0;for(H=0;H<16;H++,m++)fe+=le[H]=v[m];p(16+fe);var he=new Uint8Array(fe);for(H=0;H<fe;H++,m++)he[H]=v[m];z+=17+fe,(ne>>4===0?M:P)[ne&15]=d(le,he)}break;case 65501:x(),N=x();break;case 65500:x(),x();break;case 65498:var pe=x(),_e=v[m++],ve=[],j;for(z=0;z<_e;z++){j=B.components[v[m++]];var W=v[m++];j.huffmanTableDC=M[W>>4],j.huffmanTableAC=P[W&15],ve.push(j)}var oe=v[m++],ke=v[m++],de=v[m++],ue=u(v,m,B,ve,N,oe,ke,de>>4,de&15,this.opts);m+=ue;break;case 65535:v[m]!==255&&m--;break;default:if(v[m-3]==255&&v[m-2]>=192&&v[m-2]<=254){m-=3;break}else if(U===224||U==225){if(K!==-1)throw new Error(`first unknown JPEG marker at offset ${K.toString(16)}, second unknown JPEG marker ${U.toString(16)} at offset ${(m-1).toString(16)}`);K=m-1;let se=x();if(v[m+se-2]===255){m+=se-2;break}}throw new Error("unknown JPEG marker "+U.toString(16))}U=x()}if(C.length!=1)throw new Error("only single frame JPEGs supported");for(var z=0;z<C.length;z++){var ye=C[z].components;for(var H in ye)ye[H].quantizationTable=L[ye[H].quantizationIdx],delete ye[H].quantizationIdx}this.width=B.samplesPerLine,this.height=B.scanLines,this.jfif=A,this.adobe=O,this.components=[];for(var z=0;z<B.componentsOrder.length;z++){var j=B.components[B.componentsOrder[z]];this.components.push({lines:h(B,j),scaleX:j.h/B.maxH,scaleY:j.v/B.maxV})}},getData:function(v,S){var m=this.width/v,I=this.height/S,x,E,T,A,O,D,B,N,L,C,P=0,M,U,K,z,H,$,k,F,V,te,Y,Z=v*S*this.components.length;p(Z);var J=new Uint8Array(Z);switch(this.components.length){case 1:for(x=this.components[0],C=0;C<S;C++)for(O=x.lines[0|C*x.scaleY*I],L=0;L<v;L++)M=O[0|L*x.scaleX*m],J[P++]=M;break;case 2:for(x=this.components[0],E=this.components[1],C=0;C<S;C++)for(O=x.lines[0|C*x.scaleY*I],D=E.lines[0|C*E.scaleY*I],L=0;L<v;L++)M=O[0|L*x.scaleX*m],J[P++]=M,M=D[0|L*E.scaleX*m],J[P++]=M;break;case 3:for(Y=!0,this.adobe&&this.adobe.transformCode?Y=!0:typeof this.opts.colorTransform<"u"&&(Y=!!this.opts.colorTransform),x=this.components[0],E=this.components[1],T=this.components[2],C=0;C<S;C++)for(O=x.lines[0|C*x.scaleY*I],D=E.lines[0|C*E.scaleY*I],B=T.lines[0|C*T.scaleY*I],L=0;L<v;L++)Y?(M=O[0|L*x.scaleX*m],U=D[0|L*E.scaleX*m],K=B[0|L*T.scaleX*m],F=g(M+1.402*(K-128)),V=g(M-.3441363*(U-128)-.71413636*(K-128)),te=g(M+1.772*(U-128))):(F=O[0|L*x.scaleX*m],V=D[0|L*E.scaleX*m],te=B[0|L*T.scaleX*m]),J[P++]=F,J[P++]=V,J[P++]=te;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(Y=!1,this.adobe&&this.adobe.transformCode?Y=!0:typeof this.opts.colorTransform<"u"&&(Y=!!this.opts.colorTransform),x=this.components[0],E=this.components[1],T=this.components[2],A=this.components[3],C=0;C<S;C++)for(O=x.lines[0|C*x.scaleY*I],D=E.lines[0|C*E.scaleY*I],B=T.lines[0|C*T.scaleY*I],N=A.lines[0|C*A.scaleY*I],L=0;L<v;L++)Y?(M=O[0|L*x.scaleX*m],U=D[0|L*E.scaleX*m],K=B[0|L*T.scaleX*m],z=N[0|L*A.scaleX*m],H=255-g(M+1.402*(K-128)),$=255-g(M-.3441363*(U-128)-.71413636*(K-128)),k=255-g(M+1.772*(U-128))):(H=O[0|L*x.scaleX*m],$=D[0|L*E.scaleX*m],k=B[0|L*T.scaleX*m],z=N[0|L*A.scaleX*m]),J[P++]=255-H,J[P++]=255-$,J[P++]=255-k,J[P++]=255-z;break;default:throw new Error("Unsupported color mode")}return J},copyToImageData:function(v,S){var m=v.width,I=v.height,x=v.data,E=this.getData(m,I),T=0,A=0,O,D,B,N,L,C,P,M,U;switch(this.components.length){case 1:for(D=0;D<I;D++)for(O=0;O<m;O++)B=E[T++],x[A++]=B,x[A++]=B,x[A++]=B,S&&(x[A++]=255);break;case 3:for(D=0;D<I;D++)for(O=0;O<m;O++)P=E[T++],M=E[T++],U=E[T++],x[A++]=P,x[A++]=M,x[A++]=U,S&&(x[A++]=255);break;case 4:for(D=0;D<I;D++)for(O=0;O<m;O++)L=E[T++],C=E[T++],B=E[T++],N=E[T++],P=255-g(L*(1-N/255)+N),M=255-g(C*(1-N/255)+N),U=255-g(B*(1-N/255)+N),x[A++]=P,x[A++]=M,x[A++]=U,S&&(x[A++]=255);break;default:throw new Error("Unsupported color mode")}}};var b=0,y=0;function p(w=0){var v=b+w;if(v>y){var S=Math.ceil((v-y)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${S}MB`)}b=v}return f.resetMaxMemoryUsage=function(w){b=0,y=w},f.getBytesAllocated=function(){return b},f.requestMemoryAllocation=p,f})();typeof gn<"u"?gn.exports=cs:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=cs);function cs(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new pn;s.opts=n,pn.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var a=n.formatAsRGBA?4:3,o=s.width*s.height*a;try{pn.requestMemoryAllocation(o);var l={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(o):Buffer.alloc(o)};s.comments.length>0&&(l.comments=s.comments)}catch(c){throw c instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+o):c instanceof ReferenceError&&c.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):c}return s.copyToImageData(l,n.formatAsRGBA),l}});var us=we((Pc,ds)=>{var nl=ls(),il=fs();ds.exports={encode:nl,decode:il}});var ps=we(mn=>{"use strict";function sl(e,t,r,s){var i=0,s=s===void 0?{}:s,a=s.loop===void 0?null:s.loop,o=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function l(y){var p=y.length;if(p<2||p>256||p&p-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return p}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var c=0,f=0;if(o!==null){for(var d=l(o);d>>=1;)++c;if(d=1<<c,--c,s.background!==void 0){if(f=s.background,f>=d)throw new Error("Background index out of range.");if(f===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(o!==null?128:0)|c,e[i++]=f,e[i++]=0,o!==null)for(var u=0,h=o.length;u<h;++u){var g=o[u];e[i++]=g>>16&255,e[i++]=g>>8&255,e[i++]=g&255}if(a!==null){if(a<0||a>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=a&255,e[i++]=a>>8&255,e[i++]=0}var b=!1;this.addFrame=function(y,p,w,v,S,m){if(b===!0&&(--i,b=!1),m=m===void 0?{}:m,y<0||p<0||y>65535||p>65535)throw new Error("x/y invalid.");if(w<=0||v<=0||w>65535||v>65535)throw new Error("Width/Height invalid.");if(S.length<w*v)throw new Error("Not enough pixels for the frame size.");var I=!0,x=m.palette;if(x==null&&(I=!1,x=o),x==null)throw new Error("Must supply either a local or global palette.");for(var E=l(x),T=0;E>>=1;)++T;E=1<<T;var A=m.delay===void 0?0:m.delay,O=m.disposal===void 0?0:m.disposal;if(O<0||O>3)throw new Error("Disposal out of range.");var D=!1,B=0;if(m.transparent!==void 0&&m.transparent!==null&&(D=!0,B=m.transparent,B<0||B>=E))throw new Error("Transparent color index.");if((O!==0||D||A!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=O<<2|(D===!0?1:0),e[i++]=A&255,e[i++]=A>>8&255,e[i++]=B,e[i++]=0),e[i++]=44,e[i++]=y&255,e[i++]=y>>8&255,e[i++]=p&255,e[i++]=p>>8&255,e[i++]=w&255,e[i++]=w>>8&255,e[i++]=v&255,e[i++]=v>>8&255,e[i++]=I===!0?128|T-1:0,I===!0)for(var N=0,L=x.length;N<L;++N){var C=x[N];e[i++]=C>>16&255,e[i++]=C>>8&255,e[i++]=C&255}return i=al(e,i,T<2?2:T,S),i},this.end=function(){return b===!1&&(e[i++]=59,b=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(y){e=y},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(y){i=y}}function al(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,a=s-1,o=s+1,l=o+1,c=r+1,f=0,d=0;function u(m){for(;f>=m;)e[t++]=d&255,d>>=8,f-=8,t===i+256&&(e[i]=255,i=t++)}function h(m){d|=m<<f,f+=c,u(8)}var g=n[0]&a,b={};h(s);for(var y=1,p=n.length;y<p;++y){var w=n[y]&a,v=g<<8|w,S=b[v];if(S===void 0){for(d|=g<<f,f+=c;f>=8;)e[t++]=d&255,d>>=8,f-=8,t===i+256&&(e[i]=255,i=t++);l===4096?(h(s),l=o+1,c=r+1,b={}):(l>=1<<c&&++c,b[v]=l++),g=w}else g=S}return h(g),h(o),u(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function ol(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,a=i&7,o=1<<a+1,l=e[t++];e[t++];var c=null,f=null;s&&(c=t,f=o,t+=o*3);var d=!0,u=[],h=0,g=null,b=0,y=null;for(this.width=r,this.height=n;d&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,y=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var w=e[t++];h=e[t++]|e[t++]<<8,g=e[t++],(w&1)===0&&(g=null),b=w>>2&7,t++;break;case 254:for(;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var v=e[t++]|e[t++]<<8,S=e[t++]|e[t++]<<8,m=e[t++]|e[t++]<<8,I=e[t++]|e[t++]<<8,x=e[t++],E=x>>7,T=x>>6&1,A=x&7,O=1<<A+1,D=c,B=f,N=!1;if(E){var N=!0;D=t,B=O,t+=O*3}var L=t;for(t++;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}u.push({x:v,y:S,width:m,height:I,has_local_palette:N,palette_offset:D,palette_size:B,data_offset:L,data_length:t-L,transparent_index:g,interlaced:!!T,delay:h,disposal:b});break;case 59:d=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return u.length},this.loopCount=function(){return y},this.frameInfo=function(C){if(C<0||C>=u.length)throw new Error("Frame index out of range.");return u[C]},this.decodeAndBlitFrameBGRA=function(C,P){var M=this.frameInfo(C),U=M.width*M.height,K=new Uint8Array(U);hs(e,M.data_offset,K,U);var z=M.palette_offset,H=M.transparent_index;H===null&&(H=256);var $=M.width,k=r-$,F=$,V=(M.y*r+M.x)*4,te=((M.y+M.height)*r+M.x)*4,Y=V,Z=k*4;M.interlaced===!0&&(Z+=r*4*7);for(var J=8,G=0,R=K.length;G<R;++G){var re=K[G];if(F===0&&(Y+=Z,F=$,Y>=te&&(Z=k*4+r*4*(J-1),Y=V+($+k)*(J<<1),J>>=1)),re===H)Y+=4;else{var q=e[z+re*3],Q=e[z+re*3+1],Ee=e[z+re*3+2];P[Y++]=Ee,P[Y++]=Q,P[Y++]=q,P[Y++]=255}--F}},this.decodeAndBlitFrameRGBA=function(C,P){var M=this.frameInfo(C),U=M.width*M.height,K=new Uint8Array(U);hs(e,M.data_offset,K,U);var z=M.palette_offset,H=M.transparent_index;H===null&&(H=256);var $=M.width,k=r-$,F=$,V=(M.y*r+M.x)*4,te=((M.y+M.height)*r+M.x)*4,Y=V,Z=k*4;M.interlaced===!0&&(Z+=r*4*7);for(var J=8,G=0,R=K.length;G<R;++G){var re=K[G];if(F===0&&(Y+=Z,F=$,Y>=te&&(Z=k*4+r*4*(J-1),Y=V+($+k)*(J<<1),J>>=1)),re===H)Y+=4;else{var q=e[z+re*3],Q=e[z+re*3+1],Ee=e[z+re*3+2];P[Y++]=q,P[Y++]=Q,P[Y++]=Ee,P[Y++]=255}--F}}}function hs(e,t,r,n){for(var i=e[t++],s=1<<i,a=s+1,o=a+1,l=i+1,c=(1<<l)-1,f=0,d=0,u=0,h=e[t++],g=new Int32Array(4096),b=null;;){for(;f<16&&h!==0;)d|=e[t++]<<f,f+=8,h===1?h=e[t++]:--h;if(f<l)break;var y=d&c;if(d>>=l,f-=l,y===s){o=a+1,l=i+1,c=(1<<l)-1,b=null;continue}else if(y===a)break;for(var p=y<o?y:b,w=0,v=p;v>s;)v=g[v]>>8,++w;var S=v,m=u+w+(p!==y?1:0);if(m>n){console.log("Warning, gif stream longer than expected.");return}r[u++]=S,u+=w;var I=u;for(p!==y&&(r[u++]=S),v=p;w--;)v=g[v],r[--I]=v&255,v>>=8;b!==null&&o<4096&&(g[o++]=b<<8|S,o>=c+1&&l<12&&(++l,c=c<<1|1)),b=y}return u!==n&&console.log("Warning, gif stream shorter than expected."),r}try{mn.GifWriter=sl,mn.GifReader=ol}catch{}});import ee from"node:fs";import Ar from"node:os";import ce from"node:path";import $l from"node:readline/promises";import{fileURLToPath as Hl}from"node:url";var ir=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],rr=new Map;for(let e of ir){rr.set(e.key.toLowerCase(),e.key),rr.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)rr.set(t.toLowerCase(),e.key)}function nr(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function ze(e){let t=nr(e);if(t!=="auto")return t;let r=nr(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function sr(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return t?rr.get(t.toLowerCase())||t.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}function Wn(e="en"){return ir.map(t=>e==="zh"?t.zh:t.en)}function Pr(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var wa=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function Kn(e){let t=String(e||"").trim();return wa.find(r=>r.envName===t)||null}var Or="1.2.0";import Dt from"node:crypto";import ae from"node:fs";import ba from"node:os";import Se from"node:path";import{pathToFileURL as ka}from"node:url";var Vn=1,ft=8*1024*1024,xt=64*1024*1024,Bt=512;var Dr=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1}),Sa={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Ea=Buffer.from([137,80,78,71,13,10,26,10]);function ct(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function tt(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||Se.join(ba.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return Se.resolve(t)}function Xe(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(Ea)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function Rr(e){return Sa[e]||"application/octet-stream"}function mt(e){let t=ct(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?t.slice(0,32).trim():t}function Br(e){return String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}function ar(e){return Dt.createHash("sha256").update(e).digest("hex")}function Jn(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function Ne(e,t){ae.mkdirSync(Se.dirname(e),{recursive:!0});let r=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;ae.writeFileSync(r,t);let n=null;for(let i=0;i<10;i++)try{ae.renameSync(r,e),n=null;break}catch(s){if(n=s,s&&(s.code==="EPERM"||s.code==="EBUSY"||s.code==="EACCES")){Jn(35*(i+1));continue}break}if(n){try{ae.unlinkSync(r)}catch{}throw n}}function _a(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Ue(e,t,{timeoutMs:r=8e3}={}){ae.mkdirSync(Se.dirname(e),{recursive:!0});let n=`${process.pid}-${Date.now()}-${Dt.randomBytes(4).toString("hex")}`,i=null,s=Date.now()+r;for(;i===null;)try{i=ae.openSync(e,"wx"),ae.writeSync(i,`${process.pid}
${Date.now()}
${n}
`)}catch(a){if(a?.code!=="EEXIST")throw a;try{let o=ae.statSync(e),l=Date.now()-o.mtimeMs,c=0;try{c=Number.parseInt(ae.readFileSync(e,"utf8").split(/\r?\n/,1)[0],10)}catch{}let f=Number.isInteger(c)&&c>0,d=f&&_a(c),u=f&&!d&&l>250,h=!f&&l>15e3;if(u||h||!d&&l>12e4){ae.unlinkSync(e);continue}}catch{}if(Date.now()>s)throw new Error("Library lock timed out; please retry");Jn(25)}try{return t()}finally{try{ae.closeSync(i)}catch{}try{ae.readFileSync(e,"utf8").includes(n)&&ae.unlinkSync(e)}catch{}}}function Fr(e,t){let r=mt(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=r.slice(0,Math.max(1,32-i.length))+i;if(!e(s.toLowerCase()))return s}return`stk_${Dt.randomBytes(4).toString("hex")}`}var yt=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=tt(t),this.indexPath=Se.join(this.dataDir,"library.json"),this.fingerprintsPath=Se.join(this.dataDir,"fingerprints.json"),this.mediaDir=Se.join(this.dataDir,"media"),this.batchesDir=Se.join(this.dataDir,"batches"),this.exportsDir=Se.join(this.dataDir,"exports"),this.lockPath=Se.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){ae.mkdirSync(this.mediaDir,{recursive:!0}),ae.mkdirSync(this.batchesDir,{recursive:!0}),ae.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:Vn,updatedAt:new Date().toISOString(),prefs:{...Dr},stickers:[]}}getPrefs(){return{...Dr,...this.readIndex().prefs||{}}}savePrefs(t={}){return Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n={...Dr,...r.prefs||{},...t};return t.lang!==void 0&&(n.lang=nr(t.lang)),t.autoTagGuided!==void 0&&(n.autoTagGuided=!!t.autoTagGuided),r.prefs=n,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,a=new Map,o={},l=0,c=0,f=0,d=0;for(let u of t.stickers)i.set(u.id,u),s.set(u.name,u),u.hash&&!a.has(u.hash)&&a.set(u.hash,u),o[u.category]=(o[u.category]||0)+1,u.animated&&l++,u.annotated&&c++,u.pendingTag&&f++,u.pinned&&d++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:a,stats:{total:t.stickers.length,animated:l,annotated:c,pendingTag:f,pinned:d,categories:o}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=ae.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(ae.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=Vn,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);try{Ne(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=ae.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!ae.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(ae.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[a,o]of Object.entries(i))a.startsWith("_")||(s[a]=o);r[n]=s}Ne(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=Se.resolve(this.mediaDir,this._safeMediaFilename(t)),n=Se.relative(this.mediaDir,r);if(!n||n.startsWith("..")||Se.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return ka(this.mediaPathFor(t)).href}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll(){return this._loadCache().doc.stickers}getById(t){return this._loadCache().byId.get(t)||null}getByName(t){return this._loadCache().byName.get(ct(t))||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!ae.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return ae.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(l=>`${l.hash}.${l.ext}`)),s=new Set(t.map(l=>l.hash)),a=n||this.readFingerprints(),o=!1;for(let l of r){let c="";try{c=this._safeMediaFilename(l)}catch{continue}if(!i.has(c)){this._evictMediaLru(c);try{ae.unlinkSync(this.mediaPathFor(l))}catch{}}l.hash&&!s.has(l.hash)&&a[l.hash]&&(delete a[l.hash],o=!0)}if(!n&&o)try{this.writeFingerprints(a)}catch{}return o}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${Rr(t.ext)};base64,${i.toString("base64")}`,a=s.length,o=32*1024*1024;if(a<4*1024*1024){for(;(this._mediaLruBytes+a>o||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=a}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,useCount:Number(t.useCount||0),token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return Fr(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let h of r.stickers)n.set(h.name.toLowerCase(),h),i.add(h.id),h.hash&&!s.has(h.hash)&&s.set(h.hash,h);let a=this.readFingerprints(),o=!1,l=[],c=[],f=[],d=new Date().toISOString();for(let h of t)try{let{name:g,category:b="\u65E5\u5E38\u53CD\u5E94",keywords:y="",buffer:p,meta:w={},annotated:v=!1,pendingTag:S=!1,dedupeByHash:m=!0,autoRename:I=!0}=h;if(!Buffer.isBuffer(p)||p.length===0)throw new Error("Image buffer is empty");if(p.length>ft)throw new Error(`Sticker exceeds maximum size of ${Math.round(ft/1024/1024)} MiB`);let x=w.ext||Xe(p);if(!x)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let E=h.hash||ar(p);if(m&&s.has(E)){c.push(s.get(E));continue}let T=mt(g||(I?`sticker_${E.slice(0,6)}`:"")),A=n.get(T.toLowerCase());if(A){if(!I){if(A.hash===E){c.push(A);continue}throw new Error(`Sticker name "${T}" already exists`)}T=Fr(N=>n.has(N),T)}let O=Se.join(this.mediaDir,`${E}.${x}`);ae.existsSync(O)||Ne(O,p);let D=`stk_${E.slice(0,12)}`;i.has(D)&&(D=`stk_${E.slice(0,8)}_${Dt.randomBytes(2).toString("hex")}`);let B={id:D,name:T,category:sr(b||"\u65E5\u5E38\u53CD\u5E94"),keywords:Br(y),hash:E,dhash:w.dhash||null,ext:x,animated:!!(w.animated??x==="gif"),width:Number(w.width||0),height:Number(w.height||0),bytes:p.length,annotated:!!v,pendingTag:!!S,pinned:!1,useCount:0,createdAt:d,updatedAt:d};r.stickers.push(B),n.set(T.toLowerCase(),B),i.add(D),s.set(E,B),l.push(B),w.fingerprint&&(a[E]=w.fingerprint,o=!0)}catch(g){f.push(g.message)}let u=[];if(l.length>0){let h=new Set(l.map(b=>b.id)),g=[];for(let b of r.stickers)b.isStarter&&!b.pinned&&!b.annotated&&!h.has(b.id)?u.push(b):g.push(b);u.length>0&&(r.stickers=g),this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,u,a)&&(o=!0)}return o&&this.writeFingerprints(a),{added:l,duplicates:c,errors:f,removedStarter:u.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,annotated:s=!0,pendingTag:a}={}){return Ue(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),l=ct(t),c=this._findByKey(o.stickers,l);if(!c)throw new Error(`Sticker not found: "${l}"`);let f=c.name,d=c.name;if(r!==void 0&&String(r).trim()&&(d=mt(r),d.toLowerCase()!==c.name.toLowerCase()&&o.stickers.some(h=>h.id!==c.id&&h.name.toLowerCase()===d.toLowerCase())))throw new Error(`Sticker name "${d}" already exists`);let u=i!==void 0?Br(i):c.keywords;return c.name=d,c.category=n!==void 0?sr(n):c.category,c.keywords=u,s!==void 0&&(c.annotated=!!s),a!==void 0?c.pendingTag=!!a:(u.length>0||s===!0)&&(c.pendingTag=!1),c.updatedAt=new Date().toISOString(),this._writeIndex(o),{oldName:f,sticker:c}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[]}:Ue(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),a=0,o=[];for(let l of t){let c=ct(l?.id||l?.name),f=this._findByKey(s.stickers,c);if(!f){o.push(`Sticker not found: ${c}`);continue}if(!(n&&(!f.pendingTag||f.annotated||i&&Object.prototype.hasOwnProperty.call(i,f.id)&&(f.updatedAt||"")!==i[f.id])))try{let d=l.name&&String(l.name).trim()?mt(l.name):"",u=l.keywords!==void 0?Br(l.keywords):void 0;if(n&&(!d||!u)){o.push(`${c}: missing required name or keywords`);continue}d&&(f.name=this._allocateUniqueName(s.stickers,d,f.id)),l.category&&String(l.category).trim()&&(f.category=sr(l.category)),u!==void 0&&(f.keywords=u),f.pendingTag=!1,r&&(f.annotated=!0),f.updatedAt=new Date().toISOString(),a++}catch(d){o.push(`${c}: ${d.message}`)}}return a>0&&this._writeIndex(s),{updated:a,errors:o}})}togglePin(t){return Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=ct(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=new Date().toISOString(),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=ct(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return Ue(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,a]of t){let o=r.stickers.find(l=>l.id===s);o&&(o.useCount=(o.useCount||0)+a,o.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t){return Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=ct(t),i=this._findByKey(r.stickers,n),s=i?r.stickers.indexOf(i):-1;if(s===-1)throw new Error(`Sticker not found: "${n}"`);let[a]=r.stickers.splice(s,1);return this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,[a]),a})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:Ue(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),a=[],o=[];for(let l of s.stickers)n||i.has(l.id)?a.push(l):o.push(l);return a.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=o,this._writeIndex(s),this._cleanupOrphanMedia(o,a),{deletedCount:a.length,deletedIds:a.map(l=>l.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1}={}){let r=process.platform==="win32"||process.platform==="darwin",n=a=>r?String(a||"").toLowerCase():String(a||""),i=()=>{let a=ae.existsSync(this.indexPath),o=ae.existsSync(this.mediaDir),l=ae.existsSync(this.fingerprintsPath),c=ae.existsSync(this.batchesDir);if(!a&&!o&&!l&&!c)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let f=[];if(o)for(let C of ae.readdirSync(this.mediaDir)){if(C.endsWith(".tmp"))continue;let P=Se.join(this.mediaDir,C);try{ae.statSync(P).isFile()&&f.push(C)}catch{}}let d=!1,u=null;if(a)try{u=this.readIndex({fresh:!0})}catch{d=!0}let h=!a&&f.length>0,g=u&&Array.isArray(u.stickers)?u.stickers:[],b=[],y=[],p=[],w=[],v=[],S=new Set,m=new Set;if(!d&&!h)for(let C of g){let P="",M=!1;try{P=this._safeMediaFilename(C),M=ae.existsSync(Se.join(this.mediaDir,P))}catch{M=!1}if(!M){b.push({id:C.id||"",name:C.name||"",hash:C.hash||"",ext:C.ext||""});continue}v.push(C);let U=String(C.id||"").trim();!U||S.has(U)?p.push({id:U,name:C.name||""}):S.add(U);let K=String(C.name||""),z="",H=!1;try{z=mt(K),H=!!K&&z===K}catch{z="",H=!1}if(H||w.push({id:U,name:K}),z){let $=z.toLowerCase();m.has($)?y.push({id:U,name:K}):m.add($)}}let I=new Set,x=new Set;for(let C of v){try{I.add(n(this._safeMediaFilename(C)))}catch{}C.hash&&x.add(C.hash)}let E=d||h?[]:f.filter(C=>!I.has(n(C))),T=!1,A={};if(l)try{let C=JSON.parse(ae.readFileSync(this.fingerprintsPath,"utf8"));C&&typeof C=="object"&&!Array.isArray(C)?A=C:T=!0}catch{T=!0}let O=d||h||T?[]:Object.keys(A).filter(C=>!x.has(C)),D=d||h||T?[]:Object.entries(A).filter(([C,P])=>x.has(C)&&P&&typeof P=="object"&&Object.keys(P).some(M=>M.startsWith("_"))).map(([C])=>C),B=[];if(c)for(let C of ae.readdirSync(this.batchesDir)){let P=Se.join(this.batchesDir,C);try{ae.statSync(P).isFile()&&(/^(?:tag_batch_|sheet_).*\.(png|jpg|webp)$/i.test(C)||C.endsWith(".tmp"))&&B.push(C)}catch{}}let N={corruptedIndex:d,missingIndexWithMedia:h,corruptedFingerprints:T,missingMedia:b,orphanMedia:E,staleFingerprints:O,bloatedFingerprints:D,duplicateNames:y,duplicateIds:p,invalidNames:w,staleBatches:B},L=(d?1:0)+(h?1:0)+(T?1:0)+b.length+E.length+O.length+D.length+y.length+p.length+w.length+B.length;return{empty:!1,doc:u,hasIndex:a,corruptedIndex:d,missingIndexWithMedia:h,corruptedFingerprints:T,stickers:g,keptStickers:v,fps:A,issues:N,issueCount:L}},s=()=>{let a=i(),o={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,fixedMetadata:0,cleanedBatches:0};if(a.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:a.issues,repairedCounts:o,backupPath:null};let l=null,c=!1;if(t&&a.issueCount>0){let{doc:d,hasIndex:u,corruptedIndex:h,missingIndexWithMedia:g,corruptedFingerprints:b,keptStickers:y,fps:p,issues:w}=a;if(!h&&!g){if((w.missingMedia.length>0||w.duplicateIds.length>0||w.invalidNames.length>0||w.duplicateNames.length>0)&&d){if(u){let x=new Date().toISOString().replace(/[:.]/g,"-");l=Se.join(this.dataDir,`library.json.bak.${x}`),Ne(l,ae.readFileSync(this.indexPath))}let S=new Set,m=new Set,I=[];for(let x of y){let E={...x},T=!1,A=String(E.id||"").trim();(!A||S.has(A))&&(E.id=`stk_${Dt.randomBytes(6).toString("hex")}`,T=!0),S.add(E.id);let O="";try{O=mt(E.name||"")}catch{O=`sticker_${E.id.slice(-6)}`}let D=Fr(B=>m.has(B),O);m.add(D.toLowerCase()),D!==E.name&&(E.name=D,T=!0),T&&(E.updatedAt=new Date().toISOString(),o.fixedMetadata++),I.push(E)}o.removedBrokenEntries=w.missingMedia.length,d.stickers=I,this._writeIndex(d),c=!0}for(let S of w.orphanMedia)try{ae.unlinkSync(Se.join(this.mediaDir,S)),this._evictMediaLru(S),o.removedOrphanMedia++,c=!0}catch{}if(b){let S=new Date().toISOString().replace(/[:.]/g,"-");try{Ne(Se.join(this.dataDir,`fingerprints.json.bak.${S}`),ae.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),o.resetCorruptedFingerprints=1,c=!0}else if(w.staleFingerprints.length>0||w.bloatedFingerprints.length>0){for(let S of w.staleFingerprints)delete p[S];this.writeFingerprints(p),o.prunedFingerprints=w.staleFingerprints.length,o.compactedFingerprints=w.bloatedFingerprints.length,c=!0}}for(let v of w.staleBatches)try{ae.unlinkSync(Se.join(this.batchesDir,v)),o.cleanedBatches++,c=!0}catch{}}let f=t&&c?i():a;return{healthy:f.issueCount===0,hadIssues:a.issueCount>0,repaired:c,dataDir:this.dataDir,totalStickers:f.stickers.length,issueCount:f.issueCount,issues:f.issues,repairedCounts:o,backupPath:l}};return t?(this._ensureDirs(),Ue(this.lockPath,s)):s()}ensureStarterSeeded(t,{lang:r}={}){if(!t||ae.existsSync(this.indexPath))return!1;let n=ze(r),i=Se.join(t,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),s=Se.join(t,"assets","starter","welcome_sticker.png"),a=ae.existsSync(i)?i:s;return ae.existsSync(a)?Ue(this.lockPath,()=>{if(ae.existsSync(this.indexPath))return!1;let o=ae.readFileSync(a),l=Xe(o);if(!l)return!1;let c=ar(o),f=Se.join(this.mediaDir,`${c}.${l}`);ae.existsSync(f)||Ne(f,o);let d=new Date().toISOString(),u=this._emptyIndex();return u.seededStarter=!0,u.stickers.push({id:`stk_${c.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:c,dhash:null,ext:l,animated:!1,width:256,height:256,bytes:o.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:d,updatedAt:d}),this._writeIndex(u),!0}):!1}};import gl from"node:crypto";import Gt from"node:fs";import Je from"node:path";import{createRequire as Aa}from"module";var Ca=Aa("/"),wt,Ta,Ia;try{wt=Ca("worker_threads"),Ta=wt.Worker,Ia=wt.isMarkedAsUntransferable}catch{}var xe=Uint8Array,je=Uint16Array,Kr=Int32Array,cr=new xe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),fr=new xe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),zr=new xe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ri=function(e,t){for(var r=new je(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new Kr(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},wt=ri(cr,2),ni=wt.b,$r=wt.r;ni[28]=258,$r[258]=28;var ii=ri(fr,0),Ma=ii.b,Xn=ii.r,Hr=new je(32768);for(me=0;me<32768;++me)Ze=(me&43690)>>1|(me&21845)<<1,Ze=(Ze&52428)>>2|(Ze&13107)<<2,Ze=(Ze&61680)>>4|(Ze&3855)<<4,Hr[me]=((Ze&65280)>>8|(Ze&255)<<8)>>1;var Ze,me,Ke=(function(e,t,r){for(var n=e.length,i=0,s=new je(t);i<n;++i)e[i]&&++s[e[i]-1];var a=new je(t);for(i=1;i<t;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(r){o=new je(1<<t);var l=15-t;for(i=0;i<n;++i)if(e[i])for(var c=i<<4|e[i],f=t-e[i],d=a[e[i]-1]++<<f,u=d|(1<<f)-1;d<=u;++d)o[Hr[d]>>l]=c}else for(o=new je(n),i=0;i<n;++i)e[i]&&(o[i]=Hr[a[e[i]-1]++]>>15-e[i]);return o}),nt=new xe(288);for(me=0;me<144;++me)nt[me]=8;var me;for(me=144;me<256;++me)nt[me]=9;var me;for(me=256;me<280;++me)nt[me]=7;var me;for(me=280;me<288;++me)nt[me]=8;var me,Ut=new xe(32);for(me=0;me<32;++me)Ut[me]=5;var me,La=Ke(nt,9,0),Pa=Ke(nt,9,1),Oa=Ke(Ut,5,0),Da=Ke(Ut,5,1),Nr=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},He=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},Ur=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},Vr=function(e){return(e+7)/8|0},bt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new xe(e.subarray(t,r))};var Ba=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ae=function(e,t,r){var n=new Error(t||Ba[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ae),!r)throw n;return n},Fa=function(e,t,r,n){var i=e.length,s=n?n.length:0,a=i*8,o=!r,l=t.i,c=o||l!=2,f=t.f||0,d=t.p||0,u=t.b||0,h=t.l,g=t.d,b=t.m,y=t.n;if(!i||f&&!h)return o?new xe(0):r.subarray(0,t.b||0);o&&(r=new xe(i*3));var p=function(G){var R=r.length;if(G>R){var re=new xe(Math.max(R*2,G));re.set(r),r=re}};do{if(!h){f=He(e,d,1);var w=He(e,d+1,3);if(d+=3,w)if(w==1)h=Pa,g=Da,b=9,y=5;else if(w==2){var I=He(e,d,31)+257,x=He(e,d+10,15)+4,E=I+He(e,d+5,31)+1;d+=14;for(var T=new xe(E),A=new xe(19),O=0;O<x;++O)A[zr[O]]=He(e,d+O*3,7);d+=x*3;for(var D=Nr(A),B=(1<<D)-1,N=Ke(A,D,1),O=0;O<E;){var L=N[He(e,d,B)];d+=L&15;var v=L>>4;if(v<16)T[O++]=v;else{var C=0,P=0;for(v==16?(P=3+He(e,d,3),d+=2,C=T[O-1]):v==17?(P=3+He(e,d,7),d+=3):v==18&&(P=11+He(e,d,127),d+=7);P--;)T[O++]=C}}var M=T.subarray(0,I),U=T.subarray(I);b=Nr(M),y=Nr(U),h=Ke(M,b,1),g=Ke(U,y,1)}else Ae(1);else{var v=Vr(d)+4,S=e[v-4]|e[v-3]<<8,m=v+S;if(m>i){l&&Ae(0);break}c&&p(u+S),r.set(e.subarray(v,Math.min(m,v+r.length-u)),u),t.b=u+=S,t.p=d=m*8,t.f=f;continue}if(d>a){l&&Ae(0);break}}c&&p(u+131072);for(var K=(1<<b)-1,z=(1<<y)-1,H=d;;H=d){var C=h[Ur(e,d)&K],$=C>>4;if(d+=C&15,d>a){l&&Ae(0);break}if(C||Ae(2),$<256)r[u++]=$;else if($==256){H=d,h=null;break}else{var k=$-254;if($>264){var O=$-257,F=cr[O];k=He(e,d,(1<<F)-1)+ni[O],d+=F}var V=g[Ur(e,d)&z],te=V>>4;V||Ae(3),d+=V&15;var U=Ma[te];if(te>3){var F=fr[te];U+=Ur(e,d)&(1<<F)-1,d+=F}if(d>a){l&&Ae(0);break}c&&p(u+131072);var Y=u+k;if(u<U){var Z=s-U,J=Math.min(U,Y);for(Z+u<0&&Ae(3);u<J;++u)r[u]=n[Z+u]}for(;u<Y;++u)r[u]=r[u-U]}}t.l=h,t.p=H,t.b=u,t.f=f,h&&(f=1,t.m=b,t.d=g,t.n=y)}while(!f&&(c||u<r.length));return u!=r.length&&o?bt(r,0,u):r.subarray(0,u)},Qe=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},Ft=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},jr=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var a=i&&r[0].s,o=new xe(a+1);return o[a]=1,{t:o,l:1}}r.sort(function(I,x){return I.f-x.f}),r.push({s:-1,f:25001});var l=r[0],c=r[1],f=0,d=1,u=2;for(r[0]={s:-1,f:l.f+c.f,l,r:c};d!=i-1;)l=r[r[f].f<r[u].f?f++:u++],c=r[f!=d&&r[f].f<r[u].f?f++:u++],r[d++]={s:-1,f:l.f+c.f,l,r:c};for(var h=s[0].s,n=1;n<i;++n)s[n].s>h&&(h=s[n].s);var g=new je(h+1),b=Yr(r[d-1],g,0);if(b>t){var n=0,y=0,p=b-t,w=1<<p;for(s.sort(function(x,E){return g[E.s]-g[x.s]||x.f-E.f});n<i;++n){var v=s[n].s;if(g[v]>t)y+=w-(1<<b-g[v]),g[v]=t;else break}for(y>>=p;y>0;){var S=s[n].s;g[S]<t?y-=1<<t-g[S]++-1:++n}for(;n>=0&&y;--n){var m=s[n].s;g[m]==t&&(--g[m],++y)}b=t}return{t:new xe(g),l:b}},Yr=function(e,t,r){return e.s==-1?Math.max(Yr(e.l,t,r+1),Yr(e.r,t,r+1)):t[e.s]=r},Zn=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new je(++t),n=0,i=e[0],s=1,a=function(l){r[n++]=l},o=1;o<=t;++o)if(e[o]==i&&o!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(i),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(i);s=1,i=e[o]}return{c:r.subarray(0,n),n:t}},Rt=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},si=function(e,t,r){var n=r.length,i=Vr(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},Qn=function(e,t,r,n,i,s,a,o,l,c,f){Qe(t,f++,r),++i[256];for(var d=jr(i,15),u=d.t,h=d.l,g=jr(s,15),b=g.t,y=g.l,p=Zn(u),w=p.c,v=p.n,S=Zn(b),m=S.c,I=S.n,x=new je(19),E=0;E<w.length;++E)++x[w[E]&31];for(var E=0;E<m.length;++E)++x[m[E]&31];for(var T=jr(x,7),A=T.t,O=T.l,D=19;D>4&&!A[zr[D-1]];--D);var B=c+5<<3,N=Rt(i,nt)+Rt(s,Ut)+a,L=Rt(i,u)+Rt(s,b)+a+14+3*D+Rt(x,A)+2*x[16]+3*x[17]+7*x[18];if(l>=0&&B<=N&&B<=L)return si(t,f,e.subarray(l,l+c));var C,P,M,U;if(Qe(t,f,1+(L<N)),f+=2,L<N){C=Ke(u,h,0),P=u,M=Ke(b,y,0),U=b;var K=Ke(A,O,0);Qe(t,f,v-257),Qe(t,f+5,I-1),Qe(t,f+10,D-4),f+=14;for(var E=0;E<D;++E)Qe(t,f+3*E,A[zr[E]]);f+=3*D;for(var z=[w,m],H=0;H<2;++H)for(var $=z[H],E=0;E<$.length;++E){var k=$[E]&31;Qe(t,f,K[k]),f+=A[k],k>15&&(Qe(t,f,$[E]>>5&127),f+=$[E]>>12)}}else C=La,P=nt,M=Oa,U=Ut;for(var E=0;E<o;++E){var F=n[E];if(F>255){var k=F>>18&31;Ft(t,f,C[k+257]),f+=P[k+257],k>7&&(Qe(t,f,F>>23&31),f+=cr[k]);var V=F&31;Ft(t,f,M[V]),f+=U[V],V>3&&(Ft(t,f,F>>5&8191),f+=fr[V])}else Ft(t,f,C[F]),f+=P[F]}return Ft(t,f,C[256]),f+P[256]},Ra=new Kr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Nt=new xe(0),Na=function(e,t,r,n,i,s){var a=s.z==null?e.length:s.z,o=new xe(n+a+5*(1+Math.ceil(a/7e3))+i),l=o.subarray(n,o.length-i),c=s.l,f=(s.r||0)&7,d=s.w||0;if(t){f&&(l[0]=s.r>>3);for(var u=Ra[t-1],h=u>>13,g=u&8191,b=(1<<r)-1,y=s.p||new je(32768),p=s.h||new je(b+1),w=Math.ceil(r/3),v=2*w,S=function(Q){return(e[Q]^e[Q+1]<<w^e[Q+2]<<v)&b},m=new Kr(25e3),I=new je(288),x=new je(32),E=0,T=0,A=s.i||0,O=0,D=d;A+2<a;++A){var B=S(A),N=A&32767,L=p[B];if(y[N]=L,p[B]=N,d<=A){var C=a-A;if((E>7e3||O>24576)&&(C>423||!c)){f=Qn(e,l,0,m,I,x,T,O,D,A-D,f),O=E=T=0,D=A;for(var P=0;P<286;++P)I[P]=0;for(var P=0;P<30;++P)x[P]=0}var M=2,U=0,K=g,z=N-L&32767;if(C>2&&B==S(A-z))for(var H=Math.min(h,C)-1,$=Math.min(32767,A),k=Math.min(258,C);z<=$&&--K&&N!=L;){if(e[A+M]==e[A+M-z]){for(var F=0;F<k&&e[A+F]==e[A+F-z];++F);if(F>M){if(M=F,U=z,F>H)break;for(var V=Math.min(z,F-2),te=0,P=0;P<V;++P){var Y=A-z+P&32767,Z=y[Y],J=Y-Z&32767;J>te&&(te=J,L=Y)}}}N=L,L=y[N],z+=N-L&32767}if(U){m[O++]=268435456|$r[M]<<18|Xn[U];var G=$r[M]&31,R=Xn[U]&31;T+=cr[G]+fr[R],++I[257+G],++x[R],d=A+M,++E}else m[O++]=e[A],++I[e[A]]}}for(A=Math.max(A,d);A<a;++A)m[O++]=e[A],++I[e[A]];f=Qn(e,l,c,m,I,x,T,O,D,A-D,f),c||(s.r=f&7|l[f/8|0]<<3,f-=7,s.h=p,s.p=y,s.i=A)}else{for(var re=Math.max(a,d+c),A=d;A<re;A+=65535){var q=A+65535;q>=a&&(l[f/8|0]=c,q=a),f=si(l,f+1,e.subarray(A,q))}s.i=a}return bt(o,0,n+Vr(f)+i)},Ua=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),ja=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=Ua[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Ga=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),a=new xe(s.length+e.length);a.set(s),a.set(e,s.length),e=a,i.w=s.length}return Na(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},Jr=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var vt=function(e,t){return e[t]|e[t+1]<<8},dt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Gr=function(e,t){return dt(e,t)+dt(e,t+4)*4294967296},Ce=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},rt=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function za(e,t){return Ga(e,t||{},0,0)}var $a=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new xe(32768),this.p=new xe(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Ae(5),this.d&&Ae(4),!this.p.length)this.p=t;else if(t.length){var r=new xe(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=Fa(this.p,this.s,this.o);if(this.ondata(bt(n,r,this.s.b),this.d),this.o=new xe(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new xe(524288)),this.o.set(i),this.s.b=32768}this.p=bt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var ai=function(e,t,r,n){for(var i in e){var s=e[i],a=t+i,o=n;Array.isArray(s)&&(o=Jr(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[a]=[s,o]:(r[a+="/"]=[new xe(0),o],ai(s,a,r,n))}},ei=typeof TextEncoder<"u"&&new TextEncoder,qr=typeof TextDecoder<"u"&&new TextDecoder,Ha=0;try{qr.decode(Nt,{stream:!0}),Ha=1}catch{}var Ya=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:bt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function or(e,t){if(t){for(var r=new xe(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(ei)return ei.encode(e);for(var i=e.length,s=new xe(e.length+(e.length>>1)),a=0,o=function(f){s[a++]=f},n=0;n<i;++n){if(a+5>s.length){var l=new xe(a+8+(i-n<<1));l.set(s),s=l}var c=e.charCodeAt(n);c<128||t?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++n)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return bt(s,0,a)}function lr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(qr)return qr.decode(e);var i=Ya(e),s=i.s,r=i.r;return r.length&&Ae(8),s}}var qa=function(e,t,r){return t?lr(e):r?r(e):lr(e,!0)},Wa=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var Ka=function(e,t,r,n,i,s){var a=n==4294967295,o=i==4294967295,l=s==4294967295,c=t+r,f=a+o+l;if(f){for(;t+4<c;t+=4+vt(e,t+2))if(vt(e,t)==1)return[a?Gr(e,t+4+8*o):n,o?Gr(e,t+4):i,l?Gr(e,t+4+8*(o+a)):s,1]}return[n,i,s,0]},oi=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Ae(9),t},Wr=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},ti=function(e,t,r,n,i,s,a,o){var l=n.length,c=o&&o.length,f=r.extra,d=r.size;f&&f[1]&&Ae(9),Ce(e,t,a>=0?33639248:67324752),t+=4,a>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var u=new Date(r.mtime==null?Date.now():r.mtime),h=u.getFullYear()-1980;if((h<0||h>119)&&Ae(10),Ce(e,t,h<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),t+=4,s>=0){var g=Wr(d,s,a);if(g){var b=new xe(g-4);f=Jr(f||{},{1:b}),rt(b,0,d),rt(b,8,s),a>=0&&(rt(b,16,a),a=4294967295),d=s=4294967295}Ce(e,t,r.crc),Ce(e,t+4,s),Ce(e,t+8,d)}Ce(e,t+12,l),Ce(e,t+14,oi(f)),t+=16,a>=0&&(Ce(e,t,c),Ce(e,t+6,r.attrs),Ce(e,t+10,a),t+=14),e.set(n,t),t+=l;for(var y in f){var p=f[y],w=p.length;Ce(e,t,+y),Ce(e,t+2,w),e.set(p,t+4),t+=4+w}return c&&(e.set(o,t),t+=c),t},Va=function(e,t){return e>65535||t>4294967295?98:22},Ja=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Ce(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,rt(e,t+24,n),rt(e,t+32,n),rt(e,t+40,i),rt(e,t+48,s),Ce(e,t+56,117853008),rt(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Ce(e,t,101010256),Ce(e,t+8,n),Ce(e,t+10,n),Ce(e,t+12,i),Ce(e,t+16,s)};function li(e,t){t||(t={});var r=Object.create(null),n=[];ai(e,"",r,t);var i=0,s=0;for(var a in r){var o=r[a],l=o[0],c=o[1],f=c.level==0?0:8,d=or(a),u=d.length,h=c.comment,g=h&&or(h),b=g?g.length:0,y=oi(c.extra);u>65535&&Ae(11),b>65535&&Ae(15);var p=f?za(l,c):l,w=p.length,v=ja();v.p(l),n.push(Jr(c,{size:l.length,crc:v.d(),c:p,f:d,m:g,u:u!=a.length||g&&h.length!=b,o:i,compression:f}));var S=30+u+y+Wr(l.length,w,-1)+w;s+=S+46+u+y+Wr(l.length,w,i)+b,i+=S}for(var m=new xe(s+Va(n.length,i)),I=i,x=s-i,E=0;E<n.length;++E){var d=n[E];m.set(d.c,ti(m,d.o,d,d.f,d.u,d.c.length,-1)),i=ti(m,i,d,d.f,d.u,d.c.length,d.o,d.m)}return Ja(m,i,0,n.length,x,I),m}var Xr=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var ci=(function(){function e(){var t=this;this.i=new $a(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var fi=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:Xr},this.c=0,this.p=Nt}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Ae(5),this.p||Ae(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var a=0,o=0,l=void 0,c=void 0;this.p.length?t.length?(c=new xe(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var f=c.length,d=this.c,u=d&&this.d,h=function(){var p=dt(c,o);if(p==67324752){a=1,l=o,g.d=null,g.c=0;var w=vt(c,o+6),v=vt(c,o+8),S=w&2048,m=w&8,I=vt(c,o+26),x=vt(c,o+28);if(f>o+30+I+x){var E=[];g.k[1]=g.k[0],g.k[0]=E,a=2;var T=Wa(dt(c,o+10)),A=dt(c,o+18),O=dt(c,o+22),D=qa(c.subarray(o+30,o+=30+I),S,g.filenameDecoder),B=Ka(c,o,x,A,O,0),N=B[0],L=B[1],C=B[3];m&&(N=-1-C),o+=x,g.c=N;var P,M={name:D,compression:v,mtime:T,start:function(){if(M.ondata||Ae(5),!N)M.ondata(null,Nt,!0);else{var U=n.o[v];U||M.ondata(Ae(14,"unknown compression type "+v,1),null,null),P=N<0?new U(D):new U(D,N,L),P.ondata=function($,k,F){M.ondata($,k,F)};for(var K=0,z=E;K<z.length;K++){var H=z[K];P.push(H,!1)}n.k[0]==E&&n.c?n.d=P:P.push(Nt,!0)}},terminate:function(){P&&P.terminate&&P.terminate()}};N>=0&&(M.size=N,M.originalSize=L),g.onfile(M)}return"break"}else if(d){if(p==134695760)return l=o+=12+(d==-2&&8),a=3,g.c=0,"break";if(p==33639248)return l=o,a=3,g.c=0,"break"}},g=this;o<f-4;++o){var b=h();if(b==="break")break}if(this.p=Nt,d<0){var y=a?c.subarray(0,l-12-(d==-2&&8)-(dt(c,l-16)==134695760&&4)):c.subarray(0,o);u?u.push(y,!!a):this.k[+(a==2)].push(y)}if(t=c.subarray(o),a<2){this.p=t;break}}r&&(this.c&&Ae(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var yr=Lr(ss(),1),vs=Lr(us(),1),ws=Lr(ps(),1);function ur(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function hr(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let a=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(a))return null;n[s]=a>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),a=parseInt(s.slice(0,2),16),o=parseInt(s.slice(2,4),16),l=parseInt(s.slice(4,6),16);!Number.isNaN(a)&&!Number.isNaN(o)&&!Number.isNaN(l)&&(i=[a,o,l])}return{words:n,rgb:i}}function xn(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return ur(r[0]^n[0])+ur(r[1]^n[1])+ur(r[2]^n[2])+ur(r[3]^n[3])}function vn(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,a=new Uint8Array(t*r*3);for(let o=0;o<r;o++){let l=Math.floor(o*i/r),c=Math.max(l+1,Math.floor((o+1)*i/r)),f=Math.max(1,Math.floor((c-l)/8));for(let d=0;d<t;d++){let u=Math.floor(d*n/t),h=Math.max(u+1,Math.floor((d+1)*n/t)),g=Math.max(1,Math.floor((h-u)/8)),b=0,y=0,p=0,w=0;for(let m=l;m<c;m+=f){let I=m*n;for(let x=u;x<h;x+=g){let E=I+x<<2,T=s[E+3];if(T===255)b+=s[E],y+=s[E+1],p+=s[E+2];else if(T===0)b+=255,y+=255,p+=255;else{let A=T/255,O=255*(1-A);b+=s[E]*A+O,y+=s[E+1]*A+O,p+=s[E+2]*A+O}w++}}let v=(o*t+d)*3,S=w>0?1/w:1;a[v]=Math.round(b*S),a[v+1]=Math.round(y*S),a[v+2]=Math.round(p*S)}}return a}function wn(e){return vn(e,16,16)}function ms(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function yn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function gr(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),a=new Uint16Array(16);for(let o=-r;o<=r;o++)for(let l=-r;l<=r;l++){i.fill(0),s.fill(0),a.fill(0);let c=0,f=0,d=0,u=0,h=0,g=0,b=0,y=0,p=0,w=0,v=Math.max(0,-o),S=Math.min(16,16-o),m=Math.max(0,-l),I=Math.min(16,16-l);for(let N=v;N<S;N++){let L=N+o,C=N>>2;for(let P=m;P<I;P++){let M=P+l,U=(N*16+P)*3,K=(L*16+M)*3,z=e[U],H=e[U+1],$=e[U+2],k=t[K],F=t[K+1],V=t[K+2];d+=z,u+=H,h+=$,g+=k,b+=F,y+=V;let te=Math.abs(z-k),Y=Math.abs(H-F),Z=Math.abs($-V),J=(te+Y+Z)/3,G=z-H,R=k-F,re=$-(z+H>>1),q=V-(k+F>>1),Q=(Math.abs(G-R)+Math.abs(re-q))*.5;c+=J,f+=Q,te+Y+Z>96&&p++;let Ee=C<<2|P>>2;i[Ee]+=J,s[Ee]+=Q,a[Ee]++,w++}}let x=c/w,E=f/w,T=Math.max(Math.abs(d-g),Math.abs(u-b),Math.abs(h-y))/w,A=p/w,O=0,D=0;for(let N=0;N<16;N++){if(a[N]<6)continue;let L=i[N]/a[N],C=s[N]/a[N];L>O&&(O=L),C>D&&(D=C)}let B=x+O*.45+E*.5+(l===0&&o===0?0:.25);(!n||B<n.score)&&(n={score:B,dx:l,dy:o,globalRgbMad:x,chromaMad:E,maxChannelMeanDiff:T,peakBlockMad:O,peakBlockChroma:D,outlierRatio:A})}return n}var mr={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function gs(e,t,r=mr){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let f=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(f>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:f}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let f=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(f>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:f}}let n=e._parsedDHash||hr(e.dhash),i=t._parsedDHash||hr(t.dhash),s=xn(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let a=e._grids||(e.grids||[]).map(yn).filter(Boolean),o=t._grids||(t.grids||[]).map(yn).filter(Boolean);if(a.length===0||o.length===0){if(n?.rgb&&i?.rgb){let f=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(f>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:f}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&a.length!==o.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let l=Math.min(a.length,o.length),c=null;for(let f=0;f<l;f++){let d=gr(a[f],o[f]);if((!c||d.score>c.score)&&(c=d),d.chromaMad>r.maxChromaMad||d.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:f,dhashDist:s,metrics:d};if(d.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:f,dhashDist:s,metrics:d};if(d.peakBlockMad>r.maxPeakBlockMad||d.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:f,dhashDist:s,metrics:d};if(d.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:f,dhashDist:s,metrics:d}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:c}}var pr=class{constructor(t=[],r=mr){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:hr(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:yn(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),a=this.thresholds.maxDHashDist,o=!!s.animated,l=s.aspect||0;for(let c=0;c<this.entries.length;c++){let f=this.entries[c];if(!!f.animated!==o||l>0&&f.aspect>0&&Math.abs(l-f.aspect)/Math.max(l,f.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&f._parsedDHash&&xn(s._parsedDHash,f._parsedDHash)>a)continue;let d=gs(s,f,this.thresholds);if((d.duplicate||d.reason==="gif_keyframe_count_mismatch")&&o&&n&&(!s.fullKeyframes||!f.fullKeyframes)){if(!s.fullKeyframes&&i){let u=n(i());u&&(Object.assign(s,u),delete s._grids),this._prepare(s)}if(!f.fullKeyframes&&f._getBuffer){let u=n(f._getBuffer());u&&(Object.assign(f,u),delete f._grids),this._prepare(f)}d=gs(s,f,this.thresholds)}if(d.duplicate)return d}return{duplicate:!1,reason:"unique"}}};var vr=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,ll={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function cl(e){let t=0,r=0,n=!1;if(e.length<30)return{width:t,height:r,animated:n};let i=e.toString("ascii",12,16);if(i==="VP8X"&&e.length>=30)n=!!(e[20]&2),t=1+(e[24]|e[25]<<8|e[26]<<16),r=1+(e[27]|e[28]<<8|e[29]<<16);else if(i==="VP8 "&&e.length>=30)t=e.readUInt16LE(26)&16383,r=e.readUInt16LE(28)&16383;else if(i==="VP8L"&&e.length>=25){let s=e.readUInt32LE(21);t=(s&16383)+1,r=(s>>14&16383)+1}return{width:t,height:r,animated:n}}function fl(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let a=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let o=0;o<8;o++){let l=a+Math.min(t-1,Math.floor((o+.5)*t/8))<<2;n[i++]=e[l],n[i++]=e[l+1],n[i++]=e[l+2]}}return n}function bn(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function ys(e,t,r,n,i,s,a,o,l,c,f){let d=e.frameInfo(t);d.disposal===3&&a.set(i);let{x:u,y:h,width:g,height:b}=d,y=Math.min(r,u+g),p=Math.min(n,h+b);if(g===r&&b===n)l.fill(0);else for(let w=h;w<p;w++)l.fill(0,w*r+u,w*r+y);e.decodeAndBlitFrameRGBA(t,o);for(let w=h;w<p;w++){let v=w*r;for(let S=u;S<y;S++){let m=v+S;o[(m<<2)+3]>0&&(s[m]=l[m])}}if(f(d),d.disposal===2){let w=d.transparent_index===null||d.transparent_index<0?c:0;for(let v=h;v<p;v++)s.fill(w,v*r+u,v*r+y)}else d.disposal===3&&i.set(a)}function dl(e){if(!vr||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}function ul(e,t=3,{densePeaks:r=!1}={}){let n=new ws.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),{width:i,height:s}=n;if(i<=0||s<=0||i*s>16e6)throw new Error("GIF dimensions exceed safety limit");let a=dl(e),o=n.numFrames(),l=0;for(let x=0;x<o;x++){let E=n.frameInfo(x)?.delay||0;l+=(E>0?E:6)*10}let c=i*s>5e5?6:12,f;if(t<=1||o<=1)f=[0];else if(o<=(r?i*s>5e5?6:16:t))f=Array.from({length:o},(x,E)=>E);else{let x=r?Math.min(o,c):Math.min(o,t>=3?6:t),E=new Set([0]);for(let T=1;T<x;T++)E.add(r?Math.min(o-1,Math.round(T*(o-1)/x)):Math.floor(T*o/x));f=Array.from(E).sort((T,A)=>T-A)}let d=r&&o>1?o-1:Math.max(...f),u=new Uint8Array(i*s*4),h=new Uint32Array(u.buffer),g=new Uint8Array(i*s*4),b=new Uint8Array(i*s*4),y=new Uint32Array(b.buffer),p=new Set(f),w=[],v=r&&o>1,S=v?new Array(o):null,m=v?new Float64Array(o):null,I=v?new Float64Array(o):null;for(let x=0;x<=d;x++)ys(n,x,i,s,u,h,g,b,y,a,E=>{if(v){let T=fl(u,i,s);S[x]=T;let A=E.delay||0;m[x]=(A>0?A:6)*10,I[x]=x>0?bn(T,S[x-1]):0}p.has(x)&&w.push({width:i,height:s,frameIdx:x,stepMad:v?I[x]:0,dwellRatio:1,data:new Uint8Array(u)})});if(v&&S.length>1){let x=Math.max(1,Math.floor(o/48)),E=[];for(let D=0;D<o;D+=x)E.push(D);let T=l/o||60,A=new Float64Array(o),O=new Array(o);for(let D=0;D<o;D++){let B=0,N=S[D];for(let M=0;M<E.length;M++){let U=E[M];bn(N,S[U])<5&&(B+=m[U]*x)}let L=Math.max(1,B/T);A[D]=L;let C=D>0?bn(N,S[0]):0,P=1/(1+Math.max(0,I[D]-2.2)*.14);O[D]={idx:D,diff0:C,stepMad:I[D],dwellRatio:L,score:C*P*Math.min(2.6,Math.sqrt(L))}}for(let D of w)typeof D.frameIdx=="number"&&D.frameIdx>=0&&D.frameIdx<o&&(D.dwellRatio=A[D.frameIdx]);if(o>16){let D=Math.max(2,Math.floor(o/10)),B=[],N=O.slice(1).filter(L=>L&&L.diff0>=3.5).sort((L,C)=>C.score-L.score);for(let L of N){if(B.length>=4)break;p.has(L.idx)||B.some(C=>Math.abs(C.idx-L.idx)<D)||B.push(L)}if(B.length>0){let L=new Map(B.map(P=>[P.idx,P])),C=Math.max(...L.keys());h.fill(0),g.fill(0);for(let P=0;P<=C;P++)ys(n,P,i,s,u,h,g,b,y,a,()=>{let M=L.get(P);M&&w.push({width:i,height:s,frameIdx:P,stepMad:M.stepMad||0,dwellRatio:M.dwellRatio||1,data:new Uint8Array(u)})});w.sort((P,M)=>(P.frameIdx??0)-(M.frameIdx??0))}}}return{width:i,height:s,animated:o>1,frameCount:o,durationMs:l,samples:w}}function bs(e,{maxGifSamples:t=3,densePeaks:r=!1}={}){let n=Xe(e);if(!n)throw new Error("Unsupported image format");if(n==="png"){let i=yr.PNG.sync.read(e);return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="jpg"){let i=vs.default.decode(e,{useTArray:!0,formatAsRGBA:!0});return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="gif")return{ext:n,...ul(e,t,{densePeaks:r})};if(n==="webp")return{ext:n,...cl(e),samples:[]};throw new Error(`Unknown image format: ${n}`)}function hl(e){let t=vn(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let d=0;d<81;d++){let u=t[d*3],h=t[d*3+1],g=t[d*3+2];n+=u,i+=h,s+=g,r[d]=.299*u+.587*h+.114*g}let a=0,o=0,l=0,c=0;for(let d=0;d<8;d++)for(let u=0;u<8;u++){let h=d*8+u,g=r[d*9+u]>r[d*9+u+1]?1:0,b=r[d*9+u]>r[(d+1)*9+u]?1:0;h<32?(a=(a<<1|g)>>>0,l=(l<<1|b)>>>0):(o=(o<<1|g)>>>0,c=(c<<1|b)>>>0)}let f=[n/81,i/81,s/81].map(d=>Math.max(0,Math.min(255,Math.round(d))).toString(16).padStart(2,"0")).join("");return a.toString(16).padStart(8,"0")+o.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+":"+f}function wr(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=Xe(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=bs(e,{maxGifSamples:i}),a=s.samples.length>0?hl(s.samples[0]):null,o=null;if(t&&s.samples.length>0){let l=[];for(let c of s.samples){let f=wn(c);f&&l.push(ms(f))}o={dhash:a,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:l}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:a,fingerprint:o}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Re(e,t,r,n,i,s,a,o,l,c=255){let f=Math.max(0,r),d=Math.max(0,n),u=Math.min(e.width,r+i),h=Math.min(e.height,n+s);if(!(f>=u||d>=h)){if(vr&&t){let g=(c<<24|l<<16|o<<8|a)>>>0;for(let b=d;b<h;b++){let y=b*e.width;t.fill(g,y+f,y+u)}return}for(let g=d;g<h;g++)for(let b=f;b<u;b++){let y=g*e.width+b<<2;e.data[y]=a,e.data[y+1]=o,e.data[y+2]=l,e.data[y+3]=c}}}function ks(e,t,r,n,i,s,a,o,l,c){Re(e,t,r,n,i,a,o,l,c),Re(e,t,r,n+s-a,i,a,o,l,c),Re(e,t,r,n,a,s,o,l,c),Re(e,t,r+i-a,n,a,s,o,l,c)}function xr(e,t,r,n,i,s,a,o,l){let c=n;for(let f of r){let d=ll[f];if(!d){c+=4*s;continue}for(let u=0;u<d.length;u++){let h=d[u];for(let g=0;g<h.length;g++)h[g]==="1"&&Re(e,t,c+g*s,i+u*s,s,s,a,o,l)}c+=6*s}}function Ss(e,t,r,n,i,s){if(!t||!t.width||!t.height)return;let a=t.width,o=t.height,l=t.data,c=e.data,f=e.width,d=Math.min(i/a,s/o),u=Math.max(1,Math.round(a*d)),h=Math.max(1,Math.round(o*d)),g=r+Math.floor((i-u)/2),b=n+Math.floor((s-h)/2),y=new Int32Array(u),p=new Int32Array(u),w=new Float32Array(u),v=a-1,S=o-1;for(let I=0;I<u;I++){let x=(I+.5)*a/u-.5,E=x<0?0:x>v?v:x|0,T=E<v?E+1:v;y[I]=E<<2,p[I]=T<<2,w[I]=x<0||x>v?0:x-E}let m=a<<2;for(let I=0;I<h;I++){let x=(I+.5)*o/h-.5,E=x<0?0:x>S?S:x|0,T=E<S?E+1:S,A=x<0||x>S?0:x-E,O=1-A,D=E*m,B=T*m,N=(b+I)*f+g<<2;for(let L=0;L<u;L++,N+=4){let C=w[L],P=1-C,M=P*O,U=C*O,K=P*A,z=C*A,H=y[L],$=p[L],k=D+H,F=D+$,V=B+H,te=B+$,Y=l[k+3],Z=l[F+3],J=l[V+3],G=l[te+3];if(Y===255&&Z===255&&J===255&&G===255){let R=l[k]*M+l[F]*U+l[V]*K+l[te]*z,re=l[k+1]*M+l[F+1]*U+l[V+1]*K+l[te+1]*z,q=l[k+2]*M+l[F+2]*U+l[V+2]*K+l[te+2]*z;c[N]=R+.5|0,c[N+1]=re+.5|0,c[N+2]=q+.5|0,c[N+3]=255}else{let R=M*Y,re=U*Z,q=K*J,Q=z*G,Ee=R+re+q+Q;if(Ee>0){let Be=1-Ee/255,_=(l[k]*R+l[F]*re+l[V]*q+l[te]*Q)/255,X=(l[k+1]*R+l[F+1]*re+l[V+1]*q+l[te+1]*Q)/255,ie=(l[k+2]*R+l[F+2]*re+l[V+2]*q+l[te+2]*Q)/255;c[N]=_+c[N]*Be+.5|0,c[N+1]=X+c[N+1]*Be+.5|0,c[N+2]=ie+c[N+2]*Be+.5|0}c[N+3]=255}}}}function Es(e,t,r,n,i,s,a=10){let o=Math.max(0,r),l=Math.max(0,n),c=Math.min(e.width,r+i),f=Math.min(e.height,n+s);if(vr&&t){for(let h=l;h<f;h++){let g=Math.floor((h-n)/a),b=h*e.width;for(let y=o;y<c;){let p=Math.floor((y-r)/a),w=Math.min(c,r+(p+1)*a);t.fill((g+p&1)===0?4294110956:4293058268,b+y,b+w),y=w}}return}for(let d=l;d<f;d++){let u=Math.floor((d-n)/a);for(let h=o;h<c;h++){let g=(u+Math.floor((h-r)/a)&1)===0?236:220,b=d*e.width+h<<2;e.data[b]=g,e.data[b+1]=g+2,e.data[b+2]=g+6,e.data[b+3]=255}}}function pl(e,t=4){if(!e||e.length<=1)return{frames:e||[],hasMotion:!1};let r=e.map(c=>wn(c)),n=e.map(c=>{let f=Number(c.stepMad||0),d=Math.max(1,Number(c.dwellRatio||1));return 1/(1+Math.max(0,f-2.2)*.14)*Math.min(2.6,Math.sqrt(d))}),i=0,s=1,a=-1;for(let c=1;c<e.length;c++){let f=gr(r[0],r[c],{shiftRange:0}),d=f.globalRgbMad+f.peakBlockMad*.5;d>i&&(i=d);let u=d*n[c];u>a&&(a=u,s=c)}if(i<4.5)return{frames:[e[0]],hasMotion:!1};let o=[0,s],l=Math.min(t,e.length);for(;o.length<l;){let c=-1,f=-1,d=0;for(let u=1;u<e.length;u++){if(o.includes(u))continue;let h=1/0;for(let b of o){let y=gr(r[b],r[u],{shiftRange:0}),p=y.globalRgbMad+y.peakBlockMad*.4;p<h&&(h=p)}let g=h*n[u];g>f&&(f=g,d=h,c=u)}if(c===-1||d<3.6)break;o.push(c)}return o.sort((c,f)=>c-f),{frames:o.map(c=>e[c]),hasMotion:!0}}function xs(e,t,r,n,i,s,a,o,l){Es(e,t,i,s,a,o,l.tile),ks(e,t,i,s,a,o,1,148,163,184),Ss(e,r,i+l.padX,s+l.padTop,a-l.padX*2,o-l.padTop-l.padX),Re(e,t,i+2,s+2,l.pillW,l.pillH,15,23,42,255),xr(e,t,`F${n+1}`,i+l.pillTextX,s+l.pillTextY,1,248,250,252),l.drawArrow&&xr(e,t,">",i+a+2,s+Math.floor((o-l.arrowOff)/2),2,244,63,94)}function _s(e,{cellSize:t=280,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let y of e)try{let p=bs(y.buffer,{maxGifSamples:4,densePeaks:!0});if(p.samples.length>0){let v=(p.height>0?p.width/p.height:1)>=.72?4:3,S=p.animated?pl(p.samples,v):{frames:[p.samples[0]],hasMotion:!1};p.samples=S.frames,i.push({...y,decoded:p,displayFrames:S.frames,hasMotion:S.hasMotion})}else Xe(y.buffer)==="webp"&&s.push(y)}catch{Xe(y.buffer)==="webp"&&s.push(y)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let a=Math.min(r,i.length),o=Math.ceil(i.length/a),l=38,c=Math.max(240,t),f=Math.round(c*.86)+l,d=n+a*(c+n),u=n+o*(f+n),h=new yr.PNG({width:d,height:u}),g=vr&&h.data.byteOffset%4===0?new Uint32Array(h.data.buffer,h.data.byteOffset,h.data.byteLength>>2):null;return Re(h,g,0,0,d,u,241,245,249,255),i.forEach((y,p)=>{let w=p+1;y.cellNumber=w;let v=n+p%a*(c+n),S=n+Math.floor(p/a)*(f+n);Re(h,g,v,S,c,f,255,255,255,255),ks(h,g,v,S,c,f,2,203,213,225),Re(h,g,v+2,S+2,c-4,l-2,248,250,252,255),Re(h,g,v+2,S+l,c-4,1,226,232,240,255);let m=`#${w}`;Re(h,g,v+8,S+6,m.length*18+14,26,37,99,235,255),xr(h,g,m,v+15,S+9,3,255,255,255);let I=y.displayFrames||y.decoded.samples,x=!!(y.hasMotion&&I.length>1),E=v+10,T=S+l+8,A=c-20,O=f-l-16;if(x){let D=I.length>=4?"GIF 1>2>3>4":I.length===3?"GIF 1>2>3":"GIF 1>2",B=D.length*12+12;Re(h,g,v+c-B-8,S+7,B,24,219,39,119,255),xr(h,g,D,v+c-B-2,S+12,2,255,255,255),Re(h,g,E,T,A,O,30,41,59,255);for(let M=E+8;M<E+A-10;M+=18)Re(h,g,M,T+4,8,6,226,232,240,255),Re(h,g,M,T+O-10,8,6,226,232,240,255);let N=E+6,L=T+14,C=A-12,P=O-28;if(I.length===4){let M=Math.floor((C-12)/2),U=Math.floor((P-6)/2);I.forEach((K,z)=>{let H=z%2;xs(h,g,K,z,N+H*(M+12),L+Math.floor(z/2)*(U+6),M,U,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,arrowOff:12,drawArrow:H===0})})}else{let M=Math.floor((C-14*(I.length-1))/I.length);I.forEach((U,K)=>{xs(h,g,U,K,N+K*(M+14),L,M,P,{tile:8,padX:2,padTop:18,pillW:26,pillH:15,pillTextX:5,pillTextY:6,arrowOff:14,drawArrow:K<I.length-1})})}}else Es(h,g,E,T,A,O,10),Ss(h,I[0],E+4,T+4,A-8,O-8)}),{pngBuffer:yr.PNG.sync.write(h,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}var ml="agy-stickers/1",As=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function Cs(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function Ts(e,{includePerceptual:t=!0,thresholds:r=mr}={}){let n=e.listAll(),i=t?e.readFingerprints():{},s=!1,a=new pr([],r);for(let o of n){if(!t){a.add(null,o.hash);continue}let l=i[o.hash];if(!l&&o.hash&&o.ext&&o.ext!=="webp")try{let c=wr(e.readMediaBytes(o),{includeFingerprint:!0,fullGifKeyframes:!1});c.fingerprint&&(l=c.fingerprint,i[o.hash]=l,s=!0)}catch{}!l&&o.dhash&&(l={dhash:o.dhash,aspect:o.height>0?Math.round(o.width/o.height*1e3):0,animated:!!o.animated,frameCount:1,fullKeyframes:!o.animated,grids:[]}),a.add(l,o.hash,o.animated?()=>e.readMediaBytes(o):null)}if(s)try{e.writeFingerprints(i)}catch{}return a}function Is(e,t,{dedupePerceptual:r=!0,...n}={}){let i=Xe(t);if(!i||t.length>ft)return{status:"unsupported"};let s=ar(t);if(e.hasExactHash(s))return{status:"exact_dup"};let a=wr(t,{includeFingerprint:!0,fullGifKeyframes:!1});return i!=="webp"&&(!a.width||!a.height)?{status:"unsupported"}:r&&a.fingerprint&&e.findDuplicate(a.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:l=>wr(l,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(a.fingerprint,s,a.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:a}})}function Ms(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function Ls(e,{outPath:t}={}){let r=e.listAll();if(r.length===0)throw new Error("Library is empty; add at least one sticker first");if(r.length>Bt)throw new Error(`A pack can contain at most ${Bt} stickers`);let n={},i=[],s=0;r.forEach((c,f)=>{let d=e.readMediaBytes(c);if(s+=d.length,s>xt-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(xt/1024/1024)} MiB)`);let u=`media/${f}.${c.ext}`;n[u]=new Uint8Array(d.buffer,d.byteOffset,d.byteLength),i.push({name:c.name,category:c.category,keywords:c.keywords,annotated:!!c.annotated,pendingTag:!!c.pendingTag,file:u})}),n["manifest.json"]=or(JSON.stringify({format:ml,exportedAt:new Date().toISOString(),count:i.length,stickers:i},null,2));let a=Buffer.from(li(n,{level:6})),o=gl.createHash("sha256").update(a).digest("hex").slice(0,12),l=t?Je.resolve(t):Je.join(e.exportsDir,`agy-stickers-${o}.zip`);return Ne(l,a),{path:l,count:i.length,bytes:a.length}}function yl(e,{maxEntries:t=Bt+5,maxTotalBytes:r=xt*2,maxEntryBytes:n=ft}={}){let i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s={},a=0,o=0,l=0,c=new fi(d=>{let u=String(d.name||"");if(u.endsWith("/"))return;if(Cs(u),++a>t)throw new Error(`Too many entries in pack (limit ${Bt})`);let h=u==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof d.originalSize=="number"&&d.originalSize>=0){if(d.originalSize>h)throw new Error(`${u} exceeds per-image size limit`);if(o+=d.originalSize,o>r)throw new Error("Uncompressed pack size exceeds safety limit")}let g=[],b=0;d.ondata=(y,p,w)=>{if(y)throw y;if(p&&p.byteLength>0){if(b+=p.byteLength,l+=p.byteLength,b>h)throw new Error(`${u} exceeds per-image size limit`);if(l>r)throw new Error("Uncompressed pack size exceeds safety limit");g.push(p)}w&&(s[u]=g.length===1?g[0]:new Uint8Array(Buffer.concat(g)))},d.start()});c.register(ci),c.register(Xr);let f=65536;for(let d=0;d<i.length;d+=f){let u=Math.min(i.length,d+f);c.push(i.subarray(d,u),u>=i.length)}return s}function Ps(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>xt)throw new Error(`Pack archive is too large (limit ${Math.round(xt/1024/1024)} MiB)`);let n=yl(t),i=d=>String(d||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=n["manifest.json"]?(JSON.parse(lr(n["manifest.json"]))?.stickers||[]).map(d=>({rel:Cs(d.file),name:i(d.name),category:i(d.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(d.keywords),annotated:!!d.annotated,pendingTag:d.pendingTag!==void 0?!!d.pendingTag:!i(d.keywords)})):Object.keys(n).filter(d=>As.has(Je.extname(d).toLowerCase())).map(d=>({rel:d,name:`untagged_${Je.parse(d).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0})),a=Ts(e,{includePerceptual:r}),o=[],l={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},c=[];for(let d of s)try{let u=n[d.rel];if(!u)throw new Error(`Missing image file ${d.rel}`);let h=Buffer.from(u.buffer,u.byteOffset,u.byteLength);if(h.length>ft)throw new Error(`${d.rel} exceeds per-image size limit`);let g=Is(a,h,{dedupePerceptual:r,name:d.name||Je.parse(d.rel).name,category:d.category,keywords:d.keywords,annotated:d.annotated,pendingTag:d.pendingTag});Ms(g,l,o,!0)}catch(u){c.push(u.message)}let f=e.addStickersBatch(o);return l.skippedDuplicate+=f.duplicates.length,c.push(...f.errors),{added:f.added.length,skippedDuplicate:l.skippedDuplicate,skippedExact:l.skippedExact,skippedPerceptual:l.skippedPerceptual,pendingTag:l.pendingTag,total:s.length,errors:c}}function Os(e,t=!0,r=[]){for(let n of Gt.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Je.join(e,n.name);if(n.isDirectory())t&&Os(i,!0,r);else if(n.isFile()){let s=Je.extname(n.name).toLowerCase();(As.has(s)||s==="")&&r.push(i)}}return r}function Ds(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Je.resolve(t);if(!Gt.existsSync(s)||!Gt.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let a=Os(s,r),o=Ts(e,{includePerceptual:n}),l=0,c={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},f=[],d=[];for(let h of a){if(f.length>=i)break;l++;try{let g=Gt.statSync(h);if(g.size===0||g.size>ft){c.skippedUnsupported++;continue}let b=Gt.readFileSync(h),y=Je.parse(h).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),p=Is(o,b,{dedupePerceptual:n,name:y?y.slice(0,20):`untagged_${f.length+1}`});Ms(p,c,f)}catch(g){d.push(`${Je.basename(h)}: ${g.message}`)}}let u=e.addStickersBatch(f);return c.skippedDuplicate+=u.duplicates.length,d.push(...u.errors),{folder:s,scanned:l,added:u.added.length,skippedDuplicate:c.skippedDuplicate,skippedExact:c.skippedExact,skippedPerceptual:c.skippedPerceptual,skippedUnsupported:c.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:d.slice(0,20)}}var xl="https://generativelanguage.googleapis.com/v1beta",vl="https://api.openai.com/v1",wl=/gemini-(?:[3-9]|\d{2,})|thinking/i,bl=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,Bs=new Set;function kl(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&Pr(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function Rs(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function at(e,t){let r=String(e||"");for(let n of Rs(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function kn(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function Sl(e,t){let r=String(e||"");return r?Rs(t,4).some(n=>r.includes(n)):!1}function br(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function Fs(e,t,r){let n=new Set([kn(t)]);if(r.trim()){let i=kn(r);i&&n.add(i)}return n.has(e)}function Ns({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:a,batchSize:o=16,allowEmptyModel:l=!1}={}){let c=String(t||(r?"env":"auto")).trim().toLowerCase();if(!["auto","manual","env","none"].includes(c))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let f=null;if((c==="env"||c==="auto"&&r)&&(f=Kn(r),!f))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let d=String(e||f?.provider||"openai").trim().toLowerCase();if(d!=="gemini"&&d!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let u=d==="gemini",h=f?.defaultBaseUrl||(u?xl:vl),g=f?process.env[f.baseUrlEnv]||"":(u?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",b=f?process.env[f.modelEnv]||"":(u?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",y=kl(i||g||h),p=new URL(y),w=p.origin.toLowerCase(),v=Pr(p.hostname),S="";if(c==="none"){if(!v)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${p.host}.`)}else if(c==="manual"){if(S=String(n||"").trim(),!S&&!v)throw new Error(`Please paste a session API key for ${p.host}, or choose a detected environment variable.`)}else if(c==="env"||f){if(v)throw new Error(`Refusing to send environment variable ${f.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!Fs(w,f.defaultBaseUrl,g))throw new Error(`Refusing to send ${f.envName} to unrecognized host "${p.host}". Match the endpoint to ${new URL(f.defaultBaseUrl).host}, set ${f.baseUrlEnv}, or paste a manual session key.`);if(S=String(process.env[f.envName]||"").trim(),!S)throw new Error(`Environment variable ${f.envName} is empty or not set.`)}else{let I=(u?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",x=!v&&Fs(w,h,g);if(S=String(n||"").trim()||(x?String(I).trim():""),!S&&!v)throw new Error(`Missing API key for ${p.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${u?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let m=String(s||(c==="env"||!i&&c==="auto"?b:"")||"").trim();if(!m&&!l)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");return{provider:d,keySource:c,envKeyName:f?.envName||"",apiKey:S,baseUrl:y,model:m,lang:ze(a),batchSize:Math.max(1,Math.min(16,Number(o)||16))}}function El(e,{lang:t="en",mode:r="sheet"}={}){let n=t==="zh",i=Wn(t).join(n?"\u3001":", "),s=e.map((a,o)=>{let l=r==="sheet"?`#${a.cellNumber}`:`Image ${o+1}`,c=!!(a.decoded?.animated??a.animated),f=a.decoded?.frameCount||0,d=c?n?` [GIF${f?`\xB7${f}f`:""}\xB7F1\u2192F4\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${f?` ${f}f`:""}; F1->F4 one subject]`:"";return`${l} -> id="${a.id}"${d}`}).join(`
`);return n?[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2>3>4\u300D\u80F6\u7247\u683C\u5185 F1\u2192F4 \u662F\u540C\u4E00\u52A8\u56FE\u8FDE\u7EED\u5E27\uFF0C\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u8BFB\u51FA\u52A8\u4F5C\u4E0E\u60C5\u7EEA\u8F6C\u6298\u3002","2. \u4F18\u5148\u8BFB\u56FE\u5185\u5B57\uFF1B\u65E0\u5B57\u56FE\u7EC6\u5224\u5FAE\u8868\u60C5(\u6000\u7591vs\u59D4\u5C48\uFF0C\u618B\u7B11vs\u51B7\u7B11)\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${i}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD(\u5982 \u4E3A\u4EC0\u4E48 \u7EF7\u4E0D\u4F4F \u7A33\u4E86 \u7B11\u6B7B)\u3002",s,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4\uFF1A[{"id":"...","name":"...","category":"...","keywords":"..."}]'].join(`
`):[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2>3>4" filmstrips show F1->F4 of ONE animated subject\u2014never count multiples; read motion & punchline.',"2. Read caption text first; else read subtle eyes/mouth/gesture accurately.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${i}.`,"4. keywords: 6-10 space-separated lowercase words (subject + emotion/text + chat slang like why wtf lmao ok bruh).",s,'Return ONLY JSON array: [{"id":"...","name":"...","category":"...","keywords":"..."}]'].join(`
`)}function Us(e){let t=String(e||"").trim(),r=t.match(/```(?:json)?\s*([\s\S]*?)```/i),n=r?r[1].trim():t,i=n.indexOf("["),s=n.lastIndexOf("]");if(i===-1||s===-1||s<=i)throw new Error("Model response did not contain a valid JSON array");let a;try{a=JSON.parse(n.slice(i,s+1))}catch{throw new Error("Model response contained malformed JSON")}if(!Array.isArray(a))throw new Error("Model response JSON root was not an array");return a}function kr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function js(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function _l(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${at(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${at(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function Sn({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:a=fetch,signal:o}){let l;try{l=await a(e,{method:t,headers:r,redirect:"error",signal:o,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(c){throw o?.aborted||c?.name==="AbortError"?br():new Error(`${i} request failed: ${at(c?.message||c,s)}`)}if(!l.ok){let c=typeof l.text=="function"?await l.text():"",f=new Error(`${i} HTTP ${l.status}: ${at(c,s)}`);throw f.status=l.status,f.rawBody=c,f}return _l(l,i,s)}async function Al({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:a}){let o=`${i}/models/${encodeURIComponent(t)}:generateContent`,l=[{text:r},...n.map(m=>({inline_data:{mime_type:m.mimeType,data:m.base64}}))],c={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},f=`${kn(i)}|${t.toLowerCase()}`,d=wl.test(t)&&!Bs.has(f),u={temperature:.2,responseMimeType:"application/json",...d?{thinkingConfig:{thinkingLevel:"LOW"}}:{}},h,g=1;try{h=await Sn({url:o,headers:c,body:{contents:[{parts:l}],generationConfig:u},label:"Gemini API",apiKey:e,fetchImpl:s,signal:a})}catch(m){if(d&&m?.status===400&&bl.test(m.rawBody||m.message||"")&&!a?.aborted)delete u.thinkingConfig,g=2,h=await Sn({url:o,headers:c,body:{contents:[{parts:l}],generationConfig:u},label:"Gemini API",apiKey:e,fetchImpl:s,signal:a}),Bs.add(f);else throw m}let y=(h?.candidates?.[0]?.content?.parts||[]).filter(m=>!m?.thought).map(m=>m?.text||"").join(""),p=h?.usageMetadata||{},w=Number(p.promptTokenCount||0),v=Number(p.candidatesTokenCount||0)+Number(p.thoughtsTokenCount||0),S;try{S=Us(y)}catch(m){throw new Error(`Gemini API output parse failed: ${at(m?.message||m,e)}`)}return{items:S,usage:{inputTokens:w,outputTokens:v,totalTokens:Number(p.totalTokenCount||w+v),apiCalls:g}}}async function Cl({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:a}){let o=`${i}/chat/completions`,l={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},c=[{type:"text",text:r},...n.map(p=>({type:"image_url",image_url:{url:`data:${p.mimeType};base64,${p.base64}`}}))],f=await Sn({url:o,headers:l,body:{model:t,temperature:.2,messages:[{role:"user",content:c}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:a}),d=f?.choices?.[0]?.message?.content,u=Array.isArray(d)?d.map(p=>typeof p=="string"?p:p?.text||"").join(""):String(d||""),h=f?.usage||{},g=Number(h.prompt_tokens||0),b=Number(h.completion_tokens||0),y;try{y=Us(u)}catch(p){throw new Error(`OpenAI-compatible API output parse failed: ${at(p?.message||p,e)}`)}return{items:y,usage:{inputTokens:g,outputTokens:b,totalTokens:Number(h.total_tokens||g+b),apiCalls:1}}}function Tl(e,t,r){let n=[],i=[],s=new Set;for(let a of Array.isArray(e)?e:[]){if(!a||typeof a!="object")continue;let o=String(a.id||"").trim();if(!o||!t.has(o)||s.has(o))continue;if([o,a.name,a.category,a.keywords].some(f=>Sl(f,r))){i.push(`Sticker ${o}: rejected model output containing credential material`);continue}let l=String(a.name||"").trim(),c=String(a.keywords||"").trim();if(!l||!c){i.push(`Sticker ${o}: model omitted required name or keywords`);continue}s.add(o),n.push({id:o,name:l,category:String(a.category||"").trim(),keywords:c})}return{accepted:n,rejectedErrors:i}}async function Il(e,t={}){let r=Ns(t),n=t.fetchImpl||fetch,i=t.signal,s=e.listAll().filter(w=>w.pendingTag);if(s.length===0)return{done:!0,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],usage:kr()};let a=s.slice(0,r.batchSize),o={},l=a.map(w=>(o[w.id]=w.updatedAt||"",{id:w.id,name:w.name,ext:w.ext,animated:!!w.animated,buffer:e.readMediaBytes(w)})),{pngBuffer:c,sheetItems:f,directItems:d}=_s(l,{cellSize:280,cols:4}),u=kr(),h=[],g=0,b=r.provider==="gemini"?Al:Cl,y=async(w,v,S)=>{let m=El(w,{lang:r.lang,mode:S}),I=await b({apiKey:r.apiKey,model:r.model,prompt:m,images:v,baseUrl:r.baseUrl,fetchImpl:n,signal:i});if(js(u,I.usage),i?.aborted){if(S==="direct")return h.push("Tagging cancelled before writing WebP batch"),!1;throw br()}let{accepted:x,rejectedErrors:E}=Tl(I.items,new Set(w.map(T=>T.id)),r.apiKey);if(h.push(...E),x.length>0){let T=e.applyBatchTags(x,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:o});g+=T.updated,h.push(...T.errors)}return!0};if(c&&f.length>0){if(i?.aborted)throw br();await y(f,[{mimeType:"image/png",base64:c.toString("base64")}],"sheet")}for(let w=0;w<d.length;w+=8){if(i?.aborted){if(g>0){h.push("Tagging cancelled before remaining WebP items completed");break}throw br()}let v=d.slice(w,w+8),S=v.map(m=>({mimeType:Rr(m.ext||"webp"),base64:m.buffer.toString("base64")}));try{if(!await y(v,S,"direct"))break}catch(m){if(g>0||u.apiCalls>0){h.push(at(m?.message||m,r.apiKey));break}throw m}}let p=e.stats().pendingTag;return{done:p===0,pendingBefore:s.length,processed:a.length,updated:g,remainingPending:p,errors:h,usage:u}}async function Gs(e,t={}){let r=Ns(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(f=>f.pendingTag).length;if(i===0)return{totalPending:0,updated:0,remainingPending:0,errors:[],usage:kr()};let s=Math.ceil(i/r.batchSize),a=0,o=0,l=[],c=kr();for(let f=0;f<s+2;f++){let d=e.listAll().filter(h=>h.pendingTag).length;if(d===0)break;a++;let u=Math.min(r.batchSize,d);n({batch:a,totalBatches:s,count:u});try{let h=await Il(e,t);if(o+=h.updated,js(c,h.usage),l.push(...h.errors),h.updated===0){h.errors.length===0&&l.push(`Batch ${a}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<u)break}catch(h){l.push(`Batch ${a}: ${at(h?.message||h,r.apiKey)}`);break}}return{totalPending:i,updated:o,remainingPending:e.stats().pendingTag,errors:l,usage:c}}import Dl from"node:crypto";import De from"node:fs";import Bl from"node:os";import et from"node:path";import{execFileSync as Zs,spawn as Fl}from"node:child_process";import Ml from"node:crypto";function $s(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let a=JSON.parse(e.subarray(16,16+i).toString("utf8")),o=e.subarray(s);return{tree:a,payload:o}}function Hs(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function ht(e,t){let{tree:r,payload:n}=$s(e),i=Hs(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),a=s+Number(i.size);if(s<0||a>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,a))}function*Ys(e){for(let t of Object.values(e||{}))t&&t.files?yield*Ys(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function zs(e){return Ml.createHash("sha256").update(e).digest("hex")}function Ll(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(zs(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=zs(t),r.blocks=n}function qs(e,t){let{tree:r,payload:n}=$s(e),i=new Map;for(let[h,g]of Object.entries(t||{})){let b=Hs(r,h);if(!b)throw new Error(`Target entry not found in ASAR: ${h}`);let y=Number(b.offset),p=y+Number(b.size);n.subarray(y,p).equals(g)||i.set(b,{start:y,end:p,data:Buffer.from(g)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([h,g])=>({entry:h,...g})).sort((h,g)=>h.start-g.start),a=[],o=0;for(let h of s){if(h.start<o||h.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");a.push(n.subarray(o,h.start)),a.push(h.data),o=h.end}a.push(n.subarray(o));let l=Buffer.concat(a);for(let h of Ys(r.files)){let g=Number(h.offset),b=g+Number(h.size),y=0;for(let p of s)if(g>=p.end)y+=p.data.length-(p.end-p.start);else if(g<p.end&&b>p.start&&h!==p.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(h.offset=String(g+y),i.has(h)){let p=i.get(h).data;h.size=p.length,Ll(h,p)}}let c=Buffer.from(JSON.stringify(r),"utf8"),f=c.length+3&-4,d=Buffer.alloc(16);d.writeUInt32LE(4,0),d.writeUInt32LE(f+8,4),d.writeUInt32LE(f+4,8),d.writeUInt32LE(c.length,12);let u=Buffer.alloc(f-c.length);return Buffer.concat([d,c,u,l])}import _t from"node:fs";import En from"node:os";import Le from"node:path";import{execFileSync as Pl}from"node:child_process";var zt=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,$t=`
/* AGY_STICKERS_MAIN_END_V1 */
`,Ht=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,Yt=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function Sr(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Le.resolve(t);_t.existsSync(n)&&_t.statSync(n).isDirectory()?r.push(Le.join(n,"resources","app.asar"),Le.join(n,"Contents","Resources","app.asar"),Le.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Le.join(En.homedir(),"AppData","Local");r.push(Le.join(n,"Programs","Antigravity","resources","app.asar"),Le.join(n,"Programs","antigravity","resources","app.asar"),Le.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Le.join(En.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=Pl("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Le.dirname(_t.realpathSync(n));r.push(Le.join(i,"resources","app.asar"),Le.join(Le.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Le.join(En.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Le.basename(n).toLowerCase()==="app.asar"&&_t.existsSync(n)&&_t.statSync(n).isFile())return _t.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function Er(e){let t=ht(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=ht(e,n),s=Le.posix.join(Le.posix.dirname(n),"preload.js"),a;try{a=ht(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let o=i.toString("utf8"),l=a.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(o))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!l.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let c=o.includes(zt.trim())&&o.includes($t.trim()),f=l.includes(Ht.trim())&&l.includes(Yt.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:c&&f,partial:c!==f}}function Ws({dataDir:e}){let r=`;(() => {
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
})();`;return`${zt}${r}${$t}`}var Ks=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","bye","wave","goodbye"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","sad","cry","panic","cooked","help","sweat"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","smirk","teasing","troll","cheeky"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]}];function Vs(e,t,r,n=5){if(!Array.isArray(t)||t.length===0)return null;let i=String(e||"").replace(/\u200B/g,""),s=i.trim();if(!s)return null;let a=i.match(/:([^:\s\r\n]{1,18})$/);if(a){let y=a[1].toLowerCase(),p=[];for(let w=0;w<t.length;w++){let v=t[w],S=v._nameL??(v.name||"").toLowerCase(),m=v._kwL??(v.keywords||"").toLowerCase(),I=v._catL??(v.category||"").toLowerCase(),x=0;S===y?x+=160:S.startsWith(y)?x+=95:S.includes(y)&&(x+=65),m.includes(y)&&(x+=32),I.includes(y)&&(x+=20),x>0&&(x+=v._boost??(v.annotated?16:0)+(v.pinned?14:0)+Math.min(8,v.useCount||0),p.push({score:x,sticker:v}))}return p.sort((w,v)=>v.score-w.score),p.length===0?null:{mode:"colon",trigger:a[0],replaceLen:a[0].length,items:p.slice(0,n).map(w=>w.sticker)}}if(s.length<2||s.length>48||/[\r\n]/.test(s)||/```|https?:\/\/|[a-zA-Z]:\\|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(s)||/:[^:\r\n]{1,32}:\s*$/.test(s))return null;let o=s.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),l=(o[o.length-1]||s).slice(-10),c=l.toLowerCase(),f=new Set;c.length>=2&&f.add(c);let d=c.replace(/[?!？！]+/g,"");d.length>=2&&d.length<=6&&f.add(d);for(let y=0;y<=d.length-2;y++){let p=d.slice(y,y+2);/[\u4e00-\u9fa5]{2}/.test(p)&&f.add(p)}let u=!1;for(let y=0;y<r.length;y++){let p=r[y];if(p.match.test(l)||p.match.test(s.slice(-14))){u=!0;for(let w=0;w<p.expand.length;w++)f.add(p.expand[w].toLowerCase())}}let h=[],g=u?28:40,b=Array.from(f);for(let y=0;y<t.length;y++){let p=t[y],w=p._nameL??(p.name||"").toLowerCase(),v=p._kwL??(p.keywords||"").toLowerCase(),S=p._catL??(p.category||"").toLowerCase(),m=0;d.length>=2&&w.includes(d)&&(m+=65),d.length>=2&&v.includes(d)&&(m+=45);for(let I=0;I<b.length;I++){let x=b[I];x.length<2||(w.includes(x)&&(m+=26),v.includes(x)&&(m+=18),S.includes(x)&&(m+=10))}m>=g&&(m+=p._boost??(p.annotated?18:0)+(p.pinned?14:0)+Math.min(8,p.useCount||0),h.push({score:m,sticker:p}))}return h.sort((y,p)=>p.score-y.score),h.length===0?null:{mode:"phrase",trigger:l,replaceLen:s.length<=8?s.length:0,items:h.slice(0,n).map(y=>y.sticker)}}function Ol({mode:e="ipc",baseUrl:t="",token:r="",instanceId:n=""}={}){let i=Ks.map(c=>`{ match: ${c.match.toString()}, expand: ${JSON.stringify(c.expand)} }`).join(`,
      `),s=JSON.stringify(Object.fromEntries(ir.map(c=>[c.key,c.en]))),a=e==="http",o=String(n||(a?"sidecar":"ipc"));return`;(() => {
  try {${a?`
    const HTTP_BASE = ${JSON.stringify(String(t||"").replace(/\/+$/,""))};
    const HTTP_TOKEN = ${JSON.stringify(String(r||""))};
    const INSTANCE_ID = ${JSON.stringify(o)};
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
      onChanged: (cb) => {
        let lastSig = '';
        let timer = null;
        let stopped = false;
        const poll = async () => {
          if (stopped || document.hidden) return;
          if (document.documentElement?.getAttribute?.('data-agy-stickers-overlay') !== SIDECAR_TAG) return;
          try {
            const st = await apiFetch('/api/version');
            const sig = String((st && st.sig) || '');
            if (!sig) return;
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
    if (!ipcRenderer || globalThis.__agyStickersOverlayReady || domTag) return;
    if (document.documentElement?.setAttribute) {
      document.documentElement.setAttribute('data-agy-stickers-overlay', 'ipc');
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
    const matchInlineSuggestionsCore = ${Vs.toString()};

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

    async function refreshList() {
      try {
        const [list, prefs] = await Promise.all([
          transport.list(),
          transport.prefs().catch(() => null),
        ]);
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

    function findCodeSpanRanges(text) {
      const ranges = [];
      if (!text || text.indexOf(BACKTICK_CH) === -1) return ranges;
      const n = text.length;
      let i = 0;
      while (i < n) {
        if (text.charCodeAt(i) !== 96) {
          i++;
          continue;
        }
        let ticks = 0;
        while (i + ticks < n && text.charCodeAt(i + ticks) === 96) ticks++;
        let j = i + ticks;
        let found = -1;
        while (j < n) {
          if (ticks < 3 && text.charCodeAt(j) === 10 && j + 1 < n && text.charCodeAt(j + 1) === 10) break;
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
      let prevParent = null;
      const walker = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const val = node.nodeValue || '';
        if (!val) continue;
        if (node.parentElement?.closest(HOST_SELECTORS.skipBubbleAncestors)) continue;
        if (prevParent && prevParent !== node.parentElement) joined += '\\n';
        const start = joined.length;
        joined += val;
        entries.push({ node, start, end: joined.length });
        prevParent = node.parentElement;
      }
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
                fetchMedia(seg.sticker).then((url) => { if (url && img.isConnected) img.src = url; });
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
      injectScopedPageStyles();
      refreshList();
      mountComposerTrigger(document);
      bindInlineSuggestionListeners();
      let rafScheduled = false;
      const pendingRoots = new Set();
      const mo = new MutationObserver((mutations) => {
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

      const stopChanged = transport.onChanged(() => refreshList());
      if (typeof stopChanged === 'function') cleanups.push(stopChanged);

      let lastFocusSync = 0;
      const syncIfStale = () => {
        if (document.hidden || Date.now() - lastFocusSync < 1500) return;
        lastFocusSync = Date.now();
        refreshList();
      };
      onEvent(window, 'focus', syncIfStale);
      onEvent(document, 'visibilitychange', syncIfStale);

      const expectedOwnerTag = globalThis.__agyStickersOverlayMode === 'sidecar' ? 'sidecar:' + globalThis.__agyStickersInstanceId : 'ipc';
      globalThis.__agyStickersCleanup = () => {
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
          if (document.documentElement?.getAttribute?.('data-agy-stickers-overlay') === expectedOwnerTag) {
            document.documentElement.removeAttribute('data-agy-stickers-overlay');
          }
        } catch {}
      };

      onEvent(document, 'agy-stickers:teardown', () => {
        if (
          globalThis.__agyStickersOverlayMode === 'sidecar' &&
          document.documentElement?.getAttribute?.('data-agy-stickers-overlay') !== expectedOwnerTag
        ) {
          try { globalThis.__agyStickersCleanup?.(); } catch {}
        }
      });
    }

    if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', boot, { once: true });
    else boot();
  } catch {}
})();`}function Js(){return`${Ht}${Ol({mode:"ipc"})}${Yt}`}function Xs(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),a=e.indexOf(i,s);if(a===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let o=s>0&&e[s-1]===`
`?s-1:s,l=a+i.length,c=l<e.length&&e[l]===`
`?l+1:l;return e.slice(0,o)+e.slice(c)}function _n(e,t,{dataDir:r}={}){let n=Er(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=Xs(ht(e,n.mainEntry).toString("utf8"),zt,$t),s=Xs(ht(e,n.preloadEntry).toString("utf8"),Ht,Yt);return qs(e,{[n.mainEntry]:Buffer.from(t==="install"?i+Ws({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+Js():s,"utf8")})}var Qs=e=>et.join(tt(e),"desktop-state.json");function _r(e){let t=Qs(e);if(!De.existsSync(t))return null;try{return JSON.parse(De.readFileSync(t,"utf8"))}catch{return null}}function Rl(e,t){let r=Qs(e);if(!t){try{De.unlinkSync(r)}catch{}return}Ne(r,JSON.stringify(t,null,2))}var An=(e,t,r)=>Rl(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function Cn(){if(process.platform!=="win32")return!1;try{return Zs("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var qt=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function Nl(){if(process.platform==="win32"){try{Zs("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&Cn();e++)qt(250);qt(450)}}function Ul(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[et.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),et.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[et.resolve(et.dirname(e),"..","Antigravity.exe")]:[],et.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(De.existsSync(i)){Fl("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var ea=e=>et.join(Bl.tmpdir(),`agy-stickers-asar-${Dl.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function Tn(e){try{let t=et.resolve(et.dirname(e),"..","Info.plist");return De.existsSync(t)&&De.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function Wt(e,{target:t,dataDir:r,restart:n=!1}={}){let i=tt(r),s=_r(i),a=Sr(t||(e==="uninstall"?s?.target:void 0));if(e==="install"&&process.platform==="darwin"&&Tn(a))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let o=De.readFileSync(a),l=_n(o,e,{dataDir:i});if(o.equals(l))return An(e,i,a),{changed:!1,target:a};if(n&&process.platform==="win32"){if(Nl(),Cn())throw new Error('Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.');for(let f=0;f<20;f++)try{De.closeSync(De.openSync(a,"r+"));break}catch(d){if(d&&(d.code==="EBUSY"||d.code==="EPERM"||d.code==="EACCES"))qt(250);else break}}let c=Ue(ea(a),()=>{let f=De.readFileSync(a),d=_n(f,e,{dataDir:i});if(f.equals(d))return An(e,i,a),{changed:!1,target:a};if(!_n(d,e,{dataDir:i}).equals(d))throw new Error("Patch idempotency check failed; aborted write");try{Ne(a,d)}catch(u){throw u&&(u.code==="EPERM"||u.code==="EACCES"||u.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${a} (${u.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):u}return An(e,i,a),{changed:!0,target:a,beforeBytes:f.length,afterBytes:d.length}});return n&&process.platform==="win32"&&Ul(a),c}function Kt({target:e,dataDir:t}={}){let r=_r(t),n;try{n=Sr(e||r?.target)}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}return{found:!0,target:n,enabledInState:!!r?.enabled,...Er(De.readFileSync(n))}}function ta({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let i=_r(t),s=Sr(e||i?.target),a=ea(s+":watch"),o;try{o=De.openSync(a,"wx")}catch{return"already_watching"}let l=Date.now()+n;try{for(;Date.now()<l;){let c=_r(t);if(!c||c.enabled!==!0)return"disabled";if(!De.existsSync(s))return"missing";let f=Er(De.readFileSync(s));if(!f.compatible)return"incompatible";if(f.installed)return"ok";if(Cn()){qt(r);continue}try{return Wt("install",{target:s,dataDir:t}),"repatched"}catch{qt(r)}}return"timeout"}finally{try{De.closeSync(o)}catch{}try{De.unlinkSync(a)}catch{}}}import ra from"node:fs";import jl from"node:http";import Gl from"node:os";import At from"node:path";var Cf=8*1024*1024,zl=4*1024*1024;function In(e=process.platform,t=process.env,r=Gl.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return At.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||At.join(r,"AppData","Roaming");return At.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return At.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||At.join(r,".config");return At.join(n,"Antigravity","DevToolsActivePort")}function na({portFile:e=In(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!ra.existsSync(e))return{port:null,source:"missing",portFile:e};let n=ra.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function ia(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=!1,s=null,a=(l,c)=>{if(!i)if(i=!0,clearTimeout(o),l){try{s?.destroy()}catch{}n(l)}else r(c)},o=setTimeout(()=>a(new Error("CDP /json/list timed out")),t);s=jl.get({host:"127.0.0.1",port:e,path:"/json/list"},l=>{if(l.statusCode!==200)return l.resume(),a(new Error(`CDP /json/list returned HTTP ${l.statusCode}`));let c=[],f=0,d=!1;l.on("data",u=>{if(f+=u.length,f>zl)return l.destroy(),a(new Error("CDP /json/list exceeded 4 MiB limit"));c.push(u)}),l.on("aborted",()=>a(new Error("CDP /json/list response aborted"))),l.on("error",u=>a(u)),l.on("end",()=>{d=!0;try{let u=JSON.parse(Buffer.concat(c).toString("utf8"));a(null,Array.isArray(u)?u:[])}catch(u){a(u)}}),l.on("close",()=>{d||a(new Error("CDP /json/list connection closed prematurely"))})}),s.on("error",l=>a(l))})}var Mn=ce.dirname(Hl(import.meta.url)),Xt={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). It removes itself automatically as soon as you import your first memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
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
Also remove your local sticker library & index at ${e}? (Default: Y clean wipe; enter N to keep your memes) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${Or} (MIT License \xB7 by Vort3x)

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
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u5F7B\u5E95\u6E05\u7A7A\u4E0D\u7559\u5783\u573E\uFF1B\u5982\u9700\u4FDD\u7559\u8BF7\u8F93\u5165 N) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${Or} (MIT License \xB7 by Vort3x)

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
`}};function aa(){for(let e of[ce.resolve(Mn,".."),ce.resolve(Mn,"..","..")])if(ee.existsSync(ce.join(e,"plugin.json")))return e;return ce.resolve(Mn,"..")}function Jt(){return ce.join(Ar.homedir(),".gemini","config","plugins","agy-stickers")}function oa(e,t){if(ee.statSync(e).isDirectory()){ee.mkdirSync(t,{recursive:!0});for(let r of ee.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||oa(ce.join(e,r),ce.join(t,r))}else ee.mkdirSync(ce.dirname(t),{recursive:!0}),ee.copyFileSync(e,t)}function Yl(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let a=e[n+1];r[i.slice(2)]=a&&!a.startsWith("--")?(n++,a):!0}}return{pos:t,flags:r}}function la(e,{lang:t,dataDir:r}={}){let n=Xt[ze(t)],i=aa();if(!ee.existsSync(ce.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=ce.resolve(e||Jt());if(ce.resolve(i).toLowerCase()===s.toLowerCase()){console.log(n.alreadyInTarget(s));return}let a=["plugin.json","hooks.json","LICENSE","README.md","README.en.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(ee.existsSync(s)&&ee.readdirSync(s).length>0){let c=!1,f=ce.join(s,"plugin.json");if(ee.existsSync(f))try{c=JSON.parse(ee.readFileSync(f,"utf8"))?.name==="agy-stickers"}catch{}if(!c)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}ee.mkdirSync(s,{recursive:!0});for(let l of a){let c=ce.join(i,l);if(!ee.existsSync(c))continue;let f=ce.join(s,l);ee.existsSync(f)&&ee.rmSync(f,{recursive:!0,force:!0}),oa(c,f)}try{let l=ce.join(s,"plugin.json");if(ee.existsSync(l)){let c=JSON.parse(ee.readFileSync(l,"utf8"));c.displayName=ze(t)==="zh"?"\u4E2A\u4EBA\u8868\u60C5\u5E93":"AGY Stickers",ee.writeFileSync(l,JSON.stringify(c,null,2)+`
`,"utf8")}}catch{}let o=[ce.join(i,"assets","mcp.template.json"),ce.join(i,"mcp_config.json")].find(l=>ee.existsSync(l));if(!o)throw new Error(n.missingMcpTpl);ee.copyFileSync(o,ce.join(s,"mcp_config.json"));try{new yt(tt(r)).ensureStarterSeeded(s,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(n.coreInstalled(s)),console.log(n.nextStep)}async function Cr(e,t=!0){if(!process.stdin.isTTY)return t;let r=$l.createInterface({input:process.stdin,output:process.stdout});try{let n=(await r.question(e)).trim().toLowerCase();return n?n==="y"||n==="yes":t}finally{r.close()}}async function ql({targetDir:e,target:t,dataDir:r,configPath:n,coreOnly:i=!1,lang:s}={}){let a=Xt[ze(s)];if(console.log(a.step1Core),la(e,{lang:s,dataDir:r}),i||!process.stdin.isTTY)return;let o=Kt({target:t,dataDir:r});if(!o.found||!o.compatible)return console.log(a.noDesktopCompat);if(process.platform==="darwin"&&Tn(o.target)){if(console.log(a.macFuseSkip),await Cr(a.qMacSidecarEnable,!1)){let c=ua(e,{configPath:n});console.log(a.sidecarEnabled(c))}return}if(o.installed)console.log(a.qDesktopRefresh);else if(console.log(a.step2Intro),console.log(process.platform==="win32"?a.step2WinNote:a.step2UnixNote),!await Cr(a.qDesktopEnable,!0))return console.log(a.desktopSkipped);let l=Wt("install",{target:t||o.target,dataDir:r,restart:process.platform==="win32"});console.log(l.changed?a.desktopWritten(l.target):a.desktopUpToDate(l.target)),process.platform!=="win32"&&console.log(a.restartHint)}function sa(e,t){let r=ce.resolve(String(e||""));if(!ee.existsSync(r))return;let n=ee.realpathSync(r),i=c=>process.platform==="win32"?c.toLowerCase():c,s=ce.parse(n).root,a=ee.realpathSync(Ar.homedir()),o=ee.realpathSync(process.cwd());if(i(n)===i(s)||i(n)===i(a)||i(n)===i(o)||i(o).startsWith(i(n)+ce.sep))throw new Error(`Refusing to recursively remove protected path: ${n}`);let l=ce.basename(n).toLowerCase();if(t==="plugin"){let c=!1,f=ce.join(n,"plugin.json");if(ee.existsSync(f))try{c=JSON.parse(ee.readFileSync(f,"utf8"))?.name==="agy-stickers"}catch{}if(l!=="agy-stickers"&&!c)throw new Error(`Refusing to remove "${n}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let c=ce.join(n,"library.json"),f=ee.existsSync(ce.join(n,"desktop-state.json"));if(!f&&ee.existsSync(c))try{f=Array.isArray(JSON.parse(ee.readFileSync(c,"utf8"))?.stickers)}catch{}let d=ce.resolve(Ar.homedir(),".gemini","antigravity","plugin_data","agy-stickers"),u=i(n)===i(d);if(l!=="agy-stickers"&&!f&&!u)throw new Error(`Refusing to purge "${n}": not a recognized agy-stickers data directory`)}}function ca(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,configPath:i,lang:s}={}){let a=Xt[ze(s)],o=ce.resolve(e||Jt()),l=ce.resolve(Jt()),c=process.platform==="win32"?o.toLowerCase()===l.toLowerCase():o===l;if(!ee.existsSync(o))console.log(a.notInstalled(o));else{if(sa(o,"plugin"),ee.rmSync(o,{recursive:!0,force:!0}),i||c)try{Ln(Tr(i),!1)}catch{}console.log(a.uninstalledDir(o))}let f=tt(n);r?ee.existsSync(f)&&(sa(f,"data"),ee.rmSync(f,{recursive:!0,force:!0}),console.log(a.purgedData(f))):ee.existsSync(f)&&(console.log(a.keptData(f)),!t&&ee.existsSync(ce.join(f,"desktop-state.json"))&&console.log(a.desktopStillActive))}async function Wl({targetDir:e,target:t,dataDir:r,configPath:n,purgeFlag:i,keepDataFlag:s,lang:a}={}){let o=Xt[ze(a)],l=!1,c=Kt({target:t,dataDir:r});if(c.found&&c.installed&&process.stdin.isTTY&&(console.log(o.uninstDesktopFound),process.platform==="win32"&&console.log(o.uninstWinNote),await Cr(o.qUninstDesktop,!0))){let u=Wt("uninstall",{target:t||c.target,dataDir:r,restart:process.platform==="win32"});console.log(u.changed?o.desktopRestored(u.target):o.desktopAlreadyStock(u.target)),l=!0}let f=tt(r),d=!1;i?d=!0:!s&&ee.existsSync(f)&&process.stdin.isTTY&&(d=await Cr(o.qPurgeData(f),!0)),ca(e,{silentDesktopHint:l,purgeData:d,dataDir:r,configPath:n,lang:a})}function qe(e,t="",r=!1){if(e===void 0)return r;if(e===!0||e===!1)return e;let n=String(e).trim().toLowerCase();if(n==="true"||n==="1"||n==="yes"||n==="on")return!0;if(n==="false"||n==="0"||n==="no"||n==="off"||n==="")return!1;throw new Error(`Invalid boolean value for --${t}: "${e}"`)}function Tr(e){return ce.resolve(e||ce.join(Ar.homedir(),".gemini","config","config.json"))}function fa(e){let t=ce.resolve(e||Jt()),r=ce.join(t,"plugin.json");if(!ee.existsSync(r))throw new Error(`Plugin is not installed at "${t}". Run "node dist/cli.mjs install" first.`);let n=null;try{n=JSON.parse(ee.readFileSync(r,"utf8"))}catch{}if(n?.name!=="agy-stickers")throw new Error(`Refusing operation on "${t}": not a recognized agy-stickers plugin directory`);return t}var Vt="agy-stickers/agy_stickers";function da(e){if(!ee.existsSync(e))return{exists:!1,data:{},valid:!0};try{let t=JSON.parse(ee.readFileSync(e,"utf8"));return!t||typeof t!="object"||Array.isArray(t)?{exists:!0,data:null,valid:!1}:{exists:!0,data:t,valid:!0}}catch{return{exists:!0,data:null,valid:!1}}}function Ln(e,t){let r=da(e);if(!r.valid)throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${e}`);let n=r.data||{};return t?((!n.sidecars||typeof n.sidecars!="object"||Array.isArray(n.sidecars))&&(n.sidecars={}),n.sidecars[Vt]={...n.sidecars[Vt]||{},enabled:!0},Ne(e,JSON.stringify(n,null,2)+`
`),!0):n.sidecars&&typeof n.sidecars=="object"&&Object.prototype.hasOwnProperty.call(n.sidecars,Vt)?(delete n.sidecars[Vt],Ne(e,JSON.stringify(n,null,2)+`
`),!0):!1}function Pn(e){let t=ce.resolve(e||Jt());return{dest:t,dir:ce.join(t,"sidecars","agy_stickers"),file:ce.join(t,"sidecars","agy_stickers","sidecar.json")}}function ua(e,{configPath:t}={}){let r=aa(),n=fa(e),{dir:i,file:s}=Pn(n),a=[ce.join(n,"assets","sidecar.template.json"),ce.join(r,"assets","sidecar.template.json")].find(l=>ee.existsSync(l));if(!a)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");ee.mkdirSync(i,{recursive:!0}),ee.copyFileSync(a,s);let o=Tr(t);return Ln(o,!0),s}function Kl(e,{configPath:t}={}){let r=fa(e),{dir:n,file:i}=Pn(r),s=Tr(t),a=Ln(s,!1),o=!1;ee.existsSync(i)&&(ee.unlinkSync(i),o=!0);try{ee.existsSync(n)&&ee.readdirSync(n).length===0&&ee.rmdirSync(n)}catch{}let l=ce.join(r,"sidecars");try{ee.existsSync(l)&&ee.readdirSync(l).length===0&&ee.rmdirSync(l)}catch{}return{removed:o||a,dest:i}}async function Vl({targetDir:e,target:t,dataDir:r,configPath:n}={}){let{file:i}=Pn(e),s=ee.existsSync(i),a=Tr(n),o=da(a),l=!!(o.valid&&o.data?.sidecars?.[Vt]?.enabled===!0),c=na({portFile:In()}),f=!1;if(c.port)try{await ia(c.port,{timeoutMs:800}),f=!0}catch{}let d=Kt({target:t,dataDir:r});return{installed:s,enabledInConfig:l,enabled:s&&l,sidecarConfigPath:i,globalConfigPath:a,devToolsPortFile:c.portFile,devToolsPort:c.port,portSource:c.source,cdpReachable:f,asarInstalled:!!d.installed}}var ot=e=>console.log(JSON.stringify(e,null,2));async function Jl(){let{pos:e,flags:t}=Yl(process.argv.slice(2)),r=e[0],n=t.lang,i=Xt[ze(n)];if(!r||r==="help"||t.help)return console.log(i.help);let s=t["data-dir"];if(r==="install")return qe(t.interactive,"interactive")?ql({targetDir:t.dir,target:t.target,dataDir:s,configPath:t.config,coreOnly:qe(t["core-only"],"core-only"),lang:n}):la(t.dir,{lang:n,dataDir:s});if(r==="uninstall")return qe(t.interactive,"interactive")?Wl({targetDir:t.dir,target:t.target,dataDir:s,configPath:t.config,purgeFlag:qe(t.purge,"purge"),keepDataFlag:qe(t["keep-data"],"keep-data"),lang:n}):ca(t.dir,{purgeData:qe(t.purge,"purge"),dataDir:s,configPath:t.config,lang:n});if(r==="desktop"){let o=e[1],l=t.target,c=qe(t.restart,"restart");if(o==="install"||o==="uninstall"){let f=Wt(o,{target:l,dataDir:s,restart:c}),d=o==="install"?f.changed?i.desktopWritten(f.target):i.desktopUpToDate(f.target):f.changed?i.desktopRestored(f.target):i.desktopAlreadyStock(f.target);console.log(d),c||console.log(i.restartHint);return}if(o==="status")return ot(Kt({target:l,dataDir:s}));if(o==="watch")return void ta({target:l,dataDir:s});if(o==="sidecar-enable"){let f=ua(t.dir,{configPath:t.config});return console.log(i.sidecarEnabled(f))}if(o==="sidecar-disable"){let f=Kl(t.dir,{configPath:t.config});return console.log(f.removed?i.sidecarDisabled(f.dest):i.sidecarNotEnabled(f.dest))}if(o==="sidecar-status")return ot(await Vl({targetDir:t.dir,target:l,dataDir:s,configPath:t.config}));throw new Error(`Unknown desktop subcommand: ${o}`)}if(r==="doctor"){let o=qe(t.repair,"repair"),l=new yt(s,{createDirs:o}).doctor({repair:o});ot(l),l.healthy||(process.exitCode=1);return}let a=new yt(s);if(r==="stats")return ot({dataDir:a.dataDir,...a.stats()});if(r==="import-folder"){if(!e[1])throw new Error("Please specify a local folder path");return ot(Ds(a,e[1],{recursive:!qe(t["no-recursive"],"no-recursive"),dedupePerceptual:!qe(t["no-dedupe"],"no-dedupe"),limit:Number(t.limit)||300}))}if(r==="import-pack"){if(!e[1])throw new Error("Please specify a ZIP pack path");return ot(Ps(a,ee.readFileSync(ce.resolve(e[1]))))}if(r==="export-pack")return ot(Ls(a,{outPath:t.out}));if(r==="auto-tag"){let o=await Gs(a,{provider:t.provider||(t["env-key"]?"":"gemini"),keySource:t["env-key"]?"env":qe(t["no-key"],"no-key")?"none":"auto",envKeyName:t["env-key"]||"",apiKey:t["api-key"],baseUrl:t["base-url"],model:t.model,lang:ze(n),batchSize:Number(t["batch-size"])||16,onProgress:l=>console.log(i.batchProgress(l))});ot(o),(o.errors.length>0||o.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${r}`)}Jl().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
