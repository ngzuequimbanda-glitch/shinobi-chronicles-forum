// Gravidade conforme a regra de Desvirtudes; orçamento conforme Ciclos de Vida.
export const FLAW_COSTS={
  "Cegueira": 4,
  "Surdez": 4,
  "Tremores": 2,
  "Vertigem": 2,
  "Doença Incurável": 4,
  "Mudez": 4,
  "Inaptidão Elemental": 4,
  "Inaptidão Marcial": 4,
  "Insuficiência Respiratória": 2,
  "Sensibilidade à Luz": 2,
  "Chakra Fraco": 2,
  "Enjoo": 2,
  "Hemofilia": 2,
  "Mobilidade Comprometida": 2,
  "Preguiça": 2,
  "Azarado": 2,
  "Paranoia": 4,
  "Pesadelos": 2,
  "Insônia": 2,
  "Impulsividade": 2,
  "Trauma": 2,
  "Covardia": 2,
  "Mau Humor": 2,
  "Soberba": 2,
  "Timidez": 2,
  "Descontrole Emocional": 4,
  "Inocência": 2,
  "Confusão": 2,
  "Compulsão pela Dor": 2,
  "Vingança": 2,
  "Pacifismo": 2,
  "Cabeça Quente": 4,
  "Dificuldade de Comunicação": 2,
  "Perfeccionista": 2,
  "Intolerância": 2,
  "Competitivo": 2,
  "Apego Excessivo": 2,
  "Colecionador": 2,
  "Curiosidade Compulsiva": 2,
  "Narcisista": 2,
  "Mentiroso": 2,
  "Tagarela": 2
};
export const FLAW_BUDGETS={crystal:0,z:2,alpha:8,exile:8};
export const flawCost=name=>FLAW_COSTS[name]??null;
export const flawSpent=s=>(s.flaws||[]).reduce((n,x)=>n+(flawCost(x.name)||0),0);
export const flawRemaining=s=>FLAW_BUDGETS[s.cycle]-flawSpent(s);
export function flawProblems(s){let out=[],rows=s.flaws||[],names=rows.map(x=>x.name);if(names.some(n=>!Object.hasOwn(FLAW_COSTS,n)))out.push('Selecione um defeito da lista oficial em cada registro; defeitos personalizados exigem avaliação da equipe.');if(new Set(names).size!==names.length)out.push('Não repita o mesmo defeito.');let spent=flawSpent(s),budget=FLAW_BUDGETS[s.cycle];if(spent!==budget)out.push('Defeitos: '+spent+'/'+budget+' pontos gastos. '+(spent<budget?'Faltam gastar '+(budget-spent)+' pontos.':'O orçamento foi excedido em '+(spent-budget)+' pontos.'));return out;}
export function chooseFlaw(s,index,name){if(!Object.hasOwn(FLAW_COSTS,name))throw Error('Escolha um defeito da lista oficial.');if((s.flaws||[]).some((x,i)=>i!==index&&x.name===name))throw Error('Esse defeito já foi escolhido.');let old=s.flaws?.[index],available=flawRemaining(s)+(flawCost(old?.name)||0);if(flawCost(name)>available)throw Error('Pontos de defeito insuficientes para essa escolha.');if(!s.flaws)s.flaws=[];s.flaws[index]={name,level:1,origin:'Escolha inicial',notes:'',extra:false,...old,name};return s.flaws[index];}
