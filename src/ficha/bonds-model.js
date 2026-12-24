export function cleanBonds(raw){
 if(raw===undefined||raw===null)return [];
 if(!Array.isArray(raw)||raw.length>200)throw Error('Laços: use uma lista com até 200 personagens.');
 const list=raw.map(row=>{
  if(!row||typeof row!=='object')throw Error('Registro de laço inválido.');
  const result={};for(const [key,max] of [['portrait',2048],['name',120],['bond',120]]){const text=row[key]??'';if(typeof text!=='string'||text.length>max)throw Error('Laços: campo inválido — '+key);result[key]=text;}
  result.portrait=result.portrait.replace(/^https:\/\/2img\.net\/i\.imgur\.com\//,'https://i.imgur.com/');
  const score=row.score??0;if(typeof score!=='number'||!Number.isInteger(score)||score< -20||score>20)throw Error('A pontuação de cada laço deve ser um inteiro entre −20 e +20.');
  if(row.compatible!==undefined&&typeof row.compatible!=='boolean')throw Error('Compatibilidade: use sim ou não.');
  result.score=score;result.compatible=row.compatible===true;
  if(result.portrait){let url;try{url=new URL(result.portrait);}catch{throw Error('Informe uma URL HTTPS válida para o retrato do laço.');}if(url.protocol!=='https:'||url.username||url.password)throw Error('Informe uma URL HTTPS válida para o retrato do laço.');}
  // An entirely empty BBCode template is not a relationship or a reward.
  if(!result.name.trim()&&!result.portrait&&!result.bond&&score===0&&!result.compatible)return null;
  if(!result.name.trim())throw Error('Informe o nome do personagem em cada laço.');
  return result;
 }).filter(Boolean);
 if(list.filter(x=>x.compatible).length>3)throw Error('Cada personagem pode registrar no máximo 3 laços compatíveis.');
 return list;
}
