import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
import tt from"node:crypto";import ce from"node:fs";import Hn from"node:http";import Qe from"node:path";var xt="1.4.0";import wt from"node:crypto";import se from"node:fs";import kt from"node:path";function Et(n){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,n)}function vt(n){if(!Number.isInteger(n)||n<=0)return!1;try{return process.kill(n,0),!0}catch(e){return e?.code==="EPERM"}}function xe(n,e,{maxRetries:t=10,retryBaseMs:r=35}={}){se.mkdirSync(kt.dirname(n),{recursive:!0});let s=`${n}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;se.writeFileSync(s,e);let o=Math.max(1,Number(t)||1),i=Math.max(5,Number(r)||35),l=null;for(let d=0;d<o;d++)try{se.renameSync(s,n),l=null;break}catch(u){if(l=u,u&&(u.code==="EPERM"||u.code==="EBUSY"||u.code==="EACCES")){Et(i*(d+1));continue}break}if(l){try{se.unlinkSync(s)}catch{}throw l}}function Ct(n){let e=String(n||""),t=e.indexOf(`
`);if(t<0)return{complete:!1,ownerPid:0};let r=e.slice(0,t).replace(/\r$/,""),s=Number.parseInt(r,10),o=/^\d+$/.test(r)&&Number.isInteger(s)&&s>0;return{complete:o&&e.split(`
`).length>=3,ownerPid:o?s:0}}function At(n,e){let t=Buffer.from(e,"utf8"),r=se.writeSync(n,t,0,t.length);if(r!==t.length){let s=new Error(`Short lock write (${r}/${t.length} bytes)`);throw s.code="ESHORTWRITE",s}}function _t(n){let e;try{e=se.statSync(n)}catch{return{stale:!1}}let t=Date.now()-e.mtimeMs,r;try{r=se.readFileSync(n,"utf8")}catch{return{stale:!1}}let s=Ct(r),o=s.ownerPid>0,i=o&&vt(s.ownerPid),l=t>250||s.complete&&t<-1e3,d=o&&!i&&l,u=!o&&(t>15e3||t<-15e3);return{stale:d||u||!i&&t>12e4,ino:e.ino,mtimeMs:e.mtimeMs,raw:r}}function en(n){try{let e=se.statSync(n),t=Date.now()-e.mtimeMs,r="",s=!1;try{r=se.readFileSync(n,"utf8"),s=!0}catch{}if(s){let i=Ct(r).ownerPid;if(!vt(i)&&t>5e3||t>3e4||t<-5e3){let l=se.statSync(n),d=se.readFileSync(n,"utf8");l.ino===e.ino&&d===r&&se.unlinkSync(n)}}else(t>3e4||t<-5e3)&&se.unlinkSync(n)}catch{}}function tn(n,e=null){let t=`${n}.gc`,r=null,s=`${process.pid}-${Date.now()}-${wt.randomBytes(3).toString("hex")}`;try{r=se.openSync(t,"wx");try{At(r,`${process.pid}
${Date.now()}
${s}
`)}catch{try{se.closeSync(r)}catch{}r=null;try{se.unlinkSync(t)}catch{}return!1}try{let o=_t(n);if(o.stale&&(!e||o.ino===e.ino&&o.raw===e.raw)){let i=se.statSync(n),l=se.readFileSync(n,"utf8");if(i.ino===o.ino&&l===o.raw)return se.unlinkSync(n),!0}}catch{}return!1}catch(o){return o?.code==="EEXIST"&&en(t),!1}finally{if(r!==null){try{se.closeSync(r)}catch{}r=null;try{se.readFileSync(t,"utf8").includes(s)&&se.unlinkSync(t)}catch{}}}}function Ee(n,e,{timeoutMs:t=8e3,retryMs:r=25}={}){se.mkdirSync(kt.dirname(n),{recursive:!0});let s=`${process.pid}-${Date.now()}-${wt.randomBytes(4).toString("hex")}`,o=Math.max(5,Number(r)||25),i=null,l=performance.now()+t;for(;i===null;){let d=null;try{d=se.openSync(n,"wx");try{At(d,`${process.pid}
${Date.now()}
${s}
`)}catch(u){try{se.closeSync(d)}catch{}try{se.unlinkSync(n)}catch{}throw u}i=d}catch(u){if(u?.code!=="EEXIST")throw u;try{let g=_t(n);if(g.stale&&tn(n,g))continue}catch{}if(performance.now()>l){let g=new Error("Library lock timed out; please retry");throw g.code="ELOCKTIMEOUT",g}Et(o)}}try{return e()}finally{try{se.closeSync(i)}catch{}try{se.readFileSync(n,"utf8").includes(s)&&se.unlinkSync(n)}catch{}}}import st from"node:fs";import nn from"node:path";import{fileURLToPath as rn}from"node:url";function Tt(n){let e=nn.resolve(String(n||""));try{return typeof st.realpathSync.native=="function"?st.realpathSync.native(e):st.realpathSync(e)}catch{return e}}function sn(n,e){let t=Tt(n),r=Tt(e);return process.platform==="win32"?t.toLowerCase()===r.toLowerCase():t===r}function Lt(n,e=process.argv[1]){return e?sn(e,rn(n)):!1}import Oe from"node:crypto";import U from"node:fs";import Sn from"node:os";import G from"node:path";import{pathToFileURL as xn}from"node:url";var ot=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],qe=new Map;for(let n of ot){qe.set(n.key.toLowerCase(),n.key),qe.set(n.en.toLowerCase(),n.key);for(let e of n.aliases)qe.set(e.toLowerCase(),n.key)}function Ve(n){let e=String(n||"").trim().toLowerCase();return!e||e==="auto"?"auto":e.startsWith("zh")?"zh":"en"}function It(n){let e=Ve(n);if(e!=="auto")return e;let t=Ve(process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let r=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(r){let s=r.toLowerCase();if(s.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(s)&&!s.startsWith("c.")&&s!=="c"&&s!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}var Ot=new Set(["__proto__","constructor","prototype"]);function De(n){let e=String(n||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();if(!e)return"\u65E5\u5E38\u53CD\u5E94";let t=e.toLowerCase();if(Ot.has(t))return"\u65E5\u5E38\u53CD\u5E94";let r=qe.get(t)||e.slice(0,40);return Ot.has(r.toLowerCase())?"\u65E5\u5E38\u53CD\u5E94":r}var ir=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([n,e,t])=>({envName:`${n}_API_KEY`,provider:e,defaultBaseUrl:t,baseUrlEnv:`${n}_BASE_URL`,modelEnv:`${n}_MODEL`}));import on from"node:fs";import Nt from"node:path";var Pt=1,an="usage-state.json",cn=".usage.lock";var Bt=24;var ur=7200*1e3,fr=10080*60*1e3,Dt=Object.freeze(["boost","normal","dampen","manual_only"]),ln=Object.freeze(["relaxed","balanced","strict"]),hr=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),pr=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),gr=Object.freeze({relaxed:10,balanced:8,strict:4});function Re(n){let e=String(n||"").trim().toLowerCase();return Dt.includes(e)?e:"normal"}function Ye(n){return Dt.includes(String(n||"").trim().toLowerCase())}function Rt(n){let e=String(n||"").trim().toLowerCase();return ln.includes(e)?e:"balanced"}function Ie(){return{schemaVersion:Pt,globalTau:0,totalExp:0,items:{},sessions:{}}}var dn=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function Te(n,e=1/0){let t=Number(n);return!Number.isFinite(t)||t<=0?0:Math.min(e,t)}function un(n,e=0){let t=Te(e);if(!n||typeof n!="object"||Array.isArray(n))return{fSent:0,fExp:0,fEcho:0,lastTau:t,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let r=Number(n.lastTau),s=Number(n.lastSentTau);return{fSent:Te(n.fSent,4.5),fExp:Te(n.fExp,3),fEcho:Te(n.fEcho,2),lastTau:n.lastTau===void 0?t:Number.isFinite(r)&&r>=0?r:t,lastTs:Te(n.lastTs),lastSentTau:Number.isFinite(s)&&s>=0?s:-1,lastSentTs:Te(n.lastSentTs),expTotal:Te(n.expTotal),userSent:Te(n.userSent),aiSentTotal:Te(n.aiSentTotal),muteUntilMs:Te(n.muteUntilMs)}}function it(n){return n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>=0}function fn(n){return n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>=-1}var hn=new Set(["__proto__","constructor","prototype"]);function Mt(n){return typeof n=="string"&&n.length>0&&!hn.has(n)}function pn(n){if(!n||typeof n!="object"||Array.isArray(n))return Ie();let e=Te(n.globalTau),t=Te(n.totalExp),r={};if(n.items&&typeof n.items=="object"&&!Array.isArray(n.items))for(let[o,i]of Object.entries(n.items))Mt(o)&&i&&typeof i=="object"&&!Array.isArray(i)&&(r[o]=un(i,e));let s={};if(n.sessions&&typeof n.sessions=="object"&&!Array.isArray(n.sessions))for(let[o,i]of Object.entries(n.sessions))Mt(o)&&i&&typeof i=="object"&&!Array.isArray(i)&&(s[o]={...i});return{schemaVersion:Pt,globalTau:e,totalExp:t,items:r,sessions:s}}function Ft(n){return Nt.join(n,an)}function gn(n){return Nt.join(n,cn)}function mn(n){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,n)}function yn(n){for(let e=0;e<3;e++)try{return{exists:!0,ioError:null,raw:on.readFileSync(n,"utf8")}}catch(t){if(t?.code==="ENOENT")return{exists:!1,ioError:null,raw:null};if(t&&(t.code==="EBUSY"||t.code==="EPERM"||t.code==="EACCES")&&e<2){mn(20*(e+1));continue}return{exists:!0,ioError:t,raw:null}}return{exists:!0,ioError:new Error("Unable to read usage-state.json"),raw:null}}function at(n){let e=Ft(n),t=yn(e);if(!t.exists)return{exists:!1,corrupted:!1,ioError:!1,state:Ie()};if(t.ioError)return{exists:!0,corrupted:!1,ioError:!0,error:t.ioError,state:Ie()};try{let r=JSON.parse(t.raw);if(!r||typeof r!="object"||Array.isArray(r))return{exists:!0,corrupted:!0,ioError:!1,state:Ie()};if(r.items!==void 0&&(typeof r.items!="object"||r.items===null||Array.isArray(r.items))||r.sessions!==void 0&&(typeof r.sessions!="object"||r.sessions===null||Array.isArray(r.sessions))||!it(r.globalTau)||!it(r.totalExp))return{exists:!0,corrupted:!0,ioError:!1,state:Ie()};if(r.items)for(let s of Object.values(r.items)){if(!s||typeof s!="object"||Array.isArray(s))return{exists:!0,corrupted:!0,ioError:!1,state:Ie()};for(let o of dn)if(!it(s[o]))return{exists:!0,corrupted:!0,ioError:!1,state:Ie()};if(!fn(s.lastSentTau))return{exists:!0,corrupted:!0,ioError:!1,state:Ie()}}return{exists:!0,corrupted:!1,ioError:!1,state:pn(r)}}catch{return{exists:!0,corrupted:!0,ioError:!1,state:Ie()}}}function bn(n,e=Bt){if(!n||typeof n!="object")return;let t=Object.keys(n);if(t.length<=e)return;t.sort((s,o)=>(Number(n[s]?.ts)||0)-(Number(n[o]?.ts)||0));let r=t.length-e;for(let s=0;s<r;s++)delete n[t[s]]}function Fe(n,e,{timeoutMs:t=400,resetOnCorrupt:r=!1}={}){let s=Ft(n),o=e===null,i=o?null:e instanceof Set?e:new Set(e||[]),l=gn(n);try{return Ee(l,()=>{let d=at(n);if(!d.exists)return{pruned:0,sessionPruned:0,resetCorrupted:!1};if(d.ioError)return{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedIoError:!0};if(d.corrupted)return r?(xe(s,JSON.stringify(Ie())),{pruned:0,sessionPruned:0,resetCorrupted:!0}):{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedCorrupted:!0};if(o)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let u=d.state,g=0;for(let w of Object.keys(u.items||{}))i.has(w)||(delete u.items[w],g++);let v=!1,h=0;for(let w of Object.values(u.sessions||{}))if(!(!w||typeof w!="object")){for(let N of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(w[N])){let A=w[N].filter(K=>i.has(K));A.length!==w[N].length&&(h+=w[N].length-A.length,w[N]=A,N==="activePalette"&&(w.catalogRev="__INVALIDATED__"),v=!0)}}return(g>0||v)&&(bn(u.sessions,Bt),xe(s,JSON.stringify(u))),{pruned:g,sessionPruned:h,resetCorrupted:!1}},{timeoutMs:t,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var jt=1,ct=8*1024*1024,Cr=64*1024*1024;var wn=80;var kn=new Set(["newest","popular","pending","oldest","name"]),En=new Set(["small","medium","large"]);function lt(n){let e=String(n||"").trim().toLowerCase();return kn.has(e)?e:"newest"}function $t(n){let e=String(n||"").trim().toLowerCase();return En.has(e)?e:"medium"}var dt=Object.freeze({surface:"auto",density:"cozy",bubbleSize:"medium",clickMode:"attach",lang:"auto",sortBy:"newest",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function ze(n,e){let t=String(n??"");return t.length<=e?t:Array.from(t).slice(0,e).join("")}function ut(n){if(!n||typeof n!="object"||Array.isArray(n))return{};let e={},t=s=>ze(String(s??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),32),r=0;for(let[s,o]of Object.entries(n)){if(r>=64)break;let i=ze(String(s??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),48);if(!(!i||i==="__proto__"||i==="constructor"||i==="prototype")){if(Array.isArray(o))if(o.some(l=>Array.isArray(l))){let l=[];for(let d of o){if(l.length>=8)break;if(!Array.isArray(d))continue;let u=[];for(let g of d){if(u.length>=12)break;let v=t(g);v&&!u.includes(v)&&u.push(v)}u.length>0&&l.push(u)}l.length>0&&(e[i]=l,r++)}else{let l=[];for(let d of o){if(l.length>=24)break;let u=t(d);u&&!l.includes(u)&&l.push(u)}l.length>0&&(e[i]=l,r++)}else if(typeof o=="string"){let l=o.split(/[,，、\s]+/).map(t).filter(Boolean).slice(0,24);l.length>0&&(e[i]=Array.from(new Set(l)),r++)}}}return e}var vn={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Cn=Buffer.from([137,80,78,71,13,10,26,10]);function Pe(n){return String(n??"").trim().replace(/^:+|:+$/g,"")}function Ut(n){return n.endsWith(".tmp")||n.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(n)}function ft(n){let e=n||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||G.join(Sn.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return G.resolve(e)}function Ge(n){return!Buffer.isBuffer(n)||n.length<12?null:n.subarray(0,8).equals(Cn)?"png":n[0]===255&&n[1]===216&&n[2]===255?"jpg":n[0]===71&&n[1]===73&&n[2]===70&&n[3]===56&&(n[4]===55||n[4]===57)&&n[5]===97?"gif":n.toString("ascii",0,4)==="RIFF"&&n.toString("ascii",8,12)==="WEBP"?"webp":null}function An(n){return vn[n]||"application/octet-stream"}function $e(n){let e=Pe(n).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!e)throw new Error("Sticker name cannot be empty");return e.length>32?ze(e,32).trim():e}var _n=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function Ue(n,{stripFormatNoise:e=!1}={}){let t=ze(String(n??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim(),500);if(!e||!t)return t;let r=t.split(/[\s,，、/+|]+/).filter(s=>s&&!_n.test(s));return r.length>0?r.join(" "):t}function Tn(n,e){let t=new Set,r=[];for(let s of[n,e]){let o=Ue(s||"",{stripFormatNoise:!0});if(o)for(let i of o.split(/[\s,，、/+|]+/)){if(!i)continue;let l=i.toLowerCase();t.has(l)||(t.add(l),r.push(i))}}return Ue(r.join(" "),{stripFormatNoise:!0})}function Ze(n){let e=n&&n.code;return e==="EBUSY"||e==="EPERM"||e==="EACCES"}function ht(n){try{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,n)}catch{let e=Date.now()+n;for(;Date.now()<e;);}}function _e(n){let e=[15,40,80];for(let t=0;t<=e.length;t++)try{return{exists:!0,ioError:!1,stat:U.lstatSync(n),code:null}}catch(r){if(r&&r.code==="ENOENT")return{exists:!1,ioError:!1,stat:null,code:"ENOENT"};if(Ze(r)&&t<e.length){ht(e[t]);continue}return{exists:!0,ioError:!0,stat:null,code:r?.code||"EIO"}}return{exists:!0,ioError:!0,stat:null,code:"EIO"}}function Me(n,e){let t=[15,40,80];for(let r=0;r<=t.length;r++)try{return e?U.readFileSync(n,e):U.readFileSync(n)}catch(s){if(Ze(s)&&r<t.length){ht(t[r]);continue}throw s}}function Ne(n){let e=[15,40,80];for(let t=0;t<=e.length;t++)try{return U.unlinkSync(n),{ok:!0,code:null}}catch(r){if(r&&r.code==="ENOENT")return{ok:!0,code:"ENOENT"};if(Ze(r)&&t<e.length){ht(e[t]);continue}return{ok:!1,code:r?.code||"EIO"}}return{ok:!1,code:"EIO"}}function Ln(n,e){return Buffer.isBuffer(n)?e==="gif"&&n.length>=10?{width:n.readUInt16LE(6),height:n.readUInt16LE(8)}:e==="png"&&n.length>=24&&n.toString("ascii",12,16)==="IHDR"?{width:n.readUInt32BE(16),height:n.readUInt32BE(20)}:{width:0,height:0}:{width:0,height:0}}var On=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function Je(n,{stripPlaceholders:e=!1}={}){let t=ze(String(n??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),wn);return e&&On.test(t)?"":t}function In(n){let e=String(n||"").trim().toLowerCase();return e==="high"||e==="edgy"||e==="safe"?e:"safe"}function Mn(n){let e=In(n);return e==="high"?"manual_only":e==="edgy"?"dampen":"normal"}function We(n){return Oe.createHash("sha256").update(n).digest("hex")}function je(n,e=Date.now()){let t=n?Date.parse(n):0,r=Number.isFinite(t)&&t>0?Math.max(e,t+1):e;return new Date(r).toISOString()}function Ke(n,e){let t=$e(e);if(!n(t.toLowerCase()))return t;for(let r=2;r<1e4;r++){let s=`_${r}`,o=ze(t,Math.max(1,32-s.length)).trim()+s;if(!n(o.toLowerCase()))return o}return`stk_${Oe.randomBytes(4).toString("hex")}`}var Xe=class{constructor(e,{createDirs:t=!0}={}){this.dataDir=ft(e),this.indexPath=G.join(this.dataDir,"library.json"),this.fingerprintsPath=G.join(this.dataDir,"fingerprints.json"),this.mediaDir=G.join(this.dataDir,"media"),this.batchesDir=G.join(this.dataDir,"batches"),this.exportsDir=G.join(this.dataDir,"exports"),this.lockPath=G.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,t&&this._ensureDirs()}_ensureDirs(){U.mkdirSync(this.mediaDir,{recursive:!0}),U.mkdirSync(this.batchesDir,{recursive:!0}),U.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:jt,updatedAt:new Date().toISOString(),prefs:{...dt,customAliases:{}},stickers:[]}}getPrefs({fresh:e=!1}={}){let t=this.readIndex({fresh:e}).prefs||{};return{...dt,...t,bubbleSize:$t(t.bubbleSize),sortBy:lt(t.sortBy),customAliases:ut(t.customAliases)}}savePrefs(e={}){return Ee(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=ut(t.prefs?.customAliases),s={...dt,...t.prefs||{},...e};return e.lang!==void 0&&(s.lang=Ve(e.lang)),s.bubbleSize=$t(e.bubbleSize!==void 0?e.bubbleSize:s.bubbleSize),e.sortBy!==void 0?s.sortBy=lt(e.sortBy):s.sortBy=lt(s.sortBy),e.autoTagGuided!==void 0&&(s.autoTagGuided=!!e.autoTagGuided),e.aiCooldownLevel!==void 0&&(s.aiCooldownLevel=Rt(e.aiCooldownLevel)),s.customAliases=e.customAliases!==void 0?ut(e.customAliases):r,t.prefs=s,this._writeIndex(t),t.prefs})}_rebuildCache(e,t=-1,r=-1,s=-1,o=-1){let i=new Map,l=new Map,d=new Map,u=Object.create(null),g=0,v=0,h=0,w=0,N=0;for(let A of e.stickers){i.set(A.id,A),l.set(A.name,A),A.hash&&!d.has(A.hash)&&d.set(A.hash,A);let K=!A.category||A.category==="__proto__"||A.category==="constructor"||A.category==="prototype"?"\u65E5\u5E38\u53CD\u5E94":A.category;u[K]=(u[K]||0)+1,A.animated&&g++,A.annotated&&v++,A.pendingTag&&!A.annotated&&h++,A.pinned&&w++,A.isStarter&&N++}return this._cache={checkedAt:Date.now(),mtimeMs:t,size:r,ino:s,ctimeMs:o,doc:e,byId:i,byName:l,byHash:d,stats:{total:e.stickers.length,animated:g,annotated:v,pendingTag:h,pinned:w,starterCount:N,categories:u}},this._cache}_loadCache(e=!1){let t=Date.now();if(!e&&this._cache&&t-this._cache.checkedAt<100)return this._cache;let r;try{r=U.statSync(this.indexPath)}catch(i){if(i&&i.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1,-1,-1);let l=new Error(`Unable to stat library.json (${i?.code||i?.message}); refusing to overwrite existing data`);throw i?.code&&(l.code=i.code),l}if(!e&&this._cache&&this._cache.mtimeMs===r.mtimeMs&&this._cache.size===r.size&&this._cache.ino===r.ino&&this._cache.ctimeMs===r.ctimeMs)return this._cache.checkedAt=t,this._cache;let s;try{s=Me(this.indexPath,"utf8")}catch(i){let l=new Error(`Corrupted or unreadable library.json (${i?.code||i?.message||i}); refusing to overwrite existing data`);throw i?.code&&(l.code=i.code),l}let o;try{o=JSON.parse(s)}catch(i){throw new Error(`Corrupted or unreadable library.json (${i?.message||i}); refusing to overwrite existing data`)}if(!o||!Array.isArray(o.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(o,r.mtimeMs,r.size,r.ino,r.ctimeMs)}readIndex({fresh:e=!1}={}){return this._loadCache(e).doc}_writeIndex(e){e.schemaVersion=jt,e.updatedAt=je(e.updatedAt);let t=JSON.stringify(e,null,2);try{xe(this.indexPath,t)}catch(l){throw this._cache=null,l}let r=Date.now(),s=Buffer.byteLength(t,"utf8"),o=-1,i=-1;try{let l=U.statSync(this.indexPath);r=l.mtimeMs,s=l.size,o=l.ino,i=l.ctimeMs}catch{}this._rebuildCache(e,r,s,o,i)}readFingerprints(){if(!U.existsSync(this.fingerprintsPath))return{};try{let e=JSON.parse(U.readFileSync(this.fingerprintsPath,"utf8"));return e&&typeof e=="object"?e:{}}catch{return{}}}writeFingerprints(e){let t={};for(let[r,s]of Object.entries(e||{})){if(!s||typeof s!="object")continue;let o={};for(let[i,l]of Object.entries(s))i.startsWith("_")||(o[i]=l);t[r]=o}xe(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(e){let t=String(e?.hash||""),r=String(e?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(t)||!["png","jpg","gif","webp"].includes(r))throw new Error(`Invalid sticker media reference: "${e?.id||e?.name||"unknown"}"`);return`${t}.${r}`}mediaPathFor(e){let t=G.resolve(this.mediaDir,this._safeMediaFilename(e)),r=G.relative(this.mediaDir,t);if(!r||r.startsWith("..")||G.isAbsolute(r))throw new Error("Sticker media path escapes media directory");return t}mediaUriFor(e){return xn(this.mediaPathFor(e)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(e){return`![](${this.mediaUriFor(e)})`}listAll({fresh:e=!1}={}){return this._loadCache(e).doc.stickers}getById(e,{fresh:t=!1}={}){let r=this._loadCache(t).byId.get(e)||null;return r||t?r:this._loadCache(!0).byId.get(e)||null}getByName(e,{fresh:t=!1}={}){let r=Pe(e),s=this._loadCache(t).byName.get(r)||null;return s||t?s:this._loadCache(!0).byName.get(r)||null}getByHash(e){return this._loadCache().byHash.get(e)||null}hasLiveMedia(e){try{let t=this.mediaPathFor(e),r=U.statSync(t);return r.isFile()&&r.size>0}catch{return!1}}readMediaBytes(e){let t=this.mediaPathFor(e);if(!U.existsSync(t))throw new Error(`Local media file not found: ${e.name}`);return U.readFileSync(t)}_evictMediaLru(e){let t=this._mediaLru.get(e);t!==void 0&&(this._mediaLru.delete(e),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-t.length))}_cleanupOrphanMedia(e,t,r=null,s=null){if(t.length===0)return!1;let o=new Set(e.map(u=>`${u.hash}.${u.ext}`)),i=new Set(e.map(u=>u.hash)),l=r||this.readFingerprints(),d=!1;for(let u of t){let g="";try{g=this._safeMediaFilename(u)}catch{continue}o.has(g)||(this._evictMediaLru(g),!Ne(this.mediaPathFor(u)).ok&&Array.isArray(s)&&s.push(g)),u.hash&&!i.has(u.hash)&&l[u.hash]&&(delete l[u.hash],d=!0)}if(!r&&d)try{this.writeFingerprints(l)}catch{}return d}readMediaDataUrl(e){let t=`${e.hash}.${e.ext}`,r=this._mediaLru.get(t);if(r)return this._mediaLru.delete(t),this._mediaLru.set(t,r),r;let s=this.readMediaBytes(e),o=`data:${An(e.ext)};base64,${s.toString("base64")}`,i=o.length,l=32*1024*1024;if(i<4*1024*1024){for(;(this._mediaLruBytes+i>l||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(t,o),this._mediaLruBytes+=i}return o}toPublicDetail(e){let t=this.mediaUriFor(e);return{id:e.id,name:e.name,category:e.category,keywords:e.keywords,lore:e.lore||"",ext:e.ext,animated:!!e.animated,width:e.width||0,height:e.height||0,annotated:!!e.annotated,pendingTag:!!e.pendingTag,pinned:!!e.pinned,isStarter:!!e.isStarter,aiPolicy:Re(e.aiPolicy),useCount:Number(e.useCount||0),createdAt:e.createdAt||"",updatedAt:e.updatedAt||"",token:`:${e.name}:`,original:t,reply:`![](${t})`}}_allocateUniqueName(e,t,r=null){let s=new Set(e.filter(o=>o.id!==r).map(o=>o.name.toLowerCase()));return Ke(o=>s.has(o),t)}addSticker(e){let t=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...e}]);if(t.errors.length>0)throw new Error(t.errors[0]);return t.added.length>0?{added:!0,duplicate:!1,repaired:!1,sticker:t.added[0]}:{added:!1,duplicate:!0,repaired:t.repaired>0,sticker:t.duplicates[0]}}addStickersBatch(e){return!Array.isArray(e)||e.length===0?{added:[],duplicates:[],repaired:0,errors:[]}:Ee(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=new Map,s=new Set,o=new Map;for(let p of t.stickers)r.set(p.name.toLowerCase(),p),s.add(p.id),p.hash&&(!o.has(p.hash)||!this.hasLiveMedia(o.get(p.hash))&&this.hasLiveMedia(p))&&o.set(p.hash,p);let i=this.readFingerprints(),l=!1,d=!1,u=0,g=[],v=[],h=[],w=Date.now(),N=0,A=(p,{buffer:O,ext:D,hash:ee,meta:T})=>{if(this.hasLiveMedia(p)){v.push(p);return}let oe=p.ext,C=`${p.hash}.${oe}`,S=`${ee}.${D}`,z=G.join(this.mediaDir,S);if(xe(z,O),this._evictMediaLru(C),S!==C&&(this._evictMediaLru(S),oe&&oe!==D)){let L=G.join(this.mediaDir,C);try{let W=U.statSync(L);W.isFile()&&W.size===0&&!t.stickers.some(ie=>ie!==p&&ie.hash===p.hash&&ie.ext===oe)&&U.unlinkSync(L)}catch{}}p.hash=ee,p.ext!==D&&(p.ext=D),p.bytes=O.length,p.width=T.width?Number(T.width):Number(p.width||0),p.height=T.height?Number(T.height):Number(p.height||0),p.animated=!!(T.animated??D==="gif"),T.dhash?p.dhash=T.dhash:p.dhash===void 0&&(p.dhash=null),p.updatedAt=je(p.updatedAt,w+N),N++;for(let L of t.stickers)L!==p&&L.hash===ee&&!this.hasLiveMedia(L)&&(L.ext=D,L.bytes=O.length,T.width&&(L.width=Number(T.width)),T.height&&(L.height=Number(T.height)),L.animated=p.animated,T.dhash&&(L.dhash=T.dhash),L.updatedAt=p.updatedAt);T.fingerprint&&(i[ee]=T.fingerprint,d=!0),l=!0,u++,v.push(p)};for(let p of e)try{let{name:O,category:D="\u65E5\u5E38\u53CD\u5E94",keywords:ee="",lore:T="",aiPolicy:oe,buffer:C,meta:S={},annotated:z=!1,pendingTag:L=!1,isStarter:W=!1,dedupeByHash:ie=!0,autoRename:R=!0}=p;if(!Buffer.isBuffer(C)||C.length===0)throw new Error("Image buffer is empty");if(C.length>ct)throw new Error(`Sticker exceeds maximum size of ${Math.round(ct/1024/1024)} MiB`);let I=S.ext||Ge(C);if(!I)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let $=p.hash||We(C);if(ie&&o.has($)){A(o.get($),{buffer:C,ext:I,hash:$,meta:S});continue}let j=$e(O||(R?`sticker_${$.slice(0,6)}`:"")),ue=r.get(j.toLowerCase());if(ue){if(!R){if(ue.hash===$){A(ue,{buffer:C,ext:I,hash:$,meta:S});continue}throw new Error(`Sticker name "${j}" already exists`)}j=Ke(H=>r.has(H),j)}let ae=G.join(this.mediaDir,`${$}.${I}`),P=!1;try{let H=U.statSync(ae);P=H.isFile()&&H.size>0}catch{}P||(xe(ae,C),this._evictMediaLru(`${$}.${I}`));let B=`stk_${$.slice(0,12)}`;s.has(B)&&(B=`stk_${$.slice(0,8)}_${Oe.randomBytes(2).toString("hex")}`);let q=Je(T),J=oe!==void 0&&Ye(oe)?Re(oe):"normal",ne={id:B,name:j,category:De(D||"\u65E5\u5E38\u53CD\u5E94"),keywords:Ue(ee),...q?{lore:q}:{},...J!=="normal"?{aiPolicy:J}:{},hash:$,dhash:S.dhash||null,ext:I,animated:!!(S.animated??I==="gif"),width:Number(S.width||0),height:Number(S.height||0),bytes:C.length,annotated:!!z,pendingTag:!!L,pinned:!1,...W?{isStarter:!0}:{},useCount:0,createdAt:new Date(w+N).toISOString(),updatedAt:new Date(w+N).toISOString()};N++,t.stickers.push(ne),r.set(j.toLowerCase(),ne),s.add(B),o.set($,ne),g.push(ne),l=!0,S.fingerprint&&(i[$]=S.fingerprint,d=!0)}catch(O){h.push(O.message)}let K=[],X=[];if(g.length>0){let p=new Set(g.map(D=>D.id)),O=[];for(let D of t.stickers)D.isStarter&&!D.animated&&!D.pinned&&!D.annotated&&!p.has(D.id)?K.push(D):O.push(D);K.length>0&&(t.stickers=O)}if(l&&this._writeIndex(t),K.length>0&&(this._cleanupOrphanMedia(t.stickers,K,i)&&(d=!0),Fe(this.dataDir,new Set(t.stickers.map(p=>p.id)))),d)try{this.writeFingerprints(i)}catch(p){X.push(`Failed to persist fingerprints cache: ${p?.message||p}`)}return{added:g,duplicates:v,repaired:u,errors:h,...X.length>0?{warnings:X}:{},removedStarter:K.length}})}_findByKey(e,t){return e.find(r=>r.id===t)||e.find(r=>r.name===t)||null}updateSticker(e,{newName:t,category:r,keywords:s,lore:o,annotated:i,pendingTag:l,aiPolicy:d,promoteAnnotatedOnMetaDiff:u=!1}={}){return Ee(this.lockPath,()=>{let g=this.readIndex({fresh:!0}),v=Pe(e),h=this._findByKey(g.stickers,v);if(!h)throw new Error(`Sticker not found: "${v}"`);let w=h.name;if(d!==void 0&&!Ye(d))throw new Error(`Invalid aiPolicy: "${d}"`);let N=h.name;if(t!==void 0&&String(t).trim()&&(N=$e(t),N.toLowerCase()!==h.name.toLowerCase()&&g.stickers.some(L=>L.id!==h.id&&L.name.toLowerCase()===N.toLowerCase())))throw new Error(`Sticker name "${N}" already exists`);let A=N!==h.name,K=r!==void 0?De(r):h.category,X=r!==void 0&&K!==De(h.category||"\u65E5\u5E38\u53CD\u5E94"),p=s!==void 0?Ue(s):h.keywords,O=s!==void 0&&p!==Ue(h.keywords||""),D=o!==void 0?Je(o):void 0,ee=o!==void 0&&D!==Je(h.lore||""),C=u?A||X||O||ee:t!==void 0||r!==void 0||s!==void 0||o!==void 0,S=!!h.pendingTag&&!h.annotated&&i===void 0&&l===void 0&&!p&&!X&&!O;if(h.name=N,h.category=K,h.keywords=p,o!==void 0&&(D?h.lore=D:delete h.lore),d!==void 0){let L=Re(d);L==="normal"?delete h.aiPolicy:h.aiPolicy=L}let z=i!==void 0?!!i:C&&!S?!0:void 0;return z!==void 0&&(h.annotated=z),l!==void 0?h.pendingTag=!!l:!S&&C&&(p.length>0||z===!0)&&(h.pendingTag=!1),h.updatedAt=je(h.updatedAt),this._writeIndex(g),{oldName:w,sticker:h}})}applyBatchTags(e,{markAnnotated:t=!1,onlyPending:r=!1,expectedUpdatedAt:s=null,updatedIds:o=null}={}){return!Array.isArray(e)||e.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:Ee(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),l=0,d=[],u={manual_only:[],dampen:[]};for(let g of e){let v=Pe(g?.id||g?.name),h=this._findByKey(i.stickers,v);if(!h){d.push(`Sticker not found: ${v}`);continue}if(!(r&&(!h.pendingTag||h.annotated||s&&Object.prototype.hasOwnProperty.call(s,h.id)&&(h.updatedAt||"")!==s[h.id])))try{let w=g.name&&String(g.name).trim()?$e(g.name):"",N=g.keywords!==void 0?Ue(g.keywords,{stripFormatNoise:!t}):void 0;if(r&&(!w||!N)){d.push(`${v}: missing required name or keywords`);continue}if(w&&(h.name=this._allocateUniqueName(i.stickers,w,h.id)),g.category&&String(g.category).trim()&&(h.category=De(g.category)),N!==void 0&&(h.keywords=N),g.lore!==void 0){let A=Je(g.lore,{stripPlaceholders:!t});A?h.lore=A:t&&delete h.lore}if(!h.annotated||t){let A=g.aiPolicy??g.ai_policy,K=ee=>ee==="manual_only"?3:ee==="dampen"?2:ee==="boost"?0:1,X=A!==void 0&&Ye(A),p=X?Re(A):"normal",O=g.risk!==void 0?Mn(g.risk):"normal",D=Re(h.aiPolicy);if(t)X?p==="normal"?delete h.aiPolicy:h.aiPolicy=p:!h.aiPolicy&&(O==="manual_only"||O==="dampen")&&(h.aiPolicy=O,u[O].push({id:h.id,name:h.name,lore:h.lore||""}));else{let ee=K(O)>=K(p)?O:p;(ee==="manual_only"||ee==="dampen")&&K(ee)>K(D)&&(h.aiPolicy=ee,u[ee].push({id:h.id,name:h.name,lore:h.lore||""}))}}h.pendingTag=!1,t&&(h.annotated=!0),h.updatedAt=je(h.updatedAt),l++,Array.isArray(o)&&o.push(h.id)}catch(w){d.push(`${v}: ${w.message}`)}}return l>0&&this._writeIndex(i),{updated:l,errors:d,safetyProtected:u}})}togglePin(e){return Ee(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=Pe(e),s=this._findByKey(t.stickers,r);if(!s)throw new Error(`Sticker not found: "${r}"`);return s.pinned=!s.pinned,s.updatedAt=je(s.updatedAt),this._writeIndex(t),s})}recordUsage(e,{defer:t=!1}={}){let r=Pe(e);if(t){let s=this.getById(r)||this.getByName(r);return s?(s.useCount=(s.useCount||0)+1,s.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(s.id,(this._pendingUsage.get(s.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),s):null}return Ee(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),o=this._findByKey(s.stickers,r);return o?(o.useCount=(o.useCount||0)+1,o.lastUsedAt=new Date().toISOString(),this._writeIndex(s),o):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let e=new Map(this._pendingUsage);this._pendingUsage.clear();try{Ee(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=!1,s=new Date().toISOString();for(let[o,i]of e){let l=t.stickers.find(d=>d.id===o);l&&(l.useCount=(l.useCount||0)+i,l.lastUsedAt=s,r=!0)}r&&this._writeIndex(t)})}catch{}}deleteSticker(e,{strictId:t=!1}={}){return Ee(this.lockPath,()=>{let r=this.readIndex({fresh:!0}),s=t?String(e??"").trim():Pe(e),o=t?r.stickers.find(d=>d.id===s)||null:this._findByKey(r.stickers,s),i=o?r.stickers.indexOf(o):-1;if(i===-1)throw new Error(`Sticker not found: "${s}"`);let[l]=r.stickers.splice(i,1);return this._writeIndex(r),this._cleanupOrphanMedia(r.stickers,[l]),Fe(this.dataDir,new Set(r.stickers.map(d=>d.id))),l})}deleteStickersBatch({ids:e=[],clearAll:t=!1}={}){let r=t===!0,s=r?null:new Set((Array.isArray(e)?e:[]).map(o=>String(o??"").trim()).filter(Boolean));return!r&&s.size===0?{deletedCount:0,deletedIds:[]}:Ee(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=[],l=[];for(let d of o.stickers)r||s.has(d.id)?i.push(d):l.push(d);return i.length===0?{deletedCount:0,deletedIds:[]}:(o.stickers=l,this._writeIndex(o),this._cleanupOrphanMedia(l,i),Fe(this.dataDir,new Set(l.map(d=>d.id))),{deletedCount:i.length,deletedIds:i.map(d=>d.id)})})}removeStarterPack(e){return Ee(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),r=[],s=[];for(let i of t.stickers)i?.isStarter?r.push(i):s.push(i);if(r.length===0)return{removedCount:0,deletedIds:[]};t.stickers=s,t.seededStarter=!0,this._writeIndex(t);let o=[];return this._cleanupOrphanMedia(s,r,null,o),Fe(this.dataDir,new Set(s.map(i=>i.id)),{timeoutMs:1500}),{removedCount:r.length,deletedIds:r.map(i=>i.id),...o.length>0?{cleanupWarnings:o}:{}}})}stats(){let e=this._loadCache().stats;return{...e,categories:{...e.categories}}}doctor({repair:e=!1,recover:t=!1,inspectBuffer:r=null}={}){let s=process.platform==="win32"||process.platform==="darwin",o=d=>s?String(d||"").toLowerCase():String(d||""),i=()=>{let d=_e(this.indexPath),u=d.exists,g=_e(this.mediaDir),v=g.exists&&!!g.stat?.isDirectory(),h=_e(this.fingerprintsPath).exists,w=_e(this.batchesDir).exists,N=at(this.dataDir),A=N.exists;if(!u&&!v&&!h&&!w&&!A)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,indexIoError:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,indexIoError:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],extMismatches:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let K=[],X=new Map;if(v){let k=[];try{k=U.readdirSync(this.mediaDir)}catch{}for(let te of k){if(Ut(te))continue;let ge=G.join(this.mediaDir,te);try{let Y=U.lstatSync(ge);if(Y.isFile()&&!Y.isSymbolicLink()){K.push(te);let he=te.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(he){let F=he[1].toLowerCase();X.has(F)||X.set(F,[]),X.get(F).push(te)}}}catch{}}}let p=!1,O=d.ioError,D=null;if(u&&!O){let k=null;try{k=Me(this.indexPath,"utf8")}catch(te){te&&te.code==="ENOENT"?u=!1:O=!0}if(k!==null)try{let te=JSON.parse(k);!te||typeof te!="object"||!Array.isArray(te.stickers)?p=!0:D=te}catch{p=!0}}let ee=!u&&!O&&K.length>0,T=D&&Array.isArray(D.stickers)?D.stickers:[],oe=[],C=[],S=[],z=[],L=[],W=[],ie=new Set,R=new Set;if(!p&&!O&&!ee&&D)for(let k of T){let te="",ge=!1;try{te=this._safeMediaFilename(k);let a=U.lstatSync(G.join(this.mediaDir,te));ge=a.isFile()&&!a.isSymbolicLink()&&a.size>0}catch{ge=!1}let Y=null,he=null;if(!ge&&typeof k?.hash=="string"&&/^[a-f0-9]{64}$/i.test(k.hash)){let a=X.get(k.hash.toLowerCase())||[];for(let c of a)try{let x=Ge(U.readFileSync(G.join(this.mediaDir,c))),m=G.extname(c).slice(1).toLowerCase();if(x&&x===m){Y=m,he=c,ge=!0,C.push({id:k.id||"",name:k.name||"",hash:k.hash,oldExt:k.ext||"",actualExt:m});break}}catch{}}if(!ge){oe.push({id:k.id||"",name:k.name||"",hash:k.hash||"",ext:k.ext||""});continue}W.push(Y?{...k,hash:k.hash.toLowerCase(),ext:Y,_repairedExt:!0,_actualFile:he,_origRecord:k}:k);let F=String(k.id||"").trim();!F||ie.has(F)?z.push({id:F,name:k.name||""}):ie.add(F);let be=String(k.name||""),we="",ye=!1;try{we=$e(be),ye=!!be&&we===be}catch{we="",ye=!1}if(ye||L.push({id:F,name:be}),we){let a=we.toLowerCase();R.has(a)?S.push({id:F,name:be}):R.add(a)}}let I=new Set,$=new Set;for(let k of W){try{I.add(o(this._safeMediaFilename(k)))}catch{}k._actualFile&&I.add(o(k._actualFile)),k.hash&&$.add(String(k.hash).toLowerCase())}let j=p||ee||O||!D,ue=j?[]:K.filter(k=>!I.has(o(k))),ae=!1,P={};if(h)try{let k=JSON.parse(U.readFileSync(this.fingerprintsPath,"utf8"));k&&typeof k=="object"&&!Array.isArray(k)?P=k:ae=!0}catch{ae=!0}let B=j||ae?[]:Object.keys(P).filter(k=>!$.has(k)),q=j||ae?[]:Object.entries(P).filter(([k,te])=>$.has(k)&&te&&typeof te=="object"&&Object.keys(te).some(ge=>ge.startsWith("_"))).map(([k])=>k),J=[];if(w)for(let k of U.readdirSync(this.batchesDir)){let te=G.join(this.batchesDir,k);try{U.statSync(te).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(?:png|jpg|webp)$/i.test(k)||/^tag_batch_[a-z0-9_]+\.snap\.json$/i.test(k)||k.endsWith(".tmp"))&&J.push(k)}catch{}}let ne=A&&N.corrupted&&!N.ioError,H=new Set(W.map(k=>k.id)),fe=j||!A||ne||N.ioError?[]:Object.keys(N.state.items||{}).filter(k=>!H.has(k)),ke={corruptedIndex:p,indexIoError:O,missingIndexWithMedia:ee,corruptedFingerprints:ae,corruptedUsageState:ne,missingMedia:oe,extMismatches:C,orphanMedia:ue,staleFingerprints:B,bloatedFingerprints:q,staleUsageItems:fe,duplicateNames:S,duplicateIds:z,invalidNames:L,staleBatches:J},Le=(p?1:0)+(O?1:0)+(ee?1:0)+(ae?1:0)+(ne?1:0)+oe.length+C.length+ue.length+B.length+q.length+fe.length+S.length+z.length+L.length+J.length;return{empty:!1,doc:D,hasIndex:u,corruptedIndex:p,indexIoError:O,missingIndexWithMedia:ee,corruptedFingerprints:ae,corruptedUsageState:ne,mediaFiles:K,stickers:T,keptStickers:W,fps:P,issues:ke,issueCount:Le}},l=()=>{let d=i(),u={removedBrokenEntries:0,removedOrphanMedia:0,recoveredOrphanMedia:0,rebuiltIndexFromMedia:0,skippedInvalidOrphans:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0},g=[];if(d.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:d.issues,repairedCounts:u,recoveredStickers:g,backupPath:null,orphanBackupDir:null};let v=null,h=null,w=!1;if((e||t)&&d.issueCount>0){let{doc:A,hasIndex:K,corruptedIndex:X,indexIoError:p,missingIndexWithMedia:O,corruptedFingerprints:D,mediaFiles:ee=[],keptStickers:T,fps:oe,issues:C}=d,S=A,z=D?{}:{...oe||{}},L=!1,W=!1,ie=()=>{if(v)return;let P=_e(this.indexPath);if(P.exists&&!P.ioError&&P.stat?.isFile()){let B=`${new Date().toISOString().replace(/[:.]/g,"-")}-${Oe.randomBytes(2).toString("hex")}`;v=G.join(this.dataDir,`library.json.bak.${B}`),xe(v,Me(this.indexPath))}},R=new Map;if(t&&!X&&!p&&!O&&A&&Array.isArray(A.stickers)){let P=new Set(C.missingMedia.map(B=>B.id));for(let B of A.stickers){let q=typeof B?.hash=="string"&&/^[a-f0-9]{64}$/i.test(B.hash)?B.hash.toLowerCase():"";q&&(P.has(B.id)||!this.hasLiveMedia(B))&&!R.has(q)&&R.set(q,B)}}if(e&&!X&&!p&&!O&&(C.missingMedia.length>0||C.extMismatches.length>0||C.duplicateIds.length>0||C.invalidNames.length>0||C.duplicateNames.length>0)&&S){ie();let B=new Set,q=new Set,J=[];for(let ne of T){let H={...ne},fe=H._actualFile||null,ke=H._origRecord||null,Le=!!H._repairedExt;if(delete H._repairedExt,delete H._actualFile,delete H._origRecord,fe){let Y=`${H.hash}.${H.ext}`;if(fe!==Y){let he=G.join(this.mediaDir,fe),F=G.join(this.mediaDir,Y);if(!U.existsSync(F))try{U.renameSync(he,F),this._evictMediaLru(fe)}catch{let be=ke?{...ke}:{...H};be.id&&B.add(String(be.id).trim()),be.name&&q.add(String(be.name).toLowerCase()),J.push(be);continue}}}let k=String(H.id||"").trim();(!k||B.has(k))&&(H.id=`stk_${Oe.randomBytes(6).toString("hex")}`,Le=!0),B.add(H.id);let te="";try{te=$e(H.name||"")}catch{te=`sticker_${H.id.slice(-6)}`}let ge=Ke(Y=>q.has(Y),te);q.add(ge.toLowerCase()),ge!==H.name&&(H.name=ge,Le=!0),Le&&(H.updatedAt=new Date().toISOString(),u.fixedMetadata++),J.push(H)}u.removedBrokenEntries=C.missingMedia.length,S.stickers=J,W=!0}let I=!X&&!p&&!O?[...C.orphanMedia]:[],$=new Set;if(S&&Array.isArray(S.stickers)){for(let P of S.stickers)if(this.hasLiveMedia(P))try{$.add(o(this._safeMediaFilename(P)))}catch{}}let j=P=>/^[a-f0-9]{64}\.(?:png|jpg|gif|webp)$/i.test(String(P||"")),ue=P=>[...P].sort((B,q)=>{let J=j(B)?0:1,ne=j(q)?0:1;return J!==ne?J-ne:B.localeCompare(q)}),ae=(P,B,q)=>{try{let J=U.lstatSync(P);return!J.isFile()||J.isSymbolicLink()||J.size!==B.length?!1:We(U.readFileSync(P))===q}catch{return!1}};if(t&&!p){let P=[],B=X||O;B?(ie(),S=this._emptyIndex(),$.clear(),P=ue(ee),u.rebuiltIndexFromMedia=1,W=!0,I=[]):C.orphanMedia.length>0&&S&&(P=ue(C.orphanMedia),I=[]);let q=0;if(P.length>0&&S){let J=new Set(S.stickers.map(Y=>Y.id)),ne=new Set(S.stickers.map(Y=>String(Y.name||"").toLowerCase())),H=new Set;for(let Y of S.stickers)Y.hash&&this.hasLiveMedia(Y)&&H.add(String(Y.hash).toLowerCase());let fe=Date.now(),ke=0,Le=0,k=new Set,te=[...P],ge=new Set;for(;te.length>0;){let Y=te.shift(),he=o(Y);if(ge.has(he)||(ge.add(he),!k.has(Y)&&$.has(he)))continue;let F=G.join(this.mediaDir,Y),be=_e(F);if(be.ioError){q++;continue}if(!be.exists)continue;let we=be.stat;if(!we||!we.isFile()||we.isSymbolicLink()||we.size<=0||we.size>ct){k.has(Y)?Ne(F):(u.skippedInvalidOrphans++,!we?.isSymbolicLink()&&!$.has(he)&&I.push(Y));continue}let ye;try{ye=Me(F)}catch(b){if(Ze(b)){q++;continue}k.has(Y)?Ne(F):(u.skippedInvalidOrphans++,$.has(he)||I.push(Y));continue}let a=Ge(ye);if(!a){k.has(Y)?Ne(F):(u.skippedInvalidOrphans++,$.has(he)||I.push(Y));continue}let c=We(ye);if(H.has(c)){k.has(Y)?Ne(F):$.has(he)||I.push(Y);continue}let x={width:0,height:0,animated:a==="gif",dhash:null,fingerprint:null};if(typeof r=="function"){let b=null;try{b=r(ye)}catch{b=null}if(!b||typeof b!="object"||!(Number(b.width)>0&&Number(b.height)>0)){k.has(Y)?Ne(F):(u.skippedInvalidOrphans++,$.has(he)||I.push(Y));continue}x={...x,...b}}let m=`${c}.${a}`,f=G.join(this.mediaDir,m);if(he!==o(m)){if(!ae(f,ye,c)){let b=_e(f);if(b.exists&&!b.ioError&&b.stat?.isFile()&&!b.stat.isSymbolicLink()){let re=`.recover_displaced_${++Le}_${Oe.randomBytes(3).toString("hex")}.${a}`,le=G.join(this.mediaDir,re);try{U.renameSync(f,le),this._evictMediaLru(m),k.add(re),te.push(re)}catch{q++;continue}}xe(f,ye)}this._evictMediaLru(m),ae(f,ye,c)&&Ne(F).ok&&this._evictMediaLru(Y)}let y=new Date(fe+ke).toISOString();ke++;let E=R.get(c);if(E){R.delete(c);let b=S.stickers.find(re=>re.id===E.id);b||(b={...E},S.stickers.push(b),J.add(b.id),b.name&&ne.add(String(b.name).toLowerCase()),u.removedBrokenEntries>0&&u.removedBrokenEntries--),b.hash=c,b.ext=a,b.bytes=ye.length,b.width=Number(x.width||b.width||0),b.height=Number(x.height||b.height||0),b.animated=!!(x.animated??a==="gif"),x.dhash&&(b.dhash=x.dhash),b.updatedAt=je(b.updatedAt,fe+ke),H.add(c),$.add(o(m)),x.fingerprint&&(z[c]=x.fingerprint,L=!0),u.recoveredOrphanMedia++,g.push({id:b.id,name:b.name,file:m,ext:a,healed:!0}),W=!0;continue}let M=`stk_${c.slice(0,12)}`;J.has(M)&&(M=`stk_${c.slice(0,8)}_${Oe.randomBytes(2).toString("hex")}`);let _=Ke(b=>ne.has(b),`recovered_${c.slice(0,6)}`),Z={id:M,name:_,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",hash:c,dhash:x.dhash||null,ext:a,animated:!!(x.animated??a==="gif"),width:Number(x.width||0),height:Number(x.height||0),bytes:ye.length,annotated:!1,pendingTag:!0,pinned:!1,useCount:0,createdAt:y,updatedAt:y};S.stickers.push(Z),J.add(M),ne.add(_.toLowerCase()),H.add(c),$.add(o(m)),x.fingerprint&&(z[c]=x.fingerprint,L=!0),u.recoveredOrphanMedia++,g.push({id:M,name:_,file:m,ext:a}),W=!0}}B&&u.recoveredOrphanMedia===0&&q>0&&(u.rebuiltIndexFromMedia=0,W=!1,S=A)}if(W&&S&&!p&&(ie(),this._writeIndex(S),w=!0),e&&!p){let P=I.filter(B=>!$.has(o(B)));if(P.length>0&&!(X&&!t)&&!(O&&!t)){let B=`${new Date().toISOString().replace(/[:.]/g,"-")}-${Oe.randomBytes(2).toString("hex")}`;h=G.join(this.dataDir,`orphan_media.bak.${B}`),U.mkdirSync(h,{recursive:!0});for(let q of P){let J=G.join(this.mediaDir,q),ne=G.join(h,q);try{if(U.lstatSync(J).isSymbolicLink()){U.unlinkSync(J),this._evictMediaLru(q),u.removedOrphanMedia++,w=!0;continue}try{U.renameSync(J,ne)}catch{U.copyFileSync(J,ne),U.unlinkSync(J)}this._evictMediaLru(q),u.removedOrphanMedia++,w=!0}catch{}}}if(D){let B=`${new Date().toISOString().replace(/[:.]/g,"-")}-${Oe.randomBytes(2).toString("hex")}`;try{xe(G.join(this.dataDir,`fingerprints.json.bak.${B}`),Me(this.fingerprintsPath))}catch{}this.writeFingerprints(z),L=!1,u.resetCorruptedFingerprints=1,w=!0}else if(u.rebuiltIndexFromMedia>0||C.staleFingerprints.length>0||C.bloatedFingerprints.length>0){let B=new Set((S?S.stickers:T).map(J=>J.hash)),q=0;for(let J of Object.keys(z))B.has(J)||(delete z[J],q++);(q>0||C.bloatedFingerprints.length>0||L)&&(this.writeFingerprints(z),L=!1,u.prunedFingerprints=q,u.compactedFingerprints=C.bloatedFingerprints.length,w=!0)}}if(L){if(D&&_e(this.fingerprintsPath).exists){let P=`${new Date().toISOString().replace(/[:.]/g,"-")}-${Oe.randomBytes(2).toString("hex")}`;try{xe(G.join(this.dataDir,`fingerprints.json.bak.${P}`),Me(this.fingerprintsPath))}catch{}}this.writeFingerprints(z),w=!0}if(e&&!p&&(C.corruptedUsageState||u.rebuiltIndexFromMedia>0||!X&&!O&&C.staleUsageItems.length>0)){let P=(X||O)&&!t?null:new Set((S?S.stickers:T).map(q=>q.id)),B=Fe(this.dataDir,P,{resetOnCorrupt:!!C.corruptedUsageState,timeoutMs:1500});B.resetCorrupted&&(u.resetCorruptedUsageState=1,w=!0),B.pruned>0&&(u.prunedUsageItems=B.pruned,w=!0)}if(e)for(let P of C.staleBatches)try{U.unlinkSync(G.join(this.batchesDir,P)),u.cleanedBatches++,w=!0}catch{}}let N=(e||t)&&w?i():d;return{healthy:N.issueCount===0,hadIssues:d.issueCount>0,repaired:w,dataDir:this.dataDir,totalStickers:N.stickers.length,issueCount:N.issueCount,issues:N.issues,repairedCounts:u,recoveredStickers:g,backupPath:v,orphanBackupDir:h}};return e||t?(this._ensureDirs(),Ee(this.lockPath,l)):l()}_hasExistingMediaFiles(){let e=_e(this.mediaDir);if(!e.exists)return!1;if(e.ioError)return!0;try{for(let t of U.readdirSync(this.mediaDir)){if(Ut(t))continue;let r=_e(G.join(this.mediaDir,t));if(r.ioError||r.exists&&r.stat?.isFile())return!0}}catch(t){if(t&&t.code!=="ENOENT")return!0}return!1}ensureStarterSeeded(e,{lang:t,inspectBuffer:r,lockTimeoutMs:s}={}){if(!e)return!1;let o=_e(this.indexPath);if(o.exists||o.ioError||this._hasExistingMediaFiles())return!1;let i=It(t),l=G.join(e,"assets","demo-pack"),d=G.join(l,"manifest.json"),u=U.existsSync(d),g=G.join(e,"assets","starter",i==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),v=G.join(e,"assets","starter","welcome_sticker.png"),h=U.existsSync(g)?g:v;if(!u&&!U.existsSync(h))return!1;let w=Number.isFinite(Number(s))&&Number(s)>0?{timeoutMs:Number(s)}:void 0;return Ee(this.lockPath,()=>{let N=_e(this.indexPath);if(N.exists||N.ioError||this._hasExistingMediaFiles())return!1;this._ensureDirs();let A=this._emptyIndex();A.seededStarter=!0;let K=Date.now(),X=0,p=[];try{if(u){let C=null;try{C=JSON.parse(Me(d,"utf8"))}catch{}let S=Array.isArray(C?.stickers)?C.stickers:[],z=[];for(let L of S){let W=typeof L?.file=="string"?L.file.trim():"";if(!W)continue;let ie=G.resolve(l,W),R=G.relative(l,ie);if(!R||R.startsWith("..")||G.isAbsolute(R))continue;let I=_e(ie);if(!I.exists||I.ioError||!I.stat?.isFile()||I.stat.isSymbolicLink())continue;let $=Me(ie),j=Ge($);j&&z.push({item:L,buf:$,ext:j,hash:We($)})}if(z.length>0){let L={},W=!1,ie=new Set,R=new Set;for(let{item:I,buf:$,ext:j,hash:ue}of z){let ae=G.join(this.mediaDir,`${ue}.${j}`);U.existsSync(ae)||(xe(ae,$),p.push(ae));let P=null;if(typeof r=="function")try{P=r($)}catch{}let B=P?.width&&P?.height?{width:P.width,height:P.height}:Ln($,j),q=i==="en"&&I.name_en?I.name_en:I.name||`ice_${X+1}`,J=Ke(ke=>ie.has(ke),q);ie.add(J.toLowerCase());let ne=`stk_${ue.slice(0,12)}`;R.has(ne)&&(ne=`stk_${ue.slice(0,8)}_${Oe.randomBytes(2).toString("hex")}`),R.add(ne);let H=Tn(i==="en"?I.keywords_en:I.keywords,i==="en"?I.keywords:I.keywords_en),fe=new Date(K+X).toISOString();X++,A.stickers.push({id:ne,name:J,category:De(I.category||"\u65E5\u5E38\u53CD\u5E94"),keywords:H,hash:ue,dhash:P?.dhash||null,ext:j,animated:!!(P?.animated??j==="gif"),width:Number(B.width||0),height:Number(B.height||0),bytes:$.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:fe,updatedAt:fe}),P?.fingerprint&&(L[ue]=P.fingerprint,W=!0)}if(this._writeIndex(A),W)try{this.writeFingerprints(L)}catch{}return!0}}if(!U.existsSync(h))return!1;let O=Me(h),D=Ge(O);if(!D)return!1;let ee=We(O),T=G.join(this.mediaDir,`${ee}.${D}`);U.existsSync(T)||(xe(T,O),p.push(T));let oe=new Date().toISOString();return A.stickers.push({id:`stk_${ee.slice(0,12)}`,name:i==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:i==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:ee,dhash:null,ext:D,animated:!1,width:256,height:256,bytes:O.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:oe,updatedAt:oe}),this._writeIndex(A),!0}catch(O){for(let D of p)Ne(D);throw O}},w)}};var zt=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|\bdon'?t cry\b(?!-)|\bdon'?t be sad\b(?!-)|\bit'?s okay\b(?!-)|\bit'?s ok\b(?!-)|\bcheer up\b(?!-))/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|(?<!不|没|怎么|哪|岂)可以(?=(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*(?:$|[，,。.!！;；、~\s]))(?![^，。！!;\n]{0,12}[吗呢吧么?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|(?<!-)\bok\b(?!-)|(?<!-)\bokay\b(?!-)|(?<!-)\bnice\b(?!-)|(?<!-)\bgood\b(?!-)(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b(?!-)|(?<!-)\bfixed\b(?!-)|(?<!-)\bworks\b(?!-))/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b(?!-)|(?<!-)\bfire\b(?!-)|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b(?!-)|\bcinema\b)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function Ht(n,e,t,r=5,s=null){if(!Array.isArray(e)||e.length===0)return null;let o=String(n||"").replace(/\u200B/g,""),i=o.trim();if(!i)return null;let l=o;if(o.includes("`")||o.includes("~")){let a=o.length,c=0,x="";for(;c<a;){if(c===0||o.charCodeAt(c-1)===10){let f=c;for(;f<a&&f-c<3&&o.charCodeAt(f)===32;)f++;let y=f<a?o.charCodeAt(f):-1;if(y===96||y===126){let E=0;for(;f+E<a&&o.charCodeAt(f+E)===y;)E++;if(E>=3){let M=o.indexOf(`
`,f+E),_=!0;if(y===96){let Z=M===-1?a:M;for(let b=f+E;b<Z;b++)if(o.charCodeAt(b)===96){_=!1;break}}if(_){let Z=M===-1?a:M+1,b=-1;for(;Z<a;){let re=o.indexOf(`
`,Z),le=re===-1?a:re,V=Z;for(;V<le&&V-Z<3&&o.charCodeAt(V)===32;)V++;let de=0;for(;V+de<le&&o.charCodeAt(V+de)===y;)de++;let Se=V+de;for(;Se<le&&(o.charCodeAt(Se)===32||o.charCodeAt(Se)===9||o.charCodeAt(Se)===13);)Se++;if(de>=E&&Se===le){b=re===-1?a:re+1;break}Z=re===-1?a:re+1}if(b===-1)return null;x+=" ",c=b;continue}}}}if(o.charCodeAt(c)===96){let f=0;for(;c+f<a&&o.charCodeAt(c+f)===96;)f++;let y=c+f,E=-1,M=!1;for(;y<a;){if(o.charCodeAt(y)===10){let _=y+1;for(;_<a&&(o.charCodeAt(_)===32||o.charCodeAt(_)===9||o.charCodeAt(_)===13);)_++;if(_<a&&o.charCodeAt(_)===10){M=!0;break}}if(o.charCodeAt(y)===96){let _=0;for(;y+_<a&&o.charCodeAt(y+_)===96;)_++;if(_===f){E=y+_;break}y+=_;continue}y++}if(E!==-1){x+=" ",c=E;continue}if(!M)return null;x+=o.slice(c,c+f),c+=f;continue}x+=o[c++]}l=x}let d=new Set;for(let a=0;a<e.length;a++){let c=e[a]?._nameL??String(e[a]?.name||"").toLowerCase();c&&d.add(c)}let u=(a,c)=>{if(c<=0)return!0;let x=a[c-1];return/\s/.test(x)||x.charCodeAt(0)>127},g=(a,c)=>{if(!a||a.indexOf(":")===-1||d.size===0)return a;let x=a.length,m="",f=0;for(;f<x;){if(a.charCodeAt(f)!==58){let M=a.indexOf(":",f);if(M===-1){m+=a.slice(f);break}m+=a.slice(f,M),f=M;continue}let y=-1,E=Math.min(x,f+66);for(let M=f+1;M<E;M++){let _=a.charCodeAt(M);if(_===10||_===13)break;if(_===58){y=M;break}}if(y>f+1&&u(a,f)){let M=a.slice(f+1,y);if(Array.from(M).length<=32&&d.has(M.toLowerCase())){m+=c,f=y+1;continue}}if(y>f){m+=a.slice(f,y),f=y;continue}m+=":",f++}return m},v=o.match(/:([^:\s\r\n`]{1,36})$/);if(v&&Array.from(v[1]).length<=18){let a=o.length-v[0].length,c=a>0?o[a-1]:"",x=o.lastIndexOf(`
`,a-1)+1,m=o.slice(x,a),f=u(o,a),y=/^[A-Za-z0-9_\u0080-\uFFFF]|^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(v[1]),E=g(m,""),M=!1,_=E.lastIndexOf(":");if(_>=0&&u(E,_)){let b=E.slice(_+1);b.length>0&&b.length<=64&&!/^\s/.test(b)&&Array.from(b).length<=32&&d.has(b.toLowerCase())&&(M=!0)}let Z=a>0&&!/\s/.test(c)&&M;if(f&&y&&!Z){let b=v[1].toLowerCase(),re=[];for(let le=0;le<e.length;le++){let V=e[le],de=V._nameL??(V.name||"").toLowerCase(),Se=V._kwL??(V.keywords||"").toLowerCase(),Be=V._loreL??(V.lore||"").toLowerCase(),pe=V._catL??(V.category||"").toLowerCase(),Q=0;de===b?Q+=160:de.startsWith(b)?Q+=95:de.includes(b)&&(Q+=65),Se.includes(b)&&(Q+=32),Be&&Be.includes(b)&&(Q+=26),pe.includes(b)&&(Q+=20),Q>0&&(Q+=V._boost??(V.annotated?16:0)+(V.pinned?14:0)+Math.min(8,V.useCount||0),re.push({score:Q,sticker:V}))}return re.sort((le,V)=>V.score-le.score),re.length===0?null:{mode:"colon",trigger:v[0],replaceLen:v[0].length,items:re.slice(0,r).map(le=>le.sticker)}}}let h=l.trim();if(/[\r\n]/.test(i)||h.length<2||h.length>48||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(h))return null;let w=h.replace(/\s+$/,"");if(w.endsWith(":")&&d.size>0){let a=w.lastIndexOf(":",w.length-2);if(a>=0&&w.length-2-a<=64&&u(w,a)){let c=w.slice(a+1,-1);if(c&&!/[\r\n]/.test(c)&&Array.from(c).length<=32&&d.has(c.toLowerCase()))return null}}let N=a=>a>=48&&a<=57||a>=97&&a<=122||a===95,A=a=>N(a)||a===45,K=a=>{for(let c=0;c<a.length;c++)if(a.charCodeAt(c)>127)return!1;return a.length>0},X=(a,c,x=!1)=>{let m=c.length;if(!a||!m||m>a.length)return-1;let f=N(c.charCodeAt(0)),y=c.charCodeAt(m-1),E=!1;if(N(y))if(x)E=!0;else if(!c.includes(" ")&&!c.includes("-"))E=m<=3;else{let _=0;for(let Z=m-1;Z>=0&&N(c.charCodeAt(Z));Z--)_++;E=_<=3}let M=0;for(;M<=a.length-m;){let _=a.indexOf(c,M);if(_<0)return-1;let Z=!f||_===0||!N(a.charCodeAt(_-1)),b=!E||_+m>=a.length||!N(a.charCodeAt(_+m));if(Z&&b)return _;M=_+1}return-1},p=(a,c)=>!a||!c?!1:K(c)?X(a,c)>=0?!0:c.includes(" ")?X(a,c.replace(/ /g,"-"))>=0:c.includes("-")?X(a,c.replace(/-/g," "))>=0:!1:a.includes(c),O=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/,D=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)){0,3}\s+$/i,ee=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,T=(a,c)=>{if(c<=0)return!1;let x=a.slice(Math.max(0,c-40),c);return x?D.test(x)||O.test(x):!1},oe=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),C=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),S=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),z=g(h," ").trim();if(!z)return null;let L=z.split(/[\r\n，,。.!！;；、]+/).map(a=>a.trim()).filter(Boolean),W=L[L.length-1]||z,ie=W.replace(/^[\s:："'“”‘’()（）\[\]【】~～]+|[:：?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),R=ie.toLowerCase();if(!R||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(R)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(R)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(R)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(R))return null;let I=R.split(/\s+/).filter(Boolean),$=I[I.length-1]||R,j=$;for(;j.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(j);)j=j.slice(0,-1);let ue=new Set,ae=[],P=Array.isArray(t)?t:[],B=!1;for(let a=0;a<P.length;a++){let c=P[a];if(!c||!c.exclusive||!c.match)continue;if(c.match.exec(W)){B=!0;for(let m=0;m<c.expand.length;m++){let f=String(c.expand[m]||"").toLowerCase();(f.length>=2||f.length===1&&f.charCodeAt(0)>127)&&ue.add(f)}break}}if(!B)for(let a=0;a<P.length;a++){let c=P[a];if(!c||c.exclusive||!c.match)continue;let x=c.match.exec(W);if(x&&!(!c.allowNegated&&T(W,x.index))){for(let m=0;m<c.expand.length;m++){let f=String(c.expand[m]||"").toLowerCase();(f.length>=2||f.length===1&&f.charCodeAt(0)>127)&&ue.add(f)}if(Array.isArray(c.branches)&&c.branches.length>1)for(let m=0;m<c.branches.length;m++){let f=c.branches[m];if(Array.isArray(f)&&f.length>0){let y=[];for(let E=0;E<f.length;E++){let M=String(f[E]||"").toLowerCase();(M.length>=2||M.length===1&&M.charCodeAt(0)>127)&&y.push(M)}y.length>0&&ae.push(y)}}}}if(!B&&s&&typeof s=="object"&&!Array.isArray(s)){let a=Object.entries(s),c=Math.min(a.length,64);for(let x=0;x<c;x++){let m=String(a[x][0]||"").trim(),f=a[x][1];if(!m||!Array.isArray(f)||f.length===0)continue;let y=m.split("|").map(_=>_.trim().toLowerCase()).filter(Boolean),E=!1;for(let _=0;_<y.length;_++){let Z=y[_];if(!Z)continue;let b=-1;if(K(Z)){let re=Z.length,le=0;for(;le<=R.length-re;){let V=R.indexOf(Z,le);if(V<0)break;let de=V===0||!A(R.charCodeAt(V-1)),Se=V+re>=R.length||!A(R.charCodeAt(V+re));if(de&&Se){b=V;break}le=V+1}}else b=R.indexOf(Z);if(b>=0&&!T(R,b)){E=!0;break}}if(!E)continue;if(f.some(_=>Array.isArray(_))){let _=Math.min(f.length,8);for(let Z=0;Z<_;Z++){let b=f[Z];if(!Array.isArray(b))continue;let re=[],le=Math.min(b.length,12);for(let V=0;V<le;V++){let de=String(b[V]||"").trim().toLowerCase();(de.length>=2||de.length===1&&de.charCodeAt(0)>127)&&(re.push(de),ue.add(de))}re.length>0&&ae.push(re)}}else{let _=Math.min(f.length,24);for(let Z=0;Z<_;Z++){let b=String(f[Z]||"").trim().toLowerCase();(b.length>=2||b.length===1&&b.charCodeAt(0)>127)&&ue.add(b)}}}}if(!B&&ue.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)\s+(?:(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(R)||/(?:^|[我你他她它咱这那也真都并还])(?:不是|并非)?(?:不怎么|不要|不太|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|难过|伤心|委屈|破防|急|慌|怕|累|困|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(j)))return null;let q=/(?:这样也?|那也?|这也?)?可以(?:[的了]?(?:吗|呢|吧|么)\s*[?？]*|\s*[?？]+)$/i.test(W),J=q||!/可以(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*$/.test(ie),ne=a=>J&&a==="\u53EF\u4EE5"||q&&/^(?:这样也?|那也?|这也?)?可以[的了]?$/.test(a),H=new Set,fe=a=>{let c=String(a||"").trim();c.length<2||c.length>24||ne(c)||!c.includes(" ")&&(oe.has(c)||C.has(c))||H.add(c)};if(B)R.length>=2&&R.length<=24&&fe(R);else{if(R.length>=2&&R.length<=24&&fe(R),I.length>=2){let a=[],c=0;for(let E=0;E<I.length;E++){let M=R.indexOf(I[E],c),_=M>=0?M:c;a.push(_),c=_+I[E].length}let x=-1;for(let E=Math.max(0,I.length-5);E<I.length;E++)ee.test(I[E])&&(x=E);if(I.length>=3){let E=a[I.length-3];T(R,E)||fe(I.slice(-3).join(" "))}let m=a[I.length-2];x!==I.length-3&&!T(R,m)&&fe(I.slice(-2).join(" "));let f=I[I.length-1],y=a[I.length-1];f.length>=2&&x<0&&!T(R,y)&&fe(f)}if(j!==$&&j.length>=2&&j.length<=24){let a=R.lastIndexOf(j);(a<0||!T(R,a))&&fe(j)}if(/[^\x00-\x7f]/.test($)){let a=/[a-z0-9_]{2,}/g,c;for(;(c=a.exec($))!==null;)!oe.has(c[0])&&!T($,c.index)&&fe(c[0])}}let ke=new Set,Le=new Set;if(!B&&/[\u4e00-\u9fa5]/.test(j)){let a=Math.max(0,j.length-7),c=j.slice(a),x=c.length;if(x>=3){let m=c.slice(-3),f=a+x-3;/^[\u4e00-\u9fa5]{3}$/.test(m)&&!ne(m)&&!H.has(m)&&!T(j,f)&&ke.add(m)}if(x>=2){let m=c.slice(-2),f=a+x-2;/^[\u4e00-\u9fa5]{2}$/.test(m)&&!C.has(m)&&!ne(m)&&!H.has(m)&&!T(j,f)&&ke.add(m)}for(let m=0;m<=x-3;m++){let f=c.slice(m,m+3);/^[\u4e00-\u9fa5]{3}$/.test(f)&&!ne(f)&&!H.has(f)&&!ke.has(f)&&!T(j,a+m)&&Le.add(f)}for(let m=0;m<=x-2;m++){let f=c.slice(m,m+2);/^[\u4e00-\u9fa5]{2}$/.test(f)&&!C.has(f)&&!ne(f)&&!H.has(f)&&!ke.has(f)&&!T(j,a+m)&&Le.add(f)}}let k="";if(!B&&ue.size===0&&j.length>=2&&j.length<=6){let a=j.slice(-2),c=j.length-2;/^([\u4e00-\u9fa5])\1$/.test(a)&&!S.has(a)&&!T(j,c)&&(k=a[0])}let te=Array.from(H),ge=Array.from(ke),Y=Array.from(Le),he=Array.from(ue);if(te.length===0&&ge.length===0&&Y.length===0&&he.length===0&&!k)return null;let F=[],be=24;for(let a=0;a<e.length;a++){let c=e[a];if(c.pendingTag)continue;let x=c._nameL??(c.name||"").toLowerCase(),m=c._kwL??(c.keywords||"").toLowerCase(),f=c._loreL??(c.lore||"").toLowerCase(),y=c._catL??(c.category||"").toLowerCase(),E=0,M=0,_=0,Z=0;for(let pe=0;pe<te.length;pe++){let Q=te[pe],ve=Q.includes(" "),Ce=Q.length>=3;if(x===Q)95>E&&(E=95);else if(p(x,Q)){let Ae=ve?82:Ce?68:58;Ae>E&&(E=Ae)}if(p(m,Q)){let Ae=ve?64:Ce?50:42;Ae>M&&(M=Ae)}if(f&&p(f,Q)){let Ae=ve?56:Ce?42:36;Ae>_&&(_=Ae)}p(y,Q)&&18>Z&&(Z=18)}let b=E>0||M>0||_>0,re=0,le=0,V=0;for(let pe=0;pe<ge.length;pe++){let Q=ge[pe],ve=Q.length>=3;if(p(x,Q)){let Ce=ve?52:42;Ce>re&&(re=Ce)}if(p(m,Q)){let Ce=ve?38:30;Ce>le&&(le=Ce)}if(f&&p(f,Q)){let Ce=ve?34:26;Ce>V&&(V=Ce)}}let de=0;for(let pe=0;pe<Y.length;pe++){let Q=Y[pe],ve=Q.length>=3;p(x,Q)&&(de+=ve?40:24),p(m,Q)&&(de+=ve?30:18),f&&p(f,Q)&&(de+=ve?26:16)}de>64&&(de=64);let Se=0;for(let pe=0;pe<he.length;pe++){let Q=he[pe];H.has(Q)&&b||(p(x,Q)&&(Se+=28),p(m,Q)&&(Se+=24),f&&p(f,Q)&&(Se+=24),p(y,Q)&&!(Z>0&&H.has(Q))&&(Se+=12))}Se>120&&(Se=120);let Be=E+M+_+Z+re+le+V+de+Se;if(Be>=be){let pe=null;if(ae.length>1){pe=[];for(let Ae=0;Ae<ae.length;Ae++){let St=ae[Ae];for(let nt=0;nt<St.length;nt++){let rt=St[nt];if(p(x,rt)||p(m,rt)||f&&p(f,rt)){pe.push(Ae);break}}}}let Q=c._boost??(c.annotated?18:0)+(c.pinned?14:0)+Math.min(8,c.useCount||0),ve=c.category||"\u65E5\u5E38\u53CD\u5E94",Ce=f?"L:"+ve+":"+f.slice(0,8):"C:"+ve;F.push({score:Be+Q,matchScore:Be,sticker:c,directHit:b,hitBranches:pe,bucket:Ce})}}if(F.length===0&&k)for(let a=0;a<e.length;a++){let c=e[a];if(c.pendingTag)continue;let m=(c._nameL??(c.name||"").toLowerCase()).indexOf(k);if(m<0)continue;let f=m<=2?36:26,y=c._boost??(c.annotated?18:0)+(c.pinned?14:0)+Math.min(8,c.useCount||0),E=c._loreL??(c.lore||"").toLowerCase(),M=c.category||"\u65E5\u5E38\u53CD\u5E94",_=E?"L:"+M+":"+E.slice(0,8):"C:"+M;F.push({score:f+y,matchScore:f,sticker:c,directHit:!1,hitBranches:null,bucket:_})}if(F.sort((a,c)=>c.score-a.score),F.length===0)return null;let we;if(ae.length>1&&F.length>1){let a=[],c=new Set,x=new Set,m=y=>{if(a.push(y.sticker),c.add(y.sticker),y.hitBranches)for(let E=0;E<y.hitBranches.length;E++)x.add(y.hitBranches[E])};F[0].directHit&&m(F[0]);let f=[];for(let y=0;y<ae.length;y++)if(!x.has(y))for(let E=0;E<F.length;E++){let M=F[E];if(!c.has(M.sticker)&&M.hitBranches&&M.hitBranches.includes(y)){f.push({b:y,entry:M});break}}f.sort((y,E)=>E.entry.score-y.entry.score);for(let y=0;y<f.length&&a.length<r;y++){let{b:E,entry:M}=f[y];x.has(E)||c.has(M.sticker)||m(M)}for(let y=0;y<F.length&&a.length<r;y++)c.has(F[y].sticker)||m(F[y]);we=a}else if(F.length>2&&r>2){let a=[F[0].sticker],c=new Set([F[0].sticker]),x=new Set([F[0].bucket]),m=Math.max(be,F[0].matchScore*.5);for(let f=1;f<F.length&&a.length<r;f++){let y=F[f];y.matchScore<m||x.has(y.bucket)||(a.push(y.sticker),c.add(y.sticker),x.add(y.bucket))}for(let f=1;f<F.length&&a.length<r;f++){let y=F[f];c.has(y.sticker)||(a.push(y.sticker),c.add(y.sticker))}we=a}else we=F.slice(0,r).map(a=>a.sticker);let ye=ie||W;if(ye.length>18)if(I.length>=2){let a=I.slice(-2).join(" ");ye=a.length<=18?a:I[I.length-1].slice(0,18)}else ye=ye.slice(-12);return{mode:"phrase",trigger:ye,replaceLen:L.length===1&&i.length<=16?i.length:0,items:we}}function Nn({mode:n="ipc",baseUrl:e="",token:t="",instanceId:r=""}={}){let s=zt.map(u=>{let g=[];return u.allowNegated&&g.push("allowNegated: true"),u.exclusive&&g.push("exclusive: true"),Array.isArray(u.branches)&&g.push(`branches: ${JSON.stringify(u.branches)}`),`{ match: ${u.match.toString()}, expand: ${JSON.stringify(u.expand)}${g.length?`, ${g.join(", ")}`:""} }`}).join(`,
      `),o=JSON.stringify(Object.fromEntries(ot.map(u=>[u.key,u.en]))),i=n==="http",l=String(r||(i?"sidecar":"ipc"));return`;(() => {
  try {${i?`
    const HTTP_BASE = ${JSON.stringify(String(e||"").replace(/\/+$/,""))};
    const HTTP_TOKEN = ${JSON.stringify(String(t||""))};
    const INSTANCE_ID = ${JSON.stringify(l)};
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
      ${s}
    ];
    const CAT_EN = Object.assign(Object.create(null), ${o});
    const matchInlineSuggestionsCore = ${Ht.toString()};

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
})();`}function Gt({baseUrl:n,token:e,instanceId:t}={}){return Nn({mode:"http",baseUrl:n,token:e,instanceId:t})}import gt from"node:crypto";import Wt from"node:fs";import Pn from"node:http";import Bn from"node:net";import Dn from"node:os";import He from"node:path";var Rn=/^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i,Fn=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i,jn=/^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i,mt=8*1024*1024,$n=4*1024*1024;function Un(n){return Rn.test(String(n||"").trim())}function yt(n=process.platform,e=process.env,t=Dn.homedir()){if(e?.AGY_DEVTOOLS_PORT_FILE)return He.resolve(e.AGY_DEVTOOLS_PORT_FILE);if(n==="win32"){let s=e?.APPDATA||He.join(t,"AppData","Roaming");return He.join(s,"Antigravity","DevToolsActivePort")}if(n==="darwin")return He.join(t,"Library","Application Support","Antigravity","DevToolsActivePort");let r=e?.XDG_CONFIG_HOME||He.join(t,".config");return He.join(r,"Antigravity","DevToolsActivePort")}function Kt({portFile:n=yt(),env:e=process.env}={}){let t=Number.parseInt(String(e?.AGY_CDP_PORT||""),10);if(Number.isInteger(t)&&t>0&&t<=65535)return{port:t,source:"env:AGY_CDP_PORT",portFile:n};try{if(!Wt.existsSync(n))return{port:null,source:"missing",portFile:n};let r=Wt.readFileSync(n,"utf8").split(/\r?\n/,1)[0].trim(),s=Number.parseInt(r,10);if(Number.isInteger(s)&&s>0&&s<=65535)return{port:s,source:"DevToolsActivePort",portFile:n}}catch{}return{port:null,source:"invalid",portFile:n}}function qt(n,{timeoutMs:e=2e3}={}){return new Promise((t,r)=>{let s=!1,o=null,i=(d,u)=>{if(!s)if(s=!0,clearTimeout(l),d){try{o?.destroy()}catch{}r(d)}else t(u)},l=setTimeout(()=>i(new Error("CDP /json/list timed out")),e);o=Pn.get({host:"127.0.0.1",port:n,path:"/json/list"},d=>{if(d.statusCode!==200)return d.resume(),i(new Error(`CDP /json/list returned HTTP ${d.statusCode}`));let u=[],g=0,v=!1;d.on("data",h=>{if(g+=h.length,g>$n)return d.destroy(),i(new Error("CDP /json/list exceeded 4 MiB limit"));u.push(h)}),d.on("aborted",()=>i(new Error("CDP /json/list response aborted"))),d.on("error",h=>i(h)),d.on("end",()=>{v=!0;try{let h=JSON.parse(Buffer.concat(u).toString("utf8"));i(null,Array.isArray(h)?h:[])}catch(h){i(h)}}),d.on("close",()=>{v||i(new Error("CDP /json/list connection closed prematurely"))})}),o.on("error",d=>i(d))})}function Vt(n){return Array.isArray(n)?n.filter(e=>{if(!e||e.type!=="page")return!1;let t=String(e.webSocketDebuggerUrl||""),r=String(e.url||""),s=String(e.title||"");return!(!jn.test(t)||!Fn.test(r)||/devtools|chrome-extension|about:blank/i.test(r)||/agy stickers studio|mcp-app/i.test(s)||/\/studio\.html/i.test(r))}):[]}function pt(n,e=1){let t=n.length,r=gt.randomBytes(4),s;t<126?(s=Buffer.alloc(6),s[0]=128|e,s[1]=128|t,r.copy(s,2)):t<65536?(s=Buffer.alloc(8),s[0]=128|e,s[1]=254,s.writeUInt16BE(t,2),r.copy(s,4)):(s=Buffer.alloc(14),s[0]=128|e,s[1]=255,s.writeBigUInt64BE(BigInt(t),2),r.copy(s,10));let o=Buffer.allocUnsafe(t);for(let i=0;i<t;i++)o[i]=n[i]^r[i&3];return Buffer.concat([s,o])}function zn(n){if(n.length<2)return null;let e=!!(n[0]&128),t=n[0]&15,r=!!(n[1]&128),s=n[1]&127,o=2;if(s===126){if(n.length<4)return null;s=n.readUInt16BE(2),o=4}else if(s===127){if(n.length<10)return null;s=Number(n.readBigUInt64BE(2)),o=10}if(!Number.isSafeInteger(s)||s>mt)throw new Error("CDP WebSocket frame exceeded 8 MiB limit");let i=r?4:0;if(n.length<o+i+s)return null;let l=Buffer.from(n.subarray(o+i,o+i+s));if(r){let d=n.subarray(o,o+4);for(let u=0;u<l.length;u++)l[u]^=d[u&3]}return{fin:e,opcode:t,payload:l,remaining:n.subarray(o+i+s)}}function Yt(n,e,{timeoutMs:t=4e3}={}){return new Promise((r,s)=>{let o;try{o=new URL(String(n||""))}catch{return s(new Error("Invalid CDP WebSocket URL"))}if(o.protocol!=="ws:"||!Un(o.hostname))return s(new Error("Refusing non-loopback CDP WebSocket endpoint"));let i=Number(o.port||80),l=o.hostname==="::1"||o.hostname==="[::1]"?"::1":o.hostname,d=(o.pathname||"/")+(o.search||""),u=gt.randomBytes(16).toString("base64"),g=gt.createHash("sha1").update(u+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64"),v=!1,h=!1,w=Buffer.alloc(0),N=[],A=0,K=!1,X=1,p=new Map,O=Bn.connect({host:l,port:i}),D=setTimeout(()=>T(new Error("CDP session timed out")),t),ee=C=>{for(let{reject:S}of p.values())S(C);p.clear()},T=(C,S)=>{if(!v){v=!0,clearTimeout(D),C&&ee(C);try{h&&!O.destroyed&&O.write(pt(Buffer.alloc(0),8))}catch{}try{O.destroy()}catch{}C?s(C):r(S)}},oe=(C,S={})=>new Promise((z,L)=>{if(v||!h)return L(new Error("CDP session is not open"));let W=X++;p.set(W,{resolve:z,reject:L});let ie=JSON.stringify({id:W,method:C,params:S});try{O.write(pt(Buffer.from(ie,"utf8"),1))}catch(R){p.delete(W),L(R)}});O.on("error",C=>T(C)),O.on("close",()=>{v||T(new Error("CDP WebSocket closed before completion"))}),O.on("connect",()=>{let C=[`GET ${d} HTTP/1.1`,`Host: ${o.host}`,"Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Key: ${u}`,"Sec-WebSocket-Version: 13","",""].join(`\r
`);O.write(C)}),O.on("data",C=>{if(w=Buffer.concat([w,C]),w.length>mt)return T(new Error("CDP WebSocket receive buffer exceeded 8 MiB limit"));if(!h){let S=w.indexOf(`\r
\r
`);if(S<0)return;let z=w.subarray(0,S).toString("utf8");if(w=w.subarray(S+4),!/^HTTP\/1\.1 101\b/i.test(z))return T(new Error(`CDP WebSocket upgrade failed: ${z.split(`\r
`,1)[0]}`));let L=z.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);if(!L||L[1].trim()!==g)return T(new Error("CDP WebSocket Sec-WebSocket-Accept mismatch"));h=!0,Promise.resolve().then(()=>e(oe)).then(W=>T(null,W)).catch(W=>T(W))}for(;!v;){let S;try{S=zn(w)}catch(L){return T(L)}if(!S)break;if(w=S.remaining,S.opcode===9){O.write(pt(S.payload,10));continue}if(S.opcode===10)continue;if(S.opcode===8)return T(new Error("CDP WebSocket closed by target"));if(S.opcode===0){if(!K)return T(new Error("Unexpected WebSocket continuation frame"))}else if(S.opcode===1||S.opcode===2){if(K)return T(new Error("Interleaved WebSocket data frame inside fragmented message"));K=!S.fin}else return T(new Error(`Unsupported WebSocket opcode: ${S.opcode}`));if(A+=S.payload.length,A>mt)return T(new Error("CDP WebSocket message exceeded 8 MiB cumulative limit"));if(N.push(S.payload),!S.fin)continue;let z=Buffer.concat(N).toString("utf8");N=[],A=0,K=!1;try{let L=JSON.parse(z);if(L&&typeof L.id=="number"&&p.has(L.id)){let W=p.get(L.id);p.delete(L.id),L.error?W.reject(new Error(L.error.message||"CDP error")):W.resolve(L.result)}}catch{}}})})}var Jt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},Gn=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i,Wn=48*1024*1024,Kn=512,qn=64*1024,Xt=15e3;function Zt(n){if(!Number.isInteger(n)||n<=0)return!1;try{return process.kill(n,0),!0}catch(e){return e?.code==="EPERM"}}function Vn(n){try{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,n)}catch{}}function Yn(n,e){let t=Buffer.from(e,"utf8"),r=0;for(;r<t.length;){let s=ce.writeSync(n,t,r,t.length-r);if(!s||s<=0){let o=new Error("Short write on lock file");throw o.code="ESHORTWRITE",o}r+=s}}function Jn(n,e){let t=Buffer.from(String(n||""),"utf8"),r=Buffer.from(String(e||""),"utf8");return t.length===0||t.length!==r.length?!1:tt.timingSafeEqual(t,r)}function Qt(n,e=qn){return new Promise((t,r)=>{let s=[],o=0;n.on("data",i=>{if(o+=i.length,o>e){n.destroy(),r(new Error("Payload too large"));return}s.push(i)}),n.on("end",()=>{try{let i=Buffer.concat(s).toString("utf8").trim();t(i?JSON.parse(i):{})}catch{r(new Error("Invalid JSON body"))}}),n.on("error",r)})}function et(n){try{let e=new URL(String(n||""));return Gn.test(e.origin)?e.origin:""}catch{return""}}function me(n,e,t,r=""){let s={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",Vary:"Origin"};if(r&&(s["Access-Control-Allow-Origin"]=r,s["Access-Control-Allow-Headers"]="Content-Type, X-Agy-Stickers-Token",s["Access-Control-Allow-Methods"]="GET, POST, OPTIONS"),n.writeHead(e,s),e===204)return n.end();n.end(JSON.stringify(t))}var bt=class{constructor({dataDir:e,portFile:t=yt(),env:r=process.env,cdpSession:s=Yt,listTargets:o=qt,allowedOrigins:i=[]}={}){this.dataDir=ft(e),this.indexPath=Qe.join(this.dataDir,"library.json"),this.mediaDir=Qe.join(this.dataDir,"media"),this.leasePath=Qe.join(this.dataDir,".sidecar-lease.json"),this.portFile=t,this.env=r,this.cdpSession=s,this.listTargets=o,this.instanceId=tt.randomBytes(12).toString("hex"),this.token=tt.randomBytes(24).toString("hex"),this.allowedOrigins=new Set;for(let l of i||[]){let d=et(l);d&&this.allowedOrigins.add(d)}this.server=null,this.port=0,this.baseUrl="",this.pollTimer=null,this._libCache={mtimeMs:-1,size:-1,ino:-1,ctimeMs:-1,list:[],prefs:{},sig:"0:0:0",valid:!1},this._mediaLru=new Map,this._mediaLruBytes=0}_ensureLibraryCache(){try{let e=ce.statSync(this.indexPath);if(this._libCache.valid&&this._libCache.mtimeMs===e.mtimeMs&&this._libCache.size===e.size&&this._libCache.ino===e.ino&&this._libCache.ctimeMs===e.ctimeMs)return this._libCache;let t=JSON.parse(ce.readFileSync(this.indexPath,"utf8"));if(!t||typeof t!="object"||!Array.isArray(t.stickers))return this._libCache.valid?this._libCache:null;let r=t.stickers.map(l=>({id:l.id,name:l.name,category:l.category||"\u65E5\u5E38\u53CD\u5E94",keywords:l.keywords||"",lore:l.lore||"",ext:l.ext,hash:l.hash,animated:!!l.animated,annotated:!!l.annotated,pendingTag:!!l.pendingTag,pinned:!!l.pinned,useCount:Number(l.useCount||0)})),s=t&&typeof t.prefs=="object"&&t.prefs?t.prefs:{},o={...s,customAliases:s.customAliases&&typeof s.customAliases=="object"&&!Array.isArray(s.customAliases)?s.customAliases:{}},i=typeof t.updatedAt=="string"?t.updatedAt:"";return this._libCache={mtimeMs:e.mtimeMs,size:e.size,ino:e.ino,ctimeMs:e.ctimeMs,list:r,prefs:o,sig:`${e.mtimeMs}:${e.size}:${e.ino}:${i}`,valid:!0},this._libCache}catch(e){return e?.code==="ENOENT"?(this._libCache={mtimeMs:-1,size:-1,ino:-1,ctimeMs:-1,list:[],prefs:{},sig:"0:0:0",valid:!0},this._libCache):this._libCache.valid?this._libCache:null}}_readMediaUrl(e,t){if(!/^[a-f0-9]{64}$/.test(e)||!Object.hasOwn(Jt,t))return null;let r=`${e}.${t}`,s=this._mediaLru.get(r);if(s)return this._mediaLru.delete(r),this._mediaLru.set(r,s),s;let o=Qe.join(this.mediaDir,r);if(!ce.existsSync(o))return null;let i=`data:${Jt[t]};base64,${ce.readFileSync(o).toString("base64")}`;if(i.length<4*1024*1024){for(;(this._mediaLruBytes+i.length>Wn||this._mediaLru.size>=Kn)&&this._mediaLru.size>0;){let l=this._mediaLru.keys().next().value,d=this._mediaLru.get(l);this._mediaLru.delete(l),this._mediaLruBytes-=d?d.length:0}this._mediaLru.set(r,i),this._mediaLruBytes+=i.length}return i}async _handleRequest(e,t){let r=String(e.headers.origin||""),s="";if(r){let d=et(r);if(!d||!this.allowedOrigins.has(d))return me(t,403,{error:"Forbidden origin"});s=d}if(e.method==="OPTIONS")return me(t,204,{},s);let o=e.headers["x-agy-stickers-token"];if(!Jn(o,this.token))return me(t,401,{error:"Unauthorized"},s);let i;try{i=new URL(e.url||"/",`http://127.0.0.1:${this.port||1}`)}catch{return me(t,400,{error:"Bad request URL"},s)}let l=i.pathname;if(e.method==="GET"&&l==="/api/health")return me(t,200,{ok:!0,mode:"sidecar",version:xt,instanceId:this.instanceId},s);if(e.method==="GET"&&l==="/api/version"){let d=this._ensureLibraryCache();return d?me(t,200,{sig:d.sig},s):me(t,503,{error:"Library temporarily unavailable"},s)}if(e.method==="GET"&&l==="/api/list"){let d=this._ensureLibraryCache();return d?me(t,200,d.list,s):me(t,503,{error:"Library temporarily unavailable"},s)}if(e.method==="GET"&&l==="/api/prefs"){let d=this._ensureLibraryCache();return d?me(t,200,d.prefs,s):me(t,503,{error:"Library temporarily unavailable"},s)}if(e.method==="GET"&&l==="/api/media"){let d=String(i.searchParams.get("hash")||""),u=String(i.searchParams.get("ext")||""),g=this._readMediaUrl(d,u);return g?me(t,200,{url:g},s):me(t,404,{error:"Not found"},s)}if(e.method==="POST"&&l==="/api/media-batch")try{let d=await Qt(e),u={};for(let g of Array.isArray(d?.items)?d.items.slice(0,32):[]){let v=String(g?.hash||""),h=String(g?.ext||""),w=this._readMediaUrl(v,h);w&&(u[`${v}.${h}`]=w)}return me(t,200,u,s)}catch(d){return me(t,400,{error:d.message},s)}if(e.method==="POST"&&l==="/api/pin")try{let d=await Qt(e),u=new Xe(this.dataDir,{createDirs:!1}),g=d?.id||d?.name;if(!g)return me(t,400,{error:"Missing id or name"},s);let v=u.togglePin(String(g));return this._libCache.mtimeMs=-1,me(t,200,{pinned:!!v?.pinned},s)}catch(d){return me(t,400,{error:d.message},s)}return me(t,404,{error:"Not found"},s)}start(){return this.server?Promise.resolve({port:this.port,baseUrl:this.baseUrl}):new Promise((e,t)=>{let r=Hn.createServer((s,o)=>{this._handleRequest(s,o).catch(()=>{o.headersSent||me(o,500,{error:"Internal server error"})})});r.once("error",t),r.listen(0,"127.0.0.1",()=>{let s=r.address();this.server=r,this.port=typeof s=="object"&&s?s.port:0,this.baseUrl=`http://127.0.0.1:${this.port}`,e({port:this.port,baseUrl:this.baseUrl})})})}_readLeaseStrict(){let e="";try{e=ce.readFileSync(this.leasePath,"utf8")}catch(t){return t?.code==="ENOENT"?{status:"missing"}:{status:"io_error",code:t?.code||"EIO"}}try{let t=JSON.parse(e);return!t||typeof t!="object"||Array.isArray(t)?{status:"corrupt"}:{status:"ok",lease:t}}catch{return{status:"corrupt"}}}_withLeaseGcLock(e,{maxRetries:t=3,retryMs:r=25}={}){let s=`${this.leasePath}.gc`;for(let o=0;o<=t;o++){let i=`${process.pid}-${Date.now()}-${tt.randomBytes(3).toString("hex")}`,l=null;try{l=ce.openSync(s,"wx");try{Yn(l,`${process.pid}
${Date.now()}
${i}
`)}catch{try{ce.closeSync(l)}catch{}l=null;try{ce.unlinkSync(s)}catch{}return{acquired:!1,value:void 0}}try{return{acquired:!0,value:e()}}finally{if(l!==null){try{ce.closeSync(l)}catch{}l=null;try{ce.readFileSync(s,"utf8").includes(i)&&ce.unlinkSync(s)}catch{}}}}catch(d){if(d?.code==="EEXIST"){try{let u=ce.statSync(s),g=Date.now()-u.mtimeMs,v="",h=!1;try{v=ce.readFileSync(s,"utf8"),h=!0}catch{}if(h){let w=v.indexOf(`
`),N=(w>=0?v.slice(0,w):v).replace(/\r$/,""),A=/^\d+$/.test(N)?Number.parseInt(N,10):0;if(!Zt(A)&&g>5e3||g>3e4||g<-5e3){let K=ce.statSync(s),X=ce.readFileSync(s,"utf8");K.ino===u.ino&&X===v&&ce.unlinkSync(s)}}else(g>3e4||g<-5e3)&&ce.unlinkSync(s)}catch{}if(o<t){Vn(r);continue}return{acquired:!1,value:void 0}}return{acquired:!1,value:void 0}}}return{acquired:!1,value:void 0}}_holdsLease(){let e=this._readLeaseStrict();return e.status!=="ok"?!1:e.lease.instanceId===this.instanceId&&Date.now()-Number(e.lease.ts||0)<Xt}_claimOrRenewLease(){try{ce.mkdirSync(this.dataDir,{recursive:!0})}catch{return!1}let e=this._withLeaseGcLock(()=>{let t=Date.now(),r=JSON.stringify({instanceId:this.instanceId,pid:process.pid,ts:t}),s=this._readLeaseStrict();if(s.status==="io_error")return!1;if(s.status==="corrupt"){try{let o=t-ce.statSync(this.leasePath).mtimeMs;if(!(o>3e3||o<-3e3))return!1}catch{return!1}try{return xe(this.leasePath,r),!0}catch{return!1}}if(s.status==="ok"){if(s.lease.instanceId===this.instanceId)try{return xe(this.leasePath,r),!0}catch{return!1}if(s.lease.instanceId&&t-Number(s.lease.ts||0)<Xt&&Zt(Number(s.lease.pid)))return!1}try{return xe(this.leasePath,r),!0}catch{return!1}});return!!(e.acquired&&e.value)}_releaseLease(){this._withLeaseGcLock(()=>{try{let e=ce.statSync(this.leasePath),t=ce.readFileSync(this.leasePath,"utf8"),r=JSON.parse(t);if(r&&typeof r=="object"&&r.instanceId===this.instanceId){let s=ce.statSync(this.leasePath),o=ce.readFileSync(this.leasePath,"utf8");s.ino===e.ino&&o===t&&ce.unlinkSync(this.leasePath)}}catch{}},{maxRetries:3,retryMs:20})}async syncOnce(){if(this.server||await this.start(),!this._claimOrRenewLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let{port:e,source:t}=Kt({portFile:this.portFile,env:this.env});if(!e)return{connected:!1,port:null,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let r;try{r=await this.listTargets(e)}catch{return{connected:!1,port:e,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0}}if(!this._holdsLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let s=Vt(r),o=0,i=0,l=0,d=`(() => ({
      domTag: document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '',
      domReady: document.readyState !== 'loading',
      origin: location.origin,
      isAntigravity: Boolean(
        document.querySelector('.agy-composer-footer, .agy-sheet')
      )
    }))()`,u=Gt({baseUrl:this.baseUrl,token:this.token,instanceId:this.instanceId});for(let g of s){let v=et(g.url);if(!v){l++;continue}try{let h=await this.cdpSession(g.webSocketDebuggerUrl,async w=>{let A=(await w("Page.getFrameTree",{}))?.frameTree?.frame,K=A?.id,X=et(A?.url||g.url);if(!K||X!==v)return"skipped";let p=z=>!z||!z.domReady||!z.isAntigravity||z.origin!==v?"skipped":z.domTag==="ipc"||z.domTag===`sidecar:${this.instanceId}`?"already":"mount",O=await w("Runtime.evaluate",{expression:d,returnByValue:!0,awaitPromise:!1}),D=p(O?.result?.value);if(D!=="mount")return D;let T=(await w("Page.createIsolatedWorld",{frameId:K,worldName:"agy-stickers-isolated",grantUniveralAccess:!1}))?.executionContextId;if(typeof T!="number")return"skipped";let oe=await w("Runtime.evaluate",{contextId:T,expression:d,returnByValue:!0,awaitPromise:!1}),C=p(oe?.result?.value);return C!=="mount"?C:!this._holdsLease()||(this.allowedOrigins.add(v),(await w("Runtime.evaluate",{contextId:T,expression:u,returnByValue:!0,awaitPromise:!1}))?.exceptionDetails)?"skipped":"mounted"});h==="mounted"?o++:h==="already"?i++:l++}catch{l++}}return{connected:!0,port:e,source:t,totalPages:s.length,mountedNow:o,alreadyMounted:i,skipped:l}}startPolling(e=3e3){if(this.pollTimer)return;let t=!1,r=async()=>{if(!t){t=!0;try{await this.syncOnce()}catch{}finally{t=!1}}};r(),this.pollTimer=setInterval(r,Math.max(1e3,Number(e)||3e3)),typeof this.pollTimer.unref=="function"&&this.pollTimer.unref()}async stop(){if(this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this._releaseLease(),this.server){let e=this.server;this.server=null,await new Promise(t=>e.close(()=>t()))}}};if(Lt(import.meta.url)){let n=process.argv.includes("--once"),e=new bt;e.start().then(async()=>{if(n){let r=await e.syncOnce();console.log(JSON.stringify(r,null,2)),await e.stop();return}e.startPolling(3e3);let t=async()=>{await e.stop(),process.exit(0)};process.on("SIGINT",t),process.on("SIGTERM",t)}).catch(t=>{console.error(`[AGY Stickers Sidecar Error] ${t.message}`),process.exit(1)})}export{bt as SidecarController};
