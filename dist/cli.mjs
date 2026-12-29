#!/usr/bin/env node
import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
var Ca=Object.create;var Ci=Object.defineProperty;var Ta=Object.getOwnPropertyDescriptor;var Ia=Object.getOwnPropertyNames;var Ma=Object.getPrototypeOf,La=Object.prototype.hasOwnProperty;var je=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Me=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Pa=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Ia(t))!La.call(e,i)&&i!==r&&Ci(e,i,{get:()=>t[i],enumerable:!(n=Ta(t,i))||n.enumerable});return e};var rn=(e,t,r)=>(r=e!=null?Ca(Ma(e)):{},Pa(t||!e||!e.__esModule?Ci(r,"default",{value:e,enumerable:!0}):r,e));var gn=Me((_u,Xi)=>{"use strict";var cc=je("util"),Vi=je("stream"),tt=Xi.exports=function(){Vi.call(this),this._buffers=[],this._buffered=0,this._reads=[],this._paused=!1,this._encoding="utf8",this.writable=!0};cc.inherits(tt,Vi);tt.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t}),process.nextTick(function(){this._process(),this._paused&&this._reads&&this._reads.length>0&&(this._paused=!1,this.emit("drain"))}.bind(this))};tt.prototype.write=function(e,t){if(!this.writable)return this.emit("error",new Error("Stream not writable")),!1;let r;return Buffer.isBuffer(e)?r=e:r=Buffer.from(e,t||this._encoding),this._buffers.push(r),this._buffered+=r.length,this._process(),this._reads&&this._reads.length===0&&(this._paused=!0),this.writable&&!this._paused};tt.prototype.end=function(e,t){e&&this.write(e,t),this.writable=!1,this._buffers&&(this._buffers.length===0?this._end():(this._buffers.push(null),this._process()))};tt.prototype.destroySoon=tt.prototype.end;tt.prototype._end=function(){this._reads.length>0&&this.emit("error",new Error("Unexpected end of input")),this.destroy()};tt.prototype.destroy=function(){this._buffers&&(this.writable=!1,this._reads=null,this._buffers=null,this.emit("close"))};tt.prototype._processReadAllowingLess=function(e){this._reads.shift();let t=this._buffers[0];t.length>e.length?(this._buffered-=e.length,this._buffers[0]=t.slice(e.length),e.func.call(this,t.slice(0,e.length))):(this._buffered-=t.length,this._buffers.shift(),e.func.call(this,t))};tt.prototype._processRead=function(e){this._reads.shift();let t=0,r=0,n=Buffer.alloc(e.length);for(;t<e.length;){let i=this._buffers[r++],s=Math.min(i.length,e.length-t);i.copy(n,t,0,s),t+=s,s!==i.length&&(this._buffers[--r]=i.slice(s))}r>0&&this._buffers.splice(0,r),this._buffered-=e.length,e.func.call(this,n)};tt.prototype._process=function(){try{for(;this._buffered>0&&this._reads&&this._reads.length>0;){let e=this._reads[0];if(e.allowLess)this._processReadAllowingLess(e);else if(this._buffered>=e.length)this._processRead(e);else break}this._buffers&&!this.writable&&this._end()}catch(e){this.emit("error",e)}}});var yn=Me(mn=>{"use strict";var wt=[{x:[0],y:[0]},{x:[4],y:[0]},{x:[0,4],y:[4]},{x:[2,6],y:[0,4]},{x:[0,2,4,6],y:[2,6]},{x:[1,3,5,7],y:[0,2,4,6]},{x:[0,1,2,3,4,5,6,7],y:[1,3,5,7]}];mn.getImagePasses=function(e,t){let r=[],n=e%8,i=t%8,s=(e-n)/8,o=(t-i)/8;for(let a=0;a<wt.length;a++){let l=wt[a],c=s*l.x.length,f=o*l.y.length;for(let u=0;u<l.x.length&&l.x[u]<n;u++)c++;for(let u=0;u<l.y.length&&l.y[u]<i;u++)f++;c>0&&f>0&&r.push({width:c,height:f,index:a})}return r};mn.getInterlaceIterator=function(e){return function(t,r,n){let i=t%wt[n].x.length,s=(t-i)/wt[n].x.length*8+wt[n].x[i],o=r%wt[n].y.length,a=(r-o)/wt[n].y.length*8+wt[n].y[o];return s*4+a*e*4}}});var bn=Me((Cu,Ji)=>{"use strict";Ji.exports=function(t,r,n){let i=t+r-n,s=Math.abs(i-t),o=Math.abs(i-r),a=Math.abs(i-n);return s<=o&&s<=a?t:o<=a?r:n}});var xn=Me((Tu,Qi)=>{"use strict";var lc=yn(),fc=bn();function Zi(e,t,r){let n=e*t;return r!==8&&(n=Math.ceil(n/(8/r))),n}var jt=Qi.exports=function(e,t){let r=e.width,n=e.height,i=e.interlace,s=e.bpp,o=e.depth;if(this.read=t.read,this.write=t.write,this.complete=t.complete,this._imageIndex=0,this._images=[],i){let a=lc.getImagePasses(r,n);for(let l=0;l<a.length;l++)this._images.push({byteWidth:Zi(a[l].width,s,o),height:a[l].height,lineIndex:0})}else this._images.push({byteWidth:Zi(r,s,o),height:n,lineIndex:0});o===8?this._xComparison=s:o===16?this._xComparison=s*2:this._xComparison=1};jt.prototype.start=function(){this.read(this._images[this._imageIndex].byteWidth+1,this._reverseFilterLine.bind(this))};jt.prototype._unFilterType1=function(e,t,r){let n=this._xComparison,i=n-1;for(let s=0;s<r;s++){let o=e[1+s],a=s>i?t[s-n]:0;t[s]=o+a}};jt.prototype._unFilterType2=function(e,t,r){let n=this._lastLine;for(let i=0;i<r;i++){let s=e[1+i],o=n?n[i]:0;t[i]=s+o}};jt.prototype._unFilterType3=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],l=s?s[o]:0,c=o>i?t[o-n]:0,f=Math.floor((c+l)/2);t[o]=a+f}};jt.prototype._unFilterType4=function(e,t,r){let n=this._xComparison,i=n-1,s=this._lastLine;for(let o=0;o<r;o++){let a=e[1+o],l=s?s[o]:0,c=o>i?t[o-n]:0,f=o>i&&s?s[o-n]:0,u=fc(c,l,f);t[o]=a+u}};jt.prototype._reverseFilterLine=function(e){let t=e[0],r,n=this._images[this._imageIndex],i=n.byteWidth;if(t===0)r=e.slice(1,i+1);else switch(r=Buffer.alloc(i),t){case 1:this._unFilterType1(e,r,i);break;case 2:this._unFilterType2(e,r,i);break;case 3:this._unFilterType3(e,r,i);break;case 4:this._unFilterType4(e,r,i);break;default:throw new Error("Unrecognised filter type - "+t)}this.write(r),n.lineIndex++,n.lineIndex>=n.height?(this._lastLine=null,this._imageIndex++,n=this._images[this._imageIndex]):this._lastLine=r,n?this.read(n.byteWidth+1,this._reverseFilterLine.bind(this)):(this._lastLine=null,this.complete())}});var rs=Me((Iu,ts)=>{"use strict";var uc=je("util"),es=gn(),dc=xn(),hc=ts.exports=function(e){es.call(this);let t=[],r=this;this._filter=new dc(e,{read:this.read.bind(this),write:function(n){t.push(n)},complete:function(){r.emit("complete",Buffer.concat(t))}}),this._filter.start()};uc.inherits(hc,es)});var $t=Me((Mu,ns)=>{"use strict";ns.exports={PNG_SIGNATURE:[137,80,78,71,13,10,26,10],TYPE_IHDR:1229472850,TYPE_IEND:1229278788,TYPE_IDAT:1229209940,TYPE_PLTE:1347179589,TYPE_tRNS:1951551059,TYPE_gAMA:1732332865,COLORTYPE_GRAYSCALE:0,COLORTYPE_PALETTE:1,COLORTYPE_COLOR:2,COLORTYPE_ALPHA:4,COLORTYPE_PALETTE_COLOR:3,COLORTYPE_COLOR_ALPHA:6,COLORTYPE_TO_BPP_MAP:{0:1,2:3,3:1,4:2,6:4},GAMMA_DIVISION:1e5}});var Sn=Me((Lu,is)=>{"use strict";var wn=[];(function(){for(let e=0;e<256;e++){let t=e;for(let r=0;r<8;r++)t&1?t=3988292384^t>>>1:t=t>>>1;wn[e]=t}})();var vn=is.exports=function(){this._crc=-1};vn.prototype.write=function(e){for(let t=0;t<e.length;t++)this._crc=wn[(this._crc^e[t])&255]^this._crc>>>8;return!0};vn.prototype.crc32=function(){return this._crc^-1};vn.crc32=function(e){let t=-1;for(let r=0;r<e.length;r++)t=wn[(t^e[r])&255]^t>>>8;return t^-1}});var kn=Me((Pu,ss)=>{"use strict";var De=$t(),pc=Sn(),Fe=ss.exports=function(e,t){this._options=e,e.checkCRC=e.checkCRC!==!1,this._hasIHDR=!1,this._hasIEND=!1,this._emittedHeadersFinished=!1,this._palette=[],this._colorType=0,this._chunks={},this._chunks[De.TYPE_IHDR]=this._handleIHDR.bind(this),this._chunks[De.TYPE_IEND]=this._handleIEND.bind(this),this._chunks[De.TYPE_IDAT]=this._handleIDAT.bind(this),this._chunks[De.TYPE_PLTE]=this._handlePLTE.bind(this),this._chunks[De.TYPE_tRNS]=this._handleTRNS.bind(this),this._chunks[De.TYPE_gAMA]=this._handleGAMA.bind(this),this.read=t.read,this.error=t.error,this.metadata=t.metadata,this.gamma=t.gamma,this.transColor=t.transColor,this.palette=t.palette,this.parsed=t.parsed,this.inflateData=t.inflateData,this.finished=t.finished,this.simpleTransparency=t.simpleTransparency,this.headersFinished=t.headersFinished||function(){}};Fe.prototype.start=function(){this.read(De.PNG_SIGNATURE.length,this._parseSignature.bind(this))};Fe.prototype._parseSignature=function(e){let t=De.PNG_SIGNATURE;for(let r=0;r<t.length;r++)if(e[r]!==t[r]){this.error(new Error("Invalid file signature"));return}this.read(8,this._parseChunkBegin.bind(this))};Fe.prototype._parseChunkBegin=function(e){let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n="";for(let s=4;s<8;s++)n+=String.fromCharCode(e[s]);let i=!!(e[4]&32);if(!this._hasIHDR&&r!==De.TYPE_IHDR){this.error(new Error("Expected IHDR on beggining"));return}if(this._crc=new pc,this._crc.write(Buffer.from(n)),this._chunks[r])return this._chunks[r](t);if(!i){this.error(new Error("Unsupported critical chunk type "+n));return}this.read(t+4,this._skipChunk.bind(this))};Fe.prototype._skipChunk=function(){this.read(8,this._parseChunkBegin.bind(this))};Fe.prototype._handleChunkEnd=function(){this.read(4,this._parseChunkEnd.bind(this))};Fe.prototype._parseChunkEnd=function(e){let t=e.readInt32BE(0),r=this._crc.crc32();if(this._options.checkCRC&&r!==t){this.error(new Error("Crc error - "+t+" - "+r));return}this._hasIEND||this.read(8,this._parseChunkBegin.bind(this))};Fe.prototype._handleIHDR=function(e){this.read(e,this._parseIHDR.bind(this))};Fe.prototype._parseIHDR=function(e){this._crc.write(e);let t=e.readUInt32BE(0),r=e.readUInt32BE(4),n=e[8],i=e[9],s=e[10],o=e[11],a=e[12];if(n!==8&&n!==4&&n!==2&&n!==1&&n!==16){this.error(new Error("Unsupported bit depth "+n));return}if(!(i in De.COLORTYPE_TO_BPP_MAP)){this.error(new Error("Unsupported color type"));return}if(s!==0){this.error(new Error("Unsupported compression method"));return}if(o!==0){this.error(new Error("Unsupported filter method"));return}if(a!==0&&a!==1){this.error(new Error("Unsupported interlace method"));return}this._colorType=i;let l=De.COLORTYPE_TO_BPP_MAP[this._colorType];this._hasIHDR=!0,this.metadata({width:t,height:r,depth:n,interlace:!!a,palette:!!(i&De.COLORTYPE_PALETTE),color:!!(i&De.COLORTYPE_COLOR),alpha:!!(i&De.COLORTYPE_ALPHA),bpp:l,colorType:i}),this._handleChunkEnd()};Fe.prototype._handlePLTE=function(e){this.read(e,this._parsePLTE.bind(this))};Fe.prototype._parsePLTE=function(e){this._crc.write(e);let t=Math.floor(e.length/3);for(let r=0;r<t;r++)this._palette.push([e[r*3],e[r*3+1],e[r*3+2],255]);this.palette(this._palette),this._handleChunkEnd()};Fe.prototype._handleTRNS=function(e){this.simpleTransparency(),this.read(e,this._parseTRNS.bind(this))};Fe.prototype._parseTRNS=function(e){if(this._crc.write(e),this._colorType===De.COLORTYPE_PALETTE_COLOR){if(this._palette.length===0){this.error(new Error("Transparency chunk must be after palette"));return}if(e.length>this._palette.length){this.error(new Error("More transparent colors than palette size"));return}for(let t=0;t<e.length;t++)this._palette[t][3]=e[t];this.palette(this._palette)}this._colorType===De.COLORTYPE_GRAYSCALE&&this.transColor([e.readUInt16BE(0)]),this._colorType===De.COLORTYPE_COLOR&&this.transColor([e.readUInt16BE(0),e.readUInt16BE(2),e.readUInt16BE(4)]),this._handleChunkEnd()};Fe.prototype._handleGAMA=function(e){this.read(e,this._parseGAMA.bind(this))};Fe.prototype._parseGAMA=function(e){this._crc.write(e),this.gamma(e.readUInt32BE(0)/De.GAMMA_DIVISION),this._handleChunkEnd()};Fe.prototype._handleIDAT=function(e){this._emittedHeadersFinished||(this._emittedHeadersFinished=!0,this.headersFinished()),this.read(-e,this._parseIDAT.bind(this,e))};Fe.prototype._parseIDAT=function(e,t){if(this._crc.write(t),this._colorType===De.COLORTYPE_PALETTE_COLOR&&this._palette.length===0)throw new Error("Expected palette not found");this.inflateData(t);let r=e-t.length;r>0?this._handleIDAT(r):this._handleChunkEnd()};Fe.prototype._handleIEND=function(e){this.read(e,this._parseIEND.bind(this))};Fe.prototype._parseIEND=function(e){this._crc.write(e),this._hasIEND=!0,this._handleChunkEnd(),this.finished&&this.finished()}});var En=Me(as=>{"use strict";var os=yn(),gc=[function(){},function(e,t,r,n){if(n===t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=255},function(e,t,r,n){if(n+1>=t.length)throw new Error("Ran out of data");let i=t[n];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=t[n+1]},function(e,t,r,n){if(n+2>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=255},function(e,t,r,n){if(n+3>=t.length)throw new Error("Ran out of data");e[r]=t[n],e[r+1]=t[n+1],e[r+2]=t[n+2],e[r+3]=t[n+3]}],mc=[function(){},function(e,t,r,n){let i=t[0];e[r]=i,e[r+1]=i,e[r+2]=i,e[r+3]=n},function(e,t,r){let n=t[0];e[r]=n,e[r+1]=n,e[r+2]=n,e[r+3]=t[1]},function(e,t,r,n){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=n},function(e,t,r){e[r]=t[0],e[r+1]=t[1],e[r+2]=t[2],e[r+3]=t[3]}];function yc(e,t){let r=[],n=0;function i(){if(n===e.length)throw new Error("Ran out of data");let s=e[n];n++;let o,a,l,c,f,u,d,p;switch(t){default:throw new Error("unrecognised depth");case 16:d=e[n],n++,r.push((s<<8)+d);break;case 4:d=s&15,p=s>>4,r.push(p,d);break;case 2:f=s&3,u=s>>2&3,d=s>>4&3,p=s>>6&3,r.push(p,d,u,f);break;case 1:o=s&1,a=s>>1&1,l=s>>2&1,c=s>>3&1,f=s>>4&1,u=s>>5&1,d=s>>6&1,p=s>>7&1,r.push(p,d,u,f,c,l,a,o);break}}return{get:function(s){for(;r.length<s;)i();let o=r.slice(0,s);return r=r.slice(s),o},resetAfterLine:function(){r.length=0},end:function(){if(n!==e.length)throw new Error("extra data found")}}}function bc(e,t,r,n,i,s){let o=e.width,a=e.height,l=e.index;for(let c=0;c<a;c++)for(let f=0;f<o;f++){let u=r(f,c,l);gc[n](t,i,u,s),s+=n}return s}function xc(e,t,r,n,i,s){let o=e.width,a=e.height,l=e.index;for(let c=0;c<a;c++){for(let f=0;f<o;f++){let u=i.get(n),d=r(f,c,l);mc[n](t,u,d,s)}i.resetAfterLine()}}as.dataToBitMap=function(e,t){let r=t.width,n=t.height,i=t.depth,s=t.bpp,o=t.interlace,a;i!==8&&(a=yc(e,i));let l;i<=8?l=Buffer.alloc(r*n*4):l=new Uint16Array(r*n*4);let c=Math.pow(2,i)-1,f=0,u,d;if(o)u=os.getImagePasses(r,n),d=os.getInterlaceIterator(r,n);else{let p=0;d=function(){let h=p;return p+=4,h},u=[{width:r,height:n}]}for(let p=0;p<u.length;p++)i===8?f=bc(u[p],l,d,s,e,f):xc(u[p],l,d,s,a,c);if(i===8){if(f!==e.length)throw new Error("extra data found")}else a.end();return l}});var _n=Me((Bu,cs)=>{"use strict";function wc(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let l=i[e[s]];if(!l)throw new Error("index "+e[s]+" not in palette");for(let c=0;c<4;c++)t[s+c]=l[c];s+=4}}function vc(e,t,r,n,i){let s=0;for(let o=0;o<n;o++)for(let a=0;a<r;a++){let l=!1;if(i.length===1?i[0]===e[s]&&(l=!0):i[0]===e[s]&&i[1]===e[s+1]&&i[2]===e[s+2]&&(l=!0),l)for(let c=0;c<4;c++)t[s+c]=0;s+=4}}function Sc(e,t,r,n,i){let s=255,o=Math.pow(2,i)-1,a=0;for(let l=0;l<n;l++)for(let c=0;c<r;c++){for(let f=0;f<4;f++)t[a+f]=Math.floor(e[a+f]*s/o+.5);a+=4}}cs.exports=function(e,t,r=!1){let n=t.depth,i=t.width,s=t.height,o=t.colorType,a=t.transColor,l=t.palette,c=e;return o===3?wc(e,c,i,s,l):(a&&vc(e,c,i,s,a),n!==8&&!r&&(n===16&&(c=Buffer.alloc(i*s*4)),Sc(e,c,i,s,n))),c}});var us=Me((Du,fs)=>{"use strict";var kc=je("util"),An=je("zlib"),ls=gn(),Ec=rs(),_c=kn(),Ac=En(),Cc=_n(),ot=fs.exports=function(e){ls.call(this),this._parser=new _c(e,{read:this.read.bind(this),error:this._handleError.bind(this),metadata:this._handleMetaData.bind(this),gamma:this.emit.bind(this,"gamma"),palette:this._handlePalette.bind(this),transColor:this._handleTransColor.bind(this),finished:this._finished.bind(this),inflateData:this._inflateData.bind(this),simpleTransparency:this._simpleTransparency.bind(this),headersFinished:this._headersFinished.bind(this)}),this._options=e,this.writable=!0,this._parser.start()};kc.inherits(ot,ls);ot.prototype._handleError=function(e){this.emit("error",e),this.writable=!1,this.destroy(),this._inflate&&this._inflate.destroy&&this._inflate.destroy(),this._filter&&(this._filter.destroy(),this._filter.on("error",function(){})),this.errord=!0};ot.prototype._inflateData=function(e){if(!this._inflate)if(this._bitmapInfo.interlace)this._inflate=An.createInflate(),this._inflate.on("error",this.emit.bind(this,"error")),this._filter.on("complete",this._complete.bind(this)),this._inflate.pipe(this._filter);else{let r=((this._bitmapInfo.width*this._bitmapInfo.bpp*this._bitmapInfo.depth+7>>3)+1)*this._bitmapInfo.height,n=Math.max(r,An.Z_MIN_CHUNK);this._inflate=An.createInflate({chunkSize:n});let i=r,s=this.emit.bind(this,"error");this._inflate.on("error",function(a){i&&s(a)}),this._filter.on("complete",this._complete.bind(this));let o=this._filter.write.bind(this._filter);this._inflate.on("data",function(a){i&&(a.length>i&&(a=a.slice(0,i)),i-=a.length,o(a))}),this._inflate.on("end",this._filter.end.bind(this._filter))}this._inflate.write(e)};ot.prototype._handleMetaData=function(e){this._metaData=e,this._bitmapInfo=Object.create(e),this._filter=new Ec(this._bitmapInfo)};ot.prototype._handleTransColor=function(e){this._bitmapInfo.transColor=e};ot.prototype._handlePalette=function(e){this._bitmapInfo.palette=e};ot.prototype._simpleTransparency=function(){this._metaData.alpha=!0};ot.prototype._headersFinished=function(){this.emit("metadata",this._metaData)};ot.prototype._finished=function(){this.errord||(this._inflate?this._inflate.end():this.emit("error","No Inflate block"))};ot.prototype._complete=function(e){if(this.errord)return;let t;try{let r=Ac.dataToBitMap(e,this._bitmapInfo);t=Cc(r,this._bitmapInfo,this._options.skipRescale),r=null}catch(r){this._handleError(r);return}this.emit("parsed",t)}});var hs=Me((Nu,ds)=>{"use strict";var Xe=$t();ds.exports=function(e,t,r,n){let i=[Xe.COLORTYPE_COLOR_ALPHA,Xe.COLORTYPE_ALPHA].indexOf(n.colorType)!==-1;if(n.colorType===n.inputColorType){let h=(function(){let m=new ArrayBuffer(2);return new DataView(m).setInt16(0,256,!0),new Int16Array(m)[0]!==256})();if(n.bitDepth===8||n.bitDepth===16&&h)return e}let s=n.bitDepth!==16?e:new Uint16Array(e.buffer),o=255,a=Xe.COLORTYPE_TO_BPP_MAP[n.inputColorType];a===4&&!n.inputHasAlpha&&(a=3);let l=Xe.COLORTYPE_TO_BPP_MAP[n.colorType];n.bitDepth===16&&(o=65535,l*=2);let c=Buffer.alloc(t*r*l),f=0,u=0,d=n.bgColor||{};d.red===void 0&&(d.red=o),d.green===void 0&&(d.green=o),d.blue===void 0&&(d.blue=o);function p(){let h,m,y,x=o;switch(n.inputColorType){case Xe.COLORTYPE_COLOR_ALPHA:x=s[f+3],h=s[f],m=s[f+1],y=s[f+2];break;case Xe.COLORTYPE_COLOR:h=s[f],m=s[f+1],y=s[f+2];break;case Xe.COLORTYPE_ALPHA:x=s[f+1],h=s[f],m=h,y=h;break;case Xe.COLORTYPE_GRAYSCALE:h=s[f],m=h,y=h;break;default:throw new Error("input color type:"+n.inputColorType+" is not supported at present")}return n.inputHasAlpha&&(i||(x/=o,h=Math.min(Math.max(Math.round((1-x)*d.red+x*h),0),o),m=Math.min(Math.max(Math.round((1-x)*d.green+x*m),0),o),y=Math.min(Math.max(Math.round((1-x)*d.blue+x*y),0),o))),{red:h,green:m,blue:y,alpha:x}}for(let h=0;h<r;h++)for(let m=0;m<t;m++){let y=p(s,f);switch(n.colorType){case Xe.COLORTYPE_COLOR_ALPHA:case Xe.COLORTYPE_COLOR:n.bitDepth===8?(c[u]=y.red,c[u+1]=y.green,c[u+2]=y.blue,i&&(c[u+3]=y.alpha)):(c.writeUInt16BE(y.red,u),c.writeUInt16BE(y.green,u+2),c.writeUInt16BE(y.blue,u+4),i&&c.writeUInt16BE(y.alpha,u+6));break;case Xe.COLORTYPE_ALPHA:case Xe.COLORTYPE_GRAYSCALE:{let x=(y.red+y.green+y.blue)/3;n.bitDepth===8?(c[u]=x,i&&(c[u+1]=y.alpha)):(c.writeUInt16BE(x,u),i&&c.writeUInt16BE(y.alpha,u+2));break}default:throw new Error("unrecognised color Type "+n.colorType)}f+=a,u+=l}return c}});var ms=Me((Fu,gs)=>{"use strict";var ps=bn();function Tc(e,t,r,n,i){for(let s=0;s<r;s++)n[i+s]=e[t+s]}function Ic(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++)n+=Math.abs(e[s]);return n}function Mc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=e[t+o]-a;n[i+o]=l}}function Lc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=e[t+s]-o;i+=Math.abs(a)}return i}function Pc(e,t,r,n,i){for(let s=0;s<r;s++){let o=t>0?e[t+s-r]:0,a=e[t+s]-o;n[i+s]=a}}function Oc(e,t,r){let n=0,i=t+r;for(let s=t;s<i;s++){let o=t>0?e[s-r]:0,a=e[s]-o;n+=Math.abs(a)}return n}function Bc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=t>0?e[t+o-r]:0,c=e[t+o]-(a+l>>1);n[i+o]=c}}function Dc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,l=e[t+s]-(o+a>>1);i+=Math.abs(l)}return i}function Nc(e,t,r,n,i,s){for(let o=0;o<r;o++){let a=o>=s?e[t+o-s]:0,l=t>0?e[t+o-r]:0,c=t>0&&o>=s?e[t+o-(r+s)]:0,f=e[t+o]-ps(a,l,c);n[i+o]=f}}function Fc(e,t,r,n){let i=0;for(let s=0;s<r;s++){let o=s>=n?e[t+s-n]:0,a=t>0?e[t+s-r]:0,l=t>0&&s>=n?e[t+s-(r+n)]:0,c=e[t+s]-ps(o,a,l);i+=Math.abs(c)}return i}var Rc={0:Tc,1:Mc,2:Pc,3:Bc,4:Nc},Uc={0:Ic,1:Lc,2:Oc,3:Dc,4:Fc};gs.exports=function(e,t,r,n,i){let s;if(!("filterType"in n)||n.filterType===-1)s=[0,1,2,3,4];else if(typeof n.filterType=="number")s=[n.filterType];else throw new Error("unrecognised filter types");n.bitDepth===16&&(i*=2);let o=t*i,a=0,l=0,c=Buffer.alloc((o+1)*r),f=s[0];for(let u=0;u<r;u++){if(s.length>1){let d=1/0;for(let p=0;p<s.length;p++){let h=Uc[s[p]](e,l,o,i);h<d&&(f=s[p],d=h)}}c[a]=f,a++,Rc[f](e,l,o,c,a,i),a+=o,l+=o}return c}});var Cn=Me((Ru,ys)=>{"use strict";var $e=$t(),jc=Sn(),$c=hs(),zc=ms(),Gc=je("zlib"),vt=ys.exports=function(e){if(this._options=e,e.deflateChunkSize=e.deflateChunkSize||32*1024,e.deflateLevel=e.deflateLevel!=null?e.deflateLevel:9,e.deflateStrategy=e.deflateStrategy!=null?e.deflateStrategy:3,e.inputHasAlpha=e.inputHasAlpha!=null?e.inputHasAlpha:!0,e.deflateFactory=e.deflateFactory||Gc.createDeflate,e.bitDepth=e.bitDepth||8,e.colorType=typeof e.colorType=="number"?e.colorType:$e.COLORTYPE_COLOR_ALPHA,e.inputColorType=typeof e.inputColorType=="number"?e.inputColorType:$e.COLORTYPE_COLOR_ALPHA,[$e.COLORTYPE_GRAYSCALE,$e.COLORTYPE_COLOR,$e.COLORTYPE_COLOR_ALPHA,$e.COLORTYPE_ALPHA].indexOf(e.colorType)===-1)throw new Error("option color type:"+e.colorType+" is not supported at present");if([$e.COLORTYPE_GRAYSCALE,$e.COLORTYPE_COLOR,$e.COLORTYPE_COLOR_ALPHA,$e.COLORTYPE_ALPHA].indexOf(e.inputColorType)===-1)throw new Error("option input color type:"+e.inputColorType+" is not supported at present");if(e.bitDepth!==8&&e.bitDepth!==16)throw new Error("option bit depth:"+e.bitDepth+" is not supported at present")};vt.prototype.getDeflateOptions=function(){return{chunkSize:this._options.deflateChunkSize,level:this._options.deflateLevel,strategy:this._options.deflateStrategy}};vt.prototype.createDeflate=function(){return this._options.deflateFactory(this.getDeflateOptions())};vt.prototype.filterData=function(e,t,r){let n=$c(e,t,r,this._options),i=$e.COLORTYPE_TO_BPP_MAP[this._options.colorType];return zc(n,t,r,this._options,i)};vt.prototype._packChunk=function(e,t){let r=t?t.length:0,n=Buffer.alloc(r+12);return n.writeUInt32BE(r,0),n.writeUInt32BE(e,4),t&&t.copy(n,8),n.writeInt32BE(jc.crc32(n.slice(4,n.length-4)),n.length-4),n};vt.prototype.packGAMA=function(e){let t=Buffer.alloc(4);return t.writeUInt32BE(Math.floor(e*$e.GAMMA_DIVISION),0),this._packChunk($e.TYPE_gAMA,t)};vt.prototype.packIHDR=function(e,t){let r=Buffer.alloc(13);return r.writeUInt32BE(e,0),r.writeUInt32BE(t,4),r[8]=this._options.bitDepth,r[9]=this._options.colorType,r[10]=0,r[11]=0,r[12]=0,this._packChunk($e.TYPE_IHDR,r)};vt.prototype.packIDAT=function(e){return this._packChunk($e.TYPE_IDAT,e)};vt.prototype.packIEND=function(){return this._packChunk($e.TYPE_IEND,null)}});var vs=Me((Uu,ws)=>{"use strict";var Hc=je("util"),bs=je("stream"),Wc=$t(),qc=Cn(),xs=ws.exports=function(e){bs.call(this);let t=e||{};this._packer=new qc(t),this._deflate=this._packer.createDeflate(),this.readable=!0};Hc.inherits(xs,bs);xs.prototype.pack=function(e,t,r,n){this.emit("data",Buffer.from(Wc.PNG_SIGNATURE)),this.emit("data",this._packer.packIHDR(t,r)),n&&this.emit("data",this._packer.packGAMA(n));let i=this._packer.filterData(e,t,r);this._deflate.on("error",this.emit.bind(this,"error")),this._deflate.on("data",function(s){this.emit("data",this._packer.packIDAT(s))}.bind(this)),this._deflate.on("end",function(){this.emit("data",this._packer.packIEND()),this.emit("end")}.bind(this)),this._deflate.end(i)}});var Cs=Me((nr,As)=>{"use strict";var Ss=je("assert").ok,zt=je("zlib"),Yc=je("util"),ks=je("buffer").kMaxLength;function It(e){if(!(this instanceof It))return new It(e);e&&e.chunkSize<zt.Z_MIN_CHUNK&&(e.chunkSize=zt.Z_MIN_CHUNK),zt.Inflate.call(this,e),this._offset=this._offset===void 0?this._outOffset:this._offset,this._buffer=this._buffer||this._outBuffer,e&&e.maxLength!=null&&(this._maxLength=e.maxLength)}function Kc(e){return new It(e)}function Es(e,t){t&&process.nextTick(t),e._handle&&(e._handle.close(),e._handle=null)}It.prototype._processChunk=function(e,t,r){if(typeof r=="function")return zt.Inflate._processChunk.call(this,e,t,r);let n=this,i=e&&e.length,s=this._chunkSize-this._offset,o=this._maxLength,a=0,l=[],c=0,f;this.on("error",function(h){f=h});function u(h,m){if(n._hadError)return;let y=s-m;if(Ss(y>=0,"have should not go down"),y>0){let x=n._buffer.slice(n._offset,n._offset+y);if(n._offset+=y,x.length>o&&(x=x.slice(0,o)),l.push(x),c+=x.length,o-=x.length,o===0)return!1}return(m===0||n._offset>=n._chunkSize)&&(s=n._chunkSize,n._offset=0,n._buffer=Buffer.allocUnsafe(n._chunkSize)),m===0?(a+=i-h,i=h,!0):!1}Ss(this._handle,"zlib binding closed");let d;do d=this._handle.writeSync(t,e,a,i,this._buffer,this._offset,s),d=d||this._writeState;while(!this._hadError&&u(d[0],d[1]));if(this._hadError)throw f;if(c>=ks)throw Es(this),new RangeError("Cannot create final Buffer. It would be larger than 0x"+ks.toString(16)+" bytes");let p=Buffer.concat(l,c);return Es(this),p};Yc.inherits(It,zt.Inflate);function Vc(e,t){if(typeof t=="string"&&(t=Buffer.from(t)),!(t instanceof Buffer))throw new TypeError("Not a string or buffer");let r=e._finishFlushFlag;return r==null&&(r=zt.Z_FINISH),e._processChunk(t,r)}function _s(e,t){return Vc(new It(t),e)}As.exports=nr=_s;nr.Inflate=It;nr.createInflate=Kc;nr.inflateSync=_s});var Tn=Me((ju,Is)=>{"use strict";var Ts=Is.exports=function(e){this._buffer=e,this._reads=[]};Ts.prototype.read=function(e,t){this._reads.push({length:Math.abs(e),allowLess:e<0,func:t})};Ts.prototype.process=function(){for(;this._reads.length>0&&this._buffer.length;){let e=this._reads[0];if(this._buffer.length&&(this._buffer.length>=e.length||e.allowLess)){this._reads.shift();let t=this._buffer;this._buffer=t.slice(e.length),e.func.call(this,t.slice(0,e.length))}else break}if(this._reads.length>0)throw new Error("There are some read requests waitng on finished stream");if(this._buffer.length>0)throw new Error("unrecognised content at end of stream")}});var Ls=Me(Ms=>{"use strict";var Xc=Tn(),Jc=xn();Ms.process=function(e,t){let r=[],n=new Xc(e);return new Jc(t,{read:n.read.bind(n),write:function(s){r.push(s)},complete:function(){}}).start(),n.process(),Buffer.concat(r)}});var Ds=Me((zu,Bs)=>{"use strict";var Ps=!0,Os=je("zlib"),Zc=Cs();Os.deflateSync||(Ps=!1);var Qc=Tn(),el=Ls(),tl=kn(),rl=En(),nl=_n();Bs.exports=function(e,t){if(!Ps)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r;function n(C){r=C}let i;function s(C){i=C}function o(C){i.transColor=C}function a(C){i.palette=C}function l(){i.alpha=!0}let c;function f(C){c=C}let u=[];function d(C){u.push(C)}let p=new Qc(e);if(new tl(t,{read:p.read.bind(p),error:n,metadata:s,gamma:f,palette:a,transColor:o,inflateData:d,simpleTransparency:l}).start(),p.process(),r)throw r;let m=Buffer.concat(u);u.length=0;let y;if(i.interlace)y=Os.inflateSync(m);else{let k=((i.width*i.bpp*i.depth+7>>3)+1)*i.height;y=Zc(m,{chunkSize:k,maxLength:k})}if(m=null,!y||!y.length)throw new Error("bad png - invalid inflate data response");let x=el.process(y,i);m=null;let b=rl.dataToBitMap(x,i);x=null;let w=nl(b,i,t.skipRescale);return i.data=w,i.gamma=c||0,i}});var Us=Me((Gu,Rs)=>{"use strict";var Ns=!0,Fs=je("zlib");Fs.deflateSync||(Ns=!1);var il=$t(),sl=Cn();Rs.exports=function(e,t){if(!Ns)throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");let r=t||{},n=new sl(r),i=[];i.push(Buffer.from(il.PNG_SIGNATURE)),i.push(n.packIHDR(e.width,e.height)),e.gamma&&i.push(n.packGAMA(e.gamma));let s=n.filterData(e.data,e.width,e.height),o=Fs.deflateSync(s,n.getDeflateOptions());if(s=null,!o||!o.length)throw new Error("bad png - invalid compressed data response");return i.push(n.packIDAT(o)),i.push(n.packIEND()),Buffer.concat(i)}});var js=Me(In=>{"use strict";var ol=Ds(),al=Us();In.read=function(e,t){return ol(e,t||{})};In.write=function(e,t){return al(e,t)}});var Gs=Me(zs=>{"use strict";var cl=je("util"),$s=je("stream"),ll=us(),fl=vs(),ul=js(),ze=zs.PNG=function(e){$s.call(this),e=e||{},this.width=e.width|0,this.height=e.height|0,this.data=this.width>0&&this.height>0?Buffer.alloc(4*this.width*this.height):null,e.fill&&this.data&&this.data.fill(0),this.gamma=0,this.readable=this.writable=!0,this._parser=new ll(e),this._parser.on("error",this.emit.bind(this,"error")),this._parser.on("close",this._handleClose.bind(this)),this._parser.on("metadata",this._metadata.bind(this)),this._parser.on("gamma",this._gamma.bind(this)),this._parser.on("parsed",function(t){this.data=t,this.emit("parsed",t)}.bind(this)),this._packer=new fl(e),this._packer.on("data",this.emit.bind(this,"data")),this._packer.on("end",this.emit.bind(this,"end")),this._parser.on("close",this._handleClose.bind(this)),this._packer.on("error",this.emit.bind(this,"error"))};cl.inherits(ze,$s);ze.sync=ul;ze.prototype.pack=function(){return!this.data||!this.data.length?(this.emit("error","No data provided"),this):(process.nextTick(function(){this._packer.pack(this.data,this.width,this.height,this.gamma)}.bind(this)),this)};ze.prototype.parse=function(e,t){if(t){let r,n;r=function(i){this.removeListener("error",n),this.data=i,t(null,this)}.bind(this),n=function(i){this.removeListener("parsed",r),t(i,null)}.bind(this),this.once("parsed",r),this.once("error",n)}return this.end(e),this};ze.prototype.write=function(e){return this._parser.write(e),!0};ze.prototype.end=function(e){this._parser.end(e)};ze.prototype._metadata=function(e){this.width=e.width,this.height=e.height,this.emit("metadata",e)};ze.prototype._gamma=function(e){this.gamma=e};ze.prototype._handleClose=function(){!this._parser.writable&&!this._packer.readable&&this.emit("close")};ze.bitblt=function(e,t,r,n,i,s,o,a){if(r|=0,n|=0,i|=0,s|=0,o|=0,a|=0,r>e.width||n>e.height||r+i>e.width||n+s>e.height)throw new Error("bitblt reading outside image");if(o>t.width||a>t.height||o+i>t.width||a+s>t.height)throw new Error("bitblt writing outside image");for(let l=0;l<s;l++)e.data.copy(t.data,(a+l)*t.width+o<<2,(n+l)*e.width+r<<2,(n+l)*e.width+r+i<<2)};ze.prototype.bitblt=function(e,t,r,n,i,s,o){return ze.bitblt(this,e,t,r,n,i,s,o),this};ze.adjustGamma=function(e){if(e.gamma){for(let t=0;t<e.height;t++)for(let r=0;r<e.width;r++){let n=e.width*t+r<<2;for(let i=0;i<3;i++){let s=e.data[n+i]/255;s=Math.pow(s,1/2.2/e.gamma),e.data[n+i]=Math.round(s*255)}}e.gamma=0}};ze.prototype.adjustGamma=function(){ze.adjustGamma(this)}});var qs=Me((qu,Lr)=>{var Ws=Ws||function(e){return Buffer.from(e).toString("base64")};function dl(e){var t=this,r=Math.round,n=Math.floor,i=new Array(64),s=new Array(64),o=new Array(64),a=new Array(64),l,c,f,u,d=new Array(65535),p=new Array(65535),h=new Array(64),m=new Array(64),y=[],x=0,b=7,w=new Array(64),C=new Array(64),k=new Array(64),A=new Array(256),_=new Array(2048),E,P=[0,1,5,6,14,15,27,28,2,4,7,13,16,26,29,42,3,8,12,17,25,30,41,43,9,11,18,24,31,40,44,53,10,19,23,32,39,45,52,54,20,22,33,38,46,51,55,60,21,34,37,47,50,56,59,61,35,36,48,49,57,58,62,63],L=[0,0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],D=[0,1,2,3,4,5,6,7,8,9,10,11],V=[0,0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],N=[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250],O=[0,0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],I=[0,1,2,3,4,5,6,7,8,9,10,11],j=[0,0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],H=[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250];function z(g){for(var v=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],W=0;W<64;W++){var U=n((v[W]*g+50)/100);U<1?U=1:U>255&&(U=255),i[P[W]]=U}for(var M=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99,99],Y=0;Y<64;Y++){var ee=n((M[Y]*g+50)/100);ee<1?ee=1:ee>255&&(ee=255),s[P[Y]]=ee}for(var te=[1,1.387039845,1.306562965,1.175875602,1,.785694958,.5411961,.275899379],ne=0,ge=0;ge<8;ge++)for(var T=0;T<8;T++)o[ne]=1/(i[P[ne]]*te[ge]*te[T]*8),a[ne]=1/(s[P[ne]]*te[ge]*te[T]*8),ne++}function K(g,v){for(var W=0,U=0,M=new Array,Y=1;Y<=16;Y++){for(var ee=1;ee<=g[Y];ee++)M[v[U]]=[],M[v[U]][0]=W,M[v[U]][1]=Y,U++,W++;W*=2}return M}function Z(){l=K(L,D),c=K(O,I),f=K(V,N),u=K(j,H)}function R(){for(var g=1,v=2,W=1;W<=15;W++){for(var U=g;U<v;U++)p[32767+U]=W,d[32767+U]=[],d[32767+U][1]=W,d[32767+U][0]=U;for(var M=-(v-1);M<=-g;M++)p[32767+M]=W,d[32767+M]=[],d[32767+M][1]=W,d[32767+M][0]=v-1+M;g<<=1,v<<=1}}function q(){for(var g=0;g<256;g++)_[g]=19595*g,_[g+256>>0]=38470*g,_[g+512>>0]=7471*g+32768,_[g+768>>0]=-11059*g,_[g+1024>>0]=-21709*g,_[g+1280>>0]=32768*g+8421375,_[g+1536>>0]=-27439*g,_[g+1792>>0]=-5329*g}function G(g){for(var v=g[0],W=g[1]-1;W>=0;)v&1<<W&&(x|=1<<b),W--,b--,b<0&&(x==255?(S(255),S(0)):S(x),b=7,x=0)}function S(g){y.push(g)}function B(g){S(g>>8&255),S(g&255)}function ie(g,v){var W,U,M,Y,ee,te,ne,ge,T=0,re,fe=8,pe=64;for(re=0;re<fe;++re){W=g[T],U=g[T+1],M=g[T+2],Y=g[T+3],ee=g[T+4],te=g[T+5],ne=g[T+6],ge=g[T+7];var he=W+ge,ye=W-ge,Ee=U+ne,de=U-ne,ue=M+te,_e=M-te,Se=Y+ee,Ie=Y-ee,Ge=he+Se,Ze=he-Se,it=Ee+ue,Ot=Ee-ue;g[T]=Ge+it,g[T+4]=Ge-it;var Vt=(Ot+Ze)*.707106781;g[T+2]=Ze+Vt,g[T+6]=Ze-Vt,Ge=Ie+_e,it=_e+de,Ot=de+ye;var Xt=(Ge-Ot)*.382683433,Sr=.5411961*Ge+Xt,Jt=1.306562965*Ot+Xt,Zt=it*.707106781,Qt=ye+Zt,er=ye-Zt;g[T+5]=er+Sr,g[T+3]=er-Sr,g[T+1]=Qt+Jt,g[T+7]=Qt-Jt,T+=8}for(T=0,re=0;re<fe;++re){W=g[T],U=g[T+8],M=g[T+16],Y=g[T+24],ee=g[T+32],te=g[T+40],ne=g[T+48],ge=g[T+56];var pi=W+ge,en=W-ge,gi=U+ne,mi=U-ne,yi=M+te,bi=M-te,xi=Y+ee,Aa=Y-ee,tr=pi+xi,tn=pi-xi,kr=gi+yi,Er=gi-yi;g[T]=tr+kr,g[T+32]=tr-kr;var wi=(Er+tn)*.707106781;g[T+16]=tn+wi,g[T+48]=tn-wi,tr=Aa+bi,kr=bi+mi,Er=mi+en;var vi=(tr-Er)*.382683433,Si=.5411961*tr+vi,ki=1.306562965*Er+vi,Ei=kr*.707106781,_i=en+Ei,Ai=en-Ei;g[T+40]=Ai+Si,g[T+24]=Ai-Si,g[T+8]=_i+ki,g[T+56]=_i-ki,T++}var _r;for(re=0;re<pe;++re)_r=g[re]*v[re],h[re]=_r>0?_r+.5|0:_r-.5|0;return h}function ae(){B(65504),B(16),S(74),S(70),S(73),S(70),S(0),S(1),S(1),S(0),B(1),B(1),S(0),S(0)}function se(g){if(g){B(65505),g[0]===69&&g[1]===120&&g[2]===105&&g[3]===102?B(g.length+2):(B(g.length+5+2),S(69),S(120),S(105),S(102),S(0));for(var v=0;v<g.length;v++)S(g[v])}}function $(g,v){B(65472),B(17),S(8),B(v),B(g),S(3),S(1),S(17),S(0),S(2),S(17),S(1),S(3),S(17),S(1)}function Q(){B(65499),B(132),S(0);for(var g=0;g<64;g++)S(i[g]);S(1);for(var v=0;v<64;v++)S(s[v])}function X(){B(65476),B(418),S(0);for(var g=0;g<16;g++)S(L[g+1]);for(var v=0;v<=11;v++)S(D[v]);S(16);for(var W=0;W<16;W++)S(V[W+1]);for(var U=0;U<=161;U++)S(N[U]);S(1);for(var M=0;M<16;M++)S(O[M+1]);for(var Y=0;Y<=11;Y++)S(I[Y]);S(17);for(var ee=0;ee<16;ee++)S(j[ee+1]);for(var te=0;te<=161;te++)S(H[te])}function F(g){typeof g>"u"||g.constructor!==Array||g.forEach(v=>{if(typeof v=="string"){B(65534);var W=v.length;B(W+2);var U;for(U=0;U<W;U++)S(v.charCodeAt(U))}})}function oe(){B(65498),B(12),S(3),S(1),S(0),S(2),S(17),S(3),S(17),S(0),S(63),S(0)}function J(g,v,W,U,M){for(var Y=M[0],ee=M[240],te,ne=16,ge=63,T=64,re=ie(g,v),fe=0;fe<T;++fe)m[P[fe]]=re[fe];var pe=m[0]-W;W=m[0],pe==0?G(U[0]):(te=32767+pe,G(U[p[te]]),G(d[te]));for(var he=63;he>0&&m[he]==0;he--);if(he==0)return G(Y),W;for(var ye=1,Ee;ye<=he;){for(var de=ye;m[ye]==0&&ye<=he;++ye);var ue=ye-de;if(ue>=ne){Ee=ue>>4;for(var _e=1;_e<=Ee;++_e)G(ee);ue=ue&15}te=32767+m[ye],G(M[(ue<<4)+p[te]]),G(d[te]),ye++}return he!=ge&&G(Y),W}function ce(){for(var g=String.fromCharCode,v=0;v<256;v++)A[v]=g(v)}this.encode=function(g,v){var W=new Date().getTime();v&&xe(v),y=new Array,x=0,b=7,B(65496),ae(),F(g.comments),se(g.exifBuffer),Q(),$(g.width,g.height),X(),oe();var U=0,M=0,Y=0;x=0,b=7,this.encode.displayName="_encode_";for(var ee=g.data,te=g.width,ne=g.height,ge=te*4,T=te*3,re,fe=0,pe,he,ye,Ee,de,ue,_e,Se;fe<ne;){for(re=0;re<ge;){for(Ee=ge*fe+re,de=Ee,ue=-1,_e=0,Se=0;Se<64;Se++)_e=Se>>3,ue=(Se&7)*4,de=Ee+_e*ge+ue,fe+_e>=ne&&(de-=ge*(fe+1+_e-ne)),re+ue>=ge&&(de-=re+ue-ge+4),pe=ee[de++],he=ee[de++],ye=ee[de++],w[Se]=(_[pe]+_[he+256>>0]+_[ye+512>>0]>>16)-128,C[Se]=(_[pe+768>>0]+_[he+1024>>0]+_[ye+1280>>0]>>16)-128,k[Se]=(_[pe+1280>>0]+_[he+1536>>0]+_[ye+1792>>0]>>16)-128;U=J(w,o,U,l,f),M=J(C,a,M,c,u),Y=J(k,a,Y,c,u),re+=32}fe+=8}if(b>=0){var Ie=[];Ie[1]=b+1,Ie[0]=(1<<b+1)-1,G(Ie)}if(B(65497),typeof Lr>"u")return new Uint8Array(y);return Buffer.from(y);var Ge,Ze};function xe(g){if(g<=0&&(g=1),g>100&&(g=100),E!=g){var v=0;g<50?v=Math.floor(5e3/g):v=Math.floor(200-g*2),z(v),E=g}}function ke(){var g=new Date().getTime();e||(e=50),ce(),Z(),R(),q(),xe(e);var v=new Date().getTime()-g}ke()}typeof Lr<"u"?Lr.exports=Hs:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].encode=Hs);function Hs(e,t){typeof t>"u"&&(t=50);var r=new dl(t),n=r.encode(e,t);return{data:n,width:e.width,height:e.height}}});var Ks=Me((Yu,Ln)=>{var Mn=(function(){"use strict";var t=new Int32Array([0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63]),r=4017,n=799,i=3406,s=2276,o=1567,a=3784,l=5793,c=2896;function f(){}function u(b,w){for(var C=0,k=[],A,_,E=16;E>0&&!b[E-1];)E--;k.push({children:[],index:0});var P=k[0],L;for(A=0;A<E;A++){for(_=0;_<b[A];_++){for(P=k.pop(),P.children[P.index]=w[C];P.index>0;){if(k.length===0)throw new Error("Could not recreate Huffman Table");P=k.pop()}for(P.index++,k.push(P);k.length<=A;)k.push(L={children:[],index:0}),P.children[P.index]=L.children,P=L;C++}A+1<E&&(k.push(L={children:[],index:0}),P.children[P.index]=L.children,P=L)}return k[0].children}function d(b,w,C,k,A,_,E,P,L,D){var V=C.precision,N=C.samplesPerLine,O=C.scanLines,I=C.mcusPerLine,j=C.progressive,H=C.maxH,z=C.maxV,K=w,Z=0,R=0;function q(){if(R>0)return R--,Z>>R&1;if(Z=b[w++],Z==255){var T=b[w++];if(T)throw new Error("unexpected marker: "+(Z<<8|T).toString(16))}return R=7,Z>>>7}function G(T){for(var re=T,fe;(fe=q())!==null;){if(re=re[fe],typeof re=="number")return re;if(typeof re!="object")throw new Error("invalid huffman sequence")}return null}function S(T){for(var re=0;T>0;){var fe=q();if(fe===null)return;re=re<<1|fe,T--}return re}function B(T){var re=S(T);return re>=1<<T-1?re:re+(-1<<T)+1}function ie(T,re){var fe=G(T.huffmanTableDC),pe=fe===0?0:B(fe);re[0]=T.pred+=pe;for(var he=1;he<64;){var ye=G(T.huffmanTableAC),Ee=ye&15,de=ye>>4;if(Ee===0){if(de<15)break;he+=16;continue}he+=de;var ue=t[he];re[ue]=B(Ee),he++}}function ae(T,re){var fe=G(T.huffmanTableDC),pe=fe===0?0:B(fe)<<L;re[0]=T.pred+=pe}function se(T,re){re[0]|=q()<<L}var $=0;function Q(T,re){if($>0){$--;return}for(var fe=_,pe=E;fe<=pe;){var he=G(T.huffmanTableAC),ye=he&15,Ee=he>>4;if(ye===0){if(Ee<15){$=S(Ee)+(1<<Ee)-1;break}fe+=16;continue}fe+=Ee;var de=t[fe];re[de]=B(ye)*(1<<L),fe++}}var X=0,F;function oe(T,re){for(var fe=_,pe=E,he=0;fe<=pe;){var ye=t[fe],Ee=re[ye]<0?-1:1;switch(X){case 0:var de=G(T.huffmanTableAC),ue=de&15,he=de>>4;if(ue===0)he<15?($=S(he)+(1<<he),X=4):(he=16,X=1);else{if(ue!==1)throw new Error("invalid ACn encoding");F=B(ue),X=he?2:3}continue;case 1:case 2:re[ye]?re[ye]+=(q()<<L)*Ee:(he--,he===0&&(X=X==2?3:0));break;case 3:re[ye]?re[ye]+=(q()<<L)*Ee:(re[ye]=F<<L,X=0);break;case 4:re[ye]&&(re[ye]+=(q()<<L)*Ee);break}fe++}X===4&&($--,$===0&&(X=0))}function J(T,re,fe,pe,he){var ye=fe/I|0,Ee=fe%I,de=ye*T.v+pe,ue=Ee*T.h+he;T.blocks[de]===void 0&&D.tolerantDecoding||re(T,T.blocks[de][ue])}function ce(T,re,fe){var pe=fe/T.blocksPerLine|0,he=fe%T.blocksPerLine;T.blocks[pe]===void 0&&D.tolerantDecoding||re(T,T.blocks[pe][he])}var xe=k.length,ke,g,v,W,U,M;j?_===0?M=P===0?ae:se:M=P===0?Q:oe:M=ie;var Y=0,ee,te;xe==1?te=k[0].blocksPerLine*k[0].blocksPerColumn:te=I*C.mcusPerColumn,A||(A=te);for(var ne,ge;Y<te;){for(g=0;g<xe;g++)k[g].pred=0;if($=0,xe==1)for(ke=k[0],U=0;U<A;U++)ce(ke,M,Y),Y++;else for(U=0;U<A;U++){for(g=0;g<xe;g++)for(ke=k[g],ne=ke.h,ge=ke.v,v=0;v<ge;v++)for(W=0;W<ne;W++)J(ke,M,Y,v,W);if(Y++,Y===te)break}if(Y===te)do{if(b[w]===255&&b[w+1]!==0)break;w+=1}while(w<b.length-2);if(R=0,ee=b[w]<<8|b[w+1],ee<65280)throw new Error("marker was not found");if(ee>=65488&&ee<=65495)w+=2;else break}return w-K}function p(b,w){var C=[],k=w.blocksPerLine,A=w.blocksPerColumn,_=k<<3,E=new Int32Array(64),P=new Uint8Array(64);function L(K,Z,R){var q=w.quantizationTable,G,S,B,ie,ae,se,$,Q,X,F=R,oe;for(oe=0;oe<64;oe++)F[oe]=K[oe]*q[oe];for(oe=0;oe<8;++oe){var J=8*oe;if(F[1+J]==0&&F[2+J]==0&&F[3+J]==0&&F[4+J]==0&&F[5+J]==0&&F[6+J]==0&&F[7+J]==0){X=l*F[0+J]+512>>10,F[0+J]=X,F[1+J]=X,F[2+J]=X,F[3+J]=X,F[4+J]=X,F[5+J]=X,F[6+J]=X,F[7+J]=X;continue}G=l*F[0+J]+128>>8,S=l*F[4+J]+128>>8,B=F[2+J],ie=F[6+J],ae=c*(F[1+J]-F[7+J])+128>>8,Q=c*(F[1+J]+F[7+J])+128>>8,se=F[3+J]<<4,$=F[5+J]<<4,X=G-S+1>>1,G=G+S+1>>1,S=X,X=B*a+ie*o+128>>8,B=B*o-ie*a+128>>8,ie=X,X=ae-$+1>>1,ae=ae+$+1>>1,$=X,X=Q+se+1>>1,se=Q-se+1>>1,Q=X,X=G-ie+1>>1,G=G+ie+1>>1,ie=X,X=S-B+1>>1,S=S+B+1>>1,B=X,X=ae*s+Q*i+2048>>12,ae=ae*i-Q*s+2048>>12,Q=X,X=se*n+$*r+2048>>12,se=se*r-$*n+2048>>12,$=X,F[0+J]=G+Q,F[7+J]=G-Q,F[1+J]=S+$,F[6+J]=S-$,F[2+J]=B+se,F[5+J]=B-se,F[3+J]=ie+ae,F[4+J]=ie-ae}for(oe=0;oe<8;++oe){var ce=oe;if(F[8+ce]==0&&F[16+ce]==0&&F[24+ce]==0&&F[32+ce]==0&&F[40+ce]==0&&F[48+ce]==0&&F[56+ce]==0){X=l*R[oe+0]+8192>>14,F[0+ce]=X,F[8+ce]=X,F[16+ce]=X,F[24+ce]=X,F[32+ce]=X,F[40+ce]=X,F[48+ce]=X,F[56+ce]=X;continue}G=l*F[0+ce]+2048>>12,S=l*F[32+ce]+2048>>12,B=F[16+ce],ie=F[48+ce],ae=c*(F[8+ce]-F[56+ce])+2048>>12,Q=c*(F[8+ce]+F[56+ce])+2048>>12,se=F[24+ce],$=F[40+ce],X=G-S+1>>1,G=G+S+1>>1,S=X,X=B*a+ie*o+2048>>12,B=B*o-ie*a+2048>>12,ie=X,X=ae-$+1>>1,ae=ae+$+1>>1,$=X,X=Q+se+1>>1,se=Q-se+1>>1,Q=X,X=G-ie+1>>1,G=G+ie+1>>1,ie=X,X=S-B+1>>1,S=S+B+1>>1,B=X,X=ae*s+Q*i+2048>>12,ae=ae*i-Q*s+2048>>12,Q=X,X=se*n+$*r+2048>>12,se=se*r-$*n+2048>>12,$=X,F[0+ce]=G+Q,F[56+ce]=G-Q,F[8+ce]=S+$,F[48+ce]=S-$,F[16+ce]=B+se,F[40+ce]=B-se,F[24+ce]=ie+ae,F[32+ce]=ie-ae}for(oe=0;oe<64;++oe){var xe=128+(F[oe]+8>>4);Z[oe]=xe<0?0:xe>255?255:xe}}x(_*A*8);for(var D,V,N=0;N<A;N++){var O=N<<3;for(D=0;D<8;D++)C.push(new Uint8Array(_));for(var I=0;I<k;I++){L(w.blocks[N][I],P,E);var j=0,H=I<<3;for(V=0;V<8;V++){var z=C[O+V];for(D=0;D<8;D++)z[H+D]=P[j++]}}}return C}function h(b){return b<0?0:b>255?255:b}f.prototype={load:function(w){var C=new XMLHttpRequest;C.open("GET",w,!0),C.responseType="arraybuffer",C.onload=(function(){var k=new Uint8Array(C.response||C.mozResponseArrayBuffer);this.parse(k),this.onload&&this.onload()}).bind(this),C.send(null)},parse:function(w){var C=this.opts.maxResolutionInMP*1e3*1e3,k=0,A=w.length;function _(){var de=w[k]<<8|w[k+1];return k+=2,de}function E(){var de=_(),ue=w.subarray(k,k+de-2);return k+=ue.length,ue}function P(de){var ue=1,_e=1,Se,Ie;for(Ie in de.components)de.components.hasOwnProperty(Ie)&&(Se=de.components[Ie],ue<Se.h&&(ue=Se.h),_e<Se.v&&(_e=Se.v));var Ge=Math.ceil(de.samplesPerLine/8/ue),Ze=Math.ceil(de.scanLines/8/_e);for(Ie in de.components)if(de.components.hasOwnProperty(Ie)){Se=de.components[Ie];var it=Math.ceil(Math.ceil(de.samplesPerLine/8)*Se.h/ue),Ot=Math.ceil(Math.ceil(de.scanLines/8)*Se.v/_e),Vt=Ge*Se.h,Xt=Ze*Se.v,Sr=Xt*Vt,Jt=[];x(Sr*256);for(var Zt=0;Zt<Xt;Zt++){for(var Qt=[],er=0;er<Vt;er++)Qt.push(new Int32Array(64));Jt.push(Qt)}Se.blocksPerLine=it,Se.blocksPerColumn=Ot,Se.blocks=Jt}de.maxH=ue,de.maxV=_e,de.mcusPerLine=Ge,de.mcusPerColumn=Ze}var L=null,D=null,V=null,N,O,I=[],j=[],H=[],z=[],K=_(),Z=-1;if(this.comments=[],K!=65496)throw new Error("SOI not found");for(K=_();K!=65497;){var R,q,G;switch(K){case 65280:break;case 65504:case 65505:case 65506:case 65507:case 65508:case 65509:case 65510:case 65511:case 65512:case 65513:case 65514:case 65515:case 65516:case 65517:case 65518:case 65519:case 65534:var S=E();if(K===65534){var B=String.fromCharCode.apply(null,S);this.comments.push(B)}K===65504&&S[0]===74&&S[1]===70&&S[2]===73&&S[3]===70&&S[4]===0&&(L={version:{major:S[5],minor:S[6]},densityUnits:S[7],xDensity:S[8]<<8|S[9],yDensity:S[10]<<8|S[11],thumbWidth:S[12],thumbHeight:S[13],thumbData:S.subarray(14,14+3*S[12]*S[13])}),K===65505&&S[0]===69&&S[1]===120&&S[2]===105&&S[3]===102&&S[4]===0&&(this.exifBuffer=S.subarray(5,S.length)),K===65518&&S[0]===65&&S[1]===100&&S[2]===111&&S[3]===98&&S[4]===101&&S[5]===0&&(D={version:S[6],flags0:S[7]<<8|S[8],flags1:S[9]<<8|S[10],transformCode:S[11]});break;case 65499:for(var ie=_(),ae=ie+k-2;k<ae;){var se=w[k++];x(256);var $=new Int32Array(64);if(se>>4===0)for(q=0;q<64;q++){var Q=t[q];$[Q]=w[k++]}else if(se>>4===1)for(q=0;q<64;q++){var Q=t[q];$[Q]=_()}else throw new Error("DQT: invalid table spec");I[se&15]=$}break;case 65472:case 65473:case 65474:_(),N={},N.extended=K===65473,N.progressive=K===65474,N.precision=w[k++],N.scanLines=_(),N.samplesPerLine=_(),N.components={},N.componentsOrder=[];var X=N.scanLines*N.samplesPerLine;if(X>C){var F=Math.ceil((X-C)/1e6);throw new Error(`maxResolutionInMP limit exceeded by ${F}MP`)}var oe=w[k++],J,ce=0,xe=0;for(R=0;R<oe;R++){J=w[k];var ke=w[k+1]>>4,g=w[k+1]&15,v=w[k+2];if(ke<=0||g<=0)throw new Error("Invalid sampling factor, expected values above 0");N.componentsOrder.push(J),N.components[J]={h:ke,v:g,quantizationIdx:v},k+=3}P(N),j.push(N);break;case 65476:var W=_();for(R=2;R<W;){var U=w[k++],M=new Uint8Array(16),Y=0;for(q=0;q<16;q++,k++)Y+=M[q]=w[k];x(16+Y);var ee=new Uint8Array(Y);for(q=0;q<Y;q++,k++)ee[q]=w[k];R+=17+Y,(U>>4===0?z:H)[U&15]=u(M,ee)}break;case 65501:_(),O=_();break;case 65500:_(),_();break;case 65498:var te=_(),ne=w[k++],ge=[],T;for(R=0;R<ne;R++){T=N.components[w[k++]];var re=w[k++];T.huffmanTableDC=z[re>>4],T.huffmanTableAC=H[re&15],ge.push(T)}var fe=w[k++],pe=w[k++],he=w[k++],ye=d(w,k,N,ge,O,fe,pe,he>>4,he&15,this.opts);k+=ye;break;case 65535:w[k]!==255&&k--;break;default:if(w[k-3]==255&&w[k-2]>=192&&w[k-2]<=254){k-=3;break}else if(K===224||K==225){if(Z!==-1)throw new Error(`first unknown JPEG marker at offset ${Z.toString(16)}, second unknown JPEG marker ${K.toString(16)} at offset ${(k-1).toString(16)}`);Z=k-1;let de=_();if(w[k+de-2]===255){k+=de-2;break}}throw new Error("unknown JPEG marker "+K.toString(16))}K=_()}if(j.length!=1)throw new Error("only single frame JPEGs supported");for(var R=0;R<j.length;R++){var Ee=j[R].components;for(var q in Ee)Ee[q].quantizationTable=I[Ee[q].quantizationIdx],delete Ee[q].quantizationIdx}this.width=N.samplesPerLine,this.height=N.scanLines,this.jfif=L,this.adobe=D,this.components=[];for(var R=0;R<N.componentsOrder.length;R++){var T=N.components[N.componentsOrder[R]];this.components.push({lines:p(N,T),scaleX:T.h/N.maxH,scaleY:T.v/N.maxV})}},getData:function(w,C){var k=this.width/w,A=this.height/C,_,E,P,L,D,V,N,O,I,j,H=0,z,K,Z,R,q,G,S,B,ie,ae,se,$=w*C*this.components.length;x($);var Q=new Uint8Array($);switch(this.components.length){case 1:for(_=this.components[0],j=0;j<C;j++)for(D=_.lines[0|j*_.scaleY*A],I=0;I<w;I++)z=D[0|I*_.scaleX*k],Q[H++]=z;break;case 2:for(_=this.components[0],E=this.components[1],j=0;j<C;j++)for(D=_.lines[0|j*_.scaleY*A],V=E.lines[0|j*E.scaleY*A],I=0;I<w;I++)z=D[0|I*_.scaleX*k],Q[H++]=z,z=V[0|I*E.scaleX*k],Q[H++]=z;break;case 3:for(se=!0,this.adobe&&this.adobe.transformCode?se=!0:typeof this.opts.colorTransform<"u"&&(se=!!this.opts.colorTransform),_=this.components[0],E=this.components[1],P=this.components[2],j=0;j<C;j++)for(D=_.lines[0|j*_.scaleY*A],V=E.lines[0|j*E.scaleY*A],N=P.lines[0|j*P.scaleY*A],I=0;I<w;I++)se?(z=D[0|I*_.scaleX*k],K=V[0|I*E.scaleX*k],Z=N[0|I*P.scaleX*k],B=h(z+1.402*(Z-128)),ie=h(z-.3441363*(K-128)-.71413636*(Z-128)),ae=h(z+1.772*(K-128))):(B=D[0|I*_.scaleX*k],ie=V[0|I*E.scaleX*k],ae=N[0|I*P.scaleX*k]),Q[H++]=B,Q[H++]=ie,Q[H++]=ae;break;case 4:if(!this.adobe)throw new Error("Unsupported color mode (4 components)");for(se=!1,this.adobe&&this.adobe.transformCode?se=!0:typeof this.opts.colorTransform<"u"&&(se=!!this.opts.colorTransform),_=this.components[0],E=this.components[1],P=this.components[2],L=this.components[3],j=0;j<C;j++)for(D=_.lines[0|j*_.scaleY*A],V=E.lines[0|j*E.scaleY*A],N=P.lines[0|j*P.scaleY*A],O=L.lines[0|j*L.scaleY*A],I=0;I<w;I++)se?(z=D[0|I*_.scaleX*k],K=V[0|I*E.scaleX*k],Z=N[0|I*P.scaleX*k],R=O[0|I*L.scaleX*k],q=255-h(z+1.402*(Z-128)),G=255-h(z-.3441363*(K-128)-.71413636*(Z-128)),S=255-h(z+1.772*(K-128))):(q=D[0|I*_.scaleX*k],G=V[0|I*E.scaleX*k],S=N[0|I*P.scaleX*k],R=O[0|I*L.scaleX*k]),Q[H++]=255-q,Q[H++]=255-G,Q[H++]=255-S,Q[H++]=255-R;break;default:throw new Error("Unsupported color mode")}return Q},copyToImageData:function(w,C){var k=w.width,A=w.height,_=w.data,E=this.getData(k,A),P=0,L=0,D,V,N,O,I,j,H,z,K;switch(this.components.length){case 1:for(V=0;V<A;V++)for(D=0;D<k;D++)N=E[P++],_[L++]=N,_[L++]=N,_[L++]=N,C&&(_[L++]=255);break;case 3:for(V=0;V<A;V++)for(D=0;D<k;D++)H=E[P++],z=E[P++],K=E[P++],_[L++]=H,_[L++]=z,_[L++]=K,C&&(_[L++]=255);break;case 4:for(V=0;V<A;V++)for(D=0;D<k;D++)I=E[P++],j=E[P++],N=E[P++],O=E[P++],H=255-h(I*(1-O/255)+O),z=255-h(j*(1-O/255)+O),K=255-h(N*(1-O/255)+O),_[L++]=H,_[L++]=z,_[L++]=K,C&&(_[L++]=255);break;default:throw new Error("Unsupported color mode")}}};var m=0,y=0;function x(b=0){var w=m+b;if(w>y){var C=Math.ceil((w-y)/1024/1024);throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${C}MB`)}m=w}return f.resetMaxMemoryUsage=function(b){m=0,y=b},f.getBytesAllocated=function(){return m},f.requestMemoryAllocation=x,f})();typeof Ln<"u"?Ln.exports=Ys:typeof window<"u"&&(window["jpeg-js"]=window["jpeg-js"]||{},window["jpeg-js"].decode=Ys);function Ys(e,t={}){var r={colorTransform:void 0,useTArray:!1,formatAsRGBA:!0,tolerantDecoding:!0,maxResolutionInMP:100,maxMemoryUsageInMB:512},n={...r,...t},i=new Uint8Array(e),s=new Mn;s.opts=n,Mn.resetMaxMemoryUsage(n.maxMemoryUsageInMB*1024*1024),s.parse(i);var o=n.formatAsRGBA?4:3,a=s.width*s.height*o;try{Mn.requestMemoryAllocation(a);var l={width:s.width,height:s.height,exifBuffer:s.exifBuffer,data:n.useTArray?new Uint8Array(a):Buffer.alloc(a)};s.comments.length>0&&(l.comments=s.comments)}catch(c){throw c instanceof RangeError?new Error("Could not allocate enough memory for the image. Required: "+a):c instanceof ReferenceError&&c.message==="Buffer is not defined"?new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true"):c}return s.copyToImageData(l,n.formatAsRGBA),l}});var Xs=Me((Ku,Vs)=>{var hl=qs(),pl=Ks();Vs.exports={encode:hl,decode:pl}});var Zs=Me(Pn=>{"use strict";function gl(e,t,r,s){var i=0,s=s===void 0?{}:s,o=s.loop===void 0?null:s.loop,a=s.palette===void 0?null:s.palette;if(t<=0||r<=0||t>65535||r>65535)throw new Error("Width/Height invalid.");function l(y){var x=y.length;if(x<2||x>256||x&x-1)throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");return x}e[i++]=71,e[i++]=73,e[i++]=70,e[i++]=56,e[i++]=57,e[i++]=97;var c=0,f=0;if(a!==null){for(var u=l(a);u>>=1;)++c;if(u=1<<c,--c,s.background!==void 0){if(f=s.background,f>=u)throw new Error("Background index out of range.");if(f===0)throw new Error("Background index explicitly passed as 0.")}}if(e[i++]=t&255,e[i++]=t>>8&255,e[i++]=r&255,e[i++]=r>>8&255,e[i++]=(a!==null?128:0)|c,e[i++]=f,e[i++]=0,a!==null)for(var d=0,p=a.length;d<p;++d){var h=a[d];e[i++]=h>>16&255,e[i++]=h>>8&255,e[i++]=h&255}if(o!==null){if(o<0||o>65535)throw new Error("Loop count invalid.");e[i++]=33,e[i++]=255,e[i++]=11,e[i++]=78,e[i++]=69,e[i++]=84,e[i++]=83,e[i++]=67,e[i++]=65,e[i++]=80,e[i++]=69,e[i++]=50,e[i++]=46,e[i++]=48,e[i++]=3,e[i++]=1,e[i++]=o&255,e[i++]=o>>8&255,e[i++]=0}var m=!1;this.addFrame=function(y,x,b,w,C,k){if(m===!0&&(--i,m=!1),k=k===void 0?{}:k,y<0||x<0||y>65535||x>65535)throw new Error("x/y invalid.");if(b<=0||w<=0||b>65535||w>65535)throw new Error("Width/Height invalid.");if(C.length<b*w)throw new Error("Not enough pixels for the frame size.");var A=!0,_=k.palette;if(_==null&&(A=!1,_=a),_==null)throw new Error("Must supply either a local or global palette.");for(var E=l(_),P=0;E>>=1;)++P;E=1<<P;var L=k.delay===void 0?0:k.delay,D=k.disposal===void 0?0:k.disposal;if(D<0||D>3)throw new Error("Disposal out of range.");var V=!1,N=0;if(k.transparent!==void 0&&k.transparent!==null&&(V=!0,N=k.transparent,N<0||N>=E))throw new Error("Transparent color index.");if((D!==0||V||L!==0)&&(e[i++]=33,e[i++]=249,e[i++]=4,e[i++]=D<<2|(V===!0?1:0),e[i++]=L&255,e[i++]=L>>8&255,e[i++]=N,e[i++]=0),e[i++]=44,e[i++]=y&255,e[i++]=y>>8&255,e[i++]=x&255,e[i++]=x>>8&255,e[i++]=b&255,e[i++]=b>>8&255,e[i++]=w&255,e[i++]=w>>8&255,e[i++]=A===!0?128|P-1:0,A===!0)for(var O=0,I=_.length;O<I;++O){var j=_[O];e[i++]=j>>16&255,e[i++]=j>>8&255,e[i++]=j&255}return i=ml(e,i,P<2?2:P,C),i},this.end=function(){return m===!1&&(e[i++]=59,m=!0),i},this.getOutputBuffer=function(){return e},this.setOutputBuffer=function(y){e=y},this.getOutputBufferPosition=function(){return i},this.setOutputBufferPosition=function(y){i=y}}function ml(e,t,r,n){e[t++]=r;var i=t++,s=1<<r,o=s-1,a=s+1,l=a+1,c=r+1,f=0,u=0;function d(k){for(;f>=k;)e[t++]=u&255,u>>=8,f-=8,t===i+256&&(e[i]=255,i=t++)}function p(k){u|=k<<f,f+=c,d(8)}var h=n[0]&o,m={};p(s);for(var y=1,x=n.length;y<x;++y){var b=n[y]&o,w=h<<8|b,C=m[w];if(C===void 0){for(u|=h<<f,f+=c;f>=8;)e[t++]=u&255,u>>=8,f-=8,t===i+256&&(e[i]=255,i=t++);l===4096?(p(s),l=a+1,c=r+1,m={}):(l>=1<<c&&++c,m[w]=l++),h=b}else h=C}return p(h),p(a),d(1),i+1===t?e[i]=0:(e[i]=t-i-1,e[t++]=0),t}function yl(e){var t=0;if(e[t++]!==71||e[t++]!==73||e[t++]!==70||e[t++]!==56||(e[t++]+1&253)!==56||e[t++]!==97)throw new Error("Invalid GIF 87a/89a header.");var r=e[t++]|e[t++]<<8,n=e[t++]|e[t++]<<8,i=e[t++],s=i>>7,o=i&7,a=1<<o+1,l=e[t++];e[t++];var c=null,f=null;s&&(c=t,f=a,t+=a*3);var u=!0,d=[],p=0,h=null,m=0,y=null;for(this.width=r,this.height=n;u&&t<e.length;)switch(e[t++]){case 33:switch(e[t++]){case 255:if(e[t]!==11||e[t+1]==78&&e[t+2]==69&&e[t+3]==84&&e[t+4]==83&&e[t+5]==67&&e[t+6]==65&&e[t+7]==80&&e[t+8]==69&&e[t+9]==50&&e[t+10]==46&&e[t+11]==48&&e[t+12]==3&&e[t+13]==1&&e[t+16]==0)t+=14,y=e[t++]|e[t++]<<8,t++;else for(t+=12;;){var x=e[t++];if(!(x>=0))throw Error("Invalid block size");if(x===0)break;t+=x}break;case 249:if(e[t++]!==4||e[t+4]!==0)throw new Error("Invalid graphics extension block.");var b=e[t++];p=e[t++]|e[t++]<<8,h=e[t++],(b&1)===0&&(h=null),m=b>>2&7,t++;break;case 254:for(;;){var x=e[t++];if(!(x>=0))throw Error("Invalid block size");if(x===0)break;t+=x}break;default:throw new Error("Unknown graphic control label: 0x"+e[t-1].toString(16))}break;case 44:var w=e[t++]|e[t++]<<8,C=e[t++]|e[t++]<<8,k=e[t++]|e[t++]<<8,A=e[t++]|e[t++]<<8,_=e[t++],E=_>>7,P=_>>6&1,L=_&7,D=1<<L+1,V=c,N=f,O=!1;if(E){var O=!0;V=t,N=D,t+=D*3}var I=t;for(t++;;){var x=e[t++];if(!(x>=0))throw Error("Invalid block size");if(x===0)break;t+=x}d.push({x:w,y:C,width:k,height:A,has_local_palette:O,palette_offset:V,palette_size:N,data_offset:I,data_length:t-I,transparent_index:h,interlaced:!!P,delay:p,disposal:m});break;case 59:u=!1;break;default:throw new Error("Unknown gif block: 0x"+e[t-1].toString(16))}this.numFrames=function(){return d.length},this.loopCount=function(){return y},this.frameInfo=function(j){if(j<0||j>=d.length)throw new Error("Frame index out of range.");return d[j]},this.decodeAndBlitFrameBGRA=function(j,H){var z=this.frameInfo(j),K=z.width*z.height,Z=new Uint8Array(K);Js(e,z.data_offset,Z,K);var R=z.palette_offset,q=z.transparent_index;q===null&&(q=256);var G=z.width,S=r-G,B=G,ie=(z.y*r+z.x)*4,ae=((z.y+z.height)*r+z.x)*4,se=ie,$=S*4;z.interlaced===!0&&($+=r*4*7);for(var Q=8,X=0,F=Z.length;X<F;++X){var oe=Z[X];if(B===0&&(se+=$,B=G,se>=ae&&($=S*4+r*4*(Q-1),se=ie+(G+S)*(Q<<1),Q>>=1)),oe===q)se+=4;else{var J=e[R+oe*3],ce=e[R+oe*3+1],xe=e[R+oe*3+2];H[se++]=xe,H[se++]=ce,H[se++]=J,H[se++]=255}--B}},this.decodeAndBlitFrameRGBA=function(j,H){var z=this.frameInfo(j),K=z.width*z.height,Z=new Uint8Array(K);Js(e,z.data_offset,Z,K);var R=z.palette_offset,q=z.transparent_index;q===null&&(q=256);var G=z.width,S=r-G,B=G,ie=(z.y*r+z.x)*4,ae=((z.y+z.height)*r+z.x)*4,se=ie,$=S*4;z.interlaced===!0&&($+=r*4*7);for(var Q=8,X=0,F=Z.length;X<F;++X){var oe=Z[X];if(B===0&&(se+=$,B=G,se>=ae&&($=S*4+r*4*(Q-1),se=ie+(G+S)*(Q<<1),Q>>=1)),oe===q)se+=4;else{var J=e[R+oe*3],ce=e[R+oe*3+1],xe=e[R+oe*3+2];H[se++]=J,H[se++]=ce,H[se++]=xe,H[se++]=255}--B}}}function Js(e,t,r,n){for(var i=e[t++],s=1<<i,o=s+1,a=o+1,l=i+1,c=(1<<l)-1,f=0,u=0,d=0,p=e[t++],h=new Int32Array(4096),m=null;;){for(;f<16&&p!==0;)u|=e[t++]<<f,f+=8,p===1?p=e[t++]:--p;if(f<l)break;var y=u&c;if(u>>=l,f-=l,y===s){a=o+1,l=i+1,c=(1<<l)-1,m=null;continue}else if(y===o)break;for(var x=y<a?y:m,b=0,w=x;w>s;)w=h[w]>>8,++b;var C=w,k=d+b+(x!==y?1:0);if(k>n){console.log("Warning, gif stream longer than expected.");return}r[d++]=C,d+=b;var A=d;for(x!==y&&(r[d++]=C),w=x;b--;)w=h[w],r[--A]=w&255,w>>=8;m!==null&&a<4096&&(h[a++]=m<<8|C,a>=c+1&&l<12&&(++l,c=c<<1|1)),m=y}return d!==n&&console.log("Warning, gif stream shorter than expected."),r}try{Pn.GifWriter=gl,Pn.GifReader=yl}catch{}});import le from"node:fs";import fi from"node:os";import me from"node:path";import{fileURLToPath as $f}from"node:url";var Tr=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],Ar=new Map;for(let e of Tr){Ar.set(e.key.toLowerCase(),e.key),Ar.set(e.en.toLowerCase(),e.key);for(let t of e.aliases)Ar.set(t.toLowerCase(),e.key)}function Cr(e){let t=String(e||"").trim().toLowerCase();return!t||t==="auto"?"auto":t.startsWith("zh")?"zh":"en"}function Ye(e){let t=Cr(e);if(t!=="auto")return t;let r=Cr(process.env.AGY_STICKERS_LANG);if(r!=="auto")return r;let n=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(n){let i=n.toLowerCase();if(i.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(i)&&!i.startsWith("c.")&&i!=="c"&&i!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}var Ti=new Set(["__proto__","constructor","prototype"]);function Bt(e){let t=String(e||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();if(!t)return"\u65E5\u5E38\u53CD\u5E94";let r=t.toLowerCase();if(Ti.has(r))return"\u65E5\u5E38\u53CD\u5E94";let n=Ar.get(r)||t.slice(0,40);return Ti.has(n.toLowerCase())?"\u65E5\u5E38\u53CD\u5E94":n}function Ii(e="en"){return Tr.map(t=>e==="zh"?t.zh:t.en)}function nn(e){let t=String(e||"").toLowerCase();return t==="localhost"||t==="127.0.0.1"||t==="::1"||t==="[::1]"}var Oa=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([e,t,r])=>({envName:`${e}_API_KEY`,provider:t,defaultBaseUrl:r,baseUrlEnv:`${e}_BASE_URL`,modelEnv:`${e}_MODEL`}));function Mi(e){let t=String(e||"").trim();return Oa.find(r=>r.envName===t)||null}import sn from"node:fs";import Ba from"node:path";function ct(e){let t=Ba.resolve(String(e||""));try{return typeof sn.realpathSync.native=="function"?sn.realpathSync.native(t):sn.realpathSync(t)}catch{return t}}function Ir(e,t){let r=ct(e),n=ct(t);return process.platform==="win32"?r.toLowerCase()===n.toLowerCase():r===n}function Li(e,t="./dist/hook.mjs",r=process.platform){let n=String(e||"node").trim()||"node",i=String(t||"").trim();if(/[\r\n\0]/.test(n)||/[\r\n\0]/.test(i))throw new Error("Shell command must not contain control characters (CR, LF, or NUL)");if(r==="win32"){if(/^[A-Za-z0-9_.:\\/-]+$/.test(n))return i?`${n} ${i}`:n;if(n.includes('"'))throw new Error("Windows Node executable path must not contain double quotes");let o=`"${n.replace(/%/g,'"^%"')}"`,l=/[&<>()@^|%;,=]/.test(n)||!n.includes(" ")||i.includes('"')?`@${o}`:o;return i?`${l} ${i}`:l}let s=/^[A-Za-z0-9_./:@+-]+$/.test(n)?n:`'${n.replace(/'/g,"'\\''")}'`;return i?`${s} ${i}`:s}var on="1.4.0";import et from"node:crypto";import be from"node:fs";import Xa from"node:os";import we from"node:path";import{pathToFileURL as Ja}from"node:url";import Pi from"node:crypto";import Ce from"node:fs";import Oi from"node:path";function Bi(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function Di(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function Le(e,t,{maxRetries:r=10,retryBaseMs:n=35}={}){Ce.mkdirSync(Oi.dirname(e),{recursive:!0});let i=`${e}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;Ce.writeFileSync(i,t);let s=Math.max(1,Number(r)||1),o=Math.max(5,Number(n)||35),a=null;for(let l=0;l<s;l++)try{Ce.renameSync(i,e),a=null;break}catch(c){if(a=c,c&&(c.code==="EPERM"||c.code==="EBUSY"||c.code==="EACCES")){Bi(o*(l+1));continue}break}if(a){try{Ce.unlinkSync(i)}catch{}throw a}}function Ni(e){let t=String(e||""),r=t.indexOf(`
`);if(r<0)return{complete:!1,ownerPid:0};let n=t.slice(0,r).replace(/\r$/,""),i=Number.parseInt(n,10),s=/^\d+$/.test(n)&&Number.isInteger(i)&&i>0;return{complete:s&&t.split(`
`).length>=3,ownerPid:s?i:0}}function Fi(e,t){let r=Buffer.from(t,"utf8"),n=Ce.writeSync(e,r,0,r.length);if(n!==r.length){let i=new Error(`Short lock write (${n}/${r.length} bytes)`);throw i.code="ESHORTWRITE",i}}function Ri(e){let t;try{t=Ce.statSync(e)}catch{return{stale:!1}}let r=Date.now()-t.mtimeMs,n;try{n=Ce.readFileSync(e,"utf8")}catch{return{stale:!1}}let i=Ni(n),s=i.ownerPid>0,o=s&&Di(i.ownerPid),a=r>250||i.complete&&r<-1e3,l=s&&!o&&a,c=!s&&(r>15e3||r<-15e3);return{stale:l||c||!o&&r>12e4,ino:t.ino,mtimeMs:t.mtimeMs,raw:n}}function Da(e){try{let t=Ce.statSync(e),r=Date.now()-t.mtimeMs,n="",i=!1;try{n=Ce.readFileSync(e,"utf8"),i=!0}catch{}if(i){let o=Ni(n).ownerPid;if(!Di(o)&&r>5e3||r>3e4||r<-5e3){let a=Ce.statSync(e),l=Ce.readFileSync(e,"utf8");a.ino===t.ino&&l===n&&Ce.unlinkSync(e)}}else(r>3e4||r<-5e3)&&Ce.unlinkSync(e)}catch{}}function Na(e,t=null){let r=`${e}.gc`,n=null,i=`${process.pid}-${Date.now()}-${Pi.randomBytes(3).toString("hex")}`;try{n=Ce.openSync(r,"wx");try{Fi(n,`${process.pid}
${Date.now()}
${i}
`)}catch{try{Ce.closeSync(n)}catch{}n=null;try{Ce.unlinkSync(r)}catch{}return!1}try{let s=Ri(e);if(s.stale&&(!t||s.ino===t.ino&&s.raw===t.raw)){let o=Ce.statSync(e),a=Ce.readFileSync(e,"utf8");if(o.ino===s.ino&&a===s.raw)return Ce.unlinkSync(e),!0}}catch{}return!1}catch(s){return s?.code==="EEXIST"&&Da(r),!1}finally{if(n!==null){try{Ce.closeSync(n)}catch{}n=null;try{Ce.readFileSync(r,"utf8").includes(i)&&Ce.unlinkSync(r)}catch{}}}}function Be(e,t,{timeoutMs:r=8e3,retryMs:n=25}={}){Ce.mkdirSync(Oi.dirname(e),{recursive:!0});let i=`${process.pid}-${Date.now()}-${Pi.randomBytes(4).toString("hex")}`,s=Math.max(5,Number(n)||25),o=null,a=performance.now()+r;for(;o===null;){let l=null;try{l=Ce.openSync(e,"wx");try{Fi(l,`${process.pid}
${Date.now()}
${i}
`)}catch(c){try{Ce.closeSync(l)}catch{}try{Ce.unlinkSync(e)}catch{}throw c}o=l}catch(c){if(c?.code!=="EEXIST")throw c;try{let f=Ri(e);if(f.stale&&Na(e,f))continue}catch{}if(performance.now()>a){let f=new Error("Library lock timed out; please retry");throw f.code="ELOCKTIMEOUT",f}Bi(s)}}try{return t()}finally{try{Ce.closeSync(o)}catch{}try{Ce.readFileSync(e,"utf8").includes(i)&&Ce.unlinkSync(e)}catch{}}}import Fa from"node:fs";import ji from"node:path";var $i=1,Ra="usage-state.json",Ua=".usage.lock";var zi=24;var fu=7200*1e3,uu=10080*60*1e3,Gi=Object.freeze(["boost","normal","dampen","manual_only"]),ja=Object.freeze(["relaxed","balanced","strict"]),du=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),hu=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),pu=Object.freeze({relaxed:10,balanced:8,strict:4});function Qe(e){let t=String(e||"").trim().toLowerCase();return Gi.includes(t)?t:"normal"}function pt(e){return Gi.includes(String(e||"").trim().toLowerCase())}function Hi(e){let t=String(e||"").trim().toLowerCase();return ja.includes(t)?t:"balanced"}function st(){return{schemaVersion:$i,globalTau:0,totalExp:0,items:{},sessions:{}}}var $a=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function Ke(e,t=1/0){let r=Number(e);return!Number.isFinite(r)||r<=0?0:Math.min(t,r)}function za(e,t=0){let r=Ke(t);if(!e||typeof e!="object"||Array.isArray(e))return{fSent:0,fExp:0,fEcho:0,lastTau:r,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let n=Number(e.lastTau),i=Number(e.lastSentTau);return{fSent:Ke(e.fSent,4.5),fExp:Ke(e.fExp,3),fEcho:Ke(e.fEcho,2),lastTau:e.lastTau===void 0?r:Number.isFinite(n)&&n>=0?n:r,lastTs:Ke(e.lastTs),lastSentTau:Number.isFinite(i)&&i>=0?i:-1,lastSentTs:Ke(e.lastSentTs),expTotal:Ke(e.expTotal),userSent:Ke(e.userSent),aiSentTotal:Ke(e.aiSentTotal),muteUntilMs:Ke(e.muteUntilMs)}}function an(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=0}function Ga(e){return e===void 0||typeof e=="number"&&Number.isFinite(e)&&e>=-1}var Ha=new Set(["__proto__","constructor","prototype"]);function Ui(e){return typeof e=="string"&&e.length>0&&!Ha.has(e)}function Wa(e){if(!e||typeof e!="object"||Array.isArray(e))return st();let t=Ke(e.globalTau),r=Ke(e.totalExp),n={};if(e.items&&typeof e.items=="object"&&!Array.isArray(e.items))for(let[s,o]of Object.entries(e.items))Ui(s)&&o&&typeof o=="object"&&!Array.isArray(o)&&(n[s]=za(o,t));let i={};if(e.sessions&&typeof e.sessions=="object"&&!Array.isArray(e.sessions))for(let[s,o]of Object.entries(e.sessions))Ui(s)&&o&&typeof o=="object"&&!Array.isArray(o)&&(i[s]={...o});return{schemaVersion:$i,globalTau:t,totalExp:r,items:n,sessions:i}}function Wi(e){return ji.join(e,Ra)}function qa(e){return ji.join(e,Ua)}function Ya(e){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}function Ka(e){for(let t=0;t<3;t++)try{return{exists:!0,ioError:null,raw:Fa.readFileSync(e,"utf8")}}catch(r){if(r?.code==="ENOENT")return{exists:!1,ioError:null,raw:null};if(r&&(r.code==="EBUSY"||r.code==="EPERM"||r.code==="EACCES")&&t<2){Ya(20*(t+1));continue}return{exists:!0,ioError:r,raw:null}}return{exists:!0,ioError:new Error("Unable to read usage-state.json"),raw:null}}function cn(e){let t=Wi(e),r=Ka(t);if(!r.exists)return{exists:!1,corrupted:!1,ioError:!1,state:st()};if(r.ioError)return{exists:!0,corrupted:!1,ioError:!0,error:r.ioError,state:st()};try{let n=JSON.parse(r.raw);if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,ioError:!1,state:st()};if(n.items!==void 0&&(typeof n.items!="object"||n.items===null||Array.isArray(n.items))||n.sessions!==void 0&&(typeof n.sessions!="object"||n.sessions===null||Array.isArray(n.sessions))||!an(n.globalTau)||!an(n.totalExp))return{exists:!0,corrupted:!0,ioError:!1,state:st()};if(n.items)for(let i of Object.values(n.items)){if(!i||typeof i!="object"||Array.isArray(i))return{exists:!0,corrupted:!0,ioError:!1,state:st()};for(let s of $a)if(!an(i[s]))return{exists:!0,corrupted:!0,ioError:!1,state:st()};if(!Ga(i.lastSentTau))return{exists:!0,corrupted:!0,ioError:!1,state:st()}}return{exists:!0,corrupted:!1,ioError:!1,state:Wa(n)}}catch{return{exists:!0,corrupted:!0,ioError:!1,state:st()}}}function Va(e,t=zi){if(!e||typeof e!="object")return;let r=Object.keys(e);if(r.length<=t)return;r.sort((i,s)=>(Number(e[i]?.ts)||0)-(Number(e[s]?.ts)||0));let n=r.length-t;for(let i=0;i<n;i++)delete e[r[i]]}function Dt(e,t,{timeoutMs:r=400,resetOnCorrupt:n=!1}={}){let i=Wi(e),s=t===null,o=s?null:t instanceof Set?t:new Set(t||[]),a=qa(e);try{return Be(a,()=>{let l=cn(e);if(!l.exists)return{pruned:0,sessionPruned:0,resetCorrupted:!1};if(l.ioError)return{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedIoError:!0};if(l.corrupted)return n?(Le(i,JSON.stringify(st())),{pruned:0,sessionPruned:0,resetCorrupted:!0}):{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedCorrupted:!0};if(s)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let c=l.state,f=0;for(let p of Object.keys(c.items||{}))o.has(p)||(delete c.items[p],f++);let u=!1,d=0;for(let p of Object.values(c.sessions||{}))if(!(!p||typeof p!="object")){for(let h of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(p[h])){let m=p[h].filter(y=>o.has(y));m.length!==p[h].length&&(d+=p[h].length-m.length,p[h]=m,h==="activePalette"&&(p.catalogRev="__INVALIDATED__"),u=!0)}}return(f>0||u)&&(Va(c.sessions,zi),Le(i,JSON.stringify(c))),{pruned:f,sessionPruned:d,resetCorrupted:!1}},{timeoutMs:r,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var qi=1,yt=8*1024*1024,ft=64*1024*1024,bt=512,Za=80;var Qa=new Set(["newest","popular","pending","oldest","name"]),ec=new Set(["small","medium","large"]);function ln(e){let t=String(e||"").trim().toLowerCase();return Qa.has(t)?t:"newest"}function Yi(e){let t=String(e||"").trim().toLowerCase();return ec.has(t)?t:"medium"}var fn=Object.freeze({surface:"auto",density:"cozy",bubbleSize:"medium",clickMode:"attach",lang:"auto",sortBy:"newest",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function Ut(e,t){let r=String(e??"");return r.length<=t?r:Array.from(r).slice(0,t).join("")}function un(e){if(!e||typeof e!="object"||Array.isArray(e))return{};let t={},r=i=>Ut(String(i??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),32),n=0;for(let[i,s]of Object.entries(e)){if(n>=64)break;let o=Ut(String(i??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),48);if(!(!o||o==="__proto__"||o==="constructor"||o==="prototype")){if(Array.isArray(s))if(s.some(a=>Array.isArray(a))){let a=[];for(let l of s){if(a.length>=8)break;if(!Array.isArray(l))continue;let c=[];for(let f of l){if(c.length>=12)break;let u=r(f);u&&!c.includes(u)&&c.push(u)}c.length>0&&a.push(c)}a.length>0&&(t[o]=a,n++)}else{let a=[];for(let l of s){if(a.length>=24)break;let c=r(l);c&&!a.includes(c)&&a.push(c)}a.length>0&&(t[o]=a,n++)}else if(typeof s=="string"){let a=s.split(/[,，、\s]+/).map(r).filter(Boolean).slice(0,24);a.length>0&&(t[o]=Array.from(new Set(a)),n++)}}}return t}var tc={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},rc=Buffer.from([137,80,78,71,13,10,26,10]);function At(e){return String(e??"").trim().replace(/^:+|:+$/g,"")}function Ki(e){return e.endsWith(".tmp")||e.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(e)}function xt(e){let t=e||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||we.join(Xa.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return we.resolve(t)}function Ve(e){return!Buffer.isBuffer(e)||e.length<12?null:e.subarray(0,8).equals(rc)?"png":e[0]===255&&e[1]===216&&e[2]===255?"jpg":e[0]===71&&e[1]===73&&e[2]===70&&e[3]===56&&(e[4]===55||e[4]===57)&&e[5]===97?"gif":e.toString("ascii",0,4)==="RIFF"&&e.toString("ascii",8,12)==="WEBP"?"webp":null}function dn(e){return tc[e]||"application/octet-stream"}function Ft(e){let t=At(e).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!t)throw new Error("Sticker name cannot be empty");return t.length>32?Ut(t,32).trim():t}var nc=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function Rt(e,{stripFormatNoise:t=!1}={}){let r=Ut(String(e??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim(),500);if(!t||!r)return r;let n=r.split(/[\s,，、/+|]+/).filter(i=>i&&!nc.test(i));return n.length>0?n.join(" "):r}function ic(e,t){let r=new Set,n=[];for(let i of[e,t]){let s=Rt(i||"",{stripFormatNoise:!0});if(s)for(let o of s.split(/[\s,，、/+|]+/)){if(!o)continue;let a=o.toLowerCase();r.has(a)||(r.add(a),n.push(o))}}return Rt(n.join(" "),{stripFormatNoise:!0})}function Mr(e){let t=e&&e.code;return t==="EBUSY"||t==="EPERM"||t==="EACCES"}function hn(e){try{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e)}catch{let t=Date.now()+e;for(;Date.now()<t;);}}function He(e){let t=[15,40,80];for(let r=0;r<=t.length;r++)try{return{exists:!0,ioError:!1,stat:be.lstatSync(e),code:null}}catch(n){if(n&&n.code==="ENOENT")return{exists:!1,ioError:!1,stat:null,code:"ENOENT"};if(Mr(n)&&r<t.length){hn(t[r]);continue}return{exists:!0,ioError:!0,stat:null,code:n?.code||"EIO"}}return{exists:!0,ioError:!0,stat:null,code:"EIO"}}function lt(e,t){let r=[15,40,80];for(let n=0;n<=r.length;n++)try{return t?be.readFileSync(e,t):be.readFileSync(e)}catch(i){if(Mr(i)&&n<r.length){hn(r[n]);continue}throw i}}function gt(e){let t=[15,40,80];for(let r=0;r<=t.length;r++)try{return be.unlinkSync(e),{ok:!0,code:null}}catch(n){if(n&&n.code==="ENOENT")return{ok:!0,code:"ENOENT"};if(Mr(n)&&r<t.length){hn(t[r]);continue}return{ok:!1,code:n?.code||"EIO"}}return{ok:!1,code:"EIO"}}function sc(e,t){return Buffer.isBuffer(e)?t==="gif"&&e.length>=10?{width:e.readUInt16LE(6),height:e.readUInt16LE(8)}:t==="png"&&e.length>=24&&e.toString("ascii",12,16)==="IHDR"?{width:e.readUInt32BE(16),height:e.readUInt32BE(20)}:{width:0,height:0}:{width:0,height:0}}var oc=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function mt(e,{stripPlaceholders:t=!1}={}){let r=Ut(String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),Za);return t&&oc.test(r)?"":r}function pn(e){let t=String(e||"").trim().toLowerCase();return t==="high"||t==="edgy"||t==="safe"?t:"safe"}function ac(e){let t=pn(e);return t==="high"?"manual_only":t==="edgy"?"dampen":"normal"}function Ct(e){return et.createHash("sha256").update(e).digest("hex")}function Nt(e,t=Date.now()){let r=e?Date.parse(e):0,n=Number.isFinite(r)&&r>0?Math.max(t,r+1):t;return new Date(n).toISOString()}function rr(e,t){let r=Ft(t);if(!e(r.toLowerCase()))return r;for(let n=2;n<1e4;n++){let i=`_${n}`,s=Ut(r,Math.max(1,32-i.length)).trim()+i;if(!e(s.toLowerCase()))return s}return`stk_${et.randomBytes(4).toString("hex")}`}var Tt=class{constructor(t,{createDirs:r=!0}={}){this.dataDir=xt(t),this.indexPath=we.join(this.dataDir,"library.json"),this.fingerprintsPath=we.join(this.dataDir,"fingerprints.json"),this.mediaDir=we.join(this.dataDir,"media"),this.batchesDir=we.join(this.dataDir,"batches"),this.exportsDir=we.join(this.dataDir,"exports"),this.lockPath=we.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,r&&this._ensureDirs()}_ensureDirs(){be.mkdirSync(this.mediaDir,{recursive:!0}),be.mkdirSync(this.batchesDir,{recursive:!0}),be.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:qi,updatedAt:new Date().toISOString(),prefs:{...fn,customAliases:{}},stickers:[]}}getPrefs({fresh:t=!1}={}){let r=this.readIndex({fresh:t}).prefs||{};return{...fn,...r,bubbleSize:Yi(r.bubbleSize),sortBy:ln(r.sortBy),customAliases:un(r.customAliases)}}savePrefs(t={}){return Be(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=un(r.prefs?.customAliases),i={...fn,...r.prefs||{},...t};return t.lang!==void 0&&(i.lang=Cr(t.lang)),i.bubbleSize=Yi(t.bubbleSize!==void 0?t.bubbleSize:i.bubbleSize),t.sortBy!==void 0?i.sortBy=ln(t.sortBy):i.sortBy=ln(i.sortBy),t.autoTagGuided!==void 0&&(i.autoTagGuided=!!t.autoTagGuided),t.aiCooldownLevel!==void 0&&(i.aiCooldownLevel=Hi(t.aiCooldownLevel)),i.customAliases=t.customAliases!==void 0?un(t.customAliases):n,r.prefs=i,this._writeIndex(r),r.prefs})}_rebuildCache(t,r=-1,n=-1,i=-1,s=-1){let o=new Map,a=new Map,l=new Map,c=Object.create(null),f=0,u=0,d=0,p=0,h=0;for(let m of t.stickers){o.set(m.id,m),a.set(m.name,m),m.hash&&!l.has(m.hash)&&l.set(m.hash,m);let y=!m.category||m.category==="__proto__"||m.category==="constructor"||m.category==="prototype"?"\u65E5\u5E38\u53CD\u5E94":m.category;c[y]=(c[y]||0)+1,m.animated&&f++,m.annotated&&u++,m.pendingTag&&!m.annotated&&d++,m.pinned&&p++,m.isStarter&&h++}return this._cache={checkedAt:Date.now(),mtimeMs:r,size:n,ino:i,ctimeMs:s,doc:t,byId:o,byName:a,byHash:l,stats:{total:t.stickers.length,animated:f,annotated:u,pendingTag:d,pinned:p,starterCount:h,categories:c}},this._cache}_loadCache(t=!1){let r=Date.now();if(!t&&this._cache&&r-this._cache.checkedAt<100)return this._cache;let n;try{n=be.statSync(this.indexPath)}catch(o){if(o&&o.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1,-1,-1);let a=new Error(`Unable to stat library.json (${o?.code||o?.message}); refusing to overwrite existing data`);throw o?.code&&(a.code=o.code),a}if(!t&&this._cache&&this._cache.mtimeMs===n.mtimeMs&&this._cache.size===n.size&&this._cache.ino===n.ino&&this._cache.ctimeMs===n.ctimeMs)return this._cache.checkedAt=r,this._cache;let i;try{i=lt(this.indexPath,"utf8")}catch(o){let a=new Error(`Corrupted or unreadable library.json (${o?.code||o?.message||o}); refusing to overwrite existing data`);throw o?.code&&(a.code=o.code),a}let s;try{s=JSON.parse(i)}catch(o){throw new Error(`Corrupted or unreadable library.json (${o?.message||o}); refusing to overwrite existing data`)}if(!s||!Array.isArray(s.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(s,n.mtimeMs,n.size,n.ino,n.ctimeMs)}readIndex({fresh:t=!1}={}){return this._loadCache(t).doc}_writeIndex(t){t.schemaVersion=qi,t.updatedAt=Nt(t.updatedAt);let r=JSON.stringify(t,null,2);try{Le(this.indexPath,r)}catch(a){throw this._cache=null,a}let n=Date.now(),i=Buffer.byteLength(r,"utf8"),s=-1,o=-1;try{let a=be.statSync(this.indexPath);n=a.mtimeMs,i=a.size,s=a.ino,o=a.ctimeMs}catch{}this._rebuildCache(t,n,i,s,o)}readFingerprints(){if(!be.existsSync(this.fingerprintsPath))return{};try{let t=JSON.parse(be.readFileSync(this.fingerprintsPath,"utf8"));return t&&typeof t=="object"?t:{}}catch{return{}}}writeFingerprints(t){let r={};for(let[n,i]of Object.entries(t||{})){if(!i||typeof i!="object")continue;let s={};for(let[o,a]of Object.entries(i))o.startsWith("_")||(s[o]=a);r[n]=s}Le(this.fingerprintsPath,JSON.stringify(r))}_safeMediaFilename(t){let r=String(t?.hash||""),n=String(t?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(r)||!["png","jpg","gif","webp"].includes(n))throw new Error(`Invalid sticker media reference: "${t?.id||t?.name||"unknown"}"`);return`${r}.${n}`}mediaPathFor(t){let r=we.resolve(this.mediaDir,this._safeMediaFilename(t)),n=we.relative(this.mediaDir,r);if(!n||n.startsWith("..")||we.isAbsolute(n))throw new Error("Sticker media path escapes media directory");return r}mediaUriFor(t){return Ja(this.mediaPathFor(t)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(t){return`![](${this.mediaUriFor(t)})`}listAll({fresh:t=!1}={}){return this._loadCache(t).doc.stickers}getById(t,{fresh:r=!1}={}){let n=this._loadCache(r).byId.get(t)||null;return n||r?n:this._loadCache(!0).byId.get(t)||null}getByName(t,{fresh:r=!1}={}){let n=At(t),i=this._loadCache(r).byName.get(n)||null;return i||r?i:this._loadCache(!0).byName.get(n)||null}getByHash(t){return this._loadCache().byHash.get(t)||null}hasLiveMedia(t){try{let r=this.mediaPathFor(t),n=be.statSync(r);return n.isFile()&&n.size>0}catch{return!1}}readMediaBytes(t){let r=this.mediaPathFor(t);if(!be.existsSync(r))throw new Error(`Local media file not found: ${t.name}`);return be.readFileSync(r)}_evictMediaLru(t){let r=this._mediaLru.get(t);r!==void 0&&(this._mediaLru.delete(t),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-r.length))}_cleanupOrphanMedia(t,r,n=null,i=null){if(r.length===0)return!1;let s=new Set(t.map(c=>`${c.hash}.${c.ext}`)),o=new Set(t.map(c=>c.hash)),a=n||this.readFingerprints(),l=!1;for(let c of r){let f="";try{f=this._safeMediaFilename(c)}catch{continue}s.has(f)||(this._evictMediaLru(f),!gt(this.mediaPathFor(c)).ok&&Array.isArray(i)&&i.push(f)),c.hash&&!o.has(c.hash)&&a[c.hash]&&(delete a[c.hash],l=!0)}if(!n&&l)try{this.writeFingerprints(a)}catch{}return l}readMediaDataUrl(t){let r=`${t.hash}.${t.ext}`,n=this._mediaLru.get(r);if(n)return this._mediaLru.delete(r),this._mediaLru.set(r,n),n;let i=this.readMediaBytes(t),s=`data:${dn(t.ext)};base64,${i.toString("base64")}`,o=s.length,a=32*1024*1024;if(o<4*1024*1024){for(;(this._mediaLruBytes+o>a||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(r,s),this._mediaLruBytes+=o}return s}toPublicDetail(t){let r=this.mediaUriFor(t);return{id:t.id,name:t.name,category:t.category,keywords:t.keywords,lore:t.lore||"",ext:t.ext,animated:!!t.animated,width:t.width||0,height:t.height||0,annotated:!!t.annotated,pendingTag:!!t.pendingTag,pinned:!!t.pinned,isStarter:!!t.isStarter,aiPolicy:Qe(t.aiPolicy),useCount:Number(t.useCount||0),createdAt:t.createdAt||"",updatedAt:t.updatedAt||"",token:`:${t.name}:`,original:r,reply:`![](${r})`}}_allocateUniqueName(t,r,n=null){let i=new Set(t.filter(s=>s.id!==n).map(s=>s.name.toLowerCase()));return rr(s=>i.has(s),r)}addSticker(t){let r=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...t}]);if(r.errors.length>0)throw new Error(r.errors[0]);return r.added.length>0?{added:!0,duplicate:!1,repaired:!1,sticker:r.added[0]}:{added:!1,duplicate:!0,repaired:r.repaired>0,sticker:r.duplicates[0]}}addStickersBatch(t){return!Array.isArray(t)||t.length===0?{added:[],duplicates:[],repaired:0,errors:[]}:Be(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=new Map,i=new Set,s=new Map;for(let b of r.stickers)n.set(b.name.toLowerCase(),b),i.add(b.id),b.hash&&(!s.has(b.hash)||!this.hasLiveMedia(s.get(b.hash))&&this.hasLiveMedia(b))&&s.set(b.hash,b);let o=this.readFingerprints(),a=!1,l=!1,c=0,f=[],u=[],d=[],p=Date.now(),h=0,m=(b,{buffer:w,ext:C,hash:k,meta:A})=>{if(this.hasLiveMedia(b)){u.push(b);return}let _=b.ext,E=`${b.hash}.${_}`,P=`${k}.${C}`,L=we.join(this.mediaDir,P);if(Le(L,w),this._evictMediaLru(E),P!==E&&(this._evictMediaLru(P),_&&_!==C)){let D=we.join(this.mediaDir,E);try{let V=be.statSync(D);V.isFile()&&V.size===0&&!r.stickers.some(N=>N!==b&&N.hash===b.hash&&N.ext===_)&&be.unlinkSync(D)}catch{}}b.hash=k,b.ext!==C&&(b.ext=C),b.bytes=w.length,b.width=A.width?Number(A.width):Number(b.width||0),b.height=A.height?Number(A.height):Number(b.height||0),b.animated=!!(A.animated??C==="gif"),A.dhash?b.dhash=A.dhash:b.dhash===void 0&&(b.dhash=null),b.updatedAt=Nt(b.updatedAt,p+h),h++;for(let D of r.stickers)D!==b&&D.hash===k&&!this.hasLiveMedia(D)&&(D.ext=C,D.bytes=w.length,A.width&&(D.width=Number(A.width)),A.height&&(D.height=Number(A.height)),D.animated=b.animated,A.dhash&&(D.dhash=A.dhash),D.updatedAt=b.updatedAt);A.fingerprint&&(o[k]=A.fingerprint,l=!0),a=!0,c++,u.push(b)};for(let b of t)try{let{name:w,category:C="\u65E5\u5E38\u53CD\u5E94",keywords:k="",lore:A="",aiPolicy:_,buffer:E,meta:P={},annotated:L=!1,pendingTag:D=!1,isStarter:V=!1,dedupeByHash:N=!0,autoRename:O=!0}=b;if(!Buffer.isBuffer(E)||E.length===0)throw new Error("Image buffer is empty");if(E.length>yt)throw new Error(`Sticker exceeds maximum size of ${Math.round(yt/1024/1024)} MiB`);let I=P.ext||Ve(E);if(!I)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let j=b.hash||Ct(E);if(N&&s.has(j)){m(s.get(j),{buffer:E,ext:I,hash:j,meta:P});continue}let H=Ft(w||(O?`sticker_${j.slice(0,6)}`:"")),z=n.get(H.toLowerCase());if(z){if(!O){if(z.hash===j){m(z,{buffer:E,ext:I,hash:j,meta:P});continue}throw new Error(`Sticker name "${H}" already exists`)}H=rr(B=>n.has(B),H)}let K=we.join(this.mediaDir,`${j}.${I}`),Z=!1;try{let B=be.statSync(K);Z=B.isFile()&&B.size>0}catch{}Z||(Le(K,E),this._evictMediaLru(`${j}.${I}`));let R=`stk_${j.slice(0,12)}`;i.has(R)&&(R=`stk_${j.slice(0,8)}_${et.randomBytes(2).toString("hex")}`);let q=mt(A),G=_!==void 0&&pt(_)?Qe(_):"normal",S={id:R,name:H,category:Bt(C||"\u65E5\u5E38\u53CD\u5E94"),keywords:Rt(k),...q?{lore:q}:{},...G!=="normal"?{aiPolicy:G}:{},hash:j,dhash:P.dhash||null,ext:I,animated:!!(P.animated??I==="gif"),width:Number(P.width||0),height:Number(P.height||0),bytes:E.length,annotated:!!L,pendingTag:!!D,pinned:!1,...V?{isStarter:!0}:{},useCount:0,createdAt:new Date(p+h).toISOString(),updatedAt:new Date(p+h).toISOString()};h++,r.stickers.push(S),n.set(H.toLowerCase(),S),i.add(R),s.set(j,S),f.push(S),a=!0,P.fingerprint&&(o[j]=P.fingerprint,l=!0)}catch(w){d.push(w.message)}let y=[],x=[];if(f.length>0){let b=new Set(f.map(C=>C.id)),w=[];for(let C of r.stickers)C.isStarter&&!C.animated&&!C.pinned&&!C.annotated&&!b.has(C.id)?y.push(C):w.push(C);y.length>0&&(r.stickers=w)}if(a&&this._writeIndex(r),y.length>0&&(this._cleanupOrphanMedia(r.stickers,y,o)&&(l=!0),Dt(this.dataDir,new Set(r.stickers.map(b=>b.id)))),l)try{this.writeFingerprints(o)}catch(b){x.push(`Failed to persist fingerprints cache: ${b?.message||b}`)}return{added:f,duplicates:u,repaired:c,errors:d,...x.length>0?{warnings:x}:{},removedStarter:y.length}})}_findByKey(t,r){return t.find(n=>n.id===r)||t.find(n=>n.name===r)||null}updateSticker(t,{newName:r,category:n,keywords:i,lore:s,annotated:o,pendingTag:a,aiPolicy:l,promoteAnnotatedOnMetaDiff:c=!1}={}){return Be(this.lockPath,()=>{let f=this.readIndex({fresh:!0}),u=At(t),d=this._findByKey(f.stickers,u);if(!d)throw new Error(`Sticker not found: "${u}"`);let p=d.name;if(l!==void 0&&!pt(l))throw new Error(`Invalid aiPolicy: "${l}"`);let h=d.name;if(r!==void 0&&String(r).trim()&&(h=Ft(r),h.toLowerCase()!==d.name.toLowerCase()&&f.stickers.some(D=>D.id!==d.id&&D.name.toLowerCase()===h.toLowerCase())))throw new Error(`Sticker name "${h}" already exists`);let m=h!==d.name,y=n!==void 0?Bt(n):d.category,x=n!==void 0&&y!==Bt(d.category||"\u65E5\u5E38\u53CD\u5E94"),b=i!==void 0?Rt(i):d.keywords,w=i!==void 0&&b!==Rt(d.keywords||""),C=s!==void 0?mt(s):void 0,k=s!==void 0&&C!==mt(d.lore||""),E=c?m||x||w||k:r!==void 0||n!==void 0||i!==void 0||s!==void 0,P=!!d.pendingTag&&!d.annotated&&o===void 0&&a===void 0&&!b&&!x&&!w;if(d.name=h,d.category=y,d.keywords=b,s!==void 0&&(C?d.lore=C:delete d.lore),l!==void 0){let D=Qe(l);D==="normal"?delete d.aiPolicy:d.aiPolicy=D}let L=o!==void 0?!!o:E&&!P?!0:void 0;return L!==void 0&&(d.annotated=L),a!==void 0?d.pendingTag=!!a:!P&&E&&(b.length>0||L===!0)&&(d.pendingTag=!1),d.updatedAt=Nt(d.updatedAt),this._writeIndex(f),{oldName:p,sticker:d}})}applyBatchTags(t,{markAnnotated:r=!1,onlyPending:n=!1,expectedUpdatedAt:i=null,updatedIds:s=null}={}){return!Array.isArray(t)||t.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:Be(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),a=0,l=[],c={manual_only:[],dampen:[]};for(let f of t){let u=At(f?.id||f?.name),d=this._findByKey(o.stickers,u);if(!d){l.push(`Sticker not found: ${u}`);continue}if(!(n&&(!d.pendingTag||d.annotated||i&&Object.prototype.hasOwnProperty.call(i,d.id)&&(d.updatedAt||"")!==i[d.id])))try{let p=f.name&&String(f.name).trim()?Ft(f.name):"",h=f.keywords!==void 0?Rt(f.keywords,{stripFormatNoise:!r}):void 0;if(n&&(!p||!h)){l.push(`${u}: missing required name or keywords`);continue}if(p&&(d.name=this._allocateUniqueName(o.stickers,p,d.id)),f.category&&String(f.category).trim()&&(d.category=Bt(f.category)),h!==void 0&&(d.keywords=h),f.lore!==void 0){let m=mt(f.lore,{stripPlaceholders:!r});m?d.lore=m:r&&delete d.lore}if(!d.annotated||r){let m=f.aiPolicy??f.ai_policy,y=k=>k==="manual_only"?3:k==="dampen"?2:k==="boost"?0:1,x=m!==void 0&&pt(m),b=x?Qe(m):"normal",w=f.risk!==void 0?ac(f.risk):"normal",C=Qe(d.aiPolicy);if(r)x?b==="normal"?delete d.aiPolicy:d.aiPolicy=b:!d.aiPolicy&&(w==="manual_only"||w==="dampen")&&(d.aiPolicy=w,c[w].push({id:d.id,name:d.name,lore:d.lore||""}));else{let k=y(w)>=y(b)?w:b;(k==="manual_only"||k==="dampen")&&y(k)>y(C)&&(d.aiPolicy=k,c[k].push({id:d.id,name:d.name,lore:d.lore||""}))}}d.pendingTag=!1,r&&(d.annotated=!0),d.updatedAt=Nt(d.updatedAt),a++,Array.isArray(s)&&s.push(d.id)}catch(p){l.push(`${u}: ${p.message}`)}}return a>0&&this._writeIndex(o),{updated:a,errors:l,safetyProtected:c}})}togglePin(t){return Be(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=At(t),i=this._findByKey(r.stickers,n);if(!i)throw new Error(`Sticker not found: "${n}"`);return i.pinned=!i.pinned,i.updatedAt=Nt(i.updatedAt),this._writeIndex(r),i})}recordUsage(t,{defer:r=!1}={}){let n=At(t);if(r){let i=this.getById(n)||this.getByName(n);return i?(i.useCount=(i.useCount||0)+1,i.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(i.id,(this._pendingUsage.get(i.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),i):null}return Be(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),s=this._findByKey(i.stickers,n);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._writeIndex(i),s):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let t=new Map(this._pendingUsage);this._pendingUsage.clear();try{Be(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=!1,i=new Date().toISOString();for(let[s,o]of t){let a=r.stickers.find(l=>l.id===s);a&&(a.useCount=(a.useCount||0)+o,a.lastUsedAt=i,n=!0)}n&&this._writeIndex(r)})}catch{}}deleteSticker(t,{strictId:r=!1}={}){return Be(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),i=r?String(t??"").trim():At(t),s=r?n.stickers.find(l=>l.id===i)||null:this._findByKey(n.stickers,i),o=s?n.stickers.indexOf(s):-1;if(o===-1)throw new Error(`Sticker not found: "${i}"`);let[a]=n.stickers.splice(o,1);return this._writeIndex(n),this._cleanupOrphanMedia(n.stickers,[a]),Dt(this.dataDir,new Set(n.stickers.map(l=>l.id))),a})}deleteStickersBatch({ids:t=[],clearAll:r=!1}={}){let n=r===!0,i=n?null:new Set((Array.isArray(t)?t:[]).map(s=>String(s??"").trim()).filter(Boolean));return!n&&i.size===0?{deletedCount:0,deletedIds:[]}:Be(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=[],a=[];for(let l of s.stickers)n||i.has(l.id)?o.push(l):a.push(l);return o.length===0?{deletedCount:0,deletedIds:[]}:(s.stickers=a,this._writeIndex(s),this._cleanupOrphanMedia(a,o),Dt(this.dataDir,new Set(a.map(l=>l.id))),{deletedCount:o.length,deletedIds:o.map(l=>l.id)})})}removeStarterPack(t){return Be(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=[],i=[];for(let o of r.stickers)o?.isStarter?n.push(o):i.push(o);if(n.length===0)return{removedCount:0,deletedIds:[]};r.stickers=i,r.seededStarter=!0,this._writeIndex(r);let s=[];return this._cleanupOrphanMedia(i,n,null,s),Dt(this.dataDir,new Set(i.map(o=>o.id)),{timeoutMs:1500}),{removedCount:n.length,deletedIds:n.map(o=>o.id),...s.length>0?{cleanupWarnings:s}:{}}})}stats(){let t=this._loadCache().stats;return{...t,categories:{...t.categories}}}doctor({repair:t=!1,recover:r=!1,inspectBuffer:n=null}={}){let i=process.platform==="win32"||process.platform==="darwin",s=l=>i?String(l||"").toLowerCase():String(l||""),o=()=>{let l=He(this.indexPath),c=l.exists,f=He(this.mediaDir),u=f.exists&&!!f.stat?.isDirectory(),d=He(this.fingerprintsPath).exists,p=He(this.batchesDir).exists,h=cn(this.dataDir),m=h.exists;if(!c&&!u&&!d&&!p&&!m)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,indexIoError:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,indexIoError:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],extMismatches:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let y=[],x=new Map;if(u){let $=[];try{$=be.readdirSync(this.mediaDir)}catch{}for(let Q of $){if(Ki(Q))continue;let X=we.join(this.mediaDir,Q);try{let F=be.lstatSync(X);if(F.isFile()&&!F.isSymbolicLink()){y.push(Q);let oe=Q.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(oe){let J=oe[1].toLowerCase();x.has(J)||x.set(J,[]),x.get(J).push(Q)}}}catch{}}}let b=!1,w=l.ioError,C=null;if(c&&!w){let $=null;try{$=lt(this.indexPath,"utf8")}catch(Q){Q&&Q.code==="ENOENT"?c=!1:w=!0}if($!==null)try{let Q=JSON.parse($);!Q||typeof Q!="object"||!Array.isArray(Q.stickers)?b=!0:C=Q}catch{b=!0}}let k=!c&&!w&&y.length>0,A=C&&Array.isArray(C.stickers)?C.stickers:[],_=[],E=[],P=[],L=[],D=[],V=[],N=new Set,O=new Set;if(!b&&!w&&!k&&C)for(let $ of A){let Q="",X=!1;try{Q=this._safeMediaFilename($);let g=be.lstatSync(we.join(this.mediaDir,Q));X=g.isFile()&&!g.isSymbolicLink()&&g.size>0}catch{X=!1}let F=null,oe=null;if(!X&&typeof $?.hash=="string"&&/^[a-f0-9]{64}$/i.test($.hash)){let g=x.get($.hash.toLowerCase())||[];for(let v of g)try{let W=Ve(be.readFileSync(we.join(this.mediaDir,v))),U=we.extname(v).slice(1).toLowerCase();if(W&&W===U){F=U,oe=v,X=!0,E.push({id:$.id||"",name:$.name||"",hash:$.hash,oldExt:$.ext||"",actualExt:U});break}}catch{}}if(!X){_.push({id:$.id||"",name:$.name||"",hash:$.hash||"",ext:$.ext||""});continue}V.push(F?{...$,hash:$.hash.toLowerCase(),ext:F,_repairedExt:!0,_actualFile:oe,_origRecord:$}:$);let J=String($.id||"").trim();!J||N.has(J)?L.push({id:J,name:$.name||""}):N.add(J);let ce=String($.name||""),xe="",ke=!1;try{xe=Ft(ce),ke=!!ce&&xe===ce}catch{xe="",ke=!1}if(ke||D.push({id:J,name:ce}),xe){let g=xe.toLowerCase();O.has(g)?P.push({id:J,name:ce}):O.add(g)}}let I=new Set,j=new Set;for(let $ of V){try{I.add(s(this._safeMediaFilename($)))}catch{}$._actualFile&&I.add(s($._actualFile)),$.hash&&j.add(String($.hash).toLowerCase())}let H=b||k||w||!C,z=H?[]:y.filter($=>!I.has(s($))),K=!1,Z={};if(d)try{let $=JSON.parse(be.readFileSync(this.fingerprintsPath,"utf8"));$&&typeof $=="object"&&!Array.isArray($)?Z=$:K=!0}catch{K=!0}let R=H||K?[]:Object.keys(Z).filter($=>!j.has($)),q=H||K?[]:Object.entries(Z).filter(([$,Q])=>j.has($)&&Q&&typeof Q=="object"&&Object.keys(Q).some(X=>X.startsWith("_"))).map(([$])=>$),G=[];if(p)for(let $ of be.readdirSync(this.batchesDir)){let Q=we.join(this.batchesDir,$);try{be.statSync(Q).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(?:png|jpg|webp)$/i.test($)||/^tag_batch_[a-z0-9_]+\.snap\.json$/i.test($)||$.endsWith(".tmp"))&&G.push($)}catch{}}let S=m&&h.corrupted&&!h.ioError,B=new Set(V.map($=>$.id)),ie=H||!m||S||h.ioError?[]:Object.keys(h.state.items||{}).filter($=>!B.has($)),ae={corruptedIndex:b,indexIoError:w,missingIndexWithMedia:k,corruptedFingerprints:K,corruptedUsageState:S,missingMedia:_,extMismatches:E,orphanMedia:z,staleFingerprints:R,bloatedFingerprints:q,staleUsageItems:ie,duplicateNames:P,duplicateIds:L,invalidNames:D,staleBatches:G},se=(b?1:0)+(w?1:0)+(k?1:0)+(K?1:0)+(S?1:0)+_.length+E.length+z.length+R.length+q.length+ie.length+P.length+L.length+D.length+G.length;return{empty:!1,doc:C,hasIndex:c,corruptedIndex:b,indexIoError:w,missingIndexWithMedia:k,corruptedFingerprints:K,corruptedUsageState:S,mediaFiles:y,stickers:A,keptStickers:V,fps:Z,issues:ae,issueCount:se}},a=()=>{let l=o(),c={removedBrokenEntries:0,removedOrphanMedia:0,recoveredOrphanMedia:0,rebuiltIndexFromMedia:0,skippedInvalidOrphans:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0},f=[];if(l.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:l.issues,repairedCounts:c,recoveredStickers:f,backupPath:null,orphanBackupDir:null};let u=null,d=null,p=!1;if((t||r)&&l.issueCount>0){let{doc:m,hasIndex:y,corruptedIndex:x,indexIoError:b,missingIndexWithMedia:w,corruptedFingerprints:C,mediaFiles:k=[],keptStickers:A,fps:_,issues:E}=l,P=m,L=C?{}:{..._||{}},D=!1,V=!1,N=()=>{if(u)return;let Z=He(this.indexPath);if(Z.exists&&!Z.ioError&&Z.stat?.isFile()){let R=`${new Date().toISOString().replace(/[:.]/g,"-")}-${et.randomBytes(2).toString("hex")}`;u=we.join(this.dataDir,`library.json.bak.${R}`),Le(u,lt(this.indexPath))}},O=new Map;if(r&&!x&&!b&&!w&&m&&Array.isArray(m.stickers)){let Z=new Set(E.missingMedia.map(R=>R.id));for(let R of m.stickers){let q=typeof R?.hash=="string"&&/^[a-f0-9]{64}$/i.test(R.hash)?R.hash.toLowerCase():"";q&&(Z.has(R.id)||!this.hasLiveMedia(R))&&!O.has(q)&&O.set(q,R)}}if(t&&!x&&!b&&!w&&(E.missingMedia.length>0||E.extMismatches.length>0||E.duplicateIds.length>0||E.invalidNames.length>0||E.duplicateNames.length>0)&&P){N();let R=new Set,q=new Set,G=[];for(let S of A){let B={...S},ie=B._actualFile||null,ae=B._origRecord||null,se=!!B._repairedExt;if(delete B._repairedExt,delete B._actualFile,delete B._origRecord,ie){let F=`${B.hash}.${B.ext}`;if(ie!==F){let oe=we.join(this.mediaDir,ie),J=we.join(this.mediaDir,F);if(!be.existsSync(J))try{be.renameSync(oe,J),this._evictMediaLru(ie)}catch{let ce=ae?{...ae}:{...B};ce.id&&R.add(String(ce.id).trim()),ce.name&&q.add(String(ce.name).toLowerCase()),G.push(ce);continue}}}let $=String(B.id||"").trim();(!$||R.has($))&&(B.id=`stk_${et.randomBytes(6).toString("hex")}`,se=!0),R.add(B.id);let Q="";try{Q=Ft(B.name||"")}catch{Q=`sticker_${B.id.slice(-6)}`}let X=rr(F=>q.has(F),Q);q.add(X.toLowerCase()),X!==B.name&&(B.name=X,se=!0),se&&(B.updatedAt=new Date().toISOString(),c.fixedMetadata++),G.push(B)}c.removedBrokenEntries=E.missingMedia.length,P.stickers=G,V=!0}let I=!x&&!b&&!w?[...E.orphanMedia]:[],j=new Set;if(P&&Array.isArray(P.stickers)){for(let Z of P.stickers)if(this.hasLiveMedia(Z))try{j.add(s(this._safeMediaFilename(Z)))}catch{}}let H=Z=>/^[a-f0-9]{64}\.(?:png|jpg|gif|webp)$/i.test(String(Z||"")),z=Z=>[...Z].sort((R,q)=>{let G=H(R)?0:1,S=H(q)?0:1;return G!==S?G-S:R.localeCompare(q)}),K=(Z,R,q)=>{try{let G=be.lstatSync(Z);return!G.isFile()||G.isSymbolicLink()||G.size!==R.length?!1:Ct(be.readFileSync(Z))===q}catch{return!1}};if(r&&!b){let Z=[],R=x||w;R?(N(),P=this._emptyIndex(),j.clear(),Z=z(k),c.rebuiltIndexFromMedia=1,V=!0,I=[]):E.orphanMedia.length>0&&P&&(Z=z(E.orphanMedia),I=[]);let q=0;if(Z.length>0&&P){let G=new Set(P.stickers.map(F=>F.id)),S=new Set(P.stickers.map(F=>String(F.name||"").toLowerCase())),B=new Set;for(let F of P.stickers)F.hash&&this.hasLiveMedia(F)&&B.add(String(F.hash).toLowerCase());let ie=Date.now(),ae=0,se=0,$=new Set,Q=[...Z],X=new Set;for(;Q.length>0;){let F=Q.shift(),oe=s(F);if(X.has(oe)||(X.add(oe),!$.has(F)&&j.has(oe)))continue;let J=we.join(this.mediaDir,F),ce=He(J);if(ce.ioError){q++;continue}if(!ce.exists)continue;let xe=ce.stat;if(!xe||!xe.isFile()||xe.isSymbolicLink()||xe.size<=0||xe.size>yt){$.has(F)?gt(J):(c.skippedInvalidOrphans++,!xe?.isSymbolicLink()&&!j.has(oe)&&I.push(F));continue}let ke;try{ke=lt(J)}catch(T){if(Mr(T)){q++;continue}$.has(F)?gt(J):(c.skippedInvalidOrphans++,j.has(oe)||I.push(F));continue}let g=Ve(ke);if(!g){$.has(F)?gt(J):(c.skippedInvalidOrphans++,j.has(oe)||I.push(F));continue}let v=Ct(ke);if(B.has(v)){$.has(F)?gt(J):j.has(oe)||I.push(F);continue}let W={width:0,height:0,animated:g==="gif",dhash:null,fingerprint:null};if(typeof n=="function"){let T=null;try{T=n(ke)}catch{T=null}if(!T||typeof T!="object"||!(Number(T.width)>0&&Number(T.height)>0)){$.has(F)?gt(J):(c.skippedInvalidOrphans++,j.has(oe)||I.push(F));continue}W={...W,...T}}let U=`${v}.${g}`,M=we.join(this.mediaDir,U);if(oe!==s(U)){if(!K(M,ke,v)){let T=He(M);if(T.exists&&!T.ioError&&T.stat?.isFile()&&!T.stat.isSymbolicLink()){let re=`.recover_displaced_${++se}_${et.randomBytes(3).toString("hex")}.${g}`,fe=we.join(this.mediaDir,re);try{be.renameSync(M,fe),this._evictMediaLru(U),$.add(re),Q.push(re)}catch{q++;continue}}Le(M,ke)}this._evictMediaLru(U),K(M,ke,v)&&gt(J).ok&&this._evictMediaLru(F)}let Y=new Date(ie+ae).toISOString();ae++;let ee=O.get(v);if(ee){O.delete(v);let T=P.stickers.find(re=>re.id===ee.id);T||(T={...ee},P.stickers.push(T),G.add(T.id),T.name&&S.add(String(T.name).toLowerCase()),c.removedBrokenEntries>0&&c.removedBrokenEntries--),T.hash=v,T.ext=g,T.bytes=ke.length,T.width=Number(W.width||T.width||0),T.height=Number(W.height||T.height||0),T.animated=!!(W.animated??g==="gif"),W.dhash&&(T.dhash=W.dhash),T.updatedAt=Nt(T.updatedAt,ie+ae),B.add(v),j.add(s(U)),W.fingerprint&&(L[v]=W.fingerprint,D=!0),c.recoveredOrphanMedia++,f.push({id:T.id,name:T.name,file:U,ext:g,healed:!0}),V=!0;continue}let te=`stk_${v.slice(0,12)}`;G.has(te)&&(te=`stk_${v.slice(0,8)}_${et.randomBytes(2).toString("hex")}`);let ne=rr(T=>S.has(T),`recovered_${v.slice(0,6)}`),ge={id:te,name:ne,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",hash:v,dhash:W.dhash||null,ext:g,animated:!!(W.animated??g==="gif"),width:Number(W.width||0),height:Number(W.height||0),bytes:ke.length,annotated:!1,pendingTag:!0,pinned:!1,useCount:0,createdAt:Y,updatedAt:Y};P.stickers.push(ge),G.add(te),S.add(ne.toLowerCase()),B.add(v),j.add(s(U)),W.fingerprint&&(L[v]=W.fingerprint,D=!0),c.recoveredOrphanMedia++,f.push({id:te,name:ne,file:U,ext:g}),V=!0}}R&&c.recoveredOrphanMedia===0&&q>0&&(c.rebuiltIndexFromMedia=0,V=!1,P=m)}if(V&&P&&!b&&(N(),this._writeIndex(P),p=!0),t&&!b){let Z=I.filter(R=>!j.has(s(R)));if(Z.length>0&&!(x&&!r)&&!(w&&!r)){let R=`${new Date().toISOString().replace(/[:.]/g,"-")}-${et.randomBytes(2).toString("hex")}`;d=we.join(this.dataDir,`orphan_media.bak.${R}`),be.mkdirSync(d,{recursive:!0});for(let q of Z){let G=we.join(this.mediaDir,q),S=we.join(d,q);try{if(be.lstatSync(G).isSymbolicLink()){be.unlinkSync(G),this._evictMediaLru(q),c.removedOrphanMedia++,p=!0;continue}try{be.renameSync(G,S)}catch{be.copyFileSync(G,S),be.unlinkSync(G)}this._evictMediaLru(q),c.removedOrphanMedia++,p=!0}catch{}}}if(C){let R=`${new Date().toISOString().replace(/[:.]/g,"-")}-${et.randomBytes(2).toString("hex")}`;try{Le(we.join(this.dataDir,`fingerprints.json.bak.${R}`),lt(this.fingerprintsPath))}catch{}this.writeFingerprints(L),D=!1,c.resetCorruptedFingerprints=1,p=!0}else if(c.rebuiltIndexFromMedia>0||E.staleFingerprints.length>0||E.bloatedFingerprints.length>0){let R=new Set((P?P.stickers:A).map(G=>G.hash)),q=0;for(let G of Object.keys(L))R.has(G)||(delete L[G],q++);(q>0||E.bloatedFingerprints.length>0||D)&&(this.writeFingerprints(L),D=!1,c.prunedFingerprints=q,c.compactedFingerprints=E.bloatedFingerprints.length,p=!0)}}if(D){if(C&&He(this.fingerprintsPath).exists){let Z=`${new Date().toISOString().replace(/[:.]/g,"-")}-${et.randomBytes(2).toString("hex")}`;try{Le(we.join(this.dataDir,`fingerprints.json.bak.${Z}`),lt(this.fingerprintsPath))}catch{}}this.writeFingerprints(L),p=!0}if(t&&!b&&(E.corruptedUsageState||c.rebuiltIndexFromMedia>0||!x&&!w&&E.staleUsageItems.length>0)){let Z=(x||w)&&!r?null:new Set((P?P.stickers:A).map(q=>q.id)),R=Dt(this.dataDir,Z,{resetOnCorrupt:!!E.corruptedUsageState,timeoutMs:1500});R.resetCorrupted&&(c.resetCorruptedUsageState=1,p=!0),R.pruned>0&&(c.prunedUsageItems=R.pruned,p=!0)}if(t)for(let Z of E.staleBatches)try{be.unlinkSync(we.join(this.batchesDir,Z)),c.cleanedBatches++,p=!0}catch{}}let h=(t||r)&&p?o():l;return{healthy:h.issueCount===0,hadIssues:l.issueCount>0,repaired:p,dataDir:this.dataDir,totalStickers:h.stickers.length,issueCount:h.issueCount,issues:h.issues,repairedCounts:c,recoveredStickers:f,backupPath:u,orphanBackupDir:d}};return t||r?(this._ensureDirs(),Be(this.lockPath,a)):a()}_hasExistingMediaFiles(){let t=He(this.mediaDir);if(!t.exists)return!1;if(t.ioError)return!0;try{for(let r of be.readdirSync(this.mediaDir)){if(Ki(r))continue;let n=He(we.join(this.mediaDir,r));if(n.ioError||n.exists&&n.stat?.isFile())return!0}}catch(r){if(r&&r.code!=="ENOENT")return!0}return!1}ensureStarterSeeded(t,{lang:r,inspectBuffer:n,lockTimeoutMs:i}={}){if(!t)return!1;let s=He(this.indexPath);if(s.exists||s.ioError||this._hasExistingMediaFiles())return!1;let o=Ye(r),a=we.join(t,"assets","demo-pack"),l=we.join(a,"manifest.json"),c=be.existsSync(l),f=we.join(t,"assets","starter",o==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),u=we.join(t,"assets","starter","welcome_sticker.png"),d=be.existsSync(f)?f:u;if(!c&&!be.existsSync(d))return!1;let p=Number.isFinite(Number(i))&&Number(i)>0?{timeoutMs:Number(i)}:void 0;return Be(this.lockPath,()=>{let h=He(this.indexPath);if(h.exists||h.ioError||this._hasExistingMediaFiles())return!1;this._ensureDirs();let m=this._emptyIndex();m.seededStarter=!0;let y=Date.now(),x=0,b=[];try{if(c){let E=null;try{E=JSON.parse(lt(l,"utf8"))}catch{}let P=Array.isArray(E?.stickers)?E.stickers:[],L=[];for(let D of P){let V=typeof D?.file=="string"?D.file.trim():"";if(!V)continue;let N=we.resolve(a,V),O=we.relative(a,N);if(!O||O.startsWith("..")||we.isAbsolute(O))continue;let I=He(N);if(!I.exists||I.ioError||!I.stat?.isFile()||I.stat.isSymbolicLink())continue;let j=lt(N),H=Ve(j);H&&L.push({item:D,buf:j,ext:H,hash:Ct(j)})}if(L.length>0){let D={},V=!1,N=new Set,O=new Set;for(let{item:I,buf:j,ext:H,hash:z}of L){let K=we.join(this.mediaDir,`${z}.${H}`);be.existsSync(K)||(Le(K,j),b.push(K));let Z=null;if(typeof n=="function")try{Z=n(j)}catch{}let R=Z?.width&&Z?.height?{width:Z.width,height:Z.height}:sc(j,H),q=o==="en"&&I.name_en?I.name_en:I.name||`ice_${x+1}`,G=rr(ae=>N.has(ae),q);N.add(G.toLowerCase());let S=`stk_${z.slice(0,12)}`;O.has(S)&&(S=`stk_${z.slice(0,8)}_${et.randomBytes(2).toString("hex")}`),O.add(S);let B=ic(o==="en"?I.keywords_en:I.keywords,o==="en"?I.keywords:I.keywords_en),ie=new Date(y+x).toISOString();x++,m.stickers.push({id:S,name:G,category:Bt(I.category||"\u65E5\u5E38\u53CD\u5E94"),keywords:B,hash:z,dhash:Z?.dhash||null,ext:H,animated:!!(Z?.animated??H==="gif"),width:Number(R.width||0),height:Number(R.height||0),bytes:j.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:ie,updatedAt:ie}),Z?.fingerprint&&(D[z]=Z.fingerprint,V=!0)}if(this._writeIndex(m),V)try{this.writeFingerprints(D)}catch{}return!0}}if(!be.existsSync(d))return!1;let w=lt(d),C=Ve(w);if(!C)return!1;let k=Ct(w),A=we.join(this.mediaDir,`${k}.${C}`);be.existsSync(A)||(Le(A,w),b.push(A));let _=new Date().toISOString();return m.stickers.push({id:`stk_${k.slice(0,12)}`,name:o==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:o==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:k,dhash:null,ext:C,animated:!1,width:256,height:256,bytes:w.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:_,updatedAt:_}),this._writeIndex(m),!0}catch(w){for(let C of b)gt(C);throw w}},p)}};var Rr=rn(Gs(),1),io=rn(Xs(),1),Rn=rn(Zs(),1);import bl from"node:zlib";function Pr(e){return e=e-(e>>>1&1431655765),e=(e&858993459)+(e>>>2&858993459),(e+(e>>>4)&252645135)*16843009>>>24}function Or(e){if(!e||typeof e!="string")return null;let t=e.indexOf(":"),r=t===-1?e:e.slice(0,t);if(r.length!==32)return null;let n=new Uint32Array(4);for(let s=0;s<4;s++){let o=parseInt(r.slice(s*8,s*8+8),16);if(Number.isNaN(o))return null;n[s]=o>>>0}let i=null;if(t!==-1&&e.length-t-1===6){let s=e.slice(t+1),o=parseInt(s.slice(0,2),16),a=parseInt(s.slice(2,4),16),l=parseInt(s.slice(4,6),16);!Number.isNaN(o)&&!Number.isNaN(a)&&!Number.isNaN(l)&&(i=[o,a,l])}return{words:n,rgb:i}}function Bn(e,t){if(!e||!t)return 128;let r=e.words,n=t.words;return Pr(r[0]^n[0])+Pr(r[1]^n[1])+Pr(r[2]^n[2])+Pr(r[3]^n[3])}function Dn(e,t,r){if(!e||!e.width||!e.height||!e.data)return null;let{width:n,height:i,data:s}=e,o=new Uint8Array(t*r*3);for(let a=0;a<r;a++){let l=Math.floor(a*i/r),c=Math.max(l+1,Math.floor((a+1)*i/r)),f=Math.max(1,Math.floor((c-l)/8));for(let u=0;u<t;u++){let d=Math.floor(u*n/t),p=Math.max(d+1,Math.floor((u+1)*n/t)),h=Math.max(1,Math.floor((p-d)/8)),m=0,y=0,x=0,b=0;for(let k=l;k<c;k+=f){let A=k*n;for(let _=d;_<p;_+=h){let E=A+_<<2,P=s[E+3];if(P===255)m+=s[E],y+=s[E+1],x+=s[E+2];else if(P===0)m+=255,y+=255,x+=255;else{let L=P/255,D=255*(1-L);m+=s[E]*L+D,y+=s[E+1]*L+D,x+=s[E+2]*L+D}b++}}let w=(a*t+u)*3,C=b>0?1/b:1;o[w]=Math.round(m*C),o[w+1]=Math.round(y*C),o[w+2]=Math.round(x*C)}}return o}function Nn(e){return Dn(e,16,16)}function eo(e){return Buffer.from(e.buffer,e.byteOffset,e.byteLength).toString("base64")}function On(e){if(!e||typeof e!="string")return null;let t=Buffer.from(e,"base64");return t.length!==768?null:new Uint8Array(t.buffer,t.byteOffset,t.byteLength)}function Dr(e,t,{shiftRange:r=1}={}){let n=null,i=new Float32Array(16),s=new Float32Array(16),o=new Uint16Array(16);for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++){i.fill(0),s.fill(0),o.fill(0);let c=0,f=0,u=0,d=0,p=0,h=0,m=0,y=0,x=0,b=0,w=Math.max(0,-a),C=Math.min(16,16-a),k=Math.max(0,-l),A=Math.min(16,16-l);for(let O=w;O<C;O++){let I=O+a,j=O>>2;for(let H=k;H<A;H++){let z=H+l,K=(O*16+H)*3,Z=(I*16+z)*3,R=e[K],q=e[K+1],G=e[K+2],S=t[Z],B=t[Z+1],ie=t[Z+2];u+=R,d+=q,p+=G,h+=S,m+=B,y+=ie;let ae=Math.abs(R-S),se=Math.abs(q-B),$=Math.abs(G-ie),Q=(ae+se+$)/3,X=R-q,F=S-B,oe=G-(R+q>>1),J=ie-(S+B>>1),ce=(Math.abs(X-F)+Math.abs(oe-J))*.5;c+=Q,f+=ce,ae+se+$>96&&x++;let xe=j<<2|H>>2;i[xe]+=Q,s[xe]+=ce,o[xe]++,b++}}let _=c/b,E=f/b,P=Math.max(Math.abs(u-h),Math.abs(d-m),Math.abs(p-y))/b,L=x/b,D=0,V=0;for(let O=0;O<16;O++){if(o[O]<6)continue;let I=i[O]/o[O],j=s[O]/o[O];I>D&&(D=I),j>V&&(V=j)}let N=_+D*.45+E*.5+(l===0&&a===0?0:.25);(!n||N<n.score)&&(n={score:N,dx:l,dy:a,globalRgbMad:_,chromaMad:E,maxChannelMeanDiff:P,peakBlockMad:D,peakBlockChroma:V,outlierRatio:L})}return n}var Nr={maxDHashDist:24,maxAspectDelta:.1,maxGlobalRgbMad:11.5,maxChromaMad:7.5,maxChannelMeanDiff:10,maxPeakBlockMad:22,maxPeakBlockChroma:15,maxOutlierRatio:.055};function Qs(e,t,r=Nr){if(!e||!t)return{duplicate:!1,reason:"missing_fp"};if(!!e.animated!=!!t.animated)return{duplicate:!1,reason:"animation_mismatch"};if(e.aspect>0&&t.aspect>0){let f=Math.abs(e.aspect-t.aspect)/Math.max(e.aspect,t.aspect);if(f>r.maxAspectDelta)return{duplicate:!1,reason:"aspect_mismatch",ratioDiff:f}}if(e.animated&&e.frameCount>=4&&t.frameCount>=4){let f=Math.abs(e.frameCount-t.frameCount)/Math.max(e.frameCount,t.frameCount);if(f>.25)return{duplicate:!1,reason:"gif_frame_count_mismatch",fcDiff:f}}let n=e._parsedDHash||Or(e.dhash),i=t._parsedDHash||Or(t.dhash),s=Bn(n,i);if(s>r.maxDHashDist)return{duplicate:!1,reason:"dhash_far",dhashDist:s};let o=e._grids||(e.grids||[]).map(On).filter(Boolean),a=t._grids||(t.grids||[]).map(On).filter(Boolean);if(o.length===0||a.length===0){if(n?.rgb&&i?.rgb){let f=Math.abs(n.rgb[0]-i.rgb[0])+Math.abs(n.rgb[1]-i.rgb[1])+Math.abs(n.rgb[2]-i.rgb[2]);if(f>12)return{duplicate:!1,reason:"legacy_color_diff",rgbSum:f}}return{duplicate:s<=3,reason:s<=3?"legacy_strict_dhash":"legacy_dhash_far",dhashDist:s}}if(e.animated&&o.length!==a.length)return{duplicate:!1,reason:"gif_keyframe_count_mismatch"};let l=Math.min(o.length,a.length),c=null;for(let f=0;f<l;f++){let u=Dr(o[f],a[f]);if((!c||u.score>c.score)&&(c=u),u.chromaMad>r.maxChromaMad||u.maxChannelMeanDiff>r.maxChannelMeanDiff)return{duplicate:!1,reason:"color_or_recolor_mismatch",frame:f,dhashDist:s,metrics:u};if(u.globalRgbMad>r.maxGlobalRgbMad)return{duplicate:!1,reason:"global_pixel_mismatch",frame:f,dhashDist:s,metrics:u};if(u.peakBlockMad>r.maxPeakBlockMad||u.peakBlockChroma>r.maxPeakBlockChroma)return{duplicate:!1,reason:"local_patch_edit_detected",frame:f,dhashDist:s,metrics:u};if(u.outlierRatio>r.maxOutlierRatio)return{duplicate:!1,reason:"outlier_pixels_detected",frame:f,dhashDist:s,metrics:u}}return{duplicate:!0,reason:"pixel_cross_verified",dhashDist:s,metrics:c}}var Br=class{constructor(t=[],r=Nr){this.thresholds=r,this.entries=[],this.bySha=new Set;for(let n of t)this.add(n)}_prepare(t){return t?(!(t._parsedDHash?.words instanceof Uint32Array)&&t.dhash&&Object.defineProperty(t,"_parsedDHash",{value:Or(t.dhash),enumerable:!1,writable:!0,configurable:!0}),!(Array.isArray(t._grids)&&t._grids.length>0&&t._grids.every(n=>n instanceof Uint8Array))&&Array.isArray(t.grids)&&Object.defineProperty(t,"_grids",{value:t.grids.map(n=>n instanceof Uint8Array?n:On(n)).filter(Boolean),enumerable:!1,writable:!0,configurable:!0}),t):null}add(t,r=null,n=null){r&&this.bySha.add(r),t&&(t.sha256&&this.bySha.add(t.sha256),n&&Object.defineProperty(t,"_getBuffer",{value:n,enumerable:!1,writable:!0,configurable:!0}),this.entries.push(this._prepare(t)))}hasExactHash(t){return!!(t&&this.bySha.has(t))}findDuplicate(t,r=null,{upgradeGifFp:n=null,getCandidateBuffer:i=null}={}){if(r&&this.bySha.has(r))return{duplicate:!0,reason:"exact_sha256"};if(!t||this.entries.length===0)return{duplicate:!1,reason:"unique"};let s=this._prepare(t),o=this.thresholds.maxDHashDist,a=!!s.animated,l=s.aspect||0;for(let c=0;c<this.entries.length;c++){let f=this.entries[c];if(!!f.animated!==a||l>0&&f.aspect>0&&Math.abs(l-f.aspect)/Math.max(l,f.aspect)>this.thresholds.maxAspectDelta||s._parsedDHash&&f._parsedDHash&&Bn(s._parsedDHash,f._parsedDHash)>o)continue;let u=Qs(s,f,this.thresholds);if((u.duplicate||u.reason==="gif_keyframe_count_mismatch")&&a&&n&&(!s.fullKeyframes||!f.fullKeyframes)){if(!s.fullKeyframes&&i){let d=n(i());d&&(Object.assign(s,d),delete s._grids),this._prepare(s)}if(!f.fullKeyframes&&f._getBuffer){let d=n(f._getBuffer());d&&(Object.assign(f,d),delete f._grids),this._prepare(f)}u=Qs(s,f,this.thresholds)}if(u.duplicate)return u}return{duplicate:!1,reason:"unique"}}};var $r=new Uint8Array(new Uint32Array([1]).buffer)[0]===1,xl={"#":["01010","01010","11111","01010","11111","01010","01010"],0:["01110","10001","10011","10101","11001","10001","01110"],1:["00100","01100","00100","00100","00100","00100","01110"],2:["01110","10001","00001","00110","01000","10000","11111"],3:["11110","00001","00001","01110","00001","00001","11110"],4:["00010","00110","01010","10010","11111","00010","00010"],5:["11111","10000","11110","00001","00001","10001","01110"],6:["01110","10000","11110","10001","10001","10001","01110"],7:["11111","00001","00010","00100","01000","01000","01000"],8:["01110","10001","10001","01110","10001","10001","01110"],9:["01110","10001","10001","01111","00001","00001","01110"],G:["01110","10001","10000","10111","10001","10001","01110"],I:["01110","00100","00100","00100","00100","00100","01110"],F:["11111","10000","10000","11110","10000","10000","10000"],">":["10000","01000","00100","00010","00100","01000","10000"]};function wl(e){if(!Buffer.isBuffer(e)||e.length<20)throw new Error("Truncated WebP header");if(e.toString("ascii",0,4)!=="RIFF"||e.toString("ascii",8,12)!=="WEBP")throw new Error("Invalid WebP container signature");let t=e.readUInt32LE(4);if(t<13||8+t>e.length)throw new Error("Truncated WebP RIFF payload");let r=8+t,n=12,i=0,s=0,o=!1,a=!1;for(;n+8<=r;){let l=e.toString("ascii",n,n+4),c=e.readUInt32LE(n+4);if(n+8+c>r)throw new Error("Truncated WebP chunk");if(l==="VP8X"){if(c<10)throw new Error("Invalid WebP VP8X chunk size");o=!!(e[n+8]&2),i=1+(e[n+12]|e[n+13]<<8|e[n+14]<<16),s=1+(e[n+15]|e[n+16]<<8|e[n+17]<<16)}else if(l==="VP8 "){if(c<10)throw new Error("Invalid WebP VP8 chunk size");if(!((e[n+8]&1)===0)||e[n+11]!==157||e[n+12]!==1||e[n+13]!==42)throw new Error("Invalid WebP VP8 keyframe header");(!i||!s)&&(i=e.readUInt16LE(n+14)&16383,s=e.readUInt16LE(n+16)&16383),a=!0;break}else if(l==="VP8L"){if(c<5||e[n+8]!==47)throw new Error("Invalid WebP VP8L header");let f=e.readUInt32LE(n+9);(!i||!s)&&(i=(f&16383)+1,s=(f>>14&16383)+1),a=!0;break}else if(l==="ANMF"){if(c<16)throw new Error("Invalid WebP ANMF chunk size");if(a=!0,i>0&&s>0)break}n+=8+c+(c&1)}if(!a)throw new Error("WebP container missing image payload");if(i<=0||s<=0||i>ut||s>ut||i*s>Ur)throw new Error("Invalid or oversized WebP dimensions");return{width:i,height:s,animated:o}}function vl(e,t,r){let n=new Uint8Array(192),i=0;for(let s=0;s<8;s++){let o=Math.min(r-1,Math.floor((s+.5)*r/8))*t;for(let a=0;a<8;a++){let l=o+Math.min(t-1,Math.floor((a+.5)*t/8))<<2;n[i++]=e[l],n[i++]=e[l+1],n[i++]=e[l+2]}}return n}function Fn(e,t){let r=0;for(let n=0;n<e.length;n++)r+=Math.abs(e[n]-t[n]);return r/e.length}function so(e,t,r,n=0){if(!e||typeof e!="object")throw new Error(`Invalid GIF frame metadata at frame ${n}`);let{x:i,y:s,width:o,height:a}=e;if(!Number.isInteger(i)||!Number.isInteger(s)||!Number.isInteger(o)||!Number.isInteger(a)||i<0||s<0||o<=0||a<=0||i+o>t||s+a>r)throw new Error(`GIF frame ${n} bounds exceed canvas dimensions (out of bounds)`)}function to(e,t,r,n,i,s,o,a,l,c,f){let u=e.frameInfo(t);so(u,r,n,t),u.disposal===3&&o.set(i);let{x:d,y:p,width:h,height:m}=u,y=Math.min(r,d+h),x=Math.min(n,p+m);if(h===r&&m===n)l.fill(0);else for(let b=p;b<x;b++)l.fill(0,b*r+d,b*r+y);e.decodeAndBlitFrameRGBA(t,a);for(let b=p;b<x;b++){let w=b*r;for(let C=d;C<y;C++){let k=w+C;a[(k<<2)+3]>0&&(s[k]=l[k])}}if(f(u),u.disposal===2){let b=u.transparent_index===null||u.transparent_index<0?c:0;for(let w=p;w<x;w++)s.fill(b,w*r+d,w*r+y)}else u.disposal===3&&i.set(o)}function Sl(e){if(!$r||e.length<16)return 0;let t=e[10];if((t&128)===0)return 0;let r=1<<(t&7)+1,n=e[11],i=13+n*3;return n>=r||i+2>=e.length?0:(4278190080|e[i+2]<<16|e[i+1]<<8|e[i])>>>0}var ut=16384,Ur=36e6,kl=1e3,ro=16e7;function El(e){if(!Buffer.isBuffer(e)||e.length<29)throw new Error("Truncated PNG header");if(e.readUInt32BE(8)!==13||e.toString("ascii",12,16)!=="IHDR")throw new Error("Invalid PNG header (missing IHDR)");return{width:e.readUInt32BE(16),height:e.readUInt32BE(20),bitDepth:e[24],colorType:e[25],compression:e[26],filter:e[27],interlace:e[28]}}var no=[[0,8,0,8],[4,8,0,8],[0,4,4,8],[2,4,0,4],[0,2,2,4],[1,2,0,2],[0,1,1,2]];function _l(e,t,r,n){let s=r*(n===6?4:n===2?3:n===4?2:1),o=0;for(let a=0;a<no.length;a++){let[l,c,f,u]=no[a],d=e>l?Math.ceil((e-l)/c):0,p=t>f?Math.ceil((t-f)/u):0;d>0&&p>0&&(o+=p*(1+Math.ceil(d*s/8)))}return o}function Al(e,t){let{width:r,height:n,bitDepth:i,colorType:s,compression:o,filter:a,interlace:l}=t;if(o!==0||a!==0||l!==0&&l!==1)throw new Error("Unsupported or invalid PNG IHDR parameters");let c=s===0?[1,2,4,8,16]:s===3?[1,2,4,8]:s===2||s===4||s===6?[8,16]:null;if(!c||!c.includes(i))throw new Error("Invalid PNG bit depth or color type");let f=8,u=0,d=0,p=!1,h=l===1?[]:null;for(;f<e.length;){if(f+8>e.length)throw new Error("Truncated PNG chunk header");let m=e.readUInt32BE(f),y=e.toString("ascii",f+4,f+8);if(m>2147483647||f+12+m>e.length)throw new Error(`Truncated PNG ${y} chunk`);if(y==="IHDR"){if(u++,u>1)throw new Error("Invalid PNG: duplicate IHDR chunk");if(f!==8||m!==13)throw new Error("Invalid PNG: misplaced or malformed IHDR chunk")}else if(y==="IDAT")d++,h&&m>0&&h.push(e.subarray(f+8,f+8+m));else if(y==="IEND"){if(m!==0)throw new Error("Invalid PNG IEND chunk");p=!0;break}f+=12+m}if(u!==1||d===0||!p)throw new Error("Corrupted PNG chunk structure");if(l===1){let m=_l(r,n,i,s),y=Math.min(Ur*8+ut*8,Math.max(64,m+64));if(m>y)throw new Error("Adam7 PNG uncompressed size exceeds safety limit");let x=h.length===1?h[0]:Buffer.concat(h),b;try{b=bl.inflateSync(x,{maxOutputLength:y})}catch(w){throw w?.code==="ERR_BUFFER_TOO_LARGE"?new Error("Adam7 PNG uncompressed payload exceeds safety limit"):w}if(b.length<m)throw new Error("Truncated Adam7 PNG image data")}}function Cl(e){if(!Buffer.isBuffer(e)||e.length<24)return null;let t=e.toString("ascii",0,6);if(t!=="GIF87a"&&t!=="GIF89a")return null;let r=13,n=e[10];if(n&128&&(r+=3*(1<<(n&7)+1)),r>=e.length)return null;let i=s=>{let o=s;for(;o<e.length;){let a=e[o++];if(a===0)return o;o+=a}return-1};for(;r<e.length;){let s=e[r];if(s===33){if(r+2>=e.length)return null;let o=i(r+2);if(o<0)return null;r=o}else if(s===44){if(r+10>=e.length)return null;let o=e[r+9],a=r+10;if(o&128&&(a+=3*(1<<(o&7)+1)),a>=e.length)return null;a++;let l=i(a);return l<0||l>e.length?null:Buffer.concat([e.subarray(0,l),Buffer.from([59])])}else return null}return null}function Tl(e,t=3,{densePeaks:r=!1,salvageFirstFrame:n=!1}={}){let i;try{i=new Rn.GifReader(new Uint8Array(e.buffer,e.byteOffset,e.byteLength))}catch(N){if(n){let O=Cl(e);if(O)i=new Rn.GifReader(new Uint8Array(O.buffer,O.byteOffset,O.byteLength)),e=O;else throw N}else throw N}let{width:s,height:o}=i;if(s<=0||o<=0||s>ut||o>ut||s*o>16e6)throw new Error("GIF dimensions exceed safety limit");let a=Sl(e),l=i.numFrames();if(l<=0)throw new Error("GIF contains no frames");if(l>kl)throw new Error("GIF frame count exceeds safety limit");let c=Math.max(1,Math.min(l,Math.floor(ro/Math.max(1,s*o)))),f=!!(r&&c>1&&s*o*l<=ro),u=0;for(let N=0;N<l;N++){let O=i.frameInfo(N);n||so(O,s,o,N);let I=O?.delay||0;u+=(I>0?I:6)*10}let d=s*o>5e5?6:12,p;if(t<=1||c<=1)p=[0];else if(c<=(f?s*o>5e5?6:16:t))p=Array.from({length:c},(N,O)=>O);else{let N=f?Math.min(c,d):Math.min(c,t>=3?6:t),O=new Set([0]);for(let I=1;I<N;I++)O.add(f?Math.min(c-1,Math.round(I*(c-1)/N)):Math.min(c-1,Math.floor(I*c/N)));p=Array.from(O).sort((I,j)=>I-j)}let h=!n&&c>1?c<=3?c-1:Math.min(c-1,Math.floor(5*c/6)):0,m=f&&c>1?c-1:Math.min(c-1,Math.max(h,...p)),y=new Uint8Array(s*o*4),x=new Uint32Array(y.buffer),b=new Uint8Array(s*o*4),w=new Uint8Array(s*o*4),C=new Uint32Array(w.buffer),k=new Set(p),A=[],_=f&&c>1,E=_?c:0,P=_?new Array(E):null,L=_?new Float64Array(E):null,D=_?new Float64Array(E):null,V=!1;for(let N=0;N<=m;N++)try{to(i,N,s,o,y,x,b,w,C,a,O=>{if(_){let I=vl(y,s,o);P[N]=I;let j=O.delay||0;L[N]=(j>0?j:6)*10,D[N]=N>0?Fn(I,P[N-1]):0}k.has(N)&&A.push({width:s,height:o,frameIdx:N,stepMad:_?D[N]:0,dwellRatio:1,data:new Uint8Array(y)})})}catch(O){if(n&&N>0&&A.length>0){V=!0;break}throw O}if(_&&!V&&P.length>1){let N=Math.max(1,Math.floor(E/48)),O=[];for(let z=0;z<E;z+=N)O.push(z);let I=u/l||60,j=new Float64Array(E),H=new Array(E);for(let z=0;z<E;z++){let K=0,Z=P[z];for(let S=0;S<O.length;S++){let B=O[S];Fn(Z,P[B])<5&&(K+=L[B]*N)}let R=Math.max(1,K/I);j[z]=R;let q=z>0?Fn(Z,P[0]):0,G=1/(1+Math.max(0,D[z]-2.2)*.14);H[z]={idx:z,diff0:q,stepMad:D[z],dwellRatio:R,score:q*G*Math.min(2.6,Math.sqrt(R))}}for(let z of A)typeof z.frameIdx=="number"&&z.frameIdx>=0&&z.frameIdx<E&&(z.dwellRatio=j[z.frameIdx]);if(E>16){let z=Math.max(2,Math.floor(E/10)),K=[],Z=H.slice(1).filter(R=>R&&R.diff0>=3.5).sort((R,q)=>q.score-R.score);for(let R of Z){if(K.length>=4)break;k.has(R.idx)||K.some(q=>Math.abs(q.idx-R.idx)<z)||K.push(R)}if(K.length>0){let R=new Map(K.map(G=>[G.idx,G])),q=Math.min(c-1,Math.max(...R.keys()));x.fill(0),b.fill(0);for(let G=0;G<=q;G++)to(i,G,s,o,y,x,b,w,C,a,()=>{let S=R.get(G);S&&A.push({width:s,height:o,frameIdx:G,stepMad:S.stepMad||0,dwellRatio:S.dwellRatio||1,data:new Uint8Array(y)})});A.sort((G,S)=>(G.frameIdx??0)-(S.frameIdx??0))}}}return{width:s,height:o,animated:l>1,frameCount:l,durationMs:u,samples:A}}function Un(e,{maxGifSamples:t=3,densePeaks:r=!1,salvageFirstFrame:n=!1}={}){let i=Ve(e);if(!i)throw new Error("Unsupported image format");if(i==="png"){let s=El(e),{width:o,height:a}=s;if(o<=0||a<=0||o>ut||a>ut||o*a>Ur)throw new Error("PNG dimensions exceed safety limit");Al(e,s);let l=Rr.PNG.sync.read(e);return{ext:i,width:l.width,height:l.height,animated:!1,samples:[{width:l.width,height:l.height,data:l.data}]}}if(i==="jpg"){let s=io.default.decode(e,{useTArray:!0,formatAsRGBA:!0,maxResolutionInMP:36,maxMemoryUsageInMB:192});if(!s||s.width<=0||s.height<=0||s.width>ut||s.height>ut||s.width*s.height>Ur)throw new Error("JPEG dimensions exceed safety limit");return{ext:i,width:s.width,height:s.height,animated:!1,samples:[{width:s.width,height:s.height,data:s.data}]}}if(i==="gif")return{ext:i,...Tl(e,t,{densePeaks:r,salvageFirstFrame:n})};if(i==="webp")return{ext:i,...wl(e),samples:[]};throw new Error(`Unknown image format: ${i}`)}function Il(e){let t=Dn(e,9,9);if(!t)return null;let r=new Float64Array(81),n=0,i=0,s=0;for(let u=0;u<81;u++){let d=t[u*3],p=t[u*3+1],h=t[u*3+2];n+=d,i+=p,s+=h,r[u]=.299*d+.587*p+.114*h}let o=0,a=0,l=0,c=0;for(let u=0;u<8;u++)for(let d=0;d<8;d++){let p=u*8+d,h=r[u*9+d]>r[u*9+d+1]?1:0,m=r[u*9+d]>r[(u+1)*9+d]?1:0;p<32?(o=(o<<1|h)>>>0,l=(l<<1|m)>>>0):(a=(a<<1|h)>>>0,c=(c<<1|m)>>>0)}let f=[n/81,i/81,s/81].map(u=>Math.max(0,Math.min(255,Math.round(u))).toString(16).padStart(2,"0")).join("");return o.toString(16).padStart(8,"0")+a.toString(16).padStart(8,"0")+l.toString(16).padStart(8,"0")+c.toString(16).padStart(8,"0")+":"+f}function Mt(e,{includeFingerprint:t=!0,fullGifKeyframes:r=!0}={}){let n=Ve(e);if(!n)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");try{let i=t&&r?3:1,s=Un(e,{maxGifSamples:i}),o=s.samples.length>0?Il(s.samples[0]):null,a=null;if(t&&s.samples.length>0){let l=[];for(let c of s.samples){let f=Nn(c);f&&l.push(eo(f))}a={dhash:o,aspect:s.height>0?Math.round(s.width/s.height*1e3):0,animated:!!s.animated,frameCount:s.frameCount||1,fullKeyframes:!s.animated||i>=3||(s.frameCount||1)<=1,grids:l}}return{ext:n,width:s.width,height:s.height,animated:!!s.animated,frameCount:s.frameCount||1,dhash:o,fingerprint:a}}catch{return{ext:n,width:0,height:0,animated:n==="gif",frameCount:1,dhash:null,fingerprint:null}}}function Re(e,t,r,n,i,s,o,a,l,c=255){let f=Math.max(0,r),u=Math.max(0,n),d=Math.min(e.width,r+i),p=Math.min(e.height,n+s);if(!(f>=d||u>=p)){if($r&&t){let h=(c<<24|l<<16|a<<8|o)>>>0;for(let m=u;m<p;m++){let y=m*e.width;t.fill(h,y+f,y+d)}return}for(let h=u;h<p;h++)for(let m=f;m<d;m++){let y=h*e.width+m<<2;e.data[y]=o,e.data[y+1]=a,e.data[y+2]=l,e.data[y+3]=c}}}function oo(e,t,r,n,i,s,o,a,l,c){Re(e,t,r,n,i,o,a,l,c),Re(e,t,r,n+s-o,i,o,a,l,c),Re(e,t,r,n,o,s,a,l,c),Re(e,t,r+i-o,n,o,s,a,l,c)}function jr(e,t,r,n,i,s,o,a,l){let c=n;for(let f of r){let u=xl[f];if(!u){c+=4*s;continue}for(let d=0;d<u.length;d++){let p=u[d];for(let h=0;h<p.length;h++)p[h]==="1"&&Re(e,t,c+h*s,i+d*s,s,s,o,a,l)}c+=6*s}}function ao(e,t,r,n,i,s,{exactFit:o=!1}={}){if(!t||!t.width||!t.height)return;let a=t.width,l=t.height,c=t.data,f=e.data,u=e.width,d,p,h,m;if(o)d=Math.max(1,i),p=Math.max(1,s),h=r,m=n;else{let A=Math.min(i/a,s/l);d=Math.max(1,Math.round(a*A)),p=Math.max(1,Math.round(l*A)),h=r+Math.floor((i-d)/2),m=n+Math.floor((s-p)/2)}let y=new Int32Array(d),x=new Int32Array(d),b=new Float32Array(d),w=a-1,C=l-1;for(let A=0;A<d;A++){let _=(A+.5)*a/d-.5,E=_<0?0:_>w?w:_|0,P=E<w?E+1:w;y[A]=E<<2,x[A]=P<<2,b[A]=_<0||_>w?0:_-E}let k=a<<2;for(let A=0;A<p;A++){let _=(A+.5)*l/p-.5,E=_<0?0:_>C?C:_|0,P=E<C?E+1:C,L=_<0||_>C?0:_-E,D=1-L,V=E*k,N=P*k,O=(m+A)*u+h<<2;for(let I=0;I<d;I++,O+=4){let j=b[I],H=1-j,z=H*D,K=j*D,Z=H*L,R=j*L,q=y[I],G=x[I],S=V+q,B=V+G,ie=N+q,ae=N+G,se=c[S+3],$=c[B+3],Q=c[ie+3],X=c[ae+3];if(se===255&&$===255&&Q===255&&X===255){let F=c[S]*z+c[B]*K+c[ie]*Z+c[ae]*R,oe=c[S+1]*z+c[B+1]*K+c[ie+1]*Z+c[ae+1]*R,J=c[S+2]*z+c[B+2]*K+c[ie+2]*Z+c[ae+2]*R;f[O]=F+.5|0,f[O+1]=oe+.5|0,f[O+2]=J+.5|0,f[O+3]=255}else{let F=z*se,oe=K*$,J=Z*Q,ce=R*X,xe=F+oe+J+ce;if(xe>0){let ke=1-xe/255,g=(c[S]*F+c[B]*oe+c[ie]*J+c[ae]*ce)/255,v=(c[S+1]*F+c[B+1]*oe+c[ie+1]*J+c[ae+1]*ce)/255,W=(c[S+2]*F+c[B+2]*oe+c[ie+2]*J+c[ae+2]*ce)/255;f[O]=g+f[O]*ke+.5|0,f[O+1]=v+f[O+1]*ke+.5|0,f[O+2]=W+f[O+2]*ke+.5|0}f[O+3]=255}}}}function co(e,t,r,n,i,s,o=10){let a=Math.max(0,r),l=Math.max(0,n),c=Math.min(e.width,r+i),f=Math.min(e.height,n+s);if($r&&t){for(let p=l;p<f;p++){let h=Math.floor((p-n)/o),m=p*e.width;for(let y=a;y<c;){let x=Math.floor((y-r)/o),b=Math.min(c,r+(x+1)*o);t.fill((h+x&1)===0?4294110956:4293058268,m+y,m+b),y=b}}return}for(let u=l;u<f;u++){let d=Math.floor((u-n)/o);for(let p=a;p<c;p++){let h=(d+Math.floor((p-r)/o)&1)===0?236:220,m=u*e.width+p<<2;e.data[m]=h,e.data[m+1]=h+2,e.data[m+2]=h+6,e.data[m+3]=255}}}function Ml(e){let t=0,r=0;for(let n=0;n<16;n++)for(let i=0;i<16;i++){let s=(n*16+i)*3;if(i+1<16){let o=s+3;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}if(n+1<16){let o=s+48;t+=Math.abs(e[s]-e[o])+Math.abs(e[s+1]-e[o+1])+Math.abs(e[s+2]-e[o+2]),r+=3}}return r>0?t/r:0}function Ll(e,t=3){if(!e||e.length<=1)return{frames:e||[],heroIndex:0,hasMotion:!1};let r=e.map(h=>Nn(h)),n=r.map(Ml),i=Math.max(...n),s=e.map((h,m)=>{let y=Number(h.stepMad||0),x=Math.max(1,Number(h.dwellRatio||1)),b=i>=6&&n[m]<3?.05:1;return 1/(1+Math.max(0,y-2.2)*.14)*Math.min(2.6,Math.sqrt(x))*b}),o=0;if(n[0]<3&&i>=6){let h=Math.min(6,i*.45),m=n.findIndex(y=>y>=h);m>0&&(o=m)}let a=0,l=o===0?1:0,c=-1;for(let h=0;h<e.length;h++){if(h===o)continue;let m=Dr(r[o],r[h],{shiftRange:0}),y=m.globalRgbMad+m.peakBlockMad*.5;y>a&&(a=y);let x=y*s[h];x>c&&(c=x,l=h)}if(a<4.5){let h=o,m=-1;for(let y=0;y<e.length;y++){let x=n[y]*s[y];x>m&&(m=x,h=y)}return{frames:[e[h]],heroIndex:0,hasMotion:!1}}let f=[o,l],u=Math.min(t,e.length);for(;f.length<u;){let h=-1,m=-1,y=0;for(let x=0;x<e.length;x++){if(f.includes(x))continue;let b=1/0;for(let C of f){let k=Dr(r[C],r[x],{shiftRange:0}),A=k.globalRgbMad+k.peakBlockMad*.4;A<b&&(b=A)}let w=b*s[x];w>m&&(m=w,y=b,h=x)}if(h===-1||y<3.6)break;f.push(h)}f.sort((h,m)=>h-m);let d=0,p=-1;for(let h=0;h<f.length;h++){let m=f[h],y=n[m]*s[m];y>p&&(p=y,d=h)}return{frames:f.map(h=>e[h]),heroIndex:d,hasMotion:!0}}function Fr(e,t,r,n,i,s,o,a,l){co(e,t,i,s,o,a,l.tile),oo(e,t,i,s,o,a,1,l.borderR??148,l.borderG??163,l.borderB??184),ao(e,r,i+l.padX,s+l.padTop,o-l.padX*2,a-l.padTop-l.padX),Re(e,t,i+2,s+2,l.pillW,l.pillH,l.pillBgR??15,l.pillBgG??23,l.pillBgB??42,255),jr(e,t,`F${n+1}`,i+l.pillTextX,s+l.pillTextY,1,248,250,252),l.drawArrow&&jr(e,t,">",i+o+2,s+Math.floor((a-l.arrowOff)/2),2,244,63,94)}function lo(e,{cellSize:t=400,cols:r=4,pad:n=16}={}){let i=[],s=[];for(let y of e){let x=null;try{x=Un(y.buffer,{maxGifSamples:4,densePeaks:!0})}catch{let b=Ve(y.buffer);if(b==="webp"){s.push(y);continue}if(b==="gif")try{x=Un(y.buffer,{maxGifSamples:1,densePeaks:!1,salvageFirstFrame:!0})}catch{}}if(x)if(x.samples.length>0){let b=x.animated?Ll(x.samples,3):{frames:[x.samples[0]],heroIndex:0,hasMotion:!1};x.samples=b.frames;let w=b.heroIndex||0;i.push({...y,decoded:x,displayFrames:b.frames,heroIndex:w,heroFrame:b.frames[w]||b.frames[0]||null,hasMotion:b.hasMotion})}else Ve(y.buffer)==="webp"&&s.push(y)}if(i.length===0)return{pngBuffer:null,sheetItems:[],directItems:s};let o=Math.min(r,i.length),a=Math.ceil(i.length/o),l=38,c=Math.max(240,t),f=Math.round(c*.94)+l,u=n+o*(c+n),d=n+a*(f+n),p=new Rr.PNG({width:u,height:d}),h=$r&&p.data.byteOffset%4===0?new Uint32Array(p.data.buffer,p.data.byteOffset,p.data.byteLength>>2):null;return Re(p,h,0,0,u,d,241,245,249,255),i.forEach((y,x)=>{let b=x+1;y.cellNumber=b;let w=n+x%o*(c+n),C=n+Math.floor(x/o)*(f+n);Re(p,h,w,C,c,f,255,255,255,255),oo(p,h,w,C,c,f,2,203,213,225),Re(p,h,w+2,C+2,c-4,l-2,248,250,252,255),Re(p,h,w+2,C+l,c-4,1,226,232,240,255);let k=`#${b}`;Re(p,h,w+8,C+6,k.length*18+14,26,37,99,235,255),jr(p,h,k,w+15,C+9,3,255,255,255);let A=y.displayFrames||y.decoded.samples,_=!!(y.hasMotion&&A.length>1),E=w+8,P=C+l+7,L=c-16,D=f-l-14;if(_){let V=A.length>=3?"GIF 1>2>3":"GIF 1>2",N=V.length*12+12;Re(p,h,w+c-N-8,C+7,N,24,219,39,119,255),jr(p,h,V,w+c-N-2,C+12,2,255,255,255),Re(p,h,E,P,L,D,30,41,59,255);for(let q=E+8;q<E+L-10;q+=18)Re(p,h,q,P+3,8,5,226,232,240,255),Re(p,h,q,P+D-8,8,5,226,232,240,255);let O=E+6,I=P+12,j=L-12,H=D-24,z=Math.min(A.length-1,Math.max(0,Number(y.heroIndex||0))),K=A[z]||A[0];if((K&&K.height>0?K.width/K.height:1.5)<1.32){let G=Math.max(76,Math.round((j-8)*.285)),S=j-G-8,B=O+S+8;Fr(p,h,K,z,O,I,S,H,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let ie=8,ae=Math.floor((H-ie*(A.length-1))/A.length);A.forEach((se,$)=>{let Q=$===z,X=I+$*(ae+ie);if(Fr(p,h,se,$,B,X,G,ae,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:Q?217:15,pillBgG:Q?119:23,pillBgB:Q?6:42,borderR:Q?245:148,borderG:Q?158:163,borderB:Q?11:184,drawArrow:!1}),$<A.length-1){let F=B+Math.floor(G/2),oe=X+ae+2;Re(p,h,F-4,oe,9,2,248,250,252,255),Re(p,h,F-2,oe+2,5,2,248,250,252,255),Re(p,h,F,oe+4,1,1,248,250,252,255)}})}else{let G=Math.round((H-8)*.64),S=I+G+8,B=Math.max(48,H-G-8);Fr(p,h,K,z,O,I,j,G,{tile:8,padX:2,padTop:2,pillW:22,pillH:13,pillTextX:5,pillTextY:5,pillBgR:217,pillBgG:119,pillBgB:6,borderR:245,borderG:158,borderB:11,drawArrow:!1});let ie=12,ae=Math.floor((j-ie*(A.length-1))/A.length);A.forEach((se,$)=>{let Q=$===z;Fr(p,h,se,$,O+$*(ae+ie),S,ae,B,{tile:6,padX:1,padTop:1,pillW:20,pillH:12,pillTextX:4,pillTextY:5,pillBgR:Q?217:15,pillBgG:Q?119:23,pillBgB:Q?6:42,borderR:Q?245:148,borderG:Q?158:163,borderB:Q?11:184,arrowOff:12,drawArrow:$<A.length-1})})}}else co(p,h,E,P,L,D,10),ao(p,A[0],E+4,P+4,L-8,D-8)}),{pngBuffer:Rr.PNG.sync.write(p,{colorType:2,inputHasAlpha:!0,filterType:4,deflateLevel:6}),sheetItems:i,directItems:s}}import nf from"node:crypto";import qe from"node:fs";import Oe from"node:path";import{createRequire as Pl}from"module";var Ol=Pl("/"),Ht,Bl,Dl;try{Ht=Ol("worker_threads"),Bl=Ht.Worker,Dl=Ht.isMarkedAsUntransferable}catch{}var Te=Uint8Array,We=Uint16Array,Xn=Int32Array,Gr=new Te([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hr=new Te([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Hn=new Te([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),mo=function(e,t){for(var r=new We(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var i=new Xn(r[30]),n=1;n<30;++n)for(var s=r[n];s<r[n+1];++s)i[s]=s-r[n]<<5|n;return{b:r,r:i}},Ht=mo(Gr,2),yo=Ht.b,Wn=Ht.r;yo[28]=258,Wn[258]=28;var bo=mo(Hr,0),Nl=bo.b,fo=bo.r,qn=new We(32768);for(Ae=0;Ae<32768;++Ae)dt=(Ae&43690)>>1|(Ae&21845)<<1,dt=(dt&52428)>>2|(dt&13107)<<2,dt=(dt&61680)>>4|(dt&3855)<<4,qn[Ae]=((dt&65280)>>8|(dt&255)<<8)>>1;var dt,Ae,at=(function(e,t,r){for(var n=e.length,i=0,s=new We(t);i<n;++i)e[i]&&++s[e[i]-1];var o=new We(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(r){a=new We(1<<t);var l=15-t;for(i=0;i<n;++i)if(e[i])for(var c=i<<4|e[i],f=t-e[i],u=o[e[i]-1]++<<f,d=u|(1<<f)-1;u<=d;++u)a[qn[u]>>l]=c}else for(a=new We(n),i=0;i<n;++i)e[i]&&(a[i]=qn[o[e[i]-1]++]>>15-e[i]);return a}),kt=new Te(288);for(Ae=0;Ae<144;++Ae)kt[Ae]=8;var Ae;for(Ae=144;Ae<256;++Ae)kt[Ae]=9;var Ae;for(Ae=256;Ae<280;++Ae)kt[Ae]=7;var Ae;for(Ae=280;Ae<288;++Ae)kt[Ae]=8;var Ae,ar=new Te(32);for(Ae=0;Ae<32;++Ae)ar[Ae]=5;var Ae,Fl=at(kt,9,0),Rl=at(kt,9,1),Ul=at(ar,5,0),jl=at(ar,5,1),jn=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},rt=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(t&7)&r},$n=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(t&7)},Jn=function(e){return(e+7)/8|0},Wt=function(e,t,r){return(t==null||t<0)&&(t=0),(r==null||r>e.length)&&(r=e.length),new Te(e.subarray(t,r))};var $l=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Pe=function(e,t,r){var n=new Error(t||$l[e]);if(n.code=e,Error.captureStackTrace&&Error.captureStackTrace(n,Pe),!r)throw n;return n},zl=function(e,t,r,n){var i=e.length,s=n?n.length:0,o=i*8,a=!r,l=t.i,c=a||l!=2,f=t.f||0,u=t.p||0,d=t.b||0,p=t.l,h=t.d,m=t.m,y=t.n;if(!i||f&&!p)return a?new Te(0):r.subarray(0,t.b||0);a&&(r=new Te(i*3));var x=function(X){var F=r.length;if(X>F){var oe=new Te(Math.max(F*2,X));oe.set(r),r=oe}};do{if(!p){f=rt(e,u,1);var b=rt(e,u+1,3);if(u+=3,b)if(b==1)p=Rl,h=jl,m=9,y=5;else if(b==2){var A=rt(e,u,31)+257,_=rt(e,u+10,15)+4,E=A+rt(e,u+5,31)+1;u+=14;for(var P=new Te(E),L=new Te(19),D=0;D<_;++D)L[Hn[D]]=rt(e,u+D*3,7);u+=_*3;for(var V=jn(L),N=(1<<V)-1,O=at(L,V,1),D=0;D<E;){var I=O[rt(e,u,N)];u+=I&15;var w=I>>4;if(w<16)P[D++]=w;else{var j=0,H=0;for(w==16?(H=3+rt(e,u,3),u+=2,j=P[D-1]):w==17?(H=3+rt(e,u,7),u+=3):w==18&&(H=11+rt(e,u,127),u+=7);H--;)P[D++]=j}}var z=P.subarray(0,A),K=P.subarray(A);m=jn(z),y=jn(K),p=at(z,m,1),h=at(K,y,1)}else Pe(1);else{var w=Jn(u)+4,C=e[w-4]|e[w-3]<<8,k=w+C;if(k>i){l&&Pe(0);break}c&&x(d+C),r.set(e.subarray(w,Math.min(k,w+r.length-d)),d),t.b=d+=C,t.p=u=k*8,t.f=f;continue}if(u>o){l&&Pe(0);break}}c&&x(d+131072);for(var Z=(1<<m)-1,R=(1<<y)-1,q=u;;q=u){var j=p[$n(e,u)&Z],G=j>>4;if(u+=j&15,u>o){l&&Pe(0);break}if(j||Pe(2),G<256)r[d++]=G;else if(G==256){q=u,p=null;break}else{var S=G-254;if(G>264){var D=G-257,B=Gr[D];S=rt(e,u,(1<<B)-1)+yo[D],u+=B}var ie=h[$n(e,u)&R],ae=ie>>4;ie||Pe(3),u+=ie&15;var K=Nl[ae];if(ae>3){var B=Hr[ae];K+=$n(e,u)&(1<<B)-1,u+=B}if(u>o){l&&Pe(0);break}c&&x(d+131072);var se=d+S;if(d<K){var $=s-K,Q=Math.min(K,se);for($+d<0&&Pe(3);d<Q;++d)r[d]=n[$+d]}for(;d<se;++d)r[d]=r[d-K]}}t.l=p,t.p=q,t.b=d,t.f=f,p&&(f=1,t.m=m,t.d=h,t.n=y)}while(!f&&(c||d<r.length));return d!=r.length&&a?Wt(r,0,d):r.subarray(0,d)},ht=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8},ir=function(e,t,r){r<<=t&7;var n=t/8|0;e[n]|=r,e[n+1]|=r>>8,e[n+2]|=r>>16},zn=function(e,t){for(var r=[],n=0;n<e.length;++n)e[n]&&r.push({s:n,f:e[n]});var i=r.length,s=r.slice();if(i<=1){var o=i&&r[0].s,a=new Te(o+1);return a[o]=1,{t:a,l:1}}r.sort(function(A,_){return A.f-_.f}),r.push({s:-1,f:25001});var l=r[0],c=r[1],f=0,u=1,d=2;for(r[0]={s:-1,f:l.f+c.f,l,r:c};u!=i-1;)l=r[r[f].f<r[d].f?f++:d++],c=r[f!=u&&r[f].f<r[d].f?f++:d++],r[u++]={s:-1,f:l.f+c.f,l,r:c};for(var p=s[0].s,n=1;n<i;++n)s[n].s>p&&(p=s[n].s);var h=new We(p+1),m=Yn(r[u-1],h,0);if(m>t){var n=0,y=0,x=m-t,b=1<<x;for(s.sort(function(_,E){return h[E.s]-h[_.s]||_.f-E.f});n<i;++n){var w=s[n].s;if(h[w]>t)y+=b-(1<<m-h[w]),h[w]=t;else break}for(y>>=x;y>0;){var C=s[n].s;h[C]<t?y-=1<<t-h[C]++-1:++n}for(;n>=0&&y;--n){var k=s[n].s;h[k]==t&&(--h[k],++y)}m=t}return{t:new Te(h),l:m}},Yn=function(e,t,r){return e.s==-1?Math.max(Yn(e.l,t,r+1),Yn(e.r,t,r+1)):t[e.s]=r},uo=function(e){for(var t=e.length;t&&!e[--t];);for(var r=new We(++t),n=0,i=e[0],s=1,o=function(l){r[n++]=l},a=1;a<=t;++a)if(e[a]==i&&a!=t)++s;else{if(!i&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(i),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(i);s=1,i=e[a]}return{c:r.subarray(0,n),n:t}},sr=function(e,t){for(var r=0,n=0;n<t.length;++n)r+=e[n]*t[n];return r},xo=function(e,t,r){var n=r.length,i=Jn(t+2);e[i]=n,e[i+1]=n>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var s=0;s<n;++s)e[i+s+4]=r[s];return(i+4+n)*8},ho=function(e,t,r,n,i,s,o,a,l,c,f){ht(t,f++,r),++i[256];for(var u=zn(i,15),d=u.t,p=u.l,h=zn(s,15),m=h.t,y=h.l,x=uo(d),b=x.c,w=x.n,C=uo(m),k=C.c,A=C.n,_=new We(19),E=0;E<b.length;++E)++_[b[E]&31];for(var E=0;E<k.length;++E)++_[k[E]&31];for(var P=zn(_,7),L=P.t,D=P.l,V=19;V>4&&!L[Hn[V-1]];--V);var N=c+5<<3,O=sr(i,kt)+sr(s,ar)+o,I=sr(i,d)+sr(s,m)+o+14+3*V+sr(_,L)+2*_[16]+3*_[17]+7*_[18];if(l>=0&&N<=O&&N<=I)return xo(t,f,e.subarray(l,l+c));var j,H,z,K;if(ht(t,f,1+(I<O)),f+=2,I<O){j=at(d,p,0),H=d,z=at(m,y,0),K=m;var Z=at(L,D,0);ht(t,f,w-257),ht(t,f+5,A-1),ht(t,f+10,V-4),f+=14;for(var E=0;E<V;++E)ht(t,f+3*E,L[Hn[E]]);f+=3*V;for(var R=[b,k],q=0;q<2;++q)for(var G=R[q],E=0;E<G.length;++E){var S=G[E]&31;ht(t,f,Z[S]),f+=L[S],S>15&&(ht(t,f,G[E]>>5&127),f+=G[E]>>12)}}else j=Fl,H=kt,z=Ul,K=ar;for(var E=0;E<a;++E){var B=n[E];if(B>255){var S=B>>18&31;ir(t,f,j[S+257]),f+=H[S+257],S>7&&(ht(t,f,B>>23&31),f+=Gr[S]);var ie=B&31;ir(t,f,z[ie]),f+=K[ie],ie>3&&(ir(t,f,B>>5&8191),f+=Hr[ie])}else ir(t,f,j[B]),f+=H[B]}return ir(t,f,j[256]),f+H[256]},Gl=new Xn([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),or=new Te(0),Hl=function(e,t,r,n,i,s){var o=s.z==null?e.length:s.z,a=new Te(n+o+5*(1+Math.ceil(o/7e3))+i),l=a.subarray(n,a.length-i),c=s.l,f=(s.r||0)&7,u=s.w||0;if(t){f&&(l[0]=s.r>>3);for(var d=Gl[t-1],p=d>>13,h=d&8191,m=(1<<r)-1,y=s.p||new We(32768),x=s.h||new We(m+1),b=Math.ceil(r/3),w=2*b,C=function(ce){return(e[ce]^e[ce+1]<<b^e[ce+2]<<w)&m},k=new Xn(25e3),A=new We(288),_=new We(32),E=0,P=0,L=s.i||0,D=0,V=u;L+2<o;++L){var N=C(L),O=L&32767,I=x[N];if(y[O]=I,x[N]=O,u<=L){var j=o-L;if((E>7e3||D>24576)&&(j>423||!c)){f=ho(e,l,0,k,A,_,P,D,V,L-V,f),D=E=P=0,V=L;for(var H=0;H<286;++H)A[H]=0;for(var H=0;H<30;++H)_[H]=0}var z=2,K=0,Z=h,R=O-I&32767;if(j>2&&N==C(L-R))for(var q=Math.min(p,j)-1,G=Math.min(32767,L),S=Math.min(258,j);R<=G&&--Z&&O!=I;){if(e[L+z]==e[L+z-R]){for(var B=0;B<S&&e[L+B]==e[L+B-R];++B);if(B>z){if(z=B,K=R,B>q)break;for(var ie=Math.min(R,B-2),ae=0,H=0;H<ie;++H){var se=L-R+H&32767,$=y[se],Q=se-$&32767;Q>ae&&(ae=Q,I=se)}}}O=I,I=y[O],R+=O-I&32767}if(K){k[D++]=268435456|Wn[z]<<18|fo[K];var X=Wn[z]&31,F=fo[K]&31;P+=Gr[X]+Hr[F],++A[257+X],++_[F],u=L+z,++E}else k[D++]=e[L],++A[e[L]]}}for(L=Math.max(L,u);L<o;++L)k[D++]=e[L],++A[e[L]];f=ho(e,l,c,k,A,_,P,D,V,L-V,f),c||(s.r=f&7|l[f/8|0]<<3,f-=7,s.h=x,s.p=y,s.i=L)}else{for(var oe=Math.max(o,u+c),L=u;L<oe;L+=65535){var J=L+65535;J>=o&&(l[f/8|0]=c,J=o),f=xo(l,f+1,e.subarray(L,J))}s.i=o}return Wt(a,0,n+Jn(f)+i)},Wl=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var r=t,n=9;--n;)r=(r&1&&-306674912)^r>>>1;e[t]=r}return e})(),ql=function(){var e=-1;return{p:function(t){for(var r=e,n=0;n<t.length;++n)r=Wl[r&255^t[n]]^r>>>8;e=r},d:function(){return~e}}};var Yl=function(e,t,r,n,i){if(!i&&(i={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new Te(s.length+e.length);o.set(s),o.set(e,s.length),e=o,i.w=s.length}return Hl(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,r,n,i)},Zn=function(e,t){var r={};for(var n in e)r[n]=e[n];for(var n in t)r[n]=t[n];return r};var Gt=function(e,t){return e[t]|e[t+1]<<8},Lt=function(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0},Gn=function(e,t){return Lt(e,t)+Lt(e,t+4)*4294967296},Ne=function(e,t,r){for(;r;++t)e[t]=r,r>>>=8},St=function(e,t,r){for(;r;++t)r-=e[t]=r%256,r/=256};function Kl(e,t){return Yl(e,t||{},0,0)}var Vl=(function(){function e(t,r){typeof t=="function"&&(r=t,t={}),this.ondata=r;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new Te(32768),this.p=new Te(0),n&&this.o.set(n)}return e.prototype.e=function(t){if(this.ondata||Pe(5),this.d&&Pe(4),!this.p.length)this.p=t;else if(t.length){var r=new Te(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}},e.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,n=zl(this.p,this.s,this.o);if(this.ondata(Wt(n,r,this.s.b),this.d),this.o=new Te(n.buffer,n.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new Te(524288)),this.o.set(i),this.s.b=32768}this.p=Wt(this.p,this.s.p/8|0),this.s.p&=7},e.prototype.push=function(t,r){this.e(t),this.c(r)},e})();var wo=function(e,t,r,n){for(var i in e){var s=e[i],o=t+i,a=n;Array.isArray(s)&&(a=Zn(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?r[o]=[s,a]:(r[o+="/"]=[new Te(0),a],wo(s,o,r,n))}},po=typeof TextEncoder<"u"&&new TextEncoder,Kn=typeof TextDecoder<"u"&&new TextDecoder,Xl=0;try{Kn.decode(or,{stream:!0}),Xl=1}catch{}var Jl=function(e){for(var t="",r=0;;){var n=e[r++],i=(n>127)+(n>223)+(n>239);if(r+i>e.length)return{s:t,r:Wt(e,r-1)};i?i==3?(n=((n&15)<<18|(e[r++]&63)<<12|(e[r++]&63)<<6|e[r++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|e[r++]&63):t+=String.fromCharCode((n&15)<<12|(e[r++]&63)<<6|e[r++]&63):t+=String.fromCharCode(n)}};function zr(e,t){if(t){for(var r=new Te(e.length),n=0;n<e.length;++n)r[n]=e.charCodeAt(n);return r}if(po)return po.encode(e);for(var i=e.length,s=new Te(e.length+(e.length>>1)),o=0,a=function(f){s[o++]=f},n=0;n<i;++n){if(o+5>s.length){var l=new Te(o+8+(i-n<<1));l.set(s),s=l}var c=e.charCodeAt(n);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|e.charCodeAt(++n)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return Wt(s,0,o)}function cr(e,t){if(t){for(var r="",n=0;n<e.length;n+=16384)r+=String.fromCharCode.apply(null,e.subarray(n,n+16384));return r}else{if(Kn)return Kn.decode(e);var i=Jl(e),s=i.s,r=i.r;return r.length&&Pe(8),s}}var Zl=function(e,t,r){return t?cr(e):r?r(e):cr(e,!0)},Ql=function(e){return new Date((e>>25)+1980,(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(e&31)<<1)};var ef=function(e,t,r,n,i,s){var o=n==4294967295,a=i==4294967295,l=s==4294967295,c=t+r,f=o+a+l;if(f){for(;t+4<c;t+=4+Gt(e,t+2))if(Gt(e,t)==1)return[o?Gn(e,t+4+8*a):n,a?Gn(e,t+4):i,l?Gn(e,t+4+8*(a+o)):s,1]}return[n,i,s,0]},vo=function(e){var t=0;if(e)for(var r in e){var n=e[r].length;t+=n+4}return t>65535&&Pe(9),t},Vn=function(e,t,r){return Math.max(e,t,r)>4294967295?r<0?20:28:0},go=function(e,t,r,n,i,s,o,a){var l=n.length,c=a&&a.length,f=r.extra,u=r.size;f&&f[1]&&Pe(9),Ne(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=r.os),e[t]=20,t+=2,e[t++]=r.flag<<1|(s<0&&8),e[t++]=i&&8,e[t++]=r.compression,e[t++]=r.compression>>8;var d=new Date(r.mtime==null?Date.now():r.mtime),p=d.getFullYear()-1980;if((p<0||p>119)&&Pe(10),Ne(e,t,p<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),t+=4,s>=0){var h=Vn(u,s,o);if(h){var m=new Te(h-4);f=Zn(f||{},{1:m}),St(m,0,u),St(m,8,s),o>=0&&(St(m,16,o),o=4294967295),u=s=4294967295}Ne(e,t,r.crc),Ne(e,t+4,s),Ne(e,t+8,u)}Ne(e,t+12,l),Ne(e,t+14,vo(f)),t+=16,o>=0&&(Ne(e,t,c),Ne(e,t+6,r.attrs),Ne(e,t+10,o),t+=14),e.set(n,t),t+=l;for(var y in f){var x=f[y],b=x.length;Ne(e,t,+y),Ne(e,t+2,b),e.set(x,t+4),t+=4+b}return c&&(e.set(a,t),t+=c),t},tf=function(e,t){return e>65535||t>4294967295?98:22},rf=function(e,t,r,n,i,s){(n>65535||s>4294967295)&&(Ne(e,t,101075792),e[t+4]=44,e[t+12]=e[t+14]=45,St(e,t+24,n),St(e,t+32,n),St(e,t+40,i),St(e,t+48,s),Ne(e,t+56,117853008),St(e,t+64,t+r),e[t+72]=1,n=65535,i=s=4294967295,t+=76),Ne(e,t,101010256),Ne(e,t+8,n),Ne(e,t+10,n),Ne(e,t+12,i),Ne(e,t+16,s)};function So(e,t){t||(t={});var r=Object.create(null),n=[];wo(e,"",r,t);var i=0,s=0;for(var o in r){var a=r[o],l=a[0],c=a[1],f=c.level==0?0:8,u=zr(o),d=u.length,p=c.comment,h=p&&zr(p),m=h?h.length:0,y=vo(c.extra);d>65535&&Pe(11),m>65535&&Pe(15);var x=f?Kl(l,c):l,b=x.length,w=ql();w.p(l),n.push(Zn(c,{size:l.length,crc:w.d(),c:x,f:u,m:h,u:d!=o.length||h&&p.length!=m,o:i,compression:f}));var C=30+d+y+Vn(l.length,b,-1)+b;s+=C+46+d+y+Vn(l.length,b,i)+m,i+=C}for(var k=new Te(s+tf(n.length,i)),A=i,_=s-i,E=0;E<n.length;++E){var u=n[E];k.set(u.c,go(k,u.o,u,u.f,u.u,u.c.length,-1)),i=go(k,i,u,u.f,u.u,u.c.length,u.o,u.m)}return rf(k,i,0,n.length,_,A),k}var Qn=(function(){function e(){}return e.prototype.push=function(t,r){this.ondata(null,t,r)},e.compression=0,e})();var ko=(function(){function e(){var t=this;this.i=new Vl(function(r,n){t.ondata(null,r,n)})}return e.prototype.push=function(t,r){try{this.i.push(t,r)}catch(n){this.ondata(n,null,null)}},e.compression=8,e})();var Eo=(function(){function e(t){this.onfile=t,this.k=[[]],this.o={0:Qn},this.c=0,this.p=or}return e.prototype.push=function(t,r){var n=this;for(this.onfile||Pe(5),this.p||Pe(4);;)if(this.c>0){var i=Math.min(this.c,t.length),s=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(i),!t.length)break}else{var o=0,a=0,l=void 0,c=void 0;this.p.length?t.length?(c=new Te(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var f=c.length,u=this.c,d=u&&this.d,p=function(){var x=Lt(c,a);if(x==67324752){o=1,l=a,h.d=null,h.c=0;var b=Gt(c,a+6),w=Gt(c,a+8),C=b&2048,k=b&8,A=Gt(c,a+26),_=Gt(c,a+28);if(f>a+30+A+_){var E=[];h.k[1]=h.k[0],h.k[0]=E,o=2;var P=Ql(Lt(c,a+10)),L=Lt(c,a+18),D=Lt(c,a+22),V=Zl(c.subarray(a+30,a+=30+A),C,h.filenameDecoder),N=ef(c,a,_,L,D,0),O=N[0],I=N[1],j=N[3];k&&(O=-1-j),a+=_,h.c=O;var H,z={name:V,compression:w,mtime:P,start:function(){if(z.ondata||Pe(5),!O)z.ondata(null,or,!0);else{var K=n.o[w];K||z.ondata(Pe(14,"unknown compression type "+w,1),null,null),H=O<0?new K(V):new K(V,O,I),H.ondata=function(G,S,B){z.ondata(G,S,B)};for(var Z=0,R=E;Z<R.length;Z++){var q=R[Z];H.push(q,!1)}n.k[0]==E&&n.c?n.d=H:H.push(or,!0)}},terminate:function(){H&&H.terminate&&H.terminate()}};O>=0&&(z.size=O,z.originalSize=I),h.onfile(z)}return"break"}else if(u){if(x==134695760)return l=a+=12+(u==-2&&8),o=3,h.c=0,"break";if(x==33639248)return l=a,o=3,h.c=0,"break"}},h=this;a<f-4;++a){var m=p();if(m==="break")break}if(this.p=or,u<0){var y=o?c.subarray(0,l-12-(u==-2&&8)-(Lt(c,l-16)==134695760&&4)):c.subarray(0,a);d?d.push(y,!!o):this.k[+(o==2)].push(y)}if(t=c.subarray(a),o<2){this.p=t;break}}r&&(this.c&&Pe(13),this.p=null)},e.prototype.register=function(t){this.o[t.compression]=t},e})();var Ao="agy-stickers/1",Co=new Set([".png",".jpg",".jpeg",".gif",".webp"]);function To(e){let t=String(e||"").replace(/\\/g,"/").replace(/^\/+/,"");if(!t||t.includes("..")||/^[a-zA-Z]:/.test(t))throw new Error(`Invalid archive path: ${e}`);return t}function sf(e){let t=String(e||"").split("/").filter(Boolean);if(t.length===0||t.some(n=>n==="__MACOSX"||n.startsWith(".")))return!0;let r=t[t.length-1].toLowerCase();return r==="thumbs.db"||r==="ehthumbs.db"||r==="desktop.ini"}function Wr(e){let t=Oe.resolve(String(e||"")),r=[],n=t;for(;;)try{let i=qe.realpathSync(n);return r.length>0?Oe.join(i,...r.reverse()):i}catch{let i=Oe.dirname(n);if(i===n)return t;r.push(Oe.basename(n)),n=i}}function qr(e){let t=Oe.resolve(String(e||""));return process.platform==="win32"||process.platform==="darwin"?t.toLowerCase():t}function _o(e,t){let r=qr(e),n=qr(t);if(r===n)return!0;let i=Oe.sep,s=n.endsWith(i)?n:n+i;return r.startsWith(s)}var of=new Set(["library.json","usage-state.json","fingerprints.json","desktop-state.json",".library.lock",".usage.lock",".sidecar-lease.json"]);function af(e,t){let r=String(t??"").trim();if(!r)throw new Error("Export pack path cannot be empty");let n=Oe.resolve(r),i=Wr(n),s=Wr(e.dataDir),o=Wr(e.mediaDir),a=Wr(e.batchesDir);if(_o(i,o)||_o(i,a))throw new Error(`Refusing to export pack inside protected library media/batches directory: ${n}`);if(qr(Oe.dirname(i))===qr(s)&&of.has(Oe.basename(i).toLowerCase()))throw new Error(`Refusing to overwrite protected library core file: ${n}`);if(Oe.extname(n).toLowerCase()!==".zip")throw new Error(`Export pack path must have a .zip extension: ${n}`);let l=!1;try{qe.lstatSync(n),l=!0}catch(c){if(c?.code!=="ENOENT")throw c}if(l)throw new Error(`Refusing to overwrite existing file: ${n}`);return n}function cf(e,t){qe.mkdirSync(Oe.dirname(e),{recursive:!0});let r=null;try{r=qe.openSync(e,"wx")}catch(n){throw n?.code==="EEXIST"?new Error(`Refusing to overwrite existing file: ${e}`):n}try{let n=0;for(;n<t.length;){let i=qe.writeSync(r,t,n,t.length-n);if(i<=0)throw new Error("Failed to write complete export archive");n+=i}}catch(n){try{qe.closeSync(r)}catch{}r=null;try{qe.unlinkSync(e)}catch{}throw n}finally{if(r!==null)try{qe.closeSync(r)}catch{}}}function Io(e,{includePerceptual:t=!0,thresholds:r=Nr}={}){let n=e.listAll({fresh:!0}),i=t?e.readFingerprints():{},s={},o=!1,a=new Br([],r);for(let l of n){if(!e.hasLiveMedia(l))continue;if(!t){a.add(null,l.hash);continue}let c=i[l.hash];if(!c&&l.hash&&l.ext&&l.ext!=="webp")try{let f=Mt(e.readMediaBytes(l),{includeFingerprint:!0,fullGifKeyframes:!1});f.fingerprint&&(c=f.fingerprint,i[l.hash]=c,s[l.hash]=c,o=!0)}catch{}!c&&l.dhash&&(c={dhash:l.dhash,aspect:l.height>0?Math.round(l.width/l.height*1e3):0,animated:!!l.animated,frameCount:1,fullKeyframes:!l.animated,grids:[]}),a.add(c,l.hash,l.animated?()=>e.readMediaBytes(l):null)}if(o)try{Be(e.lockPath,()=>{let l=new Set(e.listAll({fresh:!0}).map(u=>u.hash).filter(Boolean)),c=e.readFingerprints(),f=!1;for(let[u,d]of Object.entries(s))l.has(u)&&!c[u]&&(c[u]=d,f=!0);f&&e.writeFingerprints(c)})}catch{}return a}function Mo(e,t,{dedupePerceptual:r=!0,...n}={}){if(!Ve(t)||t.length>yt)return{status:"unsupported"};let s=Ct(t);if(e.hasExactHash(s))return{status:"exact_dup",hash:s};let o=Mt(t,{includeFingerprint:!0,fullGifKeyframes:!1});return!o.width||!o.height?{status:"unsupported"}:r&&o.fingerprint&&e.findDuplicate(o.fingerprint,s,{getCandidateBuffer:()=>t,upgradeGifFp:l=>Mt(l,{includeFingerprint:!0,fullGifKeyframes:!0}).fingerprint}).duplicate?{status:"perceptual_dup"}:(e.add(o.fingerprint,s,o.animated?()=>t:null),{status:"ok",entry:{category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0,dedupeByHash:!0,autoRename:!0,...n,buffer:t,hash:s,meta:o}})}function Lo(e,t,r,n=!1){e.status==="ok"?(n&&e.entry.pendingTag&&t.pendingTag++,r.push(e.entry)):e.status==="exact_dup"?(t.skippedDuplicate++,t.skippedExact++):e.status==="perceptual_dup"?(t.skippedDuplicate++,t.skippedPerceptual++):t.skippedUnsupported++}function Po(e,{outPath:t}={}){let r=t!=null&&String(t).trim()!==""?af(e,t):null,n=e.listAll();if(n.length===0)throw new Error("Library is empty; add at least one sticker first");if(n.length>bt)throw new Error(`A pack can contain at most ${bt} stickers`);let i={},s=[],o=0;n.forEach((f,u)=>{let d=e.readMediaBytes(f);if(o+=d.length,o>ft-1024*1024)throw new Error(`Pack size exceeds limit (${Math.round(ft/1024/1024)} MiB)`);let p=`media/${u}.${f.ext}`;i[p]=new Uint8Array(d.buffer,d.byteOffset,d.byteLength);let h=Qe(f.aiPolicy);s.push({name:f.name,category:f.category,keywords:f.keywords,...f.lore?{lore:f.lore}:{},...h!=="normal"?{aiPolicy:h}:{},annotated:!!f.annotated,pendingTag:!!f.pendingTag,file:p})}),i["manifest.json"]=zr(JSON.stringify({format:Ao,exportedAt:new Date().toISOString(),count:s.length,stickers:s},null,2));let a=Buffer.from(So(i,{level:6})),l=nf.createHash("sha256").update(a).digest("hex").slice(0,12);if(r)return cf(r,a),{path:r,count:s.length,bytes:a.length};let c=Oe.join(e.exportsDir,`agy-stickers-${l}.zip`);return Le(c,a),{path:c,count:s.length,bytes:a.length}}function lf(e,{maxEntries:t=bt+5,maxTotalBytes:r=ft*2,maxEntryBytes:n=yt,maxRawEntries:i=Math.max(t*8,4096)}={}){let s=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),o=Object.create(null),a=0,l=0,c=0,f=0,u=new Eo(p=>{if(++l>i)throw new Error(`Too many entries in pack (limit ${bt})`);let h=String(p.name||"");if(h.endsWith("/"))return;let m=To(h),y=sf(m);if(!y&&++a>t)throw new Error(`Too many entries in pack (limit ${bt})`);let b=m==="manifest.json"||m.endsWith("/manifest.json")?Math.min(n,4*1024*1024):n;if(typeof p.originalSize=="number"&&p.originalSize>=0){if(p.originalSize>b)throw new Error(`${m} exceeds per-image size limit`);if(c+=p.originalSize,c>r)throw new Error("Uncompressed pack size exceeds safety limit")}let w=y?null:[],C=0;p.ondata=(k,A,_)=>{if(k)throw k;if(A&&A.byteLength>0){if(C+=A.byteLength,f+=A.byteLength,C>b)throw new Error(`${m} exceeds per-image size limit`);if(f>r)throw new Error("Uncompressed pack size exceeds safety limit");w&&w.push(A)}_&&w&&(o[m]=w.length===1?w[0]:new Uint8Array(Buffer.concat(w)))},p.start()});u.register(ko),u.register(Qn);let d=65536;for(let p=0;p<s.length;p+=d){let h=Math.min(s.length,p+d);u.push(s.subarray(p,h),h>=s.length)}return o}function ff(e){if(Object.hasOwn(e,"manifest.json"))return{prefix:"",parsed:JSON.parse(cr(e["manifest.json"]))};let t=Object.keys(e),r=t.filter(o=>o.endsWith("/manifest.json"));if(r.length!==1)return null;let[n]=r,i=Oe.posix.dirname(n)+"/";if(!t.every(o=>o.startsWith(i)))return null;let s;try{s=JSON.parse(cr(e[n]))}catch{return null}return s?.format===Ao?{prefix:i,parsed:s}:null}function Oo(e,t,{dedupePerceptual:r=!1}={}){if(!Buffer.isBuffer(t)||t.length===0)throw new Error("Pack archive is empty");if(t.length>ft)throw new Error(`Pack archive is too large (limit ${Math.round(ft/1024/1024)} MiB)`);let n=lf(t),i=d=>String(d||"").replace(/[\x00-\x1f\x7f]+/g," ").trim(),s=[],o=[],a=ff(n);if(a){let{prefix:d,parsed:p}=a;if(!p||typeof p!="object"||!Array.isArray(p.stickers))throw new Error("Invalid pack manifest: stickers must be an array");if(p.stickers.length>bt)throw new Error(`Pack manifest exceeds limit (${bt} stickers)`);for(let h of p.stickers){if(!h||typeof h!="object"||Array.isArray(h)){s.push("Skipped invalid non-object manifest entry");continue}o.push({rel:d+To(h.file),name:i(h.name),category:i(h.category)||"\u65E5\u5E38\u53CD\u5E94",keywords:i(h.keywords),lore:mt(h.lore),aiPolicy:h.aiPolicy!==void 0&&pt(h.aiPolicy)?Qe(h.aiPolicy):void 0,annotated:!!h.annotated,pendingTag:h.pendingTag!==void 0?!!h.pendingTag:!i(h.keywords)})}}else o=Object.keys(n).filter(d=>Co.has(Oe.extname(d).toLowerCase())).map(d=>({rel:d,name:`untagged_${Oe.parse(d).name.slice(0,18)}`,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",annotated:!1,pendingTag:!0}));let l=Io(e,{includePerceptual:r}),c=[],f={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0};for(let d of o)try{let p=Object.hasOwn(n,d.rel)?n[d.rel]:null;if(!p)throw new Error(`Missing image file ${d.rel}`);let h=Buffer.from(p.buffer,p.byteOffset,p.byteLength);if(h.length>yt)throw new Error(`${d.rel} exceeds per-image size limit`);let m=Mo(l,h,{dedupePerceptual:r,name:d.name||Oe.parse(d.rel).name,category:d.category,keywords:d.keywords,...d.lore?{lore:d.lore}:{},...d.aiPolicy?{aiPolicy:d.aiPolicy}:{},annotated:d.annotated,pendingTag:d.pendingTag});Lo(m,f,c,!0),m.status==="unsupported"&&s.push(`${d.rel}: unsupported or corrupted image`)}catch(p){s.push(p.message)}let u=e.addStickersBatch(c);return f.skippedDuplicate+=u.duplicates.length,s.push(...u.errors),{added:u.added.length,...u.repaired>0?{repaired:u.repaired}:{},skippedDuplicate:f.skippedDuplicate,skippedExact:f.skippedExact,skippedPerceptual:f.skippedPerceptual,skippedUnsupported:f.skippedUnsupported,pendingTag:f.pendingTag,total:o.length,errors:s}}function Bo(e,t=!0,r=[]){for(let n of qe.readdirSync(e,{withFileTypes:!0})){if(n.name.startsWith("."))continue;let i=Oe.join(e,n.name);if(n.isDirectory())t&&Bo(i,!0,r);else if(n.isFile()){let s=Oe.extname(n.name).toLowerCase();(Co.has(s)||s==="")&&r.push(i)}}return r}function Do(e,t,{recursive:r=!0,dedupePerceptual:n=!0,limit:i=300}={}){let s=Oe.resolve(t);if(!qe.existsSync(s)||!qe.statSync(s).isDirectory())throw new Error(`Folder not found: ${s}`);let o=Bo(s,r),a=Io(e,{includePerceptual:n}),l=0,c={skippedDuplicate:0,skippedExact:0,skippedPerceptual:0,skippedUnsupported:0,pendingTag:0},f=[],u=[];for(let p of o){if(f.length>=i)break;l++;try{let h=qe.statSync(p);if(h.size===0||h.size>yt){c.skippedUnsupported++;continue}let m=qe.readFileSync(p),y=Oe.parse(p).name.replace(/^[0-9a-f]{16,}$/i,"").trim(),x=Mo(a,m,{dedupePerceptual:n,name:y?y.slice(0,20):`untagged_${f.length+1}`});Lo(x,c,f)}catch(h){u.push(`${Oe.basename(p)}: ${h.message}`)}}let d=e.addStickersBatch(f);return c.skippedDuplicate+=d.duplicates.length,u.push(...d.errors),{folder:s,folderHint:Oe.basename(s),scanned:l,added:d.added.length,...d.repaired>0?{repaired:d.repaired}:{},skippedDuplicate:c.skippedDuplicate,skippedExact:c.skippedExact,skippedPerceptual:c.skippedPerceptual,skippedUnsupported:c.skippedUnsupported,pendingTagTotal:e.stats().pendingTag,errors:u.slice(0,20)}}var uf="https://generativelanguage.googleapis.com/v1beta",df="https://api.openai.com/v1",hf=/^gemini-(?:1(?:\.\d+)?|2(?:\.[05])?)(?:-|$)/i,No=/thinking(?:Config|Level|Budget)?|unknown name\s*["']?thinking/i,pf=/unknown name\s*["']?thinking/i,lr=new Map,fr=new Set;function Fo(e,t){lr.size>=256&&!lr.has(e)&&lr.clear(),lr.set(e,!!t)}function gf(e,t){let r=`${e}|${String(t||"").toUpperCase()}`;fr.size>=512&&!fr.has(r)&&fr.clear(),fr.add(r)}function mf(e,t){let r=lr.get(t);if(r!==void 0)return r;let n=String(e||"").trim().replace(/^models\//i,"");return hf.test(n)?!1:/^gemini-/i.test(n)||/thinking/i.test(n)}function yf(e){let t;try{t=new URL(String(e||"").trim())}catch{throw new Error("Invalid API Base URL. Must be a valid https:// (or local loopback http://) URL.")}if(t.username||t.password)throw new Error("Base URL must not embed credentials (username/password).");if(t.search||t.hash)throw new Error("Base URL must not contain query parameters or URL fragments.");if(t.protocol==="https:"||t.protocol==="http:"&&nn(t.hostname))return t.href.replace(/\/+$/,"");throw new Error(`Unsupported Base URL "${t.protocol}//${t.host}". Remote endpoints must use https://; http:// is only allowed for localhost/127.0.0.1.`)}function jo(e,t){let r=String(e||"").trim();if(!r||r.length<t)return[];let n=[r];try{let i=encodeURIComponent(r);i&&i!==r&&n.push(i)}catch{}return n}function Et(e,t){let r=String(e||"");for(let n of jo(t,3))r=r.split(n).join("[REDACTED]");return r.slice(0,320)}function bf(e,t){let r=String(e||"").trim().replace(/\/+$/,"");try{let i=new URL(r);r=`${i.origin.toLowerCase()}${i.pathname.replace(/\/+$/,"")}`}catch{r=r.toLowerCase()}let n=String(t||"").trim().replace(/^models\//i,"").toLowerCase();return`${r}|${n}`}function Ro(e){try{return new URL(String(e||"").trim()).origin.toLowerCase()}catch{return""}}function xf(e,t){let r=String(e||"");return r?jo(t,4).some(n=>r.includes(n)):!1}function Yr(){let e=new Error("Tagging request cancelled");return e.name="AbortError",e}function Uo(e,t,r){let n=new Set([Ro(t)]);if(r.trim()){let i=Ro(r);i&&n.add(i)}return n.has(e)}function $o(e){return String(e??"").trim().toLowerCase()==="precision"?"precision":"fast"}function zo({provider:e="openai",keySource:t="auto",envKeyName:r="",apiKey:n,baseUrl:i,model:s,lang:o,mode:a,tagMode:l,batchSize:c,allowEmptyModel:f=!1}={}){let u=String(t||(r?"env":"auto")).trim().toLowerCase(),d=$o(a??l),p=d==="precision"?8:16;if(!["auto","manual","env","none"].includes(u))throw new Error(`Unsupported keySource "${t}". Use "manual", "env", "none", or "auto".`);let h=null;if((u==="env"||u==="auto"&&r)&&(h=Mi(r),!h))throw new Error(`Unsupported environment variable "${r}". Choose one of the recognized standard API key variables or paste a session key.`);let m=String(e||h?.provider||"openai").trim().toLowerCase();if(m!=="gemini"&&m!=="openai")throw new Error(`Unsupported protocol "${e}". Use "openai" (OpenAI-compatible) or "gemini" (Gemini native).`);let y=m==="gemini",x=h?.defaultBaseUrl||(y?uf:df),b=h?process.env[h.baseUrlEnv]||"":(y?process.env.GEMINI_BASE_URL:process.env.OPENAI_BASE_URL)||"",w=h?process.env[h.modelEnv]||"":(y?process.env.GEMINI_MODEL:process.env.OPENAI_MODEL)||"",C=yf(i||b||x),k=new URL(C),A=k.origin.toLowerCase(),_=nn(k.hostname),E="";if(u==="none"){if(!_)throw new Error(`Keyless mode is only allowed for local loopback endpoints (localhost / 127.0.0.1). Choose an API key source for ${k.host}.`)}else if(u==="manual"){if(E=String(n||"").trim(),!E&&!_)throw new Error(`Please paste a session API key for ${k.host}, or choose a detected environment variable.`)}else if(u==="env"||h){if(_)throw new Error(`Refusing to send environment variable ${h.envName} to a local loopback endpoint. Switch Key Source to "No Key (Local)".`);if(!Uo(A,h.defaultBaseUrl,b))throw new Error(`Refusing to send ${h.envName} to unrecognized host "${k.host}". Match the endpoint to ${new URL(h.defaultBaseUrl).host}, set ${h.baseUrlEnv}, or paste a manual session key.`);if(E=String(process.env[h.envName]||"").trim(),!E)throw new Error(`Environment variable ${h.envName} is empty or not set.`)}else{let N=(y?process.env.GEMINI_API_KEY:process.env.OPENAI_API_KEY)||"",O=!_&&Uo(A,x,b);if(E=String(n||"").trim()||(O?String(N).trim():""),!E&&!_)throw new Error(`Missing API key for ${k.host}. Provide a session-only key in Studio, pass --env-key <VAR>, or set ${y?"GEMINI_API_KEY":"OPENAI_API_KEY"}.`)}let P=String(s||(u==="env"||!i&&u==="auto"?w:"")||"").trim();if(!P&&!f)throw new Error("Model ID is required. Pass --model <model-id> or pick a multimodal vision model in Studio.");let D=c!=null&&c!==""&&typeof c!="boolean"?Number(c):NaN,V=Number.isFinite(D)&&D>=1?Math.max(1,Math.min(16,Math.floor(D))):p;return{provider:m,keySource:u,envKeyName:h?.envName||"",apiKey:E,baseUrl:C,model:P,lang:Ye(o),tagMode:d,batchSize:V}}function wf(e,t){let r=String(e??"");return r.length<=t?r:Array.from(r).slice(0,t).join("")}function Go(e){return wf(String(e??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),240)}function vf(e,{lang:t="en",mode:r="sheet",contextHint:n="",tagMode:i="fast"}={}){let s=t==="zh",o=$o(i)==="precision",a=Ii(t).join(s?"\u3001":", "),l=Go(n),c=e.map((u,d)=>{let p=r==="sheet"?`#${u.cellNumber}`:`Image ${d+1}`,h=!!(u.decoded?.animated??u.animated),m=u.decoded?.frameCount||0,y=h?s?` [GIF${m?`\xB7${m}f`:""}\xB7F1\u2192F3\u540C\u4E00\u4E3B\u89D2\u8FDE\u5E27]`:` [GIF${m?` ${m}f`:""}; F1->F3 one subject]`:"";return`${p} -> id="${u.id}"${y}`}).join(`
`);if(s){let u=[r==="sheet"?"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6807\u5B8C\u4E0B\u56FE\u6240\u6709\u84DD\u8272\u7F16\u53F7(#1,#2...)\u3002":"\u8868\u60C5\u5305\u6807\u6CE8\u5458\uFF1A\u6309\u5E8F\u6807\u6CE8\u6BCF\u5F20\u56FE\u3002","1. \u7C89\u8272\u300CGIF 1>2>3\u300D/\u300CGIF 1>2\u300D\u683C\u5185\u91D1\u8272\u8FB9\u6846\u5927\u56FE(\u4E0A\u65B9\u6216\u5DE6\u4FA7)\u662F\u76F8\u90BB\u8FDE\u5E27\u7684\u9AD8\u6E05\u4E3B\u5E27\u653E\u5927\uFF0C\u6574\u683C\u540C\u5C5E\u540C\u4E00\u52A8\u56FE\u7EDD\u4E0D\u6570\u6210\u591A\u7269\u4F53\uFF0C\u517C\u770B\u5927\u4E3B\u5E27\u4E94\u5B98\u7EC6\u8282\u4E0E F1\u2192F3 \u52A8\u4F5C\u548C\u5B57\u5E55\u6F14\u53D8\u3002","2. \u8BA4\u4EBA/\u8BA4\u89D2\u8272\u4F18\u5148\uFF1A\u51FA\u73B0\u53EF\u8FA8\u8BC6\u7684\u771F\u5B9E\u4EBA\u7269(\u660E\u661F/\u6B4C\u624B/\u7231\u8C46/\u4E3B\u64AD/\u9009\u624B)\u3001\u52A8\u6F2B\u6216\u6E38\u620F\u89D2\u8272\u3001\u865A\u62DF\u4E3B\u64AD\u3001\u5F71\u89C6\u5267\u540D\u573A\u9762\u6216\u70ED\u6897\u539F\u578B\u65F6\uFF0C\u52A1\u5FC5\u5C06\u51C6\u786E\u59D3\u540D/\u89D2\u8272\u540D/\u4F5C\u54C1\u540D\u5199\u5165 name \u6216 keywords\uFF08\u6709\u5B57\u5E55\u6216\u5DF2\u8BA4\u51FA\u5267\u540D\u4E5F\u7EDD\u4E0D\u53EA\u6284\u5B57\uFF0C\u5FC5\u8865\u5177\u4F53\u4EBA\u7269/\u89D2\u8272\u540D\u4E0E\u51FA\u5904\uFF09\uFF1B\u771F\u4EBA\u649E\u8138\u65E0\u961F\u670D/\u5267\u96C6\u94C1\u8BC1\u65F6\u5B81\u5199\u6218\u961F/\u4F5C\u54C1\u540D+\u5916\u8C8C\uFF0C\u4E25\u7981\u5F20\u51A0\u674E\u6234\u9519\u8BA4\u4ED6\u4EBA\u6216\u865A\u62DF\u4E3B\u64AD\u3002",`3. name: 3~8\u5B57\u4E2D\u6587\u6697\u53F7(\u65E0\u6807\u70B9\u3001\u7981\u5199\u201C\u4E09\u5E27/\u62FC\u56FE/\u80F6\u7247\u201D\u3001\u6279\u5185\u4E0D\u91CD\u540D)\uFF1Bcategory \u5355\u9009: ${a}\u3002`,"4. keywords: 6~10\u4E2A\u7A7A\u683C\u8BCD=\u4EBA\u7269/\u4E3B\u4F53+\u52A8\u4F5C/\u5B57+\u804A\u5929\u89E6\u53D1\u8BCD\uFF08\u7981\u5199\u201C\u52A8\u56FE/GIF/\u9759\u6001\u56FE/\u8868\u60C5\u5305\u201D\u7B49\u683C\u5F0F\u5E9F\u8BCD\uFF09\uFF1B\u82E5\u5C5E\u77E5\u540D\u70ED\u6897\uFF0C\u52A1\u5FC5\u8865\u51652~4\u4E2A\u804A\u5929\u5E38\u7528\u63A5\u6897\u53E3\u5934\u7985/\u5BF9\u6697\u53F7\u77ED\u8BCD/\u539F\u53F0\u8BCD\u3002","5. lore(\u9009\u586B\uFF0C\u226418\u5B57\uFF1B\u666E\u901A\u56FE\u6216\u62FF\u4E0D\u51C6\u5FC5\u7559\u7A7A\u4E25\u7981\u778E\u7F16): \u4EC5\u9AD8\u7F6E\u4FE1\u8BA4\u51FA\u77E5\u540D\u6897/\u7279\u5B9A\u8BED\u5883\u65F6\u586B\u5199\u7B80\u6D01\u63D0\u793A(\u5982\u201C\u81EA\u5632\u8BA4\u9519\u7528\u201D\u201C\u719F\u4EBA\u8C03\u4F83\xB7\u770B\u573A\u5408\u201D)\u3002",'6. risk(\u9009\u586B\uFF0C\u9ED8\u8BA4"safe"\uFF0C\u4ECE\u5BBD\u4E0D\u6EE5\u62E6): \u81EA\u5632\u9ED1\u8272\u5E7D\u9ED8/\u5938\u5F20\u5410\u69FD/\u4E2D\u4E8C\u62BD\u8C61/\u666E\u901A\u6076\u641E\u4E00\u5F8B\u7701\u7565\uFF1B\u4EC5\u73B0\u5B9E\u4EC7\u6068/\u79CD\u65CF\u5730\u57DF\u6B67\u89C6/\u9488\u5BF9\u5177\u4F53\u771F\u4EBA\u7684\u6076\u6027\u4EBA\u8EAB\u653B\u51FB\u586B"high"\uFF1B\u4EC5\u6D89\u6027\u53D6\u5411\u654F\u611F/\u6307\u540D\u7C89\u9ED1\u5F15\u6218/\u771F\u707E\u7978\u5730\u72F1\u6897\u586B"edgy"\u3002'];return o&&u.push("[\u7CBE\u51C6\u6A21\u5F0F] \u672C\u6279\u5DF2\u5207\u6362\u9AD8\u6E05\u5927\u683C\u5E03\u5C40\uFF1A\u8BF7\u7EC6\u770B\u6BCF\u683C\u4E94\u5B98\u7279\u5F81\u3001\u670D\u9970/\u961F\u670D\u3001\u80CC\u666F\u9053\u5177\u3001\u89D2\u843D\u6C34\u5370\u4E0E\u5FAE\u5C0F\u5B57\u5E55\uFF0C\u5C3D\u91CF\u7ED9\u51FA\u7CBE\u786E\u7684\u4EBA\u7269/\u89D2\u8272/\u4F5C\u54C1\u540D\u4E0E\u9AD8\u9891\u63A5\u6897\u8BCD\uFF1B\u62FF\u4E0D\u51C6\u65F6\u4F9D\u7136\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\uFF0C\u7EDD\u4E0D\u76F2\u731C\u9519\u8BA4\u3002"),l&&u.push(`[\u4E00\u6B21\u6027\u5708\u5B50\u53C2\u8003] ${l}\u3002\u8BF7\u79EF\u6781\u5728\u8BE5\u5708\u5B50\u8303\u56F4\u5185\u8FA8\u8BA4\u7279\u5F81\u543B\u5408\u7684\u4EBA\u7269\u3001\u89D2\u8272\u4E0E\u5708\u5185\u6897\u5E76\u5199\u5165\u51C6\u786E\u540D\u5B57\uFF1B\u540C\u65F6\u5B88\u4F4F\u53CD\u951A\u70B9\u7EA2\u7EBF\uFF1A\u4EC5\u5BF9\u660E\u663E\u65E0\u5173\u6216\u4EC5\u5916\u89C2\u7565\u4F3C\u7684\u6DF7\u5165\u56FE/\u8DEF\u4EBA\u4FDD\u6301\u5BA2\u89C2\u63CF\u8FF0\u5E76\u7559\u7A7Alore\uFF0C\u4E25\u7981\u786C\u5957\u9519\u8BA4\u3002`),u.push(c,'\u4EC5\u8F93\u51FAJSON\u6570\u7EC4(\u666E\u901A\u5B89\u5168\u56FE\u53EF\u7701\u7565lore\u4E0Erisk)\uFF1A[{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),u.join(`
`)}let f=[r==="sheet"?"Tag every numbered meme cell (#1, #2...) in this contact sheet.":"Tag each meme image in order.",'1. Pink "GIF 1>2>3" / "GIF 1>2" cells show a gold-bordered enlarged Hero keyframe (top or left) beside the chronological F1->F3 strip\u2014all ONE animated subject (never count multiples); use the Hero frame for crisp faces/text and the strip for motion & caption punchlines.',"2. Identity-first: whenever a cell depicts a recognizable real person (celebrity/idol/streamer/athlete/pro), anime/game character, VTuber, film/TV scene, or known meme, put their accurate name/character/source in name or keywords (never merely copy on-screen captions or stop at only the show name\u2014include the character/actor/figure too); when live-action faces look similar without matching jersey/show proof, prefer team/show + objective appearance rather than misattributing a teammate or VTuber.",`3. name: 2-4 word cue (no colons/punctuation, never "filmstrip/grid/frames", unique); category (one of): ${a}.`,'4. keywords: 6-10 space-separated words (person/subject + emotion/text + chat slang; never waste slots on format filler like "gif/animated"; for known memes, include 2-4 real reply catchphrases or iconic quote words people type in chat).','5. lore (optional, <=35 chars; OMIT for ordinary memes or when unsure\u2014never hallucinate): only for high-confidence memes/subtext, write a concise context cue (e.g., "self-roast apology", "banter only").','6. risk (optional, default "safe" \u2014 pragmatic, never over-block): keep self-deprecating dark humor, exaggerated roasting/venting, absurd banter, and ordinary parody as default ("safe"); use "high" strictly for hate speech/racism/extremism/slurs/malicious personal attacks, and "edgy" ONLY for sensitive orientation/identity jabs, targeted fandom flamebait, or real-tragedy gallows humor.'];return o&&f.push("[Precision mode] Higher-resolution cells provided: inspect faces, jerseys/costumes, props, watermarks, and tiny captions carefully for accurate person/character/source names and real chat slang; stay objective whenever uncertain rather than misattributing."),l&&f.push(`[One-time circle hint] ${l}. Actively identify matching figures, characters, and subculture memes within this circle and put accurate names in name/keywords; uphold ANTI-ANCHORING RULE: NEVER force-fit lookalikes (similar glasses/build), other figures, or ordinary memes\u2014tag them objectively and omit lore.`),f.push(c,'Return ONLY JSON array (omit lore & risk for ordinary safe memes): [{"id":"...","name":"...","category":"...","keywords":"...","lore":"","risk":"safe"}]'),f.join(`
`)}function Ho(e){let t=String(e||"").trim(),r=s=>{let o=s.trim(),a=o.indexOf("["),l=o.lastIndexOf("]");if(a===-1||l===-1||l<=a)return{found:!1,parsed:null};try{let u=JSON.parse(o.slice(a,l+1));if(Array.isArray(u))return{found:!0,parsed:u}}catch{}let c=/\[\s*\{/g,f;for(;(f=c.exec(o))!==null;){let u=0,d=!1,p=!1;for(let h=f.index;h<o.length;h++){let m=o[h];if(d){p?p=!1:m==="\\"?p=!0:m==='"'&&(d=!1);continue}if(m==='"')d=!0;else if(m==="[")u++;else if(m==="]"&&(u--,u===0)){try{let y=JSON.parse(o.slice(f.index,h+1));if(Array.isArray(y))return{found:!0,parsed:y}}catch{}break}}}return{found:!0,parsed:null}},n=!1;for(let s of t.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)){let o=r(s[1]);if(o.parsed)return o.parsed;o.found&&(n=!0)}let i=r(t);if(i.parsed)return i.parsed;throw i.found||n?new Error("Model response contained malformed JSON"):new Error("Model response did not contain a valid JSON array")}function Kr(){return{inputTokens:0,outputTokens:0,totalTokens:0,apiCalls:0}}function Wo(e,t){t&&(e.inputTokens+=Number(t.inputTokens||0),e.outputTokens+=Number(t.outputTokens||0),e.totalTokens+=Number(t.totalTokens||0),e.apiCalls+=Number(t.apiCalls||0))}async function Sf(e,t,r){let n=typeof e.text=="function"?await e.text():"";if(n)try{return JSON.parse(n)}catch{throw new Error(`${t} returned invalid JSON: ${Et(n,r)}`)}if(typeof e.json=="function")try{return await e.json()}catch(i){throw new Error(`${t} JSON parse failed: ${Et(i?.message||i,r)}`)}throw new Error(`${t} returned an empty response body`)}async function ur({url:e,method:t="POST",headers:r,body:n,label:i,apiKey:s,fetchImpl:o=fetch,signal:a}){let l;try{l=await o(e,{method:t,headers:r,redirect:"error",signal:a,...n!==void 0?{body:JSON.stringify(n)}:{}})}catch(c){throw a?.aborted||c?.name==="AbortError"?Yr():new Error(`${i} request failed: ${Et(c?.message||c,s)}`)}if(!l.ok){let c=typeof l.text=="function"?await l.text():"",f=new Error(`${i} HTTP ${l.status}: ${Et(c,s)}`);throw f.status=l.status,f.rawBody=c,f}return Sf(l,i,s)}async function kf({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,thinkingLevel:s="LOW",fetchImpl:o=fetch,signal:a}){let l=String(t||"").trim().replace(/^models\//i,"");if(!l)throw new Error("Model ID is required.");let c=String(i||"").trim().replace(/\/+$/,""),f=`${c}/models/${encodeURIComponent(l)}:generateContent`,u=[{text:r},...n.map(L=>({inline_data:{mime_type:L.mimeType,data:L.base64}}))],d={"Content-Type":"application/json",...e?{"x-goog-api-key":e}:{}},p=bf(c,l),h=mf(l,p),m=String(s||"LOW").toUpperCase(),y=m==="MEDIUM"&&fr.has(`${p}|MEDIUM`)?"LOW":m,x={temperature:.2,responseMimeType:"application/json",...h?{thinkingConfig:{thinkingLevel:y}}:{}},b,w=1;try{b=await ur({url:f,headers:d,body:{contents:[{parts:u}],generationConfig:x},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(L){let D=L?.rawBody||L?.message||"";if(h&&L?.status===400&&No.test(D)&&!a?.aborted)if(y==="MEDIUM"&&!pf.test(D)){gf(p,"MEDIUM"),x.thinkingConfig={thinkingLevel:"LOW"},w=2;try{b=await ur({url:f,headers:d,body:{contents:[{parts:u}],generationConfig:x},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a})}catch(V){let N=V?.rawBody||V?.message||"";if(V?.status===400&&No.test(N)&&!a?.aborted)delete x.thinkingConfig,w=3,b=await ur({url:f,headers:d,body:{contents:[{parts:u}],generationConfig:x},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),Fo(p,!1);else throw V}}else delete x.thinkingConfig,w=2,b=await ur({url:f,headers:d,body:{contents:[{parts:u}],generationConfig:x},label:"Gemini API",apiKey:e,fetchImpl:o,signal:a}),Fo(p,!1);else throw L}let k=(b?.candidates?.[0]?.content?.parts||[]).filter(L=>!L?.thought).map(L=>L?.text||"").join(""),A=b?.usageMetadata||{},_=Number(A.promptTokenCount||0),E=Number(A.candidatesTokenCount||0)+Number(A.thoughtsTokenCount||0),P;try{P=Ho(k)}catch(L){throw new Error(`Gemini API output parse failed: ${Et(L?.message||L,e)}`)}return{items:P,usage:{inputTokens:_,outputTokens:E,totalTokens:Number(A.totalTokenCount||_+E),apiCalls:w}}}async function Ef({apiKey:e,model:t,prompt:r,images:n,baseUrl:i,fetchImpl:s=fetch,signal:o}){let a=`${i}/chat/completions`,l={"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},c=[{type:"text",text:r},...n.map(x=>({type:"image_url",image_url:{url:`data:${x.mimeType};base64,${x.base64}`}}))],f=await ur({url:a,headers:l,body:{model:t,temperature:.2,messages:[{role:"user",content:c}]},label:"OpenAI-compatible API",apiKey:e,fetchImpl:s,signal:o}),u=f?.choices?.[0]?.message?.content,d=Array.isArray(u)?u.map(x=>typeof x=="string"?x:x?.text||"").join(""):String(u||""),p=f?.usage||{},h=Number(p.prompt_tokens||0),m=Number(p.completion_tokens||0),y;try{y=Ho(d)}catch(x){throw new Error(`OpenAI-compatible API output parse failed: ${Et(x?.message||x,e)}`)}return{items:y,usage:{inputTokens:h,outputTokens:m,totalTokens:Number(p.total_tokens||h+m),apiCalls:1}}}function _f(e,t,r){let n=[],i=[],s=new Set;for(let o of Array.isArray(e)?e:[]){if(!o||typeof o!="object")continue;let a=String(o.id||"").trim();if(!a||!t.has(a)||s.has(a))continue;if([a,o.name,o.category,o.keywords,o.lore,o.risk,o.aiPolicy,o.ai_policy].some(m=>xf(m,r))){i.push(`Sticker ${a}: rejected model output containing credential material`);continue}let l=String(o.name||"").trim(),c=String(o.keywords||"").trim();if(!l||!c){i.push(`Sticker ${a}: model omitted required name or keywords`);continue}let f=mt(o.lore,{stripPlaceholders:!0}),u=pn(o.risk),d=o.aiPolicy??o.ai_policy,p=d!==void 0&&pt(d)?Qe(d):"",h=p==="manual_only"||p==="dampen"?p:"";s.add(a),n.push({id:a,name:l,category:String(o.category||"").trim(),keywords:c,...f?{lore:f}:{},...u!=="safe"?{risk:u}:{},...h?{ai_policy:h}:{}})}return{accepted:n,rejectedErrors:i}}async function Af(e,t={}){let r=zo(t),n=Go(t.contextHint),i=t.fetchImpl||fetch,s=t.signal,o=e.listAll().filter(A=>A.pendingTag&&!A.annotated);if(o.length===0)return{done:!0,mode:r.tagMode,pendingBefore:0,processed:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Kr()};let a=o.slice(0,r.batchSize),l={},c=a.map(A=>(l[A.id]=A.updatedAt||"",{id:A.id,name:A.name,ext:A.ext,animated:!!A.animated,buffer:e.readMediaBytes(A)})),f=r.tagMode==="precision"?480:400,{pngBuffer:u,sheetItems:d,directItems:p}=lo(c,{cellSize:f,cols:4}),h=Kr(),m=[],y={manual_only:[],dampen:[]},x=0,b=r.provider==="gemini"?kf:Ef,w=r.tagMode==="precision"?"MEDIUM":"LOW",C=async(A,_,E)=>{let P=vf(A,{lang:r.lang,mode:E,contextHint:n,tagMode:r.tagMode}),L=await b({apiKey:r.apiKey,model:r.model,prompt:P,images:_,baseUrl:r.baseUrl,thinkingLevel:w,fetchImpl:i,signal:s});if(Wo(h,L.usage),s?.aborted){if(E==="direct")return m.push("Tagging cancelled before writing WebP batch"),!1;throw Yr()}let{accepted:D,rejectedErrors:V}=_f(L.items,new Set(A.map(N=>N.id)),r.apiKey);if(m.push(...V),D.length>0){let N=e.applyBatchTags(D,{markAnnotated:!1,onlyPending:!0,expectedUpdatedAt:l});x+=N.updated,m.push(...N.errors),N.safetyProtected?.manual_only?.length&&y.manual_only.push(...N.safetyProtected.manual_only),N.safetyProtected?.dampen?.length&&y.dampen.push(...N.safetyProtected.dampen)}return!0};if(u&&d.length>0){if(s?.aborted)throw Yr();await C(d,[{mimeType:"image/png",base64:u.toString("base64")}],"sheet")}for(let A=0;A<p.length;A+=8){if(s?.aborted){if(x>0){m.push("Tagging cancelled before remaining WebP items completed");break}throw Yr()}let _=p.slice(A,A+8),E=_.map(P=>({mimeType:dn(P.ext||"webp"),base64:P.buffer.toString("base64")}));try{if(!await C(_,E,"direct"))break}catch(P){if(x>0||h.apiCalls>0){m.push(Et(P?.message||P,r.apiKey));break}throw P}}let k=e.stats().pendingTag;return{done:k===0,mode:r.tagMode,pendingBefore:o.length,processed:a.length,updated:x,remainingPending:k,errors:m,safetyProtected:y,usage:h}}async function qo(e,t={}){let r=zo(t),n=typeof t.onProgress=="function"?t.onProgress:()=>{},i=e.listAll().filter(u=>u.pendingTag&&!u.annotated).length;if(i===0)return{mode:r.tagMode,totalPending:0,updated:0,remainingPending:0,errors:[],safetyProtected:{manual_only:[],dampen:[]},usage:Kr()};let s=Math.ceil(i/r.batchSize),o=0,a=0,l=[],c={manual_only:[],dampen:[]},f=Kr();for(let u=0;u<s+2;u++){let d=e.listAll().filter(h=>h.pendingTag&&!h.annotated).length;if(d===0)break;o++;let p=Math.min(r.batchSize,d);n({batch:o,totalBatches:s,count:p});try{let h=await Af(e,t);if(a+=h.updated,Wo(f,h.usage),l.push(...h.errors),h.safetyProtected?.manual_only?.length&&c.manual_only.push(...h.safetyProtected.manual_only),h.safetyProtected?.dampen?.length&&c.dampen.push(...h.safetyProtected.dampen),h.updated===0){h.errors.length===0&&l.push(`Batch ${o}: model returned 0 matching sticker IDs; stopping to prevent an infinite retry loop.`);break}if(h.errors.length>0&&h.remainingPending>0&&h.updated<p)break}catch(h){l.push(`Batch ${o}: ${Et(h?.message||h,r.apiKey)}`);break}}return{mode:r.tagMode,totalPending:i,updated:a,remainingPending:e.stats().pendingTag,errors:l,safetyProtected:c,usage:f}}import ii from"node:crypto";import ve from"node:fs";import Lf from"node:os";import nt from"node:path";import{execFileSync as oa,spawn as Pf}from"node:child_process";import Cf from"node:crypto";function Ko(e){if(!Buffer.isBuffer(e)||e.length<16)throw new Error("Invalid ASAR archive buffer");let t=e.readUInt32LE(0),r=e.readUInt32LE(4),n=e.readUInt32LE(8),i=e.readUInt32LE(12);if(t!==4||n+4!==r)throw new Error("ASAR header structure validation failed");let s=8+r;if(16+i>s||s>e.length)throw new Error("ASAR header length out of bounds");let o=JSON.parse(e.subarray(16,16+i).toString("utf8")),a=e.subarray(s);return{tree:o,payload:a}}function Vo(e,t){let r=String(t||"").replace(/\\/g,"/").replace(/^\/+/,"").split("/").filter(Boolean),n=e;for(let i of r){if(!n||!n.files||!Object.prototype.hasOwnProperty.call(n.files,i))return null;n=n.files[i]}return!n||n.offset===void 0||n.size===void 0?null:n}function Pt(e,t){let{tree:r,payload:n}=Ko(e),i=Vo(r,t);if(!i)throw new Error(`File not found in ASAR: ${t}`);let s=Number(i.offset),o=s+Number(i.size);if(s<0||o>n.length)throw new Error(`ASAR entry offset out of bounds: ${t}`);return Buffer.from(n.subarray(s,o))}function*Xo(e){for(let t of Object.values(e||{}))t&&t.files?yield*Xo(t.files):t&&t.offset!==void 0&&t.size!==void 0&&(yield t)}function Yo(e){return Cf.createHash("sha256").update(e).digest("hex")}function Tf(e,t){if(!e.integrity)return;let r=e.integrity;if(r.algorithm!=="SHA256"||!Number.isInteger(r.blockSize)||r.blockSize<=0)throw new Error(`Unsupported ASAR integrity algorithm: ${r.algorithm}`);let n=[];for(let i=0;i<t.length;i+=r.blockSize)n.push(Yo(t.subarray(i,Math.min(t.length,i+r.blockSize))));r.hash=Yo(t),r.blocks=n}function Jo(e,t){let{tree:r,payload:n}=Ko(e),i=new Map;for(let[p,h]of Object.entries(t||{})){let m=Vo(r,p);if(!m)throw new Error(`Target entry not found in ASAR: ${p}`);let y=Number(m.offset),x=y+Number(m.size);n.subarray(y,x).equals(h)||i.set(m,{start:y,end:x,data:Buffer.from(h)})}if(i.size===0)return Buffer.from(e);let s=Array.from(i.entries()).map(([p,h])=>({entry:p,...h})).sort((p,h)=>p.start-h.start),o=[],a=0;for(let p of s){if(p.start<a||p.end>n.length)throw new Error("ASAR file replacement ranges overlap or exceed payload");o.push(n.subarray(a,p.start)),o.push(p.data),a=p.end}o.push(n.subarray(a));let l=Buffer.concat(o);for(let p of Xo(r.files)){let h=Number(p.offset),m=h+Number(p.size),y=0;for(let x of s)if(h>=x.end)y+=x.data.length-(x.end-x.start);else if(h<x.end&&m>x.start&&p!==x.entry)throw new Error("ASAR entries share the same data range; aborting safely");if(p.offset=String(h+y),i.has(p)){let x=i.get(p).data;p.size=x.length,Tf(p,x)}}let c=Buffer.from(JSON.stringify(r),"utf8"),f=c.length+3&-4,u=Buffer.alloc(16);u.writeUInt32LE(4,0),u.writeUInt32LE(f+8,4),u.writeUInt32LE(f+4,8),u.writeUInt32LE(c.length,12);let d=Buffer.alloc(f-c.length);return Buffer.concat([u,c,d,l])}import qt from"node:fs";import ei from"node:os";import Ue from"node:path";import{execFileSync as If}from"node:child_process";var dr=`
/* AGY_STICKERS_MAIN_BEGIN_V1 */
`,hr=`
/* AGY_STICKERS_MAIN_END_V1 */
`,pr=`
/* AGY_STICKERS_PRELOAD_BEGIN_V1 */
`,gr=`
/* AGY_STICKERS_PRELOAD_END_V1 */
`;function Vr(e){let t=e||process.env.AGY_APP_ASAR,r=[];if(t){let n=Ue.resolve(t);qt.existsSync(n)&&qt.statSync(n).isDirectory()?r.push(Ue.join(n,"resources","app.asar"),Ue.join(n,"Contents","Resources","app.asar"),Ue.join(n,"app.asar")):r.push(n)}else if(process.platform==="win32"){let n=process.env.LOCALAPPDATA||Ue.join(ei.homedir(),"AppData","Local");r.push(Ue.join(n,"Programs","Antigravity","resources","app.asar"),Ue.join(n,"Programs","antigravity","resources","app.asar"),Ue.join("C:\\Program Files","Antigravity","resources","app.asar"))}else if(process.platform==="darwin")r.push("/Applications/Antigravity.app/Contents/Resources/app.asar",Ue.join(ei.homedir(),"Applications","Antigravity.app","Contents","Resources","app.asar"));else{try{let n=If("which",["antigravity"],{encoding:"utf8"}).trim();if(n){let i=Ue.dirname(qt.realpathSync(n));r.push(Ue.join(i,"resources","app.asar"),Ue.join(Ue.dirname(i),"resources","app.asar"))}}catch{}r.push("/usr/share/antigravity/resources/app.asar","/opt/antigravity/resources/app.asar","/opt/Antigravity/resources/app.asar",Ue.join(ei.homedir(),".local","share","antigravity","resources","app.asar"))}for(let n of r)if(Ue.basename(n).toLowerCase()==="app.asar"&&qt.existsSync(n)&&qt.statSync(n).isFile())return qt.realpathSync(n);throw new Error("Could not locate Antigravity app.asar automatically; pass --target <install-dir-or-asar-path>")}function mr(e){let t=Pt(e,"package.json").toString("utf8"),r=JSON.parse(t),n=String(r.main||"").replace(/^\.\//,"");if(r.name!=="antigravity"||!n)return{compatible:!1,reason:"Target app.asar is not a standard Antigravity desktop bundle"};let i=Pt(e,n),s=Ue.posix.join(Ue.posix.dirname(n),"preload.js"),o;try{o=Pt(e,s)}catch{return{compatible:!1,reason:`Preload entrypoint not found: ${s}`}}let a=i.toString("utf8"),l=o.toString("utf8");if(!/require\(\s*['"]electron['"]\s*\)/.test(a))return{compatible:!1,reason:"Electron module import not detected in main entrypoint"};if(!l.includes("ipcRenderer"))return{compatible:!1,reason:"ipcRenderer interface not detected in preload script"};let c=a.includes(dr.trim())&&a.includes(hr.trim()),f=l.includes(pr.trim())&&l.includes(gr.trim());return{compatible:!0,version:r.version||"unknown",mainEntry:n,preloadEntry:s,installed:c&&f,partial:c!==f}}function Zo({dataDir:e}){let r=`;(() => {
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

    let libCache = { mtimeMs: -1, size: -1, ino: -1, ctimeMs: -1, list: [], prefs: {}, valid: false };
    const mediaLru = new Map();
    let mediaLruBytes = 0;
    const MAX_LRU_BYTES = 48 * 1024 * 1024;
    const MAX_LRU_ITEMS = 512;

    function ensureLibraryCache() {
      try {
        const st = fs.statSync(indexPath);
        if (
          libCache.valid &&
          libCache.mtimeMs === st.mtimeMs &&
          libCache.size === st.size &&
          libCache.ino === st.ino &&
          libCache.ctimeMs === st.ctimeMs
        ) {
          return libCache;
        }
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
        libCache = { mtimeMs: st.mtimeMs, size: st.size, ino: st.ino, ctimeMs: st.ctimeMs, list, prefs, valid: true };
        return libCache;
      } catch (err) {
        if (err && err.code === 'ENOENT') {
          libCache = { mtimeMs: -1, size: -1, ino: -1, ctimeMs: -1, list: [], prefs: {}, valid: true };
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
          if (curr.mtimeMs !== prev.mtimeMs || curr.size !== prev.size || curr.ino !== prev.ino || curr.ctimeMs !== prev.ctimeMs) {
            if (!dirWatcher) attachDirWatcher();
            broadcastChange();
          }
        });
      } catch {}
    }
  } catch {}
})();`;return`${dr}${r}${hr}`}var Qo=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|\bdon'?t cry\b(?!-)|\bdon'?t be sad\b(?!-)|\bit'?s okay\b(?!-)|\bit'?s ok\b(?!-)|\bcheer up\b(?!-))/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|(?<!不|没|怎么|哪|岂)可以(?=(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*(?:$|[，,。.!！;；、~\s]))(?![^，。！!;\n]{0,12}[吗呢吧么?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|(?<!-)\bok\b(?!-)|(?<!-)\bokay\b(?!-)|(?<!-)\bnice\b(?!-)|(?<!-)\bgood\b(?!-)(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b(?!-)|(?<!-)\bfixed\b(?!-)|(?<!-)\bworks\b(?!-))/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b(?!-)|(?<!-)\bfire\b(?!-)|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b(?!-)|\bcinema\b)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function ea(e,t,r,n=5,i=null){if(!Array.isArray(t)||t.length===0)return null;let s=String(e||"").replace(/\u200B/g,""),o=s.trim();if(!o)return null;let a=s;if(s.includes("`")||s.includes("~")){let g=s.length,v=0,W="";for(;v<g;){if(v===0||s.charCodeAt(v-1)===10){let M=v;for(;M<g&&M-v<3&&s.charCodeAt(M)===32;)M++;let Y=M<g?s.charCodeAt(M):-1;if(Y===96||Y===126){let ee=0;for(;M+ee<g&&s.charCodeAt(M+ee)===Y;)ee++;if(ee>=3){let te=s.indexOf(`
`,M+ee),ne=!0;if(Y===96){let ge=te===-1?g:te;for(let T=M+ee;T<ge;T++)if(s.charCodeAt(T)===96){ne=!1;break}}if(ne){let ge=te===-1?g:te+1,T=-1;for(;ge<g;){let re=s.indexOf(`
`,ge),fe=re===-1?g:re,pe=ge;for(;pe<fe&&pe-ge<3&&s.charCodeAt(pe)===32;)pe++;let he=0;for(;pe+he<fe&&s.charCodeAt(pe+he)===Y;)he++;let ye=pe+he;for(;ye<fe&&(s.charCodeAt(ye)===32||s.charCodeAt(ye)===9||s.charCodeAt(ye)===13);)ye++;if(he>=ee&&ye===fe){T=re===-1?g:re+1;break}ge=re===-1?g:re+1}if(T===-1)return null;W+=" ",v=T;continue}}}}if(s.charCodeAt(v)===96){let M=0;for(;v+M<g&&s.charCodeAt(v+M)===96;)M++;let Y=v+M,ee=-1,te=!1;for(;Y<g;){if(s.charCodeAt(Y)===10){let ne=Y+1;for(;ne<g&&(s.charCodeAt(ne)===32||s.charCodeAt(ne)===9||s.charCodeAt(ne)===13);)ne++;if(ne<g&&s.charCodeAt(ne)===10){te=!0;break}}if(s.charCodeAt(Y)===96){let ne=0;for(;Y+ne<g&&s.charCodeAt(Y+ne)===96;)ne++;if(ne===M){ee=Y+ne;break}Y+=ne;continue}Y++}if(ee!==-1){W+=" ",v=ee;continue}if(!te)return null;W+=s.slice(v,v+M),v+=M;continue}W+=s[v++]}a=W}let l=new Set;for(let g=0;g<t.length;g++){let v=t[g]?._nameL??String(t[g]?.name||"").toLowerCase();v&&l.add(v)}let c=(g,v)=>{if(v<=0)return!0;let W=g[v-1];return/\s/.test(W)||W.charCodeAt(0)>127},f=(g,v)=>{if(!g||g.indexOf(":")===-1||l.size===0)return g;let W=g.length,U="",M=0;for(;M<W;){if(g.charCodeAt(M)!==58){let te=g.indexOf(":",M);if(te===-1){U+=g.slice(M);break}U+=g.slice(M,te),M=te;continue}let Y=-1,ee=Math.min(W,M+66);for(let te=M+1;te<ee;te++){let ne=g.charCodeAt(te);if(ne===10||ne===13)break;if(ne===58){Y=te;break}}if(Y>M+1&&c(g,M)){let te=g.slice(M+1,Y);if(Array.from(te).length<=32&&l.has(te.toLowerCase())){U+=v,M=Y+1;continue}}if(Y>M){U+=g.slice(M,Y),M=Y;continue}U+=":",M++}return U},u=s.match(/:([^:\s\r\n`]{1,36})$/);if(u&&Array.from(u[1]).length<=18){let g=s.length-u[0].length,v=g>0?s[g-1]:"",W=s.lastIndexOf(`
`,g-1)+1,U=s.slice(W,g),M=c(s,g),Y=/^[A-Za-z0-9_\u0080-\uFFFF]|^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(u[1]),ee=f(U,""),te=!1,ne=ee.lastIndexOf(":");if(ne>=0&&c(ee,ne)){let T=ee.slice(ne+1);T.length>0&&T.length<=64&&!/^\s/.test(T)&&Array.from(T).length<=32&&l.has(T.toLowerCase())&&(te=!0)}let ge=g>0&&!/\s/.test(v)&&te;if(M&&Y&&!ge){let T=u[1].toLowerCase(),re=[];for(let fe=0;fe<t.length;fe++){let pe=t[fe],he=pe._nameL??(pe.name||"").toLowerCase(),ye=pe._kwL??(pe.keywords||"").toLowerCase(),Ee=pe._loreL??(pe.lore||"").toLowerCase(),de=pe._catL??(pe.category||"").toLowerCase(),ue=0;he===T?ue+=160:he.startsWith(T)?ue+=95:he.includes(T)&&(ue+=65),ye.includes(T)&&(ue+=32),Ee&&Ee.includes(T)&&(ue+=26),de.includes(T)&&(ue+=20),ue>0&&(ue+=pe._boost??(pe.annotated?16:0)+(pe.pinned?14:0)+Math.min(8,pe.useCount||0),re.push({score:ue,sticker:pe}))}return re.sort((fe,pe)=>pe.score-fe.score),re.length===0?null:{mode:"colon",trigger:u[0],replaceLen:u[0].length,items:re.slice(0,n).map(fe=>fe.sticker)}}}let d=a.trim();if(/[\r\n]/.test(o)||d.length<2||d.length>48||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(d))return null;let p=d.replace(/\s+$/,"");if(p.endsWith(":")&&l.size>0){let g=p.lastIndexOf(":",p.length-2);if(g>=0&&p.length-2-g<=64&&c(p,g)){let v=p.slice(g+1,-1);if(v&&!/[\r\n]/.test(v)&&Array.from(v).length<=32&&l.has(v.toLowerCase()))return null}}let h=g=>g>=48&&g<=57||g>=97&&g<=122||g===95,m=g=>h(g)||g===45,y=g=>{for(let v=0;v<g.length;v++)if(g.charCodeAt(v)>127)return!1;return g.length>0},x=(g,v,W=!1)=>{let U=v.length;if(!g||!U||U>g.length)return-1;let M=h(v.charCodeAt(0)),Y=v.charCodeAt(U-1),ee=!1;if(h(Y))if(W)ee=!0;else if(!v.includes(" ")&&!v.includes("-"))ee=U<=3;else{let ne=0;for(let ge=U-1;ge>=0&&h(v.charCodeAt(ge));ge--)ne++;ee=ne<=3}let te=0;for(;te<=g.length-U;){let ne=g.indexOf(v,te);if(ne<0)return-1;let ge=!M||ne===0||!h(g.charCodeAt(ne-1)),T=!ee||ne+U>=g.length||!h(g.charCodeAt(ne+U));if(ge&&T)return ne;te=ne+1}return-1},b=(g,v)=>!g||!v?!1:y(v)?x(g,v)>=0?!0:v.includes(" ")?x(g,v.replace(/ /g,"-"))>=0:v.includes("-")?x(g,v.replace(/-/g," "))>=0:!1:g.includes(v),w=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/,C=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)){0,3}\s+$/i,k=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,A=(g,v)=>{if(v<=0)return!1;let W=g.slice(Math.max(0,v-40),v);return W?C.test(W)||w.test(W):!1},_=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),E=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),P=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),L=f(d," ").trim();if(!L)return null;let D=L.split(/[\r\n，,。.!！;；、]+/).map(g=>g.trim()).filter(Boolean),V=D[D.length-1]||L,N=V.replace(/^[\s:："'“”‘’()（）\[\]【】~～]+|[:：?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),O=N.toLowerCase();if(!O||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(O)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(O)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(O)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(O))return null;let I=O.split(/\s+/).filter(Boolean),j=I[I.length-1]||O,H=j;for(;H.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(H);)H=H.slice(0,-1);let z=new Set,K=[],Z=Array.isArray(r)?r:[],R=!1;for(let g=0;g<Z.length;g++){let v=Z[g];if(!v||!v.exclusive||!v.match)continue;if(v.match.exec(V)){R=!0;for(let U=0;U<v.expand.length;U++){let M=String(v.expand[U]||"").toLowerCase();(M.length>=2||M.length===1&&M.charCodeAt(0)>127)&&z.add(M)}break}}if(!R)for(let g=0;g<Z.length;g++){let v=Z[g];if(!v||v.exclusive||!v.match)continue;let W=v.match.exec(V);if(W&&!(!v.allowNegated&&A(V,W.index))){for(let U=0;U<v.expand.length;U++){let M=String(v.expand[U]||"").toLowerCase();(M.length>=2||M.length===1&&M.charCodeAt(0)>127)&&z.add(M)}if(Array.isArray(v.branches)&&v.branches.length>1)for(let U=0;U<v.branches.length;U++){let M=v.branches[U];if(Array.isArray(M)&&M.length>0){let Y=[];for(let ee=0;ee<M.length;ee++){let te=String(M[ee]||"").toLowerCase();(te.length>=2||te.length===1&&te.charCodeAt(0)>127)&&Y.push(te)}Y.length>0&&K.push(Y)}}}}if(!R&&i&&typeof i=="object"&&!Array.isArray(i)){let g=Object.entries(i),v=Math.min(g.length,64);for(let W=0;W<v;W++){let U=String(g[W][0]||"").trim(),M=g[W][1];if(!U||!Array.isArray(M)||M.length===0)continue;let Y=U.split("|").map(ne=>ne.trim().toLowerCase()).filter(Boolean),ee=!1;for(let ne=0;ne<Y.length;ne++){let ge=Y[ne];if(!ge)continue;let T=-1;if(y(ge)){let re=ge.length,fe=0;for(;fe<=O.length-re;){let pe=O.indexOf(ge,fe);if(pe<0)break;let he=pe===0||!m(O.charCodeAt(pe-1)),ye=pe+re>=O.length||!m(O.charCodeAt(pe+re));if(he&&ye){T=pe;break}fe=pe+1}}else T=O.indexOf(ge);if(T>=0&&!A(O,T)){ee=!0;break}}if(!ee)continue;if(M.some(ne=>Array.isArray(ne))){let ne=Math.min(M.length,8);for(let ge=0;ge<ne;ge++){let T=M[ge];if(!Array.isArray(T))continue;let re=[],fe=Math.min(T.length,12);for(let pe=0;pe<fe;pe++){let he=String(T[pe]||"").trim().toLowerCase();(he.length>=2||he.length===1&&he.charCodeAt(0)>127)&&(re.push(he),z.add(he))}re.length>0&&K.push(re)}}else{let ne=Math.min(M.length,24);for(let ge=0;ge<ne;ge++){let T=String(M[ge]||"").trim().toLowerCase();(T.length>=2||T.length===1&&T.charCodeAt(0)>127)&&z.add(T)}}}}if(!R&&z.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)\s+(?:(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(O)||/(?:^|[我你他她它咱这那也真都并还])(?:不是|并非)?(?:不怎么|不要|不太|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|难过|伤心|委屈|破防|急|慌|怕|累|困|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(H)))return null;let q=/(?:这样也?|那也?|这也?)?可以(?:[的了]?(?:吗|呢|吧|么)\s*[?？]*|\s*[?？]+)$/i.test(V),G=q||!/可以(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*$/.test(N),S=g=>G&&g==="\u53EF\u4EE5"||q&&/^(?:这样也?|那也?|这也?)?可以[的了]?$/.test(g),B=new Set,ie=g=>{let v=String(g||"").trim();v.length<2||v.length>24||S(v)||!v.includes(" ")&&(_.has(v)||E.has(v))||B.add(v)};if(R)O.length>=2&&O.length<=24&&ie(O);else{if(O.length>=2&&O.length<=24&&ie(O),I.length>=2){let g=[],v=0;for(let ee=0;ee<I.length;ee++){let te=O.indexOf(I[ee],v),ne=te>=0?te:v;g.push(ne),v=ne+I[ee].length}let W=-1;for(let ee=Math.max(0,I.length-5);ee<I.length;ee++)k.test(I[ee])&&(W=ee);if(I.length>=3){let ee=g[I.length-3];A(O,ee)||ie(I.slice(-3).join(" "))}let U=g[I.length-2];W!==I.length-3&&!A(O,U)&&ie(I.slice(-2).join(" "));let M=I[I.length-1],Y=g[I.length-1];M.length>=2&&W<0&&!A(O,Y)&&ie(M)}if(H!==j&&H.length>=2&&H.length<=24){let g=O.lastIndexOf(H);(g<0||!A(O,g))&&ie(H)}if(/[^\x00-\x7f]/.test(j)){let g=/[a-z0-9_]{2,}/g,v;for(;(v=g.exec(j))!==null;)!_.has(v[0])&&!A(j,v.index)&&ie(v[0])}}let ae=new Set,se=new Set;if(!R&&/[\u4e00-\u9fa5]/.test(H)){let g=Math.max(0,H.length-7),v=H.slice(g),W=v.length;if(W>=3){let U=v.slice(-3),M=g+W-3;/^[\u4e00-\u9fa5]{3}$/.test(U)&&!S(U)&&!B.has(U)&&!A(H,M)&&ae.add(U)}if(W>=2){let U=v.slice(-2),M=g+W-2;/^[\u4e00-\u9fa5]{2}$/.test(U)&&!E.has(U)&&!S(U)&&!B.has(U)&&!A(H,M)&&ae.add(U)}for(let U=0;U<=W-3;U++){let M=v.slice(U,U+3);/^[\u4e00-\u9fa5]{3}$/.test(M)&&!S(M)&&!B.has(M)&&!ae.has(M)&&!A(H,g+U)&&se.add(M)}for(let U=0;U<=W-2;U++){let M=v.slice(U,U+2);/^[\u4e00-\u9fa5]{2}$/.test(M)&&!E.has(M)&&!S(M)&&!B.has(M)&&!ae.has(M)&&!A(H,g+U)&&se.add(M)}}let $="";if(!R&&z.size===0&&H.length>=2&&H.length<=6){let g=H.slice(-2),v=H.length-2;/^([\u4e00-\u9fa5])\1$/.test(g)&&!P.has(g)&&!A(H,v)&&($=g[0])}let Q=Array.from(B),X=Array.from(ae),F=Array.from(se),oe=Array.from(z);if(Q.length===0&&X.length===0&&F.length===0&&oe.length===0&&!$)return null;let J=[],ce=24;for(let g=0;g<t.length;g++){let v=t[g];if(v.pendingTag)continue;let W=v._nameL??(v.name||"").toLowerCase(),U=v._kwL??(v.keywords||"").toLowerCase(),M=v._loreL??(v.lore||"").toLowerCase(),Y=v._catL??(v.category||"").toLowerCase(),ee=0,te=0,ne=0,ge=0;for(let de=0;de<Q.length;de++){let ue=Q[de],_e=ue.includes(" "),Se=ue.length>=3;if(W===ue)95>ee&&(ee=95);else if(b(W,ue)){let Ie=_e?82:Se?68:58;Ie>ee&&(ee=Ie)}if(b(U,ue)){let Ie=_e?64:Se?50:42;Ie>te&&(te=Ie)}if(M&&b(M,ue)){let Ie=_e?56:Se?42:36;Ie>ne&&(ne=Ie)}b(Y,ue)&&18>ge&&(ge=18)}let T=ee>0||te>0||ne>0,re=0,fe=0,pe=0;for(let de=0;de<X.length;de++){let ue=X[de],_e=ue.length>=3;if(b(W,ue)){let Se=_e?52:42;Se>re&&(re=Se)}if(b(U,ue)){let Se=_e?38:30;Se>fe&&(fe=Se)}if(M&&b(M,ue)){let Se=_e?34:26;Se>pe&&(pe=Se)}}let he=0;for(let de=0;de<F.length;de++){let ue=F[de],_e=ue.length>=3;b(W,ue)&&(he+=_e?40:24),b(U,ue)&&(he+=_e?30:18),M&&b(M,ue)&&(he+=_e?26:16)}he>64&&(he=64);let ye=0;for(let de=0;de<oe.length;de++){let ue=oe[de];B.has(ue)&&T||(b(W,ue)&&(ye+=28),b(U,ue)&&(ye+=24),M&&b(M,ue)&&(ye+=24),b(Y,ue)&&!(ge>0&&B.has(ue))&&(ye+=12))}ye>120&&(ye=120);let Ee=ee+te+ne+ge+re+fe+pe+he+ye;if(Ee>=ce){let de=null;if(K.length>1){de=[];for(let Ie=0;Ie<K.length;Ie++){let Ge=K[Ie];for(let Ze=0;Ze<Ge.length;Ze++){let it=Ge[Ze];if(b(W,it)||b(U,it)||M&&b(M,it)){de.push(Ie);break}}}}let ue=v._boost??(v.annotated?18:0)+(v.pinned?14:0)+Math.min(8,v.useCount||0),_e=v.category||"\u65E5\u5E38\u53CD\u5E94",Se=M?"L:"+_e+":"+M.slice(0,8):"C:"+_e;J.push({score:Ee+ue,matchScore:Ee,sticker:v,directHit:T,hitBranches:de,bucket:Se})}}if(J.length===0&&$)for(let g=0;g<t.length;g++){let v=t[g];if(v.pendingTag)continue;let U=(v._nameL??(v.name||"").toLowerCase()).indexOf($);if(U<0)continue;let M=U<=2?36:26,Y=v._boost??(v.annotated?18:0)+(v.pinned?14:0)+Math.min(8,v.useCount||0),ee=v._loreL??(v.lore||"").toLowerCase(),te=v.category||"\u65E5\u5E38\u53CD\u5E94",ne=ee?"L:"+te+":"+ee.slice(0,8):"C:"+te;J.push({score:M+Y,matchScore:M,sticker:v,directHit:!1,hitBranches:null,bucket:ne})}if(J.sort((g,v)=>v.score-g.score),J.length===0)return null;let xe;if(K.length>1&&J.length>1){let g=[],v=new Set,W=new Set,U=Y=>{if(g.push(Y.sticker),v.add(Y.sticker),Y.hitBranches)for(let ee=0;ee<Y.hitBranches.length;ee++)W.add(Y.hitBranches[ee])};J[0].directHit&&U(J[0]);let M=[];for(let Y=0;Y<K.length;Y++)if(!W.has(Y))for(let ee=0;ee<J.length;ee++){let te=J[ee];if(!v.has(te.sticker)&&te.hitBranches&&te.hitBranches.includes(Y)){M.push({b:Y,entry:te});break}}M.sort((Y,ee)=>ee.entry.score-Y.entry.score);for(let Y=0;Y<M.length&&g.length<n;Y++){let{b:ee,entry:te}=M[Y];W.has(ee)||v.has(te.sticker)||U(te)}for(let Y=0;Y<J.length&&g.length<n;Y++)v.has(J[Y].sticker)||U(J[Y]);xe=g}else if(J.length>2&&n>2){let g=[J[0].sticker],v=new Set([J[0].sticker]),W=new Set([J[0].bucket]),U=Math.max(ce,J[0].matchScore*.5);for(let M=1;M<J.length&&g.length<n;M++){let Y=J[M];Y.matchScore<U||W.has(Y.bucket)||(g.push(Y.sticker),v.add(Y.sticker),W.add(Y.bucket))}for(let M=1;M<J.length&&g.length<n;M++){let Y=J[M];v.has(Y.sticker)||(g.push(Y.sticker),v.add(Y.sticker))}xe=g}else xe=J.slice(0,n).map(g=>g.sticker);let ke=N||V;if(ke.length>18)if(I.length>=2){let g=I.slice(-2).join(" ");ke=g.length<=18?g:I[I.length-1].slice(0,18)}else ke=ke.slice(-12);return{mode:"phrase",trigger:ke,replaceLen:D.length===1&&o.length<=16?o.length:0,items:xe}}function Mf({mode:e="ipc",baseUrl:t="",token:r="",instanceId:n=""}={}){let i=Qo.map(c=>{let f=[];return c.allowNegated&&f.push("allowNegated: true"),c.exclusive&&f.push("exclusive: true"),Array.isArray(c.branches)&&f.push(`branches: ${JSON.stringify(c.branches)}`),`{ match: ${c.match.toString()}, expand: ${JSON.stringify(c.expand)}${f.length?`, ${f.join(", ")}`:""} }`}).join(`,
      `),s=JSON.stringify(Object.fromEntries(Tr.map(c=>[c.key,c.en]))),o=e==="http",a=String(n||(o?"sidecar":"ipc"));return`;(() => {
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
    const matchInlineSuggestionsCore = ${ea.toString()};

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
    let hasAppliedBubbleSize = false;
    let activeBubbleSize = 'medium';
    function applyBubbleSize(sizeKey) {
      const norm = String(sizeKey || '').trim().toLowerCase();
      const k = norm === 'small' || norm === 'large' ? norm : 'medium';
      activeBubbleSize = k;
      hasAppliedBubbleSize = true;
      const p = BUBBLE_SIZE_PRESETS[k];
      const rootStyle = document.documentElement?.style;
      if (!rootStyle || typeof rootStyle.setProperty !== 'function') return;
      rootStyle.setProperty('--agy-stk-ai', p.ai + 'px');
      rootStyle.setProperty('--agy-stk-solo', p.solo + 'px');
      rootStyle.setProperty('--agy-stk-row', p.row + 'px');
      rootStyle.setProperty('--agy-stk-inline', p.inline + 'px');
    }

    let refreshSeq = 0;
    async function refreshList() {
      if (!isAlive()) return false;
      const mySeq = ++refreshSeq;
      try {
        const [list, prefs] = await Promise.all([
          transport.list(),
          transport.prefs().catch(() => null),
        ]);
        if (!isAlive() || mySeq !== refreshSeq) return false;
        if (!Array.isArray(list)) return false;
        const prefsOk = Boolean(prefs && typeof prefs === 'object');
        if (prefsOk) {
          if (typeof prefs.lang === 'string') {
            prefLang = prefs.lang === 'zh' || prefs.lang === 'en' ? prefs.lang : 'auto';
          }
          applyBubbleSize(prefs.bubbleSize);
          customAliases =
            prefs.customAliases && typeof prefs.customAliases === 'object' && !Array.isArray(prefs.customAliases)
              ? prefs.customAliases
              : {};
        } else if (!hasAppliedBubbleSize) {
          applyBubbleSize(activeBubbleSize);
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
        return prefsOk;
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
})();`}function ta(){return`${pr}${Mf({mode:"ipc"})}${gr}`}function ra(e,t,r){let n=t.trim(),i=r.trim();if(!e.includes(n))return e;let s=e.indexOf(n),o=e.indexOf(i,s);if(o===-1)throw new Error("Incomplete AGY Stickers desktop marker block detected; aborting safely");let a=s>0&&e[s-1]===`
`?s-1:s,l=o+i.length,c=l<e.length&&e[l]===`
`?l+1:l;return e.slice(0,a)+e.slice(c)}function ti(e,t,{dataDir:r}={}){let n=mr(e);if(t==="install"&&!n.compatible)throw new Error(`Incompatible client: ${n.reason}`);let i=ra(Pt(e,n.mainEntry).toString("utf8"),dr,hr),s=ra(Pt(e,n.preloadEntry).toString("utf8"),pr,gr);return Jo(e,{[n.mainEntry]:Buffer.from(t==="install"?i+Zo({dataDir:r}):i,"utf8"),[n.preloadEntry]:Buffer.from(t==="install"?s+ta():s,"utf8")})}var aa=e=>nt.join(xt(e),"desktop-state.json");function Xr(e){let t=aa(e);if(!ve.existsSync(t))return null;try{return JSON.parse(ve.readFileSync(t,"utf8"))}catch{return null}}function Of(e,t){let r=aa(e);if(!t){try{ve.unlinkSync(r)}catch{}return}Le(r,JSON.stringify(t,null,2))}var ri=(e,t,r)=>Of(t,e==="install"?{enabled:!0,target:r,updatedAt:new Date().toISOString()}:null);function si(){if(process.platform!=="win32")return!1;try{return oa("tasklist",["/FI","IMAGENAME eq Antigravity.exe","/NH"],{encoding:"utf8",windowsHide:!0}).toLowerCase().includes("antigravity.exe")}catch{return!1}}var yr=e=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,e);function oi(e){let t=typeof e?.target=="string"?e.target:"";if(t.trim())try{return nt.basename(t).toLowerCase()!=="app.asar"||!ve.existsSync(t)||!ve.statSync(t).isFile()?void 0:mr(ve.readFileSync(t)).compatible?t:void 0}catch{return}}function ni(e){if(!e)return"";if(typeof e=="string")return e;if(Buffer.isBuffer(e)){let t=e.toString("utf8");if(!t.includes("\uFFFD"))return t;try{return`${t}
${new TextDecoder("gbk").decode(e)}`}catch{return t}}return String(e)}function Bf({status:e=0,stdout:t="",stderr:r="",code:n=""}={}){let s=[t,r,n==="EPERM"||n==="EACCES"?"Access is denied":""].map(l=>String(l||"").trim()).filter(Boolean).join(`
`),o=/access is denied|access denied|拒绝访问/i.test(s),a=!o&&(/not found|no running instance|没有找到进程|找不到进程|未找到/i.test(s)||e===128);return{accessDenied:o,notFound:a,output:s}}function Df(e){return e?.accessDenied?'Could not close Antigravity.exe because access was denied (Antigravity is running with Administrator privileges). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.':'Could not close Antigravity.exe automatically (it may be running elevated). Please close Antigravity manually, or right-click install.bat / uninstall.bat -> "Run as administrator" and retry.'}function Nf({execFn:e=oa,isRunningFn:t=si,sleepFn:r=yr,platform:n=process.platform}={}){if(n!=="win32")return{accessDenied:!1,notFound:!0,output:""};let i={accessDenied:!1,notFound:!1,output:""};try{let s=e("taskkill",["/f","/im","Antigravity.exe"],{stdio:"pipe",windowsHide:!0});i.output=ni(s).trim()}catch(s){let o=ni(s?.stdout),a=ni(s?.stderr),l=!o&&!a?String(s?.message||""):"";if(i=Bf({status:s?.status??1,stdout:o,stderr:a||l,code:s?.code||""}),i.notFound)return i}for(let s=0;s<30&&t();s++)r(250);return r(450),i}function Ff(e){if(process.platform!=="win32")return;let t=process.env.APPDATA||"",r=process.env.LOCALAPPDATA||"",n=[nt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity","Antigravity.lnk"),nt.join(t,"Microsoft","Windows","Start Menu","Programs","Antigravity.lnk"),...e?[nt.resolve(nt.dirname(e),"..","Antigravity.exe")]:[],nt.join(r,"Programs","Antigravity","Antigravity.exe")];for(let i of n)if(ve.existsSync(i)){Pf("explorer.exe",[i],{detached:!0,stdio:"ignore",windowsHide:!0}).unref();return}}var ca=e=>nt.join(Lf.tmpdir(),`agy-stickers-asar-${ii.createHash("sha256").update(e.toLowerCase()).digest("hex").slice(0,16)}.lock`);function ai(e){try{let t=nt.resolve(nt.dirname(e),"..","Info.plist");return ve.existsSync(t)&&ve.readFileSync(t,"utf8").includes("ElectronAsarIntegrity")}catch{return!1}}function br(e,{target:t,dataDir:r,restart:n=!1}={}){let i=xt(r),s=Xr(i),o=Vr(t||(e==="uninstall"?oi(s):void 0));if(e==="install"&&process.platform==="darwin"&&ai(o))throw new Error("macOS ElectronAsarIntegrity signature enforcement is enabled on this Antigravity bundle; aborted modification to prevent startup failure. Use the zero-intrusion official core plugin (Studio + silent Hook + vision tagging) instead.");let a=ve.readFileSync(o),l=ti(a,e,{dataDir:i});if(a.equals(l))return ri(e,i,o),{changed:!1,target:o};if(n&&process.platform==="win32"){let f=Nf();if(si())throw new Error(Df(f));for(let u=0;u<40;u++)try{ve.closeSync(ve.openSync(o,"r+"));break}catch(d){if(d&&(d.code==="EBUSY"||d.code==="EPERM"||d.code==="EACCES"))yr(250);else break}}let c=Be(ca(o),()=>{let f=ve.readFileSync(o),u=ti(f,e,{dataDir:i});if(f.equals(u))return ri(e,i,o),{changed:!1,target:o};if(!ti(u,e,{dataDir:i}).equals(u))throw new Error("Patch idempotency check failed; aborted write");try{Le(o,u)}catch(d){throw d&&(d.code==="EPERM"||d.code==="EACCES"||d.code==="EBUSY")?new Error(`Permission denied or file locked while writing ${o} (${d.code}). Close Antigravity completely and right-click install.bat / uninstall.bat -> "Run as administrator".`):d}return ri(e,i,o),{changed:!0,target:o,beforeBytes:f.length,afterBytes:u.length}});return n&&process.platform==="win32"&&Ff(o),c}function xr({target:e,dataDir:t}={}){let r=Xr(t),n;try{n=Vr(e||oi(r))}catch(i){return{found:!1,error:i.message,enabledInState:!!r?.enabled}}try{return{found:!0,target:n,enabledInState:!!r?.enabled,...mr(ve.readFileSync(n))}}catch(i){return{found:!0,target:n,enabledInState:!!r?.enabled,compatible:!1,reason:i?.message||String(i)}}}var na=6*3600*1e3;function la(e){if(!Number.isInteger(e)||e<=0)return!1;try{return process.kill(e,0),!0}catch(t){return t?.code==="EPERM"}}function fa(e,t){let r=Buffer.from(t,"utf8"),n=0;for(;n<r.length;){let i=ve.writeSync(e,r,n,r.length-n);if(!i||i<=0){let s=new Error("Short write on watch lock file");throw s.code="ESHORTWRITE",s}n+=i}}function ia(e,t){let r;try{r=ve.statSync(e)}catch{return{stale:!1}}let n="";try{n=ve.readFileSync(e,"utf8")}catch{return{stale:!1}}let i=Date.now(),s=n.split(/\r?\n/),o=s[0]||"",a=s[1]||"",l=/^\d+$/.test(o)?Number.parseInt(o,10):0,c=/^\d+$/.test(a)?Number.parseInt(a,10):0,f=l>0&&s.length>=3&&!!s[2],u=i-r.mtimeMs,d=c>0?Math.max(u,i-c):u,p=!1;return(l>0&&!la(l)&&(f||u>250||u<-1e3)||l<=0&&(u>15e3||u<-15e3)||d>t||u<-6e4)&&(p=!0),{stale:p,ino:r.ino,raw:n}}function sa(e,t){let r=ia(e,t);if(!r.stale)return!1;let n=`${e}.gc`,i=`${process.pid}-${Date.now()}-${ii.randomBytes(3).toString("hex")}`,s=null;try{s=ve.openSync(n,"wx");try{fa(s,`${process.pid}
${Date.now()}
${i}
`)}catch{try{ve.closeSync(s)}catch{}s=null;try{ve.unlinkSync(n)}catch{}return!1}let o=ia(e,t);if(o.stale&&o.ino===r.ino&&o.raw===r.raw){let a=ve.statSync(e),l=ve.readFileSync(e,"utf8");if(a.ino===r.ino&&l===r.raw)return ve.unlinkSync(e),!0}return!1}catch(o){if(o?.code==="EEXIST")try{let a=ve.statSync(n),l=Date.now()-a.mtimeMs,c="",f=!1;try{c=ve.readFileSync(n,"utf8"),f=!0}catch{}if(f){let u=(c.split(/\r?\n/)[0]||"").trim(),d=/^\d+$/.test(u)?Number.parseInt(u,10):0;if(!la(d)&&l>5e3||l>3e4||l<-5e3){let p=ve.statSync(n),h=ve.readFileSync(n,"utf8");p.ino===a.ino&&h===c&&ve.unlinkSync(n)}}else(l>3e4||l<-5e3)&&ve.unlinkSync(n)}catch{}return!1}finally{if(s!==null){try{ve.closeSync(s)}catch{}s=null;try{ve.readFileSync(n,"utf8").includes(i)&&ve.unlinkSync(n)}catch{}}}}function ua({target:e,dataDir:t,intervalMs:r=2500,timeoutMs:n=na,maxLockAgeMs:i=Math.max(na+6e4,Number(n)||0)}={}){let s=Xr(t),o=Vr(e||oi(s)),a=ca(o+":watch");ve.mkdirSync(nt.dirname(a),{recursive:!0});let l=`${process.pid}-${Date.now()}-${ii.randomBytes(4).toString("hex")}`,c=null;for(let u=0;u<3&&c===null;u++){let d=null;try{d=ve.openSync(a,"wx");try{fa(d,`${process.pid}
${Date.now()}
${l}
`)}catch(p){try{ve.closeSync(d)}catch{}try{ve.unlinkSync(a)}catch{}throw p}c=d}catch(p){if(p?.code!=="EEXIST")throw p;if(sa(a,i)||u===0&&(yr(30),sa(a,i)))continue;return"already_watching"}}if(c===null)return"already_watching";let f=Date.now()+n;try{for(;Date.now()<f;){let u=Xr(t);if(!u||u.enabled!==!0)return"disabled";if(!ve.existsSync(o))return"missing";let d=mr(ve.readFileSync(o));if(!d.compatible)return"incompatible";if(d.installed)return"ok";if(si()){yr(r);continue}try{return br("install",{target:o,dataDir:t}),"repatched"}catch{yr(r)}}return"timeout"}finally{try{ve.closeSync(c)}catch{}try{ve.readFileSync(a,"utf8").includes(l)&&ve.unlinkSync(a)}catch{}}}import da from"node:fs";import Rf from"node:http";import Uf from"node:os";import Yt from"node:path";var Yd=8*1024*1024,jf=4*1024*1024;function ci(e=process.platform,t=process.env,r=Uf.homedir()){if(t?.AGY_DEVTOOLS_PORT_FILE)return Yt.resolve(t.AGY_DEVTOOLS_PORT_FILE);if(e==="win32"){let i=t?.APPDATA||Yt.join(r,"AppData","Roaming");return Yt.join(i,"Antigravity","DevToolsActivePort")}if(e==="darwin")return Yt.join(r,"Library","Application Support","Antigravity","DevToolsActivePort");let n=t?.XDG_CONFIG_HOME||Yt.join(r,".config");return Yt.join(n,"Antigravity","DevToolsActivePort")}function ha({portFile:e=ci(),env:t=process.env}={}){let r=Number.parseInt(String(t?.AGY_CDP_PORT||""),10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"env:AGY_CDP_PORT",portFile:e};try{if(!da.existsSync(e))return{port:null,source:"missing",portFile:e};let n=da.readFileSync(e,"utf8").split(/\r?\n/,1)[0].trim(),i=Number.parseInt(n,10);if(Number.isInteger(i)&&i>0&&i<=65535)return{port:i,source:"DevToolsActivePort",portFile:e}}catch{}return{port:null,source:"invalid",portFile:e}}function pa(e,{timeoutMs:t=2e3}={}){return new Promise((r,n)=>{let i=!1,s=null,o=(l,c)=>{if(!i)if(i=!0,clearTimeout(a),l){try{s?.destroy()}catch{}n(l)}else r(c)},a=setTimeout(()=>o(new Error("CDP /json/list timed out")),t);s=Rf.get({host:"127.0.0.1",port:e,path:"/json/list"},l=>{if(l.statusCode!==200)return l.resume(),o(new Error(`CDP /json/list returned HTTP ${l.statusCode}`));let c=[],f=0,u=!1;l.on("data",d=>{if(f+=d.length,f>jf)return l.destroy(),o(new Error("CDP /json/list exceeded 4 MiB limit"));c.push(d)}),l.on("aborted",()=>o(new Error("CDP /json/list response aborted"))),l.on("error",d=>o(d)),l.on("end",()=>{u=!0;try{let d=JSON.parse(Buffer.concat(c).toString("utf8"));o(null,Array.isArray(d)?d:[])}catch(d){o(d)}}),l.on("close",()=>{u||o(new Error("CDP /json/list connection closed prematurely"))})}),s.on("error",l=>o(l))})}var li=me.dirname($f(import.meta.url)),vr={en:{missingServer:'Missing dist/server.mjs. Run "npm run build" first or download the pre-bundled Release ZIP.',alreadyInTarget:e=>`Plugin is already located in the target directory: ${e}`,missingMcpTpl:"Missing assets/mcp.template.json; cannot generate plugin mcp_config.json.",seededStarter:"[AGY Stickers] Pre-installed 16 original animated ice-cube starter GIFs (CC0, bilingual EN/ZH pre-tagged \u2014 works right away; remove anytime with 1 click in Studio without affecting your own memes).",coreInstalled:e=>`[AGY Stickers] Core plugin installed to: ${e}`,nextStep:'Next step: open or reload Antigravity, enable "AGY Stickers" in Plugins Manager, and open AGY Stickers from the sidebar "+" menu.',step1Core:`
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
Also remove your local sticker library & index at ${e}? (Default: N keep your memes; enter Y for a clean wipe) [y/N]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] Tagging batch ${e}/${t} (${r} sticker(s))...`,help:`AGY Stickers CLI v${on} (MIT License \xB7 by Vort3x)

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
\u662F\u5426\u8FDE\u540C\u5220\u9664\u672C\u5730\u56FE\u5E93\u4E0E\u7D22\u5F15\u76EE\u5F55 (${e})\uFF1F(\u9ED8\u8BA4\u56DE\u8F66\u4FDD\u7559\u4E2A\u4EBA\u56FE\u5E93\uFF1B\u5982\u9700\u5F7B\u5E95\u6E05\u7A7A\u8BF7\u8F93\u5165 Y) [y/N]: `,batchProgress:({batch:e,totalBatches:t,count:r})=>`[auto-tag] \u6B63\u5728\u8BC6\u522B\u7B2C ${e}/${t} \u6279\uFF08${r} \u5F20\uFF09\u2026`,help:`AGY Stickers CLI v${on} (MIT License \xB7 by Vort3x)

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
`}};function ba(){for(let e of[me.resolve(li,".."),me.resolve(li,"..","..")])if(le.existsSync(me.join(e,"plugin.json")))return e;return me.resolve(li,"..")}function Kt(){return me.join(fi.homedir(),".gemini","config","plugins","agy-stickers")}function xa(e,t){if(le.statSync(e).isDirectory()){le.mkdirSync(t,{recursive:!0});for(let r of le.readdirSync(e))r==="node_modules"||r===".git"||r==="release"||xa(me.join(e,r),me.join(t,r))}else le.mkdirSync(me.dirname(t),{recursive:!0}),le.copyFileSync(e,t)}function zf(e){let t=[],r={};for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("--")){t.push(i);continue}let s=i.indexOf("=");if(s!==-1)r[i.slice(2,s)]=i.slice(s+1);else{let o=e[n+1];r[i.slice(2)]=o&&!o.startsWith("--")?(n++,o):!0}}return{pos:t,flags:r}}function wa(){return String(process.execPath||"").trim()||"node"}function Jr(e){try{return le.lstatSync(e)}catch{return null}}function ga(e){try{le.unlinkSync(e)}catch(t){if(process.platform==="win32"&&(t?.code==="EPERM"||t?.code==="EISDIR"))le.rmdirSync(e);else throw t}}var Gf=/^(?:@?"(?:[^"]|"\^%")*"|call\s+"[^"]+"|'(?:[^']|'\\'')*'|[^\s"'=]+)\s+((?:\.[\\/])?dist[\\/]hook\.mjs(?:\s+.*)?)$/;function Hf(e,t,{pinHooks:r=!0}={}){let n=wa(),i=JSON.parse(le.readFileSync(t,"utf8"));if(i?.mcpServers&&typeof i.mcpServers=="object")for(let[o,a]of Object.entries(i.mcpServers))a&&typeof a=="object"&&(a.command==="node"||o==="agy_stickers")&&(a.command=n);if(le.writeFileSync(me.join(e,"mcp_config.json"),JSON.stringify(i,null,2)+`
`,"utf8"),r){let o=me.join(e,"hooks.json");if(le.existsSync(o)){let a=JSON.parse(le.readFileSync(o,"utf8"));for(let l of Object.values(a||{}))if(!(!l||typeof l!="object")){for(let c of Object.values(l))if(Array.isArray(c))for(let f of c){if(!f||typeof f!="object"||typeof f.command!="string")continue;let u=f.command.match(/^node\s+(.+)$/),d=u?null:f.command.match(Gf),p=u?u[1]:d?d[1]:null;p&&(f.command=Li(n,p))}}le.writeFileSync(o,JSON.stringify(a,null,2)+`
`,"utf8")}}let s=me.join(e,"sidecars","agy_stickers","sidecar.json");if(le.existsSync(s))try{let o=JSON.parse(le.readFileSync(s,"utf8"));o&&typeof o=="object"&&typeof o.command=="string"&&Array.isArray(o.args)&&o.args.some(a=>String(a).includes("sidecar.mjs"))&&(o.command=n,le.writeFileSync(s,JSON.stringify(o,null,2)+`
`,"utf8"))}catch{}}function va(e,{lang:t,dataDir:r}={}){let n=vr[Ye(t)],i=ba();if(!le.existsSync(me.join(i,"dist","server.mjs")))throw new Error(n.missingServer);let s=me.resolve(e||Kt()),o=Ir(i,s),a=o&&le.existsSync(me.join(s,".git"));if(!o){let c=["plugin.json","hooks.json","agy-market.json","LICENSE","SECURITY.md","assets","rules","skills","dist","install.bat","install.sh","uninstall.bat","uninstall.sh"];if(le.existsSync(s)&&le.readdirSync(s).length>0){let u=!1,d=me.join(s,"plugin.json");if(le.existsSync(d))try{u=JSON.parse(le.readFileSync(d,"utf8"))?.name==="agy-stickers"}catch{}if(!u)throw new Error(`Refusing to overwrite non-empty directory "${s}": not an existing agy-stickers plugin`)}le.mkdirSync(s,{recursive:!0});for(let f of c){let u=me.join(i,f);if(!le.existsSync(u))continue;let d=me.join(s,f);le.existsSync(d)&&le.rmSync(d,{recursive:!0,force:!0}),xa(u,d)}}if(!a){let c=Ye(t),f=me.join(i,"assets",c==="zh"?"overview.zh-CN.md":"overview.en.md"),u=me.join(i,c==="zh"?"README.zh-CN.md":"README.md"),d=le.existsSync(f)?f:u,p=me.join(s,"README.md");le.existsSync(d)&&!Ir(d,p)&&le.copyFileSync(d,p);for(let h of["README.en.md","README.zh-CN.md"]){let m=me.join(s,h);if(le.existsSync(m))try{le.unlinkSync(m)}catch{}}try{let h=me.join(s,"plugin.json");if(le.existsSync(h)){let m=JSON.parse(le.readFileSync(h,"utf8"));c==="zh"?(m.displayName="\u4E2A\u4EBA\u8868\u60C5\u5E93",m.description="\u672C\u5730\u4F18\u5148\u7684 Antigravity \u4E2A\u4EBA\u8868\u60C5\u5305\u4E0E GIF \u6597\u56FE\u63D2\u4EF6\uFF1AAI \u96F6\u56FE\u50CF Token \u9759\u9ED8\u81EA\u52A8\u6597\u56FE\uFF0CStudio \u4FA7\u680F\u652F\u6301\u6574\u6587\u4EF6\u5939\u62D6\u5165\u3001\u5408\u96C6\u5927\u56FE\u81EA\u7531\u5207\u56FE\u3001\u62C9\u6846\u591A\u9009\u300116 \u5408 1 \u514D Key \u89C6\u89C9\u6253\u6807\u4E0E\u53EF\u9009\u684C\u9762 Alt+E / \u8BED\u4E49\u8054\u60F3\u3002",m.suggestedPrompts=["\u6253\u5F00 AGY Stickers \u4E2A\u4EBA\u8868\u60C5\u5E93","\u628A\u6211\u672C\u5730\u6587\u4EF6\u5939\u91CC\u7684\u8868\u60C5\u5BFC\u5165\u5E76\u6279\u91CF\u6253\u6807","\u627E\u4E00\u5F20\u7591\u60D1\u6216\u9707\u60CA\u7684\u8868\u60C5\u5305"]):(m.displayName="AGY Stickers",m.description="Local-first personal meme & GIF chat MCP App for Google Antigravity: zero-token silent AI meme replies, Studio sidebar with folder drag-drop, sheet splitter, marquee select, 16-in-1 no-key vision tagging, and optional Alt+E / semantic suggest.",m.suggestedPrompts=["Open the AGY Stickers studio","Import my local meme folder into agy-stickers and batch-tag it","Find a confused or shocked reaction meme"]),le.writeFileSync(h,JSON.stringify(m,null,2)+`
`,"utf8")}}catch{}}let l=[me.join(i,"assets","mcp.template.json"),me.join(i,"mcp_config.json")].find(c=>le.existsSync(c));if(!l)throw new Error(n.missingMcpTpl);Hf(s,l,{pinHooks:!a});try{new Tt(xt(r)).ensureStarterSeeded(s,{lang:t,inspectBuffer:c=>Mt(c,{includeFingerprint:!0})})&&console.log(n.seededStarter)}catch{}console.log(o?n.alreadyInTarget(s):n.coreInstalled(s)),console.log(n.nextStep)}async function Zr(e,t=!0){if(!process.stdin.isTTY)return t;let{createInterface:r}=await import("node:readline/promises"),n=r({input:process.stdin,output:process.stdout});try{let i=(await n.question(e)).trim().toLowerCase();return i?i==="y"||i==="yes":t}finally{n.close()}}async function Wf({targetDir:e,target:t,dataDir:r,configPath:n,coreOnly:i=!1,lang:s}={}){let o=vr[Ye(s)];if(console.log(o.step1Core),va(e,{lang:s,dataDir:r}),i||!process.stdin.isTTY)return;let a=xr({target:t,dataDir:r});if(!a.found||!a.compatible)return console.log(o.noDesktopCompat);if(process.platform==="darwin"&&ai(a.target)){if(console.log(o.macFuseSkip),await Zr(o.qMacSidecarEnable,!1)){let c=_a(e,{configPath:n});console.log(o.sidecarEnabled(c))}return}if(a.installed)console.log(o.qDesktopRefresh);else if(console.log(o.step2Intro),console.log(process.platform==="win32"?o.step2WinNote:o.step2UnixNote),!await Zr(o.qDesktopEnable,!0))return console.log(o.desktopSkipped);let l=br("install",{target:t||a.target,dataDir:r,restart:process.platform==="win32"});console.log(l.changed?o.desktopWritten(l.target):o.desktopUpToDate(l.target)),process.platform!=="win32"&&console.log(o.restartHint)}function ma(e,t){let r=me.resolve(String(e||"")),n=Jr(r);if(!n)return;let i=d=>process.platform==="win32"?d.toLowerCase():d,s=me.resolve(fi.homedir()),o=ct(s),a=ct(process.cwd()),l=Array.from(new Set([i(s),i(o),i(a)])),c=d=>{let p=i(d),h=i(me.parse(d).root),m=me.sep,y=p.endsWith(m)?p:p+m;return p===h?!0:l.some(x=>p===x||x.startsWith(y))};if(n.isSymbolicLink()){let d=i(r)===i(me.parse(r).root)?r:me.join(ct(me.dirname(r)),me.basename(r));if(c(d))throw new Error(`Refusing to unlink protected symlink path: ${d}`);let p=me.basename(d).toLowerCase(),h=me.resolve(o,".gemini","config","plugins","agy-stickers"),m=me.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),y=t==="plugin"?i(d)===i(h):i(d)===i(m),x=!1;if(t==="plugin"){let b=me.join(r,"plugin.json");if(le.existsSync(b))try{x=JSON.parse(le.readFileSync(b,"utf8"))?.name==="agy-stickers"}catch{}}else if(t==="data"){let b=me.join(r,"library.json");if(x=le.existsSync(me.join(r,"desktop-state.json")),!x&&le.existsSync(b))try{x=Array.isArray(JSON.parse(le.readFileSync(b,"utf8"))?.stickers)}catch{}}if(p!=="agy-stickers"&&!y&&!x)throw new Error(`Refusing to unlink "${d}": not a recognized agy-stickers ${t} path`);return}let f=ct(r);if(c(f))throw new Error(`Refusing to recursively remove protected path: ${f}`);let u=me.basename(f).toLowerCase();if(t==="plugin"){let d=!1,p=me.join(f,"plugin.json");if(le.existsSync(p))try{d=JSON.parse(le.readFileSync(p,"utf8"))?.name==="agy-stickers"}catch{}if(!d)throw new Error(`Refusing to remove "${f}": not a recognized agy-stickers plugin directory`);return}if(t==="data"){let d=me.join(f,"library.json"),p=le.existsSync(me.join(f,"desktop-state.json"));if(!p&&le.existsSync(d))try{p=Array.isArray(JSON.parse(le.readFileSync(d,"utf8"))?.stickers)}catch{}let h=me.resolve(o,".gemini","antigravity","plugin_data","agy-stickers"),m=i(f)===i(h);if(!p&&!m)throw new Error(`Refusing to purge "${f}": not a recognized agy-stickers data directory`)}}function qf(e){return Ir(e||Kt(),Kt())}function ui(e,t){return!!t||qf(e)}function ya(e,t){let r=a=>{let l=me.resolve(String(a||""));return process.platform==="win32"||process.platform==="darwin"?l.toLowerCase():l},n=r(e),i=r(t);if(n===i)return!0;let s=me.sep,o=i.endsWith(s)?i:i+s;return n.startsWith(o)}function Sa(e,{silentDesktopHint:t=!1,purgeData:r=!1,dataDir:n,configPath:i,lang:s}={}){let o=vr[Ye(s)],a=me.resolve(e||Kt()),l=xt(n),c=ui(a,i),f=Jr(a),u=Jr(l);if(!r&&f&&u){let p=ct(a),h=ct(l),m=!f.isSymbolicLink()&&ya(h,p),y=ya(l,a);if(m||y)throw new Error(`Refusing to remove plugin directory "${p}" while preserving overlapping data directory "${h}". Move your data directory out first or pass --purge to delete both.`)}if(f?(ma(a,"plugin"),f.isSymbolicLink()?ga(a):le.rmSync(a,{recursive:!0,force:!0}),console.log(o.uninstalledDir(a))):console.log(o.notInstalled(a)),c)try{di(Qr(i),!1)}catch{}let d=Jr(l);r?d&&(ma(l,"data"),d.isSymbolicLink()?ga(l):le.rmSync(l,{recursive:!0,force:!0}),console.log(o.purgedData(l))):le.existsSync(l)&&(console.log(o.keptData(l)),!t&&le.existsSync(me.join(l,"desktop-state.json"))&&console.log(o.desktopStillActive))}async function Yf({targetDir:e,target:t,dataDir:r,configPath:n,purgeFlag:i,keepDataFlag:s,lang:o}={}){let a=vr[Ye(o)],l=!1,c=xr({target:t,dataDir:r});if(c.found&&c.installed&&process.stdin.isTTY&&(console.log(a.uninstDesktopFound),process.platform==="win32"&&console.log(a.uninstWinNote),await Zr(a.qUninstDesktop,!0))){let d=br("uninstall",{target:t||c.target,dataDir:r,restart:process.platform==="win32"});console.log(d.changed?a.desktopRestored(d.target):a.desktopAlreadyStock(d.target)),l=!0}let f=xt(r),u=!1;i?u=!0:!s&&le.existsSync(f)&&process.stdin.isTTY&&(u=await Zr(a.qPurgeData(f),!1)),Sa(e,{silentDesktopHint:l,purgeData:u,dataDir:r,configPath:n,lang:o})}function Je(e,t="",r=!1){if(e===void 0)return r;if(e===!0||e===!1)return e;let n=String(e).trim().toLowerCase();if(n==="true"||n==="1"||n==="yes"||n==="on")return!0;if(n==="false"||n==="0"||n==="no"||n==="off"||n==="")return!1;throw new Error(`Invalid boolean value for --${t}: "${e}"`)}function Qr(e){return me.resolve(e||me.join(fi.homedir(),".gemini","config","config.json"))}function ka(e){let t=me.resolve(e||Kt()),r=me.join(t,"plugin.json");if(!le.existsSync(r))throw new Error(`Plugin is not installed at "${t}". Run "node dist/cli.mjs install" first.`);let n=null;try{n=JSON.parse(le.readFileSync(r,"utf8"))}catch{}if(n?.name!=="agy-stickers")throw new Error(`Refusing operation on "${t}": not a recognized agy-stickers plugin directory`);return t}var wr="agy-stickers/agy_stickers";function Ea(e){if(!le.existsSync(e))return{exists:!1,data:{},valid:!0};try{let t=JSON.parse(le.readFileSync(e,"utf8"));return!t||typeof t!="object"||Array.isArray(t)?{exists:!0,data:null,valid:!1}:{exists:!0,data:t,valid:!0}}catch{return{exists:!0,data:null,valid:!1}}}function di(e,t){let r=Ea(e);if(!r.valid)throw new Error(`Refusing to overwrite corrupted Antigravity config file: ${e}`);let n=r.data||{};return t?((!n.sidecars||typeof n.sidecars!="object"||Array.isArray(n.sidecars))&&(n.sidecars={}),n.sidecars[wr]={...n.sidecars[wr]||{},enabled:!0},Le(e,JSON.stringify(n,null,2)+`
`),!0):n.sidecars&&typeof n.sidecars=="object"&&Object.prototype.hasOwnProperty.call(n.sidecars,wr)?(delete n.sidecars[wr],Le(e,JSON.stringify(n,null,2)+`
`),!0):!1}function hi(e){let t=me.resolve(e||Kt());return{dest:t,dir:me.join(t,"sidecars","agy_stickers"),file:me.join(t,"sidecars","agy_stickers","sidecar.json")}}function _a(e,{configPath:t}={}){let r=ba(),n=ka(e),{dir:i,file:s}=hi(n),o=[me.join(n,"assets","sidecar.template.json"),me.join(r,"assets","sidecar.template.json")].find(l=>le.existsSync(l));if(!o)throw new Error("Missing assets/sidecar.template.json; rebuild or re-download release ZIP.");le.mkdirSync(i,{recursive:!0});let a=JSON.parse(le.readFileSync(o,"utf8"));return a&&typeof a=="object"&&a.command==="node"&&(a.command=wa()),le.writeFileSync(s,JSON.stringify(a,null,2)+`
`,"utf8"),ui(n,t)&&di(Qr(t),!0),s}function Kf(e,{configPath:t}={}){let r=ka(e),{dir:n,file:i}=hi(r),s=ui(r,t)?di(Qr(t),!1):!1,o=!1;le.existsSync(i)&&(le.unlinkSync(i),o=!0);try{le.existsSync(n)&&le.readdirSync(n).length===0&&le.rmdirSync(n)}catch{}let a=me.join(r,"sidecars");try{le.existsSync(a)&&le.readdirSync(a).length===0&&le.rmdirSync(a)}catch{}return{removed:o||s,dest:i}}async function Vf({targetDir:e,target:t,dataDir:r,configPath:n}={}){let{file:i}=hi(e),s=le.existsSync(i),o=Qr(n),a=Ea(o),l=!!(a.valid&&a.data?.sidecars?.[wr]?.enabled===!0),c=ha({portFile:ci()}),f=!1;if(c.port)try{await pa(c.port,{timeoutMs:800}),f=!0}catch{}let u=xr({target:t,dataDir:r});return{installed:s,enabledInConfig:l,enabled:s&&l,sidecarConfigPath:i,globalConfigPath:o,devToolsPortFile:c.portFile,devToolsPort:c.port,portSource:c.source,cdpReachable:f,asarInstalled:!!u.installed}}var _t=e=>console.log(JSON.stringify(e,null,2));async function Xf(){if((Number(String(process.versions?.node||"0").split(".")[0])||0)<20)throw new Error(`Node.js 20+ is required (found v${process.versions?.node||"unknown"}). Please upgrade from https://nodejs.org/`);let{pos:t,flags:r}=zf(process.argv.slice(2)),n=t[0],i=r.lang,s=vr[Ye(i)];if(!n||n==="help"||r.help)return console.log(s.help);let o=r["data-dir"];if(n==="install")return Je(r.interactive,"interactive")?Wf({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,coreOnly:Je(r["core-only"],"core-only"),lang:i}):va(r.dir,{lang:i,dataDir:o});if(n==="uninstall")return Je(r.interactive,"interactive")?Yf({targetDir:r.dir,target:r.target,dataDir:o,configPath:r.config,purgeFlag:Je(r.purge,"purge"),keepDataFlag:Je(r["keep-data"],"keep-data"),lang:i}):Sa(r.dir,{purgeData:Je(r.purge,"purge"),dataDir:o,configPath:r.config,lang:i});if(n==="desktop"){let l=t[1],c=r.target,f=Je(r.restart,"restart");if(l==="install"||l==="uninstall"){let u=br(l,{target:c,dataDir:o,restart:f}),d=l==="install"?u.changed?s.desktopWritten(u.target):s.desktopUpToDate(u.target):u.changed?s.desktopRestored(u.target):s.desktopAlreadyStock(u.target);console.log(d),f||console.log(s.restartHint);return}if(l==="status")return _t(xr({target:c,dataDir:o}));if(l==="watch")return void ua({target:c,dataDir:o});if(l==="sidecar-enable"){let u=_a(r.dir,{configPath:r.config});return console.log(s.sidecarEnabled(u))}if(l==="sidecar-disable"){let u=Kf(r.dir,{configPath:r.config});return console.log(u.removed?s.sidecarDisabled(u.dest):s.sidecarNotEnabled(u.dest))}if(l==="sidecar-status")return _t(await Vf({targetDir:r.dir,target:c,dataDir:o,configPath:r.config}));throw new Error(`Unknown desktop subcommand: ${l}`)}if(n==="doctor"){let l=Je(r.repair,"repair"),c=Je(r.recover,"recover"),f=new Tt(o,{createDirs:l||c}).doctor({repair:l,recover:c,inspectBuffer:u=>Mt(u,{includeFingerprint:!0})});_t(f),f.healthy||(process.exitCode=1);return}if(n==="stats"){let l=new Tt(o,{createDirs:!1});return _t({dataDir:l.dataDir,...l.stats()})}let a=new Tt(o);if(n==="import-folder"){if(!t[1])throw new Error("Please specify a local folder path");return _t(Do(a,t[1],{recursive:!Je(r["no-recursive"],"no-recursive"),dedupePerceptual:!Je(r["no-dedupe"],"no-dedupe"),limit:Number(r.limit)||300}))}if(n==="import-pack"){if(!t[1])throw new Error("Please specify a ZIP pack path");let l=me.resolve(t[1]),c;try{c=le.statSync(l)}catch{c=null}if(!c||!c.isFile())throw new Error(`ZIP pack file not found: ${l}`);if(c.size>ft)throw new Error(`ZIP pack exceeds ${Math.round(ft/1024/1024)} MiB limit`);return _t(Oo(a,le.readFileSync(l)))}if(n==="export-pack")return _t(Po(a,{outPath:r.out}));if(n==="auto-tag"){let l="fast";if(r.mode!==void 0){if(typeof r.mode!="string")throw new Error('Missing value for --mode. Expected "fast" or "precision".');let u=r.mode.trim().toLowerCase();if(u!=="fast"&&u!=="precision")throw new Error(`Invalid --mode value: "${r.mode}". Expected "fast" or "precision".`);l=u}let c;if(r["batch-size"]!==void 0){let u=r["batch-size"];if(typeof u!="string"||!/^\d+$/.test(u.trim()))throw new Error(`Invalid --batch-size value: "${u}". Expected an integer from 1 to 16.`);let d=Number(u.trim());if(d<1||d>16)throw new Error(`Invalid --batch-size value: "${u}". Expected an integer from 1 to 16.`);c=d}let f=await qo(a,{provider:r.provider||(r["env-key"]?"":"gemini"),keySource:r["env-key"]?"env":Je(r["no-key"],"no-key")?"none":"auto",envKeyName:r["env-key"]||"",apiKey:r["api-key"],baseUrl:r["base-url"],model:r.model,lang:Ye(i),mode:l,...c!==void 0?{batchSize:c}:{},contextHint:typeof r["context-hint"]=="string"?r["context-hint"]:"",onProgress:u=>console.log(s.batchProgress(u))});_t(f),(f.errors.length>0||f.remainingPending>0)&&(process.exitCode=1);return}throw new Error(`Unknown command: ${n}`)}Xf().catch(e=>{console.error(`[AGY Stickers Error] ${e.message}`),process.exit(1)});
