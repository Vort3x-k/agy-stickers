#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var ca=Object.create;var xi=Object.defineProperty;var la=Object.getOwnPropertyDescriptor;var fa=Object.getOwnPropertyNames;var ua=Object.getPrototypeOf,da=Object.prototype.hasOwnProperty;var Fe=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var _e=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var ha=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of fa(t))!da.call(e,i)&&i!==r&&xi(e,i,{get:()=>t[i],enumerable:!(n=la(t,i))||n.enumerable});return e};var Vr=(e,t,r)=>(r=e!=null?ca(ua(e)):{},ha(t||!e||!e.__esModule?xi(r,"default",{value:e,enumerable:!0}):r,e));var kn=_e((su,Ji)=>{"use strict";var dc=Fe("util"),Xi=Fe("stream"),Xe=Ji.exports=function(){Xi.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};dc.inherits(Xe,Xi);Xe.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};Xe.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};Xe.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};Xe.prototype.destroySoon=Xe.prototype.end;Xe.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};Xe.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};Xe.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};Xe.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};Xe.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var An=_e(En=>{"use strict";var gt=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];En.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,o=(t-i)/8;for(let a=0;a<gt.length;a++){let c=gt[a],l=s*c.x.length,u=o*c.y.length;for(let f=0;f<c.x.length&&c.x[f]<n;f++)l++;for(let f=0;f<c.y.length&&c.y[f]<i;f++)u++;l>0&&u>0&&r.push({width:l,height:u,index:a})}return r};En.getInterlaceIterator=function(e){return function(t,r,n){let i=t%gt[n].x.length,s=(t-i)/gt[n].x.length*8+gt[n].x[i],o=r%gt[n].y.length,a=(r-o)/gt[n].y.length*8+gt[n].y[o];return s*4+a*e*4}}});var _n=_e((au,Zi)=>{"use strict";Zi.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),o=Math.abs(i-r),a=Math.abs(i-n);return s<=o&&s<=a?t:o<=a?r:n}});var Cn=_e((cu,es)=>{"use strict";var hc=An(),pc=_n();function Qi(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var Ot=es.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,o=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let a=hc.getImagePasses(r,n);for(let c=0;c<a.length;c++)this._images.push({byteWidth:Qi(a[c].width,s,o),height:a[c].height,lineIndex:0})}else this._images.push({byteWidth:Qi(r,s,o),height:n,lineIndex:0});o===8?this._xComparison=s:o===16?this._xComparison=s*2:this._xComparison=1};Ot.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};Ot.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let o=e[1+s],a=s>i?t[s-n]:0;t[s]=o+a}};Ot.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],o=n?n[i]:0;t[i]=s+o}};Ot.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],c=s?s[o]:0,l=o>i?t[o-n]:0,u=Math.floor((l+c)/2);t[o]=a+u}};Ot.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],c=s?s[o]:0,l=o>i?t[o-n]:0,u=o>i&&s?s[o-n]:0,f=pc(l,c,u);t[o]=a+f}};Ot.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var ns=_e((lu,rs)=>{"use strict";var gc=Fe("util"),ts=kn(),mc=Cn(),yc=rs.exports=function(e){ts.call(this);let t=[],r=this;this._filter=new mc(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};gc.inherits(yc,ts)});var Bt=_e((fu,is)=>{"use strict";is.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var Mn=_e((uu,ss)=>{"use strict";var Tn=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;Tn[e]=t}})();var In=ss.exports=function(){this._crc=-1};In.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=Tn[(this._crc^e[t])&255]^this._crc>>>8;return!0};In.prototype.crc32=function(){return this._crc^-1};In.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=Tn[(t^e[r])&255]^t>>>8;return t^-1}});var Ln=_e((du,os)=>{"use strict";var Pe=Bt(),xc=Mn(),Be=os.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[Pe.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[Pe.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[Pe.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[Pe.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[Pe.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[Pe.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Be.prototype.start=function(){this.read(Pe.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Be.prototype._parseSignature=function(e){let t=Pe.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Be.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==Pe.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new xc,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Be.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Be.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Be.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Be.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Be.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],o=e[11],a=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in Pe.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(o!==0){this.error(new Error("Unsupported filter method"));return}if(a!==0&&a!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let c=Pe.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!a,palette:!!(i&Pe.COLORTYPE_PALETTE),color:!!(i&Pe.COLORTYPE_COLOR),alpha:!!(i&Pe.COLORTYPE_ALPHA),bpp:c,colorType:i}),this._handleChunkEnd()};Be.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Be.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Be.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Be.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===Pe.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===Pe.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===Pe.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Be.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Be.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/Pe.GAMMA_DIVISION),this._handleChunkEnd()};Be.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Be.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===Pe.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Be.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Be.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var Pn=_e(cs=>{"use strict";var as=An(),bc=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],wc=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function vc(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let o,a,c,l,u,f,d,p;switch(t){default:throw new Error("unrecognised depth");case 16:d=e[n],n++,r.push((s<<8)+d);break;case 4:d=s&15,p=s>>4,r.push(p,d);break;case 2:u=s&3,f=s>>2&3,d=s>>4&3,p=s>>6&3,r.push(p,d,f,u);break;case 1:o=s&1,a=s>>1&1,c=s>>2&1,l=s>>3&1,u=s>>4&1,f=s>>5&1,d=s>>6&1,p=s>>7&1,r.push(p,d,f,u,l,c,a,o);break}}return{get:function(s){for(;r.length<s;)i();let o=r.slice(0,s);return r=r.slice(s),o},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function Sc(e,t,r,n,i,s){let o=e.width,a=e.height,c=e.index;for(let l=0;l<a;l++)for(let u=0;u<o;u++){let f=r(u,l,c);bc[n](t,i,f,s),s+=n}return s}function kc(e,t,r,n,i,s){let o=e.width,a=e.height,c=e.index;for(let l=0;l<a;l++){for(let u=0;u<o;u++){let f=i.get(n),d=r(u,l,c);wc[n](t,f,d,s)}i.resetAfterLine()}}cs.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,o=t.interlace,a;i!==8&&(a=vc(e,i));let c;i<=8?c=Buffer.alloc(r*n*4):c=new Uint16Array(r*n*4);let l=Math.pow(2,i)-1,u=0,f,d;if(o)f=as.getImagePasses(r,n),d=as.getInterlaceIterator(r,n);else{let p=0;d=function(){let h=p;return p+=4,h},f=[{width:r,height:n}]}for(let p=0;p<f.length;p++)i===8?u=Sc(f[p],c,d,s,e,u):kc(f[p],c,d,s,a,l);if(i===8){if(u!==e.length)throw new Error("extra data found")}else a.end();return c}});var On=_e((pu,ls)=>{"use strict";function Ec(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let c=i[e[s]];if(!c)throw new Error("index "+e[s]+" not in palette");for(let l=0;l<4;l++)t[s+l]=c[l];s+=4}}function Ac(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let c=!1;if(i.length===1?i[0]===e[s]&&(c=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(c=!0),c)for(let l=0;l<4;l++)t[s+l]=0;s+=4}}function _c(e,t,r,n,i){let s=255,o=Math.pow(2,i)-1,a=0;for(let c=0;c<n;c++)for(let l=0;l<r;l++){for(let u=0;u<4;u++)t[a+u]=Math.floor(e[a+u]*s/o+.5);a+=4}}ls.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,o=t.colorType,a=t.transColor,c=t.palette,l=e;return o===3?Ec(e,l,i,s,c):(a&&Ac(e,l,i,s,a),n!==8&&!r&&(n===16&&(l=Buffer.alloc(i*s*4)),_c(e,l,i,s,n))),l}});var ds=_e((gu,us)=>{"use strict";var Cc=Fe("util"),Bn=Fe("zlib"),fs=kn(),Tc=ns(),Ic=Ln(),Mc=Pn(),Lc=On(),rt=us.exports=function(e){fs.call(this),this._parser=new Ic(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};Cc.inherits(rt,fs);rt.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};rt.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=Bn.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,Bn.Z_MIN_CHUNK);this._inflate=Bn.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(a){i&&s(a)}),this._filter.on("complete",this._complete.bind(this));let o=this._filter.write.bind(this._filter);this._inflate.on("data",function(a){i&&(a.length>i&&(a=a.slice(0,i)),i-=a.length,o(a))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};rt.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new Tc(this._bitmapInfo)};rt.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};rt.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};rt.prototype._simpleTransparency=function(){this._metaData.alpha=!0};rt.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};rt.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};rt.prototype._complete=function(e){if(this.errord)return;let t;try{let r=Mc.dataToBitMap(e,this._bitmapInfo);t=Lc(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var ps=_e((mu,hs)=>{"use strict";var Ke=Bt();hs.exports=function(e,t,r,n){let i=[Ke.COLORTYPE_COLOR_ALPHA,Ke.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let h=(function(){let g=new ArrayBuffer(2);return new DataView(g).setInt16(0,256,!0),new Int16Array(g)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&h)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),o=255,a=Ke.COLORTYPE_TO_BPP_MAP[n.inputColorType];a===4&&!n.inputHasAlpha&&(a=3);let c=Ke.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(o=65535,c*=2);let l=Buffer.alloc(t*r*c),u=0,f=0,d=n.bgColor||{};d.red===void 0&&(d.red=o),d.green===void 0&&(d.green=o),d.blue===void 0&&(d.blue=o);function p(){let h,g,m,y=o;switch(n.inputColorType){case Ke.COLORTYPE_COLOR_ALPHA:y=s[u+3],h=s[u],g=s[u+1],m=s[u+2];break;case Ke.COLORTYPE_COLOR:h=s[u],g=s[u+1],m=s[u+2];break;case Ke.COLORTYPE_ALPHA:y=s[u+1],h=s[u],g=h,m=h;break;case Ke.COLORTYPE_GRAYSCALE:h=s[u],g=h,m=h;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(y/=o,h=Math.min(Math.max(Math.round((1-y)*d.red+y*h),0),o),g=Math.min(Math.max(Math.round((1-y)*d.green+y*g),0),o),m=Math.min(Math.max(Math.round((1-y)*d.blue+y*m),0),o))),{red:h,green:g,blue:m,alpha:y}}for(let h=0;h<r;h++)for(let g=0;g<t;g++){let m=p(s,u);switch(n.colorType){case Ke.COLORTYPE_COLOR_ALPHA:case Ke.COLORTYPE_COLOR:n.bitDepth===8?(l[f]=m.red,l[f+1]=m.green,l[f+2]=m.blue,i&&(l[f+3]=m.alpha)):(l.writeUInt16BE(m.red,f),l.writeUInt16BE(m.green,f+2),l.writeUInt16BE(m.blue,f+4),i&&l.writeUInt16BE(m.alpha,f+6));break;case Ke.COLORTYPE_ALPHA:case Ke.COLORTYPE_GRAYSCALE:{let y=(m.red+m.green+m.blue)/3;n.bitDepth===8?(l[f]=y,i&&(l[f+1]=m.alpha)):(l.writeUInt16BE(y,f),i&&l.writeUInt16BE(m.alpha,f+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}u+=a,f+=c}return l}});var ys=_e((yu,ms)=>{"use strict";var gs=_n();function Pc(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function Oc(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function Bc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,c=e[t+o]-a;n[i+o]=c}}function Dc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=e[t+s]-o;i+=Math.abs(a)}return i}function Nc(e,t,r,n,i){for(let s=0;s<r;s++){let o=t>0?e[t+s-r]:0,a=e[t+s]-o;n[i+s]=a}}function Rc(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let o=t>0?e[s-r]:0,a=e[s]-o;n+=Math.abs(a)}return n}function Fc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,c=t>0?e[t+o-r]:0,l=e[t+o]-(a+c>>1);n[i+o]=l}}function Uc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,c=e[t+s]-(o+a>>1);i+=Math.abs(c)}return i}function jc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,c=t>0?e[t+o-r]:0,l=t>0&&o>=s?e[t+o-(r+s)]:0,u=e[t+o]-gs(a,c,l);n[i+o]=u}}function Gc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,c=t>0&&s>=n?e[t+s-(r+n)]:0,l=e[t+s]-gs(o,a,c);i+=Math.abs(l)}return i}var $c={0:Pc,1:Bc,2:Nc,3:Fc,4:jc},zc={0:Oc,1:Dc,2:Rc,3:Uc,4:Gc};ms.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let o=t*i,a=0,c=0,l=Buffer.alloc((o+1)*r),u=s[0];for(let f=0;f<r;f++){if(s.length>1){let d=1/0;for(let p=0;p<s.length;p++){let h=zc[s[p]](e,c,o,i);h<d&&(u=s[p],d=h)}}l[a]=u,a++,$c[u](e,c,o,l,a,i),a+=o,c+=o}return l}});var Dn=_e((xu,xs)=>{"use strict";var je=Bt(),Hc=Mn(),Yc=ps(),qc=ys(),Wc=Fe("zlib"),mt=xs.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||Wc.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:je.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:je.COLORTYPE_COLOR_ALPHA,[je.COLORTYPE_GRAYSCALE,je.COLORTYPE_COLOR,je.COLORTYPE_COLOR_ALPHA,je.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([je.COLORTYPE_GRAYSCALE,je.COLORTYPE_COLOR,je.COLORTYPE_COLOR_ALPHA,je.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};mt.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};mt.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};mt.prototype.filterData=function(e,t,r){let n=Yc(e,t,r,this._options),i=je.COLORTYPE_TO_BPP_MAP[this._options.colorType];return qc(n,t,r,this._options,i)};mt.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(Hc.crc32(n.slice(4,n.length-4)),n.length-4),n};mt.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*je.GAMMA_DIVISION),0),this._packChunk(je.TYPE_gAMA,t)};mt.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk(je.TYPE_IHDR,r)};mt.prototype.packIDAT=function(e){return this._packChunk(je.TYPE_IDAT,e)};mt.prototype.packIEND=function(){return this._packChunk(je.TYPE_IEND,null)}});var Ss=_e((bu,vs)=>{"use strict";var Kc=Fe("util"),bs=Fe("stream"),Vc=Bt(),Xc=Dn(),ws=vs.exports=function(e){bs.call(this);let t=e||{};this._packer=new Xc(t),this._deflate=this._packer.createDeflate(),this.readable=!0};Kc.inherits(ws,bs);ws.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(Vc.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var Ts=_e((Zt,Cs)=>{"use strict";var ks=Fe("assert").ok,Dt=Fe("zlib"),Jc=Fe("util"),Es=Fe("buffer").kMaxLength;function Et(e){if(!(this instanceof Et))return new Et(e);e&&e.chunkSize<Dt.Z_MIN_CHUNK&&(e.chunkSize=Dt.Z_MIN_CHUNK),Dt.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function Zc(e){return new Et(e)}function As(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}Et.prototype._processChunk=function(e,t,r){if(typeof r=="function")return Dt.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,o=this._maxLength,a=0,c=[],l=0,u;this.on("error",function(h){u=h});function f(h,g){if(n._hadError)return;let m=s-g;if(ks(m>=0,"have should not go down"),m>0){let y=n._buffer.slice(n._offset,n._offset+m);if(n._offset+=m,y.length>o&&(y=y.slice(0,o)),c.push(y),l+=y.length,o-=y.length,o===0)return!1}return(g===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),g===0?(a+=i-h,i=h,!0):!1}ks(this._handle,"zlib binding closed");let d;do d=this._handle.writeSync(t,e,a,i,this._buffer,this._offset,s),d=d||this._writeState;while(!this._hadError&&f(d[0],d[1]));if(this._hadError)throw u;if(l>=Es)throw As(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+Es.toString(16)+" bytes");let p=Buffer.concat(c,l);return As(this),p};Jc.inherits(Et,Dt.Inflate);function Qc(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=Dt.Z_FINISH),e._processChunk(t,r)}function _s(e,t){return Qc(new Et(t),e)}Cs.exports=Zt=_s;Zt.Inflate=Et;Zt.createInflate=Zc;Zt.inflateSync=_s});var Nn=_e((wu,Ms)=>{"use strict";var Is=Ms.exports=function(e){this._buffer=e,this._reads=[]};Is.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};Is.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var Ps=_e(Ls=>{"use strict";var el=Nn(),tl=Cn();Ls.process=function(e,t){let r=[],n=new el(e);return new tl(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var Ns=_e((Su,Ds)=>{"use strict";var Os=!0,Bs=Fe("zlib"),rl=Ts();Bs.deflateSync||(Os=!1);var nl=Nn(),il=Ps(),sl=Ln(),ol=Pn(),al=On();Ds.exports=function(e,t){if(!Os)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(C){r=C}let i;function s(C){i=C}function o(C){i.transColor=C}function a(C){i.palette=C}function c(){i.alpha=!0}let l;function u(C){l=C}let f=[];function d(C){f.push(C)}let p=new nl(e);if(new sl(t,{read:p.read.bind(p),error:n,metadata:s,gamma:u,palette:a,transColor:o,inflateData:d,simpleTransparency:c}).start(),p.process(),r)throw r;let g=Buffer.concat(f);f.length=0;let m;if(i.interlace)m=Bs.inflateSync(g);else{let b=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;m=rl(g,{chunkSize:b,maxLength:b})}if(g=null,!m||!m.length)throw new Error("bad png - invalid inflate data response");let y=il.process(m,i);g=null;let k=ol.dataToBitMap(y,i);y=null;let x=al(k,i,t.skipRescale);return i.data=x,i.gamma=l||0,i}});var js=_e((ku,Us)=>{"use strict";var Rs=!0,Fs=Fe("zlib");Fs.deflateSync||(Rs=!1);var cl=Bt(),ll=Dn();Us.exports=function(e,t){if(!Rs)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new ll(r),i=[];i.push(Buffer.from(cl.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),o=Fs.deflateSync(s,n.getDeflateOptions());if(s=null,!o||!o.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(o)),i.push(n.packIEND()),Buffer.concat(i)}});var Gs=_e(Rn=>{"use strict";var fl=Ns(),ul=js();Rn.read=function(e,t){return fl(e,t||{})};Rn.write=function(e,t){return ul(e,t)}});var Hs=_e(zs=>{"use strict";var dl=Fe("util"),$s=Fe("stream"),hl=ds(),pl=Ss(),gl=Gs(),$e=zs.PNG=function(e){$s.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new hl(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new pl(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};dl.inherits($e,$s);$e.sync=gl;$e.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};$e.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};$e.prototype.write=function(e){return this._parser.write(e),!0};$e.prototype.end=function(e){this._parser.end(e)};$e.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};$e.prototype._gamma=function(e){this.gamma=e};$e.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};$e.bitblt=function(e,t,r,n,i,s,o,a){if(r|=0,n|=0,i|=0,s|=0,o|=0,a|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(o>t.width||a>t.height||o+i>t.width||a+s>t.height)throw new Error("bitblt writing outside image");for(let c=0;c<s;c++)e.data.copy(t.data,(a+c)*t.width+o<<2,(n+c)*e.width+r<<2,(n+c)*e.width+r+i<<2)};$e.prototype.bitblt=function(e,t,r,n,i,s,o){return $e.bitblt(this,e,t,r,n,i,s,o),this};$e.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};$e.prototype.adjustGamma=function(){$e.adjustGamma(this)}});var Ws=_e((_u,Ar)=>{var qs=qs||function(e){return Buffer.from(e).toString("base64")};function ml(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),o=new Array(64),a=new Array(64),c,l,u,f,d=new Array(65535),p=new Array(65535),h=new Array(64),g=new Array(64),m=[],y=0,k=7,x=new Array(64),C=new Array(64),b=new Array(64),_=new Array(256),S=new Array(2048),A,B=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],P=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],O=[0,1,2,3,4,5,6,7,8,9,10,11],R=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],L=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],D=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],U=[0,1,2,3,4,5,6,7,8,9,10,11],z=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],W=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function N(w){for(var M=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],j=0;j<64;j++){var H=n((M[j]*w+50)/100);H<1?H=1:H>255&&(H=255),i[B[j]]=H}for(var ee=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],K=0;K<64;K++){var ne=n((ee[K]*w+50)/100);ne<1?ne=1:ne>255&&(ne=255),s[B[K]]=ne}for(var ae=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],ye=0,me=0;me<8;me++)for(var G=0;G<8;G++)o[ye]=1/(i[B[ye]]*ae[me]*ae[G]*8),a[ye]=1/(s[B[ye]]*ae[me]*ae[G]*8),ye++}function q(w,M){for(var j=0,H=0,ee=new Array,K=1;K<=16;K++){for(var ne=1;ne<=w[K];ne++)ee[M[H]]=[],ee[M[H]][0]=j,ee[M[H]][1]=K,H++,j++;j*=2}return ee}function he(){c=q(P,O),l=q(D,U),u=q(R,L),f=q(z,W)}function V(){for(var w=1,M=2,j=1;j<=15;j++){for(var H=w;H<M;H++)p[32767+H]=j,d[32767+H]=[],d[32767+H][1]=j,d[32767+H][0]=H;for(var ee=-(M-1);ee<=-w;ee++)p[32767+ee]=j,d[32767+ee]=[],d[32767+ee][1]=j,d[32767+ee][0]=M-1+ee;w<<=1,M<<=1}}function X(){for(var w=0;w<256;w++)S[w]=19595*w,S[w+256>>0]=38470*w,S[w+512>>0]=7471*w+32768,S[w+768>>0]=-11059*w,S[w+1024>>0]=-21709*w,S[w+1280>>0]=32768*w+8421375,S[w+1536>>0]=-27439*w,S[w+1792>>0]=-5329*w}function T(w){for(var M=w[0],j=w[1]-1;j>=0;)M&1<<j&&(y|=1<<k),j--,k--,k<0&&(y==255?(v(255),v(0)):v(y),k=7,y=0)}function v(w){m.push(w)}function F(w){v(w>>8&255),v(w&255)}function te(w,M){var j,H,ee,K,ne,ae,ye,me,G=0,J,ue=8,Se=64;for(J=0;J<ue;++J){j=w[G],H=w[G+1],ee=w[G+2],K=w[G+3],ne=w[G+4],ae=w[G+5],ye=w[G+6],me=w[G+7];var se=j+me,de=j-me,be=H+ye,pe=H-ye,xe=ee+ae,Me=ee-ae,ke=K+ne,Re=K-ne,Ze=se+ke,bt=se-ke,_t=be+xe,Ct=be-xe;w[G]=Ze+_t,w[G+4]=Ze-_t;var Ut=(Ct+bt)*.707106781;w[G+2]=bt+Ut,w[G+6]=bt-Ut,Ze=Re+Me,_t=Me+pe,Ct=pe+de;var jt=(Ze-Ct)*.382683433,ur=.5411961*Ze+jt,Gt=1.306562965*Ct+jt,$t=_t*.707106781,zt=de+$t,Ht=de-$t;w[G+5]=Ht+ur,w[G+3]=Ht-ur,w[G+1]=zt+Gt,w[G+7]=zt-Gt,G+=8}for(G=0,J=0;J<ue;++J){j=w[G],H=w[G+8],ee=w[G+16],K=w[G+24],ne=w[G+32],ae=w[G+40],ye=w[G+48],me=w[G+56];var si=j+me,Wr=j-me,oi=H+ye,ai=H-ye,ci=ee+ae,li=ee-ae,fi=K+ne,aa=K-ne,Yt=si+fi,Kr=si-fi,dr=oi+ci,hr=oi-ci;w[G]=Yt+dr,w[G+32]=Yt-dr;var ui=(hr+Kr)*.707106781;w[G+16]=Kr+ui,w[G+48]=Kr-ui,Yt=aa+li,dr=li+ai,hr=ai+Wr;var di=(Yt-hr)*.382683433,hi=.5411961*Yt+di,pi=1.306562965*hr+di,gi=dr*.707106781,mi=Wr+gi,yi=Wr-gi;w[G+40]=yi+hi,w[G+24]=yi-hi,w[G+8]=mi+pi,w[G+56]=mi-pi,G++}var pr;for(J=0;J<Se;++J)pr=w[J]*M[J],h[J]=pr>0?pr+.5|0:pr-.5|0;return h}function ce(){F(65504),F(16),v(74),v(70),v(73),v(70),v(0),v(1),v(1),v(0),F(1),F(1),v(0),v(0)}function Z(w){if(w){F(65505),w[0]===69&&w[1]===120&&w[2]===105&&w[3]===102?F(w.length+2):(F(w.length+5+2),v(69),v(120),v(105),v(102),v(0));for(var M=0;M<w.length;M++)v(w[M])}}function re(w,M){F(65472),F(17),v(8),F(M),F(w),v(3),v(1),v(17),v(0),v(2),v(17),v(1),v(3),v(17),v(1)}function Q(){F(65499),F(132),v(0);for(var w=0;w<64;w++)v(i[w]);v(1);for(var M=0;M<64;M++)v(s[M])}function $(){F(65476),F(418),v(0);for(var w=0;w<16;w++)v(P[w+1]);for(var M=0;M<=11;M++)v(O[M]);v(16);for(var j=0;j<16;j++)v(R[j+1]);for(var H=0;H<=161;H++)v(L[H]);v(1);for(var ee=0;ee<16;ee++)v(D[ee+1]);for(var K=0;K<=11;K++)v(U[K]);v(17);for(var ne=0;ne<16;ne++)v(z[ne+1]);for(var ae=0;ae<=161;ae++)v(W[ae])}function Y(w){typeof w>"u"||w.constructor!==Array||w.forEach(M=>{if(typeof M=="string"){F(65534);var j=M.length;F(j+2);var H;for(H=0;H<j;H++)v(M.charCodeAt(H))}})}function fe(){F(65498),F(12),v(3),v(1),v(0),v(2),v(17),v(3),v(17),v(0),v(63),v(0)}function ie(w,M,j,H,ee){for(var K=ee[0],ne=ee[240],ae,ye=16,me=63,G=64,J=te(w,M),ue=0;ue<G;++ue)g[B[ue]]=J[ue];var Se=g[0]-j;j=g[0],Se==0?T(H[0]):(ae=32767+Se,T(H[p[ae]]),T(d[ae]));for(var se=63;se>0&&g[se]==0;se--);if(se==0)return T(K),j;for(var de=1,be;de<=se;){for(var pe=de;g[de]==0&&de<=se;++de);var xe=de-pe;if(xe>=ye){be=xe>>4;for(var Me=1;Me<=be;++Me)T(ne);xe=xe&15}ae=32767+g[de],T(ee[(xe<<4)+p[ae]]),T(d[ae]),de++}return se!=me&&T(K),j}function E(){for(var w=String.fromCharCode,M=0;M<256;M++)_[M]=w(M)}this.encode=function(w,M){var j=new Date().getTime();M&&I(M),m=new Array,y=0,k=7,F(65496),ce(),Y(w.comments),Z(w.exifBuffer),Q(),re(w.width,w.height),$(),fe();var H=0,ee=0,K=0;y=0,k=7,this.encode.displayName="_encode_";for(var ne=w.data,ae=w.width,ye=w.height,me=ae*4,G=ae*3,J,ue=0,Se,se,de,be,pe,xe,Me,ke;ue<ye;){for(J=0;J<me;){for(be=me*ue+J,pe=be,xe=-1,Me=0,ke=0;ke<64;ke++)Me=ke>>3,xe=(ke&7)*4,pe=be+Me*me+xe,ue+Me>=ye&&(pe-=me*(ue+1+Me-ye)),J+xe>=me&&(pe-=J+xe-me+4),Se=ne[pe++],se=ne[pe++],de=ne[pe++],x[ke]=(S[Se]+S[se+256>>0]+S[de+512>>0]>>16)-128,C[ke]=(S[Se+768>>0]+S[se+1024>>0]+S[de+1280>>0]>>16)-128,b[ke]=(S[Se+1280>>0]+S[se+1536>>0]+S[de+1792>>0]>>16)-128;H=ie(x,o,H,c,u),ee=ie(C,a,ee,l,f),K=ie(b,a,K,l,f),J+=32}ue+=8}if(k>=0){var Re=[];Re[1]=k+1,Re[0]=(1<<k+1)-1,T(Re)}if(F(65497),typeof Ar>"u")return new Uint8Array(m);return Buffer.from(m);var Ze,bt};function I(w){if(w<=0&&(w=1),w>100&&(w=100),A!=w){var M=0;w<50?M=Math.floor(5e3/w):M=Math.floor(200-w*2),N(M),A=w}}function le(){var w=new Date().getTime();e||(e=50),E(),he(),V(),X(),I(e);var M=new Date().getTime()-w}le()}typeof Ar<"u"?Ar.exports=Ys:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=Ys);function Ys(e,t){typeof t>"u"&&(t=50);var r=new ml(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var Vs=_e((Cu,Un)=>{var Fn=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,o=1567,a=3784,c=5793,l=2896;function u(){}function f(k,x){for(var C=0,b=[],_,S,A=16;A>0&&!k[A-1];)A--;b.push({children:[],index:0});var B=b[0],P;for(_=0;_<A;_++){for(S=0;S<k[_];S++){for(B=b.pop(),B.children[B.index]=x[C];B.index>0;){if(b.length===0)throw new Error("Could not recreate Huffman Table");B=b.pop()}for(B.index++,b.push(B);b.length<=_;)b.push(P={children:[],index:0}),B.children[B.index]=P.children,B=P;C++}_+1<A&&(b.push(P={children:[],index:0}),B.children[B.index]=P.children,B=P)}return b[0].children}function d(k,x,C,b,_,S,A,B,P,O){var R=C.precision,L=C.samplesPerLine,D=C.scanLines,U=C.mcusPerLine,z=C.progressive,W=C.maxH,N=C.maxV,q=x,he=0,V=0;function X(){if(V>0)return V--,he>>V&1;if(he=k[x++],he==255){var G=k[x++];if(G)throw new Error("unexpected marker: "+(he<<8|G).toString(16))}return V=7,he>>>7}function T(G){for(var J=G,ue;(ue=X())!==null;){if(J=J[ue],typeof J=="number")return J;if(typeof J!="object")throw new Error("invalid huffman sequence")}return null}function v(G){for(var J=0;G>0;){var ue=X();if(ue===null)return;J=J<<1|ue,G--}return J}function F(G){var J=v(G);return J>=1<<G-1?J:J+(-1<<G)+1}function te(G,J){var ue=T(G.huffmanTableDC),Se=ue===0?0:F(ue);J[0]=G.pred+=Se;for(var se=1;se<64;){var de=T(G.huffmanTableAC),be=de&15,pe=de>>4;if(be===0){if(pe<15)break;se+=16;continue}se+=pe;var xe=t[se];J[xe]=F(be),se++}}function ce(G,J){var ue=T(G.huffmanTableDC),Se=ue===0?0:F(ue)<<P;J[0]=G.pred+=Se}function Z(G,J){J[0]|=X()<<P}var re=0;function Q(G,J){if(re>0){re--;return}for(var ue=S,Se=A;ue<=Se;){var se=T(G.huffmanTableAC),de=se&15,be=se>>4;if(de===0){if(be<15){re=v(be)+(1<<be)-1;break}ue+=16;continue}ue+=be;var pe=t[ue];J[pe]=F(de)*(1<<P),ue++}}var $=0,Y;function fe(G,J){for(var ue=S,Se=A,se=0;ue<=Se;){var de=t[ue],be=J[de]<0?-1:1;switch($){case 0:var pe=T(G.huffmanTableAC),xe=pe&15,se=pe>>4;if(xe===0)se<15?(re=v(se)+(1<<se),$=4):(se=16,$=1);else{if(xe!==1)throw new Error("invalid ACn encoding");Y=F(xe),$=se?2:3}continue;case 1:case 2:J[de]?J[de]+=(X()<<P)*be:(se--,se===0&&($=$==2?3:0));break;case 3:J[de]?J[de]+=(X()<<P)*be:(J[de]=Y<<P,$=0);break;case 4:J[de]&&(J[de]+=(X()<<P)*be);break}ue++}$===4&&(re--,re===0&&($=0))}function ie(G,J,ue,Se,se){var de=ue/U|0,be=ue%U,pe=de*G.v+Se,xe=be*G.h+se;G.blocks[pe]===void 0&&O.tolerantDecoding||J(G,G.blocks[pe][xe])}function E(G,J,ue){var Se=ue/G.blocksPerLine|0,se=ue%G.blocksPerLine;G.blocks[Se]===void 0&&O.tolerantDecoding||J(G,G.blocks[Se][se])}var I=b.length,le,w,M,j,H,ee;z?S===0?ee=B===0?ce:Z:ee=B===0?Q:fe:ee=te;var K=0,ne,ae;I==1?ae=b[0].blocksPerLine*b[0].blocksPerColumn:ae=U*C.mcusPerColumn,_||(_=ae);for(var ye,me;K<ae;){for(w=0;w<I;w++)b[w].pred=0;if(re=0,I==1)for(le=b[0],H=0;H<_;H++)E(le,ee,K),K++;else for(H=0;H<_;H++){for(w=0;w<I;w++)for(le=b[w],ye=le.h,me=le.v,M=0;M<me;M++)for(j=0;j<ye;j++)ie(le,ee,K,M,j);if(K++,K===ae)break}if(K===ae)do{if(k[x]===255&&k[x+1]!==0)break;x+=1}while(x<k.length-2);if(V=0,ne=k[x]<<8|k[x+1],ne<65280)throw new Error("marker was not found");if(ne>=65488&&ne<=65495)x+=2;else break}return x-q}function p(k,x){var C=[],b=x.blocksPerLine,_=x.blocksPerColumn,S=b<<3,A=new Int32Array(64),B=new Uint8Array(64);function P(q,he,V){var X=x.quantizationTable,T,v,F,te,ce,Z,re,Q,$,Y=V,fe;for(fe=0;fe<64;fe++)Y[fe]=q[fe]*X[fe];for(fe=0;fe<8;++fe){var ie=8*fe;if(Y[1+ie]==0&&Y[2+ie]==0&&Y[3+ie]==0&&Y[4+ie]==0&&Y[5+ie]==0&&Y[6+ie]==0&&Y[7+ie]==0){$=c*Y[0+ie]+512>>10,Y[0+ie]=$,Y[1+ie]=$,Y[2+ie]=$,Y[3+ie]=$,Y[4+ie]=$,Y[5+ie]=$,Y[6+ie]=$,Y[7+ie]=$;continue}T=c*Y[0+ie]+128>>8,v=c*Y[4+ie]+128>>8,F=Y[2+ie],te=Y[6+ie],ce=l*(Y[1+ie]-Y[7+ie])+128>>8,Q=l*(Y[1+ie]+Y[7+ie])+128>>8,Z=Y[3+ie]<<4,re=Y[5+ie]<<4,$=T-v+1>>1,T=T+v+1>>1,v=$,$=F*a+te*o+128>>8,F=F*o-te*a+128>>8,te=$,$=ce-re+1>>1,ce=ce+re+1>>1,re=$,$=Q+Z+1>>1,Z=Q-Z+1>>1,Q=$,$=T-te+1>>1,T=T+te+1>>1,te=$,$=v-F+1>>1,v=v+F+1>>1,F=$,$=ce*s+Q*i+2048>>12,ce=ce*i-Q*s+2048>>12,Q=$,$=Z*n+re*r+2048>>12,Z=Z*r-re*n+2048>>12,re=$,Y[0+ie]=T+Q,Y[7+ie]=T-Q,Y[1+ie]=v+re,Y[6+ie]=v-re,Y[2+ie]=F+Z,Y[5+ie]=F-Z,Y[3+ie]=te+ce,Y[4+ie]=te-ce}for(fe=0;fe<8;++fe){var E=fe;if(Y[8+E]==0&&Y[16+E]==0&&Y[24+E]==0&&Y[32+E]==0&&Y[40+E]==0&&Y[48+E]==0&&Y[56+E]==0){$=c*V[fe+0]+8192>>14,Y[0+E]=$,Y[8+E]=$,Y[16+E]=$,Y[24+E]=$,Y[32+E]=$,Y[40+E]=$,Y[48+E]=$,Y[56+E]=$;continue}T=c*Y[0+E]+2048>>12,v=c*Y[32+E]+2048>>12,F=Y[16+E],te=Y[48+E],ce=l*(Y[8+E]-Y[56+E])+2048>>12,Q=l*(Y[8+E]+Y[56+E])+2048>>12,Z=Y[24+E],re=Y[40+E],$=T-v+1>>1,T=T+v+1>>1,v=$,$=F*a+te*o+2048>>12,F=F*o-te*a+2048>>12,te=$,$=ce-re+1>>1,ce=ce+re+1>>1,re=$,$=Q+Z+1>>1,Z=Q-Z+1>>1,Q=$,$=T-te+1>>1,T=T+te+1>>1,te=$,$=v-F+1>>1,v=v+F+1>>1,F=$,$=ce*s+Q*i+2048>>12,ce=ce*i-Q*s+2048>>12,Q=$,$=Z*n+re*r+2048>>12,Z=Z*r-re*n+2048>>12,re=$,Y[0+E]=T+Q,Y[56+E]=T-Q,Y[8+E]=v+re,Y[48+E]=v-re,Y[16+E]=F+Z,Y[40+E]=F-Z,Y[24+E]=te+ce,Y[32+E]=te-ce}for(fe=0;fe<64;++fe){var I=128+(Y[fe]+8>>4);he[fe]=I<0?0:I>255?255:I}}y(S*_*8);for(var O,R,L=0;L<_;L++){var D=L<<3;for(O=0;O<8;O++)C.push(new Uint8Array(S));for(var U=0;U<b;U++){P(x.blocks[L][U],B,A);var z=0,W=U<<3;for(R=0;R<8;R++){var N=C[D+R];for(O=0;O<8;O++)N[W+O]=B[z++]}}}return C}function h(k){return k<0?0:k>255?255:k}u.prototype={load:function(x){var C=new XMLHttpRequest;C.open("GET",x,!0),C.responseType="arraybuffer",C.onload=(function(){var b=new Uint8Array(C.response||C.mozResponseArrayBuffer);this.parse(b),this.onload&&this.onload()}).bind(this),C.send(null)},parse:function(x){var C=this.opts.maxResolutionInMP*1e3*1e3,b=0,_=x.length;function S(){var pe=x[b]<<8|x[b+1];return b+=2,pe}function A(){var pe=S(),xe=x.subarray(b,b+pe-2);return b+=xe.length,xe}function B(pe){var xe=1,Me=1,ke,Re;for(Re in pe.components)pe.components.hasOwnProperty(Re)&&(ke=pe.components[Re],xe<ke.h&&(xe=ke.h),Me<ke.v&&(Me=ke.v));var Ze=Math.ceil(pe.samplesPerLine/8/xe),bt=Math.ceil(pe.scanLines/8/Me);for(Re in pe.components)if(pe.components.hasOwnProperty(Re)){ke=pe.components[Re];var _t=Math.ceil(Math.ceil(pe.samplesPerLine/8)*ke.h/xe),Ct=Math.ceil(Math.ceil(pe.scanLines/8)*ke.v/Me),Ut=Ze*ke.h,jt=bt*ke.v,ur=jt*Ut,Gt=[];y(ur*256);for(var $t=0;$t<jt;$t++){for(var zt=[],Ht=0;Ht<Ut;Ht++)zt.push(new Int32Array(64));Gt.push(zt)}ke.blocksPerLine=_t,ke.blocksPerColumn=Ct,ke.blocks=Gt}pe.maxH=xe,pe.maxV=Me,pe.mcusPerLine=Ze,pe.mcusPerColumn=bt}var P=null,O=null,R=null,L,D,U=[],z=[],W=[],N=[],q=S(),he=-1;if(this.comments=[],q!=65496)throw new Error("SOI not found");for(q=S();q!=65497;){var V,X,T;switch(q){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var v=A();if(q===65534){var F=String.fromCharCode.apply(null,v);this.comments.push(F)}q===65504&&v[0]===74&&v[1]===70&&v[2]===73&&v[3]===70&&v[4]===0&&(P={version:{major:v[5],minor:v[6]},densityUnits:v[7],xDensity:v[8]<<8|v[9],yDensity:v[10]<<8|v[11],thumbWidth:v[12],thumbHeight:v[13],thumbData:v.subarray(14,14+3*v[12]*v[13])}),q===65505&&v[0]===69&&v[1]===120&&v[2]===105&&v[3]===102&&v[4]===0&&(this.exifBuffer=v.subarray(5,v.length)),q===65518&&v[0]===65&&v[1]===100&&v[2]===111&&v[3]===98&&v[4]===101&&v[5]===0&&(O={version:v[6],flags0:v[7]<<8|v[8],flags1:v[9]<<8|v[10],transformCode:v[11]});break;case 65499:for(var te=S(),ce=te+b-2;b<ce;){var Z=x[b++];y(256);var re=new Int32Array(64);if(Z>>4===0)for(X=0;X<64;X++){var Q=t[X];re[Q]=x[b++]}else if(Z>>4===1)for(X=0;X<64;X++){var Q=t[X];re[Q]=S()}else throw new Error("DQT: invalid table spec");U[Z&15]=re}break;case 65472:case 65473:case 65474:S(),L={},L.extended=q===65473,L.progressive=q===65474,L.precision=x[b++],L.scanLines=S(),L.samplesPerLine=S(),L.components={},L.componentsOrder=[];var $=L.scanLines*L.samplesPerLine;if($>C){var Y=Math.ceil(($-C)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${Y}MP`)}var fe=x[b++],ie,E=0,I=0;for(V=0;V<fe;V++){ie=x[b];var le=x[b+1]>>4,w=x[b+1]&15,M=x[b+2];if(le<=0||w<=0)throw new Error("Invalid sampling factor, expected values above 0");L.componentsOrder.push(ie),L.components[ie]={h:le,v:w,quantizationIdx:M},b+=3}B(L),z.push(L);break;case 65476:var j=S();for(V=2;V<j;){var H=x[b++],ee=new Uint8Array(16),K=0;for(X=0;X<16;X++,b++)K+=ee[X]=x[b];y(16+K);var ne=new Uint8Array(K);for(X=0;X<K;X++,b++)ne[X]=x[b];V+=17+K,(H>>4===0?N:W)[H&15]=f(ee,ne)}break;case 65501:S(),D=S();break;case 65500:S(),S();break;case 65498:var ae=S(),ye=x[b++],me=[],G;for(V=0;V<ye;V++){G=L.components[x[b++]];var J=x[b++];G.huffmanTableDC=N[J>>4],G.huffmanTableAC=W[J&15],me.push(G)}var ue=x[b++],Se=x[b++],se=x[b++],de=d(x,b,L,me,D,ue,Se,se>>4,se&15,this.opts);b+=de;break;case 65535:x[b]!==255&&b--;break;default:if(x[b-3]==255&&x[b-2]>=192&&x[b-2]<=254){b-=3;break}else if(q===224||q==225){if(he!==-1)throw new Error(`first unknown JPEG marker at offset ${he.toString(16)}, second unknown JPEG marker ${q.toString(16)} at offset ${(b-1).toString(16)}`);he=b-1;let pe=S();if(x[b+pe-2]===255){b+=pe-2;break}}throw new Error("unknown JPEG marker "+q.toString(16))}q=S()}if(z.length!=1)throw new Error("only single frame JPEGs supported");for(var V=0;V<z.length;V++){var be=z[V].components;for(var X in be)be[X].quantizationTable=U[be[X].quantizationIdx],delete be[X].quantizationIdx}this.width=L.samplesPerLine,this.height=L.scanLines,this.jfif=P,this.adobe=O,this.components=[];for(var V=0;V<L.componentsOrder.length;V++){var G=L.components[L.componentsOrder[V]];this.components.push({lines:p(L,G),scaleX:G.h/L.maxH,scaleY:G.v/L.maxV})}},getData:function(x,C){var b=this.width/x,_=this.height/C,S,A,B,P,O,R,L,D,U,z,W=0,N,q,he,V,X,T,v,F,te,ce,Z,re=x*C*this.components.length;y(re);var Q=new Uint8Array(re);switch(this.components.length){case 1:for(S=this.components[0],z=0;z<C;z++)for(O=S.lines[0|z*S.scaleY*_],U=0;U<x;U++)N=O[0|U*S.scaleX*b],Q[W++]=N;break;case 2:for(S=this.components[0],A=this.components[1],z=0;z<C;z++)for(O=S.lines[0|z*S.scaleY*_],R=A.lines[0|z*A.scaleY*_],U=0;U<x;U++)N=O[0|U*S.scaleX*b],Q[W++]=N,N=R[0|U*A.scaleX*b],Q[W++]=N;break;case 3:for(Z=!0,this.adobe&&this.adobe.transformCode?Z=!0:typeof this.opts.colorTransform<"u"&&(Z=!!this.opts.colorTransform),S=this.components[0],A=this.components[1],B=this.components[2],z=0;z<C;z++)for(O=S.lines[0|z*S.scaleY*_],R=A.lines[0|z*A.scaleY*_],L=B.lines[0|z*B.scaleY*_],U=0;U<x;U++)Z?(N=O[0|U*S.scaleX*b],q=R[0|U*A.scaleX*b],he=L[0|U*B.scaleX*b],F=h(N+1.402*(he-128)),te=h(N-.3441363*(q-128)-.71413636*(he-128)),ce=h(N+1.772*(q-128))):(F=O[0|U*S.scaleX*b],te=R[0|U*A.scaleX*b],ce=L[0|U*B.scaleX*b]),Q[W++]=F,Q[W++]=te,Q[W++]=ce;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(Z=!1,this.adobe&&this.adobe.transformCode?Z=!0:typeof this.opts.colorTransform<"u"&&(Z=!!this.opts.colorTransform),S=this.components[0],A=this.components[1],B=this.components[2],P=this.components[3],z=0;z<C;z++)for(O=S.lines[0|z*S.scaleY*_],R=A.lines[0|z*A.scaleY*_],L=B.lines[0|z*B.scaleY*_],D=P.lines[0|z*P.scaleY*_],U=0;U<x;U++)Z?(N=O[0|U*S.scaleX*b],q=R[0|U*A.scaleX*b],he=L[0|U*B.scaleX*b],V=D[0|U*P.scaleX*b],X=255-h(N+1.402*(he-128)),T=255-h(N-.3441363*(q-128)-.71413636*(he-128)),v=255-h(N+1.772*(q-128))):(X=O[0|U*S.scaleX*b],T=R[0|U*A.scaleX*b],v=L[0|U*B.scaleX*b],V=D[0|U*P.scaleX*b]),Q[W++]=255-X,Q[W++]=255-T,Q[W++]=255-v,Q[W++]=255-V;break;default:throw new Error("Unsupported color mode")}return Q},copyToImageData:function(x,C){var b=x.width,_=x.height,S=x.data,A=this.getData(b,_),B=0,P=0,O,R,L,D,U,z,W,N,q;switch(this.components.length){case 1:for(R=0;R<_;R++)for(O=0;O<b;O++)L=A[B++],S[P++]=L,S[P++]=L,S[P++]=L,C&&(S[P++]=255);break;case 3:for(R=0;R<_;R++)for(O=0;O<b;O++)W=A[B++],N=A[B++],q=A[B++],S[P++]=W,S[P++]=N,S[P++]=q,C&&(S[P++]=255);break;case 4:for(R=0;R<_;R++)for(O=0;O<b;O++)U=A[B++],z=A[B++],L=A[B++],D=A[B++],W=255-h(U*(1-D/255)+D),N=255-h(z*(1-D/255)+D),q=255-h(L*(1-D/255)+D),S[P++]=W,S[P++]=N,S[P++]=q,C&&(S[P++]=255);break;default:throw new Error("Unsupported color mode")}}};var g=0,m=0;function y(k=0){var x=g+k;if(x>m){var C=Math.ceil((x-m)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${C}MB`)}g=x}return u.resetMaxMemoryUsage=function(k){g=0,m=k},u.getBytesAllocated=function(){return g},u.requestMemoryAllocation=y,u})();typeof Un<"u"?Un.exports=Ks:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=Ks);function Ks(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new Fn;s.opts=n,Fn.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var o=n.formatAsRGBA?4:3,a=s.width*s.height*o;try{Fn.requestMemoryAllocation(a);var c={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(a):Buffer.alloc(a)};s.comments.length>0&&(c.comments=s.comments)}catch(l){throw l instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+a):l instanceof ReferenceError&&l.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):l}return s.copyToImageData(c,n.formatAsRGBA),c}});var Js=_e((Tu,Xs)=>{var yl=Ws(),xl=Vs();Xs.exports={encode:yl,decode:xl}});var Qs=_e(jn=>{"use strict";function bl(e,t,r,s){var i=0,s=s===void 0?{}:s,o=s.loop===void 0?null:s.loop,a=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function c(m){var y=m.length;if(y<2||y>256||y&y-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return y}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var l=0,u=0;if(a!==null){for(var f=c(a);f>>=1;)++l;if(f=1<<l,--l,s.background!==void 0){if(u=s.background,u>=f)throw new Error("Background index out of range.");if(u===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(a!==null?128:0)|l,e[i++]=u,e[i++]=0,a!==null)for(var d=0,p=a.length;d<p;++d){var h=a[d];e[i++]=h>>16&255,e[i++]=h>>8&255,e[i++]=h&255}if(o!==null){if(o<0||o>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=o&255,e[i++]=o>>8&255,e[i++]=0}var g=!1;this.addFrame=function(m,y,k,x,C,b){if(g===!0&&(--i,g=!1),b=b===void 0?{}:b,m<0||y<0||m>65535||y>65535)throw new Error("x/y invalid.");if(k<=0||x<=0||k>65535||x>65535)throw new Error("Width/Height invalid.");if(C.length<k*x)throw new Error("Not enough pixels for the frame size.");var _=!0,S=b.palette;if(S==null&&(_=!1,S=a),S==null)throw new Error("Must supply either a local or global palette.");for(var A=c(S),B=0;A>>=1;)++B;A=1<<B;var P=b.delay===void 0?0:b.delay,O=b.disposal===void 0?0:b.disposal;if(O<0||O>3)throw new Error("Disposal out of range.");var R=!1,L=0;if(b.transparent!==void 0&&b.transparent!==null&&(R=!0,L=b.transparent,L<0||L>=A))throw new Error("Transparent color index.");if((O!==0||R||P!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=O<<2|(R===!0?1:0),e[i++]=P&255,e[i++]=P>>8&255,e[i++]=L,e[i++]=0),e[i++]=44,e[i++]=m&255,e[i++]=m>>8&255,e[i++]=y&255,e[i++]=y>>8&255,e[i++]=k&255,e[i++]=k>>8&255,e[i++]=x&255,e[i++]=x>>8&255,e[i++]=_===!0?128|B-1:0,_===!0)for(var D=0,U=S.length;D<U;++D){var z=S[D];e[i++]=z>>16&255,e[i++]=z>>8&255,e[i++]=z&255}return i=wl(e,i,B<2?2:B,C),i},this.end=function(){return g===!1&&(e[i++]=59,g=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(m){e=m},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(m){i=m}}function wl(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,o=s-1,a=s+1,c=a+1,l=r+1,u=0,f=0;function d(b){for(;u>=b;)e[t++]=f&255,f>>=8,u-=8,t===i+256&&(e[i]=255,i=t++)}function p(b){f|=b<<u,u+=l,d(8)}var h=n[0]&o,g={};p(s);for(var m=1,y=n.length;m<y;++m){var k=n[m]&o,x=h<<8|k,C=g[x];if(C===void 0){for(f|=h<<u,u+=l;u>=8;)e[t++]=f&255,f>>=8,u-=8,t===i+256&&(e[i]=255,i=t++);c===4096?(p(s),c=a+1,l=r+1,g={}):(c>=1<<l&&++l,g[x]=c++),h=k}else h=C}return p(h),p(a),d(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function vl(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,o=i&7,a=1<<o+1,c=e[t++];e[t++];var l=null,u=null;s&&(l=t,u=a,t+=a*3);var f=!0,d=[],p=0,h=null,g=0,m=null;for(this.width=r,this.height=n;f&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,m=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var y=e[t++];if(!(y>=0))throw Error("Invalid block size");if(y===0)break;t+=y}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var k=e[t++];p=e[t++]|e[t++]<<8,h=e[t++],(k&1)===0&&(h=null),g=k>>2&7,t++;break;case 254:for(;;){var y=e[t++];if(!(y>=0))throw Error("Invalid block size");if(y===0)break;t+=y}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var x=e[t++]|e[t++]<<8,C=e[t++]|e[t++]<<8,b=e[t++]|e[t++]<<8,_=e[t++]|e[t++]<<8,S=e[t++],A=S>>7,B=S>>6&1,P=S&7,O=1<<P+1,R=l,L=u,D=!1;if(A){var D=!0;R=t,L=O,t+=O*3}var U=t;for(t++;;){var y=e[t++];if(!(y>=0))throw Error("Invalid block size");if(y===0)break;t+=y}d.push({x,y:C,width:b,height:_,has_local_palette:D,palette_offset:R,palette_size:L,data_offset:U,data_length:t-U,transparent_index:h,interlaced:!!B,delay:p,disposal:g});break;case 59:f=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return d.length},this.loopCount=function(){return m},this.frameInfo=function(z){if(z<0||z>=d.length)throw new Error("Frame index out of range.");return d[z]},this.decodeAndBlitFrameBGRA=function(z,W){var N=this.frameInfo(z),q=N.width*N.height,he=new Uint8Array(q);Zs(e,N.data_offset,he,q);var V=N.palette_offset,X=N.transparent_index;X===null&&(X=256);var T=N.width,v=r-T,F=T,te=(N.y*r+N.x)*4,ce=((N.y+N.height)*r+N.x)*4,Z=te,re=v*4;N.interlaced===!0&&(re+=r*4*7);for(var Q=8,$=0,Y=he.length;$<Y;++$){var fe=he[$];if(F===0&&(Z+=re,F=T,Z>=ce&&(re=v*4+r*4*(Q-1),Z=te+(T+v)*(Q<<1),Q>>=1)),fe===X)Z+=4;else{var ie=e[V+fe*3],E=e[V+fe*3+1],I=e[V+fe*3+2];W[Z++]=I,W[Z++]=E,W[Z++]=ie,W[Z++]=255}--F}},this.decodeAndBlitFrameRGBA=function(z,W){var N=this.frameInfo(z),q=N.width*N.height,he=new Uint8Array(q);Zs(e,N.data_offset,he,q);var V=N.palette_offset,X=N.transparent_index;X===null&&(X=256);var T=N.width,v=r-T,F=T,te=(N.y*r+N.x)*4,ce=((N.y+N.height)*r+N.x)*4,Z=te,re=v*4;N.interlaced===!0&&(re+=r*4*7);for(var Q=8,$=0,Y=he.length;$<Y;++$){var fe=he[$];if(F===0&&(Z+=re,F=T,Z>=ce&&(re=v*4+r*4*(Q-1),Z=te+(T+v)*(Q<<1),Q>>=1)),fe===X)Z+=4;else{var ie=e[V+fe*3],E=e[V+fe*3+1],I=e[V+fe*3+2];W[Z++]=ie,W[Z++]=E,W[Z++]=I,W[Z++]=255}--F}}}function Zs(e,t,r,n){for(var i=e[t++],s=1<<i,o=s+1,a=o+1,c=i+1,l=(1<<c)-1,u=0,f=0,d=0,p=e[t++],h=new Int32Array(4096),g=null;;){for(;u<16&&p!==0;)f|=e[t++]<<u,u+=8,p===1?p=e[t++]:--p;if(u<c)break;var m=f&l;if(f>>=c,u-=c,m===s){a=o+1,c=i+1,l=(1<<c)-1,g=null;continue}else if(m===o)break;for(var y=m<a?m:g,k=0,x=y;x>s;)x=h[x]>>8,++k;var C=x,b=d+k+(y!==m?1:0);if(b>n){console.log("Warning, gif stream longer than expected.");return}r[d++]=C,d+=k;var _=d;for(y!==m&&(r[d++]=C),x=y;k--;)x=h[x],r[--_]=x&255,x>>=8;g!==null&&a<4096&&(h[a++]=g<<8|C,a>=l+1&&c<12&&(++c,l=l<<1|1)),g=m}return d!==n&&console.log("Warning, gif stream shorter than expected."),r}try{jn.GifWriter=bl,jn.GifReader=vl}catch{}});import oe from"node:fs";import ti from"node:os";import ge from"node:path";import{fileURLToPath as bf}from"node:url";var yr=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],gr=new Map;for(let e of yr){gr.set(e.key.toLowerCase(),e.key),gr.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)gr.set(t.toLowerCase(),e.key)}function mr(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function qe(e){let t=mr(e);if(t!=="auto")return t;let r=mr(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function qt(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return t?gr.get(t.toLowerCase())||t.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}function bi(e="en"){return yr.map(t=>e==="zh"?t.zh:t.en)}function Xr(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var pa=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function wi(e){let t=String(e||"").trim();return pa.find(r=>r.envName===t)||null}import Jr from"node:fs";import ga from"node:path";function nt(e){let t=ga.resolve(String(e||""));try{return typeof Jr.realpathSync.native=="function"?Jr.realpathSync.native(t):Jr.realpathSync(t)}catch{return t}}function Zr(e,t){let r=nt(e),n=nt(t);return process.platform==="win32"?r.toLowerCase()===n.toLowerCase():r===n}function vi(e,t="./dist/hook.mjs",r=process.platform){let n=String(e||"node").trim()||"node",i=String(t||"").trim();if(/[\r\n\0]/.test(n)||/[\r\n\0]/.test(i))throw new Error("Shell command must not contain control characters (CR, LF, or NUL)");if(r==="win32"){if(/^[A-Za-z0-9_.:\\/-]+$/.test(n))return i?`${n} ${i}`:n;if(n.includes('"'))throw new Error("Windows Node executable path must not contain double quotes");let o=`"${n.replace(/%/g,'"^%"')}"`,c=/[&<>()@^|%;,=]/.test(n)||!n.includes(" ")||i.includes('"')?`@${o}`:o;return i?`${c} ${i}`:c}let s=/^[A-Za-z0-9_./:@+-]+$/.test(n)?n:`'${n.replace(/'/g,"'\\''")}'`;return i?`${s} ${i}`:s}var Qr="1.2.1";import br from"node:crypto";import we from"node:fs";import Pa from"node:os";import Ee from"node:path";import{pathToFileURL as Oa}from"node:url";import Si from"node:crypto";import Ce from"node:fs";import ki from"node:path";function Ei(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function ma(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Oe(e,t,{maxRetries:r=10,retryBaseMs:n=35}={}){Ce.mkdirSync(ki.dirname(e),{recursive:!0});let i=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;Ce.writeFileSync(i,t);let s=Math.max(1,Number(r)||1),o=Math.max(5,Number(n)||35),a=null;for(let c=0;c<s;c++)try{Ce.renameSync(i,e),a=null;break}catch(l){if(a=l,l&&(l.code==="EPERM"||l.code==="EBUSY"||l.code==="EACCES")){Ei(o*(c+1));continue}break}if(a){try{Ce.unlinkSync(i)}catch{}throw a}}function ya(e){let t=String(e||""),r=t.indexOf(`
`);if(r<0)return{complete:!1,ownerPid:0};let n=t.slice(0,r).replace(/\r$/,""),i=Number.parseInt(n,10),s=/^\d+$/.test(n)&&Number.isInteger(i)&&i>0;return{complete:s&&t.split(`
`).length>=3,ownerPid:s?i:0}}function Ai(e,t){let r=Buffer.from(t,"utf8"),n=Ce.writeSync(e,r,0,r.length);if(n!==r.length){let i=new Error(`Short lock write (${n}/${r.length} bytes)`);throw i.code="ESHORTWRITE",i}}function _i(e){let t=Ce.statSync(e),r=Date.now()-t.mtimeMs,n;try{n=Ce.readFileSync(e,"utf8")}catch{return!1}let i=ya(n),s=i.ownerPid>0,o=s&&ma(i.ownerPid),a=r>250||i.complete&&r<-1e3,c=s&&!o&&a,l=!s&&(r>15e3||r<-15e3);return c||l||!o&&r>12e4}function xa(e){let t=`${e}.gc`,r=null,n=`${process.pid}-${Date.now()}-${Si.randomBytes(3).toString("hex")}`;try{r=Ce.openSync(t,"wx");try{Ai(r,`${n}
`)}catch{try{Ce.closeSync(r)}catch{}r=null;try{Ce.unlinkSync(t)}catch{}return!1}try{if(_i(e))return Ce.unlinkSync(e),!0}catch{}return!1}catch(i){if(i?.code==="EEXIST")try{let s=Date.now()-Ce.statSync(t).mtimeMs;(s>5e3||s<-5e3)&&Ce.unlinkSync(t)}catch{}return!1}finally{if(r!==null){try{Ce.closeSync(r)}catch{}r=null;try{Ce.readFileSync(t,"utf8").includes(n)&&Ce.unlinkSync(t)}catch{}}}}function Ue(e,t,{timeoutMs:r=8e3,retryMs:n=25}={}){Ce.mkdirSync(ki.dirname(e),{recursive:!0});let i=`${process.pid}-${Date.now()}-${Si.randomBytes(4).toString("hex")}`,s=Math.max(5,Number(n)||25),o=null,a=performance.now()+r;for(;o===null;){let c=null;try{c=Ce.openSync(e,"wx");try{Ai(c,`${process.pid}
${Date.now()}
${i}
`)}catch(l){try{Ce.closeSync(c)}catch{}try{Ce.unlinkSync(e)}catch{}throw l}o=c}catch(l){if(l?.code!=="EEXIST")throw l;try{if(_i(e)&&xa(e))continue}catch{}if(performance.now()>a){let u=new Error("Library lock timed out; please retry");throw u.code="ELOCKTIMEOUT",u}Ei(s)}}try{return t()}finally{try{Ce.closeSync(o)}catch{}try{Ce.readFileSync(e,"utf8").includes(i)&&Ce.unlinkSync(e)}catch{}}}import ba from"node:fs";import Ti from"node:path";var Ii=1,wa="usage-state.json",va=".usage.lock";var Mi=24;var $f=7200*1e3,zf=10080*60*1e3,Li=Object.freeze(["boost","normal","dampen","manual_only"]),Sa=Object.freeze(["relaxed","balanced","strict"]),Hf=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),Yf=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),qf=Object.freeze({relaxed:10,balanced:8,strict:4});function ze(e){let t=String(e||"").trim().toLowerCase();return Li.includes(t)?t:"normal"}function ft(e){return Li.includes(String(e||"").trim().toLowerCase())}function Pi(e){let t=String(e||"").trim().toLowerCase();return Sa.includes(t)?t:"balanced"}function Qe(){return{schemaVersion:Ii,globalTau:0,totalExp:0,items:{},sessions:{}}}var ka=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function We(e,t=1/0){let r=Number(e);return!Number.isFinite(r)||r<=0?0:Math.min(t,r)}function Ea(e,t=0){let r=We(t);if(!e||typeof e!="object"||Array.isArray(e))return{fSent:0,fExp:0,fEcho:0,lastTau:r,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let n=Number(e.lastTau),i=Number(e.lastSentTau);return{fSent:We(e.fSent,4.5),fExp:We(e.fExp,3),fEcho:We(e.fEcho,2),lastTau:e.lastTau===void 0?r:Number.isFinite(n)&&n>=0?n:r,lastTs:We(e.lastTs),lastSentTau:Number.isFinite(i)&&i>=0?i:-1,lastSentTs:We(e.lastSentTs),expTotal:We(e.expTotal),userSent:We(e.userSent),aiSentTotal:We(e.aiSentTotal),muteUntilMs:We(e.muteUntilMs)}}function en(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=0}function Aa(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=-1}var _a=new Set(["__proto__","constructor","prototype"]);function Ci(e){return typeof e=="string"&&e.length>0&&!_a.has(e)}function Ca(e){if(!e||typeof e!="object"||Array.isArray(e))return Qe();let t=We(e.globalTau),r=We(e.totalExp),n={};if(e.items&&typeof e.items=="object"&&!Array.isArray(e.items))for(let[s,o]of Object.entries(e.items))Ci(s)&&o&&typeof o=="object"&&!Array.isArray(o)&&(n[s]=Ea(o,t));let i={};if(e.sessions&&typeof e.sessions=="object"&&!Array.isArray(e.sessions))for(let[s,o]of Object.entries(e.sessions))Ci(s)&&o&&typeof o=="object"&&!Array.isArray(o)&&(i[s]={...o});return{schemaVersion:Ii,globalTau:t,totalExp:r,items:n,sessions:i}}function Oi(e){return Ti.join(e,wa)}function Ta(e){return Ti.join(e,va)}function Ia(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function Ma(e){for(let t=0;t<3;t++)try{return{exists:!0,ioError:null,raw:ba.readFileSync(e,"utf8")}}catch(r){if(r?.code==="ENOENT")return{exists:!1,ioError:null,raw:null};if(r&&(r.code==="EBUSY"||r.code==="EPERM"||r.code==="EACCES")&&t<2){Ia(20*(t+1));continue}return{exists:!0,ioError:r,raw:null}}return{exists:!0,ioError:new Error("Unable to read usage-state.json"),raw:null}}function tn(e){let t=Oi(e),r=Ma(t);if(!r.exists)return{exists:!1,corrupted:!1,ioError:!1,state:Qe()};if(r.ioError)return{exists:!0,corrupted:!1,ioError:!0,error:r.ioError,state:Qe()};try{let n=JSON.parse(r.raw);if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,ioError:!1,state:Qe()};if(n.items!==void 0&&(typeof n.items!="object"||n.items===null||Array.isArray(n.items))||n.sessions!==void 0&&(typeof n.sessions!="object"||n.sessions===null||Array.isArray(n.sessions))||!en(n.globalTau)||!en(n.totalExp))return{exists:!0,corrupted:!0,ioError:!1,state:Qe()};if(n.items)for(let i of Object.values(n.items)){if(!i||typeof i!="object"||Array.isArray(i))return{exists:!0,corrupted:!0,ioError:!1,state:Qe()};for(let s of ka)if(!en(i[s]))return{exists:!0,corrupted:!0,ioError:!1,state:Qe()};if(!Aa(i.lastSentTau))return{exists:!0,corrupted:!0,ioError:!1,state:Qe()}}return{exists:!0,corrupted:!1,ioError:!1,state:Ca(n)}}catch{return{exists:!0,corrupted:!0,ioError:!1,state:Qe()}}}function La(e,t=Mi){if(!e||typeof e!="object")return;let r=Object.keys(e);if(r.length<=t)return;r.sort((i,s)=>(Number(e[i]?.ts)||0)-(Number(e[s]?.ts)||0));let n=r.length-t;for(let i=0;i<n;i++)delete e[r[i]]}function Wt(e,t,{timeoutMs:r=400,resetOnCorrupt:n=!1}={}){let i=Oi(e),s=t===null,o=s?null:t instanceof Set?t:new Set(t||[]),a=Ta(e);try{return Ue(a,()=>{let c=tn(e);if(!c.exists)return{pruned:0,sessionPruned:0,resetCorrupted:!1};if(c.ioError)return{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedIoError:!0};if(c.corrupted)return n?(Oe(i,JSON.stringify(Qe())),{pruned:0,sessionPruned:0,resetCorrupted:!0}):{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedCorrupted:!0};if(s)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let l=c.state,u=0;for(let p of Object.keys(l.items||{}))o.has(p)||(delete l.items[p],u++);let f=!1,d=0;for(let p of Object.values(l.sessions||{}))if(!(!p||typeof p!="object")){for(let h of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(p[h])){let g=p[h].filter(m=>o.has(m));g.length!==p[h].length&&(d+=p[h].length-g.length,p[h]=g,f=!0)}}return(u>0||f)&&(La(l.sessions,Mi),Oe(i,JSON.stringify(l))),{pruned:u,sessionPruned:d,resetCorrupted:!1}},{timeoutMs:r,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var Bi=1,vt=8*1024*1024,st=64*1024*1024,ut=512,Ba=80;var Da=new Set(["newest","popular","pending","oldest","name"]);function rn(e){let t=String(e||"").trim().toLowerCase();return Da.has(t)?t:"newest"}var nn=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",sortBy:"newest",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function It(e,t){let r=String(e??"");return r.length<=t?r:Array.from(r).slice(0,t).join("")}function sn(e){if(!e||typeof e!="object"||Array.isArray(e))return{};let t={},r=i=>It(String(i??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),32),n=0;for(let[i,s]of Object.entries(e)){if(n>=64)break;let o=It(String(i??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),48);if(!(!o||o==="__proto__"||o==="constructor"||o==="prototype")){if(Array.isArray(s))if(s.some(a=>Array.isArray(a))){let a=[];for(let c of s){if(a.length>=8)break;if(!Array.isArray(c))continue;let l=[];for(let u of c){if(l.length>=12)break;let f=r(u);f&&!l.includes(f)&&l.push(f)}l.length>0&&a.push(l)}a.length>0&&(t[o]=a,n++)}else{let a=[];for(let c of s){if(a.length>=24)break;let l=r(c);l&&!a.includes(l)&&a.push(l)}a.length>0&&(t[o]=a,n++)}else if(typeof s=="string"){let a=s.split(/[,，、\s]+/).map(r).filter(Boolean).slice(0,24);a.length>0&&(t[o]=Array.from(new Set(a)),n++)}}}return t}var Na={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Ra=Buffer.from([137,80,78,71,13,10,26,10]);function wt(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function Di(e){return e.endsWith(".tmp")||e.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(e)}function dt(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||Ee.join(Pa.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return Ee.resolve(t)}function et(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(Ra)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function an(e){return Na[e]||"application/octet-stream"}function Tt(e){let t=wt(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?It(t,32).trim():t}var Fa=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function xr(e,{stripFormatNoise:t=!1}={}){let r=It(String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim(),500);if(!t||!r)return r;let n=r.split(/[\s,，、/+|]+/).filter(i=>i&&!Fa.test(i));return n.length>0?n.join(" "):r}var Ua=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function it(e,{stripPlaceholders:t=!1}={}){let r=It(String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),Ba);return t&&Ua.test(r)?"":r}function cn(e){let t=String(e||"").trim().toLowerCase();return t==="high"||t==="edgy"||t==="safe"?t:"safe"}function ja(e){let t=cn(e);return t==="high"?"manual_only":t==="edgy"?"dampen":"normal"}function wr(e){return br.createHash("sha256").update(e).digest("hex")}function on(e,t){let r=Tt(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=It(r,Math.max(1,32-i.length)).trim()+i;if(!e(s.toLowerCase()))return s}return`stk_${br.randomBytes(4).toString("hex")}`}var St=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=dt(t),this.indexPath=Ee.join(this.dataDir,"library.json"),this.fingerprintsPath=Ee.join(this.dataDir,"fingerprints.json"),this.mediaDir=Ee.join(this.dataDir,"media"),this.batchesDir=Ee.join(this.dataDir,"batches"),this.exportsDir=Ee.join(this.dataDir,"exports"),this.lockPath=Ee.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){we.mkdirSync(this.mediaDir,{recursive:!0}),we.mkdirSync(this.batchesDir,{recursive:!0}),we.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:Bi,updatedAt:new Date().toISOString(),prefs:{...nn,customAliases:{}},stickers:[]}}getPrefs({fresh:t=!1}={}){let r=this.readIndex({fresh:t}).prefs||{};return{...nn,...r,sortBy:rn(r.sortBy),customAliases:sn(r.customAliases)}}savePrefs(t={}){return Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=sn(r.prefs?.customAliases),i={...nn,...r.prefs||{},...t};return t.lang!==void 0&&(i.lang=mr(t.lang)),t.sortBy!==void 0?i.sortBy=rn(t.sortBy):i.sortBy=rn(i.sortBy),t.autoTagGuided!==void 0&&(i.autoTagGuided=!!t.autoTagGuided),t.aiCooldownLevel!==void 0&&(i.aiCooldownLevel=Pi(t.aiCooldownLevel)),i.customAliases=t.customAliases!==void 0?sn(t.customAliases):n,r.prefs=i,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1){let i=new Map,s=new Map,o=new Map,a={},c=0,l=0,u=0,f=0;for(let d of t.stickers)i.set(d.id,d),s.set(d.name,d),d.hash&&!o.has(d.hash)&&o.set(d.hash,d),a[d.category]=(a[d.category]||0)+1,d.animated&&c++,d.annotated&&l++,d.pendingTag&&!d.annotated&&u++,d.pinned&&f++;return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,doc:t,byId:i,byName:s,byHash:o,stats:{total:t.stickers.length,animated:c,annotated:l,pendingTag:u,pinned:f,categories:a}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=we.statSync(this.indexPath)}catch(s){if(s&&s.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${s?.code||s?.message}); refusing to overwrite existing data`)}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size)return this._cache.checkedAt=r,this._cache;let i;try{i=JSON.parse(we.readFileSync(this.indexPath,"utf8"))}catch(s){throw new Error(`Corrupted or unreadable library.json (${s?.message||s}); refusing to overwrite existing data`)}if(!i||!Array.isArray(i.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(i,n.mtimeMs,n.size)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=Bi,t.updatedAt=new Date().toISOString();let r=JSON.stringify(t,null,2);try{Oe(this.indexPath,r)}catch(s){throw this._cache=null,s}let n=Date.now(),i=Buffer.byteLength(r,"utf8");try{let s=we.statSync(this.indexPath);n=s.mtimeMs,i=s.size}catch{}this._rebuildCache(t,n,i)}readFingerprints(){if(!we.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(we.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[o,a]of Object.entries(i))o.startsWith("_")||(s[o]=a);r[n]=s}Oe(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=Ee.resolve(this.mediaDir,this._safeMediaFilename(t)),n=Ee.relative(this.mediaDir,r);if(!n||n.startsWith("..")||Ee.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return Oa(this.mediaPathFor(t)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll({fresh:t=!1}={}){return this._loadCache(t).doc.stickers}getById(t,{fresh:r=!1}={}){let n=this._loadCache(r).byId.get(t)||null;return n||r?n:this._loadCache(!0).byId.get(t)||null}getByName(t,{fresh:r=!1}={}){let n=wt(t),i=this._loadCache(r).byName.get(n)||null;return i||r?i:this._loadCache(!0).byName.get(n)||null}getByHash(t){return this._loadCache().byHash.get(t)||null}readMediaBytes(t){let r=this.mediaPathFor(t);if(!we.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return we.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null){if(r.length===0)return!1;let i=new Set(t.map(c=>`${c.hash}.${c.ext}`)),s=new Set(t.map(c=>c.hash)),o=n||this.readFingerprints(),a=!1;for(let c of r){let l="";try{l=this._safeMediaFilename(c)}catch{continue}if(!i.has(l)){this._evictMediaLru(l);try{we.unlinkSync(this.mediaPathFor(c))}catch{}}c.hash&&!s.has(c.hash)&&o[c.hash]&&(delete o[c.hash],a=!0)}if(!n&&a)try{this.writeFingerprints(o)}catch{}return a}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${an(t.ext)};base64,${i.toString("base64")}`,o=s.length,a=32*1024*1024;if(o<4*1024*1024){for(;(this._mediaLruBytes+o>a||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=o}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,lore:t.lore||"",ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,aiPolicy:ze(t.aiPolicy),useCount:Number(t.useCount||0),createdAt:t.createdAt||"",updatedAt:t.updatedAt||"",token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return on(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],errors:[]}:Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let g of r.stickers)n.set(g.name.toLowerCase(),g),i.add(g.id),g.hash&&!s.has(g.hash)&&s.set(g.hash,g);let o=this.readFingerprints(),a=!1,c=[],l=[],u=[],f=Date.now(),d=0;for(let g of t)try{let{name:m,category:y="\u65E5\u5E38\u53CD\u5E94",keywords:k="",lore:x="",aiPolicy:C,buffer:b,meta:_={},annotated:S=!1,pendingTag:A=!1,dedupeByHash:B=!0,autoRename:P=!0}=g;if(!Buffer.isBuffer(b)||b.length===0)throw new Error("Image buffer is empty");if(b.length>vt)throw new Error(`Sticker exceeds maximum size of ${Math.round(vt/1024/1024)} MiB`);let O=_.ext||et(b);if(!O)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let R=g.hash||wr(b);if(B&&s.has(R)){l.push(s.get(R));continue}let L=Tt(m||(P?`sticker_${R.slice(0,6)}`:"")),D=n.get(L.toLowerCase());if(D){if(!P){if(D.hash===R){l.push(D);continue}throw new Error(`Sticker name "${L}" already exists`)}L=on(he=>n.has(he),L)}let U=Ee.join(this.mediaDir,`${R}.${O}`);we.existsSync(U)||Oe(U,b);let z=`stk_${R.slice(0,12)}`;i.has(z)&&(z=`stk_${R.slice(0,8)}_${br.randomBytes(2).toString("hex")}`);let W=it(x),N=C!==void 0&&ft(C)?ze(C):"normal",q={id:z,name:L,category:qt(y||"\u65E5\u5E38\u53CD\u5E94"),keywords:xr(k),...W?{lore:W}:{},...N!=="normal"?{aiPolicy:N}:{},hash:R,dhash:_.dhash||null,ext:O,animated:!!(_.animated??O==="gif"),width:Number(_.width||0),height:Number(_.height||0),bytes:b.length,annotated:!!S,pendingTag:!!A,pinned:!1,useCount:0,createdAt:new Date(f+d).toISOString(),updatedAt:new Date(f+d).toISOString()};d++,r.stickers.push(q),n.set(L.toLowerCase(),q),i.add(z),s.set(R,q),c.push(q),_.fingerprint&&(o[R]=_.fingerprint,a=!0)}catch(m){u.push(m.message)}let p=[],h=[];if(c.length>0){let g=new Set(c.map(y=>y.id)),m=[];for(let y of r.stickers)y.isStarter&&!y.pinned&&!y.annotated&&!g.has(y.id)?p.push(y):m.push(y);p.length>0&&(r.stickers=m),this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,p,o)&&(a=!0),p.length>0&&Wt(this.dataDir,new Set(r.stickers.map(y=>y.id)))}if(a)try{this.writeFingerprints(o)}catch(g){h.push(`Failed to persist fingerprints cache: ${g?.message||g}`)}return{added:c,duplicates:l,errors:u,...h.length>0?{warnings:h}:{},removedStarter:p.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,lore:s,annotated:o,pendingTag:a,aiPolicy:c,promoteAnnotatedOnMetaDiff:l=!1}={}){return Ue(this.lockPath,()=>{let u=this.readIndex({fresh:!0}),f=wt(t),d=this._findByKey(u.stickers,f);if(!d)throw new Error(`Sticker not found: "${f}"`);let p=d.name;if(c!==void 0&&!ft(c))throw new Error(`Invalid aiPolicy: "${c}"`);let h=d.name;if(r!==void 0&&String(r).trim()&&(h=Tt(r),h.toLowerCase()!==d.name.toLowerCase()&&u.stickers.some(L=>L.id!==d.id&&L.name.toLowerCase()===h.toLowerCase())))throw new Error(`Sticker name "${h}" already exists`);let g=h!==d.name,m=n!==void 0?qt(n):d.category,y=n!==void 0&&m!==qt(d.category||"\u65E5\u5E38\u53CD\u5E94"),k=i!==void 0?xr(i):d.keywords,x=i!==void 0&&k!==xr(d.keywords||""),C=s!==void 0?it(s):void 0,b=s!==void 0&&C!==it(d.lore||""),_=c!==void 0&&ze(c)!==ze(d.aiPolicy),S=g||y||x||b,A=r!==void 0||n!==void 0||i!==void 0||s!==void 0,B=l?A&&(S||!_):A,P=s!==void 0?C:it(d.lore||""),O=!!d.pendingTag&&!d.annotated&&o===void 0&&a===void 0&&!k&&(i===void 0&&s===void 0||!P&&g&&!y&&!x&&!b);if(d.name=h,d.category=m,d.keywords=k,s!==void 0&&(C?d.lore=C:delete d.lore),c!==void 0){let L=ze(c);L==="normal"?delete d.aiPolicy:d.aiPolicy=L}let R=o!==void 0?!!o:B&&!O?!0:void 0;return R!==void 0&&(d.annotated=R),a!==void 0?d.pendingTag=!!a:!O&&B&&(k.length>0||R===!0)&&(d.pendingTag=!1),d.updatedAt=new Date().toISOString(),this._writeIndex(u),{oldName:p,sticker:d}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:Ue(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=0,a=[],c={manual_only:[],dampen:[]};for(let l of t){let u=wt(l?.id||l?.name),f=this._findByKey(s.stickers,u);if(!f){a.push(`Sticker not found: ${u}`);continue}if(!(n&&(!f.pendingTag||f.annotated||i&&Object.prototype.hasOwnProperty.call(i,f.id)&&(f.updatedAt||"")!==i[f.id])))try{let d=l.name&&String(l.name).trim()?Tt(l.name):"",p=l.keywords!==void 0?xr(l.keywords,{stripFormatNoise:!r}):void 0;if(n&&(!d||!p)){a.push(`${u}: missing required name or keywords`);continue}if(d&&(f.name=this._allocateUniqueName(s.stickers,d,f.id)),l.category&&String(l.category).trim()&&(f.category=qt(l.category)),p!==void 0&&(f.keywords=p),l.lore!==void 0){let h=it(l.lore,{stripPlaceholders:!r});h?f.lore=h:r&&delete f.lore}if(!f.annotated||r){let h=l.aiPolicy??l.ai_policy,g=C=>C==="manual_only"?3:C==="dampen"?2:C==="boost"?0:1,m=h!==void 0&&ft(h),y=m?ze(h):"normal",k=l.risk!==void 0?ja(l.risk):"normal",x=ze(f.aiPolicy);if(r)m?y==="normal"?delete f.aiPolicy:f.aiPolicy=y:!f.aiPolicy&&(k==="manual_only"||k==="dampen")&&(f.aiPolicy=k,c[k].push({id:f.id,name:f.name,lore:f.lore||""}));else{let C=g(k)>=g(y)?k:y;(C==="manual_only"||C==="dampen")&&g(C)>g(x)&&(f.aiPolicy=C,c[C].push({id:f.id,name:f.name,lore:f.lore||""}))}}f.pendingTag=!1,r&&(f.annotated=!0),f.updatedAt=new Date().toISOString(),o++}catch(d){a.push(`${u}: ${d.message}`)}}return o>0&&this._writeIndex(s),{updated:o,errors:a,safetyProtected:c}})}togglePin(t){return Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=wt(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=new Date().toISOString(),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=wt(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return Ue(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Ue(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,o]of t){let a=r.stickers.find(c=>c.id===s);a&&(a.useCount=(a.useCount||0)+o,a.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t,{strictId:r=!1}={}){return Ue(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),i=r?String(t??"").trim():wt(t),s=r?n.stickers.find(c=>c.id===i)||null:this._findByKey(n.stickers,i),o=s?n.stickers.indexOf(s):-1;if(o===-1)throw new Error(`Sticker not found: "${i}"`);let[a]=n.stickers.splice(o,1);return this._writeIndex(n),this._cleanupOrphanMedia(n.stickers,[a]),Wt(this.dataDir,new Set(n.stickers.map(c=>c.id))),a})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:Ue(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=[],a=[];for(let c of s.stickers)n||i.has(c.id)?o.push(c):a.push(c);return o.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=a,this._writeIndex(s),this._cleanupOrphanMedia(a,o),Wt(this.dataDir,new Set(a.map(c=>c.id))),{deletedCount:o.length,deletedIds:o.map(c=>c.id)})})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1}={}){let r=process.platform==="win32"||process.platform==="darwin",n=o=>r?String(o||"").toLowerCase():String(o||""),i=()=>{let o=we.existsSync(this.indexPath),a=we.existsSync(this.mediaDir),c=we.existsSync(this.fingerprintsPath),l=we.existsSync(this.batchesDir),u=tn(this.dataDir),f=u.exists;if(!o&&!a&&!c&&!l&&!f)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let d=[],p=new Map;if(a)for(let T of we.readdirSync(this.mediaDir)){if(Di(T))continue;let v=Ee.join(this.mediaDir,T);try{if(we.statSync(v).isFile()){d.push(T);let F=T.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(F){let te=F[1].toLowerCase();p.has(te)||p.set(te,[]),p.get(te).push(T)}}}catch{}}let h=!1,g=null;if(o)try{g=this.readIndex({fresh:!0})}catch{h=!0}let m=!o&&d.length>0,y=g&&Array.isArray(g.stickers)?g.stickers:[],k=[],x=[],C=[],b=[],_=[],S=[],A=new Set,B=new Set;if(!h&&!m)for(let T of y){let v="",F=!1;try{v=this._safeMediaFilename(T),F=we.existsSync(Ee.join(this.mediaDir,v))}catch{F=!1}let te=null,ce=null;if(!F&&typeof T?.hash=="string"&&/^[a-f0-9]{64}$/i.test(T.hash)){let Y=p.get(T.hash.toLowerCase())||[];for(let fe of Y)try{let ie=et(we.readFileSync(Ee.join(this.mediaDir,fe))),E=Ee.extname(fe).slice(1).toLowerCase();if(ie&&ie===E){te=E,ce=fe,F=!0,x.push({id:T.id||"",name:T.name||"",hash:T.hash,oldExt:T.ext||"",actualExt:E});break}}catch{}}if(!F){k.push({id:T.id||"",name:T.name||"",hash:T.hash||"",ext:T.ext||""});continue}S.push(te?{...T,hash:T.hash.toLowerCase(),ext:te,_repairedExt:!0,_actualFile:ce,_origRecord:T}:T);let Z=String(T.id||"").trim();!Z||A.has(Z)?b.push({id:Z,name:T.name||""}):A.add(Z);let re=String(T.name||""),Q="",$=!1;try{Q=Tt(re),$=!!re&&Q===re}catch{Q="",$=!1}if($||_.push({id:Z,name:re}),Q){let Y=Q.toLowerCase();B.has(Y)?C.push({id:Z,name:re}):B.add(Y)}}let P=new Set,O=new Set;for(let T of S){try{P.add(n(this._safeMediaFilename(T)))}catch{}T._actualFile&&P.add(n(T._actualFile)),T.hash&&O.add(String(T.hash).toLowerCase())}let R=h||m?[]:d.filter(T=>!P.has(n(T))),L=!1,D={};if(c)try{let T=JSON.parse(we.readFileSync(this.fingerprintsPath,"utf8"));T&&typeof T=="object"&&!Array.isArray(T)?D=T:L=!0}catch{L=!0}let U=h||m||L?[]:Object.keys(D).filter(T=>!O.has(T)),z=h||m||L?[]:Object.entries(D).filter(([T,v])=>O.has(T)&&v&&typeof v=="object"&&Object.keys(v).some(F=>F.startsWith("_"))).map(([T])=>T),W=[];if(l)for(let T of we.readdirSync(this.batchesDir)){let v=Ee.join(this.batchesDir,T);try{we.statSync(v).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(png|jpg|webp)$/i.test(T)||T.endsWith(".tmp"))&&W.push(T)}catch{}}let N=f&&u.corrupted&&!u.ioError,q=new Set(S.map(T=>T.id)),he=h||m||!f||N||u.ioError?[]:Object.keys(u.state.items||{}).filter(T=>!q.has(T)),V={corruptedIndex:h,missingIndexWithMedia:m,corruptedFingerprints:L,corruptedUsageState:N,missingMedia:k,extMismatches:x,orphanMedia:R,staleFingerprints:U,bloatedFingerprints:z,staleUsageItems:he,duplicateNames:C,duplicateIds:b,invalidNames:_,staleBatches:W},X=(h?1:0)+(m?1:0)+(L?1:0)+(N?1:0)+k.length+x.length+R.length+U.length+z.length+he.length+C.length+b.length+_.length+W.length;return{empty:!1,doc:g,hasIndex:o,corruptedIndex:h,missingIndexWithMedia:m,corruptedFingerprints:L,corruptedUsageState:N,stickers:y,keptStickers:S,fps:D,issues:V,issueCount:X}},s=()=>{let o=i(),a={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(o.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:o.issues,repairedCounts:a,backupPath:null};let c=null,l=null,u=!1;if(t&&o.issueCount>0){let{doc:d,hasIndex:p,corruptedIndex:h,missingIndexWithMedia:g,corruptedFingerprints:m,keptStickers:y,fps:k,issues:x}=o;if(!h&&!g){if((x.missingMedia.length>0||x.extMismatches.length>0||x.duplicateIds.length>0||x.invalidNames.length>0||x.duplicateNames.length>0)&&d){if(p){let A=new Date().toISOString().replace(/[:.]/g,"-");c=Ee.join(this.dataDir,`library.json.bak.${A}`),Oe(c,we.readFileSync(this.indexPath))}let b=new Set,_=new Set,S=[];for(let A of y){let B={...A},P=B._actualFile||null,O=B._origRecord||null,R=!!B._repairedExt;if(delete B._repairedExt,delete B._actualFile,delete B._origRecord,P){let z=`${B.hash}.${B.ext}`;if(P!==z){let W=Ee.join(this.mediaDir,P),N=Ee.join(this.mediaDir,z);if(!we.existsSync(N))try{we.renameSync(W,N),this._evictMediaLru(P)}catch{let q=O?{...O}:{...B};q.id&&b.add(String(q.id).trim()),q.name&&_.add(String(q.name).toLowerCase()),S.push(q);continue}}}let L=String(B.id||"").trim();(!L||b.has(L))&&(B.id=`stk_${br.randomBytes(6).toString("hex")}`,R=!0),b.add(B.id);let D="";try{D=Tt(B.name||"")}catch{D=`sticker_${B.id.slice(-6)}`}let U=on(z=>_.has(z),D);_.add(U.toLowerCase()),U!==B.name&&(B.name=U,R=!0),R&&(B.updatedAt=new Date().toISOString(),a.fixedMetadata++),S.push(B)}a.removedBrokenEntries=x.missingMedia.length,d.stickers=S,this._writeIndex(d),u=!0}if(x.orphanMedia.length>0){let b=new Date().toISOString().replace(/[:.]/g,"-");l=Ee.join(this.dataDir,`orphan_media.bak.${b}`),we.mkdirSync(l,{recursive:!0});for(let _ of x.orphanMedia){let S=Ee.join(this.mediaDir,_),A=Ee.join(l,_);try{try{we.renameSync(S,A)}catch{we.copyFileSync(S,A),we.unlinkSync(S)}this._evictMediaLru(_),a.removedOrphanMedia++,u=!0}catch{}}}if(m){let b=new Date().toISOString().replace(/[:.]/g,"-");try{Oe(Ee.join(this.dataDir,`fingerprints.json.bak.${b}`),we.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),a.resetCorruptedFingerprints=1,u=!0}else if(x.staleFingerprints.length>0||x.bloatedFingerprints.length>0){for(let b of x.staleFingerprints)delete k[b];this.writeFingerprints(k),a.prunedFingerprints=x.staleFingerprints.length,a.compactedFingerprints=x.bloatedFingerprints.length,u=!0}}if(x.corruptedUsageState||!h&&!g&&x.staleUsageItems.length>0){let C=h||g?null:new Set((d?d.stickers:y).map(_=>_.id)),b=Wt(this.dataDir,C,{resetOnCorrupt:!!x.corruptedUsageState});b.resetCorrupted&&(a.resetCorruptedUsageState=1,u=!0),b.pruned>0&&(a.prunedUsageItems=b.pruned,u=!0)}for(let C of x.staleBatches)try{we.unlinkSync(Ee.join(this.batchesDir,C)),a.cleanedBatches++,u=!0}catch{}}let f=t&&u?i():o;return{healthy:f.issueCount===0,hadIssues:o.issueCount>0,repaired:u,dataDir:this.dataDir,totalStickers:f.stickers.length,issueCount:f.issueCount,issues:f.issues,repairedCounts:a,backupPath:c,orphanBackupDir:l}};return t?(this._ensureDirs(),Ue(this.lockPath,s)):s()}_hasExistingMediaFiles(){if(!we.existsSync(this.mediaDir))return!1;try{for(let t of we.readdirSync(this.mediaDir))if(!Di(t))try{if(we.statSync(Ee.join(this.mediaDir,t)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(t,{lang:r}={}){if(!t||we.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let n=qe(r),i=Ee.join(t,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),s=Ee.join(t,"assets","starter","welcome_sticker.png"),o=we.existsSync(i)?i:s;return we.existsSync(o)?Ue(this.lockPath,()=>{if(we.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let a=we.readFileSync(o),c=et(a);if(!c)return!1;let l=wr(a),u=Ee.join(this.mediaDir,`${l}.${c}`);we.existsSync(u)||Oe(u,a);let f=new Date().toISOString(),d=this._emptyIndex();return d.seededStarter=!0,d.stickers.push({id:`stk_${l.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:l,dhash:null,ext:c,animated:!1,width:256,height:256,bytes:a.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:f,updatedAt:f}),this._writeIndex(d),!0}):!1}};import Nl from"node:crypto";import Ye from"node:fs";import Ie from"node:path";import{createRequire as Ga}from"module";var $a=Ga("/"),Lt,za,Ha;try{Lt=$a("worker_threads"),za=Lt.Worker,Ha=Lt.isMarkedAsUntransferable}catch{}var Ae=Uint8Array,He=Uint16Array,bn=Int32Array,kr=new Ae([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Er=new Ae([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),hn=new Ae([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Gi=function(e,t){for(var r=new He(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new bn(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},Lt=Gi(kr,2),$i=Lt.b,pn=Lt.r;$i[28]=258,pn[258]=28;var zi=Gi(Er,0),Ya=zi.b,Ni=zi.r,gn=new He(32768);for(ve=0;ve<32768;++ve)ot=(ve&43690)>>1|(ve&21845)<<1,ot=(ot&52428)>>2|(ot&13107)<<2,ot=(ot&61680)>>4|(ot&3855)<<4,gn[ve]=((ot&65280)>>8|(ot&255)<<8)>>1;var ot,ve,tt=(function(e,t,r){for(var n=e.length,i=0,s=new He(t);i<n;++i)e[i]&&++s[e[i]-1];var o=new He(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(r){a=new He(1<<t);var c=15-t;for(i=0;i<n;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],f=o[e[i]-1]++<<u,d=f|(1<<u)-1;f<=d;++f)a[gn[f]>>c]=l}else for(a=new He(n),i=0;i<n;++i)e[i]&&(a[i]=gn[o[e[i]-1]++]>>15-e[i]);return a}),pt=new Ae(288);for(ve=0;ve<144;++ve)pt[ve]=8;var ve;for(ve=144;ve<256;++ve)pt[ve]=9;var ve;for(ve=256;ve<280;++ve)pt[ve]=7;var ve;for(ve=280;ve<288;++ve)pt[ve]=8;var ve,Jt=new Ae(32);for(ve=0;ve<32;++ve)Jt[ve]=5;var ve,qa=tt(pt,9,0),Wa=tt(pt,9,1),Ka=tt(Jt,5,0),Va=tt(Jt,5,1),ln=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},Ve=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},fn=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},wn=function(e){return(e+7)/8|0},Pt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new Ae(e.subarray(t,r))};var Xa=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Te=function(e,t,r){var n=new Error(t||Xa[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Te),!r)throw n;return n},Ja=function(e,t,r,n){var i=e.length,s=n?n.length:0,o=i*8,a=!r,c=t.i,l=a||c!=2,u=t.f||0,f=t.p||0,d=t.b||0,p=t.l,h=t.d,g=t.m,m=t.n;if(!i||u&&!p)return a?new Ae(0):r.subarray(0,t.b||0);a&&(r=new Ae(i*3));var y=function($){var Y=r.length;if($>Y){var fe=new Ae(Math.max(Y*2,$));fe.set(r),r=fe}};do{if(!p){u=Ve(e,f,1);var k=Ve(e,f+1,3);if(f+=3,k)if(k==1)p=Wa,h=Va,g=9,m=5;else if(k==2){var _=Ve(e,f,31)+257,S=Ve(e,f+10,15)+4,A=_+Ve(e,f+5,31)+1;f+=14;for(var B=new Ae(A),P=new Ae(19),O=0;O<S;++O)P[hn[O]]=Ve(e,f+O*3,7);f+=S*3;for(var R=ln(P),L=(1<<R)-1,D=tt(P,R,1),O=0;O<A;){var U=D[Ve(e,f,L)];f+=U&15;var x=U>>4;if(x<16)B[O++]=x;else{var z=0,W=0;for(x==16?(W=3+Ve(e,f,3),f+=2,z=B[O-1]):x==17?(W=3+Ve(e,f,7),f+=3):x==18&&(W=11+Ve(e,f,127),f+=7);W--;)B[O++]=z}}var N=B.subarray(0,_),q=B.subarray(_);g=ln(N),m=ln(q),p=tt(N,g,1),h=tt(q,m,1)}else Te(1);else{var x=wn(f)+4,C=e[x-4]|e[x-3]<<8,b=x+C;if(b>i){c&&Te(0);break}l&&y(d+C),r.set(e.subarray(x,Math.min(b,x+r.length-d)),d),t.b=d+=C,t.p=f=b*8,t.f=u;continue}if(f>o){c&&Te(0);break}}l&&y(d+131072);for(var he=(1<<g)-1,V=(1<<m)-1,X=f;;X=f){var z=p[fn(e,f)&he],T=z>>4;if(f+=z&15,f>o){c&&Te(0);break}if(z||Te(2),T<256)r[d++]=T;else if(T==256){X=f,p=null;break}else{var v=T-254;if(T>264){var O=T-257,F=kr[O];v=Ve(e,f,(1<<F)-1)+$i[O],f+=F}var te=h[fn(e,f)&V],ce=te>>4;te||Te(3),f+=te&15;var q=Ya[ce];if(ce>3){var F=Er[ce];q+=fn(e,f)&(1<<F)-1,f+=F}if(f>o){c&&Te(0);break}l&&y(d+131072);var Z=d+v;if(d<q){var re=s-q,Q=Math.min(q,Z);for(re+d<0&&Te(3);d<Q;++d)r[d]=n[re+d]}for(;d<Z;++d)r[d]=r[d-q]}}t.l=p,t.p=X,t.b=d,t.f=u,p&&(u=1,t.m=g,t.d=h,t.n=m)}while(!u&&(l||d<r.length));return d!=r.length&&a?Pt(r,0,d):r.subarray(0,d)},at=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},Kt=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},un=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var o=i&&r[0].s,a=new Ae(o+1);return a[o]=1,{t:a,l:1}}r.sort(function(_,S){return _.f-S.f}),r.push({s:-1,f:25001});var c=r[0],l=r[1],u=0,f=1,d=2;for(r[0]={s:-1,f:c.f+l.f,l:c,r:l};f!=i-1;)c=r[r[u].f<r[d].f?u++:d++],l=r[u!=f&&r[u].f<r[d].f?u++:d++],r[f++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=s[0].s,n=1;n<i;++n)s[n].s>p&&(p=s[n].s);var h=new He(p+1),g=mn(r[f-1],h,0);if(g>t){var n=0,m=0,y=g-t,k=1<<y;for(s.sort(function(S,A){return h[A.s]-h[S.s]||S.f-A.f});n<i;++n){var x=s[n].s;if(h[x]>t)m+=k-(1<<g-h[x]),h[x]=t;else break}for(m>>=y;m>0;){var C=s[n].s;h[C]<t?m-=1<<t-h[C]++-1:++n}for(;n>=0&&m;--n){var b=s[n].s;h[b]==t&&(--h[b],++m)}g=t}return{t:new Ae(h),l:g}},mn=function(e,t,r){return e.s==-1?Math.max(mn(e.l,t,r+1),mn(e.r,t,r+1)):t[e.s]=r},Ri=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new He(++t),n=0,i=e[0],s=1,o=function(c){r[n++]=c},a=1;a<=t;++a)if(e[a]==i&&a!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=e[a]}return{c:r.subarray(0,n),n:t}},Vt=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},Hi=function(e,t,r){var n=r.length,i=wn(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},Fi=function(e,t,r,n,i,s,o,a,c,l,u){at(t,u++,r),++i[256];for(var f=un(i,15),d=f.t,p=f.l,h=un(s,15),g=h.t,m=h.l,y=Ri(d),k=y.c,x=y.n,C=Ri(g),b=C.c,_=C.n,S=new He(19),A=0;A<k.length;++A)++S[k[A]&31];for(var A=0;A<b.length;++A)++S[b[A]&31];for(var B=un(S,7),P=B.t,O=B.l,R=19;R>4&&!P[hn[R-1]];--R);var L=l+5<<3,D=Vt(i,pt)+Vt(s,Jt)+o,U=Vt(i,d)+Vt(s,g)+o+14+3*R+Vt(S,P)+2*S[16]+3*S[17]+7*S[18];if(c>=0&&L<=D&&L<=U)return Hi(t,u,e.subarray(c,c+l));var z,W,N,q;if(at(t,u,1+(U<D)),u+=2,U<D){z=tt(d,p,0),W=d,N=tt(g,m,0),q=g;var he=tt(P,O,0);at(t,u,x-257),at(t,u+5,_-1),at(t,u+10,R-4),u+=14;for(var A=0;A<R;++A)at(t,u+3*A,P[hn[A]]);u+=3*R;for(var V=[k,b],X=0;X<2;++X)for(var T=V[X],A=0;A<T.length;++A){var v=T[A]&31;at(t,u,he[v]),u+=P[v],v>15&&(at(t,u,T[A]>>5&127),u+=T[A]>>12)}}else z=qa,W=pt,N=Ka,q=Jt;for(var A=0;A<a;++A){var F=n[A];if(F>255){var v=F>>18&31;Kt(t,u,z[v+257]),u+=W[v+257],v>7&&(at(t,u,F>>23&31),u+=kr[v]);var te=F&31;Kt(t,u,N[te]),u+=q[te],te>3&&(Kt(t,u,F>>5&8191),u+=Er[te])}else Kt(t,u,z[F]),u+=W[F]}return Kt(t,u,z[256]),u+W[256]},Za=new bn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Xt=new Ae(0),Qa=function(e,t,r,n,i,s){var o=s.z==null?e.length:s.z,a=new Ae(n+o+5*(1+Math.ceil(o/7e3))+i),c=a.subarray(n,a.length-i),l=s.l,u=(s.r||0)&7,f=s.w||0;if(t){u&&(c[0]=s.r>>3);for(var d=Za[t-1],p=d>>13,h=d&8191,g=(1<<r)-1,m=s.p||new He(32768),y=s.h||new He(g+1),k=Math.ceil(r/3),x=2*k,C=function(E){return(e[E]^e[E+1]<<k^e[E+2]<<x)&g},b=new bn(25e3),_=new He(288),S=new He(32),A=0,B=0,P=s.i||0,O=0,R=f;P+2<o;++P){var L=C(P),D=P&32767,U=y[L];if(m[D]=U,y[L]=D,f<=P){var z=o-P;if((A>7e3||O>24576)&&(z>423||!l)){u=Fi(e,c,0,b,_,S,B,O,R,P-R,u),O=A=B=0,R=P;for(var W=0;W<286;++W)_[W]=0;for(var W=0;W<30;++W)S[W]=0}var N=2,q=0,he=h,V=D-U&32767;if(z>2&&L==C(P-V))for(var X=Math.min(p,z)-1,T=Math.min(32767,P),v=Math.min(258,z);V<=T&&--he&&D!=U;){if(e[P+N]==e[P+N-V]){for(var F=0;F<v&&e[P+F]==e[P+F-V];++F);if(F>N){if(N=F,q=V,F>X)break;for(var te=Math.min(V,F-2),ce=0,W=0;W<te;++W){var Z=P-V+W&32767,re=m[Z],Q=Z-re&32767;Q>ce&&(ce=Q,U=Z)}}}D=U,U=m[D],V+=D-U&32767}if(q){b[O++]=268435456|pn[N]<<18|Ni[q];var $=pn[N]&31,Y=Ni[q]&31;B+=kr[$]+Er[Y],++_[257+$],++S[Y],f=P+N,++A}else b[O++]=e[P],++_[e[P]]}}for(P=Math.max(P,f);P<o;++P)b[O++]=e[P],++_[e[P]];u=Fi(e,c,l,b,_,S,B,O,R,P-R,u),l||(s.r=u&7|c[u/8|0]<<3,u-=7,s.h=y,s.p=m,s.i=P)}else{for(var fe=Math.max(o,f+l),P=f;P<fe;P+=65535){var ie=P+65535;ie>=o&&(c[u/8|0]=l,ie=o),u=Hi(c,u+1,e.subarray(P,ie))}s.i=o}return Pt(a,0,n+wn(u)+i)},ec=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),tc=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=ec[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var rc=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new Ae(s.length+e.length);o.set(s),o.set(e,s.length),e=o,i.w=s.length}return Qa(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},vn=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var Mt=function(e,t){return e[t]|e[t+1]<<8},kt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},dn=function(e,t){return kt(e,t)+kt(e,t+4)*4294967296},Le=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},ht=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function nc(e,t){return rc(e,t||{},0,0)}var ic=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new Ae(32768),this.p=new Ae(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Te(5),this.d&&Te(4),!this.p.length)this.p=t;else if(t.length){var r=new Ae(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=Ja(this.p,this.s,this.o);if(this.ondata(Pt(n,r,this.s.b),this.d),this.o=new Ae(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new Ae(524288)),this.o.set(i),this.s.b=32768}this.p=Pt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var Yi=function(e,t,r,n){for(var i in e){var s=e[i],o=t+i,a=n;Array.isArray(s)&&(a=vn(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[o]=[s,a]:(r[o+="/"]=[new Ae(0),a],Yi(s,o,r,n))}},Ui=typeof TextEncoder<"u"&&new TextEncoder,yn=typeof TextDecoder<"u"&&new TextDecoder,sc=0;try{yn.decode(Xt,{stream:!0}),sc=1}catch{}var oc=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:Pt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function vr(e,t){if(t){for(var r=new Ae(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(Ui)return Ui.encode(e);for(var i=e.length,s=new Ae(e.length+(e.length>>1)),o=0,a=function(u){s[o++]=u},n=0;n<i;++n){if(o+5>s.length){var c=new Ae(o+8+(i-n<<1));c.set(s),s=c}var l=e.charCodeAt(n);l<128||t?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++n)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return Pt(s,0,o)}function Sr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(yn)return yn.decode(e);var i=oc(e),s=i.s,r=i.r;return r.length&&Te(8),s}}var ac=function(e,t,r){return t?Sr(e):r?r(e):Sr(e,!0)},cc=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var lc=function(e,t,r,n,i,s){var o=n==4294967295,a=i==4294967295,c=s==4294967295,l=t+r,u=o+a+c;if(u){for(;t+4<l;t+=4+Mt(e,t+2))if(Mt(e,t)==1)return[o?dn(e,t+4+8*a):n,a?dn(e,t+4):i,c?dn(e,t+4+8*(a+o)):s,1]}return[n,i,s,0]},qi=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Te(9),t},xn=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},ji=function(e,t,r,n,i,s,o,a){var c=n.length,l=a&&a.length,u=r.extra,f=r.size;u&&u[1]&&Te(9),Le(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var d=new Date(r.mtime==null?Date.now():r.mtime),p=d.getFullYear()-1980;if((p<0||p>119)&&Te(10),Le(e,t,p<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,s>=0){var h=xn(f,s,o);if(h){var g=new Ae(h-4);u=vn(u||{},{1:g}),ht(g,0,f),ht(g,8,s),o>=0&&(ht(g,16,o),o=4294967295),f=s=4294967295}Le(e,t,r.crc),Le(e,t+4,s),Le(e,t+8,f)}Le(e,t+12,c),Le(e,t+14,qi(u)),t+=16,o>=0&&(Le(e,t,l),Le(e,t+6,r.attrs),Le(e,t+10,o),t+=14),e.set(n,t),t+=c;for(var m in u){var y=u[m],k=y.length;Le(e,t,+m),Le(e,t+2,k),e.set(y,t+4),t+=4+k}return l&&(e.set(a,t),t+=l),t},fc=function(e,t){return e>65535||t>4294967295?98:22},uc=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Le(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,ht(e,t+24,n),ht(e,t+32,n),ht(e,t+40,i),ht(e,t+48,s),Le(e,t+56,117853008),ht(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Le(e,t,101010256),Le(e,t+8,n),Le(e,t+10,n),Le(e,t+12,i),Le(e,t+16,s)};function Wi(e,t){t||(t={});var r=Object.create(null),n=[];Yi(e,"",r,t);var i=0,s=0;for(var o in r){var a=r[o],c=a[0],l=a[1],u=l.level==0?0:8,f=vr(o),d=f.length,p=l.comment,h=p&&vr(p),g=h?h.length:0,m=qi(l.extra);d>65535&&Te(11),g>65535&&Te(15);var y=u?nc(c,l):c,k=y.length,x=tc();x.p(c),n.push(vn(l,{size:c.length,crc:x.d(),c:y,f,m:h,u:d!=o.length||h&&p.length!=g,o:i,compression:u}));var C=30+d+m+xn(c.length,k,-1)+k;s+=C+46+d+m+xn(c.length,k,i)+g,i+=C}for(var b=new Ae(s+fc(n.length,i)),_=i,S=s-i,A=0;A<n.length;++A){var f=n[A];b.set(f.c,ji(b,f.o,f,f.f,f.u,f.c.length,-1)),i=ji(b,i,f,f.f,f.u,f.c.length,f.o,f.m)}return uc(b,i,0,n.length,S,_),b}var Sn=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var Ki=(function(){function e(){var t=this;this.i=new ic(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var Vi=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:Sn},this.c=0,this.p=Xt}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Te(5),this.p||Te(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var o=0,a=0,c=void 0,l=void 0;this.p.length?t.length?(l=new Ae(this.p.length+t.length),l.set(this.p),l.set(t,this.p.length)):l=this.p:l=t;for(var u=l.length,f=this.c,d=f&&this.d,p=function(){var y=kt(l,a);if(y==67324752){o=1,c=a,h.d=null,h.c=0;var k=Mt(l,a+6),x=Mt(l,a+8),C=k&2048,b=k&8,_=Mt(l,a+26),S=Mt(l,a+28);if(u>a+30+_+S){var A=[];h.k[1]=h.k[0],h.k[0]=A,o=2;var B=cc(kt(l,a+10)),P=kt(l,a+18),O=kt(l,a+22),R=ac(l.subarray(a+30,a+=30+_),C,h.filenameDecoder),L=lc(l,a,S,P,O,0),D=L[0],U=L[1],z=L[3];b&&(D=-1-z),a+=S,h.c=D;var W,N={name:R,compression:x,mtime:B,start:function(){if(N.ondata||Te(5),!D)N.ondata(null,Xt,!0);else{var q=n.o[x];q||N.ondata(Te(14,"unknown compression type "+x,1),null,null),W=D<0?new q(R):new q(R,D,U),W.ondata=function(T,v,F){N.ondata(T,v,F)};for(var he=0,V=A;he<V.length;he++){var X=V[he];W.push(X,!1)}n.k[0]==A&&n.c?n.d=W:W.push(Xt,!0)}},terminate:function(){W&&W.terminate&&W.terminate()}};D>=0&&(N.size=D,N.originalSize=U),h.onfile(N)}return"break"}else if(f){if(y==134695760)return c=a+=12+(f==-2&&8),o=3,h.c=0,"break";if(y==33639248)return c=a,o=3,h.c=0,"break"}},h=this;a<u-4;++a){var g=p();if(g==="break")break}if(this.p=Xt,f<0){var m=o?l.subarray(0,c-12-(f==-2&&8)-(kt(l,c-16)==134695760&&4)):l.subarray(0,a);d?d.push(m,!!o):this.k[+(o==2)].push(m)}if(t=l.subarray(a),o<2){this.p=t;break}}r&&(this.c&&Te(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var Pr=Vr(Hs(),1),so=Vr(Js(),1),qn=Vr(Qs(),1);import Sl from"node:zlib";function _r(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function Cr(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let o=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(o))return null;n[s]=o>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),o=parseInt(s.slice(0,2),16),a=parseInt(s.slice(2,4),16),c=parseInt(s.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(a)&&!Number.isNaN(c)&&(i=[o,a,c])}return{words:n,rgb:i}}function $n(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return _r(r[0]^n[0])+_r(r[1]^n[1])+_r(r[2]^n[2])+_r(r[3]^n[3])}function zn(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,o=new Uint8Array(t*r*3);for(let a=0;a<r;a++){let c=Math.floor(a*i/r),l=Math.max(c+1,Math.floor((a+1)*i/r)),u=Math.max(1,Math.floor((l-c)/8));for(let f=0;f<t;f++){let d=Math.floor(f*n/t),p=Math.max(d+1,Math.floor((f+1)*n/t)),h=Math.max(1,Math.floor((p-d)/8)),g=0,m=0,y=0,k=0;for(let b=c;b<l;b+=u){let _=b*n;for(let S=d;S<p;S+=h){let A=_+S<<2,B=s[A+3];if(B===255)g+=s[A],m+=s[A+1],y+=s[A+2];else if(B===0)g+=255,m+=255,y+=255;else{let P=B/255,O=255*(1-P);g+=s[A]*P+O,m+=s[A+1]*P+O,y+=s[A+2]*P+O}k++}}let x=(a*t+f)*3,C=k>0?1/k:1;o[x]=Math.round(g*C),o[x+1]=Math.round(m*C),o[x+2]=Math.round(y*C)}}return o}function Hn(e){return zn(e,16,16)}function to(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function Gn(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function Ir(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),o=new Uint16Array(16);for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++){i.fill(0),s.fill(0),o.fill(0);let l=0,u=0,f=0,d=0,p=0,h=0,g=0,m=0,y=0,k=0,x=Math.max(0,-a),C=Math.min(16,16-a),b=Math.max(0,-c),_=Math.min(16,16-c);for(let D=x;D<C;D++){let U=D+a,z=D>>2;for(let W=b;W<_;W++){let N=W+c,q=(D*16+W)*3,he=(U*16+N)*3,V=e[q],X=e[q+1],T=e[q+2],v=t[he],F=t[he+1],te=t[he+2];f+=V,d+=X,p+=T,h+=v,g+=F,m+=te;let ce=Math.abs(V-v),Z=Math.abs(X-F),re=Math.abs(T-te),Q=(ce+Z+re)/3,$=V-X,Y=v-F,fe=T-(V+X>>1),ie=te-(v+F>>1),E=(Math.abs($-Y)+Math.abs(fe-ie))*.5;l+=Q,u+=E,ce+Z+re>96&&y++;let I=z<<2|W>>2;i[I]+=Q,s[I]+=E,o[I]++,k++}}let S=l/k,A=u/k,B=Math.max(Math.abs(f-h),Math.abs(d-g),Math.abs(p-m))/k,P=y/k,O=0,R=0;for(let D=0;D<16;D++){if(o[D]<6)continue;let U=i[D]/o[D],z=s[D]/o[D];U>O&&(O=U),z>R&&(R=z)}let L=S+O*.45+A*.5+(c===0&&a===0?0:.25);(!n||L<n.score)&&(n={score:L,dx:c,dy:a,globalRgbMad:S,chromaMad:A,maxChannelMeanDiff:B,peakBlockMad:O,peakBlockChroma:R,outlierRatio:P})}return n}var Mr={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function eo(e,t,r=Mr){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let u=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(u>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:u}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let u=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(u>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:u}}let n=e._parsedDHash||Cr(e.dhash),i=t._parsedDHash||Cr(t.dhash),s=$n(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let o=e._grids||(e.grids||[]).map(Gn).filter(Boolean),a=t._grids||(t.grids||[]).map(Gn).filter(Boolean);if(o.length===0||a.length===0){if(n?.rgb&&i?.rgb){let u=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(u>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:u}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&o.length!==a.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let c=Math.min(o.length,a.length),l=null;for(let u=0;u<c;u++){let f=Ir(o[u],a[u]);if((!l||f.score>l.score)&&(l=f),f.chromaMad>r.maxChromaMad||f.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:u,dhashDist:s,metrics:f};if(f.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:u,dhashDist:s,metrics:f};if(f.peakBlockMad>r.maxPeakBlockMad||f.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:u,dhashDist:s,metrics:f};if(f.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:u,dhashDist:s,metrics:f}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:l}}var Tr=class{constructor(t=[],r=Mr){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:Cr(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:Gn(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),o=this.thresholds.maxDHashDist,a=!!s.animated,c=s.aspect||0;for(let l=0;l<this.entries.length;l++){let u=this.entries[l];if(!!u.animated!==a||c>0&&u.aspect>0&&Math.abs(c-u.aspect)/Math.max(c,u.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&u._parsedDHash&&$n(s._parsedDHash,u._parsedDHash)>o)continue;let f=eo(s,u,this.thresholds);if((f.duplicate||f.reason==="gif_keyframe_count_mismatch")&&a&&n&&(!s.fullKeyframes||!u.fullKeyframes)){if(!s.fullKeyframes&&i){let d=n(i());d&&(Object.assign(s,d),delete s._grids),this._prepare(s)}if(!u.fullKeyframes&&u._getBuffer){let d=n(u._getBuffer());d&&(Object.assign(u,d),delete u._grids),this._prepare(u)}f=eo(s,u,this.thresholds)}if(f.duplicate)return f}return{duplicate:!1,reason:"unique"}}};var Dr=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,kl={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function El(e){if(!Buffer.isBuffer(e)||e.length<20)throw new Error("Truncated WebP header");if(e.toString("ascii",0,4)!=="RIFF"||e.toString("ascii",8,12)!=="WEBP")throw new Error("Invalid WebP container signature");let t=e.readUInt32LE(4);if(t<13||8+t>e.length)throw new Error("Truncated WebP RIFF payload");let r=8+t,n=12,i=0,s=0,o=!1;for(;n+8<=r;){let a=e.toString("ascii",n,n+4),c=e.readUInt32LE(n+4);if(n+8+c>r)throw new Error("Truncated WebP chunk");if(a==="VP8X"){if(c<10)throw new Error("Invalid WebP VP8X chunk size");o=!!(e[n+8]&2),i=1+(e[n+12]|e[n+13]<<8|e[n+14]<<16),s=1+(e[n+15]|e[n+16]<<8|e[n+17]<<16);break}if(a==="VP8 "){if(c<10)throw new Error("Invalid WebP VP8 chunk size");if(!((e[n+8]&1)===0)||e[n+11]!==157||e[n+12]!==1||e[n+13]!==42)throw new Error("Invalid WebP VP8 keyframe header");i=e.readUInt16LE(n+14)&16383,s=e.readUInt16LE(n+16)&16383;break}if(a==="VP8L"){if(c<5||e[n+8]!==47)throw new Error("Invalid WebP VP8L header");let l=e.readUInt32LE(n+9);i=(l&16383)+1,s=(l>>14&16383)+1;break}n+=8+c+(c&1)}if(i<=0||s<=0||i>ct||s>ct||i*s>Or)throw new Error("Invalid or oversized WebP dimensions");return{width:i,height:s,animated:o}}function Al(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let o=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let a=0;a<8;a++){let c=o+Math.min(t-1,Math.floor((a+.5)*t/8))<<2;n[i++]=e[c],n[i++]=e[c+1],n[i++]=e[c+2]}}return n}function Yn(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function oo(e,t,r,n=0){if(!e||typeof e!="object")throw new Error(`Invalid GIF frame metadata at frame ${n}`);let{x:i,y:s,width:o,height:a}=e;if(!Number.isInteger(i)||!Number.isInteger(s)||!Number.isInteger(o)||!Number.isInteger(a)||i<0||s<0||o<=0||a<=0||i+o>t||s+a>r)throw new Error(`GIF frame ${n} bounds exceed canvas dimensions (out of bounds)`)}function ro(e,t,r,n,i,s,o,a,c,l,u){let f=e.frameInfo(t);oo(f,r,n,t),f.disposal===3&&o.set(i);let{x:d,y:p,width:h,height:g}=f,m=Math.min(r,d+h),y=Math.min(n,p+g);if(h===r&&g===n)c.fill(0);else for(let k=p;k<y;k++)c.fill(0,k*r+d,k*r+m);e.decodeAndBlitFrameRGBA(t,a);for(let k=p;k<y;k++){let x=k*r;for(let C=d;C<m;C++){let b=x+C;a[(b<<2)+3]>0&&(s[b]=c[b])}}if(u(f),f.disposal===2){let k=f.transparent_index===null||f.transparent_index<0?l:0;for(let x=p;x<y;x++)s.fill(k,x*r+d,x*r+m)}else f.disposal===3&&i.set(o)}function _l(e){if(!Dr||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}var ct=16384,Or=36e6,Cl=1e3,no=16e7;function Tl(e){if(!Buffer.isBuffer(e)||e.length<29)throw new Error("Truncated PNG header");if(e.readUInt32BE(8)!==13||e.toString("ascii",12,16)!=="IHDR")throw new Error("Invalid PNG header (missing IHDR)");return{width:e.readUInt32BE(16),height:e.readUInt32BE(20),bitDepth:e[24],colorType:e[25],compression:e[26],filter:e[27],interlace:e[28]}}var io=[[0,8,0,8],[4,8,0,8],[0,4,4,8],[2,4,0,4],[0,2,2,4],[1,2,0,2],[0,1,1,2]];function Il(e,t,r,n){let s=r*(n===6?4:n===2?3:n===4?2:1),o=0;for(let a=0;a<io.length;a++){let[c,l,u,f]=io[a],d=e>c?Math.ceil((e-c)/l):0,p=t>u?Math.ceil((t-u)/f):0;d>0&&p>0&&(o+=p*(1+Math.ceil(d*s/8)))}return o}function Ml(e,t){let{width:r,height:n,bitDepth:i,colorType:s,compression:o,filter:a,interlace:c}=t;if(o!==0||a!==0||c!==0&&c!==1)throw new Error("Unsupported or invalid PNG IHDR parameters");let l=s===0?[1,2,4,8,16]:s===3?[1,2,4,8]:s===2||s===4||s===6?[8,16]:null;if(!l||!l.includes(i))throw new Error("Invalid PNG bit depth or color type");let u=8,f=0,d=0,p=!1,h=c===1?[]:null;for(;u<e.length;){if(u+8>e.length)throw new Error("Truncated PNG chunk header");let g=e.readUInt32BE(u),m=e.toString("ascii",u+4,u+8);if(g>2147483647||u+12+g>e.length)throw new Error(`Truncated PNG ${m} chunk`);if(m==="IHDR"){if(f++,f>1)throw new Error("Invalid PNG: duplicate IHDR chunk");if(u!==8||g!==13)throw new Error("Invalid PNG: misplaced or malformed IHDR chunk")}else if(m==="IDAT")d++,h&&g>0&&h.push(e.subarray(u+8,u+8+g));else if(m==="IEND"){if(g!==0)throw new Error("Invalid PNG IEND chunk");p=!0;break}u+=12+g}if(f!==1||d===0||!p)throw new Error("Corrupted PNG chunk structure");if(c===1){let g=Il(r,n,i,s),m=Math.min(Or*8+ct*8,Math.max(64,g+64));if(g>m)throw new Error("Adam7 PNG uncompressed size exceeds safety limit");let y=h.length===1?h[0]:Buffer.concat(h),k;try{k=Sl.inflateSync(y,{maxOutputLength:m})}catch(x){throw x?.code==="ERR_BUFFER_TOO_LARGE"?new Error("Adam7 PNG uncompressed payload exceeds safety limit"):x}if(k.length<g)throw new Error("Truncated Adam7 PNG image data")}}function Ll(e){if(!Buffer.isBuffer(e)||e.length<24)return null;let t=e.toString("ascii",0,6);if(t!=="GIF87a"&&t!=="GIF89a")return null;let r=13,n=e[10];if(n&128&&(r+=3*(1<<(n&7)+1)),r>=e.length)return null;let i=s=>{let o=s;for(;o<e.length;){let a=e[o++];if(a===0)return o;o+=a}return-1};for(;r<e.length;){let s=e[r];if(s===33){if(r+2>=e.length)return null;let o=i(r+2);if(o<0)return null;r=o}else if(s===44){if(r+10>=e.length)return null;let o=e[r+9],a=r+10;if(o&128&&(a+=3*(1<<(o&7)+1)),a>=e.length)return null;a++;let c=i(a);return c<0||c>e.length?null:Buffer.concat([e.subarray(0,c),Buffer.from([59])])}else return null}return null}function Pl(e,t=3,{densePeaks:r=!1,salvageFirstFrame:n=!1}={}){let i;try{i=new qn.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength))}catch(L){if(n){let D=Ll(e);if(D)i=new qn.GifReader(new Uint8Array(D.buffer,D.byteOffset,D.byteLength)),e=D;else throw L}else throw L}let{width:s,height:o}=i;if(s<=0||o<=0||s>ct||o>ct||s*o>16e6)throw new Error("GIF dimensions exceed safety limit");let a=_l(e),c=i.numFrames();if(c<=0)throw new Error("GIF contains no frames");if(c>Cl)throw new Error("GIF frame count exceeds safety limit");let l=Math.max(1,Math.min(c,Math.floor(no/Math.max(1,s*o)))),u=!!(r&&l>1&&s*o*c<=no),f=0;for(let L=0;L<c;L++){let D=i.frameInfo(L);n||oo(D,s,o,L);let U=D?.delay||0;f+=(U>0?U:6)*10}let d=s*o>5e5?6:12,p;if(t<=1||l<=1)p=[0];else if(l<=(u?s*o>5e5?6:16:t))p=Array.from({length:l},(L,D)=>D);else{let L=u?Math.min(l,d):Math.min(l,t>=3?6:t),D=new Set([0]);for(let U=1;U<L;U++)D.add(u?Math.min(l-1,Math.round(U*(l-1)/L)):Math.min(l-1,Math.floor(U*l/L)));p=Array.from(D).sort((U,z)=>U-z)}let h=!n&&l>1?l<=3?l-1:Math.min(l-1,Math.floor(5*l/6)):0,g=u&&l>1?l-1:Math.min(l-1,Math.max(h,...p)),m=new Uint8Array(s*o*4),y=new Uint32Array(m.buffer),k=new Uint8Array(s*o*4),x=new Uint8Array(s*o*4),C=new Uint32Array(x.buffer),b=new Set(p),_=[],S=u&&l>1,A=S?l:0,B=S?new Array(A):null,P=S?new Float64Array(A):null,O=S?new Float64Array(A):null,R=!1;for(let L=0;L<=g;L++)try{ro(i,L,s,o,m,y,k,x,C,a,D=>{if(S){let U=Al(m,s,o);B[L]=U;let z=D.delay||0;P[L]=(z>0?z:6)*10,O[L]=L>0?Yn(U,B[L-1]):0}b.has(L)&&_.push({width:s,height:o,frameIdx:L,stepMad:S?O[L]:0,dwellRatio:1,data:new Uint8Array(m)})})}catch(D){if(n&&L>0&&_.length>0){R=!0;break}throw D}if(S&&!R&&B.length>1){let L=Math.max(1,Math.floor(A/48)),D=[];for(let N=0;N<A;N+=L)D.push(N);let U=f/c||60,z=new Float64Array(A),W=new Array(A);for(let N=0;N<A;N++){let q=0,he=B[N];for(let v=0;v<D.length;v++){let F=D[v];Yn(he,B[F])<5&&(q+=P[F]*L)}let V=Math.max(1,q/U);z[N]=V;let X=N>0?Yn(he,B[0]):0,T=1/(1+Math.max(0,O[N]-2.2)*.14);W[N]={idx:N,diff0:X,stepMad:O[N],dwellRatio:V,score:X*T*Math.min(2.6,Math.sqrt(V))}}for(let N of _)typeof N.frameIdx=="number"&&N.frameIdx>=0&&N.frameIdx<A&&(N.dwellRatio=z[N.frameIdx]);if(A>16){let N=Math.max(2,Math.floor(A/10)),q=[],he=W.slice(1).filter(V=>V&&V.diff0>=3.5).sort((V,X)=>X.score-V.score);for(let V of he){if(q.length>=4)break;b.has(V.idx)||q.some(X=>Math.abs(X.idx-V.idx)<N)||q.push(V)}if(q.length>0){let V=new Map(q.map(T=>[T.idx,T])),X=Math.min(l-1,Math.max(...V.keys()));y.fill(0),k.fill(0);for(let T=0;T<=X;T++)ro(i,T,s,o,m,y,k,x,C,a,()=>{let v=V.get(T);v&&_.push({width:s,height:o,frameIdx:T,stepMad:v.stepMad||0,dwellRatio:v.dwellRatio||1,data:new Uint8Array(m)})});_.sort((T,v)=>(T.frameIdx??0)-(v.frameIdx??0))}}}return{width:s,height:o,animated:c>1,frameCount:c,durationMs:f,samples:_}}function Wn(e,{maxGifSamples:t=3,densePeaks:r=!1,salvageFirstFrame:n=!1}={}){let i=et(e);if(!i)throw new Error("Unsupported image format");if(i==="png"){let s=Tl(e),{width:o,height:a}=s;if(o<=0||a<=0||o>ct||a>ct||o*a>Or)throw new Error("PNG dimensions exceed safety limit");Ml(e,s);let c=Pr.PNG.sync.read(e);return{ext:i,width:c.width,height:c.height,animated:!1,samples:[{width:c.width,height:c.height,data:c.data}]}}if(i==="jpg"){let s=so.default.decode(e,{useTArray:!0,formatAsRGBA:!0,maxResolutionInMP:36,maxMemoryUsageInMB:192});if(!s||s.width<=0||s.height<=0||s.width>ct||s.height>ct||s.width*s.height>Or)throw new Error("JPEG dimensions exceed safety limit");return{ext:i,width:s.width,height:s.height,animated:!1,samples:[{width:s.width,height:s.height,data:s.data}]}}if(i==="gif")return{ext:i,...Pl(e,t,{densePeaks:r,salvageFirstFrame:n})};if(i==="webp")return{ext:i,...El(e),samples:[]};throw new Error(`Unknown image format: ${i}`)}function Ol(e){let t=zn(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let f=0;f<81;f++){let d=t[f*3],p=t[f*3+1],h=t[f*3+2];n+=d,i+=p,s+=h,r[f]=.299*d+.587*p+.114*h}let o=0,a=0,c=0,l=0;for(let f=0;f<8;f++)for(let d=0;d<8;d++){let p=f*8+d,h=r[f*9+d]>r[f*9+d+1]?1:0,g=r[f*9+d]>r[(f+1)*9+d]?1:0;p<32?(o=(o<<1|h)>>>0,c=(c<<1|g)>>>0):(a=(a<<1|h)>>>0,l=(l<<1|g)>>>0)}let u=[n/81,i/81,s/81].map(f=>Math.max(0,Math.min(255,Math.round(f))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+a.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+":"+u}function Nr(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=et(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=Wn(e,{maxGifSamples:i}),o=s.samples.length>0?Ol(s.samples[0]):null,a=null;if(t&&s.samples.length>0){let c=[];for(let l of s.samples){let u=Hn(l);u&&c.push(to(u))}a={dhash:o,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:c}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:o,fingerprint:a}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function De(e,t,r,n,i,s,o,a,c,l=255){let u=Math.max(0,r),f=Math.max(0,n),d=Math.min(e.width,r+i),p=Math.min(e.height,n+s);if(!(u>=d||f>=p)){if(Dr&&t){let h=(l<<24|c<<16|a<<8|o)>>>0;for(let g=f;g<p;g++){let m=g*e.width;t.fill(h,m+u,m+d)}return}for(let h=f;h<p;h++)for(let g=u;g<d;g++){let m=h*e.width+g<<2;e.data[m]=o,e.data[m+1]=a,e.data[m+2]=c,e.data[m+3]=l}}}function ao(e,t,r,n,i,s,o,a,c,l){De(e,t,r,n,i,o,a,c,l),De(e,t,r,n+s-o,i,o,a,c,l),De(e,t,r,n,o,s,a,c,l),De(e,t,r+i-o,n,o,s,a,c,l)}function Br(e,t,r,n,i,s,o,a,c){let l=n;for(let u of r){let f=kl[u];if(!f){l+=4*s;continue}for(let d=0;d<f.length;d++){let p=f[d];for(let h=0;h<p.length;h++)p[h]==="1"&&De(e,t,l+h*s,i+d*s,s,s,o,a,c)}l+=6*s}}function co(e,t,r,n,i,s,{exactFit:o=!1}={}){if(!t||!t.width||!t.height)return;let a=t.width,c=t.height,l=t.data,u=e.data,f=e.width,d,p,h,g;if(o)d=Math.max(1,i),p=Math.max(1,s),h=r,g=n;else{let _=Math.min(i/a,s/c);d=Math.max(1,Math.round(a*_)),p=Math.max(1,Math.round(c*_)),h=r+Math.floor((i-d)/2),g=n+Math.floor((s-p)/2)}let m=new Int32Array(d),y=new Int32Array(d),k=new Float32Array(d),x=a-1,C=c-1;for(let _=0;_<d;_++){let S=(_+.5)*a/d-.5,A=S<0?0:S>x?x:S|0,B=A<x?A+1:x;m[_]=A<<2,y[_]=B<<2,k[_]=S<0||S>x?0:S-A}let b=a<<2;for(let _=0;_<p;_++){let S=(_+.5)*c/p-.5,A=S<0?0:S>C?C:S|0,B=A<C?A+1:C,P=S<0||S>C?0:S-A,O=1-P,R=A*b,L=B*b,D=(g+_)*f+h<<2;for(let U=0;U<d;U++,D+=4){let z=k[U],W=1-z,N=W*O,q=z*O,he=W*P,V=z*P,X=m[U],T=y[U],v=R+X,F=R+T,te=L+X,ce=L+T,Z=l[v+3],re=l[F+3],Q=l[te+3],$=l[ce+3];if(Z===255&&re===255&&Q===255&&$===255){let Y=l[v]*N+l[F]*q+l[te]*he+l[ce]*V,fe=l[v+1]*N+l[F+1]*q+l[te+1]*he+l[ce+1]*V,ie=l[v+2]*N+l[F+2]*q+l[te+2]*he+l[ce+2]*V;u[D]=Y+.5|0,u[D+1]=fe+.5|0,u[D+2]=ie+.5|0,u[D+3]=255}else{let Y=N*Z,fe=q*re,ie=he*Q,E=V*$,I=Y+fe+ie+E;if(I>0){let le=1-I/255,w=(l[v]*Y+l[F]*fe+l[te]*ie+l[ce]*E)/255,M=(l[v+1]*Y+l[F+1]*fe+l[te+1]*ie+l[ce+1]*E)/255,j=(l[v+2]*Y+l[F+2]*fe+l[te+2]*ie+l[ce+2]*E)/255;u[D]=w+u[D]*le+.5|0,u[D+1]=M+u[D+1]*le+.5|0,u[D+2]=j+u[D+2]*le+.5|0}u[D+3]=255}}}}function lo(e,t,r,n,i,s,o=10){let a=Math.max(0,r),c=Math.max(0,n),l=Math.min(e.width,r+i),u=Math.min(e.height,n+s);if(Dr&&t){for(let p=c;p<u;p++){let h=Math.floor((p-n)/o),g=p*e.width;for(let m=a;m<l;){let y=Math.floor((m-r)/o),k=Math.min(l,r+(y+1)*o);t.fill((h+y&1)===0?4294110956:4293058268,g+m,g+k),m=k}}return}for(let f=c;f<u;f++){let d=Math.floor((f-n)/o);for(let p=a;p<l;p++){let h=(d+Math.floor((p-r)/o)&1)===0?236:220,g=f*e.width+p<<2;e.data[g]=h,e.data[g+1]=h+2,e.data[g+2]=h+6,e.data[g+3]=255}}}function Bl(e){let t=0,r=0;for(let n=0;n<16;n++)for(let i=0;i<16;i++){let s=(n*16+i)*3;if(i+1<16){let o=s+3;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}if(n+1<16){let o=s+48;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}}return r>0?t/r:0}function Dl(e,t=3){if(!e||e.length<=1)return{frames:e||[],heroIndex:0,hasMotion:!1};let r=e.map(h=>Hn(h)),n=r.map(Bl),i=Math.max(...n),s=e.map((h,g)=>{let m=Number(h.stepMad||0),y=Math.max(1,Number(h.dwellRatio||1)),k=i>=6&&n[g]<3?.05:1;return 1/(1+Math.max(0,m-2.2)*.14)*Math.min(2.6,Math.sqrt(y))*k}),o=0;if(n[0]<3&&i>=6){let h=Math.min(6,i*.45),g=n.findIndex(m=>m>=h);g>0&&(o=g)}let a=0,c=o===0?1:0,l=-1;for(let h=0;h<e.length;h++){if(h===o)continue;let g=Ir(r[o],r[h],{shiftRange:0}),m=g.globalRgbMad+g.peakBlockMad*.5;m>a&&(a=m);let y=m*s[h];y>l&&(l=y,c=h)}if(a<4.5){let h=o,g=-1;for(let m=0;m<e.length;m++){let y=n[m]*s[m];y>g&&(g=y,h=m)}return{frames:[e[h]],heroIndex:0,hasMotion:!1}}let u=[o,c],f=Math.min(t,e.length);for(;u.length<f;){let h=-1,g=-1,m=0;for(let y=0;y<e.length;y++){if(u.includes(y))continue;let k=1/0;for(let C of u){let b=Ir(r[C],r[y],{shiftRange:0}),_=b.globalRgbMad+b.peakBlockMad*.4;_<k&&(k=_)}let x=k*s[y];x>g&&(g=x,m=k,h=y)}if(h===-1||m<3.6)break;u.push(h)}u.sort((h,g)=>h-g);let d=0,p=-1;for(let h=0;h<u.length;h++){let g=u[h],m=n[g]*s[g];m>p&&(p=m,d=h)}return{frames:u.map(h=>e[h]),heroIndex:d,hasMotion:!0}}function Lr(e,t,r,n,i,s,o,a,c){lo(e,t,i,s,o,a,c.tile),ao(e,t,i,s,o,a,1,c.borderR??148,c.borderG??163,c.borderB??184),co(e,r,i+c.padX,s+c.padTop,o-c.padX*2,a-c.padTop-c.padX),De(e,t,i+2,s+2,c.pillW,c.pillH,c.pillBgR??15,c.pillBgG??23,c.pillBgB??42,255),Br(e,t,`F${n+1}`,i+c.pillTextX,s+c.pillTextY,1,248,250,252),c.drawArrow&&Br(e,t,">",i+o+2,s+Math.floor((a-c.arrowOff)/2),2,244,63,94)}function fo(e,{cellSize:t=400,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let m of e){let y=null;try{y=Wn(m.buffer,{maxGifSamples:4,densePeaks:!0})}catch{let k=et(m.buffer);if(k==="webp"){s.push(m);continue}if(k==="gif")try{y=Wn(m.buffer,{maxGifSamples:1,densePeaks:!1,salvageFirstFrame:!0})}catch{}}if(y)if(y.samples.length>0){let k=y.animated?Dl(y.samples,3):{frames:[y.samples[0]],heroIndex:0,hasMotion:!1};y.samples=k.frames;let x=k.heroIndex||0;i.push({...m,decoded:y,displayFrames:k.frames,heroIndex:x,heroFrame:k.frames[x]||k.frames[0]||null,hasMotion:k.hasMotion})}else et(m.buffer)==="webp"&&s.push(m)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let o=Math.min(r,i.length),a=Math.ceil(i.length/o),c=38,l=Math.max(240,t),u=Math.round(l*.94)+c,f=n+o*(l+n),d=n+a*(u+n),p=new Pr.PNG({width:f,height:d}),h=Dr&&p.data.byteOffset%4===0?new Uint32Array(p.data.buffer,p.data.byteOffset,p.data.byteLength>>2):null;return De(p,h,0,0,f,d,241,245,249,255),i.forEach((m,y)=>{let k=y+1;m.cellNumber=k;let x=n+y%o*(l+n),C=n+Math.floor(y/o)*(u+n);De(p,h,x,C,l,u,255,255,255,255),ao(p,h,x,C,l,u,2,203,213,225),De(p,h,x+2,C+2,l-4,c-2,248,250,252,255),De(p,h,x+2,C+c,l-4,1,226,232,240,255);let b=`#${k}`;De(p,h,x+8,C+6,b.length*18+14,26,37,99,235,255),Br(p,h,b,x+15,C+9,3,255,255,255);let _=m.displayFrames||m.decoded.samples,S=!!(m.hasMotion&&_.length>1),A=x+8,B=C+c+7,P=l-16,O=u-c-14;if(S){let R=_.length>=3?"GIF 1>2>3":"GIF 1>2",L=R.length*12+12;De(p,h,x+l-L-8,C+7,L,24,219,39,119,255),Br(p,h,R,x+l-L-2,C+12,2,255,255,255),De(p,h,A,B,P,O,30,41,59,255);for(let X=A+8;X<A+P-10;X+=18)De(p,h,X,B+3,8,5,226,232,240,255),De(p,h,X,B+O-8,8,5,226,232,240,255);let D=A+6,U=B+12,z=P-12,W=O-24,N=Math.min(_.length-1,Math.max(0,Number(m.heroIndex||0))),q=_[N]||_[0];if((q&&q.height>0?q.width/q.height:1.5)<1.32){let T=Math.max(76,Math.round((z-8)*.285)),v=z-T-8,F=D+v+8;Lr(p,h,q,N,D,U,v,W,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let te=8,ce=Math.floor((W-te*(_.length-1))/_.length);_.forEach((Z,re)=>{let Q=re===N,$=U+re*(ce+te);if(Lr(p,h,Z,re,F,$,T,ce,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:Q?217:15,pillBgG:Q?119:23,pillBgB:Q?6:42,borderR:Q?245:148,borderG:Q?158:163,borderB:Q?11:184,drawArrow:!1}),re<_.length-1){let Y=F+Math.floor(T/2),fe=$+ce+2;De(p,h,Y-4,fe,9,2,248,250,252,255),De(p,h,Y-2,fe+2,5,2,248,250,252,255),De(p,h,Y,fe+4,1,1,248,250,252,255)}})}else{let T=Math.round((W-8)*.64),v=U+T+8,F=Math.max(48,W-T-8);Lr(p,h,q,N,D,U,z,T,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let te=12,ce=Math.floor((z-te*(_.length-1))/_.length);_.forEach((Z,re)=>{let Q=re===N;Lr(p,h,Z,re,D+re*(ce+te),v,ce,F,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:Q?217:15,pillBgG:Q?119:23,pillBgB:Q?6:42,borderR:Q?245:148,borderG:Q?158:163,borderB:Q?11:184,arrowOff:12,drawArrow:re<_.length-1})})}}else lo(p,h,A,B,P,O,10),co(p,_[0],A+4,B+4,P-8,O-8)}),{pngBuffer:Pr.PNG.sync.write(p,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}var Rl="agy-stickers/1",ho=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function po(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function Fl(e){let t=String(e||"").split("/").filter(Boolean);if(t.length===0||t.some(n=>n==="__MACOSX"||n.startsWith(".")))return!0;let r=t[t.length-1].toLowerCase();return r==="thumbs.db"||r==="ehthumbs.db"||r==="desktop.ini"}function Rr(e){let t=Ie.resolve(String(e||"")),r=[],n=t;for(;;)try{let i=Ye.realpathSync(n);return r.length>0?Ie.join(i,...r.reverse()):i}catch{let i=Ie.dirname(n);if(i===n)return t;r.push(Ie.basename(n)),n=i}}function Fr(e){let t=Ie.resolve(String(e||""));return process.platform==="win32"||process.platform==="darwin"?t.toLowerCase():t}function uo(e,t){let r=Fr(e),n=Fr(t);if(r===n)return!0;let i=Ie.sep,s=n.endsWith(i)?n:n+i;return r.startsWith(s)}var Ul=new Set(["library.json","usage-state.json","fingerprints.json","desktop-state.json",".library.lock",".usage.lock",".sidecar-lease.json"]);function jl(e,t){let r=String(t??"").trim();if(!r)throw new Error("Export pack path cannot be empty");let n=Ie.resolve(r),i=Rr(n),s=Rr(e.dataDir),o=Rr(e.mediaDir),a=Rr(e.batchesDir);if(uo(i,o)||uo(i,a))throw new Error(`Refusing to export pack inside protected library media/batches directory: ${n}`);if(Fr(Ie.dirname(i))===Fr(s)&&Ul.has(Ie.basename(i).toLowerCase()))throw new Error(`Refusing to overwrite protected library core file: ${n}`);if(Ie.extname(n).toLowerCase()!==".zip")throw new Error(`Export pack path must have a .zip extension: ${n}`);let c=!1;try{Ye.lstatSync(n),c=!0}catch(l){if(l?.code!=="ENOENT")throw l}if(c)throw new Error(`Refusing to overwrite existing file: ${n}`);return n}function Gl(e,t){Ye.mkdirSync(Ie.dirname(e),{recursive:!0});let r=null;try{r=Ye.openSync(e,"wx")}catch(n){throw n?.code==="EEXIST"?new Error(`Refusing to overwrite existing file: ${e}`):n}try{let n=0;for(;n<t.length;){let i=Ye.writeSync(r,t,n,t.length-n);if(i<=0)throw new Error("Failed to write complete export archive");n+=i}}catch(n){try{Ye.closeSync(r)}catch{}r=null;try{Ye.unlinkSync(e)}catch{}throw n}finally{if(r!==null)try{Ye.closeSync(r)}catch{}}}function go(e,{includePerceptual:t=!0,thresholds:r=Mr}={}){let n=e.listAll(),i=t?e.readFingerprints():{},s=!1,o=new Tr([],r);for(let a of n){if(!t){o.add(null,a.hash);continue}let c=i[a.hash];if(!c&&a.hash&&a.ext&&a.ext!=="webp")try{let l=Nr(e.readMediaBytes(a),{includeFingerprint:!0,fullGifKeyframes:!1});l.fingerprint&&(c=l.fingerprint,i[a.hash]=c,s=!0)}catch{}!c&&a.dhash&&(c={dhash:a.dhash,aspect:a.height>0?Math.round(a.width/a.height*1e3):0,animated:!!a.animated,frameCount:1,fullKeyframes:!a.animated,grids:[]}),o.add(c,a.hash,a.animated?()=>e.readMediaBytes(a):null)}if(s)try{e.writeFingerprints(i)}catch{}return o}function mo(e,t,{dedupePerceptual:r=!0,...n}={}){if(!et(t)||t.length>vt)return{status:"unsupported"};let s=wr(t);if(e.hasExactHash(s))return{status:"exact_dup"};let o=Nr(t,{includeFingerprint:!0,fullGifKeyframes:!1});return!o.width||!o.height?{status:"unsupported"}:r&&o.fingerprint&&e.findDuplicate(o.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:c=>Nr(c,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(o.fingerprint,s,o.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:o}})}function yo(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function xo(e,{outPath:t}={}){let r=t!=null&&String(t).trim()!==""?jl(e,t):null,n=e.listAll();if(n.length===0)throw new Error("Library is empty; add at least one sticker first");if(n.length>ut)throw new Error(`A pack can contain at most ${ut} stickers`);let i={},s=[],o=0;n.forEach((u,f)=>{let d=e.readMediaBytes(u);if(o+=d.length,o>st-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(st/1024/1024)} MiB)`);let p=`media/${f}.${u.ext}`;i[p]=new Uint8Array(d.buffer,d.byteOffset,d.byteLength);let h=ze(u.aiPolicy);s.push({name:u.name,category:u.category,keywords:u.keywords,...u.lore?{lore:u.lore}:{},...h!=="normal"?{aiPolicy:h}:{},annotated:!!u.annotated,pendingTag:!!u.pendingTag,file:p})}),i["manifest.json"]=vr(JSON.stringify({format:Rl,exportedAt:new Date().toISOString(),count:s.length,stickers:s},null,2));let a=Buffer.from(Wi(i,{level:6})),c=Nl.createHash("sha256").update(a).digest("hex").slice(0,12);if(r)return Gl(r,a),{path:r,count:s.length,bytes:a.length};let l=Ie.join(e.exportsDir,`agy-stickers-${c}.zip`);return Oe(l,a),{path:l,count:s.length,bytes:a.length}}function $l(e,{maxEntries:t=ut+5,maxTotalBytes:r=st*2,maxEntryBytes:n=vt}={}){let i=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),s=Object.create(null),o=0,a=0,c=Math.max(t*8,4096),l=0,u=0,f=new Vi(p=>{let h=String(p.name||"");if(h.endsWith("/"))return;if(++a>c)throw new Error(`Too many entries in pack (limit ${ut})`);let g=po(h),m=Fl(g);if(!m&&++o>t)throw new Error(`Too many entries in pack (limit ${ut})`);let y=g==="manifest.json"?Math.min(n,4*1024*1024):n;if(typeof p.originalSize=="number"&&p.originalSize>=0){if(p.originalSize>y)throw new Error(`${g} exceeds per-image size limit`);if(l+=p.originalSize,l>r)throw new Error("Uncompressed pack size exceeds safety limit")}let k=m?null:[],x=0;p.ondata=(C,b,_)=>{if(C)throw C;if(b&&b.byteLength>0){if(x+=b.byteLength,u+=b.byteLength,x>y)throw new Error(`${g} exceeds per-image size limit`);if(u>r)throw new Error("Uncompressed pack size exceeds safety limit");k&&k.push(b)}_&&k&&(s[g]=k.length===1?k[0]:new Uint8Array(Buffer.concat(k)))},p.start()});f.register(Ki),f.register(Sn);let d=65536;for(let p=0;p<i.length;p+=d){let h=Math.min(i.length,p+d);f.push(i.subarray(p,h),h>=i.length)}return s}function bo(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>st)throw new Error(`Pack archive is too large (limit ${Math.round(st/1024/1024)} MiB)`);let n=$l(t),i=f=>String(f||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=[],o=[];if(Object.hasOwn(n,"manifest.json")){let f=JSON.parse(Sr(n["manifest.json"]));if(!f||typeof f!="object"||!Array.isArray(f.stickers))throw new Error("Invalid pack manifest: stickers must be an array");if(f.stickers.length>ut)throw new Error(`Pack manifest exceeds limit (${ut} stickers)`);for(let d of f.stickers){if(!d||typeof d!="object"||Array.isArray(d)){s.push("Skipped invalid non-object manifest entry");continue}o.push({rel:po(d.file),name:i(d.name),category:i(d.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(d.keywords),lore:it(d.lore),aiPolicy:d.aiPolicy!==void 0&&ft(d.aiPolicy)?ze(d.aiPolicy):void 0,annotated:!!d.annotated,pendingTag:d.pendingTag!==void 0?!!d.pendingTag:!i(d.keywords)})}}else o=Object.keys(n).filter(f=>ho.has(Ie.extname(f).toLowerCase())).map(f=>({rel:f,name:`untagged_${Ie.parse(f).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0}));let a=go(e,{includePerceptual:r}),c=[],l={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0};for(let f of o)try{let d=Object.hasOwn(n,f.rel)?n[f.rel]:null;if(!d)throw new Error(`Missing image file ${f.rel}`);let p=Buffer.from(d.buffer,d.byteOffset,d.byteLength);if(p.length>vt)throw new Error(`${f.rel} exceeds per-image size limit`);let h=mo(a,p,{dedupePerceptual:r,name:f.name||Ie.parse(f.rel).name,category:f.category,keywords:f.keywords,...f.lore?{lore:f.lore}:{},...f.aiPolicy?{aiPolicy:f.aiPolicy}:{},annotated:f.annotated,pendingTag:f.pendingTag});yo(h,l,c,!0),h.status==="unsupported"&&s.push(`${f.rel}: unsupported or corrupted image`)}catch(d){s.push(d.message)}let u=e.addStickersBatch(c);return l.skippedDuplicate+=u.duplicates.length,s.push(...u.errors),{added:u.added.length,skippedDuplicate:l.skippedDuplicate,skippedExact:l.skippedExact,skippedPerceptual:l.skippedPerceptual,skippedUnsupported:l.skippedUnsupported,pendingTag:l.pendingTag,total:o.length,errors:s}}function wo(e,t=!0,r=[]){for(let n of Ye.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Ie.join(e,n.name);if(n.isDirectory())t&&wo(i,!0,r);else if(n.isFile()){let s=Ie.extname(n.name).toLowerCase();(ho.has(s)||s==="")&&r.push(i)}}return r}function vo(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Ie.resolve(t);if(!Ye.existsSync(s)||!Ye.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let o=wo(s,r),a=go(e,{includePerceptual:n}),c=0,l={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},u=[],f=[];for(let p of o){if(u.length>=i)break;c++;try{let h=Ye.statSync(p);if(h.size===0||h.size>vt){l.skippedUnsupported++;continue}let g=Ye.readFileSync(p),m=Ie.parse(p).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),y=mo(a,g,{dedupePerceptual:n,name:m?m.slice(0,20):`untagged_${u.length+1}`});yo(y,l,u)}catch(h){f.push(`${Ie.basename(p)}: ${h.message}`)}}let d=e.addStickersBatch(u);return l.skippedDuplicate+=d.duplicates.length,f.push(...d.errors),{folder:s,folderHint:Ie.basename(s),scanned:c,added:d.added.length,skippedDuplicate:l.skippedDuplicate,skippedExact:l.skippedExact,skippedPerceptual:l.skippedPerceptual,skippedUnsupported:l.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:f.slice(0,20)}}var zl="https://generativelanguage.googleapis.com/v1beta",Hl="https://api.openai.com/v1",Yl=/^gemini-(?:1(?:\.\d+)?|2(?:\.[05])?)(?:-|$)/i,So=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,ql=/unknown name\s*["']?thinking/i,Qt=new Map,er=new Set;function ko(e,t){Qt.size>=256&&!Qt.has(e)&&Qt.clear(),Qt.set(e,!!t)}function Wl(e,t){let r=`${e}|${String(t||"").toUpperCase()}`;er.size>=512&&!er.has(r)&&er.clear(),er.add(r)}function Kl(e,t){let r=Qt.get(t);if(r!==void 0)return r;let n=String(e||"").trim().replace(/^models\//i,"");return Yl.test(n)?!1:/^gemini-/i.test(n)||/thinking/i.test(n)}function Vl(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&Xr(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function _o(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function yt(e,t){let r=String(e||"");for(let n of _o(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function Xl(e,t){let r=String(e||"").trim().replace(/\/+$/,"");try{let i=new URL(r);r=`${i.origin.toLowerCase()}${i.pathname.replace(/\/+$/,"")}`}catch{r=r.toLowerCase()}let n=String(t||"").trim().replace(/^models\//i,"").toLowerCase();return`${r}|${n}`}function Eo(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function Jl(e,t){let r=String(e||"");return r?_o(t,4).some(n=>r.includes(n)):!1}function Ur(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function Ao(e,t,r){let n=new Set([Eo(t)]);if(r.trim()){let i=Eo(r);i&&n.add(i)}return n.has(e)}function Co(e){return String(e??"").trim().toLowerCase()==="precision"?"precision":"fast"}function To({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:o,mode:a,tagMode:c,batchSize:l,allowEmptyModel:u=!1}={}){let f=String(t||(r?"env":"auto")).trim().toLowerCase(),d=Co(a??c),p=d==="precision"?8:16;if(!["auto","manual","env","none"].includes(f))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let h=null;if((f==="env"||f==="auto"&&r)&&(h=wi(r),!h))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let g=String(e||h?.provider||"openai").trim().toLowerCase();if(g!=="gemini"&&g!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let m=g==="gemini",y=h?.defaultBaseUrl||(m?zl:Hl),k=h?process.env[h.baseUrlEnv]||"":(m?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",x=h?process.env[h.modelEnv]||"":(m?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",C=Vl(i||k||y),b=new URL(C),_=b.origin.toLowerCase(),S=Xr(b.hostname),A="";if(f==="none"){if(!S)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${b.host}.`)}else if(f==="manual"){if(A=String(n||"").trim(),!A&&!S)throw new Error(`Please paste a session API key for ${b.host}, or choose a detected environment variable.`)}else if(f==="env"||h){if(S)throw new Error(`Refusing to send environment variable ${h.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!Ao(_,h.defaultBaseUrl,k))throw new Error(`Refusing to send ${h.envName} to unrecognized host "${b.host}". Match the endpoint to ${new URL(h.defaultBaseUrl).host}, set ${h.baseUrlEnv}, or paste a manual session key.`);if(A=String(process.env[h.envName]||"").trim(),!A)throw new Error(`Environment variable ${h.envName} is empty or not set.`)}else{let L=(m?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",D=!S&&Ao(_,y,k);if(A=String(n||"").trim()||(D?String(L).trim():""),!A&&!S)throw new Error(`Missing API key for ${b.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${m?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let B=String(s||(f==="env"||!i&&f==="auto"?x:"")||"").trim();if(!B&&!u)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");let O=l!=null&&l!==""&&typeof l!="boolean"?Number(l):NaN,R=Number.isFinite(O)&&O>=1?Math.max(1,Math.min(16,Math.floor(O))):p;return{provider:g,keySource:f,envKeyName:h?.envName||"",apiKey:A,baseUrl:C,model:B,lang:qe(o),tagMode:d,batchSize:R}}function Zl(e,t){let r=String(e??"");return r.length<=t?r:Array.from(r).slice(0,t).join("")}function Io(e){return Zl(String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),240)}function Ql(e,{lang:t="en",mode:r="sheet",contextHint:n="",tagMode:i="fast"}={}){let s=t==="zh",o=Co(i)==="precision",a=bi(t).join(s?"\u3001":", "),c=Io(n),l=e.map((f,d)=>{let p=r==="sheet"?`#${f.cellNumber}`:`Image ${d+1}`,h=!!(f.decoded?.animated??f.animated),g=f.decoded?.frameCount||0,m=h?s?` [GIF${g?`\xB7${g}f`:""}\xB7F1\u2192F3\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${g?` ${g}f`:""}; F1->F3 one subject]`:"";return`${p} -> id="${f.id}"${m}`}).join(`
`);if(s){let f=[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2\u300D\u683C\u5185\u91D1\u8272\u8FB9\u6846\u5927\u56FE(\u4E0A\u65B9\u6216\u5DE6\u4FA7)\u662F\u76F8\u90BB\u8FDE\u5E27\u7684\u9AD8\u6E05\u4E3B\u5E27\u653E\u5927\uFF0C\u6574\u683C\u540C\u5C5E\u540C\u4E00\u52A8\u56FE\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u517C\u770B\u5927\u4E3B\u5E27\u4E94\u5B98\u7EC6\u8282\u4E0E F1\u2192F3 \u52A8\u4F5C\u548C\u5B57\u5E55\u6F14\u53D8\u3002","2. \u8BA4\u4EBA/\u8BA4\u89D2\u8272\u4F18\u5148\uFF1A\u51FA\u73B0\u53EF\u8FA8\u8BC6\u7684\u771F\u5B9E\u4EBA\u7269(\u660E\u661F/\u6B4C\u624B/\u7231\u8C46/\u4E3B\u64AD/\u9009\u624B)\u3001\u52A8\u6F2B\u6216\u6E38\u620F\u89D2\u8272\u3001\u865A\u62DF\u4E3B\u64AD\u3001\u5F71\u89C6\u5267\u540D\u573A\u9762\u6216\u70ED\u6897\u539F\u578B\u65F6\uFF0C\u52A1\u5FC5\u5C06\u51C6\u786E\u59D3\u540D/\u89D2\u8272\u540D/\u4F5C\u54C1\u540D\u5199\u5165 name \u6216 keywords\uFF08\u6709\u5B57\u5E55\u6216\u5DF2\u8BA4\u51FA\u5267\u540D\u4E5F\u7EDD\u4E0D\u53EA\u6284\u5B57\uFF0C\u5FC5\u8865\u5177\u4F53\u4EBA\u7269/\u89D2\u8272\u540D\u4E0E\u51FA\u5904\uFF09\uFF1B\u771F\u4EBA\u649E\u8138\u65E0\u961F\u670D/\u5267\u96C6\u94C1\u8BC1\u65F6\u5B81\u5199\u6218\u961F/\u4F5C\u54C1\u540D+\u5916\u8C8C\uFF0C\u4E25\u7981\u5F20\u51A0\u674E\u6234\u9519\u8BA4\u4ED6\u4EBA\u6216\u865A\u62DF\u4E3B\u64AD\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${a}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4EBA\u7269/\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD\uFF08\u7981\u5199\u201C\u52A8\u56FE/GIF/\u9759\u6001\u56FE/\u8868\u60C5\u5305\u201D\u7B49\u683C\u5F0F\u5E9F\u8BCD\uFF09\uFF1B\u82E5\u5C5E\u77E5\u540D\u70ED\u6897\uFF0C\u52A1\u5FC5\u8865\u51652~4\u4E2A\u804A\u5929\u5E38\u7528\u63A5\u6897\u53E3\u5934\u7985/\u5BF9\u6697\u53F7\u77ED\u8BCD/\u539F\u53F0\u8BCD\u3002","5. lore(\u9009\u586B\uFF0C\u226418\u5B57\uFF1B\u666E\u901A\u56FE\u6216\u62FF\u4E0D\u51C6\u5FC5\u7559\u7A7A\u4E25\u7981\u778E\u7F16): \u4EC5\u9AD8\u7F6E\u4FE1\u8BA4\u51FA\u77E5\u540D\u6897/\u7279\u5B9A\u8BED\u5883\u65F6\u586B\u5199\u7B80\u6D01\u63D0\u793A(\u5982\u201C\u81EA\u5632\u8BA4\u9519\u7528\u201D\u201C\u719F\u4EBA\u8C03\u4F83\xB7\u770B\u573A\u5408\u201D)\u3002",'6. risk(\u9009\u586B\uFF0C\u9ED8\u8BA4"safe"\uFF0C\u4ECE\u5BBD\u4E0D\u6EE5\u62E6): \u81EA\u5632\u9ED1\u8272\u5E7D\u9ED8/\u5938\u5F20\u5410\u69FD/\u4E2D\u4E8C\u62BD\u8C61/\u666E\u901A\u6076\u641E\u4E00\u5F8B\u7701\u7565\uFF1B\u4EC5\u73B0\u5B9E\u4EC7\u6068/\u79CD\u65CF\u5730\u57DF\u6B67\u89C6/\u9488\u5BF9\u5177\u4F53\u771F\u4EBA\u7684\u6076\u6027\u4EBA\u8EAB\u653B\u51FB\u586B"high"\uFF1B\u4EC5\u6D89\u6027\u53D6\u5411\u654F\u611F/\u6307\u540D\u7C89\u9ED1\u5F15\u6218/\u771F\u707E\u7978\u5730\u72F1\u6897\u586B"edgy"\u3002'];return o&&f.push("[\u7CBE\u51C6\u6A21\u5F0F] \u672C\u6279\u5DF2\u5207\u6362\u9AD8\u6E05\u5927\u683C\u5E03\u5C40\uFF1A\u8BF7\u7EC6\u770B\u6BCF\u683C\u4E94\u5B98\u7279\u5F81\u3001\u670D\u9970/\u961F\u670D\u3001\u80CC\u666F\u9053\u5177\u3001\u89D2\u843D\u6C34\u5370\u4E0E\u5FAE\u5C0F\u5B57\u5E55\uFF0C\u5C3D\u91CF\u7ED9\u51FA\u7CBE\u786E\u7684\u4EBA\u7269/\u89D2\u8272/\u4F5C\u54C1\u540D\u4E0E\u9AD8\u9891\u63A5\u6897\u8BCD\uFF1B\u62FF\u4E0D\u51C6\u65F6\u4F9D\u7136\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\uFF0C\u7EDD\u4E0D\u76F2\u731C\u9519\u8BA4\u3002"),c&&f.push(`[\u4E00\u6B21\u6027\u5708\u5B50\u53C2\u8003] ${c}\u3002\u8BF7\u79EF\u6781\u5728\u8BE5\u5708\u5B50\u8303\u56F4\u5185\u8FA8\u8BA4\u7279\u5F81\u543B\u5408\u7684\u4EBA\u7269\u3001\u89D2\u8272\u4E0E\u5708\u5185\u6897\u5E76\u5199\u5165\u51C6\u786E\u540D\u5B57\uFF1B\u540C\u65F6\u5B88\u4F4F\u53CD\u951A\u70B9\u7EA2\u7EBF\uFF1A\u4EC5\u5BF9\u660E\u663E\u65E0\u5173\u6216\u4EC5\u5916\u89C2\u7565\u4F3C\u7684\u6DF7\u5165\u56FE/\u8DEF\u4EBA\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\u5E76\u7559\u7A7Alore\uFF0C\u4E25\u7981\u786C\u5957\u9519\u8BA4\u3002`),f.push(l,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4(\u666E\u901A\u5B89\u5168\u56FE\u53EF\u7701\u7565lore\u4E0Erisk)\uFF1A[{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),f.join(`
`)}let u=[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2" cells show a gold-bordered enlarged Hero keyframe (top or left) beside the chronological F1->F3 strip\u2014all ONE animated subject (never count multiples); use the Hero frame for crisp faces/text and the strip for motion & caption punchlines.',"2. Identity-first: whenever a cell depicts a recognizable real person (celebrity/idol/streamer/athlete/pro), anime/game character, VTuber, film/TV scene, or known meme, put their accurate name/character/source in name or keywords (never merely copy on-screen captions or stop at only the show name\u2014include the character/actor/figure too); when live-action faces look similar without matching jersey/show proof, prefer team/show + objective appearance rather than misattributing a teammate or VTuber.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${a}.`,'4. keywords: 6-10 space-separated words (person/subject + emotion/text + chat slang; never waste slots on format filler like "gif/animated"; for known memes, include 2-4 real reply catchphrases or iconic quote words people type in chat).','5. lore (optional, <=35 chars; OMIT for ordinary memes or when unsure\u2014never hallucinate): only for high-confidence memes/subtext, write a concise context cue (e.g., "self-roast apology", "banter only").','6. risk (optional, default "safe" \u2014 pragmatic, never over-block): keep self-deprecating dark humor, exaggerated roasting/venting, absurd banter, and ordinary parody as default ("safe"); use "high" strictly for hate speech/racism/extremism/slurs/malicious personal attacks, and "edgy" ONLY for sensitive orientation/identity jabs, targeted fandom flamebait, or real-tragedy gallows humor.'];return o&&u.push("[Precision mode] Higher-resolution cells provided: inspect faces, jerseys/costumes, props, watermarks, and tiny captions carefully for accurate person/character/source names and real chat slang; stay objective whenever uncertain rather than misattributing."),c&&u.push(`[One-time circle hint] ${c}. Actively identify matching figures, characters, and subculture memes within this circle and put accurate names in name/keywords; uphold ANTI-ANCHORING RULE: NEVER force-fit lookalikes (similar glasses/build), other figures, or ordinary memes\u2014tag them objectively and omit lore.`),u.push(l,'Return ONLY JSON array (omit lore & risk for ordinary safe memes): [{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),u.join(`
`)}function Mo(e){let t=String(e||"").trim(),r=s=>{let o=s.trim(),a=o.indexOf("["),c=o.lastIndexOf("]");if(a===-1||c===-1||c<=a)return{found:!1,parsed:null};try{let f=JSON.parse(o.slice(a,c+1));if(Array.isArray(f))return{found:!0,parsed:f}}catch{}let l=/\[\s*\{/g,u;for(;(u=l.exec(o))!==null;){let f=0,d=!1,p=!1;for(let h=u.index;h<o.length;h++){let g=o[h];if(d){p?p=!1:g==="\\"?p=!0:g==='"'&&(d=!1);continue}if(g==='"')d=!0;else if(g==="[")f++;else if(g==="]"&&(f--,f===0)){try{let m=JSON.parse(o.slice(u.index,h+1));if(Array.isArray(m))return{found:!0,parsed:m}}catch{}break}}}return{found:!0,parsed:null}},n=!1;for(let s of t.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)){let o=r(s[1]);if(o.parsed)return o.parsed;o.found&&(n=!0)}let i=r(t);if(i.parsed)return i.parsed;throw i.found||n?new Error("Model response contained malformed JSON"):new Error("Model response did not contain a valid JSON array")}function jr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function Lo(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function ef(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${yt(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${yt(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function tr({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:o=fetch,signal:a}){let c;try{c=await o(e,{method:t,headers:r,redirect:"error",signal:a,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(l){throw a?.aborted||l?.name==="AbortError"?Ur():new Error(`${i} request failed: ${yt(l?.message||l,s)}`)}if(!c.ok){let l=typeof c.text=="function"?await c.text():"",u=new Error(`${i} HTTP ${c.status}: ${yt(l,s)}`);throw u.status=c.status,u.rawBody=l,u}return ef(c,i,s)}async function tf({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,thinkingLevel:s="LOW",fetchImpl:o=fetch,signal:a}){let c=String(t||"").trim().replace(/^models\//i,"");if(!c)throw new Error("Model ID is required.");let l=String(i||"").trim().replace(/\/+$/,""),u=`${l}/models/${encodeURIComponent(c)}:generateContent`,f=[{text:r},...n.map(P=>({inline_data:{mime_type:P.mimeType,data:P.base64}}))],d={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},p=Xl(l,c),h=Kl(c,p),g=String(s||"LOW").toUpperCase(),m=g==="MEDIUM"&&er.has(`${p}|MEDIUM`)?"LOW":g,y={temperature:.2,responseMimeType:"application/json",...h?{thinkingConfig:{thinkingLevel:m}}:{}},k,x=1;try{k=await tr({url:u,headers:d,body:{contents:[{parts:f}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(P){let O=P?.rawBody||P?.message||"";if(h&&P?.status===400&&So.test(O)&&!a?.aborted)if(m==="MEDIUM"&&!ql.test(O)){Wl(p,"MEDIUM"),y.thinkingConfig={thinkingLevel:"LOW"},x=2;try{k=await tr({url:u,headers:d,body:{contents:[{parts:f}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(R){let L=R?.rawBody||R?.message||"";if(R?.status===400&&So.test(L)&&!a?.aborted)delete y.thinkingConfig,x=3,k=await tr({url:u,headers:d,body:{contents:[{parts:f}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),ko(p,!1);else throw R}}else delete y.thinkingConfig,x=2,k=await tr({url:u,headers:d,body:{contents:[{parts:f}],generationConfig:y},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),ko(p,!1);else throw P}let b=(k?.candidates?.[0]?.content?.parts||[]).filter(P=>!P?.thought).map(P=>P?.text||"").join(""),_=k?.usageMetadata||{},S=Number(_.promptTokenCount||0),A=Number(_.candidatesTokenCount||0)+Number(_.thoughtsTokenCount||0),B;try{B=Mo(b)}catch(P){throw new Error(`Gemini API output parse failed: ${yt(P?.message||P,e)}`)}return{items:B,usage:{inputTokens:S,outputTokens:A,totalTokens:Number(_.totalTokenCount||S+A),apiCalls:x}}}async function rf({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=`${i}/chat/completions`,c={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},l=[{type:"text",text:r},...n.map(y=>({type:"image_url",image_url:{url:`data:${y.mimeType};base64,${y.base64}`}}))],u=await tr({url:a,headers:c,body:{model:t,temperature:.2,messages:[{role:"user",content:l}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:o}),f=u?.choices?.[0]?.message?.content,d=Array.isArray(f)?f.map(y=>typeof y=="string"?y:y?.text||"").join(""):String(f||""),p=u?.usage||{},h=Number(p.prompt_tokens||0),g=Number(p.completion_tokens||0),m;try{m=Mo(d)}catch(y){throw new Error(`OpenAI-compatible API output parse failed: ${yt(y?.message||y,e)}`)}return{items:m,usage:{inputTokens:h,outputTokens:g,totalTokens:Number(p.total_tokens||h+g),apiCalls:1}}}function nf(e,t,r){let n=[],i=[],s=new Set;for(let o of Array.isArray(e)?e:[]){if(!o||typeof o!="object")continue;let a=String(o.id||"").trim();if(!a||!t.has(a)||s.has(a))continue;if([a,o.name,o.category,o.keywords,o.lore,o.risk,o.aiPolicy,o.ai_policy].some(g=>Jl(g,r))){i.push(`Sticker ${a}: rejected model output containing credential material`);continue}let c=String(o.name||"").trim(),l=String(o.keywords||"").trim();if(!c||!l){i.push(`Sticker ${a}: model omitted required name or keywords`);continue}let u=it(o.lore,{stripPlaceholders:!0}),f=cn(o.risk),d=o.aiPolicy??o.ai_policy,p=d!==void 0&&ft(d)?ze(d):"",h=p==="manual_only"||p==="dampen"?p:"";s.add(a),n.push({id:a,name:c,category:String(o.category||"").trim(),keywords:l,...u?{lore:u}:{},...f!=="safe"?{risk:f}:{},...h?{ai_policy:h}:{}})}return{accepted:n,rejectedErrors:i}}async function sf(e,t={}){let r=To(t),n=Io(t.contextHint),i=t.fetchImpl||fetch,s=t.signal,o=e.listAll().filter(_=>_.pendingTag&&!_.annotated);if(o.length===0)return{done:!0,mode:r.tagMode,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:jr()};let a=o.slice(0,r.batchSize),c={},l=a.map(_=>(c[_.id]=_.updatedAt||"",{id:_.id,name:_.name,ext:_.ext,animated:!!_.animated,buffer:e.readMediaBytes(_)})),u=r.tagMode==="precision"?480:400,{pngBuffer:f,sheetItems:d,directItems:p}=fo(l,{cellSize:u,cols:4}),h=jr(),g=[],m={manual_only:[],dampen:[]},y=0,k=r.provider==="gemini"?tf:rf,x=r.tagMode==="precision"?"MEDIUM":"LOW",C=async(_,S,A)=>{let B=Ql(_,{lang:r.lang,mode:A,contextHint:n,tagMode:r.tagMode}),P=await k({apiKey:r.apiKey,model:r.model,prompt:B,images:S,baseUrl:r.baseUrl,thinkingLevel:x,fetchImpl:i,signal:s});if(Lo(h,P.usage),s?.aborted){if(A==="direct")return g.push("Tagging cancelled before writing WebP batch"),!1;throw Ur()}let{accepted:O,rejectedErrors:R}=nf(P.items,new Set(_.map(L=>L.id)),r.apiKey);if(g.push(...R),O.length>0){let L=e.applyBatchTags(O,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:c});y+=L.updated,g.push(...L.errors),L.safetyProtected?.manual_only?.length&&m.manual_only.push(...L.safetyProtected.manual_only),L.safetyProtected?.dampen?.length&&m.dampen.push(...L.safetyProtected.dampen)}return!0};if(f&&d.length>0){if(s?.aborted)throw Ur();await C(d,[{mimeType:"image/png",base64:f.toString("base64")}],"sheet")}for(let _=0;_<p.length;_+=8){if(s?.aborted){if(y>0){g.push("Tagging cancelled before remaining WebP items completed");break}throw Ur()}let S=p.slice(_,_+8),A=S.map(B=>({mimeType:an(B.ext||"webp"),base64:B.buffer.toString("base64")}));try{if(!await C(S,A,"direct"))break}catch(B){if(y>0||h.apiCalls>0){g.push(yt(B?.message||B,r.apiKey));break}throw B}}let b=e.stats().pendingTag;return{done:b===0,mode:r.tagMode,pendingBefore:o.length,processed:a.length,updated:y,remainingPending:b,errors:g,safetyProtected:m,usage:h}}async function Po(e,t={}){let r=To(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(f=>f.pendingTag&&!f.annotated).length;if(i===0)return{mode:r.tagMode,totalPending:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:jr()};let s=Math.ceil(i/r.batchSize),o=0,a=0,c=[],l={manual_only:[],dampen:[]},u=jr();for(let f=0;f<s+2;f++){let d=e.listAll().filter(h=>h.pendingTag&&!h.annotated).length;if(d===0)break;o++;let p=Math.min(r.batchSize,d);n({batch:o,totalBatches:s,count:p});try{let h=await sf(e,t);if(a+=h.updated,Lo(u,h.usage),c.push(...h.errors),h.safetyProtected?.manual_only?.length&&l.manual_only.push(...h.safetyProtected.manual_only),h.safetyProtected?.dampen?.length&&l.dampen.push(...h.safetyProtected.dampen),h.updated===0){h.errors.length===0&&c.push(`Batch ${o}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<p)break}catch(h){c.push(`Batch ${o}: ${yt(h?.message||h,r.apiKey)}`);break}}return{mode:r.tagMode,totalPending:i,updated:a,remainingPending:e.stats().pendingTag,errors:c,safetyProtected:l,usage:u}}import ff from"node:crypto";import Ge from"node:fs";import uf from"node:os";import lt from"node:path";import{execFileSync as zo,spawn as df}from"node:child_process";import of from"node:crypto";function Bo(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let o=JSON.parse(e.subarray(16,16+i).toString("utf8")),a=e.subarray(s);return{tree:o,payload:a}}function Do(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function At(e,t){let{tree:r,payload:n}=Bo(e),i=Do(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),o=s+Number(i.size);if(s<0||o>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,o))}function*No(e){for(let t of Object.values(e||{}))t&&t.files?yield*No(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function Oo(e){return of.createHash("sha256").update(e).digest("hex")}function af(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(Oo(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=Oo(t),r.blocks=n}function Ro(e,t){let{tree:r,payload:n}=Bo(e),i=new Map;for(let[p,h]of Object.entries(t||{})){let g=Do(r,p);if(!g)throw new Error(`Target entry not found in ASAR: ${p}`);let m=Number(g.offset),y=m+Number(g.size);n.subarray(m,y).equals(h)||i.set(g,{start:m,end:y,data:Buffer.from(h)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([p,h])=>({entry:p,...h})).sort((p,h)=>p.start-h.start),o=[],a=0;for(let p of s){if(p.start<a||p.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");o.push(n.subarray(a,p.start)),o.push(p.data),a=p.end}o.push(n.subarray(a));let c=Buffer.concat(o);for(let p of No(r.files)){let h=Number(p.offset),g=h+Number(p.size),m=0;for(let y of s)if(h>=y.end)m+=y.data.length-(y.end-y.start);else if(h<y.end&&g>y.start&&p!==y.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(p.offset=String(h+m),i.has(p)){let y=i.get(p).data;p.size=y.length,af(p,y)}}let l=Buffer.from(JSON.stringify(r),"utf8"),u=l.length+3&-4,f=Buffer.alloc(16);f.writeUInt32LE(4,0),f.writeUInt32LE(u+8,4),f.writeUInt32LE(u+4,8),f.writeUInt32LE(l.length,12);let d=Buffer.alloc(u-l.length);return Buffer.concat([f,l,d,c])}import Nt from"node:fs";import Kn from"node:os";import Ne from"node:path";import{execFileSync as cf}from"node:child_process";var rr=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,nr=`
/* AGY_STICKERS_MAIN_END_V1 */
`,ir=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,sr=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function Gr(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Ne.resolve(t);Nt.existsSync(n)&&Nt.statSync(n).isDirectory()?r.push(Ne.join(n,"resources","app.asar"),Ne.join(n,"Contents","Resources","app.asar"),Ne.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Ne.join(Kn.homedir(),"AppData","Local");r.push(Ne.join(n,"Programs","Antigravity","resources","app.asar"),Ne.join(n,"Programs","antigravity","resources","app.asar"),Ne.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Ne.join(Kn.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=cf("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Ne.dirname(Nt.realpathSync(n));r.push(Ne.join(i,"resources","app.asar"),Ne.join(Ne.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Ne.join(Kn.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Ne.basename(n).toLowerCase()==="app.asar"&&Nt.existsSync(n)&&Nt.statSync(n).isFile())return Nt.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function $r(e){let t=At(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=At(e,n),s=Ne.posix.join(Ne.posix.dirname(n),"preload.js"),o;try{o=At(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let a=i.toString("utf8"),c=o.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(a))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!c.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let l=a.includes(rr.trim())&&a.includes(nr.trim()),u=c.includes(ir.trim())&&c.includes(sr.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:l&&u,partial:l!==u}}function Fo({dataDir:e}){let r=`;(() => {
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
    let perfNow = () => Date.now();
    try {
      const perfHooks = require('node:perf_hooks');
      if (typeof perfHooks?.performance?.now === 'function') perfNow = () => perfHooks.performance.now();
    } catch {}
    function writeAllSync(fd, str) {
      const buf = Buffer.from(str, 'utf8');
      let offset = 0;
      while (offset < buf.length) {
        const n = fs.writeSync(fd, buf, offset, buf.length - offset);
        if (!n || n <= 0) {
          const err = new Error('Short write on lock file');
          err.code = 'ESHORTWRITE';
          throw err;
        }
        offset += n;
      }
    }
    const isPidAlive = (pid) => {
      if (!Number.isInteger(pid) || pid <= 0) return false;
      try { process.kill(pid, 0); return true; } catch (err) { return err && err.code === 'EPERM'; }
    };

    function isLockStale() {
      const st = fs.statSync(lockPath);
      const ageMs = Date.now() - st.mtimeMs;
      let raw = '';
      try { raw = fs.readFileSync(lockPath, 'utf8'); } catch { return false; }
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
          writeAllSync(gcFd, gcToken + '\\n');
        } catch {
          try { fs.closeSync(gcFd); } catch {}
          gcFd = null;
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
          gcFd = null;
          try {
            if (fs.readFileSync(gcPath, 'utf8').includes(gcToken)) fs.unlinkSync(gcPath);
          } catch {}
        }
      }
    }

    function withLibraryLockSync(fn) {
      fs.mkdirSync(dataDir, { recursive: true });
      const token = process.pid + '-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10);
      const deadline = perfNow() + 4000;
      let fd = null;
      while (fd === null) {
        let openedFd = null;
        try {
          openedFd = fs.openSync(lockPath, 'wx');
          try {
            writeAllSync(openedFd, process.pid + '\\n' + Date.now() + '\\n' + token + '\\n');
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
            if (perfNow() > deadline) throw new Error('Library lock timed out');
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
})();`;return`${rr}${r}${nr}`}var Uo=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|\bdon'?t cry\b(?!-)|\bdon'?t be sad\b(?!-)|\bit'?s okay\b(?!-)|\bit'?s ok\b(?!-)|\bcheer up\b(?!-))/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|(?<!不|没|怎么|哪|岂)可以(?=(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*(?:$|[，,。.!！;；、~\s]))(?![^，。！!;\n]{0,12}[吗呢吧么?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|(?<!-)\bok\b(?!-)|(?<!-)\bokay\b(?!-)|(?<!-)\bnice\b(?!-)|(?<!-)\bgood\b(?!-)(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b(?!-)|(?<!-)\bfixed\b(?!-)|(?<!-)\bworks\b(?!-))/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b(?!-)|(?<!-)\bfire\b(?!-)|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b(?!-)|\bcinema\b)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function jo(e,t,r,n=5,i=null){if(!Array.isArray(t)||t.length===0)return null;let s=String(e||"").replace(/\u200B/g,""),o=s.trim();if(!o)return null;let a=s;if(s.includes("`")||s.includes("~")){let E=s.length,I=0,le="";for(;I<E;){if(I===0||s.charCodeAt(I-1)===10){let M=I;for(;M<E&&M-I<3&&s.charCodeAt(M)===32;)M++;let j=M<E?s.charCodeAt(M):-1;if(j===96||j===126){let H=0;for(;M+H<E&&s.charCodeAt(M+H)===j;)H++;if(H>=3){let ee=s.indexOf(`
`,M+H),K=!0;if(j===96){let ne=ee===-1?E:ee;for(let ae=M+H;ae<ne;ae++)if(s.charCodeAt(ae)===96){K=!1;break}}if(K){let ne=ee===-1?E:ee+1,ae=-1;for(;ne<E;){let ye=s.indexOf(`
`,ne),me=ye===-1?E:ye,G=ne;for(;G<me&&G-ne<3&&s.charCodeAt(G)===32;)G++;let J=0;for(;G+J<me&&s.charCodeAt(G+J)===j;)J++;let ue=G+J;for(;ue<me&&(s.charCodeAt(ue)===32||s.charCodeAt(ue)===9||s.charCodeAt(ue)===13);)ue++;if(J>=H&&ue===me){ae=ye===-1?E:ye+1;break}ne=ye===-1?E:ye+1}if(ae===-1)return null;le+=" ",I=ae;continue}}}}if(s.charCodeAt(I)===96){let M=0;for(;I+M<E&&s.charCodeAt(I+M)===96;)M++;let j=I+M,H=-1,ee=!1;for(;j<E;){if(s.charCodeAt(j)===10){let K=j+1;for(;K<E&&(s.charCodeAt(K)===32||s.charCodeAt(K)===9||s.charCodeAt(K)===13);)K++;if(K<E&&s.charCodeAt(K)===10){ee=!0;break}}if(s.charCodeAt(j)===96){let K=0;for(;j+K<E&&s.charCodeAt(j+K)===96;)K++;if(K===M){H=j+K;break}j+=K;continue}j++}if(H!==-1){le+=" ",I=H;continue}if(!ee)return null;le+=s.slice(I,I+M),I+=M;continue}le+=s[I++]}a=le}let c=s.match(/:([^:\s\r\n`]{1,36})$/);if(c&&Array.from(c[1]).length<=18){let E=s.length-c[0].length,I=E>0?s[E-1]:"",le=s.lastIndexOf(`
`,E-1)+1,w=s.slice(le,E),M=E===0||/\s/.test(I)||I.charCodeAt(0)>127,j=/^[A-Za-z0-9_\u0080-\uFFFF]|^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(c[1]),ee=w.replace(/:([^:\r\n]{1,64}):/g,(ne,ae)=>Array.from(ae).length<=32?"":ne).match(/:([^:\s\r\n][^:\r\n]{0,63})$/),K=E>0&&!/\s/.test(I)&&!!(ee&&Array.from(ee[1]).length<=32);if(M&&j&&!K){let ne=c[1].toLowerCase(),ae=[];for(let ye=0;ye<t.length;ye++){let me=t[ye],G=me._nameL??(me.name||"").toLowerCase(),J=me._kwL??(me.keywords||"").toLowerCase(),ue=me._loreL??(me.lore||"").toLowerCase(),Se=me._catL??(me.category||"").toLowerCase(),se=0;G===ne?se+=160:G.startsWith(ne)?se+=95:G.includes(ne)&&(se+=65),J.includes(ne)&&(se+=32),ue&&ue.includes(ne)&&(se+=26),Se.includes(ne)&&(se+=20),se>0&&(se+=me._boost??(me.annotated?16:0)+(me.pinned?14:0)+Math.min(8,me.useCount||0),ae.push({score:se,sticker:me}))}return ae.sort((ye,me)=>me.score-ye.score),ae.length===0?null:{mode:"colon",trigger:c[0],replaceLen:c[0].length,items:ae.slice(0,n).map(ye=>ye.sticker)}}}let l=a.trim();if(/[\r\n]/.test(o)||l.length<2||l.length>48||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(l))return null;let u=l.match(/:([^:\r\n]{1,64}):\s*$/);if(u&&Array.from(u[1]).length<=32)return null;let f=E=>E>=48&&E<=57||E>=97&&E<=122||E===95,d=E=>f(E)||E===45,p=E=>{for(let I=0;I<E.length;I++)if(E.charCodeAt(I)>127)return!1;return E.length>0},h=(E,I,le=!1)=>{let w=I.length;if(!E||!w||w>E.length)return-1;let M=f(I.charCodeAt(0)),j=I.charCodeAt(w-1),H=!1;if(f(j))if(le)H=!0;else if(!I.includes(" ")&&!I.includes("-"))H=w<=3;else{let K=0;for(let ne=w-1;ne>=0&&f(I.charCodeAt(ne));ne--)K++;H=K<=3}let ee=0;for(;ee<=E.length-w;){let K=E.indexOf(I,ee);if(K<0)return-1;let ne=!M||K===0||!f(E.charCodeAt(K-1)),ae=!H||K+w>=E.length||!f(E.charCodeAt(K+w));if(ne&&ae)return K;ee=K+1}return-1},g=(E,I)=>!E||!I?!1:p(I)?h(E,I)>=0?!0:I.includes(" ")?h(E,I.replace(/ /g,"-"))>=0:I.includes("-")?h(E,I.replace(/-/g," "))>=0:!1:E.includes(I),m=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/,y=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)){0,3}\s+$/i,k=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,x=(E,I)=>{if(I<=0)return!1;let le=E.slice(Math.max(0,I-40),I);return le?y.test(le)||m.test(le):!1},C=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),b=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),_=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),S=l.replace(/:([^:\r\n]{1,64}):/g,(E,I)=>Array.from(I).length<=32?" ":E).trim();if(!S)return null;let A=S.split(/[\r\n，,。.!！;；、]+/).map(E=>E.trim()).filter(Boolean),B=A[A.length-1]||S,P=B.replace(/^[\s"'“”‘’()（）\[\]【】~～]+|[?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),O=P.toLowerCase();if(!O||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(O)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(O)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(O)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(O))return null;let R=O.split(/\s+/).filter(Boolean),L=R[R.length-1]||O,D=L;for(;D.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(D);)D=D.slice(0,-1);let U=new Set,z=[],W=Array.isArray(r)?r:[],N=!1;for(let E=0;E<W.length;E++){let I=W[E];if(!I||!I.exclusive||!I.match)continue;if(I.match.exec(B)){N=!0;for(let w=0;w<I.expand.length;w++){let M=String(I.expand[w]||"").toLowerCase();(M.length>=2||M.length===1&&M.charCodeAt(0)>127)&&U.add(M)}break}}if(!N)for(let E=0;E<W.length;E++){let I=W[E];if(!I||I.exclusive||!I.match)continue;let le=I.match.exec(B);if(le&&!(!I.allowNegated&&x(B,le.index))){for(let w=0;w<I.expand.length;w++){let M=String(I.expand[w]||"").toLowerCase();(M.length>=2||M.length===1&&M.charCodeAt(0)>127)&&U.add(M)}if(Array.isArray(I.branches)&&I.branches.length>1)for(let w=0;w<I.branches.length;w++){let M=I.branches[w];if(Array.isArray(M)&&M.length>0){let j=[];for(let H=0;H<M.length;H++){let ee=String(M[H]||"").toLowerCase();(ee.length>=2||ee.length===1&&ee.charCodeAt(0)>127)&&j.push(ee)}j.length>0&&z.push(j)}}}}if(!N&&i&&typeof i=="object"&&!Array.isArray(i)){let E=Object.entries(i),I=Math.min(E.length,64);for(let le=0;le<I;le++){let w=String(E[le][0]||"").trim(),M=E[le][1];if(!w||!Array.isArray(M)||M.length===0)continue;let j=w.split("|").map(K=>K.trim().toLowerCase()).filter(Boolean),H=!1;for(let K=0;K<j.length;K++){let ne=j[K];if(!ne)continue;let ae=-1;if(p(ne)){let ye=ne.length,me=0;for(;me<=O.length-ye;){let G=O.indexOf(ne,me);if(G<0)break;let J=G===0||!d(O.charCodeAt(G-1)),ue=G+ye>=O.length||!d(O.charCodeAt(G+ye));if(J&&ue){ae=G;break}me=G+1}}else ae=O.indexOf(ne);if(ae>=0&&!x(O,ae)){H=!0;break}}if(!H)continue;if(M.some(K=>Array.isArray(K))){let K=Math.min(M.length,8);for(let ne=0;ne<K;ne++){let ae=M[ne];if(!Array.isArray(ae))continue;let ye=[],me=Math.min(ae.length,12);for(let G=0;G<me;G++){let J=String(ae[G]||"").trim().toLowerCase();(J.length>=2||J.length===1&&J.charCodeAt(0)>127)&&(ye.push(J),U.add(J))}ye.length>0&&z.push(ye)}}else{let K=Math.min(M.length,24);for(let ne=0;ne<K;ne++){let ae=String(M[ne]||"").trim().toLowerCase();(ae.length>=2||ae.length===1&&ae.charCodeAt(0)>127)&&U.add(ae)}}}}if(!N&&U.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)\s+(?:(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(O)||/(?:^|[我你他她它咱这那也真都并还])(?:不是|并非)?(?:不怎么|不要|不太|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|难过|伤心|委屈|破防|急|慌|怕|累|困|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(D)))return null;let q=/(?:这样也?|那也?|这也?)?可以(?:[的了]?(?:吗|呢|吧|么)\s*[?？]*|\s*[?？]+)$/i.test(B),he=q||!/可以(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*$/.test(P),V=E=>he&&E==="\u53EF\u4EE5"||q&&/^(?:这样也?|那也?|这也?)?可以[的了]?$/.test(E),X=new Set,T=E=>{let I=String(E||"").trim();I.length<2||I.length>24||V(I)||!I.includes(" ")&&(C.has(I)||b.has(I))||X.add(I)};if(N)O.length>=2&&O.length<=24&&T(O);else{if(O.length>=2&&O.length<=24&&T(O),R.length>=2){let E=[],I=0;for(let H=0;H<R.length;H++){let ee=O.indexOf(R[H],I),K=ee>=0?ee:I;E.push(K),I=K+R[H].length}let le=-1;for(let H=Math.max(0,R.length-5);H<R.length;H++)k.test(R[H])&&(le=H);if(R.length>=3){let H=E[R.length-3];x(O,H)||T(R.slice(-3).join(" "))}let w=E[R.length-2];le!==R.length-3&&!x(O,w)&&T(R.slice(-2).join(" "));let M=R[R.length-1],j=E[R.length-1];M.length>=2&&le<0&&!x(O,j)&&T(M)}if(D!==L&&D.length>=2&&D.length<=24){let E=O.lastIndexOf(D);(E<0||!x(O,E))&&T(D)}if(/[^\x00-\x7f]/.test(L)){let E=/[a-z0-9_]{2,}/g,I;for(;(I=E.exec(L))!==null;)!C.has(I[0])&&!x(L,I.index)&&T(I[0])}}let v=new Set,F=new Set;if(!N&&/[\u4e00-\u9fa5]/.test(D)){let E=Math.max(0,D.length-7),I=D.slice(E),le=I.length;if(le>=3){let w=I.slice(-3),M=E+le-3;/^[\u4e00-\u9fa5]{3}$/.test(w)&&!V(w)&&!X.has(w)&&!x(D,M)&&v.add(w)}if(le>=2){let w=I.slice(-2),M=E+le-2;/^[\u4e00-\u9fa5]{2}$/.test(w)&&!b.has(w)&&!V(w)&&!X.has(w)&&!x(D,M)&&v.add(w)}for(let w=0;w<=le-3;w++){let M=I.slice(w,w+3);/^[\u4e00-\u9fa5]{3}$/.test(M)&&!V(M)&&!X.has(M)&&!v.has(M)&&!x(D,E+w)&&F.add(M)}for(let w=0;w<=le-2;w++){let M=I.slice(w,w+2);/^[\u4e00-\u9fa5]{2}$/.test(M)&&!b.has(M)&&!V(M)&&!X.has(M)&&!v.has(M)&&!x(D,E+w)&&F.add(M)}}let te="";if(!N&&U.size===0&&D.length>=2&&D.length<=6){let E=D.slice(-2),I=D.length-2;/^([\u4e00-\u9fa5])\1$/.test(E)&&!_.has(E)&&!x(D,I)&&(te=E[0])}let ce=Array.from(X),Z=Array.from(v),re=Array.from(F),Q=Array.from(U);if(ce.length===0&&Z.length===0&&re.length===0&&Q.length===0&&!te)return null;let $=[],Y=24;for(let E=0;E<t.length;E++){let I=t[E],le=I._nameL??(I.name||"").toLowerCase(),w=I._kwL??(I.keywords||"").toLowerCase(),M=I._loreL??(I.lore||"").toLowerCase(),j=I._catL??(I.category||"").toLowerCase(),H=0,ee=0,K=0,ne=0;for(let se=0;se<ce.length;se++){let de=ce[se],be=de.includes(" "),pe=de.length>=3;if(le===de)95>H&&(H=95);else if(g(le,de)){let xe=be?82:pe?68:58;xe>H&&(H=xe)}if(g(w,de)){let xe=be?64:pe?50:42;xe>ee&&(ee=xe)}if(M&&g(M,de)){let xe=be?56:pe?42:36;xe>K&&(K=xe)}g(j,de)&&24>ne&&(ne=24)}let ae=H>0||ee>0||K>0,ye=0,me=0,G=0;for(let se=0;se<Z.length;se++){let de=Z[se],be=de.length>=3;if(g(le,de)){let pe=be?52:42;pe>ye&&(ye=pe)}if(g(w,de)){let pe=be?38:30;pe>me&&(me=pe)}if(M&&g(M,de)){let pe=be?34:26;pe>G&&(G=pe)}}let J=0;for(let se=0;se<re.length;se++){let de=re[se],be=de.length>=3;g(le,de)&&(J+=be?40:24),g(w,de)&&(J+=be?30:18),M&&g(M,de)&&(J+=be?26:16)}J>64&&(J=64);let ue=0;for(let se=0;se<Q.length;se++){let de=Q[se];X.has(de)&&ae||(g(le,de)&&(ue+=28),g(w,de)&&(ue+=24),M&&g(M,de)&&(ue+=24),g(j,de)&&(ue+=12))}ue>120&&(ue=120);let Se=H+ee+K+ne+ye+me+G+J+ue;if(Se>=Y){let se=null;if(z.length>1){se=[];for(let xe=0;xe<z.length;xe++){let Me=z[xe];for(let ke=0;ke<Me.length;ke++){let Re=Me[ke];if(g(le,Re)||g(w,Re)||M&&g(M,Re)){se.push(xe);break}}}}let de=I._boost??(I.annotated?18:0)+(I.pinned?14:0)+Math.min(8,I.useCount||0),be=I.category||"\u65E5\u5E38\u53CD\u5E94",pe=M?"L:"+be+":"+M.slice(0,8):"C:"+be;$.push({score:Se+de,matchScore:Se,sticker:I,directHit:ae,hitBranches:se,bucket:pe})}}if($.length===0&&te)for(let E=0;E<t.length;E++){let I=t[E],w=(I._nameL??(I.name||"").toLowerCase()).indexOf(te);if(w<0)continue;let M=w<=2?36:26,j=I._boost??(I.annotated?18:0)+(I.pinned?14:0)+Math.min(8,I.useCount||0),H=I._loreL??(I.lore||"").toLowerCase(),ee=I.category||"\u65E5\u5E38\u53CD\u5E94",K=H?"L:"+ee+":"+H.slice(0,8):"C:"+ee;$.push({score:M+j,matchScore:M,sticker:I,directHit:!1,hitBranches:null,bucket:K})}if($.sort((E,I)=>I.score-E.score),$.length===0)return null;let fe;if(z.length>1&&$.length>1){let E=[],I=new Set,le=new Set,w=j=>{if(E.push(j.sticker),I.add(j.sticker),j.hitBranches)for(let H=0;H<j.hitBranches.length;H++)le.add(j.hitBranches[H])};$[0].directHit&&w($[0]);let M=[];for(let j=0;j<z.length;j++)if(!le.has(j))for(let H=0;H<$.length;H++){let ee=$[H];if(!I.has(ee.sticker)&&ee.hitBranches&&ee.hitBranches.includes(j)){M.push({b:j,entry:ee});break}}M.sort((j,H)=>H.entry.score-j.entry.score);for(let j=0;j<M.length&&E.length<n;j++){let{b:H,entry:ee}=M[j];le.has(H)||I.has(ee.sticker)||w(ee)}for(let j=0;j<$.length&&E.length<n;j++)I.has($[j].sticker)||w($[j]);fe=E}else if($.length>2&&n>2){let E=[$[0].sticker],I=new Set([$[0].sticker]),le=new Set([$[0].bucket]),w=Math.max(Y,$[0].matchScore*.5);for(let M=1;M<$.length&&E.length<n;M++){let j=$[M];j.matchScore<w||le.has(j.bucket)||(E.push(j.sticker),I.add(j.sticker),le.add(j.bucket))}for(let M=1;M<$.length&&E.length<n;M++){let j=$[M];I.has(j.sticker)||(E.push(j.sticker),I.add(j.sticker))}fe=E}else fe=$.slice(0,n).map(E=>E.sticker);let ie=P||B;if(ie.length>18)if(R.length>=2){let E=R.slice(-2).join(" ");ie=E.length<=18?E:R[R.length-1].slice(0,18)}else ie=ie.slice(-12);return{mode:"phrase",trigger:ie,replaceLen:A.length===1&&o.length<=16?o.length:0,items:fe}}function lf({mode:e="ipc",baseUrl:t="",token:r="",instanceId:n=""}={}){let i=Uo.map(l=>{let u=[];return l.allowNegated&&u.push("allowNegated: true"),l.exclusive&&u.push("exclusive: true"),Array.isArray(l.branches)&&u.push(`branches: ${JSON.stringify(l.branches)}`),`{ match: ${l.match.toString()}, expand: ${JSON.stringify(l.expand)}${u.length?`, ${u.join(", ")}`:""} }`}).join(`,
      `),s=JSON.stringify(Object.fromEntries(yr.map(l=>[l.key,l.en]))),o=e==="http",a=String(n||(o?"sidecar":"ipc"));return`;(() => {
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
    const matchInlineSuggestionsCore = ${jo.toString()};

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
        if (!Array.isArray(list)) return false;
        if (prefs && typeof prefs === 'object') {
          if (typeof prefs.lang === 'string') {
            prefLang = prefs.lang === 'zh' || prefs.lang === 'en' ? prefs.lang : 'auto';
          }
          customAliases =
            prefs.customAliases && typeof prefs.customAliases === 'object' && !Array.isArray(prefs.customAliases)
              ? prefs.customAliases
              : {};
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
    const TOKEN_RE = /:([^:\\r\\n]{1,64}):/g;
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
        // CommonMark fenced code block at line start (0-3 leading spaces + >=3 backticks; info string may not contain backticks; unclosed consumes to end)
        const atLineStart = i === 0 || text.charCodeAt(i - 1) === 10;
        if (atLineStart) {
          let sp = i;
          while (sp < n && sp - i < 3 && text.charCodeAt(sp) === 32) sp++;
          if (sp < n && text.charCodeAt(sp) === 96) {
            let fTicks = 0;
            while (sp + fTicks < n && text.charCodeAt(sp + fTicks) === 96) fTicks++;
            if (fTicks >= 3) {
              const firstNl = text.indexOf('\\n', sp + fTicks);
              const infoEnd = firstNl === -1 ? n : firstNl;
              let validFenceOpen = true;
              for (let k = sp + fTicks; k < infoEnd; k++) {
                if (text.charCodeAt(k) === 96) {
                  validFenceOpen = false;
                  break;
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
})();`}function Go(){return`${ir}${lf({mode:"ipc"})}${sr}`}function $o(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),o=e.indexOf(i,s);if(o===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let a=s>0&&e[s-1]===`
`?s-1:s,c=o+i.length,l=c<e.length&&e[c]===`
`?c+1:c;return e.slice(0,a)+e.slice(l)}function Vn(e,t,{dataDir:r}={}){let n=$r(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=$o(At(e,n.mainEntry).toString("utf8"),rr,nr),s=$o(At(e,n.preloadEntry).toString("utf8"),ir,sr);return Ro(e,{[n.mainEntry]:Buffer.from(t==="install"?i+Fo({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+Go():s,"utf8")})}var Ho=e=>lt.join(dt(e),"desktop-state.json");function zr(e){let t=Ho(e);if(!Ge.existsSync(t))return null;try{return JSON.parse(Ge.readFileSync(t,"utf8"))}catch{return null}}function hf(e,t){let r=Ho(e);if(!t){try{Ge.unlinkSync(r)}catch{}return}Oe(r,JSON.stringify(t,null,2))}var Xn=(e,t,r)=>hf(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function Jn(){if(process.platform!=="win32")return!1;try{return zo("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var or=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function pf(){if(process.platform==="win32"){try{zo("taskkill",["/f","/im","Antigravity.exe"],{stdio:"ignore",windowsHide:!0})}catch{}for(let e=0;e<30&&Jn();e++)or(250);or(450)}}function gf(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[lt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),lt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[lt.resolve(lt.dirname(e),"..","Antigravity.exe")]:[],lt.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(Ge.existsSync(i)){df("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var Yo=e=>lt.join(uf.tmpdir(),`agy-stickers-asar-${ff.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function Zn(e){try{let t=lt.resolve(lt.dirname(e),"..","Info.plist");return Ge.existsSync(t)&&Ge.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function ar(e,{target:t,dataDir:r,restart:n=!1}={}){let i=dt(r),s=zr(i),o=Gr(t||(e==="uninstall"?s?.target:void 0));if(e==="install"&&process.platform==="darwin"&&Zn(o))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let a=Ge.readFileSync(o),c=Vn(a,e,{dataDir:i});if(a.equals(c))return Xn(e,i,o),{changed:!1,target:o};if(n&&process.platform==="win32"){if(pf(),Jn())throw new Error('Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.');for(let u=0;u<20;u++)try{Ge.closeSync(Ge.openSync(o,"r+"));break}catch(f){if(f&&(f.code==="EBUSY"||f.code==="EPERM"||f.code==="EACCES"))or(250);else break}}let l=Ue(Yo(o),()=>{let u=Ge.readFileSync(o),f=Vn(u,e,{dataDir:i});if(u.equals(f))return Xn(e,i,o),{changed:!1,target:o};if(!Vn(f,e,{dataDir:i}).equals(f))throw new Error("Patch idempotency check failed; aborted write");try{Oe(o,f)}catch(d){throw d&&(d.code==="EPERM"||d.code==="EACCES"||d.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${o} (${d.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):d}return Xn(e,i,o),{changed:!0,target:o,beforeBytes:u.length,afterBytes:f.length}});return n&&process.platform==="win32"&&gf(o),l}function cr({target:e,dataDir:t}={}){let r=zr(t),n;try{n=Gr(e||r?.target)}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}return{found:!0,target:n,enabledInState:!!r?.enabled,...$r(Ge.readFileSync(n))}}function qo({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=6*3600*1e3}={}){let i=zr(t),s=Gr(e||i?.target),o=Yo(s+":watch"),a;try{a=Ge.openSync(o,"wx")}catch{return"already_watching"}let c=Date.now()+n;try{for(;Date.now()<c;){let l=zr(t);if(!l||l.enabled!==!0)return"disabled";if(!Ge.existsSync(s))return"missing";let u=$r(Ge.readFileSync(s));if(!u.compatible)return"incompatible";if(u.installed)return"ok";if(Jn()){or(r);continue}try{return ar("install",{target:s,dataDir:t}),"repatched"}catch{or(r)}}return"timeout"}finally{try{Ge.closeSync(a)}catch{}try{Ge.unlinkSync(o)}catch{}}}import Wo from"node:fs";import mf from"node:http";import yf from"node:os";import Rt from"node:path";var Ad=8*1024*1024,xf=4*1024*1024;function Qn(e=process.platform,t=process.env,r=yf.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return Rt.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||Rt.join(r,"AppData","Roaming");return Rt.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return Rt.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||Rt.join(r,".config");return Rt.join(n,"Antigravity","DevToolsActivePort")}function Ko({portFile:e=Qn(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!Wo.existsSync(e))return{port:null,source:"missing",portFile:e};let n=Wo.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function Vo(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=!1,s=null,o=(c,l)=>{if(!i)if(i=!0,clearTimeout(a),c){try{s?.destroy()}catch{}n(c)}else r(l)},a=setTimeout(()=>o(new Error("CDP /json/list timed out")),t);s=mf.get({host:"127.0.0.1",port:e,path:"/json/list"},c=>{if(c.statusCode!==200)return c.resume(),o(new Error(`CDP /json/list returned HTTP ${c.statusCode}`));let l=[],u=0,f=!1;c.on("data",d=>{if(u+=d.length,u>xf)return c.destroy(),o(new Error("CDP /json/list exceeded 4 MiB limit"));l.push(d)}),c.on("aborted",()=>o(new Error("CDP /json/list response aborted"))),c.on("error",d=>o(d)),c.on("end",()=>{f=!0;try{let d=JSON.parse(Buffer.concat(l).toString("utf8"));o(null,Array.isArray(d)?d:[])}catch(d){o(d)}}),c.on("close",()=>{f||o(new Error("CDP /json/list connection closed prematurely"))})}),s.on("error",c=>o(c))})}var ei=ge.dirname(bf(import.meta.url)),fr={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:'[AGY Stickers] Seeded 1 starter placeholder sticker ("Drop Memes" by Vort3x). It removes itself automatically as soon as you import your first memes.',coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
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
Also remove your local sticker library & index at ${e}? (Default: N keep your memes; enter Y for a clean wipe) [y/N]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${Qr} (MIT License \xB7 by Vort3x)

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
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u4FDD\u7559\u4E2A\u4EBA\u56FE\u5E93\uFF1B\u5982\u9700\u5F7B\u5E95\u6E05\u7A7A\u8BF7\u8F93\u5165 Y) [y/N]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${Qr} (MIT License \xB7 by Vort3x)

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
`}};function Qo(){for(let e of[ge.resolve(ei,".."),ge.resolve(ei,"..","..")])if(oe.existsSync(ge.join(e,"plugin.json")))return e;return ge.resolve(ei,"..")}function Ft(){return ge.join(ti.homedir(),".gemini","config","plugins","agy-stickers")}function ea(e,t){if(oe.statSync(e).isDirectory()){oe.mkdirSync(t,{recursive:!0});for(let r of oe.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||ea(ge.join(e,r),ge.join(t,r))}else oe.mkdirSync(ge.dirname(t),{recursive:!0}),oe.copyFileSync(e,t)}function wf(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let o=e[n+1];r[i.slice(2)]=o&&!o.startsWith("--")?(n++,o):!0}}return{pos:t,flags:r}}function ta(){return String(process.execPath||"").trim()||"node"}function Hr(e){try{return oe.lstatSync(e)}catch{return null}}function Xo(e){try{oe.unlinkSync(e)}catch(t){if(process.platform==="win32"&&(t?.code==="EPERM"||t?.code==="EISDIR"))oe.rmdirSync(e);else throw t}}var vf=/^(?:@?"(?:[^"]|"\^%")*"|call\s+"[^"]+"|'(?:[^']|'\\'')*'|[^\s"'=]+)\s+((?:\.[\\/])?dist[\\/]hook\.mjs(?:\s+.*)?)$/;function Sf(e,t,{pinHooks:r=!0}={}){let n=ta(),i=JSON.parse(oe.readFileSync(t,"utf8"));if(i?.mcpServers&&typeof i.mcpServers=="object")for(let[o,a]of Object.entries(i.mcpServers))a&&typeof a=="object"&&(a.command==="node"||o==="agy_stickers")&&(a.command=n);if(oe.writeFileSync(ge.join(e,"mcp_config.json"),JSON.stringify(i,null,2)+`
`,"utf8"),r){let o=ge.join(e,"hooks.json");if(oe.existsSync(o)){let a=JSON.parse(oe.readFileSync(o,"utf8"));for(let c of Object.values(a||{}))if(!(!c||typeof c!="object")){for(let l of Object.values(c))if(Array.isArray(l))for(let u of l){if(!u||typeof u!="object"||typeof u.command!="string")continue;let f=u.command.match(/^node\s+(.+)$/),d=f?null:u.command.match(vf),p=f?f[1]:d?d[1]:null;p&&(u.command=vi(n,p))}}oe.writeFileSync(o,JSON.stringify(a,null,2)+`
`,"utf8")}}let s=ge.join(e,"sidecars","agy_stickers","sidecar.json");if(oe.existsSync(s))try{let o=JSON.parse(oe.readFileSync(s,"utf8"));o&&typeof o=="object"&&typeof o.command=="string"&&Array.isArray(o.args)&&o.args.some(a=>String(a).includes("sidecar.mjs"))&&(o.command=n,oe.writeFileSync(s,JSON.stringify(o,null,2)+`
`,"utf8"))}catch{}}function ra(e,{lang:t,dataDir:r}={}){let n=fr[qe(t)],i=Qo();if(!oe.existsSync(ge.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=ge.resolve(e||Ft()),o=Zr(i,s),a=o&&oe.existsSync(ge.join(s,".git"));if(!o){let l=["plugin.json","hooks.json","agy-market.json","LICENSE","SECURITY.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(oe.existsSync(s)&&oe.readdirSync(s).length>0){let g=!1,m=ge.join(s,"plugin.json");if(oe.existsSync(m))try{g=JSON.parse(oe.readFileSync(m,"utf8"))?.name==="agy-stickers"}catch{}if(!g)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}oe.mkdirSync(s,{recursive:!0});for(let h of l){let g=ge.join(i,h);if(!oe.existsSync(g))continue;let m=ge.join(s,h);oe.existsSync(m)&&oe.rmSync(m,{recursive:!0,force:!0}),ea(g,m)}let u=qe(t),f=ge.join(i,"assets",u==="zh"?"overview.zh-CN.md":"overview.en.md"),d=ge.join(i,u==="zh"?"README.zh-CN.md":"README.md"),p=oe.existsSync(f)?f:d;oe.existsSync(p)&&oe.copyFileSync(p,ge.join(s,"README.md"));for(let h of["README.en.md","README.zh-CN.md"]){let g=ge.join(s,h);if(oe.existsSync(g))try{oe.unlinkSync(g)}catch{}}try{let h=ge.join(s,"plugin.json");if(oe.existsSync(h)){let g=JSON.parse(oe.readFileSync(h,"utf8"));u==="zh"?(g.displayName="\u4E2A\u4EBA\u8868\u60C5\u5E93",g.description="\u672C\u5730\u4F18\u5148\u7684 Antigravity \u4E2A\u4EBA\u8868\u60C5\u5305\u4E0E GIF \u6597\u56FE\u63D2\u4EF6\uFF1AAI \u96F6\u56FE\u50CF Token \u9759\u9ED8\u81EA\u52A8\u6597\u56FE\uFF0CStudio \u4FA7\u680F\u652F\u6301\u6574\u6587\u4EF6\u5939\u62D6\u5165\u3001\u5408\u96C6\u5927\u56FE\u81EA\u7531\u5207\u56FE\u3001\u62C9\u6846\u591A\u9009\u300116 \u5408 1 \u514D Key \u89C6\u89C9\u6253\u6807\u4E0E\u53EF\u9009\u684C\u9762 Alt+E / \u8BED\u4E49\u8054\u60F3\u3002",g.suggestedPrompts=["\u6253\u5F00 AGY Stickers \u4E2A\u4EBA\u8868\u60C5\u5E93","\u628A\u6211\u672C\u5730\u6587\u4EF6\u5939\u91CC\u7684\u8868\u60C5\u5BFC\u5165\u5E76\u6279\u91CF\u6253\u6807","\u627E\u4E00\u5F20\u7591\u60D1\u6216\u9707\u60CA\u7684\u8868\u60C5\u5305"]):(g.displayName="AGY Stickers",g.description="Local-first personal meme & GIF chat MCP App for Google Antigravity: zero-token silent AI meme replies, Studio sidebar with folder drag-drop, sheet splitter, marquee select, 16-in-1 no-key vision tagging, and optional Alt+E / semantic suggest."),oe.writeFileSync(h,JSON.stringify(g,null,2)+`
`,"utf8")}}catch{}}let c=[ge.join(i,"assets","mcp.template.json"),ge.join(i,"mcp_config.json")].find(l=>oe.existsSync(l));if(!c)throw new Error(n.missingMcpTpl);Sf(s,c,{pinHooks:!a});try{new St(dt(r)).ensureStarterSeeded(s,{lang:t})&&console.log(n.seededStarter)}catch{}console.log(o?n.alreadyInTarget(s):n.coreInstalled(s)),console.log(n.nextStep)}async function Yr(e,t=!0){if(!process.stdin.isTTY)return t;let{createInterface:r}=await import("node:readline/promises"),n=r({input:process.stdin,output:process.stdout});try{let i=(await n.question(e)).trim().toLowerCase();return i?i==="y"||i==="yes":t}finally{n.close()}}async function kf({targetDir:e,target:t,dataDir:r,configPath:n,coreOnly:i=!1,lang:s}={}){let o=fr[qe(s)];if(console.log(o.step1Core),ra(e,{lang:s,dataDir:r}),i||!process.stdin.isTTY)return;let a=cr({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(o.noDesktopCompat);if(process.platform==="darwin"&&Zn(a.target)){if(console.log(o.macFuseSkip),await Yr(o.qMacSidecarEnable,!1)){let l=oa(e,{configPath:n});console.log(o.sidecarEnabled(l))}return}if(a.installed)console.log(o.qDesktopRefresh);else if(console.log(o.step2Intro),console.log(process.platform==="win32"?o.step2WinNote:o.step2UnixNote),!await Yr(o.qDesktopEnable,!0))return console.log(o.desktopSkipped);let c=ar("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(c.changed?o.desktopWritten(c.target):o.desktopUpToDate(c.target)),process.platform!=="win32"&&console.log(o.restartHint)}function Jo(e,t){let r=ge.resolve(String(e||"")),n=Hr(r);if(!n)return;let i=d=>process.platform==="win32"?d.toLowerCase():d,s=ge.resolve(ti.homedir()),o=nt(s),a=nt(process.cwd()),c=Array.from(new Set([i(s),i(o),i(a)])),l=d=>{let p=i(d),h=i(ge.parse(d).root),g=ge.sep,m=p.endsWith(g)?p:p+g;return p===h?!0:c.some(y=>p===y||y.startsWith(m))};if(n.isSymbolicLink()){let d=i(r)===i(ge.parse(r).root)?r:ge.join(nt(ge.dirname(r)),ge.basename(r));if(l(d))throw new Error(`Refusing to unlink protected symlink path: ${d}`);let p=ge.basename(d).toLowerCase(),h=ge.resolve(o,".gemini","config","plugins","agy-stickers"),g=ge.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),m=t==="plugin"?i(d)===i(h):i(d)===i(g),y=!1;if(t==="plugin"){let k=ge.join(r,"plugin.json");if(oe.existsSync(k))try{y=JSON.parse(oe.readFileSync(k,"utf8"))?.name==="agy-stickers"}catch{}}else if(t==="data"){let k=ge.join(r,"library.json");if(y=oe.existsSync(ge.join(r,"desktop-state.json")),!y&&oe.existsSync(k))try{y=Array.isArray(JSON.parse(oe.readFileSync(k,"utf8"))?.stickers)}catch{}}if(p!=="agy-stickers"&&!m&&!y)throw new Error(`Refusing to unlink "${d}": not a recognized agy-stickers ${t} path`);return}let u=nt(r);if(l(u))throw new Error(`Refusing to recursively remove protected path: ${u}`);let f=ge.basename(u).toLowerCase();if(t==="plugin"){let d=!1,p=ge.join(u,"plugin.json");if(oe.existsSync(p))try{d=JSON.parse(oe.readFileSync(p,"utf8"))?.name==="agy-stickers"}catch{}if(!d)throw new Error(`Refusing to remove "${u}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let d=ge.join(u,"library.json"),p=oe.existsSync(ge.join(u,"desktop-state.json"));if(!p&&oe.existsSync(d))try{p=Array.isArray(JSON.parse(oe.readFileSync(d,"utf8"))?.stickers)}catch{}let h=ge.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),g=i(u)===i(h);if(!p&&!g)throw new Error(`Refusing to purge "${u}": not a recognized agy-stickers data directory`)}}function Ef(e){return Zr(e||Ft(),Ft())}function ri(e,t){return!!t||Ef(e)}function Zo(e,t){let r=a=>{let c=ge.resolve(String(a||""));return process.platform==="win32"||process.platform==="darwin"?c.toLowerCase():c},n=r(e),i=r(t);if(n===i)return!0;let s=ge.sep,o=i.endsWith(s)?i:i+s;return n.startsWith(o)}function na(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,configPath:i,lang:s}={}){let o=fr[qe(s)],a=ge.resolve(e||Ft()),c=dt(n),l=ri(a,i),u=Hr(a),f=Hr(c);if(!r&&u&&f){let p=nt(a),h=nt(c),g=!u.isSymbolicLink()&&Zo(h,p),m=Zo(c,a);if(g||m)throw new Error(`Refusing to remove plugin directory "${p}" while preserving overlapping data directory "${h}". Move your data directory out first or pass --purge to delete both.`)}if(u?(Jo(a,"plugin"),u.isSymbolicLink()?Xo(a):oe.rmSync(a,{recursive:!0,force:!0}),console.log(o.uninstalledDir(a))):console.log(o.notInstalled(a)),l)try{ni(qr(i),!1)}catch{}let d=Hr(c);r?d&&(Jo(c,"data"),d.isSymbolicLink()?Xo(c):oe.rmSync(c,{recursive:!0,force:!0}),console.log(o.purgedData(c))):oe.existsSync(c)&&(console.log(o.keptData(c)),!t&&oe.existsSync(ge.join(c,"desktop-state.json"))&&console.log(o.desktopStillActive))}async function Af({targetDir:e,target:t,dataDir:r,configPath:n,purgeFlag:i,keepDataFlag:s,lang:o}={}){let a=fr[qe(o)],c=!1,l=cr({target:t,dataDir:r});if(l.found&&l.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Yr(a.qUninstDesktop,!0))){let d=ar("uninstall",{target:t||l.target,dataDir:r,restart:process.platform==="win32"});console.log(d.changed?a.desktopRestored(d.target):a.desktopAlreadyStock(d.target)),c=!0}let u=dt(r),f=!1;i?f=!0:!s&&oe.existsSync(u)&&process.stdin.isTTY&&(f=await Yr(a.qPurgeData(u),!1)),na(e,{silentDesktopHint:c,purgeData:f,dataDir:r,configPath:n,lang:o})}function Je(e,t="",r=!1){if(e===void 0)return r;if(e===!0||e===!1)return e;let n=String(e).trim().toLowerCase();if(n==="true"||n==="1"||n==="yes"||n==="on")return!0;if(n==="false"||n==="0"||n==="no"||n==="off"||n==="")return!1;throw new Error(`Invalid boolean value for --${t}: "${e}"`)}function qr(e){return ge.resolve(e||ge.join(ti.homedir(),".gemini","config","config.json"))}function ia(e){let t=ge.resolve(e||Ft()),r=ge.join(t,"plugin.json");if(!oe.existsSync(r))throw new Error(`Plugin is not installed at "${t}". Run "node dist/cli.mjs install" first.`);let n=null;try{n=JSON.parse(oe.readFileSync(r,"utf8"))}catch{}if(n?.name!=="agy-stickers")throw new Error(`Refusing operation on "${t}": not a recognized agy-stickers plugin directory`);return t}var lr="agy-stickers/agy_stickers";function sa(e){if(!oe.existsSync(e))return{exists:!1,data:{},valid:!0};try{let t=JSON.parse(oe.readFileSync(e,"utf8"));return!t||typeof t!="object"||Array.isArray(t)?{exists:!0,data:null,valid:!1}:{exists:!0,data:t,valid:!0}}catch{return{exists:!0,data:null,valid:!1}}}function ni(e,t){let r=sa(e);if(!r.valid)throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${e}`);let n=r.data||{};return t?((!n.sidecars||typeof n.sidecars!="object"||Array.isArray(n.sidecars))&&(n.sidecars={}),n.sidecars[lr]={...n.sidecars[lr]||{},enabled:!0},Oe(e,JSON.stringify(n,null,2)+`
`),!0):n.sidecars&&typeof n.sidecars=="object"&&Object.prototype.hasOwnProperty.call(n.sidecars,lr)?(delete n.sidecars[lr],Oe(e,JSON.stringify(n,null,2)+`
`),!0):!1}function ii(e){let t=ge.resolve(e||Ft());return{dest:t,dir:ge.join(t,"sidecars","agy_stickers"),file:ge.join(t,"sidecars","agy_stickers","sidecar.json")}}function oa(e,{configPath:t}={}){let r=Qo(),n=ia(e),{dir:i,file:s}=ii(n),o=[ge.join(n,"assets","sidecar.template.json"),ge.join(r,"assets","sidecar.template.json")].find(c=>oe.existsSync(c));if(!o)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");oe.mkdirSync(i,{recursive:!0});let a=JSON.parse(oe.readFileSync(o,"utf8"));return a&&typeof a=="object"&&a.command==="node"&&(a.command=ta()),oe.writeFileSync(s,JSON.stringify(a,null,2)+`
`,"utf8"),ri(n,t)&&ni(qr(t),!0),s}function _f(e,{configPath:t}={}){let r=ia(e),{dir:n,file:i}=ii(r),s=ri(r,t)?ni(qr(t),!1):!1,o=!1;oe.existsSync(i)&&(oe.unlinkSync(i),o=!0);try{oe.existsSync(n)&&oe.readdirSync(n).length===0&&oe.rmdirSync(n)}catch{}let a=ge.join(r,"sidecars");try{oe.existsSync(a)&&oe.readdirSync(a).length===0&&oe.rmdirSync(a)}catch{}return{removed:o||s,dest:i}}async function Cf({targetDir:e,target:t,dataDir:r,configPath:n}={}){let{file:i}=ii(e),s=oe.existsSync(i),o=qr(n),a=sa(o),c=!!(a.valid&&a.data?.sidecars?.[lr]?.enabled===!0),l=Ko({portFile:Qn()}),u=!1;if(l.port)try{await Vo(l.port,{timeoutMs:800}),u=!0}catch{}let f=cr({target:t,dataDir:r});return{installed:s,enabledInConfig:c,enabled:s&&c,sidecarConfigPath:i,globalConfigPath:o,devToolsPortFile:l.portFile,devToolsPort:l.port,portSource:l.source,cdpReachable:u,asarInstalled:!!f.installed}}var xt=e=>console.log(JSON.stringify(e,null,2));async function Tf(){if((Number(String(process.versions?.node||"0").split(".")[0])||0)<20)throw new Error(`Node.js 20+ is required (found v${process.versions?.node||"unknown"}). Please upgrade from https://nodejs.org/`);let{pos:t,flags:r}=wf(process.argv.slice(2)),n=t[0],i=r.lang,s=fr[qe(i)];if(!n||n==="help"||r.help)return console.log(s.help);let o=r["data-dir"];if(n==="install")return Je(r.interactive,"interactive")?kf({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,coreOnly:Je(r["core-only"],"core-only"),lang:i}):ra(r.dir,{lang:i,dataDir:o});if(n==="uninstall")return Je(r.interactive,"interactive")?Af({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,purgeFlag:Je(r.purge,"purge"),keepDataFlag:Je(r["keep-data"],"keep-data"),lang:i}):na(r.dir,{purgeData:Je(r.purge,"purge"),dataDir:o,configPath:r.config,lang:i});if(n==="desktop"){let c=t[1],l=r.target,u=Je(r.restart,"restart");if(c==="install"||c==="uninstall"){let f=ar(c,{target:l,dataDir:o,restart:u}),d=c==="install"?f.changed?s.desktopWritten(f.target):s.desktopUpToDate(f.target):f.changed?s.desktopRestored(f.target):s.desktopAlreadyStock(f.target);console.log(d),u||console.log(s.restartHint);return}if(c==="status")return xt(cr({target:l,dataDir:o}));if(c==="watch")return void qo({target:l,dataDir:o});if(c==="sidecar-enable"){let f=oa(r.dir,{configPath:r.config});return console.log(s.sidecarEnabled(f))}if(c==="sidecar-disable"){let f=_f(r.dir,{configPath:r.config});return console.log(f.removed?s.sidecarDisabled(f.dest):s.sidecarNotEnabled(f.dest))}if(c==="sidecar-status")return xt(await Cf({targetDir:r.dir,target:l,dataDir:o,configPath:r.config}));throw new Error(`Unknown desktop subcommand: ${c}`)}if(n==="doctor"){let c=Je(r.repair,"repair"),l=new St(o,{createDirs:c}).doctor({repair:c});xt(l),l.healthy||(process.exitCode=1);return}if(n==="stats"){let c=new St(o,{createDirs:!1});return xt({dataDir:c.dataDir,...c.stats()})}let a=new St(o);if(n==="import-folder"){if(!t[1])throw new Error("Please specify a local folder path");return xt(vo(a,t[1],{recursive:!Je(r["no-recursive"],"no-recursive"),dedupePerceptual:!Je(r["no-dedupe"],"no-dedupe"),limit:Number(r.limit)||300}))}if(n==="import-pack"){if(!t[1])throw new Error("Please specify a ZIP pack path");let c=ge.resolve(t[1]),l;try{l=oe.statSync(c)}catch{l=null}if(!l||!l.isFile())throw new Error(`ZIP pack file not found: ${c}`);if(l.size>st)throw new Error(`ZIP pack exceeds ${Math.round(st/1024/1024)} MiB limit`);return xt(bo(a,oe.readFileSync(c)))}if(n==="export-pack")return xt(xo(a,{outPath:r.out}));if(n==="auto-tag"){let c="fast";if(r.mode!==void 0){if(typeof r.mode!="string")throw new Error('Missing value for --mode. Expected "fast" or "precision".');let f=r.mode.trim().toLowerCase();if(f!=="fast"&&f!=="precision")throw new Error(`Invalid --mode value: "${r.mode}". Expected "fast" or "precision".`);c=f}let l;if(r["batch-size"]!==void 0){let f=r["batch-size"];if(typeof f!="string"||!/^\d+$/.test(f.trim()))throw new Error(`Invalid --batch-size value: "${f}". Expected an integer from 1 to 16.`);let d=Number(f.trim());if(d<1||d>16)throw new Error(`Invalid --batch-size value: "${f}". Expected an integer from 1 to 16.`);l=d}let u=await Po(a,{provider:r.provider||(r["env-key"]?"":"gemini"),keySource:r["env-key"]?"env":Je(r["no-key"],"no-key")?"none":"auto",envKeyName:r["env-key"]||"",apiKey:r["api-key"],baseUrl:r["base-url"],model:r.model,lang:qe(i),mode:c,...l!==void 0?{batchSize:l}:{},contextHint:typeof r["context-hint"]=="string"?r["context-hint"]:"",onProgress:f=>console.log(s.batchProgress(f))});xt(u),(u.errors.length>0||u.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${n}`)}Tf().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
