import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
import ke from"node:crypto";import B from"node:fs";import mn from"node:http";import Be from"node:path";var nt="1.2.1";import Ue from"node:fs";import Mt from"node:path";import{fileURLToPath as Pt}from"node:url";function st(n){let e=Mt.resolve(String(n||""));try{return typeof Ue.realpathSync.native=="function"?Ue.realpathSync.native(e):Ue.realpathSync(e)}catch{return e}}function Bt(n,e){let t=st(n),r=st(e);return process.platform==="win32"?t.toLowerCase()===r.toLowerCase():t===r}function rt(n,e=process.argv[1]){return e?Bt(e,Pt(n)):!1}import Me from"node:crypto";import O from"node:fs";import Yt from"node:os";import z from"node:path";import{pathToFileURL as Jt}from"node:url";import ot from"node:crypto";import W from"node:fs";import it from"node:path";function at(n){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,n)}function Dt(n){if(!Number.isInteger(n)||n<=0)return!1;try{return process.kill(n,0),!0}catch(e){return e?.code==="EPERM"}}function he(n,e,{maxRetries:t=10,retryBaseMs:r=35}={}){W.mkdirSync(it.dirname(n),{recursive:!0});let s=`${n}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;W.writeFileSync(s,e);let o=Math.max(1,Number(t)||1),i=Math.max(5,Number(r)||35),l=null;for(let c=0;c<o;c++)try{W.renameSync(s,n),l=null;break}catch(u){if(l=u,u&&(u.code==="EPERM"||u.code==="EBUSY"||u.code==="EACCES")){at(i*(c+1));continue}break}if(l){try{W.unlinkSync(s)}catch{}throw l}}function Rt(n){let e=String(n||""),t=e.indexOf(`
`);if(t<0)return{complete:!1,ownerPid:0};let r=e.slice(0,t).replace(/\r$/,""),s=Number.parseInt(r,10),o=/^\d+$/.test(r)&&Number.isInteger(s)&&s>0;return{complete:o&&e.split(`
`).length>=3,ownerPid:o?s:0}}function ct(n){let e=W.statSync(n),t=Date.now()-e.mtimeMs,r={complete:!1,ownerPid:0};try{r=Rt(W.readFileSync(n,"utf8"))}catch{}let s=r.ownerPid>0,o=s&&Dt(r.ownerPid),i=t>250||r.complete&&t<-1e3,l=s&&!o&&i,c=!s&&(t>15e3||t<-15e3);return l||c||!o&&t>12e4}function Ft(n){let e=`${n}.gc`,t=null,r=`${process.pid}-${Date.now()}-${ot.randomBytes(3).toString("hex")}`;try{t=W.openSync(e,"wx");try{W.writeSync(t,`${r}
`)}catch{try{W.closeSync(t)}catch{}try{W.unlinkSync(e)}catch{}return!1}try{if(ct(n))return W.unlinkSync(n),!0}catch{}return!1}catch(s){if(s?.code==="EEXIST")try{let o=Date.now()-W.statSync(e).mtimeMs;(o>5e3||o<-5e3)&&W.unlinkSync(e)}catch{}return!1}finally{if(t!==null){try{W.closeSync(t)}catch{}try{W.readFileSync(e,"utf8").includes(r)&&W.unlinkSync(e)}catch{}}}}function re(n,e,{timeoutMs:t=8e3,retryMs:r=25}={}){W.mkdirSync(it.dirname(n),{recursive:!0});let s=`${process.pid}-${Date.now()}-${ot.randomBytes(4).toString("hex")}`,o=Math.max(5,Number(r)||25),i=null,l=Date.now()+t;for(;i===null;){let c=null;try{c=W.openSync(n,"wx");try{W.writeSync(c,`${process.pid}
${Date.now()}
${s}
`)}catch(u){try{W.closeSync(c)}catch{}try{W.unlinkSync(n)}catch{}throw u}i=c}catch(u){if(u?.code!=="EEXIST")throw u;try{if(ct(n)&&Ft(n))continue}catch{}if(Date.now()>l){let p=new Error("Library lock timed out; please retry");throw p.code="ELOCKTIMEOUT",p}at(o)}}try{return e()}finally{try{W.closeSync(i)}catch{}try{W.readFileSync(n,"utf8").includes(s)&&W.unlinkSync(n)}catch{}}}var $e=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],Ae=new Map;for(let n of $e){Ae.set(n.key.toLowerCase(),n.key),Ae.set(n.en.toLowerCase(),n.key);for(let e of n.aliases)Ae.set(e.toLowerCase(),n.key)}function _e(n){let e=String(n||"").trim().toLowerCase();return!e||e==="auto"?"auto":e.startsWith("zh")?"zh":"en"}function lt(n){let e=_e(n);if(e!=="auto")return e;let t=_e(process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let r=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(r){let s=r.toLowerCase();if(s.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(s)&&!s.startsWith("c.")&&s!=="c"&&s!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function Ce(n){let e=String(n||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return e?Ae.get(e.toLowerCase())||e.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}var In=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([n,e,t])=>({envName:`${n}_API_KEY`,provider:e,defaultBaseUrl:t,baseUrlEnv:`${n}_BASE_URL`,modelEnv:`${n}_MODEL`}));import ze from"node:fs";import ut from"node:path";var ft=1,jt="usage-state.json",Ut=".usage.lock";var ht=24;var Dn=7200*1e3,Rn=10080*60*1e3,pt=Object.freeze(["boost","normal","dampen","manual_only"]),$t=Object.freeze(["relaxed","balanced","strict"]),Fn=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),jn=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),Un=Object.freeze({relaxed:10,balanced:8,strict:4});function ye(n){let e=String(n||"").trim().toLowerCase();return pt.includes(e)?e:"normal"}function Le(n){return pt.includes(String(n||"").trim().toLowerCase())}function gt(n){let e=String(n||"").trim().toLowerCase();return $t.includes(e)?e:"balanced"}function pe(){return{schemaVersion:ft,globalTau:0,totalExp:0,items:{},sessions:{}}}var Ht=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function de(n,e=1/0){let t=Number(n);return!Number.isFinite(t)||t<=0?0:Math.min(e,t)}function zt(n,e=0){let t=de(e);if(!n||typeof n!="object"||Array.isArray(n))return{fSent:0,fExp:0,fEcho:0,lastTau:t,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let r=Number(n.lastTau),s=Number(n.lastSentTau);return{fSent:de(n.fSent,4.5),fExp:de(n.fExp,3),fEcho:de(n.fEcho,2),lastTau:n.lastTau===void 0?t:Number.isFinite(r)&&r>=0?r:t,lastTs:de(n.lastTs),lastSentTau:Number.isFinite(s)&&s>=0?s:-1,lastSentTs:de(n.lastSentTs),expTotal:de(n.expTotal),userSent:de(n.userSent),aiSentTotal:de(n.aiSentTotal),muteUntilMs:de(n.muteUntilMs)}}function He(n){return n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>=0}function Gt(n){return n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>=-1}var Wt=new Set(["__proto__","constructor","prototype"]);function dt(n){return typeof n=="string"&&n.length>0&&!Wt.has(n)}function Kt(n){if(!n||typeof n!="object"||Array.isArray(n))return pe();let e=de(n.globalTau),t=de(n.totalExp),r={};if(n.items&&typeof n.items=="object"&&!Array.isArray(n.items))for(let[o,i]of Object.entries(n.items))dt(o)&&i&&typeof i=="object"&&!Array.isArray(i)&&(r[o]=zt(i,e));let s={};if(n.sessions&&typeof n.sessions=="object"&&!Array.isArray(n.sessions))for(let[o,i]of Object.entries(n.sessions))dt(o)&&i&&typeof i=="object"&&!Array.isArray(i)&&(s[o]={...i});return{schemaVersion:ft,globalTau:e,totalExp:t,items:r,sessions:s}}function mt(n){return ut.join(n,jt)}function qt(n){return ut.join(n,Ut)}function Ge(n){let e=mt(n);if(!ze.existsSync(e))return{exists:!1,corrupted:!1,state:pe()};try{let t=JSON.parse(ze.readFileSync(e,"utf8"));if(!t||typeof t!="object"||Array.isArray(t))return{exists:!0,corrupted:!0,state:pe()};if(t.items!==void 0&&(typeof t.items!="object"||t.items===null||Array.isArray(t.items))||t.sessions!==void 0&&(typeof t.sessions!="object"||t.sessions===null||Array.isArray(t.sessions))||!He(t.globalTau)||!He(t.totalExp))return{exists:!0,corrupted:!0,state:pe()};if(t.items)for(let r of Object.values(t.items)){if(!r||typeof r!="object"||Array.isArray(r))return{exists:!0,corrupted:!0,state:pe()};for(let s of Ht)if(!He(r[s]))return{exists:!0,corrupted:!0,state:pe()};if(!Gt(r.lastSentTau))return{exists:!0,corrupted:!0,state:pe()}}return{exists:!0,corrupted:!1,state:Kt(t)}}catch{return{exists:!0,corrupted:!0,state:pe()}}}function Vt(n,e=ht){if(!n||typeof n!="object")return;let t=Object.keys(n);if(t.length<=e)return;t.sort((s,o)=>(Number(n[s]?.ts)||0)-(Number(n[o]?.ts)||0));let r=t.length-e;for(let s=0;s<r;s++)delete n[t[s]]}function Oe(n,e,{timeoutMs:t=400}={}){let r=mt(n);if(!ze.existsSync(r))return{pruned:0,sessionPruned:0,resetCorrupted:!1};let s=e===null,o=s?null:e instanceof Set?e:new Set(e||[]),i=qt(n);try{return re(i,()=>{let l=Ge(n);if(l.corrupted)return he(r,JSON.stringify(pe())),{pruned:0,sessionPruned:0,resetCorrupted:!0};if(s)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let c=l.state,u=0;for(let f of Object.keys(c.items||{}))o.has(f)||(delete c.items[f],u++);let p=!1,h=0;for(let f of Object.values(c.sessions||{}))if(!(!f||typeof f!="object")){for(let v of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(f[v])){let T=f[v].filter(_=>o.has(_));T.length!==f[v].length&&(h+=f[v].length-T.length,f[v]=T,p=!0)}}return(u>0||p)&&(Vt(c.sessions,ht),he(r,JSON.stringify(c))),{pruned:u,sessionPruned:h,resetCorrupted:!1}},{timeoutMs:t,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var yt=1,bt=8*1024*1024,Jn=64*1024*1024;var Xt=80;var We=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function Te(n,e){let t=String(n??"");return t.length<=e?t:Array.from(t).slice(0,e).join("")}function Ke(n){if(!n||typeof n!="object"||Array.isArray(n))return{};let e={},t=s=>Te(String(s??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),32),r=0;for(let[s,o]of Object.entries(n)){if(r>=64)break;let i=Te(String(s??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),48);if(!(!i||i==="__proto__"||i==="constructor"||i==="prototype")){if(Array.isArray(o))if(o.some(l=>Array.isArray(l))){let l=[];for(let c of o){if(l.length>=8)break;if(!Array.isArray(c))continue;let u=[];for(let p of c){if(u.length>=12)break;let h=t(p);h&&!u.includes(h)&&u.push(h)}u.length>0&&l.push(u)}l.length>0&&(e[i]=l,r++)}else{let l=[];for(let c of o){if(l.length>=24)break;let u=t(c);u&&!l.includes(u)&&l.push(u)}l.length>0&&(e[i]=l,r++)}else if(typeof o=="string"){let l=o.split(/[,，、\s]+/).map(t).filter(Boolean).slice(0,24);l.length>0&&(e[i]=Array.from(new Set(l)),r++)}}}return e}var Zt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Qt=Buffer.from([137,80,78,71,13,10,26,10]);function be(n){return String(n??"").trim().replace(/^:+|:+$/g,"")}function St(n){return n.endsWith(".tmp")||n.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(n)}function Ye(n){let e=n||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||z.join(Yt.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return z.resolve(e)}function qe(n){return!Buffer.isBuffer(n)||n.length<12?null:n.subarray(0,8).equals(Qt)?"png":n[0]===255&&n[1]===216&&n[2]===255?"jpg":n[0]===71&&n[1]===73&&n[2]===70&&n[3]===56&&(n[4]===55||n[4]===57)&&n[5]===97?"gif":n.toString("ascii",0,4)==="RIFF"&&n.toString("ascii",8,12)==="WEBP"?"webp":null}function en(n){return Zt[n]||"application/octet-stream"}function xe(n){let e=be(n).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!e)throw new Error("Sticker name cannot be empty");return e.length>32?Te(e,32).trim():e}var tn=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function Ie(n,{stripFormatNoise:e=!1}={}){let t=Te(String(n??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim(),500);if(!e||!t)return t;let r=t.split(/[\s,，、/+|]+/).filter(s=>s&&!tn.test(s));return r.length>0?r.join(" "):t}var nn=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function Ne(n,{stripPlaceholders:e=!1}={}){let t=Te(String(n??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),Xt);return e&&nn.test(t)?"":t}function sn(n){let e=String(n||"").trim().toLowerCase();return e==="high"||e==="edgy"||e==="safe"?e:"safe"}function rn(n){let e=sn(n);return e==="high"?"manual_only":e==="edgy"?"dampen":"normal"}function xt(n){return Me.createHash("sha256").update(n).digest("hex")}function Ve(n,e){let t=xe(e);if(!n(t.toLowerCase()))return t;for(let r=2;r<1e4;r++){let s=`_${r}`,o=t.slice(0,Math.max(1,32-s.length))+s;if(!n(o.toLowerCase()))return o}return`stk_${Me.randomBytes(4).toString("hex")}`}var Pe=class{constructor(e,{createDirs:t=!0}={}){this.dataDir=Ye(e),this.indexPath=z.join(this.dataDir,"library.json"),this.fingerprintsPath=z.join(this.dataDir,"fingerprints.json"),this.mediaDir=z.join(this.dataDir,"media"),this.batchesDir=z.join(this.dataDir,"batches"),this.exportsDir=z.join(this.dataDir,"exports"),this.lockPath=z.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,t&&this._ensureDirs()}_ensureDirs(){O.mkdirSync(this.mediaDir,{recursive:!0}),O.mkdirSync(this.batchesDir,{recursive:!0}),O.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:yt,updatedAt:new Date().toISOString(),prefs:{...We,customAliases:{}},stickers:[]}}getPrefs(){let e=this.readIndex().prefs||{};return{...We,...e,customAliases:Ke(e.customAliases)}}savePrefs(e={}){return re(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=Ke(t.prefs?.customAliases),s={...We,...t.prefs||{},...e};return e.lang!==void 0&&(s.lang=_e(e.lang)),e.autoTagGuided!==void 0&&(s.autoTagGuided=!!e.autoTagGuided),e.aiCooldownLevel!==void 0&&(s.aiCooldownLevel=gt(e.aiCooldownLevel)),s.customAliases=e.customAliases!==void 0?Ke(e.customAliases):r,t.prefs=s,this._writeIndex(t),t.prefs})}_rebuildCache(e,t=-1,r=-1){let s=new Map,o=new Map,i=new Map,l={},c=0,u=0,p=0,h=0;for(let f of e.stickers)s.set(f.id,f),o.set(f.name,f),f.hash&&!i.has(f.hash)&&i.set(f.hash,f),l[f.category]=(l[f.category]||0)+1,f.animated&&c++,f.annotated&&u++,f.pendingTag&&p++,f.pinned&&h++;return this._cache={checkedAt:Date.now(),mtimeMs:t,size:r,doc:e,byId:s,byName:o,byHash:i,stats:{total:e.stickers.length,animated:c,annotated:u,pendingTag:p,pinned:h,categories:l}},this._cache}_loadCache(e=!1){let t=Date.now();if(!e&&this._cache&&t-this._cache.checkedAt<100)return this._cache;let r;try{r=O.statSync(this.indexPath)}catch(o){if(o&&o.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${o?.code||o?.message}); refusing to overwrite existing data`)}if(!e&&this._cache&&this._cache.mtimeMs===r.mtimeMs&&this._cache.size===r.size)return this._cache.checkedAt=t,this._cache;let s;try{s=JSON.parse(O.readFileSync(this.indexPath,"utf8"))}catch(o){throw new Error(`Corrupted or unreadable library.json (${o?.message||o}); refusing to overwrite existing data`)}if(!s||!Array.isArray(s.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(s,r.mtimeMs,r.size)}readIndex({fresh:e=!1}={}){return this._loadCache(e).doc}_writeIndex(e){e.schemaVersion=yt,e.updatedAt=new Date().toISOString();let t=JSON.stringify(e,null,2);try{he(this.indexPath,t)}catch(o){throw this._cache=null,o}let r=Date.now(),s=Buffer.byteLength(t,"utf8");try{let o=O.statSync(this.indexPath);r=o.mtimeMs,s=o.size}catch{}this._rebuildCache(e,r,s)}readFingerprints(){if(!O.existsSync(this.fingerprintsPath))return{};try{let e=JSON.parse(O.readFileSync(this.fingerprintsPath,"utf8"));return e&&typeof e=="object"?e:{}}catch{return{}}}writeFingerprints(e){let t={};for(let[r,s]of Object.entries(e||{})){if(!s||typeof s!="object")continue;let o={};for(let[i,l]of Object.entries(s))i.startsWith("_")||(o[i]=l);t[r]=o}he(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(e){let t=String(e?.hash||""),r=String(e?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(t)||!["png","jpg","gif","webp"].includes(r))throw new Error(`Invalid sticker media reference: "${e?.id||e?.name||"unknown"}"`);return`${t}.${r}`}mediaPathFor(e){let t=z.resolve(this.mediaDir,this._safeMediaFilename(e)),r=z.relative(this.mediaDir,t);if(!r||r.startsWith("..")||z.isAbsolute(r))throw new Error("Sticker media path escapes media directory");return t}mediaUriFor(e){return Jt(this.mediaPathFor(e)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(e){return`![](${this.mediaUriFor(e)})`}listAll(){return this._loadCache().doc.stickers}getById(e,{fresh:t=!1}={}){let r=this._loadCache(t).byId.get(e)||null;return r||t?r:this._loadCache(!0).byId.get(e)||null}getByName(e,{fresh:t=!1}={}){let r=be(e),s=this._loadCache(t).byName.get(r)||null;return s||t?s:this._loadCache(!0).byName.get(r)||null}getByHash(e){return this._loadCache().byHash.get(e)||null}readMediaBytes(e){let t=this.mediaPathFor(e);if(!O.existsSync(t))throw new Error(`Local media file not found: ${e.name}`);return O.readFileSync(t)}_evictMediaLru(e){let t=this._mediaLru.get(e);t!==void 0&&(this._mediaLru.delete(e),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-t.length))}_cleanupOrphanMedia(e,t,r=null){if(t.length===0)return!1;let s=new Set(e.map(c=>`${c.hash}.${c.ext}`)),o=new Set(e.map(c=>c.hash)),i=r||this.readFingerprints(),l=!1;for(let c of t){let u="";try{u=this._safeMediaFilename(c)}catch{continue}if(!s.has(u)){this._evictMediaLru(u);try{O.unlinkSync(this.mediaPathFor(c))}catch{}}c.hash&&!o.has(c.hash)&&i[c.hash]&&(delete i[c.hash],l=!0)}if(!r&&l)try{this.writeFingerprints(i)}catch{}return l}readMediaDataUrl(e){let t=`${e.hash}.${e.ext}`,r=this._mediaLru.get(t);if(r)return this._mediaLru.delete(t),this._mediaLru.set(t,r),r;let s=this.readMediaBytes(e),o=`data:${en(e.ext)};base64,${s.toString("base64")}`,i=o.length,l=32*1024*1024;if(i<4*1024*1024){for(;(this._mediaLruBytes+i>l||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(t,o),this._mediaLruBytes+=i}return o}toPublicDetail(e){let t=this.mediaUriFor(e);return{id:e.id,name:e.name,category:e.category,keywords:e.keywords,lore:e.lore||"",ext:e.ext,animated:!!e.animated,width:e.width||0,height:e.height||0,annotated:!!e.annotated,pendingTag:!!e.pendingTag,pinned:!!e.pinned,aiPolicy:ye(e.aiPolicy),useCount:Number(e.useCount||0),token:`:${e.name}:`,original:t,reply:`![](${t})`}}_allocateUniqueName(e,t,r=null){let s=new Set(e.filter(o=>o.id!==r).map(o=>o.name.toLowerCase()));return Ve(o=>s.has(o),t)}addSticker(e){let t=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...e}]);if(t.errors.length>0)throw new Error(t.errors[0]);return t.added.length>0?{added:!0,duplicate:!1,sticker:t.added[0]}:{added:!1,duplicate:!0,sticker:t.duplicates[0]}}addStickersBatch(e){return!Array.isArray(e)||e.length===0?{added:[],duplicates:[],errors:[]}:re(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=new Map,s=new Set,o=new Map;for(let v of t.stickers)r.set(v.name.toLowerCase(),v),s.add(v.id),v.hash&&!o.has(v.hash)&&o.set(v.hash,v);let i=this.readFingerprints(),l=!1,c=[],u=[],p=[],h=new Date().toISOString();for(let v of e)try{let{name:T,category:_="\u65E5\u5E38\u53CD\u5E94",keywords:$="",lore:q="",aiPolicy:j,buffer:k,meta:F={},annotated:U=!1,pendingTag:N=!1,dedupeByHash:I=!0,autoRename:w=!0}=v;if(!Buffer.isBuffer(k)||k.length===0)throw new Error("Image buffer is empty");if(k.length>bt)throw new Error(`Sticker exceeds maximum size of ${Math.round(bt/1024/1024)} MiB`);let b=F.ext||qe(k);if(!b)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let S=v.hash||xt(k);if(I&&o.has(S)){u.push(o.get(S));continue}let A=xe(T||(w?`sticker_${S.slice(0,6)}`:"")),H=r.get(A.toLowerCase());if(H){if(!w){if(H.hash===S){u.push(H);continue}throw new Error(`Sticker name "${A}" already exists`)}A=Ve(oe=>r.has(oe),A)}let V=z.join(this.mediaDir,`${S}.${b}`);O.existsSync(V)||he(V,k);let K=`stk_${S.slice(0,12)}`;s.has(K)&&(K=`stk_${S.slice(0,8)}_${Me.randomBytes(2).toString("hex")}`);let X=Ne(q),Y=j!==void 0&&Le(j)?ye(j):"normal",ee={id:K,name:A,category:Ce(_||"\u65E5\u5E38\u53CD\u5E94"),keywords:Ie($),...X?{lore:X}:{},...Y!=="normal"?{aiPolicy:Y}:{},hash:S,dhash:F.dhash||null,ext:b,animated:!!(F.animated??b==="gif"),width:Number(F.width||0),height:Number(F.height||0),bytes:k.length,annotated:!!U,pendingTag:!!N,pinned:!1,useCount:0,createdAt:h,updatedAt:h};t.stickers.push(ee),r.set(A.toLowerCase(),ee),s.add(K),o.set(S,ee),c.push(ee),F.fingerprint&&(i[S]=F.fingerprint,l=!0)}catch(T){p.push(T.message)}let f=[];if(c.length>0){let v=new Set(c.map(_=>_.id)),T=[];for(let _ of t.stickers)_.isStarter&&!_.pinned&&!_.annotated&&!v.has(_.id)?f.push(_):T.push(_);f.length>0&&(t.stickers=T),this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,f,i)&&(l=!0)}return l&&this.writeFingerprints(i),{added:c,duplicates:u,errors:p,removedStarter:f.length}})}_findByKey(e,t){return e.find(r=>r.id===t)||e.find(r=>r.name===t)||null}updateSticker(e,{newName:t,category:r,keywords:s,lore:o,annotated:i,pendingTag:l,aiPolicy:c,promoteAnnotatedOnMetaDiff:u=!1}={}){return re(this.lockPath,()=>{let p=this.readIndex({fresh:!0}),h=be(e),f=this._findByKey(p.stickers,h);if(!f)throw new Error(`Sticker not found: "${h}"`);let v=f.name;if(c!==void 0&&!Le(c))throw new Error(`Invalid aiPolicy: "${c}"`);let T=f.name;if(t!==void 0&&String(t).trim()&&(T=xe(t),T.toLowerCase()!==f.name.toLowerCase()&&p.stickers.some(A=>A.id!==f.id&&A.name.toLowerCase()===T.toLowerCase())))throw new Error(`Sticker name "${T}" already exists`);let _=T!==f.name,$=r!==void 0?Ce(r):f.category,q=r!==void 0&&$!==Ce(f.category||"\u65E5\u5E38\u53CD\u5E94"),j=s!==void 0?Ie(s):f.keywords,k=s!==void 0&&j!==Ie(f.keywords||""),F=o!==void 0?Ne(o):void 0,U=o!==void 0&&F!==Ne(f.lore||""),N=c!==void 0&&ye(c)!==ye(f.aiPolicy),I=_||q||k||U,w=t!==void 0||r!==void 0||s!==void 0||o!==void 0,b=u?w&&(I||!N):w;if(f.name=T,f.category=$,f.keywords=j,o!==void 0&&(F?f.lore=F:delete f.lore),c!==void 0){let A=ye(c);A==="normal"?delete f.aiPolicy:f.aiPolicy=A}let S=i!==void 0?!!i:b?!0:void 0;return S!==void 0&&(f.annotated=S),l!==void 0?f.pendingTag=!!l:b&&(j.length>0||S===!0)&&(f.pendingTag=!1),f.updatedAt=new Date().toISOString(),this._writeIndex(p),{oldName:v,sticker:f}})}applyBatchTags(e,{markAnnotated:t=!1,onlyPending:r=!1,expectedUpdatedAt:s=null}={}){return!Array.isArray(e)||e.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:re(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=0,l=[],c={manual_only:[],dampen:[]};for(let u of e){let p=be(u?.id||u?.name),h=this._findByKey(o.stickers,p);if(!h){l.push(`Sticker not found: ${p}`);continue}if(!(r&&(!h.pendingTag||h.annotated||s&&Object.prototype.hasOwnProperty.call(s,h.id)&&(h.updatedAt||"")!==s[h.id])))try{let f=u.name&&String(u.name).trim()?xe(u.name):"",v=u.keywords!==void 0?Ie(u.keywords,{stripFormatNoise:!t}):void 0;if(r&&(!f||!v)){l.push(`${p}: missing required name or keywords`);continue}if(f&&(h.name=this._allocateUniqueName(o.stickers,f,h.id)),u.category&&String(u.category).trim()&&(h.category=Ce(u.category)),v!==void 0&&(h.keywords=v),u.lore!==void 0){let T=Ne(u.lore,{stripPlaceholders:!t});T?h.lore=T:delete h.lore}if(!h.aiPolicy&&(!h.annotated||t)){let T=u.aiPolicy??u.ai_policy,_=F=>F==="manual_only"?2:F==="dampen"?1:0,$=T!==void 0&&Le(T),q=$?ye(T):"normal",j=u.risk!==void 0?rn(u.risk):"normal",k="normal";t&&$?k=q:k=_(j)>=_(q)?j:q,k==="manual_only"||k==="dampen"?(h.aiPolicy=k,c[k].push({id:h.id,name:h.name,lore:h.lore||""})):k==="boost"&&t&&(h.aiPolicy="boost")}h.pendingTag=!1,t&&(h.annotated=!0),h.updatedAt=new Date().toISOString(),i++}catch(f){l.push(`${p}: ${f.message}`)}}return i>0&&this._writeIndex(o),{updated:i,errors:l,safetyProtected:c}})}togglePin(e){return re(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=be(e),s=this._findByKey(t.stickers,r);if(!s)throw new Error(`Sticker not found: "${r}"`);return s.pinned=!s.pinned,s.updatedAt=new Date().toISOString(),this._writeIndex(t),s})}recordUsage(e,{defer:t=!1}={}){let r=be(e);if(t){let s=this.getById(r)||this.getByName(r);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(s.id,(this._pendingUsage.get(s.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),s):null}return re(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=this._findByKey(s.stickers,r);return o?(o.useCount=(o.useCount||0)+1,o.lastUsedAt=new Date().toISOString(),this._writeIndex(s),o):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let e=new Map(this._pendingUsage);this._pendingUsage.clear();try{re(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=!1,s=new Date().toISOString();for(let[o,i]of e){let l=t.stickers.find(c=>c.id===o);l&&(l.useCount=(l.useCount||0)+i,l.lastUsedAt=s,r=!0)}r&&this._writeIndex(t)})}catch{}}deleteSticker(e){return re(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=be(e),s=this._findByKey(t.stickers,r),o=s?t.stickers.indexOf(s):-1;if(o===-1)throw new Error(`Sticker not found: "${r}"`);let[i]=t.stickers.splice(o,1);return this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,[i]),Oe(this.dataDir,new Set(t.stickers.map(l=>l.id))),i})}deleteStickersBatch({ids:e=[],clearAll:t=!1}={}){let r=t===!0,s=r?null:new Set((Array.isArray(e)?e:[]).map(o=>String(o??"").trim()).filter(Boolean));return!r&&s.size===0?{deletedCount:0,deletedIds:[]}:re(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=[],l=[];for(let c of o.stickers)r||s.has(c.id)?i.push(c):l.push(c);return i.length===0?{deletedCount:0,deletedIds:[]}:(o.stickers=l,this._writeIndex(o),this._cleanupOrphanMedia(l,i),Oe(this.dataDir,new Set(l.map(c=>c.id))),{deletedCount:i.length,deletedIds:i.map(c=>c.id)})})}stats(){let e=this._loadCache().stats;return{...e,categories:{...e.categories}}}doctor({repair:e=!1}={}){let t=process.platform==="win32"||process.platform==="darwin",r=i=>t?String(i||"").toLowerCase():String(i||""),s=()=>{let i=O.existsSync(this.indexPath),l=O.existsSync(this.mediaDir),c=O.existsSync(this.fingerprintsPath),u=O.existsSync(this.batchesDir),p=Ge(this.dataDir),h=p.exists;if(!i&&!l&&!c&&!u&&!h)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let f=[],v=new Map;if(l)for(let x of O.readdirSync(this.mediaDir)){if(St(x))continue;let D=z.join(this.mediaDir,x);try{if(O.statSync(D).isFile()){f.push(x);let ie=x.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(ie){let le=ie[1].toLowerCase();v.has(le)||v.set(le,[]),v.get(le).push(x)}}}catch{}}let T=!1,_=null;if(i)try{_=this.readIndex({fresh:!0})}catch{T=!0}let $=!i&&f.length>0,q=_&&Array.isArray(_.stickers)?_.stickers:[],j=[],k=[],F=[],U=[],N=[],I=[],w=new Set,b=new Set;if(!T&&!$)for(let x of q){let D="",ie=!1;try{D=this._safeMediaFilename(x),ie=O.existsSync(z.join(this.mediaDir,D))}catch{ie=!1}let le=null,ge=null;if(!ie&&typeof x?.hash=="string"&&/^[a-f0-9]{64}$/i.test(x.hash)){let m=v.get(x.hash.toLowerCase())||[];for(let y of m)try{let C=qe(O.readFileSync(z.join(this.mediaDir,y))),L=z.extname(y).slice(1).toLowerCase();if(C&&C===L){le=L,ge=y,ie=!0,k.push({id:x.id||"",name:x.name||"",hash:x.hash,oldExt:x.ext||"",actualExt:L});break}}catch{}}if(!ie){j.push({id:x.id||"",name:x.name||"",hash:x.hash||"",ext:x.ext||""});continue}I.push(le?{...x,hash:x.hash.toLowerCase(),ext:le,_repairedExt:!0,_actualFile:ge,_origRecord:x}:x);let d=String(x.id||"").trim();!d||w.has(d)?U.push({id:d,name:x.name||""}):w.add(d);let a=String(x.name||""),E="",g=!1;try{E=xe(a),g=!!a&&E===a}catch{E="",g=!1}if(g||N.push({id:d,name:a}),E){let m=E.toLowerCase();b.has(m)?F.push({id:d,name:a}):b.add(m)}}let S=new Set,A=new Set;for(let x of I){try{S.add(r(this._safeMediaFilename(x)))}catch{}x._actualFile&&S.add(r(x._actualFile)),x.hash&&A.add(String(x.hash).toLowerCase())}let H=T||$?[]:f.filter(x=>!S.has(r(x))),V=!1,K={};if(c)try{let x=JSON.parse(O.readFileSync(this.fingerprintsPath,"utf8"));x&&typeof x=="object"&&!Array.isArray(x)?K=x:V=!0}catch{V=!0}let X=T||$||V?[]:Object.keys(K).filter(x=>!A.has(x)),Y=T||$||V?[]:Object.entries(K).filter(([x,D])=>A.has(x)&&D&&typeof D=="object"&&Object.keys(D).some(ie=>ie.startsWith("_"))).map(([x])=>x),ee=[];if(u)for(let x of O.readdirSync(this.batchesDir)){let D=z.join(this.batchesDir,x);try{O.statSync(D).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(png|jpg|webp)$/i.test(x)||x.endsWith(".tmp"))&&ee.push(x)}catch{}}let oe=h&&p.corrupted,ce=new Set(I.map(x=>x.id)),Se=T||$||!h||oe?[]:Object.keys(p.state.items||{}).filter(x=>!ce.has(x)),Ee={corruptedIndex:T,missingIndexWithMedia:$,corruptedFingerprints:V,corruptedUsageState:oe,missingMedia:j,extMismatches:k,orphanMedia:H,staleFingerprints:X,bloatedFingerprints:Y,staleUsageItems:Se,duplicateNames:F,duplicateIds:U,invalidNames:N,staleBatches:ee},ve=(T?1:0)+($?1:0)+(V?1:0)+(oe?1:0)+j.length+k.length+H.length+X.length+Y.length+Se.length+F.length+U.length+N.length+ee.length;return{empty:!1,doc:_,hasIndex:i,corruptedIndex:T,missingIndexWithMedia:$,corruptedFingerprints:V,corruptedUsageState:oe,stickers:q,keptStickers:I,fps:K,issues:Ee,issueCount:ve}},o=()=>{let i=s(),l={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(i.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:i.issues,repairedCounts:l,backupPath:null};let c=null,u=null,p=!1;if(e&&i.issueCount>0){let{doc:f,hasIndex:v,corruptedIndex:T,missingIndexWithMedia:_,corruptedFingerprints:$,keptStickers:q,fps:j,issues:k}=i;if(!T&&!_){if((k.missingMedia.length>0||k.extMismatches.length>0||k.duplicateIds.length>0||k.invalidNames.length>0||k.duplicateNames.length>0)&&f){if(v){let w=new Date().toISOString().replace(/[:.]/g,"-");c=z.join(this.dataDir,`library.json.bak.${w}`),he(c,O.readFileSync(this.indexPath))}let U=new Set,N=new Set,I=[];for(let w of q){let b={...w},S=b._actualFile||null,A=b._origRecord||null,H=!!b._repairedExt;if(delete b._repairedExt,delete b._actualFile,delete b._origRecord,S){let Y=`${b.hash}.${b.ext}`;if(S!==Y){let ee=z.join(this.mediaDir,S),oe=z.join(this.mediaDir,Y);if(!O.existsSync(oe))try{O.renameSync(ee,oe),this._evictMediaLru(S)}catch{let ce=A?{...A}:{...b};ce.id&&U.add(String(ce.id).trim()),ce.name&&N.add(String(ce.name).toLowerCase()),I.push(ce);continue}}}let V=String(b.id||"").trim();(!V||U.has(V))&&(b.id=`stk_${Me.randomBytes(6).toString("hex")}`,H=!0),U.add(b.id);let K="";try{K=xe(b.name||"")}catch{K=`sticker_${b.id.slice(-6)}`}let X=Ve(Y=>N.has(Y),K);N.add(X.toLowerCase()),X!==b.name&&(b.name=X,H=!0),H&&(b.updatedAt=new Date().toISOString(),l.fixedMetadata++),I.push(b)}l.removedBrokenEntries=k.missingMedia.length,f.stickers=I,this._writeIndex(f),p=!0}if(k.orphanMedia.length>0){let U=new Date().toISOString().replace(/[:.]/g,"-");u=z.join(this.dataDir,`orphan_media.bak.${U}`),O.mkdirSync(u,{recursive:!0});for(let N of k.orphanMedia){let I=z.join(this.mediaDir,N),w=z.join(u,N);try{try{O.renameSync(I,w)}catch{O.copyFileSync(I,w),O.unlinkSync(I)}this._evictMediaLru(N),l.removedOrphanMedia++,p=!0}catch{}}}if($){let U=new Date().toISOString().replace(/[:.]/g,"-");try{he(z.join(this.dataDir,`fingerprints.json.bak.${U}`),O.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),l.resetCorruptedFingerprints=1,p=!0}else if(k.staleFingerprints.length>0||k.bloatedFingerprints.length>0){for(let U of k.staleFingerprints)delete j[U];this.writeFingerprints(j),l.prunedFingerprints=k.staleFingerprints.length,l.compactedFingerprints=k.bloatedFingerprints.length,p=!0}}if(k.corruptedUsageState||!T&&!_&&k.staleUsageItems.length>0){let F=T||_?null:new Set((f?f.stickers:q).map(N=>N.id)),U=Oe(this.dataDir,F);U.resetCorrupted&&(l.resetCorruptedUsageState=1,p=!0),U.pruned>0&&(l.prunedUsageItems=U.pruned,p=!0)}for(let F of k.staleBatches)try{O.unlinkSync(z.join(this.batchesDir,F)),l.cleanedBatches++,p=!0}catch{}}let h=e&&p?s():i;return{healthy:h.issueCount===0,hadIssues:i.issueCount>0,repaired:p,dataDir:this.dataDir,totalStickers:h.stickers.length,issueCount:h.issueCount,issues:h.issues,repairedCounts:l,backupPath:c,orphanBackupDir:u}};return e?(this._ensureDirs(),re(this.lockPath,o)):o()}_hasExistingMediaFiles(){if(!O.existsSync(this.mediaDir))return!1;try{for(let e of O.readdirSync(this.mediaDir))if(!St(e))try{if(O.statSync(z.join(this.mediaDir,e)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(e,{lang:t}={}){if(!e||O.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let r=lt(t),s=z.join(e,"assets","starter",r==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),o=z.join(e,"assets","starter","welcome_sticker.png"),i=O.existsSync(s)?s:o;return O.existsSync(i)?re(this.lockPath,()=>{if(O.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let l=O.readFileSync(i),c=qe(l);if(!c)return!1;let u=xt(l),p=z.join(this.mediaDir,`${u}.${c}`);O.existsSync(p)||he(p,l);let h=new Date().toISOString(),f=this._emptyIndex();return f.seededStarter=!0,f.stickers.push({id:`stk_${u.slice(0,12)}`,name:r==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:r==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:u,dhash:null,ext:c,animated:!1,width:256,height:256,bytes:l.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:h,updatedAt:h}),this._writeIndex(f),!0}):!1}};var wt=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|don'?t cry|don'?t be sad|it'?s okay|it'?s ok|cheer up)/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|(?<!不|没)可以(?!\s*[吗呢吧么删改用跑试写调换设加去])(?![^，。！!？?\n]{0,8}[吗呢?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|\bok\b|\bokay\b|\bnice\b|\bgood\b(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b|(?<!-)\bfixed\b|(?<!-)\bworks\b)/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b|(?<!-)\bfire\b|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b|\bcinema\b)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function kt(n,e,t,r=5,s=null){if(!Array.isArray(e)||e.length===0)return null;let o=String(n||"").replace(/\u200B/g,""),i=o.trim();if(!i)return null;if(o.includes("`")){let d=o.length,a=0,E=0,g=0;for(;a<d;){let m=a===0||o.charCodeAt(a-1)===10;if(!g&&m){let y=a;for(;y<d&&y-a<3&&o.charCodeAt(y)===32;)y++;if(y<d&&o.charCodeAt(y)===96){let C=0;for(;y+C<d&&o.charCodeAt(y+C)===96;)C++;if(C>=3){let L=o.indexOf(`
`,y+C),M=L===-1?d:L;if(!E){E=C,a=L===-1?d:L+1;continue}let P=y+C;for(;P<M&&(o.charCodeAt(P)===32||o.charCodeAt(P)===9||o.charCodeAt(P)===13);)P++;if(C>=E&&P===M){E=0,a=L===-1?d:L+1;continue}}}}if(E){let y=o.indexOf(`
`,a);a=y===-1?d:y+1;continue}if(o.charCodeAt(a)===96){let y=0;for(;a+y<d&&o.charCodeAt(a+y)===96;)y++;g?y===g&&(g=0):g=y,a+=y;continue}a++}if(E||g)return null}let l=o.match(/:([^:\s\r\n`]{1,18})$/);if(l){let d=o.length-l[0].length,a=d>0?o[d-1]:"",E=o.lastIndexOf(`
`,d-1)+1,g=o.slice(E,d),m=d===0||/\s/.test(a)||a.charCodeAt(0)>127,y=/^[A-Za-z0-9_\u0080-\uFFFF]/.test(l[1]),C=d>0&&!/\s/.test(a)&&/:[^:\s\r\n][^:\r\n]{0,31}$/.test(g.replace(/:[^:\r\n]{1,32}:/g,""));if(m&&y&&!C){let L=l[1].toLowerCase(),M=[];for(let P=0;P<e.length;P++){let R=e[P],ue=R._nameL??(R.name||"").toLowerCase(),me=R._kwL??(R.keywords||"").toLowerCase(),fe=R._loreL??(R.lore||"").toLowerCase(),te=R._catL??(R.category||"").toLowerCase(),Z=0;ue===L?Z+=160:ue.startsWith(L)?Z+=95:ue.includes(L)&&(Z+=65),me.includes(L)&&(Z+=32),fe&&fe.includes(L)&&(Z+=26),te.includes(L)&&(Z+=20),Z>0&&(Z+=R._boost??(R.annotated?16:0)+(R.pinned?14:0)+Math.min(8,R.useCount||0),M.push({score:Z,sticker:R}))}return M.sort((P,R)=>R.score-P.score),M.length===0?null:{mode:"colon",trigger:l[0],replaceLen:l[0].length,items:M.slice(0,r).map(P=>P.sticker)}}}if(i.length<2||i.length>48||/[\r\n]/.test(i)||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(i)||/:[^:\r\n]{1,32}:\s*$/.test(i))return null;let c=d=>d>=48&&d<=57||d>=97&&d<=122||d===95,u=d=>{for(let a=0;a<d.length;a++)if(d.charCodeAt(a)>127)return!1;return d.length>0},p=(d,a,E=!1)=>{let g=a.length;if(!d||!g||g>d.length)return-1;let m=c(a.charCodeAt(0)),y=a.charCodeAt(g-1),C=!1;if(c(y))if(E)C=!0;else if(!a.includes(" ")&&!a.includes("-"))C=g<=3;else{let M=0;for(let P=g-1;P>=0&&c(a.charCodeAt(P));P--)M++;C=M<=3}let L=0;for(;L<=d.length-g;){let M=d.indexOf(a,L);if(M<0)return-1;let P=!m||M===0||!c(d.charCodeAt(M-1)),R=!C||M+g>=d.length||!c(d.charCodeAt(M+g));if(P&&R)return M;L=M+1}return-1},h=(d,a)=>!d||!a?!1:u(a)?p(d,a)>=0?!0:a.includes(" ")?p(d,a.replace(/ /g,"-"))>=0:a.includes("-")?p(d,a.replace(/-/g," "))>=0:!1:d.includes(a),f=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|还没|没太|不|没|别|勿|非)(?:觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/,v=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|even|at\s+all))?\s+$/i,T=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,_=(d,a)=>{if(a<=0)return!1;let E=d.slice(Math.max(0,a-24),a);return E?v.test(E)||f.test(E):!1},$=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),q=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),j=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),k=i.replace(/:[^:\r\n]{1,32}:/g," ").trim();if(!k)return null;let F=k.split(/[\r\n，,。.!！;；、]+/).map(d=>d.trim()).filter(Boolean),U=F[F.length-1]||k,N=U.replace(/^[\s"'“”‘’()（）\[\]【】~～]+|[?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),I=N.toLowerCase();if(!I||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(I)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(I)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(I)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(I))return null;let w=I.split(/\s+/).filter(Boolean),b=w[w.length-1]||I,S=b;for(;S.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(S);)S=S.slice(0,-1);let A=new Set,H=[],V=Array.isArray(t)?t:[],K=!1;for(let d=0;d<V.length;d++){let a=V[d];if(!a||!a.exclusive||!a.match)continue;if(a.match.exec(U)){K=!0;for(let g=0;g<a.expand.length;g++){let m=String(a.expand[g]||"").toLowerCase();(m.length>=2||m.length===1&&m.charCodeAt(0)>127)&&A.add(m)}break}}if(!K)for(let d=0;d<V.length;d++){let a=V[d];if(!a||a.exclusive||!a.match)continue;let E=a.match.exec(U);if(E&&!(!a.allowNegated&&_(U,E.index))){for(let g=0;g<a.expand.length;g++){let m=String(a.expand[g]||"").toLowerCase();(m.length>=2||m.length===1&&m.charCodeAt(0)>127)&&A.add(m)}if(Array.isArray(a.branches)&&a.branches.length>1)for(let g=0;g<a.branches.length;g++){let m=a.branches[g];if(Array.isArray(m)&&m.length>0){let y=[];for(let C=0;C<m.length;C++){let L=String(m[C]||"").toLowerCase();(L.length>=2||L.length===1&&L.charCodeAt(0)>127)&&y.push(L)}y.length>0&&H.push(y)}}}}if(!K&&s&&typeof s=="object"&&!Array.isArray(s)){let d=Object.entries(s),a=Math.min(d.length,64);for(let E=0;E<a;E++){let g=String(d[E][0]||"").trim(),m=d[E][1];if(!g||!Array.isArray(m)||m.length===0)continue;let y=g.split("|").map(M=>M.trim().toLowerCase()).filter(Boolean),C=!1;for(let M=0;M<y.length;M++){let P=y[M];if(!P)continue;let R=-1;if(u(P)?R=p(I,P,!0):R=I.indexOf(P),R>=0&&!_(I,R)){C=!0;break}}if(!C)continue;if(m.some(M=>Array.isArray(M))){let M=Math.min(m.length,8);for(let P=0;P<M;P++){let R=m[P];if(!Array.isArray(R))continue;let ue=[],me=Math.min(R.length,12);for(let fe=0;fe<me;fe++){let te=String(R[fe]||"").trim().toLowerCase();(te.length>=2||te.length===1&&te.charCodeAt(0)>127)&&(ue.push(te),A.add(te))}ue.length>0&&H.push(ue)}}else{let M=Math.min(m.length,24);for(let P=0;P<M;P++){let R=String(m[P]||"").trim().toLowerCase();(R.length>=2||R.length===1&&R.charCodeAt(0)>127)&&A.add(R)}}}}if(!K&&A.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint)\s+(?:(?:really|very|so|too|that|even|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(I)||/^(?:不是|并非)?(?:不怎么|不要|不太|不|没|别|勿|非)(?:觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(S)))return null;let X=new Set,Y=d=>{let a=String(d||"").trim();a.length<2||a.length>24||!a.includes(" ")&&($.has(a)||q.has(a))||X.add(a)};if(K)I.length>=2&&I.length<=24&&Y(I);else{if(I.length>=2&&I.length<=24&&Y(I),w.length>=2){let d=-1;for(let g=Math.max(0,w.length-3);g<w.length-1;g++)T.test(w[g])&&(d=g);(w.length>=3&&d<w.length-3||w.length>=3&&d===w.length-3)&&Y(w.slice(-3).join(" ")),(d<w.length-2||d===w.length-2)&&Y(w.slice(-2).join(" "));let a=w[w.length-1],E=I.lastIndexOf(a);a.length>=2&&d<0&&!_(I,E)&&Y(a)}if(S!==b&&S.length>=2&&S.length<=24&&Y(S),/[^\x00-\x7f]/.test(b)){let d=/[a-z0-9_]{2,}/g,a;for(;(a=d.exec(b))!==null;)!$.has(a[0])&&!_(b,a.index)&&Y(a[0])}}let ee=new Set,oe=new Set;if(!K&&/[\u4e00-\u9fa5]/.test(S)){let d=Math.max(0,S.length-7),a=S.slice(d),E=a.length;if(E>=3){let g=a.slice(-3),m=d+E-3;/^[\u4e00-\u9fa5]{3}$/.test(g)&&!X.has(g)&&!_(S,m)&&ee.add(g)}if(E>=2){let g=a.slice(-2),m=d+E-2;/^[\u4e00-\u9fa5]{2}$/.test(g)&&!q.has(g)&&!X.has(g)&&!_(S,m)&&ee.add(g)}for(let g=0;g<=E-3;g++){let m=a.slice(g,g+3);/^[\u4e00-\u9fa5]{3}$/.test(m)&&!X.has(m)&&!ee.has(m)&&!_(S,d+g)&&oe.add(m)}for(let g=0;g<=E-2;g++){let m=a.slice(g,g+2);/^[\u4e00-\u9fa5]{2}$/.test(m)&&!q.has(m)&&!X.has(m)&&!ee.has(m)&&!_(S,d+g)&&oe.add(m)}}let ce="";if(!K&&A.size===0&&S.length>=2&&S.length<=6){let d=S.slice(-2),a=S.length-2;/^([\u4e00-\u9fa5])\1$/.test(d)&&!j.has(d)&&!_(S,a)&&(ce=d[0])}let Se=Array.from(X),Ee=Array.from(ee),ve=Array.from(oe),x=Array.from(A);if(Se.length===0&&Ee.length===0&&ve.length===0&&x.length===0&&!ce)return null;let D=[],ie=24;for(let d=0;d<e.length;d++){let a=e[d],E=a._nameL??(a.name||"").toLowerCase(),g=a._kwL??(a.keywords||"").toLowerCase(),m=a._loreL??(a.lore||"").toLowerCase(),y=a._catL??(a.category||"").toLowerCase(),C=0,L=0,M=0,P=0;for(let J=0;J<Se.length;J++){let G=Se[J],ne=G.includes(" "),se=G.length>=3;if(E===G)95>C&&(C=95);else if(h(E,G)){let ae=ne?82:se?68:58;ae>C&&(C=ae)}if(h(g,G)){let ae=ne?64:se?50:42;ae>L&&(L=ae)}if(m&&h(m,G)){let ae=ne?56:se?42:36;ae>M&&(M=ae)}h(y,G)&&24>P&&(P=24)}let R=C>0||L>0||M>0,ue=0,me=0,fe=0;for(let J=0;J<Ee.length;J++){let G=Ee[J],ne=G.length>=3;if(h(E,G)){let se=ne?52:42;se>ue&&(ue=se)}if(h(g,G)){let se=ne?38:30;se>me&&(me=se)}if(m&&h(m,G)){let se=ne?34:26;se>fe&&(fe=se)}}let te=0;for(let J=0;J<ve.length;J++){let G=ve[J],ne=G.length>=3;h(E,G)&&(te+=ne?40:24),h(g,G)&&(te+=ne?30:18),m&&h(m,G)&&(te+=ne?26:16)}te>64&&(te=64);let Z=0;for(let J=0;J<x.length;J++){let G=x[J];X.has(G)&&R||(h(E,G)&&(Z+=28),h(g,G)&&(Z+=24),m&&h(m,G)&&(Z+=24),h(y,G)&&(Z+=12))}Z>120&&(Z=120);let Re=C+L+M+P+ue+me+fe+te+Z;if(Re>=ie){let J=null;if(H.length>1){J=[];for(let ae=0;ae<H.length;ae++){let tt=H[ae];for(let Fe=0;Fe<tt.length;Fe++){let je=tt[Fe];if(h(E,je)||h(g,je)||m&&h(m,je)){J.push(ae);break}}}}let G=a._boost??(a.annotated?18:0)+(a.pinned?14:0)+Math.min(8,a.useCount||0),ne=a.category||"\u65E5\u5E38\u53CD\u5E94",se=m?"L:"+ne+":"+m.slice(0,8):"C:"+ne;D.push({score:Re+G,matchScore:Re,sticker:a,directHit:R,hitBranches:J,bucket:se})}}if(D.length===0&&ce)for(let d=0;d<e.length;d++){let a=e[d],g=(a._nameL??(a.name||"").toLowerCase()).indexOf(ce);if(g<0)continue;let m=g<=2?36:26,y=a._boost??(a.annotated?18:0)+(a.pinned?14:0)+Math.min(8,a.useCount||0),C=a._loreL??(a.lore||"").toLowerCase(),L=a.category||"\u65E5\u5E38\u53CD\u5E94",M=C?"L:"+L+":"+C.slice(0,8):"C:"+L;D.push({score:m+y,matchScore:m,sticker:a,directHit:!1,hitBranches:null,bucket:M})}if(D.sort((d,a)=>a.score-d.score),D.length===0)return null;let le;if(H.length>1&&D.length>1){let d=[],a=new Set,E=new Set,g=y=>{if(d.push(y.sticker),a.add(y.sticker),y.hitBranches)for(let C=0;C<y.hitBranches.length;C++)E.add(y.hitBranches[C])};D[0].directHit&&g(D[0]);let m=[];for(let y=0;y<H.length;y++)if(!E.has(y))for(let C=0;C<D.length;C++){let L=D[C];if(!a.has(L.sticker)&&L.hitBranches&&L.hitBranches.includes(y)){m.push({b:y,entry:L});break}}m.sort((y,C)=>C.entry.score-y.entry.score);for(let y=0;y<m.length&&d.length<r;y++){let{b:C,entry:L}=m[y];E.has(C)||a.has(L.sticker)||g(L)}for(let y=0;y<D.length&&d.length<r;y++)a.has(D[y].sticker)||g(D[y]);le=d}else if(D.length>2&&r>2){let d=[D[0].sticker],a=new Set([D[0].sticker]),E=new Set([D[0].bucket]),g=Math.max(ie,D[0].matchScore*.5);for(let m=1;m<D.length&&d.length<r;m++){let y=D[m];y.matchScore<g||E.has(y.bucket)||(d.push(y.sticker),a.add(y.sticker),E.add(y.bucket))}for(let m=1;m<D.length&&d.length<r;m++){let y=D[m];a.has(y.sticker)||(d.push(y.sticker),a.add(y.sticker))}le=d}else le=D.slice(0,r).map(d=>d.sticker);let ge=N||U;if(ge.length>18)if(w.length>=2){let d=w.slice(-2).join(" ");ge=d.length<=18?d:w[w.length-1].slice(0,18)}else ge=ge.slice(-12);return{mode:"phrase",trigger:ge,replaceLen:F.length===1&&i.length<=16?i.length:0,items:le}}function on({mode:n="ipc",baseUrl:e="",token:t="",instanceId:r=""}={}){let s=wt.map(u=>{let p=[];return u.allowNegated&&p.push("allowNegated: true"),u.exclusive&&p.push("exclusive: true"),Array.isArray(u.branches)&&p.push(`branches: ${JSON.stringify(u.branches)}`),`{ match: ${u.match.toString()}, expand: ${JSON.stringify(u.expand)}${p.length?`, ${p.join(", ")}`:""} }`}).join(`,
      `),o=JSON.stringify(Object.fromEntries($e.map(u=>[u.key,u.en]))),i=n==="http",l=String(r||(i?"sidecar":"ipc"));return`;(() => {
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
      ${s}
    ];
    const CAT_EN = Object.assign(Object.create(null), ${o});
    const matchInlineSuggestionsCore = ${kt.toString()};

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
})();`}function Et({baseUrl:n,token:e,instanceId:t}={}){return on({mode:"http",baseUrl:n,token:e,instanceId:t})}import Xe from"node:crypto";import vt from"node:fs";import an from"node:http";import cn from"node:net";import ln from"node:os";import we from"node:path";var dn=/^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i,un=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i,fn=/^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i,Ze=8*1024*1024,hn=4*1024*1024;function pn(n){return dn.test(String(n||"").trim())}function Qe(n=process.platform,e=process.env,t=ln.homedir()){if(e?.AGY_DEVTOOLS_PORT_FILE)return we.resolve(e.AGY_DEVTOOLS_PORT_FILE);if(n==="win32"){let s=e?.APPDATA||we.join(t,"AppData","Roaming");return we.join(s,"Antigravity","DevToolsActivePort")}if(n==="darwin")return we.join(t,"Library","Application Support","Antigravity","DevToolsActivePort");let r=e?.XDG_CONFIG_HOME||we.join(t,".config");return we.join(r,"Antigravity","DevToolsActivePort")}function Ct({portFile:n=Qe(),env:e=process.env}={}){let t=Number.parseInt(String(e?.AGY_CDP_PORT||""),10);if(Number.isInteger(t)&&t>0&&t<=65535)return{port:t,source:"env:AGY_CDP_PORT",portFile:n};try{if(!vt.existsSync(n))return{port:null,source:"missing",portFile:n};let r=vt.readFileSync(n,"utf8").split(/\r?\n/,1)[0].trim(),s=Number.parseInt(r,10);if(Number.isInteger(s)&&s>0&&s<=65535)return{port:s,source:"DevToolsActivePort",portFile:n}}catch{}return{port:null,source:"invalid",portFile:n}}function Tt(n,{timeoutMs:e=2e3}={}){return new Promise((t,r)=>{let s=!1,o=null,i=(c,u)=>{if(!s)if(s=!0,clearTimeout(l),c){try{o?.destroy()}catch{}r(c)}else t(u)},l=setTimeout(()=>i(new Error("CDP /json/list timed out")),e);o=an.get({host:"127.0.0.1",port:n,path:"/json/list"},c=>{if(c.statusCode!==200)return c.resume(),i(new Error(`CDP /json/list returned HTTP ${c.statusCode}`));let u=[],p=0,h=!1;c.on("data",f=>{if(p+=f.length,p>hn)return c.destroy(),i(new Error("CDP /json/list exceeded 4 MiB limit"));u.push(f)}),c.on("aborted",()=>i(new Error("CDP /json/list response aborted"))),c.on("error",f=>i(f)),c.on("end",()=>{h=!0;try{let f=JSON.parse(Buffer.concat(u).toString("utf8"));i(null,Array.isArray(f)?f:[])}catch(f){i(f)}}),c.on("close",()=>{h||i(new Error("CDP /json/list connection closed prematurely"))})}),o.on("error",c=>i(c))})}function At(n){return Array.isArray(n)?n.filter(e=>{if(!e||e.type!=="page")return!1;let t=String(e.webSocketDebuggerUrl||""),r=String(e.url||""),s=String(e.title||"");return!(!fn.test(t)||!un.test(r)||/devtools|chrome-extension|about:blank/i.test(r)||/agy stickers studio|mcp-app/i.test(s)||/\/studio\.html/i.test(r))}):[]}function Je(n,e=1){let t=n.length,r=Xe.randomBytes(4),s;t<126?(s=Buffer.alloc(6),s[0]=128|e,s[1]=128|t,r.copy(s,2)):t<65536?(s=Buffer.alloc(8),s[0]=128|e,s[1]=254,s.writeUInt16BE(t,2),r.copy(s,4)):(s=Buffer.alloc(14),s[0]=128|e,s[1]=255,s.writeBigUInt64BE(BigInt(t),2),r.copy(s,10));let o=Buffer.allocUnsafe(t);for(let i=0;i<t;i++)o[i]=n[i]^r[i&3];return Buffer.concat([s,o])}function gn(n){if(n.length<2)return null;let e=!!(n[0]&128),t=n[0]&15,r=!!(n[1]&128),s=n[1]&127,o=2;if(s===126){if(n.length<4)return null;s=n.readUInt16BE(2),o=4}else if(s===127){if(n.length<10)return null;s=Number(n.readBigUInt64BE(2)),o=10}if(!Number.isSafeInteger(s)||s>Ze)throw new Error("CDP WebSocket frame exceeded 8 MiB limit");let i=r?4:0;if(n.length<o+i+s)return null;let l=Buffer.from(n.subarray(o+i,o+i+s));if(r){let c=n.subarray(o,o+4);for(let u=0;u<l.length;u++)l[u]^=c[u&3]}return{fin:e,opcode:t,payload:l,remaining:n.subarray(o+i+s)}}function _t(n,e,{timeoutMs:t=4e3}={}){return new Promise((r,s)=>{let o;try{o=new URL(String(n||""))}catch{return s(new Error("Invalid CDP WebSocket URL"))}if(o.protocol!=="ws:"||!pn(o.hostname))return s(new Error("Refusing non-loopback CDP WebSocket endpoint"));let i=Number(o.port||80),l=o.hostname==="::1"||o.hostname==="[::1]"?"::1":o.hostname,c=(o.pathname||"/")+(o.search||""),u=Xe.randomBytes(16).toString("base64"),p=Xe.createHash("sha1").update(u+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64"),h=!1,f=!1,v=Buffer.alloc(0),T=[],_=0,$=!1,q=1,j=new Map,k=cn.connect({host:l,port:i}),F=setTimeout(()=>N(new Error("CDP session timed out")),t),U=w=>{for(let{reject:b}of j.values())b(w);j.clear()},N=(w,b)=>{if(!h){h=!0,clearTimeout(F),w&&U(w);try{f&&!k.destroyed&&k.write(Je(Buffer.alloc(0),8))}catch{}try{k.destroy()}catch{}w?s(w):r(b)}},I=(w,b={})=>new Promise((S,A)=>{if(h||!f)return A(new Error("CDP session is not open"));let H=q++;j.set(H,{resolve:S,reject:A});let V=JSON.stringify({id:H,method:w,params:b});try{k.write(Je(Buffer.from(V,"utf8"),1))}catch(K){j.delete(H),A(K)}});k.on("error",w=>N(w)),k.on("close",()=>{h||N(new Error("CDP WebSocket closed before completion"))}),k.on("connect",()=>{let w=[`GET ${c} HTTP/1.1`,`Host: ${o.host}`,"Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Key: ${u}`,"Sec-WebSocket-Version: 13","",""].join(`\r
`);k.write(w)}),k.on("data",w=>{if(v=Buffer.concat([v,w]),v.length>Ze)return N(new Error("CDP WebSocket receive buffer exceeded 8 MiB limit"));if(!f){let b=v.indexOf(`\r
\r
`);if(b<0)return;let S=v.subarray(0,b).toString("utf8");if(v=v.subarray(b+4),!/^HTTP\/1\.1 101\b/i.test(S))return N(new Error(`CDP WebSocket upgrade failed: ${S.split(`\r
`,1)[0]}`));let A=S.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);if(!A||A[1].trim()!==p)return N(new Error("CDP WebSocket Sec-WebSocket-Accept mismatch"));f=!0,Promise.resolve().then(()=>e(I)).then(H=>N(null,H)).catch(H=>N(H))}for(;!h;){let b;try{b=gn(v)}catch(A){return N(A)}if(!b)break;if(v=b.remaining,b.opcode===9){k.write(Je(b.payload,10));continue}if(b.opcode===10)continue;if(b.opcode===8)return N(new Error("CDP WebSocket closed by target"));if(b.opcode===0){if(!$)return N(new Error("Unexpected WebSocket continuation frame"))}else if(b.opcode===1||b.opcode===2){if($)return N(new Error("Interleaved WebSocket data frame inside fragmented message"));$=!b.fin}else return N(new Error(`Unsupported WebSocket opcode: ${b.opcode}`));if(_+=b.payload.length,_>Ze)return N(new Error("CDP WebSocket message exceeded 8 MiB cumulative limit"));if(T.push(b.payload),!b.fin)continue;let S=Buffer.concat(T).toString("utf8");T=[],_=0,$=!1;try{let A=JSON.parse(S);if(A&&typeof A.id=="number"&&j.has(A.id)){let H=j.get(A.id);j.delete(A.id),A.error?H.reject(new Error(A.error.message||"CDP error")):H.resolve(A.result)}}catch{}}})})}var Lt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},yn=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i,bn=48*1024*1024,Sn=512,xn=64*1024,Ot=15e3;function It(n){if(!Number.isInteger(n)||n<=0)return!1;try{return process.kill(n,0),!0}catch(e){return e?.code==="EPERM"}}function wn(n,e){let t=Buffer.from(String(n||""),"utf8"),r=Buffer.from(String(e||""),"utf8");return t.length===0||t.length!==r.length?!1:ke.timingSafeEqual(t,r)}function Nt(n,e=xn){return new Promise((t,r)=>{let s=[],o=0;n.on("data",i=>{if(o+=i.length,o>e){n.destroy(),r(new Error("Payload too large"));return}s.push(i)}),n.on("end",()=>{try{let i=Buffer.concat(s).toString("utf8").trim();t(i?JSON.parse(i):{})}catch{r(new Error("Invalid JSON body"))}}),n.on("error",r)})}function De(n){try{let e=new URL(String(n||""));return yn.test(e.origin)?e.origin:""}catch{return""}}function Q(n,e,t,r=""){let s={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",Vary:"Origin"};if(r&&(s["Access-Control-Allow-Origin"]=r,s["Access-Control-Allow-Headers"]="Content-Type, X-Agy-Stickers-Token",s["Access-Control-Allow-Methods"]="GET, POST, OPTIONS"),n.writeHead(e,s),e===204)return n.end();n.end(JSON.stringify(t))}var et=class{constructor({dataDir:e,portFile:t=Qe(),env:r=process.env,cdpSession:s=_t,listTargets:o=Tt,allowedOrigins:i=[]}={}){this.dataDir=Ye(e),this.indexPath=Be.join(this.dataDir,"library.json"),this.mediaDir=Be.join(this.dataDir,"media"),this.leasePath=Be.join(this.dataDir,".sidecar-lease.json"),this.portFile=t,this.env=r,this.cdpSession=s,this.listTargets=o,this.instanceId=ke.randomBytes(12).toString("hex"),this.token=ke.randomBytes(24).toString("hex"),this.allowedOrigins=new Set;for(let l of i||[]){let c=De(l);c&&this.allowedOrigins.add(c)}this.server=null,this.port=0,this.baseUrl="",this.pollTimer=null,this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"},this._mediaLru=new Map,this._mediaLruBytes=0}_ensureLibraryCache(){try{let e=B.statSync(this.indexPath);if(this._libCache.mtimeMs===e.mtimeMs&&this._libCache.size===e.size)return this._libCache;let t=JSON.parse(B.readFileSync(this.indexPath,"utf8")),r=(Array.isArray(t.stickers)?t.stickers:[]).map(i=>({id:i.id,name:i.name,category:i.category||"\u65E5\u5E38\u53CD\u5E94",keywords:i.keywords||"",lore:i.lore||"",ext:i.ext,hash:i.hash,animated:!!i.animated,annotated:!!i.annotated,pinned:!!i.pinned,useCount:Number(i.useCount||0)})),s=t&&typeof t.prefs=="object"&&t.prefs?t.prefs:{},o={...s,customAliases:s.customAliases&&typeof s.customAliases=="object"&&!Array.isArray(s.customAliases)?s.customAliases:{}};return this._libCache={mtimeMs:e.mtimeMs,size:e.size,list:r,prefs:o,sig:`${e.mtimeMs}:${e.size}`},this._libCache}catch{return{mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0"}}}_readMediaUrl(e,t){if(!/^[a-f0-9]{64}$/.test(e)||!Object.hasOwn(Lt,t))return null;let r=`${e}.${t}`,s=this._mediaLru.get(r);if(s)return this._mediaLru.delete(r),this._mediaLru.set(r,s),s;let o=Be.join(this.mediaDir,r);if(!B.existsSync(o))return null;let i=`data:${Lt[t]};base64,${B.readFileSync(o).toString("base64")}`;if(i.length<4*1024*1024){for(;(this._mediaLruBytes+i.length>bn||this._mediaLru.size>=Sn)&&this._mediaLru.size>0;){let l=this._mediaLru.keys().next().value,c=this._mediaLru.get(l);this._mediaLru.delete(l),this._mediaLruBytes-=c?c.length:0}this._mediaLru.set(r,i),this._mediaLruBytes+=i.length}return i}async _handleRequest(e,t){let r=String(e.headers.origin||""),s="";if(r){let c=De(r);if(!c||!this.allowedOrigins.has(c))return Q(t,403,{error:"Forbidden origin"});s=c}if(e.method==="OPTIONS")return Q(t,204,{},s);let o=e.headers["x-agy-stickers-token"];if(!wn(o,this.token))return Q(t,401,{error:"Unauthorized"},s);let i;try{i=new URL(e.url||"/",`http://127.0.0.1:${this.port||1}`)}catch{return Q(t,400,{error:"Bad request URL"},s)}let l=i.pathname;if(e.method==="GET"&&l==="/api/health")return Q(t,200,{ok:!0,mode:"sidecar",version:nt,instanceId:this.instanceId},s);if(e.method==="GET"&&l==="/api/version")return Q(t,200,{sig:this._ensureLibraryCache().sig},s);if(e.method==="GET"&&l==="/api/list")return Q(t,200,this._ensureLibraryCache().list,s);if(e.method==="GET"&&l==="/api/prefs")return Q(t,200,this._ensureLibraryCache().prefs,s);if(e.method==="GET"&&l==="/api/media"){let c=String(i.searchParams.get("hash")||""),u=String(i.searchParams.get("ext")||""),p=this._readMediaUrl(c,u);return p?Q(t,200,{url:p},s):Q(t,404,{error:"Not found"},s)}if(e.method==="POST"&&l==="/api/media-batch")try{let c=await Nt(e),u={};for(let p of Array.isArray(c?.items)?c.items.slice(0,32):[]){let h=String(p?.hash||""),f=String(p?.ext||""),v=this._readMediaUrl(h,f);v&&(u[`${h}.${f}`]=v)}return Q(t,200,u,s)}catch(c){return Q(t,400,{error:c.message},s)}if(e.method==="POST"&&l==="/api/pin")try{let c=await Nt(e),u=new Pe(this.dataDir,{createDirs:!1}),p=c?.id||c?.name;if(!p)return Q(t,400,{error:"Missing id or name"},s);let h=u.togglePin(String(p));return this._libCache.mtimeMs=-1,Q(t,200,{pinned:!!h?.pinned},s)}catch(c){return Q(t,400,{error:c.message},s)}return Q(t,404,{error:"Not found"},s)}start(){return this.server?Promise.resolve({port:this.port,baseUrl:this.baseUrl}):new Promise((e,t)=>{let r=mn.createServer((s,o)=>{this._handleRequest(s,o).catch(()=>{o.headersSent||Q(o,500,{error:"Internal server error"})})});r.once("error",t),r.listen(0,"127.0.0.1",()=>{let s=r.address();this.server=r,this.port=typeof s=="object"&&s?s.port:0,this.baseUrl=`http://127.0.0.1:${this.port}`,e({port:this.port,baseUrl:this.baseUrl})})})}_claimOrRenewLease(){let e=Date.now(),t=JSON.stringify({instanceId:this.instanceId,pid:process.pid,ts:e});try{B.mkdirSync(this.dataDir,{recursive:!0})}catch{return!1}for(let r=0;r<2;r++){let s=null;try{s=B.openSync(this.leasePath,"wx");try{B.writeSync(s,t)}catch(p){try{B.closeSync(s)}catch{}try{B.unlinkSync(this.leasePath)}catch{}throw p}try{B.closeSync(s)}catch{}return!0}catch(p){if(p?.code!=="EEXIST")return!1}let o=null;try{o=JSON.parse(B.readFileSync(this.leasePath,"utf8"))}catch{try{let p=e-B.statSync(this.leasePath).mtimeMs;if(p>3e3||p<-3e3){B.unlinkSync(this.leasePath);continue}}catch{}return!1}if(o&&o.instanceId===this.instanceId){let p=`${this.leasePath}.${process.pid}.${e}.${ke.randomBytes(3).toString("hex")}.tmp`;try{return B.writeFileSync(p,t),B.renameSync(p,this.leasePath),!0}catch{try{B.unlinkSync(p)}catch{}return!1}}if(o&&o.instanceId&&e-Number(o.ts||0)<Ot&&It(Number(o.pid)))return!1;let l=`${this.leasePath}.gc`,c=`${process.pid}-${Date.now()}-${ke.randomBytes(3).toString("hex")}`,u=null;try{u=B.openSync(l,"wx");try{B.writeSync(u,`${c}
`)}catch{try{B.closeSync(u)}catch{}try{B.unlinkSync(l)}catch{}return!1}try{let p=JSON.parse(B.readFileSync(this.leasePath,"utf8"));if(p&&p.instanceId&&p.instanceId!==this.instanceId&&Date.now()-Number(p.ts||0)<Ot&&It(Number(p.pid)))return!1;B.unlinkSync(this.leasePath)}catch{try{B.unlinkSync(this.leasePath)}catch{}}}catch(p){if(p?.code==="EEXIST")try{let h=Date.now()-B.statSync(l).mtimeMs;(h>5e3||h<-5e3)&&B.unlinkSync(l)}catch{}return!1}finally{if(u!==null){try{B.closeSync(u)}catch{}try{B.readFileSync(l,"utf8").includes(c)&&B.unlinkSync(l)}catch{}}}}return!1}_releaseLease(){let e=`${this.leasePath}.gc`,t=`${process.pid}-${Date.now()}-${ke.randomBytes(3).toString("hex")}`,r=null;try{r=B.openSync(e,"wx");try{B.writeSync(r,`${t}
`)}catch{}}catch(s){if(s?.code==="EEXIST")return}try{if(!B.existsSync(this.leasePath))return;let s=JSON.parse(B.readFileSync(this.leasePath,"utf8"));s&&s.instanceId===this.instanceId&&B.unlinkSync(this.leasePath)}catch{}finally{if(r!==null){try{B.closeSync(r)}catch{}try{B.readFileSync(e,"utf8").includes(t)&&B.unlinkSync(e)}catch{}}}}async syncOnce(){if(this.server||await this.start(),!this._claimOrRenewLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let{port:e,source:t}=Ct({portFile:this.portFile,env:this.env});if(!e)return{connected:!1,port:null,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let r;try{r=await this.listTargets(e)}catch{return{connected:!1,port:e,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0}}let s=At(r),o=0,i=0,l=0,c=`(() => ({
      domTag: document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '',
      domReady: document.readyState !== 'loading',
      origin: location.origin,
      isAntigravity: Boolean(
        document.querySelector('.agy-composer-footer, .agy-sheet')
      )
    }))()`,u=Et({baseUrl:this.baseUrl,token:this.token,instanceId:this.instanceId});for(let p of s){let h=De(p.url);if(!h){l++;continue}try{let f=await this.cdpSession(p.webSocketDebuggerUrl,async v=>{let _=(await v("Page.getFrameTree",{}))?.frameTree?.frame,$=_?.id,q=De(_?.url||p.url);if(!$||q!==h)return"skipped";let j=S=>!S||!S.domReady||!S.isAntigravity||S.origin!==h?"skipped":S.domTag==="ipc"||S.domTag.startsWith("ipc:")||S.domTag===`sidecar:${this.instanceId}`?"already":"mount",k=await v("Runtime.evaluate",{expression:c,returnByValue:!0,awaitPromise:!1}),F=j(k?.result?.value);if(F!=="mount")return F;let N=(await v("Page.createIsolatedWorld",{frameId:$,worldName:"agy-stickers-isolated",grantUniveralAccess:!1}))?.executionContextId;if(typeof N!="number")return"skipped";let I=await v("Runtime.evaluate",{contextId:N,expression:c,returnByValue:!0,awaitPromise:!1}),w=j(I?.result?.value);return w!=="mount"?w:(this.allowedOrigins.add(h),(await v("Runtime.evaluate",{contextId:N,expression:u,returnByValue:!0,awaitPromise:!1}))?.exceptionDetails?"skipped":"mounted")});f==="mounted"?o++:f==="already"?i++:l++}catch{l++}}return{connected:!0,port:e,source:t,totalPages:s.length,mountedNow:o,alreadyMounted:i,skipped:l}}startPolling(e=3e3){if(this.pollTimer)return;let t=!1,r=async()=>{if(!t){t=!0;try{await this.syncOnce()}catch{}finally{t=!1}}};r(),this.pollTimer=setInterval(r,Math.max(1e3,Number(e)||3e3)),typeof this.pollTimer.unref=="function"&&this.pollTimer.unref()}async stop(){if(this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this._releaseLease(),this.server){let e=this.server;this.server=null,await new Promise(t=>e.close(()=>t()))}}};if(rt(import.meta.url)){let n=process.argv.includes("--once"),e=new et;e.start().then(async()=>{if(n){let r=await e.syncOnce();console.log(JSON.stringify(r,null,2)),await e.stop();return}e.startPolling(3e3);let t=async()=>{await e.stop(),process.exit(0)};process.on("SIGINT",t),process.on("SIGTERM",t)}).catch(t=>{console.error(`[AGY Stickers Sidecar Error] ${t.message}`),process.exit(1)})}export{et as SidecarController};
