import { createRequire as __createRequire } from 'node:module';
const require = __createRequire(import.meta.url);
import Xe from"node:crypto";import ie from"node:fs";import jn from"node:http";import Ye from"node:path";var gt="1.4.0";import mt from"node:crypto";import te from"node:fs";import yt from"node:path";function bt(r){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,r)}function St(r){if(!Number.isInteger(r)||r<=0)return!1;try{return process.kill(r,0),!0}catch(e){return e?.code==="EPERM"}}function Se(r,e,{maxRetries:t=10,retryBaseMs:s=35}={}){te.mkdirSync(yt.dirname(r),{recursive:!0});let n=`${r}.${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2,8)}.tmp`;te.writeFileSync(n,e);let o=Math.max(1,Number(t)||1),i=Math.max(5,Number(s)||35),d=null;for(let c=0;c<o;c++)try{te.renameSync(n,r),d=null;break}catch(h){if(d=h,h&&(h.code==="EPERM"||h.code==="EBUSY"||h.code==="EACCES")){bt(i*(c+1));continue}break}if(d){try{te.unlinkSync(n)}catch{}throw d}}function xt(r){let e=String(r||""),t=e.indexOf(`
`);if(t<0)return{complete:!1,ownerPid:0};let s=e.slice(0,t).replace(/\r$/,""),n=Number.parseInt(s,10),o=/^\d+$/.test(s)&&Number.isInteger(n)&&n>0;return{complete:o&&e.split(`
`).length>=3,ownerPid:o?n:0}}function wt(r,e){let t=Buffer.from(e,"utf8"),s=te.writeSync(r,t,0,t.length);if(s!==t.length){let n=new Error(`Short lock write (${s}/${t.length} bytes)`);throw n.code="ESHORTWRITE",n}}function kt(r){let e;try{e=te.statSync(r)}catch{return{stale:!1}}let t=Date.now()-e.mtimeMs,s;try{s=te.readFileSync(r,"utf8")}catch{return{stale:!1}}let n=xt(s),o=n.ownerPid>0,i=o&&St(n.ownerPid),d=t>250||n.complete&&t<-1e3,c=o&&!i&&d,h=!o&&(t>15e3||t<-15e3);return{stale:c||h||!i&&t>12e4,ino:e.ino,mtimeMs:e.mtimeMs,raw:s}}function Yt(r){try{let e=te.statSync(r),t=Date.now()-e.mtimeMs,s="",n=!1;try{s=te.readFileSync(r,"utf8"),n=!0}catch{}if(n){let i=xt(s).ownerPid;if(!St(i)&&t>5e3||t>3e4||t<-5e3){let d=te.statSync(r),c=te.readFileSync(r,"utf8");d.ino===e.ino&&c===s&&te.unlinkSync(r)}}else(t>3e4||t<-5e3)&&te.unlinkSync(r)}catch{}}function Jt(r,e=null){let t=`${r}.gc`,s=null,n=`${process.pid}-${Date.now()}-${mt.randomBytes(3).toString("hex")}`;try{s=te.openSync(t,"wx");try{wt(s,`${process.pid}
${Date.now()}
${n}
`)}catch{try{te.closeSync(s)}catch{}s=null;try{te.unlinkSync(t)}catch{}return!1}try{let o=kt(r);if(o.stale&&(!e||o.ino===e.ino&&o.raw===e.raw)){let i=te.statSync(r),d=te.readFileSync(r,"utf8");if(i.ino===o.ino&&d===o.raw)return te.unlinkSync(r),!0}}catch{}return!1}catch(o){return o?.code==="EEXIST"&&Yt(t),!1}finally{if(s!==null){try{te.closeSync(s)}catch{}s=null;try{te.readFileSync(t,"utf8").includes(n)&&te.unlinkSync(t)}catch{}}}}function we(r,e,{timeoutMs:t=8e3,retryMs:s=25}={}){te.mkdirSync(yt.dirname(r),{recursive:!0});let n=`${process.pid}-${Date.now()}-${mt.randomBytes(4).toString("hex")}`,o=Math.max(5,Number(s)||25),i=null,d=performance.now()+t;for(;i===null;){let c=null;try{c=te.openSync(r,"wx");try{wt(c,`${process.pid}
${Date.now()}
${n}
`)}catch(h){try{te.closeSync(c)}catch{}try{te.unlinkSync(r)}catch{}throw h}i=c}catch(h){if(h?.code!=="EEXIST")throw h;try{let m=kt(r);if(m.stale&&Jt(r,m))continue}catch{}if(performance.now()>d){let m=new Error("Library lock timed out; please retry");throw m.code="ELOCKTIMEOUT",m}bt(o)}}try{return e()}finally{try{te.closeSync(i)}catch{}try{te.readFileSync(r,"utf8").includes(n)&&te.unlinkSync(r)}catch{}}}import et from"node:fs";import Xt from"node:path";import{fileURLToPath as Zt}from"node:url";function Et(r){let e=Xt.resolve(String(r||""));try{return typeof et.realpathSync.native=="function"?et.realpathSync.native(e):et.realpathSync(e)}catch{return e}}function Qt(r,e){let t=Et(r),s=Et(e);return process.platform==="win32"?t.toLowerCase()===s.toLowerCase():t===s}function vt(r,e=process.argv[1]){return e?Qt(e,Zt(r)):!1}import Fe from"node:crypto";import v from"node:fs";import pn from"node:os";import F from"node:path";import{pathToFileURL as gn}from"node:url";var tt=[{key:"\u5F00\u5FC3\u5927\u7B11",en:"Laugh",zh:"\u5F00\u5FC3\u5927\u7B11",aliases:["laugh","haha","lol","funny","happy","joy"]},{key:"\u53EF\u7231\u5356\u840C",en:"Cute",zh:"\u53EF\u7231\u5356\u840C",aliases:["cute","adorable","wholesome","hype","sweet"]},{key:"\u7591\u60D1\u601D\u8003",en:"Confused",zh:"\u7591\u60D1\u601D\u8003",aliases:["confused","huh","question","thinking","doubt","why"]},{key:"\u65E0\u8BED\u5410\u69FD",en:"Sarcastic",zh:"\u65E0\u8BED\u5410\u69FD",aliases:["sarcastic","speechless","bruh","meh","facepalm","sigh"]},{key:"\u9707\u60CA\u79BB\u8C31",en:"Shocked",zh:"\u9707\u60CA\u79BB\u8C31",aliases:["shocked","wtf","surprised","wow","mindblown","omg"]},{key:"\u70B9\u8D5E\u6536\u5230",en:"Approved",zh:"\u70B9\u8D5E\u6536\u5230",aliases:["approved","ok","thumbsup","nice","lgtm","thanks","good"]},{key:"\u59D4\u5C48\u5D29\u6E83",en:"Panic",zh:"\u59D4\u5C48\u5D29\u6E83",aliases:["panic","sad","cry","cooked","tired","help","stressed"]},{key:"\u8C03\u4F83\u9634\u9633",en:"Teasing",zh:"\u8C03\u4F83\u9634\u9633",aliases:["teasing","smirk","troll","cheeky","roast"]},{key:"\u6577\u884D\u6478\u9C7C",en:"Slacking",zh:"\u6577\u884D\u6478\u9C7C",aliases:["slacking","lazy","sleepy","chill","bored","afk"]},{key:"\u65E5\u5E38\u53CD\u5E94",en:"Daily",zh:"\u65E5\u5E38\u53CD\u5E94",aliases:["daily","reaction","general","misc","other","hello"]}],Ge=new Map;for(let r of tt){Ge.set(r.key.toLowerCase(),r.key),Ge.set(r.en.toLowerCase(),r.key);for(let e of r.aliases)Ge.set(e.toLowerCase(),r.key)}function Ke(r){let e=String(r||"").trim().toLowerCase();return!e||e==="auto"?"auto":e.startsWith("zh")?"zh":"en"}function At(r){let e=Ke(r);if(e!=="auto")return e;let t=Ke(process.env.AGY_STICKERS_LANG);if(t!=="auto")return t;let s=process.env.LC_ALL||process.env.LC_MESSAGES||process.env.LANG||"";if(s){let n=s.toLowerCase();if(n.startsWith("zh"))return"zh";if(/^[a-z]{2}([_-]|$)/.test(n)&&!n.startsWith("c.")&&n!=="c"&&n!=="posix")return"en"}try{return String(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase().startsWith("zh")?"zh":"en"}catch{return"en"}}var Ct=new Set(["__proto__","constructor","prototype"]);function Me(r){let e=String(r||"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim();if(!e)return"\u65E5\u5E38\u53CD\u5E94";let t=e.toLowerCase();if(Ct.has(t))return"\u65E5\u5E38\u53CD\u5E94";let s=Ge.get(t)||e.slice(0,40);return Ct.has(s.toLowerCase())?"\u65E5\u5E38\u53CD\u5E94":s}var nr=[["OPENAI","openai","https://api.openai.com/v1"],["GEMINI","gemini","https://generativelanguage.googleapis.com/v1beta"],["DEEPSEEK","openai","https://api.deepseek.com/v1"],["OPENROUTER","openai","https://openrouter.ai/api/v1"],["SILICONFLOW","openai","https://api.siliconflow.cn/v1"],["DASHSCOPE","openai","https://dashscope.aliyuncs.com/compatible-mode/v1"],["MOONSHOT","openai","https://api.moonshot.cn/v1"],["ZHIPU","openai","https://open.bigmodel.cn/api/paas/v4"],["GROQ","openai","https://api.groq.com/openai/v1"],["TOGETHER","openai","https://api.together.xyz/v1"]].map(([r,e,t])=>({envName:`${r}_API_KEY`,provider:e,defaultBaseUrl:t,baseUrlEnv:`${r}_BASE_URL`,modelEnv:`${r}_MODEL`}));import en from"node:fs";import Tt from"node:path";var Lt=1,tn="usage-state.json",nn=".usage.lock";var Ot=24;var ar=7200*1e3,cr=10080*60*1e3,It=Object.freeze(["boost","normal","dampen","manual_only"]),rn=Object.freeze(["relaxed","balanced","strict"]),lr=Object.freeze(["ban_temp_7d","cooldown_now","reset"]),dr=Object.freeze({relaxed:.65,balanced:1,strict:1.45}),ur=Object.freeze({relaxed:10,balanced:8,strict:4});function Pe(r){let e=String(r||"").trim().toLowerCase();return It.includes(e)?e:"normal"}function We(r){return It.includes(String(r||"").trim().toLowerCase())}function Nt(r){let e=String(r||"").trim().toLowerCase();return rn.includes(e)?e:"balanced"}function Le(){return{schemaVersion:Lt,globalTau:0,totalExp:0,items:{},sessions:{}}}var sn=Object.freeze(["fSent","fExp","fEcho","lastTau","lastTs","lastSentTs","expTotal","userSent","aiSentTotal","muteUntilMs"]);function Ce(r,e=1/0){let t=Number(r);return!Number.isFinite(t)||t<=0?0:Math.min(e,t)}function on(r,e=0){let t=Ce(e);if(!r||typeof r!="object"||Array.isArray(r))return{fSent:0,fExp:0,fEcho:0,lastTau:t,lastTs:0,lastSentTau:-1,lastSentTs:0,expTotal:0,userSent:0,aiSentTotal:0,muteUntilMs:0};let s=Number(r.lastTau),n=Number(r.lastSentTau);return{fSent:Ce(r.fSent,4.5),fExp:Ce(r.fExp,3),fEcho:Ce(r.fEcho,2),lastTau:r.lastTau===void 0?t:Number.isFinite(s)&&s>=0?s:t,lastTs:Ce(r.lastTs),lastSentTau:Number.isFinite(n)&&n>=0?n:-1,lastSentTs:Ce(r.lastSentTs),expTotal:Ce(r.expTotal),userSent:Ce(r.userSent),aiSentTotal:Ce(r.aiSentTotal),muteUntilMs:Ce(r.muteUntilMs)}}function nt(r){return r===void 0||typeof r=="number"&&Number.isFinite(r)&&r>=0}function an(r){return r===void 0||typeof r=="number"&&Number.isFinite(r)&&r>=-1}var cn=new Set(["__proto__","constructor","prototype"]);function _t(r){return typeof r=="string"&&r.length>0&&!cn.has(r)}function ln(r){if(!r||typeof r!="object"||Array.isArray(r))return Le();let e=Ce(r.globalTau),t=Ce(r.totalExp),s={};if(r.items&&typeof r.items=="object"&&!Array.isArray(r.items))for(let[o,i]of Object.entries(r.items))_t(o)&&i&&typeof i=="object"&&!Array.isArray(i)&&(s[o]=on(i,e));let n={};if(r.sessions&&typeof r.sessions=="object"&&!Array.isArray(r.sessions))for(let[o,i]of Object.entries(r.sessions))_t(o)&&i&&typeof i=="object"&&!Array.isArray(i)&&(n[o]={...i});return{schemaVersion:Lt,globalTau:e,totalExp:t,items:s,sessions:n}}function Mt(r){return Tt.join(r,tn)}function dn(r){return Tt.join(r,nn)}function un(r){Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,r)}function fn(r){for(let e=0;e<3;e++)try{return{exists:!0,ioError:null,raw:en.readFileSync(r,"utf8")}}catch(t){if(t?.code==="ENOENT")return{exists:!1,ioError:null,raw:null};if(t&&(t.code==="EBUSY"||t.code==="EPERM"||t.code==="EACCES")&&e<2){un(20*(e+1));continue}return{exists:!0,ioError:t,raw:null}}return{exists:!0,ioError:new Error("Unable to read usage-state.json"),raw:null}}function rt(r){let e=Mt(r),t=fn(e);if(!t.exists)return{exists:!1,corrupted:!1,ioError:!1,state:Le()};if(t.ioError)return{exists:!0,corrupted:!1,ioError:!0,error:t.ioError,state:Le()};try{let s=JSON.parse(t.raw);if(!s||typeof s!="object"||Array.isArray(s))return{exists:!0,corrupted:!0,ioError:!1,state:Le()};if(s.items!==void 0&&(typeof s.items!="object"||s.items===null||Array.isArray(s.items))||s.sessions!==void 0&&(typeof s.sessions!="object"||s.sessions===null||Array.isArray(s.sessions))||!nt(s.globalTau)||!nt(s.totalExp))return{exists:!0,corrupted:!0,ioError:!1,state:Le()};if(s.items)for(let n of Object.values(s.items)){if(!n||typeof n!="object"||Array.isArray(n))return{exists:!0,corrupted:!0,ioError:!1,state:Le()};for(let o of sn)if(!nt(n[o]))return{exists:!0,corrupted:!0,ioError:!1,state:Le()};if(!an(n.lastSentTau))return{exists:!0,corrupted:!0,ioError:!1,state:Le()}}return{exists:!0,corrupted:!1,ioError:!1,state:ln(s)}}catch{return{exists:!0,corrupted:!0,ioError:!1,state:Le()}}}function hn(r,e=Ot){if(!r||typeof r!="object")return;let t=Object.keys(r);if(t.length<=e)return;t.sort((n,o)=>(Number(r[n]?.ts)||0)-(Number(r[o]?.ts)||0));let s=t.length-e;for(let n=0;n<s;n++)delete r[t[n]]}function Be(r,e,{timeoutMs:t=400,resetOnCorrupt:s=!1}={}){let n=Mt(r),o=e===null,i=o?null:e instanceof Set?e:new Set(e||[]),d=dn(r);try{return we(d,()=>{let c=rt(r);if(!c.exists)return{pruned:0,sessionPruned:0,resetCorrupted:!1};if(c.ioError)return{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedIoError:!0};if(c.corrupted)return s?(Se(n,JSON.stringify(Le())),{pruned:0,sessionPruned:0,resetCorrupted:!0}):{pruned:0,sessionPruned:0,resetCorrupted:!1,skippedCorrupted:!0};if(o)return{pruned:0,sessionPruned:0,resetCorrupted:!1};let h=c.state,m=0;for(let g of Object.keys(h.items||{}))i.has(g)||(delete h.items[g],m++);let w=!1,f=0;for(let g of Object.values(h.sessions||{}))if(!(!g||typeof g!="object")){for(let _ of["activePalette","aiSentInConv","pendingRevoke"])if(Array.isArray(g[_])){let W=g[_].filter(B=>i.has(B));W.length!==g[_].length&&(f+=g[_].length-W.length,g[_]=W,w=!0)}}return(m>0||w)&&(hn(h.sessions,Ot),Se(n,JSON.stringify(h))),{pruned:m,sessionPruned:f,resetCorrupted:!1}},{timeoutMs:t,retryMs:15})}catch{return{pruned:0,sessionPruned:0,resetCorrupted:!1}}}var Pt=1,st=8*1024*1024,wr=64*1024*1024;var mn=80;var yn=new Set(["newest","popular","pending","oldest","name"]),bn=new Set(["small","medium","large"]);function ot(r){let e=String(r||"").trim().toLowerCase();return yn.has(e)?e:"newest"}function Bt(r){let e=String(r||"").trim().toLowerCase();return bn.has(e)?e:"medium"}var it=Object.freeze({surface:"auto",density:"cozy",bubbleSize:"medium",clickMode:"attach",lang:"auto",sortBy:"newest",autoTagGuided:!1,aiCooldownLevel:"balanced",customAliases:Object.freeze({})});function je(r,e){let t=String(r??"");return t.length<=e?t:Array.from(t).slice(0,e).join("")}function at(r){if(!r||typeof r!="object"||Array.isArray(r))return{};let e={},t=n=>je(String(n??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),32),s=0;for(let[n,o]of Object.entries(r)){if(s>=64)break;let i=je(String(n??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),48);if(!(!i||i==="__proto__"||i==="constructor"||i==="prototype")){if(Array.isArray(o))if(o.some(d=>Array.isArray(d))){let d=[];for(let c of o){if(d.length>=8)break;if(!Array.isArray(c))continue;let h=[];for(let m of c){if(h.length>=12)break;let w=t(m);w&&!h.includes(w)&&h.push(w)}h.length>0&&d.push(h)}d.length>0&&(e[i]=d,s++)}else{let d=[];for(let c of o){if(d.length>=24)break;let h=t(c);h&&!d.includes(h)&&d.push(h)}d.length>0&&(e[i]=d,s++)}else if(typeof o=="string"){let d=o.split(/[,，、\s]+/).map(t).filter(Boolean).slice(0,24);d.length>0&&(e[i]=Array.from(new Set(d)),s++)}}}return e}var Sn={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},xn=Buffer.from([137,80,78,71,13,10,26,10]);function Oe(r){return String(r??"").trim().replace(/^:+|:+$/g,"")}function Dt(r){return r.endsWith(".tmp")||r.startsWith(".")||/^(?:thumbs\.db|ehthumbs\.db|desktop\.ini)$/i.test(r)}function ct(r){let e=r||process.env.AGY_STICKERS_DATA||process.env.PLUGIN_DATA||F.join(pn.homedir(),".gemini","antigravity","plugin_data","agy-stickers");return F.resolve(e)}function Ue(r){return!Buffer.isBuffer(r)||r.length<12?null:r.subarray(0,8).equals(xn)?"png":r[0]===255&&r[1]===216&&r[2]===255?"jpg":r[0]===71&&r[1]===73&&r[2]===70&&r[3]===56&&(r[4]===55||r[4]===57)&&r[5]===97?"gif":r.toString("ascii",0,4)==="RIFF"&&r.toString("ascii",8,12)==="WEBP"?"webp":null}function wn(r){return Sn[r]||"application/octet-stream"}function De(r){let e=Oe(r).replace(/[\x00-\x1f\x7f<>:"/\\|?*]+/g," ").replace(/\s+/g," ").trim();if(!e)throw new Error("Sticker name cannot be empty");return e.length>32?je(e,32).trim():e}var kn=/^(?:动图|动态图|静态图|静图|gif|gif图|animated|animation)$/i;function Re(r,{stripFormatNoise:e=!1}={}){let t=je(String(r??"").replace(/[\x00-\x1f\x7f]+/g," ").replace(/\s+/g," ").trim(),500);if(!e||!t)return t;let s=t.split(/[\s,，、/+|]+/).filter(n=>n&&!kn.test(n));return s.length>0?s.join(" "):t}function En(r,e){let t=new Set,s=[];for(let n of[r,e]){let o=Re(n||"",{stripFormatNoise:!0});if(o)for(let i of o.split(/[\s,，、/+|]+/)){if(!i)continue;let d=i.toLowerCase();t.has(d)||(t.add(d),s.push(i))}}return Re(s.join(" "),{stripFormatNoise:!0})}function vn(r,e){return Buffer.isBuffer(r)?e==="gif"&&r.length>=10?{width:r.readUInt16LE(6),height:r.readUInt16LE(8)}:e==="png"&&r.length>=24&&r.toString("ascii",12,16)==="IHDR"?{width:r.readUInt32BE(16),height:r.readUInt32BE(20)}:{width:0,height:0}:{width:0,height:0}}function Cn(r){let e=new Set;if(!r)return e;let t=F.join(r,"assets","demo-pack"),s=F.join(t,"manifest.json");if(v.existsSync(s))try{let n=JSON.parse(v.readFileSync(s,"utf8"));for(let o of Array.isArray(n?.stickers)?n.stickers:[]){let i=String(o?.file||"").trim();if(!i)continue;let d=F.resolve(t,i),c=F.relative(t,d);!c||c.startsWith("..")||F.isAbsolute(c)||v.existsSync(d)&&e.add(Ie(v.readFileSync(d)).toLowerCase())}}catch{}for(let n of["welcome_sticker.png","welcome_sticker_en.png"]){let o=F.join(r,"assets","starter",n);if(v.existsSync(o))try{e.add(Ie(v.readFileSync(o)).toLowerCase())}catch{}}return e}var An=/^(?:\(?选填\)?|\(?optional\)?|无|暂无|没有|普通图|none|null|n\/a|-)$/i;function qe(r,{stripPlaceholders:e=!1}={}){let t=je(String(r??"").replace(/[\x00-\x1f\x7f\r\n]+/g," ").replace(/\s+/g," ").trim(),mn);return e&&An.test(t)?"":t}function _n(r){let e=String(r||"").trim().toLowerCase();return e==="high"||e==="edgy"||e==="safe"?e:"safe"}function Tn(r){let e=_n(r);return e==="high"?"manual_only":e==="edgy"?"dampen":"normal"}function Ie(r){return Fe.createHash("sha256").update(r).digest("hex")}function ze(r,e=Date.now()){let t=r?Date.parse(r):0,s=Number.isFinite(t)&&t>0?Math.max(e,t+1):e;return new Date(s).toISOString()}function He(r,e){let t=De(e);if(!r(t.toLowerCase()))return t;for(let s=2;s<1e4;s++){let n=`_${s}`,o=je(t,Math.max(1,32-n.length)).trim()+n;if(!r(o.toLowerCase()))return o}return`stk_${Fe.randomBytes(4).toString("hex")}`}var Ve=class{constructor(e,{createDirs:t=!0}={}){this.dataDir=ct(e),this.indexPath=F.join(this.dataDir,"library.json"),this.fingerprintsPath=F.join(this.dataDir,"fingerprints.json"),this.mediaDir=F.join(this.dataDir,"media"),this.batchesDir=F.join(this.dataDir,"batches"),this.exportsDir=F.join(this.dataDir,"exports"),this.lockPath=F.join(this.dataDir,".library.lock"),this._cache=null,this._mediaLru=new Map,this._mediaLruBytes=0,this._pendingUsage=new Map,this._usageTimer=null,t&&this._ensureDirs()}_ensureDirs(){v.mkdirSync(this.mediaDir,{recursive:!0}),v.mkdirSync(this.batchesDir,{recursive:!0}),v.mkdirSync(this.exportsDir,{recursive:!0})}_emptyIndex(){return{schemaVersion:Pt,updatedAt:new Date().toISOString(),prefs:{...it,customAliases:{}},stickers:[]}}getPrefs({fresh:e=!1}={}){let t=this.readIndex({fresh:e}).prefs||{};return{...it,...t,bubbleSize:Bt(t.bubbleSize),sortBy:ot(t.sortBy),customAliases:at(t.customAliases)}}savePrefs(e={}){return we(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=at(t.prefs?.customAliases),n={...it,...t.prefs||{},...e};return e.lang!==void 0&&(n.lang=Ke(e.lang)),n.bubbleSize=Bt(e.bubbleSize!==void 0?e.bubbleSize:n.bubbleSize),e.sortBy!==void 0?n.sortBy=ot(e.sortBy):n.sortBy=ot(n.sortBy),e.autoTagGuided!==void 0&&(n.autoTagGuided=!!e.autoTagGuided),e.aiCooldownLevel!==void 0&&(n.aiCooldownLevel=Nt(e.aiCooldownLevel)),n.customAliases=e.customAliases!==void 0?at(e.customAliases):s,t.prefs=n,this._writeIndex(t),t.prefs})}_rebuildCache(e,t=-1,s=-1){let n=new Map,o=new Map,i=new Map,d=Object.create(null),c=0,h=0,m=0,w=0,f=0;for(let g of e.stickers){n.set(g.id,g),o.set(g.name,g),g.hash&&!i.has(g.hash)&&i.set(g.hash,g);let _=!g.category||g.category==="__proto__"||g.category==="constructor"||g.category==="prototype"?"\u65E5\u5E38\u53CD\u5E94":g.category;d[_]=(d[_]||0)+1,g.animated&&c++,g.annotated&&h++,g.pendingTag&&!g.annotated&&m++,g.pinned&&w++,g.isStarter&&f++}return this._cache={checkedAt:Date.now(),mtimeMs:t,size:s,doc:e,byId:n,byName:o,byHash:i,stats:{total:e.stickers.length,animated:c,annotated:h,pendingTag:m,pinned:w,starterCount:f,categories:d}},this._cache}_loadCache(e=!1){let t=Date.now();if(!e&&this._cache&&t-this._cache.checkedAt<100)return this._cache;let s;try{s=v.statSync(this.indexPath)}catch(o){if(o&&o.code==="ENOENT")return this._rebuildCache(this._emptyIndex(),-1,-1);throw new Error(`Unable to stat library.json (${o?.code||o?.message}); refusing to overwrite existing data`)}if(!e&&this._cache&&this._cache.mtimeMs===s.mtimeMs&&this._cache.size===s.size)return this._cache.checkedAt=t,this._cache;let n;try{n=JSON.parse(v.readFileSync(this.indexPath,"utf8"))}catch(o){throw new Error(`Corrupted or unreadable library.json (${o?.message||o}); refusing to overwrite existing data`)}if(!n||!Array.isArray(n.stickers))throw new Error("Malformed library.json (missing stickers array); refusing to overwrite existing data");return this._rebuildCache(n,s.mtimeMs,s.size)}readIndex({fresh:e=!1}={}){return this._loadCache(e).doc}_writeIndex(e){e.schemaVersion=Pt,e.updatedAt=ze(e.updatedAt);let t=JSON.stringify(e,null,2);try{Se(this.indexPath,t)}catch(o){throw this._cache=null,o}let s=Date.now(),n=Buffer.byteLength(t,"utf8");try{let o=v.statSync(this.indexPath);s=o.mtimeMs,n=o.size}catch{}this._rebuildCache(e,s,n)}readFingerprints(){if(!v.existsSync(this.fingerprintsPath))return{};try{let e=JSON.parse(v.readFileSync(this.fingerprintsPath,"utf8"));return e&&typeof e=="object"?e:{}}catch{return{}}}writeFingerprints(e){let t={};for(let[s,n]of Object.entries(e||{})){if(!n||typeof n!="object")continue;let o={};for(let[i,d]of Object.entries(n))i.startsWith("_")||(o[i]=d);t[s]=o}Se(this.fingerprintsPath,JSON.stringify(t))}_safeMediaFilename(e){let t=String(e?.hash||""),s=String(e?.ext||"").toLowerCase();if(!/^[a-f0-9]{64}$/i.test(t)||!["png","jpg","gif","webp"].includes(s))throw new Error(`Invalid sticker media reference: "${e?.id||e?.name||"unknown"}"`);return`${t}.${s}`}mediaPathFor(e){let t=F.resolve(this.mediaDir,this._safeMediaFilename(e)),s=F.relative(this.mediaDir,t);if(!s||s.startsWith("..")||F.isAbsolute(s))throw new Error("Sticker media path escapes media directory");return t}mediaUriFor(e){return gn(this.mediaPathFor(e)).href.replace(/\(/g,"%28").replace(/\)/g,"%29")}formatReply(e){return`![](${this.mediaUriFor(e)})`}listAll({fresh:e=!1}={}){return this._loadCache(e).doc.stickers}getById(e,{fresh:t=!1}={}){let s=this._loadCache(t).byId.get(e)||null;return s||t?s:this._loadCache(!0).byId.get(e)||null}getByName(e,{fresh:t=!1}={}){let s=Oe(e),n=this._loadCache(t).byName.get(s)||null;return n||t?n:this._loadCache(!0).byName.get(s)||null}getByHash(e){return this._loadCache().byHash.get(e)||null}hasLiveMedia(e){try{let t=this.mediaPathFor(e),s=v.statSync(t);return s.isFile()&&s.size>0}catch{return!1}}readMediaBytes(e){let t=this.mediaPathFor(e);if(!v.existsSync(t))throw new Error(`Local media file not found: ${e.name}`);return v.readFileSync(t)}_evictMediaLru(e){let t=this._mediaLru.get(e);t!==void 0&&(this._mediaLru.delete(e),this._mediaLruBytes=Math.max(0,this._mediaLruBytes-t.length))}_cleanupOrphanMedia(e,t,s=null){if(t.length===0)return!1;let n=new Set(e.map(c=>`${c.hash}.${c.ext}`)),o=new Set(e.map(c=>c.hash)),i=s||this.readFingerprints(),d=!1;for(let c of t){let h="";try{h=this._safeMediaFilename(c)}catch{continue}if(!n.has(h)){this._evictMediaLru(h);try{v.unlinkSync(this.mediaPathFor(c))}catch{}}c.hash&&!o.has(c.hash)&&i[c.hash]&&(delete i[c.hash],d=!0)}if(!s&&d)try{this.writeFingerprints(i)}catch{}return d}readMediaDataUrl(e){let t=`${e.hash}.${e.ext}`,s=this._mediaLru.get(t);if(s)return this._mediaLru.delete(t),this._mediaLru.set(t,s),s;let n=this.readMediaBytes(e),o=`data:${wn(e.ext)};base64,${n.toString("base64")}`,i=o.length,d=32*1024*1024;if(i<4*1024*1024){for(;(this._mediaLruBytes+i>d||this._mediaLru.size>=256)&&this._mediaLru.size>0;)this._evictMediaLru(this._mediaLru.keys().next().value);this._mediaLru.set(t,o),this._mediaLruBytes+=i}return o}toPublicDetail(e){let t=this.mediaUriFor(e);return{id:e.id,name:e.name,category:e.category,keywords:e.keywords,lore:e.lore||"",ext:e.ext,animated:!!e.animated,width:e.width||0,height:e.height||0,annotated:!!e.annotated,pendingTag:!!e.pendingTag,pinned:!!e.pinned,isStarter:!!e.isStarter,aiPolicy:Pe(e.aiPolicy),useCount:Number(e.useCount||0),createdAt:e.createdAt||"",updatedAt:e.updatedAt||"",token:`:${e.name}:`,original:t,reply:`![](${t})`}}_allocateUniqueName(e,t,s=null){let n=new Set(e.filter(o=>o.id!==s).map(o=>o.name.toLowerCase()));return He(o=>n.has(o),t)}addSticker(e){let t=this.addStickersBatch([{autoRename:!1,dedupeByHash:!0,...e}]);if(t.errors.length>0)throw new Error(t.errors[0]);return t.added.length>0?{added:!0,duplicate:!1,repaired:!1,sticker:t.added[0]}:{added:!1,duplicate:!0,repaired:t.repaired>0,sticker:t.duplicates[0]}}addStickersBatch(e){return!Array.isArray(e)||e.length===0?{added:[],duplicates:[],repaired:0,errors:[]}:we(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=new Map,n=new Set,o=new Map;for(let p of t.stickers)s.set(p.name.toLowerCase(),p),n.add(p.id),p.hash&&(!o.has(p.hash)||!this.hasLiveMedia(o.get(p.hash))&&this.hasLiveMedia(p))&&o.set(p.hash,p);let i=this.readFingerprints(),d=!1,c=!1,h=0,m=[],w=[],f=[],g=Date.now(),_=0,W=(p,{buffer:T,ext:U,hash:ee,meta:C})=>{if(this.hasLiveMedia(p)){w.push(p);return}let oe=p.ext,k=`${p.hash}.${oe}`,y=`${ee}.${U}`,j=F.join(this.mediaDir,y);if(Se(j,T),this._evictMediaLru(k),y!==k&&(this._evictMediaLru(y),oe&&oe!==U)){let L=F.join(this.mediaDir,k);try{let X=v.statSync(L);X.isFile()&&X.size===0&&!t.stickers.some(re=>re!==p&&re.hash===p.hash&&re.ext===oe)&&v.unlinkSync(L)}catch{}}p.hash=ee,p.ext!==U&&(p.ext=U),p.bytes=T.length,p.width=C.width?Number(C.width):Number(p.width||0),p.height=C.height?Number(C.height):Number(p.height||0),p.animated=!!(C.animated??U==="gif"),C.dhash?p.dhash=C.dhash:p.dhash===void 0&&(p.dhash=null),p.updatedAt=ze(p.updatedAt,g+_),_++;for(let L of t.stickers)L!==p&&L.hash===ee&&!this.hasLiveMedia(L)&&(L.ext=U,L.bytes=T.length,C.width&&(L.width=Number(C.width)),C.height&&(L.height=Number(C.height)),L.animated=p.animated,C.dhash&&(L.dhash=C.dhash),L.updatedAt=p.updatedAt);C.fingerprint&&(i[ee]=C.fingerprint,c=!0),d=!0,h++,w.push(p)};for(let p of e)try{let{name:T,category:U="\u65E5\u5E38\u53CD\u5E94",keywords:ee="",lore:C="",aiPolicy:oe,buffer:k,meta:y={},annotated:j=!1,pendingTag:L=!1,isStarter:X=!1,dedupeByHash:re=!0,autoRename:I=!0}=p;if(!Buffer.isBuffer(k)||k.length===0)throw new Error("Image buffer is empty");if(k.length>st)throw new Error(`Sticker exceeds maximum size of ${Math.round(st/1024/1024)} MiB`);let M=y.ext||Ue(k);if(!M)throw new Error("Only PNG, JPEG, GIF, and WebP images are supported");let Q=p.hash||Ie(k);if(re&&o.has(Q)){W(o.get(Q),{buffer:k,ext:M,hash:Q,meta:y});continue}let P=De(T||(I?`sticker_${Q.slice(0,6)}`:"")),pe=s.get(P.toLowerCase());if(pe){if(!I){if(pe.hash===Q){W(pe,{buffer:k,ext:M,hash:Q,meta:y});continue}throw new Error(`Sticker name "${P}" already exists`)}P=He(R=>s.has(R),P)}let $=F.join(this.mediaDir,`${Q}.${M}`),q=!1;try{let R=v.statSync($);q=R.isFile()&&R.size>0}catch{}q||(Se($,k),this._evictMediaLru(`${Q}.${M}`));let D=`stk_${Q.slice(0,12)}`;n.has(D)&&(D=`stk_${Q.slice(0,8)}_${Fe.randomBytes(2).toString("hex")}`);let ne=qe(C),ge=oe!==void 0&&We(oe)?Pe(oe):"normal",Y={id:D,name:P,category:Me(U||"\u65E5\u5E38\u53CD\u5E94"),keywords:Re(ee),...ne?{lore:ne}:{},...ge!=="normal"?{aiPolicy:ge}:{},hash:Q,dhash:y.dhash||null,ext:M,animated:!!(y.animated??M==="gif"),width:Number(y.width||0),height:Number(y.height||0),bytes:k.length,annotated:!!j,pendingTag:!!L,pinned:!1,...X?{isStarter:!0}:{},useCount:0,createdAt:new Date(g+_).toISOString(),updatedAt:new Date(g+_).toISOString()};_++,t.stickers.push(Y),s.set(P.toLowerCase(),Y),n.add(D),o.set(Q,Y),m.push(Y),d=!0,y.fingerprint&&(i[Q]=y.fingerprint,c=!0)}catch(T){f.push(T.message)}let B=[],V=[];if(m.length>0){let p=new Set(m.map(U=>U.id)),T=[];for(let U of t.stickers)U.isStarter&&!U.animated&&!U.pinned&&!U.annotated&&!p.has(U.id)?B.push(U):T.push(U);B.length>0&&(t.stickers=T)}if(d&&this._writeIndex(t),B.length>0&&(this._cleanupOrphanMedia(t.stickers,B,i)&&(c=!0),Be(this.dataDir,new Set(t.stickers.map(p=>p.id)))),c)try{this.writeFingerprints(i)}catch(p){V.push(`Failed to persist fingerprints cache: ${p?.message||p}`)}return{added:m,duplicates:w,repaired:h,errors:f,...V.length>0?{warnings:V}:{},removedStarter:B.length}})}_findByKey(e,t){return e.find(s=>s.id===t)||e.find(s=>s.name===t)||null}updateSticker(e,{newName:t,category:s,keywords:n,lore:o,annotated:i,pendingTag:d,aiPolicy:c,promoteAnnotatedOnMetaDiff:h=!1}={}){return we(this.lockPath,()=>{let m=this.readIndex({fresh:!0}),w=Oe(e),f=this._findByKey(m.stickers,w);if(!f)throw new Error(`Sticker not found: "${w}"`);let g=f.name;if(c!==void 0&&!We(c))throw new Error(`Invalid aiPolicy: "${c}"`);let _=f.name;if(t!==void 0&&String(t).trim()&&(_=De(t),_.toLowerCase()!==f.name.toLowerCase()&&m.stickers.some(L=>L.id!==f.id&&L.name.toLowerCase()===_.toLowerCase())))throw new Error(`Sticker name "${_}" already exists`);let W=_!==f.name,B=s!==void 0?Me(s):f.category,V=s!==void 0&&B!==Me(f.category||"\u65E5\u5E38\u53CD\u5E94"),p=n!==void 0?Re(n):f.keywords,T=n!==void 0&&p!==Re(f.keywords||""),U=o!==void 0?qe(o):void 0,ee=o!==void 0&&U!==qe(f.lore||""),k=h?W||V||T||ee:t!==void 0||s!==void 0||n!==void 0||o!==void 0,y=!!f.pendingTag&&!f.annotated&&i===void 0&&d===void 0&&!p&&!V&&!T;if(f.name=_,f.category=B,f.keywords=p,o!==void 0&&(U?f.lore=U:delete f.lore),c!==void 0){let L=Pe(c);L==="normal"?delete f.aiPolicy:f.aiPolicy=L}let j=i!==void 0?!!i:k&&!y?!0:void 0;return j!==void 0&&(f.annotated=j),d!==void 0?f.pendingTag=!!d:!y&&k&&(p.length>0||j===!0)&&(f.pendingTag=!1),f.updatedAt=ze(f.updatedAt),this._writeIndex(m),{oldName:g,sticker:f}})}applyBatchTags(e,{markAnnotated:t=!1,onlyPending:s=!1,expectedUpdatedAt:n=null,updatedIds:o=null}={}){return!Array.isArray(e)||e.length===0?{updated:0,errors:[],safetyProtected:{manual_only:[],dampen:[]}}:we(this.lockPath,()=>{let i=this.readIndex({fresh:!0}),d=0,c=[],h={manual_only:[],dampen:[]};for(let m of e){let w=Oe(m?.id||m?.name),f=this._findByKey(i.stickers,w);if(!f){c.push(`Sticker not found: ${w}`);continue}if(!(s&&(!f.pendingTag||f.annotated||n&&Object.prototype.hasOwnProperty.call(n,f.id)&&(f.updatedAt||"")!==n[f.id])))try{let g=m.name&&String(m.name).trim()?De(m.name):"",_=m.keywords!==void 0?Re(m.keywords,{stripFormatNoise:!t}):void 0;if(s&&(!g||!_)){c.push(`${w}: missing required name or keywords`);continue}if(g&&(f.name=this._allocateUniqueName(i.stickers,g,f.id)),m.category&&String(m.category).trim()&&(f.category=Me(m.category)),_!==void 0&&(f.keywords=_),m.lore!==void 0){let W=qe(m.lore,{stripPlaceholders:!t});W?f.lore=W:t&&delete f.lore}if(!f.annotated||t){let W=m.aiPolicy??m.ai_policy,B=ee=>ee==="manual_only"?3:ee==="dampen"?2:ee==="boost"?0:1,V=W!==void 0&&We(W),p=V?Pe(W):"normal",T=m.risk!==void 0?Tn(m.risk):"normal",U=Pe(f.aiPolicy);if(t)V?p==="normal"?delete f.aiPolicy:f.aiPolicy=p:!f.aiPolicy&&(T==="manual_only"||T==="dampen")&&(f.aiPolicy=T,h[T].push({id:f.id,name:f.name,lore:f.lore||""}));else{let ee=B(T)>=B(p)?T:p;(ee==="manual_only"||ee==="dampen")&&B(ee)>B(U)&&(f.aiPolicy=ee,h[ee].push({id:f.id,name:f.name,lore:f.lore||""}))}}f.pendingTag=!1,t&&(f.annotated=!0),f.updatedAt=ze(f.updatedAt),d++,Array.isArray(o)&&o.push(f.id)}catch(g){c.push(`${w}: ${g.message}`)}}return d>0&&this._writeIndex(i),{updated:d,errors:c,safetyProtected:h}})}togglePin(e){return we(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=Oe(e),n=this._findByKey(t.stickers,s);if(!n)throw new Error(`Sticker not found: "${s}"`);return n.pinned=!n.pinned,n.updatedAt=ze(n.updatedAt),this._writeIndex(t),n})}recordUsage(e,{defer:t=!1}={}){let s=Oe(e);if(t){let n=this.getById(s)||this.getByName(s);return n?(n.useCount=(n.useCount||0)+1,n.lastUsedAt=new Date().toISOString(),this._pendingUsage.set(n.id,(this._pendingUsage.get(n.id)||0)+1),this._usageTimer||(this._usageTimer=setTimeout(()=>{this._usageTimer=null,this.flushPendingUsage()},1800),this._usageTimer.unref?.()),n):null}return we(this.lockPath,()=>{let n=this.readIndex({fresh:!0}),o=this._findByKey(n.stickers,s);return o?(o.useCount=(o.useCount||0)+1,o.lastUsedAt=new Date().toISOString(),this._writeIndex(n),o):null})}flushPendingUsage(){if(this._pendingUsage.size===0)return;let e=new Map(this._pendingUsage);this._pendingUsage.clear();try{we(this.lockPath,()=>{let t=this.readIndex({fresh:!0}),s=!1,n=new Date().toISOString();for(let[o,i]of e){let d=t.stickers.find(c=>c.id===o);d&&(d.useCount=(d.useCount||0)+i,d.lastUsedAt=n,s=!0)}s&&this._writeIndex(t)})}catch{}}deleteSticker(e,{strictId:t=!1}={}){return we(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),n=t?String(e??"").trim():Oe(e),o=t?s.stickers.find(c=>c.id===n)||null:this._findByKey(s.stickers,n),i=o?s.stickers.indexOf(o):-1;if(i===-1)throw new Error(`Sticker not found: "${n}"`);let[d]=s.stickers.splice(i,1);return this._writeIndex(s),this._cleanupOrphanMedia(s.stickers,[d]),Be(this.dataDir,new Set(s.stickers.map(c=>c.id))),d})}deleteStickersBatch({ids:e=[],clearAll:t=!1}={}){let s=t===!0,n=s?null:new Set((Array.isArray(e)?e:[]).map(o=>String(o??"").trim()).filter(Boolean));return!s&&n.size===0?{deletedCount:0,deletedIds:[]}:we(this.lockPath,()=>{let o=this.readIndex({fresh:!0}),i=[],d=[];for(let c of o.stickers)s||n.has(c.id)?i.push(c):d.push(c);return i.length===0?{deletedCount:0,deletedIds:[]}:(o.stickers=d,this._writeIndex(o),this._cleanupOrphanMedia(d,i),Be(this.dataDir,new Set(d.map(c=>c.id))),{deletedCount:i.length,deletedIds:i.map(c=>c.id)})})}removeStarterPack(e){let t=Cn(e);return we(this.lockPath,()=>{let s=this.readIndex({fresh:!0}),n=[],o=[];for(let i of s.stickers){let d=typeof i?.hash=="string"?i.hash.toLowerCase():"";i?.isStarter||d&&t.has(d)?n.push(i):o.push(i)}return n.length===0?{removedCount:0,deletedIds:[]}:(s.stickers=o,s.seededStarter=!0,this._writeIndex(s),this._cleanupOrphanMedia(o,n),Be(this.dataDir,new Set(o.map(i=>i.id))),{removedCount:n.length,deletedIds:n.map(i=>i.id)})})}stats(){let e=this._loadCache().stats;return{...e,categories:{...e.categories}}}doctor({repair:e=!1,recover:t=!1,inspectBuffer:s=null}={}){let n=process.platform==="win32"||process.platform==="darwin",o=c=>n?String(c||"").toLowerCase():String(c||""),i=()=>{let c=v.existsSync(this.indexPath),h=v.existsSync(this.mediaDir),m=v.existsSync(this.fingerprintsPath),w=v.existsSync(this.batchesDir),f=rt(this.dataDir),g=f.exists;if(!c&&!h&&!m&&!w&&!g)return{empty:!0,doc:null,hasIndex:!1,corruptedIndex:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,stickers:[],keptStickers:[],fps:{},issues:{corruptedIndex:!1,indexIoError:!1,missingIndexWithMedia:!1,corruptedFingerprints:!1,corruptedUsageState:!1,missingMedia:[],extMismatches:[],orphanMedia:[],staleFingerprints:[],bloatedFingerprints:[],staleUsageItems:[],duplicateNames:[],duplicateIds:[],invalidNames:[],staleBatches:[]},issueCount:0};let _=[],W=new Map;if(h)for(let S of v.readdirSync(this.mediaDir)){if(Dt(S))continue;let z=F.join(this.mediaDir,S);try{if(v.statSync(z).isFile()){_.push(S);let se=S.match(/^([a-f0-9]{64})\.(png|jpg|gif|webp)$/i);if(se){let le=se[1].toLowerCase();W.has(le)||W.set(le,[]),W.get(le).push(S)}}}catch{}}let B=!1,V=!1,p=null;if(c){let S=null;try{S=v.readFileSync(this.indexPath,"utf8")}catch(z){z&&z.code!=="ENOENT"&&(V=!0)}if(S!==null)try{let z=JSON.parse(S);!z||typeof z!="object"||!Array.isArray(z.stickers)?B=!0:p=this.readIndex({fresh:!0})}catch(z){z&&typeof z.code=="string"&&z.code!=="ENOENT"?V=!0:B=!0}}let T=!c&&!V&&_.length>0,U=p&&Array.isArray(p.stickers)?p.stickers:[],ee=[],C=[],oe=[],k=[],y=[],j=[],L=new Set,X=new Set;if(!B&&!V&&!T)for(let S of U){let z="",se=!1;try{z=this._safeMediaFilename(S),se=v.existsSync(F.join(this.mediaDir,z))}catch{se=!1}let le=null,fe=null;if(!se&&typeof S?.hash=="string"&&/^[a-f0-9]{64}$/i.test(S.hash)){let Ae=W.get(S.hash.toLowerCase())||[];for(let _e of Ae)try{let Te=Ue(v.readFileSync(F.join(this.mediaDir,_e))),a=F.extname(_e).slice(1).toLowerCase();if(Te&&Te===a){le=a,fe=_e,se=!0,C.push({id:S.id||"",name:S.name||"",hash:S.hash,oldExt:S.ext||"",actualExt:a});break}}catch{}}if(!se){ee.push({id:S.id||"",name:S.name||"",hash:S.hash||"",ext:S.ext||""});continue}j.push(le?{...S,hash:S.hash.toLowerCase(),ext:le,_repairedExt:!0,_actualFile:fe,_origRecord:S}:S);let ae=String(S.id||"").trim();!ae||L.has(ae)?k.push({id:ae,name:S.name||""}):L.add(ae);let be=String(S.name||""),xe="",H=!1;try{xe=De(be),H=!!be&&xe===be}catch{xe="",H=!1}if(H||y.push({id:ae,name:be}),xe){let Ae=xe.toLowerCase();X.has(Ae)?oe.push({id:ae,name:be}):X.add(Ae)}}let re=new Set,I=new Set;for(let S of j){try{re.add(o(this._safeMediaFilename(S)))}catch{}S._actualFile&&re.add(o(S._actualFile)),S.hash&&I.add(String(S.hash).toLowerCase())}let M=B||T?[]:_.filter(S=>!re.has(o(S))),Q=!1,P={};if(m)try{let S=JSON.parse(v.readFileSync(this.fingerprintsPath,"utf8"));S&&typeof S=="object"&&!Array.isArray(S)?P=S:Q=!0}catch{Q=!0}let pe=B||T||Q?[]:Object.keys(P).filter(S=>!I.has(S)),$=B||T||Q?[]:Object.entries(P).filter(([S,z])=>I.has(S)&&z&&typeof z=="object"&&Object.keys(z).some(se=>se.startsWith("_"))).map(([S])=>S),q=[];if(w)for(let S of v.readdirSync(this.batchesDir)){let z=F.join(this.batchesDir,S);try{v.statSync(z).isFile()&&(/^(?:tag_batch_|tag_hero_|sheet_).*\.(?:png|jpg|webp)$/i.test(S)||/^tag_batch_[a-z0-9_]+\.snap\.json$/i.test(S)||S.endsWith(".tmp"))&&q.push(S)}catch{}}let D=g&&f.corrupted&&!f.ioError,ne=new Set(j.map(S=>S.id)),ge=B||T||!g||D||f.ioError?[]:Object.keys(f.state.items||{}).filter(S=>!ne.has(S)),Y={corruptedIndex:B,indexIoError:V,missingIndexWithMedia:T,corruptedFingerprints:Q,corruptedUsageState:D,missingMedia:ee,extMismatches:C,orphanMedia:M,staleFingerprints:pe,bloatedFingerprints:$,staleUsageItems:ge,duplicateNames:oe,duplicateIds:k,invalidNames:y,staleBatches:q},R=(B?1:0)+(V?1:0)+(T?1:0)+(Q?1:0)+(D?1:0)+ee.length+C.length+M.length+pe.length+$.length+ge.length+oe.length+k.length+y.length+q.length;return{empty:!1,doc:p,hasIndex:c,corruptedIndex:B,indexIoError:V,missingIndexWithMedia:T,corruptedFingerprints:Q,corruptedUsageState:D,mediaFiles:_,stickers:U,keptStickers:j,fps:P,issues:Y,issueCount:R}},d=()=>{let c=i(),h={removedBrokenEntries:0,removedOrphanMedia:0,recoveredOrphanMedia:0,rebuiltIndexFromMedia:0,skippedInvalidOrphans:0,prunedFingerprints:0,compactedFingerprints:0,resetCorruptedFingerprints:0,prunedUsageItems:0,resetCorruptedUsageState:0,fixedMetadata:0,cleanedBatches:0},m=[];if(c.empty)return{healthy:!0,hadIssues:!1,repaired:!1,dataDir:this.dataDir,totalStickers:0,issueCount:0,issues:c.issues,repairedCounts:h,recoveredStickers:m,backupPath:null,orphanBackupDir:null};let w=null,f=null,g=!1;if((e||t)&&c.issueCount>0){let{doc:W,hasIndex:B,corruptedIndex:V,indexIoError:p,missingIndexWithMedia:T,corruptedFingerprints:U,mediaFiles:ee=[],keptStickers:C,fps:oe,issues:k}=c,y=W,j=U?{}:{...oe||{}},L=!1,X=!1,re=()=>{if(B&&!w&&v.existsSync(this.indexPath)){let $=new Date().toISOString().replace(/[:.]/g,"-");w=F.join(this.dataDir,`library.json.bak.${$}`),Se(w,v.readFileSync(this.indexPath))}};if(e&&!V&&!p&&!T&&(k.missingMedia.length>0||k.extMismatches.length>0||k.duplicateIds.length>0||k.invalidNames.length>0||k.duplicateNames.length>0)&&y){re();let q=new Set,D=new Set,ne=[];for(let ge of C){let Y={...ge},R=Y._actualFile||null,S=Y._origRecord||null,z=!!Y._repairedExt;if(delete Y._repairedExt,delete Y._actualFile,delete Y._origRecord,R){let ae=`${Y.hash}.${Y.ext}`;if(R!==ae){let be=F.join(this.mediaDir,R),xe=F.join(this.mediaDir,ae);if(!v.existsSync(xe))try{v.renameSync(be,xe),this._evictMediaLru(R)}catch{let H=S?{...S}:{...Y};H.id&&q.add(String(H.id).trim()),H.name&&D.add(String(H.name).toLowerCase()),ne.push(H);continue}}}let se=String(Y.id||"").trim();(!se||q.has(se))&&(Y.id=`stk_${Fe.randomBytes(6).toString("hex")}`,z=!0),q.add(Y.id);let le="";try{le=De(Y.name||"")}catch{le=`sticker_${Y.id.slice(-6)}`}let fe=He(ae=>D.has(ae),le);D.add(fe.toLowerCase()),fe!==Y.name&&(Y.name=fe,z=!0),z&&(Y.updatedAt=new Date().toISOString(),h.fixedMetadata++),ne.push(Y)}h.removedBrokenEntries=k.missingMedia.length,y.stickers=ne,X=!0}let I=!V&&!p&&!T?[...k.orphanMedia]:[],M=new Set;if(y&&Array.isArray(y.stickers)){for(let $ of y.stickers)if(this.hasLiveMedia($))try{M.add(o(this._safeMediaFilename($)))}catch{}}let Q=$=>/^[a-f0-9]{64}\.(?:png|jpg|gif|webp)$/i.test(String($||"")),P=$=>[...$].sort((q,D)=>{let ne=Q(q)?0:1,ge=Q(D)?0:1;return ne!==ge?ne-ge:q.localeCompare(D)}),pe=($,q,D)=>{try{let ne=v.lstatSync($);return!ne.isFile()||ne.isSymbolicLink()||ne.size!==q.length?!1:Ie(v.readFileSync($))===D}catch{return!1}};if(t&&!p){let $=[];if(V||T?(re(),y=this._emptyIndex(),M.clear(),$=P(ee),h.rebuiltIndexFromMedia=1,X=!0,I=[]):k.orphanMedia.length>0&&y&&($=P(k.orphanMedia),I=[]),$.length>0&&y){let q=new Set(y.stickers.map(R=>R.id)),D=new Set(y.stickers.map(R=>String(R.name||"").toLowerCase())),ne=new Set;for(let R of y.stickers)R.hash&&this.hasLiveMedia(R)&&ne.add(String(R.hash).toLowerCase());let ge=Date.now(),Y=0;for(let R of $){let S=F.join(this.mediaDir,R),z;try{z=v.lstatSync(S)}catch{z=null}if(!z||!z.isFile()||z.isSymbolicLink()||z.size<=0||z.size>st){h.skippedInvalidOrphans++,M.has(o(R))||I.push(R);continue}let se;try{se=v.readFileSync(S)}catch{h.skippedInvalidOrphans++,M.has(o(R))||I.push(R);continue}let le=Ue(se);if(!le){h.skippedInvalidOrphans++,M.has(o(R))||I.push(R);continue}let fe=Ie(se);if(ne.has(fe)){M.has(o(R))||I.push(R);continue}let ae={width:0,height:0,animated:le==="gif",dhash:null,fingerprint:null};if(typeof s=="function"){let a=null;try{a=s(se)}catch{a=null}if(!a||typeof a!="object"||!(Number(a.width)>0&&Number(a.height)>0)){h.skippedInvalidOrphans++,M.has(o(R))||I.push(R);continue}ae={...ae,...a}}let be=`${fe}.${le}`,xe=F.join(this.mediaDir,be);if(o(R)!==o(be)&&(pe(xe,se,fe)||Se(xe,se),this._evictMediaLru(be),pe(xe,se,fe)))try{v.unlinkSync(S),this._evictMediaLru(R)}catch{}let H=`stk_${fe.slice(0,12)}`;q.has(H)&&(H=`stk_${fe.slice(0,8)}_${Fe.randomBytes(2).toString("hex")}`);let Ae=He(a=>D.has(a),`recovered_${fe.slice(0,6)}`),_e=new Date(ge+Y).toISOString();Y++;let Te={id:H,name:Ae,category:"\u65E5\u5E38\u53CD\u5E94",keywords:"",hash:fe,dhash:ae.dhash||null,ext:le,animated:!!(ae.animated??le==="gif"),width:Number(ae.width||0),height:Number(ae.height||0),bytes:se.length,annotated:!1,pendingTag:!0,pinned:!1,useCount:0,createdAt:_e,updatedAt:_e};y.stickers.push(Te),q.add(H),D.add(Ae.toLowerCase()),ne.add(fe),M.add(o(be)),ae.fingerprint&&(j[fe]=ae.fingerprint,L=!0),h.recoveredOrphanMedia++,m.push({id:H,name:Ae,file:be,ext:le}),X=!0}}}if(X&&y&&!p&&(re(),this._writeIndex(y),g=!0),e&&!p){let $=I.filter(q=>!M.has(o(q)));if($.length>0&&!(V&&!t)&&!(T&&!t)){let q=new Date().toISOString().replace(/[:.]/g,"-");f=F.join(this.dataDir,`orphan_media.bak.${q}`),v.mkdirSync(f,{recursive:!0});for(let D of $){let ne=F.join(this.mediaDir,D),ge=F.join(f,D);try{try{v.renameSync(ne,ge)}catch{v.copyFileSync(ne,ge),v.unlinkSync(ne)}this._evictMediaLru(D),h.removedOrphanMedia++,g=!0}catch{}}}if(U){let q=new Date().toISOString().replace(/[:.]/g,"-");try{Se(F.join(this.dataDir,`fingerprints.json.bak.${q}`),v.readFileSync(this.fingerprintsPath))}catch{}this.writeFingerprints(j),L=!1,h.resetCorruptedFingerprints=1,g=!0}else if(k.staleFingerprints.length>0||k.bloatedFingerprints.length>0){let q=new Set((y?y.stickers:C).map(D=>D.hash));for(let D of k.staleFingerprints)q.has(D)||delete j[D];this.writeFingerprints(j),L=!1,h.prunedFingerprints=k.staleFingerprints.length,h.compactedFingerprints=k.bloatedFingerprints.length,g=!0}}if(L&&(this.writeFingerprints(j),g=!0),e&&!p&&(k.corruptedUsageState||(!V&&!T||t)&&k.staleUsageItems.length>0)){let $=(V||T)&&!t?null:new Set((y?y.stickers:C).map(D=>D.id)),q=Be(this.dataDir,$,{resetOnCorrupt:!!k.corruptedUsageState});q.resetCorrupted&&(h.resetCorruptedUsageState=1,g=!0),q.pruned>0&&(h.prunedUsageItems=q.pruned,g=!0)}if(e)for(let $ of k.staleBatches)try{v.unlinkSync(F.join(this.batchesDir,$)),h.cleanedBatches++,g=!0}catch{}}let _=(e||t)&&g?i():c;return{healthy:_.issueCount===0,hadIssues:c.issueCount>0,repaired:g,dataDir:this.dataDir,totalStickers:_.stickers.length,issueCount:_.issueCount,issues:_.issues,repairedCounts:h,recoveredStickers:m,backupPath:w,orphanBackupDir:f}};return e||t?(this._ensureDirs(),we(this.lockPath,d)):d()}_hasExistingMediaFiles(){if(!v.existsSync(this.mediaDir))return!1;try{for(let e of v.readdirSync(this.mediaDir))if(!Dt(e))try{if(v.statSync(F.join(this.mediaDir,e)).isFile())return!0}catch{}}catch{}return!1}ensureStarterSeeded(e,{lang:t,inspectBuffer:s}={}){if(!e||v.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;let n=At(t),o=F.join(e,"assets","demo-pack"),i=F.join(o,"manifest.json"),d=v.existsSync(i),c=F.join(e,"assets","starter",n==="zh"?"welcome_sticker.png":"welcome_sticker_en.png"),h=F.join(e,"assets","starter","welcome_sticker.png"),m=v.existsSync(c)?c:h;return!d&&!v.existsSync(m)?!1:we(this.lockPath,()=>{if(v.existsSync(this.indexPath)||this._hasExistingMediaFiles())return!1;this._ensureDirs();let w=this._emptyIndex();w.seededStarter=!0;let f=Date.now(),g=0;if(d){let T=null;try{T=JSON.parse(v.readFileSync(i,"utf8"))}catch{}let U=Array.isArray(T?.stickers)?T.stickers:[],ee={},C=!1,oe=new Set,k=new Set;for(let y of U){let j=String(y?.file||"").trim();if(!j)continue;let L=F.resolve(o,j),X=F.relative(o,L);if(!X||X.startsWith("..")||F.isAbsolute(X)||!v.existsSync(L))continue;let re=v.readFileSync(L),I=Ue(re);if(!I)continue;let M=Ie(re),Q=F.join(this.mediaDir,`${M}.${I}`);v.existsSync(Q)||Se(Q,re);let P=null;if(typeof s=="function")try{P=s(re)}catch{}let pe=P?.width&&P?.height?{width:P.width,height:P.height}:vn(re,I),$=n==="en"&&y.name_en?y.name_en:y.name||`ice_${g+1}`,q=He(Y=>oe.has(Y),$);oe.add(q.toLowerCase());let D=`stk_${M.slice(0,12)}`;k.has(D)&&(D=`stk_${M.slice(0,8)}_${Fe.randomBytes(2).toString("hex")}`),k.add(D);let ne=En(n==="en"?y.keywords_en:y.keywords,n==="en"?y.keywords:y.keywords_en),ge=new Date(f+g).toISOString();g++,w.stickers.push({id:D,name:q,category:Me(y.category||"\u65E5\u5E38\u53CD\u5E94"),keywords:ne,hash:M,dhash:P?.dhash||null,ext:I,animated:!!(P?.animated??I==="gif"),width:Number(pe.width||0),height:Number(pe.height||0),bytes:re.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:ge,updatedAt:ge}),P?.fingerprint&&(ee[M]=P.fingerprint,C=!0)}if(w.stickers.length>0){if(this._writeIndex(w),C)try{this.writeFingerprints(ee)}catch{}return!0}}if(!v.existsSync(m))return!1;let _=v.readFileSync(m),W=Ue(_);if(!W)return!1;let B=Ie(_),V=F.join(this.mediaDir,`${B}.${W}`);v.existsSync(V)||Se(V,_);let p=new Date().toISOString();return w.stickers.push({id:`stk_${B.slice(0,12)}`,name:n==="zh"?"\u5FEB\u4F20\u4F60\u7684\u56FE":"Drop Memes",category:"\u65E5\u5E38\u53CD\u5E94",keywords:n==="zh"?"\u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC \u5360\u4F4D \u793A\u4F8B \u63D0\u793A \u5BFC\u5165 \u4F20\u56FE \u4E2A\u4EBA\u8868\u60C5\u5E93 \u5F00\u7BB1 welcome starter drop memes":"welcome starter placeholder drop memes import upload tutorial hello \u6B22\u8FCE \u65B0\u624B\u5F15\u5BFC",hash:B,dhash:null,ext:W,animated:!1,width:256,height:256,bytes:_.length,annotated:!1,pendingTag:!1,pinned:!1,isStarter:!0,useCount:0,createdAt:p,updatedAt:p}),this._writeIndex(w),!0})}};var Ft=[{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:不要不开心|别不开心|别难过|别哭|别伤心|不要生气|别生气|别气了|别委屈|别怕|摸摸头|没事的|安慰|\bdon'?t cry\b(?!-)|\bdon'?t be sad\b(?!-)|\bit'?s okay\b(?!-)|\bit'?s ok\b(?!-)|\bcheer up\b(?!-))/i,expand:["\u62B1\u62B1","\u6478\u6478","\u8D34\u8D34","\u59D4\u5C48","\u53EF\u601C","\u4E56\u5DE7","\u5B89\u6170","hug","pat","comfort","cute"]},{allowNegated:!0,exclusive:!0,match:/(?<!不要|别|不是|并非|没)(?:不开心|不太开心|不怎么开心|不高兴|不太高兴)/,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u4F24\u5FC3","\u5FC3\u788E","\u54ED","\u53EF\u601C","\u6CAE\u4E27","sad","cry","upset"]},{allowNegated:!0,exclusive:!0,match:/(?<!不是|并非)(?:我不行了|真的不行了|受不了了|撑不住了|顶不住了)/,expand:["\u5D29\u6E83","\u65E0\u529B","\u6551\u547D","\u8EBA\u5E73","\u7834\u9632","\u7EF7\u4E0D\u4F4F","\u7B11\u54ED","cooked","panic","help"]},{match:/(为什么|为啥|啥意思|什么情况|咋回事|怎么回事|搞啥|啥玩意|\bwtf\b|\bwhy\b|\bhuh\b|\bconfused\b|\?{2,}|？{1,})/i,expand:["\u95EE\u53F7","\u7591\u60D1","\u61F5\u5708","\u4E0D\u89E3","\u8D28\u7591","confused","huh","question","why","wtf"]},{match:/(真的假的|不信|怀疑|质疑|认真的吗|你确定|审视|斜眼|\bsus\b|\bdoubt\b|\breally\?|\bsure\?|\bside[- ]?eye\b|\bskeptical\b)/i,expand:["\u6000\u7591","\u8D28\u7591","\u5BA1\u89C6","\u4E0D\u4FE1","\u659C\u773C","\u95EE\u53F7","doubt","sus","skeptical","side-eye"]},{match:/(绷不住|蚌埠住|笑嘻了|憋笑|笑死|哈哈|笑哭|乐了|生草|好笑|开心|\bxswl\b|\bhaha\b|\blol\b|\blmao\b|\blmfao\b|\brofl\b|\bhilarious\b|\bfunny\b)/i,expand:["\u7EF7\u4E0D\u4F4F","\u5927\u7B11","\u7B11\u6B7B","\u5F00\u5FC3","\u7B11\u54ED","\u641E\u7B11","laugh","lol","lmao","haha","funny"]},{match:/(好的|稳了|没问题|(?<!不|没|怎么|哪|岂)可以(?=(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*(?:$|[，,。.!！;；、~\s]))(?![^，。！!;\n]{0,12}[吗呢吧么?？])|收到|行吧|妥了|安排|赞成|没毛病|好耶|(?<!-)\bok\b(?!-)|(?<!-)\bokay\b(?!-)|(?<!-)\bnice\b(?!-)|(?<!-)\bgood\b(?!-)(?!\s+(?:morning|night|evening|afternoon|bye|luck))|\blgtm\b|\bship it\b|\bsounds good\b|\ball good\b|(?<!-)\bapproved\b(?!-)|(?<!-)\bfixed\b(?!-)|(?<!-)\bworks\b(?!-))/i,expand:["\u70B9\u8D5E","\u6536\u5230","\u597D\u7684","OK","\u540C\u610F","\u7A33\u4E86","approved","ok","nice","lgtm","thumbs","good"]},{match:/(牛逼|牛批|牛啊|厉害|强啊|大佬|绝了|太强|给力|佩服|膜拜|666|\byyds\b|\bgoat\b|\bawesome\b|\bamazing\b|(?<!-)\bbased\b(?!-)|(?<!-)\bfire\b(?!-)|\bcracked\b|\blet (?:him|her|them) cook\b|(?<!-)\bpeak\b(?!-)|\bcinema\b)/i,expand:["\u819C\u62DC","\u70B9\u8D5E","\u5389\u5BB3","\u4F69\u670D","\u5938\u8D5E","\u7ED9\u529B","\u5927\u53A8","cook","awesome","goat","fire","nice","respect"]},{match:/(无语|服了|离谱|离大谱|麻了|卧槽|我超|不是吧|震惊|吓死|呆住|傻眼|逆天|汗流浃背|\bbruh\b|\bspeechless\b|\bshocked\b|\bomg\b|\bain'?t no way\b|\bno way\b|\binsane\b|\bunbelievable\b)/i,expand:["\u65E0\u8BED","\u9707\u60CA","\u79BB\u8C31","\u5446\u4F4F","\u51DD\u89C6","\u5410\u69FD","bruh","shocked","speechless","omg","sarcastic","no way"]},{match:/(谢谢|谢了|感谢|辛苦了|多谢|感恩|\bthanks\b|\bthank you\b|\bthx\b|\bty\b|\btysm\b|\bappreciate\b)/i,expand:["\u611F\u8C22","\u8C22\u8C22","\u62B1\u62F3","\u793C\u8C8C","thanks","thx","grateful"]},{match:/(早安|早上好|早呀|早啊|你好|哈喽|打招呼|\bhi\b|\bhello\b|\bhey\b|\bgood morning\b|\bgm\b)/i,expand:["\u65E9\u5B89","\u65E9\u4E0A\u597D","\u4F60\u597D","\u54C8\u55BD","\u6253\u62DB\u547C","\u62DB\u624B","hi","hello","morning"]},{match:/(贴贴|抱抱|摸摸|可爱|萌死|好萌|卖萌|乖巧|亲亲|比心|\bcute\b|\badorable\b|\bhug\b|\bkawaii\b)/i,expand:["\u53EF\u7231","\u5356\u840C","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4E56\u5DE7","\u840C","\u6BD4\u5FC3","cute","adorable","hug"]},{match:/(拜拜|再见|溜了|走了|回见|告辞|先撤|撤了|\bbye\b|\bgoodbye\b|\bcya\b|\bsee ya\b)/i,expand:["\u62DC\u62DC","\u518D\u89C1","\u6325\u624B","\u6E9C\u4E86","\u544A\u8F9E","bye","wave","goodbye"]},{match:/(晚安|睡了|睡觉|困了|好困|困死|好累|累死|太累|累了|熬夜|想睡|\bgood ?night\b|\bgn\b|\bsleepy\b|\btired\b|\bexhausted\b)/i,expand:["\u665A\u5B89","\u7761\u89C9","\u8EBA\u5E73","\u56F0","\u7D2F","\u75B2\u60EB","\u65E0\u529B","sleep","sleepy","tired","goodnight"]},{match:/(委屈|难过|难受|伤心|崩溃|无力|心碎|寄了|完蛋|救命|求求|\bsad\b|\bcry\b|\bcrying\b|\bpanic\b|\bcooked\b|\bthis is fine\b|\bhelp me\b|\bpls\b)/i,expand:["\u59D4\u5C48","\u96BE\u8FC7","\u5D29\u6E83","\u65E0\u529B","\u54ED","\u5FC3\u788E","\u5B8C\u86CB","sad","cry","panic","cooked","this is fine","help","sweat"]},{match:/(红温|急了|急急|破防|生气|气死|愤怒|炸毛|血压|\bmad\b|\bangry\b|\brage\b|\btilted\b|\bfurious\b|\bsalty\b|\bmalding\b)/i,expand:["\u7EA2\u6E29","\u751F\u6C14","\u6124\u6012","\u6025\u4E86","\u7834\u9632","\u70B8\u6BDB","angry","mad","rage","tilted","salty"]},{match:/(加油|冲啊|燃起来|干杯|庆祝|恭喜|太爽了|得劲|起飞|赢麻了|\bhype\b|\blet'?s go\b|\blessgo\b|\blfg\b|\bcheers\b|\bcongrats\b|\bcongratulations\b|\bparty\b|\bcelebrate\b|\byay\b)/i,expand:["\u52A0\u6CB9","\u71C3\u8D77\u6765","\u5E86\u795D","\u5F00\u5FC3","\u606D\u559C","\u8DF3\u821E","party","hype","cheers","congrats","celebrate"]},{match:/(搞事|坏笑|期待|搓手|嘿嘿|阴险|吃瓜|看戏|乐子|\bsmirk\b|\btroll\b|\bcheeky\b|\bevil\b|\bhe+he+\b|\bpopcorn\b)/i,expand:["\u574F\u7B11","\u6413\u624B","\u671F\u5F85","\u5F97\u610F","\u8C03\u4F83","\u5403\u74DC","smirk","teasing","troll","cheeky","popcorn"]},{match:/(摸鱼|摆烂|躺平|不想上班|打工|加班|搬砖|\bslacking\b|\bprocrastinat|\bburnout\b|\bovertime\b|\blazy\b)/i,expand:["\u6478\u9C7C","\u6446\u70C2","\u8EBA\u5E73","\u6253\u5DE5","\u4E0A\u73ED","\u52A0\u73ED","\u65E0\u529B","lazy","tired","slacking"]}];function Rt(r,e,t,s=5,n=null){if(!Array.isArray(e)||e.length===0)return null;let o=String(r||"").replace(/\u200B/g,""),i=o.trim();if(!i)return null;let d=o;if(o.includes("`")||o.includes("~")){let a=o.length,l=0,O="";for(;l<a;){if(l===0||o.charCodeAt(l-1)===10){let u=l;for(;u<a&&u-l<3&&o.charCodeAt(u)===32;)u++;let b=u<a?o.charCodeAt(u):-1;if(b===96||b===126){let E=0;for(;u+E<a&&o.charCodeAt(u+E)===b;)E++;if(E>=3){let N=o.indexOf(`
`,u+E),A=!0;if(b===96){let Z=N===-1?a:N;for(let G=u+E;G<Z;G++)if(o.charCodeAt(G)===96){A=!1;break}}if(A){let Z=N===-1?a:N+1,G=-1;for(;Z<a;){let de=o.indexOf(`
`,Z),ue=de===-1?a:de,K=Z;for(;K<ue&&K-Z<3&&o.charCodeAt(K)===32;)K++;let ce=0;for(;K+ce<ue&&o.charCodeAt(K+ce)===b;)ce++;let ye=K+ce;for(;ye<ue&&(o.charCodeAt(ye)===32||o.charCodeAt(ye)===9||o.charCodeAt(ye)===13);)ye++;if(ce>=E&&ye===ue){G=de===-1?a:de+1;break}Z=de===-1?a:de+1}if(G===-1)return null;O+=" ",l=G;continue}}}}if(o.charCodeAt(l)===96){let u=0;for(;l+u<a&&o.charCodeAt(l+u)===96;)u++;let b=l+u,E=-1,N=!1;for(;b<a;){if(o.charCodeAt(b)===10){let A=b+1;for(;A<a&&(o.charCodeAt(A)===32||o.charCodeAt(A)===9||o.charCodeAt(A)===13);)A++;if(A<a&&o.charCodeAt(A)===10){N=!0;break}}if(o.charCodeAt(b)===96){let A=0;for(;b+A<a&&o.charCodeAt(b+A)===96;)A++;if(A===u){E=b+A;break}b+=A;continue}b++}if(E!==-1){O+=" ",l=E;continue}if(!N)return null;O+=o.slice(l,l+u),l+=u;continue}O+=o[l++]}d=O}let c=new Set;for(let a=0;a<e.length;a++){let l=e[a]?._nameL??String(e[a]?.name||"").toLowerCase();l&&c.add(l)}let h=(a,l)=>{if(l<=0)return!0;let O=a[l-1];return/\s/.test(O)||O.charCodeAt(0)>127},m=(a,l)=>{if(!a||a.indexOf(":")===-1||c.size===0)return a;let O=a.length,x="",u=0;for(;u<O;){if(a.charCodeAt(u)!==58){let N=a.indexOf(":",u);if(N===-1){x+=a.slice(u);break}x+=a.slice(u,N),u=N;continue}let b=-1,E=Math.min(O,u+66);for(let N=u+1;N<E;N++){let A=a.charCodeAt(N);if(A===10||A===13)break;if(A===58){b=N;break}}if(b>u+1&&h(a,u)){let N=a.slice(u+1,b);if(Array.from(N).length<=32&&c.has(N.toLowerCase())){x+=l,u=b+1;continue}}if(b>u){x+=a.slice(u,b),u=b;continue}x+=":",u++}return x},w=o.match(/:([^:\s\r\n`]{1,36})$/);if(w&&Array.from(w[1]).length<=18){let a=o.length-w[0].length,l=a>0?o[a-1]:"",O=o.lastIndexOf(`
`,a-1)+1,x=o.slice(O,a),u=h(o,a),b=/^[A-Za-z0-9_\u0080-\uFFFF]|^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(w[1]),E=m(x,""),N=!1,A=E.lastIndexOf(":");if(A>=0&&h(E,A)){let G=E.slice(A+1);G.length>0&&G.length<=64&&!/^\s/.test(G)&&Array.from(G).length<=32&&c.has(G.toLowerCase())&&(N=!0)}let Z=a>0&&!/\s/.test(l)&&N;if(u&&b&&!Z){let G=w[1].toLowerCase(),de=[];for(let ue=0;ue<e.length;ue++){let K=e[ue],ce=K._nameL??(K.name||"").toLowerCase(),ye=K._kwL??(K.keywords||"").toLowerCase(),Ne=K._loreL??(K.lore||"").toLowerCase(),he=K._catL??(K.category||"").toLowerCase(),J=0;ce===G?J+=160:ce.startsWith(G)?J+=95:ce.includes(G)&&(J+=65),ye.includes(G)&&(J+=32),Ne&&Ne.includes(G)&&(J+=26),he.includes(G)&&(J+=20),J>0&&(J+=K._boost??(K.annotated?16:0)+(K.pinned?14:0)+Math.min(8,K.useCount||0),de.push({score:J,sticker:K}))}return de.sort((ue,K)=>K.score-ue.score),de.length===0?null:{mode:"colon",trigger:w[0],replaceLen:w[0].length,items:de.slice(0,s).map(ue=>ue.sticker)}}}let f=d.trim();if(/[\r\n]/.test(i)||f.length<2||f.length>48||/```|(?:https?|file|wss?|ftp):\/\/|[a-zA-Z]:[\\/]|\[[0-9a-fA-F:]+\]:\d+|\{\s*$|;\s*$|=>|===|!==|==|!=|&&|\|\||import\s+|function\s+|SELECT\s+|\b(?:const|var|let)\s+[A-Za-z_$][\w$]*\s*=|\bdef\s+[A-Za-z_]\w*\s*\(/i.test(f))return null;let g=f.replace(/\s+$/,"");if(g.endsWith(":")&&c.size>0){let a=g.lastIndexOf(":",g.length-2);if(a>=0&&g.length-2-a<=64&&h(g,a)){let l=g.slice(a+1,-1);if(l&&!/[\r\n]/.test(l)&&Array.from(l).length<=32&&c.has(l.toLowerCase()))return null}}let _=a=>a>=48&&a<=57||a>=97&&a<=122||a===95,W=a=>_(a)||a===45,B=a=>{for(let l=0;l<a.length;l++)if(a.charCodeAt(l)>127)return!1;return a.length>0},V=(a,l,O=!1)=>{let x=l.length;if(!a||!x||x>a.length)return-1;let u=_(l.charCodeAt(0)),b=l.charCodeAt(x-1),E=!1;if(_(b))if(O)E=!0;else if(!l.includes(" ")&&!l.includes("-"))E=x<=3;else{let A=0;for(let Z=x-1;Z>=0&&_(l.charCodeAt(Z));Z--)A++;E=A<=3}let N=0;for(;N<=a.length-x;){let A=a.indexOf(l,N);if(A<0)return-1;let Z=!u||A===0||!_(a.charCodeAt(A-1)),G=!E||A+x>=a.length||!_(a.charCodeAt(A+x));if(Z&&G)return A;N=A+1}return-1},p=(a,l)=>!a||!l?!1:B(l)?V(a,l)>=0?!0:l.includes(" ")?V(a,l.replace(/ /g,"-"))>=0:l.includes("-")?V(a,l.replace(/-/g," "))>=0:!1:a.includes(l),T=/(?:不怎么|不是|不要|不太|并非|绝不|并不|并未|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|算|挺|蛮|怎么|那么|这么|特别|多)?\s*$/,U=/\b(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)(?:\s+(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)){0,3}\s+$/i,ee=/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)$/,C=(a,l)=>{if(l<=0)return!1;let O=a.slice(Math.max(0,l-40),l);return O?U.test(O)||T.test(O):!1},oe=new Set(["the","be","to","of","and","in","that","have","it","for","not","on","with","he","as","you","do","at","this","but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so","up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","into","your","some","could","them","see","other","than","then","now","only","come","its","over","also","back","after","use","two","how","our","way","even","new","want","any","these","give","day","most","us","is","are","was","were","been","am","has","had","did","does","very","too","here","wait","look","more","much","file","code","line","test","data","func","true","false","null","void","work","working","coding","study","studying","focus","project","async","sync"]),k=new Set(["\u4E00\u4E2A","\u8FD9\u4E2A","\u90A3\u4E2A","\u5C31\u662F","\u4E0D\u662F","\u4E00\u4E0B","\u6709\u70B9","\u7136\u540E","\u4F46\u662F","\u56E0\u4E3A","\u6240\u4EE5","\u5982\u679C","\u867D\u7136","\u8FD8\u662F","\u5DF2\u7ECF","\u89C9\u5F97","\u611F\u89C9","\u77E5\u9053","\u6211\u4EEC","\u4F60\u4EEC","\u4ED6\u4EEC","\u81EA\u5DF1","\u975E\u5E38","\u6BD4\u8F83","\u4E00\u76F4","\u5E94\u8BE5","\u53EF\u80FD","\u9700\u8981","\u65F6\u5019","\u5730\u65B9","\u4E1C\u897F","\u4E8B\u60C5","\u95EE\u9898","\u4E0D\u8FC7","\u6216\u8005","\u800C\u4E14","\u5176\u5B9E","\u672C\u6765","\u53EA\u662F","\u8FD9\u4E48","\u90A3\u4E48","\u8FD9\u6837","\u90A3\u6837","\u600E\u4E48","\u4EC0\u4E48","\u6CA1\u6709","\u610F\u601D","\u4E0D\u597D","\u5E2E\u6211","\u770B\u770B","\u770B\u4E0B","\u4E00\u773C","\u548B\u6837","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u4FEE\u6539","\u6539\u6210","\u4EE3\u7801","\u6587\u4EF6","\u62A5\u9519","\u8FD0\u884C","\u6D4B\u8BD5","\u68C0\u67E5","\u5F02\u6B65","\u540C\u6B65","\u51FD\u6570","\u53D8\u91CF","\u63A5\u53E3","\u91CD\u6784","\u914D\u7F6E","\u811A\u672C","\u8C03\u8BD5","\u90E8\u7F72","\u63D0\u4EA4","\u5206\u652F","\u5408\u5E76","\u6253\u5305","\u6784\u5EFA"]),y=new Set(["\u770B\u770B","\u8BD5\u8BD5","\u8BF4\u8BF4","\u804A\u804A","\u60F3\u60F3","\u7B49\u7B49","\u521A\u521A","\u597D\u597D","\u6162\u6162","\u5FEB\u5FEB","\u54C8\u54C8","\u5475\u5475","\u563B\u563B","\u563F\u563F","\u545C\u545C","\u5624\u5624","\u5567\u5567","\u561F\u561F","\u54C7\u54C7","\u5566\u5566","\u8D34\u8D34","\u62B1\u62B1","\u6478\u6478","\u4EB2\u4EB2","\u62DC\u62DC","\u8C22\u8C22","\u6C42\u6C42","\u6025\u6025","\u51B2\u51B2","\u7A33\u7A33","\u5929\u5929","\u5E74\u5E74","\u65F6\u65F6","\u5904\u5904","\u4EBA\u4EBA","\u4E2A\u4E2A","\u4EF6\u4EF6","\u6B21\u6B21","\u6B65\u6B65","\u4E8B\u4E8B","\u8F7B\u8F7B","\u6084\u6084","\u5077\u5077","\u591A\u591A","\u5C11\u5C11","\u65E9\u65E9","\u665A\u665A","\u5927\u5927","\u5C0F\u5C0F","\u9AD8\u9AD8","\u8D70\u8D70","\u8F6C\u8F6C","\u73A9\u73A9","\u542C\u542C","\u8BFB\u8BFB","\u5199\u5199","\u95EE\u95EE","\u627E\u627E","\u67E5\u67E5","\u6D4B\u6D4B","\u6539\u6539","\u8C03\u8C03","\u8DD1\u8DD1","\u70B9\u70B9","\u6309\u6309","\u626B\u626B","\u5237\u5237","\u901B\u901B","\u6B47\u6B47","\u5750\u5750","\u660E\u660E","\u504F\u504F","\u5F80\u5F80","\u5E38\u5E38","\u6E10\u6E10","\u5FAE\u5FAE","\u7565\u7565","\u4EC5\u4EC5","\u7EDF\u7EDF","\u901A\u901A","\u6837\u6837","\u79CD\u79CD","\u5E55\u5E55","\u53E5\u53E5","\u5B57\u5B57","\u884C\u884C","\u6761\u6761","\u5C42\u5C42","\u9635\u9635","\u7247\u7247","\u5988\u5988","\u7238\u7238","\u54E5\u54E5","\u59D0\u59D0","\u5F1F\u5F1F","\u59B9\u59B9","\u7237\u7237","\u5976\u5976","\u53D4\u53D4","\u963F\u59E8"]),j=m(f," ").trim();if(!j)return null;let L=j.split(/[\r\n，,。.!！;；、]+/).map(a=>a.trim()).filter(Boolean),X=L[L.length-1]||j,re=X.replace(/^[\s:："'“”‘’()（）\[\]【】~～]+|[:：?!？！"'“”‘’()（）\[\]【】~～\s]+$/g,""),I=re.toLowerCase();if(!I||/^(?:我)?(?:看看|看下|看一下|看一眼|查一下|搜一下|问一下|试一下|测一下|改一下|帮我看看|帮我看下)$/.test(I)||/(?:^|[\s，,。.!！;；、])(?:怎么样|咋样)(?:了|呢|啊|呀)?$/.test(I)||/^(?:把|将).{1,24}(?:改成|改为|重构为|替换为)/.test(I)||/(?:不好意思|我不是这个意思|不是这个意思)$/.test(I))return null;let M=I.split(/\s+/).filter(Boolean),Q=M[M.length-1]||I,P=Q;for(;P.length>2&&/[了啊呀呢吧吗嘛哦啦呗哒]$/.test(P);)P=P.slice(0,-1);let pe=new Set,$=[],q=Array.isArray(t)?t:[],D=!1;for(let a=0;a<q.length;a++){let l=q[a];if(!l||!l.exclusive||!l.match)continue;if(l.match.exec(X)){D=!0;for(let x=0;x<l.expand.length;x++){let u=String(l.expand[x]||"").toLowerCase();(u.length>=2||u.length===1&&u.charCodeAt(0)>127)&&pe.add(u)}break}}if(!D)for(let a=0;a<q.length;a++){let l=q[a];if(!l||l.exclusive||!l.match)continue;let O=l.match.exec(X);if(O&&!(!l.allowNegated&&C(X,O.index))){for(let x=0;x<l.expand.length;x++){let u=String(l.expand[x]||"").toLowerCase();(u.length>=2||u.length===1&&u.charCodeAt(0)>127)&&pe.add(u)}if(Array.isArray(l.branches)&&l.branches.length>1)for(let x=0;x<l.branches.length;x++){let u=l.branches[x];if(Array.isArray(u)&&u.length>0){let b=[];for(let E=0;E<u.length;E++){let N=String(u[E]||"").toLowerCase();(N.length>=2||N.length===1&&N.charCodeAt(0)>127)&&b.push(N)}b.length>0&&$.push(b)}}}}if(!D&&n&&typeof n=="object"&&!Array.isArray(n)){let a=Object.entries(n),l=Math.min(a.length,64);for(let O=0;O<l;O++){let x=String(a[O][0]||"").trim(),u=a[O][1];if(!x||!Array.isArray(u)||u.length===0)continue;let b=x.split("|").map(A=>A.trim().toLowerCase()).filter(Boolean),E=!1;for(let A=0;A<b.length;A++){let Z=b[A];if(!Z)continue;let G=-1;if(B(Z)){let de=Z.length,ue=0;for(;ue<=I.length-de;){let K=I.indexOf(Z,ue);if(K<0)break;let ce=K===0||!W(I.charCodeAt(K-1)),ye=K+de>=I.length||!W(I.charCodeAt(K+de));if(ce&&ye){G=K;break}ue=K+1}}else G=I.indexOf(Z);if(G>=0&&!C(I,G)){E=!0;break}}if(!E)continue;if(u.some(A=>Array.isArray(A))){let A=Math.min(u.length,8);for(let Z=0;Z<A;Z++){let G=u[Z];if(!Array.isArray(G))continue;let de=[],ue=Math.min(G.length,12);for(let K=0;K<ue;K++){let ce=String(G[K]||"").trim().toLowerCase();(ce.length>=2||ce.length===1&&ce.charCodeAt(0)>127)&&(de.push(ce),pe.add(ce))}de.length>0&&$.push(de)}}else{let A=Math.min(u.length,24);for(let Z=0;Z<A;Z++){let G=String(u[Z]||"").trim().toLowerCase();(G.length>=2||G.length===1&&G.charCodeAt(0)>127)&&pe.add(G)}}}}if(!D&&pe.size===0&&(/^(?:not|no|never|don't|dont|doesn't|doesnt|didn't|didnt|isn't|isnt|aren't|arent|ain't|aint|hardly|barely)\s+(?:(?:really|very|so|too|that|quite|pretty|super|even|just|all\s+that|at\s+all)\s+)*(?:good|nice|ok|okay|bad|funny|great|cool|fine|sure|true|right|happy|sad|mad|angry|cute)\b/i.test(I)||/(?:^|[我你他她它咱这那也真都并还])(?:不是|并非)?(?:不怎么|不要|不太|并没有|还没有|还没|没有|没太|不|没|别|勿|非)(?:有|觉得|算|够|是)?(?:太|很|真|挺|蛮)?(?:好笑|搞笑|好玩|开心|高兴|生气|难过|伤心|委屈|破防|急|慌|怕|累|困|啥意思|意思|好|错|赖|稳|行|对|香|妙|可爱)$/.test(P)))return null;let ne=/(?:这样也?|那也?|这也?)?可以(?:[的了]?(?:吗|呢|吧|么)\s*[?？]*|\s*[?？]+)$/i.test(X),ge=ne||!/可以(?:可以)?[的了啊呀哦噢啦呗哒嘛哈捏嘞滴]*$/.test(re),Y=a=>ge&&a==="\u53EF\u4EE5"||ne&&/^(?:这样也?|那也?|这也?)?可以[的了]?$/.test(a),R=new Set,S=a=>{let l=String(a||"").trim();l.length<2||l.length>24||Y(l)||!l.includes(" ")&&(oe.has(l)||k.has(l))||R.add(l)};if(D)I.length>=2&&I.length<=24&&S(I);else{if(I.length>=2&&I.length<=24&&S(I),M.length>=2){let a=[],l=0;for(let E=0;E<M.length;E++){let N=I.indexOf(M[E],l),A=N>=0?N:l;a.push(A),l=A+M[E].length}let O=-1;for(let E=Math.max(0,M.length-5);E<M.length;E++)ee.test(M[E])&&(O=E);if(M.length>=3){let E=a[M.length-3];C(I,E)||S(M.slice(-3).join(" "))}let x=a[M.length-2];O!==M.length-3&&!C(I,x)&&S(M.slice(-2).join(" "));let u=M[M.length-1],b=a[M.length-1];u.length>=2&&O<0&&!C(I,b)&&S(u)}if(P!==Q&&P.length>=2&&P.length<=24){let a=I.lastIndexOf(P);(a<0||!C(I,a))&&S(P)}if(/[^\x00-\x7f]/.test(Q)){let a=/[a-z0-9_]{2,}/g,l;for(;(l=a.exec(Q))!==null;)!oe.has(l[0])&&!C(Q,l.index)&&S(l[0])}}let z=new Set,se=new Set;if(!D&&/[\u4e00-\u9fa5]/.test(P)){let a=Math.max(0,P.length-7),l=P.slice(a),O=l.length;if(O>=3){let x=l.slice(-3),u=a+O-3;/^[\u4e00-\u9fa5]{3}$/.test(x)&&!Y(x)&&!R.has(x)&&!C(P,u)&&z.add(x)}if(O>=2){let x=l.slice(-2),u=a+O-2;/^[\u4e00-\u9fa5]{2}$/.test(x)&&!k.has(x)&&!Y(x)&&!R.has(x)&&!C(P,u)&&z.add(x)}for(let x=0;x<=O-3;x++){let u=l.slice(x,x+3);/^[\u4e00-\u9fa5]{3}$/.test(u)&&!Y(u)&&!R.has(u)&&!z.has(u)&&!C(P,a+x)&&se.add(u)}for(let x=0;x<=O-2;x++){let u=l.slice(x,x+2);/^[\u4e00-\u9fa5]{2}$/.test(u)&&!k.has(u)&&!Y(u)&&!R.has(u)&&!z.has(u)&&!C(P,a+x)&&se.add(u)}}let le="";if(!D&&pe.size===0&&P.length>=2&&P.length<=6){let a=P.slice(-2),l=P.length-2;/^([\u4e00-\u9fa5])\1$/.test(a)&&!y.has(a)&&!C(P,l)&&(le=a[0])}let fe=Array.from(R),ae=Array.from(z),be=Array.from(se),xe=Array.from(pe);if(fe.length===0&&ae.length===0&&be.length===0&&xe.length===0&&!le)return null;let H=[],Ae=24;for(let a=0;a<e.length;a++){let l=e[a];if(l.pendingTag)continue;let O=l._nameL??(l.name||"").toLowerCase(),x=l._kwL??(l.keywords||"").toLowerCase(),u=l._loreL??(l.lore||"").toLowerCase(),b=l._catL??(l.category||"").toLowerCase(),E=0,N=0,A=0,Z=0;for(let he=0;he<fe.length;he++){let J=fe[he],ke=J.includes(" "),Ee=J.length>=3;if(O===J)95>E&&(E=95);else if(p(O,J)){let ve=ke?82:Ee?68:58;ve>E&&(E=ve)}if(p(x,J)){let ve=ke?64:Ee?50:42;ve>N&&(N=ve)}if(u&&p(u,J)){let ve=ke?56:Ee?42:36;ve>A&&(A=ve)}p(b,J)&&18>Z&&(Z=18)}let G=E>0||N>0||A>0,de=0,ue=0,K=0;for(let he=0;he<ae.length;he++){let J=ae[he],ke=J.length>=3;if(p(O,J)){let Ee=ke?52:42;Ee>de&&(de=Ee)}if(p(x,J)){let Ee=ke?38:30;Ee>ue&&(ue=Ee)}if(u&&p(u,J)){let Ee=ke?34:26;Ee>K&&(K=Ee)}}let ce=0;for(let he=0;he<be.length;he++){let J=be[he],ke=J.length>=3;p(O,J)&&(ce+=ke?40:24),p(x,J)&&(ce+=ke?30:18),u&&p(u,J)&&(ce+=ke?26:16)}ce>64&&(ce=64);let ye=0;for(let he=0;he<xe.length;he++){let J=xe[he];R.has(J)&&G||(p(O,J)&&(ye+=28),p(x,J)&&(ye+=24),u&&p(u,J)&&(ye+=24),p(b,J)&&!(Z>0&&R.has(J))&&(ye+=12))}ye>120&&(ye=120);let Ne=E+N+A+Z+de+ue+K+ce+ye;if(Ne>=Ae){let he=null;if($.length>1){he=[];for(let ve=0;ve<$.length;ve++){let pt=$[ve];for(let Ze=0;Ze<pt.length;Ze++){let Qe=pt[Ze];if(p(O,Qe)||p(x,Qe)||u&&p(u,Qe)){he.push(ve);break}}}}let J=l._boost??(l.annotated?18:0)+(l.pinned?14:0)+Math.min(8,l.useCount||0),ke=l.category||"\u65E5\u5E38\u53CD\u5E94",Ee=u?"L:"+ke+":"+u.slice(0,8):"C:"+ke;H.push({score:Ne+J,matchScore:Ne,sticker:l,directHit:G,hitBranches:he,bucket:Ee})}}if(H.length===0&&le)for(let a=0;a<e.length;a++){let l=e[a];if(l.pendingTag)continue;let x=(l._nameL??(l.name||"").toLowerCase()).indexOf(le);if(x<0)continue;let u=x<=2?36:26,b=l._boost??(l.annotated?18:0)+(l.pinned?14:0)+Math.min(8,l.useCount||0),E=l._loreL??(l.lore||"").toLowerCase(),N=l.category||"\u65E5\u5E38\u53CD\u5E94",A=E?"L:"+N+":"+E.slice(0,8):"C:"+N;H.push({score:u+b,matchScore:u,sticker:l,directHit:!1,hitBranches:null,bucket:A})}if(H.sort((a,l)=>l.score-a.score),H.length===0)return null;let _e;if($.length>1&&H.length>1){let a=[],l=new Set,O=new Set,x=b=>{if(a.push(b.sticker),l.add(b.sticker),b.hitBranches)for(let E=0;E<b.hitBranches.length;E++)O.add(b.hitBranches[E])};H[0].directHit&&x(H[0]);let u=[];for(let b=0;b<$.length;b++)if(!O.has(b))for(let E=0;E<H.length;E++){let N=H[E];if(!l.has(N.sticker)&&N.hitBranches&&N.hitBranches.includes(b)){u.push({b,entry:N});break}}u.sort((b,E)=>E.entry.score-b.entry.score);for(let b=0;b<u.length&&a.length<s;b++){let{b:E,entry:N}=u[b];O.has(E)||l.has(N.sticker)||x(N)}for(let b=0;b<H.length&&a.length<s;b++)l.has(H[b].sticker)||x(H[b]);_e=a}else if(H.length>2&&s>2){let a=[H[0].sticker],l=new Set([H[0].sticker]),O=new Set([H[0].bucket]),x=Math.max(Ae,H[0].matchScore*.5);for(let u=1;u<H.length&&a.length<s;u++){let b=H[u];b.matchScore<x||O.has(b.bucket)||(a.push(b.sticker),l.add(b.sticker),O.add(b.bucket))}for(let u=1;u<H.length&&a.length<s;u++){let b=H[u];l.has(b.sticker)||(a.push(b.sticker),l.add(b.sticker))}_e=a}else _e=H.slice(0,s).map(a=>a.sticker);let Te=re||X;if(Te.length>18)if(M.length>=2){let a=M.slice(-2).join(" ");Te=a.length<=18?a:M[M.length-1].slice(0,18)}else Te=Te.slice(-12);return{mode:"phrase",trigger:Te,replaceLen:L.length===1&&i.length<=16?i.length:0,items:_e}}function Ln({mode:r="ipc",baseUrl:e="",token:t="",instanceId:s=""}={}){let n=Ft.map(h=>{let m=[];return h.allowNegated&&m.push("allowNegated: true"),h.exclusive&&m.push("exclusive: true"),Array.isArray(h.branches)&&m.push(`branches: ${JSON.stringify(h.branches)}`),`{ match: ${h.match.toString()}, expand: ${JSON.stringify(h.expand)}${m.length?`, ${m.join(", ")}`:""} }`}).join(`,
      `),o=JSON.stringify(Object.fromEntries(tt.map(h=>[h.key,h.en]))),i=r==="http",d=String(s||(i?"sidecar":"ipc"));return`;(() => {
  try {${i?`
    const HTTP_BASE = ${JSON.stringify(String(e||"").replace(/\/+$/,""))};
    const HTTP_TOKEN = ${JSON.stringify(String(t||""))};
    const INSTANCE_ID = ${JSON.stringify(d)};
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

    const BUBBLE_SIZE_PRESETS = Object.freeze({
      small: Object.freeze({ ai: 96, solo: 84, row: 68, inline: 36 }),
      medium: Object.freeze({ ai: 136, solo: 112, row: 88, inline: 48 }),
      large: Object.freeze({ ai: 168, solo: 140, row: 108, inline: 56 }),
    });
    function applyBubbleSize(sizeKey) {
      const k = sizeKey === 'small' || sizeKey === 'large' ? sizeKey : 'medium';
      const p = BUBBLE_SIZE_PRESETS[k];
      const rootStyle = document.documentElement?.style;
      if (!rootStyle || typeof rootStyle.setProperty !== 'function') return;
      rootStyle.setProperty('--agy-stk-ai', p.ai + 'px');
      rootStyle.setProperty('--agy-stk-solo', p.solo + 'px');
      rootStyle.setProperty('--agy-stk-row', p.row + 'px');
      rootStyle.setProperty('--agy-stk-inline', p.inline + 'px');
    }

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
          applyBubbleSize(prefs.bubbleSize);
          customAliases =
            prefs.customAliases && typeof prefs.customAliases === 'object' && !Array.isArray(prefs.customAliases)
              ? prefs.customAliases
              : {};
        } else {
          applyBubbleSize('medium');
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
})();`}function jt({baseUrl:r,token:e,instanceId:t}={}){return Ln({mode:"http",baseUrl:r,token:e,instanceId:t})}import dt from"node:crypto";import $t from"node:fs";import On from"node:http";import In from"node:net";import Nn from"node:os";import $e from"node:path";var Mn=/^(?:127\.0\.0\.1|localhost|::1|\[::1\])$/i,Pn=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?(?:\/|$)/i,Bn=/^ws:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?\//i,ut=8*1024*1024,Dn=4*1024*1024;function Fn(r){return Mn.test(String(r||"").trim())}function ft(r=process.platform,e=process.env,t=Nn.homedir()){if(e?.AGY_DEVTOOLS_PORT_FILE)return $e.resolve(e.AGY_DEVTOOLS_PORT_FILE);if(r==="win32"){let n=e?.APPDATA||$e.join(t,"AppData","Roaming");return $e.join(n,"Antigravity","DevToolsActivePort")}if(r==="darwin")return $e.join(t,"Library","Application Support","Antigravity","DevToolsActivePort");let s=e?.XDG_CONFIG_HOME||$e.join(t,".config");return $e.join(s,"Antigravity","DevToolsActivePort")}function Ut({portFile:r=ft(),env:e=process.env}={}){let t=Number.parseInt(String(e?.AGY_CDP_PORT||""),10);if(Number.isInteger(t)&&t>0&&t<=65535)return{port:t,source:"env:AGY_CDP_PORT",portFile:r};try{if(!$t.existsSync(r))return{port:null,source:"missing",portFile:r};let s=$t.readFileSync(r,"utf8").split(/\r?\n/,1)[0].trim(),n=Number.parseInt(s,10);if(Number.isInteger(n)&&n>0&&n<=65535)return{port:n,source:"DevToolsActivePort",portFile:r}}catch{}return{port:null,source:"invalid",portFile:r}}function zt(r,{timeoutMs:e=2e3}={}){return new Promise((t,s)=>{let n=!1,o=null,i=(c,h)=>{if(!n)if(n=!0,clearTimeout(d),c){try{o?.destroy()}catch{}s(c)}else t(h)},d=setTimeout(()=>i(new Error("CDP /json/list timed out")),e);o=On.get({host:"127.0.0.1",port:r,path:"/json/list"},c=>{if(c.statusCode!==200)return c.resume(),i(new Error(`CDP /json/list returned HTTP ${c.statusCode}`));let h=[],m=0,w=!1;c.on("data",f=>{if(m+=f.length,m>Dn)return c.destroy(),i(new Error("CDP /json/list exceeded 4 MiB limit"));h.push(f)}),c.on("aborted",()=>i(new Error("CDP /json/list response aborted"))),c.on("error",f=>i(f)),c.on("end",()=>{w=!0;try{let f=JSON.parse(Buffer.concat(h).toString("utf8"));i(null,Array.isArray(f)?f:[])}catch(f){i(f)}}),c.on("close",()=>{w||i(new Error("CDP /json/list connection closed prematurely"))})}),o.on("error",c=>i(c))})}function Ht(r){return Array.isArray(r)?r.filter(e=>{if(!e||e.type!=="page")return!1;let t=String(e.webSocketDebuggerUrl||""),s=String(e.url||""),n=String(e.title||"");return!(!Bn.test(t)||!Pn.test(s)||/devtools|chrome-extension|about:blank/i.test(s)||/agy stickers studio|mcp-app/i.test(n)||/\/studio\.html/i.test(s))}):[]}function lt(r,e=1){let t=r.length,s=dt.randomBytes(4),n;t<126?(n=Buffer.alloc(6),n[0]=128|e,n[1]=128|t,s.copy(n,2)):t<65536?(n=Buffer.alloc(8),n[0]=128|e,n[1]=254,n.writeUInt16BE(t,2),s.copy(n,4)):(n=Buffer.alloc(14),n[0]=128|e,n[1]=255,n.writeBigUInt64BE(BigInt(t),2),s.copy(n,10));let o=Buffer.allocUnsafe(t);for(let i=0;i<t;i++)o[i]=r[i]^s[i&3];return Buffer.concat([n,o])}function Rn(r){if(r.length<2)return null;let e=!!(r[0]&128),t=r[0]&15,s=!!(r[1]&128),n=r[1]&127,o=2;if(n===126){if(r.length<4)return null;n=r.readUInt16BE(2),o=4}else if(n===127){if(r.length<10)return null;n=Number(r.readBigUInt64BE(2)),o=10}if(!Number.isSafeInteger(n)||n>ut)throw new Error("CDP WebSocket frame exceeded 8 MiB limit");let i=s?4:0;if(r.length<o+i+n)return null;let d=Buffer.from(r.subarray(o+i,o+i+n));if(s){let c=r.subarray(o,o+4);for(let h=0;h<d.length;h++)d[h]^=c[h&3]}return{fin:e,opcode:t,payload:d,remaining:r.subarray(o+i+n)}}function Gt(r,e,{timeoutMs:t=4e3}={}){return new Promise((s,n)=>{let o;try{o=new URL(String(r||""))}catch{return n(new Error("Invalid CDP WebSocket URL"))}if(o.protocol!=="ws:"||!Fn(o.hostname))return n(new Error("Refusing non-loopback CDP WebSocket endpoint"));let i=Number(o.port||80),d=o.hostname==="::1"||o.hostname==="[::1]"?"::1":o.hostname,c=(o.pathname||"/")+(o.search||""),h=dt.randomBytes(16).toString("base64"),m=dt.createHash("sha1").update(h+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64"),w=!1,f=!1,g=Buffer.alloc(0),_=[],W=0,B=!1,V=1,p=new Map,T=In.connect({host:d,port:i}),U=setTimeout(()=>C(new Error("CDP session timed out")),t),ee=k=>{for(let{reject:y}of p.values())y(k);p.clear()},C=(k,y)=>{if(!w){w=!0,clearTimeout(U),k&&ee(k);try{f&&!T.destroyed&&T.write(lt(Buffer.alloc(0),8))}catch{}try{T.destroy()}catch{}k?n(k):s(y)}},oe=(k,y={})=>new Promise((j,L)=>{if(w||!f)return L(new Error("CDP session is not open"));let X=V++;p.set(X,{resolve:j,reject:L});let re=JSON.stringify({id:X,method:k,params:y});try{T.write(lt(Buffer.from(re,"utf8"),1))}catch(I){p.delete(X),L(I)}});T.on("error",k=>C(k)),T.on("close",()=>{w||C(new Error("CDP WebSocket closed before completion"))}),T.on("connect",()=>{let k=[`GET ${c} HTTP/1.1`,`Host: ${o.host}`,"Upgrade: websocket","Connection: Upgrade",`Sec-WebSocket-Key: ${h}`,"Sec-WebSocket-Version: 13","",""].join(`\r
`);T.write(k)}),T.on("data",k=>{if(g=Buffer.concat([g,k]),g.length>ut)return C(new Error("CDP WebSocket receive buffer exceeded 8 MiB limit"));if(!f){let y=g.indexOf(`\r
\r
`);if(y<0)return;let j=g.subarray(0,y).toString("utf8");if(g=g.subarray(y+4),!/^HTTP\/1\.1 101\b/i.test(j))return C(new Error(`CDP WebSocket upgrade failed: ${j.split(`\r
`,1)[0]}`));let L=j.match(/^sec-websocket-accept:\s*([^\r\n]+)/im);if(!L||L[1].trim()!==m)return C(new Error("CDP WebSocket Sec-WebSocket-Accept mismatch"));f=!0,Promise.resolve().then(()=>e(oe)).then(X=>C(null,X)).catch(X=>C(X))}for(;!w;){let y;try{y=Rn(g)}catch(L){return C(L)}if(!y)break;if(g=y.remaining,y.opcode===9){T.write(lt(y.payload,10));continue}if(y.opcode===10)continue;if(y.opcode===8)return C(new Error("CDP WebSocket closed by target"));if(y.opcode===0){if(!B)return C(new Error("Unexpected WebSocket continuation frame"))}else if(y.opcode===1||y.opcode===2){if(B)return C(new Error("Interleaved WebSocket data frame inside fragmented message"));B=!y.fin}else return C(new Error(`Unsupported WebSocket opcode: ${y.opcode}`));if(W+=y.payload.length,W>ut)return C(new Error("CDP WebSocket message exceeded 8 MiB cumulative limit"));if(_.push(y.payload),!y.fin)continue;let j=Buffer.concat(_).toString("utf8");_=[],W=0,B=!1;try{let L=JSON.parse(j);if(L&&typeof L.id=="number"&&p.has(L.id)){let X=p.get(L.id);p.delete(L.id),L.error?X.reject(new Error(L.error.message||"CDP error")):X.resolve(L.result)}}catch{}}})})}var Kt={png:"image/png",jpg:"image/jpeg",gif:"image/gif",webp:"image/webp"},$n=/^https?:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d+)?$/i,Un=48*1024*1024,zn=512,Hn=64*1024,Wt=15e3;function qt(r){if(!Number.isInteger(r)||r<=0)return!1;try{return process.kill(r,0),!0}catch(e){return e?.code==="EPERM"}}function Gn(r){try{Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,r)}catch{}}function Kn(r,e){let t=Buffer.from(e,"utf8"),s=0;for(;s<t.length;){let n=ie.writeSync(r,t,s,t.length-s);if(!n||n<=0){let o=new Error("Short write on lock file");throw o.code="ESHORTWRITE",o}s+=n}}function Wn(r,e){let t=Buffer.from(String(r||""),"utf8"),s=Buffer.from(String(e||""),"utf8");return t.length===0||t.length!==s.length?!1:Xe.timingSafeEqual(t,s)}function Vt(r,e=Hn){return new Promise((t,s)=>{let n=[],o=0;r.on("data",i=>{if(o+=i.length,o>e){r.destroy(),s(new Error("Payload too large"));return}n.push(i)}),r.on("end",()=>{try{let i=Buffer.concat(n).toString("utf8").trim();t(i?JSON.parse(i):{})}catch{s(new Error("Invalid JSON body"))}}),r.on("error",s)})}function Je(r){try{let e=new URL(String(r||""));return $n.test(e.origin)?e.origin:""}catch{return""}}function me(r,e,t,s=""){let n={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff",Vary:"Origin"};if(s&&(n["Access-Control-Allow-Origin"]=s,n["Access-Control-Allow-Headers"]="Content-Type, X-Agy-Stickers-Token",n["Access-Control-Allow-Methods"]="GET, POST, OPTIONS"),r.writeHead(e,n),e===204)return r.end();r.end(JSON.stringify(t))}var ht=class{constructor({dataDir:e,portFile:t=ft(),env:s=process.env,cdpSession:n=Gt,listTargets:o=zt,allowedOrigins:i=[]}={}){this.dataDir=ct(e),this.indexPath=Ye.join(this.dataDir,"library.json"),this.mediaDir=Ye.join(this.dataDir,"media"),this.leasePath=Ye.join(this.dataDir,".sidecar-lease.json"),this.portFile=t,this.env=s,this.cdpSession=n,this.listTargets=o,this.instanceId=Xe.randomBytes(12).toString("hex"),this.token=Xe.randomBytes(24).toString("hex"),this.allowedOrigins=new Set;for(let d of i||[]){let c=Je(d);c&&this.allowedOrigins.add(c)}this.server=null,this.port=0,this.baseUrl="",this.pollTimer=null,this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0",valid:!1},this._mediaLru=new Map,this._mediaLruBytes=0}_ensureLibraryCache(){try{let e=ie.statSync(this.indexPath);if(this._libCache.valid&&this._libCache.mtimeMs===e.mtimeMs&&this._libCache.size===e.size)return this._libCache;let t=JSON.parse(ie.readFileSync(this.indexPath,"utf8"));if(!t||typeof t!="object"||!Array.isArray(t.stickers))return this._libCache.valid?this._libCache:null;let s=t.stickers.map(i=>({id:i.id,name:i.name,category:i.category||"\u65E5\u5E38\u53CD\u5E94",keywords:i.keywords||"",lore:i.lore||"",ext:i.ext,hash:i.hash,animated:!!i.animated,annotated:!!i.annotated,pendingTag:!!i.pendingTag,pinned:!!i.pinned,useCount:Number(i.useCount||0)})),n=t&&typeof t.prefs=="object"&&t.prefs?t.prefs:{},o={...n,customAliases:n.customAliases&&typeof n.customAliases=="object"&&!Array.isArray(n.customAliases)?n.customAliases:{}};return this._libCache={mtimeMs:e.mtimeMs,size:e.size,list:s,prefs:o,sig:`${e.mtimeMs}:${e.size}`,valid:!0},this._libCache}catch(e){return e?.code==="ENOENT"?(this._libCache={mtimeMs:-1,size:-1,list:[],prefs:{},sig:"0:0",valid:!0},this._libCache):this._libCache.valid?this._libCache:null}}_readMediaUrl(e,t){if(!/^[a-f0-9]{64}$/.test(e)||!Object.hasOwn(Kt,t))return null;let s=`${e}.${t}`,n=this._mediaLru.get(s);if(n)return this._mediaLru.delete(s),this._mediaLru.set(s,n),n;let o=Ye.join(this.mediaDir,s);if(!ie.existsSync(o))return null;let i=`data:${Kt[t]};base64,${ie.readFileSync(o).toString("base64")}`;if(i.length<4*1024*1024){for(;(this._mediaLruBytes+i.length>Un||this._mediaLru.size>=zn)&&this._mediaLru.size>0;){let d=this._mediaLru.keys().next().value,c=this._mediaLru.get(d);this._mediaLru.delete(d),this._mediaLruBytes-=c?c.length:0}this._mediaLru.set(s,i),this._mediaLruBytes+=i.length}return i}async _handleRequest(e,t){let s=String(e.headers.origin||""),n="";if(s){let c=Je(s);if(!c||!this.allowedOrigins.has(c))return me(t,403,{error:"Forbidden origin"});n=c}if(e.method==="OPTIONS")return me(t,204,{},n);let o=e.headers["x-agy-stickers-token"];if(!Wn(o,this.token))return me(t,401,{error:"Unauthorized"},n);let i;try{i=new URL(e.url||"/",`http://127.0.0.1:${this.port||1}`)}catch{return me(t,400,{error:"Bad request URL"},n)}let d=i.pathname;if(e.method==="GET"&&d==="/api/health")return me(t,200,{ok:!0,mode:"sidecar",version:gt,instanceId:this.instanceId},n);if(e.method==="GET"&&d==="/api/version"){let c=this._ensureLibraryCache();return c?me(t,200,{sig:c.sig},n):me(t,503,{error:"Library temporarily unavailable"},n)}if(e.method==="GET"&&d==="/api/list"){let c=this._ensureLibraryCache();return c?me(t,200,c.list,n):me(t,503,{error:"Library temporarily unavailable"},n)}if(e.method==="GET"&&d==="/api/prefs"){let c=this._ensureLibraryCache();return c?me(t,200,c.prefs,n):me(t,503,{error:"Library temporarily unavailable"},n)}if(e.method==="GET"&&d==="/api/media"){let c=String(i.searchParams.get("hash")||""),h=String(i.searchParams.get("ext")||""),m=this._readMediaUrl(c,h);return m?me(t,200,{url:m},n):me(t,404,{error:"Not found"},n)}if(e.method==="POST"&&d==="/api/media-batch")try{let c=await Vt(e),h={};for(let m of Array.isArray(c?.items)?c.items.slice(0,32):[]){let w=String(m?.hash||""),f=String(m?.ext||""),g=this._readMediaUrl(w,f);g&&(h[`${w}.${f}`]=g)}return me(t,200,h,n)}catch(c){return me(t,400,{error:c.message},n)}if(e.method==="POST"&&d==="/api/pin")try{let c=await Vt(e),h=new Ve(this.dataDir,{createDirs:!1}),m=c?.id||c?.name;if(!m)return me(t,400,{error:"Missing id or name"},n);let w=h.togglePin(String(m));return this._libCache.mtimeMs=-1,me(t,200,{pinned:!!w?.pinned},n)}catch(c){return me(t,400,{error:c.message},n)}return me(t,404,{error:"Not found"},n)}start(){return this.server?Promise.resolve({port:this.port,baseUrl:this.baseUrl}):new Promise((e,t)=>{let s=jn.createServer((n,o)=>{this._handleRequest(n,o).catch(()=>{o.headersSent||me(o,500,{error:"Internal server error"})})});s.once("error",t),s.listen(0,"127.0.0.1",()=>{let n=s.address();this.server=s,this.port=typeof n=="object"&&n?n.port:0,this.baseUrl=`http://127.0.0.1:${this.port}`,e({port:this.port,baseUrl:this.baseUrl})})})}_readLeaseStrict(){let e="";try{e=ie.readFileSync(this.leasePath,"utf8")}catch(t){return t?.code==="ENOENT"?{status:"missing"}:{status:"io_error",code:t?.code||"EIO"}}try{let t=JSON.parse(e);return!t||typeof t!="object"||Array.isArray(t)?{status:"corrupt"}:{status:"ok",lease:t}}catch{return{status:"corrupt"}}}_withLeaseGcLock(e,{maxRetries:t=3,retryMs:s=25}={}){let n=`${this.leasePath}.gc`;for(let o=0;o<=t;o++){let i=`${process.pid}-${Date.now()}-${Xe.randomBytes(3).toString("hex")}`,d=null;try{d=ie.openSync(n,"wx");try{Kn(d,`${process.pid}
${Date.now()}
${i}
`)}catch{try{ie.closeSync(d)}catch{}d=null;try{ie.unlinkSync(n)}catch{}return{acquired:!1,value:void 0}}try{return{acquired:!0,value:e()}}finally{if(d!==null){try{ie.closeSync(d)}catch{}d=null;try{ie.readFileSync(n,"utf8").includes(i)&&ie.unlinkSync(n)}catch{}}}}catch(c){if(c?.code==="EEXIST"){try{let h=ie.statSync(n),m=Date.now()-h.mtimeMs,w="",f=!1;try{w=ie.readFileSync(n,"utf8"),f=!0}catch{}if(f){let g=w.indexOf(`
`),_=(g>=0?w.slice(0,g):w).replace(/\r$/,""),W=/^\d+$/.test(_)?Number.parseInt(_,10):0;if(!qt(W)&&m>5e3||m>3e4||m<-5e3){let B=ie.statSync(n),V=ie.readFileSync(n,"utf8");B.ino===h.ino&&V===w&&ie.unlinkSync(n)}}else(m>3e4||m<-5e3)&&ie.unlinkSync(n)}catch{}if(o<t){Gn(s);continue}return{acquired:!1,value:void 0}}return{acquired:!1,value:void 0}}}return{acquired:!1,value:void 0}}_holdsLease(){let e=this._readLeaseStrict();return e.status!=="ok"?!1:e.lease.instanceId===this.instanceId&&Date.now()-Number(e.lease.ts||0)<Wt}_claimOrRenewLease(){try{ie.mkdirSync(this.dataDir,{recursive:!0})}catch{return!1}let e=this._withLeaseGcLock(()=>{let t=Date.now(),s=JSON.stringify({instanceId:this.instanceId,pid:process.pid,ts:t}),n=this._readLeaseStrict();if(n.status==="io_error")return!1;if(n.status==="corrupt"){try{let o=t-ie.statSync(this.leasePath).mtimeMs;if(!(o>3e3||o<-3e3))return!1}catch{return!1}try{return Se(this.leasePath,s),!0}catch{return!1}}if(n.status==="ok"){if(n.lease.instanceId===this.instanceId)try{return Se(this.leasePath,s),!0}catch{return!1}if(n.lease.instanceId&&t-Number(n.lease.ts||0)<Wt&&qt(Number(n.lease.pid)))return!1}try{return Se(this.leasePath,s),!0}catch{return!1}});return!!(e.acquired&&e.value)}_releaseLease(){this._withLeaseGcLock(()=>{try{let e=ie.statSync(this.leasePath),t=ie.readFileSync(this.leasePath,"utf8"),s=JSON.parse(t);if(s&&typeof s=="object"&&s.instanceId===this.instanceId){let n=ie.statSync(this.leasePath),o=ie.readFileSync(this.leasePath,"utf8");n.ino===e.ino&&o===t&&ie.unlinkSync(this.leasePath)}}catch{}},{maxRetries:3,retryMs:20})}async syncOnce(){if(this.server||await this.start(),!this._claimOrRenewLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let{port:e,source:t}=Ut({portFile:this.portFile,env:this.env});if(!e)return{connected:!1,port:null,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let s;try{s=await this.listTargets(e)}catch{return{connected:!1,port:e,source:t,totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0}}if(!this._holdsLease())return{connected:!0,port:null,source:"lease_busy",totalPages:0,mountedNow:0,alreadyMounted:0,skipped:0};let n=Ht(s),o=0,i=0,d=0,c=`(() => ({
      domTag: document.documentElement?.getAttribute?.('data-agy-stickers-overlay') || '',
      domReady: document.readyState !== 'loading',
      origin: location.origin,
      isAntigravity: Boolean(
        document.querySelector('.agy-composer-footer, .agy-sheet')
      )
    }))()`,h=jt({baseUrl:this.baseUrl,token:this.token,instanceId:this.instanceId});for(let m of n){let w=Je(m.url);if(!w){d++;continue}try{let f=await this.cdpSession(m.webSocketDebuggerUrl,async g=>{let W=(await g("Page.getFrameTree",{}))?.frameTree?.frame,B=W?.id,V=Je(W?.url||m.url);if(!B||V!==w)return"skipped";let p=j=>!j||!j.domReady||!j.isAntigravity||j.origin!==w?"skipped":j.domTag==="ipc"||j.domTag===`sidecar:${this.instanceId}`?"already":"mount",T=await g("Runtime.evaluate",{expression:c,returnByValue:!0,awaitPromise:!1}),U=p(T?.result?.value);if(U!=="mount")return U;let C=(await g("Page.createIsolatedWorld",{frameId:B,worldName:"agy-stickers-isolated",grantUniveralAccess:!1}))?.executionContextId;if(typeof C!="number")return"skipped";let oe=await g("Runtime.evaluate",{contextId:C,expression:c,returnByValue:!0,awaitPromise:!1}),k=p(oe?.result?.value);return k!=="mount"?k:!this._holdsLease()||(this.allowedOrigins.add(w),(await g("Runtime.evaluate",{contextId:C,expression:h,returnByValue:!0,awaitPromise:!1}))?.exceptionDetails)?"skipped":"mounted"});f==="mounted"?o++:f==="already"?i++:d++}catch{d++}}return{connected:!0,port:e,source:t,totalPages:n.length,mountedNow:o,alreadyMounted:i,skipped:d}}startPolling(e=3e3){if(this.pollTimer)return;let t=!1,s=async()=>{if(!t){t=!0;try{await this.syncOnce()}catch{}finally{t=!1}}};s(),this.pollTimer=setInterval(s,Math.max(1e3,Number(e)||3e3)),typeof this.pollTimer.unref=="function"&&this.pollTimer.unref()}async stop(){if(this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null),this._releaseLease(),this.server){let e=this.server;this.server=null,await new Promise(t=>e.close(()=>t()))}}};if(vt(import.meta.url)){let r=process.argv.includes("--once"),e=new ht;e.start().then(async()=>{if(r){let s=await e.syncOnce();console.log(JSON.stringify(s,null,2)),await e.stop();return}e.startPolling(3e3);let t=async()=>{await e.stop(),process.exit(0)};process.on("SIGINT",t),process.on("SIGTERM",t)}).catch(t=>{console.error(`[AGY Stickers Sidecar Error] ${t.message}`),process.exit(1)})}export{ht as SidecarController};
