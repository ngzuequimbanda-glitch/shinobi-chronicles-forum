import {formattedUpdateCode} from './request-format.js';
import {alphaStatusProblems} from './alpha-status.js';
import {UPDATE_LABELS,updateValue} from './update-fields.js';
import {cleanSheet,encodeSheet,decodeSheet} from './transport.js';
import {storeForumRecord,loadForumRecord,forumStorageBytes,FORUM_SAFE_BYTES} from './forum-records.js';
const UPDATE_KEYS=['alphaStatus','bonds','name','age','village','theme','customColor','portraitIcon','heritage','heirVertente','cycle','clan','path','affinities','archetype','prophecy','hidden','portrait','quote','grade','attrs','talents','status','willpowerAuto','spent','fame','internal','external','profession','skills','disciplines','defects','innates','purchased','flaws','vertentes','jutsus','history','notes','earned','usedCoins','coins','extraAttr','extraTalent','extraStatus','extraPV','bonus','approvedLevel','rps','approvalNotes','dual','ryous','inventory'];
export function sheetChanges(base,proposed){let a=cleanSheet(base),b=cleanSheet(proposed);return UPDATE_KEYS.filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])).map(key=>({key,before:a[key],after:b[key]}));}
export function sheetRevision(raw){let s=cleanSheet(raw);s.forumPost=0;return encodeSheet(s);}
export function cleanUpdate(raw){if(!raw||raw.version!==1||!/^[a-zA-Z0-9-]{8,80}$/.test(raw.id))throw Error('Solicitação inválida.');let post=Number(raw.post);if(!Number.isSafeInteger(post)||post<1)throw Error('Ficha não vinculada.');let base=decodeSheet(raw.base),proposed=decodeSheet(raw.proposed),reason=String(raw.reason||'').trim().slice(0,6000),proofs=[...new Set((Array.isArray(raw.proofs)?raw.proofs:[]).map(x=>{const input = String(x).replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '').trim();
    const candidate = /^nsc-rpg\.forumeiros\.com(?:[/?#]|$)/i.test(input)
      ? 'https://' + input
      : input;
    let url;
    try {
      url = new URL(candidate);
    } catch {
      throw Error('Comprovante inválido. Cole o endereço completo do tópico, começando com https://. Use um link por linha.');
    }
    if (url.protocol !== 'https:' || url.username || url.password) {
      throw Error('Comprovantes devem ser links HTTPS.');
    }
    return url.href;}))].slice(0,20);const problems=alphaStatusProblems(proposed);if(problems.length)throw Error(problems.join(' '));if(!reason||!proofs.length)throw Error('Informe o motivo e pelo menos um comprovante.');if(!sheetChanges(base,proposed).length)throw Error('Não há alterações para solicitar.');return {version:1,id:raw.id,post,base:encodeSheet(base),proposed:encodeSheet(proposed),reason,proofs,created:String(raw.created||'').slice(0,40)};}
export function packUpdate(raw){return btoa(Array.from(new TextEncoder().encode(JSON.stringify(cleanUpdate(raw))),b=>String.fromCharCode(b)).join(''));}
export function unpackUpdate(text){if(typeof text!=='string'||text.length>2500000)throw Error('Solicitação muito grande.');return cleanUpdate(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(text),c=>c.charCodeAt(0)))));}
export async function packForumUpdate(raw){
 const request=cleanUpdate(raw);
 // Compress the original JSON, before the two sheets are encoded separately.
 const data=JSON.stringify({...request,base:decodeSheet(request.base),proposed:decodeSheet(request.proposed)});
 const stream=new Blob([data]).stream().pipeThrough(new CompressionStream('gzip'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 const packed=btoa(Array.from(bytes,byte=>String.fromCharCode(byte)).join(''));
 return storeForumRecord('update',packed);
}
export async function unpackForumUpdate(text){
 if(typeof text!=='string'||text.length>2500000)throw Error('Solicitação muito grande.');
 if(text.startsWith('R2'))return unpackForumUpdate(await loadForumRecord('update',text));
 if(!text.startsWith('H4sI'))return unpackUpdate(text);
 const bytes=Uint8Array.from(atob(text),char=>char.charCodeAt(0));
 const reader=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
 const decoder=new TextDecoder();
 let length=0,data='';
 for(;;){
  const {value,done}=await reader.read();
  if(done)break;
  length+=value.length;
  if(length>2500000){await reader.cancel();throw Error('Solicitação muito grande.');}
  data+=decoder.decode(value,{stream:true});
 }
 const request=JSON.parse(data+decoder.decode());
 return cleanUpdate({...request,base:encodeSheet(request.base),proposed:encodeSheet(request.proposed)});
}
export function applyUpdate(current,raw,decision,reviewer,requestUrl,note='',time=new Date().toISOString()){
 let r=cleanUpdate(raw),s=cleanSheet(current);if(!['approved','rejected','correction'].includes(decision))throw Error('Decisão inválida.');if(!reviewer?.trim())throw Error('Avaliador não identificado.');
 if(s.audit.some(x=>x.id===r.id||x.request===requestUrl))throw Error('Este pedido já recebeu uma decisão.');
 if(sheetRevision(s)!==sheetRevision(decodeSheet(r.base)))throw Error('A ficha mudou desde este pedido. Peça uma nova solicitação usando a ficha atual.');
 if(decision!=='approved'&&!note.trim())throw Error('Explique a recusa ou a correção solicitada.');
 let result=cleanSheet(s);if(decision==='approved'){let proposed=decodeSheet(r.proposed);for(let k of UPDATE_KEYS)result[k]=proposed[k];}
 result.forumPost=r.post;result.audit=[...s.audit,{id:r.id,request:requestUrl,decision,reviewer:reviewer.slice(0,120),time,note:note.slice(0,6000),proofs:r.proofs,changes:sheetChanges(s,decodeSheet(r.proposed)).map(x=>x.key)}];return result;
}
export function updateCode(raw,packed){const r=cleanUpdate(raw),a=decodeSheet(r.base),b=decodeSheet(r.proposed),code=formattedUpdateCode(r,a.name,sheetChanges(a,b),packed??packUpdate(r));if(forumStorageBytes(code)>FORUM_SAFE_BYTES)throw Error('O pedido excede o espaço seguro. Reabra a revisão para guardar os dados completos antes de enviar. O rascunho permanece salvo.');return code;}
