export const SARUTOBI_RULE='https://nsc-rpg.forumeiros.com/t72-regra-sarutobi';
export const NATURES=['Katon','Suiton','Doton','Fūton','Raiton'];
export const SARUTOBI_VERTENTES=['Fūinjutsu','Kuchiyose'];
export const SARUTOBI_ORIGIN='Clã Sarutobi';
export function isSarutobi(s){return s.clan==='Sarutobi';}
export function elementalNatures(s){const text=String(s.affinities||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return NATURES.filter(name=>new RegExp('\\b'+name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()+'\\b').test(text));}
export function sarutobiNatureLimit(level){return Math.max(1,Math.min(5,Math.floor(Number(level)||0)+1));}
export function sarutobiBenefits(s,level){if(!isSarutobi(s))return null;const natures=elementalNatures(s);return {natures,natureLimit:sarutobiNatureLimit(level),elementalSlots:natures.length*3,slots:natures.map(name=>({name,count:3})),dobraShared:s.vertentes.some(v=>v.name==='Dobra Elemental')};}
// Generated grants retain their source, so changing clan can revoke only those grants.
export function applySarutobi(s){
 if(!isSarutobi(s)){s.vertentes=s.vertentes.filter(v=>v.origin!==SARUTOBI_ORIGIN);s.innates=s.innates.filter(x=>!(x.origin===SARUTOBI_ORIGIN&&x.name==='Contenção de Chakra'));return s;}
 if(!elementalNatures(s).includes('Katon'))s.affinities=['Katon',s.affinities.trim()].filter(Boolean).join(', ');
 const containment=s.innates.find(x=>x.name==='Contenção de Chakra');if(containment)containment.extra=false;
 if(!s.innates.some(x=>x.name==='Contenção de Chakra')){const row={name:'Contenção de Chakra',level:1,origin:SARUTOBI_ORIGIN,notes:'Herança Sarutobi; ocupa uma das quatro Inatas. Evolução conforme a regra da Disciplina.',extra:false};const empty=s.innates.findIndex(x=>!x.name);if(empty>=0)s.innates[empty]=row;else if(s.innates.length<4)s.innates.push(row);}
 for(const name of SARUTOBI_VERTENTES)if(!s.vertentes.some(v=>v.name===name))s.vertentes.push({name,free:true,origin:SARUTOBI_ORIGIN});
 return s;
}
export function setSarutobiNature(s,name,enabled,level){
 if(!isSarutobi(s)||!NATURES.includes(name))throw Error('Escolha uma natureza válida para Sarutobi.');
 if(name==='Katon'&&!enabled)throw Error('Katon é a natureza inicial do clã.');
 const selected=elementalNatures(s),has=selected.includes(name);
 if(enabled&&!has&&selected.length>=sarutobiNatureLimit(level))throw Error('Limite de naturezas elementais deste nível alcançado.');
 if(enabled&&!has)s.affinities=[s.affinities.trim(),name].filter(Boolean).join(', ');
 if(!enabled&&has){const plain=name.normalize('NFD').replace(/[\u0300-\u036f]/g,'');s.affinities=s.affinities.split(/[,;\n/]+/).map(x=>x.trim()).filter(x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()!==plain.toLowerCase()).join(', ');}
}
export function sarutobiProblems(s,level){if(!isSarutobi(s))return [];const b=sarutobiBenefits(s,level),out=[];if(!b.natures.includes('Katon'))out.push('Sarutobi: registre Katon, a natureza inicial gratuita.');if(b.natures.length!==b.natureLimit)out.push('Sarutobi: escolha '+b.natureLimit+' naturezas elementais no total para este nível, incluindo Katon.');for(const name of SARUTOBI_VERTENTES)if(!s.vertentes.some(v=>v.name===name))out.push('Sarutobi: registre a Vertente gratuita '+name+(name==='Kuchiyose'?' — Macacos':'')+'.');if((s.flaws||[]).some(x=>x.name==='Chakra Fraco'))out.push('Sarutobi: Chakra Fraco é incompatível com Contenção de Chakra.');if(!s.innates.some(x=>x.name==='Contenção de Chakra'))out.push('Sarutobi: registre Contenção de Chakra, nível 1, concedida pelo clã.');return out;}
export function sarutobiSummary(s,level){const b=sarutobiBenefits(s,level);if(!b)return '';return [
 'Herança Elemental: Katon gratuito; '+b.natureLimit+' naturezas disponíveis neste nível. Naturezas registradas: '+(b.natures.join(', ')||'nenhuma')+'.',
 'Legado do Ninjutsu: '+b.elementalSlots+' espaços adicionais, sendo 3 exclusivos para jutsus de cada elemento registrado. Não concede técnicas nem dispensa aprendizagem, Rank ou Vertentes.',
 'Dobra Elemental: uma aquisição atende todos os elementos disponíveis; domínio e progressão continuam exigidos. Katon gratuito não concede a Vertente Elemental.',
 'Contenção de Chakra: Disciplina Inata concedida no nível 1, ocupando uma das quatro vagas iniciais; evolução conforme sua regra.',
 'Pacto dos Macacos: Fūinjutsu e Kuchiyose — Macacos gratuitos. Não concede invocações ou jutsus automaticamente.',
 'Firmeza da Chama: +3 em testes de Vontade ou Persuasão diretamente ligados à defesa de Konoha, seus habitantes ou companheiros sob sua responsabilidade.',
 'Chama Derradeira: após consumir 70% de qualquer Status no confronto, pode ativar +2 nos dez Atributos por 5 rounds, uma vez por combate. Sem recuperar Status ou remover ferimentos/exaustão; não altera os atributos permanentes.',
 'O Peso da Vontade: abandonar conscientemente a proteção da aldeia pode suspender Firmeza da Chama e Chama Derradeira por avaliação narrativa; não remove linhagem, elementos, Disciplina ou conhecimentos.'
 ].join('\n');}
