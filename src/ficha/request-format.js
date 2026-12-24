import {UPDATE_SECTIONS,UPDATE_LABELS,updateValue} from './update-fields.js';
import {forumStorageBytes,FORUM_SAFE_BYTES} from './forum-records.js';
const headings=new Set([...UPDATE_SECTIONS.map(s=>s.name),'Talentos e progressão']);
export function requestReasons(reason){
 const groups=[];let current={title:'Justificativa',lines:[]};
 for(const line of String(reason||'').replace(/\r\n?/g,'\n').split('\n')){
  if(headings.has(line.trim())){if(current.lines.some(x=>x.trim()))groups.push(current);current={title:line.trim(),lines:[]};}
  else current.lines.push(line);
 }
 if(current.lines.some(x=>x.trim()))groups.push(current);
 return groups.map(g=>{const lines=g.lines.slice(),proofs=[];const marker=lines.findIndex(x=>/^Comprovantes:\s*$/i.test(x.trim()));
  if(marker>=0){const rest=lines.slice(marker+1).filter(x=>x.trim());if(rest.length&&rest.every(x=>/^https:\/\/\S+$/i.test(x.trim()))){proofs.push(...rest.map(x=>x.trim()));lines.splice(marker);}}
  return {title:g.title,text:lines.join('\n').trim(),proofs};
 });
}
export function requestValue(key,value){const text=updateValue(key,value);return Array.isArray(value)?text.replace(/\\n/g,'\n'):text;}
const safe=x=>String(x??'').replaceAll('[','［').replaceAll(']','］');
function conciseChange(c){
 const before=requestValue(c.key,c.before),after=requestValue(c.key,c.after);
 if(before.length+after.length<=2000)return '[table][tr][td][b]Atual[/b][/td][td][b]Solicitado[/b][/td][/tr][tr][td]'+safe(before)+'[/td][td]'+safe(after)+'[/td][/tr][/table]';
 if(Array.isArray(c.before)&&Array.isArray(c.after)){
  const name=x=>x?.name||x?.id||JSON.stringify(x).slice(0,80);
  const added=c.after.filter(x=>!c.before.some(y=>name(y)===name(x))),removed=c.before.filter(x=>!c.after.some(y=>name(y)===name(x))),edited=c.after.filter(x=>c.before.some(y=>name(y)===name(x)&&JSON.stringify(y)!==JSON.stringify(x)));
  return safe('Registros: '+c.before.length+' → '+c.after.length+'.\n'+[['Adicionados',added],['Removidos',removed],['Alterados',edited]].filter(([,rows])=>rows.length).map(([label,rows])=>label+': '+rows.map(name).join(', ')).join('\n')).slice(0,1800)+'\nConfira os textos completos em “Ver antes e depois”.';
 }
 return 'Texto atualizado ('+before.length+' → '+after.length+' caracteres). Confira o conteúdo completo em “Ver antes e depois”.';
}
export function formattedUpdateCode(r,name,changes,packed){
 const parts=['[b][size=18]SOLICITAÇÃO DE ATUALIZAÇÃO[/size][/b]','[b]Situação:[/b] Aguardando a equipe','[b]Personagem:[/b] '+safe(name).slice(0,200),'[b]Ficha:[/b] https://nsc-rpg.forumeiros.com/viewtopic?p='+r.post+'#'+r.post,'[b]Pedido:[/b] '+safe(r.id),'','[b][size=16]Justificativas por seção[/size][/b]'];
 for(const g of requestReasons(r.reason))parts.push('[quote][b]'+safe(g.title)+'[/b]\n\n'+safe(g.text)+(g.proofs.length?'\n\n[b]Comprovantes[/b]\n'+g.proofs.map((url,i)=>(i+1)+'. '+safe(url)).join('\n'):'')+'[/quote]');
 parts.push('[b][size=16]Alterações propostas[/size][/b]');
 for(const c of changes)parts.push('[b]'+safe(UPDATE_LABELS[c.key]||c.key)+'[/b]\n'+conciseChange(c));
 parts.push('[b]Todos os comprovantes[/b]',...r.proofs.map((url,i)=>(i+1)+'. '+safe(url)),'','[code]SC_UPDATE_V1:'+packed+'[/code]','','A existência do link não comprova a recompensa. Somente uma decisão da equipe altera a ficha.');
 // The machine-readable packet precedes the long, human-readable description.
 const marker=parts.findIndex(x=>x.startsWith('[code]SC_UPDATE_V1:'));const packet=parts.splice(marker,1)[0];parts.splice(5,0,packet);
 const message=parts.join('\n\n');if(forumStorageBytes(message)<=12000)return message;
 return parts.slice(0,6).join('\n\n')+'\n\n[b]Seções alteradas[/b]\n'+changes.map(c=>safe(UPDATE_LABELS[c.key]||c.key)).join('\n')+'\n\nOs motivos, comprovantes e valores completos estão no painel de conferência deste pedido.';
}
