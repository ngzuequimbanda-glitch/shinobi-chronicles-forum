// One editable source of truth. Native Forumotion tables survive BBCode -> HTML.
import {ATTRS,TALENTS,LEVELS,COINS} from './rules.js';
const scalar={name:'Nome',age:'Idade',village:'Vila (konoha / kiri / suna)',theme:'Tema (konoha / kiri / suna)',customColor:'Cor personalizada',cycle:'Ciclo (z / alpha / crystal / exile)',clan:'Clã',path:'Caminho',affinities:'Afinidades elementais',archetype:'Arquétipo principal',prophecy:'Profecia',hidden:'Poder oculto',portrait:'URL do retrato',portraitIcon:'URL do ícone do cabeçalho',heritage:'Origem sem clã (heir / vazio)',heirVertente:'Vertente gratuita de Herdeiro',quote:'Frase',grade:'Graduação',fame:'Fama',internal:'Termômetro interno',external:'Termômetro externo',profession:'Profissão',skills:'Perícias',disciplines:'Disciplinas — anotações',defects:'Defeitos — anotações',history:'História',notes:'Anotações',earned:'Talismãs recebidos',usedCoins:'Talismãs gastos',extraAttr:'Pontos extras de atributos',extraTalent:'Pontos extras de talentos',extraStatus:'Pontos extras de status',extraPV:'Pontos extras de vertentes',approvedLevel:'Nível aprovado (0 a 5)',approvalNotes:'Registros de aprovação',dual:'Conta dupla (sim / não)',ryous:'Ryous',autoBenefits:'Benefícios iniciais aplicados',willpowerAuto:'MP automático por vontade (0 / 1)',forumPost:'Postagem vinculada'};
const arrays={alphaStatus:['Status — benefício Alpha',['HP','CK','EN','MP']],attrs:['Atributos',ATTRS],talents:['Talentos',TALENTS],status:['Status — distribuição base',['HP','CK','EN','MP']],bonus:['Status — bônus manuais',['HP','CK','EN','MP']],spent:['Status — gastos atuais',['HP','CK','EN','MP']],coins:['Inventário de talismãs',COINS.map(x=>x[0])],rps:['RPs por nível',LEVELS]};
const records={bonds:['Laço',{portrait:'Imagem / retrato',name:'Nome',bond:'Laço',score:'Pontuação',compatible:'Compatível (sim / não)'}],inventory:['Item',{id:'Identificador',name:'Nome',kind:'Categoria (basic / consumable / equipment / other)',quantity:'Quantidade total',carried:'Quantidade transportada',description:'Descrição',source:'Origem'}],innates:['Disciplina inata',{name:'Nome',level:'Nível',origin:'Origem',notes:'Anotações',extra:'Extra (sim / não)'}],purchased:['Disciplina comprável',{name:'Nome',level:'Nível',origin:'Origem',notes:'Anotações',extra:'Extra (sim / não)'}],flaws:['Defeito',{name:'Nome',level:'Nível',origin:'Origem',notes:'Anotações',extra:'Extra (sim / não)'}],vertentes:['Vertente',{name:'Nome',free:'Gratuita (sim / não)',origin:'Origem da concessão'}],jutsus:['Jutsu',{name:'Nome',rank:'Rank',art:'Arte',type:'Classe',range:'Alcance',seals:'Selos',cost:'Custo',cd:'CD',requirements:'Requisitos',source:'Origem',description:'Descrição'}],audit:['Decisão da equipe',{id:'Identificador',request:'Solicitação',decision:'Decisão',reviewer:'Avaliador',time:'Data',note:'Parecer',proofs:'Comprovantes (lista JSON)',changes:'Alterações (lista JSON)'}]};
const numeric=new Set(['age','fame','internal','external','earned','usedCoins','extraAttr','extraTalent','extraStatus','extraPV','approvedLevel','ryous','autoBenefits','willpowerAuto','forumPost','level','quantity','carried']);
const boolean=new Set(['dual','extra','free','compatible']);
const escape=s=>String(s??'').replace(/&/g,'&amp;').replace(/\[/g,'&#91;').replace(/\]/g,'&#93;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\r\n?/g,'\n');
const unescape=s=>s.replace(/&#91;/g,'[').replace(/&#93;/g,']').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
function value(key,v){return boolean.has(key)?v?'sim':'não':Array.isArray(v)?JSON.stringify(v):String(v??'');}
function table(title,rows){return '[b]'+title+'[/b]\n[table]\n[tr][td]Registro[/td][td]'+title+'[/td][/tr]\n'+rows.map(([k,v])=>'[tr][td]'+k+'[/td][td]'+escape(v)+'[/td][/tr]').join('\n')+'\n[/table]';}
// SCEditor pads table rows on each visual/source conversion. Restore the model's
// single structural newline without touching any cell contents or outside text.
export function normalizeSheetTableNewlines(code){
 const start=code.indexOf('[b]SC_FICHA_V2[/b]'),end=code.indexOf('[b]FIM_SC_FICHA_V2[/b]');
 if(start<0||end<start)return code;
 const sheet=code.slice(start,end).replace(/\[table(?:=[^\]]*)?\]([\s\S]*?)\[\/table\]/gi,(table)=>table.replace(/(\[td(?:=[^\]]*)?\][\s\S]*?\[\/td\])\s*|(\[table(?:=[^\]]*)?\]|\[\/tr\])\s*(?=\[tr\]|\[\/table\])|(\[tr\])\s*(?=\[td(?:=[^\]]*)?\])/gi,(part,value,row,cell)=>value|| (row?row+'\n':cell||part))).replace(/(\[\/b\])\s+(?=\[table(?:=[^\]]*)?\])/gi,'$1\n').replace(/(\[\/table\])\s+(?=\[b\]|$)/gi,'$1\n\n');
 return code.slice(0,start)+sheet+code.slice(end);
}
export function emptyBondsBBCode(){const [title,fields]=records.bonds,row={portrait:'',name:'',bond:'',score:0,compatible:false};return '[b]LAÇOS E AFINIDADES[/b]\n[i]Copie a tabela Laço para registrar mais personagens. Pontuação de −20 a +20; no máximo 3 compatíveis. A tabela vazia não registra um personagem.[/i]\n'+table(title,Object.entries(fields).map(([f,label])=>[label,value(f,row[f])]))+'\n';}
export function writeBBCodeV2(s){
 const out=['[b]SC_FICHA_V2[/b]','[i]Edite os valores da segunda coluna. Preserve os rótulos e os blocos de tabela. Para adicionar um item, disciplina, vertente ou jutsu, copie uma tabela inteira do mesmo tipo. Campos vazios são permitidos; use sim/não nas opções.[/i]',table('Ficha',Object.entries(scalar).map(([k,label])=>[label,value(k,s[k])]))];
 for(const [k,[title,labels]] of Object.entries(arrays))out.push(table(title,labels.map((label,i)=>[label,(s[k]||[0,0,0,0])[i]])));
 out.push('[b]LAÇOS E AFINIDADES[/b]');
 for(const [k,[title,fields]] of Object.entries(records))for(const row of (k==='bonds'&&!(s[k]||[]).length?[{portrait:'',name:'',bond:'',score:0,compatible:false}]:(s[k]||[])))out.push(table(title,Object.entries(fields).map(([f,label])=>[label,value(f,row[f])])));
 out.push('[b]FIM_SC_FICHA_V2[/b]');return out.join('\n\n');
}
function parseValue(key,text){
 if(key==='score'){if(!/^[+−-]?\d+$/.test(text.trim()))throw Error('Pontuação de laço inválida.');const score=Number(text.trim().replace('−','-'));if(!Number.isInteger(score)||score< -20||score>20)throw Error('A pontuação de cada laço deve ficar entre −20 e +20.');return score;}
 if(numeric.has(key)){if(!/^\d+$/.test(text.trim())||!Number.isSafeInteger(Number(text)))throw Error('Valor numérico inválido: '+key);return Number(text);}
 if(boolean.has(key)){if(!/^(sim|não|nao)$/i.test(text.trim()))throw Error('Use sim ou não em '+key);return /^sim$/i.test(text.trim());}
 if(key==='proofs'||key==='changes'){let v;try{v=JSON.parse(text);}catch{throw Error('Lista JSON inválida: '+key);}if(!Array.isArray(v)||v.some(x=>typeof x!=='string'))throw Error('Lista inválida: '+key);return v;}
 return text;
}
export function readBBCodeV2(input){
 let tables;
 if(typeof input==='string'){
  if(input.length>1800000)throw Error('Ficha muito grande.');
  const start=input.indexOf('[b]SC_FICHA_V2[/b]'),end=input.indexOf('[b]FIM_SC_FICHA_V2[/b]');
  if(start<0||end<start)throw Error('Marcadores V2 ausentes ou incompletos.');
  tables=[...input.slice(start,end).matchAll(/\[table(?:=[^\]]*)?\]([\s\S]*?)\[\/table\]/gi)].map(m=>[...m[1].matchAll(/\[tr\]\s*\[td(?:=[^\]]*)?\]([\s\S]*?)\[\/td\]\s*\[td(?:=[^\]]*)?\]([\s\S]*?)\[\/td\]\s*\[\/tr\]/gi)].map(r=>[unescape(r[1]),unescape(r[2])]));
 }else{
  if(!input?.textContent?.includes('SC_FICHA_V2')||!input.textContent.includes('FIM_SC_FICHA_V2'))throw Error('Marcadores V2 ausentes ou incompletos.');
  const text=cell=>{const clone=cell.cloneNode(true);clone.querySelectorAll('br').forEach(br=>br.replaceWith('\n'));return clone.textContent.replace(/\r\n?/g,'\n');};
  tables=Array.from(input.querySelectorAll('table')).map(t=>Array.from(t.rows).filter(r=>r.closest('table')===t).map(r=>Array.from(r.cells).map(text)));
 }
 const s={version:1};for(const key of Object.keys(records))s[key]=[];
 const seen=new Set();
 for(const rows of tables){
  if(rows[0]?.[0]?.trim()!=='Registro')continue;
  const title=rows[0][1].trim(),map=new Map();
  for(const row of rows.slice(1)){if(row.length!==2)throw Error('Tabela inválida: '+title);const label=row[0].trim();if(map.has(label))throw Error('Campo repetido: '+label);map.set(label,row[1]);}
  let fields,target;
  if(title==='Ficha'){fields=scalar;target=s;}
  else {const arr=Object.entries(arrays).find(([,v])=>v[0]===title);if(arr){if(seen.has(title))throw Error('Seção repetida: '+title);seen.add(title);s[arr[0]]=arr[1][1].map(label=>{if(!map.has(label))throw Error('Campo ausente: '+label);return parseValue('quantity',map.get(label));});if(map.size!==arr[1][1].length)throw Error('Campo desconhecido em '+title);continue;}
   const record=Object.entries(records).find(([,v])=>v[0]===title);if(!record)throw Error('Registro desconhecido: '+title);fields=record[1][1];target={};s[record[0]].push(target);
  }
  if(title==='Ficha'){if(seen.has(title))throw Error('Ficha repetida.');seen.add(title);}
  for(const [key,label] of Object.entries(fields)){if(!map.has(label)){if((title==='Ficha'&&['portraitIcon','heritage','heirVertente'].includes(key))||(title==='Vertente'&&key==='origin')){target[key]='';continue;}throw Error('Campo ausente: '+label);}target[key]=parseValue(key,map.get(label));}
  if([...map.keys()].some(label=>!Object.values(fields).includes(label)))throw Error('Campo desconhecido em '+title);
 }
 for(const title of ['Ficha',...Object.values(arrays).map(x=>x[0])])if(title!==arrays.alphaStatus[0]&&!seen.has(title))throw Error('Seção ausente: '+title);
 return s;
}
