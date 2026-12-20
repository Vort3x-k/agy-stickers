import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
import Ze from"node:crypto";import ae from"node:fs";import cn from"node:http";import Ie from"node:path";var tt="1.2.1";import De from"node:fs";import At from"node:path";import{fileURLToPath as _t}from"node:url";function nt(n){let e=At.resolve(String(n||""));try{return typeof De.realpathSync.native=="function"?De.realpathSync.native(e):De.realpathSync(e)}catch{return e}}function Lt(n,e){let t=nt(n),r=nt(e);return process.platform==="win32"?t.toLowerCase()===r.toLowerCase():t===r}function st(n,e=process.argv[1]){return e?Lt(e,_t(n)):!1}import Le from"node:crypto";import L from"node:fs";import $t from"node:os";import F from"node:path";import{pathToFileURL as Ht}from"node:url";import Ot from"node:crypto";import ie from"node:fs";import rt from"node:path";function ot(n){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,n)}function It(n){if(!Number.isInteger(n)||n<=0)return!1;try{return process.kill(n,0),!0}catch(e){return e?.code==="EPERM"}}function he(n,e,{maxRetries:t=10,retryBaseMs:r=35}={}){ie.mkdirSync(rt.dirname(n),{recursive:!0});let s=`${n}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;ie.writeFileSync(s,e);let o=Math.max(1,Number(t)||1),i=Math.max(5,Number(r)||35),l=null;for(let c=0;c<o;c++)try{ie.renameSync(s,n),l=null;break}catch(f){if(l=f,f&&(f.code==="EPERM"||f.code==="EBUSY"||f.code==="EACCES")){ot(i*(c+1));continue}break}if(l){try{ie.unlinkSync(s)}catch{}throw l}}function ne(n,e,{timeoutMs:t=8e3,retryMs:r=25}={}){ie.mkdirSync(rt.dirname(n),{recursive:!0});let s=`${process.pid}-${Date.now()}-${Ot.randomBytes(4).toString("hex")}`,o=Math.max(5,Number(r)||25),i=null,l=Date.now()+t;for(;i===null;)try{i=ie.openSync(n,"wx"),ie.writeSync(i,`${process.pid}
${Date.now()}
${s}
`)}catch(c){if(c?.code!=="EEXIST")throw c;try{let f=ie.statSync(n),y=Date.now()-f.mtimeMs,u=0;try{u=Number.parseInt(ie.readFileSync(n,"utf8").split(/\r?\n/,1)[0],10)}catch{}let h=Number.isInteger(u)&&u>0,b=h&&It(u),A=h&&!b&&y>250,v=!h&&y>15e3;if(A||v||!b&&y>12e4){ie.unlinkSync(n);continue}}catch{}if(Date.now()>l){let f=new Error("Library lock timed out; please retry");throw f.code="ELOCKTIMEOUT",f}ot(o)}try{return e()}finally{try{ie.closeSync(i)}catch{}try{ie.readFileSync(n,"utf8").includes(s)&&ie.unlinkSync(n)}catch{}}}var Re=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],ve=new Map;for(let n of Re){ve.set(n.key.toLowerCase(),n.key),ve.set(n.en.toLowerCase(),n.key);for(let e of n.aliases)ve.set(e.toLowerCase(),n.key)}function Ce(n){let e=String(n||"").trim().toLowerCase();return!e||e==="auto"?"auto":e.startsWith("zh")?"zh":"en"}function it(n){let e=Ce(n);if(e!=="auto")return e;let t=Ce(process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let r=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(r){let s=r.toLowerCase();if(s.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(s)&&!s.startsWith("c.")&&s!=="c"&&s!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function Te(n){let e=String(n||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return e?ve.get(e.toLowerCase())||e.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}var Cn=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([n,e,t])=>({envName:`${n}_API_KEY`,provider:e,defaultBaseUrl:t,baseUrlEnv:`${n}_BASE_URL`,modelEnv:`${n}_MODEL`}));import je from"node:fs";import at from"node:path";var ct=1,Nt="usage-state.json",Mt=".usage.lock";var lt=24;var On=7200*1e3,In=10080*60*1e3,dt=Object.freeze(["boost","normal","dampen","manual_only"]),Pt=Object.freeze(["relaxed","balanced","strict"]),Nn=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),Mn=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),Pn=Object.freeze({relaxed:10,balanced:8,strict:4});function Ee(n){let e=String(n||"").trim().toLowerCase();return dt.includes(e)?e:"normal"}function Ae(n){return dt.includes(String(n||"").trim().toLowerCase())}function ut(n){let e=String(n||"").trim().toLowerCase();return Pt.includes(e)?e:"balanced"}function pe(){return{schemaVersion:ct,globalTau:0,totalExp:0,items:{},sessions:{}}}var Bt=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function de(n,e=1/0){let t=Number(n);return!Number.isFinite(t)||t<=0?0:Math.min(e,t)}function Dt(n,e=0){let t=de(e);if(!n||typeof n!="object"||Array.isArray(n))return{fSent:0,fExp:0,fEcho:0,lastTau:t,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let r=Number(n.lastTau),s=Number(n.lastSentTau);return{fSent:de(n.fSent,4.5),fExp:de(n.fExp,3),fEcho:de(n.fEcho,2),lastTau:n.lastTau===void 0?t:Number.isFinite(r)&&r>=0?r:t,lastTs:de(n.lastTs),lastSentTau:Number.isFinite(s)&&s>=0?s:-1,lastSentTs:de(n.lastSentTs),expTotal:de(n.expTotal),userSent:de(n.userSent),aiSentTotal:de(n.aiSentTotal),muteUntilMs:de(n.muteUntilMs)}}function Fe(n){return n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>=0}function Rt(n){return n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>=-1}function Ft(n){if(!n||typeof n!="object"||Array.isArray(n))return pe();let e=de(n.globalTau),t=de(n.totalExp),r={};if(n.items&&typeof n.items=="object"&&!Array.isArray(n.items))for(let[o,i]of Object.entries(n.items))i&&typeof i=="object"&&!Array.isArray(i)&&(r[o]=Dt(i,e));let s=n.sessions&&typeof n.sessions=="object"&&!Array.isArray(n.sessions)?{...n.sessions}:{};return{schemaVersion:ct,globalTau:e,totalExp:t,items:r,sessions:s}}function ft(n){return at.join(n,Nt)}function jt(n){return at.join(n,Mt)}function Ue(n){let e=ft(n);if(!je.existsSync(e))return{exists:!1,corrupted:!1,state:pe()};try{let t=JSON.parse(je.readFileSync(e,"utf8"));if(!t||typeof t!="object"||Array.isArray(t))return{exists:!0,corrupted:!0,state:pe()};if(t.items!==void 0&&(typeof t.items!="object"||t.items===null||Array.isArray(t.items))||t.sessions!==void 0&&(typeof t.sessions!="object"||t.sessions===null||Array.isArray(t.sessions))||!Fe(t.globalTau)||!Fe(t.totalExp))return{exists:!0,corrupted:!0,state:pe()};if(t.items)for(let r of Object.values(t.items)){if(!r||typeof r!="object"||Array.isArray(r))return{exists:!0,corrupted:!0,state:pe()};for(let s of Bt)if(!Fe(r[s]))return{exists:!0,corrupted:!0,state:pe()};if(!Rt(r.lastSentTau))return{exists:!0,corrupted:!0,state:pe()}}return{exists:!0,corrupted:!1,state:Ft(t)}}catch{return{exists:!0,corrupted:!0,state:pe()}}}function Ut(n,e=lt){if(!n||typeof n!="object")return;let t=Object.keys(n);if(t.length<=e)return;t.sort((s,o)=>(Number(n[s]?.ts)||0)-(Number(n[o]?.ts)||0));let r=t.length-e;for(let s=0;s<r;s++)delete n[t[s]]}function _e(n,e,{timeoutMs:t=400}={}){let r=ft(n);if(!je.existsSync(r))return{pruned:0,sessionPruned:0,resetCorrupted:!1};let s=e===null,o=s?null:e instanceof Set?e:new Set(e||[]),i=jt(n);try{return ne(i,()=>{let l=Ue(n);if(l.corrupted)return he(r,JSON.stringify(pe())),{pruned:0,sessionPruned:0,resetCorrupted:!0};if(s)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let c=l.state,f=0;for(let h of Object.keys(c.items||{}))o.has(h)||(delete c.items[h],f++);let y=!1,u=0;for(let h of Object.values(c.sessions||{}))if(!(!h||typeof h!="object")){for(let b of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(h[b])){let A=h[b].filter(v=>o.has(v));A.length!==h[b].length&&(u+=h[b].length-A.length,h[b]=A,y=!0)}}return(f>0||y)&&(Ut(c.sessions,lt),he(r,JSON.stringify(c))),{pruned:f,sessionPruned:u,resetCorrupted:!1}},{timeoutMs:t,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var ht=1,pt=8*1024*1024,Gn=64*1024*1024;var zt=80;var $e=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function He(n){if(!n||typeof n!="object"||Array.isArray(n))return{};let e={},t=s=>String(s??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,32),r=0;for(let[s,o]of Object.entries(n)){if(r>=64)break;let i=String(s??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,48);if(!(!i||i==="__proto__"||i==="constructor"||i==="prototype")){if(Array.isArray(o))if(o.some(l=>Array.isArray(l))){let l=[];for(let c of o){if(l.length>=8)break;if(!Array.isArray(c))continue;let f=[];for(let y of c){if(f.length>=12)break;let u=t(y);u&&!f.includes(u)&&f.push(u)}f.length>0&&l.push(f)}l.length>0&&(e[i]=l,r++)}else{let l=[];for(let c of o){if(l.length>=24)break;let f=t(c);f&&!l.includes(f)&&l.push(f)}l.length>0&&(e[i]=l,r++)}else if(typeof o=="string"){let l=o.split(/[,，、\s]+/).map(t).filter(Boolean).slice(0,24);l.length>0&&(e[i]=Array.from(new Set(l)),r++)}}}return e}var Gt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Wt=Buffer.from([137,80,78,71,13,10,26,10]);function ye(n){return String(n??"").trim().replace(/^:+|:+$/g,"")}function gt(n){return n.endsWith(".tmp")||n.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(n)}function qe(n){let e=n||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||F.join($t.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return F.resolve(e)}function ze(n){return!Buffer.isBuffer(n)||n.length<12?null:n.subarray(0,8).equals(Wt)?"png":n[0]===255&&n[1]===216&&n[2]===255?"jpg":n[0]===71&&n[1]===73&&n[2]===70&&n[3]===56&&(n[4]===55||n[4]===57)&&n[5]===97?"gif":n.toString("ascii",0,4)==="RIFF"&&n.toString("ascii",8,12)==="WEBP"?"webp":null}function Kt(n){return Gt[n]||"application/octet-stream"}function xe(n){let e=ye(n).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!e)throw new Error("Sticker name cannot be empty");return e.length>32?e.slice(0,32).trim():e}var qt=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function Ge(n,{stripFormatNoise:e=!1}={}){let t=String(n??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500);if(!e||!t)return t;let r=t.split(" ").filter(s=>s&&!qt.test(s));return r.length>0?r.join(" "):t}var Vt=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function We(n,{stripPlaceholders:e=!1}={}){let t=String(n??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim().slice(0,zt);return e&&Vt.test(t)?"":t}function Yt(n){let e=String(n||"").trim().toLowerCase();return e==="high"||e==="edgy"||e==="safe"?e:"safe"}function Jt(n){let e=Yt(n);return e==="high"?"manual_only":e==="edgy"?"dampen":"normal"}function mt(n){return Le.createHash("sha256").update(n).digest("hex")}function Ke(n,e){let t=xe(e);if(!n(t.toLowerCase()))return t;for(let r=2;r<1e4;r++){let s=`_${r}`,o=t.slice(0,Math.max(1,32-s.length))+s;if(!n(o.toLowerCase()))return o}return`stk_${Le.randomBytes(4).toString("hex")}`}var Oe=class{constructor(e,{createDirs:t=!0}={}){this.dataDir=qe(e),this.indexPath=F.join(this.dataDir,"library.json"),this.fingerprintsPath=F.join(this.dataDir,"fingerprints.json"),this.mediaDir=F.join(this.dataDir,"media"),this.batchesDir=F.join(this.dataDir,"batches"),this.exportsDir=F.join(this.dataDir,"exports"),this.lockPath=F.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,t&&this._ensureDirs()}_ensureDirs(){L.mkdirSync(this.mediaDir,{recursive:!0}),L.mkdirSync(this.batchesDir,{recursive:!0}),L.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:ht,updatedAt:new Date().toISOString(),prefs:{...$e,customAliases:{}},stickers:[]}}getPrefs(){let e=this.readIndex().prefs||{};return{...$e,...e,customAliases:He(e.customAliases)}}savePrefs(e={}){return ne(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=He(t.prefs?.customAliases),s={...$e,...t.prefs||{},...e};return e.lang!==void 0&&(s.lang=Ce(e.lang)),e.autoTagGuided!==void 0&&(s.autoTagGuided=!!e.autoTagGuided),e.aiCooldownLevel!==void 0&&(s.aiCooldownLevel=ut(e.aiCooldownLevel)),s.customAliases=e.customAliases!==void 0?He(e.customAliases):r,t.prefs=s,this._writeIndex(t),t.prefs})}_rebuildCache(e,t=-1,r=-1){let s=new Map,o=new Map,i=new Map,l={},c=0,f=0,y=0,u=0;for(let h of e.stickers)s.set(h.id,h),o.set(h.name,h),h.hash&&!i.has(h.hash)&&i.set(h.hash,h),l[h.category]=(l[h.category]||0)+1,h.animated&&c++,h.annotated&&f++,h.pendingTag&&y++,h.pinned&&u++;return this._cache={checkedAt:Date.now(),mtimeMs:t,size:r,doc:e,byId:s,byName:o,byHash:i,stats:{total:e.stickers.length,animated:c,annotated:f,pendingTag:y,pinned:u,categories:l}},this._cache}_loadCache(e=!1){let t=Date.now();if(!e&&this._cache&&t-this._cache.checkedAt<100)return this._cache;let r;try{r=L.statSync(this.indexPath)}catch(o){if(o&&o.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${o?.code||o?.message}); refusing to overwrite existing data`)}if(!e&&this._cache&&this._cache.mtimeMs===r.mtimeMs&&this._cache.size===r.size)return this._cache.checkedAt=t,this._cache;let s;try{s=JSON.parse(L.readFileSync(this.indexPath,"utf8"))}catch(o){throw new Error(`Corrupted or unreadable library.json (${o?.message||o}); refusing to overwrite existing data`)}if(!s||!Array.isArray(s.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(s,r.mtimeMs,r.size)}readIndex({fresh:e=!1}={}){return this._loadCache(e).doc}_writeIndex(e){e.schemaVersion=ht,e.updatedAt=new Date().toISOString();let t=JSON.stringify(e,null,2);try{he(this.indexPath,t)}catch(o){throw this._cache=null,o}let r=Date.now(),s=Buffer.byteLength(t,"utf8");try{let o=L.statSync(this.indexPath);r=o.mtimeMs,s=o.size}catch{}this._rebuildCache(e,r,s)}readFingerprints(){if(!L.existsSync(this.fingerprintsPath))return{};try{let e=JSON.parse(L.readFileSync(this.fingerprintsPath,"utf8"));return e&&typeof e=="object"?e:{}}catch{return{}}}writeFingerprints(e){let t={};for(let[r,s]of Object.entries(e||{})){if(!s||typeof s!="object")continue;let o={};for(let[i,l]of Object.entries(s))i.startsWith("_")||(o[i]=l);t[r]=o}he(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(e){let t=String(e?.hash||""),r=String(e?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(t)||!["png","jpg","gif","webp"].includes(r))throw new Error(`Invalid sticker media reference: "${e?.id||e?.name||"unknown"}"`);return`${t}.${r}`}mediaPathFor(e){let t=F.resolve(this.mediaDir,this._safeMediaFilename(e)),r=F.relative(this.mediaDir,t);if(!r||r.startsWith("..")||F.isAbsolute(r))throw new Error("Sticker media path escapes media directory");return t}mediaUriFor(e){return Ht(this.mediaPathFor(e)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(e){return`![](${this.mediaUriFor(e)})`}listAll(){return this._loadCache().doc.stickers}getById(e){return this._loadCache().byId.get(e)||null}getByName(e){return this._loadCache().byName.get(ye(e))||null}getByHash(e){return this._loadCache().byHash.get(e)||null}readMediaBytes(e){let t=this.mediaPathFor(e);if(!L.existsSync(t))throw new Error(`Local media file not found: ${e.name}`);return L.readFileSync(t)}_evictMediaLru(e){let t=this._mediaLru.get(e);t!==void 0&&(this._mediaLru.delete(e),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-t.length))}_cleanupOrphanMedia(e,t,r=null){if(t.length===0)return!1;let s=new Set(e.map(c=>`${c.hash}.${c.ext}`)),o=new Set(e.map(c=>c.hash)),i=r||this.readFingerprints(),l=!1;for(let c of t){let f="";try{f=this._safeMediaFilename(c)}catch{continue}if(!s.has(f)){this._evictMediaLru(f);try{L.unlinkSync(this.mediaPathFor(c))}catch{}}c.hash&&!o.has(c.hash)&&i[c.hash]&&(delete i[c.hash],l=!0)}if(!r&&l)try{this.writeFingerprints(i)}catch{}return l}readMediaDataUrl(e){let t=`${e.hash}.${e.ext}`,r=this._mediaLru.get(t);if(r)return this._mediaLru.delete(t),this._mediaLru.set(t,r),r;let s=this.readMediaBytes(e),o=`data:${Kt(e.ext)};base64,${s.toString("base64")}`,i=o.length,l=32*1024*1024;if(i<4*1024*1024){for(;(this._mediaLruBytes+i>l||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(t,o),this._mediaLruBytes+=i}return o}toPublicDetail(e){let t=this.mediaUriFor(e);return{id:e.id,name:e.name,category:e.category,keywords:e.keywords,lore:e.lore||"",ext:e.ext,animated:!!e.animated,width:e.width||0,height:e.height||0,annotated:!!e.annotated,pendingTag:!!e.pendingTag,pinned:!!e.pinned,aiPolicy:Ee(e.aiPolicy),useCount:Number(e.useCount||0),token:`:${e.name}:`,original:t,reply:`![](${t})`}}_allocateUniqueName(e,t,r=null){let s=new Set(e.filter(o=>o.id!==r).map(o=>o.name.toLowerCase()));return Ke(o=>s.has(o),t)}addSticker(e){let t=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...e}]);if(t.errors.length>0)throw new Error(t.errors[0]);return t.added.length>0?{added:!0,duplicate:!1,sticker:t.added[0]}:{added:!1,duplicate:!0,sticker:t.duplicates[0]}}addStickersBatch(e){return!Array.isArray(e)||e.length===0?{added:[],duplicates:[],errors:[]}:ne(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=new Map,s=new Set,o=new Map;for(let b of t.stickers)r.set(b.name.toLowerCase(),b),s.add(b.id),b.hash&&!o.has(b.hash)&&o.set(b.hash,b);let i=this.readFingerprints(),l=!1,c=[],f=[],y=[],u=new Date().toISOString();for(let b of e)try{let{name:A,category:v="\u65E5\u5E38\u53CD\u5E94",keywords:U="",lore:z="",aiPolicy:G,buffer:T,meta:$={},annotated:j=!1,pendingTag:I=!1,dedupeByHash:P=!0,autoRename:E=!0}=b;if(!Buffer.isBuffer(T)||T.length===0)throw new Error("Image buffer is empty");if(T.length>pt)throw new Error(`Sticker exceeds maximum size of ${Math.round(pt/1024/1024)} MiB`);let x=$.ext||ze(T);if(!x)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let S=b.hash||mt(T);if(P&&o.has(S)){f.push(o.get(S));continue}let O=xe(A||(E?`sticker_${S.slice(0,6)}`:"")),R=r.get(O.toLowerCase());if(R){if(!E){if(R.hash===S){f.push(R);continue}throw new Error(`Sticker name "${O}" already exists`)}O=Ke(se=>r.has(se),O)}let K=F.join(this.mediaDir,`${S}.${x}`);L.existsSync(K)||he(K,T);let W=`stk_${S.slice(0,12)}`;s.has(W)&&(W=`stk_${S.slice(0,8)}_${Le.randomBytes(2).toString("hex")}`);let Y=We(z),q=G!==void 0&&Ae(G)?Ee(G):"normal",Z={id:W,name:O,category:Te(v||"\u65E5\u5E38\u53CD\u5E94"),keywords:Ge(U),...Y?{lore:Y}:{},...q!=="normal"?{aiPolicy:q}:{},hash:S,dhash:$.dhash||null,ext:x,animated:!!($.animated??x==="gif"),width:Number($.width||0),height:Number($.height||0),bytes:T.length,annotated:!!j,pendingTag:!!I,pinned:!1,useCount:0,createdAt:u,updatedAt:u};t.stickers.push(Z),r.set(O.toLowerCase(),Z),s.add(W),o.set(S,Z),c.push(Z),$.fingerprint&&(i[S]=$.fingerprint,l=!0)}catch(A){y.push(A.message)}let h=[];if(c.length>0){let b=new Set(c.map(v=>v.id)),A=[];for(let v of t.stickers)v.isStarter&&!v.pinned&&!v.annotated&&!b.has(v.id)?h.push(v):A.push(v);h.length>0&&(t.stickers=A),this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,h,i)&&(l=!0)}return l&&this.writeFingerprints(i),{added:c,duplicates:f,errors:y,removedStarter:h.length}})}_findByKey(e,t){return e.find(r=>r.id===t)||e.find(r=>r.name===t)||null}updateSticker(e,{newName:t,category:r,keywords:s,lore:o,annotated:i,pendingTag:l,aiPolicy:c}={}){return ne(this.lockPath,()=>{let f=this.readIndex({fresh:!0}),y=ye(e),u=this._findByKey(f.stickers,y);if(!u)throw new Error(`Sticker not found: "${y}"`);let h=u.name;if(c!==void 0&&!Ae(c))throw new Error(`Invalid aiPolicy: "${c}"`);let b=u.name;if(t!==void 0&&String(t).trim()&&(b=xe(t),b.toLowerCase()!==u.name.toLowerCase()&&f.stickers.some(z=>z.id!==u.id&&z.name.toLowerCase()===b.toLowerCase())))throw new Error(`Sticker name "${b}" already exists`);let A=t!==void 0||r!==void 0||s!==void 0||o!==void 0,v=s!==void 0?Ge(s):u.keywords;if(u.name=b,u.category=r!==void 0?Te(r):u.category,u.keywords=v,o!==void 0){let z=We(o);z?u.lore=z:delete u.lore}if(c!==void 0){let z=Ee(c);z==="normal"?delete u.aiPolicy:u.aiPolicy=z}let U=i!==void 0?!!i:A?!0:void 0;return U!==void 0&&(u.annotated=U),l!==void 0?u.pendingTag=!!l:A&&(v.length>0||U===!0)&&(u.pendingTag=!1),u.updatedAt=new Date().toISOString(),this._writeIndex(f),{oldName:h,sticker:u}})}applyBatchTags(e,{markAnnotated:t=!1,onlyPending:r=!1,expectedUpdatedAt:s=null}={}){return!Array.isArray(e)||e.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:ne(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=0,l=[],c={manual_only:[],dampen:[]};for(let f of e){let y=ye(f?.id||f?.name),u=this._findByKey(o.stickers,y);if(!u){l.push(`Sticker not found: ${y}`);continue}if(!(r&&(!u.pendingTag||u.annotated||s&&Object.prototype.hasOwnProperty.call(s,u.id)&&(u.updatedAt||"")!==s[u.id])))try{let h=f.name&&String(f.name).trim()?xe(f.name):"",b=f.keywords!==void 0?Ge(f.keywords,{stripFormatNoise:!t}):void 0;if(r&&(!h||!b)){l.push(`${y}: missing required name or keywords`);continue}if(h&&(u.name=this._allocateUniqueName(o.stickers,h,u.id)),f.category&&String(f.category).trim()&&(u.category=Te(f.category)),b!==void 0&&(u.keywords=b),f.lore!==void 0){let A=We(f.lore,{stripPlaceholders:!t});A?u.lore=A:delete u.lore}if(!u.aiPolicy&&(!u.annotated||t)){let A=f.aiPolicy??f.ai_policy,v="normal";A!==void 0&&Ae(A)?v=Ee(A):f.risk!==void 0&&(v=Jt(f.risk)),v==="manual_only"||v==="dampen"?(u.aiPolicy=v,c[v].push({id:u.id,name:u.name,lore:u.lore||""})):v==="boost"&&t&&(u.aiPolicy="boost")}u.pendingTag=!1,t&&(u.annotated=!0),u.updatedAt=new Date().toISOString(),i++}catch(h){l.push(`${y}: ${h.message}`)}}return i>0&&this._writeIndex(o),{updated:i,errors:l,safetyProtected:c}})}togglePin(e){return ne(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=ye(e),s=this._findByKey(t.stickers,r);if(!s)throw new Error(`Sticker not found: "${r}"`);return s.pinned=!s.pinned,s.updatedAt=new Date().toISOString(),this._writeIndex(t),s})}recordUsage(e,{defer:t=!1}={}){let r=ye(e);if(t){let s=this.getById(r)||this.getByName(r);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(s.id,(this._pendingUsage.get(s.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),s):null}return ne(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=this._findByKey(s.stickers,r);return o?(o.useCount=(o.useCount||0)+1,o.lastUsedAt=new Date().toISOString(),this._writeIndex(s),o):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let e=new Map(this._pendingUsage);this._pendingUsage.clear();try{ne(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=!1,s=new Date().toISOString();for(let[o,i]of e){let l=t.stickers.find(c=>c.id===o);l&&(l.useCount=(l.useCount||0)+i,l.lastUsedAt=s,r=!0)}r&&this._writeIndex(t)})}catch{}}deleteSticker(e){return ne(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=ye(e),s=this._findByKey(t.stickers,r),o=s?t.stickers.indexOf(s):-1;if(o===-1)throw new Error(`Sticker not found: "${r}"`);let[i]=t.stickers.splice(o,1);return this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,[i]),_e(this.dataDir,new Set(t.stickers.map(l=>l.id))),i})}deleteStickersBatch({ids:e=[],clearAll:t=!1}={}){let r=t===!0,s=r?null:new Set((Array.isArray(e)?e:[]).map(o=>String(o??"").trim()).filter(Boolean));return!r&&s.size===0?{deletedCount:0,deletedIds:[]}:ne(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=[],l=[];for(let c of o.stickers)r||s.has(c.id)?i.push(c):l.push(c);return i.length===0?{deletedCount:0,deletedIds:[]}:(o.stickers=l,this._writeIndex(o),this._cleanupOrphanMedia(l,i),_e(this.dataDir,new Set(l.map(c=>c.id))),{deletedCount:i.length,deletedIds:i.map(c=>c.id)})})}stats(){let e=this._loadCache().stats;return{...e,categories:{...e.categories}}}doctor({repair:e=!1}={}){let t=process.platform==="win32"||process.platform==="darwin",r=i=>t?String(i||"").toLowerCase():String(i||""),s=()=>{let i=L.existsSync(this.indexPath),l=L.existsSync(this.mediaDir),c=L.existsSync(this.fingerprintsPath),f=L.existsSync(this.batchesDir),y=Ue(this.dataDir),u=y.exists;if(!i&&!l&&!c&&!f&&!u)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let h=[],b=new Map;if(l)for(let w of L.readdirSync(this.mediaDir)){if(gt(w))continue;let B=F.join(this.mediaDir,w);try{if(L.statSync(B).isFile()){h.push(w);let re=w.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(re){let le=re[1].toLowerCase();b.has(le)||b.set(le,[]),b.get(le).push(w)}}}catch{}}let A=!1,v=null;if(i)try{v=this.readIndex({fresh:!0})}catch{A=!0}let U=!i&&h.length>0,z=v&&Array.isArray(v.stickers)?v.stickers:[],G=[],T=[],$=[],j=[],I=[],P=[],E=new Set,x=new Set;if(!A&&!U)for(let w of z){let B="",re=!1;try{B=this._safeMediaFilename(w),re=L.existsSync(F.join(this.mediaDir,B))}catch{re=!1}let le=null,ge=null;if(!re&&typeof w?.hash=="string"&&/^[a-f0-9]{64}$/i.test(w.hash)){let p=b.get(w.hash.toLowerCase())||[];for(let g of p)try{let C=ze(L.readFileSync(F.join(this.mediaDir,g))),_=F.extname(g).slice(1).toLowerCase();if(C&&C===_){le=_,ge=g,re=!0,T.push({id:w.id||"",name:w.name||"",hash:w.hash,oldExt:w.ext||"",actualExt:_});break}}catch{}}if(!re){G.push({id:w.id||"",name:w.name||"",hash:w.hash||"",ext:w.ext||""});continue}P.push(le?{...w,hash:w.hash.toLowerCase(),ext:le,_repairedExt:!0,_actualFile:ge,_origRecord:w}:w);let d=String(w.id||"").trim();!d||E.has(d)?j.push({id:d,name:w.name||""}):E.add(d);let a=String(w.name||""),k="",m=!1;try{k=xe(a),m=!!a&&k===a}catch{k="",m=!1}if(m||I.push({id:d,name:a}),k){let p=k.toLowerCase();x.has(p)?$.push({id:d,name:a}):x.add(p)}}let S=new Set,O=new Set;for(let w of P){try{S.add(r(this._safeMediaFilename(w)))}catch{}w._actualFile&&S.add(r(w._actualFile)),w.hash&&O.add(String(w.hash).toLowerCase())}let R=A||U?[]:h.filter(w=>!S.has(r(w))),K=!1,W={};if(c)try{let w=JSON.parse(L.readFileSync(this.fingerprintsPath,"utf8"));w&&typeof w=="object"&&!Array.isArray(w)?W=w:K=!0}catch{K=!0}let Y=A||U||K?[]:Object.keys(W).filter(w=>!O.has(w)),q=A||U||K?[]:Object.entries(W).filter(([w,B])=>O.has(w)&&B&&typeof B=="object"&&Object.keys(B).some(re=>re.startsWith("_"))).map(([w])=>w),Z=[];if(f)for(let w of L.readdirSync(this.batchesDir)){let B=F.join(this.batchesDir,w);try{L.statSync(B).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(png|jpg|webp)$/i.test(w)||w.endsWith(".tmp"))&&Z.push(w)}catch{}}let se=u&&y.corrupted,ce=new Set(P.map(w=>w.id)),be=A||U||!u||se?[]:Object.keys(y.state.items||{}).filter(w=>!ce.has(w)),we={corruptedIndex:A,missingIndexWithMedia:U,corruptedFingerprints:K,corruptedUsageState:se,missingMedia:G,extMismatches:T,orphanMedia:R,staleFingerprints:Y,bloatedFingerprints:q,staleUsageItems:be,duplicateNames:$,duplicateIds:j,invalidNames:I,staleBatches:Z},ke=(A?1:0)+(U?1:0)+(K?1:0)+(se?1:0)+G.length+T.length+R.length+Y.length+q.length+be.length+$.length+j.length+I.length+Z.length;return{empty:!1,doc:v,hasIndex:i,corruptedIndex:A,missingIndexWithMedia:U,corruptedFingerprints:K,corruptedUsageState:se,stickers:z,keptStickers:P,fps:W,issues:we,issueCount:ke}},o=()=>{let i=s(),l={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(i.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:i.issues,repairedCounts:l,backupPath:null};let c=null,f=null,y=!1;if(e&&i.issueCount>0){let{doc:h,hasIndex:b,corruptedIndex:A,missingIndexWithMedia:v,corruptedFingerprints:U,keptStickers:z,fps:G,issues:T}=i;if(!A&&!v){if((T.missingMedia.length>0||T.extMismatches.length>0||T.duplicateIds.length>0||T.invalidNames.length>0||T.duplicateNames.length>0)&&h){if(b){let E=new Date().toISOString().replace(/[:.]/g,"-");c=F.join(this.dataDir,`library.json.bak.${E}`),he(c,L.readFileSync(this.indexPath))}let j=new Set,I=new Set,P=[];for(let E of z){let x={...E},S=x._actualFile||null,O=x._origRecord||null,R=!!x._repairedExt;if(delete x._repairedExt,delete x._actualFile,delete x._origRecord,S){let q=`${x.hash}.${x.ext}`;if(S!==q){let Z=F.join(this.mediaDir,S),se=F.join(this.mediaDir,q);if(!L.existsSync(se))try{L.renameSync(Z,se),this._evictMediaLru(S)}catch{let ce=O?{...O}:{...x};ce.id&&j.add(String(ce.id).trim()),ce.name&&I.add(String(ce.name).toLowerCase()),P.push(ce);continue}}}let K=String(x.id||"").trim();(!K||j.has(K))&&(x.id=`stk_${Le.randomBytes(6).toString("hex")}`,R=!0),j.add(x.id);let W="";try{W=xe(x.name||"")}catch{W=`sticker_${x.id.slice(-6)}`}let Y=Ke(q=>I.has(q),W);I.add(Y.toLowerCase()),Y!==x.name&&(x.name=Y,R=!0),R&&(x.updatedAt=new Date().toISOString(),l.fixedMetadata++),P.push(x)}l.removedBrokenEntries=T.missingMedia.length,h.stickers=P,this._writeIndex(h),y=!0}if(T.orphanMedia.length>0){let j=new Date().toISOString().replace(/[:.]/g,"-");f=F.join(this.dataDir,`orphan_media.bak.${j}`),L.mkdirSync(f,{recursive:!0});for(let I of T.orphanMedia){let P=F.join(this.mediaDir,I),E=F.join(f,I);try{try{L.renameSync(P,E)}catch{L.copyFileSync(P,E),L.unlinkSync(P)}this._evictMediaLru(I),l.removedOrphanMedia++,y=!0}catch{}}}if(U){let j=new Date().toISOString().replace(/[:.]/g,"-");try{he(F.join(this.dataDir,`fingerprints.json.bak.${j}`),L.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),l.resetCorruptedFingerprints=1,y=!0}else if(T.staleFingerprints.length>0||T.bloatedFingerprints.length>0){for(let j of T.staleFingerprints)delete G[j];this.writeFingerprints(G),l.prunedFingerprints=T.staleFingerprints.length,l.compactedFingerprints=T.bloatedFingerprints.length,y=!0}}if(T.corruptedUsageState||!A&&!v&&T.staleUsageItems.length>0){let $=A||v?null:new Set((h?h.stickers:z).map(I=>I.id)),j=_e(this.dataDir,$);j.resetCorrupted&&(l.resetCorruptedUsageState=1,y=!0),j.pruned>0&&(l.prunedUsageItems=j.pruned,y=!0)}for(let $ of T.staleBatches)try{L.unlinkSync(F.join(this.batchesDir,$)),l.cleanedBatches++,y=!0}catch{}}let u=e&&y?s():i;return{healthy:u.issueCount===0,hadIssues:i.issueCount>0,repaired:y,dataDir:this.dataDir,totalStickers:u.stickers.length,issueCount:u.issueCount,issues:u.issues,repairedCounts:l,backupPath:c,orphanBackupDir:f}};return e?(this._ensureDirs(),ne(this.lockPath,o)):o()}_hasExistingMediaFiles(){if(!L.existsSync(this.mediaDir))return!1;try{for(let e of L.readdirSync(this.mediaDir))if(!gt(e))try{if(L.statSync(F.join(this.mediaDir,e)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(e,{lang:t}={}){if(!e||L.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let r=it(t),s=F.join(e,"assets","starter",r==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),o=F.join(e,"assets","starter","welcome_sticker.png"),i=L.existsSync(s)?s:o;return L.existsSync(i)?ne(this.lockPath,()=>{if(L.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let l=L.readFileSync(i),c=ze(l);if(!c)return!1;let f=mt(l),y=F.join(this.mediaDir,`${f}.${c}`);L.existsSync(y)||he(y,l);let u=new Date().toISOString(),h=this._emptyIndex();return h.seededStarter=!0,h.stickers.push({id:`stk_${f.slice(0,12)}`,name:r==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:r==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:f,dhash:null,ext:c,animated:!1,width:256,height:256,bytes:l.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:u,updatedAt:u}),this._writeIndex(h),!0}):!1}};var yt=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|don'?t cry|don'?t be sad|it'?s okay|it'?s ok|cheer up)/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|doubt|really\?|sure\?|side[- ]?eye|skeptical)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|没毛病|好耶|\bok\b|\bokay\b|\bnice\b|\bgood\b(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|ship it|sounds good|all good|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|yyds|\bgoat\b|awesome|amazing|based|fire|cracked|let (?:him|her|them) cook|peak|cinema)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|speechless|shocked|\bomg\b|ain'?t no way|no way|insane|unbelievable)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|thank you|\bthx\b|\bty\b|\btysm\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|good morning|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|cute|adorable|\bhug\b|kawaii)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|goodbye|\bcya\b|see ya)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|good ?night|\bgn\b|sleepy|tired|exhausted)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|crying|panic|cooked|this is fine|help me|pls)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|angry|rage|tilted|furious|salty|malding)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|hype|let'?s go|lessgo|\blfg\b|cheers|congrats|congratulations|party|celebrate|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|smirk|troll|cheeky|evil|he+he+|popcorn)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|slacking|procrastinat|burnout|overtime|lazy)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function bt(n,e,t,r=5,s=null){if(!Array.isArray(e)||e.length===0)return null;let o=String(n||"").replace(/\u200B/g,""),i=o.trim();if(!i)return null;if(o.includes("`")){let d=o.length,a=0,k=0,m=0;for(;a<d;){let p=a===0||o.charCodeAt(a-1)===10;if(!m&&p){let g=a;for(;g<d&&g-a<3&&o.charCodeAt(g)===32;)g++;if(g<d&&o.charCodeAt(g)===96){let C=0;for(;g+C<d&&o.charCodeAt(g+C)===96;)C++;if(C>=3){let _=o.indexOf(`
`,g+C),N=_===-1?d:_;if(!k){k=C,a=_===-1?d:_+1;continue}let M=g+C;for(;M<N&&(o.charCodeAt(M)===32||o.charCodeAt(M)===9||o.charCodeAt(M)===13);)M++;if(C>=k&&M===N){k=0,a=_===-1?d:_+1;continue}}}}if(k){let g=o.indexOf(`
`,a);a=g===-1?d:g+1;continue}if(o.charCodeAt(a)===96){let g=0;for(;a+g<d&&o.charCodeAt(a+g)===96;)g++;m?g===m&&(m=0):m=g,a+=g;continue}a++}if(k||m)return null}let l=o.match(/:([^:\s\r\n`]{1,18})$/);if(l){let d=o.length-l[0].length,a=d>0?o[d-1]:"",k=o.lastIndexOf(`
`,d-1)+1,m=o.slice(k,d),p=d===0||/\s/.test(a)||a.charCodeAt(0)>127,g=/^[A-Za-z0-9_\u0080-\uFFFF]/.test(l[1]),C=d>0&&!/\s/.test(a)&&/:[^:\s\r\n][^:\r\n]{0,31}$/.test(m.replace(/:[^:\r\n]{1,32}:/g,""));if(p&&g&&!C){let _=l[1].toLowerCase(),N=[];for(let M=0;M<e.length;M++){let D=e[M],ue=D._nameL??(D.name||"").toLowerCase(),me=D._kwL??(D.keywords||"").toLowerCase(),fe=D._loreL??(D.lore||"").toLowerCase(),Q=D._catL??(D.category||"").toLowerCase(),J=0;ue===_?J+=160:ue.startsWith(_)?J+=95:ue.includes(_)&&(J+=65),me.includes(_)&&(J+=32),fe&&fe.includes(_)&&(J+=26),Q.includes(_)&&(J+=20),J>0&&(J+=D._boost??(D.annotated?16:0)+(D.pinned?14:0)+Math.min(8,D.useCount||0),N.push({score:J,sticker:D}))}return N.sort((M,D)=>D.score-M.score),N.length===0?null:{mode:"colon",trigger:l[0],replaceLen:l[0].length,items:N.slice(0,r).map(M=>M.sticker)}}}if(i.length<2||i.length>48||/[\r\n]/.test(i)||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(i)||/:[^:\r\n]{1,32}:\s*$/.test(i))return null;let c=d=>d>=48&&d<=57||d>=97&&d<=122||d===95,f=d=>{for(let a=0;a<d.length;a++)if(d.charCodeAt(a)>127)return!1;return d.length>0},y=(d,a,k=!1)=>{let m=a.length;if(!d||!m||m>d.length)return-1;let p=c(a.charCodeAt(0)),g=a.charCodeAt(m-1),C=!1;if(c(g))if(k)C=!0;else if(!a.includes(" ")&&!a.includes("-"))C=m<=3;else{let N=0;for(let M=m-1;M>=0&&c(a.charCodeAt(M));M--)N++;C=N<=3}let _=0;for(;_<=d.length-m;){let N=d.indexOf(a,_);if(N<0)return-1;let M=!p||N===0||!c(d.charCodeAt(N-1)),D=!C||N+m>=d.length||!c(d.charCodeAt(N+m));if(M&&D)return N;_=N+1}return-1},u=(d,a)=>!d||!a?!1:f(a)?y(d,a)>=0?!0:a.includes(" ")?y(d,a.replace(/ /g,"-"))>=0:a.includes("-")?y(d,a.replace(/-/g," "))>=0:!1:d.includes(a),h=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|还没|没太|不|没|别|勿|非)(?:太|很|真|算|挺|蛮|怎么|那么|这么)?\s*$/,b=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|even|at\s+all))?\s+$/i,A=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,v=(d,a)=>{if(a<=0)return!1;let k=d.slice(Math.max(0,a-24),a);return k?b.test(k)||h.test(k):!1},U=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),z=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),G=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),T=i.replace(/:[^:\r\n]{1,32}:/g," ").trim();if(!T)return null;let $=T.split(/[\r\n，,。.!！;；、]+/).map(d=>d.trim()).filter(Boolean),j=$[$.length-1]||T,I=j.replace(/^[\s"'“”‘’()（）\[\]【】~～]+|[?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),P=I.toLowerCase();if(!P||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(P)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(P)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(P)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(P))return null;let E=P.split(/\s+/).filter(Boolean),x=E[E.length-1]||P,S=x;for(;S.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(S);)S=S.slice(0,-1);let O=new Set,R=[],K=Array.isArray(t)?t:[],W=!1;for(let d=0;d<K.length;d++){let a=K[d];if(!a||!a.exclusive||!a.match)continue;if(a.match.exec(j)){W=!0;for(let m=0;m<a.expand.length;m++){let p=String(a.expand[m]||"").toLowerCase();(p.length>=2||p.length===1&&p.charCodeAt(0)>127)&&O.add(p)}break}}if(!W)for(let d=0;d<K.length;d++){let a=K[d];if(!a||a.exclusive||!a.match)continue;let k=a.match.exec(j);if(k&&!(!a.allowNegated&&v(j,k.index))){for(let m=0;m<a.expand.length;m++){let p=String(a.expand[m]||"").toLowerCase();(p.length>=2||p.length===1&&p.charCodeAt(0)>127)&&O.add(p)}if(Array.isArray(a.branches)&&a.branches.length>1)for(let m=0;m<a.branches.length;m++){let p=a.branches[m];if(Array.isArray(p)&&p.length>0){let g=[];for(let C=0;C<p.length;C++){let _=String(p[C]||"").toLowerCase();(_.length>=2||_.length===1&&_.charCodeAt(0)>127)&&g.push(_)}g.length>0&&R.push(g)}}}}if(!W&&s&&typeof s=="object"&&!Array.isArray(s)){let d=Object.entries(s),a=Math.min(d.length,64);for(let k=0;k<a;k++){let m=String(d[k][0]||"").trim(),p=d[k][1];if(!m||!Array.isArray(p)||p.length===0)continue;let g=m.split("|").map(N=>N.trim().toLowerCase()).filter(Boolean),C=!1;for(let N=0;N<g.length;N++){let M=g[N];if(!M)continue;let D=-1;if(f(M)?D=y(P,M,!0):D=P.indexOf(M),D>=0&&!v(P,D)){C=!0;break}}if(!C)continue;if(p.some(N=>Array.isArray(N))){let N=Math.min(p.length,8);for(let M=0;M<N;M++){let D=p[M];if(!Array.isArray(D))continue;let ue=[],me=Math.min(D.length,12);for(let fe=0;fe<me;fe++){let Q=String(D[fe]||"").trim().toLowerCase();(Q.length>=2||Q.length===1&&Q.charCodeAt(0)>127)&&(ue.push(Q),O.add(Q))}ue.length>0&&R.push(ue)}}else{let N=Math.min(p.length,24);for(let M=0;M<N;M++){let D=String(p[M]||"").trim().toLowerCase();(D.length>=2||D.length===1&&D.charCodeAt(0)>127)&&O.add(D)}}}}if(!W&&O.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint)\s+(?:really\s+|very\s+|so\s+|too\s+)?(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(P)||/^(?:不是|并非)?(?:不怎么|不要|不太|不|没|别|勿|非)(?:好笑|搞笑|好玩|开心|高兴|生气|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(S)))return null;let Y=new Set,q=d=>{let a=String(d||"").trim();a.length<2||a.length>24||!a.includes(" ")&&(U.has(a)||z.has(a))||Y.add(a)};if(W)P.length>=2&&P.length<=24&&q(P);else{if(P.length>=2&&P.length<=24&&q(P),E.length>=2){let d=-1;for(let k=Math.max(0,E.length-3);k<E.length-1;k++)A.test(E[k])&&(d=k);(E.length>=3&&d<E.length-3||E.length>=3&&d===E.length-3)&&q(E.slice(-3).join(" ")),(d<E.length-2||d===E.length-2)&&q(E.slice(-2).join(" "));let a=E[E.length-1];a.length>=2&&d<0&&q(a)}if(S!==x&&S.length>=2&&S.length<=24&&q(S),/[^\x00-\x7f]/.test(x)){let d=/[a-z0-9_]{2,}/g,a;for(;(a=d.exec(x))!==null;)!U.has(a[0])&&!v(x,a.index)&&q(a[0])}}let Z=new Set,se=new Set;if(!W&&/[\u4e00-\u9fa5]/.test(S)){let d=Math.max(0,S.length-7),a=S.slice(d),k=a.length;if(k>=3){let m=a.slice(-3),p=d+k-3;/^[\u4e00-\u9fa5]{3}$/.test(m)&&!Y.has(m)&&!v(S,p)&&Z.add(m)}if(k>=2){let m=a.slice(-2),p=d+k-2;/^[\u4e00-\u9fa5]{2}$/.test(m)&&!z.has(m)&&!Y.has(m)&&!v(S,p)&&Z.add(m)}for(let m=0;m<=k-3;m++){let p=a.slice(m,m+3);/^[\u4e00-\u9fa5]{3}$/.test(p)&&!Y.has(p)&&!Z.has(p)&&!v(S,d+m)&&se.add(p)}for(let m=0;m<=k-2;m++){let p=a.slice(m,m+2);/^[\u4e00-\u9fa5]{2}$/.test(p)&&!z.has(p)&&!Y.has(p)&&!Z.has(p)&&!v(S,d+m)&&se.add(p)}}let ce="";if(!W&&O.size===0&&S.length>=2&&S.length<=6){let d=S.slice(-2),a=S.length-2;/^([\u4e00-\u9fa5])\1$/.test(d)&&!G.has(d)&&!v(S,a)&&(ce=d[0])}let be=Array.from(Y),we=Array.from(Z),ke=Array.from(se),w=Array.from(O);if(be.length===0&&we.length===0&&ke.length===0&&w.length===0&&!ce)return null;let B=[],re=24;for(let d=0;d<e.length;d++){let a=e[d],k=a._nameL??(a.name||"").toLowerCase(),m=a._kwL??(a.keywords||"").toLowerCase(),p=a._loreL??(a.lore||"").toLowerCase(),g=a._catL??(a.category||"").toLowerCase(),C=0,_=0,N=0,M=0;for(let V=0;V<be.length;V++){let H=be[V],ee=H.includes(" "),te=H.length>=3;if(k===H)95>C&&(C=95);else if(u(k,H)){let oe=ee?82:te?68:58;oe>C&&(C=oe)}if(u(m,H)){let oe=ee?64:te?50:42;oe>_&&(_=oe)}if(p&&u(p,H)){let oe=ee?56:te?42:36;oe>N&&(N=oe)}u(g,H)&&24>M&&(M=24)}let D=C>0||_>0||N>0,ue=0,me=0,fe=0;for(let V=0;V<we.length;V++){let H=we[V],ee=H.length>=3;if(u(k,H)){let te=ee?52:42;te>ue&&(ue=te)}if(u(m,H)){let te=ee?38:30;te>me&&(me=te)}if(p&&u(p,H)){let te=ee?34:26;te>fe&&(fe=te)}}let Q=0;for(let V=0;V<ke.length;V++){let H=ke[V],ee=H.length>=3;u(k,H)&&(Q+=ee?40:24),u(m,H)&&(Q+=ee?30:18),p&&u(p,H)&&(Q+=ee?26:16)}Q>64&&(Q=64);let J=0;for(let V=0;V<w.length;V++){let H=w[V];Y.has(H)&&D||(u(k,H)&&(J+=28),u(m,H)&&(J+=24),p&&u(p,H)&&(J+=24),u(g,H)&&(J+=12))}J>120&&(J=120);let Me=C+_+N+M+ue+me+fe+Q+J;if(Me>=re){let V=null;if(R.length>1){V=[];for(let oe=0;oe<R.length;oe++){let et=R[oe];for(let Pe=0;Pe<et.length;Pe++){let Be=et[Pe];if(u(k,Be)||u(m,Be)||p&&u(p,Be)){V.push(oe);break}}}}let H=a._boost??(a.annotated?18:0)+(a.pinned?14:0)+Math.min(8,a.useCount||0),ee=a.category||"\u65E5\u5E38\u53CD\u5E94",te=p?"L:"+ee+":"+p.slice(0,8):"C:"+ee;B.push({score:Me+H,matchScore:Me,sticker:a,directHit:D,hitBranches:V,bucket:te})}}if(B.length===0&&ce)for(let d=0;d<e.length;d++){let a=e[d],m=(a._nameL??(a.name||"").toLowerCase()).indexOf(ce);if(m<0)continue;let p=m<=2?36:26,g=a._boost??(a.annotated?18:0)+(a.pinned?14:0)+Math.min(8,a.useCount||0),C=a._loreL??(a.lore||"").toLowerCase(),_=a.category||"\u65E5\u5E38\u53CD\u5E94",N=C?"L:"+_+":"+C.slice(0,8):"C:"+_;B.push({score:p+g,matchScore:p,sticker:a,directHit:!1,hitBranches:null,bucket:N})}if(B.sort((d,a)=>a.score-d.score),B.length===0)return null;let le;if(R.length>1&&B.length>1){let d=[],a=new Set,k=new Set,m=g=>{if(d.push(g.sticker),a.add(g.sticker),g.hitBranches)for(let C=0;C<g.hitBranches.length;C++)k.add(g.hitBranches[C])};B[0].directHit&&m(B[0]);let p=[];for(let g=0;g<R.length;g++)if(!k.has(g))for(let C=0;C<B.length;C++){let _=B[C];if(!a.has(_.sticker)&&_.hitBranches&&_.hitBranches.includes(g)){p.push({b:g,entry:_});break}}p.sort((g,C)=>C.entry.score-g.entry.score);for(let g=0;g<p.length&&d.length<r;g++){let{b:C,entry:_}=p[g];k.has(C)||a.has(_.sticker)||m(_)}for(let g=0;g<B.length&&d.length<r;g++)a.has(B[g].sticker)||m(B[g]);le=d}else if(B.length>2&&r>2){let d=[B[0].sticker],a=new Set([B[0].sticker]),k=new Set([B[0].bucket]),m=Math.max(re,B[0].matchScore*.5);for(let p=1;p<B.length&&d.length<r;p++){let g=B[p];g.matchScore<m||k.has(g.bucket)||(d.push(g.sticker),a.add(g.sticker),k.add(g.bucket))}for(let p=1;p<B.length&&d.length<r;p++){let g=B[p];a.has(g.sticker)||(d.push(g.sticker),a.add(g.sticker))}le=d}else le=B.slice(0,r).map(d=>d.sticker);let ge=I||j;if(ge.length>18)if(E.length>=2){let d=E.slice(-2).join(" ");ge=d.length<=18?d:E[E.length-1].slice(0,18)}else ge=ge.slice(-12);return{mode:"phrase",trigger:ge,replaceLen:$.length===1&&i.length<=16?i.length:0,items:le}}function Xt({mode:n="ipc",baseUrl:e="",token:t="",instanceId:r=""}={}){let s=yt.map(f=>{let y=[];return f.allowNegated&&y.push("allowNegated: true"),f.exclusive&&y.push("exclusive: true"),Array.isArray(f.branches)&&y.push(`branches: ${JSON.stringify(f.branches)}`),`{ match: ${f.match.toString()}, expand: ${JSON.stringify(f.expand)}${y.length?`, ${y.join(", ")}`:""} }`}).join(`,
      `),o=JSON.stringify(Object.fromEntries(Re.map(f=>[f.key,f.en]))),i=n==="http",l=String(r||(i?"sidecar":"ipc"));return`;(() => {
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
    const matchInlineSuggestionsCore = ${bt.toString()};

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
})();`}function xt({baseUrl:n,token:e,instanceId:t}={}){return Xt({mode:"http",baseUrl:n,token:e,instanceId:t})}import Ye from"node:crypto";import St from"node:fs";import Zt from"node:http";import Qt from"node:net";import en from"node:os";import Se from"node:path";var tn=/^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i,nn=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i,sn=/^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i,Je=8*1024*1024,rn=4*1024*1024;function on(n){return tn.test(String(n||"").trim())}function Xe(n=process.platform,e=process.env,t=en.homedir()){if(e?.AGY_DEVTOOLS_PORT_FILE)return Se.resolve(e.AGY_DEVTOOLS_PORT_FILE);if(n==="win32"){let s=e?.APPDATA||Se.join(t,"AppData","Roaming");return Se.join(s,"Antigravity","DevToolsActivePort")}if(n==="darwin")return Se.join(t,"Library","Application Support","Antigravity","DevToolsActivePort");let r=e?.XDG_CONFIG_HOME||Se.join(t,".config");return Se.join(r,"Antigravity","DevToolsActivePort")}function wt({portFile:n=Xe(),env:e=process.env}={}){let t=Number.parseInt(String(e?.AGY_CDP_PORT||""),10);if(Number.isInteger(t)&&t>0&&t<=65535)return{port:t,source:"env:AGY_CDP_PORT",portFile:n};try{if(!St.existsSync(n))return{port:null,source:"missing",portFile:n};let r=St.readFileSync(n,"utf8").split(/\r?\n/,1)[0].trim(),s=Number.parseInt(r,10);if(Number.isInteger(s)&&s>0&&s<=65535)return{port:s,source:"DevToolsActivePort",portFile:n}}catch{}return{port:null,source:"invalid",portFile:n}}function kt(n,{timeoutMs:e=2e3}={}){return new Promise((t,r)=>{let s=!1,o=null,i=(c,f)=>{if(!s)if(s=!0,clearTimeout(l),c){try{o?.destroy()}catch{}r(c)}else t(f)},l=setTimeout(()=>i(new Error("CDP /json/list timed out")),e);o=Zt.get({host:"127.0.0.1",port:n,path:"/json/list"},c=>{if(c.statusCode!==200)return c.resume(),i(new Error(`CDP /json/list returned HTTP ${c.statusCode}`));let f=[],y=0,u=!1;c.on("data",h=>{if(y+=h.length,y>rn)return c.destroy(),i(new Error("CDP /json/list exceeded 4 MiB limit"));f.push(h)}),c.on("aborted",()=>i(new Error("CDP /json/list response aborted"))),c.on("error",h=>i(h)),c.on("end",()=>{u=!0;try{let h=JSON.parse(Buffer.concat(f).toString("utf8"));i(null,Array.isArray(h)?h:[])}catch(h){i(h)}}),c.on("close",()=>{u||i(new Error("CDP /json/list connection closed prematurely"))})}),o.on("error",c=>i(c))})}function Et(n){return Array.isArray(n)?n.filter(e=>{if(!e||e.type!=="page")return!1;let t=String(e.webSocketDebuggerUrl||""),r=String(e.url||""),s=String(e.title||"");return!(!sn.test(t)||!nn.test(r)||/devtools|chrome-extension|about:blank/i.test(r)||/agy stickers studio|mcp-app/i.test(s)||/\/studio\.html/i.test(r))}):[]}function Ve(n,e=1){let t=n.length,r=Ye.randomBytes(4),s;t<126?(s=Buffer.alloc(6),s[0]=128|e,s[1]=128|t,r.copy(s,2)):t<65536?(s=Buffer.alloc(8),s[0]=128|e,s[1]=254,s.writeUInt16BE(t,2),r.copy(s,4)):(s=Buffer.alloc(14),s[0]=128|e,s[1]=255,s.writeBigUInt64BE(BigInt(t),2),r.copy(s,10));let o=Buffer.allocUnsafe(t);for(let i=0;i<t;i++)o[i]=n[i]^r[i&3];return Buffer.concat([s,o])}function an(n){if(n.length<2)return null;let e=!!(n[0]&128),t=n[0]&15,r=!!(n[1]&128),s=n[1]&127,o=2;if(s===126){if(n.length<4)return null;s=n.readUInt16BE(2),o=4}else if(s===127){if(n.length<10)return null;s=Number(n.readBigUInt64BE(2)),o=10}if(!Number.isSafeInteger(s)||s>Je)throw new Error("CDP WebSocket frame exceeded 8 MiB limit");let i=r?4:0;if(n.length<o+i+s)return null;let l=Buffer.from(n.subarray(o+i,o+i+s));if(r){let c=n.subarray(o,o+4);for(let f=0;f<l.length;f++)l[f]^=c[f&3]}return{fin:e,opcode:t,payload:l,remaining:n.subarray(o+i+s)}}function vt(n,e,{timeoutMs:t=4e3}={}){return new Promise((r,s)=>{let o;try{o=new URL(String(n||""))}catch{return s(new Error("Invalid CDP WebSocket URL"))}if(o.protocol!=="ws:"||!on(o.hostname))return s(new Error("Refusing non-loopback CDP WebSocket endpoint"));let i=Number(o.port||80),l=o.hostname==="::1"||o.hostname==="[::1]"?"::1":o.hostname,c=(o.pathname||"/")+(o.search||""),f=Ye.randomBytes(16).toString("base64"),y=Ye.createHash("sha1").update(f+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64"),u=!1,h=!1,b=Buffer.alloc(0),A=[],v=0,U=!1,z=1,G=new Map,T=Qt.connect({host:l,port:i}),$=setTimeout(()=>I(new Error("CDP session timed out")),t),j=E=>{for(let{reject:x}of G.values())x(E);G.clear()},I=(E,x)=>{if(!u){u=!0,clearTimeout($),E&&j(E);try{h&&!T.destroyed&&T.write(Ve(Buffer.alloc(0),8))}catch{}try{T.destroy()}catch{}E?s(E):r(x)}},P=(E,x={})=>new Promise((S,O)=>{if(u||!h)return O(new Error("CDP session is not open"));let R=z++;G.set(R,{resolve:S,reject:O});let K=JSON.stringify({id:R,method:E,params:x});try{T.write(Ve(Buffer.from(K,"utf8"),1))}catch(W){G.delete(R),O(W)}});T.on("error",E=>I(E)),T.on("close",()=>{u||I(new Error("CDP WebSocket closed before completion"))}),T.on("connect",()=>{let E=[`GET ${c} HTTP/1.1`,`Host: ${o.host}`,"Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Key: ${f}`,"Sec-WebSocket-Version: 13","",""].join(`\r
`);T.write(E)}),T.on("data",E=>{if(b=Buffer.concat([b,E]),b.length>Je)return I(new Error("CDP WebSocket receive buffer exceeded 8 MiB limit"));if(!h){let x=b.indexOf(`\r
\r
`);if(x<0)return;let S=b.subarray(0,x).toString("utf8");if(b=b.subarray(x+4),!/^HTTP\/1\.1 101\b/i.test(S))return I(new Error(`CDP WebSocket upgrade failed: ${S.split(`\r
`,1)[0]}`));let O=S.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);if(!O||O[1].trim()!==y)return I(new Error("CDP WebSocket Sec-WebSocket-Accept mismatch"));h=!0,Promise.resolve().then(()=>e(P)).then(R=>I(null,R)).catch(R=>I(R))}for(;!u;){let x;try{x=an(b)}catch(O){return I(O)}if(!x)break;if(b=x.remaining,x.opcode===9){T.write(Ve(x.payload,10));continue}if(x.opcode===10)continue;if(x.opcode===8)return I(new Error("CDP WebSocket closed by target"));if(x.opcode===0){if(!U)return I(new Error("Unexpected WebSocket continuation frame"))}else if(x.opcode===1||x.opcode===2){if(U)return I(new Error("Interleaved WebSocket data frame inside fragmented message"));U=!x.fin}else return I(new Error(`Unsupported WebSocket opcode: ${x.opcode}`));if(v+=x.payload.length,v>Je)return I(new Error("CDP WebSocket message exceeded 8 MiB cumulative limit"));if(A.push(x.payload),!x.fin)continue;let S=Buffer.concat(A).toString("utf8");A=[],v=0,U=!1;try{let O=JSON.parse(S);if(O&&typeof O.id=="number"&&G.has(O.id)){let R=G.get(O.id);G.delete(O.id),O.error?R.reject(new Error(O.error.message||"CDP error")):R.resolve(O.result)}}catch{}}})})}var Ct={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},ln=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i,dn=48*1024*1024,un=512,fn=64*1024,hn=15e3;function pn(n){if(!Number.isInteger(n)||n<=0)return!1;try{return process.kill(n,0),!0}catch(e){return e?.code==="EPERM"}}function gn(n,e){let t=Buffer.from(String(n||""),"utf8"),r=Buffer.from(String(e||""),"utf8");return t.length===0||t.length!==r.length?!1:Ze.timingSafeEqual(t,r)}function Tt(n,e=fn){return new Promise((t,r)=>{let s=[],o=0;n.on("data",i=>{if(o+=i.length,o>e){n.destroy(),r(new Error("Payload too large"));return}s.push(i)}),n.on("end",()=>{try{let i=Buffer.concat(s).toString("utf8").trim();t(i?JSON.parse(i):{})}catch{r(new Error("Invalid JSON body"))}}),n.on("error",r)})}function Ne(n){try{let e=new URL(String(n||""));return ln.test(e.origin)?e.origin:""}catch{return""}}function X(n,e,t,r=""){let s={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",Vary:"Origin"};if(r&&(s["Access-Control-Allow-Origin"]=r,s["Access-Control-Allow-Headers"]="Content-Type, X-Agy-Stickers-Token",s["Access-Control-Allow-Methods"]="GET, POST, OPTIONS"),n.writeHead(e,s),e===204)return n.end();n.end(JSON.stringify(t))}var Qe=class{constructor({dataDir:e,portFile:t=Xe(),env:r=process.env,cdpSession:s=vt,listTargets:o=kt,allowedOrigins:i=[]}={}){this.dataDir=qe(e),this.indexPath=Ie.join(this.dataDir,"library.json"),this.mediaDir=Ie.join(this.dataDir,"media"),this.leasePath=Ie.join(this.dataDir,".sidecar-lease.json"),this.portFile=t,this.env=r,this.cdpSession=s,this.listTargets=o,this.instanceId=Ze.randomBytes(12).toString("hex"),this.token=Ze.randomBytes(24).toString("hex"),this.allowedOrigins=new Set;for(let l of i||[]){let c=Ne(l);c&&this.allowedOrigins.add(c)}this.server=null,this.port=0,this.baseUrl="",this.pollTimer=null,this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"},this._mediaLru=new Map,this._mediaLruBytes=0}_ensureLibraryCache(){try{let e=ae.statSync(this.indexPath);if(this._libCache.mtimeMs===e.mtimeMs&&this._libCache.size===e.size)return this._libCache;let t=JSON.parse(ae.readFileSync(this.indexPath,"utf8")),r=(Array.isArray(t.stickers)?t.stickers:[]).map(i=>({id:i.id,name:i.name,category:i.category||"\u65E5\u5E38\u53CD\u5E94",keywords:i.keywords||"",lore:i.lore||"",ext:i.ext,hash:i.hash,animated:!!i.animated,annotated:!!i.annotated,pinned:!!i.pinned,useCount:Number(i.useCount||0)})),s=t&&typeof t.prefs=="object"&&t.prefs?t.prefs:{},o={...s,customAliases:s.customAliases&&typeof s.customAliases=="object"&&!Array.isArray(s.customAliases)?s.customAliases:{}};return this._libCache={mtimeMs:e.mtimeMs,size:e.size,list:r,prefs:o,sig:`${e.mtimeMs}:${e.size}`},this._libCache}catch{return{mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"}}}_readMediaUrl(e,t){if(!/^[a-f0-9]{64}$/.test(e)||!Ct[t])return null;let r=`${e}.${t}`,s=this._mediaLru.get(r);if(s)return this._mediaLru.delete(r),this._mediaLru.set(r,s),s;let o=Ie.join(this.mediaDir,r);if(!ae.existsSync(o))return null;let i=`data:${Ct[t]};base64,${ae.readFileSync(o).toString("base64")}`;if(i.length<4*1024*1024){for(;(this._mediaLruBytes+i.length>dn||this._mediaLru.size>=un)&&this._mediaLru.size>0;){let l=this._mediaLru.keys().next().value,c=this._mediaLru.get(l);this._mediaLru.delete(l),this._mediaLruBytes-=c?c.length:0}this._mediaLru.set(r,i),this._mediaLruBytes+=i.length}return i}async _handleRequest(e,t){let r=String(e.headers.origin||""),s="";if(r){let c=Ne(r);if(!c||!this.allowedOrigins.has(c))return X(t,403,{error:"Forbidden origin"});s=c}if(e.method==="OPTIONS")return X(t,204,{},s);let o=e.headers["x-agy-stickers-token"];if(!gn(o,this.token))return X(t,401,{error:"Unauthorized"},s);let i;try{i=new URL(e.url||"/",`http://127.0.0.1:${this.port||1}`)}catch{return X(t,400,{error:"Bad request URL"},s)}let l=i.pathname;if(e.method==="GET"&&l==="/api/health")return X(t,200,{ok:!0,mode:"sidecar",version:tt,instanceId:this.instanceId},s);if(e.method==="GET"&&l==="/api/version")return X(t,200,{sig:this._ensureLibraryCache().sig},s);if(e.method==="GET"&&l==="/api/list")return X(t,200,this._ensureLibraryCache().list,s);if(e.method==="GET"&&l==="/api/prefs")return X(t,200,this._ensureLibraryCache().prefs,s);if(e.method==="GET"&&l==="/api/media"){let c=String(i.searchParams.get("hash")||""),f=String(i.searchParams.get("ext")||""),y=this._readMediaUrl(c,f);return y?X(t,200,{url:y},s):X(t,404,{error:"Not found"},s)}if(e.method==="POST"&&l==="/api/media-batch")try{let c=await Tt(e),f={};for(let y of Array.isArray(c?.items)?c.items.slice(0,32):[]){let u=String(y?.hash||""),h=String(y?.ext||""),b=this._readMediaUrl(u,h);b&&(f[`${u}.${h}`]=b)}return X(t,200,f,s)}catch(c){return X(t,400,{error:c.message},s)}if(e.method==="POST"&&l==="/api/pin")try{let c=await Tt(e),f=new Oe(this.dataDir,{createDirs:!1}),y=c?.id||c?.name;if(!y)return X(t,400,{error:"Missing id or name"},s);let u=f.togglePin(String(y));return this._libCache.mtimeMs=-1,X(t,200,{pinned:!!u?.pinned},s)}catch(c){return X(t,400,{error:c.message},s)}return X(t,404,{error:"Not found"},s)}start(){return this.server?Promise.resolve({port:this.port,baseUrl:this.baseUrl}):new Promise((e,t)=>{let r=cn.createServer((s,o)=>{this._handleRequest(s,o).catch(()=>{o.headersSent||X(o,500,{error:"Internal server error"})})});r.once("error",t),r.listen(0,"127.0.0.1",()=>{let s=r.address();this.server=r,this.port=typeof s=="object"&&s?s.port:0,this.baseUrl=`http://127.0.0.1:${this.port}`,e({port:this.port,baseUrl:this.baseUrl})})})}_claimOrRenewLease(){let e=Date.now();try{if(ae.existsSync(this.leasePath)){let r=JSON.parse(ae.readFileSync(this.leasePath,"utf8"));if(r&&r.instanceId&&r.instanceId!==this.instanceId&&e-Number(r.ts||0)<hn&&pn(Number(r.pid)))return!1}}catch{}let t=`${this.leasePath}.${process.pid}.${e}.tmp`;try{ae.mkdirSync(this.dataDir,{recursive:!0}),ae.writeFileSync(t,JSON.stringify({instanceId:this.instanceId,pid:process.pid,ts:e})),ae.renameSync(t,this.leasePath)}catch{try{ae.unlinkSync(t)}catch{}return!1}return!0}_releaseLease(){try{if(!ae.existsSync(this.leasePath))return;let e=JSON.parse(ae.readFileSync(this.leasePath,"utf8"));e&&e.instanceId===this.instanceId&&ae.unlinkSync(this.leasePath)}catch{}}async syncOnce(){if(this.server||await this.start(),!this._claimOrRenewLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let{port:e,source:t}=wt({portFile:this.portFile,env:this.env});if(!e)return{connected:!1,port:null,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let r;try{r=await this.listTargets(e)}catch{return{connected:!1,port:e,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0}}let s=Et(r),o=0,i=0,l=0,c=`(() => ({
      domTag: document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '',
      domReady: document.readyState !== 'loading',
      origin: location.origin,
      isAntigravity: Boolean(
        document.querySelector('.agy-composer-footer, .agy-sheet')
      )
    }))()`,f=xt({baseUrl:this.baseUrl,token:this.token,instanceId:this.instanceId});for(let y of s){let u=Ne(y.url);if(!u){l++;continue}try{let h=await this.cdpSession(y.webSocketDebuggerUrl,async b=>{let v=(await b("Page.getFrameTree",{}))?.frameTree?.frame,U=v?.id,z=Ne(v?.url||y.url);if(!U||z!==u)return"skipped";let G=S=>!S||!S.domReady||!S.isAntigravity||S.origin!==u?"skipped":S.domTag==="ipc"||S.domTag.startsWith("ipc:")||S.domTag===`sidecar:${this.instanceId}`?"already":"mount",T=await b("Runtime.evaluate",{expression:c,returnByValue:!0,awaitPromise:!1}),$=G(T?.result?.value);if($!=="mount")return $;let I=(await b("Page.createIsolatedWorld",{frameId:U,worldName:"agy-stickers-isolated",grantUniveralAccess:!1}))?.executionContextId;if(typeof I!="number")return"skipped";let P=await b("Runtime.evaluate",{contextId:I,expression:c,returnByValue:!0,awaitPromise:!1}),E=G(P?.result?.value);return E!=="mount"?E:(this.allowedOrigins.add(u),(await b("Runtime.evaluate",{contextId:I,expression:f,returnByValue:!0,awaitPromise:!1}))?.exceptionDetails?"skipped":"mounted")});h==="mounted"?o++:h==="already"?i++:l++}catch{l++}}return{connected:!0,port:e,source:t,totalPages:s.length,mountedNow:o,alreadyMounted:i,skipped:l}}startPolling(e=3e3){if(this.pollTimer)return;let t=!1,r=async()=>{if(!t){t=!0;try{await this.syncOnce()}catch{}finally{t=!1}}};r(),this.pollTimer=setInterval(r,Math.max(1e3,Number(e)||3e3)),typeof this.pollTimer.unref=="function"&&this.pollTimer.unref()}async stop(){if(this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this._releaseLease(),this.server){let e=this.server;this.server=null,await new Promise(t=>e.close(()=>t()))}}};if(st(import.meta.url)){let n=process.argv.includes("--once"),e=new Qe;e.start().then(async()=>{if(n){let r=await e.syncOnce();console.log(JSON.stringify(r,null,2)),await e.stop();return}e.startPolling(3e3);let t=async()=>{await e.stop(),process.exit(0)};process.on("SIGINT",t),process.on("SIGTERM",t)}).catch(t=>{console.error(`[AGY Stickers Sidecar Error] ${t.message}`),process.exit(1)})}export{Qe as SidecarController};
