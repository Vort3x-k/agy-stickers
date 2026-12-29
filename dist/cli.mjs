#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var Sa=Object.create;var Si=Object.defineProperty;var ka=Object.getOwnPropertyDescriptor;var Ea=Object.getOwnPropertyNames;var _a=Object.getPrototypeOf,Aa=Object.prototype.hasOwnProperty;var je=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Me=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Ca=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Ea(t))!Aa.call(e,i)&&i!==r&&Si(e,i,{get:()=>t[i],enumerable:!(n=ka(t,i))||n.enumerable});return e};var Zr=(e,t,r)=>(r=e!=null?Sa(_a(e)):{},Ca(t||!e||!e.__esModule?Si(r,"default",{value:e,enumerable:!0}):r,e));var fn=Me((vu,Wi)=>{"use strict";var ic=je("util"),Hi=je("stream"),Qe=Wi.exports=function(){Hi.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};ic.inherits(Qe,Hi);Qe.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};Qe.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};Qe.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};Qe.prototype.destroySoon=Qe.prototype.end;Qe.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};Qe.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};Qe.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};Qe.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};Qe.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var dn=Me(un=>{"use strict";var yt=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];un.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,o=(t-i)/8;for(let a=0;a<yt.length;a++){let c=yt[a],l=s*c.x.length,f=o*c.y.length;for(let u=0;u<c.x.length&&c.x[u]<n;u++)l++;for(let u=0;u<c.y.length&&c.y[u]<i;u++)f++;l>0&&f>0&&r.push({width:l,height:f,index:a})}return r};un.getInterlaceIterator=function(e){return function(t,r,n){let i=t%yt[n].x.length,s=(t-i)/yt[n].x.length*8+yt[n].x[i],o=r%yt[n].y.length,a=(r-o)/yt[n].y.length*8+yt[n].y[o];return s*4+a*e*4}}});var hn=Me((ku,Yi)=>{"use strict";Yi.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),o=Math.abs(i-r),a=Math.abs(i-n);return s<=o&&s<=a?t:o<=a?r:n}});var pn=Me((Eu,Ki)=>{"use strict";var sc=dn(),oc=hn();function qi(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var Nt=Ki.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,o=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let a=sc.getImagePasses(r,n);for(let c=0;c<a.length;c++)this._images.push({byteWidth:qi(a[c].width,s,o),height:a[c].height,lineIndex:0})}else this._images.push({byteWidth:qi(r,s,o),height:n,lineIndex:0});o===8?this._xComparison=s:o===16?this._xComparison=s*2:this._xComparison=1};Nt.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};Nt.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let o=e[1+s],a=s>i?t[s-n]:0;t[s]=o+a}};Nt.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],o=n?n[i]:0;t[i]=s+o}};Nt.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],c=s?s[o]:0,l=o>i?t[o-n]:0,f=Math.floor((l+c)/2);t[o]=a+f}};Nt.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],c=s?s[o]:0,l=o>i?t[o-n]:0,f=o>i&&s?s[o-n]:0,u=oc(l,c,f);t[o]=a+u}};Nt.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var Ji=Me((_u,Xi)=>{"use strict";var ac=je("util"),Vi=fn(),cc=pn(),lc=Xi.exports=function(e){Vi.call(this);let t=[],r=this;this._filter=new cc(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};ac.inherits(lc,Vi)});var Ft=Me((Au,Zi)=>{"use strict";Zi.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var yn=Me((Cu,Qi)=>{"use strict";var gn=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;gn[e]=t}})();var mn=Qi.exports=function(){this._crc=-1};mn.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=gn[(this._crc^e[t])&255]^this._crc>>>8;return!0};mn.prototype.crc32=function(){return this._crc^-1};mn.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=gn[(t^e[r])&255]^t>>>8;return t^-1}});var xn=Me((Tu,es)=>{"use strict";var Be=Ft(),fc=yn(),Ne=es.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Be.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Be.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Be.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Be.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Be.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Be.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Ne.prototype.start=function(){this.read(Be.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Ne.prototype._parseSignature=function(e){let t=Be.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Ne.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Be.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new fc,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Ne.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Ne.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Ne.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Ne.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Ne.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],o=e[11],a=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Be.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(o!==0){this.error(new Error("Unsupported filter method"));return}if(a!==0&&a!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let c=Be.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!a,palette:!!(i&Be.COLORTYPE_PALETTE),color:!!(i&Be.COLORTYPE_COLOR),alpha:!!(i&Be.COLORTYPE_ALPHA),bpp:c,colorType:i}),this._handleChunkEnd()};Ne.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Ne.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Ne.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Ne.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Be.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Be.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Be.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Ne.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Ne.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Be.GAMMA_DIVISION),this._handleChunkEnd()};Ne.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Ne.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Be.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Ne.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Ne.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var bn=Me(rs=>{"use strict";var ts=dn(),uc=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],dc=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function hc(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let o,a,c,l,f,u,d,p;switch(t){default:throw new Error("unrecognised depth");case 16:d=e[n],n++,r.push((s<<8)+d);break;case 4:d=s&15,p=s>>4,r.push(p,d);break;case 2:f=s&3,u=s>>2&3,d=s>>4&3,p=s>>6&3,r.push(p,d,u,f);break;case 1:o=s&1,a=s>>1&1,c=s>>2&1,l=s>>3&1,f=s>>4&1,u=s>>5&1,d=s>>6&1,p=s>>7&1,r.push(p,d,u,f,l,c,a,o);break}}return{get:function(s){for(;r.length<s;)i();let o=r.slice(0,s);return r=r.slice(s),o},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function pc(e,t,r,n,i,s){let o=e.width,a=e.height,c=e.index;for(let l=0;l<a;l++)for(let f=0;f<o;f++){let u=r(f,l,c);uc[n](t,i,u,s),s+=n}return s}function gc(e,t,r,n,i,s){let o=e.width,a=e.height,c=e.index;for(let l=0;l<a;l++){for(let f=0;f<o;f++){let u=i.get(n),d=r(f,l,c);dc[n](t,u,d,s)}i.resetAfterLine()}}rs.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,o=t.interlace,a;i!==8&&(a=hc(e,i));let c;i<=8?c=Buffer.alloc(r*n*4):c=new Uint16Array(r*n*4);let l=Math.pow(2,i)-1,f=0,u,d;if(o)u=ts.getImagePasses(r,n),d=ts.getInterlaceIterator(r,n);else{let p=0;d=function(){let h=p;return p+=4,h},u=[{width:r,height:n}]}for(let p=0;p<u.length;p++)i===8?f=pc(u[p],c,d,s,e,f):gc(u[p],c,d,s,a,l);if(i===8){if(f!==e.length)throw new Error("extra data found")}else a.end();return c}});var wn=Me((Mu,ns)=>{"use strict";function mc(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let c=i[e[s]];if(!c)throw new Error("index "+e[s]+" not in palette");for(let l=0;l<4;l++)t[s+l]=c[l];s+=4}}function yc(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let c=!1;if(i.length===1?i[0]===e[s]&&(c=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(c=!0),c)for(let l=0;l<4;l++)t[s+l]=0;s+=4}}function xc(e,t,r,n,i){let s=255,o=Math.pow(2,i)-1,a=0;for(let c=0;c<n;c++)for(let l=0;l<r;l++){for(let f=0;f<4;f++)t[a+f]=Math.floor(e[a+f]*s/o+.5);a+=4}}ns.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,o=t.colorType,a=t.transColor,c=t.palette,l=e;return o===3?mc(e,l,i,s,c):(a&&yc(e,l,i,s,a),n!==8&&!r&&(n===16&&(l=Buffer.alloc(i*s*4)),xc(e,l,i,s,n))),l}});var os=Me((Lu,ss)=>{"use strict";var bc=je("util"),vn=je("zlib"),is=fn(),wc=Ji(),vc=xn(),Sc=bn(),kc=wn(),it=ss.exports=function(e){is.call(this),this._parser=new vc(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};bc.inherits(it,is);it.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};it.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=vn.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,vn.Z_MIN_CHUNK);this._inflate=vn.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(a){i&&s(a)}),this._filter.on("complete",this._complete.bind(this));let o=this._filter.write.bind(this._filter);this._inflate.on("data",function(a){i&&(a.length>i&&(a=a.slice(0,i)),i-=a.length,o(a))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};it.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new wc(this._bitmapInfo)};it.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};it.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};it.prototype._simpleTransparency=function(){this._metaData.alpha=!0};it.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};it.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};it.prototype._complete=function(e){if(this.errord)return;let t;try{let r=Sc.dataToBitMap(e,this._bitmapInfo);t=kc(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var cs=Me((Pu,as)=>{"use strict";var Ve=Ft();as.exports=function(e,t,r,n){let i=[Ve.COLORTYPE_COLOR_ALPHA,Ve.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let h=(function(){let m=new ArrayBuffer(2);return new DataView(m).setInt16(0,256,!0),new Int16Array(m)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&h)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),o=255,a=Ve.COLORTYPE_TO_BPP_MAP[n.inputColorType];a===4&&!n.inputHasAlpha&&(a=3);let c=Ve.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(o=65535,c*=2);let l=Buffer.alloc(t*r*c),f=0,u=0,d=n.bgColor||{};d.red===void 0&&(d.red=o),d.green===void 0&&(d.green=o),d.blue===void 0&&(d.blue=o);function p(){let h,m,y,b=o;switch(n.inputColorType){case Ve.COLORTYPE_COLOR_ALPHA:b=s[f+3],h=s[f],m=s[f+1],y=s[f+2];break;case Ve.COLORTYPE_COLOR:h=s[f],m=s[f+1],y=s[f+2];break;case Ve.COLORTYPE_ALPHA:b=s[f+1],h=s[f],m=h,y=h;break;case Ve.COLORTYPE_GRAYSCALE:h=s[f],m=h,y=h;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(b/=o,h=Math.min(Math.max(Math.round((1-b)*d.red+b*h),0),o),m=Math.min(Math.max(Math.round((1-b)*d.green+b*m),0),o),y=Math.min(Math.max(Math.round((1-b)*d.blue+b*y),0),o))),{red:h,green:m,blue:y,alpha:b}}for(let h=0;h<r;h++)for(let m=0;m<t;m++){let y=p(s,f);switch(n.colorType){case Ve.COLORTYPE_COLOR_ALPHA:case Ve.COLORTYPE_COLOR:n.bitDepth===8?(l[u]=y.red,l[u+1]=y.green,l[u+2]=y.blue,i&&(l[u+3]=y.alpha)):(l.writeUInt16BE(y.red,u),l.writeUInt16BE(y.green,u+2),l.writeUInt16BE(y.blue,u+4),i&&l.writeUInt16BE(y.alpha,u+6));break;case Ve.COLORTYPE_ALPHA:case Ve.COLORTYPE_GRAYSCALE:{let b=(y.red+y.green+y.blue)/3;n.bitDepth===8?(l[u]=b,i&&(l[u+1]=y.alpha)):(l.writeUInt16BE(b,u),i&&l.writeUInt16BE(y.alpha,u+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}f+=a,u+=c}return l}});var us=Me((Ou,fs)=>{"use strict";var ls=hn();function Ec(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function _c(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function Ac(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,c=e[t+o]-a;n[i+o]=c}}function Cc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=e[t+s]-o;i+=Math.abs(a)}return i}function Tc(e,t,r,n,i){for(let s=0;s<r;s++){let o=t>0?e[t+s-r]:0,a=e[t+s]-o;n[i+s]=a}}function Ic(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let o=t>0?e[s-r]:0,a=e[s]-o;n+=Math.abs(a)}return n}function Mc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,c=t>0?e[t+o-r]:0,l=e[t+o]-(a+c>>1);n[i+o]=l}}function Lc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,c=e[t+s]-(o+a>>1);i+=Math.abs(c)}return i}function Pc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,c=t>0?e[t+o-r]:0,l=t>0&&o>=s?e[t+o-(r+s)]:0,f=e[t+o]-ls(a,c,l);n[i+o]=f}}function Oc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,c=t>0&&s>=n?e[t+s-(r+n)]:0,l=e[t+s]-ls(o,a,c);i+=Math.abs(l)}return i}var Bc={0:Ec,1:Ac,2:Tc,3:Mc,4:Pc},Dc={0:_c,1:Cc,2:Ic,3:Lc,4:Oc};fs.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let o=t*i,a=0,c=0,l=Buffer.alloc((o+1)*r),f=s[0];for(let u=0;u<r;u++){if(s.length>1){let d=1/0;for(let p=0;p<s.length;p++){let h=Dc[s[p]](e,c,o,i);h<d&&(f=s[p],d=h)}}l[a]=f,a++,Bc[f](e,c,o,l,a,i),a+=o,c+=o}return l}});var Sn=Me((Bu,ds)=>{"use strict";var $e=Ft(),Nc=yn(),Fc=cs(),Rc=us(),Uc=je("zlib"),xt=ds.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||Uc.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:$e.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:$e.COLORTYPE_COLOR_ALPHA,[$e.COLORTYPE_GRAYSCALE,$e.COLORTYPE_COLOR,$e.COLORTYPE_COLOR_ALPHA,$e.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([$e.COLORTYPE_GRAYSCALE,$e.COLORTYPE_COLOR,$e.COLORTYPE_COLOR_ALPHA,$e.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};xt.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};xt.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};xt.prototype.filterData=function(e,t,r){let n=Fc(e,t,r,this._options),i=$e.COLORTYPE_TO_BPP_MAP[this._options.colorType];return Rc(n,t,r,this._options,i)};xt.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(Nc.crc32(n.slice(4,n.length-4)),n.length-4),n};xt.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*$e.GAMMA_DIVISION),0),this._packChunk($e.TYPE_gAMA,t)};xt.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk($e.TYPE_IHDR,r)};xt.prototype.packIDAT=function(e){return this._packChunk($e.TYPE_IDAT,e)};xt.prototype.packIEND=function(){return this._packChunk($e.TYPE_IEND,null)}});var ms=Me((Du,gs)=>{"use strict";var jc=je("util"),hs=je("stream"),$c=Ft(),Gc=Sn(),ps=gs.exports=function(e){hs.call(this);let t=e||{};this._packer=new Gc(t),this._deflate=this._packer.createDeflate(),this.readable=!0};jc.inherits(ps,hs);ps.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from($c.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var Ss=Me((er,vs)=>{"use strict";var ys=je("assert").ok,Rt=je("zlib"),zc=je("util"),xs=je("buffer").kMaxLength;function _t(e){if(!(this instanceof _t))return new _t(e);e&&e.chunkSize<Rt.Z_MIN_CHUNK&&(e.chunkSize=Rt.Z_MIN_CHUNK),Rt.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function Hc(e){return new _t(e)}function bs(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}_t.prototype._processChunk=function(e,t,r){if(typeof r=="function")return Rt.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,o=this._maxLength,a=0,c=[],l=0,f;this.on("error",function(h){f=h});function u(h,m){if(n._hadError)return;let y=s-m;if(ys(y>=0,"have should not go down"),y>0){let b=n._buffer.slice(n._offset,n._offset+y);if(n._offset+=y,b.length>o&&(b=b.slice(0,o)),c.push(b),l+=b.length,o-=b.length,o===0)return!1}return(m===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),m===0?(a+=i-h,i=h,!0):!1}ys(this._handle,"zlib binding closed");let d;do d=this._handle.writeSync(t,e,a,i,this._buffer,this._offset,s),d=d||this._writeState;while(!this._hadError&&u(d[0],d[1]));if(this._hadError)throw f;if(l>=xs)throw bs(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+xs.toString(16)+" bytes");let p=Buffer.concat(c,l);return bs(this),p};zc.inherits(_t,Rt.Inflate);function Wc(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=Rt.Z_FINISH),e._processChunk(t,r)}function ws(e,t){return Wc(new _t(t),e)}vs.exports=er=ws;er.Inflate=_t;er.createInflate=Hc;er.inflateSync=ws});var kn=Me((Nu,Es)=>{"use strict";var ks=Es.exports=function(e){this._buffer=e,this._reads=[]};ks.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};ks.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var As=Me(_s=>{"use strict";var Yc=kn(),qc=pn();_s.process=function(e,t){let r=[],n=new Yc(e);return new qc(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var Ms=Me((Ru,Is)=>{"use strict";var Cs=!0,Ts=je("zlib"),Kc=Ss();Ts.deflateSync||(Cs=!1);var Vc=kn(),Xc=As(),Jc=xn(),Zc=bn(),Qc=wn();Is.exports=function(e,t){if(!Cs)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(T){r=T}let i;function s(T){i=T}function o(T){i.transColor=T}function a(T){i.palette=T}function c(){i.alpha=!0}let l;function f(T){l=T}let u=[];function d(T){u.push(T)}let p=new Vc(e);if(new Jc(t,{read:p.read.bind(p),error:n,metadata:s,gamma:f,palette:a,transColor:o,inflateData:d,simpleTransparency:c}).start(),p.process(),r)throw r;let m=Buffer.concat(u);u.length=0;let y;if(i.interlace)y=Ts.inflateSync(m);else{let S=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;y=Kc(m,{chunkSize:S,maxLength:S})}if(m=null,!y||!y.length)throw new Error("bad png - invalid inflate data response");let b=Xc.process(y,i);m=null;let x=Zc.dataToBitMap(b,i);b=null;let w=Qc(x,i,t.skipRescale);return i.data=w,i.gamma=l||0,i}});var Bs=Me((Uu,Os)=>{"use strict";var Ls=!0,Ps=je("zlib");Ps.deflateSync||(Ls=!1);var el=Ft(),tl=Sn();Os.exports=function(e,t){if(!Ls)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new tl(r),i=[];i.push(Buffer.from(el.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),o=Ps.deflateSync(s,n.getDeflateOptions());if(s=null,!o||!o.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(o)),i.push(n.packIEND()),Buffer.concat(i)}});var Ds=Me(En=>{"use strict";var rl=Ms(),nl=Bs();En.read=function(e,t){return rl(e,t||{})};En.write=function(e,t){return nl(e,t)}});var Rs=Me(Fs=>{"use strict";var il=je("util"),Ns=je("stream"),sl=os(),ol=ms(),al=Ds(),Ge=Fs.PNG=function(e){Ns.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new sl(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new ol(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};il.inherits(Ge,Ns);Ge.sync=al;Ge.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};Ge.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};Ge.prototype.write=function(e){return this._parser.write(e),!0};Ge.prototype.end=function(e){this._parser.end(e)};Ge.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};Ge.prototype._gamma=function(e){this.gamma=e};Ge.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};Ge.bitblt=function(e,t,r,n,i,s,o,a){if(r|=0,n|=0,i|=0,s|=0,o|=0,a|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(o>t.width||a>t.height||o+i>t.width||a+s>t.height)throw new Error("bitblt writing outside image");for(let c=0;c<s;c++)e.data.copy(t.data,(a+c)*t.width+o<<2,(n+c)*e.width+r<<2,(n+c)*e.width+r+i<<2)};Ge.prototype.bitblt=function(e,t,r,n,i,s,o){return Ge.bitblt(this,e,t,r,n,i,s,o),this};Ge.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};Ge.prototype.adjustGamma=function(){Ge.adjustGamma(this)}});var $s=Me((Gu,Cr)=>{var js=js||function(e){return Buffer.from(e).toString("base64")};function cl(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),o=new Array(64),a=new Array(64),c,l,f,u,d=new Array(65535),p=new Array(65535),h=new Array(64),m=new Array(64),y=[],b=0,x=7,w=new Array(64),T=new Array(64),S=new Array(64),A=new Array(256),_=new Array(2048),E,C=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],I=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],D=[0,1,2,3,4,5,6,7,8,9,10,11],X=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],B=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],M=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],P=[0,1,2,3,4,5,6,7,8,9,10,11],G=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],R=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function F(g){for(var k=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],V=0;V<64;V++){var z=n((k[V]*g+50)/100);z<1?z=1:z>255&&(z=255),i[C[V]]=z}for(var L=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],W=0;W<64;W++){var ee=n((L[W]*g+50)/100);ee<1?ee=1:ee>255&&(ee=255),s[C[W]]=ee}for(var ie=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],oe=0,me=0;me<8;me++)for(var $=0;$<8;$++)o[oe]=1/(i[C[oe]]*ie[me]*ie[$]*8),a[oe]=1/(s[C[oe]]*ie[me]*ie[$]*8),oe++}function U(g,k){for(var V=0,z=0,L=new Array,W=1;W<=16;W++){for(var ee=1;ee<=g[W];ee++)L[k[z]]=[],L[k[z]][0]=V,L[k[z]][1]=W,z++,V++;V*=2}return L}function re(){c=U(I,D),l=U(M,P),f=U(X,B),u=U(G,R)}function j(){for(var g=1,k=2,V=1;V<=15;V++){for(var z=g;z<k;z++)p[32767+z]=V,d[32767+z]=[],d[32767+z][1]=V,d[32767+z][0]=z;for(var L=-(k-1);L<=-g;L++)p[32767+L]=V,d[32767+L]=[],d[32767+L][1]=V,d[32767+L][0]=k-1+L;g<<=1,k<<=1}}function K(){for(var g=0;g<256;g++)_[g]=19595*g,_[g+256>>0]=38470*g,_[g+512>>0]=7471*g+32768,_[g+768>>0]=-11059*g,_[g+1024>>0]=-21709*g,_[g+1280>>0]=32768*g+8421375,_[g+1536>>0]=-27439*g,_[g+1792>>0]=-5329*g}function Y(g){for(var k=g[0],V=g[1]-1;V>=0;)k&1<<V&&(b|=1<<x),V--,x--,x<0&&(b==255?(v(255),v(0)):v(b),x=7,b=0)}function v(g){y.push(g)}function O(g){v(g>>8&255),v(g&255)}function N(g,k){var V,z,L,W,ee,ie,oe,me,$=0,se,de=8,pe=64;for(se=0;se<de;++se){V=g[$],z=g[$+1],L=g[$+2],W=g[$+3],ee=g[$+4],ie=g[$+5],oe=g[$+6],me=g[$+7];var he=V+me,xe=V-me,ke=z+oe,fe=z-oe,le=L+ie,Ee=L-ie,ve=W+ee,Ie=W-ee,ze=he+ve,Je=he-ve,rt=ke+le,It=ke-le;g[$]=ze+rt,g[$+4]=ze-rt;var Wt=(It+Je)*.707106781;g[$+2]=Je+Wt,g[$+6]=Je-Wt,ze=Ie+Ee,rt=Ee+fe,It=fe+xe;var Yt=(ze-It)*.382683433,br=.5411961*ze+Yt,qt=1.306562965*It+Yt,Kt=rt*.707106781,Vt=xe+Kt,Xt=xe-Kt;g[$+5]=Xt+br,g[$+3]=Xt-br,g[$+1]=Vt+qt,g[$+7]=Vt-qt,$+=8}for($=0,se=0;se<de;++se){V=g[$],z=g[$+8],L=g[$+16],W=g[$+24],ee=g[$+32],ie=g[$+40],oe=g[$+48],me=g[$+56];var li=V+me,Xr=V-me,fi=z+oe,ui=z-oe,di=L+ie,hi=L-ie,pi=W+ee,va=W-ee,Jt=li+pi,Jr=li-pi,wr=fi+di,vr=fi-di;g[$]=Jt+wr,g[$+32]=Jt-wr;var gi=(vr+Jr)*.707106781;g[$+16]=Jr+gi,g[$+48]=Jr-gi,Jt=va+hi,wr=hi+ui,vr=ui+Xr;var mi=(Jt-vr)*.382683433,yi=.5411961*Jt+mi,xi=1.306562965*vr+mi,bi=wr*.707106781,wi=Xr+bi,vi=Xr-bi;g[$+40]=vi+yi,g[$+24]=vi-yi,g[$+8]=wi+xi,g[$+56]=wi-xi,$++}var Sr;for(se=0;se<pe;++se)Sr=g[se]*k[se],h[se]=Sr>0?Sr+.5|0:Sr-.5|0;return h}function Z(){O(65504),O(16),v(74),v(70),v(73),v(70),v(0),v(1),v(1),v(0),O(1),O(1),v(0),v(0)}function Q(g){if(g){O(65505),g[0]===69&&g[1]===120&&g[2]===105&&g[3]===102?O(g.length+2):(O(g.length+5+2),v(69),v(120),v(105),v(102),v(0));for(var k=0;k<g.length;k++)v(g[k])}}function ne(g,k){O(65472),O(17),v(8),O(k),O(g),v(3),v(1),v(17),v(0),v(2),v(17),v(1),v(3),v(17),v(1)}function te(){O(65499),O(132),v(0);for(var g=0;g<64;g++)v(i[g]);v(1);for(var k=0;k<64;k++)v(s[k])}function q(){O(65476),O(418),v(0);for(var g=0;g<16;g++)v(I[g+1]);for(var k=0;k<=11;k++)v(D[k]);v(16);for(var V=0;V<16;V++)v(X[V+1]);for(var z=0;z<=161;z++)v(B[z]);v(1);for(var L=0;L<16;L++)v(M[L+1]);for(var W=0;W<=11;W++)v(P[W]);v(17);for(var ee=0;ee<16;ee++)v(G[ee+1]);for(var ie=0;ie<=161;ie++)v(R[ie])}function H(g){typeof g>"u"||g.constructor!==Array||g.forEach(k=>{if(typeof k=="string"){O(65534);var V=k.length;O(V+2);var z;for(z=0;z<V;z++)v(k.charCodeAt(z))}})}function ae(){O(65498),O(12),v(3),v(1),v(0),v(2),v(17),v(3),v(17),v(0),v(63),v(0)}function J(g,k,V,z,L){for(var W=L[0],ee=L[240],ie,oe=16,me=63,$=64,se=N(g,k),de=0;de<$;++de)m[C[de]]=se[de];var pe=m[0]-V;V=m[0],pe==0?Y(z[0]):(ie=32767+pe,Y(z[p[ie]]),Y(d[ie]));for(var he=63;he>0&&m[he]==0;he--);if(he==0)return Y(W),V;for(var xe=1,ke;xe<=he;){for(var fe=xe;m[xe]==0&&xe<=he;++xe);var le=xe-fe;if(le>=oe){ke=le>>4;for(var Ee=1;Ee<=ke;++Ee)Y(ee);le=le&15}ie=32767+m[xe],Y(L[(le<<4)+p[ie]]),Y(d[ie]),xe++}return he!=me&&Y(W),V}function ue(){for(var g=String.fromCharCode,k=0;k<256;k++)A[k]=g(k)}this.encode=function(g,k){var V=new Date().getTime();k&&Se(k),y=new Array,b=0,x=7,O(65496),Z(),H(g.comments),Q(g.exifBuffer),te(),ne(g.width,g.height),q(),ae();var z=0,L=0,W=0;b=0,x=7,this.encode.displayName="_encode_";for(var ee=g.data,ie=g.width,oe=g.height,me=ie*4,$=ie*3,se,de=0,pe,he,xe,ke,fe,le,Ee,ve;de<oe;){for(se=0;se<me;){for(ke=me*de+se,fe=ke,le=-1,Ee=0,ve=0;ve<64;ve++)Ee=ve>>3,le=(ve&7)*4,fe=ke+Ee*me+le,de+Ee>=oe&&(fe-=me*(de+1+Ee-oe)),se+le>=me&&(fe-=se+le-me+4),pe=ee[fe++],he=ee[fe++],xe=ee[fe++],w[ve]=(_[pe]+_[he+256>>0]+_[xe+512>>0]>>16)-128,T[ve]=(_[pe+768>>0]+_[he+1024>>0]+_[xe+1280>>0]>>16)-128,S[ve]=(_[pe+1280>>0]+_[he+1536>>0]+_[xe+1792>>0]>>16)-128;z=J(w,o,z,c,f),L=J(T,a,L,l,u),W=J(S,a,W,l,u),se+=32}de+=8}if(x>=0){var Ie=[];Ie[1]=x+1,Ie[0]=(1<<x+1)-1,Y(Ie)}if(O(65497),typeof Cr>"u")return new Uint8Array(y);return Buffer.from(y);var ze,Je};function Se(g){if(g<=0&&(g=1),g>100&&(g=100),E!=g){var k=0;g<50?k=Math.floor(5e3/g):k=Math.floor(200-g*2),F(k),E=g}}function Te(){var g=new Date().getTime();e||(e=50),ue(),re(),j(),K(),Se(e);var k=new Date().getTime()-g}Te()}typeof Cr<"u"?Cr.exports=Us:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=Us);function Us(e,t){typeof t>"u"&&(t=50);var r=new cl(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var zs=Me((zu,An)=>{var _n=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,o=1567,a=3784,c=5793,l=2896;function f(){}function u(x,w){for(var T=0,S=[],A,_,E=16;E>0&&!x[E-1];)E--;S.push({children:[],index:0});var C=S[0],I;for(A=0;A<E;A++){for(_=0;_<x[A];_++){for(C=S.pop(),C.children[C.index]=w[T];C.index>0;){if(S.length===0)throw new Error("Could not recreate Huffman Table");C=S.pop()}for(C.index++,S.push(C);S.length<=A;)S.push(I={children:[],index:0}),C.children[C.index]=I.children,C=I;T++}A+1<E&&(S.push(I={children:[],index:0}),C.children[C.index]=I.children,C=I)}return S[0].children}function d(x,w,T,S,A,_,E,C,I,D){var X=T.precision,B=T.samplesPerLine,M=T.scanLines,P=T.mcusPerLine,G=T.progressive,R=T.maxH,F=T.maxV,U=w,re=0,j=0;function K(){if(j>0)return j--,re>>j&1;if(re=x[w++],re==255){var $=x[w++];if($)throw new Error("unexpected marker: "+(re<<8|$).toString(16))}return j=7,re>>>7}function Y($){for(var se=$,de;(de=K())!==null;){if(se=se[de],typeof se=="number")return se;if(typeof se!="object")throw new Error("invalid huffman sequence")}return null}function v($){for(var se=0;$>0;){var de=K();if(de===null)return;se=se<<1|de,$--}return se}function O($){var se=v($);return se>=1<<$-1?se:se+(-1<<$)+1}function N($,se){var de=Y($.huffmanTableDC),pe=de===0?0:O(de);se[0]=$.pred+=pe;for(var he=1;he<64;){var xe=Y($.huffmanTableAC),ke=xe&15,fe=xe>>4;if(ke===0){if(fe<15)break;he+=16;continue}he+=fe;var le=t[he];se[le]=O(ke),he++}}function Z($,se){var de=Y($.huffmanTableDC),pe=de===0?0:O(de)<<I;se[0]=$.pred+=pe}function Q($,se){se[0]|=K()<<I}var ne=0;function te($,se){if(ne>0){ne--;return}for(var de=_,pe=E;de<=pe;){var he=Y($.huffmanTableAC),xe=he&15,ke=he>>4;if(xe===0){if(ke<15){ne=v(ke)+(1<<ke)-1;break}de+=16;continue}de+=ke;var fe=t[de];se[fe]=O(xe)*(1<<I),de++}}var q=0,H;function ae($,se){for(var de=_,pe=E,he=0;de<=pe;){var xe=t[de],ke=se[xe]<0?-1:1;switch(q){case 0:var fe=Y($.huffmanTableAC),le=fe&15,he=fe>>4;if(le===0)he<15?(ne=v(he)+(1<<he),q=4):(he=16,q=1);else{if(le!==1)throw new Error("invalid ACn encoding");H=O(le),q=he?2:3}continue;case 1:case 2:se[xe]?se[xe]+=(K()<<I)*ke:(he--,he===0&&(q=q==2?3:0));break;case 3:se[xe]?se[xe]+=(K()<<I)*ke:(se[xe]=H<<I,q=0);break;case 4:se[xe]&&(se[xe]+=(K()<<I)*ke);break}de++}q===4&&(ne--,ne===0&&(q=0))}function J($,se,de,pe,he){var xe=de/P|0,ke=de%P,fe=xe*$.v+pe,le=ke*$.h+he;$.blocks[fe]===void 0&&D.tolerantDecoding||se($,$.blocks[fe][le])}function ue($,se,de){var pe=de/$.blocksPerLine|0,he=de%$.blocksPerLine;$.blocks[pe]===void 0&&D.tolerantDecoding||se($,$.blocks[pe][he])}var Se=S.length,Te,g,k,V,z,L;G?_===0?L=C===0?Z:Q:L=C===0?te:ae:L=N;var W=0,ee,ie;Se==1?ie=S[0].blocksPerLine*S[0].blocksPerColumn:ie=P*T.mcusPerColumn,A||(A=ie);for(var oe,me;W<ie;){for(g=0;g<Se;g++)S[g].pred=0;if(ne=0,Se==1)for(Te=S[0],z=0;z<A;z++)ue(Te,L,W),W++;else for(z=0;z<A;z++){for(g=0;g<Se;g++)for(Te=S[g],oe=Te.h,me=Te.v,k=0;k<me;k++)for(V=0;V<oe;V++)J(Te,L,W,k,V);if(W++,W===ie)break}if(W===ie)do{if(x[w]===255&&x[w+1]!==0)break;w+=1}while(w<x.length-2);if(j=0,ee=x[w]<<8|x[w+1],ee<65280)throw new Error("marker was not found");if(ee>=65488&&ee<=65495)w+=2;else break}return w-U}function p(x,w){var T=[],S=w.blocksPerLine,A=w.blocksPerColumn,_=S<<3,E=new Int32Array(64),C=new Uint8Array(64);function I(U,re,j){var K=w.quantizationTable,Y,v,O,N,Z,Q,ne,te,q,H=j,ae;for(ae=0;ae<64;ae++)H[ae]=U[ae]*K[ae];for(ae=0;ae<8;++ae){var J=8*ae;if(H[1+J]==0&&H[2+J]==0&&H[3+J]==0&&H[4+J]==0&&H[5+J]==0&&H[6+J]==0&&H[7+J]==0){q=c*H[0+J]+512>>10,H[0+J]=q,H[1+J]=q,H[2+J]=q,H[3+J]=q,H[4+J]=q,H[5+J]=q,H[6+J]=q,H[7+J]=q;continue}Y=c*H[0+J]+128>>8,v=c*H[4+J]+128>>8,O=H[2+J],N=H[6+J],Z=l*(H[1+J]-H[7+J])+128>>8,te=l*(H[1+J]+H[7+J])+128>>8,Q=H[3+J]<<4,ne=H[5+J]<<4,q=Y-v+1>>1,Y=Y+v+1>>1,v=q,q=O*a+N*o+128>>8,O=O*o-N*a+128>>8,N=q,q=Z-ne+1>>1,Z=Z+ne+1>>1,ne=q,q=te+Q+1>>1,Q=te-Q+1>>1,te=q,q=Y-N+1>>1,Y=Y+N+1>>1,N=q,q=v-O+1>>1,v=v+O+1>>1,O=q,q=Z*s+te*i+2048>>12,Z=Z*i-te*s+2048>>12,te=q,q=Q*n+ne*r+2048>>12,Q=Q*r-ne*n+2048>>12,ne=q,H[0+J]=Y+te,H[7+J]=Y-te,H[1+J]=v+ne,H[6+J]=v-ne,H[2+J]=O+Q,H[5+J]=O-Q,H[3+J]=N+Z,H[4+J]=N-Z}for(ae=0;ae<8;++ae){var ue=ae;if(H[8+ue]==0&&H[16+ue]==0&&H[24+ue]==0&&H[32+ue]==0&&H[40+ue]==0&&H[48+ue]==0&&H[56+ue]==0){q=c*j[ae+0]+8192>>14,H[0+ue]=q,H[8+ue]=q,H[16+ue]=q,H[24+ue]=q,H[32+ue]=q,H[40+ue]=q,H[48+ue]=q,H[56+ue]=q;continue}Y=c*H[0+ue]+2048>>12,v=c*H[32+ue]+2048>>12,O=H[16+ue],N=H[48+ue],Z=l*(H[8+ue]-H[56+ue])+2048>>12,te=l*(H[8+ue]+H[56+ue])+2048>>12,Q=H[24+ue],ne=H[40+ue],q=Y-v+1>>1,Y=Y+v+1>>1,v=q,q=O*a+N*o+2048>>12,O=O*o-N*a+2048>>12,N=q,q=Z-ne+1>>1,Z=Z+ne+1>>1,ne=q,q=te+Q+1>>1,Q=te-Q+1>>1,te=q,q=Y-N+1>>1,Y=Y+N+1>>1,N=q,q=v-O+1>>1,v=v+O+1>>1,O=q,q=Z*s+te*i+2048>>12,Z=Z*i-te*s+2048>>12,te=q,q=Q*n+ne*r+2048>>12,Q=Q*r-ne*n+2048>>12,ne=q,H[0+ue]=Y+te,H[56+ue]=Y-te,H[8+ue]=v+ne,H[48+ue]=v-ne,H[16+ue]=O+Q,H[40+ue]=O-Q,H[24+ue]=N+Z,H[32+ue]=N-Z}for(ae=0;ae<64;++ae){var Se=128+(H[ae]+8>>4);re[ae]=Se<0?0:Se>255?255:Se}}b(_*A*8);for(var D,X,B=0;B<A;B++){var M=B<<3;for(D=0;D<8;D++)T.push(new Uint8Array(_));for(var P=0;P<S;P++){I(w.blocks[B][P],C,E);var G=0,R=P<<3;for(X=0;X<8;X++){var F=T[M+X];for(D=0;D<8;D++)F[R+D]=C[G++]}}}return T}function h(x){return x<0?0:x>255?255:x}f.prototype={load:function(w){var T=new XMLHttpRequest;T.open("GET",w,!0),T.responseType="arraybuffer",T.onload=(function(){var S=new Uint8Array(T.response||T.mozResponseArrayBuffer);this.parse(S),this.onload&&this.onload()}).bind(this),T.send(null)},parse:function(w){var T=this.opts.maxResolutionInMP*1e3*1e3,S=0,A=w.length;function _(){var fe=w[S]<<8|w[S+1];return S+=2,fe}function E(){var fe=_(),le=w.subarray(S,S+fe-2);return S+=le.length,le}function C(fe){var le=1,Ee=1,ve,Ie;for(Ie in fe.components)fe.components.hasOwnProperty(Ie)&&(ve=fe.components[Ie],le<ve.h&&(le=ve.h),Ee<ve.v&&(Ee=ve.v));var ze=Math.ceil(fe.samplesPerLine/8/le),Je=Math.ceil(fe.scanLines/8/Ee);for(Ie in fe.components)if(fe.components.hasOwnProperty(Ie)){ve=fe.components[Ie];var rt=Math.ceil(Math.ceil(fe.samplesPerLine/8)*ve.h/le),It=Math.ceil(Math.ceil(fe.scanLines/8)*ve.v/Ee),Wt=ze*ve.h,Yt=Je*ve.v,br=Yt*Wt,qt=[];b(br*256);for(var Kt=0;Kt<Yt;Kt++){for(var Vt=[],Xt=0;Xt<Wt;Xt++)Vt.push(new Int32Array(64));qt.push(Vt)}ve.blocksPerLine=rt,ve.blocksPerColumn=It,ve.blocks=qt}fe.maxH=le,fe.maxV=Ee,fe.mcusPerLine=ze,fe.mcusPerColumn=Je}var I=null,D=null,X=null,B,M,P=[],G=[],R=[],F=[],U=_(),re=-1;if(this.comments=[],U!=65496)throw new Error("SOI not found");for(U=_();U!=65497;){var j,K,Y;switch(U){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var v=E();if(U===65534){var O=String.fromCharCode.apply(null,v);this.comments.push(O)}U===65504&&v[0]===74&&v[1]===70&&v[2]===73&&v[3]===70&&v[4]===0&&(I={version:{major:v[5],minor:v[6]},densityUnits:v[7],xDensity:v[8]<<8|v[9],yDensity:v[10]<<8|v[11],thumbWidth:v[12],thumbHeight:v[13],thumbData:v.subarray(14,14+3*v[12]*v[13])}),U===65505&&v[0]===69&&v[1]===120&&v[2]===105&&v[3]===102&&v[4]===0&&(this.exifBuffer=v.subarray(5,v.length)),U===65518&&v[0]===65&&v[1]===100&&v[2]===111&&v[3]===98&&v[4]===101&&v[5]===0&&(D={version:v[6],flags0:v[7]<<8|v[8],flags1:v[9]<<8|v[10],transformCode:v[11]});break;case 65499:for(var N=_(),Z=N+S-2;S<Z;){var Q=w[S++];b(256);var ne=new Int32Array(64);if(Q>>4===0)for(K=0;K<64;K++){var te=t[K];ne[te]=w[S++]}else if(Q>>4===1)for(K=0;K<64;K++){var te=t[K];ne[te]=_()}else throw new Error("DQT: invalid table spec");P[Q&15]=ne}break;case 65472:case 65473:case 65474:_(),B={},B.extended=U===65473,B.progressive=U===65474,B.precision=w[S++],B.scanLines=_(),B.samplesPerLine=_(),B.components={},B.componentsOrder=[];var q=B.scanLines*B.samplesPerLine;if(q>T){var H=Math.ceil((q-T)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${H}MP`)}var ae=w[S++],J,ue=0,Se=0;for(j=0;j<ae;j++){J=w[S];var Te=w[S+1]>>4,g=w[S+1]&15,k=w[S+2];if(Te<=0||g<=0)throw new Error("Invalid sampling factor, expected values above 0");B.componentsOrder.push(J),B.components[J]={h:Te,v:g,quantizationIdx:k},S+=3}C(B),G.push(B);break;case 65476:var V=_();for(j=2;j<V;){var z=w[S++],L=new Uint8Array(16),W=0;for(K=0;K<16;K++,S++)W+=L[K]=w[S];b(16+W);var ee=new Uint8Array(W);for(K=0;K<W;K++,S++)ee[K]=w[S];j+=17+W,(z>>4===0?F:R)[z&15]=u(L,ee)}break;case 65501:_(),M=_();break;case 65500:_(),_();break;case 65498:var ie=_(),oe=w[S++],me=[],$;for(j=0;j<oe;j++){$=B.components[w[S++]];var se=w[S++];$.huffmanTableDC=F[se>>4],$.huffmanTableAC=R[se&15],me.push($)}var de=w[S++],pe=w[S++],he=w[S++],xe=d(w,S,B,me,M,de,pe,he>>4,he&15,this.opts);S+=xe;break;case 65535:w[S]!==255&&S--;break;default:if(w[S-3]==255&&w[S-2]>=192&&w[S-2]<=254){S-=3;break}else if(U===224||U==225){if(re!==-1)throw new Error(`first unknown JPEG marker at offset ${re.toString(16)}, second unknown JPEG marker ${U.toString(16)} at offset ${(S-1).toString(16)}`);re=S-1;let fe=_();if(w[S+fe-2]===255){S+=fe-2;break}}throw new Error("unknown JPEG marker "+U.toString(16))}U=_()}if(G.length!=1)throw new Error("only single frame JPEGs supported");for(var j=0;j<G.length;j++){var ke=G[j].components;for(var K in ke)ke[K].quantizationTable=P[ke[K].quantizationIdx],delete ke[K].quantizationIdx}this.width=B.samplesPerLine,this.height=B.scanLines,this.jfif=I,this.adobe=D,this.components=[];for(var j=0;j<B.componentsOrder.length;j++){var $=B.components[B.componentsOrder[j]];this.components.push({lines:p(B,$),scaleX:$.h/B.maxH,scaleY:$.v/B.maxV})}},getData:function(w,T){var S=this.width/w,A=this.height/T,_,E,C,I,D,X,B,M,P,G,R=0,F,U,re,j,K,Y,v,O,N,Z,Q,ne=w*T*this.components.length;b(ne);var te=new Uint8Array(ne);switch(this.components.length){case 1:for(_=this.components[0],G=0;G<T;G++)for(D=_.lines[0|G*_.scaleY*A],P=0;P<w;P++)F=D[0|P*_.scaleX*S],te[R++]=F;break;case 2:for(_=this.components[0],E=this.components[1],G=0;G<T;G++)for(D=_.lines[0|G*_.scaleY*A],X=E.lines[0|G*E.scaleY*A],P=0;P<w;P++)F=D[0|P*_.scaleX*S],te[R++]=F,F=X[0|P*E.scaleX*S],te[R++]=F;break;case 3:for(Q=!0,this.adobe&&this.adobe.transformCode?Q=!0:typeof this.opts.colorTransform<"u"&&(Q=!!this.opts.colorTransform),_=this.components[0],E=this.components[1],C=this.components[2],G=0;G<T;G++)for(D=_.lines[0|G*_.scaleY*A],X=E.lines[0|G*E.scaleY*A],B=C.lines[0|G*C.scaleY*A],P=0;P<w;P++)Q?(F=D[0|P*_.scaleX*S],U=X[0|P*E.scaleX*S],re=B[0|P*C.scaleX*S],O=h(F+1.402*(re-128)),N=h(F-.3441363*(U-128)-.71413636*(re-128)),Z=h(F+1.772*(U-128))):(O=D[0|P*_.scaleX*S],N=X[0|P*E.scaleX*S],Z=B[0|P*C.scaleX*S]),te[R++]=O,te[R++]=N,te[R++]=Z;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(Q=!1,this.adobe&&this.adobe.transformCode?Q=!0:typeof this.opts.colorTransform<"u"&&(Q=!!this.opts.colorTransform),_=this.components[0],E=this.components[1],C=this.components[2],I=this.components[3],G=0;G<T;G++)for(D=_.lines[0|G*_.scaleY*A],X=E.lines[0|G*E.scaleY*A],B=C.lines[0|G*C.scaleY*A],M=I.lines[0|G*I.scaleY*A],P=0;P<w;P++)Q?(F=D[0|P*_.scaleX*S],U=X[0|P*E.scaleX*S],re=B[0|P*C.scaleX*S],j=M[0|P*I.scaleX*S],K=255-h(F+1.402*(re-128)),Y=255-h(F-.3441363*(U-128)-.71413636*(re-128)),v=255-h(F+1.772*(U-128))):(K=D[0|P*_.scaleX*S],Y=X[0|P*E.scaleX*S],v=B[0|P*C.scaleX*S],j=M[0|P*I.scaleX*S]),te[R++]=255-K,te[R++]=255-Y,te[R++]=255-v,te[R++]=255-j;break;default:throw new Error("Unsupported color mode")}return te},copyToImageData:function(w,T){var S=w.width,A=w.height,_=w.data,E=this.getData(S,A),C=0,I=0,D,X,B,M,P,G,R,F,U;switch(this.components.length){case 1:for(X=0;X<A;X++)for(D=0;D<S;D++)B=E[C++],_[I++]=B,_[I++]=B,_[I++]=B,T&&(_[I++]=255);break;case 3:for(X=0;X<A;X++)for(D=0;D<S;D++)R=E[C++],F=E[C++],U=E[C++],_[I++]=R,_[I++]=F,_[I++]=U,T&&(_[I++]=255);break;case 4:for(X=0;X<A;X++)for(D=0;D<S;D++)P=E[C++],G=E[C++],B=E[C++],M=E[C++],R=255-h(P*(1-M/255)+M),F=255-h(G*(1-M/255)+M),U=255-h(B*(1-M/255)+M),_[I++]=R,_[I++]=F,_[I++]=U,T&&(_[I++]=255);break;default:throw new Error("Unsupported color mode")}}};var m=0,y=0;function b(x=0){var w=m+x;if(w>y){var T=Math.ceil((w-y)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${T}MB`)}m=w}return f.resetMaxMemoryUsage=function(x){m=0,y=x},f.getBytesAllocated=function(){return m},f.requestMemoryAllocation=b,f})();typeof An<"u"?An.exports=Gs:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=Gs);function Gs(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new _n;s.opts=n,_n.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var o=n.formatAsRGBA?4:3,a=s.width*s.height*o;try{_n.requestMemoryAllocation(a);var c={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(a):Buffer.alloc(a)};s.comments.length>0&&(c.comments=s.comments)}catch(l){throw l instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+a):l instanceof ReferenceError&&l.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):l}return s.copyToImageData(c,n.formatAsRGBA),c}});var Ws=Me((Hu,Hs)=>{var ll=$s(),fl=zs();Hs.exports={encode:ll,decode:fl}});var qs=Me(Cn=>{"use strict";function ul(e,t,r,s){var i=0,s=s===void 0?{}:s,o=s.loop===void 0?null:s.loop,a=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function c(y){var b=y.length;if(b<2||b>256||b&b-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return b}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var l=0,f=0;if(a!==null){for(var u=c(a);u>>=1;)++l;if(u=1<<l,--l,s.background!==void 0){if(f=s.background,f>=u)throw new Error("Background index out of range.");if(f===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(a!==null?128:0)|l,e[i++]=f,e[i++]=0,a!==null)for(var d=0,p=a.length;d<p;++d){var h=a[d];e[i++]=h>>16&255,e[i++]=h>>8&255,e[i++]=h&255}if(o!==null){if(o<0||o>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=o&255,e[i++]=o>>8&255,e[i++]=0}var m=!1;this.addFrame=function(y,b,x,w,T,S){if(m===!0&&(--i,m=!1),S=S===void 0?{}:S,y<0||b<0||y>65535||b>65535)throw new Error("x/y invalid.");if(x<=0||w<=0||x>65535||w>65535)throw new Error("Width/Height invalid.");if(T.length<x*w)throw new Error("Not enough pixels for the frame size.");var A=!0,_=S.palette;if(_==null&&(A=!1,_=a),_==null)throw new Error("Must supply either a local or global palette.");for(var E=c(_),C=0;E>>=1;)++C;E=1<<C;var I=S.delay===void 0?0:S.delay,D=S.disposal===void 0?0:S.disposal;if(D<0||D>3)throw new Error("Disposal out of range.");var X=!1,B=0;if(S.transparent!==void 0&&S.transparent!==null&&(X=!0,B=S.transparent,B<0||B>=E))throw new Error("Transparent color index.");if((D!==0||X||I!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=D<<2|(X===!0?1:0),e[i++]=I&255,e[i++]=I>>8&255,e[i++]=B,e[i++]=0),e[i++]=44,e[i++]=y&255,e[i++]=y>>8&255,e[i++]=b&255,e[i++]=b>>8&255,e[i++]=x&255,e[i++]=x>>8&255,e[i++]=w&255,e[i++]=w>>8&255,e[i++]=A===!0?128|C-1:0,A===!0)for(var M=0,P=_.length;M<P;++M){var G=_[M];e[i++]=G>>16&255,e[i++]=G>>8&255,e[i++]=G&255}return i=dl(e,i,C<2?2:C,T),i},this.end=function(){return m===!1&&(e[i++]=59,m=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(y){e=y},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(y){i=y}}function dl(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,o=s-1,a=s+1,c=a+1,l=r+1,f=0,u=0;function d(S){for(;f>=S;)e[t++]=u&255,u>>=8,f-=8,t===i+256&&(e[i]=255,i=t++)}function p(S){u|=S<<f,f+=l,d(8)}var h=n[0]&o,m={};p(s);for(var y=1,b=n.length;y<b;++y){var x=n[y]&o,w=h<<8|x,T=m[w];if(T===void 0){for(u|=h<<f,f+=l;f>=8;)e[t++]=u&255,u>>=8,f-=8,t===i+256&&(e[i]=255,i=t++);c===4096?(p(s),c=a+1,l=r+1,m={}):(c>=1<<l&&++l,m[w]=c++),h=x}else h=T}return p(h),p(a),d(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function hl(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,o=i&7,a=1<<o+1,c=e[t++];e[t++];var l=null,f=null;s&&(l=t,f=a,t+=a*3);var u=!0,d=[],p=0,h=null,m=0,y=null;for(this.width=r,this.height=n;u&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,y=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var b=e[t++];if(!(b>=0))throw Error("Invalid block size");if(b===0)break;t+=b}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var x=e[t++];p=e[t++]|e[t++]<<8,h=e[t++],(x&1)===0&&(h=null),m=x>>2&7,t++;break;case 254:for(;;){var b=e[t++];if(!(b>=0))throw Error("Invalid block size");if(b===0)break;t+=b}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var w=e[t++]|e[t++]<<8,T=e[t++]|e[t++]<<8,S=e[t++]|e[t++]<<8,A=e[t++]|e[t++]<<8,_=e[t++],E=_>>7,C=_>>6&1,I=_&7,D=1<<I+1,X=l,B=f,M=!1;if(E){var M=!0;X=t,B=D,t+=D*3}var P=t;for(t++;;){var b=e[t++];if(!(b>=0))throw Error("Invalid block size");if(b===0)break;t+=b}d.push({x:w,y:T,width:S,height:A,has_local_palette:M,palette_offset:X,palette_size:B,data_offset:P,data_length:t-P,transparent_index:h,interlaced:!!C,delay:p,disposal:m});break;case 59:u=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return d.length},this.loopCount=function(){return y},this.frameInfo=function(G){if(G<0||G>=d.length)throw new Error("Frame index out of range.");return d[G]},this.decodeAndBlitFrameBGRA=function(G,R){var F=this.frameInfo(G),U=F.width*F.height,re=new Uint8Array(U);Ys(e,F.data_offset,re,U);var j=F.palette_offset,K=F.transparent_index;K===null&&(K=256);var Y=F.width,v=r-Y,O=Y,N=(F.y*r+F.x)*4,Z=((F.y+F.height)*r+F.x)*4,Q=N,ne=v*4;F.interlaced===!0&&(ne+=r*4*7);for(var te=8,q=0,H=re.length;q<H;++q){var ae=re[q];if(O===0&&(Q+=ne,O=Y,Q>=Z&&(ne=v*4+r*4*(te-1),Q=N+(Y+v)*(te<<1),te>>=1)),ae===K)Q+=4;else{var J=e[j+ae*3],ue=e[j+ae*3+1],Se=e[j+ae*3+2];R[Q++]=Se,R[Q++]=ue,R[Q++]=J,R[Q++]=255}--O}},this.decodeAndBlitFrameRGBA=function(G,R){var F=this.frameInfo(G),U=F.width*F.height,re=new Uint8Array(U);Ys(e,F.data_offset,re,U);var j=F.palette_offset,K=F.transparent_index;K===null&&(K=256);var Y=F.width,v=r-Y,O=Y,N=(F.y*r+F.x)*4,Z=((F.y+F.height)*r+F.x)*4,Q=N,ne=v*4;F.interlaced===!0&&(ne+=r*4*7);for(var te=8,q=0,H=re.length;q<H;++q){var ae=re[q];if(O===0&&(Q+=ne,O=Y,Q>=Z&&(ne=v*4+r*4*(te-1),Q=N+(Y+v)*(te<<1),te>>=1)),ae===K)Q+=4;else{var J=e[j+ae*3],ue=e[j+ae*3+1],Se=e[j+ae*3+2];R[Q++]=J,R[Q++]=ue,R[Q++]=Se,R[Q++]=255}--O}}}function Ys(e,t,r,n){for(var i=e[t++],s=1<<i,o=s+1,a=o+1,c=i+1,l=(1<<c)-1,f=0,u=0,d=0,p=e[t++],h=new Int32Array(4096),m=null;;){for(;f<16&&p!==0;)u|=e[t++]<<f,f+=8,p===1?p=e[t++]:--p;if(f<c)break;var y=u&l;if(u>>=c,f-=c,y===s){a=o+1,c=i+1,l=(1<<c)-1,m=null;continue}else if(y===o)break;for(var b=y<a?y:m,x=0,w=b;w>s;)w=h[w]>>8,++x;var T=w,S=d+x+(b!==y?1:0);if(S>n){console.log("Warning, gif stream longer than expected.");return}r[d++]=T,d+=x;var A=d;for(b!==y&&(r[d++]=T),w=b;x--;)w=h[w],r[--A]=w&255,w>>=8;m!==null&&a<4096&&(h[a++]=m<<8|T,a>=l+1&&c<12&&(++c,l=l<<1|1)),m=y}return d!==n&&console.log("Warning, gif stream shorter than expected."),r}try{Cn.GifWriter=ul,Cn.GifReader=hl}catch{}});import ce from"node:fs";import si from"node:os";import ye from"node:path";import{fileURLToPath as Ff}from"node:url";var _r=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],kr=new Map;for(let e of _r){kr.set(e.key.toLowerCase(),e.key),kr.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)kr.set(t.toLowerCase(),e.key)}function Er(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function Ye(e){let t=Er(e);if(t!=="auto")return t;let r=Er(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}var ki=new Set(["__proto__","constructor","prototype"]);function Mt(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();if(!t)return"\u65E5\u5E38\u53CD\u5E94";let r=t.toLowerCase();if(ki.has(r))return"\u65E5\u5E38\u53CD\u5E94";let n=kr.get(r)||t.slice(0,40);return ki.has(n.toLowerCase())?"\u65E5\u5E38\u53CD\u5E94":n}function Ei(e="en"){return _r.map(t=>e==="zh"?t.zh:t.en)}function Qr(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var Ta=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function _i(e){let t=String(e||"").trim();return Ta.find(r=>r.envName===t)||null}import en from"node:fs";import Ia from"node:path";function ot(e){let t=Ia.resolve(String(e||""));try{return typeof en.realpathSync.native=="function"?en.realpathSync.native(t):en.realpathSync(t)}catch{return t}}function Ar(e,t){let r=ot(e),n=ot(t);return process.platform==="win32"?r.toLowerCase()===n.toLowerCase():r===n}function Ai(e,t="./dist/hook.mjs",r=process.platform){let n=String(e||"node").trim()||"node",i=String(t||"").trim();if(/[\r\n\0]/.test(n)||/[\r\n\0]/.test(i))throw new Error("Shell command must not contain control characters (CR, LF, or NUL)");if(r==="win32"){if(/^[A-Za-z0-9_.:\\/-]+$/.test(n))return i?`${n} ${i}`:n;if(n.includes('"'))throw new Error("Windows Node executable path must not contain double quotes");let o=`"${n.replace(/%/g,'"^%"')}"`,c=/[&<>()@^|%;,=]/.test(n)||!n.includes(" ")||i.includes('"')?`@${o}`:o;return i?`${c} ${i}`:c}let s=/^[A-Za-z0-9_./:@+-]+$/.test(n)?n:`'${n.replace(/'/g,"'\\''")}'`;return i?`${s} ${i}`:s}var tn="1.4.0";import Ot from"node:crypto";import ge from"node:fs";import Wa from"node:os";import be from"node:path";import{pathToFileURL as Ya}from"node:url";import Ci from"node:crypto";import Ae from"node:fs";import Ti from"node:path";function Ii(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function Mi(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Oe(e,t,{maxRetries:r=10,retryBaseMs:n=35}={}){Ae.mkdirSync(Ti.dirname(e),{recursive:!0});let i=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;Ae.writeFileSync(i,t);let s=Math.max(1,Number(r)||1),o=Math.max(5,Number(n)||35),a=null;for(let c=0;c<s;c++)try{Ae.renameSync(i,e),a=null;break}catch(l){if(a=l,l&&(l.code==="EPERM"||l.code==="EBUSY"||l.code==="EACCES")){Ii(o*(c+1));continue}break}if(a){try{Ae.unlinkSync(i)}catch{}throw a}}function Li(e){let t=String(e||""),r=t.indexOf(`
`);if(r<0)return{complete:!1,ownerPid:0};let n=t.slice(0,r).replace(/\r$/,""),i=Number.parseInt(n,10),s=/^\d+$/.test(n)&&Number.isInteger(i)&&i>0;return{complete:s&&t.split(`
`).length>=3,ownerPid:s?i:0}}function Pi(e,t){let r=Buffer.from(t,"utf8"),n=Ae.writeSync(e,r,0,r.length);if(n!==r.length){let i=new Error(`Short lock write (${n}/${r.length} bytes)`);throw i.code="ESHORTWRITE",i}}function Oi(e){let t;try{t=Ae.statSync(e)}catch{return{stale:!1}}let r=Date.now()-t.mtimeMs,n;try{n=Ae.readFileSync(e,"utf8")}catch{return{stale:!1}}let i=Li(n),s=i.ownerPid>0,o=s&&Mi(i.ownerPid),a=r>250||i.complete&&r<-1e3,c=s&&!o&&a,l=!s&&(r>15e3||r<-15e3);return{stale:c||l||!o&&r>12e4,ino:t.ino,mtimeMs:t.mtimeMs,raw:n}}function Ma(e){try{let t=Ae.statSync(e),r=Date.now()-t.mtimeMs,n="",i=!1;try{n=Ae.readFileSync(e,"utf8"),i=!0}catch{}if(i){let o=Li(n).ownerPid;if(!Mi(o)&&r>5e3||r>3e4||r<-5e3){let a=Ae.statSync(e),c=Ae.readFileSync(e,"utf8");a.ino===t.ino&&c===n&&Ae.unlinkSync(e)}}else(r>3e4||r<-5e3)&&Ae.unlinkSync(e)}catch{}}function La(e,t=null){let r=`${e}.gc`,n=null,i=`${process.pid}-${Date.now()}-${Ci.randomBytes(3).toString("hex")}`;try{n=Ae.openSync(r,"wx");try{Pi(n,`${process.pid}
${Date.now()}
${i}
`)}catch{try{Ae.closeSync(n)}catch{}n=null;try{Ae.unlinkSync(r)}catch{}return!1}try{let s=Oi(e);if(s.stale&&(!t||s.ino===t.ino&&s.raw===t.raw)){let o=Ae.statSync(e),a=Ae.readFileSync(e,"utf8");if(o.ino===s.ino&&a===s.raw)return Ae.unlinkSync(e),!0}}catch{}return!1}catch(s){return s?.code==="EEXIST"&&Ma(r),!1}finally{if(n!==null){try{Ae.closeSync(n)}catch{}n=null;try{Ae.readFileSync(r,"utf8").includes(i)&&Ae.unlinkSync(r)}catch{}}}}function Re(e,t,{timeoutMs:r=8e3,retryMs:n=25}={}){Ae.mkdirSync(Ti.dirname(e),{recursive:!0});let i=`${process.pid}-${Date.now()}-${Ci.randomBytes(4).toString("hex")}`,s=Math.max(5,Number(n)||25),o=null,a=performance.now()+r;for(;o===null;){let c=null;try{c=Ae.openSync(e,"wx");try{Pi(c,`${process.pid}
${Date.now()}
${i}
`)}catch(l){try{Ae.closeSync(c)}catch{}try{Ae.unlinkSync(e)}catch{}throw l}o=c}catch(l){if(l?.code!=="EEXIST")throw l;try{let f=Oi(e);if(f.stale&&La(e,f))continue}catch{}if(performance.now()>a){let f=new Error("Library lock timed out; please retry");throw f.code="ELOCKTIMEOUT",f}Ii(s)}}try{return t()}finally{try{Ae.closeSync(o)}catch{}try{Ae.readFileSync(e,"utf8").includes(i)&&Ae.unlinkSync(e)}catch{}}}import Pa from"node:fs";import Di from"node:path";var Ni=1,Oa="usage-state.json",Ba=".usage.lock";var Fi=24;var ou=7200*1e3,au=10080*60*1e3,Ri=Object.freeze(["boost","normal","dampen","manual_only"]),Da=Object.freeze(["relaxed","balanced","strict"]),cu=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),lu=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),fu=Object.freeze({relaxed:10,balanced:8,strict:4});function Ze(e){let t=String(e||"").trim().toLowerCase();return Ri.includes(t)?t:"normal"}function dt(e){return Ri.includes(String(e||"").trim().toLowerCase())}function Ui(e){let t=String(e||"").trim().toLowerCase();return Da.includes(t)?t:"balanced"}function nt(){return{schemaVersion:Ni,globalTau:0,totalExp:0,items:{},sessions:{}}}var Na=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function qe(e,t=1/0){let r=Number(e);return!Number.isFinite(r)||r<=0?0:Math.min(t,r)}function Fa(e,t=0){let r=qe(t);if(!e||typeof e!="object"||Array.isArray(e))return{fSent:0,fExp:0,fEcho:0,lastTau:r,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let n=Number(e.lastTau),i=Number(e.lastSentTau);return{fSent:qe(e.fSent,4.5),fExp:qe(e.fExp,3),fEcho:qe(e.fEcho,2),lastTau:e.lastTau===void 0?r:Number.isFinite(n)&&n>=0?n:r,lastTs:qe(e.lastTs),lastSentTau:Number.isFinite(i)&&i>=0?i:-1,lastSentTs:qe(e.lastSentTs),expTotal:qe(e.expTotal),userSent:qe(e.userSent),aiSentTotal:qe(e.aiSentTotal),muteUntilMs:qe(e.muteUntilMs)}}function rn(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=0}function Ra(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=-1}var Ua=new Set(["__proto__","constructor","prototype"]);function Bi(e){return typeof e=="string"&&e.length>0&&!Ua.has(e)}function ja(e){if(!e||typeof e!="object"||Array.isArray(e))return nt();let t=qe(e.globalTau),r=qe(e.totalExp),n={};if(e.items&&typeof e.items=="object"&&!Array.isArray(e.items))for(let[s,o]of Object.entries(e.items))Bi(s)&&o&&typeof o=="object"&&!Array.isArray(o)&&(n[s]=Fa(o,t));let i={};if(e.sessions&&typeof e.sessions=="object"&&!Array.isArray(e.sessions))for(let[s,o]of Object.entries(e.sessions))Bi(s)&&o&&typeof o=="object"&&!Array.isArray(o)&&(i[s]={...o});return{schemaVersion:Ni,globalTau:t,totalExp:r,items:n,sessions:i}}function ji(e){return Di.join(e,Oa)}function $a(e){return Di.join(e,Ba)}function Ga(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function za(e){for(let t=0;t<3;t++)try{return{exists:!0,ioError:null,raw:Pa.readFileSync(e,"utf8")}}catch(r){if(r?.code==="ENOENT")return{exists:!1,ioError:null,raw:null};if(r&&(r.code==="EBUSY"||r.code==="EPERM"||r.code==="EACCES")&&t<2){Ga(20*(t+1));continue}return{exists:!0,ioError:r,raw:null}}return{exists:!0,ioError:new Error("Unable to read usage-state.json"),raw:null}}function nn(e){let t=ji(e),r=za(t);if(!r.exists)return{exists:!1,corrupted:!1,ioError:!1,state:nt()};if(r.ioError)return{exists:!0,corrupted:!1,ioError:!0,error:r.ioError,state:nt()};try{let n=JSON.parse(r.raw);if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,ioError:!1,state:nt()};if(n.items!==void 0&&(typeof n.items!="object"||n.items===null||Array.isArray(n.items))||n.sessions!==void 0&&(typeof n.sessions!="object"||n.sessions===null||Array.isArray(n.sessions))||!rn(n.globalTau)||!rn(n.totalExp))return{exists:!0,corrupted:!0,ioError:!1,state:nt()};if(n.items)for(let i of Object.values(n.items)){if(!i||typeof i!="object"||Array.isArray(i))return{exists:!0,corrupted:!0,ioError:!1,state:nt()};for(let s of Na)if(!rn(i[s]))return{exists:!0,corrupted:!0,ioError:!1,state:nt()};if(!Ra(i.lastSentTau))return{exists:!0,corrupted:!0,ioError:!1,state:nt()}}return{exists:!0,corrupted:!1,ioError:!1,state:ja(n)}}catch{return{exists:!0,corrupted:!0,ioError:!1,state:nt()}}}function Ha(e,t=Fi){if(!e||typeof e!="object")return;let r=Object.keys(e);if(r.length<=t)return;r.sort((i,s)=>(Number(e[i]?.ts)||0)-(Number(e[s]?.ts)||0));let n=r.length-t;for(let i=0;i<n;i++)delete e[r[i]]}function Lt(e,t,{timeoutMs:r=400,resetOnCorrupt:n=!1}={}){let i=ji(e),s=t===null,o=s?null:t instanceof Set?t:new Set(t||[]),a=$a(e);try{return Re(a,()=>{let c=nn(e);if(!c.exists)return{pruned:0,sessionPruned:0,resetCorrupted:!1};if(c.ioError)return{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedIoError:!0};if(c.corrupted)return n?(Oe(i,JSON.stringify(nt())),{pruned:0,sessionPruned:0,resetCorrupted:!0}):{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedCorrupted:!0};if(s)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let l=c.state,f=0;for(let p of Object.keys(l.items||{}))o.has(p)||(delete l.items[p],f++);let u=!1,d=0;for(let p of Object.values(l.sessions||{}))if(!(!p||typeof p!="object")){for(let h of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(p[h])){let m=p[h].filter(y=>o.has(y));m.length!==p[h].length&&(d+=p[h].length-m.length,p[h]=m,u=!0)}}return(f>0||u)&&(Ha(l.sessions,Fi),Oe(i,JSON.stringify(l))),{pruned:f,sessionPruned:d,resetCorrupted:!1}},{timeoutMs:r,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var $i=1,pt=8*1024*1024,ct=64*1024*1024,gt=512,qa=80;var Ka=new Set(["newest","popular","pending","oldest","name"]),Va=new Set(["small","medium","large"]);function sn(e){let t=String(e||"").trim().toLowerCase();return Ka.has(t)?t:"newest"}function Gi(e){let t=String(e||"").trim().toLowerCase();return Va.has(t)?t:"medium"}var on=Object.freeze({surface:"auto",density:"cozy",bubbleSize:"medium",clickMode:"attach",lang:"auto",sortBy:"newest",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function Dt(e,t){let r=String(e??"");return r.length<=t?r:Array.from(r).slice(0,t).join("")}function an(e){if(!e||typeof e!="object"||Array.isArray(e))return{};let t={},r=i=>Dt(String(i??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),32),n=0;for(let[i,s]of Object.entries(e)){if(n>=64)break;let o=Dt(String(i??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),48);if(!(!o||o==="__proto__"||o==="constructor"||o==="prototype")){if(Array.isArray(s))if(s.some(a=>Array.isArray(a))){let a=[];for(let c of s){if(a.length>=8)break;if(!Array.isArray(c))continue;let l=[];for(let f of c){if(l.length>=12)break;let u=r(f);u&&!l.includes(u)&&l.push(u)}l.length>0&&a.push(l)}a.length>0&&(t[o]=a,n++)}else{let a=[];for(let c of s){if(a.length>=24)break;let l=r(c);l&&!a.includes(l)&&a.push(l)}a.length>0&&(t[o]=a,n++)}else if(typeof s=="string"){let a=s.split(/[,，、\s]+/).map(r).filter(Boolean).slice(0,24);a.length>0&&(t[o]=Array.from(new Set(a)),n++)}}}return t}var Xa={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Ja=Buffer.from([137,80,78,71,13,10,26,10]);function kt(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function zi(e){return e.endsWith(".tmp")||e.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(e)}function mt(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||be.join(Wa.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return be.resolve(t)}function Ke(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(Ja)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function cn(e){return Xa[e]||"application/octet-stream"}function Pt(e){let t=kt(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?Dt(t,32).trim():t}var Za=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function Bt(e,{stripFormatNoise:t=!1}={}){let r=Dt(String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim(),500);if(!t||!r)return r;let n=r.split(/[\s,，、/+|]+/).filter(i=>i&&!Za.test(i));return n.length>0?n.join(" "):r}function Qa(e,t){let r=new Set,n=[];for(let i of[e,t]){let s=Bt(i||"",{stripFormatNoise:!0});if(s)for(let o of s.split(/[\s,，、/+|]+/)){if(!o)continue;let a=o.toLowerCase();r.has(a)||(r.add(a),n.push(o))}}return Bt(n.join(" "),{stripFormatNoise:!0})}function ec(e,t){return Buffer.isBuffer(e)?t==="gif"&&e.length>=10?{width:e.readUInt16LE(6),height:e.readUInt16LE(8)}:t==="png"&&e.length>=24&&e.toString("ascii",12,16)==="IHDR"?{width:e.readUInt32BE(16),height:e.readUInt32BE(20)}:{width:0,height:0}:{width:0,height:0}}function tc(e){let t=new Set;if(!e)return t;let r=be.join(e,"assets","demo-pack"),n=be.join(r,"manifest.json");if(ge.existsSync(n))try{let i=JSON.parse(ge.readFileSync(n,"utf8"));for(let s of Array.isArray(i?.stickers)?i.stickers:[]){let o=String(s?.file||"").trim();if(!o)continue;let a=be.resolve(r,o),c=be.relative(r,a);!c||c.startsWith("..")||be.isAbsolute(c)||ge.existsSync(a)&&t.add(at(ge.readFileSync(a)).toLowerCase())}}catch{}for(let i of["welcome_sticker.png","welcome_sticker_en.png"]){let s=be.join(e,"assets","starter",i);if(ge.existsSync(s))try{t.add(at(ge.readFileSync(s)).toLowerCase())}catch{}}return t}var rc=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function ht(e,{stripPlaceholders:t=!1}={}){let r=Dt(String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),qa);return t&&rc.test(r)?"":r}function ln(e){let t=String(e||"").trim().toLowerCase();return t==="high"||t==="edgy"||t==="safe"?t:"safe"}function nc(e){let t=ln(e);return t==="high"?"manual_only":t==="edgy"?"dampen":"normal"}function at(e){return Ot.createHash("sha256").update(e).digest("hex")}function Zt(e,t=Date.now()){let r=e?Date.parse(e):0,n=Number.isFinite(r)&&r>0?Math.max(t,r+1):t;return new Date(n).toISOString()}function Qt(e,t){let r=Pt(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=Dt(r,Math.max(1,32-i.length)).trim()+i;if(!e(s.toLowerCase()))return s}return`stk_${Ot.randomBytes(4).toString("hex")}`}var Et=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=mt(t),this.indexPath=be.join(this.dataDir,"library.json"),this.fingerprintsPath=be.join(this.dataDir,"fingerprints.json"),this.mediaDir=be.join(this.dataDir,"media"),this.batchesDir=be.join(this.dataDir,"batches"),this.exportsDir=be.join(this.dataDir,"exports"),this.lockPath=be.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){ge.mkdirSync(this.mediaDir,{recursive:!0}),ge.mkdirSync(this.batchesDir,{recursive:!0}),ge.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:$i,updatedAt:new Date().toISOString(),prefs:{...on,customAliases:{}},stickers:[]}}getPrefs({fresh:t=!1}={}){let r=this.readIndex({fresh:t}).prefs||{};return{...on,...r,bubbleSize:Gi(r.bubbleSize),sortBy:sn(r.sortBy),customAliases:an(r.customAliases)}}savePrefs(t={}){return Re(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=an(r.prefs?.customAliases),i={...on,...r.prefs||{},...t};return t.lang!==void 0&&(i.lang=Er(t.lang)),i.bubbleSize=Gi(t.bubbleSize!==void 0?t.bubbleSize:i.bubbleSize),t.sortBy!==void 0?i.sortBy=sn(t.sortBy):i.sortBy=sn(i.sortBy),t.autoTagGuided!==void 0&&(i.autoTagGuided=!!t.autoTagGuided),t.aiCooldownLevel!==void 0&&(i.aiCooldownLevel=Ui(t.aiCooldownLevel)),i.customAliases=t.customAliases!==void 0?an(t.customAliases):n,r.prefs=i,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,o=new Map,a=Object.create(null),c=0,l=0,f=0,u=0,d=0;for(let p of t.stickers){i.set(p.id,p),s.set(p.name,p),p.hash&&!o.has(p.hash)&&o.set(p.hash,p);let h=!p.category||p.category==="__proto__"||p.category==="constructor"||p.category==="prototype"?"\u65E5\u5E38\u53CD\u5E94":p.category;a[h]=(a[h]||0)+1,p.animated&&c++,p.annotated&&l++,p.pendingTag&&!p.annotated&&f++,p.pinned&&u++,p.isStarter&&d++}return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:o,stats:{total:t.stickers.length,animated:c,annotated:l,pendingTag:f,pinned:u,starterCount:d,categories:a}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=ge.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(ge.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=$i,t.updatedAt=Zt(t.updatedAt);let r=JSON.stringify(t,null,2);try{Oe(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=ge.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!ge.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(ge.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[o,a]of Object.entries(i))o.startsWith("_")||(s[o]=a);r[n]=s}Oe(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=be.resolve(this.mediaDir,this._safeMediaFilename(t)),n=be.relative(this.mediaDir,r);if(!n||n.startsWith("..")||be.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return Ya(this.mediaPathFor(t)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll({fresh:t=!1}={}){return this._loadCache(t).doc.stickers}getById(t,{fresh:r=!1}={}){let n=this._loadCache(r).byId.get(t)||null;return n||r?n:this._loadCache(!0).byId.get(t)||null}getByName(t,{fresh:r=!1}={}){let n=kt(t),i=this._loadCache(r).byName.get(n)||null;return i||r?i:this._loadCache(!0).byName.get(n)||null}getByHash(t){return this._loadCache().byHash.get(t)||null}hasLiveMedia(t){try{let r=this.mediaPathFor(t),n=ge.statSync(r);return n.isFile()&&n.size>0}catch{return!1}}readMediaBytes(t){let r=this.mediaPathFor(t);if(!ge.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return ge.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(c=>`${c.hash}.${c.ext}`)),s=new Set(t.map(c=>c.hash)),o=n||this.readFingerprints(),a=!1;for(let c of r){let l="";try{l=this._safeMediaFilename(c)}catch{continue}if(!i.has(l)){this._evictMediaLru(l);try{ge.unlinkSync(this.mediaPathFor(c))}catch{}}c.hash&&!s.has(c.hash)&&o[c.hash]&&(delete o[c.hash],a=!0)}if(!n&&a)try{this.writeFingerprints(o)}catch{}return a}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${cn(t.ext)};base64,${i.toString("base64")}`,o=s.length,a=32*1024*1024;if(o<4*1024*1024){for(;(this._mediaLruBytes+o>a||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=o}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,lore:t.lore||"",ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,isStarter:!!t.isStarter,aiPolicy:Ze(t.aiPolicy),useCount:Number(t.useCount||0),createdAt:t.createdAt||"",updatedAt:t.updatedAt||"",token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return Qt(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,repaired:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,repaired:r.repaired>0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],repaired:0,errors:[]}:Re(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let x of r.stickers)n.set(x.name.toLowerCase(),x),i.add(x.id),x.hash&&(!s.has(x.hash)||!this.hasLiveMedia(s.get(x.hash))&&this.hasLiveMedia(x))&&s.set(x.hash,x);let o=this.readFingerprints(),a=!1,c=!1,l=0,f=[],u=[],d=[],p=Date.now(),h=0,m=(x,{buffer:w,ext:T,hash:S,meta:A})=>{if(this.hasLiveMedia(x)){u.push(x);return}let _=x.ext,E=`${x.hash}.${_}`,C=`${S}.${T}`,I=be.join(this.mediaDir,C);if(Oe(I,w),this._evictMediaLru(E),C!==E&&(this._evictMediaLru(C),_&&_!==T)){let D=be.join(this.mediaDir,E);try{let X=ge.statSync(D);X.isFile()&&X.size===0&&!r.stickers.some(B=>B!==x&&B.hash===x.hash&&B.ext===_)&&ge.unlinkSync(D)}catch{}}x.hash=S,x.ext!==T&&(x.ext=T),x.bytes=w.length,x.width=A.width?Number(A.width):Number(x.width||0),x.height=A.height?Number(A.height):Number(x.height||0),x.animated=!!(A.animated??T==="gif"),A.dhash?x.dhash=A.dhash:x.dhash===void 0&&(x.dhash=null),x.updatedAt=Zt(x.updatedAt,p+h),h++;for(let D of r.stickers)D!==x&&D.hash===S&&!this.hasLiveMedia(D)&&(D.ext=T,D.bytes=w.length,A.width&&(D.width=Number(A.width)),A.height&&(D.height=Number(A.height)),D.animated=x.animated,A.dhash&&(D.dhash=A.dhash),D.updatedAt=x.updatedAt);A.fingerprint&&(o[S]=A.fingerprint,c=!0),a=!0,l++,u.push(x)};for(let x of t)try{let{name:w,category:T="\u65E5\u5E38\u53CD\u5E94",keywords:S="",lore:A="",aiPolicy:_,buffer:E,meta:C={},annotated:I=!1,pendingTag:D=!1,isStarter:X=!1,dedupeByHash:B=!0,autoRename:M=!0}=x;if(!Buffer.isBuffer(E)||E.length===0)throw new Error("Image buffer is empty");if(E.length>pt)throw new Error(`Sticker exceeds maximum size of ${Math.round(pt/1024/1024)} MiB`);let P=C.ext||Ke(E);if(!P)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let G=x.hash||at(E);if(B&&s.has(G)){m(s.get(G),{buffer:E,ext:P,hash:G,meta:C});continue}let R=Pt(w||(M?`sticker_${G.slice(0,6)}`:"")),F=n.get(R.toLowerCase());if(F){if(!M){if(F.hash===G){m(F,{buffer:E,ext:P,hash:G,meta:C});continue}throw new Error(`Sticker name "${R}" already exists`)}R=Qt(O=>n.has(O),R)}let U=be.join(this.mediaDir,`${G}.${P}`),re=!1;try{let O=ge.statSync(U);re=O.isFile()&&O.size>0}catch{}re||(Oe(U,E),this._evictMediaLru(`${G}.${P}`));let j=`stk_${G.slice(0,12)}`;i.has(j)&&(j=`stk_${G.slice(0,8)}_${Ot.randomBytes(2).toString("hex")}`);let K=ht(A),Y=_!==void 0&&dt(_)?Ze(_):"normal",v={id:j,name:R,category:Mt(T||"\u65E5\u5E38\u53CD\u5E94"),keywords:Bt(S),...K?{lore:K}:{},...Y!=="normal"?{aiPolicy:Y}:{},hash:G,dhash:C.dhash||null,ext:P,animated:!!(C.animated??P==="gif"),width:Number(C.width||0),height:Number(C.height||0),bytes:E.length,annotated:!!I,pendingTag:!!D,pinned:!1,...X?{isStarter:!0}:{},useCount:0,createdAt:new Date(p+h).toISOString(),updatedAt:new Date(p+h).toISOString()};h++,r.stickers.push(v),n.set(R.toLowerCase(),v),i.add(j),s.set(G,v),f.push(v),a=!0,C.fingerprint&&(o[G]=C.fingerprint,c=!0)}catch(w){d.push(w.message)}let y=[],b=[];if(f.length>0){let x=new Set(f.map(T=>T.id)),w=[];for(let T of r.stickers)T.isStarter&&!T.animated&&!T.pinned&&!T.annotated&&!x.has(T.id)?y.push(T):w.push(T);y.length>0&&(r.stickers=w)}if(a&&this._writeIndex(r),y.length>0&&(this._cleanupOrphanMedia(r.stickers,y,o)&&(c=!0),Lt(this.dataDir,new Set(r.stickers.map(x=>x.id)))),c)try{this.writeFingerprints(o)}catch(x){b.push(`Failed to persist fingerprints cache: ${x?.message||x}`)}return{added:f,duplicates:u,repaired:l,errors:d,...b.length>0?{warnings:b}:{},removedStarter:y.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,lore:s,annotated:o,pendingTag:a,aiPolicy:c,promoteAnnotatedOnMetaDiff:l=!1}={}){return Re(this.lockPath,()=>{let f=this.readIndex({fresh:!0}),u=kt(t),d=this._findByKey(f.stickers,u);if(!d)throw new Error(`Sticker not found: "${u}"`);let p=d.name;if(c!==void 0&&!dt(c))throw new Error(`Invalid aiPolicy: "${c}"`);let h=d.name;if(r!==void 0&&String(r).trim()&&(h=Pt(r),h.toLowerCase()!==d.name.toLowerCase()&&f.stickers.some(D=>D.id!==d.id&&D.name.toLowerCase()===h.toLowerCase())))throw new Error(`Sticker name "${h}" already exists`);let m=h!==d.name,y=n!==void 0?Mt(n):d.category,b=n!==void 0&&y!==Mt(d.category||"\u65E5\u5E38\u53CD\u5E94"),x=i!==void 0?Bt(i):d.keywords,w=i!==void 0&&x!==Bt(d.keywords||""),T=s!==void 0?ht(s):void 0,S=s!==void 0&&T!==ht(d.lore||""),E=l?m||b||w||S:r!==void 0||n!==void 0||i!==void 0||s!==void 0,C=!!d.pendingTag&&!d.annotated&&o===void 0&&a===void 0&&!x&&!b&&!w;if(d.name=h,d.category=y,d.keywords=x,s!==void 0&&(T?d.lore=T:delete d.lore),c!==void 0){let D=Ze(c);D==="normal"?delete d.aiPolicy:d.aiPolicy=D}let I=o!==void 0?!!o:E&&!C?!0:void 0;return I!==void 0&&(d.annotated=I),a!==void 0?d.pendingTag=!!a:!C&&E&&(x.length>0||I===!0)&&(d.pendingTag=!1),d.updatedAt=Zt(d.updatedAt),this._writeIndex(f),{oldName:p,sticker:d}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null,updatedIds:s=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:Re(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),a=0,c=[],l={manual_only:[],dampen:[]};for(let f of t){let u=kt(f?.id||f?.name),d=this._findByKey(o.stickers,u);if(!d){c.push(`Sticker not found: ${u}`);continue}if(!(n&&(!d.pendingTag||d.annotated||i&&Object.prototype.hasOwnProperty.call(i,d.id)&&(d.updatedAt||"")!==i[d.id])))try{let p=f.name&&String(f.name).trim()?Pt(f.name):"",h=f.keywords!==void 0?Bt(f.keywords,{stripFormatNoise:!r}):void 0;if(n&&(!p||!h)){c.push(`${u}: missing required name or keywords`);continue}if(p&&(d.name=this._allocateUniqueName(o.stickers,p,d.id)),f.category&&String(f.category).trim()&&(d.category=Mt(f.category)),h!==void 0&&(d.keywords=h),f.lore!==void 0){let m=ht(f.lore,{stripPlaceholders:!r});m?d.lore=m:r&&delete d.lore}if(!d.annotated||r){let m=f.aiPolicy??f.ai_policy,y=S=>S==="manual_only"?3:S==="dampen"?2:S==="boost"?0:1,b=m!==void 0&&dt(m),x=b?Ze(m):"normal",w=f.risk!==void 0?nc(f.risk):"normal",T=Ze(d.aiPolicy);if(r)b?x==="normal"?delete d.aiPolicy:d.aiPolicy=x:!d.aiPolicy&&(w==="manual_only"||w==="dampen")&&(d.aiPolicy=w,l[w].push({id:d.id,name:d.name,lore:d.lore||""}));else{let S=y(w)>=y(x)?w:x;(S==="manual_only"||S==="dampen")&&y(S)>y(T)&&(d.aiPolicy=S,l[S].push({id:d.id,name:d.name,lore:d.lore||""}))}}d.pendingTag=!1,r&&(d.annotated=!0),d.updatedAt=Zt(d.updatedAt),a++,Array.isArray(s)&&s.push(d.id)}catch(p){c.push(`${u}: ${p.message}`)}}return a>0&&this._writeIndex(o),{updated:a,errors:c,safetyProtected:l}})}togglePin(t){return Re(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=kt(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=Zt(i.updatedAt),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=kt(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return Re(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Re(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,o]of t){let a=r.stickers.find(c=>c.id===s);a&&(a.useCount=(a.useCount||0)+o,a.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t,{strictId:r=!1}={}){return Re(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),i=r?String(t??"").trim():kt(t),s=r?n.stickers.find(c=>c.id===i)||null:this._findByKey(n.stickers,i),o=s?n.stickers.indexOf(s):-1;if(o===-1)throw new Error(`Sticker not found: "${i}"`);let[a]=n.stickers.splice(o,1);return this._writeIndex(n),this._cleanupOrphanMedia(n.stickers,[a]),Lt(this.dataDir,new Set(n.stickers.map(c=>c.id))),a})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:Re(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=[],a=[];for(let c of s.stickers)n||i.has(c.id)?o.push(c):a.push(c);return o.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=a,this._writeIndex(s),this._cleanupOrphanMedia(a,o),Lt(this.dataDir,new Set(a.map(c=>c.id))),{deletedCount:o.length,deletedIds:o.map(c=>c.id)})})}removeStarterPack(t){let r=tc(t);return Re(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),i=[],s=[];for(let o of n.stickers){let a=typeof o?.hash=="string"?o.hash.toLowerCase():"";o?.isStarter||a&&r.has(a)?i.push(o):s.push(o)}return i.length===0?{removedCount:0,deletedIds:[]}:(n.stickers=s,n.seededStarter=!0,this._writeIndex(n),this._cleanupOrphanMedia(s,i),Lt(this.dataDir,new Set(s.map(o=>o.id))),{removedCount:i.length,deletedIds:i.map(o=>o.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1,recover:r=!1,inspectBuffer:n=null}={}){let i=process.platform==="win32"||process.platform==="darwin",s=c=>i?String(c||"").toLowerCase():String(c||""),o=()=>{let c=ge.existsSync(this.indexPath),l=ge.existsSync(this.mediaDir),f=ge.existsSync(this.fingerprintsPath),u=ge.existsSync(this.batchesDir),d=nn(this.dataDir),p=d.exists;if(!c&&!l&&!f&&!u&&!p)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,indexIoError:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],extMismatches:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let h=[],m=new Map;if(l)for(let N of ge.readdirSync(this.mediaDir)){if(zi(N))continue;let Z=be.join(this.mediaDir,N);try{if(ge.statSync(Z).isFile()){h.push(N);let Q=N.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(Q){let ne=Q[1].toLowerCase();m.has(ne)||m.set(ne,[]),m.get(ne).push(N)}}}catch{}}let y=!1,b=!1,x=null;if(c){let N=null;try{N=ge.readFileSync(this.indexPath,"utf8")}catch(Z){Z&&Z.code!=="ENOENT"&&(b=!0)}if(N!==null)try{let Z=JSON.parse(N);!Z||typeof Z!="object"||!Array.isArray(Z.stickers)?y=!0:x=this.readIndex({fresh:!0})}catch(Z){Z&&typeof Z.code=="string"&&Z.code!=="ENOENT"?b=!0:y=!0}}let w=!c&&!b&&h.length>0,T=x&&Array.isArray(x.stickers)?x.stickers:[],S=[],A=[],_=[],E=[],C=[],I=[],D=new Set,X=new Set;if(!y&&!b&&!w)for(let N of T){let Z="",Q=!1;try{Z=this._safeMediaFilename(N),Q=ge.existsSync(be.join(this.mediaDir,Z))}catch{Q=!1}let ne=null,te=null;if(!Q&&typeof N?.hash=="string"&&/^[a-f0-9]{64}$/i.test(N.hash)){let ue=m.get(N.hash.toLowerCase())||[];for(let Se of ue)try{let Te=Ke(ge.readFileSync(be.join(this.mediaDir,Se))),g=be.extname(Se).slice(1).toLowerCase();if(Te&&Te===g){ne=g,te=Se,Q=!0,A.push({id:N.id||"",name:N.name||"",hash:N.hash,oldExt:N.ext||"",actualExt:g});break}}catch{}}if(!Q){S.push({id:N.id||"",name:N.name||"",hash:N.hash||"",ext:N.ext||""});continue}I.push(ne?{...N,hash:N.hash.toLowerCase(),ext:ne,_repairedExt:!0,_actualFile:te,_origRecord:N}:N);let q=String(N.id||"").trim();!q||D.has(q)?E.push({id:q,name:N.name||""}):D.add(q);let H=String(N.name||""),ae="",J=!1;try{ae=Pt(H),J=!!H&&ae===H}catch{ae="",J=!1}if(J||C.push({id:q,name:H}),ae){let ue=ae.toLowerCase();X.has(ue)?_.push({id:q,name:H}):X.add(ue)}}let B=new Set,M=new Set;for(let N of I){try{B.add(s(this._safeMediaFilename(N)))}catch{}N._actualFile&&B.add(s(N._actualFile)),N.hash&&M.add(String(N.hash).toLowerCase())}let P=y||w?[]:h.filter(N=>!B.has(s(N))),G=!1,R={};if(f)try{let N=JSON.parse(ge.readFileSync(this.fingerprintsPath,"utf8"));N&&typeof N=="object"&&!Array.isArray(N)?R=N:G=!0}catch{G=!0}let F=y||w||G?[]:Object.keys(R).filter(N=>!M.has(N)),U=y||w||G?[]:Object.entries(R).filter(([N,Z])=>M.has(N)&&Z&&typeof Z=="object"&&Object.keys(Z).some(Q=>Q.startsWith("_"))).map(([N])=>N),re=[];if(u)for(let N of ge.readdirSync(this.batchesDir)){let Z=be.join(this.batchesDir,N);try{ge.statSync(Z).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(?:png|jpg|webp)$/i.test(N)||/^tag_batch_[a-z0-9_]+\.snap\.json$/i.test(N)||N.endsWith(".tmp"))&&re.push(N)}catch{}}let j=p&&d.corrupted&&!d.ioError,K=new Set(I.map(N=>N.id)),Y=y||w||!p||j||d.ioError?[]:Object.keys(d.state.items||{}).filter(N=>!K.has(N)),v={corruptedIndex:y,indexIoError:b,missingIndexWithMedia:w,corruptedFingerprints:G,corruptedUsageState:j,missingMedia:S,extMismatches:A,orphanMedia:P,staleFingerprints:F,bloatedFingerprints:U,staleUsageItems:Y,duplicateNames:_,duplicateIds:E,invalidNames:C,staleBatches:re},O=(y?1:0)+(b?1:0)+(w?1:0)+(G?1:0)+(j?1:0)+S.length+A.length+P.length+F.length+U.length+Y.length+_.length+E.length+C.length+re.length;return{empty:!1,doc:x,hasIndex:c,corruptedIndex:y,indexIoError:b,missingIndexWithMedia:w,corruptedFingerprints:G,corruptedUsageState:j,mediaFiles:h,stickers:T,keptStickers:I,fps:R,issues:v,issueCount:O}},a=()=>{let c=o(),l={removedBrokenEntries:0,removedOrphanMedia:0,recoveredOrphanMedia:0,rebuiltIndexFromMedia:0,skippedInvalidOrphans:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0},f=[];if(c.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:c.issues,repairedCounts:l,recoveredStickers:f,backupPath:null,orphanBackupDir:null};let u=null,d=null,p=!1;if((t||r)&&c.issueCount>0){let{doc:m,hasIndex:y,corruptedIndex:b,indexIoError:x,missingIndexWithMedia:w,corruptedFingerprints:T,mediaFiles:S=[],keptStickers:A,fps:_,issues:E}=c,C=m,I=T?{}:{..._||{}},D=!1,X=!1,B=()=>{if(y&&!u&&ge.existsSync(this.indexPath)){let U=new Date().toISOString().replace(/[:.]/g,"-");u=be.join(this.dataDir,`library.json.bak.${U}`),Oe(u,ge.readFileSync(this.indexPath))}};if(t&&!b&&!x&&!w&&(E.missingMedia.length>0||E.extMismatches.length>0||E.duplicateIds.length>0||E.invalidNames.length>0||E.duplicateNames.length>0)&&C){B();let re=new Set,j=new Set,K=[];for(let Y of A){let v={...Y},O=v._actualFile||null,N=v._origRecord||null,Z=!!v._repairedExt;if(delete v._repairedExt,delete v._actualFile,delete v._origRecord,O){let q=`${v.hash}.${v.ext}`;if(O!==q){let H=be.join(this.mediaDir,O),ae=be.join(this.mediaDir,q);if(!ge.existsSync(ae))try{ge.renameSync(H,ae),this._evictMediaLru(O)}catch{let J=N?{...N}:{...v};J.id&&re.add(String(J.id).trim()),J.name&&j.add(String(J.name).toLowerCase()),K.push(J);continue}}}let Q=String(v.id||"").trim();(!Q||re.has(Q))&&(v.id=`stk_${Ot.randomBytes(6).toString("hex")}`,Z=!0),re.add(v.id);let ne="";try{ne=Pt(v.name||"")}catch{ne=`sticker_${v.id.slice(-6)}`}let te=Qt(q=>j.has(q),ne);j.add(te.toLowerCase()),te!==v.name&&(v.name=te,Z=!0),Z&&(v.updatedAt=new Date().toISOString(),l.fixedMetadata++),K.push(v)}l.removedBrokenEntries=E.missingMedia.length,C.stickers=K,X=!0}let M=!b&&!x&&!w?[...E.orphanMedia]:[],P=new Set;if(C&&Array.isArray(C.stickers)){for(let U of C.stickers)if(this.hasLiveMedia(U))try{P.add(s(this._safeMediaFilename(U)))}catch{}}let G=U=>/^[a-f0-9]{64}\.(?:png|jpg|gif|webp)$/i.test(String(U||"")),R=U=>[...U].sort((re,j)=>{let K=G(re)?0:1,Y=G(j)?0:1;return K!==Y?K-Y:re.localeCompare(j)}),F=(U,re,j)=>{try{let K=ge.lstatSync(U);return!K.isFile()||K.isSymbolicLink()||K.size!==re.length?!1:at(ge.readFileSync(U))===j}catch{return!1}};if(r&&!x){let U=[];if(b||w?(B(),C=this._emptyIndex(),P.clear(),U=R(S),l.rebuiltIndexFromMedia=1,X=!0,M=[]):E.orphanMedia.length>0&&C&&(U=R(E.orphanMedia),M=[]),U.length>0&&C){let re=new Set(C.stickers.map(O=>O.id)),j=new Set(C.stickers.map(O=>String(O.name||"").toLowerCase())),K=new Set;for(let O of C.stickers)O.hash&&this.hasLiveMedia(O)&&K.add(String(O.hash).toLowerCase());let Y=Date.now(),v=0;for(let O of U){let N=be.join(this.mediaDir,O),Z;try{Z=ge.lstatSync(N)}catch{Z=null}if(!Z||!Z.isFile()||Z.isSymbolicLink()||Z.size<=0||Z.size>pt){l.skippedInvalidOrphans++,P.has(s(O))||M.push(O);continue}let Q;try{Q=ge.readFileSync(N)}catch{l.skippedInvalidOrphans++,P.has(s(O))||M.push(O);continue}let ne=Ke(Q);if(!ne){l.skippedInvalidOrphans++,P.has(s(O))||M.push(O);continue}let te=at(Q);if(K.has(te)){P.has(s(O))||M.push(O);continue}let q={width:0,height:0,animated:ne==="gif",dhash:null,fingerprint:null};if(typeof n=="function"){let g=null;try{g=n(Q)}catch{g=null}if(!g||typeof g!="object"||!(Number(g.width)>0&&Number(g.height)>0)){l.skippedInvalidOrphans++,P.has(s(O))||M.push(O);continue}q={...q,...g}}let H=`${te}.${ne}`,ae=be.join(this.mediaDir,H);if(s(O)!==s(H)&&(F(ae,Q,te)||Oe(ae,Q),this._evictMediaLru(H),F(ae,Q,te)))try{ge.unlinkSync(N),this._evictMediaLru(O)}catch{}let J=`stk_${te.slice(0,12)}`;re.has(J)&&(J=`stk_${te.slice(0,8)}_${Ot.randomBytes(2).toString("hex")}`);let ue=Qt(g=>j.has(g),`recovered_${te.slice(0,6)}`),Se=new Date(Y+v).toISOString();v++;let Te={id:J,name:ue,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",hash:te,dhash:q.dhash||null,ext:ne,animated:!!(q.animated??ne==="gif"),width:Number(q.width||0),height:Number(q.height||0),bytes:Q.length,annotated:!1,pendingTag:!0,pinned:!1,useCount:0,createdAt:Se,updatedAt:Se};C.stickers.push(Te),re.add(J),j.add(ue.toLowerCase()),K.add(te),P.add(s(H)),q.fingerprint&&(I[te]=q.fingerprint,D=!0),l.recoveredOrphanMedia++,f.push({id:J,name:ue,file:H,ext:ne}),X=!0}}}if(X&&C&&!x&&(B(),this._writeIndex(C),p=!0),t&&!x){let U=M.filter(re=>!P.has(s(re)));if(U.length>0&&!(b&&!r)&&!(w&&!r)){let re=new Date().toISOString().replace(/[:.]/g,"-");d=be.join(this.dataDir,`orphan_media.bak.${re}`),ge.mkdirSync(d,{recursive:!0});for(let j of U){let K=be.join(this.mediaDir,j),Y=be.join(d,j);try{try{ge.renameSync(K,Y)}catch{ge.copyFileSync(K,Y),ge.unlinkSync(K)}this._evictMediaLru(j),l.removedOrphanMedia++,p=!0}catch{}}}if(T){let re=new Date().toISOString().replace(/[:.]/g,"-");try{Oe(be.join(this.dataDir,`fingerprints.json.bak.${re}`),ge.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints(I),D=!1,l.resetCorruptedFingerprints=1,p=!0}else if(E.staleFingerprints.length>0||E.bloatedFingerprints.length>0){let re=new Set((C?C.stickers:A).map(j=>j.hash));for(let j of E.staleFingerprints)re.has(j)||delete I[j];this.writeFingerprints(I),D=!1,l.prunedFingerprints=E.staleFingerprints.length,l.compactedFingerprints=E.bloatedFingerprints.length,p=!0}}if(D&&(this.writeFingerprints(I),p=!0),t&&!x&&(E.corruptedUsageState||(!b&&!w||r)&&E.staleUsageItems.length>0)){let U=(b||w)&&!r?null:new Set((C?C.stickers:A).map(j=>j.id)),re=Lt(this.dataDir,U,{resetOnCorrupt:!!E.corruptedUsageState});re.resetCorrupted&&(l.resetCorruptedUsageState=1,p=!0),re.pruned>0&&(l.prunedUsageItems=re.pruned,p=!0)}if(t)for(let U of E.staleBatches)try{ge.unlinkSync(be.join(this.batchesDir,U)),l.cleanedBatches++,p=!0}catch{}}let h=(t||r)&&p?o():c;return{healthy:h.issueCount===0,hadIssues:c.issueCount>0,repaired:p,dataDir:this.dataDir,totalStickers:h.stickers.length,issueCount:h.issueCount,issues:h.issues,repairedCounts:l,recoveredStickers:f,backupPath:u,orphanBackupDir:d}};return t||r?(this._ensureDirs(),Re(this.lockPath,a)):a()}_hasExistingMediaFiles(){if(!ge.existsSync(this.mediaDir))return!1;try{for(let t of ge.readdirSync(this.mediaDir))if(!zi(t))try{if(ge.statSync(be.join(this.mediaDir,t)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(t,{lang:r,inspectBuffer:n}={}){if(!t||ge.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let i=Ye(r),s=be.join(t,"assets","demo-pack"),o=be.join(s,"manifest.json"),a=ge.existsSync(o),c=be.join(t,"assets","starter",i==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),l=be.join(t,"assets","starter","welcome_sticker.png"),f=ge.existsSync(c)?c:l;return!a&&!ge.existsSync(f)?!1:Re(this.lockPath,()=>{if(ge.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;this._ensureDirs();let u=this._emptyIndex();u.seededStarter=!0;let d=Date.now(),p=0;if(a){let w=null;try{w=JSON.parse(ge.readFileSync(o,"utf8"))}catch{}let T=Array.isArray(w?.stickers)?w.stickers:[],S={},A=!1,_=new Set,E=new Set;for(let C of T){let I=String(C?.file||"").trim();if(!I)continue;let D=be.resolve(s,I),X=be.relative(s,D);if(!X||X.startsWith("..")||be.isAbsolute(X)||!ge.existsSync(D))continue;let B=ge.readFileSync(D),M=Ke(B);if(!M)continue;let P=at(B),G=be.join(this.mediaDir,`${P}.${M}`);ge.existsSync(G)||Oe(G,B);let R=null;if(typeof n=="function")try{R=n(B)}catch{}let F=R?.width&&R?.height?{width:R.width,height:R.height}:ec(B,M),U=i==="en"&&C.name_en?C.name_en:C.name||`ice_${p+1}`,re=Qt(v=>_.has(v),U);_.add(re.toLowerCase());let j=`stk_${P.slice(0,12)}`;E.has(j)&&(j=`stk_${P.slice(0,8)}_${Ot.randomBytes(2).toString("hex")}`),E.add(j);let K=Qa(i==="en"?C.keywords_en:C.keywords,i==="en"?C.keywords:C.keywords_en),Y=new Date(d+p).toISOString();p++,u.stickers.push({id:j,name:re,category:Mt(C.category||"\u65E5\u5E38\u53CD\u5E94"),keywords:K,hash:P,dhash:R?.dhash||null,ext:M,animated:!!(R?.animated??M==="gif"),width:Number(F.width||0),height:Number(F.height||0),bytes:B.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:Y,updatedAt:Y}),R?.fingerprint&&(S[P]=R.fingerprint,A=!0)}if(u.stickers.length>0){if(this._writeIndex(u),A)try{this.writeFingerprints(S)}catch{}return!0}}if(!ge.existsSync(f))return!1;let h=ge.readFileSync(f),m=Ke(h);if(!m)return!1;let y=at(h),b=be.join(this.mediaDir,`${y}.${m}`);ge.existsSync(b)||Oe(b,h);let x=new Date().toISOString();return u.stickers.push({id:`stk_${y.slice(0,12)}`,name:i==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:i==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:y,dhash:null,ext:m,animated:!1,width:256,height:256,bytes:h.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:x,updatedAt:x}),this._writeIndex(u),!0})}};var Br=Zr(Rs(),1),Qs=Zr(Ws(),1),On=Zr(qs(),1);import pl from"node:zlib";function Tr(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function Ir(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let o=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(o))return null;n[s]=o>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),o=parseInt(s.slice(0,2),16),a=parseInt(s.slice(2,4),16),c=parseInt(s.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(a)&&!Number.isNaN(c)&&(i=[o,a,c])}return{words:n,rgb:i}}function In(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return Tr(r[0]^n[0])+Tr(r[1]^n[1])+Tr(r[2]^n[2])+Tr(r[3]^n[3])}function Mn(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,o=new Uint8Array(t*r*3);for(let a=0;a<r;a++){let c=Math.floor(a*i/r),l=Math.max(c+1,Math.floor((a+1)*i/r)),f=Math.max(1,Math.floor((l-c)/8));for(let u=0;u<t;u++){let d=Math.floor(u*n/t),p=Math.max(d+1,Math.floor((u+1)*n/t)),h=Math.max(1,Math.floor((p-d)/8)),m=0,y=0,b=0,x=0;for(let S=c;S<l;S+=f){let A=S*n;for(let _=d;_<p;_+=h){let E=A+_<<2,C=s[E+3];if(C===255)m+=s[E],y+=s[E+1],b+=s[E+2];else if(C===0)m+=255,y+=255,b+=255;else{let I=C/255,D=255*(1-I);m+=s[E]*I+D,y+=s[E+1]*I+D,b+=s[E+2]*I+D}x++}}let w=(a*t+u)*3,T=x>0?1/x:1;o[w]=Math.round(m*T),o[w+1]=Math.round(y*T),o[w+2]=Math.round(b*T)}}return o}function Ln(e){return Mn(e,16,16)}function Vs(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function Tn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function Lr(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),o=new Uint16Array(16);for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){i.fill(0),s.fill(0),o.fill(0);let l=0,f=0,u=0,d=0,p=0,h=0,m=0,y=0,b=0,x=0,w=Math.max(0,-a),T=Math.min(16,16-a),S=Math.max(0,-c),A=Math.min(16,16-c);for(let M=w;M<T;M++){let P=M+a,G=M>>2;for(let R=S;R<A;R++){let F=R+c,U=(M*16+R)*3,re=(P*16+F)*3,j=e[U],K=e[U+1],Y=e[U+2],v=t[re],O=t[re+1],N=t[re+2];u+=j,d+=K,p+=Y,h+=v,m+=O,y+=N;let Z=Math.abs(j-v),Q=Math.abs(K-O),ne=Math.abs(Y-N),te=(Z+Q+ne)/3,q=j-K,H=v-O,ae=Y-(j+K>>1),J=N-(v+O>>1),ue=(Math.abs(q-H)+Math.abs(ae-J))*.5;l+=te,f+=ue,Z+Q+ne>96&&b++;let Se=G<<2|R>>2;i[Se]+=te,s[Se]+=ue,o[Se]++,x++}}let _=l/x,E=f/x,C=Math.max(Math.abs(u-h),Math.abs(d-m),Math.abs(p-y))/x,I=b/x,D=0,X=0;for(let M=0;M<16;M++){if(o[M]<6)continue;let P=i[M]/o[M],G=s[M]/o[M];P>D&&(D=P),G>X&&(X=G)}let B=_+D*.45+E*.5+(c===0&&a===0?0:.25);(!n||B<n.score)&&(n={score:B,dx:c,dy:a,globalRgbMad:_,chromaMad:E,maxChannelMeanDiff:C,peakBlockMad:D,peakBlockChroma:X,outlierRatio:I})}return n}var Pr={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function Ks(e,t,r=Pr){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let f=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(f>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:f}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let f=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(f>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:f}}let n=e._parsedDHash||Ir(e.dhash),i=t._parsedDHash||Ir(t.dhash),s=In(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let o=e._grids||(e.grids||[]).map(Tn).filter(Boolean),a=t._grids||(t.grids||[]).map(Tn).filter(Boolean);if(o.length===0||a.length===0){if(n?.rgb&&i?.rgb){let f=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(f>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:f}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&o.length!==a.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let c=Math.min(o.length,a.length),l=null;for(let f=0;f<c;f++){let u=Lr(o[f],a[f]);if((!l||u.score>l.score)&&(l=u),u.chromaMad>r.maxChromaMad||u.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:f,dhashDist:s,metrics:u};if(u.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:f,dhashDist:s,metrics:u};if(u.peakBlockMad>r.maxPeakBlockMad||u.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:f,dhashDist:s,metrics:u};if(u.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:f,dhashDist:s,metrics:u}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:l}}var Mr=class{constructor(t=[],r=Pr){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:Ir(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:Tn(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),o=this.thresholds.maxDHashDist,a=!!s.animated,c=s.aspect||0;for(let l=0;l<this.entries.length;l++){let f=this.entries[l];if(!!f.animated!==a||c>0&&f.aspect>0&&Math.abs(c-f.aspect)/Math.max(c,f.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&f._parsedDHash&&In(s._parsedDHash,f._parsedDHash)>o)continue;let u=Ks(s,f,this.thresholds);if((u.duplicate||u.reason==="gif_keyframe_count_mismatch")&&a&&n&&(!s.fullKeyframes||!f.fullKeyframes)){if(!s.fullKeyframes&&i){let d=n(i());d&&(Object.assign(s,d),delete s._grids),this._prepare(s)}if(!f.fullKeyframes&&f._getBuffer){let d=n(f._getBuffer());d&&(Object.assign(f,d),delete f._grids),this._prepare(f)}u=Ks(s,f,this.thresholds)}if(u.duplicate)return u}return{duplicate:!1,reason:"unique"}}};var Fr=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,gl={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function ml(e){if(!Buffer.isBuffer(e)||e.length<20)throw new Error("Truncated WebP header");if(e.toString("ascii",0,4)!=="RIFF"||e.toString("ascii",8,12)!=="WEBP")throw new Error("Invalid WebP container signature");let t=e.readUInt32LE(4);if(t<13||8+t>e.length)throw new Error("Truncated WebP RIFF payload");let r=8+t,n=12,i=0,s=0,o=!1;for(;n+8<=r;){let a=e.toString("ascii",n,n+4),c=e.readUInt32LE(n+4);if(n+8+c>r)throw new Error("Truncated WebP chunk");if(a==="VP8X"){if(c<10)throw new Error("Invalid WebP VP8X chunk size");o=!!(e[n+8]&2),i=1+(e[n+12]|e[n+13]<<8|e[n+14]<<16),s=1+(e[n+15]|e[n+16]<<8|e[n+17]<<16);break}if(a==="VP8 "){if(c<10)throw new Error("Invalid WebP VP8 chunk size");if(!((e[n+8]&1)===0)||e[n+11]!==157||e[n+12]!==1||e[n+13]!==42)throw new Error("Invalid WebP VP8 keyframe header");i=e.readUInt16LE(n+14)&16383,s=e.readUInt16LE(n+16)&16383;break}if(a==="VP8L"){if(c<5||e[n+8]!==47)throw new Error("Invalid WebP VP8L header");let l=e.readUInt32LE(n+9);i=(l&16383)+1,s=(l>>14&16383)+1;break}n+=8+c+(c&1)}if(i<=0||s<=0||i>lt||s>lt||i*s>Dr)throw new Error("Invalid or oversized WebP dimensions");return{width:i,height:s,animated:o}}function yl(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let o=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let a=0;a<8;a++){let c=o+Math.min(t-1,Math.floor((a+.5)*t/8))<<2;n[i++]=e[c],n[i++]=e[c+1],n[i++]=e[c+2]}}return n}function Pn(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function eo(e,t,r,n=0){if(!e||typeof e!="object")throw new Error(`Invalid GIF frame metadata at frame ${n}`);let{x:i,y:s,width:o,height:a}=e;if(!Number.isInteger(i)||!Number.isInteger(s)||!Number.isInteger(o)||!Number.isInteger(a)||i<0||s<0||o<=0||a<=0||i+o>t||s+a>r)throw new Error(`GIF frame ${n} bounds exceed canvas dimensions (out of bounds)`)}function Xs(e,t,r,n,i,s,o,a,c,l,f){let u=e.frameInfo(t);eo(u,r,n,t),u.disposal===3&&o.set(i);let{x:d,y:p,width:h,height:m}=u,y=Math.min(r,d+h),b=Math.min(n,p+m);if(h===r&&m===n)c.fill(0);else for(let x=p;x<b;x++)c.fill(0,x*r+d,x*r+y);e.decodeAndBlitFrameRGBA(t,a);for(let x=p;x<b;x++){let w=x*r;for(let T=d;T<y;T++){let S=w+T;a[(S<<2)+3]>0&&(s[S]=c[S])}}if(f(u),u.disposal===2){let x=u.transparent_index===null||u.transparent_index<0?l:0;for(let w=p;w<b;w++)s.fill(x,w*r+d,w*r+y)}else u.disposal===3&&i.set(o)}function xl(e){if(!Fr||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}var lt=16384,Dr=36e6,bl=1e3,Js=16e7;function wl(e){if(!Buffer.isBuffer(e)||e.length<29)throw new Error("Truncated PNG header");if(e.readUInt32BE(8)!==13||e.toString("ascii",12,16)!=="IHDR")throw new Error("Invalid PNG header (missing IHDR)");return{width:e.readUInt32BE(16),height:e.readUInt32BE(20),bitDepth:e[24],colorType:e[25],compression:e[26],filter:e[27],interlace:e[28]}}var Zs=[[0,8,0,8],[4,8,0,8],[0,4,4,8],[2,4,0,4],[0,2,2,4],[1,2,0,2],[0,1,1,2]];function vl(e,t,r,n){let s=r*(n===6?4:n===2?3:n===4?2:1),o=0;for(let a=0;a<Zs.length;a++){let[c,l,f,u]=Zs[a],d=e>c?Math.ceil((e-c)/l):0,p=t>f?Math.ceil((t-f)/u):0;d>0&&p>0&&(o+=p*(1+Math.ceil(d*s/8)))}return o}function Sl(e,t){let{width:r,height:n,bitDepth:i,colorType:s,compression:o,filter:a,interlace:c}=t;if(o!==0||a!==0||c!==0&&c!==1)throw new Error("Unsupported or invalid PNG IHDR parameters");let l=s===0?[1,2,4,8,16]:s===3?[1,2,4,8]:s===2||s===4||s===6?[8,16]:null;if(!l||!l.includes(i))throw new Error("Invalid PNG bit depth or color type");let f=8,u=0,d=0,p=!1,h=c===1?[]:null;for(;f<e.length;){if(f+8>e.length)throw new Error("Truncated PNG chunk header");let m=e.readUInt32BE(f),y=e.toString("ascii",f+4,f+8);if(m>2147483647||f+12+m>e.length)throw new Error(`Truncated PNG ${y} chunk`);if(y==="IHDR"){if(u++,u>1)throw new Error("Invalid PNG: duplicate IHDR chunk");if(f!==8||m!==13)throw new Error("Invalid PNG: misplaced or malformed IHDR chunk")}else if(y==="IDAT")d++,h&&m>0&&h.push(e.subarray(f+8,f+8+m));else if(y==="IEND"){if(m!==0)throw new Error("Invalid PNG IEND chunk");p=!0;break}f+=12+m}if(u!==1||d===0||!p)throw new Error("Corrupted PNG chunk structure");if(c===1){let m=vl(r,n,i,s),y=Math.min(Dr*8+lt*8,Math.max(64,m+64));if(m>y)throw new Error("Adam7 PNG uncompressed size exceeds safety limit");let b=h.length===1?h[0]:Buffer.concat(h),x;try{x=pl.inflateSync(b,{maxOutputLength:y})}catch(w){throw w?.code==="ERR_BUFFER_TOO_LARGE"?new Error("Adam7 PNG uncompressed payload exceeds safety limit"):w}if(x.length<m)throw new Error("Truncated Adam7 PNG image data")}}function kl(e){if(!Buffer.isBuffer(e)||e.length<24)return null;let t=e.toString("ascii",0,6);if(t!=="GIF87a"&&t!=="GIF89a")return null;let r=13,n=e[10];if(n&128&&(r+=3*(1<<(n&7)+1)),r>=e.length)return null;let i=s=>{let o=s;for(;o<e.length;){let a=e[o++];if(a===0)return o;o+=a}return-1};for(;r<e.length;){let s=e[r];if(s===33){if(r+2>=e.length)return null;let o=i(r+2);if(o<0)return null;r=o}else if(s===44){if(r+10>=e.length)return null;let o=e[r+9],a=r+10;if(o&128&&(a+=3*(1<<(o&7)+1)),a>=e.length)return null;a++;let c=i(a);return c<0||c>e.length?null:Buffer.concat([e.subarray(0,c),Buffer.from([59])])}else return null}return null}function El(e,t=3,{densePeaks:r=!1,salvageFirstFrame:n=!1}={}){let i;try{i=new On.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength))}catch(B){if(n){let M=kl(e);if(M)i=new On.GifReader(new Uint8Array(M.buffer,M.byteOffset,M.byteLength)),e=M;else throw B}else throw B}let{width:s,height:o}=i;if(s<=0||o<=0||s>lt||o>lt||s*o>16e6)throw new Error("GIF dimensions exceed safety limit");let a=xl(e),c=i.numFrames();if(c<=0)throw new Error("GIF contains no frames");if(c>bl)throw new Error("GIF frame count exceeds safety limit");let l=Math.max(1,Math.min(c,Math.floor(Js/Math.max(1,s*o)))),f=!!(r&&l>1&&s*o*c<=Js),u=0;for(let B=0;B<c;B++){let M=i.frameInfo(B);n||eo(M,s,o,B);let P=M?.delay||0;u+=(P>0?P:6)*10}let d=s*o>5e5?6:12,p;if(t<=1||l<=1)p=[0];else if(l<=(f?s*o>5e5?6:16:t))p=Array.from({length:l},(B,M)=>M);else{let B=f?Math.min(l,d):Math.min(l,t>=3?6:t),M=new Set([0]);for(let P=1;P<B;P++)M.add(f?Math.min(l-1,Math.round(P*(l-1)/B)):Math.min(l-1,Math.floor(P*l/B)));p=Array.from(M).sort((P,G)=>P-G)}let h=!n&&l>1?l<=3?l-1:Math.min(l-1,Math.floor(5*l/6)):0,m=f&&l>1?l-1:Math.min(l-1,Math.max(h,...p)),y=new Uint8Array(s*o*4),b=new Uint32Array(y.buffer),x=new Uint8Array(s*o*4),w=new Uint8Array(s*o*4),T=new Uint32Array(w.buffer),S=new Set(p),A=[],_=f&&l>1,E=_?l:0,C=_?new Array(E):null,I=_?new Float64Array(E):null,D=_?new Float64Array(E):null,X=!1;for(let B=0;B<=m;B++)try{Xs(i,B,s,o,y,b,x,w,T,a,M=>{if(_){let P=yl(y,s,o);C[B]=P;let G=M.delay||0;I[B]=(G>0?G:6)*10,D[B]=B>0?Pn(P,C[B-1]):0}S.has(B)&&A.push({width:s,height:o,frameIdx:B,stepMad:_?D[B]:0,dwellRatio:1,data:new Uint8Array(y)})})}catch(M){if(n&&B>0&&A.length>0){X=!0;break}throw M}if(_&&!X&&C.length>1){let B=Math.max(1,Math.floor(E/48)),M=[];for(let F=0;F<E;F+=B)M.push(F);let P=u/c||60,G=new Float64Array(E),R=new Array(E);for(let F=0;F<E;F++){let U=0,re=C[F];for(let v=0;v<M.length;v++){let O=M[v];Pn(re,C[O])<5&&(U+=I[O]*B)}let j=Math.max(1,U/P);G[F]=j;let K=F>0?Pn(re,C[0]):0,Y=1/(1+Math.max(0,D[F]-2.2)*.14);R[F]={idx:F,diff0:K,stepMad:D[F],dwellRatio:j,score:K*Y*Math.min(2.6,Math.sqrt(j))}}for(let F of A)typeof F.frameIdx=="number"&&F.frameIdx>=0&&F.frameIdx<E&&(F.dwellRatio=G[F.frameIdx]);if(E>16){let F=Math.max(2,Math.floor(E/10)),U=[],re=R.slice(1).filter(j=>j&&j.diff0>=3.5).sort((j,K)=>K.score-j.score);for(let j of re){if(U.length>=4)break;S.has(j.idx)||U.some(K=>Math.abs(K.idx-j.idx)<F)||U.push(j)}if(U.length>0){let j=new Map(U.map(Y=>[Y.idx,Y])),K=Math.min(l-1,Math.max(...j.keys()));b.fill(0),x.fill(0);for(let Y=0;Y<=K;Y++)Xs(i,Y,s,o,y,b,x,w,T,a,()=>{let v=j.get(Y);v&&A.push({width:s,height:o,frameIdx:Y,stepMad:v.stepMad||0,dwellRatio:v.dwellRatio||1,data:new Uint8Array(y)})});A.sort((Y,v)=>(Y.frameIdx??0)-(v.frameIdx??0))}}}return{width:s,height:o,animated:c>1,frameCount:c,durationMs:u,samples:A}}function Bn(e,{maxGifSamples:t=3,densePeaks:r=!1,salvageFirstFrame:n=!1}={}){let i=Ke(e);if(!i)throw new Error("Unsupported image format");if(i==="png"){let s=wl(e),{width:o,height:a}=s;if(o<=0||a<=0||o>lt||a>lt||o*a>Dr)throw new Error("PNG dimensions exceed safety limit");Sl(e,s);let c=Br.PNG.sync.read(e);return{ext:i,width:c.width,height:c.height,animated:!1,samples:[{width:c.width,height:c.height,data:c.data}]}}if(i==="jpg"){let s=Qs.default.decode(e,{useTArray:!0,formatAsRGBA:!0,maxResolutionInMP:36,maxMemoryUsageInMB:192});if(!s||s.width<=0||s.height<=0||s.width>lt||s.height>lt||s.width*s.height>Dr)throw new Error("JPEG dimensions exceed safety limit");return{ext:i,width:s.width,height:s.height,animated:!1,samples:[{width:s.width,height:s.height,data:s.data}]}}if(i==="gif")return{ext:i,...El(e,t,{densePeaks:r,salvageFirstFrame:n})};if(i==="webp")return{ext:i,...ml(e),samples:[]};throw new Error(`Unknown image format: ${i}`)}function _l(e){let t=Mn(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let u=0;u<81;u++){let d=t[u*3],p=t[u*3+1],h=t[u*3+2];n+=d,i+=p,s+=h,r[u]=.299*d+.587*p+.114*h}let o=0,a=0,c=0,l=0;for(let u=0;u<8;u++)for(let d=0;d<8;d++){let p=u*8+d,h=r[u*9+d]>r[u*9+d+1]?1:0,m=r[u*9+d]>r[(u+1)*9+d]?1:0;p<32?(o=(o<<1|h)>>>0,c=(c<<1|m)>>>0):(a=(a<<1|h)>>>0,l=(l<<1|m)>>>0)}let f=[n/81,i/81,s/81].map(u=>Math.max(0,Math.min(255,Math.round(u))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+a.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+":"+f}function At(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=Ke(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=Bn(e,{maxGifSamples:i}),o=s.samples.length>0?_l(s.samples[0]):null,a=null;if(t&&s.samples.length>0){let c=[];for(let l of s.samples){let f=Ln(l);f&&c.push(Vs(f))}a={dhash:o,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:c}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:o,fingerprint:a}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Fe(e,t,r,n,i,s,o,a,c,l=255){let f=Math.max(0,r),u=Math.max(0,n),d=Math.min(e.width,r+i),p=Math.min(e.height,n+s);if(!(f>=d||u>=p)){if(Fr&&t){let h=(l<<24|c<<16|a<<8|o)>>>0;for(let m=u;m<p;m++){let y=m*e.width;t.fill(h,y+f,y+d)}return}for(let h=u;h<p;h++)for(let m=f;m<d;m++){let y=h*e.width+m<<2;e.data[y]=o,e.data[y+1]=a,e.data[y+2]=c,e.data[y+3]=l}}}function to(e,t,r,n,i,s,o,a,c,l){Fe(e,t,r,n,i,o,a,c,l),Fe(e,t,r,n+s-o,i,o,a,c,l),Fe(e,t,r,n,o,s,a,c,l),Fe(e,t,r+i-o,n,o,s,a,c,l)}function Nr(e,t,r,n,i,s,o,a,c){let l=n;for(let f of r){let u=gl[f];if(!u){l+=4*s;continue}for(let d=0;d<u.length;d++){let p=u[d];for(let h=0;h<p.length;h++)p[h]==="1"&&Fe(e,t,l+h*s,i+d*s,s,s,o,a,c)}l+=6*s}}function ro(e,t,r,n,i,s,{exactFit:o=!1}={}){if(!t||!t.width||!t.height)return;let a=t.width,c=t.height,l=t.data,f=e.data,u=e.width,d,p,h,m;if(o)d=Math.max(1,i),p=Math.max(1,s),h=r,m=n;else{let A=Math.min(i/a,s/c);d=Math.max(1,Math.round(a*A)),p=Math.max(1,Math.round(c*A)),h=r+Math.floor((i-d)/2),m=n+Math.floor((s-p)/2)}let y=new Int32Array(d),b=new Int32Array(d),x=new Float32Array(d),w=a-1,T=c-1;for(let A=0;A<d;A++){let _=(A+.5)*a/d-.5,E=_<0?0:_>w?w:_|0,C=E<w?E+1:w;y[A]=E<<2,b[A]=C<<2,x[A]=_<0||_>w?0:_-E}let S=a<<2;for(let A=0;A<p;A++){let _=(A+.5)*c/p-.5,E=_<0?0:_>T?T:_|0,C=E<T?E+1:T,I=_<0||_>T?0:_-E,D=1-I,X=E*S,B=C*S,M=(m+A)*u+h<<2;for(let P=0;P<d;P++,M+=4){let G=x[P],R=1-G,F=R*D,U=G*D,re=R*I,j=G*I,K=y[P],Y=b[P],v=X+K,O=X+Y,N=B+K,Z=B+Y,Q=l[v+3],ne=l[O+3],te=l[N+3],q=l[Z+3];if(Q===255&&ne===255&&te===255&&q===255){let H=l[v]*F+l[O]*U+l[N]*re+l[Z]*j,ae=l[v+1]*F+l[O+1]*U+l[N+1]*re+l[Z+1]*j,J=l[v+2]*F+l[O+2]*U+l[N+2]*re+l[Z+2]*j;f[M]=H+.5|0,f[M+1]=ae+.5|0,f[M+2]=J+.5|0,f[M+3]=255}else{let H=F*Q,ae=U*ne,J=re*te,ue=j*q,Se=H+ae+J+ue;if(Se>0){let Te=1-Se/255,g=(l[v]*H+l[O]*ae+l[N]*J+l[Z]*ue)/255,k=(l[v+1]*H+l[O+1]*ae+l[N+1]*J+l[Z+1]*ue)/255,V=(l[v+2]*H+l[O+2]*ae+l[N+2]*J+l[Z+2]*ue)/255;f[M]=g+f[M]*Te+.5|0,f[M+1]=k+f[M+1]*Te+.5|0,f[M+2]=V+f[M+2]*Te+.5|0}f[M+3]=255}}}}function no(e,t,r,n,i,s,o=10){let a=Math.max(0,r),c=Math.max(0,n),l=Math.min(e.width,r+i),f=Math.min(e.height,n+s);if(Fr&&t){for(let p=c;p<f;p++){let h=Math.floor((p-n)/o),m=p*e.width;for(let y=a;y<l;){let b=Math.floor((y-r)/o),x=Math.min(l,r+(b+1)*o);t.fill((h+b&1)===0?4294110956:4293058268,m+y,m+x),y=x}}return}for(let u=c;u<f;u++){let d=Math.floor((u-n)/o);for(let p=a;p<l;p++){let h=(d+Math.floor((p-r)/o)&1)===0?236:220,m=u*e.width+p<<2;e.data[m]=h,e.data[m+1]=h+2,e.data[m+2]=h+6,e.data[m+3]=255}}}function Al(e){let t=0,r=0;for(let n=0;n<16;n++)for(let i=0;i<16;i++){let s=(n*16+i)*3;if(i+1<16){let o=s+3;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}if(n+1<16){let o=s+48;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}}return r>0?t/r:0}function Cl(e,t=3){if(!e||e.length<=1)return{frames:e||[],heroIndex:0,hasMotion:!1};let r=e.map(h=>Ln(h)),n=r.map(Al),i=Math.max(...n),s=e.map((h,m)=>{let y=Number(h.stepMad||0),b=Math.max(1,Number(h.dwellRatio||1)),x=i>=6&&n[m]<3?.05:1;return 1/(1+Math.max(0,y-2.2)*.14)*Math.min(2.6,Math.sqrt(b))*x}),o=0;if(n[0]<3&&i>=6){let h=Math.min(6,i*.45),m=n.findIndex(y=>y>=h);m>0&&(o=m)}let a=0,c=o===0?1:0,l=-1;for(let h=0;h<e.length;h++){if(h===o)continue;let m=Lr(r[o],r[h],{shiftRange:0}),y=m.globalRgbMad+m.peakBlockMad*.5;y>a&&(a=y);let b=y*s[h];b>l&&(l=b,c=h)}if(a<4.5){let h=o,m=-1;for(let y=0;y<e.length;y++){let b=n[y]*s[y];b>m&&(m=b,h=y)}return{frames:[e[h]],heroIndex:0,hasMotion:!1}}let f=[o,c],u=Math.min(t,e.length);for(;f.length<u;){let h=-1,m=-1,y=0;for(let b=0;b<e.length;b++){if(f.includes(b))continue;let x=1/0;for(let T of f){let S=Lr(r[T],r[b],{shiftRange:0}),A=S.globalRgbMad+S.peakBlockMad*.4;A<x&&(x=A)}let w=x*s[b];w>m&&(m=w,y=x,h=b)}if(h===-1||y<3.6)break;f.push(h)}f.sort((h,m)=>h-m);let d=0,p=-1;for(let h=0;h<f.length;h++){let m=f[h],y=n[m]*s[m];y>p&&(p=y,d=h)}return{frames:f.map(h=>e[h]),heroIndex:d,hasMotion:!0}}function Or(e,t,r,n,i,s,o,a,c){no(e,t,i,s,o,a,c.tile),to(e,t,i,s,o,a,1,c.borderR??148,c.borderG??163,c.borderB??184),ro(e,r,i+c.padX,s+c.padTop,o-c.padX*2,a-c.padTop-c.padX),Fe(e,t,i+2,s+2,c.pillW,c.pillH,c.pillBgR??15,c.pillBgG??23,c.pillBgB??42,255),Nr(e,t,`F${n+1}`,i+c.pillTextX,s+c.pillTextY,1,248,250,252),c.drawArrow&&Nr(e,t,">",i+o+2,s+Math.floor((a-c.arrowOff)/2),2,244,63,94)}function io(e,{cellSize:t=400,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let y of e){let b=null;try{b=Bn(y.buffer,{maxGifSamples:4,densePeaks:!0})}catch{let x=Ke(y.buffer);if(x==="webp"){s.push(y);continue}if(x==="gif")try{b=Bn(y.buffer,{maxGifSamples:1,densePeaks:!1,salvageFirstFrame:!0})}catch{}}if(b)if(b.samples.length>0){let x=b.animated?Cl(b.samples,3):{frames:[b.samples[0]],heroIndex:0,hasMotion:!1};b.samples=x.frames;let w=x.heroIndex||0;i.push({...y,decoded:b,displayFrames:x.frames,heroIndex:w,heroFrame:x.frames[w]||x.frames[0]||null,hasMotion:x.hasMotion})}else Ke(y.buffer)==="webp"&&s.push(y)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let o=Math.min(r,i.length),a=Math.ceil(i.length/o),c=38,l=Math.max(240,t),f=Math.round(l*.94)+c,u=n+o*(l+n),d=n+a*(f+n),p=new Br.PNG({width:u,height:d}),h=Fr&&p.data.byteOffset%4===0?new Uint32Array(p.data.buffer,p.data.byteOffset,p.data.byteLength>>2):null;return Fe(p,h,0,0,u,d,241,245,249,255),i.forEach((y,b)=>{let x=b+1;y.cellNumber=x;let w=n+b%o*(l+n),T=n+Math.floor(b/o)*(f+n);Fe(p,h,w,T,l,f,255,255,255,255),to(p,h,w,T,l,f,2,203,213,225),Fe(p,h,w+2,T+2,l-4,c-2,248,250,252,255),Fe(p,h,w+2,T+c,l-4,1,226,232,240,255);let S=`#${x}`;Fe(p,h,w+8,T+6,S.length*18+14,26,37,99,235,255),Nr(p,h,S,w+15,T+9,3,255,255,255);let A=y.displayFrames||y.decoded.samples,_=!!(y.hasMotion&&A.length>1),E=w+8,C=T+c+7,I=l-16,D=f-c-14;if(_){let X=A.length>=3?"GIF 1>2>3":"GIF 1>2",B=X.length*12+12;Fe(p,h,w+l-B-8,T+7,B,24,219,39,119,255),Nr(p,h,X,w+l-B-2,T+12,2,255,255,255),Fe(p,h,E,C,I,D,30,41,59,255);for(let K=E+8;K<E+I-10;K+=18)Fe(p,h,K,C+3,8,5,226,232,240,255),Fe(p,h,K,C+D-8,8,5,226,232,240,255);let M=E+6,P=C+12,G=I-12,R=D-24,F=Math.min(A.length-1,Math.max(0,Number(y.heroIndex||0))),U=A[F]||A[0];if((U&&U.height>0?U.width/U.height:1.5)<1.32){let Y=Math.max(76,Math.round((G-8)*.285)),v=G-Y-8,O=M+v+8;Or(p,h,U,F,M,P,v,R,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let N=8,Z=Math.floor((R-N*(A.length-1))/A.length);A.forEach((Q,ne)=>{let te=ne===F,q=P+ne*(Z+N);if(Or(p,h,Q,ne,O,q,Y,Z,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:te?217:15,pillBgG:te?119:23,pillBgB:te?6:42,borderR:te?245:148,borderG:te?158:163,borderB:te?11:184,drawArrow:!1}),ne<A.length-1){let H=O+Math.floor(Y/2),ae=q+Z+2;Fe(p,h,H-4,ae,9,2,248,250,252,255),Fe(p,h,H-2,ae+2,5,2,248,250,252,255),Fe(p,h,H,ae+4,1,1,248,250,252,255)}})}else{let Y=Math.round((R-8)*.64),v=P+Y+8,O=Math.max(48,R-Y-8);Or(p,h,U,F,M,P,G,Y,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let N=12,Z=Math.floor((G-N*(A.length-1))/A.length);A.forEach((Q,ne)=>{let te=ne===F;Or(p,h,Q,ne,M+ne*(Z+N),v,Z,O,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:te?217:15,pillBgG:te?119:23,pillBgB:te?6:42,borderR:te?245:148,borderG:te?158:163,borderB:te?11:184,arrowOff:12,drawArrow:ne<A.length-1})})}}else no(p,h,E,C,I,D,10),ro(p,A[0],E+4,C+4,I-8,D-8)}),{pngBuffer:Br.PNG.sync.write(p,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}import Ql from"node:crypto";import We from"node:fs";import Pe from"node:path";import{createRequire as Tl}from"module";var Il=Tl("/"),jt,Ml,Ll;try{jt=Il("worker_threads"),Ml=jt.Worker,Ll=jt.isMarkedAsUntransferable}catch{}var Ce=Uint8Array,He=Uint16Array,Wn=Int32Array,Ur=new Ce([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jr=new Ce([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Un=new Ce([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),fo=function(e,t){for(var r=new He(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new Wn(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},jt=fo(Ur,2),uo=jt.b,jn=jt.r;uo[28]=258,jn[258]=28;var ho=fo(jr,0),Pl=ho.b,so=ho.r,$n=new He(32768);for(_e=0;_e<32768;++_e)ft=(_e&43690)>>1|(_e&21845)<<1,ft=(ft&52428)>>2|(ft&13107)<<2,ft=(ft&61680)>>4|(ft&3855)<<4,$n[_e]=((ft&65280)>>8|(ft&255)<<8)>>1;var ft,_e,st=(function(e,t,r){for(var n=e.length,i=0,s=new He(t);i<n;++i)e[i]&&++s[e[i]-1];var o=new He(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(r){a=new He(1<<t);var c=15-t;for(i=0;i<n;++i)if(e[i])for(var l=i<<4|e[i],f=t-e[i],u=o[e[i]-1]++<<f,d=u|(1<<f)-1;u<=d;++u)a[$n[u]>>c]=l}else for(a=new He(n),i=0;i<n;++i)e[i]&&(a[i]=$n[o[e[i]-1]++]>>15-e[i]);return a}),wt=new Ce(288);for(_e=0;_e<144;++_e)wt[_e]=8;var _e;for(_e=144;_e<256;++_e)wt[_e]=9;var _e;for(_e=256;_e<280;++_e)wt[_e]=7;var _e;for(_e=280;_e<288;++_e)wt[_e]=8;var _e,ir=new Ce(32);for(_e=0;_e<32;++_e)ir[_e]=5;var _e,Ol=st(wt,9,0),Bl=st(wt,9,1),Dl=st(ir,5,0),Nl=st(ir,5,1),Dn=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},et=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},Nn=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},Yn=function(e){return(e+7)/8|0},$t=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new Ce(e.subarray(t,r))};var Fl=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Le=function(e,t,r){var n=new Error(t||Fl[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Le),!r)throw n;return n},Rl=function(e,t,r,n){var i=e.length,s=n?n.length:0,o=i*8,a=!r,c=t.i,l=a||c!=2,f=t.f||0,u=t.p||0,d=t.b||0,p=t.l,h=t.d,m=t.m,y=t.n;if(!i||f&&!p)return a?new Ce(0):r.subarray(0,t.b||0);a&&(r=new Ce(i*3));var b=function(q){var H=r.length;if(q>H){var ae=new Ce(Math.max(H*2,q));ae.set(r),r=ae}};do{if(!p){f=et(e,u,1);var x=et(e,u+1,3);if(u+=3,x)if(x==1)p=Bl,h=Nl,m=9,y=5;else if(x==2){var A=et(e,u,31)+257,_=et(e,u+10,15)+4,E=A+et(e,u+5,31)+1;u+=14;for(var C=new Ce(E),I=new Ce(19),D=0;D<_;++D)I[Un[D]]=et(e,u+D*3,7);u+=_*3;for(var X=Dn(I),B=(1<<X)-1,M=st(I,X,1),D=0;D<E;){var P=M[et(e,u,B)];u+=P&15;var w=P>>4;if(w<16)C[D++]=w;else{var G=0,R=0;for(w==16?(R=3+et(e,u,3),u+=2,G=C[D-1]):w==17?(R=3+et(e,u,7),u+=3):w==18&&(R=11+et(e,u,127),u+=7);R--;)C[D++]=G}}var F=C.subarray(0,A),U=C.subarray(A);m=Dn(F),y=Dn(U),p=st(F,m,1),h=st(U,y,1)}else Le(1);else{var w=Yn(u)+4,T=e[w-4]|e[w-3]<<8,S=w+T;if(S>i){c&&Le(0);break}l&&b(d+T),r.set(e.subarray(w,Math.min(S,w+r.length-d)),d),t.b=d+=T,t.p=u=S*8,t.f=f;continue}if(u>o){c&&Le(0);break}}l&&b(d+131072);for(var re=(1<<m)-1,j=(1<<y)-1,K=u;;K=u){var G=p[Nn(e,u)&re],Y=G>>4;if(u+=G&15,u>o){c&&Le(0);break}if(G||Le(2),Y<256)r[d++]=Y;else if(Y==256){K=u,p=null;break}else{var v=Y-254;if(Y>264){var D=Y-257,O=Ur[D];v=et(e,u,(1<<O)-1)+uo[D],u+=O}var N=h[Nn(e,u)&j],Z=N>>4;N||Le(3),u+=N&15;var U=Pl[Z];if(Z>3){var O=jr[Z];U+=Nn(e,u)&(1<<O)-1,u+=O}if(u>o){c&&Le(0);break}l&&b(d+131072);var Q=d+v;if(d<U){var ne=s-U,te=Math.min(U,Q);for(ne+d<0&&Le(3);d<te;++d)r[d]=n[ne+d]}for(;d<Q;++d)r[d]=r[d-U]}}t.l=p,t.p=K,t.b=d,t.f=f,p&&(f=1,t.m=m,t.d=h,t.n=y)}while(!f&&(l||d<r.length));return d!=r.length&&a?$t(r,0,d):r.subarray(0,d)},ut=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},tr=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},Fn=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var o=i&&r[0].s,a=new Ce(o+1);return a[o]=1,{t:a,l:1}}r.sort(function(A,_){return A.f-_.f}),r.push({s:-1,f:25001});var c=r[0],l=r[1],f=0,u=1,d=2;for(r[0]={s:-1,f:c.f+l.f,l:c,r:l};u!=i-1;)c=r[r[f].f<r[d].f?f++:d++],l=r[f!=u&&r[f].f<r[d].f?f++:d++],r[u++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=s[0].s,n=1;n<i;++n)s[n].s>p&&(p=s[n].s);var h=new He(p+1),m=Gn(r[u-1],h,0);if(m>t){var n=0,y=0,b=m-t,x=1<<b;for(s.sort(function(_,E){return h[E.s]-h[_.s]||_.f-E.f});n<i;++n){var w=s[n].s;if(h[w]>t)y+=x-(1<<m-h[w]),h[w]=t;else break}for(y>>=b;y>0;){var T=s[n].s;h[T]<t?y-=1<<t-h[T]++-1:++n}for(;n>=0&&y;--n){var S=s[n].s;h[S]==t&&(--h[S],++y)}m=t}return{t:new Ce(h),l:m}},Gn=function(e,t,r){return e.s==-1?Math.max(Gn(e.l,t,r+1),Gn(e.r,t,r+1)):t[e.s]=r},oo=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new He(++t),n=0,i=e[0],s=1,o=function(c){r[n++]=c},a=1;a<=t;++a)if(e[a]==i&&a!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=e[a]}return{c:r.subarray(0,n),n:t}},rr=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},po=function(e,t,r){var n=r.length,i=Yn(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},ao=function(e,t,r,n,i,s,o,a,c,l,f){ut(t,f++,r),++i[256];for(var u=Fn(i,15),d=u.t,p=u.l,h=Fn(s,15),m=h.t,y=h.l,b=oo(d),x=b.c,w=b.n,T=oo(m),S=T.c,A=T.n,_=new He(19),E=0;E<x.length;++E)++_[x[E]&31];for(var E=0;E<S.length;++E)++_[S[E]&31];for(var C=Fn(_,7),I=C.t,D=C.l,X=19;X>4&&!I[Un[X-1]];--X);var B=l+5<<3,M=rr(i,wt)+rr(s,ir)+o,P=rr(i,d)+rr(s,m)+o+14+3*X+rr(_,I)+2*_[16]+3*_[17]+7*_[18];if(c>=0&&B<=M&&B<=P)return po(t,f,e.subarray(c,c+l));var G,R,F,U;if(ut(t,f,1+(P<M)),f+=2,P<M){G=st(d,p,0),R=d,F=st(m,y,0),U=m;var re=st(I,D,0);ut(t,f,w-257),ut(t,f+5,A-1),ut(t,f+10,X-4),f+=14;for(var E=0;E<X;++E)ut(t,f+3*E,I[Un[E]]);f+=3*X;for(var j=[x,S],K=0;K<2;++K)for(var Y=j[K],E=0;E<Y.length;++E){var v=Y[E]&31;ut(t,f,re[v]),f+=I[v],v>15&&(ut(t,f,Y[E]>>5&127),f+=Y[E]>>12)}}else G=Ol,R=wt,F=Dl,U=ir;for(var E=0;E<a;++E){var O=n[E];if(O>255){var v=O>>18&31;tr(t,f,G[v+257]),f+=R[v+257],v>7&&(ut(t,f,O>>23&31),f+=Ur[v]);var N=O&31;tr(t,f,F[N]),f+=U[N],N>3&&(tr(t,f,O>>5&8191),f+=jr[N])}else tr(t,f,G[O]),f+=R[O]}return tr(t,f,G[256]),f+R[256]},Ul=new Wn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),nr=new Ce(0),jl=function(e,t,r,n,i,s){var o=s.z==null?e.length:s.z,a=new Ce(n+o+5*(1+Math.ceil(o/7e3))+i),c=a.subarray(n,a.length-i),l=s.l,f=(s.r||0)&7,u=s.w||0;if(t){f&&(c[0]=s.r>>3);for(var d=Ul[t-1],p=d>>13,h=d&8191,m=(1<<r)-1,y=s.p||new He(32768),b=s.h||new He(m+1),x=Math.ceil(r/3),w=2*x,T=function(ue){return(e[ue]^e[ue+1]<<x^e[ue+2]<<w)&m},S=new Wn(25e3),A=new He(288),_=new He(32),E=0,C=0,I=s.i||0,D=0,X=u;I+2<o;++I){var B=T(I),M=I&32767,P=b[B];if(y[M]=P,b[B]=M,u<=I){var G=o-I;if((E>7e3||D>24576)&&(G>423||!l)){f=ao(e,c,0,S,A,_,C,D,X,I-X,f),D=E=C=0,X=I;for(var R=0;R<286;++R)A[R]=0;for(var R=0;R<30;++R)_[R]=0}var F=2,U=0,re=h,j=M-P&32767;if(G>2&&B==T(I-j))for(var K=Math.min(p,G)-1,Y=Math.min(32767,I),v=Math.min(258,G);j<=Y&&--re&&M!=P;){if(e[I+F]==e[I+F-j]){for(var O=0;O<v&&e[I+O]==e[I+O-j];++O);if(O>F){if(F=O,U=j,O>K)break;for(var N=Math.min(j,O-2),Z=0,R=0;R<N;++R){var Q=I-j+R&32767,ne=y[Q],te=Q-ne&32767;te>Z&&(Z=te,P=Q)}}}M=P,P=y[M],j+=M-P&32767}if(U){S[D++]=268435456|jn[F]<<18|so[U];var q=jn[F]&31,H=so[U]&31;C+=Ur[q]+jr[H],++A[257+q],++_[H],u=I+F,++E}else S[D++]=e[I],++A[e[I]]}}for(I=Math.max(I,u);I<o;++I)S[D++]=e[I],++A[e[I]];f=ao(e,c,l,S,A,_,C,D,X,I-X,f),l||(s.r=f&7|c[f/8|0]<<3,f-=7,s.h=b,s.p=y,s.i=I)}else{for(var ae=Math.max(o,u+l),I=u;I<ae;I+=65535){var J=I+65535;J>=o&&(c[f/8|0]=l,J=o),f=po(c,f+1,e.subarray(I,J))}s.i=o}return $t(a,0,n+Yn(f)+i)},$l=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),Gl=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=$l[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var zl=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new Ce(s.length+e.length);o.set(s),o.set(e,s.length),e=o,i.w=s.length}return jl(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},qn=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var Ut=function(e,t){return e[t]|e[t+1]<<8},Ct=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Rn=function(e,t){return Ct(e,t)+Ct(e,t+4)*4294967296},De=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},bt=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function Hl(e,t){return zl(e,t||{},0,0)}var Wl=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new Ce(32768),this.p=new Ce(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Le(5),this.d&&Le(4),!this.p.length)this.p=t;else if(t.length){var r=new Ce(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=Rl(this.p,this.s,this.o);if(this.ondata($t(n,r,this.s.b),this.d),this.o=new Ce(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new Ce(524288)),this.o.set(i),this.s.b=32768}this.p=$t(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var go=function(e,t,r,n){for(var i in e){var s=e[i],o=t+i,a=n;Array.isArray(s)&&(a=qn(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[o]=[s,a]:(r[o+="/"]=[new Ce(0),a],go(s,o,r,n))}},co=typeof TextEncoder<"u"&&new TextEncoder,zn=typeof TextDecoder<"u"&&new TextDecoder,Yl=0;try{zn.decode(nr,{stream:!0}),Yl=1}catch{}var ql=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:$t(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function Rr(e,t){if(t){for(var r=new Ce(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(co)return co.encode(e);for(var i=e.length,s=new Ce(e.length+(e.length>>1)),o=0,a=function(f){s[o++]=f},n=0;n<i;++n){if(o+5>s.length){var c=new Ce(o+8+(i-n<<1));c.set(s),s=c}var l=e.charCodeAt(n);l<128||t?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++n)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return $t(s,0,o)}function sr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(zn)return zn.decode(e);var i=ql(e),s=i.s,r=i.r;return r.length&&Le(8),s}}var Kl=function(e,t,r){return t?sr(e):r?r(e):sr(e,!0)},Vl=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var Xl=function(e,t,r,n,i,s){var o=n==4294967295,a=i==4294967295,c=s==4294967295,l=t+r,f=o+a+c;if(f){for(;t+4<l;t+=4+Ut(e,t+2))if(Ut(e,t)==1)return[o?Rn(e,t+4+8*a):n,a?Rn(e,t+4):i,c?Rn(e,t+4+8*(a+o)):s,1]}return[n,i,s,0]},mo=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Le(9),t},Hn=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},lo=function(e,t,r,n,i,s,o,a){var c=n.length,l=a&&a.length,f=r.extra,u=r.size;f&&f[1]&&Le(9),De(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var d=new Date(r.mtime==null?Date.now():r.mtime),p=d.getFullYear()-1980;if((p<0||p>119)&&Le(10),De(e,t,p<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,s>=0){var h=Hn(u,s,o);if(h){var m=new Ce(h-4);f=qn(f||{},{1:m}),bt(m,0,u),bt(m,8,s),o>=0&&(bt(m,16,o),o=4294967295),u=s=4294967295}De(e,t,r.crc),De(e,t+4,s),De(e,t+8,u)}De(e,t+12,c),De(e,t+14,mo(f)),t+=16,o>=0&&(De(e,t,l),De(e,t+6,r.attrs),De(e,t+10,o),t+=14),e.set(n,t),t+=c;for(var y in f){var b=f[y],x=b.length;De(e,t,+y),De(e,t+2,x),e.set(b,t+4),t+=4+x}return l&&(e.set(a,t),t+=l),t},Jl=function(e,t){return e>65535||t>4294967295?98:22},Zl=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(De(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,bt(e,t+24,n),bt(e,t+32,n),bt(e,t+40,i),bt(e,t+48,s),De(e,t+56,117853008),bt(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),De(e,t,101010256),De(e,t+8,n),De(e,t+10,n),De(e,t+12,i),De(e,t+16,s)};function yo(e,t){t||(t={});var r=Object.create(null),n=[];go(e,"",r,t);var i=0,s=0;for(var o in r){var a=r[o],c=a[0],l=a[1],f=l.level==0?0:8,u=Rr(o),d=u.length,p=l.comment,h=p&&Rr(p),m=h?h.length:0,y=mo(l.extra);d>65535&&Le(11),m>65535&&Le(15);var b=f?Hl(c,l):c,x=b.length,w=Gl();w.p(c),n.push(qn(l,{size:c.length,crc:w.d(),c:b,f:u,m:h,u:d!=o.length||h&&p.length!=m,o:i,compression:f}));var T=30+d+y+Hn(c.length,x,-1)+x;s+=T+46+d+y+Hn(c.length,x,i)+m,i+=T}for(var S=new Ce(s+Jl(n.length,i)),A=i,_=s-i,E=0;E<n.length;++E){var u=n[E];S.set(u.c,lo(S,u.o,u,u.f,u.u,u.c.length,-1)),i=lo(S,i,u,u.f,u.u,u.c.length,u.o,u.m)}return Zl(S,i,0,n.length,_,A),S}var Kn=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var xo=(function(){function e(){var t=this;this.i=new Wl(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var bo=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:Kn},this.c=0,this.p=nr}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Le(5),this.p||Le(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var o=0,a=0,c=void 0,l=void 0;this.p.length?t.length?(l=new Ce(this.p.length+t.length),l.set(this.p),l.set(t,this.p.length)):l=this.p:l=t;for(var f=l.length,u=this.c,d=u&&this.d,p=function(){var b=Ct(l,a);if(b==67324752){o=1,c=a,h.d=null,h.c=0;var x=Ut(l,a+6),w=Ut(l,a+8),T=x&2048,S=x&8,A=Ut(l,a+26),_=Ut(l,a+28);if(f>a+30+A+_){var E=[];h.k[1]=h.k[0],h.k[0]=E,o=2;var C=Vl(Ct(l,a+10)),I=Ct(l,a+18),D=Ct(l,a+22),X=Kl(l.subarray(a+30,a+=30+A),T,h.filenameDecoder),B=Xl(l,a,_,I,D,0),M=B[0],P=B[1],G=B[3];S&&(M=-1-G),a+=_,h.c=M;var R,F={name:X,compression:w,mtime:C,start:function(){if(F.ondata||Le(5),!M)F.ondata(null,nr,!0);else{var U=n.o[w];U||F.ondata(Le(14,"unknown compression type "+w,1),null,null),R=M<0?new U(X):new U(X,M,P),R.ondata=function(Y,v,O){F.ondata(Y,v,O)};for(var re=0,j=E;re<j.length;re++){var K=j[re];R.push(K,!1)}n.k[0]==E&&n.c?n.d=R:R.push(nr,!0)}},terminate:function(){R&&R.terminate&&R.terminate()}};M>=0&&(F.size=M,F.originalSize=P),h.onfile(F)}return"break"}else if(u){if(b==134695760)return c=a+=12+(u==-2&&8),o=3,h.c=0,"break";if(b==33639248)return c=a,o=3,h.c=0,"break"}},h=this;a<f-4;++a){var m=p();if(m==="break")break}if(this.p=nr,u<0){var y=o?l.subarray(0,c-12-(u==-2&&8)-(Ct(l,c-16)==134695760&&4)):l.subarray(0,a);d?d.push(y,!!o):this.k[+(o==2)].push(y)}if(t=l.subarray(a),o<2){this.p=t;break}}r&&(this.c&&Le(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var vo="agy-stickers/1",So=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function ko(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function ef(e){let t=String(e||"").split("/").filter(Boolean);if(t.length===0||t.some(n=>n==="__MACOSX"||n.startsWith(".")))return!0;let r=t[t.length-1].toLowerCase();return r==="thumbs.db"||r==="ehthumbs.db"||r==="desktop.ini"}function $r(e){let t=Pe.resolve(String(e||"")),r=[],n=t;for(;;)try{let i=We.realpathSync(n);return r.length>0?Pe.join(i,...r.reverse()):i}catch{let i=Pe.dirname(n);if(i===n)return t;r.push(Pe.basename(n)),n=i}}function Gr(e){let t=Pe.resolve(String(e||""));return process.platform==="win32"||process.platform==="darwin"?t.toLowerCase():t}function wo(e,t){let r=Gr(e),n=Gr(t);if(r===n)return!0;let i=Pe.sep,s=n.endsWith(i)?n:n+i;return r.startsWith(s)}var tf=new Set(["library.json","usage-state.json","fingerprints.json","desktop-state.json",".library.lock",".usage.lock",".sidecar-lease.json"]);function rf(e,t){let r=String(t??"").trim();if(!r)throw new Error("Export pack path cannot be empty");let n=Pe.resolve(r),i=$r(n),s=$r(e.dataDir),o=$r(e.mediaDir),a=$r(e.batchesDir);if(wo(i,o)||wo(i,a))throw new Error(`Refusing to export pack inside protected library media/batches directory: ${n}`);if(Gr(Pe.dirname(i))===Gr(s)&&tf.has(Pe.basename(i).toLowerCase()))throw new Error(`Refusing to overwrite protected library core file: ${n}`);if(Pe.extname(n).toLowerCase()!==".zip")throw new Error(`Export pack path must have a .zip extension: ${n}`);let c=!1;try{We.lstatSync(n),c=!0}catch(l){if(l?.code!=="ENOENT")throw l}if(c)throw new Error(`Refusing to overwrite existing file: ${n}`);return n}function nf(e,t){We.mkdirSync(Pe.dirname(e),{recursive:!0});let r=null;try{r=We.openSync(e,"wx")}catch(n){throw n?.code==="EEXIST"?new Error(`Refusing to overwrite existing file: ${e}`):n}try{let n=0;for(;n<t.length;){let i=We.writeSync(r,t,n,t.length-n);if(i<=0)throw new Error("Failed to write complete export archive");n+=i}}catch(n){try{We.closeSync(r)}catch{}r=null;try{We.unlinkSync(e)}catch{}throw n}finally{if(r!==null)try{We.closeSync(r)}catch{}}}function Eo(e,{includePerceptual:t=!0,thresholds:r=Pr}={}){let n=e.listAll({fresh:!0}),i=t?e.readFingerprints():{},s=!1,o=new Mr([],r);for(let a of n){if(!e.hasLiveMedia(a))continue;if(!t){o.add(null,a.hash);continue}let c=i[a.hash];if(!c&&a.hash&&a.ext&&a.ext!=="webp")try{let l=At(e.readMediaBytes(a),{includeFingerprint:!0,fullGifKeyframes:!1});l.fingerprint&&(c=l.fingerprint,i[a.hash]=c,s=!0)}catch{}!c&&a.dhash&&(c={dhash:a.dhash,aspect:a.height>0?Math.round(a.width/a.height*1e3):0,animated:!!a.animated,frameCount:1,fullKeyframes:!a.animated,grids:[]}),o.add(c,a.hash,a.animated?()=>e.readMediaBytes(a):null)}if(s)try{e.writeFingerprints(i)}catch{}return o}function _o(e,t,{dedupePerceptual:r=!0,...n}={}){if(!Ke(t)||t.length>pt)return{status:"unsupported"};let s=at(t);if(e.hasExactHash(s))return{status:"exact_dup",hash:s};let o=At(t,{includeFingerprint:!0,fullGifKeyframes:!1});return!o.width||!o.height?{status:"unsupported"}:r&&o.fingerprint&&e.findDuplicate(o.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:c=>At(c,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(o.fingerprint,s,o.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:o}})}function Ao(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function Co(e,{outPath:t}={}){let r=t!=null&&String(t).trim()!==""?rf(e,t):null,n=e.listAll();if(n.length===0)throw new Error("Library is empty; add at least one sticker first");if(n.length>gt)throw new Error(`A pack can contain at most ${gt} stickers`);let i={},s=[],o=0;n.forEach((f,u)=>{let d=e.readMediaBytes(f);if(o+=d.length,o>ct-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(ct/1024/1024)} MiB)`);let p=`media/${u}.${f.ext}`;i[p]=new Uint8Array(d.buffer,d.byteOffset,d.byteLength);let h=Ze(f.aiPolicy);s.push({name:f.name,category:f.category,keywords:f.keywords,...f.lore?{lore:f.lore}:{},...h!=="normal"?{aiPolicy:h}:{},annotated:!!f.annotated,pendingTag:!!f.pendingTag,file:p})}),i["manifest.json"]=Rr(JSON.stringify({format:vo,exportedAt:new Date().toISOString(),count:s.length,stickers:s},null,2));let a=Buffer.from(yo(i,{level:6})),c=Ql.createHash("sha256").update(a).digest("hex").slice(0,12);if(r)return nf(r,a),{path:r,count:s.length,bytes:a.length};let l=Pe.join(e.exportsDir,`agy-stickers-${c}.zip`);return Oe(l,a),{path:l,count:s.length,bytes:a.length}}function sf(e,{maxEntries:t=gt+5,maxTotalBytes:r=ct*2,maxEntryBytes:n=pt,maxRawEntries:i=Math.max(t*8,4096)}={}){let s=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),o=Object.create(null),a=0,c=0,l=0,f=0,u=new bo(p=>{if(++c>i)throw new Error(`Too many entries in pack (limit ${gt})`);let h=String(p.name||"");if(h.endsWith("/"))return;let m=ko(h),y=ef(m);if(!y&&++a>t)throw new Error(`Too many entries in pack (limit ${gt})`);let x=m==="manifest.json"||m.endsWith("/manifest.json")?Math.min(n,4*1024*1024):n;if(typeof p.originalSize=="number"&&p.originalSize>=0){if(p.originalSize>x)throw new Error(`${m} exceeds per-image size limit`);if(l+=p.originalSize,l>r)throw new Error("Uncompressed pack size exceeds safety limit")}let w=y?null:[],T=0;p.ondata=(S,A,_)=>{if(S)throw S;if(A&&A.byteLength>0){if(T+=A.byteLength,f+=A.byteLength,T>x)throw new Error(`${m} exceeds per-image size limit`);if(f>r)throw new Error("Uncompressed pack size exceeds safety limit");w&&w.push(A)}_&&w&&(o[m]=w.length===1?w[0]:new Uint8Array(Buffer.concat(w)))},p.start()});u.register(xo),u.register(Kn);let d=65536;for(let p=0;p<s.length;p+=d){let h=Math.min(s.length,p+d);u.push(s.subarray(p,h),h>=s.length)}return o}function of(e){if(Object.hasOwn(e,"manifest.json"))return{prefix:"",parsed:JSON.parse(sr(e["manifest.json"]))};let t=Object.keys(e),r=t.filter(o=>o.endsWith("/manifest.json"));if(r.length!==1)return null;let[n]=r,i=Pe.posix.dirname(n)+"/";if(!t.every(o=>o.startsWith(i)))return null;let s;try{s=JSON.parse(sr(e[n]))}catch{return null}return s?.format===vo?{prefix:i,parsed:s}:null}function To(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>ct)throw new Error(`Pack archive is too large (limit ${Math.round(ct/1024/1024)} MiB)`);let n=sf(t),i=d=>String(d||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=[],o=[],a=of(n);if(a){let{prefix:d,parsed:p}=a;if(!p||typeof p!="object"||!Array.isArray(p.stickers))throw new Error("Invalid pack manifest: stickers must be an array");if(p.stickers.length>gt)throw new Error(`Pack manifest exceeds limit (${gt} stickers)`);for(let h of p.stickers){if(!h||typeof h!="object"||Array.isArray(h)){s.push("Skipped invalid non-object manifest entry");continue}o.push({rel:d+ko(h.file),name:i(h.name),category:i(h.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(h.keywords),lore:ht(h.lore),aiPolicy:h.aiPolicy!==void 0&&dt(h.aiPolicy)?Ze(h.aiPolicy):void 0,annotated:!!h.annotated,pendingTag:h.pendingTag!==void 0?!!h.pendingTag:!i(h.keywords)})}}else o=Object.keys(n).filter(d=>So.has(Pe.extname(d).toLowerCase())).map(d=>({rel:d,name:`untagged_${Pe.parse(d).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0}));let c=Eo(e,{includePerceptual:r}),l=[],f={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0};for(let d of o)try{let p=Object.hasOwn(n,d.rel)?n[d.rel]:null;if(!p)throw new Error(`Missing image file ${d.rel}`);let h=Buffer.from(p.buffer,p.byteOffset,p.byteLength);if(h.length>pt)throw new Error(`${d.rel} exceeds per-image size limit`);let m=_o(c,h,{dedupePerceptual:r,name:d.name||Pe.parse(d.rel).name,category:d.category,keywords:d.keywords,...d.lore?{lore:d.lore}:{},...d.aiPolicy?{aiPolicy:d.aiPolicy}:{},annotated:d.annotated,pendingTag:d.pendingTag});Ao(m,f,l,!0),m.status==="unsupported"&&s.push(`${d.rel}: unsupported or corrupted image`)}catch(p){s.push(p.message)}let u=e.addStickersBatch(l);return f.skippedDuplicate+=u.duplicates.length,s.push(...u.errors),{added:u.added.length,...u.repaired>0?{repaired:u.repaired}:{},skippedDuplicate:f.skippedDuplicate,skippedExact:f.skippedExact,skippedPerceptual:f.skippedPerceptual,skippedUnsupported:f.skippedUnsupported,pendingTag:f.pendingTag,total:o.length,errors:s}}function Io(e,t=!0,r=[]){for(let n of We.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Pe.join(e,n.name);if(n.isDirectory())t&&Io(i,!0,r);else if(n.isFile()){let s=Pe.extname(n.name).toLowerCase();(So.has(s)||s==="")&&r.push(i)}}return r}function Mo(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Pe.resolve(t);if(!We.existsSync(s)||!We.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let o=Io(s,r),a=Eo(e,{includePerceptual:n}),c=0,l={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},f=[],u=[];for(let p of o){if(f.length>=i)break;c++;try{let h=We.statSync(p);if(h.size===0||h.size>pt){l.skippedUnsupported++;continue}let m=We.readFileSync(p),y=Pe.parse(p).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),b=_o(a,m,{dedupePerceptual:n,name:y?y.slice(0,20):`untagged_${f.length+1}`});Ao(b,l,f)}catch(h){u.push(`${Pe.basename(p)}: ${h.message}`)}}let d=e.addStickersBatch(f);return l.skippedDuplicate+=d.duplicates.length,u.push(...d.errors),{folder:s,folderHint:Pe.basename(s),scanned:c,added:d.added.length,...d.repaired>0?{repaired:d.repaired}:{},skippedDuplicate:l.skippedDuplicate,skippedExact:l.skippedExact,skippedPerceptual:l.skippedPerceptual,skippedUnsupported:l.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:u.slice(0,20)}}var af="https://generativelanguage.googleapis.com/v1beta",cf="https://api.openai.com/v1",lf=/^gemini-(?:1(?:\.\d+)?|2(?:\.[05])?)(?:-|$)/i,Lo=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,ff=/unknown name\s*["']?thinking/i,or=new Map,ar=new Set;function Po(e,t){or.size>=256&&!or.has(e)&&or.clear(),or.set(e,!!t)}function uf(e,t){let r=`${e}|${String(t||"").toUpperCase()}`;ar.size>=512&&!ar.has(r)&&ar.clear(),ar.add(r)}function df(e,t){let r=or.get(t);if(r!==void 0)return r;let n=String(e||"").trim().replace(/^models\//i,"");return lf.test(n)?!1:/^gemini-/i.test(n)||/thinking/i.test(n)}function hf(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&Qr(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function Do(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function vt(e,t){let r=String(e||"");for(let n of Do(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function pf(e,t){let r=String(e||"").trim().replace(/\/+$/,"");try{let i=new URL(r);r=`${i.origin.toLowerCase()}${i.pathname.replace(/\/+$/,"")}`}catch{r=r.toLowerCase()}let n=String(t||"").trim().replace(/^models\//i,"").toLowerCase();return`${r}|${n}`}function Oo(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function gf(e,t){let r=String(e||"");return r?Do(t,4).some(n=>r.includes(n)):!1}function zr(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function Bo(e,t,r){let n=new Set([Oo(t)]);if(r.trim()){let i=Oo(r);i&&n.add(i)}return n.has(e)}function No(e){return String(e??"").trim().toLowerCase()==="precision"?"precision":"fast"}function Fo({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:o,mode:a,tagMode:c,batchSize:l,allowEmptyModel:f=!1}={}){let u=String(t||(r?"env":"auto")).trim().toLowerCase(),d=No(a??c),p=d==="precision"?8:16;if(!["auto","manual","env","none"].includes(u))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let h=null;if((u==="env"||u==="auto"&&r)&&(h=_i(r),!h))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let m=String(e||h?.provider||"openai").trim().toLowerCase();if(m!=="gemini"&&m!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let y=m==="gemini",b=h?.defaultBaseUrl||(y?af:cf),x=h?process.env[h.baseUrlEnv]||"":(y?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",w=h?process.env[h.modelEnv]||"":(y?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",T=hf(i||x||b),S=new URL(T),A=S.origin.toLowerCase(),_=Qr(S.hostname),E="";if(u==="none"){if(!_)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${S.host}.`)}else if(u==="manual"){if(E=String(n||"").trim(),!E&&!_)throw new Error(`Please paste a session API key for ${S.host}, or choose a detected environment variable.`)}else if(u==="env"||h){if(_)throw new Error(`Refusing to send environment variable ${h.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!Bo(A,h.defaultBaseUrl,x))throw new Error(`Refusing to send ${h.envName} to unrecognized host "${S.host}". Match the endpoint to ${new URL(h.defaultBaseUrl).host}, set ${h.baseUrlEnv}, or paste a manual session key.`);if(E=String(process.env[h.envName]||"").trim(),!E)throw new Error(`Environment variable ${h.envName} is empty or not set.`)}else{let B=(y?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",M=!_&&Bo(A,b,x);if(E=String(n||"").trim()||(M?String(B).trim():""),!E&&!_)throw new Error(`Missing API key for ${S.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${y?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let C=String(s||(u==="env"||!i&&u==="auto"?w:"")||"").trim();if(!C&&!f)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");let D=l!=null&&l!==""&&typeof l!="boolean"?Number(l):NaN,X=Number.isFinite(D)&&D>=1?Math.max(1,Math.min(16,Math.floor(D))):p;return{provider:m,keySource:u,envKeyName:h?.envName||"",apiKey:E,baseUrl:T,model:C,lang:Ye(o),tagMode:d,batchSize:X}}function mf(e,t){let r=String(e??"");return r.length<=t?r:Array.from(r).slice(0,t).join("")}function Ro(e){return mf(String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),240)}function yf(e,{lang:t="en",mode:r="sheet",contextHint:n="",tagMode:i="fast"}={}){let s=t==="zh",o=No(i)==="precision",a=Ei(t).join(s?"\u3001":", "),c=Ro(n),l=e.map((u,d)=>{let p=r==="sheet"?`#${u.cellNumber}`:`Image ${d+1}`,h=!!(u.decoded?.animated??u.animated),m=u.decoded?.frameCount||0,y=h?s?` [GIF${m?`\xB7${m}f`:""}\xB7F1\u2192F3\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${m?` ${m}f`:""}; F1->F3 one subject]`:"";return`${p} -> id="${u.id}"${y}`}).join(`
`);if(s){let u=[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2\u300D\u683C\u5185\u91D1\u8272\u8FB9\u6846\u5927\u56FE(\u4E0A\u65B9\u6216\u5DE6\u4FA7)\u662F\u76F8\u90BB\u8FDE\u5E27\u7684\u9AD8\u6E05\u4E3B\u5E27\u653E\u5927\uFF0C\u6574\u683C\u540C\u5C5E\u540C\u4E00\u52A8\u56FE\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u517C\u770B\u5927\u4E3B\u5E27\u4E94\u5B98\u7EC6\u8282\u4E0E F1\u2192F3 \u52A8\u4F5C\u548C\u5B57\u5E55\u6F14\u53D8\u3002","2. \u8BA4\u4EBA/\u8BA4\u89D2\u8272\u4F18\u5148\uFF1A\u51FA\u73B0\u53EF\u8FA8\u8BC6\u7684\u771F\u5B9E\u4EBA\u7269(\u660E\u661F/\u6B4C\u624B/\u7231\u8C46/\u4E3B\u64AD/\u9009\u624B)\u3001\u52A8\u6F2B\u6216\u6E38\u620F\u89D2\u8272\u3001\u865A\u62DF\u4E3B\u64AD\u3001\u5F71\u89C6\u5267\u540D\u573A\u9762\u6216\u70ED\u6897\u539F\u578B\u65F6\uFF0C\u52A1\u5FC5\u5C06\u51C6\u786E\u59D3\u540D/\u89D2\u8272\u540D/\u4F5C\u54C1\u540D\u5199\u5165 name \u6216 keywords\uFF08\u6709\u5B57\u5E55\u6216\u5DF2\u8BA4\u51FA\u5267\u540D\u4E5F\u7EDD\u4E0D\u53EA\u6284\u5B57\uFF0C\u5FC5\u8865\u5177\u4F53\u4EBA\u7269/\u89D2\u8272\u540D\u4E0E\u51FA\u5904\uFF09\uFF1B\u771F\u4EBA\u649E\u8138\u65E0\u961F\u670D/\u5267\u96C6\u94C1\u8BC1\u65F6\u5B81\u5199\u6218\u961F/\u4F5C\u54C1\u540D+\u5916\u8C8C\uFF0C\u4E25\u7981\u5F20\u51A0\u674E\u6234\u9519\u8BA4\u4ED6\u4EBA\u6216\u865A\u62DF\u4E3B\u64AD\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${a}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4EBA\u7269/\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD\uFF08\u7981\u5199\u201C\u52A8\u56FE/GIF/\u9759\u6001\u56FE/\u8868\u60C5\u5305\u201D\u7B49\u683C\u5F0F\u5E9F\u8BCD\uFF09\uFF1B\u82E5\u5C5E\u77E5\u540D\u70ED\u6897\uFF0C\u52A1\u5FC5\u8865\u51652~4\u4E2A\u804A\u5929\u5E38\u7528\u63A5\u6897\u53E3\u5934\u7985/\u5BF9\u6697\u53F7\u77ED\u8BCD/\u539F\u53F0\u8BCD\u3002","5. lore(\u9009\u586B\uFF0C\u226418\u5B57\uFF1B\u666E\u901A\u56FE\u6216\u62FF\u4E0D\u51C6\u5FC5\u7559\u7A7A\u4E25\u7981\u778E\u7F16): \u4EC5\u9AD8\u7F6E\u4FE1\u8BA4\u51FA\u77E5\u540D\u6897/\u7279\u5B9A\u8BED\u5883\u65F6\u586B\u5199\u7B80\u6D01\u63D0\u793A(\u5982\u201C\u81EA\u5632\u8BA4\u9519\u7528\u201D\u201C\u719F\u4EBA\u8C03\u4F83\xB7\u770B\u573A\u5408\u201D)\u3002",'6. risk(\u9009\u586B\uFF0C\u9ED8\u8BA4"safe"\uFF0C\u4ECE\u5BBD\u4E0D\u6EE5\u62E6): \u81EA\u5632\u9ED1\u8272\u5E7D\u9ED8/\u5938\u5F20\u5410\u69FD/\u4E2D\u4E8C\u62BD\u8C61/\u666E\u901A\u6076\u641E\u4E00\u5F8B\u7701\u7565\uFF1B\u4EC5\u73B0\u5B9E\u4EC7\u6068/\u79CD\u65CF\u5730\u57DF\u6B67\u89C6/\u9488\u5BF9\u5177\u4F53\u771F\u4EBA\u7684\u6076\u6027\u4EBA\u8EAB\u653B\u51FB\u586B"high"\uFF1B\u4EC5\u6D89\u6027\u53D6\u5411\u654F\u611F/\u6307\u540D\u7C89\u9ED1\u5F15\u6218/\u771F\u707E\u7978\u5730\u72F1\u6897\u586B"edgy"\u3002'];return o&&u.push("[\u7CBE\u51C6\u6A21\u5F0F] \u672C\u6279\u5DF2\u5207\u6362\u9AD8\u6E05\u5927\u683C\u5E03\u5C40\uFF1A\u8BF7\u7EC6\u770B\u6BCF\u683C\u4E94\u5B98\u7279\u5F81\u3001\u670D\u9970/\u961F\u670D\u3001\u80CC\u666F\u9053\u5177\u3001\u89D2\u843D\u6C34\u5370\u4E0E\u5FAE\u5C0F\u5B57\u5E55\uFF0C\u5C3D\u91CF\u7ED9\u51FA\u7CBE\u786E\u7684\u4EBA\u7269/\u89D2\u8272/\u4F5C\u54C1\u540D\u4E0E\u9AD8\u9891\u63A5\u6897\u8BCD\uFF1B\u62FF\u4E0D\u51C6\u65F6\u4F9D\u7136\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\uFF0C\u7EDD\u4E0D\u76F2\u731C\u9519\u8BA4\u3002"),c&&u.push(`[\u4E00\u6B21\u6027\u5708\u5B50\u53C2\u8003] ${c}\u3002\u8BF7\u79EF\u6781\u5728\u8BE5\u5708\u5B50\u8303\u56F4\u5185\u8FA8\u8BA4\u7279\u5F81\u543B\u5408\u7684\u4EBA\u7269\u3001\u89D2\u8272\u4E0E\u5708\u5185\u6897\u5E76\u5199\u5165\u51C6\u786E\u540D\u5B57\uFF1B\u540C\u65F6\u5B88\u4F4F\u53CD\u951A\u70B9\u7EA2\u7EBF\uFF1A\u4EC5\u5BF9\u660E\u663E\u65E0\u5173\u6216\u4EC5\u5916\u89C2\u7565\u4F3C\u7684\u6DF7\u5165\u56FE/\u8DEF\u4EBA\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\u5E76\u7559\u7A7Alore\uFF0C\u4E25\u7981\u786C\u5957\u9519\u8BA4\u3002`),u.push(l,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4(\u666E\u901A\u5B89\u5168\u56FE\u53EF\u7701\u7565lore\u4E0Erisk)\uFF1A[{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),u.join(`
`)}let f=[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2" cells show a gold-bordered enlarged Hero keyframe (top or left) beside the chronological F1->F3 strip\u2014all ONE animated subject (never count multiples); use the Hero frame for crisp faces/text and the strip for motion & caption punchlines.',"2. Identity-first: whenever a cell depicts a recognizable real person (celebrity/idol/streamer/athlete/pro), anime/game character, VTuber, film/TV scene, or known meme, put their accurate name/character/source in name or keywords (never merely copy on-screen captions or stop at only the show name\u2014include the character/actor/figure too); when live-action faces look similar without matching jersey/show proof, prefer team/show + objective appearance rather than misattributing a teammate or VTuber.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${a}.`,'4. keywords: 6-10 space-separated words (person/subject + emotion/text + chat slang; never waste slots on format filler like "gif/animated"; for known memes, include 2-4 real reply catchphrases or iconic quote words people type in chat).','5. lore (optional, <=35 chars; OMIT for ordinary memes or when unsure\u2014never hallucinate): only for high-confidence memes/subtext, write a concise context cue (e.g., "self-roast apology", "banter only").','6. risk (optional, default "safe" \u2014 pragmatic, never over-block): keep self-deprecating dark humor, exaggerated roasting/venting, absurd banter, and ordinary parody as default ("safe"); use "high" strictly for hate speech/racism/extremism/slurs/malicious personal attacks, and "edgy" ONLY for sensitive orientation/identity jabs, targeted fandom flamebait, or real-tragedy gallows humor.'];return o&&f.push("[Precision mode] Higher-resolution cells provided: inspect faces, jerseys/costumes, props, watermarks, and tiny captions carefully for accurate person/character/source names and real chat slang; stay objective whenever uncertain rather than misattributing."),c&&f.push(`[One-time circle hint] ${c}. Actively identify matching figures, characters, and subculture memes within this circle and put accurate names in name/keywords; uphold ANTI-ANCHORING RULE: NEVER force-fit lookalikes (similar glasses/build), other figures, or ordinary memes\u2014tag them objectively and omit lore.`),f.push(l,'Return ONLY JSON array (omit lore & risk for ordinary safe memes): [{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),f.join(`
`)}function Uo(e){let t=String(e||"").trim(),r=s=>{let o=s.trim(),a=o.indexOf("["),c=o.lastIndexOf("]");if(a===-1||c===-1||c<=a)return{found:!1,parsed:null};try{let u=JSON.parse(o.slice(a,c+1));if(Array.isArray(u))return{found:!0,parsed:u}}catch{}let l=/\[\s*\{/g,f;for(;(f=l.exec(o))!==null;){let u=0,d=!1,p=!1;for(let h=f.index;h<o.length;h++){let m=o[h];if(d){p?p=!1:m==="\\"?p=!0:m==='"'&&(d=!1);continue}if(m==='"')d=!0;else if(m==="[")u++;else if(m==="]"&&(u--,u===0)){try{let y=JSON.parse(o.slice(f.index,h+1));if(Array.isArray(y))return{found:!0,parsed:y}}catch{}break}}}return{found:!0,parsed:null}},n=!1;for(let s of t.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)){let o=r(s[1]);if(o.parsed)return o.parsed;o.found&&(n=!0)}let i=r(t);if(i.parsed)return i.parsed;throw i.found||n?new Error("Model response contained malformed JSON"):new Error("Model response did not contain a valid JSON array")}function Hr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function jo(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function xf(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${vt(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${vt(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function cr({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:o=fetch,signal:a}){let c;try{c=await o(e,{method:t,headers:r,redirect:"error",signal:a,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(l){throw a?.aborted||l?.name==="AbortError"?zr():new Error(`${i} request failed: ${vt(l?.message||l,s)}`)}if(!c.ok){let l=typeof c.text=="function"?await c.text():"",f=new Error(`${i} HTTP ${c.status}: ${vt(l,s)}`);throw f.status=c.status,f.rawBody=l,f}return xf(c,i,s)}async function bf({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,thinkingLevel:s="LOW",fetchImpl:o=fetch,signal:a}){let c=String(t||"").trim().replace(/^models\//i,"");if(!c)throw new Error("Model ID is required.");let l=String(i||"").trim().replace(/\/+$/,""),f=`${l}/models/${encodeURIComponent(c)}:generateContent`,u=[{text:r},...n.map(I=>({inline_data:{mime_type:I.mimeType,data:I.base64}}))],d={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},p=pf(l,c),h=df(c,p),m=String(s||"LOW").toUpperCase(),y=m==="MEDIUM"&&ar.has(`${p}|MEDIUM`)?"LOW":m,b={temperature:.2,responseMimeType:"application/json",...h?{thinkingConfig:{thinkingLevel:y}}:{}},x,w=1;try{x=await cr({url:f,headers:d,body:{contents:[{parts:u}],generationConfig:b},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(I){let D=I?.rawBody||I?.message||"";if(h&&I?.status===400&&Lo.test(D)&&!a?.aborted)if(y==="MEDIUM"&&!ff.test(D)){uf(p,"MEDIUM"),b.thinkingConfig={thinkingLevel:"LOW"},w=2;try{x=await cr({url:f,headers:d,body:{contents:[{parts:u}],generationConfig:b},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(X){let B=X?.rawBody||X?.message||"";if(X?.status===400&&Lo.test(B)&&!a?.aborted)delete b.thinkingConfig,w=3,x=await cr({url:f,headers:d,body:{contents:[{parts:u}],generationConfig:b},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),Po(p,!1);else throw X}}else delete b.thinkingConfig,w=2,x=await cr({url:f,headers:d,body:{contents:[{parts:u}],generationConfig:b},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),Po(p,!1);else throw I}let S=(x?.candidates?.[0]?.content?.parts||[]).filter(I=>!I?.thought).map(I=>I?.text||"").join(""),A=x?.usageMetadata||{},_=Number(A.promptTokenCount||0),E=Number(A.candidatesTokenCount||0)+Number(A.thoughtsTokenCount||0),C;try{C=Uo(S)}catch(I){throw new Error(`Gemini API output parse failed: ${vt(I?.message||I,e)}`)}return{items:C,usage:{inputTokens:_,outputTokens:E,totalTokens:Number(A.totalTokenCount||_+E),apiCalls:w}}}async function wf({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=`${i}/chat/completions`,c={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},l=[{type:"text",text:r},...n.map(b=>({type:"image_url",image_url:{url:`data:${b.mimeType};base64,${b.base64}`}}))],f=await cr({url:a,headers:c,body:{model:t,temperature:.2,messages:[{role:"user",content:l}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:o}),u=f?.choices?.[0]?.message?.content,d=Array.isArray(u)?u.map(b=>typeof b=="string"?b:b?.text||"").join(""):String(u||""),p=f?.usage||{},h=Number(p.prompt_tokens||0),m=Number(p.completion_tokens||0),y;try{y=Uo(d)}catch(b){throw new Error(`OpenAI-compatible API output parse failed: ${vt(b?.message||b,e)}`)}return{items:y,usage:{inputTokens:h,outputTokens:m,totalTokens:Number(p.total_tokens||h+m),apiCalls:1}}}function vf(e,t,r){let n=[],i=[],s=new Set;for(let o of Array.isArray(e)?e:[]){if(!o||typeof o!="object")continue;let a=String(o.id||"").trim();if(!a||!t.has(a)||s.has(a))continue;if([a,o.name,o.category,o.keywords,o.lore,o.risk,o.aiPolicy,o.ai_policy].some(m=>gf(m,r))){i.push(`Sticker ${a}: rejected model output containing credential material`);continue}let c=String(o.name||"").trim(),l=String(o.keywords||"").trim();if(!c||!l){i.push(`Sticker ${a}: model omitted required name or keywords`);continue}let f=ht(o.lore,{stripPlaceholders:!0}),u=ln(o.risk),d=o.aiPolicy??o.ai_policy,p=d!==void 0&&dt(d)?Ze(d):"",h=p==="manual_only"||p==="dampen"?p:"";s.add(a),n.push({id:a,name:c,category:String(o.category||"").trim(),keywords:l,...f?{lore:f}:{},...u!=="safe"?{risk:u}:{},...h?{ai_policy:h}:{}})}return{accepted:n,rejectedErrors:i}}async function Sf(e,t={}){let r=Fo(t),n=Ro(t.contextHint),i=t.fetchImpl||fetch,s=t.signal,o=e.listAll().filter(A=>A.pendingTag&&!A.annotated);if(o.length===0)return{done:!0,mode:r.tagMode,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Hr()};let a=o.slice(0,r.batchSize),c={},l=a.map(A=>(c[A.id]=A.updatedAt||"",{id:A.id,name:A.name,ext:A.ext,animated:!!A.animated,buffer:e.readMediaBytes(A)})),f=r.tagMode==="precision"?480:400,{pngBuffer:u,sheetItems:d,directItems:p}=io(l,{cellSize:f,cols:4}),h=Hr(),m=[],y={manual_only:[],dampen:[]},b=0,x=r.provider==="gemini"?bf:wf,w=r.tagMode==="precision"?"MEDIUM":"LOW",T=async(A,_,E)=>{let C=yf(A,{lang:r.lang,mode:E,contextHint:n,tagMode:r.tagMode}),I=await x({apiKey:r.apiKey,model:r.model,prompt:C,images:_,baseUrl:r.baseUrl,thinkingLevel:w,fetchImpl:i,signal:s});if(jo(h,I.usage),s?.aborted){if(E==="direct")return m.push("Tagging cancelled before writing WebP batch"),!1;throw zr()}let{accepted:D,rejectedErrors:X}=vf(I.items,new Set(A.map(B=>B.id)),r.apiKey);if(m.push(...X),D.length>0){let B=e.applyBatchTags(D,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:c});b+=B.updated,m.push(...B.errors),B.safetyProtected?.manual_only?.length&&y.manual_only.push(...B.safetyProtected.manual_only),B.safetyProtected?.dampen?.length&&y.dampen.push(...B.safetyProtected.dampen)}return!0};if(u&&d.length>0){if(s?.aborted)throw zr();await T(d,[{mimeType:"image/png",base64:u.toString("base64")}],"sheet")}for(let A=0;A<p.length;A+=8){if(s?.aborted){if(b>0){m.push("Tagging cancelled before remaining WebP items completed");break}throw zr()}let _=p.slice(A,A+8),E=_.map(C=>({mimeType:cn(C.ext||"webp"),base64:C.buffer.toString("base64")}));try{if(!await T(_,E,"direct"))break}catch(C){if(b>0||h.apiCalls>0){m.push(vt(C?.message||C,r.apiKey));break}throw C}}let S=e.stats().pendingTag;return{done:S===0,mode:r.tagMode,pendingBefore:o.length,processed:a.length,updated:b,remainingPending:S,errors:m,safetyProtected:y,usage:h}}async function $o(e,t={}){let r=Fo(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(u=>u.pendingTag&&!u.annotated).length;if(i===0)return{mode:r.tagMode,totalPending:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Hr()};let s=Math.ceil(i/r.batchSize),o=0,a=0,c=[],l={manual_only:[],dampen:[]},f=Hr();for(let u=0;u<s+2;u++){let d=e.listAll().filter(h=>h.pendingTag&&!h.annotated).length;if(d===0)break;o++;let p=Math.min(r.batchSize,d);n({batch:o,totalBatches:s,count:p});try{let h=await Sf(e,t);if(a+=h.updated,jo(f,h.usage),c.push(...h.errors),h.safetyProtected?.manual_only?.length&&l.manual_only.push(...h.safetyProtected.manual_only),h.safetyProtected?.dampen?.length&&l.dampen.push(...h.safetyProtected.dampen),h.updated===0){h.errors.length===0&&c.push(`Batch ${o}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<p)break}catch(h){c.push(`Batch ${o}: ${vt(h?.message||h,r.apiKey)}`);break}}return{mode:r.tagMode,totalPending:i,updated:a,remainingPending:e.stats().pendingTag,errors:c,safetyProtected:l,usage:f}}import Qn from"node:crypto";import we from"node:fs";import Cf from"node:os";import tt from"node:path";import{execFileSync as ta,spawn as Tf}from"node:child_process";import kf from"node:crypto";function zo(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let o=JSON.parse(e.subarray(16,16+i).toString("utf8")),a=e.subarray(s);return{tree:o,payload:a}}function Ho(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function Tt(e,t){let{tree:r,payload:n}=zo(e),i=Ho(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),o=s+Number(i.size);if(s<0||o>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,o))}function*Wo(e){for(let t of Object.values(e||{}))t&&t.files?yield*Wo(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function Go(e){return kf.createHash("sha256").update(e).digest("hex")}function Ef(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(Go(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=Go(t),r.blocks=n}function Yo(e,t){let{tree:r,payload:n}=zo(e),i=new Map;for(let[p,h]of Object.entries(t||{})){let m=Ho(r,p);if(!m)throw new Error(`Target entry not found in ASAR: ${p}`);let y=Number(m.offset),b=y+Number(m.size);n.subarray(y,b).equals(h)||i.set(m,{start:y,end:b,data:Buffer.from(h)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([p,h])=>({entry:p,...h})).sort((p,h)=>p.start-h.start),o=[],a=0;for(let p of s){if(p.start<a||p.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");o.push(n.subarray(a,p.start)),o.push(p.data),a=p.end}o.push(n.subarray(a));let c=Buffer.concat(o);for(let p of Wo(r.files)){let h=Number(p.offset),m=h+Number(p.size),y=0;for(let b of s)if(h>=b.end)y+=b.data.length-(b.end-b.start);else if(h<b.end&&m>b.start&&p!==b.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(p.offset=String(h+y),i.has(p)){let b=i.get(p).data;p.size=b.length,Ef(p,b)}}let l=Buffer.from(JSON.stringify(r),"utf8"),f=l.length+3&-4,u=Buffer.alloc(16);u.writeUInt32LE(4,0),u.writeUInt32LE(f+8,4),u.writeUInt32LE(f+4,8),u.writeUInt32LE(l.length,12);let d=Buffer.alloc(f-l.length);return Buffer.concat([u,l,d,c])}import Gt from"node:fs";import Vn from"node:os";import Ue from"node:path";import{execFileSync as _f}from"node:child_process";var lr=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,fr=`
/* AGY_STICKERS_MAIN_END_V1 */
`,ur=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,dr=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function Wr(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Ue.resolve(t);Gt.existsSync(n)&&Gt.statSync(n).isDirectory()?r.push(Ue.join(n,"resources","app.asar"),Ue.join(n,"Contents","Resources","app.asar"),Ue.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Ue.join(Vn.homedir(),"AppData","Local");r.push(Ue.join(n,"Programs","Antigravity","resources","app.asar"),Ue.join(n,"Programs","antigravity","resources","app.asar"),Ue.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Ue.join(Vn.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=_f("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Ue.dirname(Gt.realpathSync(n));r.push(Ue.join(i,"resources","app.asar"),Ue.join(Ue.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Ue.join(Vn.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Ue.basename(n).toLowerCase()==="app.asar"&&Gt.existsSync(n)&&Gt.statSync(n).isFile())return Gt.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function hr(e){let t=Tt(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=Tt(e,n),s=Ue.posix.join(Ue.posix.dirname(n),"preload.js"),o;try{o=Tt(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let a=i.toString("utf8"),c=o.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(a))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!c.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let l=a.includes(lr.trim())&&a.includes(fr.trim()),f=c.includes(ur.trim())&&c.includes(dr.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:l&&f,partial:l!==f}}function qo({dataDir:e}){let r=`;(() => {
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

    const LOOPBACK_URL_RE = /^https?:\\/\\/(?:127\\.0\\.0\\.1|localhost|\\[::1\\])(?::\\d+)?(?:\\/|$)/i;

    function isTrustedSender(event) {
      try {
        const frame = event?.senderFrame;
        const sender = event?.sender;
        if (!frame || !sender || !sender.mainFrame || frame !== sender.mainFrame) return false;
        if (typeof sender.isDestroyed === 'function' && sender.isDestroyed()) return false;
        const hasBrowserFromWc = typeof electron.BrowserWindow?.fromWebContents === 'function';
        const hasBaseFromWc = typeof electron.BaseWindow?.fromWebContents === 'function';
        if (hasBrowserFromWc || hasBaseFromWc) {
          const win =
            (hasBrowserFromWc ? electron.BrowserWindow.fromWebContents(sender) : null) ||
            (hasBaseFromWc ? electron.BaseWindow.fromWebContents(sender) : null);
          if (!win || (typeof win.isDestroyed === 'function' && win.isDestroyed())) return false;
        }
        const frameUrl = String(frame.url || '');
        if (typeof sender.getURL === 'function') {
          const senderUrl = String(sender.getURL() || '');
          if (senderUrl && senderUrl !== frameUrl) return false;
        }
        return LOOPBACK_URL_RE.test(frameUrl);
      } catch {
        return false;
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

      let debounceTimer = null;
      function broadcastChange() {
        libCache.mtimeMs = -1;
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          try {
            if (typeof electron.webContents?.getAllWebContents === 'function') {
              for (const wc of (electron.webContents.getAllWebContents() || [])) {
                try {
                  if (!wc || (typeof wc.isDestroyed === 'function' && wc.isDestroyed())) continue;
                  if (typeof wc.getURL === 'function') {
                    const wcUrl = String(wc.getURL() || '');
                    if (wcUrl && !LOOPBACK_URL_RE.test(wcUrl)) continue;
                  }
                  wc.send?.('agy-stickers:changed');
                } catch {}
              }
            } else {
              for (const w of (electron.BrowserWindow?.getAllWindows?.() || [])) {
                try {
                  if (w && !(typeof w.isDestroyed === 'function' && w.isDestroyed())) {
                    w.webContents?.send('agy-stickers:changed');
                  }
                } catch {}
              }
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
})();`;return`${lr}${r}${fr}`}var Ko=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|\bdon'?t cry\b(?!-)|\bdon'?t be sad\b(?!-)|\bit'?s okay\b(?!-)|\bit'?s ok\b(?!-)|\bcheer up\b(?!-))/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|(?<!不|没|怎么|哪|岂)可以(?=(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*(?:$|[，,。.!！;；、~\s]))(?![^，。！!;\n]{0,12}[吗呢吧么?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|(?<!-)\bok\b(?!-)|(?<!-)\bokay\b(?!-)|(?<!-)\bnice\b(?!-)|(?<!-)\bgood\b(?!-)(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b(?!-)|(?<!-)\bfixed\b(?!-)|(?<!-)\bworks\b(?!-))/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b(?!-)|(?<!-)\bfire\b(?!-)|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b(?!-)|\bcinema\b)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function Vo(e,t,r,n=5,i=null){if(!Array.isArray(t)||t.length===0)return null;let s=String(e||"").replace(/\u200B/g,""),o=s.trim();if(!o)return null;let a=s;if(s.includes("`")||s.includes("~")){let g=s.length,k=0,V="";for(;k<g;){if(k===0||s.charCodeAt(k-1)===10){let L=k;for(;L<g&&L-k<3&&s.charCodeAt(L)===32;)L++;let W=L<g?s.charCodeAt(L):-1;if(W===96||W===126){let ee=0;for(;L+ee<g&&s.charCodeAt(L+ee)===W;)ee++;if(ee>=3){let ie=s.indexOf(`
`,L+ee),oe=!0;if(W===96){let me=ie===-1?g:ie;for(let $=L+ee;$<me;$++)if(s.charCodeAt($)===96){oe=!1;break}}if(oe){let me=ie===-1?g:ie+1,$=-1;for(;me<g;){let se=s.indexOf(`
`,me),de=se===-1?g:se,pe=me;for(;pe<de&&pe-me<3&&s.charCodeAt(pe)===32;)pe++;let he=0;for(;pe+he<de&&s.charCodeAt(pe+he)===W;)he++;let xe=pe+he;for(;xe<de&&(s.charCodeAt(xe)===32||s.charCodeAt(xe)===9||s.charCodeAt(xe)===13);)xe++;if(he>=ee&&xe===de){$=se===-1?g:se+1;break}me=se===-1?g:se+1}if($===-1)return null;V+=" ",k=$;continue}}}}if(s.charCodeAt(k)===96){let L=0;for(;k+L<g&&s.charCodeAt(k+L)===96;)L++;let W=k+L,ee=-1,ie=!1;for(;W<g;){if(s.charCodeAt(W)===10){let oe=W+1;for(;oe<g&&(s.charCodeAt(oe)===32||s.charCodeAt(oe)===9||s.charCodeAt(oe)===13);)oe++;if(oe<g&&s.charCodeAt(oe)===10){ie=!0;break}}if(s.charCodeAt(W)===96){let oe=0;for(;W+oe<g&&s.charCodeAt(W+oe)===96;)oe++;if(oe===L){ee=W+oe;break}W+=oe;continue}W++}if(ee!==-1){V+=" ",k=ee;continue}if(!ie)return null;V+=s.slice(k,k+L),k+=L;continue}V+=s[k++]}a=V}let c=new Set;for(let g=0;g<t.length;g++){let k=t[g]?._nameL??String(t[g]?.name||"").toLowerCase();k&&c.add(k)}let l=(g,k)=>{if(k<=0)return!0;let V=g[k-1];return/\s/.test(V)||V.charCodeAt(0)>127},f=(g,k)=>{if(!g||g.indexOf(":")===-1||c.size===0)return g;let V=g.length,z="",L=0;for(;L<V;){if(g.charCodeAt(L)!==58){let ie=g.indexOf(":",L);if(ie===-1){z+=g.slice(L);break}z+=g.slice(L,ie),L=ie;continue}let W=-1,ee=Math.min(V,L+66);for(let ie=L+1;ie<ee;ie++){let oe=g.charCodeAt(ie);if(oe===10||oe===13)break;if(oe===58){W=ie;break}}if(W>L+1&&l(g,L)){let ie=g.slice(L+1,W);if(Array.from(ie).length<=32&&c.has(ie.toLowerCase())){z+=k,L=W+1;continue}}if(W>L){z+=g.slice(L,W),L=W;continue}z+=":",L++}return z},u=s.match(/:([^:\s\r\n`]{1,36})$/);if(u&&Array.from(u[1]).length<=18){let g=s.length-u[0].length,k=g>0?s[g-1]:"",V=s.lastIndexOf(`
`,g-1)+1,z=s.slice(V,g),L=l(s,g),W=/^[A-Za-z0-9_\u0080-\uFFFF]|^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(u[1]),ee=f(z,""),ie=!1,oe=ee.lastIndexOf(":");if(oe>=0&&l(ee,oe)){let $=ee.slice(oe+1);$.length>0&&$.length<=64&&!/^\s/.test($)&&Array.from($).length<=32&&c.has($.toLowerCase())&&(ie=!0)}let me=g>0&&!/\s/.test(k)&&ie;if(L&&W&&!me){let $=u[1].toLowerCase(),se=[];for(let de=0;de<t.length;de++){let pe=t[de],he=pe._nameL??(pe.name||"").toLowerCase(),xe=pe._kwL??(pe.keywords||"").toLowerCase(),ke=pe._loreL??(pe.lore||"").toLowerCase(),fe=pe._catL??(pe.category||"").toLowerCase(),le=0;he===$?le+=160:he.startsWith($)?le+=95:he.includes($)&&(le+=65),xe.includes($)&&(le+=32),ke&&ke.includes($)&&(le+=26),fe.includes($)&&(le+=20),le>0&&(le+=pe._boost??(pe.annotated?16:0)+(pe.pinned?14:0)+Math.min(8,pe.useCount||0),se.push({score:le,sticker:pe}))}return se.sort((de,pe)=>pe.score-de.score),se.length===0?null:{mode:"colon",trigger:u[0],replaceLen:u[0].length,items:se.slice(0,n).map(de=>de.sticker)}}}let d=a.trim();if(/[\r\n]/.test(o)||d.length<2||d.length>48||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(d))return null;let p=d.replace(/\s+$/,"");if(p.endsWith(":")&&c.size>0){let g=p.lastIndexOf(":",p.length-2);if(g>=0&&p.length-2-g<=64&&l(p,g)){let k=p.slice(g+1,-1);if(k&&!/[\r\n]/.test(k)&&Array.from(k).length<=32&&c.has(k.toLowerCase()))return null}}let h=g=>g>=48&&g<=57||g>=97&&g<=122||g===95,m=g=>h(g)||g===45,y=g=>{for(let k=0;k<g.length;k++)if(g.charCodeAt(k)>127)return!1;return g.length>0},b=(g,k,V=!1)=>{let z=k.length;if(!g||!z||z>g.length)return-1;let L=h(k.charCodeAt(0)),W=k.charCodeAt(z-1),ee=!1;if(h(W))if(V)ee=!0;else if(!k.includes(" ")&&!k.includes("-"))ee=z<=3;else{let oe=0;for(let me=z-1;me>=0&&h(k.charCodeAt(me));me--)oe++;ee=oe<=3}let ie=0;for(;ie<=g.length-z;){let oe=g.indexOf(k,ie);if(oe<0)return-1;let me=!L||oe===0||!h(g.charCodeAt(oe-1)),$=!ee||oe+z>=g.length||!h(g.charCodeAt(oe+z));if(me&&$)return oe;ie=oe+1}return-1},x=(g,k)=>!g||!k?!1:y(k)?b(g,k)>=0?!0:k.includes(" ")?b(g,k.replace(/ /g,"-"))>=0:k.includes("-")?b(g,k.replace(/-/g," "))>=0:!1:g.includes(k),w=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/,T=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)){0,3}\s+$/i,S=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,A=(g,k)=>{if(k<=0)return!1;let V=g.slice(Math.max(0,k-40),k);return V?T.test(V)||w.test(V):!1},_=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),E=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),C=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),I=f(d," ").trim();if(!I)return null;let D=I.split(/[\r\n，,。.!！;；、]+/).map(g=>g.trim()).filter(Boolean),X=D[D.length-1]||I,B=X.replace(/^[\s:："'“”‘’()（）\[\]【】~～]+|[:：?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),M=B.toLowerCase();if(!M||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(M)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(M)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(M)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(M))return null;let P=M.split(/\s+/).filter(Boolean),G=P[P.length-1]||M,R=G;for(;R.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(R);)R=R.slice(0,-1);let F=new Set,U=[],re=Array.isArray(r)?r:[],j=!1;for(let g=0;g<re.length;g++){let k=re[g];if(!k||!k.exclusive||!k.match)continue;if(k.match.exec(X)){j=!0;for(let z=0;z<k.expand.length;z++){let L=String(k.expand[z]||"").toLowerCase();(L.length>=2||L.length===1&&L.charCodeAt(0)>127)&&F.add(L)}break}}if(!j)for(let g=0;g<re.length;g++){let k=re[g];if(!k||k.exclusive||!k.match)continue;let V=k.match.exec(X);if(V&&!(!k.allowNegated&&A(X,V.index))){for(let z=0;z<k.expand.length;z++){let L=String(k.expand[z]||"").toLowerCase();(L.length>=2||L.length===1&&L.charCodeAt(0)>127)&&F.add(L)}if(Array.isArray(k.branches)&&k.branches.length>1)for(let z=0;z<k.branches.length;z++){let L=k.branches[z];if(Array.isArray(L)&&L.length>0){let W=[];for(let ee=0;ee<L.length;ee++){let ie=String(L[ee]||"").toLowerCase();(ie.length>=2||ie.length===1&&ie.charCodeAt(0)>127)&&W.push(ie)}W.length>0&&U.push(W)}}}}if(!j&&i&&typeof i=="object"&&!Array.isArray(i)){let g=Object.entries(i),k=Math.min(g.length,64);for(let V=0;V<k;V++){let z=String(g[V][0]||"").trim(),L=g[V][1];if(!z||!Array.isArray(L)||L.length===0)continue;let W=z.split("|").map(oe=>oe.trim().toLowerCase()).filter(Boolean),ee=!1;for(let oe=0;oe<W.length;oe++){let me=W[oe];if(!me)continue;let $=-1;if(y(me)){let se=me.length,de=0;for(;de<=M.length-se;){let pe=M.indexOf(me,de);if(pe<0)break;let he=pe===0||!m(M.charCodeAt(pe-1)),xe=pe+se>=M.length||!m(M.charCodeAt(pe+se));if(he&&xe){$=pe;break}de=pe+1}}else $=M.indexOf(me);if($>=0&&!A(M,$)){ee=!0;break}}if(!ee)continue;if(L.some(oe=>Array.isArray(oe))){let oe=Math.min(L.length,8);for(let me=0;me<oe;me++){let $=L[me];if(!Array.isArray($))continue;let se=[],de=Math.min($.length,12);for(let pe=0;pe<de;pe++){let he=String($[pe]||"").trim().toLowerCase();(he.length>=2||he.length===1&&he.charCodeAt(0)>127)&&(se.push(he),F.add(he))}se.length>0&&U.push(se)}}else{let oe=Math.min(L.length,24);for(let me=0;me<oe;me++){let $=String(L[me]||"").trim().toLowerCase();($.length>=2||$.length===1&&$.charCodeAt(0)>127)&&F.add($)}}}}if(!j&&F.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)\s+(?:(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(M)||/(?:^|[我你他她它咱这那也真都并还])(?:不是|并非)?(?:不怎么|不要|不太|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|难过|伤心|委屈|破防|急|慌|怕|累|困|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(R)))return null;let K=/(?:这样也?|那也?|这也?)?可以(?:[的了]?(?:吗|呢|吧|么)\s*[?？]*|\s*[?？]+)$/i.test(X),Y=K||!/可以(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*$/.test(B),v=g=>Y&&g==="\u53EF\u4EE5"||K&&/^(?:这样也?|那也?|这也?)?可以[的了]?$/.test(g),O=new Set,N=g=>{let k=String(g||"").trim();k.length<2||k.length>24||v(k)||!k.includes(" ")&&(_.has(k)||E.has(k))||O.add(k)};if(j)M.length>=2&&M.length<=24&&N(M);else{if(M.length>=2&&M.length<=24&&N(M),P.length>=2){let g=[],k=0;for(let ee=0;ee<P.length;ee++){let ie=M.indexOf(P[ee],k),oe=ie>=0?ie:k;g.push(oe),k=oe+P[ee].length}let V=-1;for(let ee=Math.max(0,P.length-5);ee<P.length;ee++)S.test(P[ee])&&(V=ee);if(P.length>=3){let ee=g[P.length-3];A(M,ee)||N(P.slice(-3).join(" "))}let z=g[P.length-2];V!==P.length-3&&!A(M,z)&&N(P.slice(-2).join(" "));let L=P[P.length-1],W=g[P.length-1];L.length>=2&&V<0&&!A(M,W)&&N(L)}if(R!==G&&R.length>=2&&R.length<=24){let g=M.lastIndexOf(R);(g<0||!A(M,g))&&N(R)}if(/[^\x00-\x7f]/.test(G)){let g=/[a-z0-9_]{2,}/g,k;for(;(k=g.exec(G))!==null;)!_.has(k[0])&&!A(G,k.index)&&N(k[0])}}let Z=new Set,Q=new Set;if(!j&&/[\u4e00-\u9fa5]/.test(R)){let g=Math.max(0,R.length-7),k=R.slice(g),V=k.length;if(V>=3){let z=k.slice(-3),L=g+V-3;/^[\u4e00-\u9fa5]{3}$/.test(z)&&!v(z)&&!O.has(z)&&!A(R,L)&&Z.add(z)}if(V>=2){let z=k.slice(-2),L=g+V-2;/^[\u4e00-\u9fa5]{2}$/.test(z)&&!E.has(z)&&!v(z)&&!O.has(z)&&!A(R,L)&&Z.add(z)}for(let z=0;z<=V-3;z++){let L=k.slice(z,z+3);/^[\u4e00-\u9fa5]{3}$/.test(L)&&!v(L)&&!O.has(L)&&!Z.has(L)&&!A(R,g+z)&&Q.add(L)}for(let z=0;z<=V-2;z++){let L=k.slice(z,z+2);/^[\u4e00-\u9fa5]{2}$/.test(L)&&!E.has(L)&&!v(L)&&!O.has(L)&&!Z.has(L)&&!A(R,g+z)&&Q.add(L)}}let ne="";if(!j&&F.size===0&&R.length>=2&&R.length<=6){let g=R.slice(-2),k=R.length-2;/^([\u4e00-\u9fa5])\1$/.test(g)&&!C.has(g)&&!A(R,k)&&(ne=g[0])}let te=Array.from(O),q=Array.from(Z),H=Array.from(Q),ae=Array.from(F);if(te.length===0&&q.length===0&&H.length===0&&ae.length===0&&!ne)return null;let J=[],ue=24;for(let g=0;g<t.length;g++){let k=t[g];if(k.pendingTag)continue;let V=k._nameL??(k.name||"").toLowerCase(),z=k._kwL??(k.keywords||"").toLowerCase(),L=k._loreL??(k.lore||"").toLowerCase(),W=k._catL??(k.category||"").toLowerCase(),ee=0,ie=0,oe=0,me=0;for(let fe=0;fe<te.length;fe++){let le=te[fe],Ee=le.includes(" "),ve=le.length>=3;if(V===le)95>ee&&(ee=95);else if(x(V,le)){let Ie=Ee?82:ve?68:58;Ie>ee&&(ee=Ie)}if(x(z,le)){let Ie=Ee?64:ve?50:42;Ie>ie&&(ie=Ie)}if(L&&x(L,le)){let Ie=Ee?56:ve?42:36;Ie>oe&&(oe=Ie)}x(W,le)&&18>me&&(me=18)}let $=ee>0||ie>0||oe>0,se=0,de=0,pe=0;for(let fe=0;fe<q.length;fe++){let le=q[fe],Ee=le.length>=3;if(x(V,le)){let ve=Ee?52:42;ve>se&&(se=ve)}if(x(z,le)){let ve=Ee?38:30;ve>de&&(de=ve)}if(L&&x(L,le)){let ve=Ee?34:26;ve>pe&&(pe=ve)}}let he=0;for(let fe=0;fe<H.length;fe++){let le=H[fe],Ee=le.length>=3;x(V,le)&&(he+=Ee?40:24),x(z,le)&&(he+=Ee?30:18),L&&x(L,le)&&(he+=Ee?26:16)}he>64&&(he=64);let xe=0;for(let fe=0;fe<ae.length;fe++){let le=ae[fe];O.has(le)&&$||(x(V,le)&&(xe+=28),x(z,le)&&(xe+=24),L&&x(L,le)&&(xe+=24),x(W,le)&&!(me>0&&O.has(le))&&(xe+=12))}xe>120&&(xe=120);let ke=ee+ie+oe+me+se+de+pe+he+xe;if(ke>=ue){let fe=null;if(U.length>1){fe=[];for(let Ie=0;Ie<U.length;Ie++){let ze=U[Ie];for(let Je=0;Je<ze.length;Je++){let rt=ze[Je];if(x(V,rt)||x(z,rt)||L&&x(L,rt)){fe.push(Ie);break}}}}let le=k._boost??(k.annotated?18:0)+(k.pinned?14:0)+Math.min(8,k.useCount||0),Ee=k.category||"\u65E5\u5E38\u53CD\u5E94",ve=L?"L:"+Ee+":"+L.slice(0,8):"C:"+Ee;J.push({score:ke+le,matchScore:ke,sticker:k,directHit:$,hitBranches:fe,bucket:ve})}}if(J.length===0&&ne)for(let g=0;g<t.length;g++){let k=t[g];if(k.pendingTag)continue;let z=(k._nameL??(k.name||"").toLowerCase()).indexOf(ne);if(z<0)continue;let L=z<=2?36:26,W=k._boost??(k.annotated?18:0)+(k.pinned?14:0)+Math.min(8,k.useCount||0),ee=k._loreL??(k.lore||"").toLowerCase(),ie=k.category||"\u65E5\u5E38\u53CD\u5E94",oe=ee?"L:"+ie+":"+ee.slice(0,8):"C:"+ie;J.push({score:L+W,matchScore:L,sticker:k,directHit:!1,hitBranches:null,bucket:oe})}if(J.sort((g,k)=>k.score-g.score),J.length===0)return null;let Se;if(U.length>1&&J.length>1){let g=[],k=new Set,V=new Set,z=W=>{if(g.push(W.sticker),k.add(W.sticker),W.hitBranches)for(let ee=0;ee<W.hitBranches.length;ee++)V.add(W.hitBranches[ee])};J[0].directHit&&z(J[0]);let L=[];for(let W=0;W<U.length;W++)if(!V.has(W))for(let ee=0;ee<J.length;ee++){let ie=J[ee];if(!k.has(ie.sticker)&&ie.hitBranches&&ie.hitBranches.includes(W)){L.push({b:W,entry:ie});break}}L.sort((W,ee)=>ee.entry.score-W.entry.score);for(let W=0;W<L.length&&g.length<n;W++){let{b:ee,entry:ie}=L[W];V.has(ee)||k.has(ie.sticker)||z(ie)}for(let W=0;W<J.length&&g.length<n;W++)k.has(J[W].sticker)||z(J[W]);Se=g}else if(J.length>2&&n>2){let g=[J[0].sticker],k=new Set([J[0].sticker]),V=new Set([J[0].bucket]),z=Math.max(ue,J[0].matchScore*.5);for(let L=1;L<J.length&&g.length<n;L++){let W=J[L];W.matchScore<z||V.has(W.bucket)||(g.push(W.sticker),k.add(W.sticker),V.add(W.bucket))}for(let L=1;L<J.length&&g.length<n;L++){let W=J[L];k.has(W.sticker)||(g.push(W.sticker),k.add(W.sticker))}Se=g}else Se=J.slice(0,n).map(g=>g.sticker);let Te=B||X;if(Te.length>18)if(P.length>=2){let g=P.slice(-2).join(" ");Te=g.length<=18?g:P[P.length-1].slice(0,18)}else Te=Te.slice(-12);return{mode:"phrase",trigger:Te,replaceLen:D.length===1&&o.length<=16?o.length:0,items:Se}}function Af({mode:e="ipc",baseUrl:t="",token:r="",instanceId:n=""}={}){let i=Ko.map(l=>{let f=[];return l.allowNegated&&f.push("allowNegated: true"),l.exclusive&&f.push("exclusive: true"),Array.isArray(l.branches)&&f.push(`branches: ${JSON.stringify(l.branches)}`),`{ match: ${l.match.toString()}, expand: ${JSON.stringify(l.expand)}${f.length?`, ${f.join(", ")}`:""} }`}).join(`,
      `),s=JSON.stringify(Object.fromEntries(_r.map(l=>[l.key,l.en]))),o=e==="http",a=String(n||(o?"sidecar":"ipc"));return`;(() => {
  try {${o?`
    const HTTP_BASE = ${JSON.stringify(String(t||"").replace(/\/+$/,""))};
    const HTTP_TOKEN = ${JSON.stringify(String(r||""))};
    const INSTANCE_ID = ${JSON.stringify(a)};
    const SIDECAR_TAG = 'sidecar:' + INSTANCE_ID;
    if (!HTTP_BASE || !HTTP_TOKEN) return;
    const rootEl = document.documentElement;
    const domTag = rootEl?.getAttribute?.('data-agy-stickers-overlay') || '';
    if (domTag === 'ipc') return;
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
    if (!ipcRenderer || globalThis.__agyStickersOverlayReady || domTag === 'ipc') return;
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
    const matchInlineSuggestionsCore = ${Vo.toString()};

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

    const BUBBLE_SIZE_PRESETS = Object.freeze({
      small: Object.freeze({ ai: 96, solo: 84, row: 68, inline: 36 }),
      medium: Object.freeze({ ai: 136, solo: 112, row: 88, inline: 48 }),
      large: Object.freeze({ ai: 168, solo: 140, row: 108, inline: 56 }),
    });
    function applyBubbleSize(sizeKey) {
      const k = sizeKey === 'small' || sizeKey === 'large' ? sizeKey : 'medium';
      const p = BUBBLE_SIZE_PRESETS[k];
      const rootStyle = document.documentElement?.style;
      if (!rootStyle || typeof rootStyle.setProperty !== 'function') return;
      rootStyle.setProperty('--agy-stk-ai', p.ai + 'px');
      rootStyle.setProperty('--agy-stk-solo', p.solo + 'px');
      rootStyle.setProperty('--agy-stk-row', p.row + 'px');
      rootStyle.setProperty('--agy-stk-inline', p.inline + 'px');
    }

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
          applyBubbleSize(prefs.bubbleSize);
          customAliases =
            prefs.customAliases && typeof prefs.customAliases === 'object' && !Array.isArray(prefs.customAliases)
              ? prefs.customAliases
              : {};
        } else {
          applyBubbleSize('medium');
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
      let style = document.getElementById('agy-stickers-scoped-css');
      const existed = Boolean(style);
      if (!style) {
        style = document.createElement('style');
        style.id = 'agy-stickers-scoped-css';
      }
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
        imgMatch + ' { max-width: var(--agy-stk-ai, 136px) !important; max-height: var(--agy-stk-ai, 136px) !important; width: auto !important; height: auto !important; object-fit: contain !important; border-radius: 10px !important; border: none !important; box-shadow: none !important; background: transparent !important; display: inline-block !important; margin: 2px 0 !important; filter: drop-shadow(0 3px 8px rgba(0,0,0,0.16)); }',
        frameSel + ' { width: fit-content !important; max-width: fit-content !important; border: none !important; background: transparent !important; box-shadow: none !important; padding: 0 !important; overflow: visible !important; }',
        hideSel + ' { display: none !important; }',
        '.agy-stk-composer-btn { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto; pointer-events: auto; width: 28px; height: 28px; margin: 0 2px; padding: 0; border-radius: 9999px; border: none; background: transparent; color: var(--muted-foreground, inherit); cursor: pointer; opacity: 0.82; transition: opacity .14s, background .14s, transform .14s, color .14s; }',
        '.agy-stk-composer-btn:hover { opacity: 1; color: var(--foreground, inherit); background: rgba(128,128,128,0.16); transform: scale(1.06); }',
        '.agy-stk-composer-btn:active { transform: scale(0.92); }',
      ].join('\\n');
      if (!existed) document.head.appendChild(style);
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
    const SHADOW_ALLOWED_TAGS = new Set(['DIV', 'P', 'SPAN', 'SECTION', 'ARTICLE', 'BLOCKQUOTE', 'ASIDE', 'HEADER', 'FOOTER', 'MAIN', 'NAV', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6']);
    const isSlotable = (n) => Boolean(n && (n.nodeType === 1 || n.nodeType === 3));
    const BUBBLE_SHADOW_CSS = [
      '.agy-stk-img { display: inline-block; object-fit: contain; vertical-align: middle; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.16)); transition: transform .15s ease; }',
      '.agy-stk-img:hover { transform: scale(1.04); }',
      '.agy-stk-solo { max-width: var(--agy-stk-solo, 112px); max-height: var(--agy-stk-solo, 112px); border-radius: 10px; margin: 2px 0; display: block; }',
      '.agy-stk-row { max-width: var(--agy-stk-row, 88px); max-height: var(--agy-stk-row, 88px); border-radius: 9px; margin: 2px 4px 2px 0; }',
      '.agy-stk-inline { max-width: var(--agy-stk-inline, 48px); max-height: var(--agy-stk-inline, 48px); border-radius: 6px; margin: 0 3px; }',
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
        try { document.getElementById('agy-stickers-scoped-css')?.remove?.(); } catch {}
        try {
          const rs = document.documentElement?.style;
          if (typeof rs?.removeProperty === 'function') {
            rs.removeProperty('--agy-stk-ai');
            rs.removeProperty('--agy-stk-solo');
            rs.removeProperty('--agy-stk-row');
            rs.removeProperty('--agy-stk-inline');
          }
        } catch {}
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
})();`}function Xo(){return`${ur}${Af({mode:"ipc"})}${dr}`}function Jo(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),o=e.indexOf(i,s);if(o===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let a=s>0&&e[s-1]===`
`?s-1:s,c=o+i.length,l=c<e.length&&e[c]===`
`?c+1:c;return e.slice(0,a)+e.slice(l)}function Xn(e,t,{dataDir:r}={}){let n=hr(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=Jo(Tt(e,n.mainEntry).toString("utf8"),lr,fr),s=Jo(Tt(e,n.preloadEntry).toString("utf8"),ur,dr);return Yo(e,{[n.mainEntry]:Buffer.from(t==="install"?i+qo({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+Xo():s,"utf8")})}var ra=e=>tt.join(mt(e),"desktop-state.json");function Yr(e){let t=ra(e);if(!we.existsSync(t))return null;try{return JSON.parse(we.readFileSync(t,"utf8"))}catch{return null}}function If(e,t){let r=ra(e);if(!t){try{we.unlinkSync(r)}catch{}return}Oe(r,JSON.stringify(t,null,2))}var Jn=(e,t,r)=>If(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function ei(){if(process.platform!=="win32")return!1;try{return ta("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var pr=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function ti(e){let t=typeof e?.target=="string"?e.target:"";if(t.trim())try{return tt.basename(t).toLowerCase()!=="app.asar"||!we.existsSync(t)||!we.statSync(t).isFile()?void 0:hr(we.readFileSync(t)).compatible?t:void 0}catch{return}}function Zn(e){if(!e)return"";if(typeof e=="string")return e;if(Buffer.isBuffer(e)){let t=e.toString("utf8");if(!t.includes("\uFFFD"))return t;try{return`${t}
${new TextDecoder("gbk").decode(e)}`}catch{return t}}return String(e)}function Mf({status:e=0,stdout:t="",stderr:r="",code:n=""}={}){let s=[t,r,n==="EPERM"||n==="EACCES"?"Access is denied":""].map(c=>String(c||"").trim()).filter(Boolean).join(`
`),o=/access is denied|access denied|拒绝访问/i.test(s),a=!o&&(/not found|no running instance|没有找到进程|找不到进程|未找到/i.test(s)||e===128);return{accessDenied:o,notFound:a,output:s}}function Lf(e){return e?.accessDenied?'Could not close Antigravity.exe because access was denied (Antigravity is running with Administrator privileges). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.':'Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.'}function Pf({execFn:e=ta,isRunningFn:t=ei,sleepFn:r=pr,platform:n=process.platform}={}){if(n!=="win32")return{accessDenied:!1,notFound:!0,output:""};let i={accessDenied:!1,notFound:!1,output:""};try{let s=e("taskkill",["/f","/im","Antigravity.exe"],{stdio:"pipe",windowsHide:!0});i.output=Zn(s).trim()}catch(s){let o=Zn(s?.stdout),a=Zn(s?.stderr),c=!o&&!a?String(s?.message||""):"";if(i=Mf({status:s?.status??1,stdout:o,stderr:a||c,code:s?.code||""}),i.notFound)return i}for(let s=0;s<30&&t();s++)r(250);return r(450),i}function Of(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[tt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),tt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[tt.resolve(tt.dirname(e),"..","Antigravity.exe")]:[],tt.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(we.existsSync(i)){Tf("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var na=e=>tt.join(Cf.tmpdir(),`agy-stickers-asar-${Qn.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function ri(e){try{let t=tt.resolve(tt.dirname(e),"..","Info.plist");return we.existsSync(t)&&we.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function gr(e,{target:t,dataDir:r,restart:n=!1}={}){let i=mt(r),s=Yr(i),o=Wr(t||(e==="uninstall"?ti(s):void 0));if(e==="install"&&process.platform==="darwin"&&ri(o))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let a=we.readFileSync(o),c=Xn(a,e,{dataDir:i});if(a.equals(c))return Jn(e,i,o),{changed:!1,target:o};if(n&&process.platform==="win32"){let f=Pf();if(ei())throw new Error(Lf(f));for(let u=0;u<40;u++)try{we.closeSync(we.openSync(o,"r+"));break}catch(d){if(d&&(d.code==="EBUSY"||d.code==="EPERM"||d.code==="EACCES"))pr(250);else break}}let l=Re(na(o),()=>{let f=we.readFileSync(o),u=Xn(f,e,{dataDir:i});if(f.equals(u))return Jn(e,i,o),{changed:!1,target:o};if(!Xn(u,e,{dataDir:i}).equals(u))throw new Error("Patch idempotency check failed; aborted write");try{Oe(o,u)}catch(d){throw d&&(d.code==="EPERM"||d.code==="EACCES"||d.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${o} (${d.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):d}return Jn(e,i,o),{changed:!0,target:o,beforeBytes:f.length,afterBytes:u.length}});return n&&process.platform==="win32"&&Of(o),l}function mr({target:e,dataDir:t}={}){let r=Yr(t),n;try{n=Wr(e||ti(r))}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}try{return{found:!0,target:n,enabledInState:!!r?.enabled,...hr(we.readFileSync(n))}}catch(i){return{found:!0,target:n,enabledInState:!!r?.enabled,compatible:!1,reason:i?.message||String(i)}}}var Zo=6*3600*1e3;function ia(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function sa(e,t){let r=Buffer.from(t,"utf8"),n=0;for(;n<r.length;){let i=we.writeSync(e,r,n,r.length-n);if(!i||i<=0){let s=new Error("Short write on watch lock file");throw s.code="ESHORTWRITE",s}n+=i}}function Qo(e,t){let r;try{r=we.statSync(e)}catch{return{stale:!1}}let n="";try{n=we.readFileSync(e,"utf8")}catch{return{stale:!1}}let i=Date.now(),s=n.split(/\r?\n/),o=s[0]||"",a=s[1]||"",c=/^\d+$/.test(o)?Number.parseInt(o,10):0,l=/^\d+$/.test(a)?Number.parseInt(a,10):0,f=c>0&&s.length>=3&&!!s[2],u=i-r.mtimeMs,d=l>0?Math.max(u,i-l):u,p=!1;return(c>0&&!ia(c)&&(f||u>250||u<-1e3)||c<=0&&(u>15e3||u<-15e3)||d>t||u<-6e4)&&(p=!0),{stale:p,ino:r.ino,raw:n}}function ea(e,t){let r=Qo(e,t);if(!r.stale)return!1;let n=`${e}.gc`,i=`${process.pid}-${Date.now()}-${Qn.randomBytes(3).toString("hex")}`,s=null;try{s=we.openSync(n,"wx");try{sa(s,`${process.pid}
${Date.now()}
${i}
`)}catch{try{we.closeSync(s)}catch{}s=null;try{we.unlinkSync(n)}catch{}return!1}let o=Qo(e,t);if(o.stale&&o.ino===r.ino&&o.raw===r.raw){let a=we.statSync(e),c=we.readFileSync(e,"utf8");if(a.ino===r.ino&&c===r.raw)return we.unlinkSync(e),!0}return!1}catch(o){if(o?.code==="EEXIST")try{let a=we.statSync(n),c=Date.now()-a.mtimeMs,l="",f=!1;try{l=we.readFileSync(n,"utf8"),f=!0}catch{}if(f){let u=(l.split(/\r?\n/)[0]||"").trim(),d=/^\d+$/.test(u)?Number.parseInt(u,10):0;if(!ia(d)&&c>5e3||c>3e4||c<-5e3){let p=we.statSync(n),h=we.readFileSync(n,"utf8");p.ino===a.ino&&h===l&&we.unlinkSync(n)}}else(c>3e4||c<-5e3)&&we.unlinkSync(n)}catch{}return!1}finally{if(s!==null){try{we.closeSync(s)}catch{}s=null;try{we.readFileSync(n,"utf8").includes(i)&&we.unlinkSync(n)}catch{}}}}function oa({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=Zo,maxLockAgeMs:i=Math.max(Zo+6e4,Number(n)||0)}={}){let s=Yr(t),o=Wr(e||ti(s)),a=na(o+":watch");we.mkdirSync(tt.dirname(a),{recursive:!0});let c=`${process.pid}-${Date.now()}-${Qn.randomBytes(4).toString("hex")}`,l=null;for(let u=0;u<3&&l===null;u++){let d=null;try{d=we.openSync(a,"wx");try{sa(d,`${process.pid}
${Date.now()}
${c}
`)}catch(p){try{we.closeSync(d)}catch{}try{we.unlinkSync(a)}catch{}throw p}l=d}catch(p){if(p?.code!=="EEXIST")throw p;if(ea(a,i)||u===0&&(pr(30),ea(a,i)))continue;return"already_watching"}}if(l===null)return"already_watching";let f=Date.now()+n;try{for(;Date.now()<f;){let u=Yr(t);if(!u||u.enabled!==!0)return"disabled";if(!we.existsSync(o))return"missing";let d=hr(we.readFileSync(o));if(!d.compatible)return"incompatible";if(d.installed)return"ok";if(ei()){pr(r);continue}try{return gr("install",{target:o,dataDir:t}),"repatched"}catch{pr(r)}}return"timeout"}finally{try{we.closeSync(l)}catch{}try{we.readFileSync(a,"utf8").includes(c)&&we.unlinkSync(a)}catch{}}}import aa from"node:fs";import Bf from"node:http";import Df from"node:os";import zt from"node:path";var zd=8*1024*1024,Nf=4*1024*1024;function ni(e=process.platform,t=process.env,r=Df.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return zt.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||zt.join(r,"AppData","Roaming");return zt.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return zt.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||zt.join(r,".config");return zt.join(n,"Antigravity","DevToolsActivePort")}function ca({portFile:e=ni(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!aa.existsSync(e))return{port:null,source:"missing",portFile:e};let n=aa.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function la(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=!1,s=null,o=(c,l)=>{if(!i)if(i=!0,clearTimeout(a),c){try{s?.destroy()}catch{}n(c)}else r(l)},a=setTimeout(()=>o(new Error("CDP /json/list timed out")),t);s=Bf.get({host:"127.0.0.1",port:e,path:"/json/list"},c=>{if(c.statusCode!==200)return c.resume(),o(new Error(`CDP /json/list returned HTTP ${c.statusCode}`));let l=[],f=0,u=!1;c.on("data",d=>{if(f+=d.length,f>Nf)return c.destroy(),o(new Error("CDP /json/list exceeded 4 MiB limit"));l.push(d)}),c.on("aborted",()=>o(new Error("CDP /json/list response aborted"))),c.on("error",d=>o(d)),c.on("end",()=>{u=!0;try{let d=JSON.parse(Buffer.concat(l).toString("utf8"));o(null,Array.isArray(d)?d:[])}catch(d){o(d)}}),c.on("close",()=>{u||o(new Error("CDP /json/list connection closed prematurely"))})}),s.on("error",c=>o(c))})}var ii=ye.dirname(Ff(import.meta.url)),xr={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:"[AGY Stickers] Pre-installed 16 original animated ice-cube starter GIFs (CC0, bilingual EN/ZH pre-tagged \u2014 works right away; remove anytime with 1 click in Studio without affecting your own memes).",coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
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
Also remove your local sticker library & index at ${e}? (Default: N keep your memes; enter Y for a clean wipe) [y/N]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${tn} (MIT License \xB7 by Vort3x)

Usage:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status [--dir <path>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--mode fast|precision] [--batch-size <1-16>] [--lang en|zh] [--context-hint "<hint>"]
  node dist/cli.mjs doctor [--repair] [--recover] [--data-dir <dir>]
  node dist/cli.mjs stats [--data-dir <dir>]
`},zh:{missingServer:"\u7F3A\u5C11 dist/server.mjs\uFF0C\u8BF7\u5148\u8FD0\u884C npm run build \u6216\u4E0B\u8F7D\u5B98\u65B9 Release \u538B\u7F29\u5305",alreadyInTarget:e=>`\u63D2\u4EF6\u5DF2\u4F4D\u4E8E\u76EE\u6807\u76EE\u5F55: ${e}`,missingMcpTpl:"\u7F3A\u5C11 assets/mcp.template.json\uFF0C\u65E0\u6CD5\u751F\u6210\u63D2\u4EF6 MCP \u914D\u7F6E",seededStarter:"[AGY Stickers] \u5DF2\u9884\u88C5 16 \u5F20\u539F\u521B\u6C34\u5F69\u5C0F\u51B0\u5757\u52A8\u56FE\u793A\u4F8B\uFF08CC0\uFF0C\u4E2D\u82F1\u6587\u6253\u6807\u5C31\u7EEA\u3001\u5F00\u7BB1\u5373\u7528\uFF1B\u968F\u65F6\u53EF\u5728\u56FE\u5E93\u4E00\u952E\u79FB\u9664\uFF0C\u4E0D\u5F71\u54CD\u4E2A\u4EBA\u8868\u60C5\uFF09\u3002",coreInstalled:e=>`[AGY Stickers] \u6838\u5FC3\u63D2\u4EF6\u5DF2\u5B89\u88C5\u81F3: ${e}`,nextStep:"\u4E0B\u4E00\u6B65\uFF1A\u6253\u5F00\u6216\u5237\u65B0 Antigravity\uFF0C\u5728\u63D2\u4EF6\u7BA1\u7406\u542F\u7528\u300CAGY Stickers\u300D\uFF0C\u4ECE\u4FA7\u8FB9\u680F + \u83DC\u5355\u6253\u5F00\u5373\u53EF\u4F7F\u7528\u3002",step1Core:`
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
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u4FDD\u7559\u4E2A\u4EBA\u56FE\u5E93\uFF1B\u5982\u9700\u5F7B\u5E95\u6E05\u7A7A\u8BF7\u8F93\u5165 Y) [y/N]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${tn} (MIT License \xB7 by Vort3x)

\u7528\u6CD5:
  node dist/cli.mjs install [--interactive] [--core-only] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs uninstall [--interactive] [--purge | --keep-data] [--lang en|zh] [--dir <path>]
  node dist/cli.mjs desktop install|uninstall|status [--restart] [--target <app.asar>]
  node dist/cli.mjs desktop sidecar-enable|sidecar-disable|sidecar-status [--dir <path>]
  node dist/cli.mjs import-folder <folder> [--data-dir <dir>]
  node dist/cli.mjs import-pack <zip> [--data-dir <dir>]
  node dist/cli.mjs export-pack [--out <zip>] [--data-dir <dir>]
  node dist/cli.mjs auto-tag [--provider gemini|openai] [--model <id>] [--base-url <url>] [--mode fast|precision] [--batch-size <1-16>] [--lang en|zh] [--context-hint "<hint>"]
  node dist/cli.mjs doctor [--repair] [--recover] [--data-dir <dir>]
  node dist/cli.mjs stats [--data-dir <dir>]
`}};function ha(){for(let e of[ye.resolve(ii,".."),ye.resolve(ii,"..","..")])if(ce.existsSync(ye.join(e,"plugin.json")))return e;return ye.resolve(ii,"..")}function Ht(){return ye.join(si.homedir(),".gemini","config","plugins","agy-stickers")}function pa(e,t){if(ce.statSync(e).isDirectory()){ce.mkdirSync(t,{recursive:!0});for(let r of ce.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||pa(ye.join(e,r),ye.join(t,r))}else ce.mkdirSync(ye.dirname(t),{recursive:!0}),ce.copyFileSync(e,t)}function Rf(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let o=e[n+1];r[i.slice(2)]=o&&!o.startsWith("--")?(n++,o):!0}}return{pos:t,flags:r}}function ga(){return String(process.execPath||"").trim()||"node"}function qr(e){try{return ce.lstatSync(e)}catch{return null}}function fa(e){try{ce.unlinkSync(e)}catch(t){if(process.platform==="win32"&&(t?.code==="EPERM"||t?.code==="EISDIR"))ce.rmdirSync(e);else throw t}}var Uf=/^(?:@?"(?:[^"]|"\^%")*"|call\s+"[^"]+"|'(?:[^']|'\\'')*'|[^\s"'=]+)\s+((?:\.[\\/])?dist[\\/]hook\.mjs(?:\s+.*)?)$/;function jf(e,t,{pinHooks:r=!0}={}){let n=ga(),i=JSON.parse(ce.readFileSync(t,"utf8"));if(i?.mcpServers&&typeof i.mcpServers=="object")for(let[o,a]of Object.entries(i.mcpServers))a&&typeof a=="object"&&(a.command==="node"||o==="agy_stickers")&&(a.command=n);if(ce.writeFileSync(ye.join(e,"mcp_config.json"),JSON.stringify(i,null,2)+`
`,"utf8"),r){let o=ye.join(e,"hooks.json");if(ce.existsSync(o)){let a=JSON.parse(ce.readFileSync(o,"utf8"));for(let c of Object.values(a||{}))if(!(!c||typeof c!="object")){for(let l of Object.values(c))if(Array.isArray(l))for(let f of l){if(!f||typeof f!="object"||typeof f.command!="string")continue;let u=f.command.match(/^node\s+(.+)$/),d=u?null:f.command.match(Uf),p=u?u[1]:d?d[1]:null;p&&(f.command=Ai(n,p))}}ce.writeFileSync(o,JSON.stringify(a,null,2)+`
`,"utf8")}}let s=ye.join(e,"sidecars","agy_stickers","sidecar.json");if(ce.existsSync(s))try{let o=JSON.parse(ce.readFileSync(s,"utf8"));o&&typeof o=="object"&&typeof o.command=="string"&&Array.isArray(o.args)&&o.args.some(a=>String(a).includes("sidecar.mjs"))&&(o.command=n,ce.writeFileSync(s,JSON.stringify(o,null,2)+`
`,"utf8"))}catch{}}function ma(e,{lang:t,dataDir:r}={}){let n=xr[Ye(t)],i=ha();if(!ce.existsSync(ye.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=ye.resolve(e||Ht()),o=Ar(i,s),a=o&&ce.existsSync(ye.join(s,".git"));if(!o){let l=["plugin.json","hooks.json","agy-market.json","LICENSE","SECURITY.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(ce.existsSync(s)&&ce.readdirSync(s).length>0){let u=!1,d=ye.join(s,"plugin.json");if(ce.existsSync(d))try{u=JSON.parse(ce.readFileSync(d,"utf8"))?.name==="agy-stickers"}catch{}if(!u)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}ce.mkdirSync(s,{recursive:!0});for(let f of l){let u=ye.join(i,f);if(!ce.existsSync(u))continue;let d=ye.join(s,f);ce.existsSync(d)&&ce.rmSync(d,{recursive:!0,force:!0}),pa(u,d)}}if(!a){let l=Ye(t),f=ye.join(i,"assets",l==="zh"?"overview.zh-CN.md":"overview.en.md"),u=ye.join(i,l==="zh"?"README.zh-CN.md":"README.md"),d=ce.existsSync(f)?f:u,p=ye.join(s,"README.md");ce.existsSync(d)&&!Ar(d,p)&&ce.copyFileSync(d,p);for(let h of["README.en.md","README.zh-CN.md"]){let m=ye.join(s,h);if(ce.existsSync(m))try{ce.unlinkSync(m)}catch{}}try{let h=ye.join(s,"plugin.json");if(ce.existsSync(h)){let m=JSON.parse(ce.readFileSync(h,"utf8"));l==="zh"?(m.displayName="\u4E2A\u4EBA\u8868\u60C5\u5E93",m.description="\u672C\u5730\u4F18\u5148\u7684 Antigravity \u4E2A\u4EBA\u8868\u60C5\u5305\u4E0E GIF \u6597\u56FE\u63D2\u4EF6\uFF1AAI \u96F6\u56FE\u50CF Token \u9759\u9ED8\u81EA\u52A8\u6597\u56FE\uFF0CStudio \u4FA7\u680F\u652F\u6301\u6574\u6587\u4EF6\u5939\u62D6\u5165\u3001\u5408\u96C6\u5927\u56FE\u81EA\u7531\u5207\u56FE\u3001\u62C9\u6846\u591A\u9009\u300116 \u5408 1 \u514D Key \u89C6\u89C9\u6253\u6807\u4E0E\u53EF\u9009\u684C\u9762 Alt+E / \u8BED\u4E49\u8054\u60F3\u3002",m.suggestedPrompts=["\u6253\u5F00 AGY Stickers \u4E2A\u4EBA\u8868\u60C5\u5E93","\u628A\u6211\u672C\u5730\u6587\u4EF6\u5939\u91CC\u7684\u8868\u60C5\u5BFC\u5165\u5E76\u6279\u91CF\u6253\u6807","\u627E\u4E00\u5F20\u7591\u60D1\u6216\u9707\u60CA\u7684\u8868\u60C5\u5305"]):(m.displayName="AGY Stickers",m.description="Local-first personal meme & GIF chat MCP App for Google Antigravity: zero-token silent AI meme replies, Studio sidebar with folder drag-drop, sheet splitter, marquee select, 16-in-1 no-key vision tagging, and optional Alt+E / semantic suggest.",m.suggestedPrompts=["Open the AGY Stickers studio","Import my local meme folder into agy-stickers and batch-tag it","Find a confused or shocked reaction meme"]),ce.writeFileSync(h,JSON.stringify(m,null,2)+`
`,"utf8")}}catch{}}let c=[ye.join(i,"assets","mcp.template.json"),ye.join(i,"mcp_config.json")].find(l=>ce.existsSync(l));if(!c)throw new Error(n.missingMcpTpl);jf(s,c,{pinHooks:!a});try{new Et(mt(r)).ensureStarterSeeded(s,{lang:t,inspectBuffer:l=>At(l,{includeFingerprint:!0})})&&console.log(n.seededStarter)}catch{}console.log(o?n.alreadyInTarget(s):n.coreInstalled(s)),console.log(n.nextStep)}async function Kr(e,t=!0){if(!process.stdin.isTTY)return t;let{createInterface:r}=await import("node:readline/promises"),n=r({input:process.stdin,output:process.stdout});try{let i=(await n.question(e)).trim().toLowerCase();return i?i==="y"||i==="yes":t}finally{n.close()}}async function $f({targetDir:e,target:t,dataDir:r,configPath:n,coreOnly:i=!1,lang:s}={}){let o=xr[Ye(s)];if(console.log(o.step1Core),ma(e,{lang:s,dataDir:r}),i||!process.stdin.isTTY)return;let a=mr({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(o.noDesktopCompat);if(process.platform==="darwin"&&ri(a.target)){if(console.log(o.macFuseSkip),await Kr(o.qMacSidecarEnable,!1)){let l=wa(e,{configPath:n});console.log(o.sidecarEnabled(l))}return}if(a.installed)console.log(o.qDesktopRefresh);else if(console.log(o.step2Intro),console.log(process.platform==="win32"?o.step2WinNote:o.step2UnixNote),!await Kr(o.qDesktopEnable,!0))return console.log(o.desktopSkipped);let c=gr("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(c.changed?o.desktopWritten(c.target):o.desktopUpToDate(c.target)),process.platform!=="win32"&&console.log(o.restartHint)}function ua(e,t){let r=ye.resolve(String(e||"")),n=qr(r);if(!n)return;let i=d=>process.platform==="win32"?d.toLowerCase():d,s=ye.resolve(si.homedir()),o=ot(s),a=ot(process.cwd()),c=Array.from(new Set([i(s),i(o),i(a)])),l=d=>{let p=i(d),h=i(ye.parse(d).root),m=ye.sep,y=p.endsWith(m)?p:p+m;return p===h?!0:c.some(b=>p===b||b.startsWith(y))};if(n.isSymbolicLink()){let d=i(r)===i(ye.parse(r).root)?r:ye.join(ot(ye.dirname(r)),ye.basename(r));if(l(d))throw new Error(`Refusing to unlink protected symlink path: ${d}`);let p=ye.basename(d).toLowerCase(),h=ye.resolve(o,".gemini","config","plugins","agy-stickers"),m=ye.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),y=t==="plugin"?i(d)===i(h):i(d)===i(m),b=!1;if(t==="plugin"){let x=ye.join(r,"plugin.json");if(ce.existsSync(x))try{b=JSON.parse(ce.readFileSync(x,"utf8"))?.name==="agy-stickers"}catch{}}else if(t==="data"){let x=ye.join(r,"library.json");if(b=ce.existsSync(ye.join(r,"desktop-state.json")),!b&&ce.existsSync(x))try{b=Array.isArray(JSON.parse(ce.readFileSync(x,"utf8"))?.stickers)}catch{}}if(p!=="agy-stickers"&&!y&&!b)throw new Error(`Refusing to unlink "${d}": not a recognized agy-stickers ${t} path`);return}let f=ot(r);if(l(f))throw new Error(`Refusing to recursively remove protected path: ${f}`);let u=ye.basename(f).toLowerCase();if(t==="plugin"){let d=!1,p=ye.join(f,"plugin.json");if(ce.existsSync(p))try{d=JSON.parse(ce.readFileSync(p,"utf8"))?.name==="agy-stickers"}catch{}if(!d)throw new Error(`Refusing to remove "${f}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let d=ye.join(f,"library.json"),p=ce.existsSync(ye.join(f,"desktop-state.json"));if(!p&&ce.existsSync(d))try{p=Array.isArray(JSON.parse(ce.readFileSync(d,"utf8"))?.stickers)}catch{}let h=ye.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),m=i(f)===i(h);if(!p&&!m)throw new Error(`Refusing to purge "${f}": not a recognized agy-stickers data directory`)}}function Gf(e){return Ar(e||Ht(),Ht())}function oi(e,t){return!!t||Gf(e)}function da(e,t){let r=a=>{let c=ye.resolve(String(a||""));return process.platform==="win32"||process.platform==="darwin"?c.toLowerCase():c},n=r(e),i=r(t);if(n===i)return!0;let s=ye.sep,o=i.endsWith(s)?i:i+s;return n.startsWith(o)}function ya(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,configPath:i,lang:s}={}){let o=xr[Ye(s)],a=ye.resolve(e||Ht()),c=mt(n),l=oi(a,i),f=qr(a),u=qr(c);if(!r&&f&&u){let p=ot(a),h=ot(c),m=!f.isSymbolicLink()&&da(h,p),y=da(c,a);if(m||y)throw new Error(`Refusing to remove plugin directory "${p}" while preserving overlapping data directory "${h}". Move your data directory out first or pass --purge to delete both.`)}if(f?(ua(a,"plugin"),f.isSymbolicLink()?fa(a):ce.rmSync(a,{recursive:!0,force:!0}),console.log(o.uninstalledDir(a))):console.log(o.notInstalled(a)),l)try{ai(Vr(i),!1)}catch{}let d=qr(c);r?d&&(ua(c,"data"),d.isSymbolicLink()?fa(c):ce.rmSync(c,{recursive:!0,force:!0}),console.log(o.purgedData(c))):ce.existsSync(c)&&(console.log(o.keptData(c)),!t&&ce.existsSync(ye.join(c,"desktop-state.json"))&&console.log(o.desktopStillActive))}async function zf({targetDir:e,target:t,dataDir:r,configPath:n,purgeFlag:i,keepDataFlag:s,lang:o}={}){let a=xr[Ye(o)],c=!1,l=mr({target:t,dataDir:r});if(l.found&&l.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Kr(a.qUninstDesktop,!0))){let d=gr("uninstall",{target:t||l.target,dataDir:r,restart:process.platform==="win32"});console.log(d.changed?a.desktopRestored(d.target):a.desktopAlreadyStock(d.target)),c=!0}let f=mt(r),u=!1;i?u=!0:!s&&ce.existsSync(f)&&process.stdin.isTTY&&(u=await Kr(a.qPurgeData(f),!1)),ya(e,{silentDesktopHint:c,purgeData:u,dataDir:r,configPath:n,lang:o})}function Xe(e,t="",r=!1){if(e===void 0)return r;if(e===!0||e===!1)return e;let n=String(e).trim().toLowerCase();if(n==="true"||n==="1"||n==="yes"||n==="on")return!0;if(n==="false"||n==="0"||n==="no"||n==="off"||n==="")return!1;throw new Error(`Invalid boolean value for --${t}: "${e}"`)}function Vr(e){return ye.resolve(e||ye.join(si.homedir(),".gemini","config","config.json"))}function xa(e){let t=ye.resolve(e||Ht()),r=ye.join(t,"plugin.json");if(!ce.existsSync(r))throw new Error(`Plugin is not installed at "${t}". Run "node dist/cli.mjs install" first.`);let n=null;try{n=JSON.parse(ce.readFileSync(r,"utf8"))}catch{}if(n?.name!=="agy-stickers")throw new Error(`Refusing operation on "${t}": not a recognized agy-stickers plugin directory`);return t}var yr="agy-stickers/agy_stickers";function ba(e){if(!ce.existsSync(e))return{exists:!1,data:{},valid:!0};try{let t=JSON.parse(ce.readFileSync(e,"utf8"));return!t||typeof t!="object"||Array.isArray(t)?{exists:!0,data:null,valid:!1}:{exists:!0,data:t,valid:!0}}catch{return{exists:!0,data:null,valid:!1}}}function ai(e,t){let r=ba(e);if(!r.valid)throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${e}`);let n=r.data||{};return t?((!n.sidecars||typeof n.sidecars!="object"||Array.isArray(n.sidecars))&&(n.sidecars={}),n.sidecars[yr]={...n.sidecars[yr]||{},enabled:!0},Oe(e,JSON.stringify(n,null,2)+`
`),!0):n.sidecars&&typeof n.sidecars=="object"&&Object.prototype.hasOwnProperty.call(n.sidecars,yr)?(delete n.sidecars[yr],Oe(e,JSON.stringify(n,null,2)+`
`),!0):!1}function ci(e){let t=ye.resolve(e||Ht());return{dest:t,dir:ye.join(t,"sidecars","agy_stickers"),file:ye.join(t,"sidecars","agy_stickers","sidecar.json")}}function wa(e,{configPath:t}={}){let r=ha(),n=xa(e),{dir:i,file:s}=ci(n),o=[ye.join(n,"assets","sidecar.template.json"),ye.join(r,"assets","sidecar.template.json")].find(c=>ce.existsSync(c));if(!o)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");ce.mkdirSync(i,{recursive:!0});let a=JSON.parse(ce.readFileSync(o,"utf8"));return a&&typeof a=="object"&&a.command==="node"&&(a.command=ga()),ce.writeFileSync(s,JSON.stringify(a,null,2)+`
`,"utf8"),oi(n,t)&&ai(Vr(t),!0),s}function Hf(e,{configPath:t}={}){let r=xa(e),{dir:n,file:i}=ci(r),s=oi(r,t)?ai(Vr(t),!1):!1,o=!1;ce.existsSync(i)&&(ce.unlinkSync(i),o=!0);try{ce.existsSync(n)&&ce.readdirSync(n).length===0&&ce.rmdirSync(n)}catch{}let a=ye.join(r,"sidecars");try{ce.existsSync(a)&&ce.readdirSync(a).length===0&&ce.rmdirSync(a)}catch{}return{removed:o||s,dest:i}}async function Wf({targetDir:e,target:t,dataDir:r,configPath:n}={}){let{file:i}=ci(e),s=ce.existsSync(i),o=Vr(n),a=ba(o),c=!!(a.valid&&a.data?.sidecars?.[yr]?.enabled===!0),l=ca({portFile:ni()}),f=!1;if(l.port)try{await la(l.port,{timeoutMs:800}),f=!0}catch{}let u=mr({target:t,dataDir:r});return{installed:s,enabledInConfig:c,enabled:s&&c,sidecarConfigPath:i,globalConfigPath:o,devToolsPortFile:l.portFile,devToolsPort:l.port,portSource:l.source,cdpReachable:f,asarInstalled:!!u.installed}}var St=e=>console.log(JSON.stringify(e,null,2));async function Yf(){if((Number(String(process.versions?.node||"0").split(".")[0])||0)<20)throw new Error(`Node.js 20+ is required (found v${process.versions?.node||"unknown"}). Please upgrade from https://nodejs.org/`);let{pos:t,flags:r}=Rf(process.argv.slice(2)),n=t[0],i=r.lang,s=xr[Ye(i)];if(!n||n==="help"||r.help)return console.log(s.help);let o=r["data-dir"];if(n==="install")return Xe(r.interactive,"interactive")?$f({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,coreOnly:Xe(r["core-only"],"core-only"),lang:i}):ma(r.dir,{lang:i,dataDir:o});if(n==="uninstall")return Xe(r.interactive,"interactive")?zf({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,purgeFlag:Xe(r.purge,"purge"),keepDataFlag:Xe(r["keep-data"],"keep-data"),lang:i}):ya(r.dir,{purgeData:Xe(r.purge,"purge"),dataDir:o,configPath:r.config,lang:i});if(n==="desktop"){let c=t[1],l=r.target,f=Xe(r.restart,"restart");if(c==="install"||c==="uninstall"){let u=gr(c,{target:l,dataDir:o,restart:f}),d=c==="install"?u.changed?s.desktopWritten(u.target):s.desktopUpToDate(u.target):u.changed?s.desktopRestored(u.target):s.desktopAlreadyStock(u.target);console.log(d),f||console.log(s.restartHint);return}if(c==="status")return St(mr({target:l,dataDir:o}));if(c==="watch")return void oa({target:l,dataDir:o});if(c==="sidecar-enable"){let u=wa(r.dir,{configPath:r.config});return console.log(s.sidecarEnabled(u))}if(c==="sidecar-disable"){let u=Hf(r.dir,{configPath:r.config});return console.log(u.removed?s.sidecarDisabled(u.dest):s.sidecarNotEnabled(u.dest))}if(c==="sidecar-status")return St(await Wf({targetDir:r.dir,target:l,dataDir:o,configPath:r.config}));throw new Error(`Unknown desktop subcommand: ${c}`)}if(n==="doctor"){let c=Xe(r.repair,"repair"),l=Xe(r.recover,"recover"),f=new Et(o,{createDirs:c||l}).doctor({repair:c,recover:l,inspectBuffer:u=>At(u,{includeFingerprint:!0})});St(f),f.healthy||(process.exitCode=1);return}if(n==="stats"){let c=new Et(o,{createDirs:!1});return St({dataDir:c.dataDir,...c.stats()})}let a=new Et(o);if(n==="import-folder"){if(!t[1])throw new Error("Please specify a local folder path");return St(Mo(a,t[1],{recursive:!Xe(r["no-recursive"],"no-recursive"),dedupePerceptual:!Xe(r["no-dedupe"],"no-dedupe"),limit:Number(r.limit)||300}))}if(n==="import-pack"){if(!t[1])throw new Error("Please specify a ZIP pack path");let c=ye.resolve(t[1]),l;try{l=ce.statSync(c)}catch{l=null}if(!l||!l.isFile())throw new Error(`ZIP pack file not found: ${c}`);if(l.size>ct)throw new Error(`ZIP pack exceeds ${Math.round(ct/1024/1024)} MiB limit`);return St(To(a,ce.readFileSync(c)))}if(n==="export-pack")return St(Co(a,{outPath:r.out}));if(n==="auto-tag"){let c="fast";if(r.mode!==void 0){if(typeof r.mode!="string")throw new Error('Missing value for --mode. Expected "fast" or "precision".');let u=r.mode.trim().toLowerCase();if(u!=="fast"&&u!=="precision")throw new Error(`Invalid --mode value: "${r.mode}". Expected "fast" or "precision".`);c=u}let l;if(r["batch-size"]!==void 0){let u=r["batch-size"];if(typeof u!="string"||!/^\d+$/.test(u.trim()))throw new Error(`Invalid --batch-size value: "${u}". Expected an integer from 1 to 16.`);let d=Number(u.trim());if(d<1||d>16)throw new Error(`Invalid --batch-size value: "${u}". Expected an integer from 1 to 16.`);l=d}let f=await $o(a,{provider:r.provider||(r["env-key"]?"":"gemini"),keySource:r["env-key"]?"env":Xe(r["no-key"],"no-key")?"none":"auto",envKeyName:r["env-key"]||"",apiKey:r["api-key"],baseUrl:r["base-url"],model:r.model,lang:Ye(i),mode:c,...l!==void 0?{batchSize:l}:{},contextHint:typeof r["context-hint"]=="string"?r["context-hint"]:"",onProgress:u=>console.log(s.batchProgress(u))});St(f),(f.errors.length>0||f.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${n}`)}Yf().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
