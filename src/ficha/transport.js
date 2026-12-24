import {cleanBonds} from './bonds-model.js';
import {cleanInventory} from './bag-model.js';
import {fresh,CYCLES,VILLAGES,VERTENTES} from './rules.js';
import {bbcode} from './export.js';
import {writeBBCodeV2,readBBCodeV2} from './bbcode-v2.js';
import {FORUM_SAFE_BYTES,forumStorageBytes,compressRecord,storeForumRecord,loadForumRecord} from './forum-records.js';
export function cleanSheet(raw){if(!raw||raw.version!==1)throw Error('Ficha incompatível');let s=fresh();for(let k of Object.keys(s)){if(typeof s[k]==='string'&&typeof raw[k]==='string')s[k]=raw[k].slice(0,80000);if(typeof s[k]==='number'&&Number.isFinite(raw[k]))s[k]=Math.max(0,Math.floor(raw[k]));}s.heritage=s.heritage==='heir'?'heir':'';s.portraitIcon=s.portraitIcon.trim().replace(/^https:\/\/2img\.net\/i\.imgur\.com\//,'https://i.imgur.com/');if(s.portraitIcon){let u;try{u=new URL(s.portraitIcon)}catch{throw Error('Informe uma URL HTTPS válida para o ícone do cabeçalho.')}if(u.protocol!=='https:'||u.username||u.password)throw Error('Informe uma URL HTTPS válida para o ícone do cabeçalho.');s.portraitIcon=u.href;}s.portrait=s.portrait.replace(/^https:\/\/2img\.net\/i\.imgur\.com\//,'https://i.imgur.com/');s.willpowerAuto=raw.willpowerAuto===1?1:0;if(!CYCLES[s.cycle]||!VILLAGES[s.village])throw Error('Origem inválida');if(!VILLAGES[s.theme])s.theme='konoha';s.customColor=/^#[0-9a-f]{6}$/i.test(s.customColor)?s.customColor.toUpperCase():'';s.approvedLevel=Math.min(5,s.approvedLevel);s.fame=Math.min(50,s.fame);s.internal=Math.min(100,s.internal);s.external=Math.min(100,s.external);s.dual=raw.dual===true;s.ryous=Math.min(999999999999,s.ryous);s.inventory=cleanInventory(raw.inventory);s.bonds=cleanBonds(raw.bonds);s.audit=(Array.isArray(raw.audit)?raw.audit:[]).filter(x=>x&&typeof x==='object'&&['approved','rejected','correction'].includes(x.decision)).slice(-500).map(x=>({id:String(x.id||'').slice(0,80),request:String(x.request||'').slice(0,500),decision:x.decision,reviewer:String(x.reviewer||'').slice(0,120),time:String(x.time||'').slice(0,40),note:String(x.note||'').slice(0,6000),proofs:(Array.isArray(x.proofs)?x.proofs:[]).map(String).slice(0,20),changes:(Array.isArray(x.changes)?x.changes:[]).map(String).slice(0,60)}));for(let [k,len,max] of [['attrs',10,Number.MAX_SAFE_INTEGER],['talents',3,5],['alphaStatus',4,1000000],['status',4,1000000],['spent',4,1000000],['bonus',4,1000000],['coins',7,1000000],['rps',6,10000]])if(Array.isArray(raw[k])&&raw[k].length===len)s[k]=raw[k].map(x=>Math.min(max,Math.max(0,Math.floor(Number(x)||0))));s.vertentes=(Array.isArray(raw.vertentes)?raw.vertentes:[]).filter(v=>v&&Object.hasOwn(VERTENTES,v.name)).slice(0,60).map(v=>({name:v.name,free:v.free===true,...(v.origin==='Clã Sarutobi'?{origin:v.origin}:{})}));s.jutsus=(Array.isArray(raw.jutsus)?raw.jutsus:[]).filter(x=>x&&typeof x==='object').slice(0,300).map(x=>{let j={};for(let k of ['name','art','type','range','seals','cost','cd','requirements','source','description'])j[k]=String(x[k]||'').slice(0,50000);j.rank=['E','D','C','B','A','S','—'].includes(x.rank)?x.rank:'E';return j;});for(let k of ['innates','purchased','flaws'])s[k]=(Array.isArray(raw[k])?raw[k]:[]).filter(x=>x&&typeof x==='object').slice(0,50).map(x=>({name:String(x.name||'').slice(0,120),level:Math.max(1,Math.min(2,Number(x.level)||1)),origin:String(x.origin||'').slice(0,300),notes:String(x.notes||'').slice(0,5000),extra:x.extra===true}));return s;}
export function encodeSheet(s){let bytes=new TextEncoder().encode(JSON.stringify(cleanSheet(s)));return btoa(Array.from(bytes,b=>String.fromCharCode(b)).join(''));}
export function decodeSheet(s){if(typeof s!=='string'||s.length>1800000)throw Error('Ficha muito grande');return cleanSheet(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)))));}
export function forumCode(s){return writeBBCodeV2(cleanSheet(s));}
export async function prepareForumSheet(raw){
 const s=cleanSheet(raw);
 const packed=await compressRecord(s);
 const summary='[b]Ficha de '+s.name.replace(/[\[\]]/g,'').slice(0,200)+'[/b]\nFicha completa disponível no painel interativo. Para alterar, use o criador ou a análise da equipe.\n\n[code]SC_FICHA_V1:';
 return summary+await storeForumRecord('sheet',packed)+'[/code]';
}
export function legacyForumCode(s){return bbcode(s)+'\n\n[code]SC_FICHA_V1:'+encodeSheet(s)+'[/code]';}
export async function readForumSheet(input){
 const text=typeof input==='string'?input:input?.textContent||'';
 if(text.includes('SC_FICHA_V2'))return cleanSheet(readBBCodeV2(input));
 const match=text.match(/SC_FICHA_V1:([A-Za-z0-9+/=]+)/);
 if(!match)throw Error('Ficha V1 ou V2 não encontrada.');
 if(match[1].startsWith('R2'))return readForumSheet('SC_FICHA_V1:'+await loadForumRecord('sheet',match[1]));
 if(!match[1].startsWith('H4sI'))return decodeSheet(match[1]);
 const bytes=Uint8Array.from(atob(match[1]),c=>c.charCodeAt(0));
 const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();let length=0,parts=[],decoder=new TextDecoder();
 for(;;){const {value,done}=await reader.read();if(done)break;length+=value.length;if(length>1350000){await reader.cancel();throw Error('Ficha muito grande.');}parts.push(decoder.decode(value,{stream:true}));}
 return cleanSheet(JSON.parse(parts.join('')+decoder.decode()));
}
