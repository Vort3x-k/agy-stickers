import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
import $e from"node:crypto";import te from"node:fs";import Yt from"node:http";import ve from"node:path";var Ge="1.2.1";import Ae from"node:fs";import mt from"node:path";import{fileURLToPath as yt}from"node:url";function We(n){let e=mt.resolve(String(n||""));try{return typeof Ae.realpathSync.native=="function"?Ae.realpathSync.native(e):Ae.realpathSync(e)}catch{return e}}function bt(n,e){let t=We(n),r=We(e);return process.platform==="win32"?t.toLowerCase()===r.toLowerCase():t===r}function Ke(n,e=process.argv[1]){return e?bt(e,yt(n)):!1}import Ee from"node:crypto";import T from"node:fs";import Ot from"node:os";import N from"node:path";import{pathToFileURL as It}from"node:url";import xt from"node:crypto";import ee from"node:fs";import qe from"node:path";function Ve(n){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,n)}function St(n){if(!Number.isInteger(n)||n<=0)return!1;try{return process.kill(n,0),!0}catch(e){return e?.code==="EPERM"}}function ce(n,e,{maxRetries:t=10,retryBaseMs:r=35}={}){ee.mkdirSync(qe.dirname(n),{recursive:!0});let s=`${n}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;ee.writeFileSync(s,e);let o=Math.max(1,Number(t)||1),i=Math.max(5,Number(r)||35),l=null;for(let c=0;c<o;c++)try{ee.renameSync(s,n),l=null;break}catch(d){if(l=d,d&&(d.code==="EPERM"||d.code==="EBUSY"||d.code==="EACCES")){Ve(i*(c+1));continue}break}if(l){try{ee.unlinkSync(s)}catch{}throw l}}function Z(n,e,{timeoutMs:t=8e3,retryMs:r=25}={}){ee.mkdirSync(qe.dirname(n),{recursive:!0});let s=`${process.pid}-${Date.now()}-${xt.randomBytes(4).toString("hex")}`,o=Math.max(5,Number(r)||25),i=null,l=Date.now()+t;for(;i===null;)try{i=ee.openSync(n,"wx"),ee.writeSync(i,`${process.pid}
${Date.now()}
${s}
`)}catch(c){if(c?.code!=="EEXIST")throw c;try{let d=ee.statSync(n),g=Date.now()-d.mtimeMs,f=0;try{f=Number.parseInt(ee.readFileSync(n,"utf8").split(/\r?\n/,1)[0],10)}catch{}let h=Number.isInteger(f)&&f>0,y=h&&St(f),E=h&&!y&&g>250,w=!h&&g>15e3;if(E||w||!y&&g>12e4){ee.unlinkSync(n);continue}}catch{}if(Date.now()>l){let d=new Error("Library lock timed out; please retry");throw d.code="ELOCKTIMEOUT",d}Ve(o)}try{return e()}finally{try{ee.closeSync(i)}catch{}try{ee.readFileSync(n,"utf8").includes(s)&&ee.unlinkSync(n)}catch{}}}var _e=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],ye=new Map;for(let n of _e){ye.set(n.key.toLowerCase(),n.key),ye.set(n.en.toLowerCase(),n.key);for(let e of n.aliases)ye.set(e.toLowerCase(),n.key)}function be(n){let e=String(n||"").trim().toLowerCase();return!e||e==="auto"?"auto":e.startsWith("zh")?"zh":"en"}function Ye(n){let e=be(n);if(e!=="auto")return e;let t=be(process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let r=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(r){let s=r.toLowerCase();if(s.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(s)&&!s.startsWith("c.")&&s!=="c"&&s!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function xe(n){let e=String(n||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return e?ye.get(e.toLowerCase())||e.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}var hn=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([n,e,t])=>({envName:`${n}_API_KEY`,provider:e,defaultBaseUrl:t,baseUrlEnv:`${n}_BASE_URL`,modelEnv:`${n}_MODEL`}));import Oe from"node:fs";import Je from"node:path";var Xe=1,wt="usage-state.json",Et=".usage.lock";var Ze=24;var bn=7200*1e3,xn=10080*60*1e3,Qe=Object.freeze(["boost","normal","dampen","manual_only"]),kt=Object.freeze(["relaxed","balanced","strict"]),Sn=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),wn=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),En=Object.freeze({relaxed:10,balanced:8,strict:4});function me(n){let e=String(n||"").trim().toLowerCase();return Qe.includes(e)?e:"normal"}function Se(n){return Qe.includes(String(n||"").trim().toLowerCase())}function et(n){let e=String(n||"").trim().toLowerCase();return kt.includes(e)?e:"balanced"}function ue(){return{schemaVersion:Xe,globalTau:0,totalExp:0,items:{},sessions:{}}}var vt=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function oe(n,e=1/0){let t=Number(n);return!Number.isFinite(t)||t<=0?0:Math.min(e,t)}function Ct(n,e=0){let t=oe(e);if(!n||typeof n!="object"||Array.isArray(n))return{fSent:0,fExp:0,fEcho:0,lastTau:t,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let r=Number(n.lastTau),s=Number(n.lastSentTau);return{fSent:oe(n.fSent,4.5),fExp:oe(n.fExp,3),fEcho:oe(n.fEcho,2),lastTau:n.lastTau===void 0?t:Number.isFinite(r)&&r>=0?r:t,lastTs:oe(n.lastTs),lastSentTau:Number.isFinite(s)&&s>=0?s:-1,lastSentTs:oe(n.lastSentTs),expTotal:oe(n.expTotal),userSent:oe(n.userSent),aiSentTotal:oe(n.aiSentTotal),muteUntilMs:oe(n.muteUntilMs)}}function Le(n){return n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>=0}function Tt(n){return n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>=-1}function At(n){if(!n||typeof n!="object"||Array.isArray(n))return ue();let e=oe(n.globalTau),t=oe(n.totalExp),r={};if(n.items&&typeof n.items=="object"&&!Array.isArray(n.items))for(let[o,i]of Object.entries(n.items))i&&typeof i=="object"&&!Array.isArray(i)&&(r[o]=Ct(i,e));let s=n.sessions&&typeof n.sessions=="object"&&!Array.isArray(n.sessions)?{...n.sessions}:{};return{schemaVersion:Xe,globalTau:e,totalExp:t,items:r,sessions:s}}function tt(n){return Je.join(n,wt)}function _t(n){return Je.join(n,Et)}function Ie(n){let e=tt(n);if(!Oe.existsSync(e))return{exists:!1,corrupted:!1,state:ue()};try{let t=JSON.parse(Oe.readFileSync(e,"utf8"));if(!t||typeof t!="object"||Array.isArray(t))return{exists:!0,corrupted:!0,state:ue()};if(t.items!==void 0&&(typeof t.items!="object"||t.items===null||Array.isArray(t.items))||t.sessions!==void 0&&(typeof t.sessions!="object"||t.sessions===null||Array.isArray(t.sessions))||!Le(t.globalTau)||!Le(t.totalExp))return{exists:!0,corrupted:!0,state:ue()};if(t.items)for(let r of Object.values(t.items)){if(!r||typeof r!="object"||Array.isArray(r))return{exists:!0,corrupted:!0,state:ue()};for(let s of vt)if(!Le(r[s]))return{exists:!0,corrupted:!0,state:ue()};if(!Tt(r.lastSentTau))return{exists:!0,corrupted:!0,state:ue()}}return{exists:!0,corrupted:!1,state:At(t)}}catch{return{exists:!0,corrupted:!0,state:ue()}}}function Lt(n,e=Ze){if(!n||typeof n!="object")return;let t=Object.keys(n);if(t.length<=e)return;t.sort((s,o)=>(Number(n[s]?.ts)||0)-(Number(n[o]?.ts)||0));let r=t.length-e;for(let s=0;s<r;s++)delete n[t[s]]}function we(n,e,{timeoutMs:t=400}={}){let r=tt(n);if(!Oe.existsSync(r))return{pruned:0,sessionPruned:0,resetCorrupted:!1};let s=e===null,o=s?null:e instanceof Set?e:new Set(e||[]),i=_t(n);try{return Z(i,()=>{let l=Ie(n);if(l.corrupted)return ce(r,JSON.stringify(ue())),{pruned:0,sessionPruned:0,resetCorrupted:!0};if(s)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let c=l.state,d=0;for(let h of Object.keys(c.items||{}))o.has(h)||(delete c.items[h],d++);let g=!1,f=0;for(let h of Object.values(c.sessions||{}))if(!(!h||typeof h!="object")){for(let y of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(h[y])){let E=h[y].filter(w=>o.has(w));E.length!==h[y].length&&(f+=h[y].length-E.length,h[y]=E,g=!0)}}return(d>0||g)&&(Lt(c.sessions,Ze),ce(r,JSON.stringify(c))),{pruned:d,sessionPruned:f,resetCorrupted:!1}},{timeoutMs:t,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var nt=1,st=8*1024*1024,Nn=64*1024*1024;var Nt=80;var Ne=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1,aiCooldownLevel:"balanced"}),Mt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Pt=Buffer.from([137,80,78,71,13,10,26,10]);function he(n){return String(n??"").trim().replace(/^:+|:+$/g,"")}function rt(n){return n.endsWith(".tmp")||n.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(n)}function Re(n){let e=n||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||N.join(Ot.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return N.resolve(e)}function Me(n){return!Buffer.isBuffer(n)||n.length<12?null:n.subarray(0,8).equals(Pt)?"png":n[0]===255&&n[1]===216&&n[2]===255?"jpg":n[0]===71&&n[1]===73&&n[2]===70&&n[3]===56&&(n[4]===55||n[4]===57)&&n[5]===97?"gif":n.toString("ascii",0,4)==="RIFF"&&n.toString("ascii",8,12)==="WEBP"?"webp":null}function Bt(n){return Mt[n]||"application/octet-stream"}function pe(n){let e=he(n).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!e)throw new Error("Sticker name cannot be empty");return e.length>32?e.slice(0,32).trim():e}function Pe(n){return String(n??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}var Dt=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function Be(n,{stripPlaceholders:e=!1}={}){let t=String(n??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,Nt);return e&&Dt.test(t)?"":t}function Rt(n){let e=String(n||"").trim().toLowerCase();return e==="high"||e==="edgy"||e==="safe"?e:"safe"}function Ft(n){let e=Rt(n);return e==="high"?"manual_only":e==="edgy"?"dampen":"normal"}function ot(n){return Ee.createHash("sha256").update(n).digest("hex")}function De(n,e){let t=pe(e);if(!n(t.toLowerCase()))return t;for(let r=2;r<1e4;r++){let s=`_${r}`,o=t.slice(0,Math.max(1,32-s.length))+s;if(!n(o.toLowerCase()))return o}return`stk_${Ee.randomBytes(4).toString("hex")}`}var ke=class{constructor(e,{createDirs:t=!0}={}){this.dataDir=Re(e),this.indexPath=N.join(this.dataDir,"library.json"),this.fingerprintsPath=N.join(this.dataDir,"fingerprints.json"),this.mediaDir=N.join(this.dataDir,"media"),this.batchesDir=N.join(this.dataDir,"batches"),this.exportsDir=N.join(this.dataDir,"exports"),this.lockPath=N.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,t&&this._ensureDirs()}_ensureDirs(){T.mkdirSync(this.mediaDir,{recursive:!0}),T.mkdirSync(this.batchesDir,{recursive:!0}),T.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:nt,updatedAt:new Date().toISOString(),prefs:{...Ne},stickers:[]}}getPrefs(){return{...Ne,...this.readIndex().prefs||{}}}savePrefs(e={}){return Z(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r={...Ne,...t.prefs||{},...e};return e.lang!==void 0&&(r.lang=be(e.lang)),e.autoTagGuided!==void 0&&(r.autoTagGuided=!!e.autoTagGuided),e.aiCooldownLevel!==void 0&&(r.aiCooldownLevel=et(e.aiCooldownLevel)),t.prefs=r,this._writeIndex(t),t.prefs})}_rebuildCache(e,t=-1,r=-1){let s=new Map,o=new Map,i=new Map,l={},c=0,d=0,g=0,f=0;for(let h of e.stickers)s.set(h.id,h),o.set(h.name,h),h.hash&&!i.has(h.hash)&&i.set(h.hash,h),l[h.category]=(l[h.category]||0)+1,h.animated&&c++,h.annotated&&d++,h.pendingTag&&g++,h.pinned&&f++;return this._cache={checkedAt:Date.now(),mtimeMs:t,size:r,doc:e,byId:s,byName:o,byHash:i,stats:{total:e.stickers.length,animated:c,annotated:d,pendingTag:g,pinned:f,categories:l}},this._cache}_loadCache(e=!1){let t=Date.now();if(!e&&this._cache&&t-this._cache.checkedAt<100)return this._cache;let r;try{r=T.statSync(this.indexPath)}catch(o){if(o&&o.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${o?.code||o?.message}); refusing to overwrite existing data`)}if(!e&&this._cache&&this._cache.mtimeMs===r.mtimeMs&&this._cache.size===r.size)return this._cache.checkedAt=t,this._cache;let s;try{s=JSON.parse(T.readFileSync(this.indexPath,"utf8"))}catch(o){throw new Error(`Corrupted or unreadable library.json (${o?.message||o}); refusing to overwrite existing data`)}if(!s||!Array.isArray(s.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(s,r.mtimeMs,r.size)}readIndex({fresh:e=!1}={}){return this._loadCache(e).doc}_writeIndex(e){e.schemaVersion=nt,e.updatedAt=new Date().toISOString();let t=JSON.stringify(e,null,2);try{ce(this.indexPath,t)}catch(o){throw this._cache=null,o}let r=Date.now(),s=Buffer.byteLength(t,"utf8");try{let o=T.statSync(this.indexPath);r=o.mtimeMs,s=o.size}catch{}this._rebuildCache(e,r,s)}readFingerprints(){if(!T.existsSync(this.fingerprintsPath))return{};try{let e=JSON.parse(T.readFileSync(this.fingerprintsPath,"utf8"));return e&&typeof e=="object"?e:{}}catch{return{}}}writeFingerprints(e){let t={};for(let[r,s]of Object.entries(e||{})){if(!s||typeof s!="object")continue;let o={};for(let[i,l]of Object.entries(s))i.startsWith("_")||(o[i]=l);t[r]=o}ce(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(e){let t=String(e?.hash||""),r=String(e?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(t)||!["png","jpg","gif","webp"].includes(r))throw new Error(`Invalid sticker media reference: "${e?.id||e?.name||"unknown"}"`);return`${t}.${r}`}mediaPathFor(e){let t=N.resolve(this.mediaDir,this._safeMediaFilename(e)),r=N.relative(this.mediaDir,t);if(!r||r.startsWith("..")||N.isAbsolute(r))throw new Error("Sticker media path escapes media directory");return t}mediaUriFor(e){return It(this.mediaPathFor(e)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(e){return`![](${this.mediaUriFor(e)})`}listAll(){return this._loadCache().doc.stickers}getById(e){return this._loadCache().byId.get(e)||null}getByName(e){return this._loadCache().byName.get(he(e))||null}getByHash(e){return this._loadCache().byHash.get(e)||null}readMediaBytes(e){let t=this.mediaPathFor(e);if(!T.existsSync(t))throw new Error(`Local media file not found: ${e.name}`);return T.readFileSync(t)}_evictMediaLru(e){let t=this._mediaLru.get(e);t!==void 0&&(this._mediaLru.delete(e),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-t.length))}_cleanupOrphanMedia(e,t,r=null){if(t.length===0)return!1;let s=new Set(e.map(c=>`${c.hash}.${c.ext}`)),o=new Set(e.map(c=>c.hash)),i=r||this.readFingerprints(),l=!1;for(let c of t){let d="";try{d=this._safeMediaFilename(c)}catch{continue}if(!s.has(d)){this._evictMediaLru(d);try{T.unlinkSync(this.mediaPathFor(c))}catch{}}c.hash&&!o.has(c.hash)&&i[c.hash]&&(delete i[c.hash],l=!0)}if(!r&&l)try{this.writeFingerprints(i)}catch{}return l}readMediaDataUrl(e){let t=`${e.hash}.${e.ext}`,r=this._mediaLru.get(t);if(r)return this._mediaLru.delete(t),this._mediaLru.set(t,r),r;let s=this.readMediaBytes(e),o=`data:${Bt(e.ext)};base64,${s.toString("base64")}`,i=o.length,l=32*1024*1024;if(i<4*1024*1024){for(;(this._mediaLruBytes+i>l||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(t,o),this._mediaLruBytes+=i}return o}toPublicDetail(e){let t=this.mediaUriFor(e);return{id:e.id,name:e.name,category:e.category,keywords:e.keywords,lore:e.lore||"",ext:e.ext,animated:!!e.animated,width:e.width||0,height:e.height||0,annotated:!!e.annotated,pendingTag:!!e.pendingTag,pinned:!!e.pinned,aiPolicy:me(e.aiPolicy),useCount:Number(e.useCount||0),token:`:${e.name}:`,original:t,reply:`![](${t})`}}_allocateUniqueName(e,t,r=null){let s=new Set(e.filter(o=>o.id!==r).map(o=>o.name.toLowerCase()));return De(o=>s.has(o),t)}addSticker(e){let t=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...e}]);if(t.errors.length>0)throw new Error(t.errors[0]);return t.added.length>0?{added:!0,duplicate:!1,sticker:t.added[0]}:{added:!1,duplicate:!0,sticker:t.duplicates[0]}}addStickersBatch(e){return!Array.isArray(e)||e.length===0?{added:[],duplicates:[],errors:[]}:Z(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=new Map,s=new Set,o=new Map;for(let y of t.stickers)r.set(y.name.toLowerCase(),y),s.add(y.id),y.hash&&!o.has(y.hash)&&o.set(y.hash,y);let i=this.readFingerprints(),l=!1,c=[],d=[],g=[],f=new Date().toISOString();for(let y of e)try{let{name:E,category:w="\u65E5\u5E38\u53CD\u5E94",keywords:B="",lore:R="",aiPolicy:L,buffer:S,meta:M={},annotated:D=!1,pendingTag:k=!1,dedupeByHash:j=!0,autoRename:I=!0}=y;if(!Buffer.isBuffer(S)||S.length===0)throw new Error("Image buffer is empty");if(S.length>st)throw new Error(`Sticker exceeds maximum size of ${Math.round(st/1024/1024)} MiB`);let b=M.ext||Me(S);if(!b)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let A=y.hash||ot(S);if(j&&o.has(A)){d.push(o.get(A));continue}let _=pe(E||(I?`sticker_${A.slice(0,6)}`:"")),U=r.get(_.toLowerCase());if(U){if(!I){if(U.hash===A){d.push(U);continue}throw new Error(`Sticker name "${_}" already exists`)}_=De(ie=>r.has(ie),_)}let G=N.join(this.mediaDir,`${A}.${b}`);T.existsSync(G)||ce(G,S);let W=`stk_${A.slice(0,12)}`;s.has(W)&&(W=`stk_${A.slice(0,8)}_${Ee.randomBytes(2).toString("hex")}`);let Q=Be(R),J=L!==void 0&&Se(L)?me(L):"normal",$={id:W,name:_,category:xe(w||"\u65E5\u5E38\u53CD\u5E94"),keywords:Pe(B),...Q?{lore:Q}:{},...J!=="normal"?{aiPolicy:J}:{},hash:A,dhash:M.dhash||null,ext:b,animated:!!(M.animated??b==="gif"),width:Number(M.width||0),height:Number(M.height||0),bytes:S.length,annotated:!!D,pendingTag:!!k,pinned:!1,useCount:0,createdAt:f,updatedAt:f};t.stickers.push($),r.set(_.toLowerCase(),$),s.add(W),o.set(A,$),c.push($),M.fingerprint&&(i[A]=M.fingerprint,l=!0)}catch(E){g.push(E.message)}let h=[];if(c.length>0){let y=new Set(c.map(w=>w.id)),E=[];for(let w of t.stickers)w.isStarter&&!w.pinned&&!w.annotated&&!y.has(w.id)?h.push(w):E.push(w);h.length>0&&(t.stickers=E),this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,h,i)&&(l=!0)}return l&&this.writeFingerprints(i),{added:c,duplicates:d,errors:g,removedStarter:h.length}})}_findByKey(e,t){return e.find(r=>r.id===t)||e.find(r=>r.name===t)||null}updateSticker(e,{newName:t,category:r,keywords:s,lore:o,annotated:i,pendingTag:l,aiPolicy:c}={}){return Z(this.lockPath,()=>{let d=this.readIndex({fresh:!0}),g=he(e),f=this._findByKey(d.stickers,g);if(!f)throw new Error(`Sticker not found: "${g}"`);let h=f.name;if(c!==void 0&&!Se(c))throw new Error(`Invalid aiPolicy: "${c}"`);let y=f.name;if(t!==void 0&&String(t).trim()&&(y=pe(t),y.toLowerCase()!==f.name.toLowerCase()&&d.stickers.some(R=>R.id!==f.id&&R.name.toLowerCase()===y.toLowerCase())))throw new Error(`Sticker name "${y}" already exists`);let E=t!==void 0||r!==void 0||s!==void 0||o!==void 0,w=s!==void 0?Pe(s):f.keywords;if(f.name=y,f.category=r!==void 0?xe(r):f.category,f.keywords=w,o!==void 0){let R=Be(o);R?f.lore=R:delete f.lore}if(c!==void 0){let R=me(c);R==="normal"?delete f.aiPolicy:f.aiPolicy=R}let B=i!==void 0?!!i:E?!0:void 0;return B!==void 0&&(f.annotated=B),l!==void 0?f.pendingTag=!!l:E&&(w.length>0||B===!0)&&(f.pendingTag=!1),f.updatedAt=new Date().toISOString(),this._writeIndex(d),{oldName:h,sticker:f}})}applyBatchTags(e,{markAnnotated:t=!1,onlyPending:r=!1,expectedUpdatedAt:s=null}={}){return!Array.isArray(e)||e.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:Z(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=0,l=[],c={manual_only:[],dampen:[]};for(let d of e){let g=he(d?.id||d?.name),f=this._findByKey(o.stickers,g);if(!f){l.push(`Sticker not found: ${g}`);continue}if(!(r&&(!f.pendingTag||f.annotated||s&&Object.prototype.hasOwnProperty.call(s,f.id)&&(f.updatedAt||"")!==s[f.id])))try{let h=d.name&&String(d.name).trim()?pe(d.name):"",y=d.keywords!==void 0?Pe(d.keywords):void 0;if(r&&(!h||!y)){l.push(`${g}: missing required name or keywords`);continue}if(h&&(f.name=this._allocateUniqueName(o.stickers,h,f.id)),d.category&&String(d.category).trim()&&(f.category=xe(d.category)),y!==void 0&&(f.keywords=y),d.lore!==void 0){let E=Be(d.lore,{stripPlaceholders:!t});E?f.lore=E:delete f.lore}if(!f.aiPolicy&&(!f.annotated||t)){let E=d.aiPolicy??d.ai_policy,w="normal";E!==void 0&&Se(E)?w=me(E):d.risk!==void 0&&(w=Ft(d.risk)),w==="manual_only"||w==="dampen"?(f.aiPolicy=w,c[w].push({id:f.id,name:f.name,lore:f.lore||""})):w==="boost"&&t&&(f.aiPolicy="boost")}f.pendingTag=!1,t&&(f.annotated=!0),f.updatedAt=new Date().toISOString(),i++}catch(h){l.push(`${g}: ${h.message}`)}}return i>0&&this._writeIndex(o),{updated:i,errors:l,safetyProtected:c}})}togglePin(e){return Z(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=he(e),s=this._findByKey(t.stickers,r);if(!s)throw new Error(`Sticker not found: "${r}"`);return s.pinned=!s.pinned,s.updatedAt=new Date().toISOString(),this._writeIndex(t),s})}recordUsage(e,{defer:t=!1}={}){let r=he(e);if(t){let s=this.getById(r)||this.getByName(r);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(s.id,(this._pendingUsage.get(s.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),s):null}return Z(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=this._findByKey(s.stickers,r);return o?(o.useCount=(o.useCount||0)+1,o.lastUsedAt=new Date().toISOString(),this._writeIndex(s),o):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let e=new Map(this._pendingUsage);this._pendingUsage.clear();try{Z(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=!1,s=new Date().toISOString();for(let[o,i]of e){let l=t.stickers.find(c=>c.id===o);l&&(l.useCount=(l.useCount||0)+i,l.lastUsedAt=s,r=!0)}r&&this._writeIndex(t)})}catch{}}deleteSticker(e){return Z(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=he(e),s=this._findByKey(t.stickers,r),o=s?t.stickers.indexOf(s):-1;if(o===-1)throw new Error(`Sticker not found: "${r}"`);let[i]=t.stickers.splice(o,1);return this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,[i]),we(this.dataDir,new Set(t.stickers.map(l=>l.id))),i})}deleteStickersBatch({ids:e=[],clearAll:t=!1}={}){let r=t===!0,s=r?null:new Set((Array.isArray(e)?e:[]).map(o=>String(o??"").trim()).filter(Boolean));return!r&&s.size===0?{deletedCount:0,deletedIds:[]}:Z(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=[],l=[];for(let c of o.stickers)r||s.has(c.id)?i.push(c):l.push(c);return i.length===0?{deletedCount:0,deletedIds:[]}:(o.stickers=l,this._writeIndex(o),this._cleanupOrphanMedia(l,i),we(this.dataDir,new Set(l.map(c=>c.id))),{deletedCount:i.length,deletedIds:i.map(c=>c.id)})})}stats(){let e=this._loadCache().stats;return{...e,categories:{...e.categories}}}doctor({repair:e=!1}={}){let t=process.platform==="win32"||process.platform==="darwin",r=i=>t?String(i||"").toLowerCase():String(i||""),s=()=>{let i=T.existsSync(this.indexPath),l=T.existsSync(this.mediaDir),c=T.existsSync(this.fingerprintsPath),d=T.existsSync(this.batchesDir),g=Ie(this.dataDir),f=g.exists;if(!i&&!l&&!c&&!d&&!f)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let h=[],y=new Map;if(l)for(let a of T.readdirSync(this.mediaDir)){if(rt(a))continue;let x=N.join(this.mediaDir,a);try{if(T.statSync(x).isFile()){h.push(a);let O=a.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(O){let m=O[1].toLowerCase();y.has(m)||y.set(m,[]),y.get(m).push(a)}}}catch{}}let E=!1,w=null;if(i)try{w=this.readIndex({fresh:!0})}catch{E=!0}let B=!i&&h.length>0,R=w&&Array.isArray(w.stickers)?w.stickers:[],L=[],S=[],M=[],D=[],k=[],j=[],I=new Set,b=new Set;if(!E&&!B)for(let a of R){let x="",O=!1;try{x=this._safeMediaFilename(a),O=T.existsSync(N.join(this.mediaDir,x))}catch{O=!1}let m=null,C=null;if(!O&&typeof a?.hash=="string"&&/^[a-f0-9]{64}$/i.test(a.hash)){let ne=y.get(a.hash.toLowerCase())||[];for(let le of ne)try{let de=Me(T.readFileSync(N.join(this.mediaDir,le))),se=N.extname(le).slice(1).toLowerCase();if(de&&de===se){m=se,C=le,O=!0,S.push({id:a.id||"",name:a.name||"",hash:a.hash,oldExt:a.ext||"",actualExt:se});break}}catch{}}if(!O){L.push({id:a.id||"",name:a.name||"",hash:a.hash||"",ext:a.ext||""});continue}j.push(m?{...a,hash:a.hash.toLowerCase(),ext:m,_repairedExt:!0,_actualFile:C,_origRecord:a}:a);let v=String(a.id||"").trim();!v||I.has(v)?D.push({id:v,name:a.name||""}):I.add(v);let H=String(a.name||""),F="",z=!1;try{F=pe(H),z=!!H&&F===H}catch{F="",z=!1}if(z||k.push({id:v,name:H}),F){let ne=F.toLowerCase();b.has(ne)?M.push({id:v,name:H}):b.add(ne)}}let A=new Set,_=new Set;for(let a of j){try{A.add(r(this._safeMediaFilename(a)))}catch{}a._actualFile&&A.add(r(a._actualFile)),a.hash&&_.add(String(a.hash).toLowerCase())}let U=E||B?[]:h.filter(a=>!A.has(r(a))),G=!1,W={};if(c)try{let a=JSON.parse(T.readFileSync(this.fingerprintsPath,"utf8"));a&&typeof a=="object"&&!Array.isArray(a)?W=a:G=!0}catch{G=!0}let Q=E||B||G?[]:Object.keys(W).filter(a=>!_.has(a)),J=E||B||G?[]:Object.entries(W).filter(([a,x])=>_.has(a)&&x&&typeof x=="object"&&Object.keys(x).some(O=>O.startsWith("_"))).map(([a])=>a),$=[];if(d)for(let a of T.readdirSync(this.batchesDir)){let x=N.join(this.batchesDir,a);try{T.statSync(x).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(png|jpg|webp)$/i.test(a)||a.endsWith(".tmp"))&&$.push(a)}catch{}}let ie=f&&g.corrupted,ae=new Set(j.map(a=>a.id)),fe=E||B||!f||ie?[]:Object.keys(g.state.items||{}).filter(a=>!ae.has(a)),p={corruptedIndex:E,missingIndexWithMedia:B,corruptedFingerprints:G,corruptedUsageState:ie,missingMedia:L,extMismatches:S,orphanMedia:U,staleFingerprints:Q,bloatedFingerprints:J,staleUsageItems:fe,duplicateNames:M,duplicateIds:D,invalidNames:k,staleBatches:$},u=(E?1:0)+(B?1:0)+(G?1:0)+(ie?1:0)+L.length+S.length+U.length+Q.length+J.length+fe.length+M.length+D.length+k.length+$.length;return{empty:!1,doc:w,hasIndex:i,corruptedIndex:E,missingIndexWithMedia:B,corruptedFingerprints:G,corruptedUsageState:ie,stickers:R,keptStickers:j,fps:W,issues:p,issueCount:u}},o=()=>{let i=s(),l={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(i.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:i.issues,repairedCounts:l,backupPath:null};let c=null,d=null,g=!1;if(e&&i.issueCount>0){let{doc:h,hasIndex:y,corruptedIndex:E,missingIndexWithMedia:w,corruptedFingerprints:B,keptStickers:R,fps:L,issues:S}=i;if(!E&&!w){if((S.missingMedia.length>0||S.extMismatches.length>0||S.duplicateIds.length>0||S.invalidNames.length>0||S.duplicateNames.length>0)&&h){if(y){let I=new Date().toISOString().replace(/[:.]/g,"-");c=N.join(this.dataDir,`library.json.bak.${I}`),ce(c,T.readFileSync(this.indexPath))}let D=new Set,k=new Set,j=[];for(let I of R){let b={...I},A=b._actualFile||null,_=b._origRecord||null,U=!!b._repairedExt;if(delete b._repairedExt,delete b._actualFile,delete b._origRecord,A){let J=`${b.hash}.${b.ext}`;if(A!==J){let $=N.join(this.mediaDir,A),ie=N.join(this.mediaDir,J);if(!T.existsSync(ie))try{T.renameSync($,ie),this._evictMediaLru(A)}catch{let ae=_?{..._}:{...b};ae.id&&D.add(String(ae.id).trim()),ae.name&&k.add(String(ae.name).toLowerCase()),j.push(ae);continue}}}let G=String(b.id||"").trim();(!G||D.has(G))&&(b.id=`stk_${Ee.randomBytes(6).toString("hex")}`,U=!0),D.add(b.id);let W="";try{W=pe(b.name||"")}catch{W=`sticker_${b.id.slice(-6)}`}let Q=De(J=>k.has(J),W);k.add(Q.toLowerCase()),Q!==b.name&&(b.name=Q,U=!0),U&&(b.updatedAt=new Date().toISOString(),l.fixedMetadata++),j.push(b)}l.removedBrokenEntries=S.missingMedia.length,h.stickers=j,this._writeIndex(h),g=!0}if(S.orphanMedia.length>0){let D=new Date().toISOString().replace(/[:.]/g,"-");d=N.join(this.dataDir,`orphan_media.bak.${D}`),T.mkdirSync(d,{recursive:!0});for(let k of S.orphanMedia){let j=N.join(this.mediaDir,k),I=N.join(d,k);try{try{T.renameSync(j,I)}catch{T.copyFileSync(j,I),T.unlinkSync(j)}this._evictMediaLru(k),l.removedOrphanMedia++,g=!0}catch{}}}if(B){let D=new Date().toISOString().replace(/[:.]/g,"-");try{ce(N.join(this.dataDir,`fingerprints.json.bak.${D}`),T.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),l.resetCorruptedFingerprints=1,g=!0}else if(S.staleFingerprints.length>0||S.bloatedFingerprints.length>0){for(let D of S.staleFingerprints)delete L[D];this.writeFingerprints(L),l.prunedFingerprints=S.staleFingerprints.length,l.compactedFingerprints=S.bloatedFingerprints.length,g=!0}}if(S.corruptedUsageState||!E&&!w&&S.staleUsageItems.length>0){let M=E||w?null:new Set((h?h.stickers:R).map(k=>k.id)),D=we(this.dataDir,M);D.resetCorrupted&&(l.resetCorruptedUsageState=1,g=!0),D.pruned>0&&(l.prunedUsageItems=D.pruned,g=!0)}for(let M of S.staleBatches)try{T.unlinkSync(N.join(this.batchesDir,M)),l.cleanedBatches++,g=!0}catch{}}let f=e&&g?s():i;return{healthy:f.issueCount===0,hadIssues:i.issueCount>0,repaired:g,dataDir:this.dataDir,totalStickers:f.stickers.length,issueCount:f.issueCount,issues:f.issues,repairedCounts:l,backupPath:c,orphanBackupDir:d}};return e?(this._ensureDirs(),Z(this.lockPath,o)):o()}_hasExistingMediaFiles(){if(!T.existsSync(this.mediaDir))return!1;try{for(let e of T.readdirSync(this.mediaDir))if(!rt(e))try{if(T.statSync(N.join(this.mediaDir,e)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(e,{lang:t}={}){if(!e||T.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let r=Ye(t),s=N.join(e,"assets","starter",r==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),o=N.join(e,"assets","starter","welcome_sticker.png"),i=T.existsSync(s)?s:o;return T.existsSync(i)?Z(this.lockPath,()=>{if(T.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let l=T.readFileSync(i),c=Me(l);if(!c)return!1;let d=ot(l),g=N.join(this.mediaDir,`${d}.${c}`);T.existsSync(g)||ce(g,l);let f=new Date().toISOString(),h=this._emptyIndex();return h.seededStarter=!0,h.stickers.push({id:`stk_${d.slice(0,12)}`,name:r==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:r==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:d,dhash:null,ext:c,animated:!1,width:256,height:256,bytes:l.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:f,updatedAt:f}),this._writeIndex(h),!0}):!1}};var it=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|doubt|really\?|sure\?|side[- ]?eye|skeptical)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|没毛病|好耶|\bok\b|\bokay\b|\bnice\b|(?<!\bnot\s+)\bgood\b(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|ship it|sounds good|all good|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|yyds|\bgoat\b|awesome|amazing|based|fire|cracked|let (?:him|her|them) cook|peak|cinema)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|speechless|shocked|\bomg\b|no way|insane|unbelievable)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|thank you|\bthx\b|\bty\b|\btysm\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|睡了|困了|下班|\bbye\b|\bcya\b|good ?night|\bgn\b|see ya|sleepy)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","\u665A\u5B89","\u7761\u89C9","bye","wave","goodbye","sleep"]},{match:/(早安|早上好|你好|哈喽|贴贴|抱抱|摸摸|可爱|萌死|\bhi\b|\bhello\b|\bhey\b|good morning|\bgm\b|cute|adorable|hug)/i,expand:["\u65E9\u5B89","\u4F60\u597D","\u6325\u624B","\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","hi","hello","morning","cute","hug","wave"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|crying|panic|cooked|tired|exhausted|this is fine|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|生气|气死|愤怒|炸毛|血压|\bmad\b|angry|rage|tilted|furious|salty|malding)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|hype|let'?s go|lessgo|\blfg\b|cheers|congrats|congratulations|party|celebrate|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|smirk|troll|cheeky|evil|he+he+|popcorn)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|slacking|procrastinat|burnout|overtime|lazy)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]},{match:/(哈基米|hajimi|hakimi)/i,expand:["\u54C8\u57FA\u7C73","\u8702\u871C","\u8D5B\u9A6C\u5A18","\u66FC\u6CE2","\u732B","\u8004\u800B","gemini","\u8001\u5434","\u574F\u732B"],branches:[["\u8702\u871C","\u871C\u7CD6","honey"],["\u8D5B\u9A6C\u5A18","\u66FC\u6CE2","\u4E1C\u6D77\u5E1D\u738B","uma","mambo"],["\u8004\u800B","\u574F\u732B","\u54C8\u6C14","\u732B\u732B","\u5C0F\u732B","\u732B","cat","kitty"],["gemini","\u53CC\u5B50\u5EA7"],["\u8001\u5434"]]}];function at(n,e,t,r=5){if(!Array.isArray(e)||e.length===0)return null;let s=String(n||"").replace(/\u200B/g,""),o=s.trim();if(!o)return null;if(s.includes("`")){let p=s.length,u=0,a=0,x=0;for(;u<p;){let O=u===0||s.charCodeAt(u-1)===10;if(!x&&O){let m=u;for(;m<p&&m-u<3&&s.charCodeAt(m)===32;)m++;if(m<p&&s.charCodeAt(m)===96){let C=0;for(;m+C<p&&s.charCodeAt(m+C)===96;)C++;if(C>=3){let v=s.indexOf(`
`,m+C),H=v===-1?p:v;if(!a){a=C,u=v===-1?p:v+1;continue}let F=m+C;for(;F<H&&(s.charCodeAt(F)===32||s.charCodeAt(F)===9||s.charCodeAt(F)===13);)F++;if(C>=a&&F===H){a=0,u=v===-1?p:v+1;continue}}}}if(a){let m=s.indexOf(`
`,u);u=m===-1?p:m+1;continue}if(s.charCodeAt(u)===96){let m=0;for(;u+m<p&&s.charCodeAt(u+m)===96;)m++;x?m===x&&(x=0):x=m,u+=m;continue}u++}if(a||x)return null}let i=s.match(/:([^:\s\r\n`]{1,18})$/);if(i){let p=s.length-i[0].length,u=p>0?s[p-1]:"",a=s.lastIndexOf(`
`,p-1)+1,x=s.slice(a,p),O=p===0||/\s/.test(u)||u.charCodeAt(0)>127,m=/^[A-Za-z0-9_\u0080-\uFFFF]/.test(i[1]),C=p>0&&!/\s/.test(u)&&/:[^:\s\r\n][^:\r\n]{0,31}$/.test(x.replace(/:[^:\r\n]{1,32}:/g,""));if(O&&m&&!C){let v=i[1].toLowerCase(),H=[];for(let F=0;F<e.length;F++){let z=e[F],ne=z._nameL??(z.name||"").toLowerCase(),le=z._kwL??(z.keywords||"").toLowerCase(),de=z._loreL??(z.lore||"").toLowerCase(),se=z._catL??(z.category||"").toLowerCase(),q=0;ne===v?q+=160:ne.startsWith(v)?q+=95:ne.includes(v)&&(q+=65),le.includes(v)&&(q+=32),de&&de.includes(v)&&(q+=26),se.includes(v)&&(q+=20),q>0&&(q+=z._boost??(z.annotated?16:0)+(z.pinned?14:0)+Math.min(8,z.useCount||0),H.push({score:q,sticker:z}))}return H.sort((F,z)=>z.score-F.score),H.length===0?null:{mode:"colon",trigger:i[0],replaceLen:i[0].length,items:H.slice(0,r).map(F=>F.sticker)}}}if(o.length<2||o.length>48||/[\r\n]/.test(o)||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(o)||/:[^:\r\n]{1,32}:\s*$/.test(o))return null;let l=p=>p>=48&&p<=57||p>=97&&p<=122,c=p=>{for(let u=0;u<p.length;u++)if(p.charCodeAt(u)>127)return!1;return p.length>0},d=(p,u)=>{let a=u.length;if(!p||!a||a>p.length)return!1;let x=l(u.charCodeAt(0)),O=u.charCodeAt(a-1),m=!1;if(l(O))if(!u.includes(" ")&&!u.includes("-"))m=a<=3;else{let v=0;for(let H=a-1;H>=0&&l(u.charCodeAt(H));H--)v++;m=v<=3}let C=0;for(;C<=p.length-a;){let v=p.indexOf(u,C);if(v<0)return!1;let H=!x||v===0||!l(p.charCodeAt(v-1)),F=!m||v+a>=p.length||!l(p.charCodeAt(v+a));if(H&&F)return!0;C=v+1}return!1},g=(p,u)=>!p||!u?!1:c(u)?d(p,u)?!0:u.includes(" ")?d(p,u.replace(/ /g,"-")):u.includes("-")?d(p,u.replace(/-/g," ")):!1:p.includes(u),f=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void"]),h=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u5E2E\u6211","\u770B\u770B","\u4FEE\u6539","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5"]),y=o.replace(/:[^:\r\n]{1,32}:/g," ").trim();if(!y)return null;let E=y.split(/[\r\n，,。.!！;；、]+/).map(p=>p.trim()).filter(Boolean),w=E[E.length-1]||y,B=w.replace(/^[\s"'“”‘’()（）\[\]【】~～]+|[?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),R=B.toLowerCase(),L=R.split(/\s+/).filter(Boolean),S=new Set,M=p=>{let u=String(p||"").trim();u.length<2||u.length>24||!u.includes(" ")&&(f.has(u)||h.has(u))||S.add(u)};if(R.length>=2&&R.length<=24&&M(R),L.length>=2){L.length>=3&&M(L.slice(-3).join(" ")),M(L.slice(-2).join(" "));let p=L[L.length-2],u=L[L.length-1],a=/^(?:not|no|never|don't|dont|isn't|isnt|aren't|arent|ain't|aint)$/.test(p);u.length>=2&&!a&&M(u)}let D=L[L.length-1]||R,k=D;for(;k.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(k);)k=k.slice(0,-1);if(k!==D&&k.length>=2&&k.length<=24&&M(k),/[^\x00-\x7f]/.test(D)){let p=D.match(/[a-z0-9]{2,}/g);if(p)for(let u=0;u<p.length;u++)f.has(p[u])||M(p[u])}let j=new Set,I=new Set;if(/[\u4e00-\u9fa5]/.test(k)){let p=k.slice(-7),u=p.length;if(u>=3){let a=p.slice(-3);/^[\u4e00-\u9fa5]{3}$/.test(a)&&!S.has(a)&&j.add(a)}if(u>=2){let a=p.slice(-2);/^[\u4e00-\u9fa5]{2}$/.test(a)&&!h.has(a)&&!S.has(a)&&j.add(a)}for(let a=0;a<=u-3;a++){let x=p.slice(a,a+3);/^[\u4e00-\u9fa5]{3}$/.test(x)&&!S.has(x)&&!j.has(x)&&I.add(x)}for(let a=0;a<=u-2;a++){let x=p.slice(a,a+2);/^[\u4e00-\u9fa5]{2}$/.test(x)&&!h.has(x)&&!S.has(x)&&!j.has(x)&&I.add(x)}}let b=y.slice(-24),A=new Set,_=[],U=Array.isArray(t)?t:[];for(let p=0;p<U.length;p++){let u=U[p];if(u.match.test(w)||u.match.test(b)){for(let a=0;a<u.expand.length;a++){let x=String(u.expand[a]||"").toLowerCase();(x.length>=2||x.length===1&&x.charCodeAt(0)>127)&&A.add(x)}if(Array.isArray(u.branches)&&u.branches.length>1)for(let a=0;a<u.branches.length;a++){let x=u.branches[a];if(Array.isArray(x)&&x.length>0){let O=[];for(let m=0;m<x.length;m++){let C=String(x[m]||"").toLowerCase();(C.length>=2||C.length===1&&C.charCodeAt(0)>127)&&O.push(C)}O.length>0&&_.push(O)}}}}let G=Array.from(S),W=Array.from(j),Q=Array.from(I),J=Array.from(A);if(G.length===0&&W.length===0&&Q.length===0&&J.length===0)return null;let $=[],ie=24;for(let p=0;p<e.length;p++){let u=e[p],a=u._nameL??(u.name||"").toLowerCase(),x=u._kwL??(u.keywords||"").toLowerCase(),O=u._loreL??(u.lore||"").toLowerCase(),m=u._catL??(u.category||"").toLowerCase(),C=0,v=0,H=0,F=0;for(let K=0;K<G.length;K++){let P=G[K],X=P.includes(" "),Y=P.length>=3;if(a===P)95>C&&(C=95);else if(g(a,P)){let re=X?82:Y?68:58;re>C&&(C=re)}if(g(x,P)){let re=X?64:Y?50:42;re>v&&(v=re)}if(O&&g(O,P)){let re=X?56:Y?42:36;re>H&&(H=re)}g(m,P)&&24>F&&(F=24)}let z=C>0||v>0||H>0,ne=0,le=0,de=0;for(let K=0;K<W.length;K++){let P=W[K],X=P.length>=3;if(g(a,P)){let Y=X?52:42;Y>ne&&(ne=Y)}if(g(x,P)){let Y=X?38:30;Y>le&&(le=Y)}if(O&&g(O,P)){let Y=X?34:26;Y>de&&(de=Y)}}let se=0;for(let K=0;K<Q.length;K++){let P=Q[K],X=P.length>=3;g(a,P)&&(se+=X?40:24),g(x,P)&&(se+=X?30:18),O&&g(O,P)&&(se+=X?26:16)}se>64&&(se=64);let q=0;for(let K=0;K<J.length;K++){let P=J[K];S.has(P)&&z||(g(a,P)&&(q+=28),g(x,P)&&(q+=24),O&&g(O,P)&&(q+=24),g(m,P)&&(q+=12))}q>120&&(q=120);let Te=C+v+H+F+ne+le+de+se+q;if(Te>=ie){let K=null;if(_.length>1){K=[];for(let P=0;P<_.length;P++){let X=_[P];for(let Y=0;Y<X.length;Y++){let re=X[Y];if(g(a,re)||g(x,re)||O&&g(O,re)){K.push(P);break}}}}Te+=u._boost??(u.annotated?18:0)+(u.pinned?14:0)+Math.min(8,u.useCount||0),$.push({score:Te,sticker:u,directHit:z,hitBranches:K})}}if($.sort((p,u)=>u.score-p.score),$.length===0)return null;let ae;if(_.length>1&&$.length>1){let p=[],u=new Set,a=new Set,x=m=>{if(p.push(m.sticker),u.add(m.sticker),m.hitBranches)for(let C=0;C<m.hitBranches.length;C++)a.add(m.hitBranches[C])};$[0].directHit&&x($[0]);let O=[];for(let m=0;m<_.length;m++)if(!a.has(m))for(let C=0;C<$.length;C++){let v=$[C];if(!u.has(v.sticker)&&v.hitBranches&&v.hitBranches.includes(m)){O.push({b:m,entry:v});break}}O.sort((m,C)=>C.entry.score-m.entry.score);for(let m=0;m<O.length&&p.length<r;m++){let{b:C,entry:v}=O[m];a.has(C)||u.has(v.sticker)||x(v)}for(let m=0;m<$.length&&p.length<r;m++)u.has($[m].sticker)||x($[m]);ae=p}else ae=$.slice(0,r).map(p=>p.sticker);let fe=B||w;if(fe.length>18)if(L.length>=2){let p=L.slice(-2).join(" ");fe=p.length<=18?p:L[L.length-1].slice(0,18)}else fe=fe.slice(-12);return{mode:"phrase",trigger:fe,replaceLen:E.length===1&&o.length<=16?o.length:0,items:ae}}function jt({mode:n="ipc",baseUrl:e="",token:t="",instanceId:r=""}={}){let s=it.map(d=>`{ match: ${d.match.toString()}, expand: ${JSON.stringify(d.expand)}${Array.isArray(d.branches)?`, branches: ${JSON.stringify(d.branches)}`:""} }`).join(`,
      `),o=JSON.stringify(Object.fromEntries(_e.map(d=>[d.key,d.en]))),i=n==="http",l=String(r||(i?"sidecar":"ipc"));return`;(() => {
  try {${i?`
    const HTTP_BASE = ${JSON.stringify(String(e||"").replace(/\/+$/,""))};
    const HTTP_TOKEN = ${JSON.stringify(String(t||""))};
    const INSTANCE_ID = ${JSON.stringify(l)};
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
      ${s}
    ];
    const CAT_EN = Object.assign(Object.create(null), ${o});
    const matchInlineSuggestionsCore = ${at.toString()};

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
})();`}function ct({baseUrl:n,token:e,instanceId:t}={}){return jt({mode:"http",baseUrl:n,token:e,instanceId:t})}import je from"node:crypto";import lt from"node:fs";import Ut from"node:http";import Ht from"node:net";import $t from"node:os";import ge from"node:path";var zt=/^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i,Gt=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i,Wt=/^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i,Ue=8*1024*1024,Kt=4*1024*1024;function qt(n){return zt.test(String(n||"").trim())}function He(n=process.platform,e=process.env,t=$t.homedir()){if(e?.AGY_DEVTOOLS_PORT_FILE)return ge.resolve(e.AGY_DEVTOOLS_PORT_FILE);if(n==="win32"){let s=e?.APPDATA||ge.join(t,"AppData","Roaming");return ge.join(s,"Antigravity","DevToolsActivePort")}if(n==="darwin")return ge.join(t,"Library","Application Support","Antigravity","DevToolsActivePort");let r=e?.XDG_CONFIG_HOME||ge.join(t,".config");return ge.join(r,"Antigravity","DevToolsActivePort")}function dt({portFile:n=He(),env:e=process.env}={}){let t=Number.parseInt(String(e?.AGY_CDP_PORT||""),10);if(Number.isInteger(t)&&t>0&&t<=65535)return{port:t,source:"env:AGY_CDP_PORT",portFile:n};try{if(!lt.existsSync(n))return{port:null,source:"missing",portFile:n};let r=lt.readFileSync(n,"utf8").split(/\r?\n/,1)[0].trim(),s=Number.parseInt(r,10);if(Number.isInteger(s)&&s>0&&s<=65535)return{port:s,source:"DevToolsActivePort",portFile:n}}catch{}return{port:null,source:"invalid",portFile:n}}function ut(n,{timeoutMs:e=2e3}={}){return new Promise((t,r)=>{let s=!1,o=null,i=(c,d)=>{if(!s)if(s=!0,clearTimeout(l),c){try{o?.destroy()}catch{}r(c)}else t(d)},l=setTimeout(()=>i(new Error("CDP /json/list timed out")),e);o=Ut.get({host:"127.0.0.1",port:n,path:"/json/list"},c=>{if(c.statusCode!==200)return c.resume(),i(new Error(`CDP /json/list returned HTTP ${c.statusCode}`));let d=[],g=0,f=!1;c.on("data",h=>{if(g+=h.length,g>Kt)return c.destroy(),i(new Error("CDP /json/list exceeded 4 MiB limit"));d.push(h)}),c.on("aborted",()=>i(new Error("CDP /json/list response aborted"))),c.on("error",h=>i(h)),c.on("end",()=>{f=!0;try{let h=JSON.parse(Buffer.concat(d).toString("utf8"));i(null,Array.isArray(h)?h:[])}catch(h){i(h)}}),c.on("close",()=>{f||i(new Error("CDP /json/list connection closed prematurely"))})}),o.on("error",c=>i(c))})}function ft(n){return Array.isArray(n)?n.filter(e=>{if(!e||e.type!=="page")return!1;let t=String(e.webSocketDebuggerUrl||""),r=String(e.url||""),s=String(e.title||"");return!(!Wt.test(t)||!Gt.test(r)||/devtools|chrome-extension|about:blank/i.test(r)||/agy stickers studio|mcp-app/i.test(s)||/\/studio\.html/i.test(r))}):[]}function Fe(n,e=1){let t=n.length,r=je.randomBytes(4),s;t<126?(s=Buffer.alloc(6),s[0]=128|e,s[1]=128|t,r.copy(s,2)):t<65536?(s=Buffer.alloc(8),s[0]=128|e,s[1]=254,s.writeUInt16BE(t,2),r.copy(s,4)):(s=Buffer.alloc(14),s[0]=128|e,s[1]=255,s.writeBigUInt64BE(BigInt(t),2),r.copy(s,10));let o=Buffer.allocUnsafe(t);for(let i=0;i<t;i++)o[i]=n[i]^r[i&3];return Buffer.concat([s,o])}function Vt(n){if(n.length<2)return null;let e=!!(n[0]&128),t=n[0]&15,r=!!(n[1]&128),s=n[1]&127,o=2;if(s===126){if(n.length<4)return null;s=n.readUInt16BE(2),o=4}else if(s===127){if(n.length<10)return null;s=Number(n.readBigUInt64BE(2)),o=10}if(!Number.isSafeInteger(s)||s>Ue)throw new Error("CDP WebSocket frame exceeded 8 MiB limit");let i=r?4:0;if(n.length<o+i+s)return null;let l=Buffer.from(n.subarray(o+i,o+i+s));if(r){let c=n.subarray(o,o+4);for(let d=0;d<l.length;d++)l[d]^=c[d&3]}return{fin:e,opcode:t,payload:l,remaining:n.subarray(o+i+s)}}function ht(n,e,{timeoutMs:t=4e3}={}){return new Promise((r,s)=>{let o;try{o=new URL(String(n||""))}catch{return s(new Error("Invalid CDP WebSocket URL"))}if(o.protocol!=="ws:"||!qt(o.hostname))return s(new Error("Refusing non-loopback CDP WebSocket endpoint"));let i=Number(o.port||80),l=o.hostname==="::1"||o.hostname==="[::1]"?"::1":o.hostname,c=(o.pathname||"/")+(o.search||""),d=je.randomBytes(16).toString("base64"),g=je.createHash("sha1").update(d+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64"),f=!1,h=!1,y=Buffer.alloc(0),E=[],w=0,B=!1,R=1,L=new Map,S=Ht.connect({host:l,port:i}),M=setTimeout(()=>k(new Error("CDP session timed out")),t),D=I=>{for(let{reject:b}of L.values())b(I);L.clear()},k=(I,b)=>{if(!f){f=!0,clearTimeout(M),I&&D(I);try{h&&!S.destroyed&&S.write(Fe(Buffer.alloc(0),8))}catch{}try{S.destroy()}catch{}I?s(I):r(b)}},j=(I,b={})=>new Promise((A,_)=>{if(f||!h)return _(new Error("CDP session is not open"));let U=R++;L.set(U,{resolve:A,reject:_});let G=JSON.stringify({id:U,method:I,params:b});try{S.write(Fe(Buffer.from(G,"utf8"),1))}catch(W){L.delete(U),_(W)}});S.on("error",I=>k(I)),S.on("close",()=>{f||k(new Error("CDP WebSocket closed before completion"))}),S.on("connect",()=>{let I=[`GET ${c} HTTP/1.1`,`Host: ${o.host}`,"Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Key: ${d}`,"Sec-WebSocket-Version: 13","",""].join(`\r
`);S.write(I)}),S.on("data",I=>{if(y=Buffer.concat([y,I]),y.length>Ue)return k(new Error("CDP WebSocket receive buffer exceeded 8 MiB limit"));if(!h){let b=y.indexOf(`\r
\r
`);if(b<0)return;let A=y.subarray(0,b).toString("utf8");if(y=y.subarray(b+4),!/^HTTP\/1\.1 101\b/i.test(A))return k(new Error(`CDP WebSocket upgrade failed: ${A.split(`\r
`,1)[0]}`));let _=A.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);if(!_||_[1].trim()!==g)return k(new Error("CDP WebSocket Sec-WebSocket-Accept mismatch"));h=!0,Promise.resolve().then(()=>e(j)).then(U=>k(null,U)).catch(U=>k(U))}for(;!f;){let b;try{b=Vt(y)}catch(_){return k(_)}if(!b)break;if(y=b.remaining,b.opcode===9){S.write(Fe(b.payload,10));continue}if(b.opcode===10)continue;if(b.opcode===8)return k(new Error("CDP WebSocket closed by target"));if(b.opcode===0){if(!B)return k(new Error("Unexpected WebSocket continuation frame"))}else if(b.opcode===1||b.opcode===2){if(B)return k(new Error("Interleaved WebSocket data frame inside fragmented message"));B=!b.fin}else return k(new Error(`Unsupported WebSocket opcode: ${b.opcode}`));if(w+=b.payload.length,w>Ue)return k(new Error("CDP WebSocket message exceeded 8 MiB cumulative limit"));if(E.push(b.payload),!b.fin)continue;let A=Buffer.concat(E).toString("utf8");E=[],w=0,B=!1;try{let _=JSON.parse(A);if(_&&typeof _.id=="number"&&L.has(_.id)){let U=L.get(_.id);L.delete(_.id),_.error?U.reject(new Error(_.error.message||"CDP error")):U.resolve(_.result)}}catch{}}})})}var pt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Jt=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i,Xt=48*1024*1024,Zt=512,Qt=64*1024,en=15e3;function tn(n){if(!Number.isInteger(n)||n<=0)return!1;try{return process.kill(n,0),!0}catch(e){return e?.code==="EPERM"}}function nn(n,e){let t=Buffer.from(String(n||""),"utf8"),r=Buffer.from(String(e||""),"utf8");return t.length===0||t.length!==r.length?!1:$e.timingSafeEqual(t,r)}function gt(n,e=Qt){return new Promise((t,r)=>{let s=[],o=0;n.on("data",i=>{if(o+=i.length,o>e){n.destroy(),r(new Error("Payload too large"));return}s.push(i)}),n.on("end",()=>{try{let i=Buffer.concat(s).toString("utf8").trim();t(i?JSON.parse(i):{})}catch{r(new Error("Invalid JSON body"))}}),n.on("error",r)})}function Ce(n){try{let e=new URL(String(n||""));return Jt.test(e.origin)?e.origin:""}catch{return""}}function V(n,e,t,r=""){let s={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",Vary:"Origin"};if(r&&(s["Access-Control-Allow-Origin"]=r,s["Access-Control-Allow-Headers"]="Content-Type, X-Agy-Stickers-Token",s["Access-Control-Allow-Methods"]="GET, POST, OPTIONS"),n.writeHead(e,s),e===204)return n.end();n.end(JSON.stringify(t))}var ze=class{constructor({dataDir:e,portFile:t=He(),env:r=process.env,cdpSession:s=ht,listTargets:o=ut,allowedOrigins:i=[]}={}){this.dataDir=Re(e),this.indexPath=ve.join(this.dataDir,"library.json"),this.mediaDir=ve.join(this.dataDir,"media"),this.leasePath=ve.join(this.dataDir,".sidecar-lease.json"),this.portFile=t,this.env=r,this.cdpSession=s,this.listTargets=o,this.instanceId=$e.randomBytes(12).toString("hex"),this.token=$e.randomBytes(24).toString("hex"),this.allowedOrigins=new Set;for(let l of i||[]){let c=Ce(l);c&&this.allowedOrigins.add(c)}this.server=null,this.port=0,this.baseUrl="",this.pollTimer=null,this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"},this._mediaLru=new Map,this._mediaLruBytes=0}_ensureLibraryCache(){try{let e=te.statSync(this.indexPath);if(this._libCache.mtimeMs===e.mtimeMs&&this._libCache.size===e.size)return this._libCache;let t=JSON.parse(te.readFileSync(this.indexPath,"utf8")),r=(Array.isArray(t.stickers)?t.stickers:[]).map(o=>({id:o.id,name:o.name,category:o.category||"\u65E5\u5E38\u53CD\u5E94",keywords:o.keywords||"",lore:o.lore||"",ext:o.ext,hash:o.hash,animated:!!o.animated,annotated:!!o.annotated,pinned:!!o.pinned,useCount:Number(o.useCount||0)})),s=t&&typeof t.prefs=="object"&&t.prefs?t.prefs:{};return this._libCache={mtimeMs:e.mtimeMs,size:e.size,list:r,prefs:s,sig:`${e.mtimeMs}:${e.size}`},this._libCache}catch{return{mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"}}}_readMediaUrl(e,t){if(!/^[a-f0-9]{64}$/.test(e)||!pt[t])return null;let r=`${e}.${t}`,s=this._mediaLru.get(r);if(s)return this._mediaLru.delete(r),this._mediaLru.set(r,s),s;let o=ve.join(this.mediaDir,r);if(!te.existsSync(o))return null;let i=`data:${pt[t]};base64,${te.readFileSync(o).toString("base64")}`;if(i.length<4*1024*1024){for(;(this._mediaLruBytes+i.length>Xt||this._mediaLru.size>=Zt)&&this._mediaLru.size>0;){let l=this._mediaLru.keys().next().value,c=this._mediaLru.get(l);this._mediaLru.delete(l),this._mediaLruBytes-=c?c.length:0}this._mediaLru.set(r,i),this._mediaLruBytes+=i.length}return i}async _handleRequest(e,t){let r=String(e.headers.origin||""),s="";if(r){let c=Ce(r);if(!c||!this.allowedOrigins.has(c))return V(t,403,{error:"Forbidden origin"});s=c}if(e.method==="OPTIONS")return V(t,204,{},s);let o=e.headers["x-agy-stickers-token"];if(!nn(o,this.token))return V(t,401,{error:"Unauthorized"},s);let i;try{i=new URL(e.url||"/",`http://127.0.0.1:${this.port||1}`)}catch{return V(t,400,{error:"Bad request URL"},s)}let l=i.pathname;if(e.method==="GET"&&l==="/api/health")return V(t,200,{ok:!0,mode:"sidecar",version:Ge,instanceId:this.instanceId},s);if(e.method==="GET"&&l==="/api/version")return V(t,200,{sig:this._ensureLibraryCache().sig},s);if(e.method==="GET"&&l==="/api/list")return V(t,200,this._ensureLibraryCache().list,s);if(e.method==="GET"&&l==="/api/prefs")return V(t,200,this._ensureLibraryCache().prefs,s);if(e.method==="GET"&&l==="/api/media"){let c=String(i.searchParams.get("hash")||""),d=String(i.searchParams.get("ext")||""),g=this._readMediaUrl(c,d);return g?V(t,200,{url:g},s):V(t,404,{error:"Not found"},s)}if(e.method==="POST"&&l==="/api/media-batch")try{let c=await gt(e),d={};for(let g of Array.isArray(c?.items)?c.items.slice(0,32):[]){let f=String(g?.hash||""),h=String(g?.ext||""),y=this._readMediaUrl(f,h);y&&(d[`${f}.${h}`]=y)}return V(t,200,d,s)}catch(c){return V(t,400,{error:c.message},s)}if(e.method==="POST"&&l==="/api/pin")try{let c=await gt(e),d=new ke(this.dataDir,{createDirs:!1}),g=c?.id||c?.name;if(!g)return V(t,400,{error:"Missing id or name"},s);let f=d.togglePin(String(g));return this._libCache.mtimeMs=-1,V(t,200,{pinned:!!f?.pinned},s)}catch(c){return V(t,400,{error:c.message},s)}return V(t,404,{error:"Not found"},s)}start(){return this.server?Promise.resolve({port:this.port,baseUrl:this.baseUrl}):new Promise((e,t)=>{let r=Yt.createServer((s,o)=>{this._handleRequest(s,o).catch(()=>{o.headersSent||V(o,500,{error:"Internal server error"})})});r.once("error",t),r.listen(0,"127.0.0.1",()=>{let s=r.address();this.server=r,this.port=typeof s=="object"&&s?s.port:0,this.baseUrl=`http://127.0.0.1:${this.port}`,e({port:this.port,baseUrl:this.baseUrl})})})}_claimOrRenewLease(){let e=Date.now();try{if(te.existsSync(this.leasePath)){let r=JSON.parse(te.readFileSync(this.leasePath,"utf8"));if(r&&r.instanceId&&r.instanceId!==this.instanceId&&e-Number(r.ts||0)<en&&tn(Number(r.pid)))return!1}}catch{}let t=`${this.leasePath}.${process.pid}.${e}.tmp`;try{te.mkdirSync(this.dataDir,{recursive:!0}),te.writeFileSync(t,JSON.stringify({instanceId:this.instanceId,pid:process.pid,ts:e})),te.renameSync(t,this.leasePath)}catch{try{te.unlinkSync(t)}catch{}return!1}return!0}_releaseLease(){try{if(!te.existsSync(this.leasePath))return;let e=JSON.parse(te.readFileSync(this.leasePath,"utf8"));e&&e.instanceId===this.instanceId&&te.unlinkSync(this.leasePath)}catch{}}async syncOnce(){if(this.server||await this.start(),!this._claimOrRenewLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let{port:e,source:t}=dt({portFile:this.portFile,env:this.env});if(!e)return{connected:!1,port:null,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let r;try{r=await this.listTargets(e)}catch{return{connected:!1,port:e,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0}}let s=ft(r),o=0,i=0,l=0,c=`(() => ({
      domTag: document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '',
      domReady: document.readyState !== 'loading',
      origin: location.origin,
      isAntigravity: Boolean(
        document.querySelector('.agy-composer-footer, .agy-sheet')
      )
    }))()`,d=ct({baseUrl:this.baseUrl,token:this.token,instanceId:this.instanceId});for(let g of s){let f=Ce(g.url);if(!f){l++;continue}try{let h=await this.cdpSession(g.webSocketDebuggerUrl,async y=>{let w=(await y("Page.getFrameTree",{}))?.frameTree?.frame,B=w?.id,R=Ce(w?.url||g.url);if(!B||R!==f)return"skipped";let L=A=>!A||!A.domReady||!A.isAntigravity||A.origin!==f?"skipped":A.domTag==="ipc"||A.domTag.startsWith("ipc:")||A.domTag===`sidecar:${this.instanceId}`?"already":"mount",S=await y("Runtime.evaluate",{expression:c,returnByValue:!0,awaitPromise:!1}),M=L(S?.result?.value);if(M!=="mount")return M;let k=(await y("Page.createIsolatedWorld",{frameId:B,worldName:"agy-stickers-isolated",grantUniveralAccess:!1}))?.executionContextId;if(typeof k!="number")return"skipped";let j=await y("Runtime.evaluate",{contextId:k,expression:c,returnByValue:!0,awaitPromise:!1}),I=L(j?.result?.value);return I!=="mount"?I:(this.allowedOrigins.add(f),(await y("Runtime.evaluate",{contextId:k,expression:d,returnByValue:!0,awaitPromise:!1}))?.exceptionDetails?"skipped":"mounted")});h==="mounted"?o++:h==="already"?i++:l++}catch{l++}}return{connected:!0,port:e,source:t,totalPages:s.length,mountedNow:o,alreadyMounted:i,skipped:l}}startPolling(e=3e3){if(this.pollTimer)return;let t=!1,r=async()=>{if(!t){t=!0;try{await this.syncOnce()}catch{}finally{t=!1}}};r(),this.pollTimer=setInterval(r,Math.max(1e3,Number(e)||3e3)),typeof this.pollTimer.unref=="function"&&this.pollTimer.unref()}async stop(){if(this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this._releaseLease(),this.server){let e=this.server;this.server=null,await new Promise(t=>e.close(()=>t()))}}};if(Ke(import.meta.url)){let n=process.argv.includes("--once"),e=new ze;e.start().then(async()=>{if(n){let r=await e.syncOnce();console.log(JSON.stringify(r,null,2)),await e.stop();return}e.startPolling(3e3);let t=async()=>{await e.stop(),process.exit(0)};process.on("SIGINT",t),process.on("SIGTERM",t)}).catch(t=>{console.error(`[AGY Stickers Sidecar Error] ${t.message}`),process.exit(1)})}export{ze as SidecarController};
