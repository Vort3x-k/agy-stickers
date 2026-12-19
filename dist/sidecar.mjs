import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
import be from"node:crypto";import M from"node:fs";import it from"node:http";import te from"node:path";var ke="1.2.1";import ae from"node:fs";import Ue from"node:path";import{fileURLToPath as He}from"node:url";function Ee(o){let e=Ue.resolve(String(o||""));try{return typeof ae.realpathSync.native=="function"?ae.realpathSync.native(e):ae.realpathSync(e)}catch{return e}}function ze(o,e){let t=Ee(o),s=Ee(e);return process.platform==="win32"?t.toLowerCase()===s.toLowerCase():t===s}function ve(o,e=process.argv[1]){return e?ze(e,He(o)):!1}import Y from"node:crypto";import g from"node:fs";import Ge from"node:os";import T from"node:path";import{pathToFileURL as We}from"node:url";var ce=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],X=new Map;for(let o of ce){X.set(o.key.toLowerCase(),o.key),X.set(o.en.toLowerCase(),o.key);for(let e of o.aliases)X.set(e.toLowerCase(),o.key)}function Q(o){let e=String(o||"").trim().toLowerCase();return!e||e==="auto"?"auto":e.startsWith("zh")?"zh":"en"}function Ce(o){let e=Q(o);if(e!=="auto")return e;let t=Q(process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let s=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(s){let r=s.toLowerCase();if(r.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(r)&&!r.startsWith("c.")&&r!=="c"&&r!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function Z(o){let e=String(o||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return e?X.get(e.toLowerCase())||e.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}var xt=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([o,e,t])=>({envName:`${o}_API_KEY`,provider:e,defaultBaseUrl:t,baseUrlEnv:`${o}_BASE_URL`,modelEnv:`${o}_MODEL`}));var _e=1,Te=8*1024*1024,Tt=64*1024*1024;var le=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1}),Ke={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},qe=Buffer.from([137,80,78,71,13,10,26,10]);function U(o){return String(o??"").trim().replace(/^:+|:+$/g,"")}function Ae(o){return o.endsWith(".tmp")||o.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(o)}function pe(o){let e=o||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||T.join(Ge.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return T.resolve(e)}function de(o){return!Buffer.isBuffer(o)||o.length<12?null:o.subarray(0,8).equals(qe)?"png":o[0]===255&&o[1]===216&&o[2]===255?"jpg":o[0]===71&&o[1]===73&&o[2]===70&&o[3]===56&&(o[4]===55||o[4]===57)&&o[5]===97?"gif":o.toString("ascii",0,4)==="RIFF"&&o.toString("ascii",8,12)==="WEBP"?"webp":null}function Ve(o){return Ke[o]||"application/octet-stream"}function W(o){let e=U(o).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!e)throw new Error("Sticker name cannot be empty");return e.length>32?e.slice(0,32).trim():e}function ue(o){return String(o??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}function Le(o){return Y.createHash("sha256").update(o).digest("hex")}function Ie(o){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,o)}function G(o,e){g.mkdirSync(T.dirname(o),{recursive:!0});let t=`${o}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;g.writeFileSync(t,e);let s=null;for(let r=0;r<10;r++)try{g.renameSync(t,o),s=null;break}catch(n){if(s=n,n&&(n.code==="EPERM"||n.code==="EBUSY"||n.code==="EACCES")){Ie(35*(r+1));continue}break}if(s){try{g.unlinkSync(t)}catch{}throw s}}function Ye(o){if(!Number.isInteger(o)||o<=0)return!1;try{return process.kill(o,0),!0}catch(e){return e?.code==="EPERM"}}function R(o,e,{timeoutMs:t=8e3}={}){g.mkdirSync(T.dirname(o),{recursive:!0});let s=`${process.pid}-${Date.now()}-${Y.randomBytes(4).toString("hex")}`,r=null,n=Date.now()+t;for(;r===null;)try{r=g.openSync(o,"wx"),g.writeSync(r,`${process.pid}
${Date.now()}
${s}
`)}catch(i){if(i?.code!=="EEXIST")throw i;try{let c=g.statSync(o),a=Date.now()-c.mtimeMs,l=0;try{l=Number.parseInt(g.readFileSync(o,"utf8").split(/\r?\n/,1)[0],10)}catch{}let h=Number.isInteger(l)&&l>0,p=h&&Ye(l),u=h&&!p&&a>250,b=!h&&a>15e3;if(u||b||!p&&a>12e4){g.unlinkSync(o);continue}}catch{}if(Date.now()>n)throw new Error("Library lock timed out; please retry");Ie(25)}try{return e()}finally{try{g.closeSync(r)}catch{}try{g.readFileSync(o,"utf8").includes(s)&&g.unlinkSync(o)}catch{}}}function he(o,e){let t=W(e);if(!o(t.toLowerCase()))return t;for(let s=2;s<1e4;s++){let r=`_${s}`,n=t.slice(0,Math.max(1,32-r.length))+r;if(!o(n.toLowerCase()))return n}return`stk_${Y.randomBytes(4).toString("hex")}`}var ee=class{constructor(e,{createDirs:t=!0}={}){this.dataDir=pe(e),this.indexPath=T.join(this.dataDir,"library.json"),this.fingerprintsPath=T.join(this.dataDir,"fingerprints.json"),this.mediaDir=T.join(this.dataDir,"media"),this.batchesDir=T.join(this.dataDir,"batches"),this.exportsDir=T.join(this.dataDir,"exports"),this.lockPath=T.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,t&&this._ensureDirs()}_ensureDirs(){g.mkdirSync(this.mediaDir,{recursive:!0}),g.mkdirSync(this.batchesDir,{recursive:!0}),g.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:_e,updatedAt:new Date().toISOString(),prefs:{...le},stickers:[]}}getPrefs(){return{...le,...this.readIndex().prefs||{}}}savePrefs(e={}){return R(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s={...le,...t.prefs||{},...e};return e.lang!==void 0&&(s.lang=Q(e.lang)),e.autoTagGuided!==void 0&&(s.autoTagGuided=!!e.autoTagGuided),t.prefs=s,this._writeIndex(t),t.prefs})}_rebuildCache(e,t=-1,s=-1){let r=new Map,n=new Map,i=new Map,c={},a=0,l=0,h=0,p=0;for(let u of e.stickers)r.set(u.id,u),n.set(u.name,u),u.hash&&!i.has(u.hash)&&i.set(u.hash,u),c[u.category]=(c[u.category]||0)+1,u.animated&&a++,u.annotated&&l++,u.pendingTag&&h++,u.pinned&&p++;return this._cache={checkedAt:Date.now(),mtimeMs:t,size:s,doc:e,byId:r,byName:n,byHash:i,stats:{total:e.stickers.length,animated:a,annotated:l,pendingTag:h,pinned:p,categories:c}},this._cache}_loadCache(e=!1){let t=Date.now();if(!e&&this._cache&&t-this._cache.checkedAt<100)return this._cache;let s;try{s=g.statSync(this.indexPath)}catch(n){if(n&&n.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${n?.code||n?.message}); refusing to overwrite existing data`)}if(!e&&this._cache&&this._cache.mtimeMs===s.mtimeMs&&this._cache.size===s.size)return this._cache.checkedAt=t,this._cache;let r;try{r=JSON.parse(g.readFileSync(this.indexPath,"utf8"))}catch(n){throw new Error(`Corrupted or unreadable library.json (${n?.message||n}); refusing to overwrite existing data`)}if(!r||!Array.isArray(r.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(r,s.mtimeMs,s.size)}readIndex({fresh:e=!1}={}){return this._loadCache(e).doc}_writeIndex(e){e.schemaVersion=_e,e.updatedAt=new Date().toISOString();let t=JSON.stringify(e,null,2);try{G(this.indexPath,t)}catch(n){throw this._cache=null,n}let s=Date.now(),r=Buffer.byteLength(t,"utf8");try{let n=g.statSync(this.indexPath);s=n.mtimeMs,r=n.size}catch{}this._rebuildCache(e,s,r)}readFingerprints(){if(!g.existsSync(this.fingerprintsPath))return{};try{let e=JSON.parse(g.readFileSync(this.fingerprintsPath,"utf8"));return e&&typeof e=="object"?e:{}}catch{return{}}}writeFingerprints(e){let t={};for(let[s,r]of Object.entries(e||{})){if(!r||typeof r!="object")continue;let n={};for(let[i,c]of Object.entries(r))i.startsWith("_")||(n[i]=c);t[s]=n}G(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(e){let t=String(e?.hash||""),s=String(e?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(t)||!["png","jpg","gif","webp"].includes(s))throw new Error(`Invalid sticker media reference: "${e?.id||e?.name||"unknown"}"`);return`${t}.${s}`}mediaPathFor(e){let t=T.resolve(this.mediaDir,this._safeMediaFilename(e)),s=T.relative(this.mediaDir,t);if(!s||s.startsWith("..")||T.isAbsolute(s))throw new Error("Sticker media path escapes media directory");return t}mediaUriFor(e){return We(this.mediaPathFor(e)).href}formatReply(e){return`![](${this.mediaUriFor(e)})`}listAll(){return this._loadCache().doc.stickers}getById(e){return this._loadCache().byId.get(e)||null}getByName(e){return this._loadCache().byName.get(U(e))||null}getByHash(e){return this._loadCache().byHash.get(e)||null}readMediaBytes(e){let t=this.mediaPathFor(e);if(!g.existsSync(t))throw new Error(`Local media file not found: ${e.name}`);return g.readFileSync(t)}_evictMediaLru(e){let t=this._mediaLru.get(e);t!==void 0&&(this._mediaLru.delete(e),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-t.length))}_cleanupOrphanMedia(e,t,s=null){if(t.length===0)return!1;let r=new Set(e.map(a=>`${a.hash}.${a.ext}`)),n=new Set(e.map(a=>a.hash)),i=s||this.readFingerprints(),c=!1;for(let a of t){let l="";try{l=this._safeMediaFilename(a)}catch{continue}if(!r.has(l)){this._evictMediaLru(l);try{g.unlinkSync(this.mediaPathFor(a))}catch{}}a.hash&&!n.has(a.hash)&&i[a.hash]&&(delete i[a.hash],c=!0)}if(!s&&c)try{this.writeFingerprints(i)}catch{}return c}readMediaDataUrl(e){let t=`${e.hash}.${e.ext}`,s=this._mediaLru.get(t);if(s)return this._mediaLru.delete(t),this._mediaLru.set(t,s),s;let r=this.readMediaBytes(e),n=`data:${Ve(e.ext)};base64,${r.toString("base64")}`,i=n.length,c=32*1024*1024;if(i<4*1024*1024){for(;(this._mediaLruBytes+i>c||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(t,n),this._mediaLruBytes+=i}return n}toPublicDetail(e){let t=this.mediaUriFor(e);return{id:e.id,name:e.name,category:e.category,keywords:e.keywords,ext:e.ext,animated:!!e.animated,width:e.width||0,height:e.height||0,annotated:!!e.annotated,pendingTag:!!e.pendingTag,pinned:!!e.pinned,useCount:Number(e.useCount||0),token:`:${e.name}:`,original:t,reply:`![](${t})`}}_allocateUniqueName(e,t,s=null){let r=new Set(e.filter(n=>n.id!==s).map(n=>n.name.toLowerCase()));return he(n=>r.has(n),t)}addSticker(e){let t=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...e}]);if(t.errors.length>0)throw new Error(t.errors[0]);return t.added.length>0?{added:!0,duplicate:!1,sticker:t.added[0]}:{added:!1,duplicate:!0,sticker:t.duplicates[0]}}addStickersBatch(e){return!Array.isArray(e)||e.length===0?{added:[],duplicates:[],errors:[]}:R(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=new Map,r=new Set,n=new Map;for(let b of t.stickers)s.set(b.name.toLowerCase(),b),r.add(b.id),b.hash&&!n.has(b.hash)&&n.set(b.hash,b);let i=this.readFingerprints(),c=!1,a=[],l=[],h=[],p=new Date().toISOString();for(let b of e)try{let{name:I,category:L="\u65E5\u5E38\u53CD\u5E94",keywords:x="",buffer:f,meta:E={},annotated:k=!1,pendingTag:O=!1,dedupeByHash:y=!0,autoRename:S=!0}=b;if(!Buffer.isBuffer(f)||f.length===0)throw new Error("Image buffer is empty");if(f.length>Te)throw new Error(`Sticker exceeds maximum size of ${Math.round(Te/1024/1024)} MiB`);let C=E.ext||de(f);if(!C)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let w=b.hash||Le(f);if(y&&n.has(w)){l.push(n.get(w));continue}let d=W(I||(S?`sticker_${w.slice(0,6)}`:"")),v=s.get(d.toLowerCase());if(v){if(!S){if(v.hash===w){l.push(v);continue}throw new Error(`Sticker name "${d}" already exists`)}d=he(P=>s.has(P),d)}let _=T.join(this.mediaDir,`${w}.${C}`);g.existsSync(_)||G(_,f);let A=`stk_${w.slice(0,12)}`;r.has(A)&&(A=`stk_${w.slice(0,8)}_${Y.randomBytes(2).toString("hex")}`);let D={id:A,name:d,category:Z(L||"\u65E5\u5E38\u53CD\u5E94"),keywords:ue(x),hash:w,dhash:E.dhash||null,ext:C,animated:!!(E.animated??C==="gif"),width:Number(E.width||0),height:Number(E.height||0),bytes:f.length,annotated:!!k,pendingTag:!!O,pinned:!1,useCount:0,createdAt:p,updatedAt:p};t.stickers.push(D),s.set(d.toLowerCase(),D),r.add(A),n.set(w,D),a.push(D),E.fingerprint&&(i[w]=E.fingerprint,c=!0)}catch(I){h.push(I.message)}let u=[];if(a.length>0){let b=new Set(a.map(L=>L.id)),I=[];for(let L of t.stickers)L.isStarter&&!L.pinned&&!L.annotated&&!b.has(L.id)?u.push(L):I.push(L);u.length>0&&(t.stickers=I),this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,u,i)&&(c=!0)}return c&&this.writeFingerprints(i),{added:a,duplicates:l,errors:h,removedStarter:u.length}})}_findByKey(e,t){return e.find(s=>s.id===t)||e.find(s=>s.name===t)||null}updateSticker(e,{newName:t,category:s,keywords:r,annotated:n=!0,pendingTag:i}={}){return R(this.lockPath,()=>{let c=this.readIndex({fresh:!0}),a=U(e),l=this._findByKey(c.stickers,a);if(!l)throw new Error(`Sticker not found: "${a}"`);let h=l.name,p=l.name;if(t!==void 0&&String(t).trim()&&(p=W(t),p.toLowerCase()!==l.name.toLowerCase()&&c.stickers.some(b=>b.id!==l.id&&b.name.toLowerCase()===p.toLowerCase())))throw new Error(`Sticker name "${p}" already exists`);let u=r!==void 0?ue(r):l.keywords;return l.name=p,l.category=s!==void 0?Z(s):l.category,l.keywords=u,n!==void 0&&(l.annotated=!!n),i!==void 0?l.pendingTag=!!i:(u.length>0||n===!0)&&(l.pendingTag=!1),l.updatedAt=new Date().toISOString(),this._writeIndex(c),{oldName:h,sticker:l}})}applyBatchTags(e,{markAnnotated:t=!1,onlyPending:s=!1,expectedUpdatedAt:r=null}={}){return!Array.isArray(e)||e.length===0?{updated:0,errors:[]}:R(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),i=0,c=[];for(let a of e){let l=U(a?.id||a?.name),h=this._findByKey(n.stickers,l);if(!h){c.push(`Sticker not found: ${l}`);continue}if(!(s&&(!h.pendingTag||h.annotated||r&&Object.prototype.hasOwnProperty.call(r,h.id)&&(h.updatedAt||"")!==r[h.id])))try{let p=a.name&&String(a.name).trim()?W(a.name):"",u=a.keywords!==void 0?ue(a.keywords):void 0;if(s&&(!p||!u)){c.push(`${l}: missing required name or keywords`);continue}p&&(h.name=this._allocateUniqueName(n.stickers,p,h.id)),a.category&&String(a.category).trim()&&(h.category=Z(a.category)),u!==void 0&&(h.keywords=u),h.pendingTag=!1,t&&(h.annotated=!0),h.updatedAt=new Date().toISOString(),i++}catch(p){c.push(`${l}: ${p.message}`)}}return i>0&&this._writeIndex(n),{updated:i,errors:c}})}togglePin(e){return R(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=U(e),r=this._findByKey(t.stickers,s);if(!r)throw new Error(`Sticker not found: "${s}"`);return r.pinned=!r.pinned,r.updatedAt=new Date().toISOString(),this._writeIndex(t),r})}recordUsage(e,{defer:t=!1}={}){let s=U(e);if(t){let r=this.getById(s)||this.getByName(s);return r?(r.useCount=(r.useCount||0)+1,r.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(r.id,(this._pendingUsage.get(r.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),r):null}return R(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),n=this._findByKey(r.stickers,s);return n?(n.useCount=(n.useCount||0)+1,n.lastUsedAt=new Date().toISOString(),this._writeIndex(r),n):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let e=new Map(this._pendingUsage);this._pendingUsage.clear();try{R(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=!1,r=new Date().toISOString();for(let[n,i]of e){let c=t.stickers.find(a=>a.id===n);c&&(c.useCount=(c.useCount||0)+i,c.lastUsedAt=r,s=!0)}s&&this._writeIndex(t)})}catch{}}deleteSticker(e){return R(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=U(e),r=this._findByKey(t.stickers,s),n=r?t.stickers.indexOf(r):-1;if(n===-1)throw new Error(`Sticker not found: "${s}"`);let[i]=t.stickers.splice(n,1);return this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,[i]),i})}deleteStickersBatch({ids:e=[],clearAll:t=!1}={}){let s=t===!0,r=s?null:new Set((Array.isArray(e)?e:[]).map(n=>String(n??"").trim()).filter(Boolean));return!s&&r.size===0?{deletedCount:0,deletedIds:[]}:R(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),i=[],c=[];for(let a of n.stickers)s||r.has(a.id)?i.push(a):c.push(a);return i.length===0?{deletedCount:0,deletedIds:[]}:(n.stickers=c,this._writeIndex(n),this._cleanupOrphanMedia(c,i),{deletedCount:i.length,deletedIds:i.map(a=>a.id)})})}stats(){let e=this._loadCache().stats;return{...e,categories:{...e.categories}}}doctor({repair:e=!1}={}){let t=process.platform==="win32"||process.platform==="darwin",s=i=>t?String(i||"").toLowerCase():String(i||""),r=()=>{let i=g.existsSync(this.indexPath),c=g.existsSync(this.mediaDir),a=g.existsSync(this.fingerprintsPath),l=g.existsSync(this.batchesDir);if(!i&&!c&&!a&&!l)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let h=[],p=new Map;if(c)for(let m of g.readdirSync(this.mediaDir)){if(Ae(m))continue;let N=T.join(this.mediaDir,m);try{if(g.statSync(N).isFile()){h.push(m);let F=m.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(F){let $=F[1].toLowerCase();p.has($)||p.set($,[]),p.get($).push(m)}}}catch{}}let u=!1,b=null;if(i)try{b=this.readIndex({fresh:!0})}catch{u=!0}let I=!i&&h.length>0,L=b&&Array.isArray(b.stickers)?b.stickers:[],x=[],f=[],E=[],k=[],O=[],y=[],S=new Set,C=new Set;if(!u&&!I)for(let m of L){let N="",F=!1;try{N=this._safeMediaFilename(m),F=g.existsSync(T.join(this.mediaDir,N))}catch{F=!1}let $=null,Se=null;if(!F&&typeof m?.hash=="string"&&/^[a-f0-9]{64}$/i.test(m.hash)){let J=p.get(m.hash.toLowerCase())||[];for(let oe of J)try{let we=de(g.readFileSync(T.join(this.mediaDir,oe))),ie=T.extname(oe).slice(1).toLowerCase();if(we&&we===ie){$=ie,Se=oe,F=!0,f.push({id:m.id||"",name:m.name||"",hash:m.hash,oldExt:m.ext||"",actualExt:ie});break}}catch{}}if(!F){x.push({id:m.id||"",name:m.name||"",hash:m.hash||"",ext:m.ext||""});continue}y.push($?{...m,hash:m.hash.toLowerCase(),ext:$,_repairedExt:!0,_actualFile:Se,_origRecord:m}:m);let z=String(m.id||"").trim();!z||S.has(z)?k.push({id:z,name:m.name||""}):S.add(z);let q=String(m.name||""),V="",ne=!1;try{V=W(q),ne=!!q&&V===q}catch{V="",ne=!1}if(ne||O.push({id:z,name:q}),V){let J=V.toLowerCase();C.has(J)?E.push({id:z,name:q}):C.add(J)}}let w=new Set,d=new Set;for(let m of y){try{w.add(s(this._safeMediaFilename(m)))}catch{}m._actualFile&&w.add(s(m._actualFile)),m.hash&&d.add(String(m.hash).toLowerCase())}let v=u||I?[]:h.filter(m=>!w.has(s(m))),_=!1,A={};if(a)try{let m=JSON.parse(g.readFileSync(this.fingerprintsPath,"utf8"));m&&typeof m=="object"&&!Array.isArray(m)?A=m:_=!0}catch{_=!0}let D=u||I||_?[]:Object.keys(A).filter(m=>!d.has(m)),P=u||I||_?[]:Object.entries(A).filter(([m,N])=>d.has(m)&&N&&typeof N=="object"&&Object.keys(N).some(F=>F.startsWith("_"))).map(([m])=>m),j=[];if(l)for(let m of g.readdirSync(this.batchesDir)){let N=T.join(this.batchesDir,m);try{g.statSync(N).isFile()&&(/^(?:tag_batch_|sheet_).*\.(png|jpg|webp)$/i.test(m)||m.endsWith(".tmp"))&&j.push(m)}catch{}}let H={corruptedIndex:u,missingIndexWithMedia:I,corruptedFingerprints:_,missingMedia:x,extMismatches:f,orphanMedia:v,staleFingerprints:D,bloatedFingerprints:P,duplicateNames:E,duplicateIds:k,invalidNames:O,staleBatches:j},se=(u?1:0)+(I?1:0)+(_?1:0)+x.length+f.length+v.length+D.length+P.length+E.length+k.length+O.length+j.length;return{empty:!1,doc:b,hasIndex:i,corruptedIndex:u,missingIndexWithMedia:I,corruptedFingerprints:_,stickers:L,keptStickers:y,fps:A,issues:H,issueCount:se}},n=()=>{let i=r(),c={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,fixedMetadata:0,cleanedBatches:0};if(i.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:i.issues,repairedCounts:c,backupPath:null};let a=null,l=null,h=!1;if(e&&i.issueCount>0){let{doc:u,hasIndex:b,corruptedIndex:I,missingIndexWithMedia:L,corruptedFingerprints:x,keptStickers:f,fps:E,issues:k}=i;if(!I&&!L){if((k.missingMedia.length>0||k.extMismatches.length>0||k.duplicateIds.length>0||k.invalidNames.length>0||k.duplicateNames.length>0)&&u){if(b){let w=new Date().toISOString().replace(/[:.]/g,"-");a=T.join(this.dataDir,`library.json.bak.${w}`),G(a,g.readFileSync(this.indexPath))}let y=new Set,S=new Set,C=[];for(let w of f){let d={...w},v=d._actualFile||null,_=d._origRecord||null,A=!!d._repairedExt;if(delete d._repairedExt,delete d._actualFile,delete d._origRecord,v){let H=`${d.hash}.${d.ext}`;if(v!==H){let se=T.join(this.mediaDir,v),m=T.join(this.mediaDir,H);if(!g.existsSync(m))try{g.renameSync(se,m),this._evictMediaLru(v)}catch{let N=_?{..._}:{...d};N.id&&y.add(String(N.id).trim()),N.name&&S.add(String(N.name).toLowerCase()),C.push(N);continue}}}let D=String(d.id||"").trim();(!D||y.has(D))&&(d.id=`stk_${Y.randomBytes(6).toString("hex")}`,A=!0),y.add(d.id);let P="";try{P=W(d.name||"")}catch{P=`sticker_${d.id.slice(-6)}`}let j=he(H=>S.has(H),P);S.add(j.toLowerCase()),j!==d.name&&(d.name=j,A=!0),A&&(d.updatedAt=new Date().toISOString(),c.fixedMetadata++),C.push(d)}c.removedBrokenEntries=k.missingMedia.length,u.stickers=C,this._writeIndex(u),h=!0}if(k.orphanMedia.length>0){let y=new Date().toISOString().replace(/[:.]/g,"-");l=T.join(this.dataDir,`orphan_media.bak.${y}`),g.mkdirSync(l,{recursive:!0});for(let S of k.orphanMedia){let C=T.join(this.mediaDir,S),w=T.join(l,S);try{try{g.renameSync(C,w)}catch{g.copyFileSync(C,w),g.unlinkSync(C)}this._evictMediaLru(S),c.removedOrphanMedia++,h=!0}catch{}}}if(x){let y=new Date().toISOString().replace(/[:.]/g,"-");try{G(T.join(this.dataDir,`fingerprints.json.bak.${y}`),g.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),c.resetCorruptedFingerprints=1,h=!0}else if(k.staleFingerprints.length>0||k.bloatedFingerprints.length>0){for(let y of k.staleFingerprints)delete E[y];this.writeFingerprints(E),c.prunedFingerprints=k.staleFingerprints.length,c.compactedFingerprints=k.bloatedFingerprints.length,h=!0}}for(let O of k.staleBatches)try{g.unlinkSync(T.join(this.batchesDir,O)),c.cleanedBatches++,h=!0}catch{}}let p=e&&h?r():i;return{healthy:p.issueCount===0,hadIssues:i.issueCount>0,repaired:h,dataDir:this.dataDir,totalStickers:p.stickers.length,issueCount:p.issueCount,issues:p.issues,repairedCounts:c,backupPath:a,orphanBackupDir:l}};return e?(this._ensureDirs(),R(this.lockPath,n)):n()}_hasExistingMediaFiles(){if(!g.existsSync(this.mediaDir))return!1;try{for(let e of g.readdirSync(this.mediaDir))if(!Ae(e))try{if(g.statSync(T.join(this.mediaDir,e)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(e,{lang:t}={}){if(!e||g.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let s=Ce(t),r=T.join(e,"assets","starter",s==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),n=T.join(e,"assets","starter","welcome_sticker.png"),i=g.existsSync(r)?r:n;return g.existsSync(i)?R(this.lockPath,()=>{if(g.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let c=g.readFileSync(i),a=de(c);if(!a)return!1;let l=Le(c),h=T.join(this.mediaDir,`${l}.${a}`);g.existsSync(h)||G(h,c);let p=new Date().toISOString(),u=this._emptyIndex();return u.seededStarter=!0,u.stickers.push({id:`stk_${l.slice(0,12)}`,name:s==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:s==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:l,dhash:null,ext:a,animated:!1,width:256,height:256,bytes:c.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:p,updatedAt:p}),this._writeIndex(u),!0}):!1}};var Oe=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","bye","wave","goodbye"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","sad","cry","panic","cooked","help","sweat"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","smirk","teasing","troll","cheeky"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]}];function Pe(o,e,t,s=5){if(!Array.isArray(e)||e.length===0)return null;let r=String(o||"").replace(/\u200B/g,""),n=r.trim();if(!n)return null;if(r.includes("`")){let x=r.length,f=0,E=0,k=0;for(;f<x;){let O=f===0||r.charCodeAt(f-1)===10;if(!k&&O){let y=f;for(;y<x&&y-f<3&&r.charCodeAt(y)===32;)y++;if(y<x&&r.charCodeAt(y)===96){let S=0;for(;y+S<x&&r.charCodeAt(y+S)===96;)S++;if(S>=3){let C=r.indexOf(`
`,y+S),w=C===-1?x:C;if(!E){E=S,f=C===-1?x:C+1;continue}let d=y+S;for(;d<w&&(r.charCodeAt(d)===32||r.charCodeAt(d)===9||r.charCodeAt(d)===13);)d++;if(S>=E&&d===w){E=0,f=C===-1?x:C+1;continue}}}}if(E){let y=r.indexOf(`
`,f);f=y===-1?x:y+1;continue}if(r.charCodeAt(f)===96){let y=0;for(;f+y<x&&r.charCodeAt(f+y)===96;)y++;k?y===k&&(k=0):k=y,f+=y;continue}f++}if(E||k)return null}let i=r.match(/:([^:\s\r\n`]{1,18})$/);if(i){let x=r.length-i[0].length,f=x>0?r[x-1]:"",E=r.lastIndexOf(`
`,x-1)+1,k=r.slice(E,x),O=x===0||/\s/.test(f)||f.charCodeAt(0)>127,y=/^[A-Za-z0-9_\u0080-\uFFFF]/.test(i[1]),S=x>0&&!/\s/.test(f)&&/:[^:\s\r\n][^:\r\n]{0,31}$/.test(k.replace(/:[^:\r\n]{1,32}:/g,""));if(O&&y&&!S){let C=i[1].toLowerCase(),w=[];for(let d=0;d<e.length;d++){let v=e[d],_=v._nameL??(v.name||"").toLowerCase(),A=v._kwL??(v.keywords||"").toLowerCase(),D=v._catL??(v.category||"").toLowerCase(),P=0;_===C?P+=160:_.startsWith(C)?P+=95:_.includes(C)&&(P+=65),A.includes(C)&&(P+=32),D.includes(C)&&(P+=20),P>0&&(P+=v._boost??(v.annotated?16:0)+(v.pinned?14:0)+Math.min(8,v.useCount||0),w.push({score:P,sticker:v}))}return w.sort((d,v)=>v.score-d.score),w.length===0?null:{mode:"colon",trigger:i[0],replaceLen:i[0].length,items:w.slice(0,s).map(d=>d.sticker)}}}if(n.length<2||n.length>48||/[\r\n]/.test(n)||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(n)||/:[^:\r\n]{1,32}:\s*$/.test(n))return null;let c=n.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),a=(c[c.length-1]||n).slice(-10),l=a.toLowerCase(),h=new Set;l.length>=2&&h.add(l);let p=l.replace(/[?!？！]+/g,"");p.length>=2&&p.length<=6&&h.add(p);for(let x=0;x<=p.length-2;x++){let f=p.slice(x,x+2);/[\u4e00-\u9fa5]{2}/.test(f)&&h.add(f)}let u=!1;for(let x=0;x<t.length;x++){let f=t[x];if(f.match.test(a)||f.match.test(n.slice(-14))){u=!0;for(let E=0;E<f.expand.length;E++)h.add(f.expand[E].toLowerCase())}}let b=[],I=u?28:40,L=Array.from(h);for(let x=0;x<e.length;x++){let f=e[x],E=f._nameL??(f.name||"").toLowerCase(),k=f._kwL??(f.keywords||"").toLowerCase(),O=f._catL??(f.category||"").toLowerCase(),y=0;p.length>=2&&E.includes(p)&&(y+=65),p.length>=2&&k.includes(p)&&(y+=45);for(let S=0;S<L.length;S++){let C=L[S];C.length<2||(E.includes(C)&&(y+=26),k.includes(C)&&(y+=18),O.includes(C)&&(y+=10))}y>=I&&(y+=f._boost??(f.annotated?18:0)+(f.pinned?14:0)+Math.min(8,f.useCount||0),b.push({score:y,sticker:f}))}return b.sort((x,f)=>f.score-x.score),b.length===0?null:{mode:"phrase",trigger:a,replaceLen:n.length<=8?n.length:0,items:b.slice(0,s).map(x=>x.sticker)}}function Je({mode:o="ipc",baseUrl:e="",token:t="",instanceId:s=""}={}){let r=Oe.map(l=>`{ match: ${l.match.toString()}, expand: ${JSON.stringify(l.expand)} }`).join(`,
      `),n=JSON.stringify(Object.fromEntries(ce.map(l=>[l.key,l.en]))),i=o==="http",c=String(s||(i?"sidecar":"ipc"));return`;(() => {
  try {${i?`
    const HTTP_BASE = ${JSON.stringify(String(e||"").replace(/\/+$/,""))};
    const HTTP_TOKEN = ${JSON.stringify(String(t||""))};
    const INSTANCE_ID = ${JSON.stringify(c)};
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
      ${r}
    ];
    const CAT_EN = Object.assign(Object.create(null), ${n});
    const matchInlineSuggestionsCore = ${Pe.toString()};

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
})();`}function Be({baseUrl:o,token:e,instanceId:t}={}){return Je({mode:"http",baseUrl:o,token:e,instanceId:t})}import ge from"node:crypto";import Ne from"node:fs";import Xe from"node:http";import Qe from"node:net";import Ze from"node:os";import K from"node:path";var et=/^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i,tt=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i,rt=/^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i,me=8*1024*1024,st=4*1024*1024;function nt(o){return et.test(String(o||"").trim())}function ye(o=process.platform,e=process.env,t=Ze.homedir()){if(e?.AGY_DEVTOOLS_PORT_FILE)return K.resolve(e.AGY_DEVTOOLS_PORT_FILE);if(o==="win32"){let r=e?.APPDATA||K.join(t,"AppData","Roaming");return K.join(r,"Antigravity","DevToolsActivePort")}if(o==="darwin")return K.join(t,"Library","Application Support","Antigravity","DevToolsActivePort");let s=e?.XDG_CONFIG_HOME||K.join(t,".config");return K.join(s,"Antigravity","DevToolsActivePort")}function De({portFile:o=ye(),env:e=process.env}={}){let t=Number.parseInt(String(e?.AGY_CDP_PORT||""),10);if(Number.isInteger(t)&&t>0&&t<=65535)return{port:t,source:"env:AGY_CDP_PORT",portFile:o};try{if(!Ne.existsSync(o))return{port:null,source:"missing",portFile:o};let s=Ne.readFileSync(o,"utf8").split(/\r?\n/,1)[0].trim(),r=Number.parseInt(s,10);if(Number.isInteger(r)&&r>0&&r<=65535)return{port:r,source:"DevToolsActivePort",portFile:o}}catch{}return{port:null,source:"invalid",portFile:o}}function Me(o,{timeoutMs:e=2e3}={}){return new Promise((t,s)=>{let r=!1,n=null,i=(a,l)=>{if(!r)if(r=!0,clearTimeout(c),a){try{n?.destroy()}catch{}s(a)}else t(l)},c=setTimeout(()=>i(new Error("CDP /json/list timed out")),e);n=Xe.get({host:"127.0.0.1",port:o,path:"/json/list"},a=>{if(a.statusCode!==200)return a.resume(),i(new Error(`CDP /json/list returned HTTP ${a.statusCode}`));let l=[],h=0,p=!1;a.on("data",u=>{if(h+=u.length,h>st)return a.destroy(),i(new Error("CDP /json/list exceeded 4 MiB limit"));l.push(u)}),a.on("aborted",()=>i(new Error("CDP /json/list response aborted"))),a.on("error",u=>i(u)),a.on("end",()=>{p=!0;try{let u=JSON.parse(Buffer.concat(l).toString("utf8"));i(null,Array.isArray(u)?u:[])}catch(u){i(u)}}),a.on("close",()=>{p||i(new Error("CDP /json/list connection closed prematurely"))})}),n.on("error",a=>i(a))})}function Re(o){return Array.isArray(o)?o.filter(e=>{if(!e||e.type!=="page")return!1;let t=String(e.webSocketDebuggerUrl||""),s=String(e.url||""),r=String(e.title||"");return!(!rt.test(t)||!tt.test(s)||/devtools|chrome-extension|about:blank/i.test(s)||/agy stickers studio|mcp-app/i.test(r)||/\/studio\.html/i.test(s))}):[]}function fe(o,e=1){let t=o.length,s=ge.randomBytes(4),r;t<126?(r=Buffer.alloc(6),r[0]=128|e,r[1]=128|t,s.copy(r,2)):t<65536?(r=Buffer.alloc(8),r[0]=128|e,r[1]=254,r.writeUInt16BE(t,2),s.copy(r,4)):(r=Buffer.alloc(14),r[0]=128|e,r[1]=255,r.writeBigUInt64BE(BigInt(t),2),s.copy(r,10));let n=Buffer.allocUnsafe(t);for(let i=0;i<t;i++)n[i]=o[i]^s[i&3];return Buffer.concat([r,n])}function ot(o){if(o.length<2)return null;let e=!!(o[0]&128),t=o[0]&15,s=!!(o[1]&128),r=o[1]&127,n=2;if(r===126){if(o.length<4)return null;r=o.readUInt16BE(2),n=4}else if(r===127){if(o.length<10)return null;r=Number(o.readBigUInt64BE(2)),n=10}if(!Number.isSafeInteger(r)||r>me)throw new Error("CDP WebSocket frame exceeded 8 MiB limit");let i=s?4:0;if(o.length<n+i+r)return null;let c=Buffer.from(o.subarray(n+i,n+i+r));if(s){let a=o.subarray(n,n+4);for(let l=0;l<c.length;l++)c[l]^=a[l&3]}return{fin:e,opcode:t,payload:c,remaining:o.subarray(n+i+r)}}function Fe(o,e,{timeoutMs:t=4e3}={}){return new Promise((s,r)=>{let n;try{n=new URL(String(o||""))}catch{return r(new Error("Invalid CDP WebSocket URL"))}if(n.protocol!=="ws:"||!nt(n.hostname))return r(new Error("Refusing non-loopback CDP WebSocket endpoint"));let i=Number(n.port||80),c=n.hostname==="::1"||n.hostname==="[::1]"?"::1":n.hostname,a=(n.pathname||"/")+(n.search||""),l=ge.randomBytes(16).toString("base64"),h=ge.createHash("sha1").update(l+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64"),p=!1,u=!1,b=Buffer.alloc(0),I=[],L=0,x=!1,f=1,E=new Map,k=Qe.connect({host:c,port:i}),O=setTimeout(()=>S(new Error("CDP session timed out")),t),y=w=>{for(let{reject:d}of E.values())d(w);E.clear()},S=(w,d)=>{if(!p){p=!0,clearTimeout(O),w&&y(w);try{u&&!k.destroyed&&k.write(fe(Buffer.alloc(0),8))}catch{}try{k.destroy()}catch{}w?r(w):s(d)}},C=(w,d={})=>new Promise((v,_)=>{if(p||!u)return _(new Error("CDP session is not open"));let A=f++;E.set(A,{resolve:v,reject:_});let D=JSON.stringify({id:A,method:w,params:d});try{k.write(fe(Buffer.from(D,"utf8"),1))}catch(P){E.delete(A),_(P)}});k.on("error",w=>S(w)),k.on("close",()=>{p||S(new Error("CDP WebSocket closed before completion"))}),k.on("connect",()=>{let w=[`GET ${a} HTTP/1.1`,`Host: ${n.host}`,"Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Key: ${l}`,"Sec-WebSocket-Version: 13","",""].join(`\r
`);k.write(w)}),k.on("data",w=>{if(b=Buffer.concat([b,w]),b.length>me)return S(new Error("CDP WebSocket receive buffer exceeded 8 MiB limit"));if(!u){let d=b.indexOf(`\r
\r
`);if(d<0)return;let v=b.subarray(0,d).toString("utf8");if(b=b.subarray(d+4),!/^HTTP\/1\.1 101\b/i.test(v))return S(new Error(`CDP WebSocket upgrade failed: ${v.split(`\r
`,1)[0]}`));let _=v.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);if(!_||_[1].trim()!==h)return S(new Error("CDP WebSocket Sec-WebSocket-Accept mismatch"));u=!0,Promise.resolve().then(()=>e(C)).then(A=>S(null,A)).catch(A=>S(A))}for(;!p;){let d;try{d=ot(b)}catch(_){return S(_)}if(!d)break;if(b=d.remaining,d.opcode===9){k.write(fe(d.payload,10));continue}if(d.opcode===10)continue;if(d.opcode===8)return S(new Error("CDP WebSocket closed by target"));if(d.opcode===0){if(!x)return S(new Error("Unexpected WebSocket continuation frame"))}else if(d.opcode===1||d.opcode===2){if(x)return S(new Error("Interleaved WebSocket data frame inside fragmented message"));x=!d.fin}else return S(new Error(`Unsupported WebSocket opcode: ${d.opcode}`));if(L+=d.payload.length,L>me)return S(new Error("CDP WebSocket message exceeded 8 MiB cumulative limit"));if(I.push(d.payload),!d.fin)continue;let v=Buffer.concat(I).toString("utf8");I=[],L=0,x=!1;try{let _=JSON.parse(v);if(_&&typeof _.id=="number"&&E.has(_.id)){let A=E.get(_.id);E.delete(_.id),_.error?A.reject(new Error(_.error.message||"CDP error")):A.resolve(_.result)}}catch{}}})})}var je={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},at=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i,ct=48*1024*1024,lt=512,dt=64*1024,ut=15e3;function ht(o){if(!Number.isInteger(o)||o<=0)return!1;try{return process.kill(o,0),!0}catch(e){return e?.code==="EPERM"}}function pt(o,e){let t=Buffer.from(String(o||""),"utf8"),s=Buffer.from(String(e||""),"utf8");return t.length===0||t.length!==s.length?!1:be.timingSafeEqual(t,s)}function $e(o,e=dt){return new Promise((t,s)=>{let r=[],n=0;o.on("data",i=>{if(n+=i.length,n>e){o.destroy(),s(new Error("Payload too large"));return}r.push(i)}),o.on("end",()=>{try{let i=Buffer.concat(r).toString("utf8").trim();t(i?JSON.parse(i):{})}catch{s(new Error("Invalid JSON body"))}}),o.on("error",s)})}function re(o){try{let e=new URL(String(o||""));return at.test(e.origin)?e.origin:""}catch{return""}}function B(o,e,t,s=""){let r={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",Vary:"Origin"};if(s&&(r["Access-Control-Allow-Origin"]=s,r["Access-Control-Allow-Headers"]="Content-Type, X-Agy-Stickers-Token",r["Access-Control-Allow-Methods"]="GET, POST, OPTIONS"),o.writeHead(e,r),e===204)return o.end();o.end(JSON.stringify(t))}var xe=class{constructor({dataDir:e,portFile:t=ye(),env:s=process.env,cdpSession:r=Fe,listTargets:n=Me,allowedOrigins:i=[]}={}){this.dataDir=pe(e),this.indexPath=te.join(this.dataDir,"library.json"),this.mediaDir=te.join(this.dataDir,"media"),this.leasePath=te.join(this.dataDir,".sidecar-lease.json"),this.portFile=t,this.env=s,this.cdpSession=r,this.listTargets=n,this.instanceId=be.randomBytes(12).toString("hex"),this.token=be.randomBytes(24).toString("hex"),this.allowedOrigins=new Set;for(let c of i||[]){let a=re(c);a&&this.allowedOrigins.add(a)}this.server=null,this.port=0,this.baseUrl="",this.pollTimer=null,this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"},this._mediaLru=new Map,this._mediaLruBytes=0}_ensureLibraryCache(){try{let e=M.statSync(this.indexPath);if(this._libCache.mtimeMs===e.mtimeMs&&this._libCache.size===e.size)return this._libCache;let t=JSON.parse(M.readFileSync(this.indexPath,"utf8")),s=(Array.isArray(t.stickers)?t.stickers:[]).map(n=>({id:n.id,name:n.name,category:n.category||"\u65E5\u5E38\u53CD\u5E94",keywords:n.keywords||"",ext:n.ext,hash:n.hash,animated:!!n.animated,annotated:!!n.annotated,pinned:!!n.pinned,useCount:Number(n.useCount||0)})),r=t&&typeof t.prefs=="object"&&t.prefs?t.prefs:{};return this._libCache={mtimeMs:e.mtimeMs,size:e.size,list:s,prefs:r,sig:`${e.mtimeMs}:${e.size}`},this._libCache}catch{return{mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"}}}_readMediaUrl(e,t){if(!/^[a-f0-9]{64}$/.test(e)||!je[t])return null;let s=`${e}.${t}`,r=this._mediaLru.get(s);if(r)return this._mediaLru.delete(s),this._mediaLru.set(s,r),r;let n=te.join(this.mediaDir,s);if(!M.existsSync(n))return null;let i=`data:${je[t]};base64,${M.readFileSync(n).toString("base64")}`;if(i.length<4*1024*1024){for(;(this._mediaLruBytes+i.length>ct||this._mediaLru.size>=lt)&&this._mediaLru.size>0;){let c=this._mediaLru.keys().next().value,a=this._mediaLru.get(c);this._mediaLru.delete(c),this._mediaLruBytes-=a?a.length:0}this._mediaLru.set(s,i),this._mediaLruBytes+=i.length}return i}async _handleRequest(e,t){let s=String(e.headers.origin||""),r="";if(s){let a=re(s);if(!a||!this.allowedOrigins.has(a))return B(t,403,{error:"Forbidden origin"});r=a}if(e.method==="OPTIONS")return B(t,204,{},r);let n=e.headers["x-agy-stickers-token"];if(!pt(n,this.token))return B(t,401,{error:"Unauthorized"},r);let i;try{i=new URL(e.url||"/",`http://127.0.0.1:${this.port||1}`)}catch{return B(t,400,{error:"Bad request URL"},r)}let c=i.pathname;if(e.method==="GET"&&c==="/api/health")return B(t,200,{ok:!0,mode:"sidecar",version:ke,instanceId:this.instanceId},r);if(e.method==="GET"&&c==="/api/version")return B(t,200,{sig:this._ensureLibraryCache().sig},r);if(e.method==="GET"&&c==="/api/list")return B(t,200,this._ensureLibraryCache().list,r);if(e.method==="GET"&&c==="/api/prefs")return B(t,200,this._ensureLibraryCache().prefs,r);if(e.method==="GET"&&c==="/api/media"){let a=String(i.searchParams.get("hash")||""),l=String(i.searchParams.get("ext")||""),h=this._readMediaUrl(a,l);return h?B(t,200,{url:h},r):B(t,404,{error:"Not found"},r)}if(e.method==="POST"&&c==="/api/media-batch")try{let a=await $e(e),l={};for(let h of Array.isArray(a?.items)?a.items.slice(0,32):[]){let p=String(h?.hash||""),u=String(h?.ext||""),b=this._readMediaUrl(p,u);b&&(l[`${p}.${u}`]=b)}return B(t,200,l,r)}catch(a){return B(t,400,{error:a.message},r)}if(e.method==="POST"&&c==="/api/pin")try{let a=await $e(e),l=new ee(this.dataDir,{createDirs:!1}),h=a?.id||a?.name;if(!h)return B(t,400,{error:"Missing id or name"},r);let p=l.togglePin(String(h));return this._libCache.mtimeMs=-1,B(t,200,{pinned:!!p?.pinned},r)}catch(a){return B(t,400,{error:a.message},r)}return B(t,404,{error:"Not found"},r)}start(){return this.server?Promise.resolve({port:this.port,baseUrl:this.baseUrl}):new Promise((e,t)=>{let s=it.createServer((r,n)=>{this._handleRequest(r,n).catch(()=>{n.headersSent||B(n,500,{error:"Internal server error"})})});s.once("error",t),s.listen(0,"127.0.0.1",()=>{let r=s.address();this.server=s,this.port=typeof r=="object"&&r?r.port:0,this.baseUrl=`http://127.0.0.1:${this.port}`,e({port:this.port,baseUrl:this.baseUrl})})})}_claimOrRenewLease(){let e=Date.now();try{if(M.existsSync(this.leasePath)){let s=JSON.parse(M.readFileSync(this.leasePath,"utf8"));if(s&&s.instanceId&&s.instanceId!==this.instanceId&&e-Number(s.ts||0)<ut&&ht(Number(s.pid)))return!1}}catch{}let t=`${this.leasePath}.${process.pid}.${e}.tmp`;try{M.mkdirSync(this.dataDir,{recursive:!0}),M.writeFileSync(t,JSON.stringify({instanceId:this.instanceId,pid:process.pid,ts:e})),M.renameSync(t,this.leasePath)}catch{try{M.unlinkSync(t)}catch{}return!1}return!0}_releaseLease(){try{if(!M.existsSync(this.leasePath))return;let e=JSON.parse(M.readFileSync(this.leasePath,"utf8"));e&&e.instanceId===this.instanceId&&M.unlinkSync(this.leasePath)}catch{}}async syncOnce(){if(this.server||await this.start(),!this._claimOrRenewLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let{port:e,source:t}=De({portFile:this.portFile,env:this.env});if(!e)return{connected:!1,port:null,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let s;try{s=await this.listTargets(e)}catch{return{connected:!1,port:e,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0}}let r=Re(s),n=0,i=0,c=0,a=`(() => ({
      domTag: document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '',
      domReady: document.readyState !== 'loading',
      origin: location.origin,
      isAntigravity: Boolean(
        document.querySelector('.agy-composer-footer, .agy-sheet')
      )
    }))()`,l=Be({baseUrl:this.baseUrl,token:this.token,instanceId:this.instanceId});for(let h of r){let p=re(h.url);if(!p){c++;continue}try{let u=await this.cdpSession(h.webSocketDebuggerUrl,async b=>{let L=(await b("Page.getFrameTree",{}))?.frameTree?.frame,x=L?.id,f=re(L?.url||h.url);if(!x||f!==p)return"skipped";let E=v=>!v||!v.domReady||!v.isAntigravity||v.origin!==p?"skipped":v.domTag==="ipc"||v.domTag.startsWith("ipc:")||v.domTag===`sidecar:${this.instanceId}`?"already":"mount",k=await b("Runtime.evaluate",{expression:a,returnByValue:!0,awaitPromise:!1}),O=E(k?.result?.value);if(O!=="mount")return O;let S=(await b("Page.createIsolatedWorld",{frameId:x,worldName:"agy-stickers-isolated",grantUniveralAccess:!1}))?.executionContextId;if(typeof S!="number")return"skipped";let C=await b("Runtime.evaluate",{contextId:S,expression:a,returnByValue:!0,awaitPromise:!1}),w=E(C?.result?.value);return w!=="mount"?w:(this.allowedOrigins.add(p),(await b("Runtime.evaluate",{contextId:S,expression:l,returnByValue:!0,awaitPromise:!1}))?.exceptionDetails?"skipped":"mounted")});u==="mounted"?n++:u==="already"?i++:c++}catch{c++}}return{connected:!0,port:e,source:t,totalPages:r.length,mountedNow:n,alreadyMounted:i,skipped:c}}startPolling(e=3e3){if(this.pollTimer)return;let t=!1,s=async()=>{if(!t){t=!0;try{await this.syncOnce()}catch{}finally{t=!1}}};s(),this.pollTimer=setInterval(s,Math.max(1e3,Number(e)||3e3)),typeof this.pollTimer.unref=="function"&&this.pollTimer.unref()}async stop(){if(this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this._releaseLease(),this.server){let e=this.server;this.server=null,await new Promise(t=>e.close(()=>t()))}}};if(ve(import.meta.url)){let o=process.argv.includes("--once"),e=new xe;e.start().then(async()=>{if(o){let s=await e.syncOnce();console.log(JSON.stringify(s,null,2)),await e.stop();return}e.startPolling(3e3);let t=async()=>{await e.stop(),process.exit(0)};process.on("SIGINT",t),process.on("SIGTERM",t)}).catch(t=>{console.error(`[AGY Stickers Sidecar Error] ${t.message}`),process.exit(1)})}export{xe as SidecarController};
