import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
import Ve from"node:crypto";import J from"node:fs";import Pn from"node:http";import Ke from"node:path";var ht="1.2.1";import pt from"node:crypto";import q from"node:fs";import gt from"node:path";function mt(r){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,r)}function yt(r){if(!Number.isInteger(r)||r<=0)return!1;try{return process.kill(r,0),!0}catch(e){return e?.code==="EPERM"}}function de(r,e,{maxRetries:t=10,retryBaseMs:s=35}={}){q.mkdirSync(gt.dirname(r),{recursive:!0});let n=`${r}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;q.writeFileSync(n,e);let o=Math.max(1,Number(t)||1),i=Math.max(5,Number(s)||35),d=null;for(let a=0;a<o;a++)try{q.renameSync(n,r),d=null;break}catch(h){if(d=h,h&&(h.code==="EPERM"||h.code==="EBUSY"||h.code==="EACCES")){mt(i*(a+1));continue}break}if(d){try{q.unlinkSync(n)}catch{}throw d}}function bt(r){let e=String(r||""),t=e.indexOf(`
`);if(t<0)return{complete:!1,ownerPid:0};let s=e.slice(0,t).replace(/\r$/,""),n=Number.parseInt(s,10),o=/^\d+$/.test(s)&&Number.isInteger(n)&&n>0;return{complete:o&&e.split(`
`).length>=3,ownerPid:o?n:0}}function St(r,e){let t=Buffer.from(e,"utf8"),s=q.writeSync(r,t,0,t.length);if(s!==t.length){let n=new Error(`Short lock write (${s}/${t.length} bytes)`);throw n.code="ESHORTWRITE",n}}function xt(r){let e;try{e=q.statSync(r)}catch{return{stale:!1}}let t=Date.now()-e.mtimeMs,s;try{s=q.readFileSync(r,"utf8")}catch{return{stale:!1}}let n=bt(s),o=n.ownerPid>0,i=o&&yt(n.ownerPid),d=t>250||n.complete&&t<-1e3,a=o&&!i&&d,h=!o&&(t>15e3||t<-15e3);return{stale:a||h||!i&&t>12e4,ino:e.ino,mtimeMs:e.mtimeMs,raw:s}}function Vt(r){try{let e=q.statSync(r),t=Date.now()-e.mtimeMs,s="",n=!1;try{s=q.readFileSync(r,"utf8"),n=!0}catch{}if(n){let i=bt(s).ownerPid;if(!yt(i)&&t>5e3||t>3e4||t<-5e3){let d=q.statSync(r),a=q.readFileSync(r,"utf8");d.ino===e.ino&&a===s&&q.unlinkSync(r)}}else(t>3e4||t<-5e3)&&q.unlinkSync(r)}catch{}}function Yt(r,e=null){let t=`${r}.gc`,s=null,n=`${process.pid}-${Date.now()}-${pt.randomBytes(3).toString("hex")}`;try{s=q.openSync(t,"wx");try{St(s,`${process.pid}
${Date.now()}
${n}
`)}catch{try{q.closeSync(s)}catch{}s=null;try{q.unlinkSync(t)}catch{}return!1}try{let o=xt(r);if(o.stale&&(!e||o.ino===e.ino&&o.raw===e.raw)){let i=q.statSync(r),d=q.readFileSync(r,"utf8");if(i.ino===o.ino&&d===o.raw)return q.unlinkSync(r),!0}}catch{}return!1}catch(o){return o?.code==="EEXIST"&&Vt(t),!1}finally{if(s!==null){try{q.closeSync(s)}catch{}s=null;try{q.readFileSync(t,"utf8").includes(n)&&q.unlinkSync(t)}catch{}}}}function he(r,e,{timeoutMs:t=8e3,retryMs:s=25}={}){q.mkdirSync(gt.dirname(r),{recursive:!0});let n=`${process.pid}-${Date.now()}-${pt.randomBytes(4).toString("hex")}`,o=Math.max(5,Number(s)||25),i=null,d=performance.now()+t;for(;i===null;){let a=null;try{a=q.openSync(r,"wx");try{St(a,`${process.pid}
${Date.now()}
${n}
`)}catch(h){try{q.closeSync(a)}catch{}try{q.unlinkSync(r)}catch{}throw h}i=a}catch(h){if(h?.code!=="EEXIST")throw h;try{let p=xt(r);if(p.stale&&Yt(r,p))continue}catch{}if(performance.now()>d){let p=new Error("Library lock timed out; please retry");throw p.code="ELOCKTIMEOUT",p}mt(o)}}try{return e()}finally{try{q.closeSync(i)}catch{}try{q.readFileSync(r,"utf8").includes(n)&&q.unlinkSync(r)}catch{}}}import Xe from"node:fs";import Jt from"node:path";import{fileURLToPath as Xt}from"node:url";function wt(r){let e=Jt.resolve(String(r||""));try{return typeof Xe.realpathSync.native=="function"?Xe.realpathSync.native(e):Xe.realpathSync(e)}catch{return e}}function Zt(r,e){let t=wt(r),s=wt(e);return process.platform==="win32"?t.toLowerCase()===s.toLowerCase():t===s}function kt(r,e=process.argv[1]){return e?Zt(e,Xt(r)):!1}import Ge from"node:crypto";import M from"node:fs";import hn from"node:os";import G from"node:path";import{pathToFileURL as pn}from"node:url";var Ze=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],je=new Map;for(let r of Ze){je.set(r.key.toLowerCase(),r.key),je.set(r.en.toLowerCase(),r.key);for(let e of r.aliases)je.set(e.toLowerCase(),r.key)}function Ue(r){let e=String(r||"").trim().toLowerCase();return!e||e==="auto"?"auto":e.startsWith("zh")?"zh":"en"}function Ct(r){let e=Ue(r);if(e!=="auto")return e;let t=Ue(process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let s=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(s){let n=s.toLowerCase();if(n.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(n)&&!n.startsWith("c.")&&n!=="c"&&n!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}var Et=new Set(["__proto__","constructor","prototype"]);function Be(r){let e=String(r||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();if(!e)return"\u65E5\u5E38\u53CD\u5E94";let t=e.toLowerCase();if(Et.has(t))return"\u65E5\u5E38\u53CD\u5E94";let s=je.get(t)||e.slice(0,40);return Et.has(s.toLowerCase())?"\u65E5\u5E38\u53CD\u5E94":s}var Xn=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([r,e,t])=>({envName:`${r}_API_KEY`,provider:e,defaultBaseUrl:t,baseUrlEnv:`${r}_BASE_URL`,modelEnv:`${r}_MODEL`}));import Qt from"node:fs";import At from"node:path";var Tt=1,en="usage-state.json",tn=".usage.lock";var _t=24;var nr=7200*1e3,rr=10080*60*1e3,Lt=Object.freeze(["boost","normal","dampen","manual_only"]),nn=Object.freeze(["relaxed","balanced","strict"]),sr=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),or=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),ir=Object.freeze({relaxed:10,balanced:8,strict:4});function Oe(r){let e=String(r||"").trim().toLowerCase();return Lt.includes(e)?e:"normal"}function $e(r){return Lt.includes(String(r||"").trim().toLowerCase())}function Ot(r){let e=String(r||"").trim().toLowerCase();return nn.includes(e)?e:"balanced"}function xe(){return{schemaVersion:Tt,globalTau:0,totalExp:0,items:{},sessions:{}}}var rn=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function ye(r,e=1/0){let t=Number(r);return!Number.isFinite(t)||t<=0?0:Math.min(e,t)}function sn(r,e=0){let t=ye(e);if(!r||typeof r!="object"||Array.isArray(r))return{fSent:0,fExp:0,fEcho:0,lastTau:t,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let s=Number(r.lastTau),n=Number(r.lastSentTau);return{fSent:ye(r.fSent,4.5),fExp:ye(r.fExp,3),fEcho:ye(r.fEcho,2),lastTau:r.lastTau===void 0?t:Number.isFinite(s)&&s>=0?s:t,lastTs:ye(r.lastTs),lastSentTau:Number.isFinite(n)&&n>=0?n:-1,lastSentTs:ye(r.lastSentTs),expTotal:ye(r.expTotal),userSent:ye(r.userSent),aiSentTotal:ye(r.aiSentTotal),muteUntilMs:ye(r.muteUntilMs)}}function Qe(r){return r===void 0||typeof r=="number"&&Number.isFinite(r)&&r>=0}function on(r){return r===void 0||typeof r=="number"&&Number.isFinite(r)&&r>=-1}var an=new Set(["__proto__","constructor","prototype"]);function vt(r){return typeof r=="string"&&r.length>0&&!an.has(r)}function cn(r){if(!r||typeof r!="object"||Array.isArray(r))return xe();let e=ye(r.globalTau),t=ye(r.totalExp),s={};if(r.items&&typeof r.items=="object"&&!Array.isArray(r.items))for(let[o,i]of Object.entries(r.items))vt(o)&&i&&typeof i=="object"&&!Array.isArray(i)&&(s[o]=sn(i,e));let n={};if(r.sessions&&typeof r.sessions=="object"&&!Array.isArray(r.sessions))for(let[o,i]of Object.entries(r.sessions))vt(o)&&i&&typeof i=="object"&&!Array.isArray(i)&&(n[o]={...i});return{schemaVersion:Tt,globalTau:e,totalExp:t,items:s,sessions:n}}function It(r){return At.join(r,en)}function ln(r){return At.join(r,tn)}function dn(r){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,r)}function un(r){for(let e=0;e<3;e++)try{return{exists:!0,ioError:null,raw:Qt.readFileSync(r,"utf8")}}catch(t){if(t?.code==="ENOENT")return{exists:!1,ioError:null,raw:null};if(t&&(t.code==="EBUSY"||t.code==="EPERM"||t.code==="EACCES")&&e<2){dn(20*(e+1));continue}return{exists:!0,ioError:t,raw:null}}return{exists:!0,ioError:new Error("Unable to read usage-state.json"),raw:null}}function et(r){let e=It(r),t=un(e);if(!t.exists)return{exists:!1,corrupted:!1,ioError:!1,state:xe()};if(t.ioError)return{exists:!0,corrupted:!1,ioError:!0,error:t.ioError,state:xe()};try{let s=JSON.parse(t.raw);if(!s||typeof s!="object"||Array.isArray(s))return{exists:!0,corrupted:!0,ioError:!1,state:xe()};if(s.items!==void 0&&(typeof s.items!="object"||s.items===null||Array.isArray(s.items))||s.sessions!==void 0&&(typeof s.sessions!="object"||s.sessions===null||Array.isArray(s.sessions))||!Qe(s.globalTau)||!Qe(s.totalExp))return{exists:!0,corrupted:!0,ioError:!1,state:xe()};if(s.items)for(let n of Object.values(s.items)){if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,ioError:!1,state:xe()};for(let o of rn)if(!Qe(n[o]))return{exists:!0,corrupted:!0,ioError:!1,state:xe()};if(!on(n.lastSentTau))return{exists:!0,corrupted:!0,ioError:!1,state:xe()}}return{exists:!0,corrupted:!1,ioError:!1,state:cn(s)}}catch{return{exists:!0,corrupted:!0,ioError:!1,state:xe()}}}function fn(r,e=_t){if(!r||typeof r!="object")return;let t=Object.keys(r);if(t.length<=e)return;t.sort((n,o)=>(Number(r[n]?.ts)||0)-(Number(r[o]?.ts)||0));let s=t.length-e;for(let n=0;n<s;n++)delete r[t[n]]}function De(r,e,{timeoutMs:t=400,resetOnCorrupt:s=!1}={}){let n=It(r),o=e===null,i=o?null:e instanceof Set?e:new Set(e||[]),d=ln(r);try{return he(d,()=>{let a=et(r);if(!a.exists)return{pruned:0,sessionPruned:0,resetCorrupted:!1};if(a.ioError)return{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedIoError:!0};if(a.corrupted)return s?(de(n,JSON.stringify(xe())),{pruned:0,sessionPruned:0,resetCorrupted:!0}):{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedCorrupted:!0};if(o)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let h=a.state,p=0;for(let k of Object.keys(h.items||{}))i.has(k)||(delete h.items[k],p++);let S=!1,u=0;for(let k of Object.values(h.sessions||{}))if(!(!k||typeof k!="object")){for(let T of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(k[T])){let j=k[T].filter(B=>i.has(B));j.length!==k[T].length&&(u+=k[T].length-j.length,k[T]=j,S=!0)}}return(p>0||S)&&(fn(h.sessions,_t),de(n,JSON.stringify(h))),{pruned:p,sessionPruned:u,resetCorrupted:!1}},{timeoutMs:t,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var Mt=1,Nt=8*1024*1024,mr=64*1024*1024;var gn=80;var mn=new Set(["newest","popular","pending","oldest","name"]);function tt(r){let e=String(r||"").trim().toLowerCase();return mn.has(e)?e:"newest"}var nt=Object.freeze({surface:"auto",density:"cozy",clickMode:"attach",lang:"auto",sortBy:"newest",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function Me(r,e){let t=String(r??"");return t.length<=e?t:Array.from(t).slice(0,e).join("")}function rt(r){if(!r||typeof r!="object"||Array.isArray(r))return{};let e={},t=n=>Me(String(n??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),32),s=0;for(let[n,o]of Object.entries(r)){if(s>=64)break;let i=Me(String(n??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),48);if(!(!i||i==="__proto__"||i==="constructor"||i==="prototype")){if(Array.isArray(o))if(o.some(d=>Array.isArray(d))){let d=[];for(let a of o){if(d.length>=8)break;if(!Array.isArray(a))continue;let h=[];for(let p of a){if(h.length>=12)break;let S=t(p);S&&!h.includes(S)&&h.push(S)}h.length>0&&d.push(h)}d.length>0&&(e[i]=d,s++)}else{let d=[];for(let a of o){if(d.length>=24)break;let h=t(a);h&&!d.includes(h)&&d.push(h)}d.length>0&&(e[i]=d,s++)}else if(typeof o=="string"){let d=o.split(/[,，、\s]+/).map(t).filter(Boolean).slice(0,24);d.length>0&&(e[i]=Array.from(new Set(d)),s++)}}}return e}var yn={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},bn=Buffer.from([137,80,78,71,13,10,26,10]);function Te(r){return String(r??"").trim().replace(/^:+|:+$/g,"")}function Pt(r){return r.endsWith(".tmp")||r.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(r)}function it(r){let e=r||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||G.join(hn.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return G.resolve(e)}function st(r){return!Buffer.isBuffer(r)||r.length<12?null:r.subarray(0,8).equals(bn)?"png":r[0]===255&&r[1]===216&&r[2]===255?"jpg":r[0]===71&&r[1]===73&&r[2]===70&&r[3]===56&&(r[4]===55||r[4]===57)&&r[5]===97?"gif":r.toString("ascii",0,4)==="RIFF"&&r.toString("ascii",8,12)==="WEBP"?"webp":null}function Sn(r){return yn[r]||"application/octet-stream"}function Ie(r){let e=Te(r).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!e)throw new Error("Sticker name cannot be empty");return e.length>32?Me(e,32).trim():e}var xn=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function He(r,{stripFormatNoise:e=!1}={}){let t=Me(String(r??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim(),500);if(!e||!t)return t;let s=t.split(/[\s,，、/+|]+/).filter(n=>n&&!xn.test(n));return s.length>0?s.join(" "):t}var wn=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function ze(r,{stripPlaceholders:e=!1}={}){let t=Me(String(r??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),gn);return e&&wn.test(t)?"":t}function kn(r){let e=String(r||"").trim().toLowerCase();return e==="high"||e==="edgy"||e==="safe"?e:"safe"}function En(r){let e=kn(r);return e==="high"?"manual_only":e==="edgy"?"dampen":"normal"}function Bt(r){return Ge.createHash("sha256").update(r).digest("hex")}function Re(r,e=Date.now()){let t=r?Date.parse(r):0,s=Number.isFinite(t)&&t>0?Math.max(e,t+1):e;return new Date(s).toISOString()}function ot(r,e){let t=Ie(e);if(!r(t.toLowerCase()))return t;for(let s=2;s<1e4;s++){let n=`_${s}`,o=Me(t,Math.max(1,32-n.length)).trim()+n;if(!r(o.toLowerCase()))return o}return`stk_${Ge.randomBytes(4).toString("hex")}`}var We=class{constructor(e,{createDirs:t=!0}={}){this.dataDir=it(e),this.indexPath=G.join(this.dataDir,"library.json"),this.fingerprintsPath=G.join(this.dataDir,"fingerprints.json"),this.mediaDir=G.join(this.dataDir,"media"),this.batchesDir=G.join(this.dataDir,"batches"),this.exportsDir=G.join(this.dataDir,"exports"),this.lockPath=G.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,t&&this._ensureDirs()}_ensureDirs(){M.mkdirSync(this.mediaDir,{recursive:!0}),M.mkdirSync(this.batchesDir,{recursive:!0}),M.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:Mt,updatedAt:new Date().toISOString(),prefs:{...nt,customAliases:{}},stickers:[]}}getPrefs({fresh:e=!1}={}){let t=this.readIndex({fresh:e}).prefs||{};return{...nt,...t,sortBy:tt(t.sortBy),customAliases:rt(t.customAliases)}}savePrefs(e={}){return he(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=rt(t.prefs?.customAliases),n={...nt,...t.prefs||{},...e};return e.lang!==void 0&&(n.lang=Ue(e.lang)),e.sortBy!==void 0?n.sortBy=tt(e.sortBy):n.sortBy=tt(n.sortBy),e.autoTagGuided!==void 0&&(n.autoTagGuided=!!e.autoTagGuided),e.aiCooldownLevel!==void 0&&(n.aiCooldownLevel=Ot(e.aiCooldownLevel)),n.customAliases=e.customAliases!==void 0?rt(e.customAliases):s,t.prefs=n,this._writeIndex(t),t.prefs})}_rebuildCache(e,t=-1,s=-1){let n=new Map,o=new Map,i=new Map,d=Object.create(null),a=0,h=0,p=0,S=0;for(let u of e.stickers){n.set(u.id,u),o.set(u.name,u),u.hash&&!i.has(u.hash)&&i.set(u.hash,u);let k=!u.category||u.category==="__proto__"||u.category==="constructor"||u.category==="prototype"?"\u65E5\u5E38\u53CD\u5E94":u.category;d[k]=(d[k]||0)+1,u.animated&&a++,u.annotated&&h++,u.pendingTag&&!u.annotated&&p++,u.pinned&&S++}return this._cache={checkedAt:Date.now(),mtimeMs:t,size:s,doc:e,byId:n,byName:o,byHash:i,stats:{total:e.stickers.length,animated:a,annotated:h,pendingTag:p,pinned:S,categories:d}},this._cache}_loadCache(e=!1){let t=Date.now();if(!e&&this._cache&&t-this._cache.checkedAt<100)return this._cache;let s;try{s=M.statSync(this.indexPath)}catch(o){if(o&&o.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${o?.code||o?.message}); refusing to overwrite existing data`)}if(!e&&this._cache&&this._cache.mtimeMs===s.mtimeMs&&this._cache.size===s.size)return this._cache.checkedAt=t,this._cache;let n;try{n=JSON.parse(M.readFileSync(this.indexPath,"utf8"))}catch(o){throw new Error(`Corrupted or unreadable library.json (${o?.message||o}); refusing to overwrite existing data`)}if(!n||!Array.isArray(n.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(n,s.mtimeMs,s.size)}readIndex({fresh:e=!1}={}){return this._loadCache(e).doc}_writeIndex(e){e.schemaVersion=Mt,e.updatedAt=Re(e.updatedAt);let t=JSON.stringify(e,null,2);try{de(this.indexPath,t)}catch(o){throw this._cache=null,o}let s=Date.now(),n=Buffer.byteLength(t,"utf8");try{let o=M.statSync(this.indexPath);s=o.mtimeMs,n=o.size}catch{}this._rebuildCache(e,s,n)}readFingerprints(){if(!M.existsSync(this.fingerprintsPath))return{};try{let e=JSON.parse(M.readFileSync(this.fingerprintsPath,"utf8"));return e&&typeof e=="object"?e:{}}catch{return{}}}writeFingerprints(e){let t={};for(let[s,n]of Object.entries(e||{})){if(!n||typeof n!="object")continue;let o={};for(let[i,d]of Object.entries(n))i.startsWith("_")||(o[i]=d);t[s]=o}de(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(e){let t=String(e?.hash||""),s=String(e?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(t)||!["png","jpg","gif","webp"].includes(s))throw new Error(`Invalid sticker media reference: "${e?.id||e?.name||"unknown"}"`);return`${t}.${s}`}mediaPathFor(e){let t=G.resolve(this.mediaDir,this._safeMediaFilename(e)),s=G.relative(this.mediaDir,t);if(!s||s.startsWith("..")||G.isAbsolute(s))throw new Error("Sticker media path escapes media directory");return t}mediaUriFor(e){return pn(this.mediaPathFor(e)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(e){return`![](${this.mediaUriFor(e)})`}listAll({fresh:e=!1}={}){return this._loadCache(e).doc.stickers}getById(e,{fresh:t=!1}={}){let s=this._loadCache(t).byId.get(e)||null;return s||t?s:this._loadCache(!0).byId.get(e)||null}getByName(e,{fresh:t=!1}={}){let s=Te(e),n=this._loadCache(t).byName.get(s)||null;return n||t?n:this._loadCache(!0).byName.get(s)||null}getByHash(e){return this._loadCache().byHash.get(e)||null}hasLiveMedia(e){try{let t=this.mediaPathFor(e),s=M.statSync(t);return s.isFile()&&s.size>0}catch{return!1}}readMediaBytes(e){let t=this.mediaPathFor(e);if(!M.existsSync(t))throw new Error(`Local media file not found: ${e.name}`);return M.readFileSync(t)}_evictMediaLru(e){let t=this._mediaLru.get(e);t!==void 0&&(this._mediaLru.delete(e),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-t.length))}_cleanupOrphanMedia(e,t,s=null){if(t.length===0)return!1;let n=new Set(e.map(a=>`${a.hash}.${a.ext}`)),o=new Set(e.map(a=>a.hash)),i=s||this.readFingerprints(),d=!1;for(let a of t){let h="";try{h=this._safeMediaFilename(a)}catch{continue}if(!n.has(h)){this._evictMediaLru(h);try{M.unlinkSync(this.mediaPathFor(a))}catch{}}a.hash&&!o.has(a.hash)&&i[a.hash]&&(delete i[a.hash],d=!0)}if(!s&&d)try{this.writeFingerprints(i)}catch{}return d}readMediaDataUrl(e){let t=`${e.hash}.${e.ext}`,s=this._mediaLru.get(t);if(s)return this._mediaLru.delete(t),this._mediaLru.set(t,s),s;let n=this.readMediaBytes(e),o=`data:${Sn(e.ext)};base64,${n.toString("base64")}`,i=o.length,d=32*1024*1024;if(i<4*1024*1024){for(;(this._mediaLruBytes+i>d||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(t,o),this._mediaLruBytes+=i}return o}toPublicDetail(e){let t=this.mediaUriFor(e);return{id:e.id,name:e.name,category:e.category,keywords:e.keywords,lore:e.lore||"",ext:e.ext,animated:!!e.animated,width:e.width||0,height:e.height||0,annotated:!!e.annotated,pendingTag:!!e.pendingTag,pinned:!!e.pinned,aiPolicy:Oe(e.aiPolicy),useCount:Number(e.useCount||0),createdAt:e.createdAt||"",updatedAt:e.updatedAt||"",token:`:${e.name}:`,original:t,reply:`![](${t})`}}_allocateUniqueName(e,t,s=null){let n=new Set(e.filter(o=>o.id!==s).map(o=>o.name.toLowerCase()));return ot(o=>n.has(o),t)}addSticker(e){let t=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...e}]);if(t.errors.length>0)throw new Error(t.errors[0]);return t.added.length>0?{added:!0,duplicate:!1,repaired:!1,sticker:t.added[0]}:{added:!1,duplicate:!0,repaired:t.repaired>0,sticker:t.duplicates[0]}}addStickersBatch(e){return!Array.isArray(e)||e.length===0?{added:[],duplicates:[],repaired:0,errors:[]}:he(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=new Map,n=new Set,o=new Map;for(let g of t.stickers)s.set(g.name.toLowerCase(),g),n.add(g.id),g.hash&&(!o.has(g.hash)||!this.hasLiveMedia(o.get(g.hash))&&this.hasLiveMedia(g))&&o.set(g.hash,g);let i=this.readFingerprints(),d=!1,a=!1,h=0,p=[],S=[],u=[],k=Date.now(),T=0,j=(g,{buffer:v,ext:D,hash:P,meta:x})=>{if(this.hasLiveMedia(g)){S.push(g);return}let W=g.ext,O=`${g.hash}.${W}`,b=`${P}.${D}`,U=G.join(this.mediaDir,b);if(de(U,v),this._evictMediaLru(O),b!==O&&(this._evictMediaLru(b),W&&W!==D)){let L=G.join(this.mediaDir,O);try{let K=M.statSync(L);K.isFile()&&K.size===0&&!t.stickers.some(Z=>Z!==g&&Z.hash===g.hash&&Z.ext===W)&&M.unlinkSync(L)}catch{}}g.hash=P,g.ext!==D&&(g.ext=D),g.bytes=v.length,g.width=x.width?Number(x.width):Number(g.width||0),g.height=x.height?Number(x.height):Number(g.height||0),g.animated=!!(x.animated??D==="gif"),x.dhash?g.dhash=x.dhash:g.dhash===void 0&&(g.dhash=null),g.updatedAt=Re(g.updatedAt,k+T),T++;for(let L of t.stickers)L!==g&&L.hash===P&&!this.hasLiveMedia(L)&&(L.ext=D,L.bytes=v.length,x.width&&(L.width=Number(x.width)),x.height&&(L.height=Number(x.height)),L.animated=g.animated,x.dhash&&(L.dhash=x.dhash),L.updatedAt=g.updatedAt);x.fingerprint&&(i[P]=x.fingerprint,a=!0),d=!0,h++,S.push(g)};for(let g of e)try{let{name:v,category:D="\u65E5\u5E38\u53CD\u5E94",keywords:P="",lore:x="",aiPolicy:W,buffer:O,meta:b={},annotated:U=!1,pendingTag:L=!1,dedupeByHash:K=!0,autoRename:Z=!0}=g;if(!Buffer.isBuffer(O)||O.length===0)throw new Error("Image buffer is empty");if(O.length>Nt)throw new Error(`Sticker exceeds maximum size of ${Math.round(Nt/1024/1024)} MiB`);let I=b.ext||st(O);if(!I)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let N=g.hash||Bt(O);if(K&&o.has(N)){j(o.get(N),{buffer:O,ext:I,hash:N,meta:b});continue}let re=Ie(v||(Z?`sticker_${N.slice(0,6)}`:"")),z=s.get(re.toLowerCase());if(z){if(!Z){if(z.hash===N){j(z,{buffer:O,ext:I,hash:N,meta:b});continue}throw new Error(`Sticker name "${re}" already exists`)}re=ot(te=>s.has(te),re)}let ie=G.join(this.mediaDir,`${N}.${I}`),ae=!1;try{let te=M.statSync(ie);ae=te.isFile()&&te.size>0}catch{}ae||(de(ie,O),this._evictMediaLru(`${N}.${I}`));let ge=`stk_${N.slice(0,12)}`;n.has(ge)&&(ge=`stk_${N.slice(0,8)}_${Ge.randomBytes(2).toString("hex")}`);let me=ze(x),Ce=W!==void 0&&$e(W)?Oe(W):"normal",E={id:ge,name:re,category:Be(D||"\u65E5\u5E38\u53CD\u5E94"),keywords:He(P),...me?{lore:me}:{},...Ce!=="normal"?{aiPolicy:Ce}:{},hash:N,dhash:b.dhash||null,ext:I,animated:!!(b.animated??I==="gif"),width:Number(b.width||0),height:Number(b.height||0),bytes:O.length,annotated:!!U,pendingTag:!!L,pinned:!1,useCount:0,createdAt:new Date(k+T).toISOString(),updatedAt:new Date(k+T).toISOString()};T++,t.stickers.push(E),s.set(re.toLowerCase(),E),n.add(ge),o.set(N,E),p.push(E),d=!0,b.fingerprint&&(i[N]=b.fingerprint,a=!0)}catch(v){u.push(v.message)}let B=[],Y=[];if(p.length>0){let g=new Set(p.map(D=>D.id)),v=[];for(let D of t.stickers)D.isStarter&&!D.pinned&&!D.annotated&&!g.has(D.id)?B.push(D):v.push(D);B.length>0&&(t.stickers=v)}if(d&&this._writeIndex(t),B.length>0&&(this._cleanupOrphanMedia(t.stickers,B,i)&&(a=!0),De(this.dataDir,new Set(t.stickers.map(g=>g.id)))),a)try{this.writeFingerprints(i)}catch(g){Y.push(`Failed to persist fingerprints cache: ${g?.message||g}`)}return{added:p,duplicates:S,repaired:h,errors:u,...Y.length>0?{warnings:Y}:{},removedStarter:B.length}})}_findByKey(e,t){return e.find(s=>s.id===t)||e.find(s=>s.name===t)||null}updateSticker(e,{newName:t,category:s,keywords:n,lore:o,annotated:i,pendingTag:d,aiPolicy:a,promoteAnnotatedOnMetaDiff:h=!1}={}){return he(this.lockPath,()=>{let p=this.readIndex({fresh:!0}),S=Te(e),u=this._findByKey(p.stickers,S);if(!u)throw new Error(`Sticker not found: "${S}"`);let k=u.name;if(a!==void 0&&!$e(a))throw new Error(`Invalid aiPolicy: "${a}"`);let T=u.name;if(t!==void 0&&String(t).trim()&&(T=Ie(t),T.toLowerCase()!==u.name.toLowerCase()&&p.stickers.some(L=>L.id!==u.id&&L.name.toLowerCase()===T.toLowerCase())))throw new Error(`Sticker name "${T}" already exists`);let j=T!==u.name,B=s!==void 0?Be(s):u.category,Y=s!==void 0&&B!==Be(u.category||"\u65E5\u5E38\u53CD\u5E94"),g=n!==void 0?He(n):u.keywords,v=n!==void 0&&g!==He(u.keywords||""),D=o!==void 0?ze(o):void 0,P=o!==void 0&&D!==ze(u.lore||""),O=h?j||Y||v||P:t!==void 0||s!==void 0||n!==void 0||o!==void 0,b=!!u.pendingTag&&!u.annotated&&i===void 0&&d===void 0&&!g&&!Y&&!v;if(u.name=T,u.category=B,u.keywords=g,o!==void 0&&(D?u.lore=D:delete u.lore),a!==void 0){let L=Oe(a);L==="normal"?delete u.aiPolicy:u.aiPolicy=L}let U=i!==void 0?!!i:O&&!b?!0:void 0;return U!==void 0&&(u.annotated=U),d!==void 0?u.pendingTag=!!d:!b&&O&&(g.length>0||U===!0)&&(u.pendingTag=!1),u.updatedAt=Re(u.updatedAt),this._writeIndex(p),{oldName:k,sticker:u}})}applyBatchTags(e,{markAnnotated:t=!1,onlyPending:s=!1,expectedUpdatedAt:n=null,updatedIds:o=null}={}){return!Array.isArray(e)||e.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:he(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),d=0,a=[],h={manual_only:[],dampen:[]};for(let p of e){let S=Te(p?.id||p?.name),u=this._findByKey(i.stickers,S);if(!u){a.push(`Sticker not found: ${S}`);continue}if(!(s&&(!u.pendingTag||u.annotated||n&&Object.prototype.hasOwnProperty.call(n,u.id)&&(u.updatedAt||"")!==n[u.id])))try{let k=p.name&&String(p.name).trim()?Ie(p.name):"",T=p.keywords!==void 0?He(p.keywords,{stripFormatNoise:!t}):void 0;if(s&&(!k||!T)){a.push(`${S}: missing required name or keywords`);continue}if(k&&(u.name=this._allocateUniqueName(i.stickers,k,u.id)),p.category&&String(p.category).trim()&&(u.category=Be(p.category)),T!==void 0&&(u.keywords=T),p.lore!==void 0){let j=ze(p.lore,{stripPlaceholders:!t});j?u.lore=j:t&&delete u.lore}if(!u.annotated||t){let j=p.aiPolicy??p.ai_policy,B=P=>P==="manual_only"?3:P==="dampen"?2:P==="boost"?0:1,Y=j!==void 0&&$e(j),g=Y?Oe(j):"normal",v=p.risk!==void 0?En(p.risk):"normal",D=Oe(u.aiPolicy);if(t)Y?g==="normal"?delete u.aiPolicy:u.aiPolicy=g:!u.aiPolicy&&(v==="manual_only"||v==="dampen")&&(u.aiPolicy=v,h[v].push({id:u.id,name:u.name,lore:u.lore||""}));else{let P=B(v)>=B(g)?v:g;(P==="manual_only"||P==="dampen")&&B(P)>B(D)&&(u.aiPolicy=P,h[P].push({id:u.id,name:u.name,lore:u.lore||""}))}}u.pendingTag=!1,t&&(u.annotated=!0),u.updatedAt=Re(u.updatedAt),d++,Array.isArray(o)&&o.push(u.id)}catch(k){a.push(`${S}: ${k.message}`)}}return d>0&&this._writeIndex(i),{updated:d,errors:a,safetyProtected:h}})}togglePin(e){return he(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=Te(e),n=this._findByKey(t.stickers,s);if(!n)throw new Error(`Sticker not found: "${s}"`);return n.pinned=!n.pinned,n.updatedAt=Re(n.updatedAt),this._writeIndex(t),n})}recordUsage(e,{defer:t=!1}={}){let s=Te(e);if(t){let n=this.getById(s)||this.getByName(s);return n?(n.useCount=(n.useCount||0)+1,n.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(n.id,(this._pendingUsage.get(n.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),n):null}return he(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),o=this._findByKey(n.stickers,s);return o?(o.useCount=(o.useCount||0)+1,o.lastUsedAt=new Date().toISOString(),this._writeIndex(n),o):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let e=new Map(this._pendingUsage);this._pendingUsage.clear();try{he(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=!1,n=new Date().toISOString();for(let[o,i]of e){let d=t.stickers.find(a=>a.id===o);d&&(d.useCount=(d.useCount||0)+i,d.lastUsedAt=n,s=!0)}s&&this._writeIndex(t)})}catch{}}deleteSticker(e,{strictId:t=!1}={}){return he(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),n=t?String(e??"").trim():Te(e),o=t?s.stickers.find(a=>a.id===n)||null:this._findByKey(s.stickers,n),i=o?s.stickers.indexOf(o):-1;if(i===-1)throw new Error(`Sticker not found: "${n}"`);let[d]=s.stickers.splice(i,1);return this._writeIndex(s),this._cleanupOrphanMedia(s.stickers,[d]),De(this.dataDir,new Set(s.stickers.map(a=>a.id))),d})}deleteStickersBatch({ids:e=[],clearAll:t=!1}={}){let s=t===!0,n=s?null:new Set((Array.isArray(e)?e:[]).map(o=>String(o??"").trim()).filter(Boolean));return!s&&n.size===0?{deletedCount:0,deletedIds:[]}:he(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=[],d=[];for(let a of o.stickers)s||n.has(a.id)?i.push(a):d.push(a);return i.length===0?{deletedCount:0,deletedIds:[]}:(o.stickers=d,this._writeIndex(o),this._cleanupOrphanMedia(d,i),De(this.dataDir,new Set(d.map(a=>a.id))),{deletedCount:i.length,deletedIds:i.map(a=>a.id)})})}stats(){let e=this._loadCache().stats;return{...e,categories:{...e.categories}}}doctor({repair:e=!1}={}){let t=process.platform==="win32"||process.platform==="darwin",s=i=>t?String(i||"").toLowerCase():String(i||""),n=()=>{let i=M.existsSync(this.indexPath),d=M.existsSync(this.mediaDir),a=M.existsSync(this.fingerprintsPath),h=M.existsSync(this.batchesDir),p=et(this.dataDir),S=p.exists;if(!i&&!d&&!a&&!h&&!S)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],extMismatches:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let u=[],k=new Map;if(d)for(let E of M.readdirSync(this.mediaDir)){if(Pt(E))continue;let te=G.join(this.mediaDir,E);try{if(M.statSync(te).isFile()){u.push(E);let oe=E.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(oe){let le=oe[1].toLowerCase();k.has(le)||k.set(le,[]),k.get(le).push(E)}}}catch{}}let T=!1,j=null;if(i)try{j=this.readIndex({fresh:!0})}catch{T=!0}let B=!i&&u.length>0,Y=j&&Array.isArray(j.stickers)?j.stickers:[],g=[],v=[],D=[],P=[],x=[],W=[],O=new Set,b=new Set;if(!T&&!B)for(let E of Y){let te="",oe=!1;try{te=this._safeMediaFilename(E),oe=M.existsSync(G.join(this.mediaDir,te))}catch{oe=!1}let le=null,ke=null;if(!oe&&typeof E?.hash=="string"&&/^[a-f0-9]{64}$/i.test(E.hash)){let Ee=k.get(E.hash.toLowerCase())||[];for(let Ae of Ee)try{let V=st(M.readFileSync(G.join(this.mediaDir,Ae))),_e=G.extname(Ae).slice(1).toLowerCase();if(V&&V===_e){le=_e,ke=Ae,oe=!0,v.push({id:E.id||"",name:E.name||"",hash:E.hash,oldExt:E.ext||"",actualExt:_e});break}}catch{}}if(!oe){g.push({id:E.id||"",name:E.name||"",hash:E.hash||"",ext:E.ext||""});continue}W.push(le?{...E,hash:E.hash.toLowerCase(),ext:le,_repairedExt:!0,_actualFile:ke,_origRecord:E}:E);let be=String(E.id||"").trim();!be||O.has(be)?P.push({id:be,name:E.name||""}):O.add(be);let Se=String(E.name||""),we="",ve=!1;try{we=Ie(Se),ve=!!Se&&we===Se}catch{we="",ve=!1}if(ve||x.push({id:be,name:Se}),we){let Ee=we.toLowerCase();b.has(Ee)?D.push({id:be,name:Se}):b.add(Ee)}}let U=new Set,L=new Set;for(let E of W){try{U.add(s(this._safeMediaFilename(E)))}catch{}E._actualFile&&U.add(s(E._actualFile)),E.hash&&L.add(String(E.hash).toLowerCase())}let K=T||B?[]:u.filter(E=>!U.has(s(E))),Z=!1,I={};if(a)try{let E=JSON.parse(M.readFileSync(this.fingerprintsPath,"utf8"));E&&typeof E=="object"&&!Array.isArray(E)?I=E:Z=!0}catch{Z=!0}let N=T||B||Z?[]:Object.keys(I).filter(E=>!L.has(E)),re=T||B||Z?[]:Object.entries(I).filter(([E,te])=>L.has(E)&&te&&typeof te=="object"&&Object.keys(te).some(oe=>oe.startsWith("_"))).map(([E])=>E),z=[];if(h)for(let E of M.readdirSync(this.batchesDir)){let te=G.join(this.batchesDir,E);try{M.statSync(te).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(?:png|jpg|webp)$/i.test(E)||/^tag_batch_[a-z0-9_]+\.snap\.json$/i.test(E)||E.endsWith(".tmp"))&&z.push(E)}catch{}}let ie=S&&p.corrupted&&!p.ioError,ae=new Set(W.map(E=>E.id)),ge=T||B||!S||ie||p.ioError?[]:Object.keys(p.state.items||{}).filter(E=>!ae.has(E)),me={corruptedIndex:T,missingIndexWithMedia:B,corruptedFingerprints:Z,corruptedUsageState:ie,missingMedia:g,extMismatches:v,orphanMedia:K,staleFingerprints:N,bloatedFingerprints:re,staleUsageItems:ge,duplicateNames:D,duplicateIds:P,invalidNames:x,staleBatches:z},Ce=(T?1:0)+(B?1:0)+(Z?1:0)+(ie?1:0)+g.length+v.length+K.length+N.length+re.length+ge.length+D.length+P.length+x.length+z.length;return{empty:!1,doc:j,hasIndex:i,corruptedIndex:T,missingIndexWithMedia:B,corruptedFingerprints:Z,corruptedUsageState:ie,stickers:Y,keptStickers:W,fps:I,issues:me,issueCount:Ce}},o=()=>{let i=n(),d={removedBrokenEntries:0,removedOrphanMedia:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0};if(i.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:i.issues,repairedCounts:d,backupPath:null};let a=null,h=null,p=!1;if(e&&i.issueCount>0){let{doc:u,hasIndex:k,corruptedIndex:T,missingIndexWithMedia:j,corruptedFingerprints:B,keptStickers:Y,fps:g,issues:v}=i;if(!T&&!j){if((v.missingMedia.length>0||v.extMismatches.length>0||v.duplicateIds.length>0||v.invalidNames.length>0||v.duplicateNames.length>0)&&u){if(k){let O=new Date().toISOString().replace(/[:.]/g,"-");a=G.join(this.dataDir,`library.json.bak.${O}`),de(a,M.readFileSync(this.indexPath))}let P=new Set,x=new Set,W=[];for(let O of Y){let b={...O},U=b._actualFile||null,L=b._origRecord||null,K=!!b._repairedExt;if(delete b._repairedExt,delete b._actualFile,delete b._origRecord,U){let re=`${b.hash}.${b.ext}`;if(U!==re){let z=G.join(this.mediaDir,U),ie=G.join(this.mediaDir,re);if(!M.existsSync(ie))try{M.renameSync(z,ie),this._evictMediaLru(U)}catch{let ae=L?{...L}:{...b};ae.id&&P.add(String(ae.id).trim()),ae.name&&x.add(String(ae.name).toLowerCase()),W.push(ae);continue}}}let Z=String(b.id||"").trim();(!Z||P.has(Z))&&(b.id=`stk_${Ge.randomBytes(6).toString("hex")}`,K=!0),P.add(b.id);let I="";try{I=Ie(b.name||"")}catch{I=`sticker_${b.id.slice(-6)}`}let N=ot(re=>x.has(re),I);x.add(N.toLowerCase()),N!==b.name&&(b.name=N,K=!0),K&&(b.updatedAt=new Date().toISOString(),d.fixedMetadata++),W.push(b)}d.removedBrokenEntries=v.missingMedia.length,u.stickers=W,this._writeIndex(u),p=!0}if(v.orphanMedia.length>0){let P=new Date().toISOString().replace(/[:.]/g,"-");h=G.join(this.dataDir,`orphan_media.bak.${P}`),M.mkdirSync(h,{recursive:!0});for(let x of v.orphanMedia){let W=G.join(this.mediaDir,x),O=G.join(h,x);try{try{M.renameSync(W,O)}catch{M.copyFileSync(W,O),M.unlinkSync(W)}this._evictMediaLru(x),d.removedOrphanMedia++,p=!0}catch{}}}if(B){let P=new Date().toISOString().replace(/[:.]/g,"-");try{de(G.join(this.dataDir,`fingerprints.json.bak.${P}`),M.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints({}),d.resetCorruptedFingerprints=1,p=!0}else if(v.staleFingerprints.length>0||v.bloatedFingerprints.length>0){for(let P of v.staleFingerprints)delete g[P];this.writeFingerprints(g),d.prunedFingerprints=v.staleFingerprints.length,d.compactedFingerprints=v.bloatedFingerprints.length,p=!0}}if(v.corruptedUsageState||!T&&!j&&v.staleUsageItems.length>0){let D=T||j?null:new Set((u?u.stickers:Y).map(x=>x.id)),P=De(this.dataDir,D,{resetOnCorrupt:!!v.corruptedUsageState});P.resetCorrupted&&(d.resetCorruptedUsageState=1,p=!0),P.pruned>0&&(d.prunedUsageItems=P.pruned,p=!0)}for(let D of v.staleBatches)try{M.unlinkSync(G.join(this.batchesDir,D)),d.cleanedBatches++,p=!0}catch{}}let S=e&&p?n():i;return{healthy:S.issueCount===0,hadIssues:i.issueCount>0,repaired:p,dataDir:this.dataDir,totalStickers:S.stickers.length,issueCount:S.issueCount,issues:S.issues,repairedCounts:d,backupPath:a,orphanBackupDir:h}};return e?(this._ensureDirs(),he(this.lockPath,o)):o()}_hasExistingMediaFiles(){if(!M.existsSync(this.mediaDir))return!1;try{for(let e of M.readdirSync(this.mediaDir))if(!Pt(e))try{if(M.statSync(G.join(this.mediaDir,e)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(e,{lang:t}={}){if(!e||M.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let s=Ct(t),n=G.join(e,"assets","starter",s==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),o=G.join(e,"assets","starter","welcome_sticker.png"),i=M.existsSync(n)?n:o;return M.existsSync(i)?he(this.lockPath,()=>{if(M.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let d=M.readFileSync(i),a=st(d);if(!a)return!1;let h=Bt(d),p=G.join(this.mediaDir,`${h}.${a}`);M.existsSync(p)||de(p,d);let S=new Date().toISOString(),u=this._emptyIndex();return u.seededStarter=!0,u.stickers.push({id:`stk_${h.slice(0,12)}`,name:s==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:s==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:h,dhash:null,ext:a,animated:!1,width:256,height:256,bytes:d.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:S,updatedAt:S}),this._writeIndex(u),!0}):!1}};var Dt=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|\bdon'?t cry\b(?!-)|\bdon'?t be sad\b(?!-)|\bit'?s okay\b(?!-)|\bit'?s ok\b(?!-)|\bcheer up\b(?!-))/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|(?<!不|没|怎么|哪|岂)可以(?=(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*(?:$|[，,。.!！;；、~\s]))(?![^，。！!;\n]{0,12}[吗呢吧么?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|(?<!-)\bok\b(?!-)|(?<!-)\bokay\b(?!-)|(?<!-)\bnice\b(?!-)|(?<!-)\bgood\b(?!-)(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b(?!-)|(?<!-)\bfixed\b(?!-)|(?<!-)\bworks\b(?!-))/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b(?!-)|(?<!-)\bfire\b(?!-)|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b(?!-)|\bcinema\b)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function Rt(r,e,t,s=5,n=null){if(!Array.isArray(e)||e.length===0)return null;let o=String(r||"").replace(/\u200B/g,""),i=o.trim();if(!i)return null;let d=o;if(o.includes("`")||o.includes("~")){let c=o.length,l=0,A="";for(;l<c;){if(l===0||o.charCodeAt(l-1)===10){let f=l;for(;f<c&&f-l<3&&o.charCodeAt(f)===32;)f++;let m=f<c?o.charCodeAt(f):-1;if(m===96||m===126){let w=0;for(;f+w<c&&o.charCodeAt(f+w)===m;)w++;if(w>=3){let _=o.indexOf(`
`,f+w),C=!0;if(m===96){let H=_===-1?c:_;for(let R=f+w;R<H;R++)if(o.charCodeAt(R)===96){C=!1;break}}if(C){let H=_===-1?c:_+1,R=-1;for(;H<c;){let Q=o.indexOf(`
`,H),ee=Q===-1?c:Q,F=H;for(;F<ee&&F-H<3&&o.charCodeAt(F)===32;)F++;let X=0;for(;F+X<ee&&o.charCodeAt(F+X)===m;)X++;let ce=F+X;for(;ce<ee&&(o.charCodeAt(ce)===32||o.charCodeAt(ce)===9||o.charCodeAt(ce)===13);)ce++;if(X>=w&&ce===ee){R=Q===-1?c:Q+1;break}H=Q===-1?c:Q+1}if(R===-1)return null;A+=" ",l=R;continue}}}}if(o.charCodeAt(l)===96){let f=0;for(;l+f<c&&o.charCodeAt(l+f)===96;)f++;let m=l+f,w=-1,_=!1;for(;m<c;){if(o.charCodeAt(m)===10){let C=m+1;for(;C<c&&(o.charCodeAt(C)===32||o.charCodeAt(C)===9||o.charCodeAt(C)===13);)C++;if(C<c&&o.charCodeAt(C)===10){_=!0;break}}if(o.charCodeAt(m)===96){let C=0;for(;m+C<c&&o.charCodeAt(m+C)===96;)C++;if(C===f){w=m+C;break}m+=C;continue}m++}if(w!==-1){A+=" ",l=w;continue}if(!_)return null;A+=o.slice(l,l+f),l+=f;continue}A+=o[l++]}d=A}let a=new Set;for(let c=0;c<e.length;c++){let l=e[c]?._nameL??String(e[c]?.name||"").toLowerCase();l&&a.add(l)}let h=(c,l)=>{if(l<=0)return!0;let A=c[l-1];return/\s/.test(A)||A.charCodeAt(0)>127},p=(c,l)=>{if(!c||c.indexOf(":")===-1||a.size===0)return c;let A=c.length,y="",f=0;for(;f<A;){if(c.charCodeAt(f)!==58){let _=c.indexOf(":",f);if(_===-1){y+=c.slice(f);break}y+=c.slice(f,_),f=_;continue}let m=-1,w=Math.min(A,f+66);for(let _=f+1;_<w;_++){let C=c.charCodeAt(_);if(C===10||C===13)break;if(C===58){m=_;break}}if(m>f+1&&h(c,f)){let _=c.slice(f+1,m);if(Array.from(_).length<=32&&a.has(_.toLowerCase())){y+=l,f=m+1;continue}}if(m>f){y+=c.slice(f,m),f=m;continue}y+=":",f++}return y},S=o.match(/:([^:\s\r\n`]{1,36})$/);if(S&&Array.from(S[1]).length<=18){let c=o.length-S[0].length,l=c>0?o[c-1]:"",A=o.lastIndexOf(`
`,c-1)+1,y=o.slice(A,c),f=h(o,c),m=/^[A-Za-z0-9_\u0080-\uFFFF]|^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(S[1]),w=p(y,""),_=!1,C=w.lastIndexOf(":");if(C>=0&&h(w,C)){let R=w.slice(C+1);R.length>0&&R.length<=64&&!/^\s/.test(R)&&Array.from(R).length<=32&&a.has(R.toLowerCase())&&(_=!0)}let H=c>0&&!/\s/.test(l)&&_;if(f&&m&&!H){let R=S[1].toLowerCase(),Q=[];for(let ee=0;ee<e.length;ee++){let F=e[ee],X=F._nameL??(F.name||"").toLowerCase(),ce=F._kwL??(F.keywords||"").toLowerCase(),Le=F._loreL??(F.lore||"").toLowerCase(),ne=F._catL??(F.category||"").toLowerCase(),$=0;X===R?$+=160:X.startsWith(R)?$+=95:X.includes(R)&&($+=65),ce.includes(R)&&($+=32),Le&&Le.includes(R)&&($+=26),ne.includes(R)&&($+=20),$>0&&($+=F._boost??(F.annotated?16:0)+(F.pinned?14:0)+Math.min(8,F.useCount||0),Q.push({score:$,sticker:F}))}return Q.sort((ee,F)=>F.score-ee.score),Q.length===0?null:{mode:"colon",trigger:S[0],replaceLen:S[0].length,items:Q.slice(0,s).map(ee=>ee.sticker)}}}let u=d.trim();if(/[\r\n]/.test(i)||u.length<2||u.length>48||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(u))return null;let k=u.replace(/\s+$/,"");if(k.endsWith(":")&&a.size>0){let c=k.lastIndexOf(":",k.length-2);if(c>=0&&k.length-2-c<=64&&h(k,c)){let l=k.slice(c+1,-1);if(l&&!/[\r\n]/.test(l)&&Array.from(l).length<=32&&a.has(l.toLowerCase()))return null}}let T=c=>c>=48&&c<=57||c>=97&&c<=122||c===95,j=c=>T(c)||c===45,B=c=>{for(let l=0;l<c.length;l++)if(c.charCodeAt(l)>127)return!1;return c.length>0},Y=(c,l,A=!1)=>{let y=l.length;if(!c||!y||y>c.length)return-1;let f=T(l.charCodeAt(0)),m=l.charCodeAt(y-1),w=!1;if(T(m))if(A)w=!0;else if(!l.includes(" ")&&!l.includes("-"))w=y<=3;else{let C=0;for(let H=y-1;H>=0&&T(l.charCodeAt(H));H--)C++;w=C<=3}let _=0;for(;_<=c.length-y;){let C=c.indexOf(l,_);if(C<0)return-1;let H=!f||C===0||!T(c.charCodeAt(C-1)),R=!w||C+y>=c.length||!T(c.charCodeAt(C+y));if(H&&R)return C;_=C+1}return-1},g=(c,l)=>!c||!l?!1:B(l)?Y(c,l)>=0?!0:l.includes(" ")?Y(c,l.replace(/ /g,"-"))>=0:l.includes("-")?Y(c,l.replace(/-/g," "))>=0:!1:c.includes(l),v=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/,D=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)){0,3}\s+$/i,P=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,x=(c,l)=>{if(l<=0)return!1;let A=c.slice(Math.max(0,l-40),l);return A?D.test(A)||v.test(A):!1},W=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),O=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),b=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),U=p(u," ").trim();if(!U)return null;let L=U.split(/[\r\n，,。.!！;；、]+/).map(c=>c.trim()).filter(Boolean),K=L[L.length-1]||U,Z=K.replace(/^[\s:："'“”‘’()（）\[\]【】~～]+|[:：?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),I=Z.toLowerCase();if(!I||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(I)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(I)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(I)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(I))return null;let N=I.split(/\s+/).filter(Boolean),re=N[N.length-1]||I,z=re;for(;z.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(z);)z=z.slice(0,-1);let ie=new Set,ae=[],ge=Array.isArray(t)?t:[],me=!1;for(let c=0;c<ge.length;c++){let l=ge[c];if(!l||!l.exclusive||!l.match)continue;if(l.match.exec(K)){me=!0;for(let y=0;y<l.expand.length;y++){let f=String(l.expand[y]||"").toLowerCase();(f.length>=2||f.length===1&&f.charCodeAt(0)>127)&&ie.add(f)}break}}if(!me)for(let c=0;c<ge.length;c++){let l=ge[c];if(!l||l.exclusive||!l.match)continue;let A=l.match.exec(K);if(A&&!(!l.allowNegated&&x(K,A.index))){for(let y=0;y<l.expand.length;y++){let f=String(l.expand[y]||"").toLowerCase();(f.length>=2||f.length===1&&f.charCodeAt(0)>127)&&ie.add(f)}if(Array.isArray(l.branches)&&l.branches.length>1)for(let y=0;y<l.branches.length;y++){let f=l.branches[y];if(Array.isArray(f)&&f.length>0){let m=[];for(let w=0;w<f.length;w++){let _=String(f[w]||"").toLowerCase();(_.length>=2||_.length===1&&_.charCodeAt(0)>127)&&m.push(_)}m.length>0&&ae.push(m)}}}}if(!me&&n&&typeof n=="object"&&!Array.isArray(n)){let c=Object.entries(n),l=Math.min(c.length,64);for(let A=0;A<l;A++){let y=String(c[A][0]||"").trim(),f=c[A][1];if(!y||!Array.isArray(f)||f.length===0)continue;let m=y.split("|").map(C=>C.trim().toLowerCase()).filter(Boolean),w=!1;for(let C=0;C<m.length;C++){let H=m[C];if(!H)continue;let R=-1;if(B(H)){let Q=H.length,ee=0;for(;ee<=I.length-Q;){let F=I.indexOf(H,ee);if(F<0)break;let X=F===0||!j(I.charCodeAt(F-1)),ce=F+Q>=I.length||!j(I.charCodeAt(F+Q));if(X&&ce){R=F;break}ee=F+1}}else R=I.indexOf(H);if(R>=0&&!x(I,R)){w=!0;break}}if(!w)continue;if(f.some(C=>Array.isArray(C))){let C=Math.min(f.length,8);for(let H=0;H<C;H++){let R=f[H];if(!Array.isArray(R))continue;let Q=[],ee=Math.min(R.length,12);for(let F=0;F<ee;F++){let X=String(R[F]||"").trim().toLowerCase();(X.length>=2||X.length===1&&X.charCodeAt(0)>127)&&(Q.push(X),ie.add(X))}Q.length>0&&ae.push(Q)}}else{let C=Math.min(f.length,24);for(let H=0;H<C;H++){let R=String(f[H]||"").trim().toLowerCase();(R.length>=2||R.length===1&&R.charCodeAt(0)>127)&&ie.add(R)}}}}if(!me&&ie.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)\s+(?:(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(I)||/(?:^|[我你他她它咱这那也真都并还])(?:不是|并非)?(?:不怎么|不要|不太|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|难过|伤心|委屈|破防|急|慌|怕|累|困|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(z)))return null;let Ce=/(?:这样也?|那也?|这也?)?可以(?:[的了]?(?:吗|呢|吧|么)\s*[?？]*|\s*[?？]+)$/i.test(K),E=Ce||!/可以(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*$/.test(Z),te=c=>E&&c==="\u53EF\u4EE5"||Ce&&/^(?:这样也?|那也?|这也?)?可以[的了]?$/.test(c),oe=new Set,le=c=>{let l=String(c||"").trim();l.length<2||l.length>24||te(l)||!l.includes(" ")&&(W.has(l)||O.has(l))||oe.add(l)};if(me)I.length>=2&&I.length<=24&&le(I);else{if(I.length>=2&&I.length<=24&&le(I),N.length>=2){let c=[],l=0;for(let w=0;w<N.length;w++){let _=I.indexOf(N[w],l),C=_>=0?_:l;c.push(C),l=C+N[w].length}let A=-1;for(let w=Math.max(0,N.length-5);w<N.length;w++)P.test(N[w])&&(A=w);if(N.length>=3){let w=c[N.length-3];x(I,w)||le(N.slice(-3).join(" "))}let y=c[N.length-2];A!==N.length-3&&!x(I,y)&&le(N.slice(-2).join(" "));let f=N[N.length-1],m=c[N.length-1];f.length>=2&&A<0&&!x(I,m)&&le(f)}if(z!==re&&z.length>=2&&z.length<=24){let c=I.lastIndexOf(z);(c<0||!x(I,c))&&le(z)}if(/[^\x00-\x7f]/.test(re)){let c=/[a-z0-9_]{2,}/g,l;for(;(l=c.exec(re))!==null;)!W.has(l[0])&&!x(re,l.index)&&le(l[0])}}let ke=new Set,be=new Set;if(!me&&/[\u4e00-\u9fa5]/.test(z)){let c=Math.max(0,z.length-7),l=z.slice(c),A=l.length;if(A>=3){let y=l.slice(-3),f=c+A-3;/^[\u4e00-\u9fa5]{3}$/.test(y)&&!te(y)&&!oe.has(y)&&!x(z,f)&&ke.add(y)}if(A>=2){let y=l.slice(-2),f=c+A-2;/^[\u4e00-\u9fa5]{2}$/.test(y)&&!O.has(y)&&!te(y)&&!oe.has(y)&&!x(z,f)&&ke.add(y)}for(let y=0;y<=A-3;y++){let f=l.slice(y,y+3);/^[\u4e00-\u9fa5]{3}$/.test(f)&&!te(f)&&!oe.has(f)&&!ke.has(f)&&!x(z,c+y)&&be.add(f)}for(let y=0;y<=A-2;y++){let f=l.slice(y,y+2);/^[\u4e00-\u9fa5]{2}$/.test(f)&&!O.has(f)&&!te(f)&&!oe.has(f)&&!ke.has(f)&&!x(z,c+y)&&be.add(f)}}let Se="";if(!me&&ie.size===0&&z.length>=2&&z.length<=6){let c=z.slice(-2),l=z.length-2;/^([\u4e00-\u9fa5])\1$/.test(c)&&!b.has(c)&&!x(z,l)&&(Se=c[0])}let we=Array.from(oe),ve=Array.from(ke),Ee=Array.from(be),Ae=Array.from(ie);if(we.length===0&&ve.length===0&&Ee.length===0&&Ae.length===0&&!Se)return null;let V=[],_e=24;for(let c=0;c<e.length;c++){let l=e[c];if(l.pendingTag)continue;let A=l._nameL??(l.name||"").toLowerCase(),y=l._kwL??(l.keywords||"").toLowerCase(),f=l._loreL??(l.lore||"").toLowerCase(),m=l._catL??(l.category||"").toLowerCase(),w=0,_=0,C=0,H=0;for(let ne=0;ne<we.length;ne++){let $=we[ne],ue=$.includes(" "),fe=$.length>=3;if(A===$)95>w&&(w=95);else if(g(A,$)){let pe=ue?82:fe?68:58;pe>w&&(w=pe)}if(g(y,$)){let pe=ue?64:fe?50:42;pe>_&&(_=pe)}if(f&&g(f,$)){let pe=ue?56:fe?42:36;pe>C&&(C=pe)}g(m,$)&&18>H&&(H=18)}let R=w>0||_>0||C>0,Q=0,ee=0,F=0;for(let ne=0;ne<ve.length;ne++){let $=ve[ne],ue=$.length>=3;if(g(A,$)){let fe=ue?52:42;fe>Q&&(Q=fe)}if(g(y,$)){let fe=ue?38:30;fe>ee&&(ee=fe)}if(f&&g(f,$)){let fe=ue?34:26;fe>F&&(F=fe)}}let X=0;for(let ne=0;ne<Ee.length;ne++){let $=Ee[ne],ue=$.length>=3;g(A,$)&&(X+=ue?40:24),g(y,$)&&(X+=ue?30:18),f&&g(f,$)&&(X+=ue?26:16)}X>64&&(X=64);let ce=0;for(let ne=0;ne<Ae.length;ne++){let $=Ae[ne];oe.has($)&&R||(g(A,$)&&(ce+=28),g(y,$)&&(ce+=24),f&&g(f,$)&&(ce+=24),g(m,$)&&!(H>0&&oe.has($))&&(ce+=12))}ce>120&&(ce=120);let Le=w+_+C+H+Q+ee+F+X+ce;if(Le>=_e){let ne=null;if(ae.length>1){ne=[];for(let pe=0;pe<ae.length;pe++){let ft=ae[pe];for(let Ye=0;Ye<ft.length;Ye++){let Je=ft[Ye];if(g(A,Je)||g(y,Je)||f&&g(f,Je)){ne.push(pe);break}}}}let $=l._boost??(l.annotated?18:0)+(l.pinned?14:0)+Math.min(8,l.useCount||0),ue=l.category||"\u65E5\u5E38\u53CD\u5E94",fe=f?"L:"+ue+":"+f.slice(0,8):"C:"+ue;V.push({score:Le+$,matchScore:Le,sticker:l,directHit:R,hitBranches:ne,bucket:fe})}}if(V.length===0&&Se)for(let c=0;c<e.length;c++){let l=e[c];if(l.pendingTag)continue;let y=(l._nameL??(l.name||"").toLowerCase()).indexOf(Se);if(y<0)continue;let f=y<=2?36:26,m=l._boost??(l.annotated?18:0)+(l.pinned?14:0)+Math.min(8,l.useCount||0),w=l._loreL??(l.lore||"").toLowerCase(),_=l.category||"\u65E5\u5E38\u53CD\u5E94",C=w?"L:"+_+":"+w.slice(0,8):"C:"+_;V.push({score:f+m,matchScore:f,sticker:l,directHit:!1,hitBranches:null,bucket:C})}if(V.sort((c,l)=>l.score-c.score),V.length===0)return null;let Fe;if(ae.length>1&&V.length>1){let c=[],l=new Set,A=new Set,y=m=>{if(c.push(m.sticker),l.add(m.sticker),m.hitBranches)for(let w=0;w<m.hitBranches.length;w++)A.add(m.hitBranches[w])};V[0].directHit&&y(V[0]);let f=[];for(let m=0;m<ae.length;m++)if(!A.has(m))for(let w=0;w<V.length;w++){let _=V[w];if(!l.has(_.sticker)&&_.hitBranches&&_.hitBranches.includes(m)){f.push({b:m,entry:_});break}}f.sort((m,w)=>w.entry.score-m.entry.score);for(let m=0;m<f.length&&c.length<s;m++){let{b:w,entry:_}=f[m];A.has(w)||l.has(_.sticker)||y(_)}for(let m=0;m<V.length&&c.length<s;m++)l.has(V[m].sticker)||y(V[m]);Fe=c}else if(V.length>2&&s>2){let c=[V[0].sticker],l=new Set([V[0].sticker]),A=new Set([V[0].bucket]),y=Math.max(_e,V[0].matchScore*.5);for(let f=1;f<V.length&&c.length<s;f++){let m=V[f];m.matchScore<y||A.has(m.bucket)||(c.push(m.sticker),l.add(m.sticker),A.add(m.bucket))}for(let f=1;f<V.length&&c.length<s;f++){let m=V[f];l.has(m.sticker)||(c.push(m.sticker),l.add(m.sticker))}Fe=c}else Fe=V.slice(0,s).map(c=>c.sticker);let Pe=Z||K;if(Pe.length>18)if(N.length>=2){let c=N.slice(-2).join(" ");Pe=c.length<=18?c:N[N.length-1].slice(0,18)}else Pe=Pe.slice(-12);return{mode:"phrase",trigger:Pe,replaceLen:L.length===1&&i.length<=16?i.length:0,items:Fe}}function Cn({mode:r="ipc",baseUrl:e="",token:t="",instanceId:s=""}={}){let n=Dt.map(h=>{let p=[];return h.allowNegated&&p.push("allowNegated: true"),h.exclusive&&p.push("exclusive: true"),Array.isArray(h.branches)&&p.push(`branches: ${JSON.stringify(h.branches)}`),`{ match: ${h.match.toString()}, expand: ${JSON.stringify(h.expand)}${p.length?`, ${p.join(", ")}`:""} }`}).join(`,
      `),o=JSON.stringify(Object.fromEntries(Ze.map(h=>[h.key,h.en]))),i=r==="http",d=String(s||(i?"sidecar":"ipc"));return`;(() => {
  try {${i?`
    const HTTP_BASE = ${JSON.stringify(String(e||"").replace(/\/+$/,""))};
    const HTTP_TOKEN = ${JSON.stringify(String(t||""))};
    const INSTANCE_ID = ${JSON.stringify(d)};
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
    const matchInlineSuggestionsCore = ${Rt.toString()};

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
})();`}function Ft({baseUrl:r,token:e,instanceId:t}={}){return Cn({mode:"http",baseUrl:r,token:e,instanceId:t})}import ct from"node:crypto";import jt from"node:fs";import vn from"node:http";import An from"node:net";import Tn from"node:os";import Ne from"node:path";var _n=/^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i,Ln=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i,On=/^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i,lt=8*1024*1024,In=4*1024*1024;function Mn(r){return _n.test(String(r||"").trim())}function dt(r=process.platform,e=process.env,t=Tn.homedir()){if(e?.AGY_DEVTOOLS_PORT_FILE)return Ne.resolve(e.AGY_DEVTOOLS_PORT_FILE);if(r==="win32"){let n=e?.APPDATA||Ne.join(t,"AppData","Roaming");return Ne.join(n,"Antigravity","DevToolsActivePort")}if(r==="darwin")return Ne.join(t,"Library","Application Support","Antigravity","DevToolsActivePort");let s=e?.XDG_CONFIG_HOME||Ne.join(t,".config");return Ne.join(s,"Antigravity","DevToolsActivePort")}function Ut({portFile:r=dt(),env:e=process.env}={}){let t=Number.parseInt(String(e?.AGY_CDP_PORT||""),10);if(Number.isInteger(t)&&t>0&&t<=65535)return{port:t,source:"env:AGY_CDP_PORT",portFile:r};try{if(!jt.existsSync(r))return{port:null,source:"missing",portFile:r};let s=jt.readFileSync(r,"utf8").split(/\r?\n/,1)[0].trim(),n=Number.parseInt(s,10);if(Number.isInteger(n)&&n>0&&n<=65535)return{port:n,source:"DevToolsActivePort",portFile:r}}catch{}return{port:null,source:"invalid",portFile:r}}function $t(r,{timeoutMs:e=2e3}={}){return new Promise((t,s)=>{let n=!1,o=null,i=(a,h)=>{if(!n)if(n=!0,clearTimeout(d),a){try{o?.destroy()}catch{}s(a)}else t(h)},d=setTimeout(()=>i(new Error("CDP /json/list timed out")),e);o=vn.get({host:"127.0.0.1",port:r,path:"/json/list"},a=>{if(a.statusCode!==200)return a.resume(),i(new Error(`CDP /json/list returned HTTP ${a.statusCode}`));let h=[],p=0,S=!1;a.on("data",u=>{if(p+=u.length,p>In)return a.destroy(),i(new Error("CDP /json/list exceeded 4 MiB limit"));h.push(u)}),a.on("aborted",()=>i(new Error("CDP /json/list response aborted"))),a.on("error",u=>i(u)),a.on("end",()=>{S=!0;try{let u=JSON.parse(Buffer.concat(h).toString("utf8"));i(null,Array.isArray(u)?u:[])}catch(u){i(u)}}),a.on("close",()=>{S||i(new Error("CDP /json/list connection closed prematurely"))})}),o.on("error",a=>i(a))})}function Ht(r){return Array.isArray(r)?r.filter(e=>{if(!e||e.type!=="page")return!1;let t=String(e.webSocketDebuggerUrl||""),s=String(e.url||""),n=String(e.title||"");return!(!On.test(t)||!Ln.test(s)||/devtools|chrome-extension|about:blank/i.test(s)||/agy stickers studio|mcp-app/i.test(n)||/\/studio\.html/i.test(s))}):[]}function at(r,e=1){let t=r.length,s=ct.randomBytes(4),n;t<126?(n=Buffer.alloc(6),n[0]=128|e,n[1]=128|t,s.copy(n,2)):t<65536?(n=Buffer.alloc(8),n[0]=128|e,n[1]=254,n.writeUInt16BE(t,2),s.copy(n,4)):(n=Buffer.alloc(14),n[0]=128|e,n[1]=255,n.writeBigUInt64BE(BigInt(t),2),s.copy(n,10));let o=Buffer.allocUnsafe(t);for(let i=0;i<t;i++)o[i]=r[i]^s[i&3];return Buffer.concat([n,o])}function Nn(r){if(r.length<2)return null;let e=!!(r[0]&128),t=r[0]&15,s=!!(r[1]&128),n=r[1]&127,o=2;if(n===126){if(r.length<4)return null;n=r.readUInt16BE(2),o=4}else if(n===127){if(r.length<10)return null;n=Number(r.readBigUInt64BE(2)),o=10}if(!Number.isSafeInteger(n)||n>lt)throw new Error("CDP WebSocket frame exceeded 8 MiB limit");let i=s?4:0;if(r.length<o+i+n)return null;let d=Buffer.from(r.subarray(o+i,o+i+n));if(s){let a=r.subarray(o,o+4);for(let h=0;h<d.length;h++)d[h]^=a[h&3]}return{fin:e,opcode:t,payload:d,remaining:r.subarray(o+i+n)}}function zt(r,e,{timeoutMs:t=4e3}={}){return new Promise((s,n)=>{let o;try{o=new URL(String(r||""))}catch{return n(new Error("Invalid CDP WebSocket URL"))}if(o.protocol!=="ws:"||!Mn(o.hostname))return n(new Error("Refusing non-loopback CDP WebSocket endpoint"));let i=Number(o.port||80),d=o.hostname==="::1"||o.hostname==="[::1]"?"::1":o.hostname,a=(o.pathname||"/")+(o.search||""),h=ct.randomBytes(16).toString("base64"),p=ct.createHash("sha1").update(h+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64"),S=!1,u=!1,k=Buffer.alloc(0),T=[],j=0,B=!1,Y=1,g=new Map,v=An.connect({host:d,port:i}),D=setTimeout(()=>x(new Error("CDP session timed out")),t),P=O=>{for(let{reject:b}of g.values())b(O);g.clear()},x=(O,b)=>{if(!S){S=!0,clearTimeout(D),O&&P(O);try{u&&!v.destroyed&&v.write(at(Buffer.alloc(0),8))}catch{}try{v.destroy()}catch{}O?n(O):s(b)}},W=(O,b={})=>new Promise((U,L)=>{if(S||!u)return L(new Error("CDP session is not open"));let K=Y++;g.set(K,{resolve:U,reject:L});let Z=JSON.stringify({id:K,method:O,params:b});try{v.write(at(Buffer.from(Z,"utf8"),1))}catch(I){g.delete(K),L(I)}});v.on("error",O=>x(O)),v.on("close",()=>{S||x(new Error("CDP WebSocket closed before completion"))}),v.on("connect",()=>{let O=[`GET ${a} HTTP/1.1`,`Host: ${o.host}`,"Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Key: ${h}`,"Sec-WebSocket-Version: 13","",""].join(`\r
`);v.write(O)}),v.on("data",O=>{if(k=Buffer.concat([k,O]),k.length>lt)return x(new Error("CDP WebSocket receive buffer exceeded 8 MiB limit"));if(!u){let b=k.indexOf(`\r
\r
`);if(b<0)return;let U=k.subarray(0,b).toString("utf8");if(k=k.subarray(b+4),!/^HTTP\/1\.1 101\b/i.test(U))return x(new Error(`CDP WebSocket upgrade failed: ${U.split(`\r
`,1)[0]}`));let L=U.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);if(!L||L[1].trim()!==p)return x(new Error("CDP WebSocket Sec-WebSocket-Accept mismatch"));u=!0,Promise.resolve().then(()=>e(W)).then(K=>x(null,K)).catch(K=>x(K))}for(;!S;){let b;try{b=Nn(k)}catch(L){return x(L)}if(!b)break;if(k=b.remaining,b.opcode===9){v.write(at(b.payload,10));continue}if(b.opcode===10)continue;if(b.opcode===8)return x(new Error("CDP WebSocket closed by target"));if(b.opcode===0){if(!B)return x(new Error("Unexpected WebSocket continuation frame"))}else if(b.opcode===1||b.opcode===2){if(B)return x(new Error("Interleaved WebSocket data frame inside fragmented message"));B=!b.fin}else return x(new Error(`Unsupported WebSocket opcode: ${b.opcode}`));if(j+=b.payload.length,j>lt)return x(new Error("CDP WebSocket message exceeded 8 MiB cumulative limit"));if(T.push(b.payload),!b.fin)continue;let U=Buffer.concat(T).toString("utf8");T=[],j=0,B=!1;try{let L=JSON.parse(U);if(L&&typeof L.id=="number"&&g.has(L.id)){let K=g.get(L.id);g.delete(L.id),L.error?K.reject(new Error(L.error.message||"CDP error")):K.resolve(L.result)}}catch{}}})})}var Gt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Bn=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i,Dn=48*1024*1024,Rn=512,Fn=64*1024,Wt=15e3;function Kt(r){if(!Number.isInteger(r)||r<=0)return!1;try{return process.kill(r,0),!0}catch(e){return e?.code==="EPERM"}}function jn(r){try{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,r)}catch{}}function Un(r,e){let t=Buffer.from(e,"utf8"),s=0;for(;s<t.length;){let n=J.writeSync(r,t,s,t.length-s);if(!n||n<=0){let o=new Error("Short write on lock file");throw o.code="ESHORTWRITE",o}s+=n}}function $n(r,e){let t=Buffer.from(String(r||""),"utf8"),s=Buffer.from(String(e||""),"utf8");return t.length===0||t.length!==s.length?!1:Ve.timingSafeEqual(t,s)}function qt(r,e=Fn){return new Promise((t,s)=>{let n=[],o=0;r.on("data",i=>{if(o+=i.length,o>e){r.destroy(),s(new Error("Payload too large"));return}n.push(i)}),r.on("end",()=>{try{let i=Buffer.concat(n).toString("utf8").trim();t(i?JSON.parse(i):{})}catch{s(new Error("Invalid JSON body"))}}),r.on("error",s)})}function qe(r){try{let e=new URL(String(r||""));return Bn.test(e.origin)?e.origin:""}catch{return""}}function se(r,e,t,s=""){let n={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",Vary:"Origin"};if(s&&(n["Access-Control-Allow-Origin"]=s,n["Access-Control-Allow-Headers"]="Content-Type, X-Agy-Stickers-Token",n["Access-Control-Allow-Methods"]="GET, POST, OPTIONS"),r.writeHead(e,n),e===204)return r.end();r.end(JSON.stringify(t))}var ut=class{constructor({dataDir:e,portFile:t=dt(),env:s=process.env,cdpSession:n=zt,listTargets:o=$t,allowedOrigins:i=[]}={}){this.dataDir=it(e),this.indexPath=Ke.join(this.dataDir,"library.json"),this.mediaDir=Ke.join(this.dataDir,"media"),this.leasePath=Ke.join(this.dataDir,".sidecar-lease.json"),this.portFile=t,this.env=s,this.cdpSession=n,this.listTargets=o,this.instanceId=Ve.randomBytes(12).toString("hex"),this.token=Ve.randomBytes(24).toString("hex"),this.allowedOrigins=new Set;for(let d of i||[]){let a=qe(d);a&&this.allowedOrigins.add(a)}this.server=null,this.port=0,this.baseUrl="",this.pollTimer=null,this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0",valid:!1},this._mediaLru=new Map,this._mediaLruBytes=0}_ensureLibraryCache(){try{let e=J.statSync(this.indexPath);if(this._libCache.valid&&this._libCache.mtimeMs===e.mtimeMs&&this._libCache.size===e.size)return this._libCache;let t=JSON.parse(J.readFileSync(this.indexPath,"utf8"));if(!t||typeof t!="object"||!Array.isArray(t.stickers))return this._libCache.valid?this._libCache:null;let s=t.stickers.map(i=>({id:i.id,name:i.name,category:i.category||"\u65E5\u5E38\u53CD\u5E94",keywords:i.keywords||"",lore:i.lore||"",ext:i.ext,hash:i.hash,animated:!!i.animated,annotated:!!i.annotated,pendingTag:!!i.pendingTag,pinned:!!i.pinned,useCount:Number(i.useCount||0)})),n=t&&typeof t.prefs=="object"&&t.prefs?t.prefs:{},o={...n,customAliases:n.customAliases&&typeof n.customAliases=="object"&&!Array.isArray(n.customAliases)?n.customAliases:{}};return this._libCache={mtimeMs:e.mtimeMs,size:e.size,list:s,prefs:o,sig:`${e.mtimeMs}:${e.size}`,valid:!0},this._libCache}catch(e){return e?.code==="ENOENT"?(this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0",valid:!0},this._libCache):this._libCache.valid?this._libCache:null}}_readMediaUrl(e,t){if(!/^[a-f0-9]{64}$/.test(e)||!Object.hasOwn(Gt,t))return null;let s=`${e}.${t}`,n=this._mediaLru.get(s);if(n)return this._mediaLru.delete(s),this._mediaLru.set(s,n),n;let o=Ke.join(this.mediaDir,s);if(!J.existsSync(o))return null;let i=`data:${Gt[t]};base64,${J.readFileSync(o).toString("base64")}`;if(i.length<4*1024*1024){for(;(this._mediaLruBytes+i.length>Dn||this._mediaLru.size>=Rn)&&this._mediaLru.size>0;){let d=this._mediaLru.keys().next().value,a=this._mediaLru.get(d);this._mediaLru.delete(d),this._mediaLruBytes-=a?a.length:0}this._mediaLru.set(s,i),this._mediaLruBytes+=i.length}return i}async _handleRequest(e,t){let s=String(e.headers.origin||""),n="";if(s){let a=qe(s);if(!a||!this.allowedOrigins.has(a))return se(t,403,{error:"Forbidden origin"});n=a}if(e.method==="OPTIONS")return se(t,204,{},n);let o=e.headers["x-agy-stickers-token"];if(!$n(o,this.token))return se(t,401,{error:"Unauthorized"},n);let i;try{i=new URL(e.url||"/",`http://127.0.0.1:${this.port||1}`)}catch{return se(t,400,{error:"Bad request URL"},n)}let d=i.pathname;if(e.method==="GET"&&d==="/api/health")return se(t,200,{ok:!0,mode:"sidecar",version:ht,instanceId:this.instanceId},n);if(e.method==="GET"&&d==="/api/version"){let a=this._ensureLibraryCache();return a?se(t,200,{sig:a.sig},n):se(t,503,{error:"Library temporarily unavailable"},n)}if(e.method==="GET"&&d==="/api/list"){let a=this._ensureLibraryCache();return a?se(t,200,a.list,n):se(t,503,{error:"Library temporarily unavailable"},n)}if(e.method==="GET"&&d==="/api/prefs"){let a=this._ensureLibraryCache();return a?se(t,200,a.prefs,n):se(t,503,{error:"Library temporarily unavailable"},n)}if(e.method==="GET"&&d==="/api/media"){let a=String(i.searchParams.get("hash")||""),h=String(i.searchParams.get("ext")||""),p=this._readMediaUrl(a,h);return p?se(t,200,{url:p},n):se(t,404,{error:"Not found"},n)}if(e.method==="POST"&&d==="/api/media-batch")try{let a=await qt(e),h={};for(let p of Array.isArray(a?.items)?a.items.slice(0,32):[]){let S=String(p?.hash||""),u=String(p?.ext||""),k=this._readMediaUrl(S,u);k&&(h[`${S}.${u}`]=k)}return se(t,200,h,n)}catch(a){return se(t,400,{error:a.message},n)}if(e.method==="POST"&&d==="/api/pin")try{let a=await qt(e),h=new We(this.dataDir,{createDirs:!1}),p=a?.id||a?.name;if(!p)return se(t,400,{error:"Missing id or name"},n);let S=h.togglePin(String(p));return this._libCache.mtimeMs=-1,se(t,200,{pinned:!!S?.pinned},n)}catch(a){return se(t,400,{error:a.message},n)}return se(t,404,{error:"Not found"},n)}start(){return this.server?Promise.resolve({port:this.port,baseUrl:this.baseUrl}):new Promise((e,t)=>{let s=Pn.createServer((n,o)=>{this._handleRequest(n,o).catch(()=>{o.headersSent||se(o,500,{error:"Internal server error"})})});s.once("error",t),s.listen(0,"127.0.0.1",()=>{let n=s.address();this.server=s,this.port=typeof n=="object"&&n?n.port:0,this.baseUrl=`http://127.0.0.1:${this.port}`,e({port:this.port,baseUrl:this.baseUrl})})})}_readLeaseStrict(){let e="";try{e=J.readFileSync(this.leasePath,"utf8")}catch(t){return t?.code==="ENOENT"?{status:"missing"}:{status:"io_error",code:t?.code||"EIO"}}try{let t=JSON.parse(e);return!t||typeof t!="object"||Array.isArray(t)?{status:"corrupt"}:{status:"ok",lease:t}}catch{return{status:"corrupt"}}}_withLeaseGcLock(e,{maxRetries:t=3,retryMs:s=25}={}){let n=`${this.leasePath}.gc`;for(let o=0;o<=t;o++){let i=`${process.pid}-${Date.now()}-${Ve.randomBytes(3).toString("hex")}`,d=null;try{d=J.openSync(n,"wx");try{Un(d,`${process.pid}
${Date.now()}
${i}
`)}catch{try{J.closeSync(d)}catch{}d=null;try{J.unlinkSync(n)}catch{}return{acquired:!1,value:void 0}}try{return{acquired:!0,value:e()}}finally{if(d!==null){try{J.closeSync(d)}catch{}d=null;try{J.readFileSync(n,"utf8").includes(i)&&J.unlinkSync(n)}catch{}}}}catch(a){if(a?.code==="EEXIST"){try{let h=J.statSync(n),p=Date.now()-h.mtimeMs,S="",u=!1;try{S=J.readFileSync(n,"utf8"),u=!0}catch{}if(u){let k=S.indexOf(`
`),T=(k>=0?S.slice(0,k):S).replace(/\r$/,""),j=/^\d+$/.test(T)?Number.parseInt(T,10):0;if(!Kt(j)&&p>5e3||p>3e4||p<-5e3){let B=J.statSync(n),Y=J.readFileSync(n,"utf8");B.ino===h.ino&&Y===S&&J.unlinkSync(n)}}else(p>3e4||p<-5e3)&&J.unlinkSync(n)}catch{}if(o<t){jn(s);continue}return{acquired:!1,value:void 0}}return{acquired:!1,value:void 0}}}return{acquired:!1,value:void 0}}_holdsLease(){let e=this._readLeaseStrict();return e.status!=="ok"?!1:e.lease.instanceId===this.instanceId&&Date.now()-Number(e.lease.ts||0)<Wt}_claimOrRenewLease(){try{J.mkdirSync(this.dataDir,{recursive:!0})}catch{return!1}let e=this._withLeaseGcLock(()=>{let t=Date.now(),s=JSON.stringify({instanceId:this.instanceId,pid:process.pid,ts:t}),n=this._readLeaseStrict();if(n.status==="io_error")return!1;if(n.status==="corrupt"){try{let o=t-J.statSync(this.leasePath).mtimeMs;if(!(o>3e3||o<-3e3))return!1}catch{return!1}try{return de(this.leasePath,s),!0}catch{return!1}}if(n.status==="ok"){if(n.lease.instanceId===this.instanceId)try{return de(this.leasePath,s),!0}catch{return!1}if(n.lease.instanceId&&t-Number(n.lease.ts||0)<Wt&&Kt(Number(n.lease.pid)))return!1}try{return de(this.leasePath,s),!0}catch{return!1}});return!!(e.acquired&&e.value)}_releaseLease(){this._withLeaseGcLock(()=>{try{let e=J.statSync(this.leasePath),t=J.readFileSync(this.leasePath,"utf8"),s=JSON.parse(t);if(s&&typeof s=="object"&&s.instanceId===this.instanceId){let n=J.statSync(this.leasePath),o=J.readFileSync(this.leasePath,"utf8");n.ino===e.ino&&o===t&&J.unlinkSync(this.leasePath)}}catch{}},{maxRetries:3,retryMs:20})}async syncOnce(){if(this.server||await this.start(),!this._claimOrRenewLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let{port:e,source:t}=Ut({portFile:this.portFile,env:this.env});if(!e)return{connected:!1,port:null,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let s;try{s=await this.listTargets(e)}catch{return{connected:!1,port:e,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0}}if(!this._holdsLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let n=Ht(s),o=0,i=0,d=0,a=`(() => ({
      domTag: document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '',
      domReady: document.readyState !== 'loading',
      origin: location.origin,
      isAntigravity: Boolean(
        document.querySelector('.agy-composer-footer, .agy-sheet')
      )
    }))()`,h=Ft({baseUrl:this.baseUrl,token:this.token,instanceId:this.instanceId});for(let p of n){let S=qe(p.url);if(!S){d++;continue}try{let u=await this.cdpSession(p.webSocketDebuggerUrl,async k=>{let j=(await k("Page.getFrameTree",{}))?.frameTree?.frame,B=j?.id,Y=qe(j?.url||p.url);if(!B||Y!==S)return"skipped";let g=U=>!U||!U.domReady||!U.isAntigravity||U.origin!==S?"skipped":U.domTag==="ipc"||U.domTag.startsWith("ipc:")||U.domTag===`sidecar:${this.instanceId}`?"already":"mount",v=await k("Runtime.evaluate",{expression:a,returnByValue:!0,awaitPromise:!1}),D=g(v?.result?.value);if(D!=="mount")return D;let x=(await k("Page.createIsolatedWorld",{frameId:B,worldName:"agy-stickers-isolated",grantUniveralAccess:!1}))?.executionContextId;if(typeof x!="number")return"skipped";let W=await k("Runtime.evaluate",{contextId:x,expression:a,returnByValue:!0,awaitPromise:!1}),O=g(W?.result?.value);return O!=="mount"?O:!this._holdsLease()||(this.allowedOrigins.add(S),(await k("Runtime.evaluate",{contextId:x,expression:h,returnByValue:!0,awaitPromise:!1}))?.exceptionDetails)?"skipped":"mounted"});u==="mounted"?o++:u==="already"?i++:d++}catch{d++}}return{connected:!0,port:e,source:t,totalPages:n.length,mountedNow:o,alreadyMounted:i,skipped:d}}startPolling(e=3e3){if(this.pollTimer)return;let t=!1,s=async()=>{if(!t){t=!0;try{await this.syncOnce()}catch{}finally{t=!1}}};s(),this.pollTimer=setInterval(s,Math.max(1e3,Number(e)||3e3)),typeof this.pollTimer.unref=="function"&&this.pollTimer.unref()}async stop(){if(this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this._releaseLease(),this.server){let e=this.server;this.server=null,await new Promise(t=>e.close(()=>t()))}}};if(kt(import.meta.url)){let r=process.argv.includes("--once"),e=new ut;e.start().then(async()=>{if(r){let s=await e.syncOnce();console.log(JSON.stringify(s,null,2)),await e.stop();return}e.startPolling(3e3);let t=async()=>{await e.stop(),process.exit(0)};process.on("SIGINT",t),process.on("SIGTERM",t)}).catch(t=>{console.error(`[AGY Stickers Sidecar Error] ${t.message}`),process.exit(1)})}export{ut as SidecarController};
