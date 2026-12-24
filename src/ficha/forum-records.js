export const RECORD_ORIGIN='https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site';
export const FORUM_SAFE_BYTES=60000;
export const forumBytes=text=>new TextEncoder().encode(text.replace(/\r\n?|\n/g,'\r\n')).length;
// Native BBCode is expanded by Forumotion before its storage limit is checked.
// Reserve per-tag space for parser identifiers/attributes and entity escaping.
// Ignore code block contents: their payload is literal, not parsed as BBCode.
export function forumStorageBytes(text){
 const parsed=text.replace(/\[code(?:=[^\]]*)?\][\s\S]*?\[\/code\]/gi,'[code][/code]');
 const tags=parsed.match(/\[\/?[a-z][a-z0-9]*(?:[^\]\r\n]*)\]/gi)||[];
 const escaped=parsed.match(/[&<>"']/g)||[];
 return forumBytes(text)+tags.length*16+escaped.length*5;
}
const digest=async text=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))),b=>b.toString(16).padStart(2,'0')).join('');
export async function storeForumRecord(kind,packed){
 const hash=await digest(packed),url=RECORD_ORIGIN+'/api/forum-records/'+kind+'/'+hash;
 const response=await fetch(url,{method:'PUT',headers:{'Content-Type':'text/plain'},body:packed,credentials:'omit'});
 if(!response.ok)throw Error('Não foi possível guardar os dados completos. Seu rascunho foi preservado; tente novamente antes de publicar.');
 const reference='R2'+hash;
 // Read back and verify before giving the forum a reference to this record.
 if(await loadForumRecord(kind,reference)!==packed)throw Error('A conferência dos dados guardados falhou. Nada foi preparado para envio.');
 return reference;
}
export async function loadForumRecord(kind,reference){
 if(!/^R2[a-f0-9]{64}$/.test(reference))throw Error('Referência do registro inválida ou incompleta.');
 const response=await fetch(RECORD_ORIGIN+'/api/forum-records/'+kind+'/'+reference.slice(2),{credentials:'omit'});
 if(!response.ok)throw Error('Não foi possível carregar os dados completos. Tente novamente; não envie uma edição incompleta.');
 const packed=await response.text();
 if(packed.length>2500000||await digest(packed)!==reference.slice(2))throw Error('O registro está incompleto ou sua integridade não confere.');
 return packed;
}
export async function compressRecord(value){
 const bytes=new Uint8Array(await new Response(new Blob([JSON.stringify(value)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
 return btoa(Array.from(bytes,b=>String.fromCharCode(b)).join(''));
}
