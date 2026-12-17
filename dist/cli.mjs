#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var la=Object.create;var jn=Object.defineProperty;var ca=Object.getOwnPropertyDescriptor;var fa=Object.getOwnPropertyNames;var ua=Object.getPrototypeOf,da=Object.prototype.hasOwnProperty;var Pe=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var we=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var ha=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of fa(t))!da.call(e,i)&&i!==r&&jn(e,i,{get:()=>t[i],enumerable:!(n=ca(t,i))||n.enumerable});return e};var Ar=(e,t,r)=>(r=e!=null?la(ua(e)):{},ha(t||!e||!e.__esModule?jn(r,"default",{value:e,enumerable:!0}):r,e));var Wr=we((rc,li)=>{"use strict";var Ya=Pe("util"),oi=Pe("stream"),He=li.exports=function(){oi.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};Ya.inherits(He,oi);He.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};He.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};He.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};He.prototype.destroySoon=He.prototype.end;He.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};He.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};He.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};He.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};He.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var Vr=we(Kr=>{"use strict";var nt=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];Kr.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,a=(t-i)/8;for(let o=0;o<nt.length;o++){let l=nt[o],c=s*l.x.length,f=a*l.y.length;for(let u=0;u<l.x.length&&l.x[u]<n;u++)c++;for(let u=0;u<l.y.length&&l.y[u]<i;u++)f++;c>0&&f>0&&r.push({width:c,height:f,index:o})}return r};Kr.getInterlaceIterator=function(e){return function(t,r,n){let i=t%nt[n].x.length,s=(t-i)/nt[n].x.length*8+nt[n].x[i],a=r%nt[n].y.length,o=(r-a)/nt[n].y.length*8+nt[n].y[a];return s*4+o*e*4}}});var Jr=we((ic,ci)=>{"use strict";ci.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),a=Math.abs(i-r),o=Math.abs(i-n);return s<=a&&s<=o?t:a<=o?r:n}});var Xr=we((sc,ui)=>{"use strict";var qa=Vr(),Wa=Jr();function fi(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var bt=ui.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,a=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let o=qa.getImagePasses(r,n);for(let l=0;l<o.length;l++)this._images.push({byteWidth:fi(o[l].width,s,a),height:o[l].height,lineIndex:0})}else this._images.push({byteWidth:fi(r,s,a),height:n,lineIndex:0});a===8?this._xComparison=s:a===16?this._xComparison=s*2:this._xComparison=1};bt.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};bt.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let a=e[1+s],o=s>i?t[s-n]:0;t[s]=a+o}};bt.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],a=n?n[i]:0;t[i]=s+a}};bt.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let a=0;a<r;a++){let o=e[1+a],l=s?s[a]:0,c=a>i?t[a-n]:0,f=Math.floor((c+l)/2);t[a]=o+f}};bt.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let a=0;a<r;a++){let o=e[1+a],l=s?s[a]:0,c=a>i?t[a-n]:0,f=a>i&&s?s[a-n]:0,u=Wa(c,l,f);t[a]=o+u}};bt.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var pi=we((ac,hi)=>{"use strict";var Ka=Pe("util"),di=Wr(),Va=Xr(),Ja=hi.exports=function(e){di.call(this);let t=[],r=this;this._filter=new Va(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};Ka.inherits(Ja,di)});var kt=we((oc,gi)=>{"use strict";gi.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var en=we((lc,mi)=>{"use strict";var Zr=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;Zr[e]=t}})();var Qr=mi.exports=function(){this._crc=-1};Qr.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=Zr[(this._crc^e[t])&255]^this._crc>>>8;return!0};Qr.prototype.crc32=function(){return this._crc^-1};Qr.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=Zr[(t^e[r])&255]^t>>>8;return t^-1}});var tn=we((cc,yi)=>{"use strict";var Te=kt(),Xa=en(),Ie=yi.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Te.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Te.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Te.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Te.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Te.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Te.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Ie.prototype.start=function(){this.read(Te.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Ie.prototype._parseSignature=function(e){let t=Te.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Ie.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Te.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new Xa,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Ie.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Ie.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Ie.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Ie.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Ie.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],a=e[11],o=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Te.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(a!==0){this.error(new Error("Unsupported filter method"));return}if(o!==0&&o!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let l=Te.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!o,palette:!!(i&Te.COLORTYPE_PALETTE),color:!!(i&Te.COLORTYPE_COLOR),alpha:!!(i&Te.COLORTYPE_ALPHA),bpp:l,colorType:i}),this._handleChunkEnd()};Ie.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Ie.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Ie.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Ie.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Te.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Te.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Te.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Ie.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Ie.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Te.GAMMA_DIVISION),this._handleChunkEnd()};Ie.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Ie.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Te.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Ie.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Ie.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var rn=we(vi=>{"use strict";var xi=Vr(),Za=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],Qa=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function eo(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let a,o,l,c,f,u,d,h;switch(t){default:throw new Error("unrecognised depth");case 16:d=e[n],n++,r.push((s<<8)+d);break;case 4:d=s&15,h=s>>4,r.push(h,d);break;case 2:f=s&3,u=s>>2&3,d=s>>4&3,h=s>>6&3,r.push(h,d,u,f);break;case 1:a=s&1,o=s>>1&1,l=s>>2&1,c=s>>3&1,f=s>>4&1,u=s>>5&1,d=s>>6&1,h=s>>7&1,r.push(h,d,u,f,c,l,o,a);break}}return{get:function(s){for(;r.length<s;)i();let a=r.slice(0,s);return r=r.slice(s),a},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function to(e,t,r,n,i,s){let a=e.width,o=e.height,l=e.index;for(let c=0;c<o;c++)for(let f=0;f<a;f++){let u=r(f,c,l);Za[n](t,i,u,s),s+=n}return s}function ro(e,t,r,n,i,s){let a=e.width,o=e.height,l=e.index;for(let c=0;c<o;c++){for(let f=0;f<a;f++){let u=i.get(n),d=r(f,c,l);Qa[n](t,u,d,s)}i.resetAfterLine()}}vi.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,a=t.interlace,o;i!==8&&(o=eo(e,i));let l;i<=8?l=Buffer.alloc(r*n*4):l=new Uint16Array(r*n*4);let c=Math.pow(2,i)-1,f=0,u,d;if(a)u=xi.getImagePasses(r,n),d=xi.getInterlaceIterator(r,n);else{let h=0;d=function(){let g=h;return h+=4,g},u=[{width:r,height:n}]}for(let h=0;h<u.length;h++)i===8?f=to(u[h],l,d,s,e,f):ro(u[h],l,d,s,o,c);if(i===8){if(f!==e.length)throw new Error("extra data found")}else o.end();return l}});var nn=we((uc,wi)=>{"use strict";function no(e,t,r,n,i){let s=0;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let l=i[e[s]];if(!l)throw new Error("index "+e[s]+" not in palette");for(let c=0;c<4;c++)t[s+c]=l[c];s+=4}}function io(e,t,r,n,i){let s=0;for(let a=0;a<n;a++)for(let o=0;o<r;o++){let l=!1;if(i.length===1?i[0]===e[s]&&(l=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(l=!0),l)for(let c=0;c<4;c++)t[s+c]=0;s+=4}}function so(e,t,r,n,i){let s=255,a=Math.pow(2,i)-1,o=0;for(let l=0;l<n;l++)for(let c=0;c<r;c++){for(let f=0;f<4;f++)t[o+f]=Math.floor(e[o+f]*s/a+.5);o+=4}}wi.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,a=t.colorType,o=t.transColor,l=t.palette,c=e;return a===3?no(e,c,i,s,l):(o&&io(e,c,i,s,o),n!==8&&!r&&(n===16&&(c=Buffer.alloc(i*s*4)),so(e,c,i,s,n))),c}});var Si=we((dc,ki)=>{"use strict";var ao=Pe("util"),sn=Pe("zlib"),bi=Wr(),oo=pi(),lo=tn(),co=rn(),fo=nn(),Ke=ki.exports=function(e){bi.call(this),this._parser=new lo(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};ao.inherits(Ke,bi);Ke.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};Ke.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=sn.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,sn.Z_MIN_CHUNK);this._inflate=sn.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(o){i&&s(o)}),this._filter.on("complete",this._complete.bind(this));let a=this._filter.write.bind(this._filter);this._inflate.on("data",function(o){i&&(o.length>i&&(o=o.slice(0,i)),i-=o.length,a(o))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};Ke.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new oo(this._bitmapInfo)};Ke.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};Ke.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};Ke.prototype._simpleTransparency=function(){this._metaData.alpha=!0};Ke.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};Ke.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};Ke.prototype._complete=function(e){if(this.errord)return;let t;try{let r=co.dataToBitMap(e,this._bitmapInfo);t=fo(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var _i=we((hc,Ei)=>{"use strict";var je=kt();Ei.exports=function(e,t,r,n){let i=[je.COLORTYPE_COLOR_ALPHA,je.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let g=(function(){let k=new ArrayBuffer(2);return new DataView(k).setInt16(0,256,!0),new Int16Array(k)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&g)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),a=255,o=je.COLORTYPE_TO_BPP_MAP[n.inputColorType];o===4&&!n.inputHasAlpha&&(o=3);let l=je.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(a=65535,l*=2);let c=Buffer.alloc(t*r*l),f=0,u=0,d=n.bgColor||{};d.red===void 0&&(d.red=a),d.green===void 0&&(d.green=a),d.blue===void 0&&(d.blue=a);function h(){let g,k,y,p=a;switch(n.inputColorType){case je.COLORTYPE_COLOR_ALPHA:p=s[f+3],g=s[f],k=s[f+1],y=s[f+2];break;case je.COLORTYPE_COLOR:g=s[f],k=s[f+1],y=s[f+2];break;case je.COLORTYPE_ALPHA:p=s[f+1],g=s[f],k=g,y=g;break;case je.COLORTYPE_GRAYSCALE:g=s[f],k=g,y=g;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(p/=a,g=Math.min(Math.max(Math.round((1-p)*d.red+p*g),0),a),k=Math.min(Math.max(Math.round((1-p)*d.green+p*k),0),a),y=Math.min(Math.max(Math.round((1-p)*d.blue+p*y),0),a))),{red:g,green:k,blue:y,alpha:p}}for(let g=0;g<r;g++)for(let k=0;k<t;k++){let y=h(s,f);switch(n.colorType){case je.COLORTYPE_COLOR_ALPHA:case je.COLORTYPE_COLOR:n.bitDepth===8?(c[u]=y.red,c[u+1]=y.green,c[u+2]=y.blue,i&&(c[u+3]=y.alpha)):(c.writeUInt16BE(y.red,u),c.writeUInt16BE(y.green,u+2),c.writeUInt16BE(y.blue,u+4),i&&c.writeUInt16BE(y.alpha,u+6));break;case je.COLORTYPE_ALPHA:case je.COLORTYPE_GRAYSCALE:{let p=(y.red+y.green+y.blue)/3;n.bitDepth===8?(c[u]=p,i&&(c[u+1]=y.alpha)):(c.writeUInt16BE(p,u),i&&c.writeUInt16BE(y.alpha,u+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}f+=o,u+=l}return c}});var Ti=we((pc,Ci)=>{"use strict";var Ai=Jr();function uo(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function ho(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function po(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,l=e[t+a]-o;n[i+a]=l}}function go(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=e[t+s]-a;i+=Math.abs(o)}return i}function mo(e,t,r,n,i){for(let s=0;s<r;s++){let a=t>0?e[t+s-r]:0,o=e[t+s]-a;n[i+s]=o}}function yo(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let a=t>0?e[s-r]:0,o=e[s]-a;n+=Math.abs(o)}return n}function xo(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,l=t>0?e[t+a-r]:0,c=e[t+a]-(o+l>>1);n[i+a]=c}}function vo(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=t>0?e[t+s-r]:0,l=e[t+s]-(a+o>>1);i+=Math.abs(l)}return i}function wo(e,t,r,n,i,s){for(let a=0;a<r;a++){let o=a>=s?e[t+a-s]:0,l=t>0?e[t+a-r]:0,c=t>0&&a>=s?e[t+a-(r+s)]:0,f=e[t+a]-Ai(o,l,c);n[i+a]=f}}function bo(e,t,r,n){let i=0;for(let s=0;s<r;s++){let a=s>=n?e[t+s-n]:0,o=t>0?e[t+s-r]:0,l=t>0&&s>=n?e[t+s-(r+n)]:0,c=e[t+s]-Ai(a,o,l);i+=Math.abs(c)}return i}var ko={0:uo,1:po,2:mo,3:xo,4:wo},So={0:ho,1:go,2:yo,3:vo,4:bo};Ci.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let a=t*i,o=0,l=0,c=Buffer.alloc((a+1)*r),f=s[0];for(let u=0;u<r;u++){if(s.length>1){let d=1/0;for(let h=0;h<s.length;h++){let g=So[s[h]](e,l,a,i);g<d&&(f=s[h],d=g)}}c[o]=f,o++,ko[f](e,l,a,c,o,i),o+=a,l+=a}return c}});var an=we((gc,Ii)=>{"use strict";var Oe=kt(),Eo=en(),_o=_i(),Ao=Ti(),Co=Pe("zlib"),it=Ii.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||Co.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:Oe.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:Oe.COLORTYPE_COLOR_ALPHA,[Oe.COLORTYPE_GRAYSCALE,Oe.COLORTYPE_COLOR,Oe.COLORTYPE_COLOR_ALPHA,Oe.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([Oe.COLORTYPE_GRAYSCALE,Oe.COLORTYPE_COLOR,Oe.COLORTYPE_COLOR_ALPHA,Oe.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};it.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};it.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};it.prototype.filterData=function(e,t,r){let n=_o(e,t,r,this._options),i=Oe.COLORTYPE_TO_BPP_MAP[this._options.colorType];return Ao(n,t,r,this._options,i)};it.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(Eo.crc32(n.slice(4,n.length-4)),n.length-4),n};it.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*Oe.GAMMA_DIVISION),0),this._packChunk(Oe.TYPE_gAMA,t)};it.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(Oe.TYPE_IHDR,r)};it.prototype.packIDAT=function(e){return this._packChunk(Oe.TYPE_IDAT,e)};it.prototype.packIEND=function(){return this._packChunk(Oe.TYPE_IEND,null)}});var Oi=we((mc,Pi)=>{"use strict";var To=Pe("util"),Li=Pe("stream"),Io=kt(),Lo=an(),Mi=Pi.exports=function(e){Li.call(this);let t=e||{};this._packer=new Lo(t),this._deflate=this._packer.createDeflate(),this.readable=!0};To.inherits(Mi,Li);Mi.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(Io.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var Ui=we((Ut,Ni)=>{"use strict";var Di=Pe("assert").ok,St=Pe("zlib"),Mo=Pe("util"),Bi=Pe("buffer").kMaxLength;function ut(e){if(!(this instanceof ut))return new ut(e);e&&e.chunkSize<St.Z_MIN_CHUNK&&(e.chunkSize=St.Z_MIN_CHUNK),St.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function Po(e){return new ut(e)}function Fi(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}ut.prototype._processChunk=function(e,t,r){if(typeof r=="function")return St.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,a=this._maxLength,o=0,l=[],c=0,f;this.on("error",function(g){f=g});function u(g,k){if(n._hadError)return;let y=s-k;if(Di(y>=0,"have should not go down"),y>0){let p=n._buffer.slice(n._offset,n._offset+y);if(n._offset+=y,p.length>a&&(p=p.slice(0,a)),l.push(p),c+=p.length,a-=p.length,a===0)return!1}return(k===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),k===0?(o+=i-g,i=g,!0):!1}Di(this._handle,"zlib binding closed");let d;do d=this._handle.writeSync(t,e,o,i,this._buffer,this._offset,s),d=d||this._writeState;while(!this._hadError&&u(d[0],d[1]));if(this._hadError)throw f;if(c>=Bi)throw Fi(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+Bi.toString(16)+" bytes");let h=Buffer.concat(l,c);return Fi(this),h};Mo.inherits(ut,St.Inflate);function Oo(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=St.Z_FINISH),e._processChunk(t,r)}function Ri(e,t){return Oo(new ut(t),e)}Ni.exports=Ut=Ri;Ut.Inflate=ut;Ut.createInflate=Po;Ut.inflateSync=Ri});var on=we((yc,zi)=>{"use strict";var Gi=zi.exports=function(e){this._buffer=e,this._reads=[]};Gi.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};Gi.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var $i=we(ji=>{"use strict";var Do=on(),Bo=Xr();ji.process=function(e,t){let r=[],n=new Do(e);return new Bo(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var Wi=we((vc,qi)=>{"use strict";var Hi=!0,Yi=Pe("zlib"),Fo=Ui();Yi.deflateSync||(Hi=!1);var Ro=on(),No=$i(),Uo=tn(),Go=rn(),zo=nn();qi.exports=function(e,t){if(!Hi)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(S){r=S}let i;function s(S){i=S}function a(S){i.transColor=S}function o(S){i.palette=S}function l(){i.alpha=!0}let c;function f(S){c=S}let u=[];function d(S){u.push(S)}let h=new Ro(e);if(new Uo(t,{read:h.read.bind(h),error:n,metadata:s,gamma:f,palette:o,transColor:a,inflateData:d,simpleTransparency:l}).start(),h.process(),r)throw r;let k=Buffer.concat(u);u.length=0;let y;if(i.interlace)y=Yi.inflateSync(k);else{let m=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;y=Fo(k,{chunkSize:m,maxLength:m})}if(k=null,!y||!y.length)throw new Error("bad png - invalid inflate data response");let p=No.process(y,i);k=null;let w=Go.dataToBitMap(p,i);p=null;let x=zo(w,i,t.skipRescale);return i.data=x,i.gamma=c||0,i}});var Xi=we((wc,Ji)=>{"use strict";var Ki=!0,Vi=Pe("zlib");Vi.deflateSync||(Ki=!1);var jo=kt(),$o=an();Ji.exports=function(e,t){if(!Ki)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new $o(r),i=[];i.push(Buffer.from(jo.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),a=Vi.deflateSync(s,n.getDeflateOptions());if(s=null,!a||!a.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(a)),i.push(n.packIEND()),Buffer.concat(i)}});var Zi=we(ln=>{"use strict";var Ho=Wi(),Yo=Xi();ln.read=function(e,t){return Ho(e,t||{})};ln.write=function(e,t){return Yo(e,t)}});var ts=we(es=>{"use strict";var qo=Pe("util"),Qi=Pe("stream"),Wo=Si(),Ko=Oi(),Vo=Zi(),Fe=es.PNG=function(e){Qi.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new Wo(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new Ko(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};qo.inherits(Fe,Qi);Fe.sync=Vo;Fe.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Fe.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Fe.prototype.write=function(e){return this._parser.write(e),!0};Fe.prototype.end=function(e){this._parser.end(e)};Fe.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Fe.prototype._gamma=function(e){this.gamma=e};Fe.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Fe.bitblt=function(e,t,r,n,i,s,a,o){if(r|=0,n|=0,i|=0,s|=0,a|=0,o|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(a>t.width||o>t.height||a+i>t.width||o+s>t.height)throw new Error("bitblt writing outside image");for(let l=0;l<s;l++)e.data.copy(t.data,(o+l)*t.width+a<<2,(n+l)*e.width+r<<2,(n+l)*e.width+r+i<<2)};Fe.prototype.bitblt=function(e,t,r,n,i,s,a){return Fe.bitblt(this,e,t,r,n,i,s,a),this};Fe.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};Fe.prototype.adjustGamma=function(){Fe.adjustGamma(this)}});var is=we((Sc,lr)=>{var ns=ns||function(e){return Buffer.from(e).toString("base64")};function Jo(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),a=new Array(64),o=new Array(64),l,c,f,u,d=new Array(65535),h=new Array(65535),g=new Array(64),k=new Array(64),y=[],p=0,w=7,x=new Array(64),S=new Array(64),m=new Array(64),L=new Array(256),v=new Array(2048),E,T=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],A=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],D=[0,1,2,3,4,5,6,7,8,9,10,11],C=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],I=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],R=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],P=[0,1,2,3,4,5,6,7,8,9,10,11],B=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],O=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function M(_){for(var J=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],ne=0;ne<64;ne++){var re=n((J[ne]*_+50)/100);re<1?re=1:re>255&&(re=255),i[T[ne]]=re}for(var le=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],ce=0;ce<64;ce++){var he=n((le[ce]*_+50)/100);he<1?he=1:he>255&&(he=255),s[T[ce]]=he}for(var pe=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],Ee=0,ve=0;ve<8;ve++)for(var U=0;U<8;U++)a[Ee]=1/(i[T[Ee]]*pe[ve]*pe[U]*8),o[Ee]=1/(s[T[Ee]]*pe[ve]*pe[U]*8),Ee++}function G(_,J){for(var ne=0,re=0,le=new Array,ce=1;ce<=16;ce++){for(var he=1;he<=_[ce];he++)le[J[re]]=[],le[J[re]][0]=ne,le[J[re]][1]=ce,re++,ne++;ne*=2}return le}function X(){l=G(A,D),c=G(R,P),f=G(C,I),u=G(B,O)}function j(){for(var _=1,J=2,ne=1;ne<=15;ne++){for(var re=_;re<J;re++)h[32767+re]=ne,d[32767+re]=[],d[32767+re][1]=ne,d[32767+re][0]=re;for(var le=-(J-1);le<=-_;le++)h[32767+le]=ne,d[32767+le]=[],d[32767+le][1]=ne,d[32767+le][0]=J-1+le;_<<=1,J<<=1}}function H(){for(var _=0;_<256;_++)v[_]=19595*_,v[_+256>>0]=38470*_,v[_+512>>0]=7471*_+32768,v[_+768>>0]=-11059*_,v[_+1024>>0]=-21709*_,v[_+1280>>0]=32768*_+8421375,v[_+1536>>0]=-27439*_,v[_+1792>>0]=-5329*_}function $(_){for(var J=_[0],ne=_[1]-1;ne>=0;)J&1<<ne&&(p|=1<<w),ne--,w--,w<0&&(p==255?(b(255),b(0)):b(p),w=7,p=0)}function b(_){y.push(_)}function F(_){b(_>>8&255),b(_&255)}function K(_,J){var ne,re,le,ce,he,pe,Ee,ve,U=0,W,ae=8,ke=64;for(W=0;W<ae;++W){ne=_[U],re=_[U+1],le=_[U+2],ce=_[U+3],he=_[U+4],pe=_[U+5],Ee=_[U+6],ve=_[U+7];var fe=ne+ve,de=ne-ve,ye=re+Ee,se=re-Ee,ge=le+pe,Le=le-pe,be=ce+he,Ge=ce-he,Ye=fe+be,ot=fe-be,ht=ye+ge,pt=ye-ge;_[U]=Ye+ht,_[U+4]=Ye-ht;var At=(pt+ot)*.707106781;_[U+2]=ot+At,_[U+6]=ot-At,Ye=Ge+Le,ht=Le+se,pt=se+de;var Ct=(Ye-pt)*.382683433,Vt=.5411961*Ye+Ct,Tt=1.306562965*pt+Ct,It=ht*.707106781,Lt=de+It,Mt=de-It;_[U+5]=Mt+Vt,_[U+3]=Mt-Vt,_[U+1]=Lt+Tt,_[U+7]=Lt-Tt,U+=8}for(U=0,W=0;W<ae;++W){ne=_[U],re=_[U+8],le=_[U+16],ce=_[U+24],he=_[U+32],pe=_[U+40],Ee=_[U+48],ve=_[U+56];var In=ne+ve,Er=ne-ve,Ln=re+Ee,Mn=re-Ee,Pn=le+pe,On=le-pe,Dn=ce+he,oa=ce-he,Pt=In+Dn,_r=In-Dn,Jt=Ln+Pn,Xt=Ln-Pn;_[U]=Pt+Jt,_[U+32]=Pt-Jt;var Bn=(Xt+_r)*.707106781;_[U+16]=_r+Bn,_[U+48]=_r-Bn,Pt=oa+On,Jt=On+Mn,Xt=Mn+Er;var Fn=(Pt-Xt)*.382683433,Rn=.5411961*Pt+Fn,Nn=1.306562965*Xt+Fn,Un=Jt*.707106781,Gn=Er+Un,zn=Er-Un;_[U+40]=zn+Rn,_[U+24]=zn-Rn,_[U+8]=Gn+Nn,_[U+56]=Gn-Nn,U++}var Zt;for(W=0;W<ke;++W)Zt=_[W]*J[W],g[W]=Zt>0?Zt+.5|0:Zt-.5|0;return g}function ee(){F(65504),F(16),b(74),b(70),b(73),b(70),b(0),b(1),b(1),b(0),F(1),F(1),b(0),b(0)}function Y(_){if(_){F(65505),_[0]===69&&_[1]===120&&_[2]===105&&_[3]===102?F(_.length+2):(F(_.length+5+2),b(69),b(120),b(105),b(102),b(0));for(var J=0;J<_.length;J++)b(_[J])}}function Z(_,J){F(65472),F(17),b(8),F(J),F(_),b(3),b(1),b(17),b(0),b(2),b(17),b(1),b(3),b(17),b(1)}function V(){F(65499),F(132),b(0);for(var _=0;_<64;_++)b(i[_]);b(1);for(var J=0;J<64;J++)b(s[J])}function z(){F(65476),F(418),b(0);for(var _=0;_<16;_++)b(A[_+1]);for(var J=0;J<=11;J++)b(D[J]);b(16);for(var ne=0;ne<16;ne++)b(C[ne+1]);for(var re=0;re<=161;re++)b(I[re]);b(1);for(var le=0;le<16;le++)b(R[le+1]);for(var ce=0;ce<=11;ce++)b(P[ce]);b(17);for(var he=0;he<16;he++)b(B[he+1]);for(var pe=0;pe<=161;pe++)b(O[pe])}function N(_){typeof _>"u"||_.constructor!==Array||_.forEach(J=>{if(typeof J=="string"){F(65534);var ne=J.length;F(ne+2);var re;for(re=0;re<ne;re++)b(J.charCodeAt(re))}})}function te(){F(65498),F(12),b(3),b(1),b(0),b(2),b(17),b(3),b(17),b(0),b(63),b(0)}function q(_,J,ne,re,le){for(var ce=le[0],he=le[240],pe,Ee=16,ve=63,U=64,W=K(_,J),ae=0;ae<U;++ae)k[T[ae]]=W[ae];var ke=k[0]-ne;ne=k[0],ke==0?$(re[0]):(pe=32767+ke,$(re[h[pe]]),$(d[pe]));for(var fe=63;fe>0&&k[fe]==0;fe--);if(fe==0)return $(ce),ne;for(var de=1,ye;de<=fe;){for(var se=de;k[de]==0&&de<=fe;++de);var ge=de-se;if(ge>=Ee){ye=ge>>4;for(var Le=1;Le<=ye;++Le)$(he);ge=ge&15}pe=32767+k[de],$(le[(ge<<4)+h[pe]]),$(d[pe]),de++}return fe!=ve&&$(ce),ne}function Q(){for(var _=String.fromCharCode,J=0;J<256;J++)L[J]=_(J)}this.encode=function(_,J){var ne=new Date().getTime();J&&Se(J),y=new Array,p=0,w=7,F(65496),ee(),N(_.comments),Y(_.exifBuffer),V(),Z(_.width,_.height),z(),te();var re=0,le=0,ce=0;p=0,w=7,this.encode.displayName="_encode_";for(var he=_.data,pe=_.width,Ee=_.height,ve=pe*4,U=pe*3,W,ae=0,ke,fe,de,ye,se,ge,Le,be;ae<Ee;){for(W=0;W<ve;){for(ye=ve*ae+W,se=ye,ge=-1,Le=0,be=0;be<64;be++)Le=be>>3,ge=(be&7)*4,se=ye+Le*ve+ge,ae+Le>=Ee&&(se-=ve*(ae+1+Le-Ee)),W+ge>=ve&&(se-=W+ge-ve+4),ke=he[se++],fe=he[se++],de=he[se++],x[be]=(v[ke]+v[fe+256>>0]+v[de+512>>0]>>16)-128,S[be]=(v[ke+768>>0]+v[fe+1024>>0]+v[de+1280>>0]>>16)-128,m[be]=(v[ke+1280>>0]+v[fe+1536>>0]+v[de+1792>>0]>>16)-128;re=q(x,a,re,l,f),le=q(S,o,le,c,u),ce=q(m,o,ce,c,u),W+=32}ae+=8}if(w>=0){var Ge=[];Ge[1]=w+1,Ge[0]=(1<<w+1)-1,$(Ge)}if(F(65497),typeof lr>"u")return new Uint8Array(y);return Buffer.from(y);var Ye,ot};function Se(_){if(_<=0&&(_=1),_>100&&(_=100),E!=_){var J=0;_<50?J=Math.floor(5e3/_):J=Math.floor(200-_*2),M(J),E=_}}function Be(){var _=new Date().getTime();e||(e=50),Q(),X(),j(),H(),Se(e);var J=new Date().getTime()-_}Be()}typeof lr<"u"?lr.exports=rs:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=rs);function rs(e,t){typeof t>"u"&&(t=50);var r=new Jo(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var as=we((Ec,fn)=>{var cn=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,a=1567,o=3784,l=5793,c=2896;function f(){}function u(w,x){for(var S=0,m=[],L,v,E=16;E>0&&!w[E-1];)E--;m.push({children:[],index:0});var T=m[0],A;for(L=0;L<E;L++){for(v=0;v<w[L];v++){for(T=m.pop(),T.children[T.index]=x[S];T.index>0;){if(m.length===0)throw new Error("Could not recreate Huffman Table");T=m.pop()}for(T.index++,m.push(T);m.length<=L;)m.push(A={children:[],index:0}),T.children[T.index]=A.children,T=A;S++}L+1<E&&(m.push(A={children:[],index:0}),T.children[T.index]=A.children,T=A)}return m[0].children}function d(w,x,S,m,L,v,E,T,A,D){var C=S.precision,I=S.samplesPerLine,R=S.scanLines,P=S.mcusPerLine,B=S.progressive,O=S.maxH,M=S.maxV,G=x,X=0,j=0;function H(){if(j>0)return j--,X>>j&1;if(X=w[x++],X==255){var U=w[x++];if(U)throw new Error("unexpected marker: "+(X<<8|U).toString(16))}return j=7,X>>>7}function $(U){for(var W=U,ae;(ae=H())!==null;){if(W=W[ae],typeof W=="number")return W;if(typeof W!="object")throw new Error("invalid huffman sequence")}return null}function b(U){for(var W=0;U>0;){var ae=H();if(ae===null)return;W=W<<1|ae,U--}return W}function F(U){var W=b(U);return W>=1<<U-1?W:W+(-1<<U)+1}function K(U,W){var ae=$(U.huffmanTableDC),ke=ae===0?0:F(ae);W[0]=U.pred+=ke;for(var fe=1;fe<64;){var de=$(U.huffmanTableAC),ye=de&15,se=de>>4;if(ye===0){if(se<15)break;fe+=16;continue}fe+=se;var ge=t[fe];W[ge]=F(ye),fe++}}function ee(U,W){var ae=$(U.huffmanTableDC),ke=ae===0?0:F(ae)<<A;W[0]=U.pred+=ke}function Y(U,W){W[0]|=H()<<A}var Z=0;function V(U,W){if(Z>0){Z--;return}for(var ae=v,ke=E;ae<=ke;){var fe=$(U.huffmanTableAC),de=fe&15,ye=fe>>4;if(de===0){if(ye<15){Z=b(ye)+(1<<ye)-1;break}ae+=16;continue}ae+=ye;var se=t[ae];W[se]=F(de)*(1<<A),ae++}}var z=0,N;function te(U,W){for(var ae=v,ke=E,fe=0;ae<=ke;){var de=t[ae],ye=W[de]<0?-1:1;switch(z){case 0:var se=$(U.huffmanTableAC),ge=se&15,fe=se>>4;if(ge===0)fe<15?(Z=b(fe)+(1<<fe),z=4):(fe=16,z=1);else{if(ge!==1)throw new Error("invalid ACn encoding");N=F(ge),z=fe?2:3}continue;case 1:case 2:W[de]?W[de]+=(H()<<A)*ye:(fe--,fe===0&&(z=z==2?3:0));break;case 3:W[de]?W[de]+=(H()<<A)*ye:(W[de]=N<<A,z=0);break;case 4:W[de]&&(W[de]+=(H()<<A)*ye);break}ae++}z===4&&(Z--,Z===0&&(z=0))}function q(U,W,ae,ke,fe){var de=ae/P|0,ye=ae%P,se=de*U.v+ke,ge=ye*U.h+fe;U.blocks[se]===void 0&&D.tolerantDecoding||W(U,U.blocks[se][ge])}function Q(U,W,ae){var ke=ae/U.blocksPerLine|0,fe=ae%U.blocksPerLine;U.blocks[ke]===void 0&&D.tolerantDecoding||W(U,U.blocks[ke][fe])}var Se=m.length,Be,_,J,ne,re,le;B?v===0?le=T===0?ee:Y:le=T===0?V:te:le=K;var ce=0,he,pe;Se==1?pe=m[0].blocksPerLine*m[0].blocksPerColumn:pe=P*S.mcusPerColumn,L||(L=pe);for(var Ee,ve;ce<pe;){for(_=0;_<Se;_++)m[_].pred=0;if(Z=0,Se==1)for(Be=m[0],re=0;re<L;re++)Q(Be,le,ce),ce++;else for(re=0;re<L;re++){for(_=0;_<Se;_++)for(Be=m[_],Ee=Be.h,ve=Be.v,J=0;J<ve;J++)for(ne=0;ne<Ee;ne++)q(Be,le,ce,J,ne);if(ce++,ce===pe)break}if(ce===pe)do{if(w[x]===255&&w[x+1]!==0)break;x+=1}while(x<w.length-2);if(j=0,he=w[x]<<8|w[x+1],he<65280)throw new Error("marker was not found");if(he>=65488&&he<=65495)x+=2;else break}return x-G}function h(w,x){var S=[],m=x.blocksPerLine,L=x.blocksPerColumn,v=m<<3,E=new Int32Array(64),T=new Uint8Array(64);function A(G,X,j){var H=x.quantizationTable,$,b,F,K,ee,Y,Z,V,z,N=j,te;for(te=0;te<64;te++)N[te]=G[te]*H[te];for(te=0;te<8;++te){var q=8*te;if(N[1+q]==0&&N[2+q]==0&&N[3+q]==0&&N[4+q]==0&&N[5+q]==0&&N[6+q]==0&&N[7+q]==0){z=l*N[0+q]+512>>10,N[0+q]=z,N[1+q]=z,N[2+q]=z,N[3+q]=z,N[4+q]=z,N[5+q]=z,N[6+q]=z,N[7+q]=z;continue}$=l*N[0+q]+128>>8,b=l*N[4+q]+128>>8,F=N[2+q],K=N[6+q],ee=c*(N[1+q]-N[7+q])+128>>8,V=c*(N[1+q]+N[7+q])+128>>8,Y=N[3+q]<<4,Z=N[5+q]<<4,z=$-b+1>>1,$=$+b+1>>1,b=z,z=F*o+K*a+128>>8,F=F*a-K*o+128>>8,K=z,z=ee-Z+1>>1,ee=ee+Z+1>>1,Z=z,z=V+Y+1>>1,Y=V-Y+1>>1,V=z,z=$-K+1>>1,$=$+K+1>>1,K=z,z=b-F+1>>1,b=b+F+1>>1,F=z,z=ee*s+V*i+2048>>12,ee=ee*i-V*s+2048>>12,V=z,z=Y*n+Z*r+2048>>12,Y=Y*r-Z*n+2048>>12,Z=z,N[0+q]=$+V,N[7+q]=$-V,N[1+q]=b+Z,N[6+q]=b-Z,N[2+q]=F+Y,N[5+q]=F-Y,N[3+q]=K+ee,N[4+q]=K-ee}for(te=0;te<8;++te){var Q=te;if(N[8+Q]==0&&N[16+Q]==0&&N[24+Q]==0&&N[32+Q]==0&&N[40+Q]==0&&N[48+Q]==0&&N[56+Q]==0){z=l*j[te+0]+8192>>14,N[0+Q]=z,N[8+Q]=z,N[16+Q]=z,N[24+Q]=z,N[32+Q]=z,N[40+Q]=z,N[48+Q]=z,N[56+Q]=z;continue}$=l*N[0+Q]+2048>>12,b=l*N[32+Q]+2048>>12,F=N[16+Q],K=N[48+Q],ee=c*(N[8+Q]-N[56+Q])+2048>>12,V=c*(N[8+Q]+N[56+Q])+2048>>12,Y=N[24+Q],Z=N[40+Q],z=$-b+1>>1,$=$+b+1>>1,b=z,z=F*o+K*a+2048>>12,F=F*a-K*o+2048>>12,K=z,z=ee-Z+1>>1,ee=ee+Z+1>>1,Z=z,z=V+Y+1>>1,Y=V-Y+1>>1,V=z,z=$-K+1>>1,$=$+K+1>>1,K=z,z=b-F+1>>1,b=b+F+1>>1,F=z,z=ee*s+V*i+2048>>12,ee=ee*i-V*s+2048>>12,V=z,z=Y*n+Z*r+2048>>12,Y=Y*r-Z*n+2048>>12,Z=z,N[0+Q]=$+V,N[56+Q]=$-V,N[8+Q]=b+Z,N[48+Q]=b-Z,N[16+Q]=F+Y,N[40+Q]=F-Y,N[24+Q]=K+ee,N[32+Q]=K-ee}for(te=0;te<64;++te){var Se=128+(N[te]+8>>4);X[te]=Se<0?0:Se>255?255:Se}}p(v*L*8);for(var D,C,I=0;I<L;I++){var R=I<<3;for(D=0;D<8;D++)S.push(new Uint8Array(v));for(var P=0;P<m;P++){A(x.blocks[I][P],T,E);var B=0,O=P<<3;for(C=0;C<8;C++){var M=S[R+C];for(D=0;D<8;D++)M[O+D]=T[B++]}}}return S}function g(w){return w<0?0:w>255?255:w}f.prototype={load:function(x){var S=new XMLHttpRequest;S.open("GET",x,!0),S.responseType="arraybuffer",S.onload=(function(){var m=new Uint8Array(S.response||S.mozResponseArrayBuffer);this.parse(m),this.onload&&this.onload()}).bind(this),S.send(null)},parse:function(x){var S=this.opts.maxResolutionInMP*1e3*1e3,m=0,L=x.length;function v(){var se=x[m]<<8|x[m+1];return m+=2,se}function E(){var se=v(),ge=x.subarray(m,m+se-2);return m+=ge.length,ge}function T(se){var ge=1,Le=1,be,Ge;for(Ge in se.components)se.components.hasOwnProperty(Ge)&&(be=se.components[Ge],ge<be.h&&(ge=be.h),Le<be.v&&(Le=be.v));var Ye=Math.ceil(se.samplesPerLine/8/ge),ot=Math.ceil(se.scanLines/8/Le);for(Ge in se.components)if(se.components.hasOwnProperty(Ge)){be=se.components[Ge];var ht=Math.ceil(Math.ceil(se.samplesPerLine/8)*be.h/ge),pt=Math.ceil(Math.ceil(se.scanLines/8)*be.v/Le),At=Ye*be.h,Ct=ot*be.v,Vt=Ct*At,Tt=[];p(Vt*256);for(var It=0;It<Ct;It++){for(var Lt=[],Mt=0;Mt<At;Mt++)Lt.push(new Int32Array(64));Tt.push(Lt)}be.blocksPerLine=ht,be.blocksPerColumn=pt,be.blocks=Tt}se.maxH=ge,se.maxV=Le,se.mcusPerLine=Ye,se.mcusPerColumn=ot}var A=null,D=null,C=null,I,R,P=[],B=[],O=[],M=[],G=v(),X=-1;if(this.comments=[],G!=65496)throw new Error("SOI not found");for(G=v();G!=65497;){var j,H,$;switch(G){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var b=E();if(G===65534){var F=String.fromCharCode.apply(null,b);this.comments.push(F)}G===65504&&b[0]===74&&b[1]===70&&b[2]===73&&b[3]===70&&b[4]===0&&(A={version:{major:b[5],minor:b[6]},densityUnits:b[7],xDensity:b[8]<<8|b[9],yDensity:b[10]<<8|b[11],thumbWidth:b[12],thumbHeight:b[13],thumbData:b.subarray(14,14+3*b[12]*b[13])}),G===65505&&b[0]===69&&b[1]===120&&b[2]===105&&b[3]===102&&b[4]===0&&(this.exifBuffer=b.subarray(5,b.length)),G===65518&&b[0]===65&&b[1]===100&&b[2]===111&&b[3]===98&&b[4]===101&&b[5]===0&&(D={version:b[6],flags0:b[7]<<8|b[8],flags1:b[9]<<8|b[10],transformCode:b[11]});break;case 65499:for(var K=v(),ee=K+m-2;m<ee;){var Y=x[m++];p(256);var Z=new Int32Array(64);if(Y>>4===0)for(H=0;H<64;H++){var V=t[H];Z[V]=x[m++]}else if(Y>>4===1)for(H=0;H<64;H++){var V=t[H];Z[V]=v()}else throw new Error("DQT: invalid table spec");P[Y&15]=Z}break;case 65472:case 65473:case 65474:v(),I={},I.extended=G===65473,I.progressive=G===65474,I.precision=x[m++],I.scanLines=v(),I.samplesPerLine=v(),I.components={},I.componentsOrder=[];var z=I.scanLines*I.samplesPerLine;if(z>S){var N=Math.ceil((z-S)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${N}MP`)}var te=x[m++],q,Q=0,Se=0;for(j=0;j<te;j++){q=x[m];var Be=x[m+1]>>4,_=x[m+1]&15,J=x[m+2];if(Be<=0||_<=0)throw new Error("Invalid sampling factor, expected values above 0");I.componentsOrder.push(q),I.components[q]={h:Be,v:_,quantizationIdx:J},m+=3}T(I),B.push(I);break;case 65476:var ne=v();for(j=2;j<ne;){var re=x[m++],le=new Uint8Array(16),ce=0;for(H=0;H<16;H++,m++)ce+=le[H]=x[m];p(16+ce);var he=new Uint8Array(ce);for(H=0;H<ce;H++,m++)he[H]=x[m];j+=17+ce,(re>>4===0?M:O)[re&15]=u(le,he)}break;case 65501:v(),R=v();break;case 65500:v(),v();break;case 65498:var pe=v(),Ee=x[m++],ve=[],U;for(j=0;j<Ee;j++){U=I.components[x[m++]];var W=x[m++];U.huffmanTableDC=M[W>>4],U.huffmanTableAC=O[W&15],ve.push(U)}var ae=x[m++],ke=x[m++],fe=x[m++],de=d(x,m,I,ve,R,ae,ke,fe>>4,fe&15,this.opts);m+=de;break;case 65535:x[m]!==255&&m--;break;default:if(x[m-3]==255&&x[m-2]>=192&&x[m-2]<=254){m-=3;break}else if(G===224||G==225){if(X!==-1)throw new Error(`first unknown JPEG marker at offset ${X.toString(16)}, second unknown JPEG marker ${G.toString(16)} at offset ${(m-1).toString(16)}`);X=m-1;let se=v();if(x[m+se-2]===255){m+=se-2;break}}throw new Error("unknown JPEG marker "+G.toString(16))}G=v()}if(B.length!=1)throw new Error("only single frame JPEGs supported");for(var j=0;j<B.length;j++){var ye=B[j].components;for(var H in ye)ye[H].quantizationTable=P[ye[H].quantizationIdx],delete ye[H].quantizationIdx}this.width=I.samplesPerLine,this.height=I.scanLines,this.jfif=A,this.adobe=D,this.components=[];for(var j=0;j<I.componentsOrder.length;j++){var U=I.components[I.componentsOrder[j]];this.components.push({lines:h(I,U),scaleX:U.h/I.maxH,scaleY:U.v/I.maxV})}},getData:function(x,S){var m=this.width/x,L=this.height/S,v,E,T,A,D,C,I,R,P,B,O=0,M,G,X,j,H,$,b,F,K,ee,Y,Z=x*S*this.components.length;p(Z);var V=new Uint8Array(Z);switch(this.components.length){case 1:for(v=this.components[0],B=0;B<S;B++)for(D=v.lines[0|B*v.scaleY*L],P=0;P<x;P++)M=D[0|P*v.scaleX*m],V[O++]=M;break;case 2:for(v=this.components[0],E=this.components[1],B=0;B<S;B++)for(D=v.lines[0|B*v.scaleY*L],C=E.lines[0|B*E.scaleY*L],P=0;P<x;P++)M=D[0|P*v.scaleX*m],V[O++]=M,M=C[0|P*E.scaleX*m],V[O++]=M;break;case 3:for(Y=!0,this.adobe&&this.adobe.transformCode?Y=!0:typeof this.opts.colorTransform<"u"&&(Y=!!this.opts.colorTransform),v=this.components[0],E=this.components[1],T=this.components[2],B=0;B<S;B++)for(D=v.lines[0|B*v.scaleY*L],C=E.lines[0|B*E.scaleY*L],I=T.lines[0|B*T.scaleY*L],P=0;P<x;P++)Y?(M=D[0|P*v.scaleX*m],G=C[0|P*E.scaleX*m],X=I[0|P*T.scaleX*m],F=g(M+1.402*(X-128)),K=g(M-.3441363*(G-128)-.71413636*(X-128)),ee=g(M+1.772*(G-128))):(F=D[0|P*v.scaleX*m],K=C[0|P*E.scaleX*m],ee=I[0|P*T.scaleX*m]),V[O++]=F,V[O++]=K,V[O++]=ee;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(Y=!1,this.adobe&&this.adobe.transformCode?Y=!0:typeof this.opts.colorTransform<"u"&&(Y=!!this.opts.colorTransform),v=this.components[0],E=this.components[1],T=this.components[2],A=this.components[3],B=0;B<S;B++)for(D=v.lines[0|B*v.scaleY*L],C=E.lines[0|B*E.scaleY*L],I=T.lines[0|B*T.scaleY*L],R=A.lines[0|B*A.scaleY*L],P=0;P<x;P++)Y?(M=D[0|P*v.scaleX*m],G=C[0|P*E.scaleX*m],X=I[0|P*T.scaleX*m],j=R[0|P*A.scaleX*m],H=255-g(M+1.402*(X-128)),$=255-g(M-.3441363*(G-128)-.71413636*(X-128)),b=255-g(M+1.772*(G-128))):(H=D[0|P*v.scaleX*m],$=C[0|P*E.scaleX*m],b=I[0|P*T.scaleX*m],j=R[0|P*A.scaleX*m]),V[O++]=255-H,V[O++]=255-$,V[O++]=255-b,V[O++]=255-j;break;default:throw new Error("Unsupported color mode")}return V},copyToImageData:function(x,S){var m=x.width,L=x.height,v=x.data,E=this.getData(m,L),T=0,A=0,D,C,I,R,P,B,O,M,G;switch(this.components.length){case 1:for(C=0;C<L;C++)for(D=0;D<m;D++)I=E[T++],v[A++]=I,v[A++]=I,v[A++]=I,S&&(v[A++]=255);break;case 3:for(C=0;C<L;C++)for(D=0;D<m;D++)O=E[T++],M=E[T++],G=E[T++],v[A++]=O,v[A++]=M,v[A++]=G,S&&(v[A++]=255);break;case 4:for(C=0;C<L;C++)for(D=0;D<m;D++)P=E[T++],B=E[T++],I=E[T++],R=E[T++],O=255-g(P*(1-R/255)+R),M=255-g(B*(1-R/255)+R),G=255-g(I*(1-R/255)+R),v[A++]=O,v[A++]=M,v[A++]=G,S&&(v[A++]=255);break;default:throw new Error("Unsupported color mode")}}};var k=0,y=0;function p(w=0){var x=k+w;if(x>y){var S=Math.ceil((x-y)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${S}MB`)}k=x}return f.resetMaxMemoryUsage=function(w){k=0,y=w},f.getBytesAllocated=function(){return k},f.requestMemoryAllocation=p,f})();typeof fn<"u"?fn.exports=ss:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=ss);function ss(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new cn;s.opts=n,cn.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var a=n.formatAsRGBA?4:3,o=s.width*s.height*a;try{cn.requestMemoryAllocation(o);var l={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(o):Buffer.alloc(o)};s.comments.length>0&&(l.comments=s.comments)}catch(c){throw c instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+o):c instanceof ReferenceError&&c.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):c}return s.copyToImageData(l,n.formatAsRGBA),l}});var ls=we((_c,os)=>{var Xo=is(),Zo=as();os.exports={encode:Xo,decode:Zo}});var fs=we(un=>{"use strict";function Qo(e,t,r,s){var i=0,s=s===void 0?{}:s,a=s.loop===void 0?null:s.loop,o=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function l(y){var p=y.length;if(p<2||p>256||p&p-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return p}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var c=0,f=0;if(o!==null){for(var u=l(o);u>>=1;)++c;if(u=1<<c,--c,s.background!==void 0){if(f=s.background,f>=u)throw new Error("Background index out of range.");if(f===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(o!==null?128:0)|c,e[i++]=f,e[i++]=0,o!==null)for(var d=0,h=o.length;d<h;++d){var g=o[d];e[i++]=g>>16&255,e[i++]=g>>8&255,e[i++]=g&255}if(a!==null){if(a<0||a>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=a&255,e[i++]=a>>8&255,e[i++]=0}var k=!1;this.addFrame=function(y,p,w,x,S,m){if(k===!0&&(--i,k=!1),m=m===void 0?{}:m,y<0||p<0||y>65535||p>65535)throw new Error("x/y invalid.");if(w<=0||x<=0||w>65535||x>65535)throw new Error("Width/Height invalid.");if(S.length<w*x)throw new Error("Not enough pixels for the frame size.");var L=!0,v=m.palette;if(v==null&&(L=!1,v=o),v==null)throw new Error("Must supply either a local or global palette.");for(var E=l(v),T=0;E>>=1;)++T;E=1<<T;var A=m.delay===void 0?0:m.delay,D=m.disposal===void 0?0:m.disposal;if(D<0||D>3)throw new Error("Disposal out of range.");var C=!1,I=0;if(m.transparent!==void 0&&m.transparent!==null&&(C=!0,I=m.transparent,I<0||I>=E))throw new Error("Transparent color index.");if((D!==0||C||A!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=D<<2|(C===!0?1:0),e[i++]=A&255,e[i++]=A>>8&255,e[i++]=I,e[i++]=0),e[i++]=44,e[i++]=y&255,e[i++]=y>>8&255,e[i++]=p&255,e[i++]=p>>8&255,e[i++]=w&255,e[i++]=w>>8&255,e[i++]=x&255,e[i++]=x>>8&255,e[i++]=L===!0?128|T-1:0,L===!0)for(var R=0,P=v.length;R<P;++R){var B=v[R];e[i++]=B>>16&255,e[i++]=B>>8&255,e[i++]=B&255}return i=el(e,i,T<2?2:T,S),i},this.end=function(){return k===!1&&(e[i++]=59,k=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(y){e=y},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(y){i=y}}function el(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,a=s-1,o=s+1,l=o+1,c=r+1,f=0,u=0;function d(m){for(;f>=m;)e[t++]=u&255,u>>=8,f-=8,t===i+256&&(e[i]=255,i=t++)}function h(m){u|=m<<f,f+=c,d(8)}var g=n[0]&a,k={};h(s);for(var y=1,p=n.length;y<p;++y){var w=n[y]&a,x=g<<8|w,S=k[x];if(S===void 0){for(u|=g<<f,f+=c;f>=8;)e[t++]=u&255,u>>=8,f-=8,t===i+256&&(e[i]=255,i=t++);l===4096?(h(s),l=o+1,c=r+1,k={}):(l>=1<<c&&++c,k[x]=l++),g=w}else g=S}return h(g),h(o),d(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function tl(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,a=i&7,o=1<<a+1,l=e[t++];e[t++];var c=null,f=null;s&&(c=t,f=o,t+=o*3);var u=!0,d=[],h=0,g=null,k=0,y=null;for(this.width=r,this.height=n;u&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,y=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var w=e[t++];h=e[t++]|e[t++]<<8,g=e[t++],(w&1)===0&&(g=null),k=w>>2&7,t++;break;case 254:for(;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var x=e[t++]|e[t++]<<8,S=e[t++]|e[t++]<<8,m=e[t++]|e[t++]<<8,L=e[t++]|e[t++]<<8,v=e[t++],E=v>>7,T=v>>6&1,A=v&7,D=1<<A+1,C=c,I=f,R=!1;if(E){var R=!0;C=t,I=D,t+=D*3}var P=t;for(t++;;){var p=e[t++];if(!(p>=0))throw Error("Invalid block size");if(p===0)break;t+=p}d.push({x,y:S,width:m,height:L,has_local_palette:R,palette_offset:C,palette_size:I,data_offset:P,data_length:t-P,transparent_index:g,interlaced:!!T,delay:h,disposal:k});break;case 59:u=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return d.length},this.loopCount=function(){return y},this.frameInfo=function(B){if(B<0||B>=d.length)throw new Error("Frame index out of range.");return d[B]},this.decodeAndBlitFrameBGRA=function(B,O){var M=this.frameInfo(B),G=M.width*M.height,X=new Uint8Array(G);cs(e,M.data_offset,X,G);var j=M.palette_offset,H=M.transparent_index;H===null&&(H=256);var $=M.width,b=r-$,F=$,K=(M.y*r+M.x)*4,ee=((M.y+M.height)*r+M.x)*4,Y=K,Z=b*4;M.interlaced===!0&&(Z+=r*4*7);for(var V=8,z=0,N=X.length;z<N;++z){var te=X[z];if(F===0&&(Y+=Z,F=$,Y>=ee&&(Z=b*4+r*4*(V-1),Y=K+($+b)*(V<<1),V>>=1)),te===H)Y+=4;else{var q=e[j+te*3],Q=e[j+te*3+1],Se=e[j+te*3+2];O[Y++]=Se,O[Y++]=Q,O[Y++]=q,O[Y++]=255}--F}},this.decodeAndBlitFrameRGBA=function(B,O){var M=this.frameInfo(B),G=M.width*M.height,X=new Uint8Array(G);cs(e,M.data_offset,X,G);var j=M.palette_offset,H=M.transparent_index;H===null&&(H=256);var $=M.width,b=r-$,F=$,K=(M.y*r+M.x)*4,ee=((M.y+M.height)*r+M.x)*4,Y=K,Z=b*4;M.interlaced===!0&&(Z+=r*4*7);for(var V=8,z=0,N=X.length;z<N;++z){var te=X[z];if(F===0&&(Y+=Z,F=$,Y>=ee&&(Z=b*4+r*4*(V-1),Y=K+($+b)*(V<<1),V>>=1)),te===H)Y+=4;else{var q=e[j+te*3],Q=e[j+te*3+1],Se=e[j+te*3+2];O[Y++]=q,O[Y++]=Q,O[Y++]=Se,O[Y++]=255}--F}}}function cs(e,t,r,n){for(var i=e[t++],s=1<<i,a=s+1,o=a+1,l=i+1,c=(1<<l)-1,f=0,u=0,d=0,h=e[t++],g=new Int32Array(4096),k=null;;){for(;f<16&&h!==0;)u|=e[t++]<<f,f+=8,h===1?h=e[t++]:--h;if(f<l)break;var y=u&c;if(u>>=l,f-=l,y===s){o=a+1,l=i+1,c=(1<<l)-1,k=null;continue}else if(y===a)break;for(var p=y<o?y:k,w=0,x=p;x>s;)x=g[x]>>8,++w;var S=x,m=d+w+(p!==y?1:0);if(m>n){console.log("Warning, gif stream longer than expected.");return}r[d++]=S,d+=w;var L=d;for(p!==y&&(r[d++]=S),x=p;w--;)x=g[x],r[--L]=x&255,x>>=8;k!==null&&o<4096&&(g[o++]=k<<8|S,o>=c+1&&l<12&&(++l,c=c<<1|1)),k=y}return d!==n&&console.log("Warning, gif stream shorter than expected."),r}try{un.GifWriter=Qo,un.GifReader=tl}catch{}});import ie from"node:fs";import An from"node:os";import ue from"node:path";import Fl from"node:readline/promises";import{fileURLToPath as Rl}from"node:url";var tr=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],Qt=new Map;for(let e of tr){Qt.set(e.key.toLowerCase(),e.key),Qt.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)Qt.set(t.toLowerCase(),e.key)}function er(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function ze(e){let t=er(e);if(t!=="auto")return t;let r=er(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function rr(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return t?Qt.get(t.toLowerCase())||t.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}function $n(e="en"){return tr.map(t=>e==="zh"?t.zh:t.en)}function Cr(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var pa=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function Hn(e){let t=String(e||"").trim();return pa.find(r=>r.envName===t)||null}var Tr="1.2.0";import Ot from"node:crypto";import oe from"node:fs";import ga from"node:os";import _e from"node:path";import{pathToFileURL as ma}from"node:url";var Yn=1,ct=8*1024*1024,yt=64*1024*1024,Dt=512;var Ir=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1}),ya={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},xa=Buffer.from([137,80,78,71,13,10,26,10]);function lt(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function et(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||_e.join(ga.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return _e.resolve(t)}function Je(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(xa)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function Pr(e){return ya[e]||"application/octet-stream"}function gt(e){let t=lt(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?t.slice(0,32).trim():t}function Lr(e){return String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}function nr(e){return Ot.createHash("sha256").update(e).digest("hex")}function qn(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function qe(e,t){oe.mkdirSync(_e.dirname(e),{recursive:!0});let r=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;oe.writeFileSync(r,t);let n=null;for(let i=0;i<10;i++)try{oe.renameSync(r,e),n=null;break}catch(s){if(n=s,s&&(s.code==="EPERM"||s.code==="EBUSY"||s.code==="EACCES")){qn(35*(i+1));continue}break}if(n){try{oe.unlinkSync(r)}catch{}throw n}}function va(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Ne(e,t,{timeoutMs:r=8e3}={}){oe.mkdirSync(_e.dirname(e),{recursive:!0});let n=`${process.pid}-${Date.now()}-${Ot.randomBytes(4).toString("hex")}`,i=null,s=Date.now()+r;for(;i===null;)try{i=oe.openSync(e,"wx"),oe.writeSync(i,`${process.pid}
${Date.now()}
${n}
`)}catch(a){if(a?.code!=="EEXIST")throw a;try{let o=oe.statSync(e),l=Date.now()-o.mtimeMs,c=0;try{c=Number.parseInt(oe.readFileSync(e,"utf8").split(/\r?\n/,1)[0],10)}catch{}let f=Number.isInteger(c)&&c>0,u=f&&va(c),d=f&&!u&&l>250,h=!f&&l>15e3;if(d||h||!u&&l>12e4){oe.unlinkSync(e);continue}}catch{}if(Date.now()>s)throw new Error("Library lock timed out; please retry");qn(25)}try{return t()}finally{try{oe.closeSync(i)}catch{}try{oe.readFileSync(e,"utf8").includes(n)&&oe.unlinkSync(e)}catch{}}}function Mr(e,t){let r=gt(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=r.slice(0,Math.max(1,32-i.length))+i;if(!e(s.toLowerCase()))return s}return`stk_${Ot.randomBytes(4).toString("hex")}`}var mt=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=et(t),this.indexPath=_e.join(this.dataDir,"library.json"),this.fingerprintsPath=_e.join(this.dataDir,"fingerprints.json"),this.mediaDir=_e.join(this.dataDir,"media"),this.batchesDir=_e.join(this.dataDir,"batches"),this.exportsDir=_e.join(this.dataDir,"exports"),this.lockPath=_e.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){oe.mkdirSync(this.mediaDir,{recursive:!0}),oe.mkdirSync(this.batchesDir,{recursive:!0}),oe.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:Yn,updatedAt:new Date().toISOString(),prefs:{...Ir},stickers:[]}}getPrefs(){return{...Ir,...this.readIndex().prefs||{}}}savePrefs(t={}){return Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n={...Ir,...r.prefs||{},...t};return t.lang!==void 0&&(n.lang=er(t.lang)),t.autoTagGuided!==void 0&&(n.autoTagGuided=!!t.autoTagGuided),r.prefs=n,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,a=new Map,o={},l=0,c=0,f=0,u=0;for(let d of t.stickers)i.set(d.id,d),s.set(d.name,d),d.hash&&!a.has(d.hash)&&a.set(d.hash,d),o[d.category]=(o[d.category]||0)+1,d.animated&&l++,d.annotated&&c++,d.pendingTag&&f++,d.pinned&&u++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:a,stats:{total:t.stickers.length,animated:l,annotated:c,pendingTag:f,pinned:u,categories:o}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=oe.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(oe.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=Yn,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);try{qe(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=oe.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!oe.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(oe.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[a,o]of Object.entries(i))a.startsWith("_")||(s[a]=o);r[n]=s}qe(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=_e.resolve(this.mediaDir,this._safeMediaFilename(t)),n=_e.relative(this.mediaDir,r);if(!n||n.startsWith("..")||_e.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return ma(this.mediaPathFor(t)).href}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll(){return this._loadCache().doc.stickers}getById(t){return this._loadCache().byId.get(t)||null}getByName(t){return this._loadCache().byName.get(lt(t))||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!oe.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return oe.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(l=>`${l.hash}.${l.ext}`)),s=new Set(t.map(l=>l.hash)),a=n||this.readFingerprints(),o=!1;for(let l of r){let c="";try{c=this._safeMediaFilename(l)}catch{continue}if(!i.has(c)){this._evictMediaLru(c);try{oe.unlinkSync(this.mediaPathFor(l))}catch{}}l.hash&&!s.has(l.hash)&&a[l.hash]&&(delete a[l.hash],o=!0)}if(!n&&o)try{this.writeFingerprints(a)}catch{}return o}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${Pr(t.ext)};base64,${i.toString("base64")}`,a=s.length,o=32*1024*1024;if(a<4*1024*1024){for(;(this._mediaLruBytes+a>o||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=a}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,useCount:Number(t.useCount||0),token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return Mr(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let h of r.stickers)n.set(h.name.toLowerCase(),h),i.add(h.id),h.hash&&!s.has(h.hash)&&s.set(h.hash,h);let a=this.readFingerprints(),o=!1,l=[],c=[],f=[],u=new Date().toISOString();for(let h of t)try{let{name:g,category:k="\u65E5\u5E38\u53CD\u5E94",keywords:y="",buffer:p,meta:w={},annotated:x=!1,pendingTag:S=!1,dedupeByHash:m=!0,autoRename:L=!0}=h;if(!Buffer.isBuffer(p)||p.length===0)throw new Error("Image buffer is empty");if(p.length>ct)throw new Error(`Sticker exceeds maximum size of ${Math.round(ct/1024/1024)} MiB`);let v=w.ext||Je(p);if(!v)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let E=h.hash||nr(p);if(m&&s.has(E)){c.push(s.get(E));continue}let T=gt(g||(L?`sticker_${E.slice(0,6)}`:"")),A=n.get(T.toLowerCase());if(A){if(!L){if(A.hash===E){c.push(A);continue}throw new Error(`Sticker name "${T}" already exists`)}T=Mr(R=>n.has(R),T)}let D=_e.join(this.mediaDir,`${E}.${v}`);oe.existsSync(D)||qe(D,p);let C=`stk_${E.slice(0,12)}`;i.has(C)&&(C=`stk_${E.slice(0,8)}_${Ot.randomBytes(2).toString("hex")}`);let I={id:C,name:T,category:rr(k||"\u65E5\u5E38\u53CD\u5E94"),keywords:Lr(y),hash:E,dhash:w.dhash||null,ext:v,animated:!!(w.animated??v==="gif"),width:Number(w.width||0),height:Number(w.height||0),bytes:p.length,annotated:!!x,pendingTag:!!S,pinned:!1,useCount:0,createdAt:u,updatedAt:u};r.stickers.push(I),n.set(T.toLowerCase(),I),i.add(C),s.set(E,I),l.push(I),w.fingerprint&&(a[E]=w.fingerprint,o=!0)}catch(g){f.push(g.message)}let d=[];if(l.length>0){let h=new Set(l.map(k=>k.id)),g=[];for(let k of r.stickers)k.isStarter&&!k.pinned&&!k.annotated&&!h.has(k.id)?d.push(k):g.push(k);d.length>0&&(r.stickers=g),this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,d,a)&&(o=!0)}return o&&this.writeFingerprints(a),{added:l,duplicates:c,errors:f,removedStarter:d.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,annotated:s=!0,pendingTag:a}={}){return Ne(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),l=lt(t),c=this._findByKey(o.stickers,l);if(!c)throw new Error(`Sticker not found: "${l}"`);let f=c.name,u=c.name;if(r!==void 0&&String(r).trim()&&(u=gt(r),u.toLowerCase()!==c.name.toLowerCase()&&o.stickers.some(h=>h.id!==c.id&&h.name.toLowerCase()===u.toLowerCase())))throw new Error(`Sticker name "${u}" already exists`);let d=i!==void 0?Lr(i):c.keywords;return c.name=u,c.category=n!==void 0?rr(n):c.category,c.keywords=d,s!==void 0&&(c.annotated=!!s),a!==void 0?c.pendingTag=!!a:(d.length>0||s===!0)&&(c.pendingTag=!1),c.updatedAt=new Date().toISOString(),this._writeIndex(o),{oldName:f,sticker:c}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[]}:Ne(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),a=0,o=[];for(let l of t){let c=lt(l?.id||l?.name),f=this._findByKey(s.stickers,c);if(!f){o.push(`Sticker not found: ${c}`);continue}if(!(n&&(!f.pendingTag||f.annotated||i&&Object.prototype.hasOwnProperty.call(i,f.id)&&(f.updatedAt||"")!==i[f.id])))try{let u=l.name&&String(l.name).trim()?gt(l.name):"",d=l.keywords!==void 0?Lr(l.keywords):void 0;if(n&&(!u||!d)){o.push(`${c}: missing required name or keywords`);continue}u&&(f.name=this._allocateUniqueName(s.stickers,u,f.id)),l.category&&String(l.category).trim()&&(f.category=rr(l.category)),d!==void 0&&(f.keywords=d),f.pendingTag=!1,r&&(f.annotated=!0),f.updatedAt=new Date().toISOString(),a++}catch(u){o.push(`${c}: ${u.message}`)}}return a>0&&this._writeIndex(s),{updated:a,errors:o}})}togglePin(t){return Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=lt(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=new Date().toISOString(),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=lt(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return Ne(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,a]of t){let o=r.stickers.find(l=>l.id===s);o&&(o.useCount=(o.useCount||0)+a,o.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t){return Ne(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=lt(t),i=this._findByKey(r.stickers,n),s=i?r.stickers.indexOf(i):-1;if(s===-1)throw new Error(`Sticker not found: "${n}"`);let[a]=r.stickers.splice(s,1);return this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,[a]),a})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:Ne(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),a=[],o=[];for(let l of s.stickers)n||i.has(l.id)?a.push(l):o.push(l);return a.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=o,this._writeIndex(s),this._cleanupOrphanMedia(o,a),{deletedCount:a.length,deletedIds:a.map(l=>l.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1}={}){let r=()=>{let n=oe.existsSync(this.indexPath),i=oe.existsSync(this.mediaDir),s=oe.existsSync(this.fingerprintsPath),a=oe.existsSync(this.batchesDir);if(!n&&!i&&!s&&!a)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:{missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},repairedCounts:{removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,fixedMetadata:0,cleanedBatches:0},backupPath:null};let o=n?this.readIndex({fresh:!0}):this._emptyIndex(),l=Array.isArray(o.stickers)?o.stickers:[],c=[],f=[],u=[],d=[],h=[],g=new Set,k=new Set;for(let C of l){let I="",R=!1;try{I=this._safeMediaFilename(C),R=oe.existsSync(_e.join(this.mediaDir,I))}catch{R=!1}if(!R){c.push({id:C.id||"",name:C.name||"",hash:C.hash||"",ext:C.ext||""});continue}h.push(C);let P=String(C.id||"").trim();!P||g.has(P)?u.push({id:P,name:C.name||""}):g.add(P);let B=String(C.name||""),O=gt(B);(!B||O!==B)&&d.push({id:P,name:B});let M=O.toLowerCase();k.has(M)?f.push({id:P,name:B}):k.add(M)}let y=new Set,p=new Set;for(let C of h){try{y.add(this._safeMediaFilename(C))}catch{}C.hash&&p.add(C.hash)}let w=[];if(i)for(let C of oe.readdirSync(this.mediaDir)){if(C.endsWith(".tmp"))continue;let I=_e.join(this.mediaDir,C);try{if(!oe.statSync(I).isFile())continue}catch{continue}y.has(C)||w.push(C)}let x=s?this.readFingerprints():{},S=Object.keys(x).filter(C=>!p.has(C)),m=Object.entries(x).filter(([C,I])=>p.has(C)&&I&&typeof I=="object"&&Object.keys(I).some(R=>R.startsWith("_"))).map(([C])=>C),L=[];if(a)for(let C of oe.readdirSync(this.batchesDir)){let I=_e.join(this.batchesDir,C);try{oe.statSync(I).isFile()&&(/^sheet_.*\.(png|jpg|webp)$/i.test(C)||C.endsWith(".tmp"))&&L.push(C)}catch{}}let v={missingMedia:c,orphanMedia:w,staleFingerprints:S,bloatedFingerprints:m,duplicateNames:f,duplicateIds:u,invalidNames:d,staleBatches:L},E=c.length+w.length+S.length+m.length+f.length+u.length+d.length+L.length,T={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,fixedMetadata:0,cleanedBatches:0},A=null,D=!1;if(t&&E>0){if(c.length>0||u.length>0||d.length>0||f.length>0){if(n){let B=new Date().toISOString().replace(/[:.]/g,"-");A=_e.join(this.dataDir,`library.json.bak.${B}`),qe(A,oe.readFileSync(this.indexPath))}let I=new Set,R=new Set,P=[];for(let B of h){let O={...B},M=!1,G=String(O.id||"").trim();(!G||I.has(G))&&(O.id=`stk_${Ot.randomBytes(6).toString("hex")}`,M=!0),I.add(O.id);let X=gt(O.name||`sticker_${O.id.slice(-6)}`),j=Mr(H=>R.has(H),X);R.add(j.toLowerCase()),j!==O.name&&(O.name=j,M=!0),M&&(O.updatedAt=new Date().toISOString(),T.fixedMetadata++),P.push(O)}T.removedBrokenEntries=c.length,o.stickers=P,this._writeIndex(o),D=!0}for(let I of w)try{oe.unlinkSync(_e.join(this.mediaDir,I)),this._evictMediaLru(I),T.removedOrphanMedia++,D=!0}catch{}if(S.length>0||m.length>0){for(let I of S)delete x[I];this.writeFingerprints(x),T.prunedFingerprints=S.length,T.compactedFingerprints=m.length,D=!0}for(let I of L)try{oe.unlinkSync(_e.join(this.batchesDir,I)),T.cleanedBatches++,D=!0}catch{}}return{healthy:E===0||D,hadIssues:E>0,repaired:D,dataDir:this.dataDir,totalStickers:t&&D?h.length:l.length,issueCount:E,issues:v,repairedCounts:T,backupPath:A}};return t?(this._ensureDirs(),Ne(this.lockPath,r)):r()}ensureStarterSeeded(t,{lang:r}={}){if(!t||oe.existsSync(this.indexPath))return!1;let n=ze(r),i=_e.join(t,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),s=_e.join(t,"assets","starter","welcome_sticker.png"),a=oe.existsSync(i)?i:s;return oe.existsSync(a)?Ne(this.lockPath,()=>{if(oe.existsSync(this.indexPath))return!1;let o=oe.readFileSync(a),l=Je(o);if(!l)return!1;let c=nr(o),f=_e.join(this.mediaDir,`${c}.${l}`);oe.existsSync(f)||qe(f,o);let u=new Date().toISOString(),d=this._emptyIndex();return d.seededStarter=!0,d.stickers.push({id:`stk_${c.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:c,dhash:null,ext:l,animated:!1,width:256,height:256,bytes:o.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:u,updatedAt:u}),this._writeIndex(d),!0}):!1}};import cl from"node:crypto";import Gt from"node:fs";import Ve from"node:path";import{createRequire as wa}from"module";var ba=wa("/"),vt,ka,Sa;try{vt=ba("worker_threads"),ka=vt.Worker,Sa=vt.isMarkedAsUntransferable}catch{}var xe=Uint8Array,Ue=Uint16Array,$r=Int32Array,ar=new xe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),or=new xe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Rr=new xe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Zn=function(e,t){for(var r=new Ue(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new $r(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},vt=Zn(ar,2),Qn=vt.b,Nr=vt.r;Qn[28]=258,Nr[258]=28;var ei=Zn(or,0),Ea=ei.b,Wn=ei.r,Ur=new Ue(32768);for(me=0;me<32768;++me)Xe=(me&43690)>>1|(me&21845)<<1,Xe=(Xe&52428)>>2|(Xe&13107)<<2,Xe=(Xe&61680)>>4|(Xe&3855)<<4,Ur[me]=((Xe&65280)>>8|(Xe&255)<<8)>>1;var Xe,me,We=(function(e,t,r){for(var n=e.length,i=0,s=new Ue(t);i<n;++i)e[i]&&++s[e[i]-1];var a=new Ue(t);for(i=1;i<t;++i)a[i]=a[i-1]+s[i-1]<<1;var o;if(r){o=new Ue(1<<t);var l=15-t;for(i=0;i<n;++i)if(e[i])for(var c=i<<4|e[i],f=t-e[i],u=a[e[i]-1]++<<f,d=u|(1<<f)-1;u<=d;++u)o[Ur[u]>>l]=c}else for(o=new Ue(n),i=0;i<n;++i)e[i]&&(o[i]=Ur[a[e[i]-1]++]>>15-e[i]);return o}),rt=new xe(288);for(me=0;me<144;++me)rt[me]=8;var me;for(me=144;me<256;++me)rt[me]=9;var me;for(me=256;me<280;++me)rt[me]=7;var me;for(me=280;me<288;++me)rt[me]=8;var me,Nt=new xe(32);for(me=0;me<32;++me)Nt[me]=5;var me,_a=We(rt,9,0),Aa=We(rt,9,1),Ca=We(Nt,5,0),Ta=We(Nt,5,1),Or=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},$e=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},Dr=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},Hr=function(e){return(e+7)/8|0},wt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new xe(e.subarray(t,r))};var Ia=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ae=function(e,t,r){var n=new Error(t||Ia[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Ae),!r)throw n;return n},La=function(e,t,r,n){var i=e.length,s=n?n.length:0,a=i*8,o=!r,l=t.i,c=o||l!=2,f=t.f||0,u=t.p||0,d=t.b||0,h=t.l,g=t.d,k=t.m,y=t.n;if(!i||f&&!h)return o?new xe(0):r.subarray(0,t.b||0);o&&(r=new xe(i*3));var p=function(z){var N=r.length;if(z>N){var te=new xe(Math.max(N*2,z));te.set(r),r=te}};do{if(!h){f=$e(e,u,1);var w=$e(e,u+1,3);if(u+=3,w)if(w==1)h=Aa,g=Ta,k=9,y=5;else if(w==2){var L=$e(e,u,31)+257,v=$e(e,u+10,15)+4,E=L+$e(e,u+5,31)+1;u+=14;for(var T=new xe(E),A=new xe(19),D=0;D<v;++D)A[Rr[D]]=$e(e,u+D*3,7);u+=v*3;for(var C=Or(A),I=(1<<C)-1,R=We(A,C,1),D=0;D<E;){var P=R[$e(e,u,I)];u+=P&15;var x=P>>4;if(x<16)T[D++]=x;else{var B=0,O=0;for(x==16?(O=3+$e(e,u,3),u+=2,B=T[D-1]):x==17?(O=3+$e(e,u,7),u+=3):x==18&&(O=11+$e(e,u,127),u+=7);O--;)T[D++]=B}}var M=T.subarray(0,L),G=T.subarray(L);k=Or(M),y=Or(G),h=We(M,k,1),g=We(G,y,1)}else Ae(1);else{var x=Hr(u)+4,S=e[x-4]|e[x-3]<<8,m=x+S;if(m>i){l&&Ae(0);break}c&&p(d+S),r.set(e.subarray(x,Math.min(m,x+r.length-d)),d),t.b=d+=S,t.p=u=m*8,t.f=f;continue}if(u>a){l&&Ae(0);break}}c&&p(d+131072);for(var X=(1<<k)-1,j=(1<<y)-1,H=u;;H=u){var B=h[Dr(e,u)&X],$=B>>4;if(u+=B&15,u>a){l&&Ae(0);break}if(B||Ae(2),$<256)r[d++]=$;else if($==256){H=u,h=null;break}else{var b=$-254;if($>264){var D=$-257,F=ar[D];b=$e(e,u,(1<<F)-1)+Qn[D],u+=F}var K=g[Dr(e,u)&j],ee=K>>4;K||Ae(3),u+=K&15;var G=Ea[ee];if(ee>3){var F=or[ee];G+=Dr(e,u)&(1<<F)-1,u+=F}if(u>a){l&&Ae(0);break}c&&p(d+131072);var Y=d+b;if(d<G){var Z=s-G,V=Math.min(G,Y);for(Z+d<0&&Ae(3);d<V;++d)r[d]=n[Z+d]}for(;d<Y;++d)r[d]=r[d-G]}}t.l=h,t.p=H,t.b=d,t.f=f,h&&(f=1,t.m=k,t.d=g,t.n=y)}while(!f&&(c||d<r.length));return d!=r.length&&o?wt(r,0,d):r.subarray(0,d)},Ze=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},Bt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},Br=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var a=i&&r[0].s,o=new xe(a+1);return o[a]=1,{t:o,l:1}}r.sort(function(L,v){return L.f-v.f}),r.push({s:-1,f:25001});var l=r[0],c=r[1],f=0,u=1,d=2;for(r[0]={s:-1,f:l.f+c.f,l,r:c};u!=i-1;)l=r[r[f].f<r[d].f?f++:d++],c=r[f!=u&&r[f].f<r[d].f?f++:d++],r[u++]={s:-1,f:l.f+c.f,l,r:c};for(var h=s[0].s,n=1;n<i;++n)s[n].s>h&&(h=s[n].s);var g=new Ue(h+1),k=Gr(r[u-1],g,0);if(k>t){var n=0,y=0,p=k-t,w=1<<p;for(s.sort(function(v,E){return g[E.s]-g[v.s]||v.f-E.f});n<i;++n){var x=s[n].s;if(g[x]>t)y+=w-(1<<k-g[x]),g[x]=t;else break}for(y>>=p;y>0;){var S=s[n].s;g[S]<t?y-=1<<t-g[S]++-1:++n}for(;n>=0&&y;--n){var m=s[n].s;g[m]==t&&(--g[m],++y)}k=t}return{t:new xe(g),l:k}},Gr=function(e,t,r){return e.s==-1?Math.max(Gr(e.l,t,r+1),Gr(e.r,t,r+1)):t[e.s]=r},Kn=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new Ue(++t),n=0,i=e[0],s=1,a=function(l){r[n++]=l},o=1;o<=t;++o)if(e[o]==i&&o!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(i),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(i);s=1,i=e[o]}return{c:r.subarray(0,n),n:t}},Ft=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},ti=function(e,t,r){var n=r.length,i=Hr(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},Vn=function(e,t,r,n,i,s,a,o,l,c,f){Ze(t,f++,r),++i[256];for(var u=Br(i,15),d=u.t,h=u.l,g=Br(s,15),k=g.t,y=g.l,p=Kn(d),w=p.c,x=p.n,S=Kn(k),m=S.c,L=S.n,v=new Ue(19),E=0;E<w.length;++E)++v[w[E]&31];for(var E=0;E<m.length;++E)++v[m[E]&31];for(var T=Br(v,7),A=T.t,D=T.l,C=19;C>4&&!A[Rr[C-1]];--C);var I=c+5<<3,R=Ft(i,rt)+Ft(s,Nt)+a,P=Ft(i,d)+Ft(s,k)+a+14+3*C+Ft(v,A)+2*v[16]+3*v[17]+7*v[18];if(l>=0&&I<=R&&I<=P)return ti(t,f,e.subarray(l,l+c));var B,O,M,G;if(Ze(t,f,1+(P<R)),f+=2,P<R){B=We(d,h,0),O=d,M=We(k,y,0),G=k;var X=We(A,D,0);Ze(t,f,x-257),Ze(t,f+5,L-1),Ze(t,f+10,C-4),f+=14;for(var E=0;E<C;++E)Ze(t,f+3*E,A[Rr[E]]);f+=3*C;for(var j=[w,m],H=0;H<2;++H)for(var $=j[H],E=0;E<$.length;++E){var b=$[E]&31;Ze(t,f,X[b]),f+=A[b],b>15&&(Ze(t,f,$[E]>>5&127),f+=$[E]>>12)}}else B=_a,O=rt,M=Ca,G=Nt;for(var E=0;E<o;++E){var F=n[E];if(F>255){var b=F>>18&31;Bt(t,f,B[b+257]),f+=O[b+257],b>7&&(Ze(t,f,F>>23&31),f+=ar[b]);var K=F&31;Bt(t,f,M[K]),f+=G[K],K>3&&(Bt(t,f,F>>5&8191),f+=or[K])}else Bt(t,f,B[F]),f+=O[F]}return Bt(t,f,B[256]),f+O[256]},Ma=new $r([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Rt=new xe(0),Pa=function(e,t,r,n,i,s){var a=s.z==null?e.length:s.z,o=new xe(n+a+5*(1+Math.ceil(a/7e3))+i),l=o.subarray(n,o.length-i),c=s.l,f=(s.r||0)&7,u=s.w||0;if(t){f&&(l[0]=s.r>>3);for(var d=Ma[t-1],h=d>>13,g=d&8191,k=(1<<r)-1,y=s.p||new Ue(32768),p=s.h||new Ue(k+1),w=Math.ceil(r/3),x=2*w,S=function(Q){return(e[Q]^e[Q+1]<<w^e[Q+2]<<x)&k},m=new $r(25e3),L=new Ue(288),v=new Ue(32),E=0,T=0,A=s.i||0,D=0,C=u;A+2<a;++A){var I=S(A),R=A&32767,P=p[I];if(y[R]=P,p[I]=R,u<=A){var B=a-A;if((E>7e3||D>24576)&&(B>423||!c)){f=Vn(e,l,0,m,L,v,T,D,C,A-C,f),D=E=T=0,C=A;for(var O=0;O<286;++O)L[O]=0;for(var O=0;O<30;++O)v[O]=0}var M=2,G=0,X=g,j=R-P&32767;if(B>2&&I==S(A-j))for(var H=Math.min(h,B)-1,$=Math.min(32767,A),b=Math.min(258,B);j<=$&&--X&&R!=P;){if(e[A+M]==e[A+M-j]){for(var F=0;F<b&&e[A+F]==e[A+F-j];++F);if(F>M){if(M=F,G=j,F>H)break;for(var K=Math.min(j,F-2),ee=0,O=0;O<K;++O){var Y=A-j+O&32767,Z=y[Y],V=Y-Z&32767;V>ee&&(ee=V,P=Y)}}}R=P,P=y[R],j+=R-P&32767}if(G){m[D++]=268435456|Nr[M]<<18|Wn[G];var z=Nr[M]&31,N=Wn[G]&31;T+=ar[z]+or[N],++L[257+z],++v[N],u=A+M,++E}else m[D++]=e[A],++L[e[A]]}}for(A=Math.max(A,u);A<a;++A)m[D++]=e[A],++L[e[A]];f=Vn(e,l,c,m,L,v,T,D,C,A-C,f),c||(s.r=f&7|l[f/8|0]<<3,f-=7,s.h=p,s.p=y,s.i=A)}else{for(var te=Math.max(a,u+c),A=u;A<te;A+=65535){var q=A+65535;q>=a&&(l[f/8|0]=c,q=a),f=ti(l,f+1,e.subarray(A,q))}s.i=a}return wt(o,0,n+Hr(f)+i)},Oa=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),Da=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=Oa[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Ba=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),a=new xe(s.length+e.length);a.set(s),a.set(e,s.length),e=a,i.w=s.length}return Pa(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},Yr=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var xt=function(e,t){return e[t]|e[t+1]<<8},ft=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Fr=function(e,t){return ft(e,t)+ft(e,t+4)*4294967296},Ce=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},tt=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function Fa(e,t){return Ba(e,t||{},0,0)}var Ra=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new xe(32768),this.p=new xe(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Ae(5),this.d&&Ae(4),!this.p.length)this.p=t;else if(t.length){var r=new xe(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=La(this.p,this.s,this.o);if(this.ondata(wt(n,r,this.s.b),this.d),this.o=new xe(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new xe(524288)),this.o.set(i),this.s.b=32768}this.p=wt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var ri=function(e,t,r,n){for(var i in e){var s=e[i],a=t+i,o=n;Array.isArray(s)&&(o=Yr(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[a]=[s,o]:(r[a+="/"]=[new xe(0),o],ri(s,a,r,n))}},Jn=typeof TextEncoder<"u"&&new TextEncoder,zr=typeof TextDecoder<"u"&&new TextDecoder,Na=0;try{zr.decode(Rt,{stream:!0}),Na=1}catch{}var Ua=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:wt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function ir(e,t){if(t){for(var r=new xe(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(Jn)return Jn.encode(e);for(var i=e.length,s=new xe(e.length+(e.length>>1)),a=0,o=function(f){s[a++]=f},n=0;n<i;++n){if(a+5>s.length){var l=new xe(a+8+(i-n<<1));l.set(s),s=l}var c=e.charCodeAt(n);c<128||t?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++n)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return wt(s,0,a)}function sr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(zr)return zr.decode(e);var i=Ua(e),s=i.s,r=i.r;return r.length&&Ae(8),s}}var Ga=function(e,t,r){return t?sr(e):r?r(e):sr(e,!0)},za=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var ja=function(e,t,r,n,i,s){var a=n==4294967295,o=i==4294967295,l=s==4294967295,c=t+r,f=a+o+l;if(f){for(;t+4<c;t+=4+xt(e,t+2))if(xt(e,t)==1)return[a?Fr(e,t+4+8*o):n,o?Fr(e,t+4):i,l?Fr(e,t+4+8*(o+a)):s,1]}return[n,i,s,0]},ni=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Ae(9),t},jr=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},Xn=function(e,t,r,n,i,s,a,o){var l=n.length,c=o&&o.length,f=r.extra,u=r.size;f&&f[1]&&Ae(9),Ce(e,t,a>=0?33639248:67324752),t+=4,a>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var d=new Date(r.mtime==null?Date.now():r.mtime),h=d.getFullYear()-1980;if((h<0||h>119)&&Ae(10),Ce(e,t,h<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,s>=0){var g=jr(u,s,a);if(g){var k=new xe(g-4);f=Yr(f||{},{1:k}),tt(k,0,u),tt(k,8,s),a>=0&&(tt(k,16,a),a=4294967295),u=s=4294967295}Ce(e,t,r.crc),Ce(e,t+4,s),Ce(e,t+8,u)}Ce(e,t+12,l),Ce(e,t+14,ni(f)),t+=16,a>=0&&(Ce(e,t,c),Ce(e,t+6,r.attrs),Ce(e,t+10,a),t+=14),e.set(n,t),t+=l;for(var y in f){var p=f[y],w=p.length;Ce(e,t,+y),Ce(e,t+2,w),e.set(p,t+4),t+=4+w}return c&&(e.set(o,t),t+=c),t},$a=function(e,t){return e>65535||t>4294967295?98:22},Ha=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Ce(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,tt(e,t+24,n),tt(e,t+32,n),tt(e,t+40,i),tt(e,t+48,s),Ce(e,t+56,117853008),tt(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Ce(e,t,101010256),Ce(e,t+8,n),Ce(e,t+10,n),Ce(e,t+12,i),Ce(e,t+16,s)};function ii(e,t){t||(t={});var r=Object.create(null),n=[];ri(e,"",r,t);var i=0,s=0;for(var a in r){var o=r[a],l=o[0],c=o[1],f=c.level==0?0:8,u=ir(a),d=u.length,h=c.comment,g=h&&ir(h),k=g?g.length:0,y=ni(c.extra);d>65535&&Ae(11),k>65535&&Ae(15);var p=f?Fa(l,c):l,w=p.length,x=Da();x.p(l),n.push(Yr(c,{size:l.length,crc:x.d(),c:p,f:u,m:g,u:d!=a.length||g&&h.length!=k,o:i,compression:f}));var S=30+d+y+jr(l.length,w,-1)+w;s+=S+46+d+y+jr(l.length,w,i)+k,i+=S}for(var m=new xe(s+$a(n.length,i)),L=i,v=s-i,E=0;E<n.length;++E){var u=n[E];m.set(u.c,Xn(m,u.o,u,u.f,u.u,u.c.length,-1)),i=Xn(m,i,u,u.f,u.u,u.c.length,u.o,u.m)}return Ha(m,i,0,n.length,v,L),m}var qr=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var si=(function(){function e(){var t=this;this.i=new Ra(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var ai=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:qr},this.c=0,this.p=Rt}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Ae(5),this.p||Ae(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var a=0,o=0,l=void 0,c=void 0;this.p.length?t.length?(c=new xe(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var f=c.length,u=this.c,d=u&&this.d,h=function(){var p=ft(c,o);if(p==67324752){a=1,l=o,g.d=null,g.c=0;var w=xt(c,o+6),x=xt(c,o+8),S=w&2048,m=w&8,L=xt(c,o+26),v=xt(c,o+28);if(f>o+30+L+v){var E=[];g.k[1]=g.k[0],g.k[0]=E,a=2;var T=za(ft(c,o+10)),A=ft(c,o+18),D=ft(c,o+22),C=Ga(c.subarray(o+30,o+=30+L),S,g.filenameDecoder),I=ja(c,o,v,A,D,0),R=I[0],P=I[1],B=I[3];m&&(R=-1-B),o+=v,g.c=R;var O,M={name:C,compression:x,mtime:T,start:function(){if(M.ondata||Ae(5),!R)M.ondata(null,Rt,!0);else{var G=n.o[x];G||M.ondata(Ae(14,"unknown compression type "+x,1),null,null),O=R<0?new G(C):new G(C,R,P),O.ondata=function($,b,F){M.ondata($,b,F)};for(var X=0,j=E;X<j.length;X++){var H=j[X];O.push(H,!1)}n.k[0]==E&&n.c?n.d=O:O.push(Rt,!0)}},terminate:function(){O&&O.terminate&&O.terminate()}};R>=0&&(M.size=R,M.originalSize=P),g.onfile(M)}return"break"}else if(u){if(p==134695760)return l=o+=12+(u==-2&&8),a=3,g.c=0,"break";if(p==33639248)return l=o,a=3,g.c=0,"break"}},g=this;o<f-4;++o){var k=h();if(k==="break")break}if(this.p=Rt,u<0){var y=a?c.subarray(0,l-12-(u==-2&&8)-(ft(c,l-16)==134695760&&4)):c.subarray(0,o);d?d.push(y,!!a):this.k[+(a==2)].push(y)}if(t=c.subarray(o),a<2){this.p=t;break}}r&&(this.c&&Ae(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var pr=Ar(ts(),1),gs=Ar(ls(),1),ms=Ar(fs(),1);function cr(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function fr(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let a=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(a))return null;n[s]=a>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),a=parseInt(s.slice(0,2),16),o=parseInt(s.slice(2,4),16),l=parseInt(s.slice(4,6),16);!Number.isNaN(a)&&!Number.isNaN(o)&&!Number.isNaN(l)&&(i=[a,o,l])}return{words:n,rgb:i}}function hn(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return cr(r[0]^n[0])+cr(r[1]^n[1])+cr(r[2]^n[2])+cr(r[3]^n[3])}function pn(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,a=new Uint8Array(t*r*3);for(let o=0;o<r;o++){let l=Math.floor(o*i/r),c=Math.max(l+1,Math.floor((o+1)*i/r)),f=Math.max(1,Math.floor((c-l)/8));for(let u=0;u<t;u++){let d=Math.floor(u*n/t),h=Math.max(d+1,Math.floor((u+1)*n/t)),g=Math.max(1,Math.floor((h-d)/8)),k=0,y=0,p=0,w=0;for(let m=l;m<c;m+=f){let L=m*n;for(let v=d;v<h;v+=g){let E=L+v<<2,T=s[E+3];if(T===255)k+=s[E],y+=s[E+1],p+=s[E+2];else if(T===0)k+=255,y+=255,p+=255;else{let A=T/255,D=255*(1-A);k+=s[E]*A+D,y+=s[E+1]*A+D,p+=s[E+2]*A+D}w++}}let x=(o*t+u)*3,S=w>0?1/w:1;a[x]=Math.round(k*S),a[x+1]=Math.round(y*S),a[x+2]=Math.round(p*S)}}return a}function gn(e){return pn(e,16,16)}function ds(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function dn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function dr(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),a=new Uint16Array(16);for(let o=-r;o<=r;o++)for(let l=-r;l<=r;l++){i.fill(0),s.fill(0),a.fill(0);let c=0,f=0,u=0,d=0,h=0,g=0,k=0,y=0,p=0,w=0,x=Math.max(0,-o),S=Math.min(16,16-o),m=Math.max(0,-l),L=Math.min(16,16-l);for(let R=x;R<S;R++){let P=R+o,B=R>>2;for(let O=m;O<L;O++){let M=O+l,G=(R*16+O)*3,X=(P*16+M)*3,j=e[G],H=e[G+1],$=e[G+2],b=t[X],F=t[X+1],K=t[X+2];u+=j,d+=H,h+=$,g+=b,k+=F,y+=K;let ee=Math.abs(j-b),Y=Math.abs(H-F),Z=Math.abs($-K),V=(ee+Y+Z)/3,z=j-H,N=b-F,te=$-(j+H>>1),q=K-(b+F>>1),Q=(Math.abs(z-N)+Math.abs(te-q))*.5;c+=V,f+=Q,ee+Y+Z>96&&p++;let Se=B<<2|O>>2;i[Se]+=V,s[Se]+=Q,a[Se]++,w++}}let v=c/w,E=f/w,T=Math.max(Math.abs(u-g),Math.abs(d-k),Math.abs(h-y))/w,A=p/w,D=0,C=0;for(let R=0;R<16;R++){if(a[R]<6)continue;let P=i[R]/a[R],B=s[R]/a[R];P>D&&(D=P),B>C&&(C=B)}let I=v+D*.45+E*.5+(l===0&&o===0?0:.25);(!n||I<n.score)&&(n={score:I,dx:l,dy:o,globalRgbMad:v,chromaMad:E,maxChannelMeanDiff:T,peakBlockMad:D,peakBlockChroma:C,outlierRatio:A})}return n}var hr={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function us(e,t,r=hr){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let f=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(f>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:f}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let f=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(f>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:f}}let n=e._parsedDHash||fr(e.dhash),i=t._parsedDHash||fr(t.dhash),s=hn(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let a=e._grids||(e.grids||[]).map(dn).filter(Boolean),o=t._grids||(t.grids||[]).map(dn).filter(Boolean);if(a.length===0||o.length===0){if(n?.rgb&&i?.rgb){let f=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(f>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:f}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&a.length!==o.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let l=Math.min(a.length,o.length),c=null;for(let f=0;f<l;f++){let u=dr(a[f],o[f]);if((!c||u.score>c.score)&&(c=u),u.chromaMad>r.maxChromaMad||u.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:f,dhashDist:s,metrics:u};if(u.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:f,dhashDist:s,metrics:u};if(u.peakBlockMad>r.maxPeakBlockMad||u.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:f,dhashDist:s,metrics:u};if(u.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:f,dhashDist:s,metrics:u}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:c}}var ur=class{constructor(t=[],r=hr){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:fr(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:dn(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),a=this.thresholds.maxDHashDist,o=!!s.animated,l=s.aspect||0;for(let c=0;c<this.entries.length;c++){let f=this.entries[c];if(!!f.animated!==o||l>0&&f.aspect>0&&Math.abs(l-f.aspect)/Math.max(l,f.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&f._parsedDHash&&hn(s._parsedDHash,f._parsedDHash)>a)continue;let u=us(s,f,this.thresholds);if((u.duplicate||u.reason==="gif_keyframe_count_mismatch")&&o&&n&&(!s.fullKeyframes||!f.fullKeyframes)){if(!s.fullKeyframes&&i){let d=n(i());d&&(Object.assign(s,d),delete s._grids),this._prepare(s)}if(!f.fullKeyframes&&f._getBuffer){let d=n(f._getBuffer());d&&(Object.assign(f,d),delete f._grids),this._prepare(f)}u=us(s,f,this.thresholds)}if(u.duplicate)return u}return{duplicate:!1,reason:"unique"}}};var mr=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,rl={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function nl(e){let t=0,r=0,n=!1;if(e.length<30)return{width:t,height:r,animated:n};let i=e.toString("ascii",12,16);if(i==="VP8X"&&e.length>=30)n=!!(e[20]&2),t=1+(e[24]|e[25]<<8|e[26]<<16),r=1+(e[27]|e[28]<<8|e[29]<<16);else if(i==="VP8 "&&e.length>=30)t=e.readUInt16LE(26)&16383,r=e.readUInt16LE(28)&16383;else if(i==="VP8L"&&e.length>=25){let s=e.readUInt32LE(21);t=(s&16383)+1,r=(s>>14&16383)+1}return{width:t,height:r,animated:n}}function il(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let a=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let o=0;o<8;o++){let l=a+Math.min(t-1,Math.floor((o+.5)*t/8))<<2;n[i++]=e[l],n[i++]=e[l+1],n[i++]=e[l+2]}}return n}function mn(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function hs(e,t,r,n,i,s,a,o,l,c,f){let u=e.frameInfo(t);u.disposal===3&&a.set(i);let{x:d,y:h,width:g,height:k}=u,y=Math.min(r,d+g),p=Math.min(n,h+k);if(g===r&&k===n)l.fill(0);else for(let w=h;w<p;w++)l.fill(0,w*r+d,w*r+y);e.decodeAndBlitFrameRGBA(t,o);for(let w=h;w<p;w++){let x=w*r;for(let S=d;S<y;S++){let m=x+S;o[(m<<2)+3]>0&&(s[m]=l[m])}}if(f(u),u.disposal===2){let w=u.transparent_index===null||u.transparent_index<0?c:0;for(let x=h;x<p;x++)s.fill(w,x*r+d,x*r+y)}else u.disposal===3&&i.set(a)}function sl(e){if(!mr||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}function al(e,t=3,{densePeaks:r=!1}={}){let n=new ms.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),{width:i,height:s}=n;if(i<=0||s<=0||i*s>16e6)throw new Error("GIF dimensions exceed safety limit");let a=sl(e),o=n.numFrames(),l=0;for(let v=0;v<o;v++){let E=n.frameInfo(v)?.delay||0;l+=(E>0?E:6)*10}let c=i*s>5e5?6:12,f;if(t<=1||o<=1)f=[0];else if(o<=(r?i*s>5e5?6:16:t))f=Array.from({length:o},(v,E)=>E);else{let v=r?Math.min(o,c):Math.min(o,t>=3?6:t),E=new Set([0]);for(let T=1;T<v;T++)E.add(r?Math.min(o-1,Math.round(T*(o-1)/v)):Math.floor(T*o/v));f=Array.from(E).sort((T,A)=>T-A)}let u=r&&o>1?o-1:Math.max(...f),d=new Uint8Array(i*s*4),h=new Uint32Array(d.buffer),g=new Uint8Array(i*s*4),k=new Uint8Array(i*s*4),y=new Uint32Array(k.buffer),p=new Set(f),w=[],x=r&&o>1,S=x?new Array(o):null,m=x?new Float64Array(o):null,L=x?new Float64Array(o):null;for(let v=0;v<=u;v++)hs(n,v,i,s,d,h,g,k,y,a,E=>{if(x){let T=il(d,i,s);S[v]=T;let A=E.delay||0;m[v]=(A>0?A:6)*10,L[v]=v>0?mn(T,S[v-1]):0}p.has(v)&&w.push({width:i,height:s,frameIdx:v,stepMad:x?L[v]:0,dwellRatio:1,data:new Uint8Array(d)})});if(x&&S.length>1){let v=Math.max(1,Math.floor(o/48)),E=[];for(let C=0;C<o;C+=v)E.push(C);let T=l/o||60,A=new Float64Array(o),D=new Array(o);for(let C=0;C<o;C++){let I=0,R=S[C];for(let M=0;M<E.length;M++){let G=E[M];mn(R,S[G])<5&&(I+=m[G]*v)}let P=Math.max(1,I/T);A[C]=P;let B=C>0?mn(R,S[0]):0,O=1/(1+Math.max(0,L[C]-2.2)*.14);D[C]={idx:C,diff0:B,stepMad:L[C],dwellRatio:P,score:B*O*Math.min(2.6,Math.sqrt(P))}}for(let C of w)typeof C.frameIdx=="number"&&C.frameIdx>=0&&C.frameIdx<o&&(C.dwellRatio=A[C.frameIdx]);if(o>16){let C=Math.max(2,Math.floor(o/10)),I=[],R=D.slice(1).filter(P=>P&&P.diff0>=3.5).sort((P,B)=>B.score-P.score);for(let P of R){if(I.length>=4)break;p.has(P.idx)||I.some(B=>Math.abs(B.idx-P.idx)<C)||I.push(P)}if(I.length>0){let P=new Map(I.map(O=>[O.idx,O])),B=Math.max(...P.keys());h.fill(0),g.fill(0);for(let O=0;O<=B;O++)hs(n,O,i,s,d,h,g,k,y,a,()=>{let M=P.get(O);M&&w.push({width:i,height:s,frameIdx:O,stepMad:M.stepMad||0,dwellRatio:M.dwellRatio||1,data:new Uint8Array(d)})});w.sort((O,M)=>(O.frameIdx??0)-(M.frameIdx??0))}}}return{width:i,height:s,animated:o>1,frameCount:o,durationMs:l,samples:w}}function ys(e,{maxGifSamples:t=3,densePeaks:r=!1}={}){let n=Je(e);if(!n)throw new Error("Unsupported image format");if(n==="png"){let i=pr.PNG.sync.read(e);return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="jpg"){let i=gs.default.decode(e,{useTArray:!0,formatAsRGBA:!0});return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="gif")return{ext:n,...al(e,t,{densePeaks:r})};if(n==="webp")return{ext:n,...nl(e),samples:[]};throw new Error(`Unknown image format: ${n}`)}function ol(e){let t=pn(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let u=0;u<81;u++){let d=t[u*3],h=t[u*3+1],g=t[u*3+2];n+=d,i+=h,s+=g,r[u]=.299*d+.587*h+.114*g}let a=0,o=0,l=0,c=0;for(let u=0;u<8;u++)for(let d=0;d<8;d++){let h=u*8+d,g=r[u*9+d]>r[u*9+d+1]?1:0,k=r[u*9+d]>r[(u+1)*9+d]?1:0;h<32?(a=(a<<1|g)>>>0,l=(l<<1|k)>>>0):(o=(o<<1|g)>>>0,c=(c<<1|k)>>>0)}let f=[n/81,i/81,s/81].map(u=>Math.max(0,Math.min(255,Math.round(u))).toString(16).padStart(2,"0")).join("");return a.toString(16).padStart(8,"0")+o.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+":"+f}function yr(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=Je(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=ys(e,{maxGifSamples:i}),a=s.samples.length>0?ol(s.samples[0]):null,o=null;if(t&&s.samples.length>0){let l=[];for(let c of s.samples){let f=gn(c);f&&l.push(ds(f))}o={dhash:a,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:l}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:a,fingerprint:o}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Re(e,t,r,n,i,s,a,o,l,c=255){let f=Math.max(0,r),u=Math.max(0,n),d=Math.min(e.width,r+i),h=Math.min(e.height,n+s);if(!(f>=d||u>=h)){if(mr&&t){let g=(c<<24|l<<16|o<<8|a)>>>0;for(let k=u;k<h;k++){let y=k*e.width;t.fill(g,y+f,y+d)}return}for(let g=u;g<h;g++)for(let k=f;k<d;k++){let y=g*e.width+k<<2;e.data[y]=a,e.data[y+1]=o,e.data[y+2]=l,e.data[y+3]=c}}}function xs(e,t,r,n,i,s,a,o,l,c){Re(e,t,r,n,i,a,o,l,c),Re(e,t,r,n+s-a,i,a,o,l,c),Re(e,t,r,n,a,s,o,l,c),Re(e,t,r+i-a,n,a,s,o,l,c)}function gr(e,t,r,n,i,s,a,o,l){let c=n;for(let f of r){let u=rl[f];if(!u){c+=4*s;continue}for(let d=0;d<u.length;d++){let h=u[d];for(let g=0;g<h.length;g++)h[g]==="1"&&Re(e,t,c+g*s,i+d*s,s,s,a,o,l)}c+=6*s}}function vs(e,t,r,n,i,s){if(!t||!t.width||!t.height)return;let a=t.width,o=t.height,l=t.data,c=e.data,f=e.width,u=Math.min(i/a,s/o),d=Math.max(1,Math.round(a*u)),h=Math.max(1,Math.round(o*u)),g=r+Math.floor((i-d)/2),k=n+Math.floor((s-h)/2),y=new Int32Array(d),p=new Int32Array(d),w=new Float32Array(d),x=a-1,S=o-1;for(let L=0;L<d;L++){let v=(L+.5)*a/d-.5,E=v<0?0:v>x?x:v|0,T=E<x?E+1:x;y[L]=E<<2,p[L]=T<<2,w[L]=v<0||v>x?0:v-E}let m=a<<2;for(let L=0;L<h;L++){let v=(L+.5)*o/h-.5,E=v<0?0:v>S?S:v|0,T=E<S?E+1:S,A=v<0||v>S?0:v-E,D=1-A,C=E*m,I=T*m,R=(k+L)*f+g<<2;for(let P=0;P<d;P++,R+=4){let B=w[P],O=1-B,M=O*D,G=B*D,X=O*A,j=B*A,H=y[P],$=p[P],b=C+H,F=C+$,K=I+H,ee=I+$,Y=l[b+3],Z=l[F+3],V=l[K+3],z=l[ee+3];if(Y===255&&Z===255&&V===255&&z===255){let N=l[b]*M+l[F]*G+l[K]*X+l[ee]*j,te=l[b+1]*M+l[F+1]*G+l[K+1]*X+l[ee+1]*j,q=l[b+2]*M+l[F+2]*G+l[K+2]*X+l[ee+2]*j;c[R]=N+.5|0,c[R+1]=te+.5|0,c[R+2]=q+.5|0,c[R+3]=255}else{let N=M*Y,te=G*Z,q=X*V,Q=j*z,Se=N+te+q+Q;if(Se>0){let Be=1-Se/255,_=(l[b]*N+l[F]*te+l[K]*q+l[ee]*Q)/255,J=(l[b+1]*N+l[F+1]*te+l[K+1]*q+l[ee+1]*Q)/255,ne=(l[b+2]*N+l[F+2]*te+l[K+2]*q+l[ee+2]*Q)/255;c[R]=_+c[R]*Be+.5|0,c[R+1]=J+c[R+1]*Be+.5|0,c[R+2]=ne+c[R+2]*Be+.5|0}c[R+3]=255}}}}function ws(e,t,r,n,i,s,a=10){let o=Math.max(0,r),l=Math.max(0,n),c=Math.min(e.width,r+i),f=Math.min(e.height,n+s);if(mr&&t){for(let h=l;h<f;h++){let g=Math.floor((h-n)/a),k=h*e.width;for(let y=o;y<c;){let p=Math.floor((y-r)/a),w=Math.min(c,r+(p+1)*a);t.fill((g+p&1)===0?4294110956:4293058268,k+y,k+w),y=w}}return}for(let u=l;u<f;u++){let d=Math.floor((u-n)/a);for(let h=o;h<c;h++){let g=(d+Math.floor((h-r)/a)&1)===0?236:220,k=u*e.width+h<<2;e.data[k]=g,e.data[k+1]=g+2,e.data[k+2]=g+6,e.data[k+3]=255}}}function ll(e,t=4){if(!e||e.length<=1)return{frames:e||[],hasMotion:!1};let r=e.map(c=>gn(c)),n=e.map(c=>{let f=Number(c.stepMad||0),u=Math.max(1,Number(c.dwellRatio||1));return 1/(1+Math.max(0,f-2.2)*.14)*Math.min(2.6,Math.sqrt(u))}),i=0,s=1,a=-1;for(let c=1;c<e.length;c++){let f=dr(r[0],r[c],{shiftRange:0}),u=f.globalRgbMad+f.peakBlockMad*.5;u>i&&(i=u);let d=u*n[c];d>a&&(a=d,s=c)}if(i<4.5)return{frames:[e[0]],hasMotion:!1};let o=[0,s],l=Math.min(t,e.length);for(;o.length<l;){let c=-1,f=-1,u=0;for(let d=1;d<e.length;d++){if(o.includes(d))continue;let h=1/0;for(let k of o){let y=dr(r[k],r[d],{shiftRange:0}),p=y.globalRgbMad+y.peakBlockMad*.4;p<h&&(h=p)}let g=h*n[d];g>f&&(f=g,u=h,c=d)}if(c===-1||u<3.6)break;o.push(c)}return o.sort((c,f)=>c-f),{frames:o.map(c=>e[c]),hasMotion:!0}}function ps(e,t,r,n,i,s,a,o,l){ws(e,t,i,s,a,o,l.tile),xs(e,t,i,s,a,o,1,148,163,184),vs(e,r,i+l.padX,s+l.padTop,a-l.padX*2,o-l.padTop-l.padX),Re(e,t,i+2,s+2,l.pillW,l.pillH,15,23,42,255),gr(e,t,`F${n+1}`,i+l.pillTextX,s+l.pillTextY,1,248,250,252),l.drawArrow&&gr(e,t,">",i+a+2,s+Math.floor((o-l.arrowOff)/2),2,244,63,94)}function bs(e,{cellSize:t=280,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let y of e)try{let p=ys(y.buffer,{maxGifSamples:4,densePeaks:!0});if(p.samples.length>0){let x=(p.height>0?p.width/p.height:1)>=.72?4:3,S=p.animated?ll(p.samples,x):{frames:[p.samples[0]],hasMotion:!1};p.samples=S.frames,i.push({...y,decoded:p,displayFrames:S.frames,hasMotion:S.hasMotion})}else Je(y.buffer)==="webp"&&s.push(y)}catch{Je(y.buffer)==="webp"&&s.push(y)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let a=Math.min(r,i.length),o=Math.ceil(i.length/a),l=38,c=Math.max(240,t),f=Math.round(c*.86)+l,u=n+a*(c+n),d=n+o*(f+n),h=new pr.PNG({width:u,height:d}),g=mr&&h.data.byteOffset%4===0?new Uint32Array(h.data.buffer,h.data.byteOffset,h.data.byteLength>>2):null;return Re(h,g,0,0,u,d,241,245,249,255),i.forEach((y,p)=>{let w=p+1;y.cellNumber=w;let x=n+p%a*(c+n),S=n+Math.floor(p/a)*(f+n);Re(h,g,x,S,c,f,255,255,255,255),xs(h,g,x,S,c,f,2,203,213,225),Re(h,g,x+2,S+2,c-4,l-2,248,250,252,255),Re(h,g,x+2,S+l,c-4,1,226,232,240,255);let m=`#${w}`;Re(h,g,x+8,S+6,m.length*18+14,26,37,99,235,255),gr(h,g,m,x+15,S+9,3,255,255,255);let L=y.displayFrames||y.decoded.samples,v=!!(y.hasMotion&&L.length>1),E=x+10,T=S+l+8,A=c-20,D=f-l-16;if(v){let C=L.length>=4?"GIF 1>2>3>4":L.length===3?"GIF 1>2>3":"GIF 1>2",I=C.length*12+12;Re(h,g,x+c-I-8,S+7,I,24,219,39,119,255),gr(h,g,C,x+c-I-2,S+12,2,255,255,255),Re(h,g,E,T,A,D,30,41,59,255);for(let M=E+8;M<E+A-10;M+=18)Re(h,g,M,T+4,8,6,226,232,240,255),Re(h,g,M,T+D-10,8,6,226,232,240,255);let R=E+6,P=T+14,B=A-12,O=D-28;if(L.length===4){let M=Math.floor((B-12)/2),G=Math.floor((O-6)/2);L.forEach((X,j)=>{let H=j%2;ps(h,g,X,j,R+H*(M+12),P+Math.floor(j/2)*(G+6),M,G,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,arrowOff:12,drawArrow:H===0})})}else{let M=Math.floor((B-14*(L.length-1))/L.length);L.forEach((G,X)=>{ps(h,g,G,X,R+X*(M+14),P,M,O,{tile:8,padX:2,padTop:18,pillW:26,pillH:15,pillTextX:5,pillTextY:6,arrowOff:14,drawArrow:X<L.length-1})})}}else ws(h,g,E,T,A,D,10),vs(h,L[0],E+4,T+4,A-8,D-8)}),{pngBuffer:pr.PNG.sync.write(h,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}var fl="agy-stickers/1",ks=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function Ss(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function Es(e,{includePerceptual:t=!0,thresholds:r=hr}={}){let n=e.listAll(),i=t?e.readFingerprints():{},s=!1,a=new ur([],r);for(let o of n){if(!t){a.add(null,o.hash);continue}let l=i[o.hash];if(!l&&o.hash&&o.ext&&o.ext!=="webp")try{let c=yr(e.readMediaBytes(o),{includeFingerprint:!0,fullGifKeyframes:!1});c.fingerprint&&(l=c.fingerprint,i[o.hash]=l,s=!0)}catch{}!l&&o.dhash&&(l={dhash:o.dhash,aspect:o.height>0?Math.round(o.width/o.height*1e3):0,animated:!!o.animated,frameCount:1,fullKeyframes:!o.animated,grids:[]}),a.add(l,o.hash,o.animated?()=>e.readMediaBytes(o):null)}if(s)try{e.writeFingerprints(i)}catch{}return a}function _s(e,t,{dedupePerceptual:r=!0,...n}={}){let i=Je(t);if(!i||t.length>ct)return{status:"unsupported"};let s=nr(t);if(e.hasExactHash(s))return{status:"exact_dup"};let a=yr(t,{includeFingerprint:!0,fullGifKeyframes:!1});return i!=="webp"&&(!a.width||!a.height)?{status:"unsupported"}:r&&a.fingerprint&&e.findDuplicate(a.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:l=>yr(l,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(a.fingerprint,s,a.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:a}})}function As(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function Cs(e,{outPath:t}={}){let r=e.listAll();if(r.length===0)throw new Error("Library is empty; add at least one sticker first");if(r.length>Dt)throw new Error(`A pack can contain at most ${Dt} stickers`);let n={},i=[],s=0;r.forEach((c,f)=>{let u=e.readMediaBytes(c);if(s+=u.length,s>yt-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(yt/1024/1024)} MiB)`);let d=`media/${f}.${c.ext}`;n[d]=new Uint8Array(u.buffer,u.byteOffset,u.byteLength),i.push({name:c.name,category:c.category,keywords:c.keywords,annotated:!!c.annotated,pendingTag:!!c.pendingTag,file:d})}),n["manifest.json"]=ir(JSON.stringify({format:fl,exportedAt:new Date().toISOString(),count:i.length,stickers:i},null,2));let a=Buffer.from(ii(n,{level:6})),o=cl.createHash("sha256").update(a).digest("hex").slice(0,12),l=t?Ve.resolve(t):Ve.join(e.exportsDir,`agy-stickers-${o}.zip`);return qe(l,a),{path:l,count:i.length,bytes:a.length}}function ul(e,{maxEntries:t=Dt+5,maxTotalBytes:r=yt*2,maxEntryBytes:n=ct}={}){let i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s={},a=0,o=0,l=0,c=new ai(u=>{let d=String(u.name||"");if(d.endsWith("/"))return;if(Ss(d),++a>t)throw new Error(`Too many entries in pack (limit ${Dt})`);let h=d==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof u.originalSize=="number"&&u.originalSize>=0){if(u.originalSize>h)throw new Error(`${d} exceeds per-image size limit`);if(o+=u.originalSize,o>r)throw new Error("Uncompressed pack size exceeds safety limit")}let g=[],k=0;u.ondata=(y,p,w)=>{if(y)throw y;if(p&&p.byteLength>0){if(k+=p.byteLength,l+=p.byteLength,k>h)throw new Error(`${d} exceeds per-image size limit`);if(l>r)throw new Error("Uncompressed pack size exceeds safety limit");g.push(p)}w&&(s[d]=g.length===1?g[0]:new Uint8Array(Buffer.concat(g)))},u.start()});c.register(si),c.register(qr);let f=65536;for(let u=0;u<i.length;u+=f){let d=Math.min(i.length,u+f);c.push(i.subarray(u,d),d>=i.length)}return s}function Ts(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>yt)throw new Error(`Pack archive is too large (limit ${Math.round(yt/1024/1024)} MiB)`);let n=ul(t),i=u=>String(u||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=n["manifest.json"]?(JSON.parse(sr(n["manifest.json"]))?.stickers||[]).map(u=>({rel:Ss(u.file),name:i(u.name),category:i(u.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(u.keywords),annotated:!!u.annotated,pendingTag:u.pendingTag!==void 0?!!u.pendingTag:!i(u.keywords)})):Object.keys(n).filter(u=>ks.has(Ve.extname(u).toLowerCase())).map(u=>({rel:u,name:`untagged_${Ve.parse(u).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0})),a=Es(e,{includePerceptual:r}),o=[],l={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},c=[];for(let u of s)try{let d=n[u.rel];if(!d)throw new Error(`Missing image file ${u.rel}`);let h=Buffer.from(d.buffer,d.byteOffset,d.byteLength);if(h.length>ct)throw new Error(`${u.rel} exceeds per-image size limit`);let g=_s(a,h,{dedupePerceptual:r,name:u.name||Ve.parse(u.rel).name,category:u.category,keywords:u.keywords,annotated:u.annotated,pendingTag:u.pendingTag});As(g,l,o,!0)}catch(d){c.push(d.message)}let f=e.addStickersBatch(o);return l.skippedDuplicate+=f.duplicates.length,c.push(...f.errors),{added:f.added.length,skippedDuplicate:l.skippedDuplicate,skippedExact:l.skippedExact,skippedPerceptual:l.skippedPerceptual,pendingTag:l.pendingTag,total:s.length,errors:c}}function Is(e,t=!0,r=[]){for(let n of Gt.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Ve.join(e,n.name);if(n.isDirectory())t&&Is(i,!0,r);else if(n.isFile()){let s=Ve.extname(n.name).toLowerCase();(ks.has(s)||s==="")&&r.push(i)}}return r}function Ls(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Ve.resolve(t);if(!Gt.existsSync(s)||!Gt.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let a=Is(s,r),o=Es(e,{includePerceptual:n}),l=0,c={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},f=[],u=[];for(let h of a){if(f.length>=i)break;l++;try{let g=Gt.statSync(h);if(g.size===0||g.size>ct){c.skippedUnsupported++;continue}let k=Gt.readFileSync(h),y=Ve.parse(h).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),p=_s(o,k,{dedupePerceptual:n,name:y?y.slice(0,20):`untagged_${f.length+1}`});As(p,c,f)}catch(g){u.push(`${Ve.basename(h)}: ${g.message}`)}}let d=e.addStickersBatch(f);return c.skippedDuplicate+=d.duplicates.length,u.push(...d.errors),{folder:s,scanned:l,added:d.added.length,skippedDuplicate:c.skippedDuplicate,skippedExact:c.skippedExact,skippedPerceptual:c.skippedPerceptual,skippedUnsupported:c.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:u.slice(0,20)}}var dl="https://generativelanguage.googleapis.com/v1beta",hl="https://api.openai.com/v1",pl=/gemini-(?:[3-9]|\d{2,})|thinking/i,gl=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,Ms=new Set;function ml(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&Cr(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function Os(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function st(e,t){let r=String(e||"");for(let n of Os(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function yn(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function yl(e,t){let r=String(e||"");return r?Os(t,4).some(n=>r.includes(n)):!1}function xr(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function Ps(e,t,r){let n=new Set([yn(t)]);if(r.trim()){let i=yn(r);i&&n.add(i)}return n.has(e)}function Ds({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:a,batchSize:o=16,allowEmptyModel:l=!1}={}){let c=String(t||(r?"env":"auto")).trim().toLowerCase();if(!["auto","manual","env","none"].includes(c))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let f=null;if((c==="env"||c==="auto"&&r)&&(f=Hn(r),!f))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let u=String(e||f?.provider||"openai").trim().toLowerCase();if(u!=="gemini"&&u!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let d=u==="gemini",h=f?.defaultBaseUrl||(d?dl:hl),g=f?process.env[f.baseUrlEnv]||"":(d?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",k=f?process.env[f.modelEnv]||"":(d?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",y=ml(i||g||h),p=new URL(y),w=p.origin.toLowerCase(),x=Cr(p.hostname),S="";if(c==="none"){if(!x)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${p.host}.`)}else if(c==="manual"){if(S=String(n||"").trim(),!S&&!x)throw new Error(`Please paste a session API key for ${p.host}, or choose a detected environment variable.`)}else if(c==="env"||f){if(x)throw new Error(`Refusing to send environment variable ${f.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!Ps(w,f.defaultBaseUrl,g))throw new Error(`Refusing to send ${f.envName} to unrecognized host "${p.host}". Match the endpoint to ${new URL(f.defaultBaseUrl).host}, set ${f.baseUrlEnv}, or paste a manual session key.`);if(S=String(process.env[f.envName]||"").trim(),!S)throw new Error(`Environment variable ${f.envName} is empty or not set.`)}else{let L=(d?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",v=!x&&Ps(w,h,g);if(S=String(n||"").trim()||(v?String(L).trim():""),!S&&!x)throw new Error(`Missing API key for ${p.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${d?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let m=String(s||(c==="env"||!i&&c==="auto"?k:"")||"").trim();if(!m&&!l)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");return{provider:u,keySource:c,envKeyName:f?.envName||"",apiKey:S,baseUrl:y,model:m,lang:ze(a),batchSize:Math.max(1,Math.min(16,Number(o)||16))}}function xl(e,{lang:t="en",mode:r="sheet"}={}){let n=t==="zh",i=$n(t).join(n?"\u3001":", "),s=e.map((a,o)=>{let l=r==="sheet"?`#${a.cellNumber}`:`Image ${o+1}`,c=!!(a.decoded?.animated??a.animated),f=a.decoded?.frameCount||0,u=c?n?` [GIF${f?`\xB7${f}f`:""}\xB7F1\u2192F4\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${f?` ${f}f`:""}; F1->F4 one subject]`:"";return`${l} -> id="${a.id}"${u}`}).join(`
`);return n?[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2>3>4\u300D\u80F6\u7247\u683C\u5185 F1\u2192F4 \u662F\u540C\u4E00\u52A8\u56FE\u8FDE\u7EED\u5E27\uFF0C\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u8BFB\u51FA\u52A8\u4F5C\u4E0E\u60C5\u7EEA\u8F6C\u6298\u3002","2. \u4F18\u5148\u8BFB\u56FE\u5185\u5B57\uFF1B\u65E0\u5B57\u56FE\u7EC6\u5224\u5FAE\u8868\u60C5(\u6000\u7591vs\u59D4\u5C48\uFF0C\u618B\u7B11vs\u51B7\u7B11)\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${i}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD(\u5982 \u4E3A\u4EC0\u4E48 \u7EF7\u4E0D\u4F4F \u7A33\u4E86 \u7B11\u6B7B)\u3002",s,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4\uFF1A[{"id":"...","name":"...","category":"...","keywords":"..."}]'].join(`
`):[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2>3>4" filmstrips show F1->F4 of ONE animated subject\u2014never count multiples; read motion & punchline.',"2. Read caption text first; else read subtle eyes/mouth/gesture accurately.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${i}.`,"4. keywords: 6-10 space-separated lowercase words (subject + emotion/text + chat slang like why wtf lmao ok bruh).",s,'Return ONLY JSON array: [{"id":"...","name":"...","category":"...","keywords":"..."}]'].join(`
`)}function Bs(e){let t=String(e||"").trim(),r=t.match(/```(?:json)?\s*([\s\S]*?)```/i),n=r?r[1].trim():t,i=n.indexOf("["),s=n.lastIndexOf("]");if(i===-1||s===-1||s<=i)throw new Error("Model response did not contain a valid JSON array");let a;try{a=JSON.parse(n.slice(i,s+1))}catch{throw new Error("Model response contained malformed JSON")}if(!Array.isArray(a))throw new Error("Model response JSON root was not an array");return a}function vr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function Fs(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function vl(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${st(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${st(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function xn({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:a=fetch,signal:o}){let l;try{l=await a(e,{method:t,headers:r,redirect:"error",signal:o,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(c){throw o?.aborted||c?.name==="AbortError"?xr():new Error(`${i} request failed: ${st(c?.message||c,s)}`)}if(!l.ok){let c=typeof l.text=="function"?await l.text():"",f=new Error(`${i} HTTP ${l.status}: ${st(c,s)}`);throw f.status=l.status,f.rawBody=c,f}return vl(l,i,s)}async function wl({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:a}){let o=`${i}/models/${encodeURIComponent(t)}:generateContent`,l=[{text:r},...n.map(m=>({inline_data:{mime_type:m.mimeType,data:m.base64}}))],c={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},f=`${yn(i)}|${t.toLowerCase()}`,u=pl.test(t)&&!Ms.has(f),d={temperature:.2,responseMimeType:"application/json",...u?{thinkingConfig:{thinkingLevel:"LOW"}}:{}},h,g=1;try{h=await xn({url:o,headers:c,body:{contents:[{parts:l}],generationConfig:d},label:"Gemini API",apiKey:e,fetchImpl:s,signal:a})}catch(m){if(u&&m?.status===400&&gl.test(m.rawBody||m.message||"")&&!a?.aborted)delete d.thinkingConfig,g=2,h=await xn({url:o,headers:c,body:{contents:[{parts:l}],generationConfig:d},label:"Gemini API",apiKey:e,fetchImpl:s,signal:a}),Ms.add(f);else throw m}let y=(h?.candidates?.[0]?.content?.parts||[]).filter(m=>!m?.thought).map(m=>m?.text||"").join(""),p=h?.usageMetadata||{},w=Number(p.promptTokenCount||0),x=Number(p.candidatesTokenCount||0)+Number(p.thoughtsTokenCount||0),S;try{S=Bs(y)}catch(m){throw new Error(`Gemini API output parse failed: ${st(m?.message||m,e)}`)}return{items:S,usage:{inputTokens:w,outputTokens:x,totalTokens:Number(p.totalTokenCount||w+x),apiCalls:g}}}async function bl({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:a}){let o=`${i}/chat/completions`,l={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},c=[{type:"text",text:r},...n.map(p=>({type:"image_url",image_url:{url:`data:${p.mimeType};base64,${p.base64}`}}))],f=await xn({url:o,headers:l,body:{model:t,temperature:.2,messages:[{role:"user",content:c}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:a}),u=f?.choices?.[0]?.message?.content,d=Array.isArray(u)?u.map(p=>typeof p=="string"?p:p?.text||"").join(""):String(u||""),h=f?.usage||{},g=Number(h.prompt_tokens||0),k=Number(h.completion_tokens||0),y;try{y=Bs(d)}catch(p){throw new Error(`OpenAI-compatible API output parse failed: ${st(p?.message||p,e)}`)}return{items:y,usage:{inputTokens:g,outputTokens:k,totalTokens:Number(h.total_tokens||g+k),apiCalls:1}}}function kl(e,t,r){let n=[],i=[],s=new Set;for(let a of Array.isArray(e)?e:[]){if(!a||typeof a!="object")continue;let o=String(a.id||"").trim();if(!o||!t.has(o)||s.has(o))continue;if([o,a.name,a.category,a.keywords].some(f=>yl(f,r))){i.push(`Sticker ${o}: rejected model output containing credential material`);continue}let l=String(a.name||"").trim(),c=String(a.keywords||"").trim();if(!l||!c){i.push(`Sticker ${o}: model omitted required name or keywords`);continue}s.add(o),n.push({id:o,name:l,category:String(a.category||"").trim(),keywords:c})}return{accepted:n,rejectedErrors:i}}async function Sl(e,t={}){let r=Ds(t),n=t.fetchImpl||fetch,i=t.signal,s=e.listAll().filter(w=>w.pendingTag);if(s.length===0)return{done:!0,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],usage:vr()};let a=s.slice(0,r.batchSize),o={},l=a.map(w=>(o[w.id]=w.updatedAt||"",{id:w.id,name:w.name,ext:w.ext,animated:!!w.animated,buffer:e.readMediaBytes(w)})),{pngBuffer:c,sheetItems:f,directItems:u}=bs(l,{cellSize:280,cols:4}),d=vr(),h=[],g=0,k=r.provider==="gemini"?wl:bl,y=async(w,x,S)=>{let m=xl(w,{lang:r.lang,mode:S}),L=await k({apiKey:r.apiKey,model:r.model,prompt:m,images:x,baseUrl:r.baseUrl,fetchImpl:n,signal:i});if(Fs(d,L.usage),i?.aborted){if(S==="direct")return h.push("Tagging cancelled before writing WebP batch"),!1;throw xr()}let{accepted:v,rejectedErrors:E}=kl(L.items,new Set(w.map(T=>T.id)),r.apiKey);if(h.push(...E),v.length>0){let T=e.applyBatchTags(v,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:o});g+=T.updated,h.push(...T.errors)}return!0};if(c&&f.length>0){if(i?.aborted)throw xr();await y(f,[{mimeType:"image/png",base64:c.toString("base64")}],"sheet")}for(let w=0;w<u.length;w+=8){if(i?.aborted){if(g>0){h.push("Tagging cancelled before remaining WebP items completed");break}throw xr()}let x=u.slice(w,w+8),S=x.map(m=>({mimeType:Pr(m.ext||"webp"),base64:m.buffer.toString("base64")}));try{if(!await y(x,S,"direct"))break}catch(m){if(g>0||d.apiCalls>0){h.push(st(m?.message||m,r.apiKey));break}throw m}}let p=e.stats().pendingTag;return{done:p===0,pendingBefore:s.length,processed:a.length,updated:g,remainingPending:p,errors:h,usage:d}}async function Rs(e,t={}){let r=Ds(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(f=>f.pendingTag).length;if(i===0)return{totalPending:0,updated:0,remainingPending:0,errors:[],usage:vr()};let s=Math.ceil(i/r.batchSize),a=0,o=0,l=[],c=vr();for(let f=0;f<s+2;f++){let u=e.listAll().filter(h=>h.pendingTag).length;if(u===0)break;a++;let d=Math.min(r.batchSize,u);n({batch:a,totalBatches:s,count:d});try{let h=await Sl(e,t);if(o+=h.updated,Fs(c,h.usage),l.push(...h.errors),h.updated===0){h.errors.length===0&&l.push(`Batch ${a}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<d)break}catch(h){l.push(`Batch ${a}: ${st(h?.message||h,r.apiKey)}`);break}}return{totalPending:i,updated:o,remainingPending:e.stats().pendingTag,errors:l,usage:c}}import Tl from"node:crypto";import De from"node:fs";import Il from"node:os";import Qe from"node:path";import{execFileSync as Ks,spawn as Ll}from"node:child_process";import El from"node:crypto";function Us(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let a=JSON.parse(e.subarray(16,16+i).toString("utf8")),o=e.subarray(s);return{tree:a,payload:o}}function Gs(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function dt(e,t){let{tree:r,payload:n}=Us(e),i=Gs(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),a=s+Number(i.size);if(s<0||a>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,a))}function*zs(e){for(let t of Object.values(e||{}))t&&t.files?yield*zs(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function Ns(e){return El.createHash("sha256").update(e).digest("hex")}function _l(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(Ns(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=Ns(t),r.blocks=n}function js(e,t){let{tree:r,payload:n}=Us(e),i=new Map;for(let[h,g]of Object.entries(t||{})){let k=Gs(r,h);if(!k)throw new Error(`Target entry not found in ASAR: ${h}`);let y=Number(k.offset),p=y+Number(k.size);n.subarray(y,p).equals(g)||i.set(k,{start:y,end:p,data:Buffer.from(g)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([h,g])=>({entry:h,...g})).sort((h,g)=>h.start-g.start),a=[],o=0;for(let h of s){if(h.start<o||h.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");a.push(n.subarray(o,h.start)),a.push(h.data),o=h.end}a.push(n.subarray(o));let l=Buffer.concat(a);for(let h of zs(r.files)){let g=Number(h.offset),k=g+Number(h.size),y=0;for(let p of s)if(g>=p.end)y+=p.data.length-(p.end-p.start);else if(g<p.end&&k>p.start&&h!==p.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(h.offset=String(g+y),i.has(h)){let p=i.get(h).data;h.size=p.length,_l(h,p)}}let c=Buffer.from(JSON.stringify(r),"utf8"),f=c.length+3&-4,u=Buffer.alloc(16);u.writeUInt32LE(4,0),u.writeUInt32LE(f+8,4),u.writeUInt32LE(f+4,8),u.writeUInt32LE(c.length,12);let d=Buffer.alloc(f-c.length);return Buffer.concat([u,c,d,l])}import Et from"node:fs";import vn from"node:os";import Me from"node:path";import{execFileSync as Al}from"node:child_process";var zt=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,jt=`
/* AGY_STICKERS_MAIN_END_V1 */
`,$t=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,Ht=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function wr(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Me.resolve(t);Et.existsSync(n)&&Et.statSync(n).isDirectory()?r.push(Me.join(n,"resources","app.asar"),Me.join(n,"Contents","Resources","app.asar"),Me.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Me.join(vn.homedir(),"AppData","Local");r.push(Me.join(n,"Programs","Antigravity","resources","app.asar"),Me.join(n,"Programs","antigravity","resources","app.asar"),Me.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Me.join(vn.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=Al("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Me.dirname(Et.realpathSync(n));r.push(Me.join(i,"resources","app.asar"),Me.join(Me.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Me.join(vn.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Me.basename(n).toLowerCase()==="app.asar"&&Et.existsSync(n)&&Et.statSync(n).isFile())return Et.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function br(e){let t=dt(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=dt(e,n),s=Me.posix.join(Me.posix.dirname(n),"preload.js"),a;try{a=dt(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let o=i.toString("utf8"),l=a.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(o))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!l.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let c=o.includes(zt.trim())&&o.includes(jt.trim()),f=l.includes($t.trim())&&l.includes(Ht.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:c&&f,partial:c!==f}}function $s({dataDir:e}){let r=`;(() => {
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
})();`;return`${zt}${r}${jt}`}var Hs=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","bye","wave","goodbye"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","sad","cry","panic","cooked","help","sweat"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","smirk","teasing","troll","cheeky"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]}];function Ys(e,t,r,n=5){if(!Array.isArray(t)||t.length===0)return null;let i=String(e||"").replace(/\u200B/g,""),s=i.trim();if(!s)return null;let a=i.match(/:([^:\s\r\n]{1,18})$/);if(a){let y=a[1].toLowerCase(),p=[];for(let w=0;w<t.length;w++){let x=t[w],S=x._nameL??(x.name||"").toLowerCase(),m=x._kwL??(x.keywords||"").toLowerCase(),L=x._catL??(x.category||"").toLowerCase(),v=0;S===y?v+=160:S.startsWith(y)?v+=95:S.includes(y)&&(v+=65),m.includes(y)&&(v+=32),L.includes(y)&&(v+=20),v>0&&(v+=x._boost??(x.annotated?16:0)+(x.pinned?14:0)+Math.min(8,x.useCount||0),p.push({score:v,sticker:x}))}return p.sort((w,x)=>x.score-w.score),p.length===0?null:{mode:"colon",trigger:a[0],replaceLen:a[0].length,items:p.slice(0,n).map(w=>w.sticker)}}if(s.length<2||s.length>48||/[\r\n]/.test(s)||/```|https?:\/\/|[a-zA-Z]:\\|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(s)||/:[^:\r\n]{1,32}:\s*$/.test(s))return null;let o=s.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),l=(o[o.length-1]||s).slice(-10),c=l.toLowerCase(),f=new Set;c.length>=2&&f.add(c);let u=c.replace(/[?!？！]+/g,"");u.length>=2&&u.length<=6&&f.add(u);for(let y=0;y<=u.length-2;y++){let p=u.slice(y,y+2);/[\u4e00-\u9fa5]{2}/.test(p)&&f.add(p)}let d=!1;for(let y=0;y<r.length;y++){let p=r[y];if(p.match.test(l)||p.match.test(s.slice(-14))){d=!0;for(let w=0;w<p.expand.length;w++)f.add(p.expand[w].toLowerCase())}}let h=[],g=d?28:40,k=Array.from(f);for(let y=0;y<t.length;y++){let p=t[y],w=p._nameL??(p.name||"").toLowerCase(),x=p._kwL??(p.keywords||"").toLowerCase(),S=p._catL??(p.category||"").toLowerCase(),m=0;u.length>=2&&w.includes(u)&&(m+=65),u.length>=2&&x.includes(u)&&(m+=45);for(let L=0;L<k.length;L++){let v=k[L];v.length<2||(w.includes(v)&&(m+=26),x.includes(v)&&(m+=18),S.includes(v)&&(m+=10))}m>=g&&(m+=p._boost??(p.annotated?18:0)+(p.pinned?14:0)+Math.min(8,p.useCount||0),h.push({score:m,sticker:p}))}return h.sort((y,p)=>p.score-y.score),h.length===0?null:{mode:"phrase",trigger:l,replaceLen:s.length<=8?s.length:0,items:h.slice(0,n).map(y=>y.sticker)}}function Cl({mode:e="ipc",baseUrl:t="",token:r=""}={}){let n=Hs.map(o=>`{ match: ${o.match.toString()}, expand: ${JSON.stringify(o.expand)} }`).join(`,
      `),i=JSON.stringify(Object.fromEntries(tr.map(o=>[o.key,o.en])));return`;(() => {
  try {${e==="http"?`
    const HTTP_BASE = ${JSON.stringify(String(t||"").replace(/\/+$/,""))};
    const HTTP_TOKEN = ${JSON.stringify(String(r||""))};
    if (!HTTP_BASE || !HTTP_TOKEN || globalThis.__agyStickersOverlayReady) return;
    globalThis.__agyStickersOverlayReady = true;
    globalThis.__agyStickersOverlayMode = 'sidecar';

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
        const poll = async () => {
          if (document.hidden) return;
          try {
            const st = await apiFetch('/api/version');
            const sig = String((st && st.sig) || '');
            if (sig && lastSig && sig !== lastSig) cb();
            if (sig) lastSig = sig;
          } catch {}
        };
        poll();
        timer = setInterval(poll, 4000);
        return () => clearInterval(timer);
      },
    };`:`
    const { ipcRenderer } = require('electron');
    if (!ipcRenderer || globalThis.__agyStickersOverlayReady) return;
    globalThis.__agyStickersOverlayReady = true;
    globalThis.__agyStickersOverlayMode = 'ipc';

    const transport = {
      list: () => ipcRenderer.invoke('agy-stickers:list'),
      prefs: () => ipcRenderer.invoke('agy-stickers:prefs'),
      media: ({ hash, ext }) => ipcRenderer.invoke('agy-stickers:media', { hash, ext }),
      mediaBatch: ({ items }) => ipcRenderer.invoke('agy-stickers:media-batch', { items }),
      onChanged: (cb) => {
        ipcRenderer.on('agy-stickers:changed', cb);
        return () => {};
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
      ${n}
    ];
    const CAT_EN = Object.assign(Object.create(null), ${i});
    const matchInlineSuggestionsCore = ${Ys.toString()};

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
        libraryRev++;
        dbg('list synced', { count: list.length, rev: libraryRev, mode: globalThis.__agyStickersOverlayMode });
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
    const ownedBubbleShadows = new WeakSet();
    const SHADOW_ALLOWED_TAGS = new Set(['DIV', 'P', 'SPAN', 'SECTION', 'ARTICLE', 'BLOCKQUOTE', 'ASIDE', 'HEADER', 'FOOTER', 'MAIN', 'NAV']);
    const BUBBLE_SHADOW_CSS = [
      '.agy-stk-img { display: inline-block; object-fit: contain; vertical-align: middle; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.16)); transition: transform .15s ease; }',
      '.agy-stk-img:hover { transform: scale(1.04); }',
      '.agy-stk-solo { max-width: 112px; max-height: 112px; border-radius: 10px; margin: 2px 0; display: block; }',
      '.agy-stk-row { max-width: 88px; max-height: 88px; border-radius: 9px; margin: 2px 4px 2px 0; }',
      '.agy-stk-inline { max-width: 48px; max-height: 48px; border-radius: 6px; margin: 0 3px; }',
    ].join('\\n');

    function parseStickerSegments(text) {
      const segs = [];
      let tokenCount = 0;
      let hasOtherText = false;
      TOKEN_RE.lastIndex = 0;
      let match;
      let lastIdx = 0;
      while ((match = TOKEN_RE.exec(text)) !== null) {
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
        lastIdx = match.index + match[0].length;
      }
      if (lastIdx < text.length) {
        const tail = text.slice(lastIdx);
        segs.push({ type: 'text', value: tail });
        if (tail.trim().length > 0) hasOtherText = true;
      }
      return { segs, tokenCount, hasOtherText };
    }

    function ensureManualShadow(el) {
      if (!el || !SHADOW_ALLOWED_TAGS.has(el.tagName)) return null;
      if (el.shadowRoot) {
        return ownedBubbleShadows.has(el) ? el.shadowRoot : null;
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
      if (!ownedBubbleShadows.has(el) || !el.shadowRoot) return;
      const sr = el.shadowRoot;
      sr.innerHTML = '';
      const slot = document.createElement('slot');
      sr.appendChild(slot);
      if (typeof slot.assign === 'function' && el.childNodes.length > 0) {
        try { slot.assign(...Array.from(el.childNodes)); } catch {}
      }
    }

    function analyzeBubbleTier(bubble) {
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
        const parsed = parseStickerSegments(val);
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

    function projectHostWithManualSlots(hostEl, tier) {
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
          const parsed = parseStickerSegments(text);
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
        const slot = document.createElement('slot');
        frag.appendChild(slot);
        pendingSlots.push([slot, child]);
      }

      if (projectedCount === 0) {
        restoreNativeShadow(hostEl);
        return false;
      }

      sr.innerHTML = '';
      sr.appendChild(frag);
      for (const [slot, node] of pendingSlots) {
        if (typeof slot.assign === 'function') {
          try { slot.assign(node); } catch {}
        }
      }
      return true;
    }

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
        const rawText = bubble.textContent || '';
        const sig = libraryRev + '|' + rawText;
        if (processedBubbles.get(bubble) === sig) continue;

        const { totalTokens, tier } = analyzeBubbleTier(bubble);
        if (totalTokens === 0) {
          if (ownedBubbleShadows.has(bubble)) restoreNativeShadow(bubble);
          if (bubble.querySelectorAll) {
            for (const sub of bubble.querySelectorAll('*')) {
              if (ownedBubbleShadows.has(sub)) restoreNativeShadow(sub);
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
          if (parseStickerSegments(val).tokenCount > 0) hosts.add(parent);
        }

        for (const hostEl of hosts) {
          projectHostWithManualSlots(hostEl, tier);
        }
        // Restore any previously projected descendants in this bubble that no longer contain sticker cues
        if (ownedBubbleShadows.has(bubble) && !hosts.has(bubble)) restoreNativeShadow(bubble);
        if (bubble.querySelectorAll) {
          for (const sub of bubble.querySelectorAll('*')) {
            if (ownedBubbleShadows.has(sub) && !hosts.has(sub)) restoreNativeShadow(sub);
          }
        }
        processedBubbles.set(bubble, sig);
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
          if (mut.type === 'characterData') {
            const b = mut.target?.parentElement?.closest?.(BUBBLE_SEL);
            if (b) pendingRoots.add(b);
            continue;
          }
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
            const ed = document.querySelector(EDITOR_SEL);
            if (ed) updateDraftPreview(ed);
            else draftBarEl.classList.remove('open');
          }
        });
      });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
      transport.onChanged(() => refreshList());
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
})();`}function qs(){return`${$t}${Cl({mode:"ipc"})}${Ht}`}function Ws(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),a=e.indexOf(i,s);if(a===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let o=s>0&&e[s-1]===`
`?s-1:s,l=a+i.length,c=l<e.length&&e[l]===`
`?l+1:l;return e.slice(0,o)+e.slice(c)}function wn(e,t,{dataDir:r}={}){let n=br(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=Ws(dt(e,n.mainEntry).toString("utf8"),zt,jt),s=Ws(dt(e,n.preloadEntry).toString("utf8"),$t,Ht);return js(e,{[n.mainEntry]:Buffer.from(t==="install"?i+$s({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+qs():s,"utf8")})}var Vs=e=>Qe.join(et(e),"desktop-state.json");function kr(e){let t=Vs(e);if(!De.existsSync(t))return null;try{return JSON.parse(De.readFileSync(t,"utf8"))}catch{return null}}function Ml(e,t){let r=Vs(e);if(!t){try{De.unlinkSync(r)}catch{}return}qe(r,JSON.stringify(t,null,2))}var bn=(e,t,r)=>Ml(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function kn(){if(process.platform!=="win32")return!1;try{return Ks("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var Yt=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function Pl(){if(process.platform==="win32"){try{Ks("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&kn();e++)Yt(250);Yt(450)}}function Ol(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[Qe.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),Qe.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[Qe.resolve(Qe.dirname(e),"..","Antigravity.exe")]:[],Qe.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(De.existsSync(i)){Ll("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var Js=e=>Qe.join(Il.tmpdir(),`agy-stickers-asar-${Tl.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function Sn(e){try{let t=Qe.resolve(Qe.dirname(e),"..","Info.plist");return De.existsSync(t)&&De.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function qt(e,{target:t,dataDir:r,restart:n=!1}={}){let i=et(r),s=kr(i),a=wr(t||(e==="uninstall"?s?.target:void 0));if(e==="install"&&process.platform==="darwin"&&Sn(a))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let o=De.readFileSync(a),l=wn(o,e,{dataDir:i});if(o.equals(l))return bn(e,i,a),{changed:!1,target:a};if(n&&process.platform==="win32"){if(Pl(),kn())throw new Error('Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.');for(let f=0;f<20;f++)try{De.closeSync(De.openSync(a,"r+"));break}catch(u){if(u&&(u.code==="EBUSY"||u.code==="EPERM"||u.code==="EACCES"))Yt(250);else break}}let c=Ne(Js(a),()=>{let f=De.readFileSync(a),u=wn(f,e,{dataDir:i});if(f.equals(u))return bn(e,i,a),{changed:!1,target:a};if(!wn(u,e,{dataDir:i}).equals(u))throw new Error("Patch idempotency check failed; aborted write");try{qe(a,u)}catch(d){throw d&&(d.code==="EPERM"||d.code==="EACCES"||d.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${a} (${d.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):d}return bn(e,i,a),{changed:!0,target:a,beforeBytes:f.length,afterBytes:u.length}});return n&&process.platform==="win32"&&Ol(a),c}function Wt({target:e,dataDir:t}={}){let r=kr(t),n;try{n=wr(e||r?.target)}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}return{found:!0,target:n,enabledInState:!!r?.enabled,...br(De.readFileSync(n))}}function Xs({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let i=kr(t),s=wr(e||i?.target),a=Js(s+":watch"),o;try{o=De.openSync(a,"wx")}catch{return"already_watching"}let l=Date.now()+n;try{for(;Date.now()<l;){let c=kr(t);if(!c||c.enabled!==!0)return"disabled";if(!De.existsSync(s))return"missing";let f=br(De.readFileSync(s));if(!f.compatible)return"incompatible";if(f.installed)return"ok";if(kn()){Yt(r);continue}try{return qt("install",{target:s,dataDir:t}),"repatched"}catch{Yt(r)}}return"timeout"}finally{try{De.closeSync(o)}catch{}try{De.unlinkSync(a)}catch{}}}import Zs from"node:fs";import Dl from"node:http";import Bl from"node:os";import _t from"node:path";function En(e=process.platform,t=process.env,r=Bl.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return _t.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||_t.join(r,"AppData","Roaming");return _t.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return _t.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||_t.join(r,".config");return _t.join(n,"Antigravity","DevToolsActivePort")}function Qs({portFile:e=En(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!Zs.existsSync(e))return{port:null,source:"missing",portFile:e};let n=Zs.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function ea(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=Dl.get({host:"127.0.0.1",port:e,path:"/json/list",timeout:t},s=>{if(s.statusCode!==200)return s.resume(),n(new Error(`CDP /json/list returned HTTP ${s.statusCode}`));let a=[],o=0;s.on("data",l=>{o+=l.length,o<=4194304&&a.push(l)}),s.on("end",()=>{try{let l=JSON.parse(Buffer.concat(a).toString("utf8"));r(Array.isArray(l)?l:[])}catch(l){n(l)}})});i.on("timeout",()=>i.destroy(new Error("CDP /json/list timed out"))),i.on("error",n)})}var _n=ue.dirname(Rl(import.meta.url)),Kt={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). It removes itself automatically as soon as you import your first memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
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
Also remove your local sticker library & index at ${e}? (Default: Y clean wipe; enter N to keep your memes) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${Tr} (MIT License \xB7 by Vort3x)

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
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u5F7B\u5E95\u6E05\u7A7A\u4E0D\u7559\u5783\u573E\uFF1B\u5982\u9700\u4FDD\u7559\u8BF7\u8F93\u5165 N) [Y/n]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${Tr} (MIT License \xB7 by Vort3x)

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
`}};function ra(){for(let e of[ue.resolve(_n,".."),ue.resolve(_n,"..","..")])if(ie.existsSync(ue.join(e,"plugin.json")))return e;return ue.resolve(_n,"..")}function Cn(){return ue.join(An.homedir(),".gemini","config","plugins","agy-stickers")}function na(e,t){if(ie.statSync(e).isDirectory()){ie.mkdirSync(t,{recursive:!0});for(let r of ie.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||na(ue.join(e,r),ue.join(t,r))}else ie.mkdirSync(ue.dirname(t),{recursive:!0}),ie.copyFileSync(e,t)}function Nl(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let a=e[n+1];r[i.slice(2)]=a&&!a.startsWith("--")?(n++,a):!0}}return{pos:t,flags:r}}function ia(e,{lang:t,dataDir:r}={}){let n=Kt[ze(t)],i=ra();if(!ie.existsSync(ue.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=ue.resolve(e||Cn());if(ue.resolve(i).toLowerCase()===s.toLowerCase()){console.log(n.alreadyInTarget(s));return}let a=["plugin.json","hooks.json","LICENSE","README.md","README.en.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(ie.existsSync(s)&&ie.readdirSync(s).length>0){let c=!1,f=ue.join(s,"plugin.json");if(ie.existsSync(f))try{c=JSON.parse(ie.readFileSync(f,"utf8"))?.name==="agy-stickers"}catch{}if(!c)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}ie.mkdirSync(s,{recursive:!0});for(let l of a){let c=ue.join(i,l);if(!ie.existsSync(c))continue;let f=ue.join(s,l);ie.existsSync(f)&&ie.rmSync(f,{recursive:!0,force:!0}),na(c,f)}try{let l=ue.join(s,"plugin.json");if(ie.existsSync(l)){let c=JSON.parse(ie.readFileSync(l,"utf8"));c.displayName=ze(t)==="zh"?"\u4E2A\u4EBA\u8868\u60C5\u5E93":"AGY Stickers",ie.writeFileSync(l,JSON.stringify(c,null,2)+`
`,"utf8")}}catch{}let o=[ue.join(i,"assets","mcp.template.json"),ue.join(i,"mcp_config.json")].find(l=>ie.existsSync(l));if(!o)throw new Error(n.missingMcpTpl);ie.copyFileSync(o,ue.join(s,"mcp_config.json"));try{new mt(et(r)).ensureStarterSeeded(s,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(n.coreInstalled(s)),console.log(n.nextStep)}async function Sr(e,t=!0){if(!process.stdin.isTTY)return t;let r=Fl.createInterface({input:process.stdin,output:process.stdout});try{let n=(await r.question(e)).trim().toLowerCase();return n?n==="y"||n==="yes":t}finally{r.close()}}async function Ul({targetDir:e,target:t,dataDir:r,coreOnly:n=!1,lang:i}={}){let s=Kt[ze(i)];if(console.log(s.step1Core),ia(e,{lang:i,dataDir:r}),n||!process.stdin.isTTY)return;let a=Wt({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(s.noDesktopCompat);if(process.platform==="darwin"&&Sn(a.target)){if(console.log(s.macFuseSkip),await Sr(s.qMacSidecarEnable,!1)){let l=aa(e);console.log(s.sidecarEnabled(l))}return}if(a.installed)console.log(s.qDesktopRefresh);else if(console.log(s.step2Intro),console.log(process.platform==="win32"?s.step2WinNote:s.step2UnixNote),!await Sr(s.qDesktopEnable,!0))return console.log(s.desktopSkipped);let o=qt("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(o.changed?s.desktopWritten(o.target):s.desktopUpToDate(o.target)),process.platform!=="win32"&&console.log(s.restartHint)}function ta(e,t){let r=ue.resolve(String(e||""));if(!ie.existsSync(r))return;let n=ie.realpathSync(r),i=c=>process.platform==="win32"?c.toLowerCase():c,s=ue.parse(n).root,a=ie.realpathSync(An.homedir()),o=ie.realpathSync(process.cwd());if(i(n)===i(s)||i(n)===i(a)||i(n)===i(o)||i(o).startsWith(i(n)+ue.sep))throw new Error(`Refusing to recursively remove protected path: ${n}`);let l=ue.basename(n).toLowerCase();if(t==="plugin"){let c=!1,f=ue.join(n,"plugin.json");if(ie.existsSync(f))try{c=JSON.parse(ie.readFileSync(f,"utf8"))?.name==="agy-stickers"}catch{}if(l!=="agy-stickers"&&!c)throw new Error(`Refusing to remove "${n}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let c=ue.join(n,"library.json"),f=ie.existsSync(ue.join(n,"desktop-state.json"));if(!f&&ie.existsSync(c))try{f=Array.isArray(JSON.parse(ie.readFileSync(c,"utf8"))?.stickers)}catch{}let u=ue.resolve(An.homedir(),".gemini","antigravity","plugin_data","agy-stickers"),d=i(n)===i(u);if(l!=="agy-stickers"&&!f&&!d)throw new Error(`Refusing to purge "${n}": not a recognized agy-stickers data directory`)}}function sa(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,lang:i}={}){let s=Kt[ze(i)],a=ue.resolve(e||Cn());ie.existsSync(a)?(ta(a,"plugin"),ie.rmSync(a,{recursive:!0,force:!0}),console.log(s.uninstalledDir(a))):console.log(s.notInstalled(a));let o=et(n);r?ie.existsSync(o)&&(ta(o,"data"),ie.rmSync(o,{recursive:!0,force:!0}),console.log(s.purgedData(o))):ie.existsSync(o)&&(console.log(s.keptData(o)),!t&&ie.existsSync(ue.join(o,"desktop-state.json"))&&console.log(s.desktopStillActive))}async function Gl({targetDir:e,target:t,dataDir:r,purgeFlag:n,keepDataFlag:i,lang:s}={}){let a=Kt[ze(s)],o=!1,l=Wt({target:t,dataDir:r});if(l.found&&l.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Sr(a.qUninstDesktop,!0))){let u=qt("uninstall",{target:t||l.target,dataDir:r,restart:process.platform==="win32"});console.log(u.changed?a.desktopRestored(u.target):a.desktopAlreadyStock(u.target)),o=!0}let c=et(r),f=!1;n?f=!0:!i&&ie.existsSync(c)&&process.stdin.isTTY&&(f=await Sr(a.qPurgeData(c),!0)),sa(e,{silentDesktopHint:o,purgeData:f,dataDir:r,lang:s})}function Tn(e){let t=ue.resolve(e||Cn());return{dest:t,dir:ue.join(t,"sidecars","agy_stickers"),file:ue.join(t,"sidecars","agy_stickers","sidecar.json")}}function aa(e){let t=ra(),{dest:r,dir:n,file:i}=Tn(e),s=ue.join(r,"plugin.json");if(!ie.existsSync(s))throw new Error(`Plugin is not installed at "${r}". Run "node dist/cli.mjs install" first.`);let a=[ue.join(r,"assets","sidecar.template.json"),ue.join(t,"assets","sidecar.template.json")].find(o=>ie.existsSync(o));if(!a)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");return ie.mkdirSync(n,{recursive:!0}),ie.copyFileSync(a,i),i}function zl(e){let{dest:t,dir:r,file:n}=Tn(e);if(!ie.existsSync(n)&&!ie.existsSync(r))return{removed:!1,dest:t};ie.rmSync(r,{recursive:!0,force:!0});let i=ue.join(t,"sidecars");try{ie.existsSync(i)&&ie.readdirSync(i).length===0&&ie.rmdirSync(i)}catch{}return{removed:!0,dest:n}}async function jl({targetDir:e,target:t,dataDir:r}={}){let{file:n}=Tn(e),i=ie.existsSync(n),s=Qs({portFile:En()}),a=!1;if(s.port)try{await ea(s.port,{timeoutMs:800}),a=!0}catch{}let o=Wt({target:t,dataDir:r});return{enabled:i,sidecarConfigPath:n,devToolsPortFile:s.portFile,devToolsPort:s.port,portSource:s.source,cdpReachable:a,asarInstalled:!!o.installed}}var at=e=>console.log(JSON.stringify(e,null,2));async function $l(){let{pos:e,flags:t}=Nl(process.argv.slice(2)),r=e[0],n=t.lang,i=Kt[ze(n)];if(!r||r==="help"||t.help)return console.log(i.help);let s=t["data-dir"];if(r==="install")return t.interactive?Ul({targetDir:t.dir,target:t.target,dataDir:s,coreOnly:!!t["core-only"],lang:n}):ia(t.dir,{lang:n,dataDir:s});if(r==="uninstall")return t.interactive?Gl({targetDir:t.dir,target:t.target,dataDir:s,purgeFlag:!!t.purge,keepDataFlag:!!t["keep-data"],lang:n}):sa(t.dir,{purgeData:!!t.purge,dataDir:s,lang:n});if(r==="desktop"){let o=e[1],l=t.target,c=!!t.restart;if(o==="install"||o==="uninstall"){let f=qt(o,{target:l,dataDir:s,restart:c}),u=o==="install"?f.changed?i.desktopWritten(f.target):i.desktopUpToDate(f.target):f.changed?i.desktopRestored(f.target):i.desktopAlreadyStock(f.target);console.log(u),c||console.log(i.restartHint);return}if(o==="status")return at(Wt({target:l,dataDir:s}));if(o==="watch")return void Xs({target:l,dataDir:s});if(o==="sidecar-enable"){let f=aa(t.dir);return console.log(i.sidecarEnabled(f))}if(o==="sidecar-disable"){let f=zl(t.dir);return console.log(f.removed?i.sidecarDisabled(f.dest):i.sidecarNotEnabled(f.dest))}if(o==="sidecar-status")return at(await jl({targetDir:t.dir,target:l,dataDir:s}));throw new Error(`Unknown desktop subcommand: ${o}`)}if(r==="doctor"){let o=!!t.repair,l=new mt(s,{createDirs:o}).doctor({repair:o});at(l),l.healthy||(process.exitCode=1);return}let a=new mt(s);if(r==="stats")return at({dataDir:a.dataDir,...a.stats()});if(r==="import-folder"){if(!e[1])throw new Error("Please specify a local folder path");return at(Ls(a,e[1],{recursive:!t["no-recursive"],dedupePerceptual:!t["no-dedupe"],limit:Number(t.limit)||300}))}if(r==="import-pack"){if(!e[1])throw new Error("Please specify a ZIP pack path");return at(Ts(a,ie.readFileSync(ue.resolve(e[1]))))}if(r==="export-pack")return at(Cs(a,{outPath:t.out}));if(r==="auto-tag"){let o=await Rs(a,{provider:t.provider||(t["env-key"]?"":"gemini"),keySource:t["env-key"]?"env":t["no-key"]?"none":"auto",envKeyName:t["env-key"]||"",apiKey:t["api-key"],baseUrl:t["base-url"],model:t.model,lang:ze(n),batchSize:Number(t["batch-size"])||16,onProgress:l=>console.log(i.batchProgress(l))});at(o),(o.errors.length>0||o.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${r}`)}$l().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
