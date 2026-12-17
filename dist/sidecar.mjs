import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
import ve from"node:crypto";import V from"node:fs";import He from"node:http";import G from"node:path";import{fileURLToPath as Ge}from"node:url";var ae="1.2.0";import H from"node:crypto";import f from"node:fs";import Te from"node:os";import k from"node:path";import{pathToFileURL as Ae}from"node:url";var X=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],K=new Map;for(let o of X){K.set(o.key.toLowerCase(),o.key),K.set(o.en.toLowerCase(),o.key);for(let e of o.aliases)K.set(e.toLowerCase(),o.key)}function q(o){let e=String(o||"").trim().toLowerCase();return!e||e==="auto"?"auto":e.startsWith("zh")?"zh":"en"}function ce(o){let e=q(o);if(e!=="auto")return e;let t=q(process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let r=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(r){let s=r.toLowerCase();if(s.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(s)&&!s.startsWith("c.")&&s!=="c"&&s!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function W(o){let e=String(o||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return e?K.get(e.toLowerCase())||e.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}var Xe=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([o,e,t])=>({envName:`${o}_API_KEY`,provider:e,defaultBaseUrl:t,baseUrlEnv:`${o}_BASE_URL`,modelEnv:`${o}_MODEL`}));var le=1,de=8*1024*1024,ot=64*1024*1024;var Q=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1}),Ie={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Oe=Buffer.from([137,80,78,71,13,10,26,10]);function F(o){return String(o??"").trim().replace(/^:+|:+$/g,"")}function te(o){let e=o||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||k.join(Te.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return k.resolve(e)}function ue(o){return!Buffer.isBuffer(o)||o.length<12?null:o.subarray(0,8).equals(Oe)?"png":o[0]===255&&o[1]===216&&o[2]===255?"jpg":o[0]===71&&o[1]===73&&o[2]===70&&o[3]===56&&(o[4]===55||o[4]===57)&&o[5]===97?"gif":o.toString("ascii",0,4)==="RIFF"&&o.toString("ascii",8,12)==="WEBP"?"webp":null}function Pe(o){return Ie[o]||"application/octet-stream"}function U(o){let e=F(o).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!e)throw new Error("Sticker name cannot be empty");return e.length>32?e.slice(0,32).trim():e}function Z(o){return String(o??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}function he(o){return H.createHash("sha256").update(o).digest("hex")}function pe(o){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,o)}function $(o,e){f.mkdirSync(k.dirname(o),{recursive:!0});let t=`${o}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;f.writeFileSync(t,e);let r=null;for(let s=0;s<10;s++)try{f.renameSync(t,o),r=null;break}catch(n){if(r=n,n&&(n.code==="EPERM"||n.code==="EBUSY"||n.code==="EACCES")){pe(35*(s+1));continue}break}if(r){try{f.unlinkSync(t)}catch{}throw r}}function Be(o){if(!Number.isInteger(o)||o<=0)return!1;try{return process.kill(o,0),!0}catch(e){return e?.code==="EPERM"}}function P(o,e,{timeoutMs:t=8e3}={}){f.mkdirSync(k.dirname(o),{recursive:!0});let r=`${process.pid}-${Date.now()}-${H.randomBytes(4).toString("hex")}`,s=null,n=Date.now()+t;for(;s===null;)try{s=f.openSync(o,"wx"),f.writeSync(s,`${process.pid}
${Date.now()}
${r}
`)}catch(i){if(i?.code!=="EEXIST")throw i;try{let a=f.statSync(o),c=Date.now()-a.mtimeMs,l=0;try{l=Number.parseInt(f.readFileSync(o,"utf8").split(/\r?\n/,1)[0],10)}catch{}let d=Number.isInteger(l)&&l>0,u=d&&Be(l),p=d&&!u&&c>250,m=!d&&c>15e3;if(p||m||!u&&c>12e4){f.unlinkSync(o);continue}}catch{}if(Date.now()>n)throw new Error("Library lock timed out; please retry");pe(25)}try{return e()}finally{try{f.closeSync(s)}catch{}try{f.readFileSync(o,"utf8").includes(r)&&f.unlinkSync(o)}catch{}}}function ee(o,e){let t=U(e);if(!o(t.toLowerCase()))return t;for(let r=2;r<1e4;r++){let s=`_${r}`,n=t.slice(0,Math.max(1,32-s.length))+s;if(!o(n.toLowerCase()))return n}return`stk_${H.randomBytes(4).toString("hex")}`}var Y=class{constructor(e,{createDirs:t=!0}={}){this.dataDir=te(e),this.indexPath=k.join(this.dataDir,"library.json"),this.fingerprintsPath=k.join(this.dataDir,"fingerprints.json"),this.mediaDir=k.join(this.dataDir,"media"),this.batchesDir=k.join(this.dataDir,"batches"),this.exportsDir=k.join(this.dataDir,"exports"),this.lockPath=k.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,t&&this._ensureDirs()}_ensureDirs(){f.mkdirSync(this.mediaDir,{recursive:!0}),f.mkdirSync(this.batchesDir,{recursive:!0}),f.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:le,updatedAt:new Date().toISOString(),prefs:{...Q},stickers:[]}}getPrefs(){return{...Q,...this.readIndex().prefs||{}}}savePrefs(e={}){return P(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r={...Q,...t.prefs||{},...e};return e.lang!==void 0&&(r.lang=q(e.lang)),e.autoTagGuided!==void 0&&(r.autoTagGuided=!!e.autoTagGuided),t.prefs=r,this._writeIndex(t),t.prefs})}_rebuildCache(e,t=-1,r=-1){let s=new Map,n=new Map,i=new Map,a={},c=0,l=0,d=0,u=0;for(let p of e.stickers)s.set(p.id,p),n.set(p.name,p),p.hash&&!i.has(p.hash)&&i.set(p.hash,p),a[p.category]=(a[p.category]||0)+1,p.animated&&c++,p.annotated&&l++,p.pendingTag&&d++,p.pinned&&u++;return this._cache={checkedAt:Date.now(),mtimeMs:t,size:r,doc:e,byId:s,byName:n,byHash:i,stats:{total:e.stickers.length,animated:c,annotated:l,pendingTag:d,pinned:u,categories:a}},this._cache}_loadCache(e=!1){let t=Date.now();if(!e&&this._cache&&t-this._cache.checkedAt<100)return this._cache;let r;try{r=f.statSync(this.indexPath)}catch(n){if(n&&n.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${n?.code||n?.message}); refusing to overwrite existing data`)}if(!e&&this._cache&&this._cache.mtimeMs===r.mtimeMs&&this._cache.size===r.size)return this._cache.checkedAt=t,this._cache;let s;try{s=JSON.parse(f.readFileSync(this.indexPath,"utf8"))}catch(n){throw new Error(`Corrupted or unreadable library.json (${n?.message||n}); refusing to overwrite existing data`)}if(!s||!Array.isArray(s.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(s,r.mtimeMs,r.size)}readIndex({fresh:e=!1}={}){return this._loadCache(e).doc}_writeIndex(e){e.schemaVersion=le,e.updatedAt=new Date().toISOString();let t=JSON.stringify(e,null,2);try{$(this.indexPath,t)}catch(n){throw this._cache=null,n}let r=Date.now(),s=Buffer.byteLength(t,"utf8");try{let n=f.statSync(this.indexPath);r=n.mtimeMs,s=n.size}catch{}this._rebuildCache(e,r,s)}readFingerprints(){if(!f.existsSync(this.fingerprintsPath))return{};try{let e=JSON.parse(f.readFileSync(this.fingerprintsPath,"utf8"));return e&&typeof e=="object"?e:{}}catch{return{}}}writeFingerprints(e){let t={};for(let[r,s]of Object.entries(e||{})){if(!s||typeof s!="object")continue;let n={};for(let[i,a]of Object.entries(s))i.startsWith("_")||(n[i]=a);t[r]=n}$(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(e){let t=String(e?.hash||""),r=String(e?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(t)||!["png","jpg","gif","webp"].includes(r))throw new Error(`Invalid sticker media reference: "${e?.id||e?.name||"unknown"}"`);return`${t}.${r}`}mediaPathFor(e){let t=k.resolve(this.mediaDir,this._safeMediaFilename(e)),r=k.relative(this.mediaDir,t);if(!r||r.startsWith("..")||k.isAbsolute(r))throw new Error("Sticker media path escapes media directory");return t}mediaUriFor(e){return Ae(this.mediaPathFor(e)).href}formatReply(e){return`![](${this.mediaUriFor(e)})`}listAll(){return this._loadCache().doc.stickers}getById(e){return this._loadCache().byId.get(e)||null}getByName(e){return this._loadCache().byName.get(F(e))||null}getByHash(e){return this._loadCache().byHash.get(e)||null}readMediaBytes(e){let t=this.mediaPathFor(e);if(!f.existsSync(t))throw new Error(`Local media file not found: ${e.name}`);return f.readFileSync(t)}_evictMediaLru(e){let t=this._mediaLru.get(e);t!==void 0&&(this._mediaLru.delete(e),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-t.length))}_cleanupOrphanMedia(e,t,r=null){if(t.length===0)return!1;let s=new Set(e.map(c=>`${c.hash}.${c.ext}`)),n=new Set(e.map(c=>c.hash)),i=r||this.readFingerprints(),a=!1;for(let c of t){let l="";try{l=this._safeMediaFilename(c)}catch{continue}if(!s.has(l)){this._evictMediaLru(l);try{f.unlinkSync(this.mediaPathFor(c))}catch{}}c.hash&&!n.has(c.hash)&&i[c.hash]&&(delete i[c.hash],a=!0)}if(!r&&a)try{this.writeFingerprints(i)}catch{}return a}readMediaDataUrl(e){let t=`${e.hash}.${e.ext}`,r=this._mediaLru.get(t);if(r)return this._mediaLru.delete(t),this._mediaLru.set(t,r),r;let s=this.readMediaBytes(e),n=`data:${Pe(e.ext)};base64,${s.toString("base64")}`,i=n.length,a=32*1024*1024;if(i<4*1024*1024){for(;(this._mediaLruBytes+i>a||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(t,n),this._mediaLruBytes+=i}return n}toPublicDetail(e){let t=this.mediaUriFor(e);return{id:e.id,name:e.name,category:e.category,keywords:e.keywords,ext:e.ext,animated:!!e.animated,width:e.width||0,height:e.height||0,annotated:!!e.annotated,pendingTag:!!e.pendingTag,pinned:!!e.pinned,useCount:Number(e.useCount||0),token:`:${e.name}:`,original:t,reply:`![](${t})`}}_allocateUniqueName(e,t,r=null){let s=new Set(e.filter(n=>n.id!==r).map(n=>n.name.toLowerCase()));return ee(n=>s.has(n),t)}addSticker(e){let t=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...e}]);if(t.errors.length>0)throw new Error(t.errors[0]);return t.added.length>0?{added:!0,duplicate:!1,sticker:t.added[0]}:{added:!1,duplicate:!0,sticker:t.duplicates[0]}}addStickersBatch(e){return!Array.isArray(e)||e.length===0?{added:[],duplicates:[],errors:[]}:P(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=new Map,s=new Set,n=new Map;for(let m of t.stickers)r.set(m.name.toLowerCase(),m),s.add(m.id),m.hash&&!n.has(m.hash)&&n.set(m.hash,m);let i=this.readFingerprints(),a=!1,c=[],l=[],d=[],u=new Date().toISOString();for(let m of e)try{let{name:L,category:S="\u65E5\u5E38\u53CD\u5E94",keywords:x="",buffer:h,meta:y={},annotated:g=!1,pendingTag:C=!1,dedupeByHash:w=!0,autoRename:T=!0}=m;if(!Buffer.isBuffer(h)||h.length===0)throw new Error("Image buffer is empty");if(h.length>de)throw new Error(`Sticker exceeds maximum size of ${Math.round(de/1024/1024)} MiB`);let v=y.ext||ue(h);if(!v)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let A=m.hash||he(h);if(w&&n.has(A)){l.push(n.get(A));continue}let I=U(L||(T?`sticker_${A.slice(0,6)}`:"")),R=r.get(I.toLowerCase());if(R){if(!T){if(R.hash===A){l.push(R);continue}throw new Error(`Sticker name "${I}" already exists`)}I=ee(N=>r.has(N),I)}let B=k.join(this.mediaDir,`${A}.${v}`);f.existsSync(B)||$(B,h);let b=`stk_${A.slice(0,12)}`;s.has(b)&&(b=`stk_${A.slice(0,8)}_${H.randomBytes(2).toString("hex")}`);let E={id:b,name:I,category:W(S||"\u65E5\u5E38\u53CD\u5E94"),keywords:Z(x),hash:A,dhash:y.dhash||null,ext:v,animated:!!(y.animated??v==="gif"),width:Number(y.width||0),height:Number(y.height||0),bytes:h.length,annotated:!!g,pendingTag:!!C,pinned:!1,useCount:0,createdAt:u,updatedAt:u};t.stickers.push(E),r.set(I.toLowerCase(),E),s.add(b),n.set(A,E),c.push(E),y.fingerprint&&(i[A]=y.fingerprint,a=!0)}catch(L){d.push(L.message)}let p=[];if(c.length>0){let m=new Set(c.map(S=>S.id)),L=[];for(let S of t.stickers)S.isStarter&&!S.pinned&&!S.annotated&&!m.has(S.id)?p.push(S):L.push(S);p.length>0&&(t.stickers=L),this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,p,i)&&(a=!0)}return a&&this.writeFingerprints(i),{added:c,duplicates:l,errors:d,removedStarter:p.length}})}_findByKey(e,t){return e.find(r=>r.id===t)||e.find(r=>r.name===t)||null}updateSticker(e,{newName:t,category:r,keywords:s,annotated:n=!0,pendingTag:i}={}){return P(this.lockPath,()=>{let a=this.readIndex({fresh:!0}),c=F(e),l=this._findByKey(a.stickers,c);if(!l)throw new Error(`Sticker not found: "${c}"`);let d=l.name,u=l.name;if(t!==void 0&&String(t).trim()&&(u=U(t),u.toLowerCase()!==l.name.toLowerCase()&&a.stickers.some(m=>m.id!==l.id&&m.name.toLowerCase()===u.toLowerCase())))throw new Error(`Sticker name "${u}" already exists`);let p=s!==void 0?Z(s):l.keywords;return l.name=u,l.category=r!==void 0?W(r):l.category,l.keywords=p,n!==void 0&&(l.annotated=!!n),i!==void 0?l.pendingTag=!!i:(p.length>0||n===!0)&&(l.pendingTag=!1),l.updatedAt=new Date().toISOString(),this._writeIndex(a),{oldName:d,sticker:l}})}applyBatchTags(e,{markAnnotated:t=!1,onlyPending:r=!1,expectedUpdatedAt:s=null}={}){return!Array.isArray(e)||e.length===0?{updated:0,errors:[]}:P(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),i=0,a=[];for(let c of e){let l=F(c?.id||c?.name),d=this._findByKey(n.stickers,l);if(!d){a.push(`Sticker not found: ${l}`);continue}if(!(r&&(!d.pendingTag||d.annotated||s&&Object.prototype.hasOwnProperty.call(s,d.id)&&(d.updatedAt||"")!==s[d.id])))try{let u=c.name&&String(c.name).trim()?U(c.name):"",p=c.keywords!==void 0?Z(c.keywords):void 0;if(r&&(!u||!p)){a.push(`${l}: missing required name or keywords`);continue}u&&(d.name=this._allocateUniqueName(n.stickers,u,d.id)),c.category&&String(c.category).trim()&&(d.category=W(c.category)),p!==void 0&&(d.keywords=p),d.pendingTag=!1,t&&(d.annotated=!0),d.updatedAt=new Date().toISOString(),i++}catch(u){a.push(`${l}: ${u.message}`)}}return i>0&&this._writeIndex(n),{updated:i,errors:a}})}togglePin(e){return P(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=F(e),s=this._findByKey(t.stickers,r);if(!s)throw new Error(`Sticker not found: "${r}"`);return s.pinned=!s.pinned,s.updatedAt=new Date().toISOString(),this._writeIndex(t),s})}recordUsage(e,{defer:t=!1}={}){let r=F(e);if(t){let s=this.getById(r)||this.getByName(r);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(s.id,(this._pendingUsage.get(s.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),s):null}return P(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),n=this._findByKey(s.stickers,r);return n?(n.useCount=(n.useCount||0)+1,n.lastUsedAt=new Date().toISOString(),this._writeIndex(s),n):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let e=new Map(this._pendingUsage);this._pendingUsage.clear();try{P(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=!1,s=new Date().toISOString();for(let[n,i]of e){let a=t.stickers.find(c=>c.id===n);a&&(a.useCount=(a.useCount||0)+i,a.lastUsedAt=s,r=!0)}r&&this._writeIndex(t)})}catch{}}deleteSticker(e){return P(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=F(e),s=this._findByKey(t.stickers,r),n=s?t.stickers.indexOf(s):-1;if(n===-1)throw new Error(`Sticker not found: "${r}"`);let[i]=t.stickers.splice(n,1);return this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,[i]),i})}deleteStickersBatch({ids:e=[],clearAll:t=!1}={}){let r=t===!0,s=r?null:new Set((Array.isArray(e)?e:[]).map(n=>String(n??"").trim()).filter(Boolean));return!r&&s.size===0?{deletedCount:0,deletedIds:[]}:P(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),i=[],a=[];for(let c of n.stickers)r||s.has(c.id)?i.push(c):a.push(c);return i.length===0?{deletedCount:0,deletedIds:[]}:(n.stickers=a,this._writeIndex(n),this._cleanupOrphanMedia(a,i),{deletedCount:i.length,deletedIds:i.map(c=>c.id)})})}stats(){let e=this._loadCache().stats;return{...e,categories:{...e.categories}}}doctor({repair:e=!1}={}){let t=()=>{let r=f.existsSync(this.indexPath),s=f.existsSync(this.mediaDir),n=f.existsSync(this.fingerprintsPath),i=f.existsSync(this.batchesDir);if(!r&&!s&&!n&&!i)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:{missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},repairedCounts:{removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,fixedMetadata:0,cleanedBatches:0},backupPath:null};let a=r?this.readIndex({fresh:!0}):this._emptyIndex(),c=Array.isArray(a.stickers)?a.stickers:[],l=[],d=[],u=[],p=[],m=[],L=new Set,S=new Set;for(let b of c){let E="",N=!1;try{E=this._safeMediaFilename(b),N=f.existsSync(k.join(this.mediaDir,E))}catch{N=!1}if(!N){l.push({id:b.id||"",name:b.name||"",hash:b.hash||"",ext:b.ext||""});continue}m.push(b);let D=String(b.id||"").trim();!D||L.has(D)?u.push({id:D,name:b.name||""}):L.add(D);let M=String(b.name||""),O=U(M);(!M||O!==M)&&p.push({id:D,name:M});let j=O.toLowerCase();S.has(j)?d.push({id:D,name:M}):S.add(j)}let x=new Set,h=new Set;for(let b of m){try{x.add(this._safeMediaFilename(b))}catch{}b.hash&&h.add(b.hash)}let y=[];if(s)for(let b of f.readdirSync(this.mediaDir)){if(b.endsWith(".tmp"))continue;let E=k.join(this.mediaDir,b);try{if(!f.statSync(E).isFile())continue}catch{continue}x.has(b)||y.push(b)}let g=n?this.readFingerprints():{},C=Object.keys(g).filter(b=>!h.has(b)),w=Object.entries(g).filter(([b,E])=>h.has(b)&&E&&typeof E=="object"&&Object.keys(E).some(N=>N.startsWith("_"))).map(([b])=>b),T=[];if(i)for(let b of f.readdirSync(this.batchesDir)){let E=k.join(this.batchesDir,b);try{f.statSync(E).isFile()&&(/^sheet_.*\.(png|jpg|webp)$/i.test(b)||b.endsWith(".tmp"))&&T.push(b)}catch{}}let v={missingMedia:l,orphanMedia:y,staleFingerprints:C,bloatedFingerprints:w,duplicateNames:d,duplicateIds:u,invalidNames:p,staleBatches:T},A=l.length+y.length+C.length+w.length+d.length+u.length+p.length+T.length,I={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,fixedMetadata:0,cleanedBatches:0},R=null,B=!1;if(e&&A>0){if(l.length>0||u.length>0||p.length>0||d.length>0){if(r){let M=new Date().toISOString().replace(/[:.]/g,"-");R=k.join(this.dataDir,`library.json.bak.${M}`),$(R,f.readFileSync(this.indexPath))}let E=new Set,N=new Set,D=[];for(let M of m){let O={...M},j=!1,ie=String(O.id||"").trim();(!ie||E.has(ie))&&(O.id=`stk_${H.randomBytes(6).toString("hex")}`,j=!0),E.add(O.id);let _e=U(O.name||`sticker_${O.id.slice(-6)}`),J=ee(Le=>N.has(Le),_e);N.add(J.toLowerCase()),J!==O.name&&(O.name=J,j=!0),j&&(O.updatedAt=new Date().toISOString(),I.fixedMetadata++),D.push(O)}I.removedBrokenEntries=l.length,a.stickers=D,this._writeIndex(a),B=!0}for(let E of y)try{f.unlinkSync(k.join(this.mediaDir,E)),this._evictMediaLru(E),I.removedOrphanMedia++,B=!0}catch{}if(C.length>0||w.length>0){for(let E of C)delete g[E];this.writeFingerprints(g),I.prunedFingerprints=C.length,I.compactedFingerprints=w.length,B=!0}for(let E of T)try{f.unlinkSync(k.join(this.batchesDir,E)),I.cleanedBatches++,B=!0}catch{}}return{healthy:A===0||B,hadIssues:A>0,repaired:B,dataDir:this.dataDir,totalStickers:e&&B?m.length:c.length,issueCount:A,issues:v,repairedCounts:I,backupPath:R}};return e?(this._ensureDirs(),P(this.lockPath,t)):t()}ensureStarterSeeded(e,{lang:t}={}){if(!e||f.existsSync(this.indexPath))return!1;let r=ce(t),s=k.join(e,"assets","starter",r==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),n=k.join(e,"assets","starter","welcome_sticker.png"),i=f.existsSync(s)?s:n;return f.existsSync(i)?P(this.lockPath,()=>{if(f.existsSync(this.indexPath))return!1;let a=f.readFileSync(i),c=ue(a);if(!c)return!1;let l=he(a),d=k.join(this.mediaDir,`${l}.${c}`);f.existsSync(d)||$(d,a);let u=new Date().toISOString(),p=this._emptyIndex();return p.seededStarter=!0,p.stickers.push({id:`stk_${l.slice(0,12)}`,name:r==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:r==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:l,dhash:null,ext:c,animated:!1,width:256,height:256,bytes:a.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:u,updatedAt:u}),this._writeIndex(p),!0}):!1}};var fe=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","bye","wave","goodbye"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","sad","cry","panic","cooked","help","sweat"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","smirk","teasing","troll","cheeky"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]}];function ge(o,e,t,r=5){if(!Array.isArray(e)||e.length===0)return null;let s=String(o||"").replace(/\u200B/g,""),n=s.trim();if(!n)return null;let i=s.match(/:([^:\s\r\n]{1,18})$/);if(i){let x=i[1].toLowerCase(),h=[];for(let y=0;y<e.length;y++){let g=e[y],C=g._nameL??(g.name||"").toLowerCase(),w=g._kwL??(g.keywords||"").toLowerCase(),T=g._catL??(g.category||"").toLowerCase(),v=0;C===x?v+=160:C.startsWith(x)?v+=95:C.includes(x)&&(v+=65),w.includes(x)&&(v+=32),T.includes(x)&&(v+=20),v>0&&(v+=g._boost??(g.annotated?16:0)+(g.pinned?14:0)+Math.min(8,g.useCount||0),h.push({score:v,sticker:g}))}return h.sort((y,g)=>g.score-y.score),h.length===0?null:{mode:"colon",trigger:i[0],replaceLen:i[0].length,items:h.slice(0,r).map(y=>y.sticker)}}if(n.length<2||n.length>48||/[\r\n]/.test(n)||/```|https?:\/\/|[a-zA-Z]:\\|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(n)||/:[^:\r\n]{1,32}:\s*$/.test(n))return null;let a=n.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),c=(a[a.length-1]||n).slice(-10),l=c.toLowerCase(),d=new Set;l.length>=2&&d.add(l);let u=l.replace(/[?!？！]+/g,"");u.length>=2&&u.length<=6&&d.add(u);for(let x=0;x<=u.length-2;x++){let h=u.slice(x,x+2);/[\u4e00-\u9fa5]{2}/.test(h)&&d.add(h)}let p=!1;for(let x=0;x<t.length;x++){let h=t[x];if(h.match.test(c)||h.match.test(n.slice(-14))){p=!0;for(let y=0;y<h.expand.length;y++)d.add(h.expand[y].toLowerCase())}}let m=[],L=p?28:40,S=Array.from(d);for(let x=0;x<e.length;x++){let h=e[x],y=h._nameL??(h.name||"").toLowerCase(),g=h._kwL??(h.keywords||"").toLowerCase(),C=h._catL??(h.category||"").toLowerCase(),w=0;u.length>=2&&y.includes(u)&&(w+=65),u.length>=2&&g.includes(u)&&(w+=45);for(let T=0;T<S.length;T++){let v=S[T];v.length<2||(y.includes(v)&&(w+=26),g.includes(v)&&(w+=18),C.includes(v)&&(w+=10))}w>=L&&(w+=h._boost??(h.annotated?18:0)+(h.pinned?14:0)+Math.min(8,h.useCount||0),m.push({score:w,sticker:h}))}return m.sort((x,h)=>h.score-x.score),m.length===0?null:{mode:"phrase",trigger:c,replaceLen:n.length<=8?n.length:0,items:m.slice(0,r).map(x=>x.sticker)}}function Ne({mode:o="ipc",baseUrl:e="",token:t=""}={}){let r=fe.map(a=>`{ match: ${a.match.toString()}, expand: ${JSON.stringify(a.expand)} }`).join(`,
      `),s=JSON.stringify(Object.fromEntries(X.map(a=>[a.key,a.en])));return`;(() => {
  try {${o==="http"?`
    const HTTP_BASE = ${JSON.stringify(String(e||"").replace(/\/+$/,""))};
    const HTTP_TOKEN = ${JSON.stringify(String(t||""))};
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
      ${r}
    ];
    const CAT_EN = Object.assign(Object.create(null), ${s});
    const matchInlineSuggestionsCore = ${ge.toString()};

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
})();`}function me({baseUrl:o,token:e}={}){return Ne({mode:"http",baseUrl:o,token:e})}import se from"node:crypto";import ye from"node:fs";import De from"node:http";import Me from"node:net";import Re from"node:os";import z from"node:path";var Fe=/^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i,je=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i,Ue=/^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i;function ze(o){return Fe.test(String(o||"").trim())}function ne(o=process.platform,e=process.env,t=Re.homedir()){if(e?.AGY_DEVTOOLS_PORT_FILE)return z.resolve(e.AGY_DEVTOOLS_PORT_FILE);if(o==="win32"){let s=e?.APPDATA||z.join(t,"AppData","Roaming");return z.join(s,"Antigravity","DevToolsActivePort")}if(o==="darwin")return z.join(t,"Library","Application Support","Antigravity","DevToolsActivePort");let r=e?.XDG_CONFIG_HOME||z.join(t,".config");return z.join(r,"Antigravity","DevToolsActivePort")}function be({portFile:o=ne(),env:e=process.env}={}){let t=Number.parseInt(String(e?.AGY_CDP_PORT||""),10);if(Number.isInteger(t)&&t>0&&t<=65535)return{port:t,source:"env:AGY_CDP_PORT",portFile:o};try{if(!ye.existsSync(o))return{port:null,source:"missing",portFile:o};let r=ye.readFileSync(o,"utf8").split(/\r?\n/,1)[0].trim(),s=Number.parseInt(r,10);if(Number.isInteger(s)&&s>0&&s<=65535)return{port:s,source:"DevToolsActivePort",portFile:o}}catch{}return{port:null,source:"invalid",portFile:o}}function xe(o,{timeoutMs:e=2e3}={}){return new Promise((t,r)=>{let s=De.get({host:"127.0.0.1",port:o,path:"/json/list",timeout:e},n=>{if(n.statusCode!==200)return n.resume(),r(new Error(`CDP /json/list returned HTTP ${n.statusCode}`));let i=[],a=0;n.on("data",c=>{a+=c.length,a<=4194304&&i.push(c)}),n.on("end",()=>{try{let c=JSON.parse(Buffer.concat(i).toString("utf8"));t(Array.isArray(c)?c:[])}catch(c){r(c)}})});s.on("timeout",()=>s.destroy(new Error("CDP /json/list timed out"))),s.on("error",r)})}function Se(o){return Array.isArray(o)?o.filter(e=>{if(!e||e.type!=="page")return!1;let t=String(e.webSocketDebuggerUrl||""),r=String(e.url||""),s=String(e.title||"");return!(!Ue.test(t)||!je.test(r)||/devtools|chrome-extension|about:blank/i.test(r)||/agy stickers studio|mcp-app/i.test(s)||/\/studio\.html/i.test(r))}):[]}function re(o,e=1){let t=o.length,r=se.randomBytes(4),s;t<126?(s=Buffer.alloc(6),s[0]=128|e,s[1]=128|t,r.copy(s,2)):t<65536?(s=Buffer.alloc(8),s[0]=128|e,s[1]=254,s.writeUInt16BE(t,2),r.copy(s,4)):(s=Buffer.alloc(14),s[0]=128|e,s[1]=255,s.writeBigUInt64BE(BigInt(t),2),r.copy(s,10));let n=Buffer.allocUnsafe(t);for(let i=0;i<t;i++)n[i]=o[i]^r[i&3];return Buffer.concat([s,n])}function $e(o){if(o.length<2)return null;let e=!!(o[0]&128),t=o[0]&15,r=!!(o[1]&128),s=o[1]&127,n=2;if(s===126){if(o.length<4)return null;s=o.readUInt16BE(2),n=4}else if(s===127){if(o.length<10)return null;s=Number(o.readBigUInt64BE(2)),n=10}let i=r?4:0;if(o.length<n+i+s)return null;let a=Buffer.from(o.subarray(n+i,n+i+s));if(r){let c=o.subarray(n,n+4);for(let l=0;l<a.length;l++)a[l]^=c[l&3]}return{fin:e,opcode:t,payload:a,remaining:o.subarray(n+i+s)}}function we(o,e,{timeoutMs:t=4e3}={}){return new Promise((r,s)=>{let n;try{n=new URL(String(o||""))}catch{return s(new Error("Invalid CDP WebSocket URL"))}if(n.protocol!=="ws:"||!ze(n.hostname))return s(new Error("Refusing non-loopback CDP WebSocket endpoint"));let i=Number(n.port||80),a=n.hostname==="::1"||n.hostname==="[::1]"?"::1":n.hostname,c=(n.pathname||"/")+(n.search||""),l=se.randomBytes(16).toString("base64"),d=se.createHash("sha1").update(l+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64"),u=!1,p=!1,m=Buffer.alloc(0),L=[],S=Me.connect({host:a,port:i}),x=setTimeout(()=>h(new Error("CDP Runtime.evaluate timed out")),t),h=(y,g)=>{if(!u){u=!0,clearTimeout(x);try{p&&!S.destroyed&&S.write(re(Buffer.alloc(0),8))}catch{}try{S.destroy()}catch{}y?s(y):r(g)}};S.on("error",y=>h(y)),S.on("close",()=>{u||h(new Error("CDP WebSocket closed before response"))}),S.on("connect",()=>{let y=[`GET ${c} HTTP/1.1`,`Host: ${n.host}`,"Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Key: ${l}`,"Sec-WebSocket-Version: 13","",""].join(`\r
`);S.write(y)}),S.on("data",y=>{if(m=Buffer.concat([m,y]),m.length>8*1024*1024)return h(new Error("CDP WebSocket frame exceeded 8 MiB limit"));if(!p){let g=m.indexOf(`\r
\r
`);if(g<0)return;let C=m.subarray(0,g).toString("utf8");if(m=m.subarray(g+4),!/^HTTP\/1\.1 101\b/i.test(C))return h(new Error(`CDP WebSocket upgrade failed: ${C.split(`\r
`,1)[0]}`));let w=C.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);if(!w||w[1].trim()!==d)return h(new Error("CDP WebSocket Sec-WebSocket-Accept mismatch"));p=!0;let T=JSON.stringify({id:1,method:"Runtime.evaluate",params:{expression:String(e),returnByValue:!0,awaitPromise:!1}});S.write(re(Buffer.from(T,"utf8"),1))}for(;;){let g=$e(m);if(!g)break;if(m=g.remaining,g.opcode===9){S.write(re(g.payload,10));continue}if(g.opcode===8)return h(new Error("CDP WebSocket closed by target"));if(g.opcode===1||g.opcode===0){if(L.push(g.payload),!g.fin)continue;let C=Buffer.concat(L).toString("utf8");L=[];try{let w=JSON.parse(C);if(w.id===1)return w.error?h(new Error(w.error.message||"CDP error")):w.result?.exceptionDetails?h(new Error(w.result.exceptionDetails.text||"CDP evaluation exception")):h(null,w.result?.result?.value)}catch{}}}})})}var Ee={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Ce=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i,Ke=48*1024*1024,qe=512,We=64*1024;function Ye(o,e){let t=Buffer.from(String(o||""),"utf8"),r=Buffer.from(String(e||""),"utf8");return t.length===0||t.length!==r.length?!1:ve.timingSafeEqual(t,r)}function ke(o,e=We){return new Promise((t,r)=>{let s=[],n=0;o.on("data",i=>{if(n+=i.length,n>e){o.destroy(),r(new Error("Payload too large"));return}s.push(i)}),o.on("end",()=>{try{let i=Buffer.concat(s).toString("utf8").trim();t(i?JSON.parse(i):{})}catch{r(new Error("Invalid JSON body"))}}),o.on("error",r)})}function _(o,e,t,r=""){let s={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",Vary:"Origin"};if(r&&Ce.test(r)&&(s["Access-Control-Allow-Origin"]=r,s["Access-Control-Allow-Headers"]="Content-Type, X-Agy-Stickers-Token",s["Access-Control-Allow-Methods"]="GET, POST, OPTIONS"),o.writeHead(e,s),e===204)return o.end();o.end(JSON.stringify(t))}var oe=class{constructor({dataDir:e,portFile:t=ne(),env:r=process.env,cdpEval:s=we,listTargets:n=xe}={}){this.dataDir=te(e),this.indexPath=G.join(this.dataDir,"library.json"),this.mediaDir=G.join(this.dataDir,"media"),this.portFile=t,this.env=r,this.cdpEval=s,this.listTargets=n,this.token=ve.randomBytes(24).toString("hex"),this.server=null,this.port=0,this.baseUrl="",this.pollTimer=null,this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"},this._mediaLru=new Map,this._mediaLruBytes=0}_ensureLibraryCache(){try{let e=V.statSync(this.indexPath);if(this._libCache.mtimeMs===e.mtimeMs&&this._libCache.size===e.size)return this._libCache;let t=JSON.parse(V.readFileSync(this.indexPath,"utf8")),r=(Array.isArray(t.stickers)?t.stickers:[]).map(n=>({id:n.id,name:n.name,category:n.category||"\u65E5\u5E38\u53CD\u5E94",keywords:n.keywords||"",ext:n.ext,hash:n.hash,animated:!!n.animated,annotated:!!n.annotated,pinned:!!n.pinned,useCount:Number(n.useCount||0)})),s=t&&typeof t.prefs=="object"&&t.prefs?t.prefs:{};return this._libCache={mtimeMs:e.mtimeMs,size:e.size,list:r,prefs:s,sig:`${e.mtimeMs}:${e.size}`},this._libCache}catch{return{mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"}}}_readMediaUrl(e,t){if(!/^[a-f0-9]{64}$/.test(e)||!Ee[t])return null;let r=`${e}.${t}`,s=this._mediaLru.get(r);if(s)return this._mediaLru.delete(r),this._mediaLru.set(r,s),s;let n=G.join(this.mediaDir,r);if(!V.existsSync(n))return null;let i=`data:${Ee[t]};base64,${V.readFileSync(n).toString("base64")}`;if(i.length<4*1024*1024){for(;(this._mediaLruBytes+i.length>Ke||this._mediaLru.size>=qe)&&this._mediaLru.size>0;){let a=this._mediaLru.keys().next().value,c=this._mediaLru.get(a);this._mediaLru.delete(a),this._mediaLruBytes-=c?c.length:0}this._mediaLru.set(r,i),this._mediaLruBytes+=i.length}return i}async _handleRequest(e,t){let r=String(e.headers.origin||"");if(r&&!Ce.test(r))return _(t,403,{error:"Forbidden non-loopback origin"});if(e.method==="OPTIONS")return _(t,204,{},r);let s=e.headers["x-agy-stickers-token"];if(!Ye(s,this.token))return _(t,401,{error:"Unauthorized"},r);let n;try{n=new URL(e.url||"/",`http://127.0.0.1:${this.port||1}`)}catch{return _(t,400,{error:"Bad request URL"},r)}let i=n.pathname;if(e.method==="GET"&&i==="/api/health")return _(t,200,{ok:!0,mode:"sidecar",version:ae},r);if(e.method==="GET"&&i==="/api/version")return _(t,200,{sig:this._ensureLibraryCache().sig},r);if(e.method==="GET"&&i==="/api/list")return _(t,200,this._ensureLibraryCache().list,r);if(e.method==="GET"&&i==="/api/prefs")return _(t,200,this._ensureLibraryCache().prefs,r);if(e.method==="GET"&&i==="/api/media"){let a=String(n.searchParams.get("hash")||""),c=String(n.searchParams.get("ext")||""),l=this._readMediaUrl(a,c);return l?_(t,200,{url:l},r):_(t,404,{error:"Not found"},r)}if(e.method==="POST"&&i==="/api/media-batch")try{let a=await ke(e),c={};for(let l of Array.isArray(a?.items)?a.items.slice(0,32):[]){let d=String(l?.hash||""),u=String(l?.ext||""),p=this._readMediaUrl(d,u);p&&(c[`${d}.${u}`]=p)}return _(t,200,c,r)}catch(a){return _(t,400,{error:a.message},r)}if(e.method==="POST"&&i==="/api/pin")try{let a=await ke(e),c=new Y(this.dataDir,{createDirs:!1}),l=a?.id||a?.name;if(!l)return _(t,400,{error:"Missing id or name"},r);let d=c.togglePin(String(l));return this._libCache.mtimeMs=-1,_(t,200,{pinned:!!d?.pinned},r)}catch(a){return _(t,400,{error:a.message},r)}return _(t,404,{error:"Not found"},r)}start(){return this.server?Promise.resolve({port:this.port,baseUrl:this.baseUrl}):new Promise((e,t)=>{let r=He.createServer((s,n)=>{this._handleRequest(s,n).catch(()=>{n.headersSent||_(n,500,{error:"Internal server error"})})});r.once("error",t),r.listen(0,"127.0.0.1",()=>{let s=r.address();this.server=r,this.port=typeof s=="object"&&s?s.port:0,this.baseUrl=`http://127.0.0.1:${this.port}`,e({port:this.port,baseUrl:this.baseUrl})})})}async syncOnce(){this.server||await this.start();let{port:e,source:t}=be({portFile:this.portFile,env:this.env});if(!e)return{connected:!1,port:null,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let r;try{r=await this.listTargets(e)}catch{return{connected:!1,port:e,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0}}let s=Se(r),n=0,i=0,a=0,c=`(() => ({ ready: Boolean(globalThis.__agyStickersOverlayReady), domReady: document.readyState !== 'loading', hasChat: Boolean(document.querySelector('[data-lexical-editor="true"], .agy-composer-footer, [data-testid="user-message-content"]')) }))()`,l=me({baseUrl:this.baseUrl,token:this.token});for(let d of s)try{let u=await this.cdpEval(d.webSocketDebuggerUrl,c);if(u?.ready){i++;continue}if(!u?.domReady||!u?.hasChat){a++;continue}await this.cdpEval(d.webSocketDebuggerUrl,l),n++}catch{a++}return{connected:!0,port:e,source:t,totalPages:s.length,mountedNow:n,alreadyMounted:i,skipped:a}}startPolling(e=3e3){if(this.pollTimer)return;let t=!1,r=async()=>{if(!t){t=!0;try{await this.syncOnce()}catch{}finally{t=!1}}};r(),this.pollTimer=setInterval(r,Math.max(1e3,Number(e)||3e3)),typeof this.pollTimer.unref=="function"&&this.pollTimer.unref()}async stop(){if(this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this.server){let e=this.server;this.server=null,await new Promise(t=>e.close(()=>t()))}}},Ve=process.argv[1]&&G.resolve(process.argv[1]).toLowerCase()===G.resolve(Ge(import.meta.url)).toLowerCase();if(Ve){let o=process.argv.includes("--once"),e=new oe;e.start().then(async()=>{if(o){let r=await e.syncOnce();console.log(JSON.stringify(r,null,2)),await e.stop();return}e.startPolling(3e3);let t=async()=>{await e.stop(),process.exit(0)};process.on("SIGINT",t),process.on("SIGTERM",t)}).catch(t=>{console.error(`[AGY Stickers Sidecar Error] ${t.message}`),process.exit(1)})}export{oe as SidecarController};
