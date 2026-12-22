#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var ea=Object.create;var pi=Object.defineProperty;var ta=Object.getOwnPropertyDescriptor;var ra=Object.getOwnPropertyNames;var na=Object.getPrototypeOf,ia=Object.prototype.hasOwnProperty;var Ne=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var _e=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var sa=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of ra(t))!ia.call(e,i)&&i!==r&&pi(e,i,{get:()=>t[i],enumerable:!(n=ta(t,i))||n.enumerable});return e};var Yr=(e,t,r)=>(r=e!=null?ea(na(e)):{},sa(t||!e||!e.__esModule?pi(r,"default",{value:e,enumerable:!0}):r,e));var bn=_e((jf,qi)=>{"use strict";var el=Ne("util"),Yi=Ne("stream"),We=qi.exports=function(){Yi.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};el.inherits(We,Yi);We.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};We.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};We.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};We.prototype.destroySoon=We.prototype.end;We.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};We.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};We.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};We.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};We.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var wn=_e(vn=>{"use strict";var ft=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];vn.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,o=(t-i)/8;for(let a=0;a<ft.length;a++){let f=ft[a],c=s*f.x.length,u=o*f.y.length;for(let l=0;l<f.x.length&&f.x[l]<n;l++)c++;for(let l=0;l<f.y.length&&f.y[l]<i;l++)u++;c>0&&u>0&&r.push({width:c,height:u,index:a})}return r};vn.getInterlaceIterator=function(e){return function(t,r,n){let i=t%ft[n].x.length,s=(t-i)/ft[n].x.length*8+ft[n].x[i],o=r%ft[n].y.length,a=(r-o)/ft[n].y.length*8+ft[n].y[o];return s*4+a*e*4}}});var Sn=_e(($f,Wi)=>{"use strict";Wi.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),o=Math.abs(i-r),a=Math.abs(i-n);return s<=o&&s<=a?t:o<=a?r:n}});var kn=_e((zf,Vi)=>{"use strict";var tl=wn(),rl=Sn();function Ki(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var Mt=Vi.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,o=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let a=tl.getImagePasses(r,n);for(let f=0;f<a.length;f++)this._images.push({byteWidth:Ki(a[f].width,s,o),height:a[f].height,lineIndex:0})}else this._images.push({byteWidth:Ki(r,s,o),height:n,lineIndex:0});o===8?this._xComparison=s:o===16?this._xComparison=s*2:this._xComparison=1};Mt.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};Mt.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let o=e[1+s],a=s>i?t[s-n]:0;t[s]=o+a}};Mt.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],o=n?n[i]:0;t[i]=s+o}};Mt.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],f=s?s[o]:0,c=o>i?t[o-n]:0,u=Math.floor((c+f)/2);t[o]=a+u}};Mt.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],f=s?s[o]:0,c=o>i?t[o-n]:0,u=o>i&&s?s[o-n]:0,l=rl(c,f,u);t[o]=a+l}};Mt.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var Zi=_e((Hf,Ji)=>{"use strict";var nl=Ne("util"),Xi=bn(),il=kn(),sl=Ji.exports=function(e){Xi.call(this);let t=[],r=this;this._filter=new il(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};nl.inherits(sl,Xi)});var It=_e((Yf,Qi)=>{"use strict";Qi.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var An=_e((qf,es)=>{"use strict";var En=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;En[e]=t}})();var _n=es.exports=function(){this._crc=-1};_n.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=En[(this._crc^e[t])&255]^this._crc>>>8;return!0};_n.prototype.crc32=function(){return this._crc^-1};_n.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=En[(t^e[r])&255]^t>>>8;return t^-1}});var Cn=_e((Wf,ts)=>{"use strict";var Ie=It(),ol=An(),Pe=ts.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Ie.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Ie.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Ie.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Ie.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Ie.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Ie.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Pe.prototype.start=function(){this.read(Ie.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Pe.prototype._parseSignature=function(e){let t=Ie.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Pe.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Ie.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new ol,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Pe.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Pe.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Pe.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Pe.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Pe.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],o=e[11],a=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Ie.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(o!==0){this.error(new Error("Unsupported filter method"));return}if(a!==0&&a!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let f=Ie.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!a,palette:!!(i&Ie.COLORTYPE_PALETTE),color:!!(i&Ie.COLORTYPE_COLOR),alpha:!!(i&Ie.COLORTYPE_ALPHA),bpp:f,colorType:i}),this._handleChunkEnd()};Pe.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Pe.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Pe.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Pe.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Ie.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Ie.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Ie.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Pe.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Pe.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Ie.GAMMA_DIVISION),this._handleChunkEnd()};Pe.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Pe.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Ie.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Pe.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Pe.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var Tn=_e(ns=>{"use strict";var rs=wn(),al=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],ll=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function cl(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let o,a,f,c,u,l,d,p;switch(t){default:throw new Error("unrecognised depth");case 16:d=e[n],n++,r.push((s<<8)+d);break;case 4:d=s&15,p=s>>4,r.push(p,d);break;case 2:u=s&3,l=s>>2&3,d=s>>4&3,p=s>>6&3,r.push(p,d,l,u);break;case 1:o=s&1,a=s>>1&1,f=s>>2&1,c=s>>3&1,u=s>>4&1,l=s>>5&1,d=s>>6&1,p=s>>7&1,r.push(p,d,l,u,c,f,a,o);break}}return{get:function(s){for(;r.length<s;)i();let o=r.slice(0,s);return r=r.slice(s),o},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function fl(e,t,r,n,i,s){let o=e.width,a=e.height,f=e.index;for(let c=0;c<a;c++)for(let u=0;u<o;u++){let l=r(u,c,f);al[n](t,i,l,s),s+=n}return s}function ul(e,t,r,n,i,s){let o=e.width,a=e.height,f=e.index;for(let c=0;c<a;c++){for(let u=0;u<o;u++){let l=i.get(n),d=r(u,c,f);ll[n](t,l,d,s)}i.resetAfterLine()}}ns.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,o=t.interlace,a;i!==8&&(a=cl(e,i));let f;i<=8?f=Buffer.alloc(r*n*4):f=new Uint16Array(r*n*4);let c=Math.pow(2,i)-1,u=0,l,d;if(o)l=rs.getImagePasses(r,n),d=rs.getInterlaceIterator(r,n);else{let p=0;d=function(){let h=p;return p+=4,h},l=[{width:r,height:n}]}for(let p=0;p<l.length;p++)i===8?u=fl(l[p],f,d,s,e,u):ul(l[p],f,d,s,a,c);if(i===8){if(u!==e.length)throw new Error("extra data found")}else a.end();return f}});var Mn=_e((Vf,is)=>{"use strict";function dl(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let f=i[e[s]];if(!f)throw new Error("index "+e[s]+" not in palette");for(let c=0;c<4;c++)t[s+c]=f[c];s+=4}}function hl(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let f=!1;if(i.length===1?i[0]===e[s]&&(f=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(f=!0),f)for(let c=0;c<4;c++)t[s+c]=0;s+=4}}function pl(e,t,r,n,i){let s=255,o=Math.pow(2,i)-1,a=0;for(let f=0;f<n;f++)for(let c=0;c<r;c++){for(let u=0;u<4;u++)t[a+u]=Math.floor(e[a+u]*s/o+.5);a+=4}}is.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,o=t.colorType,a=t.transColor,f=t.palette,c=e;return o===3?dl(e,c,i,s,f):(a&&hl(e,c,i,s,a),n!==8&&!r&&(n===16&&(c=Buffer.alloc(i*s*4)),pl(e,c,i,s,n))),c}});var as=_e((Xf,os)=>{"use strict";var gl=Ne("util"),In=Ne("zlib"),ss=bn(),ml=Zi(),yl=Cn(),xl=Tn(),bl=Mn(),et=os.exports=function(e){ss.call(this),this._parser=new yl(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};gl.inherits(et,ss);et.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};et.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=In.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,In.Z_MIN_CHUNK);this._inflate=In.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(a){i&&s(a)}),this._filter.on("complete",this._complete.bind(this));let o=this._filter.write.bind(this._filter);this._inflate.on("data",function(a){i&&(a.length>i&&(a=a.slice(0,i)),i-=a.length,o(a))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};et.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new ml(this._bitmapInfo)};et.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};et.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};et.prototype._simpleTransparency=function(){this._metaData.alpha=!0};et.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};et.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};et.prototype._complete=function(e){if(this.errord)return;let t;try{let r=xl.dataToBitMap(e,this._bitmapInfo);t=bl(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var cs=_e((Jf,ls)=>{"use strict";var Ye=It();ls.exports=function(e,t,r,n){let i=[Ye.COLORTYPE_COLOR_ALPHA,Ye.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let h=(function(){let g=new ArrayBuffer(2);return new DataView(g).setInt16(0,256,!0),new Int16Array(g)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&h)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),o=255,a=Ye.COLORTYPE_TO_BPP_MAP[n.inputColorType];a===4&&!n.inputHasAlpha&&(a=3);let f=Ye.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(o=65535,f*=2);let c=Buffer.alloc(t*r*f),u=0,l=0,d=n.bgColor||{};d.red===void 0&&(d.red=o),d.green===void 0&&(d.green=o),d.blue===void 0&&(d.blue=o);function p(){let h,g,m,y=o;switch(n.inputColorType){case Ye.COLORTYPE_COLOR_ALPHA:y=s[u+3],h=s[u],g=s[u+1],m=s[u+2];break;case Ye.COLORTYPE_COLOR:h=s[u],g=s[u+1],m=s[u+2];break;case Ye.COLORTYPE_ALPHA:y=s[u+1],h=s[u],g=h,m=h;break;case Ye.COLORTYPE_GRAYSCALE:h=s[u],g=h,m=h;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(y/=o,h=Math.min(Math.max(Math.round((1-y)*d.red+y*h),0),o),g=Math.min(Math.max(Math.round((1-y)*d.green+y*g),0),o),m=Math.min(Math.max(Math.round((1-y)*d.blue+y*m),0),o))),{red:h,green:g,blue:m,alpha:y}}for(let h=0;h<r;h++)for(let g=0;g<t;g++){let m=p(s,u);switch(n.colorType){case Ye.COLORTYPE_COLOR_ALPHA:case Ye.COLORTYPE_COLOR:n.bitDepth===8?(c[l]=m.red,c[l+1]=m.green,c[l+2]=m.blue,i&&(c[l+3]=m.alpha)):(c.writeUInt16BE(m.red,l),c.writeUInt16BE(m.green,l+2),c.writeUInt16BE(m.blue,l+4),i&&c.writeUInt16BE(m.alpha,l+6));break;case Ye.COLORTYPE_ALPHA:case Ye.COLORTYPE_GRAYSCALE:{let y=(m.red+m.green+m.blue)/3;n.bitDepth===8?(c[l]=y,i&&(c[l+1]=m.alpha)):(c.writeUInt16BE(y,l),i&&c.writeUInt16BE(m.alpha,l+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}u+=a,l+=f}return c}});var ds=_e((Zf,us)=>{"use strict";var fs=Sn();function vl(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function wl(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function Sl(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,f=e[t+o]-a;n[i+o]=f}}function kl(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=e[t+s]-o;i+=Math.abs(a)}return i}function El(e,t,r,n,i){for(let s=0;s<r;s++){let o=t>0?e[t+s-r]:0,a=e[t+s]-o;n[i+s]=a}}function _l(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let o=t>0?e[s-r]:0,a=e[s]-o;n+=Math.abs(a)}return n}function Al(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,f=t>0?e[t+o-r]:0,c=e[t+o]-(a+f>>1);n[i+o]=c}}function Cl(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,f=e[t+s]-(o+a>>1);i+=Math.abs(f)}return i}function Tl(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,f=t>0?e[t+o-r]:0,c=t>0&&o>=s?e[t+o-(r+s)]:0,u=e[t+o]-fs(a,f,c);n[i+o]=u}}function Ml(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,f=t>0&&s>=n?e[t+s-(r+n)]:0,c=e[t+s]-fs(o,a,f);i+=Math.abs(c)}return i}var Il={0:vl,1:Sl,2:El,3:Al,4:Tl},Ll={0:wl,1:kl,2:_l,3:Cl,4:Ml};us.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let o=t*i,a=0,f=0,c=Buffer.alloc((o+1)*r),u=s[0];for(let l=0;l<r;l++){if(s.length>1){let d=1/0;for(let p=0;p<s.length;p++){let h=Ll[s[p]](e,f,o,i);h<d&&(u=s[p],d=h)}}c[a]=u,a++,Il[u](e,f,o,c,a,i),a+=o,f+=o}return c}});var Ln=_e((Qf,hs)=>{"use strict";var Re=It(),Pl=An(),Ol=cs(),Dl=ds(),Bl=Ne("zlib"),ut=hs.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||Bl.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:Re.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:Re.COLORTYPE_COLOR_ALPHA,[Re.COLORTYPE_GRAYSCALE,Re.COLORTYPE_COLOR,Re.COLORTYPE_COLOR_ALPHA,Re.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([Re.COLORTYPE_GRAYSCALE,Re.COLORTYPE_COLOR,Re.COLORTYPE_COLOR_ALPHA,Re.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};ut.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};ut.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};ut.prototype.filterData=function(e,t,r){let n=Ol(e,t,r,this._options),i=Re.COLORTYPE_TO_BPP_MAP[this._options.colorType];return Dl(n,t,r,this._options,i)};ut.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(Pl.crc32(n.slice(4,n.length-4)),n.length-4),n};ut.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*Re.GAMMA_DIVISION),0),this._packChunk(Re.TYPE_gAMA,t)};ut.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(Re.TYPE_IHDR,r)};ut.prototype.packIDAT=function(e){return this._packChunk(Re.TYPE_IDAT,e)};ut.prototype.packIEND=function(){return this._packChunk(Re.TYPE_IEND,null)}});var ys=_e((eu,ms)=>{"use strict";var Nl=Ne("util"),ps=Ne("stream"),Fl=It(),Rl=Ln(),gs=ms.exports=function(e){ps.call(this);let t=e||{};this._packer=new Rl(t),this._deflate=this._packer.createDeflate(),this.readable=!0};Nl.inherits(gs,ps);gs.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(Fl.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var ks=_e((Xt,Ss)=>{"use strict";var xs=Ne("assert").ok,Lt=Ne("zlib"),Ul=Ne("util"),bs=Ne("buffer").kMaxLength;function vt(e){if(!(this instanceof vt))return new vt(e);e&&e.chunkSize<Lt.Z_MIN_CHUNK&&(e.chunkSize=Lt.Z_MIN_CHUNK),Lt.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function jl(e){return new vt(e)}function vs(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}vt.prototype._processChunk=function(e,t,r){if(typeof r=="function")return Lt.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,o=this._maxLength,a=0,f=[],c=0,u;this.on("error",function(h){u=h});function l(h,g){if(n._hadError)return;let m=s-g;if(xs(m>=0,"have should not go down"),m>0){let y=n._buffer.slice(n._offset,n._offset+m);if(n._offset+=m,y.length>o&&(y=y.slice(0,o)),f.push(y),c+=y.length,o-=y.length,o===0)return!1}return(g===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),g===0?(a+=i-h,i=h,!0):!1}xs(this._handle,"zlib binding closed");let d;do d=this._handle.writeSync(t,e,a,i,this._buffer,this._offset,s),d=d||this._writeState;while(!this._hadError&&l(d[0],d[1]));if(this._hadError)throw u;if(c>=bs)throw vs(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+bs.toString(16)+" bytes");let p=Buffer.concat(f,c);return vs(this),p};Ul.inherits(vt,Lt.Inflate);function Gl(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=Lt.Z_FINISH),e._processChunk(t,r)}function ws(e,t){return Gl(new vt(t),e)}Ss.exports=Xt=ws;Xt.Inflate=vt;Xt.createInflate=jl;Xt.inflateSync=ws});var Pn=_e((tu,_s)=>{"use strict";var Es=_s.exports=function(e){this._buffer=e,this._reads=[]};Es.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};Es.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var Cs=_e(As=>{"use strict";var $l=Pn(),zl=kn();As.process=function(e,t){let r=[],n=new $l(e);return new zl(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var Ls=_e((nu,Is)=>{"use strict";var Ts=!0,Ms=Ne("zlib"),Hl=ks();Ms.deflateSync||(Ts=!1);var Yl=Pn(),ql=Cs(),Wl=Cn(),Kl=Tn(),Vl=Mn();Is.exports=function(e,t){if(!Ts)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(L){r=L}let i;function s(L){i=L}function o(L){i.transColor=L}function a(L){i.palette=L}function f(){i.alpha=!0}let c;function u(L){c=L}let l=[];function d(L){l.push(L)}let p=new Yl(e);if(new Wl(t,{read:p.read.bind(p),error:n,metadata:s,gamma:u,palette:a,transColor:o,inflateData:d,simpleTransparency:f}).start(),p.process(),r)throw r;let g=Buffer.concat(l);l.length=0;let m;if(i.interlace)m=Ms.inflateSync(g);else{let b=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;m=Hl(g,{chunkSize:b,maxLength:b})}if(g=null,!m||!m.length)throw new Error("bad png - invalid inflate data response");let y=ql.process(m,i);g=null;let C=Kl.dataToBitMap(y,i);y=null;let x=Vl(C,i,t.skipRescale);return i.data=x,i.gamma=c||0,i}});var Bs=_e((iu,Ds)=>{"use strict";var Ps=!0,Os=Ne("zlib");Os.deflateSync||(Ps=!1);var Xl=It(),Jl=Ln();Ds.exports=function(e,t){if(!Ps)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new Jl(r),i=[];i.push(Buffer.from(Xl.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),o=Os.deflateSync(s,n.getDeflateOptions());if(s=null,!o||!o.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(o)),i.push(n.packIEND()),Buffer.concat(i)}});var Ns=_e(On=>{"use strict";var Zl=Ls(),Ql=Bs();On.read=function(e,t){return Zl(e,t||{})};On.write=function(e,t){return Ql(e,t)}});var Us=_e(Rs=>{"use strict";var ec=Ne("util"),Fs=Ne("stream"),tc=as(),rc=ys(),nc=Ns(),je=Rs.PNG=function(e){Fs.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new tc(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new rc(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};ec.inherits(je,Fs);je.sync=nc;je.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};je.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};je.prototype.write=function(e){return this._parser.write(e),!0};je.prototype.end=function(e){this._parser.end(e)};je.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};je.prototype._gamma=function(e){this.gamma=e};je.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};je.bitblt=function(e,t,r,n,i,s,o,a){if(r|=0,n|=0,i|=0,s|=0,o|=0,a|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(o>t.width||a>t.height||o+i>t.width||a+s>t.height)throw new Error("bitblt writing outside image");for(let f=0;f<s;f++)e.data.copy(t.data,(a+f)*t.width+o<<2,(n+f)*e.width+r<<2,(n+f)*e.width+r+i<<2)};je.prototype.bitblt=function(e,t,r,n,i,s,o){return je.bitblt(this,e,t,r,n,i,s,o),this};je.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};je.prototype.adjustGamma=function(){je.adjustGamma(this)}});var $s=_e((au,_r)=>{var Gs=Gs||function(e){return Buffer.from(e).toString("base64")};function ic(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),o=new Array(64),a=new Array(64),f,c,u,l,d=new Array(65535),p=new Array(65535),h=new Array(64),g=new Array(64),m=[],y=0,C=7,x=new Array(64),L=new Array(64),b=new Array(64),P=new Array(256),w=new Array(2048),A,I=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],k=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],O=[0,1,2,3,4,5,6,7,8,9,10,11],W=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],U=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],N=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],j=[0,1,2,3,4,5,6,7,8,9,10,11],z=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],G=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function $(T){for(var Q=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],oe=0;oe<64;oe++){var ie=n((Q[oe]*T+50)/100);ie<1?ie=1:ie>255&&(ie=255),i[I[oe]]=ie}for(var ae=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],se=0;se<64;se++){var ye=n((ae[se]*T+50)/100);ye<1?ye=1:ye>255&&(ye=255),s[I[se]]=ye}for(var ce=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],ue=0,ge=0;ge<8;ge++)for(var q=0;q<8;q++)o[ue]=1/(i[I[ue]]*ce[ge]*ce[q]*8),a[ue]=1/(s[I[ue]]*ce[ge]*ce[q]*8),ue++}function Y(T,Q){for(var oe=0,ie=0,ae=new Array,se=1;se<=16;se++){for(var ye=1;ye<=T[se];ye++)ae[Q[ie]]=[],ae[Q[ie]][0]=oe,ae[Q[ie]][1]=se,ie++,oe++;oe*=2}return ae}function te(){f=Y(k,O),c=Y(N,j),u=Y(W,U),l=Y(z,G)}function V(){for(var T=1,Q=2,oe=1;oe<=15;oe++){for(var ie=T;ie<Q;ie++)p[32767+ie]=oe,d[32767+ie]=[],d[32767+ie][1]=oe,d[32767+ie][0]=ie;for(var ae=-(Q-1);ae<=-T;ae++)p[32767+ae]=oe,d[32767+ae]=[],d[32767+ae][1]=oe,d[32767+ae][0]=Q-1+ae;T<<=1,Q<<=1}}function X(){for(var T=0;T<256;T++)w[T]=19595*T,w[T+256>>0]=38470*T,w[T+512>>0]=7471*T+32768,w[T+768>>0]=-11059*T,w[T+1024>>0]=-21709*T,w[T+1280>>0]=32768*T+8421375,w[T+1536>>0]=-27439*T,w[T+1792>>0]=-5329*T}function D(T){for(var Q=T[0],oe=T[1]-1;oe>=0;)Q&1<<oe&&(y|=1<<C),oe--,C--,C<0&&(y==255?(v(255),v(0)):v(y),C=7,y=0)}function v(T){m.push(T)}function R(T){v(T>>8&255),v(T&255)}function J(T,Q){var oe,ie,ae,se,ye,ce,ue,ge,q=0,Z,de=8,Se=64;for(Z=0;Z<de;++Z){oe=T[q],ie=T[q+1],ae=T[q+2],se=T[q+3],ye=T[q+4],ce=T[q+5],ue=T[q+6],ge=T[q+7];var pe=oe+ge,xe=oe-ge,ke=ie+ue,he=ie-ue,be=ae+ce,De=ae-ce,Ae=se+ye,$e=se-ye,Xe=pe+Ae,pt=pe-Ae,St=ke+be,kt=ke-be;T[q]=Xe+St,T[q+4]=Xe-St;var Nt=(kt+pt)*.707106781;T[q+2]=pt+Nt,T[q+6]=pt-Nt,Xe=$e+De,St=De+he,kt=he+xe;var Ft=(Xe-kt)*.382683433,fr=.5411961*Xe+Ft,Rt=1.306562965*kt+Ft,Ut=St*.707106781,jt=xe+Ut,Gt=xe-Ut;T[q+5]=Gt+fr,T[q+3]=Gt-fr,T[q+1]=jt+Rt,T[q+7]=jt-Rt,q+=8}for(q=0,Z=0;Z<de;++Z){oe=T[q],ie=T[q+8],ae=T[q+16],se=T[q+24],ye=T[q+32],ce=T[q+40],ue=T[q+48],ge=T[q+56];var ti=oe+ge,zr=oe-ge,ri=ie+ue,ni=ie-ue,ii=ae+ce,si=ae-ce,oi=se+ye,Qo=se-ye,$t=ti+oi,Hr=ti-oi,ur=ri+ii,dr=ri-ii;T[q]=$t+ur,T[q+32]=$t-ur;var ai=(dr+Hr)*.707106781;T[q+16]=Hr+ai,T[q+48]=Hr-ai,$t=Qo+si,ur=si+ni,dr=ni+zr;var li=($t-dr)*.382683433,ci=.5411961*$t+li,fi=1.306562965*dr+li,ui=ur*.707106781,di=zr+ui,hi=zr-ui;T[q+40]=hi+ci,T[q+24]=hi-ci,T[q+8]=di+fi,T[q+56]=di-fi,q++}var hr;for(Z=0;Z<Se;++Z)hr=T[Z]*Q[Z],h[Z]=hr>0?hr+.5|0:hr-.5|0;return h}function ee(){R(65504),R(16),v(74),v(70),v(73),v(70),v(0),v(1),v(1),v(0),R(1),R(1),v(0),v(0)}function E(T){if(T){R(65505),T[0]===69&&T[1]===120&&T[2]===105&&T[3]===102?R(T.length+2):(R(T.length+5+2),v(69),v(120),v(105),v(102),v(0));for(var Q=0;Q<T.length;Q++)v(T[Q])}}function S(T,Q){R(65472),R(17),v(8),R(Q),R(T),v(3),v(1),v(17),v(0),v(2),v(17),v(1),v(3),v(17),v(1)}function F(){R(65499),R(132),v(0);for(var T=0;T<64;T++)v(i[T]);v(1);for(var Q=0;Q<64;Q++)v(s[Q])}function M(){R(65476),R(418),v(0);for(var T=0;T<16;T++)v(k[T+1]);for(var Q=0;Q<=11;Q++)v(O[Q]);v(16);for(var oe=0;oe<16;oe++)v(W[oe+1]);for(var ie=0;ie<=161;ie++)v(U[ie]);v(1);for(var ae=0;ae<16;ae++)v(N[ae+1]);for(var se=0;se<=11;se++)v(j[se]);v(17);for(var ye=0;ye<16;ye++)v(z[ye+1]);for(var ce=0;ce<=161;ce++)v(G[ce])}function _(T){typeof T>"u"||T.constructor!==Array||T.forEach(Q=>{if(typeof Q=="string"){R(65534);var oe=Q.length;R(oe+2);var ie;for(ie=0;ie<oe;ie++)v(Q.charCodeAt(ie))}})}function B(){R(65498),R(12),v(3),v(1),v(0),v(2),v(17),v(3),v(17),v(0),v(63),v(0)}function H(T,Q,oe,ie,ae){for(var se=ae[0],ye=ae[240],ce,ue=16,ge=63,q=64,Z=J(T,Q),de=0;de<q;++de)g[I[de]]=Z[de];var Se=g[0]-oe;oe=g[0],Se==0?D(ie[0]):(ce=32767+Se,D(ie[p[ce]]),D(d[ce]));for(var pe=63;pe>0&&g[pe]==0;pe--);if(pe==0)return D(se),oe;for(var xe=1,ke;xe<=pe;){for(var he=xe;g[xe]==0&&xe<=pe;++xe);var be=xe-he;if(be>=ue){ke=be>>4;for(var De=1;De<=ke;++De)D(ye);be=be&15}ce=32767+g[xe],D(ae[(be<<4)+p[ce]]),D(d[ce]),xe++}return pe!=ge&&D(se),oe}function K(){for(var T=String.fromCharCode,Q=0;Q<256;Q++)P[Q]=T(Q)}this.encode=function(T,Q){var oe=new Date().getTime();Q&&ne(Q),m=new Array,y=0,C=7,R(65496),ee(),_(T.comments),E(T.exifBuffer),F(),S(T.width,T.height),M(),B();var ie=0,ae=0,se=0;y=0,C=7,this.encode.displayName="_encode_";for(var ye=T.data,ce=T.width,ue=T.height,ge=ce*4,q=ce*3,Z,de=0,Se,pe,xe,ke,he,be,De,Ae;de<ue;){for(Z=0;Z<ge;){for(ke=ge*de+Z,he=ke,be=-1,De=0,Ae=0;Ae<64;Ae++)De=Ae>>3,be=(Ae&7)*4,he=ke+De*ge+be,de+De>=ue&&(he-=ge*(de+1+De-ue)),Z+be>=ge&&(he-=Z+be-ge+4),Se=ye[he++],pe=ye[he++],xe=ye[he++],x[Ae]=(w[Se]+w[pe+256>>0]+w[xe+512>>0]>>16)-128,L[Ae]=(w[Se+768>>0]+w[pe+1024>>0]+w[xe+1280>>0]>>16)-128,b[Ae]=(w[Se+1280>>0]+w[pe+1536>>0]+w[xe+1792>>0]>>16)-128;ie=H(x,o,ie,f,u),ae=H(L,a,ae,c,l),se=H(b,a,se,c,l),Z+=32}de+=8}if(C>=0){var $e=[];$e[1]=C+1,$e[0]=(1<<C+1)-1,D($e)}if(R(65497),typeof _r>"u")return new Uint8Array(m);return Buffer.from(m);var Xe,pt};function ne(T){if(T<=0&&(T=1),T>100&&(T=100),A!=T){var Q=0;T<50?Q=Math.floor(5e3/T):Q=Math.floor(200-T*2),$(Q),A=T}}function le(){var T=new Date().getTime();e||(e=50),K(),te(),V(),X(),ne(e);var Q=new Date().getTime()-T}le()}typeof _r<"u"?_r.exports=js:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=js);function js(e,t){typeof t>"u"&&(t=50);var r=new ic(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var Hs=_e((lu,Bn)=>{var Dn=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,o=1567,a=3784,f=5793,c=2896;function u(){}function l(C,x){for(var L=0,b=[],P,w,A=16;A>0&&!C[A-1];)A--;b.push({children:[],index:0});var I=b[0],k;for(P=0;P<A;P++){for(w=0;w<C[P];w++){for(I=b.pop(),I.children[I.index]=x[L];I.index>0;){if(b.length===0)throw new Error("Could not recreate Huffman Table");I=b.pop()}for(I.index++,b.push(I);b.length<=P;)b.push(k={children:[],index:0}),I.children[I.index]=k.children,I=k;L++}P+1<A&&(b.push(k={children:[],index:0}),I.children[I.index]=k.children,I=k)}return b[0].children}function d(C,x,L,b,P,w,A,I,k,O){var W=L.precision,U=L.samplesPerLine,N=L.scanLines,j=L.mcusPerLine,z=L.progressive,G=L.maxH,$=L.maxV,Y=x,te=0,V=0;function X(){if(V>0)return V--,te>>V&1;if(te=C[x++],te==255){var q=C[x++];if(q)throw new Error("unexpected marker: "+(te<<8|q).toString(16))}return V=7,te>>>7}function D(q){for(var Z=q,de;(de=X())!==null;){if(Z=Z[de],typeof Z=="number")return Z;if(typeof Z!="object")throw new Error("invalid huffman sequence")}return null}function v(q){for(var Z=0;q>0;){var de=X();if(de===null)return;Z=Z<<1|de,q--}return Z}function R(q){var Z=v(q);return Z>=1<<q-1?Z:Z+(-1<<q)+1}function J(q,Z){var de=D(q.huffmanTableDC),Se=de===0?0:R(de);Z[0]=q.pred+=Se;for(var pe=1;pe<64;){var xe=D(q.huffmanTableAC),ke=xe&15,he=xe>>4;if(ke===0){if(he<15)break;pe+=16;continue}pe+=he;var be=t[pe];Z[be]=R(ke),pe++}}function ee(q,Z){var de=D(q.huffmanTableDC),Se=de===0?0:R(de)<<k;Z[0]=q.pred+=Se}function E(q,Z){Z[0]|=X()<<k}var S=0;function F(q,Z){if(S>0){S--;return}for(var de=w,Se=A;de<=Se;){var pe=D(q.huffmanTableAC),xe=pe&15,ke=pe>>4;if(xe===0){if(ke<15){S=v(ke)+(1<<ke)-1;break}de+=16;continue}de+=ke;var he=t[de];Z[he]=R(xe)*(1<<k),de++}}var M=0,_;function B(q,Z){for(var de=w,Se=A,pe=0;de<=Se;){var xe=t[de],ke=Z[xe]<0?-1:1;switch(M){case 0:var he=D(q.huffmanTableAC),be=he&15,pe=he>>4;if(be===0)pe<15?(S=v(pe)+(1<<pe),M=4):(pe=16,M=1);else{if(be!==1)throw new Error("invalid ACn encoding");_=R(be),M=pe?2:3}continue;case 1:case 2:Z[xe]?Z[xe]+=(X()<<k)*ke:(pe--,pe===0&&(M=M==2?3:0));break;case 3:Z[xe]?Z[xe]+=(X()<<k)*ke:(Z[xe]=_<<k,M=0);break;case 4:Z[xe]&&(Z[xe]+=(X()<<k)*ke);break}de++}M===4&&(S--,S===0&&(M=0))}function H(q,Z,de,Se,pe){var xe=de/j|0,ke=de%j,he=xe*q.v+Se,be=ke*q.h+pe;q.blocks[he]===void 0&&O.tolerantDecoding||Z(q,q.blocks[he][be])}function K(q,Z,de){var Se=de/q.blocksPerLine|0,pe=de%q.blocksPerLine;q.blocks[Se]===void 0&&O.tolerantDecoding||Z(q,q.blocks[Se][pe])}var ne=b.length,le,T,Q,oe,ie,ae;z?w===0?ae=I===0?ee:E:ae=I===0?F:B:ae=J;var se=0,ye,ce;ne==1?ce=b[0].blocksPerLine*b[0].blocksPerColumn:ce=j*L.mcusPerColumn,P||(P=ce);for(var ue,ge;se<ce;){for(T=0;T<ne;T++)b[T].pred=0;if(S=0,ne==1)for(le=b[0],ie=0;ie<P;ie++)K(le,ae,se),se++;else for(ie=0;ie<P;ie++){for(T=0;T<ne;T++)for(le=b[T],ue=le.h,ge=le.v,Q=0;Q<ge;Q++)for(oe=0;oe<ue;oe++)H(le,ae,se,Q,oe);if(se++,se===ce)break}if(se===ce)do{if(C[x]===255&&C[x+1]!==0)break;x+=1}while(x<C.length-2);if(V=0,ye=C[x]<<8|C[x+1],ye<65280)throw new Error("marker was not found");if(ye>=65488&&ye<=65495)x+=2;else break}return x-Y}function p(C,x){var L=[],b=x.blocksPerLine,P=x.blocksPerColumn,w=b<<3,A=new Int32Array(64),I=new Uint8Array(64);function k(Y,te,V){var X=x.quantizationTable,D,v,R,J,ee,E,S,F,M,_=V,B;for(B=0;B<64;B++)_[B]=Y[B]*X[B];for(B=0;B<8;++B){var H=8*B;if(_[1+H]==0&&_[2+H]==0&&_[3+H]==0&&_[4+H]==0&&_[5+H]==0&&_[6+H]==0&&_[7+H]==0){M=f*_[0+H]+512>>10,_[0+H]=M,_[1+H]=M,_[2+H]=M,_[3+H]=M,_[4+H]=M,_[5+H]=M,_[6+H]=M,_[7+H]=M;continue}D=f*_[0+H]+128>>8,v=f*_[4+H]+128>>8,R=_[2+H],J=_[6+H],ee=c*(_[1+H]-_[7+H])+128>>8,F=c*(_[1+H]+_[7+H])+128>>8,E=_[3+H]<<4,S=_[5+H]<<4,M=D-v+1>>1,D=D+v+1>>1,v=M,M=R*a+J*o+128>>8,R=R*o-J*a+128>>8,J=M,M=ee-S+1>>1,ee=ee+S+1>>1,S=M,M=F+E+1>>1,E=F-E+1>>1,F=M,M=D-J+1>>1,D=D+J+1>>1,J=M,M=v-R+1>>1,v=v+R+1>>1,R=M,M=ee*s+F*i+2048>>12,ee=ee*i-F*s+2048>>12,F=M,M=E*n+S*r+2048>>12,E=E*r-S*n+2048>>12,S=M,_[0+H]=D+F,_[7+H]=D-F,_[1+H]=v+S,_[6+H]=v-S,_[2+H]=R+E,_[5+H]=R-E,_[3+H]=J+ee,_[4+H]=J-ee}for(B=0;B<8;++B){var K=B;if(_[8+K]==0&&_[16+K]==0&&_[24+K]==0&&_[32+K]==0&&_[40+K]==0&&_[48+K]==0&&_[56+K]==0){M=f*V[B+0]+8192>>14,_[0+K]=M,_[8+K]=M,_[16+K]=M,_[24+K]=M,_[32+K]=M,_[40+K]=M,_[48+K]=M,_[56+K]=M;continue}D=f*_[0+K]+2048>>12,v=f*_[32+K]+2048>>12,R=_[16+K],J=_[48+K],ee=c*(_[8+K]-_[56+K])+2048>>12,F=c*(_[8+K]+_[56+K])+2048>>12,E=_[24+K],S=_[40+K],M=D-v+1>>1,D=D+v+1>>1,v=M,M=R*a+J*o+2048>>12,R=R*o-J*a+2048>>12,J=M,M=ee-S+1>>1,ee=ee+S+1>>1,S=M,M=F+E+1>>1,E=F-E+1>>1,F=M,M=D-J+1>>1,D=D+J+1>>1,J=M,M=v-R+1>>1,v=v+R+1>>1,R=M,M=ee*s+F*i+2048>>12,ee=ee*i-F*s+2048>>12,F=M,M=E*n+S*r+2048>>12,E=E*r-S*n+2048>>12,S=M,_[0+K]=D+F,_[56+K]=D-F,_[8+K]=v+S,_[48+K]=v-S,_[16+K]=R+E,_[40+K]=R-E,_[24+K]=J+ee,_[32+K]=J-ee}for(B=0;B<64;++B){var ne=128+(_[B]+8>>4);te[B]=ne<0?0:ne>255?255:ne}}y(w*P*8);for(var O,W,U=0;U<P;U++){var N=U<<3;for(O=0;O<8;O++)L.push(new Uint8Array(w));for(var j=0;j<b;j++){k(x.blocks[U][j],I,A);var z=0,G=j<<3;for(W=0;W<8;W++){var $=L[N+W];for(O=0;O<8;O++)$[G+O]=I[z++]}}}return L}function h(C){return C<0?0:C>255?255:C}u.prototype={load:function(x){var L=new XMLHttpRequest;L.open("GET",x,!0),L.responseType="arraybuffer",L.onload=(function(){var b=new Uint8Array(L.response||L.mozResponseArrayBuffer);this.parse(b),this.onload&&this.onload()}).bind(this),L.send(null)},parse:function(x){var L=this.opts.maxResolutionInMP*1e3*1e3,b=0,P=x.length;function w(){var he=x[b]<<8|x[b+1];return b+=2,he}function A(){var he=w(),be=x.subarray(b,b+he-2);return b+=be.length,be}function I(he){var be=1,De=1,Ae,$e;for($e in he.components)he.components.hasOwnProperty($e)&&(Ae=he.components[$e],be<Ae.h&&(be=Ae.h),De<Ae.v&&(De=Ae.v));var Xe=Math.ceil(he.samplesPerLine/8/be),pt=Math.ceil(he.scanLines/8/De);for($e in he.components)if(he.components.hasOwnProperty($e)){Ae=he.components[$e];var St=Math.ceil(Math.ceil(he.samplesPerLine/8)*Ae.h/be),kt=Math.ceil(Math.ceil(he.scanLines/8)*Ae.v/De),Nt=Xe*Ae.h,Ft=pt*Ae.v,fr=Ft*Nt,Rt=[];y(fr*256);for(var Ut=0;Ut<Ft;Ut++){for(var jt=[],Gt=0;Gt<Nt;Gt++)jt.push(new Int32Array(64));Rt.push(jt)}Ae.blocksPerLine=St,Ae.blocksPerColumn=kt,Ae.blocks=Rt}he.maxH=be,he.maxV=De,he.mcusPerLine=Xe,he.mcusPerColumn=pt}var k=null,O=null,W=null,U,N,j=[],z=[],G=[],$=[],Y=w(),te=-1;if(this.comments=[],Y!=65496)throw new Error("SOI not found");for(Y=w();Y!=65497;){var V,X,D;switch(Y){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var v=A();if(Y===65534){var R=String.fromCharCode.apply(null,v);this.comments.push(R)}Y===65504&&v[0]===74&&v[1]===70&&v[2]===73&&v[3]===70&&v[4]===0&&(k={version:{major:v[5],minor:v[6]},densityUnits:v[7],xDensity:v[8]<<8|v[9],yDensity:v[10]<<8|v[11],thumbWidth:v[12],thumbHeight:v[13],thumbData:v.subarray(14,14+3*v[12]*v[13])}),Y===65505&&v[0]===69&&v[1]===120&&v[2]===105&&v[3]===102&&v[4]===0&&(this.exifBuffer=v.subarray(5,v.length)),Y===65518&&v[0]===65&&v[1]===100&&v[2]===111&&v[3]===98&&v[4]===101&&v[5]===0&&(O={version:v[6],flags0:v[7]<<8|v[8],flags1:v[9]<<8|v[10],transformCode:v[11]});break;case 65499:for(var J=w(),ee=J+b-2;b<ee;){var E=x[b++];y(256);var S=new Int32Array(64);if(E>>4===0)for(X=0;X<64;X++){var F=t[X];S[F]=x[b++]}else if(E>>4===1)for(X=0;X<64;X++){var F=t[X];S[F]=w()}else throw new Error("DQT: invalid table spec");j[E&15]=S}break;case 65472:case 65473:case 65474:w(),U={},U.extended=Y===65473,U.progressive=Y===65474,U.precision=x[b++],U.scanLines=w(),U.samplesPerLine=w(),U.components={},U.componentsOrder=[];var M=U.scanLines*U.samplesPerLine;if(M>L){var _=Math.ceil((M-L)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${_}MP`)}var B=x[b++],H,K=0,ne=0;for(V=0;V<B;V++){H=x[b];var le=x[b+1]>>4,T=x[b+1]&15,Q=x[b+2];if(le<=0||T<=0)throw new Error("Invalid sampling factor, expected values above 0");U.componentsOrder.push(H),U.components[H]={h:le,v:T,quantizationIdx:Q},b+=3}I(U),z.push(U);break;case 65476:var oe=w();for(V=2;V<oe;){var ie=x[b++],ae=new Uint8Array(16),se=0;for(X=0;X<16;X++,b++)se+=ae[X]=x[b];y(16+se);var ye=new Uint8Array(se);for(X=0;X<se;X++,b++)ye[X]=x[b];V+=17+se,(ie>>4===0?$:G)[ie&15]=l(ae,ye)}break;case 65501:w(),N=w();break;case 65500:w(),w();break;case 65498:var ce=w(),ue=x[b++],ge=[],q;for(V=0;V<ue;V++){q=U.components[x[b++]];var Z=x[b++];q.huffmanTableDC=$[Z>>4],q.huffmanTableAC=G[Z&15],ge.push(q)}var de=x[b++],Se=x[b++],pe=x[b++],xe=d(x,b,U,ge,N,de,Se,pe>>4,pe&15,this.opts);b+=xe;break;case 65535:x[b]!==255&&b--;break;default:if(x[b-3]==255&&x[b-2]>=192&&x[b-2]<=254){b-=3;break}else if(Y===224||Y==225){if(te!==-1)throw new Error(`first unknown JPEG marker at offset ${te.toString(16)}, second unknown JPEG marker ${Y.toString(16)} at offset ${(b-1).toString(16)}`);te=b-1;let he=w();if(x[b+he-2]===255){b+=he-2;break}}throw new Error("unknown JPEG marker "+Y.toString(16))}Y=w()}if(z.length!=1)throw new Error("only single frame JPEGs supported");for(var V=0;V<z.length;V++){var ke=z[V].components;for(var X in ke)ke[X].quantizationTable=j[ke[X].quantizationIdx],delete ke[X].quantizationIdx}this.width=U.samplesPerLine,this.height=U.scanLines,this.jfif=k,this.adobe=O,this.components=[];for(var V=0;V<U.componentsOrder.length;V++){var q=U.components[U.componentsOrder[V]];this.components.push({lines:p(U,q),scaleX:q.h/U.maxH,scaleY:q.v/U.maxV})}},getData:function(x,L){var b=this.width/x,P=this.height/L,w,A,I,k,O,W,U,N,j,z,G=0,$,Y,te,V,X,D,v,R,J,ee,E,S=x*L*this.components.length;y(S);var F=new Uint8Array(S);switch(this.components.length){case 1:for(w=this.components[0],z=0;z<L;z++)for(O=w.lines[0|z*w.scaleY*P],j=0;j<x;j++)$=O[0|j*w.scaleX*b],F[G++]=$;break;case 2:for(w=this.components[0],A=this.components[1],z=0;z<L;z++)for(O=w.lines[0|z*w.scaleY*P],W=A.lines[0|z*A.scaleY*P],j=0;j<x;j++)$=O[0|j*w.scaleX*b],F[G++]=$,$=W[0|j*A.scaleX*b],F[G++]=$;break;case 3:for(E=!0,this.adobe&&this.adobe.transformCode?E=!0:typeof this.opts.colorTransform<"u"&&(E=!!this.opts.colorTransform),w=this.components[0],A=this.components[1],I=this.components[2],z=0;z<L;z++)for(O=w.lines[0|z*w.scaleY*P],W=A.lines[0|z*A.scaleY*P],U=I.lines[0|z*I.scaleY*P],j=0;j<x;j++)E?($=O[0|j*w.scaleX*b],Y=W[0|j*A.scaleX*b],te=U[0|j*I.scaleX*b],R=h($+1.402*(te-128)),J=h($-.3441363*(Y-128)-.71413636*(te-128)),ee=h($+1.772*(Y-128))):(R=O[0|j*w.scaleX*b],J=W[0|j*A.scaleX*b],ee=U[0|j*I.scaleX*b]),F[G++]=R,F[G++]=J,F[G++]=ee;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(E=!1,this.adobe&&this.adobe.transformCode?E=!0:typeof this.opts.colorTransform<"u"&&(E=!!this.opts.colorTransform),w=this.components[0],A=this.components[1],I=this.components[2],k=this.components[3],z=0;z<L;z++)for(O=w.lines[0|z*w.scaleY*P],W=A.lines[0|z*A.scaleY*P],U=I.lines[0|z*I.scaleY*P],N=k.lines[0|z*k.scaleY*P],j=0;j<x;j++)E?($=O[0|j*w.scaleX*b],Y=W[0|j*A.scaleX*b],te=U[0|j*I.scaleX*b],V=N[0|j*k.scaleX*b],X=255-h($+1.402*(te-128)),D=255-h($-.3441363*(Y-128)-.71413636*(te-128)),v=255-h($+1.772*(Y-128))):(X=O[0|j*w.scaleX*b],D=W[0|j*A.scaleX*b],v=U[0|j*I.scaleX*b],V=N[0|j*k.scaleX*b]),F[G++]=255-X,F[G++]=255-D,F[G++]=255-v,F[G++]=255-V;break;default:throw new Error("Unsupported color mode")}return F},copyToImageData:function(x,L){var b=x.width,P=x.height,w=x.data,A=this.getData(b,P),I=0,k=0,O,W,U,N,j,z,G,$,Y;switch(this.components.length){case 1:for(W=0;W<P;W++)for(O=0;O<b;O++)U=A[I++],w[k++]=U,w[k++]=U,w[k++]=U,L&&(w[k++]=255);break;case 3:for(W=0;W<P;W++)for(O=0;O<b;O++)G=A[I++],$=A[I++],Y=A[I++],w[k++]=G,w[k++]=$,w[k++]=Y,L&&(w[k++]=255);break;case 4:for(W=0;W<P;W++)for(O=0;O<b;O++)j=A[I++],z=A[I++],U=A[I++],N=A[I++],G=255-h(j*(1-N/255)+N),$=255-h(z*(1-N/255)+N),Y=255-h(U*(1-N/255)+N),w[k++]=G,w[k++]=$,w[k++]=Y,L&&(w[k++]=255);break;default:throw new Error("Unsupported color mode")}}};var g=0,m=0;function y(C=0){var x=g+C;if(x>m){var L=Math.ceil((x-m)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${L}MB`)}g=x}return u.resetMaxMemoryUsage=function(C){g=0,m=C},u.getBytesAllocated=function(){return g},u.requestMemoryAllocation=y,u})();typeof Bn<"u"?Bn.exports=zs:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=zs);function zs(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new Dn;s.opts=n,Dn.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var o=n.formatAsRGBA?4:3,a=s.width*s.height*o;try{Dn.requestMemoryAllocation(a);var f={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(a):Buffer.alloc(a)};s.comments.length>0&&(f.comments=s.comments)}catch(c){throw c instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+a):c instanceof ReferenceError&&c.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):c}return s.copyToImageData(f,n.formatAsRGBA),f}});var qs=_e((cu,Ys)=>{var sc=$s(),oc=Hs();Ys.exports={encode:sc,decode:oc}});var Ks=_e(Nn=>{"use strict";function ac(e,t,r,s){var i=0,s=s===void 0?{}:s,o=s.loop===void 0?null:s.loop,a=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function f(m){var y=m.length;if(y<2||y>256||y&y-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return y}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var c=0,u=0;if(a!==null){for(var l=f(a);l>>=1;)++c;if(l=1<<c,--c,s.background!==void 0){if(u=s.background,u>=l)throw new Error("Background index out of range.");if(u===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(a!==null?128:0)|c,e[i++]=u,e[i++]=0,a!==null)for(var d=0,p=a.length;d<p;++d){var h=a[d];e[i++]=h>>16&255,e[i++]=h>>8&255,e[i++]=h&255}if(o!==null){if(o<0||o>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=o&255,e[i++]=o>>8&255,e[i++]=0}var g=!1;this.addFrame=function(m,y,C,x,L,b){if(g===!0&&(--i,g=!1),b=b===void 0?{}:b,m<0||y<0||m>65535||y>65535)throw new Error("x/y invalid.");if(C<=0||x<=0||C>65535||x>65535)throw new Error("Width/Height invalid.");if(L.length<C*x)throw new Error("Not enough pixels for the frame size.");var P=!0,w=b.palette;if(w==null&&(P=!1,w=a),w==null)throw new Error("Must supply either a local or global palette.");for(var A=f(w),I=0;A>>=1;)++I;A=1<<I;var k=b.delay===void 0?0:b.delay,O=b.disposal===void 0?0:b.disposal;if(O<0||O>3)throw new Error("Disposal out of range.");var W=!1,U=0;if(b.transparent!==void 0&&b.transparent!==null&&(W=!0,U=b.transparent,U<0||U>=A))throw new Error("Transparent color index.");if((O!==0||W||k!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=O<<2|(W===!0?1:0),e[i++]=k&255,e[i++]=k>>8&255,e[i++]=U,e[i++]=0),e[i++]=44,e[i++]=m&255,e[i++]=m>>8&255,e[i++]=y&255,e[i++]=y>>8&255,e[i++]=C&255,e[i++]=C>>8&255,e[i++]=x&255,e[i++]=x>>8&255,e[i++]=P===!0?128|I-1:0,P===!0)for(var N=0,j=w.length;N<j;++N){var z=w[N];e[i++]=z>>16&255,e[i++]=z>>8&255,e[i++]=z&255}return i=lc(e,i,I<2?2:I,L),i},this.end=function(){return g===!1&&(e[i++]=59,g=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(m){e=m},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(m){i=m}}function lc(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,o=s-1,a=s+1,f=a+1,c=r+1,u=0,l=0;function d(b){for(;u>=b;)e[t++]=l&255,l>>=8,u-=8,t===i+256&&(e[i]=255,i=t++)}function p(b){l|=b<<u,u+=c,d(8)}var h=n[0]&o,g={};p(s);for(var m=1,y=n.length;m<y;++m){var C=n[m]&o,x=h<<8|C,L=g[x];if(L===void 0){for(l|=h<<u,u+=c;u>=8;)e[t++]=l&255,l>>=8,u-=8,t===i+256&&(e[i]=255,i=t++);f===4096?(p(s),f=a+1,c=r+1,g={}):(f>=1<<c&&++c,g[x]=f++),h=C}else h=L}return p(h),p(a),d(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function cc(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,o=i&7,a=1<<o+1,f=e[t++];e[t++];var c=null,u=null;s&&(c=t,u=a,t+=a*3);var l=!0,d=[],p=0,h=null,g=0,m=null;for(this.width=r,this.height=n;l&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,m=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var y=e[t++];if(!(y>=0))throw Error("Invalid block size");if(y===0)break;t+=y}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var C=e[t++];p=e[t++]|e[t++]<<8,h=e[t++],(C&1)===0&&(h=null),g=C>>2&7,t++;break;case 254:for(;;){var y=e[t++];if(!(y>=0))throw Error("Invalid block size");if(y===0)break;t+=y}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var x=e[t++]|e[t++]<<8,L=e[t++]|e[t++]<<8,b=e[t++]|e[t++]<<8,P=e[t++]|e[t++]<<8,w=e[t++],A=w>>7,I=w>>6&1,k=w&7,O=1<<k+1,W=c,U=u,N=!1;if(A){var N=!0;W=t,U=O,t+=O*3}var j=t;for(t++;;){var y=e[t++];if(!(y>=0))throw Error("Invalid block size");if(y===0)break;t+=y}d.push({x,y:L,width:b,height:P,has_local_palette:N,palette_offset:W,palette_size:U,data_offset:j,data_length:t-j,transparent_index:h,interlaced:!!I,delay:p,disposal:g});break;case 59:l=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return d.length},this.loopCount=function(){return m},this.frameInfo=function(z){if(z<0||z>=d.length)throw new Error("Frame index out of range.");return d[z]},this.decodeAndBlitFrameBGRA=function(z,G){var $=this.frameInfo(z),Y=$.width*$.height,te=new Uint8Array(Y);Ws(e,$.data_offset,te,Y);var V=$.palette_offset,X=$.transparent_index;X===null&&(X=256);var D=$.width,v=r-D,R=D,J=($.y*r+$.x)*4,ee=(($.y+$.height)*r+$.x)*4,E=J,S=v*4;$.interlaced===!0&&(S+=r*4*7);for(var F=8,M=0,_=te.length;M<_;++M){var B=te[M];if(R===0&&(E+=S,R=D,E>=ee&&(S=v*4+r*4*(F-1),E=J+(D+v)*(F<<1),F>>=1)),B===X)E+=4;else{var H=e[V+B*3],K=e[V+B*3+1],ne=e[V+B*3+2];G[E++]=ne,G[E++]=K,G[E++]=H,G[E++]=255}--R}},this.decodeAndBlitFrameRGBA=function(z,G){var $=this.frameInfo(z),Y=$.width*$.height,te=new Uint8Array(Y);Ws(e,$.data_offset,te,Y);var V=$.palette_offset,X=$.transparent_index;X===null&&(X=256);var D=$.width,v=r-D,R=D,J=($.y*r+$.x)*4,ee=(($.y+$.height)*r+$.x)*4,E=J,S=v*4;$.interlaced===!0&&(S+=r*4*7);for(var F=8,M=0,_=te.length;M<_;++M){var B=te[M];if(R===0&&(E+=S,R=D,E>=ee&&(S=v*4+r*4*(F-1),E=J+(D+v)*(F<<1),F>>=1)),B===X)E+=4;else{var H=e[V+B*3],K=e[V+B*3+1],ne=e[V+B*3+2];G[E++]=H,G[E++]=K,G[E++]=ne,G[E++]=255}--R}}}function Ws(e,t,r,n){for(var i=e[t++],s=1<<i,o=s+1,a=o+1,f=i+1,c=(1<<f)-1,u=0,l=0,d=0,p=e[t++],h=new Int32Array(4096),g=null;;){for(;u<16&&p!==0;)l|=e[t++]<<u,u+=8,p===1?p=e[t++]:--p;if(u<f)break;var m=l&c;if(l>>=f,u-=f,m===s){a=o+1,f=i+1,c=(1<<f)-1,g=null;continue}else if(m===o)break;for(var y=m<a?m:g,C=0,x=y;x>s;)x=h[x]>>8,++C;var L=x,b=d+C+(y!==m?1:0);if(b>n){console.log("Warning, gif stream longer than expected.");return}r[d++]=L,d+=C;var P=d;for(y!==m&&(r[d++]=L),x=y;C--;)x=h[x],r[--P]=x&255,x>>=8;g!==null&&a<4096&&(h[a++]=g<<8|L,a>=c+1&&f<12&&(++f,c=c<<1|1)),g=m}return d!==n&&console.log("Warning, gif stream shorter than expected."),r}try{Nn.GifWriter=ac,Nn.GifReader=cc}catch{}});import re from"node:fs";import Jn from"node:os";import fe from"node:path";import{fileURLToPath as Qc}from"node:url";var mr=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],pr=new Map;for(let e of mr){pr.set(e.key.toLowerCase(),e.key),pr.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)pr.set(t.toLowerCase(),e.key)}function gr(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function ze(e){let t=gr(e);if(t!=="auto")return t;let r=gr(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function zt(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return t?pr.get(t.toLowerCase())||t.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}function gi(e="en"){return mr.map(t=>e==="zh"?t.zh:t.en)}function qr(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var oa=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function mi(e){let t=String(e||"").trim();return oa.find(r=>r.envName===t)||null}import Wr from"node:fs";import aa from"node:path";function gt(e){let t=aa.resolve(String(e||""));try{return typeof Wr.realpathSync.native=="function"?Wr.realpathSync.native(t):Wr.realpathSync(t)}catch{return t}}function Kr(e,t){let r=gt(e),n=gt(t);return process.platform==="win32"?r.toLowerCase()===n.toLowerCase():r===n}function yi(e,t="./dist/hook.mjs",r=process.platform){let n=String(e||"node").trim()||"node",i=String(t||"").trim();if(/[\r\n\0]/.test(n)||/[\r\n\0]/.test(i))throw new Error("Shell command must not contain control characters (CR, LF, or NUL)");if(r==="win32"){if(/^[A-Za-z0-9_.:\\/-]+$/.test(n))return i?`${n} ${i}`:n;if(n.includes('"'))throw new Error("Windows Node executable path must not contain double quotes");let o=`"${n.replace(/%/g,'"^%"')}"`,f=/[&<>()@^|%;,=]/.test(n)||!n.includes(" ")||i.includes('"')?`@${o}`:o;return i?`${f} ${i}`:f}let s=/^[A-Za-z0-9_./:@+-]+$/.test(n)?n:`'${n.replace(/'/g,"'\\''")}'`;return i?`${s} ${i}`:s}var Vr="1.2.1";import br from"node:crypto";import me from"node:fs";import wa from"node:os";import we from"node:path";import{pathToFileURL as Sa}from"node:url";import xi from"node:crypto";import Ce from"node:fs";import bi from"node:path";function vi(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function la(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Le(e,t,{maxRetries:r=10,retryBaseMs:n=35}={}){Ce.mkdirSync(bi.dirname(e),{recursive:!0});let i=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;Ce.writeFileSync(i,t);let s=Math.max(1,Number(r)||1),o=Math.max(5,Number(n)||35),a=null;for(let f=0;f<s;f++)try{Ce.renameSync(i,e),a=null;break}catch(c){if(a=c,c&&(c.code==="EPERM"||c.code==="EBUSY"||c.code==="EACCES")){vi(o*(f+1));continue}break}if(a){try{Ce.unlinkSync(i)}catch{}throw a}}function ca(e){let t=String(e||""),r=t.indexOf(`
`);if(r<0)return{complete:!1,ownerPid:0};let n=t.slice(0,r).replace(/\r$/,""),i=Number.parseInt(n,10),s=/^\d+$/.test(n)&&Number.isInteger(i)&&i>0;return{complete:s&&t.split(`
`).length>=3,ownerPid:s?i:0}}function wi(e){let t=Ce.statSync(e),r=Date.now()-t.mtimeMs,n={complete:!1,ownerPid:0};try{n=ca(Ce.readFileSync(e,"utf8"))}catch{}let i=n.ownerPid>0,s=i&&la(n.ownerPid),o=r>250||n.complete&&r<-1e3,a=i&&!s&&o,f=!i&&(r>15e3||r<-15e3);return a||f||!s&&r>12e4}function fa(e){let t=`${e}.gc`,r=null,n=`${process.pid}-${Date.now()}-${xi.randomBytes(3).toString("hex")}`;try{r=Ce.openSync(t,"wx");try{Ce.writeSync(r,`${n}
`)}catch{try{Ce.closeSync(r)}catch{}try{Ce.unlinkSync(t)}catch{}return!1}try{if(wi(e))return Ce.unlinkSync(e),!0}catch{}return!1}catch(i){if(i?.code==="EEXIST")try{let s=Date.now()-Ce.statSync(t).mtimeMs;(s>5e3||s<-5e3)&&Ce.unlinkSync(t)}catch{}return!1}finally{if(r!==null){try{Ce.closeSync(r)}catch{}try{Ce.readFileSync(t,"utf8").includes(n)&&Ce.unlinkSync(t)}catch{}}}}function Fe(e,t,{timeoutMs:r=8e3,retryMs:n=25}={}){Ce.mkdirSync(bi.dirname(e),{recursive:!0});let i=`${process.pid}-${Date.now()}-${xi.randomBytes(4).toString("hex")}`,s=Math.max(5,Number(n)||25),o=null,a=Date.now()+r;for(;o===null;){let f=null;try{f=Ce.openSync(e,"wx");try{Ce.writeSync(f,`${process.pid}
${Date.now()}
${i}
`)}catch(c){try{Ce.closeSync(f)}catch{}try{Ce.unlinkSync(e)}catch{}throw c}o=f}catch(c){if(c?.code!=="EEXIST")throw c;try{if(wi(e)&&fa(e))continue}catch{}if(Date.now()>a){let u=new Error("Library lock timed out; please retry");throw u.code="ELOCKTIMEOUT",u}vi(s)}}try{return t()}finally{try{Ce.closeSync(o)}catch{}try{Ce.readFileSync(e,"utf8").includes(i)&&Ce.unlinkSync(e)}catch{}}}import Jr from"node:fs";import ki from"node:path";var Ei=1,ua="usage-state.json",da=".usage.lock";var _i=24;var kf=7200*1e3,Ef=10080*60*1e3,Ai=Object.freeze(["boost","normal","dampen","manual_only"]),ha=Object.freeze(["relaxed","balanced","strict"]),_f=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),Af=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),Cf=Object.freeze({relaxed:10,balanced:8,strict:4});function Je(e){let t=String(e||"").trim().toLowerCase();return Ai.includes(t)?t:"normal"}function Et(e){return Ai.includes(String(e||"").trim().toLowerCase())}function Ci(e){let t=String(e||"").trim().toLowerCase();return ha.includes(t)?t:"balanced"}function tt(){return{schemaVersion:Ei,globalTau:0,totalExp:0,items:{},sessions:{}}}var pa=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function He(e,t=1/0){let r=Number(e);return!Number.isFinite(r)||r<=0?0:Math.min(t,r)}function ga(e,t=0){let r=He(t);if(!e||typeof e!="object"||Array.isArray(e))return{fSent:0,fExp:0,fEcho:0,lastTau:r,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let n=Number(e.lastTau),i=Number(e.lastSentTau);return{fSent:He(e.fSent,4.5),fExp:He(e.fExp,3),fEcho:He(e.fEcho,2),lastTau:e.lastTau===void 0?r:Number.isFinite(n)&&n>=0?n:r,lastTs:He(e.lastTs),lastSentTau:Number.isFinite(i)&&i>=0?i:-1,lastSentTs:He(e.lastSentTs),expTotal:He(e.expTotal),userSent:He(e.userSent),aiSentTotal:He(e.aiSentTotal),muteUntilMs:He(e.muteUntilMs)}}function Xr(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=0}function ma(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=-1}var ya=new Set(["__proto__","constructor","prototype"]);function Si(e){return typeof e=="string"&&e.length>0&&!ya.has(e)}function xa(e){if(!e||typeof e!="object"||Array.isArray(e))return tt();let t=He(e.globalTau),r=He(e.totalExp),n={};if(e.items&&typeof e.items=="object"&&!Array.isArray(e.items))for(let[s,o]of Object.entries(e.items))Si(s)&&o&&typeof o=="object"&&!Array.isArray(o)&&(n[s]=ga(o,t));let i={};if(e.sessions&&typeof e.sessions=="object"&&!Array.isArray(e.sessions))for(let[s,o]of Object.entries(e.sessions))Si(s)&&o&&typeof o=="object"&&!Array.isArray(o)&&(i[s]={...o});return{schemaVersion:Ei,globalTau:t,totalExp:r,items:n,sessions:i}}function Ti(e){return ki.join(e,ua)}function ba(e){return ki.join(e,da)}function Zr(e){let t=Ti(e);if(!Jr.existsSync(t))return{exists:!1,corrupted:!1,state:tt()};try{let r=JSON.parse(Jr.readFileSync(t,"utf8"));if(!r||typeof r!="object"||Array.isArray(r))return{exists:!0,corrupted:!0,state:tt()};if(r.items!==void 0&&(typeof r.items!="object"||r.items===null||Array.isArray(r.items))||r.sessions!==void 0&&(typeof r.sessions!="object"||r.sessions===null||Array.isArray(r.sessions))||!Xr(r.globalTau)||!Xr(r.totalExp))return{exists:!0,corrupted:!0,state:tt()};if(r.items)for(let n of Object.values(r.items)){if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,state:tt()};for(let i of pa)if(!Xr(n[i]))return{exists:!0,corrupted:!0,state:tt()};if(!ma(n.lastSentTau))return{exists:!0,corrupted:!0,state:tt()}}return{exists:!0,corrupted:!1,state:xa(r)}}catch{return{exists:!0,corrupted:!0,state:tt()}}}function va(e,t=_i){if(!e||typeof e!="object")return;let r=Object.keys(e);if(r.length<=t)return;r.sort((i,s)=>(Number(e[i]?.ts)||0)-(Number(e[s]?.ts)||0));let n=r.length-t;for(let i=0;i<n;i++)delete e[r[i]]}function yr(e,t,{timeoutMs:r=400}={}){let n=Ti(e);if(!Jr.existsSync(n))return{pruned:0,sessionPruned:0,resetCorrupted:!1};let i=t===null,s=i?null:t instanceof Set?t:new Set(t||[]),o=ba(e);try{return Fe(o,()=>{let a=Zr(e);if(a.corrupted)return Le(n,JSON.stringify(tt())),{pruned:0,sessionPruned:0,resetCorrupted:!0};if(i)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let f=a.state,c=0;for(let d of Object.keys(f.items||{}))s.has(d)||(delete f.items[d],c++);let u=!1,l=0;for(let d of Object.values(f.sessions||{}))if(!(!d||typeof d!="object")){for(let p of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(d[p])){let h=d[p].filter(g=>s.has(g));h.length!==d[p].length&&(l+=d[p].length-h.length,d[p]=h,u=!0)}}return(c>0||u)&&(va(f.sessions,_i),Le(n,JSON.stringify(f))),{pruned:c,sessionPruned:l,resetCorrupted:!1}},{timeoutMs:r,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var Mi=1,yt=8*1024*1024,rt=64*1024*1024,Yt=512,ka=80;var Qr=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function Ht(e,t){let r=String(e??"");return r.length<=t?r:Array.from(r).slice(0,t).join("")}function en(e){if(!e||typeof e!="object"||Array.isArray(e))return{};let t={},r=i=>Ht(String(i??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),32),n=0;for(let[i,s]of Object.entries(e)){if(n>=64)break;let o=Ht(String(i??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),48);if(!(!o||o==="__proto__"||o==="constructor"||o==="prototype")){if(Array.isArray(s))if(s.some(a=>Array.isArray(a))){let a=[];for(let f of s){if(a.length>=8)break;if(!Array.isArray(f))continue;let c=[];for(let u of f){if(c.length>=12)break;let l=r(u);l&&!c.includes(l)&&c.push(l)}c.length>0&&a.push(c)}a.length>0&&(t[o]=a,n++)}else{let a=[];for(let f of s){if(a.length>=24)break;let c=r(f);c&&!a.includes(c)&&a.push(c)}a.length>0&&(t[o]=a,n++)}else if(typeof s=="string"){let a=s.split(/[,，、\s]+/).map(r).filter(Boolean).slice(0,24);a.length>0&&(t[o]=Array.from(new Set(a)),n++)}}}return t}var Ea={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},_a=Buffer.from([137,80,78,71,13,10,26,10]);function mt(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function Ii(e){return e.endsWith(".tmp")||e.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(e)}function at(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||we.join(wa.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return we.resolve(t)}function Ze(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(_a)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function rn(e){return Ea[e]||"application/octet-stream"}function _t(e){let t=mt(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?Ht(t,32).trim():t}var Aa=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function xr(e,{stripFormatNoise:t=!1}={}){let r=Ht(String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim(),500);if(!t||!r)return r;let n=r.split(/[\s,，、/+|]+/).filter(i=>i&&!Aa.test(i));return n.length>0?n.join(" "):r}var Ca=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function ot(e,{stripPlaceholders:t=!1}={}){let r=Ht(String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),ka);return t&&Ca.test(r)?"":r}function nn(e){let t=String(e||"").trim().toLowerCase();return t==="high"||t==="edgy"||t==="safe"?t:"safe"}function Ta(e){let t=nn(e);return t==="high"?"manual_only":t==="edgy"?"dampen":"normal"}function vr(e){return br.createHash("sha256").update(e).digest("hex")}function tn(e,t){let r=_t(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=r.slice(0,Math.max(1,32-i.length))+i;if(!e(s.toLowerCase()))return s}return`stk_${br.randomBytes(4).toString("hex")}`}var xt=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=at(t),this.indexPath=we.join(this.dataDir,"library.json"),this.fingerprintsPath=we.join(this.dataDir,"fingerprints.json"),this.mediaDir=we.join(this.dataDir,"media"),this.batchesDir=we.join(this.dataDir,"batches"),this.exportsDir=we.join(this.dataDir,"exports"),this.lockPath=we.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){me.mkdirSync(this.mediaDir,{recursive:!0}),me.mkdirSync(this.batchesDir,{recursive:!0}),me.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:Mi,updatedAt:new Date().toISOString(),prefs:{...Qr,customAliases:{}},stickers:[]}}getPrefs(){let t=this.readIndex().prefs||{};return{...Qr,...t,customAliases:en(t.customAliases)}}savePrefs(t={}){return Fe(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=en(r.prefs?.customAliases),i={...Qr,...r.prefs||{},...t};return t.lang!==void 0&&(i.lang=gr(t.lang)),t.autoTagGuided!==void 0&&(i.autoTagGuided=!!t.autoTagGuided),t.aiCooldownLevel!==void 0&&(i.aiCooldownLevel=Ci(t.aiCooldownLevel)),i.customAliases=t.customAliases!==void 0?en(t.customAliases):n,r.prefs=i,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,o=new Map,a={},f=0,c=0,u=0,l=0;for(let d of t.stickers)i.set(d.id,d),s.set(d.name,d),d.hash&&!o.has(d.hash)&&o.set(d.hash,d),a[d.category]=(a[d.category]||0)+1,d.animated&&f++,d.annotated&&c++,d.pendingTag&&u++,d.pinned&&l++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:o,stats:{total:t.stickers.length,animated:f,annotated:c,pendingTag:u,pinned:l,categories:a}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=me.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(me.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=Mi,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);try{Le(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=me.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!me.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(me.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[o,a]of Object.entries(i))o.startsWith("_")||(s[o]=a);r[n]=s}Le(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=we.resolve(this.mediaDir,this._safeMediaFilename(t)),n=we.relative(this.mediaDir,r);if(!n||n.startsWith("..")||we.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return Sa(this.mediaPathFor(t)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll(){return this._loadCache().doc.stickers}getById(t,{fresh:r=!1}={}){let n=this._loadCache(r).byId.get(t)||null;return n||r?n:this._loadCache(!0).byId.get(t)||null}getByName(t,{fresh:r=!1}={}){let n=mt(t),i=this._loadCache(r).byName.get(n)||null;return i||r?i:this._loadCache(!0).byName.get(n)||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!me.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return me.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(f=>`${f.hash}.${f.ext}`)),s=new Set(t.map(f=>f.hash)),o=n||this.readFingerprints(),a=!1;for(let f of r){let c="";try{c=this._safeMediaFilename(f)}catch{continue}if(!i.has(c)){this._evictMediaLru(c);try{me.unlinkSync(this.mediaPathFor(f))}catch{}}f.hash&&!s.has(f.hash)&&o[f.hash]&&(delete o[f.hash],a=!0)}if(!n&&a)try{this.writeFingerprints(o)}catch{}return a}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${rn(t.ext)};base64,${i.toString("base64")}`,o=s.length,a=32*1024*1024;if(o<4*1024*1024){for(;(this._mediaLruBytes+o>a||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=o}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,lore:t.lore||"",ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,aiPolicy:Je(t.aiPolicy),useCount:Number(t.useCount||0),token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return tn(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:Fe(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let p of r.stickers)n.set(p.name.toLowerCase(),p),i.add(p.id),p.hash&&!s.has(p.hash)&&s.set(p.hash,p);let o=this.readFingerprints(),a=!1,f=[],c=[],u=[],l=new Date().toISOString();for(let p of t)try{let{name:h,category:g="\u65E5\u5E38\u53CD\u5E94",keywords:m="",lore:y="",aiPolicy:C,buffer:x,meta:L={},annotated:b=!1,pendingTag:P=!1,dedupeByHash:w=!0,autoRename:A=!0}=p;if(!Buffer.isBuffer(x)||x.length===0)throw new Error("Image buffer is empty");if(x.length>yt)throw new Error(`Sticker exceeds maximum size of ${Math.round(yt/1024/1024)} MiB`);let I=L.ext||Ze(x);if(!I)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let k=p.hash||vr(x);if(w&&s.has(k)){c.push(s.get(k));continue}let O=_t(h||(A?`sticker_${k.slice(0,6)}`:"")),W=n.get(O.toLowerCase());if(W){if(!A){if(W.hash===k){c.push(W);continue}throw new Error(`Sticker name "${O}" already exists`)}O=tn($=>n.has($),O)}let U=we.join(this.mediaDir,`${k}.${I}`);me.existsSync(U)||Le(U,x);let N=`stk_${k.slice(0,12)}`;i.has(N)&&(N=`stk_${k.slice(0,8)}_${br.randomBytes(2).toString("hex")}`);let j=ot(y),z=C!==void 0&&Et(C)?Je(C):"normal",G={id:N,name:O,category:zt(g||"\u65E5\u5E38\u53CD\u5E94"),keywords:xr(m),...j?{lore:j}:{},...z!=="normal"?{aiPolicy:z}:{},hash:k,dhash:L.dhash||null,ext:I,animated:!!(L.animated??I==="gif"),width:Number(L.width||0),height:Number(L.height||0),bytes:x.length,annotated:!!b,pendingTag:!!P,pinned:!1,useCount:0,createdAt:l,updatedAt:l};r.stickers.push(G),n.set(O.toLowerCase(),G),i.add(N),s.set(k,G),f.push(G),L.fingerprint&&(o[k]=L.fingerprint,a=!0)}catch(h){u.push(h.message)}let d=[];if(f.length>0){let p=new Set(f.map(g=>g.id)),h=[];for(let g of r.stickers)g.isStarter&&!g.pinned&&!g.annotated&&!p.has(g.id)?d.push(g):h.push(g);d.length>0&&(r.stickers=h),this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,d,o)&&(a=!0)}return a&&this.writeFingerprints(o),{added:f,duplicates:c,errors:u,removedStarter:d.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,lore:s,annotated:o,pendingTag:a,aiPolicy:f,promoteAnnotatedOnMetaDiff:c=!1}={}){return Fe(this.lockPath,()=>{let u=this.readIndex({fresh:!0}),l=mt(t),d=this._findByKey(u.stickers,l);if(!d)throw new Error(`Sticker not found: "${l}"`);let p=d.name;if(f!==void 0&&!Et(f))throw new Error(`Invalid aiPolicy: "${f}"`);let h=d.name;if(r!==void 0&&String(r).trim()&&(h=_t(r),h.toLowerCase()!==d.name.toLowerCase()&&u.stickers.some(O=>O.id!==d.id&&O.name.toLowerCase()===h.toLowerCase())))throw new Error(`Sticker name "${h}" already exists`);let g=h!==d.name,m=n!==void 0?zt(n):d.category,y=n!==void 0&&m!==zt(d.category||"\u65E5\u5E38\u53CD\u5E94"),C=i!==void 0?xr(i):d.keywords,x=i!==void 0&&C!==xr(d.keywords||""),L=s!==void 0?ot(s):void 0,b=s!==void 0&&L!==ot(d.lore||""),P=f!==void 0&&Je(f)!==Je(d.aiPolicy),w=g||y||x||b,A=r!==void 0||n!==void 0||i!==void 0||s!==void 0,I=c?A&&(w||!P):A;if(d.name=h,d.category=m,d.keywords=C,s!==void 0&&(L?d.lore=L:delete d.lore),f!==void 0){let O=Je(f);O==="normal"?delete d.aiPolicy:d.aiPolicy=O}let k=o!==void 0?!!o:I?!0:void 0;return k!==void 0&&(d.annotated=k),a!==void 0?d.pendingTag=!!a:I&&(C.length>0||k===!0)&&(d.pendingTag=!1),d.updatedAt=new Date().toISOString(),this._writeIndex(u),{oldName:p,sticker:d}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:Fe(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=0,a=[],f={manual_only:[],dampen:[]};for(let c of t){let u=mt(c?.id||c?.name),l=this._findByKey(s.stickers,u);if(!l){a.push(`Sticker not found: ${u}`);continue}if(!(n&&(!l.pendingTag||l.annotated||i&&Object.prototype.hasOwnProperty.call(i,l.id)&&(l.updatedAt||"")!==i[l.id])))try{let d=c.name&&String(c.name).trim()?_t(c.name):"",p=c.keywords!==void 0?xr(c.keywords,{stripFormatNoise:!r}):void 0;if(n&&(!d||!p)){a.push(`${u}: missing required name or keywords`);continue}if(d&&(l.name=this._allocateUniqueName(s.stickers,d,l.id)),c.category&&String(c.category).trim()&&(l.category=zt(c.category)),p!==void 0&&(l.keywords=p),c.lore!==void 0){let h=ot(c.lore,{stripPlaceholders:!r});h?l.lore=h:delete l.lore}if(!l.aiPolicy&&(!l.annotated||r)){let h=c.aiPolicy??c.ai_policy,g=L=>L==="manual_only"?2:L==="dampen"?1:0,m=h!==void 0&&Et(h),y=m?Je(h):"normal",C=c.risk!==void 0?Ta(c.risk):"normal",x="normal";r&&m?x=y:x=g(C)>=g(y)?C:y,x==="manual_only"||x==="dampen"?(l.aiPolicy=x,f[x].push({id:l.id,name:l.name,lore:l.lore||""})):x==="boost"&&r&&(l.aiPolicy="boost")}l.pendingTag=!1,r&&(l.annotated=!0),l.updatedAt=new Date().toISOString(),o++}catch(d){a.push(`${u}: ${d.message}`)}}return o>0&&this._writeIndex(s),{updated:o,errors:a,safetyProtected:f}})}togglePin(t){return Fe(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=mt(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=new Date().toISOString(),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=mt(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return Fe(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Fe(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,o]of t){let a=r.stickers.find(f=>f.id===s);a&&(a.useCount=(a.useCount||0)+o,a.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t){return Fe(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=mt(t),i=this._findByKey(r.stickers,n),s=i?r.stickers.indexOf(i):-1;if(s===-1)throw new Error(`Sticker not found: "${n}"`);let[o]=r.stickers.splice(s,1);return this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,[o]),yr(this.dataDir,new Set(r.stickers.map(a=>a.id))),o})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:Fe(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=[],a=[];for(let f of s.stickers)n||i.has(f.id)?o.push(f):a.push(f);return o.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=a,this._writeIndex(s),this._cleanupOrphanMedia(a,o),yr(this.dataDir,new Set(a.map(f=>f.id))),{deletedCount:o.length,deletedIds:o.map(f=>f.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1}={}){let r=process.platform==="win32"||process.platform==="darwin",n=o=>r?String(o||"").toLowerCase():String(o||""),i=()=>{let o=me.existsSync(this.indexPath),a=me.existsSync(this.mediaDir),f=me.existsSync(this.fingerprintsPath),c=me.existsSync(this.batchesDir),u=Zr(this.dataDir),l=u.exists;if(!o&&!a&&!f&&!c&&!l)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let d=[],p=new Map;if(a)for(let D of me.readdirSync(this.mediaDir)){if(Ii(D))continue;let v=we.join(this.mediaDir,D);try{if(me.statSync(v).isFile()){d.push(D);let R=D.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(R){let J=R[1].toLowerCase();p.has(J)||p.set(J,[]),p.get(J).push(D)}}}catch{}}let h=!1,g=null;if(o)try{g=this.readIndex({fresh:!0})}catch{h=!0}let m=!o&&d.length>0,y=g&&Array.isArray(g.stickers)?g.stickers:[],C=[],x=[],L=[],b=[],P=[],w=[],A=new Set,I=new Set;if(!h&&!m)for(let D of y){let v="",R=!1;try{v=this._safeMediaFilename(D),R=me.existsSync(we.join(this.mediaDir,v))}catch{R=!1}let J=null,ee=null;if(!R&&typeof D?.hash=="string"&&/^[a-f0-9]{64}$/i.test(D.hash)){let _=p.get(D.hash.toLowerCase())||[];for(let B of _)try{let H=Ze(me.readFileSync(we.join(this.mediaDir,B))),K=we.extname(B).slice(1).toLowerCase();if(H&&H===K){J=K,ee=B,R=!0,x.push({id:D.id||"",name:D.name||"",hash:D.hash,oldExt:D.ext||"",actualExt:K});break}}catch{}}if(!R){C.push({id:D.id||"",name:D.name||"",hash:D.hash||"",ext:D.ext||""});continue}w.push(J?{...D,hash:D.hash.toLowerCase(),ext:J,_repairedExt:!0,_actualFile:ee,_origRecord:D}:D);let E=String(D.id||"").trim();!E||A.has(E)?b.push({id:E,name:D.name||""}):A.add(E);let S=String(D.name||""),F="",M=!1;try{F=_t(S),M=!!S&&F===S}catch{F="",M=!1}if(M||P.push({id:E,name:S}),F){let _=F.toLowerCase();I.has(_)?L.push({id:E,name:S}):I.add(_)}}let k=new Set,O=new Set;for(let D of w){try{k.add(n(this._safeMediaFilename(D)))}catch{}D._actualFile&&k.add(n(D._actualFile)),D.hash&&O.add(String(D.hash).toLowerCase())}let W=h||m?[]:d.filter(D=>!k.has(n(D))),U=!1,N={};if(f)try{let D=JSON.parse(me.readFileSync(this.fingerprintsPath,"utf8"));D&&typeof D=="object"&&!Array.isArray(D)?N=D:U=!0}catch{U=!0}let j=h||m||U?[]:Object.keys(N).filter(D=>!O.has(D)),z=h||m||U?[]:Object.entries(N).filter(([D,v])=>O.has(D)&&v&&typeof v=="object"&&Object.keys(v).some(R=>R.startsWith("_"))).map(([D])=>D),G=[];if(c)for(let D of me.readdirSync(this.batchesDir)){let v=we.join(this.batchesDir,D);try{me.statSync(v).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(png|jpg|webp)$/i.test(D)||D.endsWith(".tmp"))&&G.push(D)}catch{}}let $=l&&u.corrupted,Y=new Set(w.map(D=>D.id)),te=h||m||!l||$?[]:Object.keys(u.state.items||{}).filter(D=>!Y.has(D)),V={corruptedIndex:h,missingIndexWithMedia:m,corruptedFingerprints:U,corruptedUsageState:$,missingMedia:C,extMismatches:x,orphanMedia:W,staleFingerprints:j,bloatedFingerprints:z,staleUsageItems:te,duplicateNames:L,duplicateIds:b,invalidNames:P,staleBatches:G},X=(h?1:0)+(m?1:0)+(U?1:0)+($?1:0)+C.length+x.length+W.length+j.length+z.length+te.length+L.length+b.length+P.length+G.length;return{empty:!1,doc:g,hasIndex:o,corruptedIndex:h,missingIndexWithMedia:m,corruptedFingerprints:U,corruptedUsageState:$,stickers:y,keptStickers:w,fps:N,issues:V,issueCount:X}},s=()=>{let o=i(),a={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(o.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:o.issues,repairedCounts:a,backupPath:null};let f=null,c=null,u=!1;if(t&&o.issueCount>0){let{doc:d,hasIndex:p,corruptedIndex:h,missingIndexWithMedia:g,corruptedFingerprints:m,keptStickers:y,fps:C,issues:x}=o;if(!h&&!g){if((x.missingMedia.length>0||x.extMismatches.length>0||x.duplicateIds.length>0||x.invalidNames.length>0||x.duplicateNames.length>0)&&d){if(p){let A=new Date().toISOString().replace(/[:.]/g,"-");f=we.join(this.dataDir,`library.json.bak.${A}`),Le(f,me.readFileSync(this.indexPath))}let b=new Set,P=new Set,w=[];for(let A of y){let I={...A},k=I._actualFile||null,O=I._origRecord||null,W=!!I._repairedExt;if(delete I._repairedExt,delete I._actualFile,delete I._origRecord,k){let z=`${I.hash}.${I.ext}`;if(k!==z){let G=we.join(this.mediaDir,k),$=we.join(this.mediaDir,z);if(!me.existsSync($))try{me.renameSync(G,$),this._evictMediaLru(k)}catch{let Y=O?{...O}:{...I};Y.id&&b.add(String(Y.id).trim()),Y.name&&P.add(String(Y.name).toLowerCase()),w.push(Y);continue}}}let U=String(I.id||"").trim();(!U||b.has(U))&&(I.id=`stk_${br.randomBytes(6).toString("hex")}`,W=!0),b.add(I.id);let N="";try{N=_t(I.name||"")}catch{N=`sticker_${I.id.slice(-6)}`}let j=tn(z=>P.has(z),N);P.add(j.toLowerCase()),j!==I.name&&(I.name=j,W=!0),W&&(I.updatedAt=new Date().toISOString(),a.fixedMetadata++),w.push(I)}a.removedBrokenEntries=x.missingMedia.length,d.stickers=w,this._writeIndex(d),u=!0}if(x.orphanMedia.length>0){let b=new Date().toISOString().replace(/[:.]/g,"-");c=we.join(this.dataDir,`orphan_media.bak.${b}`),me.mkdirSync(c,{recursive:!0});for(let P of x.orphanMedia){let w=we.join(this.mediaDir,P),A=we.join(c,P);try{try{me.renameSync(w,A)}catch{me.copyFileSync(w,A),me.unlinkSync(w)}this._evictMediaLru(P),a.removedOrphanMedia++,u=!0}catch{}}}if(m){let b=new Date().toISOString().replace(/[:.]/g,"-");try{Le(we.join(this.dataDir,`fingerprints.json.bak.${b}`),me.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),a.resetCorruptedFingerprints=1,u=!0}else if(x.staleFingerprints.length>0||x.bloatedFingerprints.length>0){for(let b of x.staleFingerprints)delete C[b];this.writeFingerprints(C),a.prunedFingerprints=x.staleFingerprints.length,a.compactedFingerprints=x.bloatedFingerprints.length,u=!0}}if(x.corruptedUsageState||!h&&!g&&x.staleUsageItems.length>0){let L=h||g?null:new Set((d?d.stickers:y).map(P=>P.id)),b=yr(this.dataDir,L);b.resetCorrupted&&(a.resetCorruptedUsageState=1,u=!0),b.pruned>0&&(a.prunedUsageItems=b.pruned,u=!0)}for(let L of x.staleBatches)try{me.unlinkSync(we.join(this.batchesDir,L)),a.cleanedBatches++,u=!0}catch{}}let l=t&&u?i():o;return{healthy:l.issueCount===0,hadIssues:o.issueCount>0,repaired:u,dataDir:this.dataDir,totalStickers:l.stickers.length,issueCount:l.issueCount,issues:l.issues,repairedCounts:a,backupPath:f,orphanBackupDir:c}};return t?(this._ensureDirs(),Fe(this.lockPath,s)):s()}_hasExistingMediaFiles(){if(!me.existsSync(this.mediaDir))return!1;try{for(let t of me.readdirSync(this.mediaDir))if(!Ii(t))try{if(me.statSync(we.join(this.mediaDir,t)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(t,{lang:r}={}){if(!t||me.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let n=ze(r),i=we.join(t,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),s=we.join(t,"assets","starter","welcome_sticker.png"),o=me.existsSync(i)?i:s;return me.existsSync(o)?Fe(this.lockPath,()=>{if(me.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let a=me.readFileSync(o),f=Ze(a);if(!f)return!1;let c=vr(a),u=we.join(this.mediaDir,`${c}.${f}`);me.existsSync(u)||Le(u,a);let l=new Date().toISOString(),d=this._emptyIndex();return d.seededStarter=!0,d.stickers.push({id:`stk_${c.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:c,dhash:null,ext:f,animated:!1,width:256,height:256,bytes:a.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:l,updatedAt:l}),this._writeIndex(d),!0}):!1}};import wc from"node:crypto";import Jt from"node:fs";import Ke from"node:path";import{createRequire as Ma}from"module";var Ia=Ma("/"),Ct,La,Pa;try{Ct=Ia("worker_threads"),La=Ct.Worker,Pa=Ct.isMarkedAsUntransferable}catch{}var Ee=Uint8Array,Ge=Uint16Array,gn=Int32Array,kr=new Ee([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Er=new Ee([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),cn=new Ee([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ni=function(e,t){for(var r=new Ge(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new gn(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},Ct=Ni(kr,2),Fi=Ct.b,fn=Ct.r;Fi[28]=258,fn[258]=28;var Ri=Ni(Er,0),Oa=Ri.b,Li=Ri.r,un=new Ge(32768);for(ve=0;ve<32768;++ve)nt=(ve&43690)>>1|(ve&21845)<<1,nt=(nt&52428)>>2|(nt&13107)<<2,nt=(nt&61680)>>4|(nt&3855)<<4,un[ve]=((nt&65280)>>8|(nt&255)<<8)>>1;var nt,ve,Qe=(function(e,t,r){for(var n=e.length,i=0,s=new Ge(t);i<n;++i)e[i]&&++s[e[i]-1];var o=new Ge(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(r){a=new Ge(1<<t);var f=15-t;for(i=0;i<n;++i)if(e[i])for(var c=i<<4|e[i],u=t-e[i],l=o[e[i]-1]++<<u,d=l|(1<<u)-1;l<=d;++l)a[un[l]>>f]=c}else for(a=new Ge(n),i=0;i<n;++i)e[i]&&(a[i]=un[o[e[i]-1]++]>>15-e[i]);return a}),ct=new Ee(288);for(ve=0;ve<144;++ve)ct[ve]=8;var ve;for(ve=144;ve<256;++ve)ct[ve]=9;var ve;for(ve=256;ve<280;++ve)ct[ve]=7;var ve;for(ve=280;ve<288;++ve)ct[ve]=8;var ve,Vt=new Ee(32);for(ve=0;ve<32;++ve)Vt[ve]=5;var ve,Da=Qe(ct,9,0),Ba=Qe(ct,9,1),Na=Qe(Vt,5,0),Fa=Qe(Vt,5,1),sn=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},qe=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},on=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},mn=function(e){return(e+7)/8|0},Tt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new Ee(e.subarray(t,r))};var Ra=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Te=function(e,t,r){var n=new Error(t||Ra[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Te),!r)throw n;return n},Ua=function(e,t,r,n){var i=e.length,s=n?n.length:0,o=i*8,a=!r,f=t.i,c=a||f!=2,u=t.f||0,l=t.p||0,d=t.b||0,p=t.l,h=t.d,g=t.m,m=t.n;if(!i||u&&!p)return a?new Ee(0):r.subarray(0,t.b||0);a&&(r=new Ee(i*3));var y=function(M){var _=r.length;if(M>_){var B=new Ee(Math.max(_*2,M));B.set(r),r=B}};do{if(!p){u=qe(e,l,1);var C=qe(e,l+1,3);if(l+=3,C)if(C==1)p=Ba,h=Fa,g=9,m=5;else if(C==2){var P=qe(e,l,31)+257,w=qe(e,l+10,15)+4,A=P+qe(e,l+5,31)+1;l+=14;for(var I=new Ee(A),k=new Ee(19),O=0;O<w;++O)k[cn[O]]=qe(e,l+O*3,7);l+=w*3;for(var W=sn(k),U=(1<<W)-1,N=Qe(k,W,1),O=0;O<A;){var j=N[qe(e,l,U)];l+=j&15;var x=j>>4;if(x<16)I[O++]=x;else{var z=0,G=0;for(x==16?(G=3+qe(e,l,3),l+=2,z=I[O-1]):x==17?(G=3+qe(e,l,7),l+=3):x==18&&(G=11+qe(e,l,127),l+=7);G--;)I[O++]=z}}var $=I.subarray(0,P),Y=I.subarray(P);g=sn($),m=sn(Y),p=Qe($,g,1),h=Qe(Y,m,1)}else Te(1);else{var x=mn(l)+4,L=e[x-4]|e[x-3]<<8,b=x+L;if(b>i){f&&Te(0);break}c&&y(d+L),r.set(e.subarray(x,Math.min(b,x+r.length-d)),d),t.b=d+=L,t.p=l=b*8,t.f=u;continue}if(l>o){f&&Te(0);break}}c&&y(d+131072);for(var te=(1<<g)-1,V=(1<<m)-1,X=l;;X=l){var z=p[on(e,l)&te],D=z>>4;if(l+=z&15,l>o){f&&Te(0);break}if(z||Te(2),D<256)r[d++]=D;else if(D==256){X=l,p=null;break}else{var v=D-254;if(D>264){var O=D-257,R=kr[O];v=qe(e,l,(1<<R)-1)+Fi[O],l+=R}var J=h[on(e,l)&V],ee=J>>4;J||Te(3),l+=J&15;var Y=Oa[ee];if(ee>3){var R=Er[ee];Y+=on(e,l)&(1<<R)-1,l+=R}if(l>o){f&&Te(0);break}c&&y(d+131072);var E=d+v;if(d<Y){var S=s-Y,F=Math.min(Y,E);for(S+d<0&&Te(3);d<F;++d)r[d]=n[S+d]}for(;d<E;++d)r[d]=r[d-Y]}}t.l=p,t.p=X,t.b=d,t.f=u,p&&(u=1,t.m=g,t.d=h,t.n=m)}while(!u&&(c||d<r.length));return d!=r.length&&a?Tt(r,0,d):r.subarray(0,d)},it=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},qt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},an=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var o=i&&r[0].s,a=new Ee(o+1);return a[o]=1,{t:a,l:1}}r.sort(function(P,w){return P.f-w.f}),r.push({s:-1,f:25001});var f=r[0],c=r[1],u=0,l=1,d=2;for(r[0]={s:-1,f:f.f+c.f,l:f,r:c};l!=i-1;)f=r[r[u].f<r[d].f?u++:d++],c=r[u!=l&&r[u].f<r[d].f?u++:d++],r[l++]={s:-1,f:f.f+c.f,l:f,r:c};for(var p=s[0].s,n=1;n<i;++n)s[n].s>p&&(p=s[n].s);var h=new Ge(p+1),g=dn(r[l-1],h,0);if(g>t){var n=0,m=0,y=g-t,C=1<<y;for(s.sort(function(w,A){return h[A.s]-h[w.s]||w.f-A.f});n<i;++n){var x=s[n].s;if(h[x]>t)m+=C-(1<<g-h[x]),h[x]=t;else break}for(m>>=y;m>0;){var L=s[n].s;h[L]<t?m-=1<<t-h[L]++-1:++n}for(;n>=0&&m;--n){var b=s[n].s;h[b]==t&&(--h[b],++m)}g=t}return{t:new Ee(h),l:g}},dn=function(e,t,r){return e.s==-1?Math.max(dn(e.l,t,r+1),dn(e.r,t,r+1)):t[e.s]=r},Pi=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new Ge(++t),n=0,i=e[0],s=1,o=function(f){r[n++]=f},a=1;a<=t;++a)if(e[a]==i&&a!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=e[a]}return{c:r.subarray(0,n),n:t}},Wt=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},Ui=function(e,t,r){var n=r.length,i=mn(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},Oi=function(e,t,r,n,i,s,o,a,f,c,u){it(t,u++,r),++i[256];for(var l=an(i,15),d=l.t,p=l.l,h=an(s,15),g=h.t,m=h.l,y=Pi(d),C=y.c,x=y.n,L=Pi(g),b=L.c,P=L.n,w=new Ge(19),A=0;A<C.length;++A)++w[C[A]&31];for(var A=0;A<b.length;++A)++w[b[A]&31];for(var I=an(w,7),k=I.t,O=I.l,W=19;W>4&&!k[cn[W-1]];--W);var U=c+5<<3,N=Wt(i,ct)+Wt(s,Vt)+o,j=Wt(i,d)+Wt(s,g)+o+14+3*W+Wt(w,k)+2*w[16]+3*w[17]+7*w[18];if(f>=0&&U<=N&&U<=j)return Ui(t,u,e.subarray(f,f+c));var z,G,$,Y;if(it(t,u,1+(j<N)),u+=2,j<N){z=Qe(d,p,0),G=d,$=Qe(g,m,0),Y=g;var te=Qe(k,O,0);it(t,u,x-257),it(t,u+5,P-1),it(t,u+10,W-4),u+=14;for(var A=0;A<W;++A)it(t,u+3*A,k[cn[A]]);u+=3*W;for(var V=[C,b],X=0;X<2;++X)for(var D=V[X],A=0;A<D.length;++A){var v=D[A]&31;it(t,u,te[v]),u+=k[v],v>15&&(it(t,u,D[A]>>5&127),u+=D[A]>>12)}}else z=Da,G=ct,$=Na,Y=Vt;for(var A=0;A<a;++A){var R=n[A];if(R>255){var v=R>>18&31;qt(t,u,z[v+257]),u+=G[v+257],v>7&&(it(t,u,R>>23&31),u+=kr[v]);var J=R&31;qt(t,u,$[J]),u+=Y[J],J>3&&(qt(t,u,R>>5&8191),u+=Er[J])}else qt(t,u,z[R]),u+=G[R]}return qt(t,u,z[256]),u+G[256]},ja=new gn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Kt=new Ee(0),Ga=function(e,t,r,n,i,s){var o=s.z==null?e.length:s.z,a=new Ee(n+o+5*(1+Math.ceil(o/7e3))+i),f=a.subarray(n,a.length-i),c=s.l,u=(s.r||0)&7,l=s.w||0;if(t){u&&(f[0]=s.r>>3);for(var d=ja[t-1],p=d>>13,h=d&8191,g=(1<<r)-1,m=s.p||new Ge(32768),y=s.h||new Ge(g+1),C=Math.ceil(r/3),x=2*C,L=function(K){return(e[K]^e[K+1]<<C^e[K+2]<<x)&g},b=new gn(25e3),P=new Ge(288),w=new Ge(32),A=0,I=0,k=s.i||0,O=0,W=l;k+2<o;++k){var U=L(k),N=k&32767,j=y[U];if(m[N]=j,y[U]=N,l<=k){var z=o-k;if((A>7e3||O>24576)&&(z>423||!c)){u=Oi(e,f,0,b,P,w,I,O,W,k-W,u),O=A=I=0,W=k;for(var G=0;G<286;++G)P[G]=0;for(var G=0;G<30;++G)w[G]=0}var $=2,Y=0,te=h,V=N-j&32767;if(z>2&&U==L(k-V))for(var X=Math.min(p,z)-1,D=Math.min(32767,k),v=Math.min(258,z);V<=D&&--te&&N!=j;){if(e[k+$]==e[k+$-V]){for(var R=0;R<v&&e[k+R]==e[k+R-V];++R);if(R>$){if($=R,Y=V,R>X)break;for(var J=Math.min(V,R-2),ee=0,G=0;G<J;++G){var E=k-V+G&32767,S=m[E],F=E-S&32767;F>ee&&(ee=F,j=E)}}}N=j,j=m[N],V+=N-j&32767}if(Y){b[O++]=268435456|fn[$]<<18|Li[Y];var M=fn[$]&31,_=Li[Y]&31;I+=kr[M]+Er[_],++P[257+M],++w[_],l=k+$,++A}else b[O++]=e[k],++P[e[k]]}}for(k=Math.max(k,l);k<o;++k)b[O++]=e[k],++P[e[k]];u=Oi(e,f,c,b,P,w,I,O,W,k-W,u),c||(s.r=u&7|f[u/8|0]<<3,u-=7,s.h=y,s.p=m,s.i=k)}else{for(var B=Math.max(o,l+c),k=l;k<B;k+=65535){var H=k+65535;H>=o&&(f[u/8|0]=c,H=o),u=Ui(f,u+1,e.subarray(k,H))}s.i=o}return Tt(a,0,n+mn(u)+i)},$a=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),za=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=$a[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Ha=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new Ee(s.length+e.length);o.set(s),o.set(e,s.length),e=o,i.w=s.length}return Ga(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},yn=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var At=function(e,t){return e[t]|e[t+1]<<8},bt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},ln=function(e,t){return bt(e,t)+bt(e,t+4)*4294967296},Me=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},lt=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function Ya(e,t){return Ha(e,t||{},0,0)}var qa=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new Ee(32768),this.p=new Ee(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Te(5),this.d&&Te(4),!this.p.length)this.p=t;else if(t.length){var r=new Ee(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=Ua(this.p,this.s,this.o);if(this.ondata(Tt(n,r,this.s.b),this.d),this.o=new Ee(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new Ee(524288)),this.o.set(i),this.s.b=32768}this.p=Tt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var ji=function(e,t,r,n){for(var i in e){var s=e[i],o=t+i,a=n;Array.isArray(s)&&(a=yn(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[o]=[s,a]:(r[o+="/"]=[new Ee(0),a],ji(s,o,r,n))}},Di=typeof TextEncoder<"u"&&new TextEncoder,hn=typeof TextDecoder<"u"&&new TextDecoder,Wa=0;try{hn.decode(Kt,{stream:!0}),Wa=1}catch{}var Ka=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:Tt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function wr(e,t){if(t){for(var r=new Ee(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(Di)return Di.encode(e);for(var i=e.length,s=new Ee(e.length+(e.length>>1)),o=0,a=function(u){s[o++]=u},n=0;n<i;++n){if(o+5>s.length){var f=new Ee(o+8+(i-n<<1));f.set(s),s=f}var c=e.charCodeAt(n);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++n)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return Tt(s,0,o)}function Sr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(hn)return hn.decode(e);var i=Ka(e),s=i.s,r=i.r;return r.length&&Te(8),s}}var Va=function(e,t,r){return t?Sr(e):r?r(e):Sr(e,!0)},Xa=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var Ja=function(e,t,r,n,i,s){var o=n==4294967295,a=i==4294967295,f=s==4294967295,c=t+r,u=o+a+f;if(u){for(;t+4<c;t+=4+At(e,t+2))if(At(e,t)==1)return[o?ln(e,t+4+8*a):n,a?ln(e,t+4):i,f?ln(e,t+4+8*(a+o)):s,1]}return[n,i,s,0]},Gi=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Te(9),t},pn=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},Bi=function(e,t,r,n,i,s,o,a){var f=n.length,c=a&&a.length,u=r.extra,l=r.size;u&&u[1]&&Te(9),Me(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var d=new Date(r.mtime==null?Date.now():r.mtime),p=d.getFullYear()-1980;if((p<0||p>119)&&Te(10),Me(e,t,p<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,s>=0){var h=pn(l,s,o);if(h){var g=new Ee(h-4);u=yn(u||{},{1:g}),lt(g,0,l),lt(g,8,s),o>=0&&(lt(g,16,o),o=4294967295),l=s=4294967295}Me(e,t,r.crc),Me(e,t+4,s),Me(e,t+8,l)}Me(e,t+12,f),Me(e,t+14,Gi(u)),t+=16,o>=0&&(Me(e,t,c),Me(e,t+6,r.attrs),Me(e,t+10,o),t+=14),e.set(n,t),t+=f;for(var m in u){var y=u[m],C=y.length;Me(e,t,+m),Me(e,t+2,C),e.set(y,t+4),t+=4+C}return c&&(e.set(a,t),t+=c),t},Za=function(e,t){return e>65535||t>4294967295?98:22},Qa=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Me(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,lt(e,t+24,n),lt(e,t+32,n),lt(e,t+40,i),lt(e,t+48,s),Me(e,t+56,117853008),lt(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Me(e,t,101010256),Me(e,t+8,n),Me(e,t+10,n),Me(e,t+12,i),Me(e,t+16,s)};function $i(e,t){t||(t={});var r=Object.create(null),n=[];ji(e,"",r,t);var i=0,s=0;for(var o in r){var a=r[o],f=a[0],c=a[1],u=c.level==0?0:8,l=wr(o),d=l.length,p=c.comment,h=p&&wr(p),g=h?h.length:0,m=Gi(c.extra);d>65535&&Te(11),g>65535&&Te(15);var y=u?Ya(f,c):f,C=y.length,x=za();x.p(f),n.push(yn(c,{size:f.length,crc:x.d(),c:y,f:l,m:h,u:d!=o.length||h&&p.length!=g,o:i,compression:u}));var L=30+d+m+pn(f.length,C,-1)+C;s+=L+46+d+m+pn(f.length,C,i)+g,i+=L}for(var b=new Ee(s+Za(n.length,i)),P=i,w=s-i,A=0;A<n.length;++A){var l=n[A];b.set(l.c,Bi(b,l.o,l,l.f,l.u,l.c.length,-1)),i=Bi(b,i,l,l.f,l.u,l.c.length,l.o,l.m)}return Qa(b,i,0,n.length,w,P),b}var xn=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var zi=(function(){function e(){var t=this;this.i=new qa(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var Hi=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:xn},this.c=0,this.p=Kt}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Te(5),this.p||Te(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var o=0,a=0,f=void 0,c=void 0;this.p.length?t.length?(c=new Ee(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var u=c.length,l=this.c,d=l&&this.d,p=function(){var y=bt(c,a);if(y==67324752){o=1,f=a,h.d=null,h.c=0;var C=At(c,a+6),x=At(c,a+8),L=C&2048,b=C&8,P=At(c,a+26),w=At(c,a+28);if(u>a+30+P+w){var A=[];h.k[1]=h.k[0],h.k[0]=A,o=2;var I=Xa(bt(c,a+10)),k=bt(c,a+18),O=bt(c,a+22),W=Va(c.subarray(a+30,a+=30+P),L,h.filenameDecoder),U=Ja(c,a,w,k,O,0),N=U[0],j=U[1],z=U[3];b&&(N=-1-z),a+=w,h.c=N;var G,$={name:W,compression:x,mtime:I,start:function(){if($.ondata||Te(5),!N)$.ondata(null,Kt,!0);else{var Y=n.o[x];Y||$.ondata(Te(14,"unknown compression type "+x,1),null,null),G=N<0?new Y(W):new Y(W,N,j),G.ondata=function(D,v,R){$.ondata(D,v,R)};for(var te=0,V=A;te<V.length;te++){var X=V[te];G.push(X,!1)}n.k[0]==A&&n.c?n.d=G:G.push(Kt,!0)}},terminate:function(){G&&G.terminate&&G.terminate()}};N>=0&&($.size=N,$.originalSize=j),h.onfile($)}return"break"}else if(l){if(y==134695760)return f=a+=12+(l==-2&&8),o=3,h.c=0,"break";if(y==33639248)return f=a,o=3,h.c=0,"break"}},h=this;a<u-4;++a){var g=p();if(g==="break")break}if(this.p=Kt,l<0){var m=o?c.subarray(0,f-12-(l==-2&&8)-(bt(c,f-16)==134695760&&4)):c.subarray(0,a);d?d.push(m,!!o):this.k[+(o==2)].push(m)}if(t=c.subarray(a),o<2){this.p=t;break}}r&&(this.c&&Te(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var Pr=Yr(Us(),1),Qs=Yr(qs(),1),eo=Yr(Ks(),1);function Ar(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function Cr(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let o=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(o))return null;n[s]=o>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),o=parseInt(s.slice(0,2),16),a=parseInt(s.slice(2,4),16),f=parseInt(s.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(a)&&!Number.isNaN(f)&&(i=[o,a,f])}return{words:n,rgb:i}}function Rn(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return Ar(r[0]^n[0])+Ar(r[1]^n[1])+Ar(r[2]^n[2])+Ar(r[3]^n[3])}function Un(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,o=new Uint8Array(t*r*3);for(let a=0;a<r;a++){let f=Math.floor(a*i/r),c=Math.max(f+1,Math.floor((a+1)*i/r)),u=Math.max(1,Math.floor((c-f)/8));for(let l=0;l<t;l++){let d=Math.floor(l*n/t),p=Math.max(d+1,Math.floor((l+1)*n/t)),h=Math.max(1,Math.floor((p-d)/8)),g=0,m=0,y=0,C=0;for(let b=f;b<c;b+=u){let P=b*n;for(let w=d;w<p;w+=h){let A=P+w<<2,I=s[A+3];if(I===255)g+=s[A],m+=s[A+1],y+=s[A+2];else if(I===0)g+=255,m+=255,y+=255;else{let k=I/255,O=255*(1-k);g+=s[A]*k+O,m+=s[A+1]*k+O,y+=s[A+2]*k+O}C++}}let x=(a*t+l)*3,L=C>0?1/C:1;o[x]=Math.round(g*L),o[x+1]=Math.round(m*L),o[x+2]=Math.round(y*L)}}return o}function jn(e){return Un(e,16,16)}function Xs(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function Fn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function Mr(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),o=new Uint16Array(16);for(let a=-r;a<=r;a++)for(let f=-r;f<=r;f++){i.fill(0),s.fill(0),o.fill(0);let c=0,u=0,l=0,d=0,p=0,h=0,g=0,m=0,y=0,C=0,x=Math.max(0,-a),L=Math.min(16,16-a),b=Math.max(0,-f),P=Math.min(16,16-f);for(let N=x;N<L;N++){let j=N+a,z=N>>2;for(let G=b;G<P;G++){let $=G+f,Y=(N*16+G)*3,te=(j*16+$)*3,V=e[Y],X=e[Y+1],D=e[Y+2],v=t[te],R=t[te+1],J=t[te+2];l+=V,d+=X,p+=D,h+=v,g+=R,m+=J;let ee=Math.abs(V-v),E=Math.abs(X-R),S=Math.abs(D-J),F=(ee+E+S)/3,M=V-X,_=v-R,B=D-(V+X>>1),H=J-(v+R>>1),K=(Math.abs(M-_)+Math.abs(B-H))*.5;c+=F,u+=K,ee+E+S>96&&y++;let ne=z<<2|G>>2;i[ne]+=F,s[ne]+=K,o[ne]++,C++}}let w=c/C,A=u/C,I=Math.max(Math.abs(l-h),Math.abs(d-g),Math.abs(p-m))/C,k=y/C,O=0,W=0;for(let N=0;N<16;N++){if(o[N]<6)continue;let j=i[N]/o[N],z=s[N]/o[N];j>O&&(O=j),z>W&&(W=z)}let U=w+O*.45+A*.5+(f===0&&a===0?0:.25);(!n||U<n.score)&&(n={score:U,dx:f,dy:a,globalRgbMad:w,chromaMad:A,maxChannelMeanDiff:I,peakBlockMad:O,peakBlockChroma:W,outlierRatio:k})}return n}var Ir={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function Vs(e,t,r=Ir){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let u=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(u>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:u}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let u=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(u>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:u}}let n=e._parsedDHash||Cr(e.dhash),i=t._parsedDHash||Cr(t.dhash),s=Rn(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let o=e._grids||(e.grids||[]).map(Fn).filter(Boolean),a=t._grids||(t.grids||[]).map(Fn).filter(Boolean);if(o.length===0||a.length===0){if(n?.rgb&&i?.rgb){let u=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(u>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:u}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&o.length!==a.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let f=Math.min(o.length,a.length),c=null;for(let u=0;u<f;u++){let l=Mr(o[u],a[u]);if((!c||l.score>c.score)&&(c=l),l.chromaMad>r.maxChromaMad||l.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:u,dhashDist:s,metrics:l};if(l.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:u,dhashDist:s,metrics:l};if(l.peakBlockMad>r.maxPeakBlockMad||l.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:u,dhashDist:s,metrics:l};if(l.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:u,dhashDist:s,metrics:l}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:c}}var Tr=class{constructor(t=[],r=Ir){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:Cr(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:Fn(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),o=this.thresholds.maxDHashDist,a=!!s.animated,f=s.aspect||0;for(let c=0;c<this.entries.length;c++){let u=this.entries[c];if(!!u.animated!==a||f>0&&u.aspect>0&&Math.abs(f-u.aspect)/Math.max(f,u.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&u._parsedDHash&&Rn(s._parsedDHash,u._parsedDHash)>o)continue;let l=Vs(s,u,this.thresholds);if((l.duplicate||l.reason==="gif_keyframe_count_mismatch")&&a&&n&&(!s.fullKeyframes||!u.fullKeyframes)){if(!s.fullKeyframes&&i){let d=n(i());d&&(Object.assign(s,d),delete s._grids),this._prepare(s)}if(!u.fullKeyframes&&u._getBuffer){let d=n(u._getBuffer());d&&(Object.assign(u,d),delete u._grids),this._prepare(u)}l=Vs(s,u,this.thresholds)}if(l.duplicate)return l}return{duplicate:!1,reason:"unique"}}};var Dr=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,fc={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function uc(e){let t=0,r=0,n=!1;if(e.length<30)return{width:t,height:r,animated:n};let i=e.toString("ascii",12,16);if(i==="VP8X"&&e.length>=30)n=!!(e[20]&2),t=1+(e[24]|e[25]<<8|e[26]<<16),r=1+(e[27]|e[28]<<8|e[29]<<16);else if(i==="VP8 "&&e.length>=30)t=e.readUInt16LE(26)&16383,r=e.readUInt16LE(28)&16383;else if(i==="VP8L"&&e.length>=25){let s=e.readUInt32LE(21);t=(s&16383)+1,r=(s>>14&16383)+1}return{width:t,height:r,animated:n}}function dc(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let o=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let a=0;a<8;a++){let f=o+Math.min(t-1,Math.floor((a+.5)*t/8))<<2;n[i++]=e[f],n[i++]=e[f+1],n[i++]=e[f+2]}}return n}function Gn(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function Js(e,t,r,n,i,s,o,a,f,c,u){let l=e.frameInfo(t);l.disposal===3&&o.set(i);let{x:d,y:p,width:h,height:g}=l,m=Math.min(r,d+h),y=Math.min(n,p+g);if(h===r&&g===n)f.fill(0);else for(let C=p;C<y;C++)f.fill(0,C*r+d,C*r+m);e.decodeAndBlitFrameRGBA(t,a);for(let C=p;C<y;C++){let x=C*r;for(let L=d;L<m;L++){let b=x+L;a[(b<<2)+3]>0&&(s[b]=f[b])}}if(u(l),l.disposal===2){let C=l.transparent_index===null||l.transparent_index<0?c:0;for(let x=p;x<y;x++)s.fill(C,x*r+d,x*r+m)}else l.disposal===3&&i.set(o)}function hc(e){if(!Dr||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}var Pt=16384,Zs=36e6,pc=1e3,gc=16e7;function mc(e){if(!Buffer.isBuffer(e)||e.length<24)throw new Error("Truncated PNG header");if(e.toString("ascii",12,16)!=="IHDR")throw new Error("Invalid PNG header (missing IHDR)");return{width:e.readUInt32BE(16),height:e.readUInt32BE(20)}}function yc(e,t=3,{densePeaks:r=!1}={}){let n=new eo.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),{width:i,height:s}=n;if(i<=0||s<=0||i>Pt||s>Pt||i*s>16e6)throw new Error("GIF dimensions exceed safety limit");let o=hc(e),a=n.numFrames();if(a<=0)throw new Error("GIF contains no frames");if(a>pc)throw new Error("GIF frame count exceeds safety limit");let f=!!(r&&a>1&&i*s*a<=gc),c=0;for(let I=0;I<a;I++){let k=n.frameInfo(I)?.delay||0;c+=(k>0?k:6)*10}let u=i*s>5e5?6:12,l;if(t<=1||a<=1)l=[0];else if(a<=(f?i*s>5e5?6:16:t))l=Array.from({length:a},(I,k)=>k);else{let I=f?Math.min(a,u):Math.min(a,t>=3?6:t),k=new Set([0]);for(let O=1;O<I;O++)k.add(f?Math.min(a-1,Math.round(O*(a-1)/I)):Math.floor(O*a/I));l=Array.from(k).sort((O,W)=>O-W)}let d=f&&a>1?a-1:Math.max(...l),p=new Uint8Array(i*s*4),h=new Uint32Array(p.buffer),g=new Uint8Array(i*s*4),m=new Uint8Array(i*s*4),y=new Uint32Array(m.buffer),C=new Set(l),x=[],L=f&&a>1,b=L?new Array(a):null,P=L?new Float64Array(a):null,w=L?new Float64Array(a):null,A=!1;for(let I=0;I<=d;I++)try{Js(n,I,i,s,p,h,g,m,y,o,k=>{if(L){let O=dc(p,i,s);b[I]=O;let W=k.delay||0;P[I]=(W>0?W:6)*10,w[I]=I>0?Gn(O,b[I-1]):0}C.has(I)&&x.push({width:i,height:s,frameIdx:I,stepMad:L?w[I]:0,dwellRatio:1,data:new Uint8Array(p)})})}catch(k){if(I>0&&x.length>0){A=!0;break}throw k}if(L&&!A&&b.length>1){let I=Math.max(1,Math.floor(a/48)),k=[];for(let N=0;N<a;N+=I)k.push(N);let O=c/a||60,W=new Float64Array(a),U=new Array(a);for(let N=0;N<a;N++){let j=0,z=b[N];for(let te=0;te<k.length;te++){let V=k[te];Gn(z,b[V])<5&&(j+=P[V]*I)}let G=Math.max(1,j/O);W[N]=G;let $=N>0?Gn(z,b[0]):0,Y=1/(1+Math.max(0,w[N]-2.2)*.14);U[N]={idx:N,diff0:$,stepMad:w[N],dwellRatio:G,score:$*Y*Math.min(2.6,Math.sqrt(G))}}for(let N of x)typeof N.frameIdx=="number"&&N.frameIdx>=0&&N.frameIdx<a&&(N.dwellRatio=W[N.frameIdx]);if(a>16){let N=Math.max(2,Math.floor(a/10)),j=[],z=U.slice(1).filter(G=>G&&G.diff0>=3.5).sort((G,$)=>$.score-G.score);for(let G of z){if(j.length>=4)break;C.has(G.idx)||j.some($=>Math.abs($.idx-G.idx)<N)||j.push(G)}if(j.length>0){let G=new Map(j.map(Y=>[Y.idx,Y])),$=Math.max(...G.keys());h.fill(0),g.fill(0);for(let Y=0;Y<=$;Y++)Js(n,Y,i,s,p,h,g,m,y,o,()=>{let te=G.get(Y);te&&x.push({width:i,height:s,frameIdx:Y,stepMad:te.stepMad||0,dwellRatio:te.dwellRatio||1,data:new Uint8Array(p)})});x.sort((Y,te)=>(Y.frameIdx??0)-(te.frameIdx??0))}}}return{width:i,height:s,animated:a>1,frameCount:a,durationMs:c,samples:x}}function $n(e,{maxGifSamples:t=3,densePeaks:r=!1}={}){let n=Ze(e);if(!n)throw new Error("Unsupported image format");if(n==="png"){let{width:i,height:s}=mc(e);if(i<=0||s<=0||i>Pt||s>Pt||i*s>Zs)throw new Error("PNG dimensions exceed safety limit");let o=Pr.PNG.sync.read(e);return{ext:n,width:o.width,height:o.height,animated:!1,samples:[{width:o.width,height:o.height,data:o.data}]}}if(n==="jpg"){let i=Qs.default.decode(e,{useTArray:!0,formatAsRGBA:!0,maxResolutionInMP:36,maxMemoryUsageInMB:192});if(!i||i.width<=0||i.height<=0||i.width>Pt||i.height>Pt||i.width*i.height>Zs)throw new Error("JPEG dimensions exceed safety limit");return{ext:n,width:i.width,height:i.height,animated:!1,samples:[{width:i.width,height:i.height,data:i.data}]}}if(n==="gif")return{ext:n,...yc(e,t,{densePeaks:r})};if(n==="webp")return{ext:n,...uc(e),samples:[]};throw new Error(`Unknown image format: ${n}`)}function xc(e){let t=Un(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let l=0;l<81;l++){let d=t[l*3],p=t[l*3+1],h=t[l*3+2];n+=d,i+=p,s+=h,r[l]=.299*d+.587*p+.114*h}let o=0,a=0,f=0,c=0;for(let l=0;l<8;l++)for(let d=0;d<8;d++){let p=l*8+d,h=r[l*9+d]>r[l*9+d+1]?1:0,g=r[l*9+d]>r[(l+1)*9+d]?1:0;p<32?(o=(o<<1|h)>>>0,f=(f<<1|g)>>>0):(a=(a<<1|h)>>>0,c=(c<<1|g)>>>0)}let u=[n/81,i/81,s/81].map(l=>Math.max(0,Math.min(255,Math.round(l))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+a.toString(16).padStart(8,"0")+f.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+":"+u}function Br(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=Ze(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=$n(e,{maxGifSamples:i}),o=s.samples.length>0?xc(s.samples[0]):null,a=null;if(t&&s.samples.length>0){let f=[];for(let c of s.samples){let u=jn(c);u&&f.push(Xs(u))}a={dhash:o,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:f}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:o,fingerprint:a}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Oe(e,t,r,n,i,s,o,a,f,c=255){let u=Math.max(0,r),l=Math.max(0,n),d=Math.min(e.width,r+i),p=Math.min(e.height,n+s);if(!(u>=d||l>=p)){if(Dr&&t){let h=(c<<24|f<<16|a<<8|o)>>>0;for(let g=l;g<p;g++){let m=g*e.width;t.fill(h,m+u,m+d)}return}for(let h=l;h<p;h++)for(let g=u;g<d;g++){let m=h*e.width+g<<2;e.data[m]=o,e.data[m+1]=a,e.data[m+2]=f,e.data[m+3]=c}}}function to(e,t,r,n,i,s,o,a,f,c){Oe(e,t,r,n,i,o,a,f,c),Oe(e,t,r,n+s-o,i,o,a,f,c),Oe(e,t,r,n,o,s,a,f,c),Oe(e,t,r+i-o,n,o,s,a,f,c)}function Or(e,t,r,n,i,s,o,a,f){let c=n;for(let u of r){let l=fc[u];if(!l){c+=4*s;continue}for(let d=0;d<l.length;d++){let p=l[d];for(let h=0;h<p.length;h++)p[h]==="1"&&Oe(e,t,c+h*s,i+d*s,s,s,o,a,f)}c+=6*s}}function ro(e,t,r,n,i,s,{exactFit:o=!1}={}){if(!t||!t.width||!t.height)return;let a=t.width,f=t.height,c=t.data,u=e.data,l=e.width,d,p,h,g;if(o)d=Math.max(1,i),p=Math.max(1,s),h=r,g=n;else{let P=Math.min(i/a,s/f);d=Math.max(1,Math.round(a*P)),p=Math.max(1,Math.round(f*P)),h=r+Math.floor((i-d)/2),g=n+Math.floor((s-p)/2)}let m=new Int32Array(d),y=new Int32Array(d),C=new Float32Array(d),x=a-1,L=f-1;for(let P=0;P<d;P++){let w=(P+.5)*a/d-.5,A=w<0?0:w>x?x:w|0,I=A<x?A+1:x;m[P]=A<<2,y[P]=I<<2,C[P]=w<0||w>x?0:w-A}let b=a<<2;for(let P=0;P<p;P++){let w=(P+.5)*f/p-.5,A=w<0?0:w>L?L:w|0,I=A<L?A+1:L,k=w<0||w>L?0:w-A,O=1-k,W=A*b,U=I*b,N=(g+P)*l+h<<2;for(let j=0;j<d;j++,N+=4){let z=C[j],G=1-z,$=G*O,Y=z*O,te=G*k,V=z*k,X=m[j],D=y[j],v=W+X,R=W+D,J=U+X,ee=U+D,E=c[v+3],S=c[R+3],F=c[J+3],M=c[ee+3];if(E===255&&S===255&&F===255&&M===255){let _=c[v]*$+c[R]*Y+c[J]*te+c[ee]*V,B=c[v+1]*$+c[R+1]*Y+c[J+1]*te+c[ee+1]*V,H=c[v+2]*$+c[R+2]*Y+c[J+2]*te+c[ee+2]*V;u[N]=_+.5|0,u[N+1]=B+.5|0,u[N+2]=H+.5|0,u[N+3]=255}else{let _=$*E,B=Y*S,H=te*F,K=V*M,ne=_+B+H+K;if(ne>0){let le=1-ne/255,T=(c[v]*_+c[R]*B+c[J]*H+c[ee]*K)/255,Q=(c[v+1]*_+c[R+1]*B+c[J+1]*H+c[ee+1]*K)/255,oe=(c[v+2]*_+c[R+2]*B+c[J+2]*H+c[ee+2]*K)/255;u[N]=T+u[N]*le+.5|0,u[N+1]=Q+u[N+1]*le+.5|0,u[N+2]=oe+u[N+2]*le+.5|0}u[N+3]=255}}}}function no(e,t,r,n,i,s,o=10){let a=Math.max(0,r),f=Math.max(0,n),c=Math.min(e.width,r+i),u=Math.min(e.height,n+s);if(Dr&&t){for(let p=f;p<u;p++){let h=Math.floor((p-n)/o),g=p*e.width;for(let m=a;m<c;){let y=Math.floor((m-r)/o),C=Math.min(c,r+(y+1)*o);t.fill((h+y&1)===0?4294110956:4293058268,g+m,g+C),m=C}}return}for(let l=f;l<u;l++){let d=Math.floor((l-n)/o);for(let p=a;p<c;p++){let h=(d+Math.floor((p-r)/o)&1)===0?236:220,g=l*e.width+p<<2;e.data[g]=h,e.data[g+1]=h+2,e.data[g+2]=h+6,e.data[g+3]=255}}}function bc(e){let t=0,r=0;for(let n=0;n<16;n++)for(let i=0;i<16;i++){let s=(n*16+i)*3;if(i+1<16){let o=s+3;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}if(n+1<16){let o=s+48;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}}return r>0?t/r:0}function vc(e,t=3){if(!e||e.length<=1)return{frames:e||[],heroIndex:0,hasMotion:!1};let r=e.map(h=>jn(h)),n=r.map(bc),i=Math.max(...n),s=e.map((h,g)=>{let m=Number(h.stepMad||0),y=Math.max(1,Number(h.dwellRatio||1)),C=i>=6&&n[g]<3?.05:1;return 1/(1+Math.max(0,m-2.2)*.14)*Math.min(2.6,Math.sqrt(y))*C}),o=0;if(n[0]<3&&i>=6){let h=Math.min(6,i*.45),g=n.findIndex(m=>m>=h);g>0&&(o=g)}let a=0,f=o===0?1:0,c=-1;for(let h=0;h<e.length;h++){if(h===o)continue;let g=Mr(r[o],r[h],{shiftRange:0}),m=g.globalRgbMad+g.peakBlockMad*.5;m>a&&(a=m);let y=m*s[h];y>c&&(c=y,f=h)}if(a<4.5){let h=o,g=-1;for(let m=0;m<e.length;m++){let y=n[m]*s[m];y>g&&(g=y,h=m)}return{frames:[e[h]],heroIndex:0,hasMotion:!1}}let u=[o,f],l=Math.min(t,e.length);for(;u.length<l;){let h=-1,g=-1,m=0;for(let y=0;y<e.length;y++){if(u.includes(y))continue;let C=1/0;for(let L of u){let b=Mr(r[L],r[y],{shiftRange:0}),P=b.globalRgbMad+b.peakBlockMad*.4;P<C&&(C=P)}let x=C*s[y];x>g&&(g=x,m=C,h=y)}if(h===-1||m<3.6)break;u.push(h)}u.sort((h,g)=>h-g);let d=0,p=-1;for(let h=0;h<u.length;h++){let g=u[h],m=n[g]*s[g];m>p&&(p=m,d=h)}return{frames:u.map(h=>e[h]),heroIndex:d,hasMotion:!0}}function Lr(e,t,r,n,i,s,o,a,f){no(e,t,i,s,o,a,f.tile),to(e,t,i,s,o,a,1,f.borderR??148,f.borderG??163,f.borderB??184),ro(e,r,i+f.padX,s+f.padTop,o-f.padX*2,a-f.padTop-f.padX),Oe(e,t,i+2,s+2,f.pillW,f.pillH,f.pillBgR??15,f.pillBgG??23,f.pillBgB??42,255),Or(e,t,`F${n+1}`,i+f.pillTextX,s+f.pillTextY,1,248,250,252),f.drawArrow&&Or(e,t,">",i+o+2,s+Math.floor((a-f.arrowOff)/2),2,244,63,94)}function io(e,{cellSize:t=400,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let m of e){let y=null;try{y=$n(m.buffer,{maxGifSamples:4,densePeaks:!0})}catch{let C=Ze(m.buffer);if(C==="webp"){s.push(m);continue}if(C==="gif")try{y=$n(m.buffer,{maxGifSamples:1,densePeaks:!1})}catch{}}if(y)if(y.samples.length>0){let C=y.animated?vc(y.samples,3):{frames:[y.samples[0]],heroIndex:0,hasMotion:!1};y.samples=C.frames;let x=C.heroIndex||0;i.push({...m,decoded:y,displayFrames:C.frames,heroIndex:x,heroFrame:C.frames[x]||C.frames[0]||null,hasMotion:C.hasMotion})}else Ze(m.buffer)==="webp"&&s.push(m)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let o=Math.min(r,i.length),a=Math.ceil(i.length/o),f=38,c=Math.max(240,t),u=Math.round(c*.94)+f,l=n+o*(c+n),d=n+a*(u+n),p=new Pr.PNG({width:l,height:d}),h=Dr&&p.data.byteOffset%4===0?new Uint32Array(p.data.buffer,p.data.byteOffset,p.data.byteLength>>2):null;return Oe(p,h,0,0,l,d,241,245,249,255),i.forEach((m,y)=>{let C=y+1;m.cellNumber=C;let x=n+y%o*(c+n),L=n+Math.floor(y/o)*(u+n);Oe(p,h,x,L,c,u,255,255,255,255),to(p,h,x,L,c,u,2,203,213,225),Oe(p,h,x+2,L+2,c-4,f-2,248,250,252,255),Oe(p,h,x+2,L+f,c-4,1,226,232,240,255);let b=`#${C}`;Oe(p,h,x+8,L+6,b.length*18+14,26,37,99,235,255),Or(p,h,b,x+15,L+9,3,255,255,255);let P=m.displayFrames||m.decoded.samples,w=!!(m.hasMotion&&P.length>1),A=x+8,I=L+f+7,k=c-16,O=u-f-14;if(w){let W=P.length>=3?"GIF 1>2>3":"GIF 1>2",U=W.length*12+12;Oe(p,h,x+c-U-8,L+7,U,24,219,39,119,255),Or(p,h,W,x+c-U-2,L+12,2,255,255,255),Oe(p,h,A,I,k,O,30,41,59,255);for(let X=A+8;X<A+k-10;X+=18)Oe(p,h,X,I+3,8,5,226,232,240,255),Oe(p,h,X,I+O-8,8,5,226,232,240,255);let N=A+6,j=I+12,z=k-12,G=O-24,$=Math.min(P.length-1,Math.max(0,Number(m.heroIndex||0))),Y=P[$]||P[0];if((Y&&Y.height>0?Y.width/Y.height:1.5)<1.32){let D=Math.max(76,Math.round((z-8)*.285)),v=z-D-8,R=N+v+8;Lr(p,h,Y,$,N,j,v,G,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let J=8,ee=Math.floor((G-J*(P.length-1))/P.length);P.forEach((E,S)=>{let F=S===$,M=j+S*(ee+J);if(Lr(p,h,E,S,R,M,D,ee,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:F?217:15,pillBgG:F?119:23,pillBgB:F?6:42,borderR:F?245:148,borderG:F?158:163,borderB:F?11:184,drawArrow:!1}),S<P.length-1){let _=R+Math.floor(D/2),B=M+ee+2;Oe(p,h,_-4,B,9,2,248,250,252,255),Oe(p,h,_-2,B+2,5,2,248,250,252,255),Oe(p,h,_,B+4,1,1,248,250,252,255)}})}else{let D=Math.round((G-8)*.64),v=j+D+8,R=Math.max(48,G-D-8);Lr(p,h,Y,$,N,j,z,D,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let J=12,ee=Math.floor((z-J*(P.length-1))/P.length);P.forEach((E,S)=>{let F=S===$;Lr(p,h,E,S,N+S*(ee+J),v,ee,R,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:F?217:15,pillBgG:F?119:23,pillBgB:F?6:42,borderR:F?245:148,borderG:F?158:163,borderB:F?11:184,arrowOff:12,drawArrow:S<P.length-1})})}}else no(p,h,A,I,k,O,10),ro(p,P[0],A+4,I+4,k-8,O-8)}),{pngBuffer:Pr.PNG.sync.write(p,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}var Sc="agy-stickers/1",so=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function oo(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function ao(e,{includePerceptual:t=!0,thresholds:r=Ir}={}){let n=e.listAll(),i=t?e.readFingerprints():{},s=!1,o=new Tr([],r);for(let a of n){if(!t){o.add(null,a.hash);continue}let f=i[a.hash];if(!f&&a.hash&&a.ext&&a.ext!=="webp")try{let c=Br(e.readMediaBytes(a),{includeFingerprint:!0,fullGifKeyframes:!1});c.fingerprint&&(f=c.fingerprint,i[a.hash]=f,s=!0)}catch{}!f&&a.dhash&&(f={dhash:a.dhash,aspect:a.height>0?Math.round(a.width/a.height*1e3):0,animated:!!a.animated,frameCount:1,fullKeyframes:!a.animated,grids:[]}),o.add(f,a.hash,a.animated?()=>e.readMediaBytes(a):null)}if(s)try{e.writeFingerprints(i)}catch{}return o}function lo(e,t,{dedupePerceptual:r=!0,...n}={}){let i=Ze(t);if(!i||t.length>yt)return{status:"unsupported"};let s=vr(t);if(e.hasExactHash(s))return{status:"exact_dup"};let o=Br(t,{includeFingerprint:!0,fullGifKeyframes:!1});return i!=="webp"&&(!o.width||!o.height)?{status:"unsupported"}:r&&o.fingerprint&&e.findDuplicate(o.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:f=>Br(f,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(o.fingerprint,s,o.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:o}})}function co(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function fo(e,{outPath:t}={}){let r=e.listAll();if(r.length===0)throw new Error("Library is empty; add at least one sticker first");if(r.length>Yt)throw new Error(`A pack can contain at most ${Yt} stickers`);let n={},i=[],s=0;r.forEach((c,u)=>{let l=e.readMediaBytes(c);if(s+=l.length,s>rt-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(rt/1024/1024)} MiB)`);let d=`media/${u}.${c.ext}`;n[d]=new Uint8Array(l.buffer,l.byteOffset,l.byteLength);let p=Je(c.aiPolicy);i.push({name:c.name,category:c.category,keywords:c.keywords,...c.lore?{lore:c.lore}:{},...p!=="normal"?{aiPolicy:p}:{},annotated:!!c.annotated,pendingTag:!!c.pendingTag,file:d})}),n["manifest.json"]=wr(JSON.stringify({format:Sc,exportedAt:new Date().toISOString(),count:i.length,stickers:i},null,2));let o=Buffer.from($i(n,{level:6})),a=wc.createHash("sha256").update(o).digest("hex").slice(0,12),f=t?Ke.resolve(t):Ke.join(e.exportsDir,`agy-stickers-${a}.zip`);return Le(f,o),{path:f,count:i.length,bytes:o.length}}function kc(e,{maxEntries:t=Yt+5,maxTotalBytes:r=rt*2,maxEntryBytes:n=yt}={}){let i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s={},o=0,a=0,f=0,c=new Hi(l=>{let d=String(l.name||"");if(d.endsWith("/"))return;if(oo(d),++o>t)throw new Error(`Too many entries in pack (limit ${Yt})`);let p=d==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof l.originalSize=="number"&&l.originalSize>=0){if(l.originalSize>p)throw new Error(`${d} exceeds per-image size limit`);if(a+=l.originalSize,a>r)throw new Error("Uncompressed pack size exceeds safety limit")}let h=[],g=0;l.ondata=(m,y,C)=>{if(m)throw m;if(y&&y.byteLength>0){if(g+=y.byteLength,f+=y.byteLength,g>p)throw new Error(`${d} exceeds per-image size limit`);if(f>r)throw new Error("Uncompressed pack size exceeds safety limit");h.push(y)}C&&(s[d]=h.length===1?h[0]:new Uint8Array(Buffer.concat(h)))},l.start()});c.register(zi),c.register(xn);let u=65536;for(let l=0;l<i.length;l+=u){let d=Math.min(i.length,l+u);c.push(i.subarray(l,d),d>=i.length)}return s}function uo(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>rt)throw new Error(`Pack archive is too large (limit ${Math.round(rt/1024/1024)} MiB)`);let n=kc(t),i=l=>String(l||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=n["manifest.json"]?(JSON.parse(Sr(n["manifest.json"]))?.stickers||[]).map(l=>({rel:oo(l.file),name:i(l.name),category:i(l.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(l.keywords),lore:ot(l.lore),aiPolicy:l.aiPolicy!==void 0&&Et(l.aiPolicy)?Je(l.aiPolicy):void 0,annotated:!!l.annotated,pendingTag:l.pendingTag!==void 0?!!l.pendingTag:!i(l.keywords)})):Object.keys(n).filter(l=>so.has(Ke.extname(l).toLowerCase())).map(l=>({rel:l,name:`untagged_${Ke.parse(l).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0})),o=ao(e,{includePerceptual:r}),a=[],f={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},c=[];for(let l of s)try{let d=n[l.rel];if(!d)throw new Error(`Missing image file ${l.rel}`);let p=Buffer.from(d.buffer,d.byteOffset,d.byteLength);if(p.length>yt)throw new Error(`${l.rel} exceeds per-image size limit`);let h=lo(o,p,{dedupePerceptual:r,name:l.name||Ke.parse(l.rel).name,category:l.category,keywords:l.keywords,...l.lore?{lore:l.lore}:{},...l.aiPolicy?{aiPolicy:l.aiPolicy}:{},annotated:l.annotated,pendingTag:l.pendingTag});co(h,f,a,!0)}catch(d){c.push(d.message)}let u=e.addStickersBatch(a);return f.skippedDuplicate+=u.duplicates.length,c.push(...u.errors),{added:u.added.length,skippedDuplicate:f.skippedDuplicate,skippedExact:f.skippedExact,skippedPerceptual:f.skippedPerceptual,pendingTag:f.pendingTag,total:s.length,errors:c}}function ho(e,t=!0,r=[]){for(let n of Jt.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Ke.join(e,n.name);if(n.isDirectory())t&&ho(i,!0,r);else if(n.isFile()){let s=Ke.extname(n.name).toLowerCase();(so.has(s)||s==="")&&r.push(i)}}return r}function po(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Ke.resolve(t);if(!Jt.existsSync(s)||!Jt.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let o=ho(s,r),a=ao(e,{includePerceptual:n}),f=0,c={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},u=[],l=[];for(let p of o){if(u.length>=i)break;f++;try{let h=Jt.statSync(p);if(h.size===0||h.size>yt){c.skippedUnsupported++;continue}let g=Jt.readFileSync(p),m=Ke.parse(p).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),y=lo(a,g,{dedupePerceptual:n,name:m?m.slice(0,20):`untagged_${u.length+1}`});co(y,c,u)}catch(h){l.push(`${Ke.basename(p)}: ${h.message}`)}}let d=e.addStickersBatch(u);return c.skippedDuplicate+=d.duplicates.length,l.push(...d.errors),{folder:s,folderHint:Ke.basename(s),scanned:f,added:d.added.length,skippedDuplicate:c.skippedDuplicate,skippedExact:c.skippedExact,skippedPerceptual:c.skippedPerceptual,skippedUnsupported:c.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:l.slice(0,20)}}var Ec="https://generativelanguage.googleapis.com/v1beta",_c="https://api.openai.com/v1",Ac=/^gemini-(?:1(?:\.\d+)?|2(?:\.[05])?)(?:-|$)/i,go=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,Cc=/unknown name\s*["']?thinking/i,Zt=new Map,Qt=new Set;function mo(e,t){Zt.size>=256&&!Zt.has(e)&&Zt.clear(),Zt.set(e,!!t)}function Tc(e,t){let r=`${e}|${String(t||"").toUpperCase()}`;Qt.size>=512&&!Qt.has(r)&&Qt.clear(),Qt.add(r)}function Mc(e,t){let r=Zt.get(t);if(r!==void 0)return r;let n=String(e||"").trim().replace(/^models\//i,"");return Ac.test(n)?!1:/^gemini-/i.test(n)||/thinking/i.test(n)}function Ic(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&qr(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function bo(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function dt(e,t){let r=String(e||"");for(let n of bo(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function Lc(e,t){let r=String(e||"").trim().replace(/\/+$/,"");try{let i=new URL(r);r=`${i.origin.toLowerCase()}${i.pathname.replace(/\/+$/,"")}`}catch{r=r.toLowerCase()}let n=String(t||"").trim().replace(/^models\//i,"").toLowerCase();return`${r}|${n}`}function yo(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function Pc(e,t){let r=String(e||"");return r?bo(t,4).some(n=>r.includes(n)):!1}function Nr(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function xo(e,t,r){let n=new Set([yo(t)]);if(r.trim()){let i=yo(r);i&&n.add(i)}return n.has(e)}function vo(e){return String(e??"").trim().toLowerCase()==="precision"?"precision":"fast"}function wo({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:o,mode:a,tagMode:f,batchSize:c,allowEmptyModel:u=!1}={}){let l=String(t||(r?"env":"auto")).trim().toLowerCase(),d=vo(a??f),p=d==="precision"?8:16;if(!["auto","manual","env","none"].includes(l))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let h=null;if((l==="env"||l==="auto"&&r)&&(h=mi(r),!h))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let g=String(e||h?.provider||"openai").trim().toLowerCase();if(g!=="gemini"&&g!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let m=g==="gemini",y=h?.defaultBaseUrl||(m?Ec:_c),C=h?process.env[h.baseUrlEnv]||"":(m?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",x=h?process.env[h.modelEnv]||"":(m?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",L=Ic(i||C||y),b=new URL(L),P=b.origin.toLowerCase(),w=qr(b.hostname),A="";if(l==="none"){if(!w)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${b.host}.`)}else if(l==="manual"){if(A=String(n||"").trim(),!A&&!w)throw new Error(`Please paste a session API key for ${b.host}, or choose a detected environment variable.`)}else if(l==="env"||h){if(w)throw new Error(`Refusing to send environment variable ${h.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!xo(P,h.defaultBaseUrl,C))throw new Error(`Refusing to send ${h.envName} to unrecognized host "${b.host}". Match the endpoint to ${new URL(h.defaultBaseUrl).host}, set ${h.baseUrlEnv}, or paste a manual session key.`);if(A=String(process.env[h.envName]||"").trim(),!A)throw new Error(`Environment variable ${h.envName} is empty or not set.`)}else{let U=(m?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",N=!w&&xo(P,y,C);if(A=String(n||"").trim()||(N?String(U).trim():""),!A&&!w)throw new Error(`Missing API key for ${b.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${m?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let I=String(s||(l==="env"||!i&&l==="auto"?x:"")||"").trim();if(!I&&!u)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");let O=c!=null&&c!==""&&typeof c!="boolean"?Number(c):NaN,W=Number.isFinite(O)&&O>=1?Math.max(1,Math.min(16,Math.floor(O))):p;return{provider:g,keySource:l,envKeyName:h?.envName||"",apiKey:A,baseUrl:L,model:I,lang:ze(o),tagMode:d,batchSize:W}}function Oc(e,t){let r=String(e??"");return r.length<=t?r:Array.from(r).slice(0,t).join("")}function So(e){return Oc(String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),240)}function Dc(e,{lang:t="en",mode:r="sheet",contextHint:n="",tagMode:i="fast"}={}){let s=t==="zh",o=vo(i)==="precision",a=gi(t).join(s?"\u3001":", "),f=So(n),c=e.map((l,d)=>{let p=r==="sheet"?`#${l.cellNumber}`:`Image ${d+1}`,h=!!(l.decoded?.animated??l.animated),g=l.decoded?.frameCount||0,m=h?s?` [GIF${g?`\xB7${g}f`:""}\xB7F1\u2192F3\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${g?` ${g}f`:""}; F1->F3 one subject]`:"";return`${p} -> id="${l.id}"${m}`}).join(`
`);if(s){let l=[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2\u300D\u683C\u5185\u91D1\u8272\u8FB9\u6846\u5927\u56FE(\u4E0A\u65B9\u6216\u5DE6\u4FA7)\u662F\u76F8\u90BB\u8FDE\u5E27\u7684\u9AD8\u6E05\u4E3B\u5E27\u653E\u5927\uFF0C\u6574\u683C\u540C\u5C5E\u540C\u4E00\u52A8\u56FE\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u517C\u770B\u5927\u4E3B\u5E27\u4E94\u5B98\u7EC6\u8282\u4E0E F1\u2192F3 \u52A8\u4F5C\u548C\u5B57\u5E55\u6F14\u53D8\u3002","2. \u8BA4\u4EBA/\u8BA4\u89D2\u8272\u4F18\u5148\uFF1A\u51FA\u73B0\u53EF\u8FA8\u8BC6\u7684\u771F\u5B9E\u4EBA\u7269(\u660E\u661F/\u6B4C\u624B/\u7231\u8C46/\u4E3B\u64AD/\u9009\u624B)\u3001\u52A8\u6F2B\u6216\u6E38\u620F\u89D2\u8272\u3001\u865A\u62DF\u4E3B\u64AD\u3001\u5F71\u89C6\u5267\u540D\u573A\u9762\u6216\u70ED\u6897\u539F\u578B\u65F6\uFF0C\u52A1\u5FC5\u5C06\u51C6\u786E\u59D3\u540D/\u89D2\u8272\u540D/\u4F5C\u54C1\u540D\u5199\u5165 name \u6216 keywords\uFF08\u6709\u5B57\u5E55\u6216\u5DF2\u8BA4\u51FA\u5267\u540D\u4E5F\u7EDD\u4E0D\u53EA\u6284\u5B57\uFF0C\u5FC5\u8865\u5177\u4F53\u4EBA\u7269/\u89D2\u8272\u540D\u4E0E\u51FA\u5904\uFF09\uFF1B\u771F\u4EBA\u649E\u8138\u65E0\u961F\u670D/\u5267\u96C6\u94C1\u8BC1\u65F6\u5B81\u5199\u6218\u961F/\u4F5C\u54C1\u540D+\u5916\u8C8C\uFF0C\u4E25\u7981\u5F20\u51A0\u674E\u6234\u9519\u8BA4\u4ED6\u4EBA\u6216\u865A\u62DF\u4E3B\u64AD\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${a}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4EBA\u7269/\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD\uFF08\u7981\u5199\u201C\u52A8\u56FE/GIF/\u9759\u6001\u56FE/\u8868\u60C5\u5305\u201D\u7B49\u683C\u5F0F\u5E9F\u8BCD\uFF09\uFF1B\u82E5\u5C5E\u77E5\u540D\u70ED\u6897\uFF0C\u52A1\u5FC5\u8865\u51652~4\u4E2A\u804A\u5929\u5E38\u7528\u63A5\u6897\u53E3\u5934\u7985/\u5BF9\u6697\u53F7\u77ED\u8BCD/\u539F\u53F0\u8BCD\u3002","5. lore(\u9009\u586B\uFF0C\u226418\u5B57\uFF1B\u666E\u901A\u56FE\u6216\u62FF\u4E0D\u51C6\u5FC5\u7559\u7A7A\u4E25\u7981\u778E\u7F16): \u4EC5\u9AD8\u7F6E\u4FE1\u8BA4\u51FA\u77E5\u540D\u6897/\u7279\u5B9A\u8BED\u5883\u65F6\u586B\u5199\u7B80\u6D01\u63D0\u793A(\u5982\u201C\u81EA\u5632\u8BA4\u9519\u7528\u201D\u201C\u719F\u4EBA\u8C03\u4F83\xB7\u770B\u573A\u5408\u201D)\u3002",'6. risk(\u9009\u586B\uFF0C\u9ED8\u8BA4"safe"\uFF0C\u4ECE\u5BBD\u4E0D\u6EE5\u62E6): \u81EA\u5632\u9ED1\u8272\u5E7D\u9ED8/\u5938\u5F20\u5410\u69FD/\u4E2D\u4E8C\u62BD\u8C61/\u666E\u901A\u6076\u641E\u4E00\u5F8B\u7701\u7565\uFF1B\u4EC5\u73B0\u5B9E\u4EC7\u6068/\u79CD\u65CF\u5730\u57DF\u6B67\u89C6/\u9488\u5BF9\u5177\u4F53\u771F\u4EBA\u7684\u6076\u6027\u4EBA\u8EAB\u653B\u51FB\u586B"high"\uFF1B\u4EC5\u6D89\u6027\u53D6\u5411\u654F\u611F/\u6307\u540D\u7C89\u9ED1\u5F15\u6218/\u771F\u707E\u7978\u5730\u72F1\u6897\u586B"edgy"\u3002'];return o&&l.push("[\u7CBE\u51C6\u6A21\u5F0F] \u672C\u6279\u5DF2\u5207\u6362\u9AD8\u6E05\u5927\u683C\u5E03\u5C40\uFF1A\u8BF7\u7EC6\u770B\u6BCF\u683C\u4E94\u5B98\u7279\u5F81\u3001\u670D\u9970/\u961F\u670D\u3001\u80CC\u666F\u9053\u5177\u3001\u89D2\u843D\u6C34\u5370\u4E0E\u5FAE\u5C0F\u5B57\u5E55\uFF0C\u5C3D\u91CF\u7ED9\u51FA\u7CBE\u786E\u7684\u4EBA\u7269/\u89D2\u8272/\u4F5C\u54C1\u540D\u4E0E\u9AD8\u9891\u63A5\u6897\u8BCD\uFF1B\u62FF\u4E0D\u51C6\u65F6\u4F9D\u7136\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\uFF0C\u7EDD\u4E0D\u76F2\u731C\u9519\u8BA4\u3002"),f&&l.push(`[\u4E00\u6B21\u6027\u5708\u5B50\u53C2\u8003] ${f}\u3002\u8BF7\u79EF\u6781\u5728\u8BE5\u5708\u5B50\u8303\u56F4\u5185\u8FA8\u8BA4\u7279\u5F81\u543B\u5408\u7684\u4EBA\u7269\u3001\u89D2\u8272\u4E0E\u5708\u5185\u6897\u5E76\u5199\u5165\u51C6\u786E\u540D\u5B57\uFF1B\u540C\u65F6\u5B88\u4F4F\u53CD\u951A\u70B9\u7EA2\u7EBF\uFF1A\u4EC5\u5BF9\u660E\u663E\u65E0\u5173\u6216\u4EC5\u5916\u89C2\u7565\u4F3C\u7684\u6DF7\u5165\u56FE/\u8DEF\u4EBA\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\u5E76\u7559\u7A7Alore\uFF0C\u4E25\u7981\u786C\u5957\u9519\u8BA4\u3002`),l.push(c,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4(\u666E\u901A\u5B89\u5168\u56FE\u53EF\u7701\u7565lore\u4E0Erisk)\uFF1A[{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),l.join(`
`)}let u=[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2" cells show a gold-bordered enlarged Hero keyframe (top or left) beside the chronological F1->F3 strip\u2014all ONE animated subject (never count multiples); use the Hero frame for crisp faces/text and the strip for motion & caption punchlines.',"2. Identity-first: whenever a cell depicts a recognizable real person (celebrity/idol/streamer/athlete/pro), anime/game character, VTuber, film/TV scene, or known meme, put their accurate name/character/source in name or keywords (never merely copy on-screen captions or stop at only the show name\u2014include the character/actor/figure too); when live-action faces look similar without matching jersey/show proof, prefer team/show + objective appearance rather than misattributing a teammate or VTuber.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${a}.`,'4. keywords: 6-10 space-separated words (person/subject + emotion/text + chat slang; never waste slots on format filler like "gif/animated"; for known memes, include 2-4 real reply catchphrases or iconic quote words people type in chat).','5. lore (optional, <=35 chars; OMIT for ordinary memes or when unsure\u2014never hallucinate): only for high-confidence memes/subtext, write a concise context cue (e.g., "self-roast apology", "banter only").','6. risk (optional, default "safe" \u2014 pragmatic, never over-block): keep self-deprecating dark humor, exaggerated roasting/venting, absurd banter, and ordinary parody as default ("safe"); use "high" strictly for hate speech/racism/extremism/slurs/malicious personal attacks, and "edgy" ONLY for sensitive orientation/identity jabs, targeted fandom flamebait, or real-tragedy gallows humor.'];return o&&u.push("[Precision mode] Higher-resolution cells provided: inspect faces, jerseys/costumes, props, watermarks, and tiny captions carefully for accurate person/character/source names and real chat slang; stay objective whenever uncertain rather than misattributing."),f&&u.push(`[One-time circle hint] ${f}. Actively identify matching figures, characters, and subculture memes within this circle and put accurate names in name/keywords; uphold ANTI-ANCHORING RULE: NEVER force-fit lookalikes (similar glasses/build), other figures, or ordinary memes\u2014tag them objectively and omit lore.`),u.push(c,'Return ONLY JSON array (omit lore & risk for ordinary safe memes): [{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),u.join(`
`)}function ko(e){let t=String(e||"").trim(),r=s=>{let o=s.trim(),a=o.indexOf("["),f=o.lastIndexOf("]");if(a===-1||f===-1||f<=a)return{found:!1,parsed:null};try{let l=JSON.parse(o.slice(a,f+1));if(Array.isArray(l))return{found:!0,parsed:l}}catch{}let c=/\[\s*\{/g,u;for(;(u=c.exec(o))!==null;){let l=0,d=!1,p=!1;for(let h=u.index;h<o.length;h++){let g=o[h];if(d){p?p=!1:g==="\\"?p=!0:g==='"'&&(d=!1);continue}if(g==='"')d=!0;else if(g==="[")l++;else if(g==="]"&&(l--,l===0)){try{let m=JSON.parse(o.slice(u.index,h+1));if(Array.isArray(m))return{found:!0,parsed:m}}catch{}break}}}return{found:!0,parsed:null}},n=!1;for(let s of t.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)){let o=r(s[1]);if(o.parsed)return o.parsed;o.found&&(n=!0)}let i=r(t);if(i.parsed)return i.parsed;throw i.found||n?new Error("Model response contained malformed JSON"):new Error("Model response did not contain a valid JSON array")}function Fr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function Eo(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function Bc(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${dt(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${dt(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function er({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:o=fetch,signal:a}){let f;try{f=await o(e,{method:t,headers:r,redirect:"error",signal:a,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(c){throw a?.aborted||c?.name==="AbortError"?Nr():new Error(`${i} request failed: ${dt(c?.message||c,s)}`)}if(!f.ok){let c=typeof f.text=="function"?await f.text():"",u=new Error(`${i} HTTP ${f.status}: ${dt(c,s)}`);throw u.status=f.status,u.rawBody=c,u}return Bc(f,i,s)}async function Nc({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,thinkingLevel:s="LOW",fetchImpl:o=fetch,signal:a}){let f=String(t||"").trim().replace(/^models\//i,"");if(!f)throw new Error("Model ID is required.");let c=String(i||"").trim().replace(/\/+$/,""),u=`${c}/models/${encodeURIComponent(f)}:generateContent`,l=[{text:r},...n.map(k=>({inline_data:{mime_type:k.mimeType,data:k.base64}}))],d={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},p=Lc(c,f),h=Mc(f,p),g=String(s||"LOW").toUpperCase(),m=g==="MEDIUM"&&Qt.has(`${p}|MEDIUM`)?"LOW":g,y={temperature:.2,responseMimeType:"application/json",...h?{thinkingConfig:{thinkingLevel:m}}:{}},C,x=1;try{C=await er({url:u,headers:d,body:{contents:[{parts:l}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(k){let O=k?.rawBody||k?.message||"";if(h&&k?.status===400&&go.test(O)&&!a?.aborted)if(m==="MEDIUM"&&!Cc.test(O)){Tc(p,"MEDIUM"),y.thinkingConfig={thinkingLevel:"LOW"},x=2;try{C=await er({url:u,headers:d,body:{contents:[{parts:l}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(W){let U=W?.rawBody||W?.message||"";if(W?.status===400&&go.test(U)&&!a?.aborted)delete y.thinkingConfig,x=3,C=await er({url:u,headers:d,body:{contents:[{parts:l}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),mo(p,!1);else throw W}}else delete y.thinkingConfig,x=2,C=await er({url:u,headers:d,body:{contents:[{parts:l}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),mo(p,!1);else throw k}let b=(C?.candidates?.[0]?.content?.parts||[]).filter(k=>!k?.thought).map(k=>k?.text||"").join(""),P=C?.usageMetadata||{},w=Number(P.promptTokenCount||0),A=Number(P.candidatesTokenCount||0)+Number(P.thoughtsTokenCount||0),I;try{I=ko(b)}catch(k){throw new Error(`Gemini API output parse failed: ${dt(k?.message||k,e)}`)}return{items:I,usage:{inputTokens:w,outputTokens:A,totalTokens:Number(P.totalTokenCount||w+A),apiCalls:x}}}async function Fc({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=`${i}/chat/completions`,f={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},c=[{type:"text",text:r},...n.map(y=>({type:"image_url",image_url:{url:`data:${y.mimeType};base64,${y.base64}`}}))],u=await er({url:a,headers:f,body:{model:t,temperature:.2,messages:[{role:"user",content:c}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:o}),l=u?.choices?.[0]?.message?.content,d=Array.isArray(l)?l.map(y=>typeof y=="string"?y:y?.text||"").join(""):String(l||""),p=u?.usage||{},h=Number(p.prompt_tokens||0),g=Number(p.completion_tokens||0),m;try{m=ko(d)}catch(y){throw new Error(`OpenAI-compatible API output parse failed: ${dt(y?.message||y,e)}`)}return{items:m,usage:{inputTokens:h,outputTokens:g,totalTokens:Number(p.total_tokens||h+g),apiCalls:1}}}function Rc(e,t,r){let n=[],i=[],s=new Set;for(let o of Array.isArray(e)?e:[]){if(!o||typeof o!="object")continue;let a=String(o.id||"").trim();if(!a||!t.has(a)||s.has(a))continue;if([a,o.name,o.category,o.keywords,o.lore,o.risk,o.aiPolicy,o.ai_policy].some(d=>Pc(d,r))){i.push(`Sticker ${a}: rejected model output containing credential material`);continue}let f=String(o.name||"").trim(),c=String(o.keywords||"").trim();if(!f||!c){i.push(`Sticker ${a}: model omitted required name or keywords`);continue}let u=ot(o.lore,{stripPlaceholders:!0}),l=nn(o.risk);s.add(a),n.push({id:a,name:f,category:String(o.category||"").trim(),keywords:c,...u?{lore:u}:{},...l!=="safe"?{risk:l}:{}})}return{accepted:n,rejectedErrors:i}}async function Uc(e,t={}){let r=wo(t),n=So(t.contextHint),i=t.fetchImpl||fetch,s=t.signal,o=e.listAll().filter(P=>P.pendingTag);if(o.length===0)return{done:!0,mode:r.tagMode,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Fr()};let a=o.slice(0,r.batchSize),f={},c=a.map(P=>(f[P.id]=P.updatedAt||"",{id:P.id,name:P.name,ext:P.ext,animated:!!P.animated,buffer:e.readMediaBytes(P)})),u=r.tagMode==="precision"?480:400,{pngBuffer:l,sheetItems:d,directItems:p}=io(c,{cellSize:u,cols:4}),h=Fr(),g=[],m={manual_only:[],dampen:[]},y=0,C=r.provider==="gemini"?Nc:Fc,x=r.tagMode==="precision"?"MEDIUM":"LOW",L=async(P,w,A)=>{let I=Dc(P,{lang:r.lang,mode:A,contextHint:n,tagMode:r.tagMode}),k=await C({apiKey:r.apiKey,model:r.model,prompt:I,images:w,baseUrl:r.baseUrl,thinkingLevel:x,fetchImpl:i,signal:s});if(Eo(h,k.usage),s?.aborted){if(A==="direct")return g.push("Tagging cancelled before writing WebP batch"),!1;throw Nr()}let{accepted:O,rejectedErrors:W}=Rc(k.items,new Set(P.map(U=>U.id)),r.apiKey);if(g.push(...W),O.length>0){let U=e.applyBatchTags(O,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:f});y+=U.updated,g.push(...U.errors),U.safetyProtected?.manual_only?.length&&m.manual_only.push(...U.safetyProtected.manual_only),U.safetyProtected?.dampen?.length&&m.dampen.push(...U.safetyProtected.dampen)}return!0};if(l&&d.length>0){if(s?.aborted)throw Nr();await L(d,[{mimeType:"image/png",base64:l.toString("base64")}],"sheet")}for(let P=0;P<p.length;P+=8){if(s?.aborted){if(y>0){g.push("Tagging cancelled before remaining WebP items completed");break}throw Nr()}let w=p.slice(P,P+8),A=w.map(I=>({mimeType:rn(I.ext||"webp"),base64:I.buffer.toString("base64")}));try{if(!await L(w,A,"direct"))break}catch(I){if(y>0||h.apiCalls>0){g.push(dt(I?.message||I,r.apiKey));break}throw I}}let b=e.stats().pendingTag;return{done:b===0,mode:r.tagMode,pendingBefore:o.length,processed:a.length,updated:y,remainingPending:b,errors:g,safetyProtected:m,usage:h}}async function _o(e,t={}){let r=wo(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(l=>l.pendingTag).length;if(i===0)return{mode:r.tagMode,totalPending:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Fr()};let s=Math.ceil(i/r.batchSize),o=0,a=0,f=[],c={manual_only:[],dampen:[]},u=Fr();for(let l=0;l<s+2;l++){let d=e.listAll().filter(h=>h.pendingTag).length;if(d===0)break;o++;let p=Math.min(r.batchSize,d);n({batch:o,totalBatches:s,count:p});try{let h=await Uc(e,t);if(a+=h.updated,Eo(u,h.usage),f.push(...h.errors),h.safetyProtected?.manual_only?.length&&c.manual_only.push(...h.safetyProtected.manual_only),h.safetyProtected?.dampen?.length&&c.dampen.push(...h.safetyProtected.dampen),h.updated===0){h.errors.length===0&&f.push(`Batch ${o}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<p)break}catch(h){f.push(`Batch ${o}: ${dt(h?.message||h,r.apiKey)}`);break}}return{mode:r.tagMode,totalPending:i,updated:a,remainingPending:e.stats().pendingTag,errors:f,safetyProtected:c,usage:u}}import Hc from"node:crypto";import Ue from"node:fs";import Yc from"node:os";import st from"node:path";import{execFileSync as No,spawn as qc}from"node:child_process";import jc from"node:crypto";function Co(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let o=JSON.parse(e.subarray(16,16+i).toString("utf8")),a=e.subarray(s);return{tree:o,payload:a}}function To(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function wt(e,t){let{tree:r,payload:n}=Co(e),i=To(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),o=s+Number(i.size);if(s<0||o>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,o))}function*Mo(e){for(let t of Object.values(e||{}))t&&t.files?yield*Mo(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function Ao(e){return jc.createHash("sha256").update(e).digest("hex")}function Gc(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(Ao(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=Ao(t),r.blocks=n}function Io(e,t){let{tree:r,payload:n}=Co(e),i=new Map;for(let[p,h]of Object.entries(t||{})){let g=To(r,p);if(!g)throw new Error(`Target entry not found in ASAR: ${p}`);let m=Number(g.offset),y=m+Number(g.size);n.subarray(m,y).equals(h)||i.set(g,{start:m,end:y,data:Buffer.from(h)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([p,h])=>({entry:p,...h})).sort((p,h)=>p.start-h.start),o=[],a=0;for(let p of s){if(p.start<a||p.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");o.push(n.subarray(a,p.start)),o.push(p.data),a=p.end}o.push(n.subarray(a));let f=Buffer.concat(o);for(let p of Mo(r.files)){let h=Number(p.offset),g=h+Number(p.size),m=0;for(let y of s)if(h>=y.end)m+=y.data.length-(y.end-y.start);else if(h<y.end&&g>y.start&&p!==y.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(p.offset=String(h+m),i.has(p)){let y=i.get(p).data;p.size=y.length,Gc(p,y)}}let c=Buffer.from(JSON.stringify(r),"utf8"),u=c.length+3&-4,l=Buffer.alloc(16);l.writeUInt32LE(4,0),l.writeUInt32LE(u+8,4),l.writeUInt32LE(u+4,8),l.writeUInt32LE(c.length,12);let d=Buffer.alloc(u-c.length);return Buffer.concat([l,c,d,f])}import Ot from"node:fs";import zn from"node:os";import Be from"node:path";import{execFileSync as $c}from"node:child_process";var tr=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,rr=`
/* AGY_STICKERS_MAIN_END_V1 */
`,nr=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,ir=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function Rr(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Be.resolve(t);Ot.existsSync(n)&&Ot.statSync(n).isDirectory()?r.push(Be.join(n,"resources","app.asar"),Be.join(n,"Contents","Resources","app.asar"),Be.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Be.join(zn.homedir(),"AppData","Local");r.push(Be.join(n,"Programs","Antigravity","resources","app.asar"),Be.join(n,"Programs","antigravity","resources","app.asar"),Be.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Be.join(zn.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=$c("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Be.dirname(Ot.realpathSync(n));r.push(Be.join(i,"resources","app.asar"),Be.join(Be.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Be.join(zn.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Be.basename(n).toLowerCase()==="app.asar"&&Ot.existsSync(n)&&Ot.statSync(n).isFile())return Ot.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function Ur(e){let t=wt(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=wt(e,n),s=Be.posix.join(Be.posix.dirname(n),"preload.js"),o;try{o=wt(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let a=i.toString("utf8"),f=o.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(a))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!f.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let c=a.includes(tr.trim())&&a.includes(rr.trim()),u=f.includes(nr.trim())&&f.includes(ir.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:c&&u,partial:c!==u}}function Lo({dataDir:e}){let r=`;(() => {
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

    function isLockStale() {
      const st = fs.statSync(lockPath);
      const ageMs = Date.now() - st.mtimeMs;
      let raw = '';
      try { raw = fs.readFileSync(lockPath, 'utf8'); } catch {}
      const nl = raw.indexOf('\\n');
      const firstLine = nl >= 0 ? raw.slice(0, nl).replace(/\\r$/, '') : '';
      const ownerPid = /^\\d+$/.test(firstLine) ? parseInt(firstLine, 10) : 0;
      const hasValidPid = ownerPid > 0;
      const ownerAlive = hasValidPid && isPidAlive(ownerPid);
      if (hasValidPid && !ownerAlive && (ageMs > 250 || (raw.split('\\n').length >= 3 && ageMs < -1000))) return true;
      if (!hasValidPid && (ageMs > 15000 || ageMs < -15000)) return true;
      return !ownerAlive && ageMs > 120000;
    }

    function tryCleanupStaleLock() {
      const gcPath = lockPath + '.gc';
      const gcToken = process.pid + '-' + Date.now() + '-' + Math.random().toString(16).slice(2, 8);
      let gcFd = null;
      try {
        gcFd = fs.openSync(gcPath, 'wx');
        try {
          fs.writeFileSync(gcFd, gcToken + '\\n');
        } catch {
          try { fs.closeSync(gcFd); } catch {}
          try { fs.unlinkSync(gcPath); } catch {}
          return false;
        }
        try {
          if (isLockStale()) {
            fs.unlinkSync(lockPath);
            return true;
          }
        } catch {}
        return false;
      } catch (err) {
        if (err && err.code === 'EEXIST') {
          try {
            const gcAge = Date.now() - fs.statSync(gcPath).mtimeMs;
            if (gcAge > 5000 || gcAge < -5000) fs.unlinkSync(gcPath);
          } catch {}
        }
        return false;
      } finally {
        if (gcFd !== null) {
          try { fs.closeSync(gcFd); } catch {}
          try {
            if (fs.readFileSync(gcPath, 'utf8').includes(gcToken)) fs.unlinkSync(gcPath);
          } catch {}
        }
      }
    }

    function withLibraryLockSync(fn) {
      fs.mkdirSync(dataDir, { recursive: true });
      const token = process.pid + '-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10);
      const deadline = Date.now() + 4000;
      let fd = null;
      while (fd === null) {
        let openedFd = null;
        try {
          openedFd = fs.openSync(lockPath, 'wx');
          try {
            fs.writeFileSync(openedFd, process.pid + '\\n' + Date.now() + '\\n' + token + '\\n');
          } catch (writeErr) {
            try { fs.closeSync(openedFd); } catch {}
            try { fs.unlinkSync(lockPath); } catch {}
            throw writeErr;
          }
          fd = openedFd;
        } catch (err) {
          if (err && err.code === 'EEXIST') {
            try {
              if (isLockStale() && tryCleanupStaleLock()) continue;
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
        const rawPrefs = doc && typeof doc.prefs === 'object' && doc.prefs ? doc.prefs : {};
        const prefs = {
          ...rawPrefs,
          customAliases:
            rawPrefs.customAliases && typeof rawPrefs.customAliases === 'object' && !Array.isArray(rawPrefs.customAliases)
              ? rawPrefs.customAliases
              : {},
        };
        libCache = { mtimeMs: st.mtimeMs, size: st.size, list, prefs };
        return libCache;
      } catch {
        return { mtimeMs: -1, size: -1, list: [], prefs: {} };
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
})();`;return`${tr}${r}${rr}`}var Po=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|don'?t cry|don'?t be sad|it'?s okay|it'?s ok|cheer up)/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|(?<!不|没)可以(?!\s*[吗呢吧么删改用跑试写调换设加去])(?![^，。！!？?\n]{0,8}[吗呢?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|\bok\b|\bokay\b|\bnice\b|\bgood\b(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b|(?<!-)\bfixed\b|(?<!-)\bworks\b)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b|(?<!-)\bfire\b|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b|\bcinema\b)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function Oo(e,t,r,n=5,i=null){if(!Array.isArray(t)||t.length===0)return null;let s=String(e||"").replace(/\u200B/g,""),o=s.trim();if(!o)return null;if(s.includes("`")){let E=s.length,S=0,F=0,M=0;for(;S<E;){let _=S===0||s.charCodeAt(S-1)===10;if(!M&&_){let B=S;for(;B<E&&B-S<3&&s.charCodeAt(B)===32;)B++;if(B<E&&s.charCodeAt(B)===96){let H=0;for(;B+H<E&&s.charCodeAt(B+H)===96;)H++;if(H>=3){let K=s.indexOf(`
`,B+H),ne=K===-1?E:K;if(!F){F=H,S=K===-1?E:K+1;continue}let le=B+H;for(;le<ne&&(s.charCodeAt(le)===32||s.charCodeAt(le)===9||s.charCodeAt(le)===13);)le++;if(H>=F&&le===ne){F=0,S=K===-1?E:K+1;continue}}}}if(F){let B=s.indexOf(`
`,S);S=B===-1?E:B+1;continue}if(s.charCodeAt(S)===96){let B=0;for(;S+B<E&&s.charCodeAt(S+B)===96;)B++;M?B===M&&(M=0):M=B,S+=B;continue}S++}if(F||M)return null}let a=s.match(/:([^:\s\r\n`]{1,18})$/);if(a){let E=s.length-a[0].length,S=E>0?s[E-1]:"",F=s.lastIndexOf(`
`,E-1)+1,M=s.slice(F,E),_=E===0||/\s/.test(S)||S.charCodeAt(0)>127,B=/^[A-Za-z0-9_\u0080-\uFFFF]/.test(a[1]),H=E>0&&!/\s/.test(S)&&/:[^:\s\r\n][^:\r\n]{0,31}$/.test(M.replace(/:[^:\r\n]{1,32}:/g,""));if(_&&B&&!H){let K=a[1].toLowerCase(),ne=[];for(let le=0;le<t.length;le++){let T=t[le],Q=T._nameL??(T.name||"").toLowerCase(),oe=T._kwL??(T.keywords||"").toLowerCase(),ie=T._loreL??(T.lore||"").toLowerCase(),ae=T._catL??(T.category||"").toLowerCase(),se=0;Q===K?se+=160:Q.startsWith(K)?se+=95:Q.includes(K)&&(se+=65),oe.includes(K)&&(se+=32),ie&&ie.includes(K)&&(se+=26),ae.includes(K)&&(se+=20),se>0&&(se+=T._boost??(T.annotated?16:0)+(T.pinned?14:0)+Math.min(8,T.useCount||0),ne.push({score:se,sticker:T}))}return ne.sort((le,T)=>T.score-le.score),ne.length===0?null:{mode:"colon",trigger:a[0],replaceLen:a[0].length,items:ne.slice(0,n).map(le=>le.sticker)}}}if(o.length<2||o.length>48||/[\r\n]/.test(o)||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(o)||/:[^:\r\n]{1,32}:\s*$/.test(o))return null;let f=E=>E>=48&&E<=57||E>=97&&E<=122||E===95,c=E=>{for(let S=0;S<E.length;S++)if(E.charCodeAt(S)>127)return!1;return E.length>0},u=(E,S,F=!1)=>{let M=S.length;if(!E||!M||M>E.length)return-1;let _=f(S.charCodeAt(0)),B=S.charCodeAt(M-1),H=!1;if(f(B))if(F)H=!0;else if(!S.includes(" ")&&!S.includes("-"))H=M<=3;else{let ne=0;for(let le=M-1;le>=0&&f(S.charCodeAt(le));le--)ne++;H=ne<=3}let K=0;for(;K<=E.length-M;){let ne=E.indexOf(S,K);if(ne<0)return-1;let le=!_||ne===0||!f(E.charCodeAt(ne-1)),T=!H||ne+M>=E.length||!f(E.charCodeAt(ne+M));if(le&&T)return ne;K=ne+1}return-1},l=(E,S)=>!E||!S?!1:c(S)?u(E,S)>=0?!0:S.includes(" ")?u(E,S.replace(/ /g,"-"))>=0:S.includes("-")?u(E,S.replace(/-/g," "))>=0:!1:E.includes(S),d=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|还没|没太|不|没|别|勿|非)(?:觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/,p=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|even|at\s+all))?\s+$/i,h=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,g=(E,S)=>{if(S<=0)return!1;let F=E.slice(Math.max(0,S-24),S);return F?p.test(F)||d.test(F):!1},m=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),y=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),C=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),x=o.replace(/:[^:\r\n]{1,32}:/g," ").trim();if(!x)return null;let L=x.split(/[\r\n，,。.!！;；、]+/).map(E=>E.trim()).filter(Boolean),b=L[L.length-1]||x,P=b.replace(/^[\s"'“”‘’()（）\[\]【】~～]+|[?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),w=P.toLowerCase();if(!w||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(w)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(w)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(w)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(w))return null;let A=w.split(/\s+/).filter(Boolean),I=A[A.length-1]||w,k=I;for(;k.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(k);)k=k.slice(0,-1);let O=new Set,W=[],U=Array.isArray(r)?r:[],N=!1;for(let E=0;E<U.length;E++){let S=U[E];if(!S||!S.exclusive||!S.match)continue;if(S.match.exec(b)){N=!0;for(let M=0;M<S.expand.length;M++){let _=String(S.expand[M]||"").toLowerCase();(_.length>=2||_.length===1&&_.charCodeAt(0)>127)&&O.add(_)}break}}if(!N)for(let E=0;E<U.length;E++){let S=U[E];if(!S||S.exclusive||!S.match)continue;let F=S.match.exec(b);if(F&&!(!S.allowNegated&&g(b,F.index))){for(let M=0;M<S.expand.length;M++){let _=String(S.expand[M]||"").toLowerCase();(_.length>=2||_.length===1&&_.charCodeAt(0)>127)&&O.add(_)}if(Array.isArray(S.branches)&&S.branches.length>1)for(let M=0;M<S.branches.length;M++){let _=S.branches[M];if(Array.isArray(_)&&_.length>0){let B=[];for(let H=0;H<_.length;H++){let K=String(_[H]||"").toLowerCase();(K.length>=2||K.length===1&&K.charCodeAt(0)>127)&&B.push(K)}B.length>0&&W.push(B)}}}}if(!N&&i&&typeof i=="object"&&!Array.isArray(i)){let E=Object.entries(i),S=Math.min(E.length,64);for(let F=0;F<S;F++){let M=String(E[F][0]||"").trim(),_=E[F][1];if(!M||!Array.isArray(_)||_.length===0)continue;let B=M.split("|").map(ne=>ne.trim().toLowerCase()).filter(Boolean),H=!1;for(let ne=0;ne<B.length;ne++){let le=B[ne];if(!le)continue;let T=-1;if(c(le)?T=u(w,le,!0):T=w.indexOf(le),T>=0&&!g(w,T)){H=!0;break}}if(!H)continue;if(_.some(ne=>Array.isArray(ne))){let ne=Math.min(_.length,8);for(let le=0;le<ne;le++){let T=_[le];if(!Array.isArray(T))continue;let Q=[],oe=Math.min(T.length,12);for(let ie=0;ie<oe;ie++){let ae=String(T[ie]||"").trim().toLowerCase();(ae.length>=2||ae.length===1&&ae.charCodeAt(0)>127)&&(Q.push(ae),O.add(ae))}Q.length>0&&W.push(Q)}}else{let ne=Math.min(_.length,24);for(let le=0;le<ne;le++){let T=String(_[le]||"").trim().toLowerCase();(T.length>=2||T.length===1&&T.charCodeAt(0)>127)&&O.add(T)}}}}if(!N&&O.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint)\s+(?:(?:really|very|so|too|that|even|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(w)||/^(?:不是|并非)?(?:不怎么|不要|不太|不|没|别|勿|非)(?:觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(k)))return null;let j=new Set,z=E=>{let S=String(E||"").trim();S.length<2||S.length>24||!S.includes(" ")&&(m.has(S)||y.has(S))||j.add(S)};if(N)w.length>=2&&w.length<=24&&z(w);else{if(w.length>=2&&w.length<=24&&z(w),A.length>=2){let E=-1;for(let M=Math.max(0,A.length-3);M<A.length-1;M++)h.test(A[M])&&(E=M);(A.length>=3&&E<A.length-3||A.length>=3&&E===A.length-3)&&z(A.slice(-3).join(" ")),(E<A.length-2||E===A.length-2)&&z(A.slice(-2).join(" "));let S=A[A.length-1],F=w.lastIndexOf(S);S.length>=2&&E<0&&!g(w,F)&&z(S)}if(k!==I&&k.length>=2&&k.length<=24&&z(k),/[^\x00-\x7f]/.test(I)){let E=/[a-z0-9_]{2,}/g,S;for(;(S=E.exec(I))!==null;)!m.has(S[0])&&!g(I,S.index)&&z(S[0])}}let G=new Set,$=new Set;if(!N&&/[\u4e00-\u9fa5]/.test(k)){let E=Math.max(0,k.length-7),S=k.slice(E),F=S.length;if(F>=3){let M=S.slice(-3),_=E+F-3;/^[\u4e00-\u9fa5]{3}$/.test(M)&&!j.has(M)&&!g(k,_)&&G.add(M)}if(F>=2){let M=S.slice(-2),_=E+F-2;/^[\u4e00-\u9fa5]{2}$/.test(M)&&!y.has(M)&&!j.has(M)&&!g(k,_)&&G.add(M)}for(let M=0;M<=F-3;M++){let _=S.slice(M,M+3);/^[\u4e00-\u9fa5]{3}$/.test(_)&&!j.has(_)&&!G.has(_)&&!g(k,E+M)&&$.add(_)}for(let M=0;M<=F-2;M++){let _=S.slice(M,M+2);/^[\u4e00-\u9fa5]{2}$/.test(_)&&!y.has(_)&&!j.has(_)&&!G.has(_)&&!g(k,E+M)&&$.add(_)}}let Y="";if(!N&&O.size===0&&k.length>=2&&k.length<=6){let E=k.slice(-2),S=k.length-2;/^([\u4e00-\u9fa5])\1$/.test(E)&&!C.has(E)&&!g(k,S)&&(Y=E[0])}let te=Array.from(j),V=Array.from(G),X=Array.from($),D=Array.from(O);if(te.length===0&&V.length===0&&X.length===0&&D.length===0&&!Y)return null;let v=[],R=24;for(let E=0;E<t.length;E++){let S=t[E],F=S._nameL??(S.name||"").toLowerCase(),M=S._kwL??(S.keywords||"").toLowerCase(),_=S._loreL??(S.lore||"").toLowerCase(),B=S._catL??(S.category||"").toLowerCase(),H=0,K=0,ne=0,le=0;for(let ce=0;ce<te.length;ce++){let ue=te[ce],ge=ue.includes(" "),q=ue.length>=3;if(F===ue)95>H&&(H=95);else if(l(F,ue)){let Z=ge?82:q?68:58;Z>H&&(H=Z)}if(l(M,ue)){let Z=ge?64:q?50:42;Z>K&&(K=Z)}if(_&&l(_,ue)){let Z=ge?56:q?42:36;Z>ne&&(ne=Z)}l(B,ue)&&24>le&&(le=24)}let T=H>0||K>0||ne>0,Q=0,oe=0,ie=0;for(let ce=0;ce<V.length;ce++){let ue=V[ce],ge=ue.length>=3;if(l(F,ue)){let q=ge?52:42;q>Q&&(Q=q)}if(l(M,ue)){let q=ge?38:30;q>oe&&(oe=q)}if(_&&l(_,ue)){let q=ge?34:26;q>ie&&(ie=q)}}let ae=0;for(let ce=0;ce<X.length;ce++){let ue=X[ce],ge=ue.length>=3;l(F,ue)&&(ae+=ge?40:24),l(M,ue)&&(ae+=ge?30:18),_&&l(_,ue)&&(ae+=ge?26:16)}ae>64&&(ae=64);let se=0;for(let ce=0;ce<D.length;ce++){let ue=D[ce];j.has(ue)&&T||(l(F,ue)&&(se+=28),l(M,ue)&&(se+=24),_&&l(_,ue)&&(se+=24),l(B,ue)&&(se+=12))}se>120&&(se=120);let ye=H+K+ne+le+Q+oe+ie+ae+se;if(ye>=R){let ce=null;if(W.length>1){ce=[];for(let Z=0;Z<W.length;Z++){let de=W[Z];for(let Se=0;Se<de.length;Se++){let pe=de[Se];if(l(F,pe)||l(M,pe)||_&&l(_,pe)){ce.push(Z);break}}}}let ue=S._boost??(S.annotated?18:0)+(S.pinned?14:0)+Math.min(8,S.useCount||0),ge=S.category||"\u65E5\u5E38\u53CD\u5E94",q=_?"L:"+ge+":"+_.slice(0,8):"C:"+ge;v.push({score:ye+ue,matchScore:ye,sticker:S,directHit:T,hitBranches:ce,bucket:q})}}if(v.length===0&&Y)for(let E=0;E<t.length;E++){let S=t[E],M=(S._nameL??(S.name||"").toLowerCase()).indexOf(Y);if(M<0)continue;let _=M<=2?36:26,B=S._boost??(S.annotated?18:0)+(S.pinned?14:0)+Math.min(8,S.useCount||0),H=S._loreL??(S.lore||"").toLowerCase(),K=S.category||"\u65E5\u5E38\u53CD\u5E94",ne=H?"L:"+K+":"+H.slice(0,8):"C:"+K;v.push({score:_+B,matchScore:_,sticker:S,directHit:!1,hitBranches:null,bucket:ne})}if(v.sort((E,S)=>S.score-E.score),v.length===0)return null;let J;if(W.length>1&&v.length>1){let E=[],S=new Set,F=new Set,M=B=>{if(E.push(B.sticker),S.add(B.sticker),B.hitBranches)for(let H=0;H<B.hitBranches.length;H++)F.add(B.hitBranches[H])};v[0].directHit&&M(v[0]);let _=[];for(let B=0;B<W.length;B++)if(!F.has(B))for(let H=0;H<v.length;H++){let K=v[H];if(!S.has(K.sticker)&&K.hitBranches&&K.hitBranches.includes(B)){_.push({b:B,entry:K});break}}_.sort((B,H)=>H.entry.score-B.entry.score);for(let B=0;B<_.length&&E.length<n;B++){let{b:H,entry:K}=_[B];F.has(H)||S.has(K.sticker)||M(K)}for(let B=0;B<v.length&&E.length<n;B++)S.has(v[B].sticker)||M(v[B]);J=E}else if(v.length>2&&n>2){let E=[v[0].sticker],S=new Set([v[0].sticker]),F=new Set([v[0].bucket]),M=Math.max(R,v[0].matchScore*.5);for(let _=1;_<v.length&&E.length<n;_++){let B=v[_];B.matchScore<M||F.has(B.bucket)||(E.push(B.sticker),S.add(B.sticker),F.add(B.bucket))}for(let _=1;_<v.length&&E.length<n;_++){let B=v[_];S.has(B.sticker)||(E.push(B.sticker),S.add(B.sticker))}J=E}else J=v.slice(0,n).map(E=>E.sticker);let ee=P||b;if(ee.length>18)if(A.length>=2){let E=A.slice(-2).join(" ");ee=E.length<=18?E:A[A.length-1].slice(0,18)}else ee=ee.slice(-12);return{mode:"phrase",trigger:ee,replaceLen:L.length===1&&o.length<=16?o.length:0,items:J}}function zc({mode:e="ipc",baseUrl:t="",token:r="",instanceId:n=""}={}){let i=Po.map(c=>{let u=[];return c.allowNegated&&u.push("allowNegated: true"),c.exclusive&&u.push("exclusive: true"),Array.isArray(c.branches)&&u.push(`branches: ${JSON.stringify(c.branches)}`),`{ match: ${c.match.toString()}, expand: ${JSON.stringify(c.expand)}${u.length?`, ${u.join(", ")}`:""} }`}).join(`,
      `),s=JSON.stringify(Object.fromEntries(mr.map(c=>[c.key,c.en]))),o=e==="http",a=String(n||(o?"sidecar":"ipc"));return`;(() => {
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
    const matchInlineSuggestionsCore = ${Oo.toString()};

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
        customAliases =
          prefs && prefs.customAliases && typeof prefs.customAliases === 'object' && !Array.isArray(prefs.customAliases)
            ? prefs.customAliases
            : {};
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
})();`}function Do(){return`${nr}${zc({mode:"ipc"})}${ir}`}function Bo(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),o=e.indexOf(i,s);if(o===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let a=s>0&&e[s-1]===`
`?s-1:s,f=o+i.length,c=f<e.length&&e[f]===`
`?f+1:f;return e.slice(0,a)+e.slice(c)}function Hn(e,t,{dataDir:r}={}){let n=Ur(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=Bo(wt(e,n.mainEntry).toString("utf8"),tr,rr),s=Bo(wt(e,n.preloadEntry).toString("utf8"),nr,ir);return Io(e,{[n.mainEntry]:Buffer.from(t==="install"?i+Lo({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+Do():s,"utf8")})}var Fo=e=>st.join(at(e),"desktop-state.json");function jr(e){let t=Fo(e);if(!Ue.existsSync(t))return null;try{return JSON.parse(Ue.readFileSync(t,"utf8"))}catch{return null}}function Wc(e,t){let r=Fo(e);if(!t){try{Ue.unlinkSync(r)}catch{}return}Le(r,JSON.stringify(t,null,2))}var Yn=(e,t,r)=>Wc(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function qn(){if(process.platform!=="win32")return!1;try{return No("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var sr=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function Kc(){if(process.platform==="win32"){try{No("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&qn();e++)sr(250);sr(450)}}function Vc(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[st.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),st.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[st.resolve(st.dirname(e),"..","Antigravity.exe")]:[],st.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(Ue.existsSync(i)){qc("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var Ro=e=>st.join(Yc.tmpdir(),`agy-stickers-asar-${Hc.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function Wn(e){try{let t=st.resolve(st.dirname(e),"..","Info.plist");return Ue.existsSync(t)&&Ue.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function or(e,{target:t,dataDir:r,restart:n=!1}={}){let i=at(r),s=jr(i),o=Rr(t||(e==="uninstall"?s?.target:void 0));if(e==="install"&&process.platform==="darwin"&&Wn(o))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let a=Ue.readFileSync(o),f=Hn(a,e,{dataDir:i});if(a.equals(f))return Yn(e,i,o),{changed:!1,target:o};if(n&&process.platform==="win32"){if(Kc(),qn())throw new Error('Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.');for(let u=0;u<20;u++)try{Ue.closeSync(Ue.openSync(o,"r+"));break}catch(l){if(l&&(l.code==="EBUSY"||l.code==="EPERM"||l.code==="EACCES"))sr(250);else break}}let c=Fe(Ro(o),()=>{let u=Ue.readFileSync(o),l=Hn(u,e,{dataDir:i});if(u.equals(l))return Yn(e,i,o),{changed:!1,target:o};if(!Hn(l,e,{dataDir:i}).equals(l))throw new Error("Patch idempotency check failed; aborted write");try{Le(o,l)}catch(d){throw d&&(d.code==="EPERM"||d.code==="EACCES"||d.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${o} (${d.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):d}return Yn(e,i,o),{changed:!0,target:o,beforeBytes:u.length,afterBytes:l.length}});return n&&process.platform==="win32"&&Vc(o),c}function ar({target:e,dataDir:t}={}){let r=jr(t),n;try{n=Rr(e||r?.target)}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}return{found:!0,target:n,enabledInState:!!r?.enabled,...Ur(Ue.readFileSync(n))}}function Uo({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let i=jr(t),s=Rr(e||i?.target),o=Ro(s+":watch"),a;try{a=Ue.openSync(o,"wx")}catch{return"already_watching"}let f=Date.now()+n;try{for(;Date.now()<f;){let c=jr(t);if(!c||c.enabled!==!0)return"disabled";if(!Ue.existsSync(s))return"missing";let u=Ur(Ue.readFileSync(s));if(!u.compatible)return"incompatible";if(u.installed)return"ok";if(qn()){sr(r);continue}try{return or("install",{target:s,dataDir:t}),"repatched"}catch{sr(r)}}return"timeout"}finally{try{Ue.closeSync(a)}catch{}try{Ue.unlinkSync(o)}catch{}}}import jo from"node:fs";import Xc from"node:http";import Jc from"node:os";import Dt from"node:path";var id=8*1024*1024,Zc=4*1024*1024;function Kn(e=process.platform,t=process.env,r=Jc.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return Dt.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||Dt.join(r,"AppData","Roaming");return Dt.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return Dt.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||Dt.join(r,".config");return Dt.join(n,"Antigravity","DevToolsActivePort")}function Go({portFile:e=Kn(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!jo.existsSync(e))return{port:null,source:"missing",portFile:e};let n=jo.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function $o(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=!1,s=null,o=(f,c)=>{if(!i)if(i=!0,clearTimeout(a),f){try{s?.destroy()}catch{}n(f)}else r(c)},a=setTimeout(()=>o(new Error("CDP /json/list timed out")),t);s=Xc.get({host:"127.0.0.1",port:e,path:"/json/list"},f=>{if(f.statusCode!==200)return f.resume(),o(new Error(`CDP /json/list returned HTTP ${f.statusCode}`));let c=[],u=0,l=!1;f.on("data",d=>{if(u+=d.length,u>Zc)return f.destroy(),o(new Error("CDP /json/list exceeded 4 MiB limit"));c.push(d)}),f.on("aborted",()=>o(new Error("CDP /json/list response aborted"))),f.on("error",d=>o(d)),f.on("end",()=>{l=!0;try{let d=JSON.parse(Buffer.concat(c).toString("utf8"));o(null,Array.isArray(d)?d:[])}catch(d){o(d)}}),f.on("close",()=>{l||o(new Error("CDP /json/list connection closed prematurely"))})}),s.on("error",f=>o(f))})}var Vn=fe.dirname(Qc(import.meta.url)),cr={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). It removes itself automatically as soon as you import your first memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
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
Also remove your local sticker library & index at ${e}? (Default: N keep your memes; enter Y for a clean wipe) [y/N]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${Vr} (MIT License \xB7 by Vort3x)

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
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u4FDD\u7559\u4E2A\u4EBA\u56FE\u5E93\uFF1B\u5982\u9700\u5F7B\u5E95\u6E05\u7A7A\u8BF7\u8F93\u5165 Y) [y/N]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${Vr} (MIT License \xB7 by Vort3x)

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
`}};function Yo(){for(let e of[fe.resolve(Vn,".."),fe.resolve(Vn,"..","..")])if(re.existsSync(fe.join(e,"plugin.json")))return e;return fe.resolve(Vn,"..")}function Bt(){return fe.join(Jn.homedir(),".gemini","config","plugins","agy-stickers")}function qo(e,t){if(re.statSync(e).isDirectory()){re.mkdirSync(t,{recursive:!0});for(let r of re.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||qo(fe.join(e,r),fe.join(t,r))}else re.mkdirSync(fe.dirname(t),{recursive:!0}),re.copyFileSync(e,t)}function ef(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let o=e[n+1];r[i.slice(2)]=o&&!o.startsWith("--")?(n++,o):!0}}return{pos:t,flags:r}}function Wo(){return String(process.execPath||"").trim()||"node"}function Xn(e){try{return re.lstatSync(e)}catch{return null}}function zo(e){try{re.unlinkSync(e)}catch(t){if(process.platform==="win32"&&(t?.code==="EPERM"||t?.code==="EISDIR"))re.rmdirSync(e);else throw t}}var tf=/^(?:@?"(?:[^"]|"\^%")*"|call\s+"[^"]+"|'(?:[^']|'\\'')*'|[^\s"'=]+)\s+((?:\.[\\/])?dist[\\/]hook\.mjs(?:\s+.*)?)$/;function rf(e,t,{pinHooks:r=!0}={}){let n=Wo(),i=JSON.parse(re.readFileSync(t,"utf8"));if(i?.mcpServers&&typeof i.mcpServers=="object")for(let[o,a]of Object.entries(i.mcpServers))a&&typeof a=="object"&&(a.command==="node"||o==="agy_stickers")&&(a.command=n);if(re.writeFileSync(fe.join(e,"mcp_config.json"),JSON.stringify(i,null,2)+`
`,"utf8"),r){let o=fe.join(e,"hooks.json");if(re.existsSync(o)){let a=JSON.parse(re.readFileSync(o,"utf8"));for(let f of Object.values(a||{}))if(!(!f||typeof f!="object")){for(let c of Object.values(f))if(Array.isArray(c))for(let u of c){if(!u||typeof u!="object"||typeof u.command!="string")continue;let l=u.command.match(/^node\s+(.+)$/),d=l?null:u.command.match(tf),p=l?l[1]:d?d[1]:null;p&&(u.command=yi(n,p))}}re.writeFileSync(o,JSON.stringify(a,null,2)+`
`,"utf8")}}let s=fe.join(e,"sidecars","agy_stickers","sidecar.json");if(re.existsSync(s))try{let o=JSON.parse(re.readFileSync(s,"utf8"));o&&typeof o=="object"&&typeof o.command=="string"&&Array.isArray(o.args)&&o.args.some(a=>String(a).includes("sidecar.mjs"))&&(o.command=n,re.writeFileSync(s,JSON.stringify(o,null,2)+`
`,"utf8"))}catch{}}function Ko(e,{lang:t,dataDir:r}={}){let n=cr[ze(t)],i=Yo();if(!re.existsSync(fe.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=fe.resolve(e||Bt()),o=Kr(i,s),a=o&&re.existsSync(fe.join(s,".git"));if(!o){let c=["plugin.json","hooks.json","agy-market.json","LICENSE","SECURITY.md","README.md","README.zh-CN.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(re.existsSync(s)&&re.readdirSync(s).length>0){let l=!1,d=fe.join(s,"plugin.json");if(re.existsSync(d))try{l=JSON.parse(re.readFileSync(d,"utf8"))?.name==="agy-stickers"}catch{}if(!l)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}re.mkdirSync(s,{recursive:!0});for(let u of c){let l=fe.join(i,u);if(!re.existsSync(l))continue;let d=fe.join(s,u);re.existsSync(d)&&re.rmSync(d,{recursive:!0,force:!0}),qo(l,d)}try{let u=fe.join(s,"plugin.json");if(re.existsSync(u)){let l=JSON.parse(re.readFileSync(u,"utf8"));l.displayName=ze(t)==="zh"?"\u4E2A\u4EBA\u8868\u60C5\u5E93":"AGY Stickers",re.writeFileSync(u,JSON.stringify(l,null,2)+`
`,"utf8")}}catch{}}let f=[fe.join(i,"assets","mcp.template.json"),fe.join(i,"mcp_config.json")].find(c=>re.existsSync(c));if(!f)throw new Error(n.missingMcpTpl);rf(s,f,{pinHooks:!a});try{new xt(at(r)).ensureStarterSeeded(s,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(o?n.alreadyInTarget(s):n.coreInstalled(s)),console.log(n.nextStep)}async function Gr(e,t=!0){if(!process.stdin.isTTY)return t;let{createInterface:r}=await import("node:readline/promises"),n=r({input:process.stdin,output:process.stdout});try{let i=(await n.question(e)).trim().toLowerCase();return i?i==="y"||i==="yes":t}finally{n.close()}}async function nf({targetDir:e,target:t,dataDir:r,configPath:n,coreOnly:i=!1,lang:s}={}){let o=cr[ze(s)];if(console.log(o.step1Core),Ko(e,{lang:s,dataDir:r}),i||!process.stdin.isTTY)return;let a=ar({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(o.noDesktopCompat);if(process.platform==="darwin"&&Wn(a.target)){if(console.log(o.macFuseSkip),await Gr(o.qMacSidecarEnable,!1)){let c=Zo(e,{configPath:n});console.log(o.sidecarEnabled(c))}return}if(a.installed)console.log(o.qDesktopRefresh);else if(console.log(o.step2Intro),console.log(process.platform==="win32"?o.step2WinNote:o.step2UnixNote),!await Gr(o.qDesktopEnable,!0))return console.log(o.desktopSkipped);let f=or("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(f.changed?o.desktopWritten(f.target):o.desktopUpToDate(f.target)),process.platform!=="win32"&&console.log(o.restartHint)}function Ho(e,t){let r=fe.resolve(String(e||"")),n=Xn(r);if(!n)return;let i=d=>process.platform==="win32"?d.toLowerCase():d,s=fe.resolve(Jn.homedir()),o=gt(s),a=gt(process.cwd()),f=Array.from(new Set([i(s),i(o),i(a)])),c=d=>{let p=i(d),h=i(fe.parse(d).root),g=fe.sep,m=p.endsWith(g)?p:p+g;return p===h?!0:f.some(y=>p===y||y.startsWith(m))};if(n.isSymbolicLink()){let d=i(r)===i(fe.parse(r).root)?r:fe.join(gt(fe.dirname(r)),fe.basename(r));if(c(d))throw new Error(`Refusing to unlink protected symlink path: ${d}`);let p=fe.basename(d).toLowerCase(),h=fe.resolve(o,".gemini","config","plugins","agy-stickers"),g=fe.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),m=t==="plugin"?i(d)===i(h):i(d)===i(g),y=!1;if(t==="plugin"){let C=fe.join(r,"plugin.json");if(re.existsSync(C))try{y=JSON.parse(re.readFileSync(C,"utf8"))?.name==="agy-stickers"}catch{}}else if(t==="data"){let C=fe.join(r,"library.json");if(y=re.existsSync(fe.join(r,"desktop-state.json")),!y&&re.existsSync(C))try{y=Array.isArray(JSON.parse(re.readFileSync(C,"utf8"))?.stickers)}catch{}}if(p!=="agy-stickers"&&!m&&!y)throw new Error(`Refusing to unlink "${d}": not a recognized agy-stickers ${t} path`);return}let u=gt(r);if(c(u))throw new Error(`Refusing to recursively remove protected path: ${u}`);let l=fe.basename(u).toLowerCase();if(t==="plugin"){let d=!1,p=fe.join(u,"plugin.json");if(re.existsSync(p))try{d=JSON.parse(re.readFileSync(p,"utf8"))?.name==="agy-stickers"}catch{}if(!d)throw new Error(`Refusing to remove "${u}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let d=fe.join(u,"library.json"),p=re.existsSync(fe.join(u,"desktop-state.json"));if(!p&&re.existsSync(d))try{p=Array.isArray(JSON.parse(re.readFileSync(d,"utf8"))?.stickers)}catch{}let h=fe.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),g=i(u)===i(h);if(!p&&!g)throw new Error(`Refusing to purge "${u}": not a recognized agy-stickers data directory`)}}function sf(e){return Kr(e||Bt(),Bt())}function Zn(e,t){return!!t||sf(e)}function Vo(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,configPath:i,lang:s}={}){let o=cr[ze(s)],a=fe.resolve(e||Bt()),f=Zn(a,i),c=Xn(a);if(c?(Ho(a,"plugin"),c.isSymbolicLink()?zo(a):re.rmSync(a,{recursive:!0,force:!0}),console.log(o.uninstalledDir(a))):console.log(o.notInstalled(a)),f)try{Qn($r(i),!1)}catch{}let u=at(n),l=Xn(u);r?l&&(Ho(u,"data"),l.isSymbolicLink()?zo(u):re.rmSync(u,{recursive:!0,force:!0}),console.log(o.purgedData(u))):re.existsSync(u)&&(console.log(o.keptData(u)),!t&&re.existsSync(fe.join(u,"desktop-state.json"))&&console.log(o.desktopStillActive))}async function of({targetDir:e,target:t,dataDir:r,configPath:n,purgeFlag:i,keepDataFlag:s,lang:o}={}){let a=cr[ze(o)],f=!1,c=ar({target:t,dataDir:r});if(c.found&&c.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Gr(a.qUninstDesktop,!0))){let d=or("uninstall",{target:t||c.target,dataDir:r,restart:process.platform==="win32"});console.log(d.changed?a.desktopRestored(d.target):a.desktopAlreadyStock(d.target)),f=!0}let u=at(r),l=!1;i?l=!0:!s&&re.existsSync(u)&&process.stdin.isTTY&&(l=await Gr(a.qPurgeData(u),!1)),Vo(e,{silentDesktopHint:f,purgeData:l,dataDir:r,configPath:n,lang:o})}function Ve(e,t="",r=!1){if(e===void 0)return r;if(e===!0||e===!1)return e;let n=String(e).trim().toLowerCase();if(n==="true"||n==="1"||n==="yes"||n==="on")return!0;if(n==="false"||n==="0"||n==="no"||n==="off"||n==="")return!1;throw new Error(`Invalid boolean value for --${t}: "${e}"`)}function $r(e){return fe.resolve(e||fe.join(Jn.homedir(),".gemini","config","config.json"))}function Xo(e){let t=fe.resolve(e||Bt()),r=fe.join(t,"plugin.json");if(!re.existsSync(r))throw new Error(`Plugin is not installed at "${t}". Run "node dist/cli.mjs install" first.`);let n=null;try{n=JSON.parse(re.readFileSync(r,"utf8"))}catch{}if(n?.name!=="agy-stickers")throw new Error(`Refusing operation on "${t}": not a recognized agy-stickers plugin directory`);return t}var lr="agy-stickers/agy_stickers";function Jo(e){if(!re.existsSync(e))return{exists:!1,data:{},valid:!0};try{let t=JSON.parse(re.readFileSync(e,"utf8"));return!t||typeof t!="object"||Array.isArray(t)?{exists:!0,data:null,valid:!1}:{exists:!0,data:t,valid:!0}}catch{return{exists:!0,data:null,valid:!1}}}function Qn(e,t){let r=Jo(e);if(!r.valid)throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${e}`);let n=r.data||{};return t?((!n.sidecars||typeof n.sidecars!="object"||Array.isArray(n.sidecars))&&(n.sidecars={}),n.sidecars[lr]={...n.sidecars[lr]||{},enabled:!0},Le(e,JSON.stringify(n,null,2)+`
`),!0):n.sidecars&&typeof n.sidecars=="object"&&Object.prototype.hasOwnProperty.call(n.sidecars,lr)?(delete n.sidecars[lr],Le(e,JSON.stringify(n,null,2)+`
`),!0):!1}function ei(e){let t=fe.resolve(e||Bt());return{dest:t,dir:fe.join(t,"sidecars","agy_stickers"),file:fe.join(t,"sidecars","agy_stickers","sidecar.json")}}function Zo(e,{configPath:t}={}){let r=Yo(),n=Xo(e),{dir:i,file:s}=ei(n),o=[fe.join(n,"assets","sidecar.template.json"),fe.join(r,"assets","sidecar.template.json")].find(f=>re.existsSync(f));if(!o)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");re.mkdirSync(i,{recursive:!0});let a=JSON.parse(re.readFileSync(o,"utf8"));return a&&typeof a=="object"&&a.command==="node"&&(a.command=Wo()),re.writeFileSync(s,JSON.stringify(a,null,2)+`
`,"utf8"),Zn(n,t)&&Qn($r(t),!0),s}function af(e,{configPath:t}={}){let r=Xo(e),{dir:n,file:i}=ei(r),s=Zn(r,t)?Qn($r(t),!1):!1,o=!1;re.existsSync(i)&&(re.unlinkSync(i),o=!0);try{re.existsSync(n)&&re.readdirSync(n).length===0&&re.rmdirSync(n)}catch{}let a=fe.join(r,"sidecars");try{re.existsSync(a)&&re.readdirSync(a).length===0&&re.rmdirSync(a)}catch{}return{removed:o||s,dest:i}}async function lf({targetDir:e,target:t,dataDir:r,configPath:n}={}){let{file:i}=ei(e),s=re.existsSync(i),o=$r(n),a=Jo(o),f=!!(a.valid&&a.data?.sidecars?.[lr]?.enabled===!0),c=Go({portFile:Kn()}),u=!1;if(c.port)try{await $o(c.port,{timeoutMs:800}),u=!0}catch{}let l=ar({target:t,dataDir:r});return{installed:s,enabledInConfig:f,enabled:s&&f,sidecarConfigPath:i,globalConfigPath:o,devToolsPortFile:c.portFile,devToolsPort:c.port,portSource:c.source,cdpReachable:u,asarInstalled:!!l.installed}}var ht=e=>console.log(JSON.stringify(e,null,2));async function cf(){if((Number(String(process.versions?.node||"0").split(".")[0])||0)<20)throw new Error(`Node.js 20+ is required (found v${process.versions?.node||"unknown"}). Please upgrade from https://nodejs.org/`);let{pos:t,flags:r}=ef(process.argv.slice(2)),n=t[0],i=r.lang,s=cr[ze(i)];if(!n||n==="help"||r.help)return console.log(s.help);let o=r["data-dir"];if(n==="install")return Ve(r.interactive,"interactive")?nf({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,coreOnly:Ve(r["core-only"],"core-only"),lang:i}):Ko(r.dir,{lang:i,dataDir:o});if(n==="uninstall")return Ve(r.interactive,"interactive")?of({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,purgeFlag:Ve(r.purge,"purge"),keepDataFlag:Ve(r["keep-data"],"keep-data"),lang:i}):Vo(r.dir,{purgeData:Ve(r.purge,"purge"),dataDir:o,configPath:r.config,lang:i});if(n==="desktop"){let f=t[1],c=r.target,u=Ve(r.restart,"restart");if(f==="install"||f==="uninstall"){let l=or(f,{target:c,dataDir:o,restart:u}),d=f==="install"?l.changed?s.desktopWritten(l.target):s.desktopUpToDate(l.target):l.changed?s.desktopRestored(l.target):s.desktopAlreadyStock(l.target);console.log(d),u||console.log(s.restartHint);return}if(f==="status")return ht(ar({target:c,dataDir:o}));if(f==="watch")return void Uo({target:c,dataDir:o});if(f==="sidecar-enable"){let l=Zo(r.dir,{configPath:r.config});return console.log(s.sidecarEnabled(l))}if(f==="sidecar-disable"){let l=af(r.dir,{configPath:r.config});return console.log(l.removed?s.sidecarDisabled(l.dest):s.sidecarNotEnabled(l.dest))}if(f==="sidecar-status")return ht(await lf({targetDir:r.dir,target:c,dataDir:o,configPath:r.config}));throw new Error(`Unknown desktop subcommand: ${f}`)}if(n==="doctor"){let f=Ve(r.repair,"repair"),c=new xt(o,{createDirs:f}).doctor({repair:f});ht(c),c.healthy||(process.exitCode=1);return}if(n==="stats"){let f=new xt(o,{createDirs:!1});return ht({dataDir:f.dataDir,...f.stats()})}let a=new xt(o);if(n==="import-folder"){if(!t[1])throw new Error("Please specify a local folder path");return ht(po(a,t[1],{recursive:!Ve(r["no-recursive"],"no-recursive"),dedupePerceptual:!Ve(r["no-dedupe"],"no-dedupe"),limit:Number(r.limit)||300}))}if(n==="import-pack"){if(!t[1])throw new Error("Please specify a ZIP pack path");let f=fe.resolve(t[1]),c;try{c=re.statSync(f)}catch{c=null}if(!c||!c.isFile())throw new Error(`ZIP pack file not found: ${f}`);if(c.size>rt)throw new Error(`ZIP pack exceeds ${Math.round(rt/1024/1024)} MiB limit`);return ht(uo(a,re.readFileSync(f)))}if(n==="export-pack")return ht(fo(a,{outPath:r.out}));if(n==="auto-tag"){let f="fast";if(r.mode!==void 0){if(typeof r.mode!="string")throw new Error('Missing value for --mode. Expected "fast" or "precision".');let l=r.mode.trim().toLowerCase();if(l!=="fast"&&l!=="precision")throw new Error(`Invalid --mode value: "${r.mode}". Expected "fast" or "precision".`);f=l}let c;if(r["batch-size"]!==void 0){let l=r["batch-size"];if(typeof l!="string"||!/^\d+$/.test(l.trim()))throw new Error(`Invalid --batch-size value: "${l}". Expected an integer from 1 to 16.`);let d=Number(l.trim());if(d<1||d>16)throw new Error(`Invalid --batch-size value: "${l}". Expected an integer from 1 to 16.`);c=d}let u=await _o(a,{provider:r.provider||(r["env-key"]?"":"gemini"),keySource:r["env-key"]?"env":Ve(r["no-key"],"no-key")?"none":"auto",envKeyName:r["env-key"]||"",apiKey:r["api-key"],baseUrl:r["base-url"],model:r.model,lang:ze(i),mode:f,...c!==void 0?{batchSize:c}:{},contextHint:typeof r["context-hint"]=="string"?r["context-hint"]:"",onProgress:l=>console.log(s.batchProgress(l))});ht(u),(u.errors.length>0||u.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${n}`)}cf().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
