import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
import Ae from"node:crypto";import R from"node:fs";import Rt from"node:http";import ce from"node:path";var Me="1.2.1";import pe from"node:fs";import ct from"node:path";import{fileURLToPath as lt}from"node:url";function Pe(n){let e=ct.resolve(String(n||""));try{return typeof pe.realpathSync.native=="function"?pe.realpathSync.native(e):pe.realpathSync(e)}catch{return e}}function dt(n,e){let t=Pe(n),r=Pe(e);return process.platform==="win32"?t.toLowerCase()===r.toLowerCase():t===r}function Be(n,e=process.argv[1]){return e?dt(e,lt(n)):!1}import ie from"node:crypto";import v from"node:fs";import Et from"node:os";import L from"node:path";import{pathToFileURL as kt}from"node:url";import ut from"node:crypto";import D from"node:fs";import De from"node:path";function Re(n){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,n)}function ft(n){if(!Number.isInteger(n)||n<=0)return!1;try{return process.kill(n,0),!0}catch(e){return e?.code==="EPERM"}}function H(n,e,{maxRetries:t=10,retryBaseMs:r=35}={}){D.mkdirSync(De.dirname(n),{recursive:!0});let s=`${n}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;D.writeFileSync(s,e);let o=Math.max(1,Number(t)||1),i=Math.max(5,Number(r)||35),c=null;for(let a=0;a<o;a++)try{D.renameSync(s,n),c=null;break}catch(u){if(c=u,u&&(u.code==="EPERM"||u.code==="EBUSY"||u.code==="EACCES")){Re(i*(a+1));continue}break}if(c){try{D.unlinkSync(s)}catch{}throw c}}function B(n,e,{timeoutMs:t=8e3,retryMs:r=25}={}){D.mkdirSync(De.dirname(n),{recursive:!0});let s=`${process.pid}-${Date.now()}-${ut.randomBytes(4).toString("hex")}`,o=Math.max(5,Number(r)||25),i=null,c=Date.now()+t;for(;i===null;)try{i=D.openSync(n,"wx"),D.writeSync(i,`${process.pid}
${Date.now()}
${s}
`)}catch(a){if(a?.code!=="EEXIST")throw a;try{let u=D.statSync(n),l=Date.now()-u.mtimeMs,p=0;try{p=Number.parseInt(D.readFileSync(n,"utf8").split(/\r?\n/,1)[0],10)}catch{}let d=Number.isInteger(p)&&p>0,m=d&&ft(p),_=d&&!m&&l>250,T=!d&&l>15e3;if(_||T||!m&&l>12e4){D.unlinkSync(n);continue}}catch{}if(Date.now()>c){let u=new Error("Library lock timed out; please retry");throw u.code="ELOCKTIMEOUT",u}Re(o)}try{return e()}finally{try{D.closeSync(i)}catch{}try{D.readFileSync(n,"utf8").includes(s)&&D.unlinkSync(n)}catch{}}}var he=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],ne=new Map;for(let n of he){ne.set(n.key.toLowerCase(),n.key),ne.set(n.en.toLowerCase(),n.key);for(let e of n.aliases)ne.set(e.toLowerCase(),n.key)}function se(n){let e=String(n||"").trim().toLowerCase();return!e||e==="auto"?"auto":e.startsWith("zh")?"zh":"en"}function Fe(n){let e=se(n);if(e!=="auto")return e;let t=se(process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let r=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(r){let s=r.toLowerCase();if(s.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(s)&&!s.startsWith("c.")&&s!=="c"&&s!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function re(n){let e=String(n||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return e?ne.get(e.toLowerCase())||e.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}var en=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([n,e,t])=>({envName:`${n}_API_KEY`,provider:e,defaultBaseUrl:t,baseUrlEnv:`${n}_BASE_URL`,modelEnv:`${n}_MODEL`}));import me from"node:fs";import je from"node:path";var Ue=1,pt="usage-state.json",ht=".usage.lock";var He=24;var on=7200*1e3,an=10080*60*1e3,$e=Object.freeze(["boost","normal","dampen","manual_only"]),gt=Object.freeze(["relaxed","balanced","strict"]),cn=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),ln=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),dn=Object.freeze({relaxed:10,balanced:8,strict:4});function ye(n){let e=String(n||"").trim().toLowerCase();return $e.includes(e)?e:"normal"}function ze(n){return $e.includes(String(n||"").trim().toLowerCase())}function Ge(n){let e=String(n||"").trim().toLowerCase();return gt.includes(e)?e:"balanced"}function $(){return{schemaVersion:Ue,globalTau:0,totalExp:0,items:{},sessions:{}}}var mt=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function F(n,e=1/0){let t=Number(n);return!Number.isFinite(t)||t<=0?0:Math.min(e,t)}function yt(n,e=0){let t=F(e);if(!n||typeof n!="object"||Array.isArray(n))return{fSent:0,fExp:0,fEcho:0,lastTau:t,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let r=Number(n.lastTau),s=Number(n.lastSentTau);return{fSent:F(n.fSent,4.5),fExp:F(n.fExp,3),fEcho:F(n.fEcho,2),lastTau:n.lastTau===void 0?t:Number.isFinite(r)&&r>=0?r:t,lastTs:F(n.lastTs),lastSentTau:Number.isFinite(s)&&s>=0?s:-1,lastSentTs:F(n.lastSentTs),expTotal:F(n.expTotal),userSent:F(n.userSent),aiSentTotal:F(n.aiSentTotal),muteUntilMs:F(n.muteUntilMs)}}function ge(n){return n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>=0}function bt(n){return n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>=-1}function xt(n){if(!n||typeof n!="object"||Array.isArray(n))return $();let e=F(n.globalTau),t=F(n.totalExp),r={};if(n.items&&typeof n.items=="object"&&!Array.isArray(n.items))for(let[o,i]of Object.entries(n.items))i&&typeof i=="object"&&!Array.isArray(i)&&(r[o]=yt(i,e));let s=n.sessions&&typeof n.sessions=="object"&&!Array.isArray(n.sessions)?{...n.sessions}:{};return{schemaVersion:Ue,globalTau:e,totalExp:t,items:r,sessions:s}}function We(n){return je.join(n,pt)}function St(n){return je.join(n,ht)}function be(n){let e=We(n);if(!me.existsSync(e))return{exists:!1,corrupted:!1,state:$()};try{let t=JSON.parse(me.readFileSync(e,"utf8"));if(!t||typeof t!="object"||Array.isArray(t))return{exists:!0,corrupted:!0,state:$()};if(t.items!==void 0&&(typeof t.items!="object"||t.items===null||Array.isArray(t.items))||t.sessions!==void 0&&(typeof t.sessions!="object"||t.sessions===null||Array.isArray(t.sessions))||!ge(t.globalTau)||!ge(t.totalExp))return{exists:!0,corrupted:!0,state:$()};if(t.items)for(let r of Object.values(t.items)){if(!r||typeof r!="object"||Array.isArray(r))return{exists:!0,corrupted:!0,state:$()};for(let s of mt)if(!ge(r[s]))return{exists:!0,corrupted:!0,state:$()};if(!bt(r.lastSentTau))return{exists:!0,corrupted:!0,state:$()}}return{exists:!0,corrupted:!1,state:xt(t)}}catch{return{exists:!0,corrupted:!0,state:$()}}}function wt(n,e=He){if(!n||typeof n!="object")return;let t=Object.keys(n);if(t.length<=e)return;t.sort((s,o)=>(Number(n[s]?.ts)||0)-(Number(n[o]?.ts)||0));let r=t.length-e;for(let s=0;s<r;s++)delete n[t[s]]}function oe(n,e,{timeoutMs:t=400}={}){let r=We(n);if(!me.existsSync(r))return{pruned:0,sessionPruned:0,resetCorrupted:!1};let s=e===null,o=s?null:e instanceof Set?e:new Set(e||[]),i=St(n);try{return B(i,()=>{let c=be(n);if(c.corrupted)return H(r,JSON.stringify($())),{pruned:0,sessionPruned:0,resetCorrupted:!0};if(s)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let a=c.state,u=0;for(let d of Object.keys(a.items||{}))o.has(d)||(delete a.items[d],u++);let l=!1,p=0;for(let d of Object.values(a.sessions||{}))if(!(!d||typeof d!="object")){for(let m of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(d[m])){let _=d[m].filter(T=>o.has(T));_.length!==d[m].length&&(p+=d[m].length-_.length,d[m]=_,l=!0)}}return(u>0||l)&&(wt(a.sessions,He),H(r,JSON.stringify(a))),{pruned:u,sessionPruned:p,resetCorrupted:!1}},{timeoutMs:t,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var Ke=1,qe=8*1024*1024,Sn=64*1024*1024;var xe=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1,aiCooldownLevel:"balanced"}),vt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Ct=Buffer.from([137,80,78,71,13,10,26,10]);function q(n){return String(n??"").trim().replace(/^:+|:+$/g,"")}function Ve(n){return n.endsWith(".tmp")||n.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(n)}function ke(n){let e=n||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||L.join(Et.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return L.resolve(e)}function Se(n){return!Buffer.isBuffer(n)||n.length<12?null:n.subarray(0,8).equals(Ct)?"png":n[0]===255&&n[1]===216&&n[2]===255?"jpg":n[0]===71&&n[1]===73&&n[2]===70&&n[3]===56&&(n[4]===55||n[4]===57)&&n[5]===97?"gif":n.toString("ascii",0,4)==="RIFF"&&n.toString("ascii",8,12)==="WEBP"?"webp":null}function Tt(n){return vt[n]||"application/octet-stream"}function J(n){let e=q(n).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!e)throw new Error("Sticker name cannot be empty");return e.length>32?e.slice(0,32).trim():e}function we(n){return String(n??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim().slice(0,500)}function Ye(n){return ie.createHash("sha256").update(n).digest("hex")}function Ee(n,e){let t=J(e);if(!n(t.toLowerCase()))return t;for(let r=2;r<1e4;r++){let s=`_${r}`,o=t.slice(0,Math.max(1,32-s.length))+s;if(!n(o.toLowerCase()))return o}return`stk_${ie.randomBytes(4).toString("hex")}`}var ae=class{constructor(e,{createDirs:t=!0}={}){this.dataDir=ke(e),this.indexPath=L.join(this.dataDir,"library.json"),this.fingerprintsPath=L.join(this.dataDir,"fingerprints.json"),this.mediaDir=L.join(this.dataDir,"media"),this.batchesDir=L.join(this.dataDir,"batches"),this.exportsDir=L.join(this.dataDir,"exports"),this.lockPath=L.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,t&&this._ensureDirs()}_ensureDirs(){v.mkdirSync(this.mediaDir,{recursive:!0}),v.mkdirSync(this.batchesDir,{recursive:!0}),v.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:Ke,updatedAt:new Date().toISOString(),prefs:{...xe},stickers:[]}}getPrefs(){return{...xe,...this.readIndex().prefs||{}}}savePrefs(e={}){return B(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r={...xe,...t.prefs||{},...e};return e.lang!==void 0&&(r.lang=se(e.lang)),e.autoTagGuided!==void 0&&(r.autoTagGuided=!!e.autoTagGuided),e.aiCooldownLevel!==void 0&&(r.aiCooldownLevel=Ge(e.aiCooldownLevel)),t.prefs=r,this._writeIndex(t),t.prefs})}_rebuildCache(e,t=-1,r=-1){let s=new Map,o=new Map,i=new Map,c={},a=0,u=0,l=0,p=0;for(let d of e.stickers)s.set(d.id,d),o.set(d.name,d),d.hash&&!i.has(d.hash)&&i.set(d.hash,d),c[d.category]=(c[d.category]||0)+1,d.animated&&a++,d.annotated&&u++,d.pendingTag&&l++,d.pinned&&p++;return this._cache={checkedAt:Date.now(),mtimeMs:t,size:r,doc:e,byId:s,byName:o,byHash:i,stats:{total:e.stickers.length,animated:a,annotated:u,pendingTag:l,pinned:p,categories:c}},this._cache}_loadCache(e=!1){let t=Date.now();if(!e&&this._cache&&t-this._cache.checkedAt<100)return this._cache;let r;try{r=v.statSync(this.indexPath)}catch(o){if(o&&o.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${o?.code||o?.message}); refusing to overwrite existing data`)}if(!e&&this._cache&&this._cache.mtimeMs===r.mtimeMs&&this._cache.size===r.size)return this._cache.checkedAt=t,this._cache;let s;try{s=JSON.parse(v.readFileSync(this.indexPath,"utf8"))}catch(o){throw new Error(`Corrupted or unreadable library.json (${o?.message||o}); refusing to overwrite existing data`)}if(!s||!Array.isArray(s.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(s,r.mtimeMs,r.size)}readIndex({fresh:e=!1}={}){return this._loadCache(e).doc}_writeIndex(e){e.schemaVersion=Ke,e.updatedAt=new Date().toISOString();let t=JSON.stringify(e,null,2);try{H(this.indexPath,t)}catch(o){throw this._cache=null,o}let r=Date.now(),s=Buffer.byteLength(t,"utf8");try{let o=v.statSync(this.indexPath);r=o.mtimeMs,s=o.size}catch{}this._rebuildCache(e,r,s)}readFingerprints(){if(!v.existsSync(this.fingerprintsPath))return{};try{let e=JSON.parse(v.readFileSync(this.fingerprintsPath,"utf8"));return e&&typeof e=="object"?e:{}}catch{return{}}}writeFingerprints(e){let t={};for(let[r,s]of Object.entries(e||{})){if(!s||typeof s!="object")continue;let o={};for(let[i,c]of Object.entries(s))i.startsWith("_")||(o[i]=c);t[r]=o}H(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(e){let t=String(e?.hash||""),r=String(e?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(t)||!["png","jpg","gif","webp"].includes(r))throw new Error(`Invalid sticker media reference: "${e?.id||e?.name||"unknown"}"`);return`${t}.${r}`}mediaPathFor(e){let t=L.resolve(this.mediaDir,this._safeMediaFilename(e)),r=L.relative(this.mediaDir,t);if(!r||r.startsWith("..")||L.isAbsolute(r))throw new Error("Sticker media path escapes media directory");return t}mediaUriFor(e){return kt(this.mediaPathFor(e)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(e){return`![](${this.mediaUriFor(e)})`}listAll(){return this._loadCache().doc.stickers}getById(e){return this._loadCache().byId.get(e)||null}getByName(e){return this._loadCache().byName.get(q(e))||null}getByHash(e){return this._loadCache().byHash.get(e)||null}readMediaBytes(e){let t=this.mediaPathFor(e);if(!v.existsSync(t))throw new Error(`Local media file not found: ${e.name}`);return v.readFileSync(t)}_evictMediaLru(e){let t=this._mediaLru.get(e);t!==void 0&&(this._mediaLru.delete(e),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-t.length))}_cleanupOrphanMedia(e,t,r=null){if(t.length===0)return!1;let s=new Set(e.map(a=>`${a.hash}.${a.ext}`)),o=new Set(e.map(a=>a.hash)),i=r||this.readFingerprints(),c=!1;for(let a of t){let u="";try{u=this._safeMediaFilename(a)}catch{continue}if(!s.has(u)){this._evictMediaLru(u);try{v.unlinkSync(this.mediaPathFor(a))}catch{}}a.hash&&!o.has(a.hash)&&i[a.hash]&&(delete i[a.hash],c=!0)}if(!r&&c)try{this.writeFingerprints(i)}catch{}return c}readMediaDataUrl(e){let t=`${e.hash}.${e.ext}`,r=this._mediaLru.get(t);if(r)return this._mediaLru.delete(t),this._mediaLru.set(t,r),r;let s=this.readMediaBytes(e),o=`data:${Tt(e.ext)};base64,${s.toString("base64")}`,i=o.length,c=32*1024*1024;if(i<4*1024*1024){for(;(this._mediaLruBytes+i>c||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(t,o),this._mediaLruBytes+=i}return o}toPublicDetail(e){let t=this.mediaUriFor(e);return{id:e.id,name:e.name,category:e.category,keywords:e.keywords,ext:e.ext,animated:!!e.animated,width:e.width||0,height:e.height||0,annotated:!!e.annotated,pendingTag:!!e.pendingTag,pinned:!!e.pinned,aiPolicy:ye(e.aiPolicy),useCount:Number(e.useCount||0),token:`:${e.name}:`,original:t,reply:`![](${t})`}}_allocateUniqueName(e,t,r=null){let s=new Set(e.filter(o=>o.id!==r).map(o=>o.name.toLowerCase()));return Ee(o=>s.has(o),t)}addSticker(e){let t=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...e}]);if(t.errors.length>0)throw new Error(t.errors[0]);return t.added.length>0?{added:!0,duplicate:!1,sticker:t.added[0]}:{added:!1,duplicate:!0,sticker:t.duplicates[0]}}addStickersBatch(e){return!Array.isArray(e)||e.length===0?{added:[],duplicates:[],errors:[]}:B(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=new Map,s=new Set,o=new Map;for(let m of t.stickers)r.set(m.name.toLowerCase(),m),s.add(m.id),m.hash&&!o.has(m.hash)&&o.set(m.hash,m);let i=this.readFingerprints(),c=!1,a=[],u=[],l=[],p=new Date().toISOString();for(let m of e)try{let{name:_,category:T="\u65E5\u5E38\u53CD\u5E94",keywords:h="",buffer:g,meta:k={},annotated:S=!1,pendingTag:O=!1,dedupeByHash:y=!0,autoRename:x=!0}=m;if(!Buffer.isBuffer(g)||g.length===0)throw new Error("Image buffer is empty");if(g.length>qe)throw new Error(`Sticker exceeds maximum size of ${Math.round(qe/1024/1024)} MiB`);let C=k.ext||Se(g);if(!C)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let w=m.hash||Ye(g);if(y&&o.has(w)){u.push(o.get(w));continue}let f=J(_||(x?`sticker_${w.slice(0,6)}`:"")),E=r.get(f.toLowerCase());if(E){if(!x){if(E.hash===w){u.push(E);continue}throw new Error(`Sticker name "${f}" already exists`)}f=Ee(N=>r.has(N),f)}let A=L.join(this.mediaDir,`${w}.${C}`);v.existsSync(A)||H(A,g);let I=`stk_${w.slice(0,12)}`;s.has(I)&&(I=`stk_${w.slice(0,8)}_${ie.randomBytes(2).toString("hex")}`);let M={id:I,name:f,category:re(T||"\u65E5\u5E38\u53CD\u5E94"),keywords:we(h),hash:w,dhash:k.dhash||null,ext:C,animated:!!(k.animated??C==="gif"),width:Number(k.width||0),height:Number(k.height||0),bytes:g.length,annotated:!!S,pendingTag:!!O,pinned:!1,useCount:0,createdAt:p,updatedAt:p};t.stickers.push(M),r.set(f.toLowerCase(),M),s.add(I),o.set(w,M),a.push(M),k.fingerprint&&(i[w]=k.fingerprint,c=!0)}catch(_){l.push(_.message)}let d=[];if(a.length>0){let m=new Set(a.map(T=>T.id)),_=[];for(let T of t.stickers)T.isStarter&&!T.pinned&&!T.annotated&&!m.has(T.id)?d.push(T):_.push(T);d.length>0&&(t.stickers=_),this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,d,i)&&(c=!0)}return c&&this.writeFingerprints(i),{added:a,duplicates:u,errors:l,removedStarter:d.length}})}_findByKey(e,t){return e.find(r=>r.id===t)||e.find(r=>r.name===t)||null}updateSticker(e,{newName:t,category:r,keywords:s,annotated:o,pendingTag:i,aiPolicy:c}={}){return B(this.lockPath,()=>{let a=this.readIndex({fresh:!0}),u=q(e),l=this._findByKey(a.stickers,u);if(!l)throw new Error(`Sticker not found: "${u}"`);let p=l.name;if(c!==void 0&&!ze(c))throw new Error(`Invalid aiPolicy: "${c}"`);let d=l.name;if(t!==void 0&&String(t).trim()&&(d=J(t),d.toLowerCase()!==l.name.toLowerCase()&&a.stickers.some(h=>h.id!==l.id&&h.name.toLowerCase()===d.toLowerCase())))throw new Error(`Sticker name "${d}" already exists`);let m=t!==void 0||r!==void 0||s!==void 0,_=s!==void 0?we(s):l.keywords;if(l.name=d,l.category=r!==void 0?re(r):l.category,l.keywords=_,c!==void 0){let h=ye(c);h==="normal"?delete l.aiPolicy:l.aiPolicy=h}let T=o!==void 0?!!o:m?!0:void 0;return T!==void 0&&(l.annotated=T),i!==void 0?l.pendingTag=!!i:m&&(_.length>0||T===!0)&&(l.pendingTag=!1),l.updatedAt=new Date().toISOString(),this._writeIndex(a),{oldName:p,sticker:l}})}applyBatchTags(e,{markAnnotated:t=!1,onlyPending:r=!1,expectedUpdatedAt:s=null}={}){return!Array.isArray(e)||e.length===0?{updated:0,errors:[]}:B(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=0,c=[];for(let a of e){let u=q(a?.id||a?.name),l=this._findByKey(o.stickers,u);if(!l){c.push(`Sticker not found: ${u}`);continue}if(!(r&&(!l.pendingTag||l.annotated||s&&Object.prototype.hasOwnProperty.call(s,l.id)&&(l.updatedAt||"")!==s[l.id])))try{let p=a.name&&String(a.name).trim()?J(a.name):"",d=a.keywords!==void 0?we(a.keywords):void 0;if(r&&(!p||!d)){c.push(`${u}: missing required name or keywords`);continue}p&&(l.name=this._allocateUniqueName(o.stickers,p,l.id)),a.category&&String(a.category).trim()&&(l.category=re(a.category)),d!==void 0&&(l.keywords=d),l.pendingTag=!1,t&&(l.annotated=!0),l.updatedAt=new Date().toISOString(),i++}catch(p){c.push(`${u}: ${p.message}`)}}return i>0&&this._writeIndex(o),{updated:i,errors:c}})}togglePin(e){return B(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=q(e),s=this._findByKey(t.stickers,r);if(!s)throw new Error(`Sticker not found: "${r}"`);return s.pinned=!s.pinned,s.updatedAt=new Date().toISOString(),this._writeIndex(t),s})}recordUsage(e,{defer:t=!1}={}){let r=q(e);if(t){let s=this.getById(r)||this.getByName(r);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(s.id,(this._pendingUsage.get(s.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),s):null}return B(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=this._findByKey(s.stickers,r);return o?(o.useCount=(o.useCount||0)+1,o.lastUsedAt=new Date().toISOString(),this._writeIndex(s),o):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let e=new Map(this._pendingUsage);this._pendingUsage.clear();try{B(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=!1,s=new Date().toISOString();for(let[o,i]of e){let c=t.stickers.find(a=>a.id===o);c&&(c.useCount=(c.useCount||0)+i,c.lastUsedAt=s,r=!0)}r&&this._writeIndex(t)})}catch{}}deleteSticker(e){return B(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=q(e),s=this._findByKey(t.stickers,r),o=s?t.stickers.indexOf(s):-1;if(o===-1)throw new Error(`Sticker not found: "${r}"`);let[i]=t.stickers.splice(o,1);return this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,[i]),oe(this.dataDir,new Set(t.stickers.map(c=>c.id))),i})}deleteStickersBatch({ids:e=[],clearAll:t=!1}={}){let r=t===!0,s=r?null:new Set((Array.isArray(e)?e:[]).map(o=>String(o??"").trim()).filter(Boolean));return!r&&s.size===0?{deletedCount:0,deletedIds:[]}:B(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=[],c=[];for(let a of o.stickers)r||s.has(a.id)?i.push(a):c.push(a);return i.length===0?{deletedCount:0,deletedIds:[]}:(o.stickers=c,this._writeIndex(o),this._cleanupOrphanMedia(c,i),oe(this.dataDir,new Set(c.map(a=>a.id))),{deletedCount:i.length,deletedIds:i.map(a=>a.id)})})}stats(){let e=this._loadCache().stats;return{...e,categories:{...e.categories}}}doctor({repair:e=!1}={}){let t=process.platform==="win32"||process.platform==="darwin",r=i=>t?String(i||"").toLowerCase():String(i||""),s=()=>{let i=v.existsSync(this.indexPath),c=v.existsSync(this.mediaDir),a=v.existsSync(this.fingerprintsPath),u=v.existsSync(this.batchesDir),l=be(this.dataDir),p=l.exists;if(!i&&!c&&!a&&!u&&!p)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let d=[],m=new Map;if(c)for(let b of v.readdirSync(this.mediaDir)){if(Ve(b))continue;let j=L.join(this.mediaDir,b);try{if(v.statSync(j).isFile()){d.push(b);let U=b.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(U){let K=U[1].toLowerCase();m.has(K)||m.set(K,[]),m.get(K).push(b)}}}catch{}}let _=!1,T=null;if(i)try{T=this.readIndex({fresh:!0})}catch{_=!0}let h=!i&&d.length>0,g=T&&Array.isArray(T.stickers)?T.stickers:[],k=[],S=[],O=[],y=[],x=[],C=[],w=new Set,f=new Set;if(!_&&!h)for(let b of g){let j="",U=!1;try{j=this._safeMediaFilename(b),U=v.existsSync(L.join(this.mediaDir,j))}catch{U=!1}let K=null,Oe=null;if(!U&&typeof b?.hash=="string"&&/^[a-f0-9]{64}$/i.test(b.hash)){let te=m.get(b.hash.toLowerCase())||[];for(let ue of te)try{let Ne=Se(v.readFileSync(L.join(this.mediaDir,ue))),fe=L.extname(ue).slice(1).toLowerCase();if(Ne&&Ne===fe){K=fe,Oe=ue,U=!0,S.push({id:b.id||"",name:b.name||"",hash:b.hash,oldExt:b.ext||"",actualExt:fe});break}}catch{}}if(!U){k.push({id:b.id||"",name:b.name||"",hash:b.hash||"",ext:b.ext||""});continue}C.push(K?{...b,hash:b.hash.toLowerCase(),ext:K,_repairedExt:!0,_actualFile:Oe,_origRecord:b}:b);let Y=String(b.id||"").trim();!Y||w.has(Y)?y.push({id:Y,name:b.name||""}):w.add(Y);let Z=String(b.name||""),ee="",de=!1;try{ee=J(Z),de=!!Z&&ee===Z}catch{ee="",de=!1}if(de||x.push({id:Y,name:Z}),ee){let te=ee.toLowerCase();f.has(te)?O.push({id:Y,name:Z}):f.add(te)}}let E=new Set,A=new Set;for(let b of C){try{E.add(r(this._safeMediaFilename(b)))}catch{}b._actualFile&&E.add(r(b._actualFile)),b.hash&&A.add(String(b.hash).toLowerCase())}let I=_||h?[]:d.filter(b=>!E.has(r(b))),M=!1,N={};if(a)try{let b=JSON.parse(v.readFileSync(this.fingerprintsPath,"utf8"));b&&typeof b=="object"&&!Array.isArray(b)?N=b:M=!0}catch{M=!0}let V=_||h||M?[]:Object.keys(N).filter(b=>!A.has(b)),z=_||h||M?[]:Object.entries(N).filter(([b,j])=>A.has(b)&&j&&typeof j=="object"&&Object.keys(j).some(U=>U.startsWith("_"))).map(([b])=>b),Q=[];if(u)for(let b of v.readdirSync(this.batchesDir)){let j=L.join(this.batchesDir,b);try{v.statSync(j).isFile()&&(/^(?:tag_batch_|sheet_).*\.(png|jpg|webp)$/i.test(b)||b.endsWith(".tmp"))&&Q.push(b)}catch{}}let G=p&&l.corrupted,W=new Set(C.map(b=>b.id)),Ie=_||h||!p||G?[]:Object.keys(l.state.items||{}).filter(b=>!W.has(b)),it={corruptedIndex:_,missingIndexWithMedia:h,corruptedFingerprints:M,corruptedUsageState:G,missingMedia:k,extMismatches:S,orphanMedia:I,staleFingerprints:V,bloatedFingerprints:z,staleUsageItems:Ie,duplicateNames:O,duplicateIds:y,invalidNames:x,staleBatches:Q},at=(_?1:0)+(h?1:0)+(M?1:0)+(G?1:0)+k.length+S.length+I.length+V.length+z.length+Ie.length+O.length+y.length+x.length+Q.length;return{empty:!1,doc:T,hasIndex:i,corruptedIndex:_,missingIndexWithMedia:h,corruptedFingerprints:M,corruptedUsageState:G,stickers:g,keptStickers:C,fps:N,issues:it,issueCount:at}},o=()=>{let i=s(),c={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(i.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:i.issues,repairedCounts:c,backupPath:null};let a=null,u=null,l=!1;if(e&&i.issueCount>0){let{doc:d,hasIndex:m,corruptedIndex:_,missingIndexWithMedia:T,corruptedFingerprints:h,keptStickers:g,fps:k,issues:S}=i;if(!_&&!T){if((S.missingMedia.length>0||S.extMismatches.length>0||S.duplicateIds.length>0||S.invalidNames.length>0||S.duplicateNames.length>0)&&d){if(m){let w=new Date().toISOString().replace(/[:.]/g,"-");a=L.join(this.dataDir,`library.json.bak.${w}`),H(a,v.readFileSync(this.indexPath))}let y=new Set,x=new Set,C=[];for(let w of g){let f={...w},E=f._actualFile||null,A=f._origRecord||null,I=!!f._repairedExt;if(delete f._repairedExt,delete f._actualFile,delete f._origRecord,E){let z=`${f.hash}.${f.ext}`;if(E!==z){let Q=L.join(this.mediaDir,E),G=L.join(this.mediaDir,z);if(!v.existsSync(G))try{v.renameSync(Q,G),this._evictMediaLru(E)}catch{let W=A?{...A}:{...f};W.id&&y.add(String(W.id).trim()),W.name&&x.add(String(W.name).toLowerCase()),C.push(W);continue}}}let M=String(f.id||"").trim();(!M||y.has(M))&&(f.id=`stk_${ie.randomBytes(6).toString("hex")}`,I=!0),y.add(f.id);let N="";try{N=J(f.name||"")}catch{N=`sticker_${f.id.slice(-6)}`}let V=Ee(z=>x.has(z),N);x.add(V.toLowerCase()),V!==f.name&&(f.name=V,I=!0),I&&(f.updatedAt=new Date().toISOString(),c.fixedMetadata++),C.push(f)}c.removedBrokenEntries=S.missingMedia.length,d.stickers=C,this._writeIndex(d),l=!0}if(S.orphanMedia.length>0){let y=new Date().toISOString().replace(/[:.]/g,"-");u=L.join(this.dataDir,`orphan_media.bak.${y}`),v.mkdirSync(u,{recursive:!0});for(let x of S.orphanMedia){let C=L.join(this.mediaDir,x),w=L.join(u,x);try{try{v.renameSync(C,w)}catch{v.copyFileSync(C,w),v.unlinkSync(C)}this._evictMediaLru(x),c.removedOrphanMedia++,l=!0}catch{}}}if(h){let y=new Date().toISOString().replace(/[:.]/g,"-");try{H(L.join(this.dataDir,`fingerprints.json.bak.${y}`),v.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),c.resetCorruptedFingerprints=1,l=!0}else if(S.staleFingerprints.length>0||S.bloatedFingerprints.length>0){for(let y of S.staleFingerprints)delete k[y];this.writeFingerprints(k),c.prunedFingerprints=S.staleFingerprints.length,c.compactedFingerprints=S.bloatedFingerprints.length,l=!0}}if(S.corruptedUsageState||!_&&!T&&S.staleUsageItems.length>0){let O=_||T?null:new Set((d?d.stickers:g).map(x=>x.id)),y=oe(this.dataDir,O);y.resetCorrupted&&(c.resetCorruptedUsageState=1,l=!0),y.pruned>0&&(c.prunedUsageItems=y.pruned,l=!0)}for(let O of S.staleBatches)try{v.unlinkSync(L.join(this.batchesDir,O)),c.cleanedBatches++,l=!0}catch{}}let p=e&&l?s():i;return{healthy:p.issueCount===0,hadIssues:i.issueCount>0,repaired:l,dataDir:this.dataDir,totalStickers:p.stickers.length,issueCount:p.issueCount,issues:p.issues,repairedCounts:c,backupPath:a,orphanBackupDir:u}};return e?(this._ensureDirs(),B(this.lockPath,o)):o()}_hasExistingMediaFiles(){if(!v.existsSync(this.mediaDir))return!1;try{for(let e of v.readdirSync(this.mediaDir))if(!Ve(e))try{if(v.statSync(L.join(this.mediaDir,e)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(e,{lang:t}={}){if(!e||v.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let r=Fe(t),s=L.join(e,"assets","starter",r==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),o=L.join(e,"assets","starter","welcome_sticker.png"),i=v.existsSync(s)?s:o;return v.existsSync(i)?B(this.lockPath,()=>{if(v.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let c=v.readFileSync(i),a=Se(c);if(!a)return!1;let u=Ye(c),l=L.join(this.mediaDir,`${u}.${a}`);v.existsSync(l)||H(l,c);let p=new Date().toISOString(),d=this._emptyIndex();return d.seededStarter=!0,d.stickers.push({id:`stk_${u.slice(0,12)}`,name:r==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:r==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:u,dhash:null,ext:a,animated:!1,width:256,height:256,bytes:c.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:p,updatedAt:p}),this._writeIndex(d),!0}):!1}};var Je=[{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|confused|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|\bsus\b|doubt|really\?|sure\?)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|破防|好笑|xswl|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|hilarious|funny)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|可以|收到|行吧|妥了|安排|赞成|\bok\b|\bokay\b|\bnice\b|\bgood\b|\blgtm\b|ship it|approved|fixed|works)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\bgoat\b|awesome|amazing|based|fire|cracked)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|\bbruh\b|speechless|shocked|\bomg\b|no way|insane)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic"]},{match:/(谢谢|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthx\b|\bty\b|appreciate)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(拜拜|再见|溜了|走了|晚安|下班|\bbye\b|\bcya\b|goodnight|\bgn\b|see ya)/i,expand:["\u6325\u624B","\u518D\u89C1","\u62DC\u62DC","bye","wave","goodbye"]},{match:/(委屈|难受|崩溃|累了|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|panic|cooked|tired|help me|pls)/i,expand:["\u59D4\u5C48","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","sad","cry","panic","cooked","help","sweat"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|hype|let'?s go|cheers|congrats|party|celebrate)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|smirk|troll|cheeky|evil|he+he+)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","smirk","teasing","troll","cheeky"]},{match:/(学习|看书|写作业|复习|记笔记|认真|study|focus|coding|working|grind)/i,expand:["\u770B\u4E66","\u5B66\u4E60","\u8BA4\u771F","\u52AA\u529B","study","work","focus","coding"]}];function Xe(n,e,t,r=5){if(!Array.isArray(e)||e.length===0)return null;let s=String(n||"").replace(/\u200B/g,""),o=s.trim();if(!o)return null;if(s.includes("`")){let h=s.length,g=0,k=0,S=0;for(;g<h;){let O=g===0||s.charCodeAt(g-1)===10;if(!S&&O){let y=g;for(;y<h&&y-g<3&&s.charCodeAt(y)===32;)y++;if(y<h&&s.charCodeAt(y)===96){let x=0;for(;y+x<h&&s.charCodeAt(y+x)===96;)x++;if(x>=3){let C=s.indexOf(`
`,y+x),w=C===-1?h:C;if(!k){k=x,g=C===-1?h:C+1;continue}let f=y+x;for(;f<w&&(s.charCodeAt(f)===32||s.charCodeAt(f)===9||s.charCodeAt(f)===13);)f++;if(x>=k&&f===w){k=0,g=C===-1?h:C+1;continue}}}}if(k){let y=s.indexOf(`
`,g);g=y===-1?h:y+1;continue}if(s.charCodeAt(g)===96){let y=0;for(;g+y<h&&s.charCodeAt(g+y)===96;)y++;S?y===S&&(S=0):S=y,g+=y;continue}g++}if(k||S)return null}let i=s.match(/:([^:\s\r\n`]{1,18})$/);if(i){let h=s.length-i[0].length,g=h>0?s[h-1]:"",k=s.lastIndexOf(`
`,h-1)+1,S=s.slice(k,h),O=h===0||/\s/.test(g)||g.charCodeAt(0)>127,y=/^[A-Za-z0-9_\u0080-\uFFFF]/.test(i[1]),x=h>0&&!/\s/.test(g)&&/:[^:\s\r\n][^:\r\n]{0,31}$/.test(S.replace(/:[^:\r\n]{1,32}:/g,""));if(O&&y&&!x){let C=i[1].toLowerCase(),w=[];for(let f=0;f<e.length;f++){let E=e[f],A=E._nameL??(E.name||"").toLowerCase(),I=E._kwL??(E.keywords||"").toLowerCase(),M=E._catL??(E.category||"").toLowerCase(),N=0;A===C?N+=160:A.startsWith(C)?N+=95:A.includes(C)&&(N+=65),I.includes(C)&&(N+=32),M.includes(C)&&(N+=20),N>0&&(N+=E._boost??(E.annotated?16:0)+(E.pinned?14:0)+Math.min(8,E.useCount||0),w.push({score:N,sticker:E}))}return w.sort((f,E)=>E.score-f.score),w.length===0?null:{mode:"colon",trigger:i[0],replaceLen:i[0].length,items:w.slice(0,r).map(f=>f.sticker)}}}if(o.length<2||o.length>48||/[\r\n]/.test(o)||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|import\s+|function\s+|SELECT\s+/i.test(o)||/:[^:\r\n]{1,32}:\s*$/.test(o))return null;let c=o.split(/[\r\n，,。.!！;；\s]+/).filter(Boolean),a=(c[c.length-1]||o).slice(-10),u=a.toLowerCase(),l=new Set;u.length>=2&&l.add(u);let p=u.replace(/[?!？！]+/g,"");p.length>=2&&p.length<=6&&l.add(p);for(let h=0;h<=p.length-2;h++){let g=p.slice(h,h+2);/[\u4e00-\u9fa5]{2}/.test(g)&&l.add(g)}let d=!1;for(let h=0;h<t.length;h++){let g=t[h];if(g.match.test(a)||g.match.test(o.slice(-14))){d=!0;for(let k=0;k<g.expand.length;k++)l.add(g.expand[k].toLowerCase())}}let m=[],_=d?28:40,T=Array.from(l);for(let h=0;h<e.length;h++){let g=e[h],k=g._nameL??(g.name||"").toLowerCase(),S=g._kwL??(g.keywords||"").toLowerCase(),O=g._catL??(g.category||"").toLowerCase(),y=0;p.length>=2&&k.includes(p)&&(y+=65),p.length>=2&&S.includes(p)&&(y+=45);for(let x=0;x<T.length;x++){let C=T[x];C.length<2||(k.includes(C)&&(y+=26),S.includes(C)&&(y+=18),O.includes(C)&&(y+=10))}y>=_&&(y+=g._boost??(g.annotated?18:0)+(g.pinned?14:0)+Math.min(8,g.useCount||0),m.push({score:y,sticker:g}))}return m.sort((h,g)=>g.score-h.score),m.length===0?null:{mode:"phrase",trigger:a,replaceLen:o.length<=8?o.length:0,items:m.slice(0,r).map(h=>h.sticker)}}function _t({mode:n="ipc",baseUrl:e="",token:t="",instanceId:r=""}={}){let s=Je.map(u=>`{ match: ${u.match.toString()}, expand: ${JSON.stringify(u.expand)} }`).join(`,
      `),o=JSON.stringify(Object.fromEntries(he.map(u=>[u.key,u.en]))),i=n==="http",c=String(r||(i?"sidecar":"ipc"));return`;(() => {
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
      ${s}
    ];
    const CAT_EN = Object.assign(Object.create(null), ${o});
    const matchInlineSuggestionsCore = ${Xe.toString()};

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
})();`}function Qe({baseUrl:n,token:e,instanceId:t}={}){return _t({mode:"http",baseUrl:n,token:e,instanceId:t})}import Ce from"node:crypto";import Ze from"node:fs";import At from"node:http";import Lt from"node:net";import It from"node:os";import X from"node:path";var Ot=/^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i,Nt=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i,Mt=/^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i,Te=8*1024*1024,Pt=4*1024*1024;function Bt(n){return Ot.test(String(n||"").trim())}function _e(n=process.platform,e=process.env,t=It.homedir()){if(e?.AGY_DEVTOOLS_PORT_FILE)return X.resolve(e.AGY_DEVTOOLS_PORT_FILE);if(n==="win32"){let s=e?.APPDATA||X.join(t,"AppData","Roaming");return X.join(s,"Antigravity","DevToolsActivePort")}if(n==="darwin")return X.join(t,"Library","Application Support","Antigravity","DevToolsActivePort");let r=e?.XDG_CONFIG_HOME||X.join(t,".config");return X.join(r,"Antigravity","DevToolsActivePort")}function et({portFile:n=_e(),env:e=process.env}={}){let t=Number.parseInt(String(e?.AGY_CDP_PORT||""),10);if(Number.isInteger(t)&&t>0&&t<=65535)return{port:t,source:"env:AGY_CDP_PORT",portFile:n};try{if(!Ze.existsSync(n))return{port:null,source:"missing",portFile:n};let r=Ze.readFileSync(n,"utf8").split(/\r?\n/,1)[0].trim(),s=Number.parseInt(r,10);if(Number.isInteger(s)&&s>0&&s<=65535)return{port:s,source:"DevToolsActivePort",portFile:n}}catch{}return{port:null,source:"invalid",portFile:n}}function tt(n,{timeoutMs:e=2e3}={}){return new Promise((t,r)=>{let s=!1,o=null,i=(a,u)=>{if(!s)if(s=!0,clearTimeout(c),a){try{o?.destroy()}catch{}r(a)}else t(u)},c=setTimeout(()=>i(new Error("CDP /json/list timed out")),e);o=At.get({host:"127.0.0.1",port:n,path:"/json/list"},a=>{if(a.statusCode!==200)return a.resume(),i(new Error(`CDP /json/list returned HTTP ${a.statusCode}`));let u=[],l=0,p=!1;a.on("data",d=>{if(l+=d.length,l>Pt)return a.destroy(),i(new Error("CDP /json/list exceeded 4 MiB limit"));u.push(d)}),a.on("aborted",()=>i(new Error("CDP /json/list response aborted"))),a.on("error",d=>i(d)),a.on("end",()=>{p=!0;try{let d=JSON.parse(Buffer.concat(u).toString("utf8"));i(null,Array.isArray(d)?d:[])}catch(d){i(d)}}),a.on("close",()=>{p||i(new Error("CDP /json/list connection closed prematurely"))})}),o.on("error",a=>i(a))})}function nt(n){return Array.isArray(n)?n.filter(e=>{if(!e||e.type!=="page")return!1;let t=String(e.webSocketDebuggerUrl||""),r=String(e.url||""),s=String(e.title||"");return!(!Mt.test(t)||!Nt.test(r)||/devtools|chrome-extension|about:blank/i.test(r)||/agy stickers studio|mcp-app/i.test(s)||/\/studio\.html/i.test(r))}):[]}function ve(n,e=1){let t=n.length,r=Ce.randomBytes(4),s;t<126?(s=Buffer.alloc(6),s[0]=128|e,s[1]=128|t,r.copy(s,2)):t<65536?(s=Buffer.alloc(8),s[0]=128|e,s[1]=254,s.writeUInt16BE(t,2),r.copy(s,4)):(s=Buffer.alloc(14),s[0]=128|e,s[1]=255,s.writeBigUInt64BE(BigInt(t),2),r.copy(s,10));let o=Buffer.allocUnsafe(t);for(let i=0;i<t;i++)o[i]=n[i]^r[i&3];return Buffer.concat([s,o])}function Dt(n){if(n.length<2)return null;let e=!!(n[0]&128),t=n[0]&15,r=!!(n[1]&128),s=n[1]&127,o=2;if(s===126){if(n.length<4)return null;s=n.readUInt16BE(2),o=4}else if(s===127){if(n.length<10)return null;s=Number(n.readBigUInt64BE(2)),o=10}if(!Number.isSafeInteger(s)||s>Te)throw new Error("CDP WebSocket frame exceeded 8 MiB limit");let i=r?4:0;if(n.length<o+i+s)return null;let c=Buffer.from(n.subarray(o+i,o+i+s));if(r){let a=n.subarray(o,o+4);for(let u=0;u<c.length;u++)c[u]^=a[u&3]}return{fin:e,opcode:t,payload:c,remaining:n.subarray(o+i+s)}}function st(n,e,{timeoutMs:t=4e3}={}){return new Promise((r,s)=>{let o;try{o=new URL(String(n||""))}catch{return s(new Error("Invalid CDP WebSocket URL"))}if(o.protocol!=="ws:"||!Bt(o.hostname))return s(new Error("Refusing non-loopback CDP WebSocket endpoint"));let i=Number(o.port||80),c=o.hostname==="::1"||o.hostname==="[::1]"?"::1":o.hostname,a=(o.pathname||"/")+(o.search||""),u=Ce.randomBytes(16).toString("base64"),l=Ce.createHash("sha1").update(u+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64"),p=!1,d=!1,m=Buffer.alloc(0),_=[],T=0,h=!1,g=1,k=new Map,S=Lt.connect({host:c,port:i}),O=setTimeout(()=>x(new Error("CDP session timed out")),t),y=w=>{for(let{reject:f}of k.values())f(w);k.clear()},x=(w,f)=>{if(!p){p=!0,clearTimeout(O),w&&y(w);try{d&&!S.destroyed&&S.write(ve(Buffer.alloc(0),8))}catch{}try{S.destroy()}catch{}w?s(w):r(f)}},C=(w,f={})=>new Promise((E,A)=>{if(p||!d)return A(new Error("CDP session is not open"));let I=g++;k.set(I,{resolve:E,reject:A});let M=JSON.stringify({id:I,method:w,params:f});try{S.write(ve(Buffer.from(M,"utf8"),1))}catch(N){k.delete(I),A(N)}});S.on("error",w=>x(w)),S.on("close",()=>{p||x(new Error("CDP WebSocket closed before completion"))}),S.on("connect",()=>{let w=[`GET ${a} HTTP/1.1`,`Host: ${o.host}`,"Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Key: ${u}`,"Sec-WebSocket-Version: 13","",""].join(`\r
`);S.write(w)}),S.on("data",w=>{if(m=Buffer.concat([m,w]),m.length>Te)return x(new Error("CDP WebSocket receive buffer exceeded 8 MiB limit"));if(!d){let f=m.indexOf(`\r
\r
`);if(f<0)return;let E=m.subarray(0,f).toString("utf8");if(m=m.subarray(f+4),!/^HTTP\/1\.1 101\b/i.test(E))return x(new Error(`CDP WebSocket upgrade failed: ${E.split(`\r
`,1)[0]}`));let A=E.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);if(!A||A[1].trim()!==l)return x(new Error("CDP WebSocket Sec-WebSocket-Accept mismatch"));d=!0,Promise.resolve().then(()=>e(C)).then(I=>x(null,I)).catch(I=>x(I))}for(;!p;){let f;try{f=Dt(m)}catch(A){return x(A)}if(!f)break;if(m=f.remaining,f.opcode===9){S.write(ve(f.payload,10));continue}if(f.opcode===10)continue;if(f.opcode===8)return x(new Error("CDP WebSocket closed by target"));if(f.opcode===0){if(!h)return x(new Error("Unexpected WebSocket continuation frame"))}else if(f.opcode===1||f.opcode===2){if(h)return x(new Error("Interleaved WebSocket data frame inside fragmented message"));h=!f.fin}else return x(new Error(`Unsupported WebSocket opcode: ${f.opcode}`));if(T+=f.payload.length,T>Te)return x(new Error("CDP WebSocket message exceeded 8 MiB cumulative limit"));if(_.push(f.payload),!f.fin)continue;let E=Buffer.concat(_).toString("utf8");_=[],T=0,h=!1;try{let A=JSON.parse(E);if(A&&typeof A.id=="number"&&k.has(A.id)){let I=k.get(A.id);k.delete(A.id),A.error?I.reject(new Error(A.error.message||"CDP error")):I.resolve(A.result)}}catch{}}})})}var rt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Ft=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i,jt=48*1024*1024,Ut=512,Ht=64*1024,$t=15e3;function zt(n){if(!Number.isInteger(n)||n<=0)return!1;try{return process.kill(n,0),!0}catch(e){return e?.code==="EPERM"}}function Gt(n,e){let t=Buffer.from(String(n||""),"utf8"),r=Buffer.from(String(e||""),"utf8");return t.length===0||t.length!==r.length?!1:Ae.timingSafeEqual(t,r)}function ot(n,e=Ht){return new Promise((t,r)=>{let s=[],o=0;n.on("data",i=>{if(o+=i.length,o>e){n.destroy(),r(new Error("Payload too large"));return}s.push(i)}),n.on("end",()=>{try{let i=Buffer.concat(s).toString("utf8").trim();t(i?JSON.parse(i):{})}catch{r(new Error("Invalid JSON body"))}}),n.on("error",r)})}function le(n){try{let e=new URL(String(n||""));return Ft.test(e.origin)?e.origin:""}catch{return""}}function P(n,e,t,r=""){let s={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",Vary:"Origin"};if(r&&(s["Access-Control-Allow-Origin"]=r,s["Access-Control-Allow-Headers"]="Content-Type, X-Agy-Stickers-Token",s["Access-Control-Allow-Methods"]="GET, POST, OPTIONS"),n.writeHead(e,s),e===204)return n.end();n.end(JSON.stringify(t))}var Le=class{constructor({dataDir:e,portFile:t=_e(),env:r=process.env,cdpSession:s=st,listTargets:o=tt,allowedOrigins:i=[]}={}){this.dataDir=ke(e),this.indexPath=ce.join(this.dataDir,"library.json"),this.mediaDir=ce.join(this.dataDir,"media"),this.leasePath=ce.join(this.dataDir,".sidecar-lease.json"),this.portFile=t,this.env=r,this.cdpSession=s,this.listTargets=o,this.instanceId=Ae.randomBytes(12).toString("hex"),this.token=Ae.randomBytes(24).toString("hex"),this.allowedOrigins=new Set;for(let c of i||[]){let a=le(c);a&&this.allowedOrigins.add(a)}this.server=null,this.port=0,this.baseUrl="",this.pollTimer=null,this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"},this._mediaLru=new Map,this._mediaLruBytes=0}_ensureLibraryCache(){try{let e=R.statSync(this.indexPath);if(this._libCache.mtimeMs===e.mtimeMs&&this._libCache.size===e.size)return this._libCache;let t=JSON.parse(R.readFileSync(this.indexPath,"utf8")),r=(Array.isArray(t.stickers)?t.stickers:[]).map(o=>({id:o.id,name:o.name,category:o.category||"\u65E5\u5E38\u53CD\u5E94",keywords:o.keywords||"",ext:o.ext,hash:o.hash,animated:!!o.animated,annotated:!!o.annotated,pinned:!!o.pinned,useCount:Number(o.useCount||0)})),s=t&&typeof t.prefs=="object"&&t.prefs?t.prefs:{};return this._libCache={mtimeMs:e.mtimeMs,size:e.size,list:r,prefs:s,sig:`${e.mtimeMs}:${e.size}`},this._libCache}catch{return{mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"}}}_readMediaUrl(e,t){if(!/^[a-f0-9]{64}$/.test(e)||!rt[t])return null;let r=`${e}.${t}`,s=this._mediaLru.get(r);if(s)return this._mediaLru.delete(r),this._mediaLru.set(r,s),s;let o=ce.join(this.mediaDir,r);if(!R.existsSync(o))return null;let i=`data:${rt[t]};base64,${R.readFileSync(o).toString("base64")}`;if(i.length<4*1024*1024){for(;(this._mediaLruBytes+i.length>jt||this._mediaLru.size>=Ut)&&this._mediaLru.size>0;){let c=this._mediaLru.keys().next().value,a=this._mediaLru.get(c);this._mediaLru.delete(c),this._mediaLruBytes-=a?a.length:0}this._mediaLru.set(r,i),this._mediaLruBytes+=i.length}return i}async _handleRequest(e,t){let r=String(e.headers.origin||""),s="";if(r){let a=le(r);if(!a||!this.allowedOrigins.has(a))return P(t,403,{error:"Forbidden origin"});s=a}if(e.method==="OPTIONS")return P(t,204,{},s);let o=e.headers["x-agy-stickers-token"];if(!Gt(o,this.token))return P(t,401,{error:"Unauthorized"},s);let i;try{i=new URL(e.url||"/",`http://127.0.0.1:${this.port||1}`)}catch{return P(t,400,{error:"Bad request URL"},s)}let c=i.pathname;if(e.method==="GET"&&c==="/api/health")return P(t,200,{ok:!0,mode:"sidecar",version:Me,instanceId:this.instanceId},s);if(e.method==="GET"&&c==="/api/version")return P(t,200,{sig:this._ensureLibraryCache().sig},s);if(e.method==="GET"&&c==="/api/list")return P(t,200,this._ensureLibraryCache().list,s);if(e.method==="GET"&&c==="/api/prefs")return P(t,200,this._ensureLibraryCache().prefs,s);if(e.method==="GET"&&c==="/api/media"){let a=String(i.searchParams.get("hash")||""),u=String(i.searchParams.get("ext")||""),l=this._readMediaUrl(a,u);return l?P(t,200,{url:l},s):P(t,404,{error:"Not found"},s)}if(e.method==="POST"&&c==="/api/media-batch")try{let a=await ot(e),u={};for(let l of Array.isArray(a?.items)?a.items.slice(0,32):[]){let p=String(l?.hash||""),d=String(l?.ext||""),m=this._readMediaUrl(p,d);m&&(u[`${p}.${d}`]=m)}return P(t,200,u,s)}catch(a){return P(t,400,{error:a.message},s)}if(e.method==="POST"&&c==="/api/pin")try{let a=await ot(e),u=new ae(this.dataDir,{createDirs:!1}),l=a?.id||a?.name;if(!l)return P(t,400,{error:"Missing id or name"},s);let p=u.togglePin(String(l));return this._libCache.mtimeMs=-1,P(t,200,{pinned:!!p?.pinned},s)}catch(a){return P(t,400,{error:a.message},s)}return P(t,404,{error:"Not found"},s)}start(){return this.server?Promise.resolve({port:this.port,baseUrl:this.baseUrl}):new Promise((e,t)=>{let r=Rt.createServer((s,o)=>{this._handleRequest(s,o).catch(()=>{o.headersSent||P(o,500,{error:"Internal server error"})})});r.once("error",t),r.listen(0,"127.0.0.1",()=>{let s=r.address();this.server=r,this.port=typeof s=="object"&&s?s.port:0,this.baseUrl=`http://127.0.0.1:${this.port}`,e({port:this.port,baseUrl:this.baseUrl})})})}_claimOrRenewLease(){let e=Date.now();try{if(R.existsSync(this.leasePath)){let r=JSON.parse(R.readFileSync(this.leasePath,"utf8"));if(r&&r.instanceId&&r.instanceId!==this.instanceId&&e-Number(r.ts||0)<$t&&zt(Number(r.pid)))return!1}}catch{}let t=`${this.leasePath}.${process.pid}.${e}.tmp`;try{R.mkdirSync(this.dataDir,{recursive:!0}),R.writeFileSync(t,JSON.stringify({instanceId:this.instanceId,pid:process.pid,ts:e})),R.renameSync(t,this.leasePath)}catch{try{R.unlinkSync(t)}catch{}return!1}return!0}_releaseLease(){try{if(!R.existsSync(this.leasePath))return;let e=JSON.parse(R.readFileSync(this.leasePath,"utf8"));e&&e.instanceId===this.instanceId&&R.unlinkSync(this.leasePath)}catch{}}async syncOnce(){if(this.server||await this.start(),!this._claimOrRenewLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let{port:e,source:t}=et({portFile:this.portFile,env:this.env});if(!e)return{connected:!1,port:null,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let r;try{r=await this.listTargets(e)}catch{return{connected:!1,port:e,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0}}let s=nt(r),o=0,i=0,c=0,a=`(() => ({
      domTag: document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '',
      domReady: document.readyState !== 'loading',
      origin: location.origin,
      isAntigravity: Boolean(
        document.querySelector('.agy-composer-footer, .agy-sheet')
      )
    }))()`,u=Qe({baseUrl:this.baseUrl,token:this.token,instanceId:this.instanceId});for(let l of s){let p=le(l.url);if(!p){c++;continue}try{let d=await this.cdpSession(l.webSocketDebuggerUrl,async m=>{let T=(await m("Page.getFrameTree",{}))?.frameTree?.frame,h=T?.id,g=le(T?.url||l.url);if(!h||g!==p)return"skipped";let k=E=>!E||!E.domReady||!E.isAntigravity||E.origin!==p?"skipped":E.domTag==="ipc"||E.domTag.startsWith("ipc:")||E.domTag===`sidecar:${this.instanceId}`?"already":"mount",S=await m("Runtime.evaluate",{expression:a,returnByValue:!0,awaitPromise:!1}),O=k(S?.result?.value);if(O!=="mount")return O;let x=(await m("Page.createIsolatedWorld",{frameId:h,worldName:"agy-stickers-isolated",grantUniveralAccess:!1}))?.executionContextId;if(typeof x!="number")return"skipped";let C=await m("Runtime.evaluate",{contextId:x,expression:a,returnByValue:!0,awaitPromise:!1}),w=k(C?.result?.value);return w!=="mount"?w:(this.allowedOrigins.add(p),(await m("Runtime.evaluate",{contextId:x,expression:u,returnByValue:!0,awaitPromise:!1}))?.exceptionDetails?"skipped":"mounted")});d==="mounted"?o++:d==="already"?i++:c++}catch{c++}}return{connected:!0,port:e,source:t,totalPages:s.length,mountedNow:o,alreadyMounted:i,skipped:c}}startPolling(e=3e3){if(this.pollTimer)return;let t=!1,r=async()=>{if(!t){t=!0;try{await this.syncOnce()}catch{}finally{t=!1}}};r(),this.pollTimer=setInterval(r,Math.max(1e3,Number(e)||3e3)),typeof this.pollTimer.unref=="function"&&this.pollTimer.unref()}async stop(){if(this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this._releaseLease(),this.server){let e=this.server;this.server=null,await new Promise(t=>e.close(()=>t()))}}};if(Be(import.meta.url)){let n=process.argv.includes("--once"),e=new Le;e.start().then(async()=>{if(n){let r=await e.syncOnce();console.log(JSON.stringify(r,null,2)),await e.stop();return}e.startPolling(3e3);let t=async()=>{await e.stop(),process.exit(0)};process.on("SIGINT",t),process.on("SIGTERM",t)}).catch(t=>{console.error(`[AGY Stickers Sidecar Error] ${t.message}`),process.exit(1)})}export{Le as SidecarController};
