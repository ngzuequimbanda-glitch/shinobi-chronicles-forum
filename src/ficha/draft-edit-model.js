export const FORUM_ORIGIN='https://nsc-rpg.forumeiros.com';
export const CREATOR_ORIGIN='https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site';
const normalized=text=>String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function isDraftTitle(title){const text=normalized(title);return /\[ficha\]/.test(text)&&!/\baprovad[oa]\b/.test(text)&&/\b(?:em (?:criacao|construcao|andamento|avaliacao)|fazendo ainda|rascunho|incomplet[ao]|pendente)\b/.test(text);}
export function hasApprovalReply(doc){return [...doc.querySelectorAll('.post-entry')].slice(1).some(root=>/(?:^|\n)\s*(?:ficha\s+)?aprovad[oa]\b|\bficha\s+(?:foi\s+)?aprovad[oa]\b/.test(normalized(root.textContent)));}
export function postNumber(root){return Number(root?.closest('.post')?.className.match(/\bpost--(\d+)/)?.[1]||0);}
export function canonicalTopicURL(value){try{const url=new URL(value);if(url.origin!==FORUM_ORIGIN||url.username||url.password||!/^\/t\d+-/.test(url.pathname)||url.search)return null;url.hash='';return url.href;}catch{return null;}}
export function draftTopicInfo(doc,post){
 const first=doc.querySelector('.post-entry'),title=(doc.querySelector('h1')?.textContent||doc.title||'').trim();
 if(!doc.querySelector('a[href^="/f16-"]')||postNumber(first)!==post||!isDraftTitle(title)||hasApprovalReply(doc))return null;
 return {title,first};
}
export function parseDraftContext(raw){
 let data;try{data=typeof raw==='string'?JSON.parse(raw):raw;}catch{throw Error('Vínculo de edição inválido. Abra a ficha pelo botão Editar no fórum.');}
 if(!data||data.version!==1||!Number.isSafeInteger(data.post)||data.post<1||!/^[a-f0-9]{64}$/.test(data.revision)||typeof data.subject!=='string'||!isDraftTitle(data.subject))throw Error('Vínculo de edição inválido. Abra a ficha pelo botão Editar no fórum.');
 let url;try{url=new URL(data.topicUrl);}catch{throw Error('Tópico de edição inválido.');}
 if(url.origin!==FORUM_ORIGIN||url.username||url.password||!/^\/t\d+-/.test(url.pathname)||url.search)throw Error('Tópico de edição inválido.');
 url.hash='';return {version:1,post:data.post,revision:data.revision,subject:data.subject.slice(0,110),topicUrl:url.href};
}
export async function draftRevision(sheet,post){const state={...sheet,forumPost:post};const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(state)));return [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,'0')).join('');}
export function draftReturnURL(sheet,rawContext,encodeSheet){const context=parseDraftContext(rawContext);if(sheet.forumPost!==context.post)throw Error('Esta ficha não corresponde à postagem em edição.');const url=new URL('/post',FORUM_ORIGIN);url.searchParams.set('p',context.post);url.searchParams.set('mode','editpost');url.hash=new URLSearchParams({'sc-draft-return':encodeSheet(sheet),'sc-draft-context':JSON.stringify(context)}).toString();return url.href;}
export function loadDraftContext(hash,search,storage){
 const incoming=hash.get('sc-draft-context'),post=Number(search.get('draft')||0);
 if(incoming){const context=parseDraftContext(incoming);storage.setItem('sc-draft-context:'+context.post,JSON.stringify(context));return context;}
 if(post>0){const saved=storage.getItem('sc-draft-context:'+post);if(!saved)throw Error('Reabra a ficha pelo botão Editar no fórum para recuperar o vínculo da postagem.');const context=parseDraftContext(saved);if(context.post!==post)throw Error('Vínculo de edição incompatível.');return context;}
 return null;
}
