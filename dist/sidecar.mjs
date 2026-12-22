import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
import Ge from"node:crypto";import se from"node:fs";import vn from"node:http";import He from"node:path";var ct="1.2.1";import lt from"node:crypto";import J from"node:fs";import dt from"node:path";function ut(r){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,r)}function jt(r){if(!Number.isInteger(r)||r<=0)return!1;try{return process.kill(r,0),!0}catch(e){return e?.code==="EPERM"}}function le(r,e,{maxRetries:t=10,retryBaseMs:s=35}={}){J.mkdirSync(dt.dirname(r),{recursive:!0});let n=`${r}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;J.writeFileSync(n,e);let o=Math.max(1,Number(t)||1),i=Math.max(5,Number(s)||35),l=null;for(let a=0;a<o;a++)try{J.renameSync(n,r),l=null;break}catch(u){if(l=u,u&&(u.code==="EPERM"||u.code==="EBUSY"||u.code==="EACCES")){ut(i*(a+1));continue}break}if(l){try{J.unlinkSync(n)}catch{}throw l}}function Ut(r){let e=String(r||""),t=e.indexOf(`
`);if(t<0)return{complete:!1,ownerPid:0};let s=e.slice(0,t).replace(/\r$/,""),n=Number.parseInt(s,10),o=/^\d+$/.test(s)&&Number.isInteger(n)&&n>0;return{complete:o&&e.split(`
`).length>=3,ownerPid:o?n:0}}function ft(r,e){let t=Buffer.from(e,"utf8"),s=J.writeSync(r,t,0,t.length);if(s!==t.length){let n=new Error(`Short lock write (${s}/${t.length} bytes)`);throw n.code="ESHORTWRITE",n}}function ht(r){let e=J.statSync(r),t=Date.now()-e.mtimeMs,s;try{s=J.readFileSync(r,"utf8")}catch{return!1}let n=Ut(s),o=n.ownerPid>0,i=o&&jt(n.ownerPid),l=t>250||n.complete&&t<-1e3,a=o&&!i&&l,u=!o&&(t>15e3||t<-15e3);return a||u||!i&&t>12e4}function $t(r){let e=`${r}.gc`,t=null,s=`${process.pid}-${Date.now()}-${lt.randomBytes(3).toString("hex")}`;try{t=J.openSync(e,"wx");try{ft(t,`${s}
`)}catch{try{J.closeSync(t)}catch{}t=null;try{J.unlinkSync(e)}catch{}return!1}try{if(ht(r))return J.unlinkSync(r),!0}catch{}return!1}catch(n){if(n?.code==="EEXIST")try{let o=Date.now()-J.statSync(e).mtimeMs;(o>5e3||o<-5e3)&&J.unlinkSync(e)}catch{}return!1}finally{if(t!==null){try{J.closeSync(t)}catch{}t=null;try{J.readFileSync(e,"utf8").includes(s)&&J.unlinkSync(e)}catch{}}}}function de(r,e,{timeoutMs:t=8e3,retryMs:s=25}={}){J.mkdirSync(dt.dirname(r),{recursive:!0});let n=`${process.pid}-${Date.now()}-${lt.randomBytes(4).toString("hex")}`,o=Math.max(5,Number(s)||25),i=null,l=performance.now()+t;for(;i===null;){let a=null;try{a=J.openSync(r,"wx");try{ft(a,`${process.pid}
${Date.now()}
${n}
`)}catch(u){try{J.closeSync(a)}catch{}try{J.unlinkSync(r)}catch{}throw u}i=a}catch(u){if(u?.code!=="EEXIST")throw u;try{if(ht(r)&&$t(r))continue}catch{}if(performance.now()>l){let g=new Error("Library lock timed out; please retry");throw g.code="ELOCKTIMEOUT",g}ut(o)}}try{return e()}finally{try{J.closeSync(i)}catch{}try{J.readFileSync(r,"utf8").includes(n)&&J.unlinkSync(r)}catch{}}}import qe from"node:fs";import Ht from"node:path";import{fileURLToPath as zt}from"node:url";function pt(r){let e=Ht.resolve(String(r||""));try{return typeof qe.realpathSync.native=="function"?qe.realpathSync.native(e):qe.realpathSync(e)}catch{return e}}function Gt(r,e){let t=pt(r),s=pt(e);return process.platform==="win32"?t.toLowerCase()===s.toLowerCase():t===s}function gt(r,e=process.argv[1]){return e?Gt(e,zt(r)):!1}import Ue from"node:crypto";import O from"node:fs";import sn from"node:os";import z from"node:path";import{pathToFileURL as on}from"node:url";var Ve=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],De=new Map;for(let r of Ve){De.set(r.key.toLowerCase(),r.key),De.set(r.en.toLowerCase(),r.key);for(let e of r.aliases)De.set(e.toLowerCase(),r.key)}function Re(r){let e=String(r||"").trim().toLowerCase();return!e||e==="auto"?"auto":e.startsWith("zh")?"zh":"en"}function mt(r){let e=Re(r);if(e!=="auto")return e;let t=Re(process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let s=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(s){let n=s.toLowerCase();if(n.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(n)&&!n.startsWith("c.")&&n!=="c"&&n!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}function Ne(r){let e=String(r||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();return e?De.get(e.toLowerCase())||e.slice(0,40):"\u65E5\u5E38\u53CD\u5E94"}var zn=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([r,e,t])=>({envName:`${r}_API_KEY`,provider:e,defaultBaseUrl:t,baseUrlEnv:`${r}_BASE_URL`,modelEnv:`${r}_MODEL`}));import Wt from"node:fs";import yt from"node:path";var xt=1,Kt="usage-state.json",qt=".usage.lock";var St=24;var Vn=7200*1e3,Yn=10080*60*1e3,wt=Object.freeze(["boost","normal","dampen","manual_only"]),Vt=Object.freeze(["relaxed","balanced","strict"]),Jn=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),Xn=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),Zn=Object.freeze({relaxed:10,balanced:8,strict:4});function Ee(r){let e=String(r||"").trim().toLowerCase();return wt.includes(e)?e:"normal"}function Fe(r){return wt.includes(String(r||"").trim().toLowerCase())}function kt(r){let e=String(r||"").trim().toLowerCase();return Vt.includes(e)?e:"balanced"}function be(){return{schemaVersion:xt,globalTau:0,totalExp:0,items:{},sessions:{}}}var Yt=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function ge(r,e=1/0){let t=Number(r);return!Number.isFinite(t)||t<=0?0:Math.min(e,t)}function Jt(r,e=0){let t=ge(e);if(!r||typeof r!="object"||Array.isArray(r))return{fSent:0,fExp:0,fEcho:0,lastTau:t,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let s=Number(r.lastTau),n=Number(r.lastSentTau);return{fSent:ge(r.fSent,4.5),fExp:ge(r.fExp,3),fEcho:ge(r.fEcho,2),lastTau:r.lastTau===void 0?t:Number.isFinite(s)&&s>=0?s:t,lastTs:ge(r.lastTs),lastSentTau:Number.isFinite(n)&&n>=0?n:-1,lastSentTs:ge(r.lastSentTs),expTotal:ge(r.expTotal),userSent:ge(r.userSent),aiSentTotal:ge(r.aiSentTotal),muteUntilMs:ge(r.muteUntilMs)}}function Ye(r){return r===void 0||typeof r=="number"&&Number.isFinite(r)&&r>=0}function Xt(r){return r===void 0||typeof r=="number"&&Number.isFinite(r)&&r>=-1}var Zt=new Set(["__proto__","constructor","prototype"]);function bt(r){return typeof r=="string"&&r.length>0&&!Zt.has(r)}function Qt(r){if(!r||typeof r!="object"||Array.isArray(r))return be();let e=ge(r.globalTau),t=ge(r.totalExp),s={};if(r.items&&typeof r.items=="object"&&!Array.isArray(r.items))for(let[o,i]of Object.entries(r.items))bt(o)&&i&&typeof i=="object"&&!Array.isArray(i)&&(s[o]=Jt(i,e));let n={};if(r.sessions&&typeof r.sessions=="object"&&!Array.isArray(r.sessions))for(let[o,i]of Object.entries(r.sessions))bt(o)&&i&&typeof i=="object"&&!Array.isArray(i)&&(n[o]={...i});return{schemaVersion:xt,globalTau:e,totalExp:t,items:s,sessions:n}}function Et(r){return yt.join(r,Kt)}function en(r){return yt.join(r,qt)}function tn(r){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,r)}function nn(r){for(let e=0;e<3;e++)try{return{exists:!0,ioError:null,raw:Wt.readFileSync(r,"utf8")}}catch(t){if(t?.code==="ENOENT")return{exists:!1,ioError:null,raw:null};if(t&&(t.code==="EBUSY"||t.code==="EPERM"||t.code==="EACCES")&&e<2){tn(20*(e+1));continue}return{exists:!0,ioError:t,raw:null}}return{exists:!0,ioError:new Error("Unable to read usage-state.json"),raw:null}}function Je(r){let e=Et(r),t=nn(e);if(!t.exists)return{exists:!1,corrupted:!1,ioError:!1,state:be()};if(t.ioError)return{exists:!0,corrupted:!1,ioError:!0,error:t.ioError,state:be()};try{let s=JSON.parse(t.raw);if(!s||typeof s!="object"||Array.isArray(s))return{exists:!0,corrupted:!0,ioError:!1,state:be()};if(s.items!==void 0&&(typeof s.items!="object"||s.items===null||Array.isArray(s.items))||s.sessions!==void 0&&(typeof s.sessions!="object"||s.sessions===null||Array.isArray(s.sessions))||!Ye(s.globalTau)||!Ye(s.totalExp))return{exists:!0,corrupted:!0,ioError:!1,state:be()};if(s.items)for(let n of Object.values(s.items)){if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,ioError:!1,state:be()};for(let o of Yt)if(!Ye(n[o]))return{exists:!0,corrupted:!0,ioError:!1,state:be()};if(!Xt(n.lastSentTau))return{exists:!0,corrupted:!0,ioError:!1,state:be()}}return{exists:!0,corrupted:!1,ioError:!1,state:Qt(s)}}catch{return{exists:!0,corrupted:!0,ioError:!1,state:be()}}}function rn(r,e=St){if(!r||typeof r!="object")return;let t=Object.keys(r);if(t.length<=e)return;t.sort((n,o)=>(Number(r[n]?.ts)||0)-(Number(r[o]?.ts)||0));let s=t.length-e;for(let n=0;n<s;n++)delete r[t[n]]}function Me(r,e,{timeoutMs:t=400,resetOnCorrupt:s=!1}={}){let n=Et(r),o=e===null,i=o?null:e instanceof Set?e:new Set(e||[]),l=en(r);try{return de(l,()=>{let a=Je(r);if(!a.exists)return{pruned:0,sessionPruned:0,resetCorrupted:!1};if(a.ioError)return{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedIoError:!0};if(a.corrupted)return s?(le(n,JSON.stringify(be())),{pruned:0,sessionPruned:0,resetCorrupted:!0}):{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedCorrupted:!0};if(o)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let u=a.state,g=0;for(let T of Object.keys(u.items||{}))i.has(T)||(delete u.items[T],g++);let p=!1,f=0;for(let T of Object.values(u.sessions||{}))if(!(!T||typeof T!="object")){for(let w of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(T[w])){let C=T[w].filter(L=>i.has(L));C.length!==T[w].length&&(f+=T[w].length-C.length,T[w]=C,p=!0)}}return(g>0||p)&&(rn(u.sessions,St),le(n,JSON.stringify(u))),{pruned:g,sessionPruned:f,resetCorrupted:!1}},{timeoutMs:t,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var Ct=1,vt=8*1024*1024,cr=64*1024*1024;var an=80;var Xe=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function Le(r,e){let t=String(r??"");return t.length<=e?t:Array.from(t).slice(0,e).join("")}function Ze(r){if(!r||typeof r!="object"||Array.isArray(r))return{};let e={},t=n=>Le(String(n??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),32),s=0;for(let[n,o]of Object.entries(r)){if(s>=64)break;let i=Le(String(n??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),48);if(!(!i||i==="__proto__"||i==="constructor"||i==="prototype")){if(Array.isArray(o))if(o.some(l=>Array.isArray(l))){let l=[];for(let a of o){if(l.length>=8)break;if(!Array.isArray(a))continue;let u=[];for(let g of a){if(u.length>=12)break;let p=t(g);p&&!u.includes(p)&&u.push(p)}u.length>0&&l.push(u)}l.length>0&&(e[i]=l,s++)}else{let l=[];for(let a of o){if(l.length>=24)break;let u=t(a);u&&!l.includes(u)&&l.push(u)}l.length>0&&(e[i]=l,s++)}else if(typeof o=="string"){let l=o.split(/[,，、\s]+/).map(t).filter(Boolean).slice(0,24);l.length>0&&(e[i]=Array.from(new Set(l)),s++)}}}return e}var cn={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},ln=Buffer.from([137,80,78,71,13,10,26,10]);function Ae(r){return String(r??"").trim().replace(/^:+|:+$/g,"")}function At(r){return r.endsWith(".tmp")||r.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(r)}function tt(r){let e=r||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||z.join(sn.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return z.resolve(e)}function Qe(r){return!Buffer.isBuffer(r)||r.length<12?null:r.subarray(0,8).equals(ln)?"png":r[0]===255&&r[1]===216&&r[2]===255?"jpg":r[0]===71&&r[1]===73&&r[2]===70&&r[3]===56&&(r[4]===55||r[4]===57)&&r[5]===97?"gif":r.toString("ascii",0,4)==="RIFF"&&r.toString("ascii",8,12)==="WEBP"?"webp":null}function dn(r){return cn[r]||"application/octet-stream"}function _e(r){let e=Ae(r).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!e)throw new Error("Sticker name cannot be empty");return e.length>32?Le(e,32).trim():e}var un=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function je(r,{stripFormatNoise:e=!1}={}){let t=Le(String(r??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim(),500);if(!e||!t)return t;let s=t.split(/[\s,，、/+|]+/).filter(n=>n&&!un.test(n));return s.length>0?s.join(" "):t}var fn=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function Pe(r,{stripPlaceholders:e=!1}={}){let t=Le(String(r??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),an);return e&&fn.test(t)?"":t}function hn(r){let e=String(r||"").trim().toLowerCase();return e==="high"||e==="edgy"||e==="safe"?e:"safe"}function pn(r){let e=hn(r);return e==="high"?"manual_only":e==="edgy"?"dampen":"normal"}function Tt(r){return Ue.createHash("sha256").update(r).digest("hex")}function et(r,e){let t=_e(e);if(!r(t.toLowerCase()))return t;for(let s=2;s<1e4;s++){let n=`_${s}`,o=Le(t,Math.max(1,32-n.length)).trim()+n;if(!r(o.toLowerCase()))return o}return`stk_${Ue.randomBytes(4).toString("hex")}`}var $e=class{constructor(e,{createDirs:t=!0}={}){this.dataDir=tt(e),this.indexPath=z.join(this.dataDir,"library.json"),this.fingerprintsPath=z.join(this.dataDir,"fingerprints.json"),this.mediaDir=z.join(this.dataDir,"media"),this.batchesDir=z.join(this.dataDir,"batches"),this.exportsDir=z.join(this.dataDir,"exports"),this.lockPath=z.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,t&&this._ensureDirs()}_ensureDirs(){O.mkdirSync(this.mediaDir,{recursive:!0}),O.mkdirSync(this.batchesDir,{recursive:!0}),O.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:Ct,updatedAt:new Date().toISOString(),prefs:{...Xe,customAliases:{}},stickers:[]}}getPrefs({fresh:e=!1}={}){let t=this.readIndex({fresh:e}).prefs||{};return{...Xe,...t,customAliases:Ze(t.customAliases)}}savePrefs(e={}){return de(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=Ze(t.prefs?.customAliases),n={...Xe,...t.prefs||{},...e};return e.lang!==void 0&&(n.lang=Re(e.lang)),e.autoTagGuided!==void 0&&(n.autoTagGuided=!!e.autoTagGuided),e.aiCooldownLevel!==void 0&&(n.aiCooldownLevel=kt(e.aiCooldownLevel)),n.customAliases=e.customAliases!==void 0?Ze(e.customAliases):s,t.prefs=n,this._writeIndex(t),t.prefs})}_rebuildCache(e,t=-1,s=-1){let n=new Map,o=new Map,i=new Map,l={},a=0,u=0,g=0,p=0;for(let f of e.stickers)n.set(f.id,f),o.set(f.name,f),f.hash&&!i.has(f.hash)&&i.set(f.hash,f),l[f.category]=(l[f.category]||0)+1,f.animated&&a++,f.annotated&&u++,f.pendingTag&&!f.annotated&&g++,f.pinned&&p++;return this._cache={checkedAt:Date.now(),mtimeMs:t,size:s,doc:e,byId:n,byName:o,byHash:i,stats:{total:e.stickers.length,animated:a,annotated:u,pendingTag:g,pinned:p,categories:l}},this._cache}_loadCache(e=!1){let t=Date.now();if(!e&&this._cache&&t-this._cache.checkedAt<100)return this._cache;let s;try{s=O.statSync(this.indexPath)}catch(o){if(o&&o.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${o?.code||o?.message}); refusing to overwrite existing data`)}if(!e&&this._cache&&this._cache.mtimeMs===s.mtimeMs&&this._cache.size===s.size)return this._cache.checkedAt=t,this._cache;let n;try{n=JSON.parse(O.readFileSync(this.indexPath,"utf8"))}catch(o){throw new Error(`Corrupted or unreadable library.json (${o?.message||o}); refusing to overwrite existing data`)}if(!n||!Array.isArray(n.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(n,s.mtimeMs,s.size)}readIndex({fresh:e=!1}={}){return this._loadCache(e).doc}_writeIndex(e){e.schemaVersion=Ct,e.updatedAt=new Date().toISOString();let t=JSON.stringify(e,null,2);try{le(this.indexPath,t)}catch(o){throw this._cache=null,o}let s=Date.now(),n=Buffer.byteLength(t,"utf8");try{let o=O.statSync(this.indexPath);s=o.mtimeMs,n=o.size}catch{}this._rebuildCache(e,s,n)}readFingerprints(){if(!O.existsSync(this.fingerprintsPath))return{};try{let e=JSON.parse(O.readFileSync(this.fingerprintsPath,"utf8"));return e&&typeof e=="object"?e:{}}catch{return{}}}writeFingerprints(e){let t={};for(let[s,n]of Object.entries(e||{})){if(!n||typeof n!="object")continue;let o={};for(let[i,l]of Object.entries(n))i.startsWith("_")||(o[i]=l);t[s]=o}le(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(e){let t=String(e?.hash||""),s=String(e?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(t)||!["png","jpg","gif","webp"].includes(s))throw new Error(`Invalid sticker media reference: "${e?.id||e?.name||"unknown"}"`);return`${t}.${s}`}mediaPathFor(e){let t=z.resolve(this.mediaDir,this._safeMediaFilename(e)),s=z.relative(this.mediaDir,t);if(!s||s.startsWith("..")||z.isAbsolute(s))throw new Error("Sticker media path escapes media directory");return t}mediaUriFor(e){return on(this.mediaPathFor(e)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(e){return`![](${this.mediaUriFor(e)})`}listAll({fresh:e=!1}={}){return this._loadCache(e).doc.stickers}getById(e,{fresh:t=!1}={}){let s=this._loadCache(t).byId.get(e)||null;return s||t?s:this._loadCache(!0).byId.get(e)||null}getByName(e,{fresh:t=!1}={}){let s=Ae(e),n=this._loadCache(t).byName.get(s)||null;return n||t?n:this._loadCache(!0).byName.get(s)||null}getByHash(e){return this._loadCache().byHash.get(e)||null}readMediaBytes(e){let t=this.mediaPathFor(e);if(!O.existsSync(t))throw new Error(`Local media file not found: ${e.name}`);return O.readFileSync(t)}_evictMediaLru(e){let t=this._mediaLru.get(e);t!==void 0&&(this._mediaLru.delete(e),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-t.length))}_cleanupOrphanMedia(e,t,s=null){if(t.length===0)return!1;let n=new Set(e.map(a=>`${a.hash}.${a.ext}`)),o=new Set(e.map(a=>a.hash)),i=s||this.readFingerprints(),l=!1;for(let a of t){let u="";try{u=this._safeMediaFilename(a)}catch{continue}if(!n.has(u)){this._evictMediaLru(u);try{O.unlinkSync(this.mediaPathFor(a))}catch{}}a.hash&&!o.has(a.hash)&&i[a.hash]&&(delete i[a.hash],l=!0)}if(!s&&l)try{this.writeFingerprints(i)}catch{}return l}readMediaDataUrl(e){let t=`${e.hash}.${e.ext}`,s=this._mediaLru.get(t);if(s)return this._mediaLru.delete(t),this._mediaLru.set(t,s),s;let n=this.readMediaBytes(e),o=`data:${dn(e.ext)};base64,${n.toString("base64")}`,i=o.length,l=32*1024*1024;if(i<4*1024*1024){for(;(this._mediaLruBytes+i>l||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(t,o),this._mediaLruBytes+=i}return o}toPublicDetail(e){let t=this.mediaUriFor(e);return{id:e.id,name:e.name,category:e.category,keywords:e.keywords,lore:e.lore||"",ext:e.ext,animated:!!e.animated,width:e.width||0,height:e.height||0,annotated:!!e.annotated,pendingTag:!!e.pendingTag,pinned:!!e.pinned,aiPolicy:Ee(e.aiPolicy),useCount:Number(e.useCount||0),token:`:${e.name}:`,original:t,reply:`![](${t})`}}_allocateUniqueName(e,t,s=null){let n=new Set(e.filter(o=>o.id!==s).map(o=>o.name.toLowerCase()));return et(o=>n.has(o),t)}addSticker(e){let t=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...e}]);if(t.errors.length>0)throw new Error(t.errors[0]);return t.added.length>0?{added:!0,duplicate:!1,sticker:t.added[0]}:{added:!1,duplicate:!0,sticker:t.duplicates[0]}}addStickersBatch(e){return!Array.isArray(e)||e.length===0?{added:[],duplicates:[],errors:[]}:de(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=new Map,n=new Set,o=new Map;for(let w of t.stickers)s.set(w.name.toLowerCase(),w),n.add(w.id),w.hash&&!o.has(w.hash)&&o.set(w.hash,w);let i=this.readFingerprints(),l=!1,a=[],u=[],g=[],p=new Date().toISOString();for(let w of e)try{let{name:C,category:L="\u65E5\u5E38\u53CD\u5E94",keywords:Z="",lore:j="",aiPolicy:E,buffer:N,meta:R={},annotated:P=!1,pendingTag:Y=!1,dedupeByHash:B=!0,autoRename:x=!0}=w;if(!Buffer.isBuffer(N)||N.length===0)throw new Error("Image buffer is empty");if(N.length>vt)throw new Error(`Sticker exceeds maximum size of ${Math.round(vt/1024/1024)} MiB`);let F=R.ext||Qe(N);if(!F)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let m=w.hash||Tt(N);if(B&&o.has(m)){u.push(o.get(m));continue}let A=_e(C||(x?`sticker_${m.slice(0,6)}`:"")),G=s.get(A.toLowerCase());if(G){if(!x){if(G.hash===m){u.push(G);continue}throw new Error(`Sticker name "${A}" already exists`)}A=et(he=>s.has(he),A)}let D=z.join(this.mediaDir,`${m}.${F}`);O.existsSync(D)||le(D,N);let te=`stk_${m.slice(0,12)}`;n.has(te)&&(te=`stk_${m.slice(0,8)}_${Ue.randomBytes(2).toString("hex")}`);let re=Pe(j),ue=E!==void 0&&Fe(E)?Ee(E):"normal",Q={id:te,name:A,category:Ne(L||"\u65E5\u5E38\u53CD\u5E94"),keywords:je(Z),...re?{lore:re}:{},...ue!=="normal"?{aiPolicy:ue}:{},hash:m,dhash:R.dhash||null,ext:F,animated:!!(R.animated??F==="gif"),width:Number(R.width||0),height:Number(R.height||0),bytes:N.length,annotated:!!P,pendingTag:!!Y,pinned:!1,useCount:0,createdAt:p,updatedAt:p};t.stickers.push(Q),s.set(A.toLowerCase(),Q),n.add(te),o.set(m,Q),a.push(Q),R.fingerprint&&(i[m]=R.fingerprint,l=!0)}catch(C){g.push(C.message)}let f=[],T=[];if(a.length>0){let w=new Set(a.map(L=>L.id)),C=[];for(let L of t.stickers)L.isStarter&&!L.pinned&&!L.annotated&&!w.has(L.id)?f.push(L):C.push(L);f.length>0&&(t.stickers=C),this._writeIndex(t),this._cleanupOrphanMedia(t.stickers,f,i)&&(l=!0),f.length>0&&Me(this.dataDir,new Set(t.stickers.map(L=>L.id)))}if(l)try{this.writeFingerprints(i)}catch(w){T.push(`Failed to persist fingerprints cache: ${w?.message||w}`)}return{added:a,duplicates:u,errors:g,...T.length>0?{warnings:T}:{},removedStarter:f.length}})}_findByKey(e,t){return e.find(s=>s.id===t)||e.find(s=>s.name===t)||null}updateSticker(e,{newName:t,category:s,keywords:n,lore:o,annotated:i,pendingTag:l,aiPolicy:a,promoteAnnotatedOnMetaDiff:u=!1}={}){return de(this.lockPath,()=>{let g=this.readIndex({fresh:!0}),p=Ae(e),f=this._findByKey(g.stickers,p);if(!f)throw new Error(`Sticker not found: "${p}"`);let T=f.name;if(a!==void 0&&!Fe(a))throw new Error(`Invalid aiPolicy: "${a}"`);let w=f.name;if(t!==void 0&&String(t).trim()&&(w=_e(t),w.toLowerCase()!==f.name.toLowerCase()&&g.stickers.some(G=>G.id!==f.id&&G.name.toLowerCase()===w.toLowerCase())))throw new Error(`Sticker name "${w}" already exists`);let C=w!==f.name,L=s!==void 0?Ne(s):f.category,Z=s!==void 0&&L!==Ne(f.category||"\u65E5\u5E38\u53CD\u5E94"),j=n!==void 0?je(n):f.keywords,E=n!==void 0&&j!==je(f.keywords||""),N=o!==void 0?Pe(o):void 0,R=o!==void 0&&N!==Pe(f.lore||""),P=a!==void 0&&Ee(a)!==Ee(f.aiPolicy),Y=C||Z||E||R,B=t!==void 0||s!==void 0||n!==void 0||o!==void 0,x=u?B&&(Y||!P):B,F=o!==void 0?N:Pe(f.lore||""),m=!!f.pendingTag&&!f.annotated&&i===void 0&&l===void 0&&!j&&(n===void 0&&o===void 0||!F&&C&&!Z&&!E&&!R);if(f.name=w,f.category=L,f.keywords=j,o!==void 0&&(N?f.lore=N:delete f.lore),a!==void 0){let G=Ee(a);G==="normal"?delete f.aiPolicy:f.aiPolicy=G}let A=i!==void 0?!!i:x&&!m?!0:void 0;return A!==void 0&&(f.annotated=A),l!==void 0?f.pendingTag=!!l:!m&&x&&(j.length>0||A===!0)&&(f.pendingTag=!1),f.updatedAt=new Date().toISOString(),this._writeIndex(g),{oldName:T,sticker:f}})}applyBatchTags(e,{markAnnotated:t=!1,onlyPending:s=!1,expectedUpdatedAt:n=null}={}){return!Array.isArray(e)||e.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:de(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=0,l=[],a={manual_only:[],dampen:[]};for(let u of e){let g=Ae(u?.id||u?.name),p=this._findByKey(o.stickers,g);if(!p){l.push(`Sticker not found: ${g}`);continue}if(!(s&&(!p.pendingTag||p.annotated||n&&Object.prototype.hasOwnProperty.call(n,p.id)&&(p.updatedAt||"")!==n[p.id])))try{let f=u.name&&String(u.name).trim()?_e(u.name):"",T=u.keywords!==void 0?je(u.keywords,{stripFormatNoise:!t}):void 0;if(s&&(!f||!T)){l.push(`${g}: missing required name or keywords`);continue}if(f&&(p.name=this._allocateUniqueName(o.stickers,f,p.id)),u.category&&String(u.category).trim()&&(p.category=Ne(u.category)),T!==void 0&&(p.keywords=T),u.lore!==void 0){let w=Pe(u.lore,{stripPlaceholders:!t});w?p.lore=w:t&&delete p.lore}if(!p.annotated||t){let w=u.aiPolicy??u.ai_policy,C=N=>N==="manual_only"?3:N==="dampen"?2:N==="boost"?0:1,L=w!==void 0&&Fe(w),Z=L?Ee(w):"normal",j=u.risk!==void 0?pn(u.risk):"normal",E=Ee(p.aiPolicy);if(t)L?Z==="normal"?delete p.aiPolicy:p.aiPolicy=Z:!p.aiPolicy&&(j==="manual_only"||j==="dampen")&&(p.aiPolicy=j,a[j].push({id:p.id,name:p.name,lore:p.lore||""}));else{let N=C(j)>=C(Z)?j:Z;(N==="manual_only"||N==="dampen")&&C(N)>C(E)&&(p.aiPolicy=N,a[N].push({id:p.id,name:p.name,lore:p.lore||""}))}}p.pendingTag=!1,t&&(p.annotated=!0),p.updatedAt=new Date().toISOString(),i++}catch(f){l.push(`${g}: ${f.message}`)}}return i>0&&this._writeIndex(o),{updated:i,errors:l,safetyProtected:a}})}togglePin(e){return de(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=Ae(e),n=this._findByKey(t.stickers,s);if(!n)throw new Error(`Sticker not found: "${s}"`);return n.pinned=!n.pinned,n.updatedAt=new Date().toISOString(),this._writeIndex(t),n})}recordUsage(e,{defer:t=!1}={}){let s=Ae(e);if(t){let n=this.getById(s)||this.getByName(s);return n?(n.useCount=(n.useCount||0)+1,n.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(n.id,(this._pendingUsage.get(n.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),n):null}return de(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),o=this._findByKey(n.stickers,s);return o?(o.useCount=(o.useCount||0)+1,o.lastUsedAt=new Date().toISOString(),this._writeIndex(n),o):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let e=new Map(this._pendingUsage);this._pendingUsage.clear();try{de(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=!1,n=new Date().toISOString();for(let[o,i]of e){let l=t.stickers.find(a=>a.id===o);l&&(l.useCount=(l.useCount||0)+i,l.lastUsedAt=n,s=!0)}s&&this._writeIndex(t)})}catch{}}deleteSticker(e,{strictId:t=!1}={}){return de(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),n=t?String(e??"").trim():Ae(e),o=t?s.stickers.find(a=>a.id===n)||null:this._findByKey(s.stickers,n),i=o?s.stickers.indexOf(o):-1;if(i===-1)throw new Error(`Sticker not found: "${n}"`);let[l]=s.stickers.splice(i,1);return this._writeIndex(s),this._cleanupOrphanMedia(s.stickers,[l]),Me(this.dataDir,new Set(s.stickers.map(a=>a.id))),l})}deleteStickersBatch({ids:e=[],clearAll:t=!1}={}){let s=t===!0,n=s?null:new Set((Array.isArray(e)?e:[]).map(o=>String(o??"").trim()).filter(Boolean));return!s&&n.size===0?{deletedCount:0,deletedIds:[]}:de(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=[],l=[];for(let a of o.stickers)s||n.has(a.id)?i.push(a):l.push(a);return i.length===0?{deletedCount:0,deletedIds:[]}:(o.stickers=l,this._writeIndex(o),this._cleanupOrphanMedia(l,i),Me(this.dataDir,new Set(l.map(a=>a.id))),{deletedCount:i.length,deletedIds:i.map(a=>a.id)})})}stats(){let e=this._loadCache().stats;return{...e,categories:{...e.categories}}}doctor({repair:e=!1}={}){let t=process.platform==="win32"||process.platform==="darwin",s=i=>t?String(i||"").toLowerCase():String(i||""),n=()=>{let i=O.existsSync(this.indexPath),l=O.existsSync(this.mediaDir),a=O.existsSync(this.fingerprintsPath),u=O.existsSync(this.batchesDir),g=Je(this.dataDir),p=g.exists;if(!i&&!l&&!a&&!u&&!p)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let f=[],T=new Map;if(l)for(let S of O.readdirSync(this.mediaDir)){if(At(S))continue;let oe=z.join(this.mediaDir,S);try{if(O.statSync(oe).isFile()){f.push(S);let ie=S.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(ie){let pe=ie[1].toLowerCase();T.has(pe)||T.set(pe,[]),T.get(pe).push(S)}}}catch{}}let w=!1,C=null;if(i)try{C=this.readIndex({fresh:!0})}catch{w=!0}let L=!i&&f.length>0,Z=C&&Array.isArray(C.stickers)?C.stickers:[],j=[],E=[],N=[],R=[],P=[],Y=[],B=new Set,x=new Set;if(!w&&!L)for(let S of Z){let oe="",ie=!1;try{oe=this._safeMediaFilename(S),ie=O.existsSync(z.join(this.mediaDir,oe))}catch{ie=!1}let pe=null,Te=null;if(!ie&&typeof S?.hash=="string"&&/^[a-f0-9]{64}$/i.test(S.hash)){let ve=T.get(S.hash.toLowerCase())||[];for(let we of ve)try{let ke=Qe(O.readFileSync(z.join(this.mediaDir,we))),d=z.extname(we).slice(1).toLowerCase();if(ke&&ke===d){pe=d,Te=we,ie=!0,E.push({id:S.id||"",name:S.name||"",hash:S.hash,oldExt:S.ext||"",actualExt:d});break}}catch{}}if(!ie){j.push({id:S.id||"",name:S.name||"",hash:S.hash||"",ext:S.ext||""});continue}Y.push(pe?{...S,hash:S.hash.toLowerCase(),ext:pe,_repairedExt:!0,_actualFile:Te,_origRecord:S}:S);let me=String(S.id||"").trim();!me||B.has(me)?R.push({id:me,name:S.name||""}):B.add(me);let xe=String(S.name||""),Se="",W=!1;try{Se=_e(xe),W=!!xe&&Se===xe}catch{Se="",W=!1}if(W||P.push({id:me,name:xe}),Se){let ve=Se.toLowerCase();x.has(ve)?N.push({id:me,name:xe}):x.add(ve)}}let F=new Set,m=new Set;for(let S of Y){try{F.add(s(this._safeMediaFilename(S)))}catch{}S._actualFile&&F.add(s(S._actualFile)),S.hash&&m.add(String(S.hash).toLowerCase())}let A=w||L?[]:f.filter(S=>!F.has(s(S))),G=!1,D={};if(a)try{let S=JSON.parse(O.readFileSync(this.fingerprintsPath,"utf8"));S&&typeof S=="object"&&!Array.isArray(S)?D=S:G=!0}catch{G=!0}let te=w||L||G?[]:Object.keys(D).filter(S=>!m.has(S)),re=w||L||G?[]:Object.entries(D).filter(([S,oe])=>m.has(S)&&oe&&typeof oe=="object"&&Object.keys(oe).some(ie=>ie.startsWith("_"))).map(([S])=>S),ue=[];if(u)for(let S of O.readdirSync(this.batchesDir)){let oe=z.join(this.batchesDir,S);try{O.statSync(oe).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(png|jpg|webp)$/i.test(S)||S.endsWith(".tmp"))&&ue.push(S)}catch{}}let Q=p&&g.corrupted&&!g.ioError,he=new Set(Y.map(S=>S.id)),Be=w||L||!p||Q||g.ioError?[]:Object.keys(g.state.items||{}).filter(S=>!he.has(S)),Ce={corruptedIndex:w,missingIndexWithMedia:L,corruptedFingerprints:G,corruptedUsageState:Q,missingMedia:j,extMismatches:E,orphanMedia:A,staleFingerprints:te,bloatedFingerprints:re,staleUsageItems:Be,duplicateNames:N,duplicateIds:R,invalidNames:P,staleBatches:ue},ye=(w?1:0)+(L?1:0)+(G?1:0)+(Q?1:0)+j.length+E.length+A.length+te.length+re.length+Be.length+N.length+R.length+P.length+ue.length;return{empty:!1,doc:C,hasIndex:i,corruptedIndex:w,missingIndexWithMedia:L,corruptedFingerprints:G,corruptedUsageState:Q,stickers:Z,keptStickers:Y,fps:D,issues:Ce,issueCount:ye}},o=()=>{let i=n(),l={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(i.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:i.issues,repairedCounts:l,backupPath:null};let a=null,u=null,g=!1;if(e&&i.issueCount>0){let{doc:f,hasIndex:T,corruptedIndex:w,missingIndexWithMedia:C,corruptedFingerprints:L,keptStickers:Z,fps:j,issues:E}=i;if(!w&&!C){if((E.missingMedia.length>0||E.extMismatches.length>0||E.duplicateIds.length>0||E.invalidNames.length>0||E.duplicateNames.length>0)&&f){if(T){let B=new Date().toISOString().replace(/[:.]/g,"-");a=z.join(this.dataDir,`library.json.bak.${B}`),le(a,O.readFileSync(this.indexPath))}let R=new Set,P=new Set,Y=[];for(let B of Z){let x={...B},F=x._actualFile||null,m=x._origRecord||null,A=!!x._repairedExt;if(delete x._repairedExt,delete x._actualFile,delete x._origRecord,F){let re=`${x.hash}.${x.ext}`;if(F!==re){let ue=z.join(this.mediaDir,F),Q=z.join(this.mediaDir,re);if(!O.existsSync(Q))try{O.renameSync(ue,Q),this._evictMediaLru(F)}catch{let he=m?{...m}:{...x};he.id&&R.add(String(he.id).trim()),he.name&&P.add(String(he.name).toLowerCase()),Y.push(he);continue}}}let G=String(x.id||"").trim();(!G||R.has(G))&&(x.id=`stk_${Ue.randomBytes(6).toString("hex")}`,A=!0),R.add(x.id);let D="";try{D=_e(x.name||"")}catch{D=`sticker_${x.id.slice(-6)}`}let te=et(re=>P.has(re),D);P.add(te.toLowerCase()),te!==x.name&&(x.name=te,A=!0),A&&(x.updatedAt=new Date().toISOString(),l.fixedMetadata++),Y.push(x)}l.removedBrokenEntries=E.missingMedia.length,f.stickers=Y,this._writeIndex(f),g=!0}if(E.orphanMedia.length>0){let R=new Date().toISOString().replace(/[:.]/g,"-");u=z.join(this.dataDir,`orphan_media.bak.${R}`),O.mkdirSync(u,{recursive:!0});for(let P of E.orphanMedia){let Y=z.join(this.mediaDir,P),B=z.join(u,P);try{try{O.renameSync(Y,B)}catch{O.copyFileSync(Y,B),O.unlinkSync(Y)}this._evictMediaLru(P),l.removedOrphanMedia++,g=!0}catch{}}}if(L){let R=new Date().toISOString().replace(/[:.]/g,"-");try{le(z.join(this.dataDir,`fingerprints.json.bak.${R}`),O.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),l.resetCorruptedFingerprints=1,g=!0}else if(E.staleFingerprints.length>0||E.bloatedFingerprints.length>0){for(let R of E.staleFingerprints)delete j[R];this.writeFingerprints(j),l.prunedFingerprints=E.staleFingerprints.length,l.compactedFingerprints=E.bloatedFingerprints.length,g=!0}}if(E.corruptedUsageState||!w&&!C&&E.staleUsageItems.length>0){let N=w||C?null:new Set((f?f.stickers:Z).map(P=>P.id)),R=Me(this.dataDir,N,{resetOnCorrupt:!!E.corruptedUsageState});R.resetCorrupted&&(l.resetCorruptedUsageState=1,g=!0),R.pruned>0&&(l.prunedUsageItems=R.pruned,g=!0)}for(let N of E.staleBatches)try{O.unlinkSync(z.join(this.batchesDir,N)),l.cleanedBatches++,g=!0}catch{}}let p=e&&g?n():i;return{healthy:p.issueCount===0,hadIssues:i.issueCount>0,repaired:g,dataDir:this.dataDir,totalStickers:p.stickers.length,issueCount:p.issueCount,issues:p.issues,repairedCounts:l,backupPath:a,orphanBackupDir:u}};return e?(this._ensureDirs(),de(this.lockPath,o)):o()}_hasExistingMediaFiles(){if(!O.existsSync(this.mediaDir))return!1;try{for(let e of O.readdirSync(this.mediaDir))if(!At(e))try{if(O.statSync(z.join(this.mediaDir,e)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(e,{lang:t}={}){if(!e||O.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let s=mt(t),n=z.join(e,"assets","starter",s==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),o=z.join(e,"assets","starter","welcome_sticker.png"),i=O.existsSync(n)?n:o;return O.existsSync(i)?de(this.lockPath,()=>{if(O.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let l=O.readFileSync(i),a=Qe(l);if(!a)return!1;let u=Tt(l),g=z.join(this.mediaDir,`${u}.${a}`);O.existsSync(g)||le(g,l);let p=new Date().toISOString(),f=this._emptyIndex();return f.seededStarter=!0,f.stickers.push({id:`stk_${u.slice(0,12)}`,name:s==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:s==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:u,dhash:null,ext:a,animated:!1,width:256,height:256,bytes:l.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:p,updatedAt:p}),this._writeIndex(f),!0}):!1}};var _t=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|\bdon'?t cry\b(?!-)|\bdon'?t be sad\b(?!-)|\bit'?s okay\b(?!-)|\bit'?s ok\b(?!-)|\bcheer up\b(?!-))/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|(?<!不|没|怎么|哪|岂)可以(?=(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*(?:$|[，,。.!！;；、~\s]))(?![^，。！!;\n]{0,12}[吗呢吧么?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|(?<!-)\bok\b(?!-)|(?<!-)\bokay\b(?!-)|(?<!-)\bnice\b(?!-)|(?<!-)\bgood\b(?!-)(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b(?!-)|(?<!-)\bfixed\b(?!-)|(?<!-)\bworks\b(?!-))/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b(?!-)|(?<!-)\bfire\b(?!-)|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b(?!-)|\bcinema\b)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function Lt(r,e,t,s=5,n=null){if(!Array.isArray(e)||e.length===0)return null;let o=String(r||"").replace(/\u200B/g,""),i=o.trim();if(!i)return null;let l=o;if(o.includes("`")||o.includes("~")){let d=o.length,c=0,_="";for(;c<d;){if(c===0||o.charCodeAt(c-1)===10){let h=c;for(;h<d&&h-c<3&&o.charCodeAt(h)===32;)h++;let y=h<d?o.charCodeAt(h):-1;if(y===96||y===126){let k=0;for(;h+k<d&&o.charCodeAt(h+k)===y;)k++;if(k>=3){let M=o.indexOf(`
`,h+k),v=!0;if(y===96){let I=M===-1?d:M;for(let U=h+k;U<I;U++)if(o.charCodeAt(U)===96){v=!1;break}}if(v){let I=M===-1?d:M+1,U=-1;for(;I<d;){let q=o.indexOf(`
`,I),$=q===-1?d:q,K=I;for(;K<$&&K-I<3&&o.charCodeAt(K)===32;)K++;let X=0;for(;K+X<$&&o.charCodeAt(K+X)===y;)X++;let ne=K+X;for(;ne<$&&(o.charCodeAt(ne)===32||o.charCodeAt(ne)===9||o.charCodeAt(ne)===13);)ne++;if(X>=k&&ne===$){U=q===-1?d:q+1;break}I=q===-1?d:q+1}if(U===-1)return null;_+=" ",c=U;continue}}}}if(o.charCodeAt(c)===96){let h=0;for(;c+h<d&&o.charCodeAt(c+h)===96;)h++;let y=c+h,k=-1,M=!1;for(;y<d;){if(o.charCodeAt(y)===10){let v=y+1;for(;v<d&&(o.charCodeAt(v)===32||o.charCodeAt(v)===9||o.charCodeAt(v)===13);)v++;if(v<d&&o.charCodeAt(v)===10){M=!0;break}}if(o.charCodeAt(y)===96){let v=0;for(;y+v<d&&o.charCodeAt(y+v)===96;)v++;if(v===h){k=y+v;break}y+=v;continue}y++}if(k!==-1){_+=" ",c=k;continue}if(!M)return null;_+=o.slice(c,c+h),c+=h;continue}_+=o[c++]}l=_}let a=o.match(/:([^:\s\r\n`]{1,36})$/);if(a&&Array.from(a[1]).length<=18){let d=o.length-a[0].length,c=d>0?o[d-1]:"",_=o.lastIndexOf(`
`,d-1)+1,b=o.slice(_,d),h=d===0||/\s/.test(c)||c.charCodeAt(0)>127,y=/^[A-Za-z0-9_\u0080-\uFFFF]|^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(a[1]),M=b.replace(/:([^:\r\n]{1,64}):/g,(I,U)=>Array.from(U).length<=32?"":I).match(/:([^:\s\r\n][^:\r\n]{0,63})$/),v=d>0&&!/\s/.test(c)&&!!(M&&Array.from(M[1]).length<=32);if(h&&y&&!v){let I=a[1].toLowerCase(),U=[];for(let q=0;q<e.length;q++){let $=e[q],K=$._nameL??($.name||"").toLowerCase(),X=$._kwL??($.keywords||"").toLowerCase(),ne=$._loreL??($.lore||"").toLowerCase(),Ie=$._catL??($.category||"").toLowerCase(),H=0;K===I?H+=160:K.startsWith(I)?H+=95:K.includes(I)&&(H+=65),X.includes(I)&&(H+=32),ne&&ne.includes(I)&&(H+=26),Ie.includes(I)&&(H+=20),H>0&&(H+=$._boost??($.annotated?16:0)+($.pinned?14:0)+Math.min(8,$.useCount||0),U.push({score:H,sticker:$}))}return U.sort((q,$)=>$.score-q.score),U.length===0?null:{mode:"colon",trigger:a[0],replaceLen:a[0].length,items:U.slice(0,s).map(q=>q.sticker)}}}let u=l.trim();if(/[\r\n]/.test(i)||u.length<2||u.length>48||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(u))return null;let g=u.match(/:([^:\r\n]{1,64}):\s*$/);if(g&&Array.from(g[1]).length<=32)return null;let p=d=>d>=48&&d<=57||d>=97&&d<=122||d===95,f=d=>p(d)||d===45,T=d=>{for(let c=0;c<d.length;c++)if(d.charCodeAt(c)>127)return!1;return d.length>0},w=(d,c,_=!1)=>{let b=c.length;if(!d||!b||b>d.length)return-1;let h=p(c.charCodeAt(0)),y=c.charCodeAt(b-1),k=!1;if(p(y))if(_)k=!0;else if(!c.includes(" ")&&!c.includes("-"))k=b<=3;else{let v=0;for(let I=b-1;I>=0&&p(c.charCodeAt(I));I--)v++;k=v<=3}let M=0;for(;M<=d.length-b;){let v=d.indexOf(c,M);if(v<0)return-1;let I=!h||v===0||!p(d.charCodeAt(v-1)),U=!k||v+b>=d.length||!p(d.charCodeAt(v+b));if(I&&U)return v;M=v+1}return-1},C=(d,c)=>!d||!c?!1:T(c)?w(d,c)>=0?!0:c.includes(" ")?w(d,c.replace(/ /g,"-"))>=0:c.includes("-")?w(d,c.replace(/-/g," "))>=0:!1:d.includes(c),L=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/,Z=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)){0,3}\s+$/i,j=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,E=(d,c)=>{if(c<=0)return!1;let _=d.slice(Math.max(0,c-40),c);return _?Z.test(_)||L.test(_):!1},N=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),R=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),P=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),Y=u.replace(/:([^:\r\n]{1,64}):/g,(d,c)=>Array.from(c).length<=32?" ":d).trim();if(!Y)return null;let B=Y.split(/[\r\n，,。.!！;；、]+/).map(d=>d.trim()).filter(Boolean),x=B[B.length-1]||Y,F=x.replace(/^[\s"'“”‘’()（）\[\]【】~～]+|[?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),m=F.toLowerCase();if(!m||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(m)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(m)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(m)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(m))return null;let A=m.split(/\s+/).filter(Boolean),G=A[A.length-1]||m,D=G;for(;D.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(D);)D=D.slice(0,-1);let te=new Set,re=[],ue=Array.isArray(t)?t:[],Q=!1;for(let d=0;d<ue.length;d++){let c=ue[d];if(!c||!c.exclusive||!c.match)continue;if(c.match.exec(x)){Q=!0;for(let b=0;b<c.expand.length;b++){let h=String(c.expand[b]||"").toLowerCase();(h.length>=2||h.length===1&&h.charCodeAt(0)>127)&&te.add(h)}break}}if(!Q)for(let d=0;d<ue.length;d++){let c=ue[d];if(!c||c.exclusive||!c.match)continue;let _=c.match.exec(x);if(_&&!(!c.allowNegated&&E(x,_.index))){for(let b=0;b<c.expand.length;b++){let h=String(c.expand[b]||"").toLowerCase();(h.length>=2||h.length===1&&h.charCodeAt(0)>127)&&te.add(h)}if(Array.isArray(c.branches)&&c.branches.length>1)for(let b=0;b<c.branches.length;b++){let h=c.branches[b];if(Array.isArray(h)&&h.length>0){let y=[];for(let k=0;k<h.length;k++){let M=String(h[k]||"").toLowerCase();(M.length>=2||M.length===1&&M.charCodeAt(0)>127)&&y.push(M)}y.length>0&&re.push(y)}}}}if(!Q&&n&&typeof n=="object"&&!Array.isArray(n)){let d=Object.entries(n),c=Math.min(d.length,64);for(let _=0;_<c;_++){let b=String(d[_][0]||"").trim(),h=d[_][1];if(!b||!Array.isArray(h)||h.length===0)continue;let y=b.split("|").map(v=>v.trim().toLowerCase()).filter(Boolean),k=!1;for(let v=0;v<y.length;v++){let I=y[v];if(!I)continue;let U=-1;if(T(I)){let q=I.length,$=0;for(;$<=m.length-q;){let K=m.indexOf(I,$);if(K<0)break;let X=K===0||!f(m.charCodeAt(K-1)),ne=K+q>=m.length||!f(m.charCodeAt(K+q));if(X&&ne){U=K;break}$=K+1}}else U=m.indexOf(I);if(U>=0&&!E(m,U)){k=!0;break}}if(!k)continue;if(h.some(v=>Array.isArray(v))){let v=Math.min(h.length,8);for(let I=0;I<v;I++){let U=h[I];if(!Array.isArray(U))continue;let q=[],$=Math.min(U.length,12);for(let K=0;K<$;K++){let X=String(U[K]||"").trim().toLowerCase();(X.length>=2||X.length===1&&X.charCodeAt(0)>127)&&(q.push(X),te.add(X))}q.length>0&&re.push(q)}}else{let v=Math.min(h.length,24);for(let I=0;I<v;I++){let U=String(h[I]||"").trim().toLowerCase();(U.length>=2||U.length===1&&U.charCodeAt(0)>127)&&te.add(U)}}}}if(!Q&&te.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)\s+(?:(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(m)||/(?:^|[我你他她它咱这那也真都并还])(?:不是|并非)?(?:不怎么|不要|不太|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|难过|伤心|委屈|破防|急|慌|怕|累|困|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(D)))return null;let he=/(?:这样也?|那也?|这也?)?可以(?:[的了]?(?:吗|呢|吧|么)\s*[?？]*|\s*[?？]+)$/i.test(x),Be=he||!/可以(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*$/.test(F),Ce=d=>Be&&d==="\u53EF\u4EE5"||he&&/^(?:这样也?|那也?|这也?)?可以[的了]?$/.test(d),ye=new Set,S=d=>{let c=String(d||"").trim();c.length<2||c.length>24||Ce(c)||!c.includes(" ")&&(N.has(c)||R.has(c))||ye.add(c)};if(Q)m.length>=2&&m.length<=24&&S(m);else{if(m.length>=2&&m.length<=24&&S(m),A.length>=2){let d=[],c=0;for(let k=0;k<A.length;k++){let M=m.indexOf(A[k],c),v=M>=0?M:c;d.push(v),c=v+A[k].length}let _=-1;for(let k=Math.max(0,A.length-5);k<A.length;k++)j.test(A[k])&&(_=k);if(A.length>=3){let k=d[A.length-3];E(m,k)||S(A.slice(-3).join(" "))}let b=d[A.length-2];_!==A.length-3&&!E(m,b)&&S(A.slice(-2).join(" "));let h=A[A.length-1],y=d[A.length-1];h.length>=2&&_<0&&!E(m,y)&&S(h)}if(D!==G&&D.length>=2&&D.length<=24){let d=m.lastIndexOf(D);(d<0||!E(m,d))&&S(D)}if(/[^\x00-\x7f]/.test(G)){let d=/[a-z0-9_]{2,}/g,c;for(;(c=d.exec(G))!==null;)!N.has(c[0])&&!E(G,c.index)&&S(c[0])}}let oe=new Set,ie=new Set;if(!Q&&/[\u4e00-\u9fa5]/.test(D)){let d=Math.max(0,D.length-7),c=D.slice(d),_=c.length;if(_>=3){let b=c.slice(-3),h=d+_-3;/^[\u4e00-\u9fa5]{3}$/.test(b)&&!Ce(b)&&!ye.has(b)&&!E(D,h)&&oe.add(b)}if(_>=2){let b=c.slice(-2),h=d+_-2;/^[\u4e00-\u9fa5]{2}$/.test(b)&&!R.has(b)&&!Ce(b)&&!ye.has(b)&&!E(D,h)&&oe.add(b)}for(let b=0;b<=_-3;b++){let h=c.slice(b,b+3);/^[\u4e00-\u9fa5]{3}$/.test(h)&&!Ce(h)&&!ye.has(h)&&!oe.has(h)&&!E(D,d+b)&&ie.add(h)}for(let b=0;b<=_-2;b++){let h=c.slice(b,b+2);/^[\u4e00-\u9fa5]{2}$/.test(h)&&!R.has(h)&&!Ce(h)&&!ye.has(h)&&!oe.has(h)&&!E(D,d+b)&&ie.add(h)}}let pe="";if(!Q&&te.size===0&&D.length>=2&&D.length<=6){let d=D.slice(-2),c=D.length-2;/^([\u4e00-\u9fa5])\1$/.test(d)&&!P.has(d)&&!E(D,c)&&(pe=d[0])}let Te=Array.from(ye),me=Array.from(oe),xe=Array.from(ie),Se=Array.from(te);if(Te.length===0&&me.length===0&&xe.length===0&&Se.length===0&&!pe)return null;let W=[],ve=24;for(let d=0;d<e.length;d++){let c=e[d],_=c._nameL??(c.name||"").toLowerCase(),b=c._kwL??(c.keywords||"").toLowerCase(),h=c._loreL??(c.lore||"").toLowerCase(),y=c._catL??(c.category||"").toLowerCase(),k=0,M=0,v=0,I=0;for(let H=0;H<Te.length;H++){let V=Te[H],ae=V.includes(" "),ce=V.length>=3;if(_===V)95>k&&(k=95);else if(C(_,V)){let fe=ae?82:ce?68:58;fe>k&&(k=fe)}if(C(b,V)){let fe=ae?64:ce?50:42;fe>M&&(M=fe)}if(h&&C(h,V)){let fe=ae?56:ce?42:36;fe>v&&(v=fe)}C(y,V)&&24>I&&(I=24)}let U=k>0||M>0||v>0,q=0,$=0,K=0;for(let H=0;H<me.length;H++){let V=me[H],ae=V.length>=3;if(C(_,V)){let ce=ae?52:42;ce>q&&(q=ce)}if(C(b,V)){let ce=ae?38:30;ce>$&&($=ce)}if(h&&C(h,V)){let ce=ae?34:26;ce>K&&(K=ce)}}let X=0;for(let H=0;H<xe.length;H++){let V=xe[H],ae=V.length>=3;C(_,V)&&(X+=ae?40:24),C(b,V)&&(X+=ae?30:18),h&&C(h,V)&&(X+=ae?26:16)}X>64&&(X=64);let ne=0;for(let H=0;H<Se.length;H++){let V=Se[H];ye.has(V)&&U||(C(_,V)&&(ne+=28),C(b,V)&&(ne+=24),h&&C(h,V)&&(ne+=24),C(y,V)&&(ne+=12))}ne>120&&(ne=120);let Ie=k+M+v+I+q+$+K+X+ne;if(Ie>=ve){let H=null;if(re.length>1){H=[];for(let fe=0;fe<re.length;fe++){let at=re[fe];for(let We=0;We<at.length;We++){let Ke=at[We];if(C(_,Ke)||C(b,Ke)||h&&C(h,Ke)){H.push(fe);break}}}}let V=c._boost??(c.annotated?18:0)+(c.pinned?14:0)+Math.min(8,c.useCount||0),ae=c.category||"\u65E5\u5E38\u53CD\u5E94",ce=h?"L:"+ae+":"+h.slice(0,8):"C:"+ae;W.push({score:Ie+V,matchScore:Ie,sticker:c,directHit:U,hitBranches:H,bucket:ce})}}if(W.length===0&&pe)for(let d=0;d<e.length;d++){let c=e[d],b=(c._nameL??(c.name||"").toLowerCase()).indexOf(pe);if(b<0)continue;let h=b<=2?36:26,y=c._boost??(c.annotated?18:0)+(c.pinned?14:0)+Math.min(8,c.useCount||0),k=c._loreL??(c.lore||"").toLowerCase(),M=c.category||"\u65E5\u5E38\u53CD\u5E94",v=k?"L:"+M+":"+k.slice(0,8):"C:"+M;W.push({score:h+y,matchScore:h,sticker:c,directHit:!1,hitBranches:null,bucket:v})}if(W.sort((d,c)=>c.score-d.score),W.length===0)return null;let we;if(re.length>1&&W.length>1){let d=[],c=new Set,_=new Set,b=y=>{if(d.push(y.sticker),c.add(y.sticker),y.hitBranches)for(let k=0;k<y.hitBranches.length;k++)_.add(y.hitBranches[k])};W[0].directHit&&b(W[0]);let h=[];for(let y=0;y<re.length;y++)if(!_.has(y))for(let k=0;k<W.length;k++){let M=W[k];if(!c.has(M.sticker)&&M.hitBranches&&M.hitBranches.includes(y)){h.push({b:y,entry:M});break}}h.sort((y,k)=>k.entry.score-y.entry.score);for(let y=0;y<h.length&&d.length<s;y++){let{b:k,entry:M}=h[y];_.has(k)||c.has(M.sticker)||b(M)}for(let y=0;y<W.length&&d.length<s;y++)c.has(W[y].sticker)||b(W[y]);we=d}else if(W.length>2&&s>2){let d=[W[0].sticker],c=new Set([W[0].sticker]),_=new Set([W[0].bucket]),b=Math.max(ve,W[0].matchScore*.5);for(let h=1;h<W.length&&d.length<s;h++){let y=W[h];y.matchScore<b||_.has(y.bucket)||(d.push(y.sticker),c.add(y.sticker),_.add(y.bucket))}for(let h=1;h<W.length&&d.length<s;h++){let y=W[h];c.has(y.sticker)||(d.push(y.sticker),c.add(y.sticker))}we=d}else we=W.slice(0,s).map(d=>d.sticker);let ke=F||x;if(ke.length>18)if(A.length>=2){let d=A.slice(-2).join(" ");ke=d.length<=18?d:A[A.length-1].slice(0,18)}else ke=ke.slice(-12);return{mode:"phrase",trigger:ke,replaceLen:B.length===1&&i.length<=16?i.length:0,items:we}}function gn({mode:r="ipc",baseUrl:e="",token:t="",instanceId:s=""}={}){let n=_t.map(u=>{let g=[];return u.allowNegated&&g.push("allowNegated: true"),u.exclusive&&g.push("exclusive: true"),Array.isArray(u.branches)&&g.push(`branches: ${JSON.stringify(u.branches)}`),`{ match: ${u.match.toString()}, expand: ${JSON.stringify(u.expand)}${g.length?`, ${g.join(", ")}`:""} }`}).join(`,
      `),o=JSON.stringify(Object.fromEntries(Ve.map(u=>[u.key,u.en]))),i=r==="http",l=String(s||(i?"sidecar":"ipc"));return`;(() => {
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
      ${n}
    ];
    const CAT_EN = Object.assign(Object.create(null), ${o});
    const matchInlineSuggestionsCore = ${Lt.toString()};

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
})();`}function Ot({baseUrl:r,token:e,instanceId:t}={}){return gn({mode:"http",baseUrl:r,token:e,instanceId:t})}import rt from"node:crypto";import It from"node:fs";import mn from"node:http";import bn from"node:net";import yn from"node:os";import Oe from"node:path";var xn=/^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i,Sn=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i,wn=/^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i,st=8*1024*1024,kn=4*1024*1024;function En(r){return xn.test(String(r||"").trim())}function ot(r=process.platform,e=process.env,t=yn.homedir()){if(e?.AGY_DEVTOOLS_PORT_FILE)return Oe.resolve(e.AGY_DEVTOOLS_PORT_FILE);if(r==="win32"){let n=e?.APPDATA||Oe.join(t,"AppData","Roaming");return Oe.join(n,"Antigravity","DevToolsActivePort")}if(r==="darwin")return Oe.join(t,"Library","Application Support","Antigravity","DevToolsActivePort");let s=e?.XDG_CONFIG_HOME||Oe.join(t,".config");return Oe.join(s,"Antigravity","DevToolsActivePort")}function Nt({portFile:r=ot(),env:e=process.env}={}){let t=Number.parseInt(String(e?.AGY_CDP_PORT||""),10);if(Number.isInteger(t)&&t>0&&t<=65535)return{port:t,source:"env:AGY_CDP_PORT",portFile:r};try{if(!It.existsSync(r))return{port:null,source:"missing",portFile:r};let s=It.readFileSync(r,"utf8").split(/\r?\n/,1)[0].trim(),n=Number.parseInt(s,10);if(Number.isInteger(n)&&n>0&&n<=65535)return{port:n,source:"DevToolsActivePort",portFile:r}}catch{}return{port:null,source:"invalid",portFile:r}}function Mt(r,{timeoutMs:e=2e3}={}){return new Promise((t,s)=>{let n=!1,o=null,i=(a,u)=>{if(!n)if(n=!0,clearTimeout(l),a){try{o?.destroy()}catch{}s(a)}else t(u)},l=setTimeout(()=>i(new Error("CDP /json/list timed out")),e);o=mn.get({host:"127.0.0.1",port:r,path:"/json/list"},a=>{if(a.statusCode!==200)return a.resume(),i(new Error(`CDP /json/list returned HTTP ${a.statusCode}`));let u=[],g=0,p=!1;a.on("data",f=>{if(g+=f.length,g>kn)return a.destroy(),i(new Error("CDP /json/list exceeded 4 MiB limit"));u.push(f)}),a.on("aborted",()=>i(new Error("CDP /json/list response aborted"))),a.on("error",f=>i(f)),a.on("end",()=>{p=!0;try{let f=JSON.parse(Buffer.concat(u).toString("utf8"));i(null,Array.isArray(f)?f:[])}catch(f){i(f)}}),a.on("close",()=>{p||i(new Error("CDP /json/list connection closed prematurely"))})}),o.on("error",a=>i(a))})}function Pt(r){return Array.isArray(r)?r.filter(e=>{if(!e||e.type!=="page")return!1;let t=String(e.webSocketDebuggerUrl||""),s=String(e.url||""),n=String(e.title||"");return!(!wn.test(t)||!Sn.test(s)||/devtools|chrome-extension|about:blank/i.test(s)||/agy stickers studio|mcp-app/i.test(n)||/\/studio\.html/i.test(s))}):[]}function nt(r,e=1){let t=r.length,s=rt.randomBytes(4),n;t<126?(n=Buffer.alloc(6),n[0]=128|e,n[1]=128|t,s.copy(n,2)):t<65536?(n=Buffer.alloc(8),n[0]=128|e,n[1]=254,n.writeUInt16BE(t,2),s.copy(n,4)):(n=Buffer.alloc(14),n[0]=128|e,n[1]=255,n.writeBigUInt64BE(BigInt(t),2),s.copy(n,10));let o=Buffer.allocUnsafe(t);for(let i=0;i<t;i++)o[i]=r[i]^s[i&3];return Buffer.concat([n,o])}function Cn(r){if(r.length<2)return null;let e=!!(r[0]&128),t=r[0]&15,s=!!(r[1]&128),n=r[1]&127,o=2;if(n===126){if(r.length<4)return null;n=r.readUInt16BE(2),o=4}else if(n===127){if(r.length<10)return null;n=Number(r.readBigUInt64BE(2)),o=10}if(!Number.isSafeInteger(n)||n>st)throw new Error("CDP WebSocket frame exceeded 8 MiB limit");let i=s?4:0;if(r.length<o+i+n)return null;let l=Buffer.from(r.subarray(o+i,o+i+n));if(s){let a=r.subarray(o,o+4);for(let u=0;u<l.length;u++)l[u]^=a[u&3]}return{fin:e,opcode:t,payload:l,remaining:r.subarray(o+i+n)}}function Bt(r,e,{timeoutMs:t=4e3}={}){return new Promise((s,n)=>{let o;try{o=new URL(String(r||""))}catch{return n(new Error("Invalid CDP WebSocket URL"))}if(o.protocol!=="ws:"||!En(o.hostname))return n(new Error("Refusing non-loopback CDP WebSocket endpoint"));let i=Number(o.port||80),l=o.hostname==="::1"||o.hostname==="[::1]"?"::1":o.hostname,a=(o.pathname||"/")+(o.search||""),u=rt.randomBytes(16).toString("base64"),g=rt.createHash("sha1").update(u+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64"),p=!1,f=!1,T=Buffer.alloc(0),w=[],C=0,L=!1,Z=1,j=new Map,E=bn.connect({host:l,port:i}),N=setTimeout(()=>P(new Error("CDP session timed out")),t),R=B=>{for(let{reject:x}of j.values())x(B);j.clear()},P=(B,x)=>{if(!p){p=!0,clearTimeout(N),B&&R(B);try{f&&!E.destroyed&&E.write(nt(Buffer.alloc(0),8))}catch{}try{E.destroy()}catch{}B?n(B):s(x)}},Y=(B,x={})=>new Promise((F,m)=>{if(p||!f)return m(new Error("CDP session is not open"));let A=Z++;j.set(A,{resolve:F,reject:m});let G=JSON.stringify({id:A,method:B,params:x});try{E.write(nt(Buffer.from(G,"utf8"),1))}catch(D){j.delete(A),m(D)}});E.on("error",B=>P(B)),E.on("close",()=>{p||P(new Error("CDP WebSocket closed before completion"))}),E.on("connect",()=>{let B=[`GET ${a} HTTP/1.1`,`Host: ${o.host}`,"Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Key: ${u}`,"Sec-WebSocket-Version: 13","",""].join(`\r
`);E.write(B)}),E.on("data",B=>{if(T=Buffer.concat([T,B]),T.length>st)return P(new Error("CDP WebSocket receive buffer exceeded 8 MiB limit"));if(!f){let x=T.indexOf(`\r
\r
`);if(x<0)return;let F=T.subarray(0,x).toString("utf8");if(T=T.subarray(x+4),!/^HTTP\/1\.1 101\b/i.test(F))return P(new Error(`CDP WebSocket upgrade failed: ${F.split(`\r
`,1)[0]}`));let m=F.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);if(!m||m[1].trim()!==g)return P(new Error("CDP WebSocket Sec-WebSocket-Accept mismatch"));f=!0,Promise.resolve().then(()=>e(Y)).then(A=>P(null,A)).catch(A=>P(A))}for(;!p;){let x;try{x=Cn(T)}catch(m){return P(m)}if(!x)break;if(T=x.remaining,x.opcode===9){E.write(nt(x.payload,10));continue}if(x.opcode===10)continue;if(x.opcode===8)return P(new Error("CDP WebSocket closed by target"));if(x.opcode===0){if(!L)return P(new Error("Unexpected WebSocket continuation frame"))}else if(x.opcode===1||x.opcode===2){if(L)return P(new Error("Interleaved WebSocket data frame inside fragmented message"));L=!x.fin}else return P(new Error(`Unsupported WebSocket opcode: ${x.opcode}`));if(C+=x.payload.length,C>st)return P(new Error("CDP WebSocket message exceeded 8 MiB cumulative limit"));if(w.push(x.payload),!x.fin)continue;let F=Buffer.concat(w).toString("utf8");w=[],C=0,L=!1;try{let m=JSON.parse(F);if(m&&typeof m.id=="number"&&j.has(m.id)){let A=j.get(m.id);j.delete(m.id),m.error?A.reject(new Error(m.error.message||"CDP error")):A.resolve(m.result)}}catch{}}})})}var Dt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},An=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i,Tn=48*1024*1024,_n=512,Ln=64*1024,Rt=15e3;function On(r){if(!Number.isInteger(r)||r<=0)return!1;try{return process.kill(r,0),!0}catch(e){return e?.code==="EPERM"}}function In(r){try{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,r)}catch{}}function Nn(r,e){let t=Buffer.from(e,"utf8"),s=0;for(;s<t.length;){let n=se.writeSync(r,t,s,t.length-s);if(!n||n<=0){let o=new Error("Short write on lock file");throw o.code="ESHORTWRITE",o}s+=n}}function Mn(r,e){let t=Buffer.from(String(r||""),"utf8"),s=Buffer.from(String(e||""),"utf8");return t.length===0||t.length!==s.length?!1:Ge.timingSafeEqual(t,s)}function Ft(r,e=Ln){return new Promise((t,s)=>{let n=[],o=0;r.on("data",i=>{if(o+=i.length,o>e){r.destroy(),s(new Error("Payload too large"));return}n.push(i)}),r.on("end",()=>{try{let i=Buffer.concat(n).toString("utf8").trim();t(i?JSON.parse(i):{})}catch{s(new Error("Invalid JSON body"))}}),r.on("error",s)})}function ze(r){try{let e=new URL(String(r||""));return An.test(e.origin)?e.origin:""}catch{return""}}function ee(r,e,t,s=""){let n={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",Vary:"Origin"};if(s&&(n["Access-Control-Allow-Origin"]=s,n["Access-Control-Allow-Headers"]="Content-Type, X-Agy-Stickers-Token",n["Access-Control-Allow-Methods"]="GET, POST, OPTIONS"),r.writeHead(e,n),e===204)return r.end();r.end(JSON.stringify(t))}var it=class{constructor({dataDir:e,portFile:t=ot(),env:s=process.env,cdpSession:n=Bt,listTargets:o=Mt,allowedOrigins:i=[]}={}){this.dataDir=tt(e),this.indexPath=He.join(this.dataDir,"library.json"),this.mediaDir=He.join(this.dataDir,"media"),this.leasePath=He.join(this.dataDir,".sidecar-lease.json"),this.portFile=t,this.env=s,this.cdpSession=n,this.listTargets=o,this.instanceId=Ge.randomBytes(12).toString("hex"),this.token=Ge.randomBytes(24).toString("hex"),this.allowedOrigins=new Set;for(let l of i||[]){let a=ze(l);a&&this.allowedOrigins.add(a)}this.server=null,this.port=0,this.baseUrl="",this.pollTimer=null,this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0",valid:!1},this._mediaLru=new Map,this._mediaLruBytes=0}_ensureLibraryCache(){try{let e=se.statSync(this.indexPath);if(this._libCache.valid&&this._libCache.mtimeMs===e.mtimeMs&&this._libCache.size===e.size)return this._libCache;let t=JSON.parse(se.readFileSync(this.indexPath,"utf8"));if(!t||typeof t!="object"||!Array.isArray(t.stickers))return this._libCache.valid?this._libCache:null;let s=t.stickers.map(i=>({id:i.id,name:i.name,category:i.category||"\u65E5\u5E38\u53CD\u5E94",keywords:i.keywords||"",lore:i.lore||"",ext:i.ext,hash:i.hash,animated:!!i.animated,annotated:!!i.annotated,pinned:!!i.pinned,useCount:Number(i.useCount||0)})),n=t&&typeof t.prefs=="object"&&t.prefs?t.prefs:{},o={...n,customAliases:n.customAliases&&typeof n.customAliases=="object"&&!Array.isArray(n.customAliases)?n.customAliases:{}};return this._libCache={mtimeMs:e.mtimeMs,size:e.size,list:s,prefs:o,sig:`${e.mtimeMs}:${e.size}`,valid:!0},this._libCache}catch(e){return e?.code==="ENOENT"?(this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0",valid:!0},this._libCache):this._libCache.valid?this._libCache:null}}_readMediaUrl(e,t){if(!/^[a-f0-9]{64}$/.test(e)||!Object.hasOwn(Dt,t))return null;let s=`${e}.${t}`,n=this._mediaLru.get(s);if(n)return this._mediaLru.delete(s),this._mediaLru.set(s,n),n;let o=He.join(this.mediaDir,s);if(!se.existsSync(o))return null;let i=`data:${Dt[t]};base64,${se.readFileSync(o).toString("base64")}`;if(i.length<4*1024*1024){for(;(this._mediaLruBytes+i.length>Tn||this._mediaLru.size>=_n)&&this._mediaLru.size>0;){let l=this._mediaLru.keys().next().value,a=this._mediaLru.get(l);this._mediaLru.delete(l),this._mediaLruBytes-=a?a.length:0}this._mediaLru.set(s,i),this._mediaLruBytes+=i.length}return i}async _handleRequest(e,t){let s=String(e.headers.origin||""),n="";if(s){let a=ze(s);if(!a||!this.allowedOrigins.has(a))return ee(t,403,{error:"Forbidden origin"});n=a}if(e.method==="OPTIONS")return ee(t,204,{},n);let o=e.headers["x-agy-stickers-token"];if(!Mn(o,this.token))return ee(t,401,{error:"Unauthorized"},n);let i;try{i=new URL(e.url||"/",`http://127.0.0.1:${this.port||1}`)}catch{return ee(t,400,{error:"Bad request URL"},n)}let l=i.pathname;if(e.method==="GET"&&l==="/api/health")return ee(t,200,{ok:!0,mode:"sidecar",version:ct,instanceId:this.instanceId},n);if(e.method==="GET"&&l==="/api/version"){let a=this._ensureLibraryCache();return a?ee(t,200,{sig:a.sig},n):ee(t,503,{error:"Library temporarily unavailable"},n)}if(e.method==="GET"&&l==="/api/list"){let a=this._ensureLibraryCache();return a?ee(t,200,a.list,n):ee(t,503,{error:"Library temporarily unavailable"},n)}if(e.method==="GET"&&l==="/api/prefs"){let a=this._ensureLibraryCache();return a?ee(t,200,a.prefs,n):ee(t,503,{error:"Library temporarily unavailable"},n)}if(e.method==="GET"&&l==="/api/media"){let a=String(i.searchParams.get("hash")||""),u=String(i.searchParams.get("ext")||""),g=this._readMediaUrl(a,u);return g?ee(t,200,{url:g},n):ee(t,404,{error:"Not found"},n)}if(e.method==="POST"&&l==="/api/media-batch")try{let a=await Ft(e),u={};for(let g of Array.isArray(a?.items)?a.items.slice(0,32):[]){let p=String(g?.hash||""),f=String(g?.ext||""),T=this._readMediaUrl(p,f);T&&(u[`${p}.${f}`]=T)}return ee(t,200,u,n)}catch(a){return ee(t,400,{error:a.message},n)}if(e.method==="POST"&&l==="/api/pin")try{let a=await Ft(e),u=new $e(this.dataDir,{createDirs:!1}),g=a?.id||a?.name;if(!g)return ee(t,400,{error:"Missing id or name"},n);let p=u.togglePin(String(g));return this._libCache.mtimeMs=-1,ee(t,200,{pinned:!!p?.pinned},n)}catch(a){return ee(t,400,{error:a.message},n)}return ee(t,404,{error:"Not found"},n)}start(){return this.server?Promise.resolve({port:this.port,baseUrl:this.baseUrl}):new Promise((e,t)=>{let s=vn.createServer((n,o)=>{this._handleRequest(n,o).catch(()=>{o.headersSent||ee(o,500,{error:"Internal server error"})})});s.once("error",t),s.listen(0,"127.0.0.1",()=>{let n=s.address();this.server=s,this.port=typeof n=="object"&&n?n.port:0,this.baseUrl=`http://127.0.0.1:${this.port}`,e({port:this.port,baseUrl:this.baseUrl})})})}_readLeaseStrict(){let e="";try{e=se.readFileSync(this.leasePath,"utf8")}catch(t){return t?.code==="ENOENT"?{status:"missing"}:{status:"io_error",code:t?.code||"EIO"}}try{let t=JSON.parse(e);return!t||typeof t!="object"||Array.isArray(t)?{status:"corrupt"}:{status:"ok",lease:t}}catch{return{status:"corrupt"}}}_withLeaseGcLock(e,{maxRetries:t=3,retryMs:s=25}={}){let n=`${this.leasePath}.gc`;for(let o=0;o<=t;o++){let i=`${process.pid}-${Date.now()}-${Ge.randomBytes(3).toString("hex")}`,l=null;try{l=se.openSync(n,"wx");try{Nn(l,`${i}
`)}catch{try{se.closeSync(l)}catch{}l=null;try{se.unlinkSync(n)}catch{}return{acquired:!1,value:void 0}}try{return{acquired:!0,value:e()}}finally{if(l!==null){try{se.closeSync(l)}catch{}l=null;try{se.readFileSync(n,"utf8").includes(i)&&se.unlinkSync(n)}catch{}}}}catch(a){if(a?.code==="EEXIST"){try{let u=Date.now()-se.statSync(n).mtimeMs;(u>5e3||u<-5e3)&&se.unlinkSync(n)}catch{}if(o<t){In(s);continue}return{acquired:!1,value:void 0}}return{acquired:!1,value:void 0}}}return{acquired:!1,value:void 0}}_holdsLease(){let e=this._readLeaseStrict();return e.status!=="ok"?!1:e.lease.instanceId===this.instanceId&&Date.now()-Number(e.lease.ts||0)<Rt}_claimOrRenewLease(){try{se.mkdirSync(this.dataDir,{recursive:!0})}catch{return!1}let e=this._withLeaseGcLock(()=>{let t=Date.now(),s=JSON.stringify({instanceId:this.instanceId,pid:process.pid,ts:t}),n=this._readLeaseStrict();if(n.status==="io_error")return!1;if(n.status==="corrupt"){try{let o=t-se.statSync(this.leasePath).mtimeMs;if(!(o>3e3||o<-3e3))return!1}catch{return!1}try{return le(this.leasePath,s),!0}catch{return!1}}if(n.status==="ok"){if(n.lease.instanceId===this.instanceId)try{return le(this.leasePath,s),!0}catch{return!1}if(n.lease.instanceId&&t-Number(n.lease.ts||0)<Rt&&On(Number(n.lease.pid)))return!1}try{return le(this.leasePath,s),!0}catch{return!1}});return!!(e.acquired&&e.value)}_releaseLease(){this._withLeaseGcLock(()=>{let e=this._readLeaseStrict();if(e.status==="ok"&&e.lease.instanceId===this.instanceId)try{se.unlinkSync(this.leasePath)}catch{}},{maxRetries:3,retryMs:20})}async syncOnce(){if(this.server||await this.start(),!this._claimOrRenewLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let{port:e,source:t}=Nt({portFile:this.portFile,env:this.env});if(!e)return{connected:!1,port:null,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let s;try{s=await this.listTargets(e)}catch{return{connected:!1,port:e,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0}}if(!this._holdsLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let n=Pt(s),o=0,i=0,l=0,a=`(() => ({
      domTag: document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '',
      domReady: document.readyState !== 'loading',
      origin: location.origin,
      isAntigravity: Boolean(
        document.querySelector('.agy-composer-footer, .agy-sheet')
      )
    }))()`,u=Ot({baseUrl:this.baseUrl,token:this.token,instanceId:this.instanceId});for(let g of n){let p=ze(g.url);if(!p){l++;continue}try{let f=await this.cdpSession(g.webSocketDebuggerUrl,async T=>{let C=(await T("Page.getFrameTree",{}))?.frameTree?.frame,L=C?.id,Z=ze(C?.url||g.url);if(!L||Z!==p)return"skipped";let j=F=>!F||!F.domReady||!F.isAntigravity||F.origin!==p?"skipped":F.domTag==="ipc"||F.domTag.startsWith("ipc:")||F.domTag===`sidecar:${this.instanceId}`?"already":"mount",E=await T("Runtime.evaluate",{expression:a,returnByValue:!0,awaitPromise:!1}),N=j(E?.result?.value);if(N!=="mount")return N;let P=(await T("Page.createIsolatedWorld",{frameId:L,worldName:"agy-stickers-isolated",grantUniveralAccess:!1}))?.executionContextId;if(typeof P!="number")return"skipped";let Y=await T("Runtime.evaluate",{contextId:P,expression:a,returnByValue:!0,awaitPromise:!1}),B=j(Y?.result?.value);return B!=="mount"?B:!this._holdsLease()||(this.allowedOrigins.add(p),(await T("Runtime.evaluate",{contextId:P,expression:u,returnByValue:!0,awaitPromise:!1}))?.exceptionDetails)?"skipped":"mounted"});f==="mounted"?o++:f==="already"?i++:l++}catch{l++}}return{connected:!0,port:e,source:t,totalPages:n.length,mountedNow:o,alreadyMounted:i,skipped:l}}startPolling(e=3e3){if(this.pollTimer)return;let t=!1,s=async()=>{if(!t){t=!0;try{await this.syncOnce()}catch{}finally{t=!1}}};s(),this.pollTimer=setInterval(s,Math.max(1e3,Number(e)||3e3)),typeof this.pollTimer.unref=="function"&&this.pollTimer.unref()}async stop(){if(this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this._releaseLease(),this.server){let e=this.server;this.server=null,await new Promise(t=>e.close(()=>t()))}}};if(gt(import.meta.url)){let r=process.argv.includes("--once"),e=new it;e.start().then(async()=>{if(r){let s=await e.syncOnce();console.log(JSON.stringify(s,null,2)),await e.stop();return}e.startPolling(3e3);let t=async()=>{await e.stop(),process.exit(0)};process.on("SIGINT",t),process.on("SIGTERM",t)}).catch(t=>{console.error(`[AGY Stickers Sidecar Error] ${t.message}`),process.exit(1)})}export{it as SidecarController};
