/* Shinobi Chronicles · migração estática v1 · origem e aprovações preservadas */
/* SC_CODEC_START */
"use strict";var ShinobiV2=(()=>{var ie=Object.defineProperty;var qa=Object.getOwnPropertyDescriptor;var xa=Object.getOwnPropertyNames;var Sa=Object.prototype.hasOwnProperty;var Aa=(e,a)=>{for(var o in a)ie(e,o,{get:a[o],enumerable:!0})},Ea=(e,a,o,r)=>{if(a&&typeof a=="object"||typeof a=="function")for(let s of xa(a))!Sa.call(e,s)&&s!==o&&ie(e,s,{get:()=>a[s],enumerable:!(r=qa(a,s))||r.enumerable});return e};var Ca=e=>Ea(ie({},"__esModule",{value:!0}),e);var Xa={};Aa(Xa,{alphaStatusProblems:()=>P,appendRequestPresentation:()=>da,cleanSheet:()=>q,cleanUpdate:()=>z,decisionTopicTitle:()=>re,decodeSheet:()=>b,derive:()=>k,encodeSheet:()=>E,forumCode:()=>ea,issues:()=>J,legacyForumCode:()=>_a,packForumUpdate:()=>sa,prepareForumSheet:()=>Ha,prepareRequestTitleEditor:()=>ga,queueRequestTitle:()=>la,readForumSheet:()=>V,rebaseUpdateForReview:()=>ha,renderDecisionStatus:()=>ca,statusMax:()=>Q,syncQueuedRequestTitles:()=>fa,syncRequestTitleFromCard:()=>va,syncRequestTopicTitle:()=>M,unpackForumUpdate:()=>N,updateCode:()=>ia});function Ne(e){if(e==null)return[];if(!Array.isArray(e)||e.length>200)throw Error("La\xE7os: use uma lista com at\xE9 200 personagens.");let a=e.map(o=>{if(!o||typeof o!="object")throw Error("Registro de la\xE7o inv\xE1lido.");let r={};for(let[i,t]of[["portrait",2048],["name",120],["bond",120]]){let n=o[i]??"";if(typeof n!="string"||n.length>t)throw Error("La\xE7os: campo inv\xE1lido \u2014 "+i);r[i]=n}r.portrait=r.portrait.replace(/^https:\/\/2img\.net\/i\.imgur\.com\//,"https://i.imgur.com/");let s=o.score??0;if(typeof s!="number"||!Number.isInteger(s)||s<-20||s>20)throw Error("A pontua\xE7\xE3o de cada la\xE7o deve ser um inteiro entre \u221220 e +20.");if(o.compatible!==void 0&&typeof o.compatible!="boolean")throw Error("Compatibilidade: use sim ou n\xE3o.");if(r.score=s,r.compatible=o.compatible===!0,r.portrait){let i;try{i=new URL(r.portrait)}catch{throw Error("Informe uma URL HTTPS v\xE1lida para o retrato do la\xE7o.")}if(i.protocol!=="https:"||i.username||i.password)throw Error("Informe uma URL HTTPS v\xE1lida para o retrato do la\xE7o.")}if(!r.name.trim()&&!r.portrait&&!r.bond&&s===0&&!r.compatible)return null;if(!r.name.trim())throw Error("Informe o nome do personagem em cada la\xE7o.");return r}).filter(Boolean);if(a.filter(o=>o.compatible).length>3)throw Error("Cada personagem pode registrar no m\xE1ximo 3 la\xE7os compat\xEDveis.");return a}var ya=["Kunai","Shuriken","Senbon","Makibishi","Kibaku Fuda","Kemuridama","Hikaridama","K\u014Dsen (1 metro)"];var Oe=e=>Math.min(1e6,Math.max(0,Math.floor(Number(e)||0)));function Te(e){return(Array.isArray(e)?e:[]).filter(a=>a&&typeof a=="object").slice(0,200).map((a,o)=>{let r=String(a.name||"").slice(0,120),s=["basic","consumable","equipment","other"].includes(a.kind)?a.kind:"other",i=Oe(a.quantity);return s==="basic"&&!ya.includes(r)&&(s="other"),{id:String(a.id||"item-"+o).replace(/[^a-zA-Z0-9_-]/g,"").slice(0,80)||"item-"+o,name:r,kind:s,quantity:i,carried:Math.min(i,Oe(a.carried)),description:String(a.description||"").slice(0,5e3),source:String(a.source||"").slice(0,1e3)}}).filter(a=>a.name)}function _(e){return(e.inventory||[]).filter(a=>a.kind==="basic").reduce((a,o)=>a+o.carried,0)}var Na=["Katon","Suiton","Doton","F\u016Bton","Raiton"],te=["F\u016Binjutsu","Kuchiyose"];function B(e){return e.clan==="Sarutobi"}function Oa(e){let a=String(e.affinities||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();return Na.filter(o=>new RegExp("\\b"+o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()+"\\b").test(a))}function Ta(e){return Math.max(1,Math.min(5,Math.floor(Number(e)||0)+1))}function ze(e,a){if(!B(e))return null;let o=Oa(e);return{natures:o,natureLimit:Ta(a),elementalSlots:o.length*3,slots:o.map(r=>({name:r,count:3})),dobraShared:e.vertentes.some(r=>r.name==="Dobra Elemental")}}function Re(e,a){if(!B(e))return[];let o=ze(e,a),r=[];o.natures.includes("Katon")||r.push("Sarutobi: registre Katon, a natureza inicial gratuita."),o.natures.length!==o.natureLimit&&r.push("Sarutobi: escolha "+o.natureLimit+" naturezas elementais no total para este n\xEDvel, incluindo Katon.");for(let s of te)e.vertentes.some(i=>i.name===s)||r.push("Sarutobi: registre a Vertente gratuita "+s+(s==="Kuchiyose"?" \u2014 Macacos":"")+".");return(e.flaws||[]).some(s=>s.name==="Chakra Fraco")&&r.push("Sarutobi: Chakra Fraco \xE9 incompat\xEDvel com Conten\xE7\xE3o de Chakra."),e.innates.some(s=>s.name==="Conten\xE7\xE3o de Chakra")||r.push("Sarutobi: registre Conten\xE7\xE3o de Chakra, n\xEDvel 1, concedida pelo cl\xE3."),r}function Pe(e,a){let o=ze(e,a);return o?["Heran\xE7a Elemental: Katon gratuito; "+o.natureLimit+" naturezas dispon\xEDveis neste n\xEDvel. Naturezas registradas: "+(o.natures.join(", ")||"nenhuma")+".","Legado do Ninjutsu: "+o.elementalSlots+" espa\xE7os adicionais, sendo 3 exclusivos para jutsus de cada elemento registrado. N\xE3o concede t\xE9cnicas nem dispensa aprendizagem, Rank ou Vertentes.","Dobra Elemental: uma aquisi\xE7\xE3o atende todos os elementos dispon\xEDveis; dom\xEDnio e progress\xE3o continuam exigidos. Katon gratuito n\xE3o concede a Vertente Elemental.","Conten\xE7\xE3o de Chakra: Disciplina Inata concedida no n\xEDvel 1, ocupando uma das quatro vagas iniciais; evolu\xE7\xE3o conforme sua regra.","Pacto dos Macacos: F\u016Binjutsu e Kuchiyose \u2014 Macacos gratuitos. N\xE3o concede invoca\xE7\xF5es ou jutsus automaticamente.","Firmeza da Chama: +3 em testes de Vontade ou Persuas\xE3o diretamente ligados \xE0 defesa de Konoha, seus habitantes ou companheiros sob sua responsabilidade.","Chama Derradeira: ap\xF3s consumir 70% de qualquer Status no confronto, pode ativar +2 nos dez Atributos por 5 rounds, uma vez por combate. Sem recuperar Status ou remover ferimentos/exaust\xE3o; n\xE3o altera os atributos permanentes.","O Peso da Vontade: abandonar conscientemente a prote\xE7\xE3o da aldeia pode suspender Firmeza da Chama e Chama Derradeira por avalia\xE7\xE3o narrativa; n\xE3o remove linhagem, elementos, Disciplina ou conhecimentos."].join(`
`):""}function je(e){return!e.clan?.trim()&&e.cycle!=="exile"&&["konoha","kiri","suna"].includes(e.village)}function R(e){return e.heritage==="heir"&&je(e)}function we(e,a){let o=[];return e.heritage==="heir"&&!je(e)&&o.push("Herdeiro n\xE3o pode acumular heran\xE7as de cl\xE3 e exige v\xEDnculo com Konoha, Kiri ou Suna."),R(e)&&(!Object.hasOwn(a,e.heirVertente)||!e.vertentes.some(r=>r.name===e.heirVertente&&r.free))&&o.push("Escolha e registre a Vertente gratuita de Herdeiro."),R(e)&&e.heirVertente==="Dobra Elemental"&&!e.vertentes.some(r=>r.name==="Elemental")&&o.push("A Vertente gratuita Dobra Elemental exige Elemental; Herdeiro n\xE3o concede as depend\xEAncias automaticamente."),o}function Ie(e,a){return e.cycle==="alpha"?Number(e.alphaStatus?.[a]||0):0}function P(e){let a=e.alphaStatus||[0,0,0,0],o=a.reduce((s,i)=>s+i,0),r=[];return a.some(s=>!Number.isInteger(s)||s<0||s>200)&&r.push("Gera\xE7\xE3o Alpha: m\xE1ximo de 200 pontos adicionais em cada Status."),o>400&&r.push("Gera\xE7\xE3o Alpha: m\xE1ximo de 400 pontos adicionais de Status no total."),e.cycle!=="alpha"&&o&&r.push("Os 400 pontos adicionais de Status s\xE3o exclusivos da Gera\xE7\xE3o Alpha."),r}var ke={Cegueira:4,Surdez:4,Tremores:2,Vertigem:2,"Doen\xE7a Incur\xE1vel":4,Mudez:4,"Inaptid\xE3o Elemental":4,"Inaptid\xE3o Marcial":4,"Insufici\xEAncia Respirat\xF3ria":2,"Sensibilidade \xE0 Luz":2,"Chakra Fraco":2,Enjoo:2,Hemofilia:2,"Mobilidade Comprometida":2,Pregui\u00E7a:2,Azarado:2,Paranoia:4,Pesadelos:2,Ins\u00F4nia:2,Impulsividade:2,Trauma:2,Covardia:2,"Mau Humor":2,Soberba:2,Timidez:2,"Descontrole Emocional":4,Inoc\u00EAncia:2,Confus\u00E3o:2,"Compuls\xE3o pela Dor":2,Vingan\u00E7a:2,Pacifismo:2,"Cabe\xE7a Quente":4,"Dificuldade de Comunica\xE7\xE3o":2,Perfeccionista:2,Intoler\u00E2ncia:2,Competitivo:2,"Apego Excessivo":2,Colecionador:2,"Curiosidade Compulsiva":2,Narcisista:2,Mentiroso:2,Tagarela:2},za={crystal:0,z:2,alpha:8,exile:8},ne=e=>ke[e]??null,Ve=e=>(e.flaws||[]).reduce((a,o)=>a+(ne(o.name)||0),0);function De(e){let a=[],o=e.flaws||[],r=o.map(t=>t.name);r.some(t=>!Object.hasOwn(ke,t))&&a.push("Selecione um defeito da lista oficial em cada registro; defeitos personalizados exigem avalia\xE7\xE3o da equipe."),new Set(r).size!==r.length&&a.push("N\xE3o repita o mesmo defeito.");let s=Ve(e),i=za[e.cycle];return s!==i&&a.push("Defeitos: "+s+"/"+i+" pontos gastos. "+(s<i?"Faltam gastar "+(i-s)+" pontos.":"O or\xE7amento foi excedido em "+(s-i)+" pontos.")),a}var Ra=[{name:"Bunshin no Jutsu",rank:"E",art:"Ninjutsu",type:"Suplementar",range:"",seals:"",cost:"Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",cd:"",requirements:"T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",source:"Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",description:`Limite de Uso: Livre, respeitando o custo de manuten\xE7\xE3o.
Descri\xE7\xE3o: O usu\xE1rio produz c\xF3pias ilus\xF3rias de sua pr\xF3pria apar\xEAncia. As duplicatas n\xE3o possuem subst\xE2ncia f\xEDsica e servem para confundir a observa\xE7\xE3o do advers\xE1rio, sem executar ataques nem interagir materialmente com o cen\xE1rio.

\u2014 Pode criar at\xE9 3 c\xF3pias simult\xE2neas.
\u2014 A ativa\xE7\xE3o \xE9 suplementar e n\xE3o consome uma a\xE7\xE3o de combate. A manuten\xE7\xE3o consome 20 CK por round em que as c\xF3pias permanecerem ativas.
\u2014 As c\xF3pias podem reproduzir movimentos distintos dos realizados pelo usu\xE1rio, mas n\xE3o possuem autonomia real nem podem causar danos.
\u2014 Enquanto as c\xF3pias permanecerem ativas e forem relevantes para confundir o advers\xE1rio, o usu\xE1rio recebe +1 nos testes de acerto. Esse b\xF4nus n\xE3o se multiplica pela quantidade de c\xF3pias.
\u2014 O usu\xE1rio pode se deslocar fisicamente entre as imagens para dificultar sua identifica\xE7\xE3o, mas n\xE3o pode trocar instantaneamente de posi\xE7\xE3o com uma c\xF3pia.
\u2014 Um advers\xE1rio que disponha de meios de distinguir imagens incorp\xF3reas poder\xE1 reduzir ou neutralizar a vantagem, conforme as regras de detec\xE7\xE3o e a narrativa.
`},{name:"Kawarimi no Jutsu",rank:"E",art:"Ninjutsu",type:"Defensiva",range:"Objeto preparado a at\xE9 10 metros.",seals:"",cost:"Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",cd:"",requirements:"T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",source:"Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",description:`Limite de Uso: 1 por ponto de Inteligencia, por combate.
Alcance: Objeto preparado a at\xE9 10 metros.
Descri\xE7\xE3o: T\xE9cnica de substitui\xE7\xE3o preparada antecipadamente, pela qual o usu\xE1rio aproveita um objeto pr\xF3ximo para simular que recebeu um ataque e se reposicionar. N\xE3o se trata de teletransporte, nem cria imunidade autom\xE1tica a qualquer amea\xE7a.

\u2014 O uso deve ser preparado em um round anterior ao da substitui\xE7\xE3o. Durante a prepara\xE7\xE3o, o jogador identifica o objeto que ser\xE1 utilizado, localizado a at\xE9 10 metros.
\u2014 Quando o personagem seria atingido por um ataque v\xE1lido, poder\xE1 ativar a substitui\xE7\xE3o gastando uma a\xE7\xE3o defensiva do round. A ativa\xE7\xE3o dispensa uma nova a\xE7\xE3o de prepara\xE7\xE3o.
\u2014 Pode responder a ataques f\xEDsicos e t\xE9cnicas de at\xE9 Rank B, desde que haja condi\xE7\xE3o narrativa de substitui\xE7\xE3o e que o personagem ainda possa agir. N\xE3o protege contra efeitos de \xE1rea que tamb\xE9m alcancem sua nova posi\xE7\xE3o.
\u2014 Cada personagem disp\xF5e de 1 uso por ponto de Intelig\xEAncia a cada combate, respeitado o m\xE1ximo decorrente de seus atributos.
\u2014 Depois de se reposicionar, poder\xE1 realizar um teste de Furtividade, quando possuir condi\xE7\xF5es para se ocultar; caso n\xE3o obtenha sucesso, o advers\xE1rio identifica sua nova posi\xE7\xE3o.
\u2014 A t\xE9cnica n\xE3o pode ser preparada retrospectivamente ap\xF3s o ataque advers\xE1rio ser anunciado.
`},{name:"Kinobori Sh\u016Bgy\u014D",rank:"E",art:"Ninjutsu",type:"Suplementar",range:"",seals:"",cost:"Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",cd:"",requirements:"T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",source:"Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",description:`Limite de Uso: Ilimitado, enquanto houver condi\xE7\xF5es para sustent\xE1-la.
Descri\xE7\xE3o: Exerc\xEDcio fundamental de Controle de Chakra que concentra energia nos p\xE9s para manter ader\xEAncia a \xE1rvores, paredes e outras superf\xEDcies inclinadas ou verticais.

\u2014 Em condi\xE7\xF5es normais, permite caminhar ou permanecer sobre superf\xEDcies s\xF3lidas adequadas sem testes adicionais.
\u2014 Ap\xF3s consumir mais de 50% do CK m\xE1ximo do personagem, a manuten\xE7\xE3o passa a custar 30 CK por uso/round de manuten\xE7\xE3o.
\u2014 Quando o personagem tiver consumido 80% ou mais do CK m\xE1ximo, n\xE3o poder\xE1 iniciar nem manter a t\xE9cnica.
\u2014 Superf\xEDcies especiais, ataques e interrup\xE7\xF5es de concentra\xE7\xE3o continuam sujeitos \xE0s regras gerais do confronto.
`},{name:"Suimen Hok\u014D no Gy\u014D",rank:"E",art:"Ninjutsu",type:"Suplementar",range:"",seals:"",cost:"Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",cd:"",requirements:"T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",source:"Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",description:`Limite de Uso: Ilimitado, enquanto houver condi\xE7\xF5es para sustent\xE1-la.
Descri\xE7\xE3o: T\xE9cnica de Controle de Chakra que mant\xE9m um fluxo equilibrado de energia sob os p\xE9s, permitindo ao usu\xE1rio sustentar-se e deslocar-se pela superf\xEDcie da \xE1gua e de outros l\xEDquidos compat\xEDveis.

\u2014 Em condi\xE7\xF5es normais, permite caminhar ou permanecer sobre superf\xEDcies l\xEDquidas sem teste adicional para evitar afundar.
\u2014 Ap\xF3s consumir mais de 50% do CK m\xE1ximo, a manuten\xE7\xE3o passa a custar 30 CK por uso/round de manuten\xE7\xE3o.
\u2014 Quando o personagem tiver consumido 80% ou mais do CK m\xE1ximo, n\xE3o poder\xE1 iniciar nem manter a t\xE9cnica.
\u2014 A t\xE9cnica n\xE3o torna o l\xEDquido s\xF3lido, n\xE3o protege contra perigos presentes nele e n\xE3o impede que impactos ou interrup\xE7\xF5es comprometam a sustenta\xE7\xE3o.
`},{name:"Henge no Jutsu",rank:"E",art:"Ninjutsu",type:"Suplementar",range:"",seals:"",cost:"Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",cd:"",requirements:"T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",source:"Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",description:`Limite de Uso: Ilimitado.
Descri\xE7\xE3o: T\xE9cnica de transforma\xE7\xE3o que altera a apar\xEAncia externa do usu\xE1rio para reproduzir a forma de outra pessoa, animal ou objeto dentro das propor\xE7\xF5es permitidas. A mudan\xE7a n\xE3o concede as propriedades, capacidades ou resist\xEAncia f\xEDsica daquilo que foi imitado.

\u2014 As formas assumidas devem possuir entre 1 e 2 metros de dimens\xE3o predominante, n\xE3o sendo poss\xEDvel transformar-se em objetos min\xFAsculos ou criaturas gigantescas.
\u2014 A transforma\xE7\xE3o n\xE3o concede acesso a Kekkei Genkai, atributos, t\xE9cnicas, armas naturais nem outras habilidades do modelo copiado.
\u2014 A t\xE9cnica \xE9 desfeita quando o usu\xE1rio sofre dano ou perde a concentra\xE7\xE3o necess\xE1ria \xE0 sua sustenta\xE7\xE3o.
\u2014 O Henge n\xE3o substitui automaticamente testes de infiltra\xE7\xE3o ou disfarce quando outros personagens tiverem motivos e meios para investigar a apar\xEAncia.
`},{name:"Sakki no Jutsu",rank:"E",art:"Ninjutsu",type:"Suplementar / Controle",range:"",seals:"",cost:"Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",cd:"",requirements:"T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",source:"Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",description:`Limite de Uso: 2 vezes por combate.
Descri\xE7\xE3o: O personagem exterioriza uma inten\xE7\xE3o assassina intensa e amea\xE7adora, buscando provocar medo e hesita\xE7\xE3o em advers\xE1rios menos preparados para suportar sua presen\xE7a.

\u2014 O aplicador realiza um teste com um atributo social apropriado ou outro atributo que represente de forma convincente a amea\xE7a narrada. O alvo resiste com For\xE7a de Vontade + 1D10.
\u2014 Somente poder\xE1 afetar personagens de N\xEDvel inferior ao do usu\xE1rio ou que possuam For\xE7a de Vontade pelo menos 2 pontos abaixo da do aplicador.
\u2014 Em caso de sucesso, aplica Paralisia, respeitando os limites do efeito.
\u2014 O alvo pode tentar superar o medo atrav\xE9s de For\xE7a de Vontade + 1D10 contra dificuldade 10, em uma oportunidade de rea\xE7\xE3o permitida pelo combate.
\u2014 Tamb\xE9m poder\xE1 romper a paralisia ao sofrer mais de 60 pontos de dano f\xEDsico real; essa op\xE7\xE3o somente pode ser explorada a partir do round seguinte \xE0 aplica\xE7\xE3o, de modo que exista pelo menos um round sob o efeito.
\u2014 O emprego da t\xE9cnica exige uma inten\xE7\xE3o de amea\xE7a genu\xEDna e coerente com a personalidade e as circunst\xE2ncias da cena. A restri\xE7\xE3o antiga por alinhamento moral fica pendente de confirma\xE7\xE3o, pois a classifica\xE7\xE3o \u201Cca\xF3tico neutro ou superior\u201D n\xE3o define uma progress\xE3o inequ\xEDvoca de alinhamentos.
`},{name:"Nawanuke no Jutsu",rank:"E",art:"Ninjutsu",type:"Suplementar",range:"",seals:"",cost:"Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",cd:"",requirements:"T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",source:"Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",description:`Limite de Uso: Ilimitado.
Descri\xE7\xE3o: T\xE9cnica de fuga ensinada na Academia Ninja, baseada em movimentos corporais e controle preciso de chakra para afrouxar e escapar de cordas ou amarras convencionais.

\u2014 Para se libertar, o usu\xE1rio realiza Controle de Chakra + 1D10 e precisa atingir a dificuldade 6.
\u2014 Funciona apenas contra cordas e amarras convencionais. N\xE3o rompe correntes, aprisionamentos especiais ou t\xE9cnicas de conten\xE7\xE3o baseadas em chakra.
\u2014 Exige que o personagem ainda possua alguma liberdade f\xEDsica e condi\xE7\xF5es narrativas de executar a manobra; n\xE3o significa escapar automaticamente de qualquer restri\xE7\xE3o.
`},{name:"Shunshin no Jutsu",rank:"D",art:"Ninjutsu",type:"Suplementar / Movimenta\xE7\xE3o",range:"At\xE9 15 metros.",seals:"",cost:"Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",cd:"",requirements:"T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",source:"Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",description:`Limite de Uso: 2 vezes por combate.
Alcance: At\xE9 15 metros.
Descri\xE7\xE3o: O usu\xE1rio concentra chakra para realizar um deslocamento veloz e repentino. Embora possa parecer um teletransporte aos observadores, o personagem percorre fisicamente a dist\xE2ncia.

\u2014 O deslocamento m\xE1ximo \xE9 de 15 metros por utiliza\xE7\xE3o.
\u2014 O uso substitui a locomo\xE7\xE3o convencional do personagem no momento da execu\xE7\xE3o e consome 1 a\xE7\xE3o.
\u2014 Quando empregado defensivamente para evitar um ataque, exige sucesso no teste de Percep\xE7\xE3o pertinente \xE0 defesa, al\xE9m do gasto da a\xE7\xE3o correspondente.
\u2014 N\xE3o atravessa barreiras s\xF3lidas, n\xE3o permite passar por espa\xE7os fisicamente imposs\xEDveis e n\xE3o supera automaticamente t\xE9cnicas que atinjam toda a \xE1rea de destino.
`},{name:"Kanashibari no Jutsu",rank:"D",art:"Ninjutsu",type:"Suplementar / Controle",range:"8 metros.",seals:"Tigre, com uma m\xE3o.",cost:"Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",cd:"",requirements:"T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",source:"Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",description:`Limite de Uso: 2 vezes por combate.
Selos: Tigre, com uma m\xE3o.
Alcance: 8 metros.
Descri\xE7\xE3o: Por meio de press\xE3o de chakra e inten\xE7\xE3o intimidat\xF3ria, o usu\xE1rio busca imobilizar o corpo de um ou mais advers\xE1rios, comprometendo temporariamente suas a\xE7\xF5es de movimento.

\u2014 Pode afetar at\xE9 3 alvos simultaneamente, desde que cada um esteja dentro do alcance.
\u2014 Aplica Paralisia durante 1 round sobre os alvos que n\xE3o resistirem \xE0 t\xE9cnica.
\u2014 Somente poder\xE1 afetar personagens com Controle de Chakra inferior ao do aplicador ou com reserva m\xE1xima de CK inferior a 300.
\u2014 Para cada 100 pontos completos de vantagem de CK m\xE1ximo que o aplicador possuir sobre um alvo, recebe +1 no modificador de aprisionamento contra aquele alvo. Vantagem parcial n\xE3o gera b\xF4nus.
\u2014 Os testes de aplica\xE7\xE3o e resist\xEAncia seguem a regra geral de confronto entre t\xE9cnicas, com resultados resolvidos individualmente para cada alvo. A t\xE9cnica n\xE3o estabelece vit\xF3ria autom\xE1tica apenas pelo requisito de CK.
`},{name:"Genjutsu Kai",rank:"\u2014",art:"Ninjutsu",type:"Suplementar",range:"",seals:"",cost:"Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",cd:"",requirements:"T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",source:"Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",description:`Limite de Uso: Ilimitado, respeitando custos, a\xE7\xF5es e demais condi\xE7\xF5es.
Descri\xE7\xE3o: Procedimento de libera\xE7\xE3o de Genjutsu por interrup\xE7\xE3o ou reajuste do fluxo de chakra. Pode ser realizado pelo pr\xF3prio alvo, quando identifica que est\xE1 sob uma ilus\xE3o, ou por um aliado em condi\xE7\xF5es de prestar aux\xEDlio.

\u2014 Segue integralmente as regras de Aplica\xE7\xE3o, Identifica\xE7\xE3o e Dissipa\xE7\xE3o estabelecidas no Sistema de Genjutsu.
\u2014 A utiliza\xE7\xE3o consciente pelo pr\xF3prio alvo exige identifica\xE7\xE3o pr\xE9via da ilus\xE3o, salvo exce\xE7\xE3o expressa de uma habilidade espec\xEDfica.
\u2014 O teste individual de dissipa\xE7\xE3o \xE9 realizado com Controle de Chakra + modificadores + 1D10 contra a dificuldade da ilus\xE3o.
\u2014 O custo b\xE1sico em CK toma como refer\xEAncia o custo da t\xE9cnica a ser desfeita, aplicando os descontos de Controle de Chakra previstos no Sistema de Genjutsu.
\u2014 O aux\xEDlio externo depende de contato ou alcance apropriado, da disponibilidade de uma a\xE7\xE3o e das condi\xE7\xF5es espec\xEDficas da ilus\xE3o; n\xE3o oferece liberta\xE7\xE3o autom\xE1tica de toda e qualquer t\xE9cnica.
\u2014 Jinch\u016Brikis ou outras habilidades capazes de interromper o fluxo de chakra de maneira especial devem seguir suas regras pr\xF3prias.
`}];function Fe(){return Ra.map(e=>({...e}))}var Pa=[{name:"O Idealista",inspiration:"Naruto Uzumaki e Hashirama Senju.",description:"O Idealista acredita que o mundo pode se tornar um lugar melhor, mesmo diante de circunst\xE2ncias que parecem imposs\xEDveis de transformar. Sua principal caracter\xEDstica \xE9 a esperan\xE7a, acompanhada de uma determina\xE7\xE3o extraordin\xE1ria para defender aquilo que considera justo. Costuma procurar solu\xE7\xF5es que preservem seus princ\xEDpios, mesmo quando caminhos mais simples est\xE3o dispon\xEDveis. Entretanto, seu otimismo poder\xE1 torn\xE1-lo ing\xEAnuo diante das verdadeiras inten\xE7\xF5es de outras pessoas.",traits:"Esperan\xE7oso, determinado, inspirador e perseverante.",conflict:"Aceitar que nem todas as pessoas desejam ser salvas e que nem todos os problemas possuem solu\xE7\xF5es justas."},{name:"O Vingativo",inspiration:"Sasuke Uchiha e Nagato.",description:"O Vingativo constr\xF3i parte de sua identidade ao redor de uma injusti\xE7a, perda ou trai\xE7\xE3o que marcou profundamente sua exist\xEAncia. Suas decis\xF5es s\xE3o frequentemente orientadas pela necessidade de reparar aquilo que considera imperdo\xE1vel. Pode demonstrar grande disciplina e determina\xE7\xE3o, mas corre o risco de sacrificar relacionamentos e oportunidades ao perseguir sua vingan\xE7a.",traits:"Determinado, ressentido, obstinado e intenso.",conflict:"Descobrir se a vingan\xE7a realmente poder\xE1 preencher o vazio deixado por sua perda."},{name:"O Protetor",inspiration:"Hinata Hy\u016Bga e Iruka Umino.",description:"O Protetor encontra seu prop\xF3sito na seguran\xE7a e no bem-estar daqueles que considera importantes. Sua maior preocupa\xE7\xE3o n\xE3o est\xE1 necessariamente em conquistar reconhecimento ou poder, mas em garantir que outras pessoas n\xE3o precisem enfrentar o sofrimento sozinhas. Entretanto, seu senso de responsabilidade poder\xE1 lev\xE1-lo a negligenciar a pr\xF3pria felicidade.",traits:"Leal, cuidadoso, altru\xEDsta e respons\xE1vel.",conflict:"Reconhecer que proteger algu\xE9m nem sempre significa decidir o que \xE9 melhor para essa pessoa."},{name:"O Estrategista",inspiration:"Shikamaru Nara e Tobirama Senju.",description:"O Estrategista procura compreender os acontecimentos antes de agir. Sua personalidade \xE9 marcada pela an\xE1lise, pelo planejamento e pela preocupa\xE7\xE3o com as consequ\xEAncias de cada decis\xE3o. Prefere resolver conflitos atrav\xE9s da intelig\xEAncia e da prepara\xE7\xE3o, evitando riscos desnecess\xE1rios. Entretanto, poder\xE1 apresentar dificuldades diante de acontecimentos que n\xE3o podem ser previstos ou controlados.",traits:"Anal\xEDtico, calculista, observador e prudente.",conflict:"Aceitar que algumas decis\xF5es precisam ser tomadas mesmo quando n\xE3o existem informa\xE7\xF5es suficientes."},{name:"O Ambicioso",inspiration:"Orochimaru e Danz\u014D Shimura.",description:"O Ambicioso acredita que sua exist\xEAncia possui um prop\xF3sito grandioso e est\xE1 disposto a dedicar sua vida \xE0 conquista de seus objetivos. Poder, reconhecimento, conhecimento ou influ\xEAncia poder\xE3o representar diferentes manifesta\xE7\xF5es de sua ambi\xE7\xE3o. Sua determina\xE7\xE3o costuma ser admir\xE1vel, mas a obsess\xE3o pelo sucesso poder\xE1 faz\xEA-lo tratar pessoas e relacionamentos como instrumentos para alcan\xE7ar seus interesses.",traits:"Determinado, competitivo, vision\xE1rio e obstinado.",conflict:"Descobrir quanto est\xE1 disposto a sacrificar para alcan\xE7ar aquilo que deseja."},{name:"O Sacrificado",inspiration:"Itachi Uchiha.",description:"O Sacrificado acredita que determinados deveres justificam perdas pessoais extraordin\xE1rias. Frequentemente assume responsabilidades que outras pessoas n\xE3o desejariam carregar e prefere suportar o sofrimento em sil\xEAncio a permitir que aqueles que ama enfrentem consequ\xEAncias semelhantes. Sua disposi\xE7\xE3o para renunciar \xE0 pr\xF3pria felicidade poder\xE1 transform\xE1-lo em uma figura admir\xE1vel ou profundamente tr\xE1gica.",traits:"Reservado, altru\xEDsta, resiliente e disciplinado.",conflict:"Compreender se realmente possui o direito de decidir o destino dos outros em nome de um bem maior."},{name:"O Revolucion\xE1rio",inspiration:"Yahiko e Nagato.",description:"O Revolucion\xE1rio considera que determinadas estruturas sociais, pol\xEDticas ou militares precisam ser transformadas para que o mundo possa alcan\xE7ar um futuro diferente. Sua personalidade \xE9 marcada pela inconformidade diante das injusti\xE7as e pela disposi\xE7\xE3o de desafiar autoridades estabelecidas. Entretanto, sua convic\xE7\xE3o poder\xE1 lev\xE1-lo a justificar m\xE9todos extremos em nome das mudan\xE7as que deseja realizar.",traits:"Questionador, determinado, inconformado e apaixonado.",conflict:"Decidir at\xE9 que ponto os meios utilizados para transformar o mundo podem contradizer seus pr\xF3prios ideais."},{name:"O Pacifista",inspiration:"Jiraiya e Naruto Uzumaki.",description:"O Pacifista procura compreender as causas dos conflitos e acredita que a viol\xEAncia n\xE3o deve ser a primeira resposta diante das diverg\xEAncias. Isso n\xE3o significa que seja incapaz de lutar, mas que considera a reconcilia\xE7\xE3o, a diplomacia e a compreens\xE3o caminhos prefer\xEDveis \xE0 destrui\xE7\xE3o. Entretanto, sua relut\xE2ncia em recorrer \xE0 for\xE7a poder\xE1 representar uma dificuldade diante de advers\xE1rios que rejeitam qualquer possibilidade de di\xE1logo.",traits:"Compreensivo, conciliador, paciente e emp\xE1tico.",conflict:"Reconhecer quando a viol\xEAncia se torna necess\xE1ria para impedir um sofrimento ainda maior."},{name:"O Orgulhoso",inspiration:"Neji Hy\u016Bga e Madara Uchiha.",description:"O Orgulhoso atribui grande import\xE2ncia \xE0 pr\xF3pria identidade, \xE0s suas conquistas e \xE0 maneira como \xE9 reconhecido por outras pessoas. Costuma demonstrar confian\xE7a em suas capacidades e resist\xEAncia diante de situa\xE7\xF5es que possam comprometer sua dignidade. Seu orgulho poder\xE1 inspir\xE1-lo a superar limites extraordin\xE1rios, mas tamb\xE9m dificultar o reconhecimento de erros e fraquezas.",traits:"Confiante, competitivo, digno e inflex\xEDvel.",conflict:"Compreender que reconhecer suas limita\xE7\xF5es n\xE3o significa perder seu valor."},{name:"O Solit\xE1rio",inspiration:"Gaara e Kakashi Hatake.",description:"O Solit\xE1rio encontra seguran\xE7a no distanciamento emocional e na independ\xEAncia. Suas experi\xEAncias poder\xE3o t\xEA-lo ensinado que criar v\xEDnculos significa correr o risco de sofrer perdas. Embora consiga desenvolver relacionamentos profundos, costuma apresentar dificuldades para demonstrar sentimentos e confiar plenamente nas pessoas.",traits:"Reservado, independente, observador e introspectivo.",conflict:"Permitir que outras pessoas participem de sua vida sem interpretar essa aproxima\xE7\xE3o como uma amea\xE7a."},{name:"O Mentor",inspiration:"Jiraiya e Might Guy.",description:"O Mentor encontra satisfa\xE7\xE3o no desenvolvimento de outras pessoas. Sua personalidade \xE9 marcada pela disposi\xE7\xE3o de compartilhar conhecimentos, orientar indiv\xEDduos inexperientes e reconhecer potenciais que ainda n\xE3o foram descobertos. Entretanto, poder\xE1 sentir-se respons\xE1vel demais pelos caminhos escolhidos por seus disc\xEDpulos.",traits:"Paciente, dedicado, inspirador e respons\xE1vel.",conflict:"Aceitar que seus ensinamentos poder\xE3o ser utilizados de maneiras diferentes daquelas que imaginava."},{name:"O Manipulador",inspiration:"Obito Uchiha e Danz\u014D Shimura.",description:"O Manipulador compreende as pessoas atrav\xE9s de seus desejos, medos e necessidades, utilizando esse conhecimento para influenciar acontecimentos. Prefere controlar situa\xE7\xF5es indiretamente, conduzindo outros indiv\xEDduos a decis\xF5es que favore\xE7am seus interesses. Embora possa demonstrar grande intelig\xEAncia social, sua dificuldade em confiar nas escolhas alheias poder\xE1 comprometer seus relacionamentos.",traits:"Perspicaz, calculista, persuasivo e controlador.",conflict:"Descobrir se \xE9 poss\xEDvel construir rela\xE7\xF5es verdadeiras quando tenta controlar constantemente aqueles que o cercam."},{name:"O Honrado",inspiration:"Rock Lee e Mifune.",description:"O Honrado orienta sua exist\xEAncia atrav\xE9s de princ\xEDpios pessoais que considera inegoci\xE1veis. Sua palavra possui grande import\xE2ncia, e costuma valorizar a lealdade, o respeito e o cumprimento de compromissos. Entretanto, sua fidelidade a determinados c\xF3digos poder\xE1 coloc\xE1-lo diante de situa\xE7\xF5es nas quais seguir as pr\xF3prias regras provoca consequ\xEAncias injustas.",traits:"Leal, disciplinado, \xEDntegro e respons\xE1vel.",conflict:"Decidir se deve preservar sua honra mesmo quando seus princ\xEDpios entram em conflito com o bem-estar de outras pessoas."},{name:"O Sobrevivente",inspiration:"Kabuto Yakushi e Karin Uzumaki.",description:"O Sobrevivente aprendeu que permanecer vivo exige adapta\xE7\xE3o. Sua personalidade \xE9 marcada pela capacidade de enfrentar circunst\xE2ncias adversas e encontrar oportunidades mesmo em situa\xE7\xF5es desesperadoras. Costuma desenvolver grande resist\xEAncia emocional e intelig\xEAncia pr\xE1tica, mas poder\xE1 apresentar dificuldades para confiar em pessoas ou defender princ\xEDpios que coloquem sua seguran\xE7a em risco.",traits:"Adapt\xE1vel, cauteloso, resiliente e oportunista.",conflict:"Descobrir se sobreviver \xE9 suficiente ou se existem raz\xF5es pelas quais vale a pena arriscar a pr\xF3pria exist\xEAncia."},{name:"O Rebelde",inspiration:"Killer B e Naruto Uzumaki.",description:"O Rebelde possui grande resist\xEAncia diante de imposi\xE7\xF5es, tradi\xE7\xF5es e expectativas sociais. Valoriza sua liberdade individual e costuma questionar autoridades que tentam determinar como deve viver. Sua independ\xEAncia poder\xE1 inspirar outras pessoas, mas tamb\xE9m provocar conflitos desnecess\xE1rios com aqueles que possuem responsabilidades sobre ele.",traits:"Independente, irreverente, impulsivo e questionador.",conflict:"Compreender a diferen\xE7a entre exercer a pr\xF3pria liberdade e rejeitar responsabilidades simplesmente por n\xE3o aceitar limita\xE7\xF5es."},{name:"O Devoto",inspiration:"Kimimaro e Haku.",description:"O Devoto encontra significado em sua dedica\xE7\xE3o a uma pessoa, causa, institui\xE7\xE3o ou ideal. Sua lealdade \xE9 t\xE3o profunda que frequentemente coloca os interesses daquilo que reverencia acima de seus pr\xF3prios desejos. Essa caracter\xEDstica poder\xE1 representar uma for\xE7a extraordin\xE1ria, mas tamb\xE9m deix\xE1-lo vulner\xE1vel \xE0 explora\xE7\xE3o e \xE0 perda de sua individualidade.",traits:"Leal, dedicado, obediente e apaixonado.",conflict:"Descobrir quem realmente \xE9 quando sua exist\xEAncia deixa de estar vinculada \xE0quilo que considera sagrado."},{name:"O Curioso",inspiration:"Orochimaru e Boruto Uzumaki.",description:"O Curioso \xE9 movido por uma necessidade constante de descobrir, compreender e experimentar. Considera o desconhecido uma oportunidade, e sua personalidade \xE9 marcada pela busca de conhecimentos e experi\xEAncias que ampliem sua compreens\xE3o do mundo. Entretanto, sua curiosidade poder\xE1 lev\xE1-lo a ultrapassar limites \xE9ticos ou colocar outras pessoas em risco.",traits:"Investigativo, criativo, inquieto e questionador.",conflict:"Compreender que nem todo conhecimento precisa ser conquistado a qualquer custo."},{name:"O Pragm\xE1tico",inspiration:"Kakashi Hatake e Shikamaru Nara.",description:"O Pragm\xE1tico acredita que decis\xF5es precisam considerar as circunst\xE2ncias concretas e as consequ\xEAncias de cada escolha. Prefere solu\xE7\xF5es eficientes a discursos grandiosos, sendo capaz de adaptar seus m\xE9todos conforme a situa\xE7\xE3o exige. Entretanto, sua preocupa\xE7\xE3o com os resultados poder\xE1 faz\xEA-lo parecer insens\xEDvel diante de problemas emocionalmente complexos.",traits:"Racional, flex\xEDvel, objetivo e realista.",conflict:"Reconhecer que determinadas escolhas possuem valor mesmo quando n\xE3o representam a alternativa mais eficiente."},{name:"O Conquistador",inspiration:"Madara Uchiha e o Terceiro Raikage.",description:"O Conquistador encontra significado na supera\xE7\xE3o de obst\xE1culos, na demonstra\xE7\xE3o de poder e na conquista de objetivos extraordin\xE1rios. Sua personalidade \xE9 marcada pela competitividade e pela necessidade de provar suas capacidades diante do mundo. Entretanto, poder\xE1 desenvolver dificuldades para aceitar derrotas ou reconhecer o valor de conquistas que n\xE3o envolvam superioridade.",traits:"Competitivo, destemido, dominante e perseverante.",conflict:"Descobrir se existe alguma conquista capaz de satisfazer definitivamente sua necessidade de supera\xE7\xE3o."},{name:"O Redimido",inspiration:"Gaara e Obito Uchiha.",description:"O Redimido \xE9 um personagem cuja exist\xEAncia \xE9 marcada pelo desejo de superar erros, crimes ou decis\xF5es que provocaram sofrimento. Sua personalidade \xE9 orientada pela necessidade de transformar aquilo que foi e construir um futuro diferente. Entretanto, poder\xE1 enfrentar dificuldades para aceitar o pr\xF3prio passado ou compreender que algumas consequ\xEAncias jamais poder\xE3o ser completamente reparadas.",traits:"Reflexivo, determinado, arrependido e resiliente.",conflict:"Aceitar que a reden\xE7\xE3o n\xE3o significa apagar o passado, mas assumir responsabilidades pelo futuro."}];function $e(e){return Pa.some(a=>a.name===e)}var j=["For\xE7a","Destreza","Constitui\xE7\xE3o","Velocidade","Percep\xE7\xE3o","Intelig\xEAncia","For\xE7a de Vontade","Controle de Chakra","Convic\xE7\xE3o","Carisma"],w=["Ninjutsu","Taijutsu","Genjutsu"],A=["Ruim","Normal","Mediano","Bom","\xD3timo","Excelente"],G={crystal:{name:"Gera\xE7\xE3o Crystal",age:[7,9],level:0,grade:"Estudante da Academia",attr:6,talent:1,status:50,pv:20,coins:30,defects:0,drops:6},z:{name:"Gera\xE7\xE3o Z",age:[10,14],level:0,grade:"Genin",attr:10,talent:2,status:200,pv:40,coins:50,defects:2,drops:4},alpha:{name:"Gera\xE7\xE3o Alpha",age:[17,27],level:2,grade:"Ch\u016Bnin",attr:16,talent:5,status:300,pv:100,coins:0,defects:8,drops:0},exile:{name:"Exilados",age:[20,120],level:2,grade:"Sem gradua\xE7\xE3o ativa",attr:16,talent:5,status:300,pv:100,coins:100,defects:8,drops:0}},$={konoha:{name:"Konohagakure",short:"Folha",symbol:"\u8449",image:"https://i.imgur.com/wuolCYG.jpeg",clans:["Uchiha","Uzumaki","Senju","Aburame","Akimichi","Yamanaka","Hyuuga","Nara","Inuzuka","Sarutobi"]},kiri:{name:"Kirigakure",short:"N\xE9voa",symbol:"\u6C34",image:"https://i.imgur.com/hOfQ4do.jpeg",clans:["Hoshigaki","Chinoike","Hozuki","Momochi","Yuki","Kaguya"]},suna:{name:"Sunagakure",short:"Areia",symbol:"\u98A8",image:"https://i.imgur.com/wJ3RfkF.jpeg",clans:["Kogane","Tetsumori","Sunahara","Dokugiri"]}},K={"Estilo de Luta":60,Kenjutsu:40,Iaido:80,Rankanken:40,B\u014Djutsu:40,G\u014Dken:40,Shurikenjutsu:80,Kayakujutsu:60,Ky\u016Bjutsu:40,"Tessenjutsu \u2014 Leque":40,"Tessenjutsu \u2014 Gunbai":40,Kong\u014Dken:80,F\u016Binjutsu:40,Kuchiyose:80,Kekkaijutsu:40,"Ch\u014Dj\u016B Giga":30,Kowarenai:40,Ky\u016Binjutsu:40,Tansakujutsu:40,Iry\u014Dninjutsu:40,Elemental:40,"Dobra Elemental":80,"Chakra Nagashi":40,"Chakra Modo":40,Jik\u016Bkan:80,Armadilhas:40,"Kuroi Kaminari":40,Ilusionista:80,Mateki:40,Marionetes:80},I=[["Rato",1,"nP5dKNp"],["Coelho",5,"uLnITIt"],["Porco",10,"mng2bnS"],["Cobra",20,"7FB9WoV"],["Galo",30,"LTORAnM"],["Macaco",40,"yJDf6ZD"],["Drag\xE3o",50,"yDk1QXr"]];function Ue(){return{version:1,bonds:[],audit:[],autoBenefits:0,willpowerAuto:1,forumPost:0,ryous:0,inventory:[],name:"",age:10,village:"konoha",theme:"konoha",customColor:"",cycle:"z",clan:"",path:"",affinities:"",archetype:"",prophecy:"",hidden:"",portrait:"",portraitIcon:"",heritage:"",heirVertente:"",quote:"",grade:"",attrs:Array(10).fill(0),talents:[0,0,0],status:[0,0,0,0],alphaStatus:[0,0,0,0],spent:[0,0,0,0],fame:0,internal:50,external:50,profession:"",skills:"",disciplines:"",defects:"",innates:[],purchased:[],flaws:[],vertentes:[],jutsus:Fe(),history:"",notes:"",earned:0,usedCoins:0,coins:Array(7).fill(0),extraAttr:0,extraTalent:0,extraStatus:0,extraPV:0,bonus:[0,0,0,0],approvedLevel:0,rps:[0,0,0,0,0,0],approvalNotes:"",dual:!1}}var ja=e=>e.reduce((a,o)=>a+Number(o||0),0);function k(e,{previewLevel:a=!1}={}){let o=G[e.cycle],r=o.coins+e.earned,s=Math.max(o.level,[0,150,500,1e3,1400,2e3].reduce((m,l,v)=>r>=l?v:m,0)),i=Math.max(o.level,Math.min(5,Math.floor(Number(e.approvedLevel)||0))),t=a?i:Math.max(o.level,Math.min(i,s)),n=R(e),d=o.attr+(n?2:0),c=o.talent,u=o.pv;for(let m=o.level+1;m<=t;m++)d+=[0,3,3,4,4,4][m],c+=[0,1,2,2,2,2][m],u+=[0,40,40,40,60,60][m];return c=Math.min(11,c),{c:o,hist:r,possible:s,heir:n,purchasedLimit:n?11:8,extraJutsuSlots:n?2:0,level:t,cap:[2,2,3,4,5,5][t],talentCap:t>=4?5:4,attrCap:[2,2,3,4,5,5][t]+(t===5?e.extraAttr:0),attrOverflowRemaining:t===5?e.extraAttr-e.attrs.reduce((m,l)=>m+Math.max(0,l-5),0):0,attr:d+e.extraAttr,talent:c+e.extraTalent+Ia(e),status:o.status+(n?50:0)+(e.cycle==="crystal"?(t-o.level)*20:0)+e.extraStatus,pv:u+(e.cycle==="crystal"?(t-o.level)*20:0)+e.extraPV,balance:r-e.usedCoins,pvSpent:e.vertentes.filter(m=>!m.free&&!(B(e)&&te.includes(m.name))).reduce((m,l)=>m+(K[l.name]||0),0)}}function Le(e){return e<5?"Desconhecido":e<10?"Conhecido localmente":e<15?"Reconhecido na vila":e<20?"Reconhecido no pa\xEDs":e<30?"Reconhecimento internacional":e<40?"Fama mundial":e<50?"Figura hist\xF3rica":"Lenda do mundo ninja"}function de(e){return e<=10?"Inimigo p\xFAblico":e<=20?"Aterrorizante":e<=30?"Malvisto":e<=40?"Controverso":e<60?"Neutro":e<70?"Bem-visto":e<80?"Respeitado":e<90?"Admirado":e<100?"Her\xF3i do povo":"Her\xF3i lend\xE1rio"}function wa(e){return e.clan==="Hoshigaki"&&!(e.innates||[]).some(a=>a.name==="Besta Sem Cauda"&&!a.extra)}function J(e,a={}){let o=k(e,a),r=[...P(e),...we(e,K)];e.willpowerAuto!==1&&r.push("Conferir o MP de For\xE7a de Vontade: ficha anterior ao c\xE1lculo autom\xE1tico."),$e(e.archetype)||r.push("Escolha um Arqu\xE9tipo Principal na aba Origem."),_(e)>40&&r.push("A Bolsa Ninja excede os 40 espa\xE7os de armamento b\xE1sico."),(e.innates||[]).length!==4&&r.push("Escolha as 4 Disciplinas Inatas, incluindo as obrigat\xF3rias do cl\xE3."),(e.purchased||[]).length>o.purchasedLimit&&r.push("M\xE1ximo de "+o.purchasedLimit+" Disciplinas Compr\xE1veis."),wa(e)&&r.push("Hoshigaki deve registrar Besta Sem Cauda entre as quatro Disciplinas Inatas."),r.push(...De(e)),e.name.trim()||r.push("Informe o nome do personagem."),!e.clan&&!e.path.trim()&&!R(e)&&r.push("Escolha um cl\xE3 ou descreva o caminho inicial."),(e.age<o.c.age[0]||e.age>o.c.age[1])&&r.push("A idade est\xE1 fora da faixa inicial do Ciclo."),e.cycle==="crystal"&&!e.dual&&r.push("Crystal \xE9 exclusivo de contas duplas.");for(let[s,i,t]of[["attrs",o.attr,"Atributos"],["talents",o.talent,"Talentos"],["status",o.status,"Status"]]){let n=ja(e[s]);n!==i&&r.push(`${t}: ${n}/${i} pontos distribu\xEDdos.`)}(e.attrs.some(s=>s>o.attrCap)||o.attrOverflowRemaining<0||e.talents.some(s=>s>o.talentCap))&&r.push("H\xE1 valores acima do teto do n\xEDvel."),e.attrs[9]===5&&!(e.innates||[]).some(s=>s.name==="Magnetismo")&&!/magnetismo|magnético/i.test(e.disciplines)&&r.push("Carisma Excelente exige a disciplina Magnetismo."),e.talents.some(s=>s===5)&&o.level<4&&r.push("O quinto ponto de Talento exige N\xEDvel \xD3timo."),o.pvSpent>o.pv&&r.push("O custo de Vertentes ultrapassa os pontos dispon\xEDveis."),e.vertentes.some(s=>s.name==="Dobra Elemental"&&(!s.free||R(e)&&s.name===e.heirVertente))&&!e.vertentes.some(s=>s.name==="Elemental")&&r.push("Dobra Elemental exige Elemental, salvo exce\xE7\xE3o expressa de cl\xE3."),o.balance<0&&r.push("Os gastos superam os Talism\xE3s hist\xF3ricos."),r.push(...Re(e,o.level)),e.age>=30&&r.push("Aplicar as consequ\xEAncias de envelhecimento conforme a regra; n\xE3o inclu\xEDdas automaticamente."),e.approvedLevel>o.possible&&r.push("O n\xEDvel registrado excede os marcos de Talism\xE3s.");for(let s=Math.max(2,o.c.level);s<o.level;s++){let i=s===4?3:2;e.rps[s]<i&&r.push(`Progress\xE3o: registre pelo menos ${i} RP(s) no n\xEDvel ${A[s]}.`)}return r}function Ia(e){return e.autoBenefits===1?Math.max(0,...(e.innates||[]).filter(a=>a.name==="Prod\xEDgio").map(a=>Math.min(2,Math.max(1,Number(a.level)||1)))):0}function ka(e,a){return e.autoBenefits===1&&(e.innates||[]).some(o=>o.name===["Vitalidade Excepcional","Besta Sem Cauda","F\xF4lego Inesgot\xE1vel",""][a])?200:0}var Va=Object.freeze({"Duro de Matar":[20,0,0,0],Sobrevivente:[20,0,0,20],Transcend\u00EAncia:[0,0,0,30]});function Da(e,a){return Object.entries(Va).reduce((o,[r,s])=>o+((e.purchased||[]).some(i=>i.name===r)&&s[a]||0),0)}var Fa=[0,40,80,100,130,160];function $a(e){let a=Math.max(0,Math.min(5,Math.floor(Number(e.attrs?.[6])||0)));return e.willpowerAuto===1?Fa[a]:0}function Q(e,a){return e.status[a]+Ie(e,a)+e.bonus[a]+ka(e,a)+Da(e,a)+(a===3?$a(e):0)}function Y(e,a){return(e[a]||[]).map(o=>`${o.name}${a==="flaws"?" \xB7 "+(ne(o.name)??"a avaliar")+" pontos":""} \u2014 ${a==="purchased"?"N\xEDvel \xFAnico":"N\xEDvel "+o.level}${o.extra?" \xB7 Extra":""}${o.origin?" \xB7 "+o.origin:""}${o.notes?`
`+o.notes:""}`).join(`
`)}var p=e=>String(e??"").replace(/\[/g,"\uFF3B").replace(/\]/g,"\uFF3D");function Me(e){let a=k(e),o=e.cycle==="exile"?"Sem v\xEDnculo com vila":$[e.village].name,r=[`[center][size=24][b]${p(e.name||"Personagem sem nome")}[/b][/size]`,`[i]${p(e.quote)}[/i][/center]`,`[b]${p(o)} \xB7 ${p(e.grade||a.c.grade)} \xB7 ${A[a.level]}[/b]`,`Ciclo: ${a.c.name} | Idade: ${e.age}`,`Cl\xE3 / Caminho: ${p(e.clan||e.path||"N\xE3o informado")}`,`Afinidades elementais: ${p(e.affinities||"N\xE3o informadas")}`,`Arqu\xE9tipo Principal: ${p(e.archetype||"N\xE3o informado")}`,`Profecia: ${p(e.prophecy||"Sem profecia")}`,`Poder Oculto: ${p(e.hidden||"Vago")}`];/^https:\/\//.test(e.portrait)&&r.splice(1,0,`[img]${e.portrait.replace(/[\[\]]/g,"")}[/img]`);let s=(i,t)=>r.push(`
[hr][size=18][b]${i}[/b][/size]
${t}`);return e.clan==="Sarutobi"&&s("HERAN\xC7AS SARUTOBI",p(Pe(e,a.level))),s("TALENTOS",w.map((i,t)=>`${i}: ${e.talents[t]} \u2014 ${A[e.talents[t]]}`).join(`
`)),s("ATRIBUTOS",j.map((i,t)=>`${i}: ${e.attrs[t]} \u2014 ${A[Math.min(5,e.attrs[t])]}`).join(`
`)),s("STATUS",["HP","CK","EN","MP"].map((i,t)=>{let n=Q(e,t);return`${i}: ${Math.max(0,n-e.spent[t])} / ${n}`}).join(`
`)),s("FAMA E REPUTA\xC7\xC3O",`Fama: ${e.fame} \u2014 ${Le(e.fame)}
Term\xF4metro Interno: ${e.internal}% \u2014 ${de(e.internal)}
Term\xF4metro Externo: ${e.external}% \u2014 ${de(e.external)}`),s("TALISM\xC3S",`Saldo: ${a.balance} | Total hist\xF3rico: ${a.hist} | Gastos: ${e.usedCoins}
${I.map((i,t)=>`${i[0]}: ${e.coins[t]}`).join(" \xB7 ")}`),s("BOLSA NINJA E ARSENAL",`Ryous: ${e.ryous||0}
Bolsa: ${_(e)}/40 espa\xE7os b\xE1sicos
${(e.inventory||[]).map(i=>`${p(i.name)} \u2014 ${i.quantity} no total \xB7 ${i.carried} transportados
${p(i.description)}${i.source?`
Origem: `+p(i.source):""}`).join(`
`)||"Nenhum item registrado."}`),s("PER\xCDCIAS E PROFISS\xC3O",`Profiss\xE3o: ${p(e.profession||"Vaga")}
${p(e.skills||"Nenhuma registrada")}`),s("DISCIPLINAS E DEFEITOS",`${p(Y(e,"innates")+`
`+Y(e,"purchased")+`
`+e.disciplines||"N\xE3o registrados")}
Defeitos: ${p(Y(e,"flaws")+`
`+e.defects||"N\xE3o registrados")}`),s("VERTENTES",e.vertentes.map(i=>`${p(i.name)}${i.free?" \u2014 gratuita por regra":""}`).join(`
`)||"Nenhuma registrada"),s("JUTSUS",e.jutsus.map(i=>`[spoiler="${p(i.name||"T\xE9cnica sem nome")}"][b]Rank ${i.rank} \xB7 ${p(i.art)}[/b]
Classe: ${p(i.type)}
Alcance: ${p(i.range)} | Selos: ${p(i.seals)}
Custo: ${p(i.cost)} | CD: ${p(i.cd)}
Requisitos: ${p(i.requirements)}
Origem: ${p(i.source)}
${p(i.description)}[/spoiler]`).join(`

`)||"Nenhuma t\xE9cnica registrada"),s("LA\xC7OS E AFINIDADES",(e.bonds||[]).map(i=>`${i.portrait?"[img]"+i.portrait+`[/img]
`:""}${p(i.name)} \u2014 ${p(i.bond)} \xB7 ${i.score}${i.compatible?" \xB7 Compat\xEDvel":""}`).join(`

`)||"Nenhum la\xE7o registrado"),s("HIST\xD3RIA",p(e.history||"A escrever")),s("ANOTA\xC7\xD5ES E REGISTROS",p(e.notes)+`
`+p(e.approvalNotes)),s("HIST\xD3RICO DE ATUALIZA\xC7\xD5ES",(e.audit||[]).map(i=>p(i.time+" \xB7 "+i.reviewer+" \xB7 "+i.decision+`
`+i.request+`
`+i.note)).join(`

`)||"Nenhuma decis\xE3o registrada."),s("CONFER\xCANCIA DO RASCUNHO",J(e).map(i=>"\u2022 "+p(i)).join(`
`)||"Confer\xEAncia b\xE1sica conclu\xEDda. Aguardando revis\xE3o da equipe."),r.join(`
`)}var Ge={name:"Nome",age:"Idade",village:"Vila (konoha / kiri / suna)",theme:"Tema (konoha / kiri / suna)",customColor:"Cor personalizada",cycle:"Ciclo (z / alpha / crystal / exile)",clan:"Cl\xE3",path:"Caminho",affinities:"Afinidades elementais",archetype:"Arqu\xE9tipo principal",prophecy:"Profecia",hidden:"Poder oculto",portrait:"URL do retrato",portraitIcon:"URL do \xEDcone do cabe\xE7alho",heritage:"Origem sem cl\xE3 (heir / vazio)",heirVertente:"Vertente gratuita de Herdeiro",quote:"Frase",grade:"Gradua\xE7\xE3o",fame:"Fama",internal:"Term\xF4metro interno",external:"Term\xF4metro externo",profession:"Profiss\xE3o",skills:"Per\xEDcias",disciplines:"Disciplinas \u2014 anota\xE7\xF5es",defects:"Defeitos \u2014 anota\xE7\xF5es",history:"Hist\xF3ria",notes:"Anota\xE7\xF5es",earned:"Talism\xE3s recebidos",usedCoins:"Talism\xE3s gastos",extraAttr:"Pontos extras de atributos",extraTalent:"Pontos extras de talentos",extraStatus:"Pontos extras de status",extraPV:"Pontos extras de vertentes",approvedLevel:"N\xEDvel aprovado (0 a 5)",approvalNotes:"Registros de aprova\xE7\xE3o",dual:"Conta dupla (sim / n\xE3o)",ryous:"Ryous",autoBenefits:"Benef\xEDcios iniciais aplicados",willpowerAuto:"MP autom\xE1tico por vontade (0 / 1)",forumPost:"Postagem vinculada"},Z={alphaStatus:["Status \u2014 benef\xEDcio Alpha",["HP","CK","EN","MP"]],attrs:["Atributos",j],talents:["Talentos",w],status:["Status \u2014 distribui\xE7\xE3o base",["HP","CK","EN","MP"]],bonus:["Status \u2014 b\xF4nus manuais",["HP","CK","EN","MP"]],spent:["Status \u2014 gastos atuais",["HP","CK","EN","MP"]],coins:["Invent\xE1rio de talism\xE3s",I.map(e=>e[0])],rps:["RPs por n\xEDvel",A]},ue={bonds:["La\xE7o",{portrait:"Imagem / retrato",name:"Nome",bond:"La\xE7o",score:"Pontua\xE7\xE3o",compatible:"Compat\xEDvel (sim / n\xE3o)"}],inventory:["Item",{id:"Identificador",name:"Nome",kind:"Categoria (basic / consumable / equipment / other)",quantity:"Quantidade total",carried:"Quantidade transportada",description:"Descri\xE7\xE3o",source:"Origem"}],innates:["Disciplina inata",{name:"Nome",level:"N\xEDvel",origin:"Origem",notes:"Anota\xE7\xF5es",extra:"Extra (sim / n\xE3o)"}],purchased:["Disciplina compr\xE1vel",{name:"Nome",level:"N\xEDvel",origin:"Origem",notes:"Anota\xE7\xF5es",extra:"Extra (sim / n\xE3o)"}],flaws:["Defeito",{name:"Nome",level:"N\xEDvel",origin:"Origem",notes:"Anota\xE7\xF5es",extra:"Extra (sim / n\xE3o)"}],vertentes:["Vertente",{name:"Nome",free:"Gratuita (sim / n\xE3o)",origin:"Origem da concess\xE3o"}],jutsus:["Jutsu",{name:"Nome",rank:"Rank",art:"Arte",type:"Classe",range:"Alcance",seals:"Selos",cost:"Custo",cd:"CD",requirements:"Requisitos",source:"Origem",description:"Descri\xE7\xE3o"}],audit:["Decis\xE3o da equipe",{id:"Identificador",request:"Solicita\xE7\xE3o",decision:"Decis\xE3o",reviewer:"Avaliador",time:"Data",note:"Parecer",proofs:"Comprovantes (lista JSON)",changes:"Altera\xE7\xF5es (lista JSON)"}]},Ua=new Set(["age","fame","internal","external","earned","usedCoins","extraAttr","extraTalent","extraStatus","extraPV","approvedLevel","ryous","autoBenefits","willpowerAuto","forumPost","level","quantity","carried"]),Ke=new Set(["dual","extra","free","compatible"]),La=e=>String(e??"").replace(/&/g,"&amp;").replace(/\[/g,"&#91;").replace(/\]/g,"&#93;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\r\n?/g,`
`),He=e=>e.replace(/&#91;/g,"[").replace(/&#93;/g,"]").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&");function _e(e,a){return Ke.has(e)?a?"sim":"n\xE3o":Array.isArray(a)?JSON.stringify(a):String(a??"")}function ce(e,a){return"[b]"+e+`[/b]
[table]
[tr][td]Registro[/td][td]`+e+`[/td][/tr]
`+a.map(([o,r])=>"[tr][td]"+o+"[/td][td]"+La(r)+"[/td][/tr]").join(`
`)+`
[/table]`}function Je(e){let a=e.indexOf("[b]SC_FICHA_V2[/b]"),o=e.indexOf("[b]FIM_SC_FICHA_V2[/b]");if(a<0||o<a)return e;let r=e.slice(a,o).replace(/\[table(?:=[^\]]*)?\]([\s\S]*?)\[\/table\]/gi,s=>s.replace(/(\[td(?:=[^\]]*)?\][\s\S]*?\[\/td\])\s*|(\[table(?:=[^\]]*)?\]|\[\/tr\])\s*(?=\[tr\]|\[\/table\])|(\[tr\])\s*(?=\[td(?:=[^\]]*)?\])/gi,(i,t,n,d)=>t||(n?n+`
`:d||i))).replace(/(\[\/b\])\s+(?=\[table(?:=[^\]]*)?\])/gi,`$1
`).replace(/(\[\/table\])\s+(?=\[b\]|$)/gi,`$1

`);return e.slice(0,a)+r+e.slice(o)}function Qe(e){let a=["[b]SC_FICHA_V2[/b]","[i]Edite os valores da segunda coluna. Preserve os r\xF3tulos e os blocos de tabela. Para adicionar um item, disciplina, vertente ou jutsu, copie uma tabela inteira do mesmo tipo. Campos vazios s\xE3o permitidos; use sim/n\xE3o nas op\xE7\xF5es.[/i]",ce("Ficha",Object.entries(Ge).map(([o,r])=>[r,_e(o,e[o])]))];for(let[o,[r,s]]of Object.entries(Z))a.push(ce(r,s.map((i,t)=>[i,(e[o]||[0,0,0,0])[t]])));a.push("[b]LA\xC7OS E AFINIDADES[/b]");for(let[o,[r,s]]of Object.entries(ue))for(let i of o==="bonds"&&!(e[o]||[]).length?[{portrait:"",name:"",bond:"",score:0,compatible:!1}]:e[o]||[])a.push(ce(r,Object.entries(s).map(([t,n])=>[n,_e(t,i[t])])));return a.push("[b]FIM_SC_FICHA_V2[/b]"),a.join(`

`)}function Be(e,a){if(e==="score"){if(!/^[+−-]?\d+$/.test(a.trim()))throw Error("Pontua\xE7\xE3o de la\xE7o inv\xE1lida.");let o=Number(a.trim().replace("\u2212","-"));if(!Number.isInteger(o)||o<-20||o>20)throw Error("A pontua\xE7\xE3o de cada la\xE7o deve ficar entre \u221220 e +20.");return o}if(Ua.has(e)){if(!/^\d+$/.test(a.trim())||!Number.isSafeInteger(Number(a)))throw Error("Valor num\xE9rico inv\xE1lido: "+e);return Number(a)}if(Ke.has(e)){if(!/^(sim|não|nao)$/i.test(a.trim()))throw Error("Use sim ou n\xE3o em "+e);return/^sim$/i.test(a.trim())}if(e==="proofs"||e==="changes"){let o;try{o=JSON.parse(a)}catch{throw Error("Lista JSON inv\xE1lida: "+e)}if(!Array.isArray(o)||o.some(r=>typeof r!="string"))throw Error("Lista inv\xE1lida: "+e);return o}return a}function Ye(e){let a;if(typeof e=="string"){if(e.length>18e5)throw Error("Ficha muito grande.");let s=e.indexOf("[b]SC_FICHA_V2[/b]"),i=e.indexOf("[b]FIM_SC_FICHA_V2[/b]");if(s<0||i<s)throw Error("Marcadores V2 ausentes ou incompletos.");a=[...e.slice(s,i).matchAll(/\[table(?:=[^\]]*)?\]([\s\S]*?)\[\/table\]/gi)].map(t=>[...t[1].matchAll(/\[tr\]\s*\[td(?:=[^\]]*)?\]([\s\S]*?)\[\/td\]\s*\[td(?:=[^\]]*)?\]([\s\S]*?)\[\/td\]\s*\[\/tr\]/gi)].map(n=>[He(n[1]),He(n[2])]))}else{if(!e?.textContent?.includes("SC_FICHA_V2")||!e.textContent.includes("FIM_SC_FICHA_V2"))throw Error("Marcadores V2 ausentes ou incompletos.");let s=i=>{let t=i.cloneNode(!0);return t.querySelectorAll("br").forEach(n=>n.replaceWith(`
`)),t.textContent.replace(/\r\n?/g,`
`)};a=Array.from(e.querySelectorAll("table")).map(i=>Array.from(i.rows).filter(t=>t.closest("table")===i).map(t=>Array.from(t.cells).map(s)))}let o={version:1};for(let s of Object.keys(ue))o[s]=[];let r=new Set;for(let s of a){if(s[0]?.[0]?.trim()!=="Registro")continue;let i=s[0][1].trim(),t=new Map;for(let c of s.slice(1)){if(c.length!==2)throw Error("Tabela inv\xE1lida: "+i);let u=c[0].trim();if(t.has(u))throw Error("Campo repetido: "+u);t.set(u,c[1])}let n,d;if(i==="Ficha")n=Ge,d=o;else{let c=Object.entries(Z).find(([,m])=>m[0]===i);if(c){if(r.has(i))throw Error("Se\xE7\xE3o repetida: "+i);if(r.add(i),o[c[0]]=c[1][1].map(m=>{if(!t.has(m))throw Error("Campo ausente: "+m);return Be("quantity",t.get(m))}),t.size!==c[1][1].length)throw Error("Campo desconhecido em "+i);continue}let u=Object.entries(ue).find(([,m])=>m[0]===i);if(!u)throw Error("Registro desconhecido: "+i);n=u[1][1],d={},o[u[0]].push(d)}if(i==="Ficha"){if(r.has(i))throw Error("Ficha repetida.");r.add(i)}for(let[c,u]of Object.entries(n)){if(!t.has(u)){if(i==="Ficha"&&["portraitIcon","heritage","heirVertente"].includes(c)||i==="Vertente"&&c==="origin"){d[c]="";continue}throw Error("Campo ausente: "+u)}d[c]=Be(c,t.get(u))}if([...t.keys()].some(c=>!Object.values(n).includes(c)))throw Error("Campo desconhecido em "+i)}for(let s of["Ficha",...Object.values(Z).map(i=>i[0])])if(s!==Z.alphaStatus[0]&&!r.has(s))throw Error("Se\xE7\xE3o ausente: "+s);return o}var Ze="https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site";var Ma=e=>new TextEncoder().encode(e.replace(/\r\n?|\n/g,`\r
`)).length;function y(e){let a=e.replace(/\[code(?:=[^\]]*)?\][\s\S]*?\[\/code\]/gi,"[code][/code]"),o=a.match(/\[\/?[a-z][a-z0-9]*(?:[^\]\r\n]*)\]/gi)||[],r=a.match(/[&<>"']/g)||[];return Ma(e)+o.length*16+r.length*5}var We=async e=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e))),a=>a.toString(16).padStart(2,"0")).join("");async function W(e,a){let o=await We(a),r=Ze+"/api/forum-records/"+e+"/"+o;if(!(await fetch(r,{method:"PUT",headers:{"Content-Type":"text/plain"},body:a,credentials:"omit"})).ok)throw Error("N\xE3o foi poss\xEDvel guardar os dados completos. Seu rascunho foi preservado; tente novamente antes de publicar.");let i="R2"+o;if(await U(e,i)!==a)throw Error("A confer\xEAncia dos dados guardados falhou. Nada foi preparado para envio.");return i}async function U(e,a){if(!/^R2[a-f0-9]{64}$/.test(a))throw Error("Refer\xEAncia do registro inv\xE1lida ou incompleta.");let o=await fetch(Ze+"/api/forum-records/"+e+"/"+a.slice(2),{credentials:"omit"});if(!o.ok)throw Error("N\xE3o foi poss\xEDvel carregar os dados completos. Tente novamente; n\xE3o envie uma edi\xE7\xE3o incompleta.");let r=await o.text();if(r.length>25e5||await We(r)!==a.slice(2))throw Error("O registro est\xE1 incompleto ou sua integridade n\xE3o confere.");return r}async function Xe(e){let a=new Uint8Array(await new Response(new Blob([JSON.stringify(e)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());return btoa(Array.from(a,o=>String.fromCharCode(o)).join(""))}function q(e){if(!e||e.version!==1)throw Error("Ficha incompat\xEDvel");let a=Ue();for(let o of Object.keys(a))typeof a[o]=="string"&&typeof e[o]=="string"&&(a[o]=e[o].slice(0,8e4)),typeof a[o]=="number"&&Number.isFinite(e[o])&&(a[o]=Math.max(0,Math.floor(e[o])));if(a.heritage=a.heritage==="heir"?"heir":"",a.portraitIcon=a.portraitIcon.trim().replace(/^https:\/\/2img\.net\/i\.imgur\.com\//,"https://i.imgur.com/"),a.portraitIcon){let o;try{o=new URL(a.portraitIcon)}catch{throw Error("Informe uma URL HTTPS v\xE1lida para o \xEDcone do cabe\xE7alho.")}if(o.protocol!=="https:"||o.username||o.password)throw Error("Informe uma URL HTTPS v\xE1lida para o \xEDcone do cabe\xE7alho.");a.portraitIcon=o.href}if(a.portrait=a.portrait.replace(/^https:\/\/2img\.net\/i\.imgur\.com\//,"https://i.imgur.com/"),a.willpowerAuto=e.willpowerAuto===1?1:0,!G[a.cycle]||!$[a.village])throw Error("Origem inv\xE1lida");$[a.theme]||(a.theme="konoha"),a.customColor=/^#[0-9a-f]{6}$/i.test(a.customColor)?a.customColor.toUpperCase():"",a.approvedLevel=Math.min(5,a.approvedLevel),a.fame=Math.min(50,a.fame),a.internal=Math.min(100,a.internal),a.external=Math.min(100,a.external),a.dual=e.dual===!0,a.ryous=Math.min(999999999999,a.ryous),a.inventory=Te(e.inventory),a.bonds=Ne(e.bonds),a.audit=(Array.isArray(e.audit)?e.audit:[]).filter(o=>o&&typeof o=="object"&&["approved","rejected","correction"].includes(o.decision)).slice(-500).map(o=>({id:String(o.id||"").slice(0,80),request:String(o.request||"").slice(0,500),decision:o.decision,reviewer:String(o.reviewer||"").slice(0,120),time:String(o.time||"").slice(0,40),note:String(o.note||"").slice(0,6e3),proofs:(Array.isArray(o.proofs)?o.proofs:[]).map(String).slice(0,20),changes:(Array.isArray(o.changes)?o.changes:[]).map(String).slice(0,60)}));for(let[o,r,s]of[["attrs",10,Number.MAX_SAFE_INTEGER],["talents",3,5],["alphaStatus",4,1e6],["status",4,1e6],["spent",4,1e6],["bonus",4,1e6],["coins",7,1e6],["rps",6,1e4]])Array.isArray(e[o])&&e[o].length===r&&(a[o]=e[o].map(i=>Math.min(s,Math.max(0,Math.floor(Number(i)||0)))));a.vertentes=(Array.isArray(e.vertentes)?e.vertentes:[]).filter(o=>o&&Object.hasOwn(K,o.name)).slice(0,60).map(o=>({name:o.name,free:o.free===!0,...o.origin==="Cl\xE3 Sarutobi"?{origin:o.origin}:{}})),a.jutsus=(Array.isArray(e.jutsus)?e.jutsus:[]).filter(o=>o&&typeof o=="object").slice(0,300).map(o=>{let r={};for(let s of["name","art","type","range","seals","cost","cd","requirements","source","description"])r[s]=String(o[s]||"").slice(0,5e4);return r.rank=["E","D","C","B","A","S","\u2014"].includes(o.rank)?o.rank:"E",r});for(let o of["innates","purchased","flaws"])a[o]=(Array.isArray(e[o])?e[o]:[]).filter(r=>r&&typeof r=="object").slice(0,50).map(r=>({name:String(r.name||"").slice(0,120),level:Math.max(1,Math.min(2,Number(r.level)||1)),origin:String(r.origin||"").slice(0,300),notes:String(r.notes||"").slice(0,5e3),extra:r.extra===!0}));return a}function E(e){let a=new TextEncoder().encode(JSON.stringify(q(e)));return btoa(Array.from(a,o=>String.fromCharCode(o)).join(""))}function b(e){if(typeof e!="string"||e.length>18e5)throw Error("Ficha muito grande");return q(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(e),a=>a.charCodeAt(0)))))}function ea(e){return Qe(q(e))}async function Ha(raw){
 const sheet=q(raw), packed=await Xe(sheet), reference=await W('sheet',packed);
 return '[b]Ficha de '+sheet.name.replace(/[\[\]]/g,'').slice(0,200)+'[/b]\nFicha completa disponível no painel interativo. Alterações dependem da equipe.\n\n[code]SC_FICHA_V1:'+reference+'[/code]';
}function _a(e){return Me(e)+`

[code]SC_FICHA_V1:`+E(e)+"[/code]"}async function V(e){let a=typeof e=="string"?e:e?.textContent||"";if(a.includes("SC_FICHA_V2"))return q(Ye(e));let o=a.match(/SC_FICHA_V1:([A-Za-z0-9+/=]+)/);if(!o)throw Error("Ficha V1 ou V2 n\xE3o encontrada.");if(o[1].startsWith("R2"))return V("SC_FICHA_V1:"+await U("sheet",o[1]));if(!o[1].startsWith("H4sI"))return b(o[1]);let r=Uint8Array.from(atob(o[1]),d=>d.charCodeAt(0)),s=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip")).getReader(),i=0,t=[],n=new TextDecoder;for(;;){let{value:d,done:c}=await s.read();if(c)break;if(i+=d.length,i>135e4)throw await s.cancel(),Error("Ficha muito grande.");t.push(n.decode(d,{stream:!0}))}return q(JSON.parse(t.join("")+n.decode()))}var me=[{id:"lacos",icon:"\u7E01",name:"La\xE7os e afinidades",hint:"Personagens, rela\xE7\xF5es, pontua\xE7\xE3o e Compatibilidade.",keys:["bonds"]},{id:"origem",icon:"\u2302",name:"Identidade e origem",hint:"Nome, idade, cl\xE3, Arqu\xE9tipo e Profecia.",keys:["name","age","village","cycle","clan","path","affinities","archetype","prophecy","hidden","dual","portrait","portraitIcon","heritage","heirVertente","quote","theme","customColor"]},{id:"desenvolvimento",icon:"\u2726",name:"N\xEDvel, talentos e progress\xE3o",hint:"Solicitar mudan\xE7a de n\xEDvel, gradua\xE7\xE3o e artes shinobi.",keys:["talents","extraTalent","approvedLevel","grade","rps","approvalNotes"]},{id:"atributos",icon:"\u2725",name:"Atributos",hint:"Distribui\xE7\xE3o e pontos extras de atributos.",keys:["attrs","extraAttr"]},{id:"reservas",icon:"\u2661",name:"Status",hint:"HP, CK, EN, MP, reservas e b\xF4nus.",keys:["alphaStatus","status","willpowerAuto","spent","bonus","extraStatus"]},{id:"reputacao",icon:"\u25CE",name:"Fama e reputa\xE7\xE3o",hint:"Fama e term\xF4metros interno e externo.",keys:["fame","internal","external"]},{id:"recursos",icon:"\u25C7",name:"Talism\xE3s",hint:"Recebimentos, gastos e pedras do invent\xE1rio.",keys:["earned","usedCoins","coins"]},{id:"disciplinas",icon:"\u2726",name:"Disciplinas e defeitos",hint:"Adicionar, evoluir ou corrigir caracter\xEDsticas.",keys:["innates","purchased","flaws","disciplines","defects"]},{id:"pericias",icon:"\u2659",name:"Per\xEDcias e profiss\xE3o",hint:"Registrar a profiss\xE3o e conhecimentos adquiridos.",keys:["profession","skills"]},{id:"bag",icon:"\u25A3",name:"Arsenal e Ryous",hint:"Itens, quantidades, transporte e saldo.",keys:["inventory","ryous"]},{id:"arsenal",icon:"\u5DFB",name:"Jutsus e vertentes",hint:"Novas t\xE9cnicas, especializa\xE7\xF5es e seus detalhes.",keys:["jutsus","vertentes","extraPV"]},{id:"historia",icon:"\u2637",name:"Hist\xF3ria e registros",hint:"Acontecimentos e anota\xE7\xF5es da campanha.",keys:["history","notes"]}],L={alphaStatus:"Status adicionais da Gera\xE7\xE3o Alpha",bonds:"La\xE7os e afinidades",name:"Nome",age:"Idade",village:"Vila",cycle:"Ciclo de Vida",clan:"Cl\xE3",path:"Caminho inicial",affinities:"Afinidades elementais",archetype:"Arqu\xE9tipo Principal",prophecy:"Profecia",hidden:"Poder Oculto",dual:"Conta dupla",portrait:"Retrato",portraitIcon:"\xCDcone do cabe\xE7alho",heritage:"Origem Herdeiro",heirVertente:"Vertente gratuita de Herdeiro",quote:"Frase",theme:"Paleta",customColor:"Cor personalizada",talents:"Artes shinobi",extraTalent:"Talentos extras",approvedLevel:"N\xEDvel registrado",grade:"Gradua\xE7\xE3o",rps:"RPs de progress\xE3o",approvalNotes:"Justificativas de progress\xE3o",attrs:"Atributos",extraAttr:"Atributos extras",willpowerAuto:"C\xE1lculo de MP de For\xE7a de Vontade",status:"Distribui\xE7\xE3o de Status",spent:"Reservas gastas",bonus:"B\xF4nus de Status",extraStatus:"Status extras",fame:"Fama",internal:"Term\xF4metro interno",external:"Term\xF4metro externo",earned:"Talism\xE3s recebidos",usedCoins:"Talism\xE3s gastos",coins:"Pedras no invent\xE1rio",innates:"Disciplinas Inatas",purchased:"Disciplinas Compr\xE1veis",flaws:"Defeitos",disciplines:"Benef\xEDcios de origem",defects:"Desvirtudes registradas",profession:"Profiss\xE3o",skills:"Per\xEDcias",inventory:"Itens do Arsenal",ryous:"Ryous",jutsus:"Jutsus",vertentes:"Vertentes",extraPV:"Pontos de Vertentes extras",history:"Hist\xF3ria",notes:"Anota\xE7\xF5es de campanha"};function aa(e){return me.find(a=>a.keys.includes(e))}function oa(e,a){if(a==null||a==="")return"N\xE3o informado";if(typeof a=="boolean")return a?"Sim":"N\xE3o";if(e==="willpowerAuto")return a===1?"Autom\xE1tico":"Anterior \u2014 conferir b\xF4nus manuais";if(e==="approvedLevel")return A[a]||String(a);if(e==="village"||e==="theme")return{konoha:"Konohagakure",kiri:"Kirigakure",suna:"Sunagakure"}[a]||String(a);if(e==="cycle")return{z:"Gera\xE7\xE3o Z",alpha:"Gera\xE7\xE3o Alpha",crystal:"Gera\xE7\xE3o Crystal",exile:"Exilados"}[a]||String(a);let o={alphaStatus:["HP","CK","EN","MP"],attrs:j,talents:w,status:["HP","CK","EN","MP"],spent:["HP","CK","EN","MP"],bonus:["HP","CK","EN","MP"],rps:A,coins:I.map(r=>r[0])}[e];return o&&Array.isArray(a)?a.map((r,s)=>o[s]+": "+r).join(`
`):Array.isArray(a)?a.map(r=>{if(!r||typeof r!="object")return String(r);if(e==="inventory")return r.name+" \u2014 total: "+r.quantity+" \xB7 na bolsa: "+r.carried+(r.description?`
`+r.description:"")+(r.source?`
Origem: `+r.source:"");if(e==="vertentes")return r.name+(r.free?" \xB7 gratuita":"");let s={portrait:"Retrato",bond:"La\xE7o",score:"Pontua\xE7\xE3o",compatible:"Compat\xEDvel",name:"Nome",level:"N\xEDvel",origin:"Origem",notes:"Observa\xE7\xF5es",extra:"Extra",art:"Arte",rank:"Rank",type:"Classe",range:"Alcance",seals:"Selos",cost:"Custo",cd:"Cooldown",requirements:"Requisitos",source:"Origem",description:"Descri\xE7\xE3o"};return Object.entries(r).filter(([i,t])=>s[i]&&t!==""&&t!==!1).map(([i,t])=>s[i]+": "+(typeof t=="boolean"?"Sim":t)).join(`
`)}).join(`

`)||"Nenhum registro":String(a)}var Ba=new Set([...me.map(e=>e.name),"Talentos e progress\xE3o"]);function pe(e){let a=[],o={title:"Justificativa",lines:[]};for(let r of String(e||"").replace(/\r\n?/g,`
`).split(`
`))Ba.has(r.trim())?(o.lines.some(s=>s.trim())&&a.push(o),o={title:r.trim(),lines:[]}):o.lines.push(r);return o.lines.some(r=>r.trim())&&a.push(o),a.map(r=>{let s=r.lines.slice(),i=[],t=s.findIndex(n=>/^Comprovantes:\s*$/i.test(n.trim()));if(t>=0){let n=s.slice(t+1).filter(d=>d.trim());n.length&&n.every(d=>/^https:\/\/\S+$/i.test(d.trim()))&&(i.push(...n.map(d=>d.trim())),s.splice(t))}return{title:r.title,text:s.join(`
`).trim(),proofs:i}})}function X(e,a){let o=oa(e,a);return Array.isArray(a)?o.replace(/\\n/g,`
`):o}var S=e=>String(e??"").replaceAll("[","\uFF3B").replaceAll("]","\uFF3D");function Ga(e){let a=X(e.key,e.before),o=X(e.key,e.after);if(a.length+o.length<=2e3)return"[table][tr][td][b]Atual[/b][/td][td][b]Solicitado[/b][/td][/tr][tr][td]"+S(a)+"[/td][td]"+S(o)+"[/td][/tr][/table]";if(Array.isArray(e.before)&&Array.isArray(e.after)){let r=n=>n?.name||n?.id||JSON.stringify(n).slice(0,80),s=e.after.filter(n=>!e.before.some(d=>r(d)===r(n))),i=e.before.filter(n=>!e.after.some(d=>r(d)===r(n))),t=e.after.filter(n=>e.before.some(d=>r(d)===r(n)&&JSON.stringify(d)!==JSON.stringify(n)));return S("Registros: "+e.before.length+" \u2192 "+e.after.length+`.
`+[["Adicionados",s],["Removidos",i],["Alterados",t]].filter(([,n])=>n.length).map(([n,d])=>n+": "+d.map(r).join(", ")).join(`
`)).slice(0,1800)+`
Confira os textos completos em \u201CVer antes e depois\u201D.`}return"Texto atualizado ("+a.length+" \u2192 "+o.length+" caracteres). Confira o conte\xFAdo completo em \u201CVer antes e depois\u201D."}function ra(e,a,o,r){let s=["[b][size=18]SOLICITA\xC7\xC3O DE ATUALIZA\xC7\xC3O[/size][/b]","[b]Situa\xE7\xE3o:[/b] Aguardando a equipe","[b]Personagem:[/b] "+S(a).slice(0,200),"[b]Ficha:[/b] https://nsc-rpg.forumeiros.com/viewtopic?p="+e.post+"#"+e.post,"[b]Pedido:[/b] "+S(e.id),"","[b][size=16]Justificativas por se\xE7\xE3o[/size][/b]"];for(let d of pe(e.reason))s.push("[quote][b]"+S(d.title)+`[/b]

`+S(d.text)+(d.proofs.length?`

[b]Comprovantes[/b]
`+d.proofs.map((c,u)=>u+1+". "+S(c)).join(`
`):"")+"[/quote]");s.push("[b][size=16]Altera\xE7\xF5es propostas[/size][/b]");for(let d of o)s.push("[b]"+S(L[d.key]||d.key)+`[/b]
`+Ga(d));s.push("[b]Todos os comprovantes[/b]",...e.proofs.map((d,c)=>c+1+". "+S(d)),"","[code]SC_UPDATE_V1:"+r+"[/code]","","A exist\xEAncia do link n\xE3o comprova a recompensa. Somente uma decis\xE3o da equipe altera a ficha.");let i=s.findIndex(d=>d.startsWith("[code]SC_UPDATE_V1:")),t=s.splice(i,1)[0];s.splice(5,0,t);let n=s.join(`

`);return y(n)<=12e3?n:s.slice(0,6).join(`

`)+`

[b]Se\xE7\xF5es alteradas[/b]
`+o.map(d=>S(L[d.key]||d.key)).join(`
`)+`

Os motivos, comprovantes e valores completos est\xE3o no painel de confer\xEAncia deste pedido.`}var Ka=["alphaStatus","bonds","name","age","village","theme","customColor","portraitIcon","heritage","heirVertente","cycle","clan","path","affinities","archetype","prophecy","hidden","portrait","quote","grade","attrs","talents","status","willpowerAuto","spent","fame","internal","external","profession","skills","disciplines","defects","innates","purchased","flaws","vertentes","jutsus","history","notes","earned","usedCoins","coins","extraAttr","extraTalent","extraStatus","extraPV","bonus","approvedLevel","rps","approvalNotes","dual","ryous","inventory"];function ee(e,a){let o=q(e),r=q(a);return Ka.filter(s=>JSON.stringify(o[s])!==JSON.stringify(r[s])).map(s=>({key:s,before:o[s],after:r[s]}))}function z(e){if(!e||e.version!==1||!/^[a-zA-Z0-9-]{8,80}$/.test(e.id))throw Error("Solicita\xE7\xE3o inv\xE1lida.");let a=Number(e.post);if(!Number.isSafeInteger(a)||a<1)throw Error("Ficha n\xE3o vinculada.");let o=b(e.base),r=b(e.proposed),s=String(e.reason||"").trim().slice(0,6e3),i=[...new Set((Array.isArray(e.proofs)?e.proofs:[]).map(n=>{let d=String(n).replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g,"").trim(),c=/^nsc-rpg\.forumeiros\.com(?:[/?#]|$)/i.test(d)?"https://"+d:d,u;try{u=new URL(c)}catch{throw Error("Comprovante inv\xE1lido. Cole o endere\xE7o completo do t\xF3pico, come\xE7ando com https://. Use um link por linha.")}if(u.protocol!=="https:"||u.username||u.password)throw Error("Comprovantes devem ser links HTTPS.");return u.href}))].slice(0,20),t=P(r);if(t.length)throw Error(t.join(" "));if(!s||!i.length)throw Error("Informe o motivo e pelo menos um comprovante.");if(!ee(o,r).length)throw Error("N\xE3o h\xE1 altera\xE7\xF5es para solicitar.");return{version:1,id:e.id,post:a,base:E(o),proposed:E(r),reason:s,proofs:i,created:String(e.created||"").slice(0,40)}}function Ja(e){return btoa(Array.from(new TextEncoder().encode(JSON.stringify(z(e))),a=>String.fromCharCode(a)).join(""))}function Qa(e){if(typeof e!="string"||e.length>25e5)throw Error("Solicita\xE7\xE3o muito grande.");return z(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(e),a=>a.charCodeAt(0)))))}async function sa(e){let a=z(e),o=JSON.stringify({...a,base:b(a.base),proposed:b(a.proposed)}),r=new Blob([o]).stream().pipeThrough(new CompressionStream("gzip")),s=new Uint8Array(await new Response(r).arrayBuffer()),i=btoa(Array.from(s,t=>String.fromCharCode(t)).join(""));return W("update",i)}async function N(e){if(typeof e!="string"||e.length>25e5)throw Error("Solicita\xE7\xE3o muito grande.");if(e.startsWith("R2"))return N(await U("update",e));if(!e.startsWith("H4sI"))return Qa(e);let a=Uint8Array.from(atob(e),n=>n.charCodeAt(0)),o=new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip")).getReader(),r=new TextDecoder,s=0,i="";for(;;){let{value:n,done:d}=await o.read();if(d)break;if(s+=n.length,s>25e5)throw await o.cancel(),Error("Solicita\xE7\xE3o muito grande.");i+=r.decode(n,{stream:!0})}let t=JSON.parse(i+r.decode());return z({...t,base:E(t.base),proposed:E(t.proposed)})}function ia(e,a){let o=z(e),r=b(o.base),s=b(o.proposed),i=ra(o,r.name,ee(r,s),a??Ja(o));if(y(i)>12e3)throw Error("O pedido excede o espa\xE7o seguro. Reabra a revis\xE3o para guardar os dados completos antes de enviar. O rascunho permanece salvo.");return i}async function Ya(e){if(y(e)>6e4)throw Error("A mensagem excede o espa\xE7o seguro ap\xF3s o processamento do f\xF3rum. Prepare novamente pelo painel para usar o formato compacto. Seu rascunho n\xE3o foi apagado.");let a=e.match(/SC_UPDATE_V1:([A-Za-z0-9+/=]+)/);if(e.includes("SC_UPDATE_V1:")){if(!a)throw Error("C\xF3digo do pedido incompleto. Prepare novamente pelo criador.");try{await N(a[1])}catch{throw Error("Os dados do pedido est\xE3o incompletos ou indispon\xEDveis. Prepare novamente pelo criador; nada foi enviado.")}}else/SC_FICHA_V[12]/.test(e)&&await V(e)}function Za(e,a){let o=e.closest("form");if(!o||o.scCompleteRecordGuard)return;o.scCompleteRecordGuard=!0;let r="",s=!1;o.addEventListener("submit",async i=>{let t=a?.val()??e.value;if(!(!/SC_(?:UPDATE|FICHA)_V/.test(t)||t===r)&&(i.preventDefault(),i.stopImmediatePropagation(),!s)){s=!0;try{if(await Ya(t),(a?.val()??e.value)!==t)throw Error("A mensagem mudou durante a confer\xEAncia. Confira e tente enviar novamente.");r=t,a&&(a.sourceMode(!0),a.val(t)),e.value=t,o.requestSubmit(i.submitter)}catch(n){alert(n.message)}finally{s=!1}}},!0)}function Wa(e,a){if(!a||a.scSheetNewlinesGuard)return;a.scSheetNewlinesGuard=!0;let o=a.val;a.val=function(...r){let s=o.apply(this,r);return typeof r[0]!="string"&&typeof s=="string"?Je(s):s},Za(e,a)}if(typeof window<"u"){let e=()=>{let a=document.querySelector('textarea[name="message"]');if(!a||!window.jQuery?.fn?.sceditor)return!1;let o=window.jQuery(a).sceditor("instance");return o?(Wa(a,o),!0):!1};if(!e()){let a=0,o=setInterval(()=>{(e()||++a>=60)&&clearInterval(o)},500)}}var f=(e,a,o)=>{let r=document.createElement(e);return a&&(r.className=a),o!==void 0&&(r.textContent=o),r};function na(){if(document.getElementById("sc-request-presentation-style"))return;let e=f("style");e.id="sc-request-presentation-style",e.textContent=`
.sc-request-readable{font:14px/1.65 Arial,sans-serif;overflow-wrap:anywhere;min-width:0}
.sc-request-readable h3,.sc-request-readable h4{font-family:inherit;line-height:1.4;margin:0 0 10px;font-weight:700;color:inherit}
.sc-request-readable h3{font-size:18px}.sc-request-readable h4{font-size:14px}
.sc-request-readable p{margin:0 0 12px}.sc-request-readable .sc-request-text{white-space:pre-wrap;margin:0}
.sc-request-group{padding:16px 0;border-top:1px solid var(--sc-line,#cddcc1)}
.sc-request-proofs{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.sc-request-readable .sc-request-proof{display:inline-block;padding:6px 10px;border:1px solid var(--sc-line,#cddcc1);border-radius:7px;font-size:12px;line-height:1.4;text-decoration:none;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere}
.sc-request-readable details{margin-top:16px;border-top:1px solid var(--sc-line,#cddcc1);padding-top:14px}
.sc-request-readable summary{cursor:pointer;font-weight:bold;margin-bottom:12px}
.sc-request-change{margin:12px 0 18px}.sc-request-values{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.sc-request-value{min-width:0;padding:12px;border:1px solid var(--sc-line,#cddcc1);border-radius:8px;background:rgba(255,255,255,.45)}
.sc-request-value small{display:block;font-size:11px;font-weight:bold;letter-spacing:.05em;margin-bottom:7px}
.sc-request-value pre{margin:0!important;padding:0!important;border:0!important;background:transparent!important;color:inherit!important;font:13px/1.65 Arial,sans-serif!important;white-space:pre-wrap!important;overflow-wrap:anywhere;max-height:320px;overflow:auto}
.sc-request-status{margin:10px 0 20px!important;padding:12px 14px;border:1px solid var(--sc-line,#cddcc1);border-radius:8px;white-space:pre-line}
.sc-request-status strong{display:block;font-size:13px}.sc-request-status small{display:block;margin:5px 0 0}.sc-request-status p{margin:10px 0 0!important;white-space:pre-wrap}
@media(max-width:600px){.sc-request-values{grid-template-columns:1fr}.sc-request-group{padding:14px 0}}
`,document.head.append(e)}function ta(e,a){let o=f("a","sc-request-proof","Comprovante "+a+" \u2197");return o.href=e,o.target="_blank",o.rel="noopener noreferrer",o.title=e,o}function da(e,a,{expanded:o=!1}={}){na(),e.classList.add("sc-request-readable");let r=pe(a.reason),s=new Set;for(let c of r){let u=f("section","sc-request-group");u.append(f("h4","",c.title),f("p","sc-request-text",c.text));let m=f("div","sc-request-proofs");for(let l of c.proofs){let v=l;try{v=new URL(l).href}catch{}let g=a.proofs.indexOf(v);if(g<0){u.append(f("p","sc-request-text",l));continue}m.append(ta(v,g+1)),s.add(v)}m.childNodes.length&&u.append(m),e.append(u)}let i=a.proofs.filter(c=>!s.has(c));if(i.length){let c=f("section","sc-request-group");c.append(f("h4","","Comprovantes"));let u=f("div","sc-request-proofs");for(let m of i)u.append(ta(m,a.proofs.indexOf(m)+1));c.append(u),e.append(c)}let t=ee(b(a.base),b(a.proposed)),n=f("details","sc-request-diff");n.open=o,n.append(f("summary","","Ver antes e depois \xB7 "+t.length+" campo(s) alterado(s)"));let d=new Map;for(let c of t){let u=aa(c.key)?.name||"Outras altera\xE7\xF5es";d.has(u)||d.set(u,[]),d.get(u).push(c)}for(let[c,u]of d){let m=f("section","sc-request-group");m.append(f("h4","",c));for(let l of u){let v=f("article","sc-request-change");v.append(f("h4","",L[l.key]||l.key));let g=f("div","sc-request-values");for(let[h,x]of[["ATUAL",l.before],["SOLICITADO",l.after]]){let O=f("div","sc-request-value");O.append(f("small","",h),f("pre","",X(l.key,x))),g.append(O)}v.append(g),m.append(v)}n.append(m)}e.append(n)}function ca(e,a){if(na(),e.classList.add("sc-request-status"),e.replaceChildren(),!a){e.append(f("strong","","Pendente"),f("small","","A ficha oficial ainda n\xE3o foi alterada."));return}e.append(f("strong","",{approved:"Aprovado e aplicado",rejected:"Recusado",correction:"Corre\xE7\xE3o solicitada"}[a.decision]||a.decision));let o=new Date(a.time),r=Number.isNaN(o.getTime())?a.time:new Intl.DateTimeFormat("pt-BR",{dateStyle:"short",timeStyle:"short",timeZone:"America/Sao_Paulo"}).format(o);e.append(f("small","",a.reviewer+" \xB7 "+r+" (Bras\xEDlia)")),a.note&&e.append(f("small","","PARECER DA EQUIPE"),f("p","",a.note))}var oe={approved:"Aprovada",rejected:"Recusada",correction:"A corrigir"},fe="sc-request-title-queue-v1",ae=new Map,ua=Promise.resolve(),ma=Date.now(),le=!1;function re(e,a){return oe[a]?String(e).replace(/\bpendente\b/gi,oe[a]):String(e)}function ve(){try{return JSON.parse(localStorage.getItem(fe)||"[]")}catch{return[]}}function la(e,a,o){let r=e.audit.find(s=>s.id===a.id);if(r)try{let s=ve().filter(i=>i.id!==r.id);s.push({id:r.id,sheetPost:a.post,url:o,decision:r.decision}),localStorage.setItem(fe,JSON.stringify(s.slice(-20)))}catch{}}function pa(e){try{localStorage.setItem(fe,JSON.stringify(ve().filter(a=>a.id!==e)))}catch{}}function fa(e,a){if(/^\/(?:t\d+|viewtopic)/.test(location.pathname))for(let o of ve()){if(o.sheetPost!==a)continue;e.audit.find(s=>s.id===o.id&&s.request===o.url&&s.decision===o.decision)&&M(o).catch(s=>ge(document.querySelector(".sc-sheet-rendered")||document.querySelector(".post-entry"),s,o))}}function ge(e,a,o){if(!e||e.querySelector(".sc-title-error"))return;let r=document.createElement("p");if(r.className="sc-title-error",r.textContent="A decis\xE3o est\xE1 salva, mas o t\xEDtulo do pedido n\xE3o foi atualizado: "+a.message+" ",a.code==="SC_HUMAN_VERIFICATION"&&o.requestPost){let s=document.createElement("a");s.textContent="Concluir altera\xE7\xE3o do t\xEDtulo \u2197",s.href="/post?p="+o.requestPost+"&mode=editpost#sc-title="+encodeURIComponent(JSON.stringify(o)),s.target="_blank",s.rel="noopener",r.append(s)}else{let s=document.createElement("button");s.type="button",s.textContent="Atualizar t\xEDtulo",s.onclick=()=>{r.remove();try{sessionStorage.removeItem("sc-title-attempt:"+o.id+":"+o.decision)}catch{}M(o).catch(i=>ge(e,i,o))},r.append(s)}e.append(r)}function va(e,a,o,r){let s={id:a.id,sheetPost:a.post,url:r,decision:o.decision};M(s).catch(i=>ge(e,i,s))}function M(e,{delayMs:a=15e3}={}){let o=e.id+":"+e.decision;if(ae.has(o))return ae.get(o);try{if(sessionStorage.getItem("sc-title-attempt:"+o)){let s=JSON.parse(sessionStorage.getItem("sc-title-error:"+o)||"null");if(s){e.requestPost=s.requestPost;let i=Error(s.message);return i.code=s.code,Promise.reject(i)}return Promise.resolve()}sessionStorage.setItem("sc-title-attempt:"+o,"1"),sessionStorage.removeItem("sc-title-error:"+o)}catch{}let r=ua.then(async()=>{if(location.origin!=="https://nsc-rpg.forumeiros.com"||!oe[e.decision])throw Error("Origem ou decis\xE3o inv\xE1lida.");let s=new URL(e.url,location.origin);if(s.origin!==location.origin||!/^\/t\d+/.test(s.pathname))throw Error("Solicita\xE7\xE3o inv\xE1lida.");async function i(){if(le)throw Error("O f\xF3rum limitou as requisi\xE7\xF5es. Reabra a p\xE1gina mais tarde.");let l=a-(Date.now()-ma);l>0&&await new Promise(v=>setTimeout(v,l)),ma=Date.now()}let t=l=>{if(/too many requests/i.test(l.body?.textContent||""))throw le=!0,Error("O f\xF3rum limitou as requisi\xE7\xF5es.");return l};await i();let n=await fetch(s.href,{credentials:"same-origin",cache:"no-store"});if(n.status===429&&(le=!0),!n.ok)throw Error("N\xE3o foi poss\xEDvel consultar o pedido.");let d=t(new DOMParser().parseFromString(await n.text(),"text/html"));if(!d.querySelector('a[href^="/f17-"]'))throw Error("Pedido fora da \xE1rea de atualiza\xE7\xF5es.");let c=0;for(let l of d.querySelectorAll(".post-entry")){let v=l.textContent.match(/SC_UPDATE_V1:([A-Za-z0-9+/=]+)/);if(!v)continue;let g=await N(v[1]);if(g.id===e.id&&g.post===e.sheetPost){c=Number(l.closest(".post")?.className.match(/post--(\d+)/)?.[1]||0);break}}if(!c)throw Error("Pedido n\xE3o encontrado.");e.requestPost=c;let u=document.createElement("iframe");u.hidden=!0,u.setAttribute("sandbox","allow-forms allow-same-origin"),u.title="Atualiza\xE7\xE3o do t\xEDtulo do pedido",document.body.append(u);async function m(l){return await i(),new Promise((v,g)=>{let h=setTimeout(()=>{x(),g(Error("O f\xF3rum demorou para responder \xE0 atualiza\xE7\xE3o do t\xEDtulo."))},45e3),x=()=>{clearTimeout(h),u.removeEventListener("load",O)};function O(){try{if(u.contentWindow.location.href==="about:blank")return;let C=t(u.contentDocument);C.querySelectorAll('meta[http-equiv="refresh" i]').forEach(D=>D.remove()),x(),v(C)}catch(C){x(),g(C)}}u.addEventListener("load",O);try{l()}catch(C){x(),g(C)}})}try{let l="/post?p="+c+"&mode=editpost",v=await m(()=>{u.src=l}),g=v.querySelector('textarea[name="message"]'),h=g?.closest("form"),x=h?.querySelector('[name="subject"]');if(!h||!x||Number(h.querySelector('[name="p"]')?.value)!==c||h.querySelector('[name="mode"]')?.value!=="editpost")throw Error("A conta n\xE3o tem acesso \xE0 edi\xE7\xE3o do t\xEDtulo.");let O=g.value.match(/SC_UPDATE_V1:([A-Za-z0-9+/=]+)/),C=O?await N(O[1]):null;if(C?.id!==e.id||C.post!==e.sheetPost)throw Error("O pedido mudou durante a confer\xEAncia.");let D=re(x.value,e.decision);if(D===x.value){pa(e.id);return}let xe=new URL(h.getAttribute("action")||"/post",location.origin);if(xe.origin!==location.origin||xe.pathname!=="/post")throw Error("Formul\xE1rio de edi\xE7\xE3o inv\xE1lido.");let ba=g.value;x.value=D;let Se=h.querySelector('input[type="submit"][name="post"],button[type="submit"][name="post"]');if(!Se)throw Error("Bot\xE3o de envio do f\xF3rum n\xE3o encontrado.");let H=await m(()=>Se.click());if(/Verificação anti-spam/i.test(H.body?.textContent||"")){if(H.querySelector('script[src*="challenges.cloudflare.com/turnstile"],.cf-turnstile,[name="cf-turnstile-response"],.g-recaptcha,[name="g-recaptcha-response"]')){let F=Error("O f\xF3rum exige verifica\xE7\xE3o humana para concluir a mudan\xE7a.");throw F.code="SC_HUMAN_VERIFICATION",F}let Ee=Array.from(H.querySelectorAll('input[type="submit"],button[type="submit"]')).find(F=>/^salvar$/i.test((F.value||F.textContent).trim())),Ce=Ee?.closest("form");if(!Ce)throw Error("O f\xF3rum solicitou uma confirma\xE7\xE3o adicional. Abra a edi\xE7\xE3o do pedido para concluir.");let ye=new URL(Ce.getAttribute("action")||"/post",location.origin);if(ye.origin!==location.origin||ye.pathname!=="/post")throw Error("Confirma\xE7\xE3o do f\xF3rum inv\xE1lida.");H=await m(()=>Ee.click())}let Ae=await m(()=>{u.src=l+"&sc_title_check="+Date.now()});if(Ae.querySelector('[name="subject"]')?.value!==D||Ae.querySelector('textarea[name="message"]')?.value.replace(/\r\n/g,`
`)!==ba.replace(/\r\n/g,`
`))throw Error("N\xE3o foi poss\xEDvel confirmar a altera\xE7\xE3o do t\xEDtulo.");pa(e.id)}finally{u.remove()}});return ae.set(o,r),ua=r.catch(s=>{ae.delete(o);try{sessionStorage.setItem("sc-title-error:"+o,JSON.stringify({message:s.message,code:s.code,requestPost:e.requestPost}))}catch{}}),r}async function ga(){let e=new URLSearchParams(location.hash.slice(1));if(location.pathname!=="/post"||!e.has("sc-title"))return;let a=document.createElement("p");a.className="sc-title-editor-notice",a.textContent="Conferindo a decis\xE3o antes de preparar o t\xEDtulo\u2026";let o=document.querySelector('textarea[name="message"]'),r=o?.closest("form");if(!r)return;r.before(a);let s=!1;r.addEventListener("submit",i=>{s||(i.preventDefault(),alert("Aguarde a confer\xEAncia do t\xEDtulo."))});try{let i=JSON.parse(e.get("sc-title"));if(!Number.isSafeInteger(i.requestPost)||Number(new URLSearchParams(location.search).get("p"))!==i.requestPost||new URLSearchParams(location.search).get("mode")!=="editpost"||!oe[i.decision])throw Error("Edi\xE7\xE3o de t\xEDtulo inv\xE1lida.");let t=o.value.match(/SC_UPDATE_V1:([A-Za-z0-9+/=]+)/),n=t?await N(t[1]):null;if(n?.id!==i.id||n.post!==i.sheetPost)throw Error("Este pedido pertence a outra ficha.");await new Promise(h=>setTimeout(h,15e3));let d=await fetch("/viewtopic?p="+i.sheetPost,{credentials:"same-origin",cache:"no-store"});if(!d.ok)throw Error("N\xE3o foi poss\xEDvel consultar a decis\xE3o.");let c=new DOMParser().parseFromString(await d.text(),"text/html"),u=Array.from(c.querySelectorAll(".post-entry")).find(h=>Number(h.closest(".post")?.className.match(/post--(\d+)/)?.[1])===i.sheetPost);if(!u)throw Error("Ficha oficial n\xE3o encontrada.");if(!(await V(u)).audit.find(h=>h.id===i.id&&h.decision===i.decision))throw Error("A decis\xE3o ainda n\xE3o est\xE1 gravada na ficha oficial.");let v=r.querySelector('[name="subject"]');if(!v)throw Error("Campo do t\xEDtulo n\xE3o encontrado.");v.value=re(v.value,i.decision);let g=window.jQuery?.(o).sceditor("instance");if(g){let h=o.value;g.sourceMode()||g.sourceMode(!0),g.val(h,!1),o.value=h}s=!0,a.textContent="T\xEDtulo preparado como \u201C"+v.value+"\u201D. Clique em Enviar e conclua a verifica\xE7\xE3o humana do f\xF3rum, se solicitada. O conte\xFAdo do pedido foi preservado."}catch(i){a.textContent="N\xE3o foi poss\xEDvel preparar o t\xEDtulo: "+i.message}}var he=(e,a)=>JSON.stringify(e)===JSON.stringify(a),se=e=>JSON.parse(JSON.stringify(e));function be(e,a,o){return he(e,a)||he(e,o)?!0:Array.isArray(e)&&Array.isArray(a)&&Array.isArray(o)?e.length===a.length&&e.length===o.length&&e.every((r,s)=>be(r,a[s],o[s])):e&&a&&o&&typeof e=="object"&&typeof a=="object"&&typeof o=="object"?Object.keys(e).every(r=>Object.hasOwn(a,r)&&Object.hasOwn(o,r)&&be(e[r],a[r],o[r])):!1}function qe(e,a,o){return he(e,a)?se(o):Array.isArray(e)&&Array.isArray(a)&&Array.isArray(o)?a.map((r,s)=>{let i=-1;return r&&typeof r=="object"&&(typeof r.id=="string"&&r.id?i=e.findIndex(t=>t?.id===r.id):typeof r.name=="string"&&(i=e.findIndex(t=>t?.name===r.name))),i<0&&e.length===a.length&&(i=s),i>=0&&i<o.length?qe(e[i],r,o[i]):se(r)}):e&&a&&o&&typeof e=="object"&&typeof a=="object"&&typeof o=="object"&&!Array.isArray(e)&&!Array.isArray(a)&&!Array.isArray(o)?Object.fromEntries(Object.entries(a).map(([r,s])=>[r,Object.hasOwn(e,r)&&Object.hasOwn(o,r)?qe(e[r],s,o[r]):se(s)])):se(a)}function ha(e,a,o){let r=q(e),s=q(a),i=b(o.base),t=b(o.proposed),n=q(t);for(let d of Object.keys(r))if(d!=="forumPost"){if(!be(i[d],r[d],s[d]))throw Error("A ficha mudou desde este pedido. Pe\xE7a uma nova solicita\xE7\xE3o usando a ficha atual.");n[d]=qe(i[d],t[d],r[d])}return r.forumPost=n.forumPost=o.post,{...o,base:E(r),proposed:E(n)}}return Ca(Xa);})();

/* SC_CODEC_END */(function(){"use strict";const FLAW_COSTS={Cegueira:4,Surdez:4,Tremores:2,Vertigem:2,"Doen\xE7a Incur\xE1vel":4,Mudez:4,"Inaptid\xE3o Elemental":4,"Inaptid\xE3o Marcial":4,"Insufici\xEAncia Respirat\xF3ria":2,"Sensibilidade \xE0 Luz":2,"Chakra Fraco":2,Enjoo:2,Hemofilia:2,"Mobilidade Comprometida":2,Pregui\u00E7a:2,Azarado:2,Paranoia:4,Pesadelos:2,Ins\u00F4nia:2,Impulsividade:2,Trauma:2,Covardia:2,"Mau Humor":2,Soberba:2,Timidez:2,"Descontrole Emocional":4,Inoc\u00EAncia:2,Confus\u00E3o:2,"Compuls\xE3o pela Dor":2,Vingan\u00E7a:2,Pacifismo:2,"Cabe\xE7a Quente":4,"Dificuldade de Comunica\xE7\xE3o":2,Perfeccionista:2,Intoler\u00E2ncia:2,Competitivo:2,"Apego Excessivo":2,Colecionador:2,"Curiosidade Compulsiva":2,Narcisista:2,Mentiroso:2,Tagarela:2},FLAW_BUDGETS={crystal:0,z:2,alpha:8,exile:8},flawCost=name=>FLAW_COSTS[name]??null,flawSpent=s=>(s.flaws||[]).reduce((n,x)=>n+(flawCost(x.name)||0),0),flawRemaining=s=>FLAW_BUDGETS[s.cycle]-flawSpent(s);function flawProblems(s){let out=[],rows=s.flaws||[],names=rows.map(x=>x.name);names.some(n=>!Object.hasOwn(FLAW_COSTS,n))&&out.push("Selecione um defeito da lista oficial em cada registro; defeitos personalizados exigem avalia\xE7\xE3o da equipe."),new Set(names).size!==names.length&&out.push("N\xE3o repita o mesmo defeito.");let spent=flawSpent(s),budget=FLAW_BUDGETS[s.cycle];return spent!==budget&&out.push("Defeitos: "+spent+"/"+budget+" pontos gastos. "+(spent<budget?"Faltam gastar "+(budget-spent)+" pontos.":"O or\xE7amento foi excedido em "+(spent-budget)+" pontos.")),out}function chooseFlaw(s,index,name){if(!Object.hasOwn(FLAW_COSTS,name))throw Error("Escolha um defeito da lista oficial.");if((s.flaws||[]).some((x,i)=>i!==index&&x.name===name))throw Error("Esse defeito j\xE1 foi escolhido.");let old=s.flaws?.[index],available=flawRemaining(s)+(flawCost(old?.name)||0);if(flawCost(name)>available)throw Error("Pontos de defeito insuficientes para essa escolha.");return s.flaws||(s.flaws=[]),s.flaws[index]={name,level:1,origin:"Escolha inicial",notes:"",extra:!1,...old,name},s.flaws[index]}const scOfficialSheets=new Map;let scSheetIndexTask=null;function traitsText(s,key){return(s[key]||[]).map(x=>x.name+" \u2014 N\xEDvel "+x.level+(x.origin?" \xB7 "+x.origin:"")+(x.notes?"\n"+x.notes:"")).join("\n")}const ARCHETYPES=[{name:"O Idealista",inspiration:"Naruto Uzumaki e Hashirama Senju.",description:"O Idealista acredita que o mundo pode se tornar um lugar melhor, mesmo diante de circunst\xE2ncias que parecem imposs\xEDveis de transformar. Sua principal caracter\xEDstica \xE9 a esperan\xE7a, acompanhada de uma determina\xE7\xE3o extraordin\xE1ria para defender aquilo que considera justo. Costuma procurar solu\xE7\xF5es que preservem seus princ\xEDpios, mesmo quando caminhos mais simples est\xE3o dispon\xEDveis. Entretanto, seu otimismo poder\xE1 torn\xE1-lo ing\xEAnuo diante das verdadeiras inten\xE7\xF5es de outras pessoas.",traits:"Esperan\xE7oso, determinado, inspirador e perseverante.",conflict:"Aceitar que nem todas as pessoas desejam ser salvas e que nem todos os problemas possuem solu\xE7\xF5es justas."},{name:"O Vingativo",inspiration:"Sasuke Uchiha e Nagato.",description:"O Vingativo constr\xF3i parte de sua identidade ao redor de uma injusti\xE7a, perda ou trai\xE7\xE3o que marcou profundamente sua exist\xEAncia. Suas decis\xF5es s\xE3o frequentemente orientadas pela necessidade de reparar aquilo que considera imperdo\xE1vel. Pode demonstrar grande disciplina e determina\xE7\xE3o, mas corre o risco de sacrificar relacionamentos e oportunidades ao perseguir sua vingan\xE7a.",traits:"Determinado, ressentido, obstinado e intenso.",conflict:"Descobrir se a vingan\xE7a realmente poder\xE1 preencher o vazio deixado por sua perda."},{name:"O Protetor",inspiration:"Hinata Hy\u016Bga e Iruka Umino.",description:"O Protetor encontra seu prop\xF3sito na seguran\xE7a e no bem-estar daqueles que considera importantes. Sua maior preocupa\xE7\xE3o n\xE3o est\xE1 necessariamente em conquistar reconhecimento ou poder, mas em garantir que outras pessoas n\xE3o precisem enfrentar o sofrimento sozinhas. Entretanto, seu senso de responsabilidade poder\xE1 lev\xE1-lo a negligenciar a pr\xF3pria felicidade.",traits:"Leal, cuidadoso, altru\xEDsta e respons\xE1vel.",conflict:"Reconhecer que proteger algu\xE9m nem sempre significa decidir o que \xE9 melhor para essa pessoa."},{name:"O Estrategista",inspiration:"Shikamaru Nara e Tobirama Senju.",description:"O Estrategista procura compreender os acontecimentos antes de agir. Sua personalidade \xE9 marcada pela an\xE1lise, pelo planejamento e pela preocupa\xE7\xE3o com as consequ\xEAncias de cada decis\xE3o. Prefere resolver conflitos atrav\xE9s da intelig\xEAncia e da prepara\xE7\xE3o, evitando riscos desnecess\xE1rios. Entretanto, poder\xE1 apresentar dificuldades diante de acontecimentos que n\xE3o podem ser previstos ou controlados.",traits:"Anal\xEDtico, calculista, observador e prudente.",conflict:"Aceitar que algumas decis\xF5es precisam ser tomadas mesmo quando n\xE3o existem informa\xE7\xF5es suficientes."},{name:"O Ambicioso",inspiration:"Orochimaru e Danz\u014D Shimura.",description:"O Ambicioso acredita que sua exist\xEAncia possui um prop\xF3sito grandioso e est\xE1 disposto a dedicar sua vida \xE0 conquista de seus objetivos. Poder, reconhecimento, conhecimento ou influ\xEAncia poder\xE3o representar diferentes manifesta\xE7\xF5es de sua ambi\xE7\xE3o. Sua determina\xE7\xE3o costuma ser admir\xE1vel, mas a obsess\xE3o pelo sucesso poder\xE1 faz\xEA-lo tratar pessoas e relacionamentos como instrumentos para alcan\xE7ar seus interesses.",traits:"Determinado, competitivo, vision\xE1rio e obstinado.",conflict:"Descobrir quanto est\xE1 disposto a sacrificar para alcan\xE7ar aquilo que deseja."},{name:"O Sacrificado",inspiration:"Itachi Uchiha.",description:"O Sacrificado acredita que determinados deveres justificam perdas pessoais extraordin\xE1rias. Frequentemente assume responsabilidades que outras pessoas n\xE3o desejariam carregar e prefere suportar o sofrimento em sil\xEAncio a permitir que aqueles que ama enfrentem consequ\xEAncias semelhantes. Sua disposi\xE7\xE3o para renunciar \xE0 pr\xF3pria felicidade poder\xE1 transform\xE1-lo em uma figura admir\xE1vel ou profundamente tr\xE1gica.",traits:"Reservado, altru\xEDsta, resiliente e disciplinado.",conflict:"Compreender se realmente possui o direito de decidir o destino dos outros em nome de um bem maior."},{name:"O Revolucion\xE1rio",inspiration:"Yahiko e Nagato.",description:"O Revolucion\xE1rio considera que determinadas estruturas sociais, pol\xEDticas ou militares precisam ser transformadas para que o mundo possa alcan\xE7ar um futuro diferente. Sua personalidade \xE9 marcada pela inconformidade diante das injusti\xE7as e pela disposi\xE7\xE3o de desafiar autoridades estabelecidas. Entretanto, sua convic\xE7\xE3o poder\xE1 lev\xE1-lo a justificar m\xE9todos extremos em nome das mudan\xE7as que deseja realizar.",traits:"Questionador, determinado, inconformado e apaixonado.",conflict:"Decidir at\xE9 que ponto os meios utilizados para transformar o mundo podem contradizer seus pr\xF3prios ideais."},{name:"O Pacifista",inspiration:"Jiraiya e Naruto Uzumaki.",description:"O Pacifista procura compreender as causas dos conflitos e acredita que a viol\xEAncia n\xE3o deve ser a primeira resposta diante das diverg\xEAncias. Isso n\xE3o significa que seja incapaz de lutar, mas que considera a reconcilia\xE7\xE3o, a diplomacia e a compreens\xE3o caminhos prefer\xEDveis \xE0 destrui\xE7\xE3o. Entretanto, sua relut\xE2ncia em recorrer \xE0 for\xE7a poder\xE1 representar uma dificuldade diante de advers\xE1rios que rejeitam qualquer possibilidade de di\xE1logo.",traits:"Compreensivo, conciliador, paciente e emp\xE1tico.",conflict:"Reconhecer quando a viol\xEAncia se torna necess\xE1ria para impedir um sofrimento ainda maior."},{name:"O Orgulhoso",inspiration:"Neji Hy\u016Bga e Madara Uchiha.",description:"O Orgulhoso atribui grande import\xE2ncia \xE0 pr\xF3pria identidade, \xE0s suas conquistas e \xE0 maneira como \xE9 reconhecido por outras pessoas. Costuma demonstrar confian\xE7a em suas capacidades e resist\xEAncia diante de situa\xE7\xF5es que possam comprometer sua dignidade. Seu orgulho poder\xE1 inspir\xE1-lo a superar limites extraordin\xE1rios, mas tamb\xE9m dificultar o reconhecimento de erros e fraquezas.",traits:"Confiante, competitivo, digno e inflex\xEDvel.",conflict:"Compreender que reconhecer suas limita\xE7\xF5es n\xE3o significa perder seu valor."},{name:"O Solit\xE1rio",inspiration:"Gaara e Kakashi Hatake.",description:"O Solit\xE1rio encontra seguran\xE7a no distanciamento emocional e na independ\xEAncia. Suas experi\xEAncias poder\xE3o t\xEA-lo ensinado que criar v\xEDnculos significa correr o risco de sofrer perdas. Embora consiga desenvolver relacionamentos profundos, costuma apresentar dificuldades para demonstrar sentimentos e confiar plenamente nas pessoas.",traits:"Reservado, independente, observador e introspectivo.",conflict:"Permitir que outras pessoas participem de sua vida sem interpretar essa aproxima\xE7\xE3o como uma amea\xE7a."},{name:"O Mentor",inspiration:"Jiraiya e Might Guy.",description:"O Mentor encontra satisfa\xE7\xE3o no desenvolvimento de outras pessoas. Sua personalidade \xE9 marcada pela disposi\xE7\xE3o de compartilhar conhecimentos, orientar indiv\xEDduos inexperientes e reconhecer potenciais que ainda n\xE3o foram descobertos. Entretanto, poder\xE1 sentir-se respons\xE1vel demais pelos caminhos escolhidos por seus disc\xEDpulos.",traits:"Paciente, dedicado, inspirador e respons\xE1vel.",conflict:"Aceitar que seus ensinamentos poder\xE3o ser utilizados de maneiras diferentes daquelas que imaginava."},{name:"O Manipulador",inspiration:"Obito Uchiha e Danz\u014D Shimura.",description:"O Manipulador compreende as pessoas atrav\xE9s de seus desejos, medos e necessidades, utilizando esse conhecimento para influenciar acontecimentos. Prefere controlar situa\xE7\xF5es indiretamente, conduzindo outros indiv\xEDduos a decis\xF5es que favore\xE7am seus interesses. Embora possa demonstrar grande intelig\xEAncia social, sua dificuldade em confiar nas escolhas alheias poder\xE1 comprometer seus relacionamentos.",traits:"Perspicaz, calculista, persuasivo e controlador.",conflict:"Descobrir se \xE9 poss\xEDvel construir rela\xE7\xF5es verdadeiras quando tenta controlar constantemente aqueles que o cercam."},{name:"O Honrado",inspiration:"Rock Lee e Mifune.",description:"O Honrado orienta sua exist\xEAncia atrav\xE9s de princ\xEDpios pessoais que considera inegoci\xE1veis. Sua palavra possui grande import\xE2ncia, e costuma valorizar a lealdade, o respeito e o cumprimento de compromissos. Entretanto, sua fidelidade a determinados c\xF3digos poder\xE1 coloc\xE1-lo diante de situa\xE7\xF5es nas quais seguir as pr\xF3prias regras provoca consequ\xEAncias injustas.",traits:"Leal, disciplinado, \xEDntegro e respons\xE1vel.",conflict:"Decidir se deve preservar sua honra mesmo quando seus princ\xEDpios entram em conflito com o bem-estar de outras pessoas."},{name:"O Sobrevivente",inspiration:"Kabuto Yakushi e Karin Uzumaki.",description:"O Sobrevivente aprendeu que permanecer vivo exige adapta\xE7\xE3o. Sua personalidade \xE9 marcada pela capacidade de enfrentar circunst\xE2ncias adversas e encontrar oportunidades mesmo em situa\xE7\xF5es desesperadoras. Costuma desenvolver grande resist\xEAncia emocional e intelig\xEAncia pr\xE1tica, mas poder\xE1 apresentar dificuldades para confiar em pessoas ou defender princ\xEDpios que coloquem sua seguran\xE7a em risco.",traits:"Adapt\xE1vel, cauteloso, resiliente e oportunista.",conflict:"Descobrir se sobreviver \xE9 suficiente ou se existem raz\xF5es pelas quais vale a pena arriscar a pr\xF3pria exist\xEAncia."},{name:"O Rebelde",inspiration:"Killer B e Naruto Uzumaki.",description:"O Rebelde possui grande resist\xEAncia diante de imposi\xE7\xF5es, tradi\xE7\xF5es e expectativas sociais. Valoriza sua liberdade individual e costuma questionar autoridades que tentam determinar como deve viver. Sua independ\xEAncia poder\xE1 inspirar outras pessoas, mas tamb\xE9m provocar conflitos desnecess\xE1rios com aqueles que possuem responsabilidades sobre ele.",traits:"Independente, irreverente, impulsivo e questionador.",conflict:"Compreender a diferen\xE7a entre exercer a pr\xF3pria liberdade e rejeitar responsabilidades simplesmente por n\xE3o aceitar limita\xE7\xF5es."},{name:"O Devoto",inspiration:"Kimimaro e Haku.",description:"O Devoto encontra significado em sua dedica\xE7\xE3o a uma pessoa, causa, institui\xE7\xE3o ou ideal. Sua lealdade \xE9 t\xE3o profunda que frequentemente coloca os interesses daquilo que reverencia acima de seus pr\xF3prios desejos. Essa caracter\xEDstica poder\xE1 representar uma for\xE7a extraordin\xE1ria, mas tamb\xE9m deix\xE1-lo vulner\xE1vel \xE0 explora\xE7\xE3o e \xE0 perda de sua individualidade.",traits:"Leal, dedicado, obediente e apaixonado.",conflict:"Descobrir quem realmente \xE9 quando sua exist\xEAncia deixa de estar vinculada \xE0quilo que considera sagrado."},{name:"O Curioso",inspiration:"Orochimaru e Boruto Uzumaki.",description:"O Curioso \xE9 movido por uma necessidade constante de descobrir, compreender e experimentar. Considera o desconhecido uma oportunidade, e sua personalidade \xE9 marcada pela busca de conhecimentos e experi\xEAncias que ampliem sua compreens\xE3o do mundo. Entretanto, sua curiosidade poder\xE1 lev\xE1-lo a ultrapassar limites \xE9ticos ou colocar outras pessoas em risco.",traits:"Investigativo, criativo, inquieto e questionador.",conflict:"Compreender que nem todo conhecimento precisa ser conquistado a qualquer custo."},{name:"O Pragm\xE1tico",inspiration:"Kakashi Hatake e Shikamaru Nara.",description:"O Pragm\xE1tico acredita que decis\xF5es precisam considerar as circunst\xE2ncias concretas e as consequ\xEAncias de cada escolha. Prefere solu\xE7\xF5es eficientes a discursos grandiosos, sendo capaz de adaptar seus m\xE9todos conforme a situa\xE7\xE3o exige. Entretanto, sua preocupa\xE7\xE3o com os resultados poder\xE1 faz\xEA-lo parecer insens\xEDvel diante de problemas emocionalmente complexos.",traits:"Racional, flex\xEDvel, objetivo e realista.",conflict:"Reconhecer que determinadas escolhas possuem valor mesmo quando n\xE3o representam a alternativa mais eficiente."},{name:"O Conquistador",inspiration:"Madara Uchiha e o Terceiro Raikage.",description:"O Conquistador encontra significado na supera\xE7\xE3o de obst\xE1culos, na demonstra\xE7\xE3o de poder e na conquista de objetivos extraordin\xE1rios. Sua personalidade \xE9 marcada pela competitividade e pela necessidade de provar suas capacidades diante do mundo. Entretanto, poder\xE1 desenvolver dificuldades para aceitar derrotas ou reconhecer o valor de conquistas que n\xE3o envolvam superioridade.",traits:"Competitivo, destemido, dominante e perseverante.",conflict:"Descobrir se existe alguma conquista capaz de satisfazer definitivamente sua necessidade de supera\xE7\xE3o."},{name:"O Redimido",inspiration:"Gaara e Obito Uchiha.",description:"O Redimido \xE9 um personagem cuja exist\xEAncia \xE9 marcada pelo desejo de superar erros, crimes ou decis\xF5es que provocaram sofrimento. Sua personalidade \xE9 orientada pela necessidade de transformar aquilo que foi e construir um futuro diferente. Entretanto, poder\xE1 enfrentar dificuldades para aceitar o pr\xF3prio passado ou compreender que algumas consequ\xEAncias jamais poder\xE3o ser completamente reparadas.",traits:"Reflexivo, determinado, arrependido e resiliente.",conflict:"Aceitar que a reden\xE7\xE3o n\xE3o significa apagar o passado, mas assumir responsabilidades pelo futuro."}];function archetypeValid(name){return ARCHETYPES.some(x=>x.name===name)}const ATTRS=["For\xE7a","Destreza","Constitui\xE7\xE3o","Velocidade","Percep\xE7\xE3o","Intelig\xEAncia","For\xE7a de Vontade","Controle de Chakra","Convic\xE7\xE3o","Carisma"],TALENTS=["Ninjutsu","Taijutsu","Genjutsu"],LEVELS=["Ruim","Normal","Mediano","Bom","\xD3timo","Excelente"],CYCLES={crystal:{name:"Gera\xE7\xE3o Crystal",age:[7,9],level:0,grade:"Estudante da Academia",attr:6,talent:1,status:50,pv:20,coins:30,defects:0,drops:6},z:{name:"Gera\xE7\xE3o Z",age:[10,14],level:0,grade:"Genin",attr:10,talent:2,status:200,pv:40,coins:50,defects:2,drops:4},alpha:{name:"Gera\xE7\xE3o Alpha",age:[17,27],level:2,grade:"Ch\u016Bnin",attr:16,talent:5,status:300,pv:100,coins:0,defects:8,drops:0},exile:{name:"Exilados",age:[20,120],level:2,grade:"Sem gradua\xE7\xE3o ativa",attr:16,talent:5,status:300,pv:100,coins:100,defects:8,drops:0}},VILLAGES={konoha:{name:"Konohagakure",short:"Folha",symbol:"\u8449",image:"https://2img.net/i.imgur.com/wuolCYG.jpeg",clans:["Uchiha","Uzumaki","Senju","Aburame","Akimichi","Yamanaka","Hyuuga","Nara","Inuzuka","Sarutobi"]},kiri:{name:"Kirigakure",short:"N\xE9voa",symbol:"\u6C34",image:"https://2img.net/i.imgur.com/hOfQ4do.jpeg",clans:["Hoshigaki","Chinoike","Hozuki","Momochi","Yuki","Kaguya"]},suna:{name:"Sunagakure",short:"Areia",symbol:"\u98A8",image:"https://2img.net/i.imgur.com/wJ3RfkF.jpeg",clans:["Kogane","Tetsumori","Sunahara","Dokugiri"]}},VERTENTES={Kenjutsu:40,Iaido:80,Rankanken:40,B\u014Djutsu:40,G\u014Dken:40,Shurikenjutsu:80,Kayakujutsu:60,Ky\u016Bjutsu:40,"Tessenjutsu \u2014 Leque":40,"Tessenjutsu \u2014 Gunbai":40,Kong\u014Dken:80,F\u016Binjutsu:40,Kuchiyose:80,Kekkaijutsu:40,"Ch\u014Dj\u016B Giga":30,Kowarenai:40,Ky\u016Binjutsu:40,Tansakujutsu:40,Iry\u014Dninjutsu:40,Elemental:40,"Dobra Elemental":80,"Chakra Nagashi":40,"Chakra Modo":40,Jik\u016Bkan:80,Armadilhas:40,"Kuroi Kaminari":40,Ilusionista:80,Mateki:40,Marionetes:80},COINS=[["Rato",1,"nP5dKNp"],["Coelho",5,"uLnITIt"],["Porco",10,"mng2bnS"],["Cobra",20,"7FB9WoV"],["Galo",30,"LTORAnM"],["Macaco",40,"yJDf6ZD"],["Drag\xE3o",50,"yDk1QXr"]];function fresh(){return{version:1,audit:[],autoBenefits:0,willpowerAuto:1,forumPost:0,ryous:0,inventory:[],name:"",age:10,village:"konoha",theme:"konoha",customColor:"",cycle:"z",clan:"",path:"",affinities:"",archetype:"",prophecy:"",hidden:"",portrait:"",quote:"",grade:"",attrs:Array(10).fill(0),talents:[0,0,0],status:[0,0,0,0],spent:[0,0,0,0],fame:0,internal:50,external:50,profession:"",skills:"",disciplines:"",defects:"",innates:[],purchased:[],flaws:[],vertentes:[],jutsus:[],history:"",notes:"",earned:0,usedCoins:0,coins:Array(7).fill(0),extraAttr:0,extraTalent:0,extraStatus:0,extraPV:0,bonus:[0,0,0,0],approvedLevel:0,rps:[0,0,0,0,0,0],approvalNotes:"",dual:!1}}const sum=a=>a.reduce((s,n)=>s+Number(n||0),0);function derive(...args){return ShinobiV2.derive(...args)}function fameName(n){return n<5?"Desconhecido":n<10?"Conhecido localmente":n<15?"Reconhecido na vila":n<20?"Reconhecido no pa\xEDs":n<30?"Reconhecimento internacional":n<40?"Fama mundial":n<50?"Figura hist\xF3rica":"Lenda do mundo ninja"}function reputation(n){return n<=10?"Inimigo p\xFAblico":n<=20?"Aterrorizante":n<=30?"Malvisto":n<=40?"Controverso":n<60?"Neutro":n<70?"Bem-visto":n<80?"Respeitado":n<90?"Admirado":n<100?"Her\xF3i do povo":"Her\xF3i lend\xE1rio"}function issues(...args){return ShinobiV2.issues(...args)}function innateTalent(s){return s.autoBenefits===1?Math.max(0,...(s.innates||[]).filter(x=>x.name==="Prod\xEDgio").map(x=>Math.min(2,Math.max(1,Number(x.level)||1)))):0}function innateStatus(s,index){return s.autoBenefits===1&&(s.innates||[]).some(x=>x.name===["Vitalidade Excepcional","Besta Sem Cauda","F\xF4lego Inesgot\xE1vel",""][index])?200:0}const WILLPOWER_MP=[0,40,80,100,130,160];function willpowerMP(s){let level=Math.max(0,Math.min(5,Math.floor(Number(s.attrs?.[6])||0)));return s.willpowerAuto===1?WILLPOWER_MP[level]:0}function statusMax(s,index){return ShinobiV2.statusMax(s,index)}const BASIC_TOOLS=["Kunai","Shuriken","Senbon","Makibishi","Kibaku Fuda","Kemuridama","Hikaridama","K\u014Dsen (1 metro)"],BAG_CAPACITY=40,bagInt=n=>Math.min(1e6,Math.max(0,Math.floor(Number(n)||0)));function cleanInventory(raw){return(Array.isArray(raw)?raw:[]).filter(x=>x&&typeof x=="object").slice(0,200).map((x,i)=>{let name=String(x.name||"").slice(0,120),kind=["basic","consumable","equipment","other"].includes(x.kind)?x.kind:"other",quantity=bagInt(x.quantity);return kind==="basic"&&!BASIC_TOOLS.includes(name)&&(kind="other"),{id:String(x.id||"item-"+i).replace(/[^a-zA-Z0-9_-]/g,"").slice(0,80)||"item-"+i,name,kind,quantity,carried:Math.min(quantity,bagInt(x.carried)),description:String(x.description||"").slice(0,5e3),source:String(x.source||"").slice(0,1e3)}}).filter(x=>x.name)}function bagUsage(s){return(s.inventory||[]).filter(x=>x.kind==="basic").reduce((n,x)=>n+x.carried,0)}function setCarried(s,index,value){let item=s.inventory[index];if(!item)return 0;let max=item.quantity;return item.kind==="basic"&&(max=Math.min(max,Math.max(0,BAG_CAPACITY-bagUsage(s)+item.carried))),item.carried=Math.min(max,bagInt(value))}function consumeItem(s,index){let item=s.inventory[index];return!item||item.carried<1?!1:(item.carried--,item.quantity--,!0)}const e=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[x]),bb=s=>String(s??"").replace(/\[/g,"\uFF3B").replace(/\]/g,"\uFF3D"),text=s=>e(s).replace(/\n/g,"<br>");function bbcode(s){let d=derive(s),origin=s.cycle==="exile"?"Sem v\xEDnculo com vila":VILLAGES[s.village].name,lines=["[center][size=24][b]".concat(bb(s.name||"Personagem sem nome"),"[/b][/size]"),"[i]".concat(bb(s.quote),"[/i][/center]"),"[b]".concat(bb(origin)," \xB7 ").concat(bb(s.grade||d.c.grade)," \xB7 ").concat(LEVELS[d.level],"[/b]"),"Ciclo: ".concat(d.c.name," | Idade: ").concat(s.age),"Cl\xE3 / Caminho: ".concat(bb(s.clan||s.path||"N\xE3o informado")),"Arqu\xE9tipo Principal: ".concat(bb(s.archetype||"N\xE3o informado")),"Profecia: ".concat(bb(s.prophecy||"Sem profecia")),"Poder Oculto: ".concat(bb(s.hidden||"Vago"))];/^https:\/\//.test(s.portrait)&&lines.splice(1,0,"[img]".concat(s.portrait.replace(/[\[\]]/g,""),"[/img]"));let section=(name,body)=>lines.push("\n[hr][size=18][b]".concat(name,"[/b][/size]\n").concat(body));return section("TALENTOS",TALENTS.map((n,i)=>"".concat(n,": ").concat(s.talents[i]," \u2014 ").concat(LEVELS[s.talents[i]])).join("\n")),section("ATRIBUTOS",ATTRS.map((n,i)=>"".concat(n,": ").concat(s.attrs[i]," \u2014 ").concat(LEVELS[s.attrs[i]])).join("\n")),section("STATUS",["HP","CK","EN","MP"].map((n,i)=>{let m=statusMax(s,i);return"".concat(n,": ").concat(Math.max(0,m-s.spent[i])," / ").concat(m)}).join("\n")),section("FAMA E REPUTA\xC7\xC3O","Fama: ".concat(s.fame," \u2014 ").concat(fameName(s.fame),"\nTerm\xF4metro Interno: ").concat(s.internal,"% \u2014 ").concat(reputation(s.internal),"\nTerm\xF4metro Externo: ").concat(s.external,"% \u2014 ").concat(reputation(s.external))),section("TALISM\xC3S","Saldo: ".concat(d.balance," | Total hist\xF3rico: ").concat(d.hist," | Gastos: ").concat(s.usedCoins,"\n").concat(COINS.map((c,i)=>"".concat(c[0],": ").concat(s.coins[i])).join(" \xB7 "))),section("BOLSA NINJA E ARSENAL","Ryous: ".concat(s.ryous||0,"\nBolsa: ").concat(bagUsage(s),"/40 espa\xE7os b\xE1sicos\n").concat((s.inventory||[]).map(x=>"".concat(bb(x.name)," \u2014 ").concat(x.quantity," no total \xB7 ").concat(x.carried," transportados\n").concat(bb(x.description)).concat(x.source?"\nOrigem: "+bb(x.source):"")).join("\n")||"Nenhum item registrado.")),section("PER\xCDCIAS E PROFISS\xC3O","Profiss\xE3o: ".concat(bb(s.profession||"Vaga"),"\n").concat(bb(s.skills||"Nenhuma registrada"))),section("DISCIPLINAS E DEFEITOS","".concat(bb(traitsText(s,"innates")+"\n"+traitsText(s,"purchased")+"\n"+s.disciplines||"N\xE3o registrados"),"\nDefeitos: ").concat(bb(traitsText(s,"flaws")+"\n"+s.defects||"N\xE3o registrados"))),section("VERTENTES",s.vertentes.map(v=>"".concat(bb(v.name)).concat(v.free?" \u2014 gratuita por regra":"")).join("\n")||"Nenhuma registrada"),section("JUTSUS",s.jutsus.map(j=>'[spoiler="'.concat(bb(j.name||"T\xE9cnica sem nome"),'"][b]Rank ').concat(j.rank," \xB7 ").concat(bb(j.art),"[/b]\nClasse: ").concat(bb(j.type),"\nAlcance: ").concat(bb(j.range)," | Selos: ").concat(bb(j.seals),"\nCusto: ").concat(bb(j.cost)," | CD: ").concat(bb(j.cd),"\nRequisitos: ").concat(bb(j.requirements),"\nOrigem: ").concat(bb(j.source),"\n").concat(bb(j.description),"[/spoiler]")).join("\n\n")||"Nenhuma t\xE9cnica registrada"),section("HIST\xD3RIA",bb(s.history||"A escrever")),section("ANOTA\xC7\xD5ES E REGISTROS",bb(s.notes)+"\n"+bb(s.approvalNotes)),section("HIST\xD3RICO DE ATUALIZA\xC7\xD5ES",(s.audit||[]).map(x=>bb(x.time+" \xB7 "+x.reviewer+" \xB7 "+x.decision+"\n"+x.request+"\n"+x.note)).join("\n\n")||"Nenhuma decis\xE3o registrada."),section("CONFER\xCANCIA DO RASCUNHO",issues(s).map(x=>"\u2022 "+bb(x)).join("\n")||"Confer\xEAncia b\xE1sica conclu\xEDda. Aguardando revis\xE3o da equipe."),lines.join("\n")}function html(s){let d=derive(s),v=VILLAGES[s.village],palette={konoha:["#58764d","#eaf0e3"],kiri:["#348597","#e4f0f1"],suna:["#ae7845","#f4e9d8"]}[s.theme||"konoha"],box=(title,body)=>'<section style="padding:24px;border-bottom:1px solid '.concat(palette[1],'"><h2 style="font-size:16px;color:').concat(palette[0],';margin:0 0 16px">').concat(title,"</h2>").concat(body,"</section>"),cells=(names,values)=>'<div style="display:flex;flex-wrap:wrap;gap:8px">'.concat(names.map((n,i)=>'<div style="background:'.concat(palette[1],';border-radius:6px;padding:10px;flex:1;min-width:130px"><small>').concat(e(n),"</small><br><b>").concat(e(values[i]),"</b></div>")).join(""),"</div>"),code='<article style="max-width:950px;margin:20px auto;background:#fffef9;color:#304039;border:1px solid '.concat(palette[1],';border-radius:16px;overflow:hidden;font:14px/1.7 Arial,sans-serif"><div style="background:linear-gradient(120deg,').concat(palette[0],',#24332f);padding:35px;color:white"><small>SHINOBI CHRONICLES \xB7 DOSSI\xCA SHINOBI</small><h1 style="font-size:36px;margin:12px 0">').concat(e(s.name||"Seu personagem"),"</h1><p>").concat(text(s.quote),"</p><b>").concat(e(s.cycle==="exile"?"Sem v\xEDnculo com vila":v.name)," \xB7 ").concat(e(s.grade||d.c.grade)," \xB7 ").concat(LEVELS[d.level],"</b></div>");return/^https:\/\//.test(s.portrait)&&(code+='<img src="'.concat(e(s.portrait),'" alt="Retrato de ').concat(e(s.name),'" style="width:140px;height:200px;object-fit:cover;float:right;margin:20px;border:5px solid ').concat(palette[1],';border-radius:12px">')),code+=box("ORIGEM E DESTINO",cells(["Ciclo de Vida","Idade","Cl\xE3 / Caminho","Arqu\xE9tipo Principal","Profecia","Poder Oculto"],[d.c.name,s.age,s.clan||s.path||"N\xE3o informado",s.archetype||"N\xE3o informado",s.prophecy||"Sem profecia",s.hidden||"Vago"])),code+=box("TALENTOS",cells(TALENTS,s.talents.map(x=>"".concat(x," \xB7 ").concat(LEVELS[x])))),code+=box("ATRIBUTOS",cells(ATTRS,s.attrs.map(x=>"".concat(x," \xB7 ").concat(LEVELS[x])))),code+=box("RESERVAS",cells(["Vida \xB7 HP","Chakra \xB7 CK","Energia \xB7 EN","Mente \xB7 MP"],s.status.map((x,i)=>"".concat(Math.max(0,statusMax(s,i)-s.spent[i])," / ").concat(statusMax(s,i))))),code+=box("FAMA E REPUTA\xC7\xC3O",cells(["Fama","Term\xF4metro Interno","Term\xF4metro Externo"],["".concat(s.fame," \xB7 ").concat(fameName(s.fame)),"".concat(s.internal,"% \xB7 ").concat(reputation(s.internal)),"".concat(s.external,"% \xB7 ").concat(reputation(s.external))])),code+=box("TALISM\xC3S",cells(["Saldo dispon\xEDvel","Total hist\xF3rico","Gastos"],[d.balance,d.hist,s.usedCoins])+'<div style="display:flex;flex-wrap:wrap;gap:18px;margin-top:20px">'.concat(COINS.map((c,i)=>'<div style="text-align:center"><img style="height:48px;width:48px;object-fit:contain" src="https://2img.net/i.imgur.com/'.concat(c[2],'.png" alt="').concat(c[0],'"><br>').concat(c[0]," \xD7 ").concat(s.coins[i],"</div>")).join(""),"</div>")),code+=box("BOLSA NINJA E ARSENAL","<p>Ryous: ".concat(s.ryous||0," \xB7 Bolsa: ").concat(bagUsage(s),"/40 espa\xE7os b\xE1sicos</p>").concat((s.inventory||[]).map(x=>"<p><b>".concat(e(x.name),"</b> \u2014 ").concat(x.quantity," no total \xB7 ").concat(x.carried," transportados<br>").concat(text(x.description),"<br>").concat(text(x.source),"</p>")).join("")||"Nenhum item registrado.")),code+=box("PER\xCDCIAS E PROFISS\xC3O","<b>".concat(e(s.profession||"Profiss\xE3o vaga"),"</b><p>").concat(text(s.skills||"Nenhuma per\xEDcia registrada."),"</p>")),code+=box("DISCIPLINAS E DEFEITOS","<p>".concat(text(traitsText(s,"innates")+"\n"+traitsText(s,"purchased")+"\n"+s.disciplines||"Nenhuma disciplina registrada."),"</p><p><b>Defeitos:</b> ").concat(text(traitsText(s,"flaws")+"\n"+s.defects||"N\xE3o registrados"),"</p>")),code+=box("VERTENTES",s.vertentes.map(v2=>'<span style="display:inline-block;margin:4px;padding:7px 12px;background:'.concat(palette[1],';border-radius:6px">').concat(e(v2.name)).concat(v2.free?" \xB7 gratuita":"","</span>")).join("")||"Nenhuma registrada."),code+=box("PERGAMINHO DE JUTSUS",s.jutsus.map(j=>'<details style="padding:15px;border:1px solid '.concat(palette[1],';border-radius:8px;margin-bottom:12px"><summary style="cursor:pointer;color:').concat(palette[0],';font-weight:bold">').concat(e(j.name||"T\xE9cnica sem nome")," \xB7 Rank ").concat(j.rank,"</summary><p><b>").concat(e(j.art)," \xB7 ").concat(e(j.type),"</b><br>Custo: ").concat(e(j.cost)," \xB7 CD: ").concat(e(j.cd),"<br>Alcance: ").concat(e(j.range)," \xB7 Selos: ").concat(e(j.seals),"<br>Requisitos: ").concat(e(j.requirements),"<br>Origem: ").concat(e(j.source),"</p><p>").concat(text(j.description),"</p></details>")).join("")||"Nenhuma t\xE9cnica registrada."),code+=box("HIST\xD3RIA",text(s.history||"Sua jornada ainda ser\xE1 escrita.")),code+=box("REGISTROS",text(s.notes)+"<p>"+text(s.approvalNotes)+"</p>"),code+=box("REVIS\xC3O DO RASCUNHO","<ul>".concat(issues(s).map(x=>"<li>".concat(e(x),"</li>")).join("")||"<li>Confer\xEAncia b\xE1sica conclu\xEDda. Aguardando revis\xE3o da equipe.</li>","</ul>")),code+"</article>"}function cleanSheet(raw){return ShinobiV2.cleanSheet(raw)}function encodeSheet(s){let bytes=new TextEncoder().encode(JSON.stringify(cleanSheet(s)));return btoa(Array.from(bytes,b=>String.fromCharCode(b)).join(""))}function decodeSheet(s){if(typeof s!="string"||s.length>18e5)throw Error("Ficha muito grande");return cleanSheet(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)))))}function forumCode(s){return ShinobiV2.forumCode(s)}const UPDATE_SECTIONS=[{id:"lacos",icon:"\u7E01",name:"La\xE7os e afinidades",hint:"Personagens, rela\xE7\xF5es, pontua\xE7\xE3o e Compatibilidade.",keys:["bonds"]},{id:"origem",icon:"\u2302",name:"Identidade e origem",hint:"Nome, idade, cl\xE3, Arqu\xE9tipo e Profecia.",keys:["name","age","village","cycle","clan","path","affinities","archetype","prophecy","hidden","dual","portrait","quote","theme","customColor"]},{id:"desenvolvimento",icon:"\u2726",name:"Talentos e progress\xE3o",hint:"Ninjutsu, Taijutsu, Genjutsu, n\xEDvel e gradua\xE7\xE3o.",keys:["talents","extraTalent","approvedLevel","grade","rps","approvalNotes"]},{id:"atributos",icon:"\u2725",name:"Atributos",hint:"Distribui\xE7\xE3o e pontos extras de atributos.",keys:["attrs","extraAttr"]},{id:"reservas",icon:"\u2661",name:"Status",hint:"HP, CK, EN, MP, reservas e b\xF4nus.",keys:["alphaStatus","status","willpowerAuto","spent","bonus","extraStatus"]},{id:"reputacao",icon:"\u25CE",name:"Fama e reputa\xE7\xE3o",hint:"Fama e term\xF4metros interno e externo.",keys:["fame","internal","external"]},{id:"recursos",icon:"\u25C7",name:"Talism\xE3s",hint:"Recebimentos, gastos e pedras do invent\xE1rio.",keys:["earned","usedCoins","coins"]},{id:"disciplinas",icon:"\u2726",name:"Disciplinas e defeitos",hint:"Adicionar, evoluir ou corrigir caracter\xEDsticas.",keys:["innates","purchased","flaws","disciplines","defects"]},{id:"pericias",icon:"\u2659",name:"Per\xEDcias e profiss\xE3o",hint:"Registrar a profiss\xE3o e conhecimentos adquiridos.",keys:["profession","skills"]},{id:"bag",icon:"\u25A3",name:"Arsenal e Ryous",hint:"Itens, quantidades, transporte e saldo.",keys:["inventory","ryous"]},{id:"arsenal",icon:"\u5DFB",name:"Jutsus e vertentes",hint:"Novas t\xE9cnicas, especializa\xE7\xF5es e seus detalhes.",keys:["jutsus","vertentes","extraPV"]},{id:"historia",icon:"\u2637",name:"Hist\xF3ria e registros",hint:"Acontecimentos e anota\xE7\xF5es da campanha.",keys:["history","notes"]}],UPDATE_LABELS={alphaStatus:"Status adicionais da Gera\xE7\xE3o Alpha",bonds:"La\xE7os e afinidades",name:"Nome",age:"Idade",village:"Vila",cycle:"Ciclo de Vida",clan:"Cl\xE3",path:"Caminho inicial",affinities:"Afinidades elementais",archetype:"Arqu\xE9tipo Principal",prophecy:"Profecia",hidden:"Poder Oculto",dual:"Conta dupla",portrait:"Retrato",quote:"Frase",theme:"Paleta",customColor:"Cor personalizada",talents:"Artes shinobi",extraTalent:"Talentos extras",approvedLevel:"N\xEDvel registrado",grade:"Gradua\xE7\xE3o",rps:"RPs de progress\xE3o",approvalNotes:"Justificativas de progress\xE3o",attrs:"Atributos",extraAttr:"Atributos extras",willpowerAuto:"C\xE1lculo de MP de For\xE7a de Vontade",status:"Distribui\xE7\xE3o de Status",spent:"Reservas gastas",bonus:"B\xF4nus de Status",extraStatus:"Status extras",fame:"Fama",internal:"Term\xF4metro interno",external:"Term\xF4metro externo",earned:"Talism\xE3s recebidos",usedCoins:"Talism\xE3s gastos",coins:"Pedras no invent\xE1rio",innates:"Disciplinas Inatas",purchased:"Disciplinas Compr\xE1veis",flaws:"Defeitos",disciplines:"Benef\xEDcios de origem",defects:"Desvirtudes registradas",profession:"Profiss\xE3o",skills:"Per\xEDcias",inventory:"Itens do Arsenal",ryous:"Ryous",jutsus:"Jutsus",vertentes:"Vertentes",extraPV:"Pontos de Vertentes extras",history:"Hist\xF3ria",notes:"Anota\xE7\xF5es de campanha"};function updateSection(key){return UPDATE_SECTIONS.find(s=>s.keys.includes(key))}function updateValue(key,value){if(value==null||value==="")return"N\xE3o informado";if(typeof value=="boolean")return value?"Sim":"N\xE3o";if(key==="willpowerAuto")return value===1?"Autom\xE1tico":"Anterior \u2014 conferir b\xF4nus manuais";if(key==="approvedLevel")return LEVELS[value]||String(value);if(key==="village"||key==="theme")return{konoha:"Konohagakure",kiri:"Kirigakure",suna:"Sunagakure"}[value]||String(value);if(key==="cycle")return{z:"Gera\xE7\xE3o Z",alpha:"Gera\xE7\xE3o Alpha",crystal:"Gera\xE7\xE3o Crystal",exile:"Exilados"}[value]||String(value);let names={alphaStatus:["HP","CK","EN","MP"],attrs:ATTRS,talents:TALENTS,status:["HP","CK","EN","MP"],spent:["HP","CK","EN","MP"],bonus:["HP","CK","EN","MP"],rps:LEVELS,coins:COINS.map(c=>c[0])}[key];return names&&Array.isArray(value)?value.map((v,i)=>names[i]+": "+v).join("\n"):Array.isArray(value)?value.map(v=>{if(!v||typeof v!="object")return String(v);if(key==="inventory")return v.name+" \u2014 total: "+v.quantity+" \xB7 na bolsa: "+v.carried+(v.description?"\n"+v.description:"")+(v.source?"\nOrigem: "+v.source:"");if(key==="vertentes")return v.name+(v.free?" \xB7 gratuita":"");let labels={portrait:"Retrato",bond:"La\xE7o",score:"Pontua\xE7\xE3o",compatible:"Compat\xEDvel",name:"Nome",level:"N\xEDvel",origin:"Origem",notes:"Observa\xE7\xF5es",extra:"Extra",art:"Arte",rank:"Rank",type:"Classe",range:"Alcance",seals:"Selos",cost:"Custo",cd:"Cooldown",requirements:"Requisitos",source:"Origem",description:"Descri\xE7\xE3o"};return Object.entries(v).filter(([k,x])=>labels[k]&&x!==""&&x!==!1).map(([k,x])=>labels[k]+": "+(typeof x=="boolean"?"Sim":x)).join("\n")}).join("\n\n")||"Nenhum registro":String(value)}const UPDATE_KEYS=["alphaStatus","bonds","name","age","village","theme","customColor","cycle","clan","path","archetype","prophecy","hidden","portrait","quote","grade","attrs","talents","status","willpowerAuto","spent","fame","internal","external","profession","skills","disciplines","defects","innates","purchased","flaws","vertentes","jutsus","history","notes","earned","usedCoins","coins","extraAttr","extraTalent","extraStatus","extraPV","bonus","approvedLevel","rps","approvalNotes","dual","ryous","inventory"];function sheetChanges(base,proposed){let a=cleanSheet(base),b=cleanSheet(proposed);return UPDATE_KEYS.filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])).map(key=>({key,before:a[key],after:b[key]}))}function sheetRevision(raw){let s=cleanSheet(raw);return s.forumPost=0,encodeSheet(s)}function cleanUpdate(...args){return ShinobiV2.cleanUpdate(...args)}function packUpdate(raw){return btoa(Array.from(new TextEncoder().encode(JSON.stringify(cleanUpdate(raw))),b=>String.fromCharCode(b)).join(""))}function unpackUpdate(text2){if(typeof text2!="string"||text2.length>25e5)throw Error("Solicita\xE7\xE3o muito grande.");return cleanUpdate(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(text2),c=>c.charCodeAt(0)))))}function applyUpdate(current,raw,decision,reviewer,requestUrl,note="",time=new Date().toISOString()){let r=cleanUpdate(raw),s=cleanSheet(current);if(!["approved","rejected","correction"].includes(decision))throw Error("Decis\xE3o inv\xE1lida.");if(!reviewer?.trim())throw Error("Avaliador n\xE3o identificado.");if(s.audit.some(x=>x.id===r.id||x.request===requestUrl))throw Error("Este pedido j\xE1 recebeu uma decis\xE3o.");if(sheetRevision(s)!==sheetRevision(decodeSheet(r.base)))throw Error("A ficha mudou desde este pedido. Pe\xE7a uma nova solicita\xE7\xE3o usando a ficha atual.");if(decision!=="approved"&&!note.trim())throw Error("Explique a recusa ou a corre\xE7\xE3o solicitada.");let result=cleanSheet(s);if(decision==="approved"){let proposed=decodeSheet(r.proposed);for(let k of UPDATE_KEYS)result[k]=proposed[k]}return result.forumPost=r.post,result.audit=[...s.audit,{id:r.id,request:requestUrl,decision,reviewer:reviewer.slice(0,120),time,note:note.slice(0,6e3),proofs:r.proofs,changes:sheetChanges(s,decodeSheet(r.proposed)).map(x=>x.key)}],result}async function packForumUpdate(raw){return ShinobiV2.packForumUpdate(raw);}async function unpackForumUpdate(text){return ShinobiV2.unpackForumUpdate(text);}function updateCode(...args){return ShinobiV2.updateCode(...args)}function scStaff(){return!!document.querySelector('a[href*="/admin/"],a[href*="/modcp?"]')}function scAuthor(root){let post=root.closest(".post");return Number(post?.querySelector('.user a[href^="/u"]')?.getAttribute("href")?.match(/^\/u(\d+)/)?.[1]||0)}function scPostId(root){return Number(root.closest(".post")?.className.match(/post--(\d+)/)?.[1]||0)}function scLink(label,href){let a=document.createElement("a");return a.textContent=label,a.href=href,a.style.cssText="display:inline-block;padding:11px 16px;margin:8px;border:1px solid var(--sc-line,#cedcc6);border-radius:10px;background:var(--sc-soft,#eef4e9);color:var(--sc-accent,#4f7145);font:600 12px Arial;text-decoration:none",a}function scNativeMessage(message,subject){let editor=document.querySelector('textarea[name="message"]'),input=document.querySelector('input[name="subject"]');if(!editor)throw Error("Entre no f\xF3rum para continuar.");subject&&input&&fieldSet(input,subject.slice(0,110));let sc=window.jQuery?.fn?.sceditor?window.jQuery(editor).sceditor("instance"):null;sc&&(sc.sourceMode()||sc.sourceMode(!0),sc.val(message,false)),fieldSet(editor,message)}function scNotice(text2){let el=document.createElement("div");return el.style.cssText="padding:18px;margin:15px 0;border:1px solid #cbdac5;border-radius:12px;background:#f1f6ed;color:#354b35;font:13px/1.7 Arial",el.textContent=text2,document.querySelector('textarea[name="message"]')?.closest("form")?.prepend(el),el}async function decodeForumSheet(code){return ShinobiV2.readForumSheet('SC_FICHA_V1:'+code);}async function sizedForumCode(s){return ShinobiV2.prepareForumSheet(s);}async function prefillHash(){let params=new URLSearchParams(location.search),hash=new URLSearchParams(location.hash.slice(1)),data=hash.get("sc-data");if(!(location.pathname!=="/post"||params.get("f")!=="16"||params.get("mode")!=="newtopic"||!data))try{let s=decodeSheet(data);s.audit=[],scNativeMessage(await sizedForumCode(s),"[FICHA] "+s.name+" \u2014 Em avalia\xE7\xE3o"),scNotice("Ficha inicial preparada para avalia\xE7\xE3o. Confira os dados e clique em Enviar. Depois de publicada, altera\xE7\xF5es ser\xE3o solicitadas \xE0 equipe."),history.replaceState(null,"",location.pathname+location.search)}catch(err){scNotice(err.message)}}async function scRequestPrefill(){let p=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.slice(1));if(!(location.pathname!=="/post"||p.get("f")!=="17"||p.get("mode")!=="newtopic"||!h.has("sc-update")))try{const packed=h.get("sc-update"),r=await unpackForumUpdate(packed),message=updateCode(r,packed.startsWith("R2")?packed:await packForumUpdate(r));if(new TextEncoder().encode(message).length>64e3)throw Error("O pedido ultrapassa o limite do f\xF3rum. Envie as altera\xE7\xF5es em pedidos menores.");scNativeMessage(message,"[ATUALIZA\xC7\xC3O] "+decodeSheet(r.base).name+" \u2014 Pendente"),scNotice("Este \xE9 um pedido de atualiza\xE7\xE3o. A ficha oficial permanece intacta at\xE9 a decis\xE3o da equipe. Confira e clique em Enviar para registrar."),history.replaceState(null,"",location.pathname+location.search)}catch(err){scNotice(err.message)}}
const scReadTasks=new Map(),scReadCache=new Map();let scReadQueue=Promise.resolve(),scReadBlockedUntil=0;
async function scFetchDocument(value){
 const url=new URL(value,location.origin);
 if(url.origin!==location.origin)throw Error('Endereço do fórum inválido.');
 const fresh=url.pathname==='/post'||url.pathname==='/modcp';
 const key=url.pathname+url.search,cached=scReadCache.get(key);
 if(!fresh&&cached&&Date.now()-cached.time<300000)return new DOMParser().parseFromString(cached.html,'text/html');
 if(!fresh&&scReadTasks.has(key))return new DOMParser().parseFromString(await scReadTasks.get(key),'text/html');
 const task=scReadQueue.then(async()=>{
   if(Date.now()<scReadBlockedUntil)throw Error('O fórum pediu uma pausa nas consultas. Tente novamente mais tarde.');
   const response=await fetch(url.href,{credentials:'same-origin',cache:fresh?'no-store':'default',signal:AbortSignal.timeout(18000)});
   if(response.status===429){
     const raw=response.headers.get('Retry-After'),seconds=Number(raw),date=Date.parse(raw||'');
     scReadBlockedUntil=Date.now()+Math.max(60000,Number.isFinite(seconds)&&seconds>0?seconds*1000:Number.isFinite(date)?date-Date.now():60000);
     throw Error('O fórum limitou as consultas. O carregamento automático foi pausado.');
   }
   if(!response.ok)throw Error('Não foi possível consultar o registro no fórum.');
   const html=await response.text();if(!fresh)scReadCache.set(key,{html,time:Date.now()});return html;
 });
 scReadQueue=task.catch(()=>{}).then(()=>new Promise(resolve=>setTimeout(resolve,1200)));
 if(!fresh)scReadTasks.set(key,task);
 try{return new DOMParser().parseFromString(await task,'text/html');}finally{if(!fresh)scReadTasks.delete(key);}
}
async function scOfficialSheetSource(post){const doc=await scFetchDocument("/post?p="+post+"&mode=editpost"),editor=doc.querySelector('textarea[name="message"]'),id=doc.querySelector('input[name="p"]'),mode=doc.querySelector('input[name="mode"][value="editpost"]');if(!editor||!id||Number(id.value)!==post||!mode)throw Error("N\xE3o foi poss\xEDvel ler o BBCode oficial para conferir a vers\xE3o da ficha.");return ShinobiV2.readForumSheet(editor.value)}async function scReviewPrefill(){let p=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.slice(1));if(location.pathname!=="/post"||p.get("mode")!=="editpost"||!h.has("sc-review"))return;let notice=scNotice("Consultando o pedido e a vers\xE3o atual da ficha\u2026");try{let editor=document.querySelector('textarea[name="message"]'),currentMarker=editor?.value;if(!currentMarker)throw Error("A edi\xE7\xE3o oficial n\xE3o est\xE1 dispon\xEDvel para esta conta.");let requestUrl=new URL(h.get("sc-review"),location.origin);if(requestUrl.origin!==location.origin||!/^\/t\d+/.test(requestUrl.pathname))throw Error("Link de solicita\xE7\xE3o inv\xE1lido.");let doc=await scFetchDocument(requestUrl.href);if(!doc.querySelector('a[href^="/f17-"]'))throw Error("O pedido deve estar na \xE1rea Atualiza\xE7\xF5es de Ficha.");let requestRoot=Array.from(doc.querySelectorAll(".post-entry")).find(x=>/SC_UPDATE_V1:/.test(x.textContent));if(!requestRoot)throw Error("Solicita\xE7\xE3o n\xE3o encontrada.");let r=await unpackForumUpdate(requestRoot.textContent.match(/SC_UPDATE_V1:([A-Za-z0-9+/=]+)/)[1]);if(r.post!==Number(p.get("p")))throw Error("Este pedido pertence a outra ficha.");let official=await scFetchDocument("/viewtopic?p="+r.post),root=Array.from(official.querySelectorAll(".post-entry")).find(x=>scPostId(x)===r.post);if(!root||!official.querySelector('a[href^="/f16-"]'))throw Error("Ficha fora da \xE1rea oficial.");if(scAuthor(requestRoot)!==scAuthor(root))throw Error("O autor do pedido n\xE3o corresponde ao autor da ficha.");let rendered=await ShinobiV2.readForumSheet(root),now=await scOfficialSheetSource(r.post);if(sheetRevision(now)!==sheetRevision(await ShinobiV2.readForumSheet(currentMarker)))throw Error("O editor est\xE1 desatualizado. Reabra a an\xE1lise.");r=cleanUpdate(ShinobiV2.rebaseUpdateForReview(now,rendered,r));let decision=h.get("decision");if(!["approved","rejected","correction"].includes(decision))throw Error("Decis\xE3o inv\xE1lida.");notice.textContent="An\xE1lise da equipe \u2014 "+{approved:"Aprovar e aplicar",rejected:"Recusar",correction:"Pedir corre\xE7\xE3o"}[decision]+". Leia as altera\xE7\xF5es e confira os comprovantes. Acessibilidade do link n\xE3o comprova recebimento.",ShinobiV2.appendRequestPresentation(notice,r,{expanded:!0});let warning=document.createElement("p");warning.textContent="Confer\xEAncia de regras: "+(issues(decodeSheet(r.proposed)).join(" \xB7 ")||"sem pend\xEAncias b\xE1sicas detectadas."),notice.append(warning);let label=document.createElement("label");label.textContent="Parecer da equipe (obrigat\xF3rio)";let note=document.createElement("textarea");note.rows=3,note.style.cssText="display:block;width:98%;margin:8px 0",label.append(note),notice.append(label);let checkLabel=document.createElement("label"),check=document.createElement("input");check.type="checkbox",checkLabel.append(check,document.createTextNode(" Conferi o destinat\xE1rio, as quantidades, os comprovantes e poss\xEDveis recompensas j\xE1 utilizadas.")),notice.append(checkLabel);let prepare=document.createElement("button");prepare.type="button",prepare.textContent="Preparar decis\xE3o e hist\xF3rico",prepare.style.cssText="display:block;padding:12px;margin-top:14px",notice.append(prepare);let original=sheetRevision(now),form=editor.closest("form"),prepared=!1,verified=!1;form.addEventListener("submit",async ev=>{if(!verified){if(ev.preventDefault(),!prepared){alert("Prepare a decis\xE3o no painel de an\xE1lise antes de salvar.");return}try{let latest=await scFetchDocument("/viewtopic?p="+r.post);if(!Array.from(latest.querySelectorAll(".post-entry")).find(x=>scPostId(x)===r.post)||sheetRevision(await scOfficialSheetSource(r.post))!==original)throw Error("Outra atualiza\xE7\xE3o alterou a ficha. Reabra a an\xE1lise; nada foi salvo.");verified=!0,form.requestSubmit(ev.submitter)}catch(err){alert(err.message)}}}),prepare.onclick=async()=>{try{if(!check.checked||!note.value.trim())throw Error("Confirme a confer\xEAncia e escreva o parecer.");let reviewer=window._userdata?.username||document.querySelector("#fa_usermenu")?.textContent||"Equipe \u2014 conta autenticada no f\xF3rum",updated=applyUpdate(now,r,decision,reviewer,requestUrl.origin+requestUrl.pathname,note.value);scNativeMessage(await sizedForumCode(updated)),ShinobiV2.queueRequestTitle(updated,r,requestUrl.origin+requestUrl.pathname),prepared=!0,prepare.textContent="Decis\xE3o preparada \u2713 Use Enviar para salvar",prepare.disabled=!0}catch(err){alert(err.message)}},history.replaceState(null,"",location.pathname+location.search)}catch(err){notice.textContent="An\xE1lise interrompida: "+err.message;let form=document.querySelector('textarea[name="message"]')?.closest("form");form&&form.addEventListener("submit",ev=>{ev.preventDefault(),alert("Reabra a an\xE1lise pela solicita\xE7\xE3o.")})}}async function scRequestCards(){for(let root of document.querySelectorAll(".post-entry")){if(root.dataset.scRequest)continue;let m=root.textContent.match(/SC_UPDATE_V1:([A-Za-z0-9+/=]+)/);if(m){root.dataset.scRequest="1";try{let r=await unpackForumUpdate(m[1]),box=document.createElement("section");box.style.cssText="padding:22px;border:1px solid var(--sc-line,#cddcc1);border-radius:14px;background:var(--sc-paper,#fffef9);font:13px/1.7 Arial";let h=document.createElement("h3");h.textContent="Atualiza\xE7\xE3o de "+decodeSheet(r.base).name,box.append(h);let status=document.createElement("div");status.className="sc-request-status",status.textContent="Consultando decis\xE3o na ficha oficial\u2026",box.append(status),ShinobiV2.appendRequestPresentation(box,r);let staffActions=document.createElement("div");box.append(staffActions),box.append(scLink("Ver ficha oficial","/viewtopic?p="+r.post+"#"+r.post));let source=document.createElement("details");source.innerHTML="<summary>Registro original e dados do pedido</summary>";for(let node of Array.from(root.childNodes))source.append(node);source.style.cssText="margin-top:15px;max-height:180px;overflow:auto",root.append(box,source),scFetchDocument("/viewtopic?p="+r.post).then(async doc=>{let official=Array.from(doc.querySelectorAll(".post-entry")).find(x=>scPostId(x)===r.post),m2=official;if(!m2)throw Error("Ficha n\xE3o localizada.");let s=await ShinobiV2.readForumSheet(m2),decision=s.audit.find(x=>x.id===r.id||x.request===location.origin+location.pathname);if(ShinobiV2.renderDecisionStatus(status,decision),decision&&scStaff()&&ShinobiV2.syncRequestTitleFromCard(box,r,decision,location.origin+location.pathname),decision){let heading=document.querySelector("h1");heading&&(heading.textContent=ShinobiV2.decisionTopicTitle(heading.textContent,decision.decision)),document.title=ShinobiV2.decisionTopicTitle(document.title,decision.decision)}if(!decision&&sheetRevision(s)!==sheetRevision(decodeSheet(r.base))&&status.append(document.createTextNode(" A ficha mudou desde o pedido: ser\xE1 necess\xE1ria uma solicita\xE7\xE3o atualizada.")),!decision&&scStaff())for(let[key,label]of[["approved","Aprovar e aplicar"],["rejected","Recusar"],["correction","Pedir corre\xE7\xE3o"]])staffActions.append(scLink(label,"/post?p="+r.post+"&mode=editpost#sc-review="+encodeURIComponent(location.origin+location.pathname)+"&decision="+key))}).catch(err=>{status.textContent=err.message})}catch(err){root.prepend(document.createTextNode(err.message))}}}}ready(()=>{prefillHash(),scRequestPrefill(),scReviewPrefill(),scRequestCards(),ShinobiV2.prepareRequestTitleEditor()});const CREATOR="https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site",FORUM_ORIGIN="https://nsc-rpg.forumeiros.com";function ready(fn){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",fn):fn()}function buttonMount(){let help=document.querySelector("#sc-help-launch"),a=document.querySelector("#sc-create-character");if(a||(a=document.createElement("a"),a.id="sc-create-character",a.href=CREATOR,a.target="_blank",a.rel="noopener",a.innerHTML='<span class="sc-create-icon">\u2726</span><span><b>Criar Personagem</b><small>Comece sua jornada</small></span>',a.style.cssText="position:fixed;z-index:9998;display:flex;align-items:center;gap:12px;padding:10px 14px;border:1px solid var(--sc-border,#cddcc1);border-radius:40px;background:var(--sc-bg,#f7f9f0);color:var(--sc-accent,#4f7145);box-shadow:0 5px 18px #233d2b16;text-decoration:none;font:12px Arial;min-width:194px;",a.querySelector("small").style.cssText="display:block;font:9px Arial;opacity:.65;margin-top:4px",a.querySelector(".sc-create-icon").style.cssText="display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--sc-accent,#4f7145);color:white;font-size:20px",document.body.append(a)),help){let r=help.getBoundingClientRect();a.style.right="auto",a.style.left=Math.max(10,r.left)+"px",a.style.width=r.width+"px",a.style.minWidth="0",a.style.minHeight=r.height+"px",a.style.boxSizing="border-box",a.style.padding="10px 12px",a.style.gap="10px",a.style.fontSize="11px",a.querySelector(".sc-create-icon").style.width="32px",a.querySelector(".sc-create-icon").style.height="32px",a.querySelector(".sc-create-icon").style.flexShrink="0",a.style.bottom=Math.max(90,innerHeight-r.top+12)+"px"}else a.style.right="20px",a.style.bottom="90px"}function fieldSet(node,value){node&&(node.value=value,node.dispatchEvent(new Event("input",{bubbles:!0})),node.dispatchEvent(new Event("change",{bubbles:!0})))}function transferSetup(){let params=new URLSearchParams(location.search),hash=new URLSearchParams(location.hash.slice(1)),nonce=hash.get("sc-transfer");if(location.pathname!=="/post"||params.get("f")!=="16"||params.get("mode")!=="newtopic"||!nonce)return;let received=!1,notice=document.createElement("div");notice.id="sc-ficha-transfer-notice",notice.style.cssText="margin:20px 0;padding:18px;border:1px solid #c6d8bd;background:#edf5e8;color:#3d6335;border-radius:10px;font:13px Arial",notice.textContent="Aguardando a ficha do criador. Entre na sua conta, se necess\xE1rio. O envio final ser\xE1 feito por voc\xEA.",(document.querySelector('form[action="/post"],form[name="post"]')||document.querySelector("#main-content")||document.body).prepend(notice),window.addEventListener("message",async ev=>{if(!(received||ev.origin!==CREATOR||ev.source!==window.opener||ev.data?.type!=="SC_FICHA_TRANSFER"||ev.data.nonce!==nonce))try{let s=cleanSheet(ev.data.state),message=await sizedForumCode(s);if(received)return;let editor=document.querySelector('textarea[name="message"]'),subject=document.querySelector('input[name="subject"]');if(!editor||!subject){notice.textContent="Entre no f\xF3rum e volte a clicar em Publicar minha ficha no criador.";return}if(editor.value.trim()&&!confirm("O editor j\xE1 cont\xE9m texto. Substituir pelo conte\xFAdo da ficha?"))return;fieldSet(subject,("[FICHA] "+s.name+" \u2014 Em avalia\xE7\xE3o").slice(0,110));let sc=window.jQuery?.fn?.sceditor?window.jQuery(editor).sceditor("instance"):null;sc&&(sc.sourceMode()||sc.sourceMode(!0),sc.val(message,false)),fieldSet(editor,message),received=!0,sessionStorage.setItem("sc-ficha-pending",JSON.stringify({message,subject:subject.value,time:Date.now()})),notice.textContent="\u2713 Ficha preenchida. Revise abaixo e use Pr\xE9-visualizar. Clique em Enviar para criar o t\xF3pico e encaminhar \xE0 avalia\xE7\xE3o.",ev.source.postMessage({type:"SC_FICHA_RECEIVED",nonce},CREATOR),history.replaceState(null,"",location.pathname+location.search)}catch(err){notice.textContent=err.message}})}async function sheetsRender(){for(let root of document.querySelectorAll(".post-entry")){if(root.dataset.scSheet||!document.querySelector('a[href^="/f16-"]')&&location.pathname!=="/post"||root!==document.querySelector(".post-entry"))continue;let match=root.textContent.match(/SC_FICHA_V1:([A-Za-z0-9+/=]+)/),v2=root.textContent.includes("SC_FICHA_V2");if(!(!match&&!v2))try{let s=await ShinobiV2.readForumSheet(root),wrapper=document.createElement("div");scStaff()&&setTimeout(()=>ShinobiV2.syncQueuedRequestTitles(s,scPostId(root)),0),wrapper.className="sc-sheet-rendered";let frame=document.createElement("iframe");frame.title="Ficha de "+(s.name||"personagem"),frame.src=CREATOR+"/#sc-view="+encodeURIComponent(encodeSheet(s)),frame.setAttribute("sandbox","allow-scripts allow-same-origin allow-popups"),frame.style.cssText="display:block;width:100%;height:850px;border:0;background:transparent;border-radius:20px;max-width:1220px;margin:12px auto;",wrapper.append(frame);let post=scPostId(root),uid=scAuthor(root);if(post){if(s.forumPost=post,scRegisterSheet(root,s),Number(window._userdata?.user_id)===uid){let request=scLink("Solicitar atualiza\xE7\xE3o \u2197",CREATOR+"/#sc-propose="+encodeURIComponent(encodeSheet(s)));request.target="_blank",request.rel="noopener",wrapper.append(request)}if(s.audit.length){let history2=document.createElement("details");history2.innerHTML="<summary>Hist\xF3rico de decis\xF5es da equipe</summary>";for(let row of s.audit){let entry=document.createElement("p");entry.textContent=row.time+" \xB7 "+row.reviewer+" \xB7 "+row.decision+" \u2014 "+row.note,history2.append(entry,scLink("Ver solicita\xE7\xE3o",row.request))}wrapper.append(history2)}}let source=document.createElement("details");source.innerHTML="<summary>Dados para edi\xE7\xE3o e backup</summary>",source.style.cssText="font:10px Arial;padding:12px;color:#7d877d;max-height:140px;overflow:auto";let pre=document.createElement("pre");if(pre.textContent=v2?forumCode(s):"SC_FICHA_V1:"+match[1],pre.style.whiteSpace="pre-wrap",source.append(pre),wrapper.append(source),window.addEventListener("message",ev=>{ev.origin===CREATOR&&ev.source===frame.contentWindow&&ev.data?.type==="SC_FICHA_HEIGHT"&&Number.isFinite(ev.data.height)&&(frame.style.height=Math.max(650,Math.min(1600,ev.data.height))+"px")}),root.dataset.scSheet)continue;root.replaceChildren(wrapper),root.dataset.scSheet="1"}catch(err){if(!root.querySelector(".sc-v2-error")){let warning=document.createElement("p");warning.className="sc-v2-error",warning.setAttribute("role","alert"),warning.textContent="N\xE3o foi poss\xEDvel abrir a ficha interativa: "+err.message+" O conte\xFAdo original foi preservado para corre\xE7\xE3o.",root.prepend(warning)}}}}window.addEventListener("resize",buttonMount),ready(()=>{buttonMount(),transferSetup(),sheetsRender();let tick=0,interval=setInterval(()=>{buttonMount(),sheetsRender(),++tick>25&&clearInterval(interval)},700)}),(function(){"use strict";var key="sc-launchers-compact",compact=!1,installed=!1,observed=null;try{compact=localStorage.getItem(key)==="1"}catch{}function position(){var help=document.getElementById("sc-help-launch"),create=document.getElementById("sc-create-character"),toggle=document.getElementById("sc-launchers-toggle");if(!(!help||!create||!toggle)){var h=help.getBoundingClientRect();create.style.left=Math.max(10,h.left)+"px",create.style.right="auto",create.style.bottom=Math.max(10,innerHeight-h.top+12)+"px";var c=create.getBoundingClientRect();toggle.style.left=c.right+5+"px",toggle.style.top=c.top+(c.height-24)/2+"px"}}function apply(){document.documentElement.classList.toggle("sc-launchers-compact",compact);var toggle=document.getElementById("sc-launchers-toggle");toggle&&(toggle.hidden=compact,toggle.setAttribute("aria-expanded",String(!compact)));var names={"sc-create-character":"Criar Personagem","sc-help-launch":"Tirar d\xFAvida"};Object.keys(names).forEach(function(id){var el=document.getElementById(id);el&&(el.title=compact?"Mostrar nomes dos atalhos \u2014 "+names[id]:names[id],el.setAttribute("aria-label",compact?"Mostrar nomes dos atalhos \u2014 "+names[id]:names[id]))}),requestAnimationFrame(position)}function boot(){var help=document.getElementById("sc-help-launch"),create=document.getElementById("sc-create-character");if(!(!help||!create)){if(!installed){installed=!0;var css=document.createElement("style");css.id="sc-launchers-compact-css",css.textContent=".sc-launchers-compact #sc-create-character,.sc-launchers-compact #sc-help-launch{width:44px!important;min-width:44px!important;max-width:44px!important;height:44px!important;min-height:44px!important;padding:6px!important;gap:0!important;border:0!important;background:transparent!important;box-shadow:none!important;border-radius:50%!important;justify-content:center!important;box-sizing:border-box!important}.sc-launchers-compact #sc-create-character>span:not(.sc-create-icon),.sc-launchers-compact #sc-help-launch>span:not(.sc-help-mark){display:none!important}.sc-launchers-compact #sc-create-character .sc-create-icon,.sc-launchers-compact #sc-help-launch .sc-help-mark{display:grid!important;place-items:center!important;width:32px!important;height:32px!important;min-width:32px!important;border-radius:50%!important;margin:0!important}#sc-launchers-toggle{position:fixed;z-index:10000;width:24px;height:24px;padding:0;border:1px solid var(--sc-border,#cddcc1);border-radius:50%;background:var(--sc-bg,#f7f9f0);color:var(--sc-accent,#4f7145);font:18px/20px Arial;cursor:pointer;box-shadow:0 2px 8px #233d2b12}#sc-launchers-toggle[hidden]{display:none!important}#sc-launchers-toggle:focus-visible{outline:2px solid currentColor;outline-offset:3px}",document.head.appendChild(css);var toggle=document.createElement("button");toggle.type="button",toggle.id="sc-launchers-toggle",toggle.textContent="\u2039",toggle.title="Recolher os atalhos",toggle.setAttribute("aria-label","Recolher atalhos para somente os \xEDcones"),toggle.addEventListener("click",function(){compact=!0;try{localStorage.setItem(key,"1")}catch{}apply()}),document.body.appendChild(toggle),document.addEventListener("click",function(event){if(compact){var target=event.target.closest&&event.target.closest("#sc-create-character,#sc-help-launch");if(target){event.preventDefault(),event.stopImmediatePropagation(),compact=!1;try{localStorage.setItem(key,"0")}catch{}apply()}}},!0),window.addEventListener("resize",position)}observed!==help&&window.ResizeObserver&&(observed=help,new ResizeObserver(position).observe(help)),apply()}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot();var attempts=0,timer=setInterval(function(){boot(),++attempts>=30&&clearInterval(timer)},700)})();const scBagStyle=document.createElement("style");scBagStyle.textContent="#main-content .postbody .user .sc-bag-sidebar{display:block;box-sizing:border-box;width:100%;margin:16px 0 0;padding:13px 10px;border:1px solid var(--sc-line,#e1d7c5);border-radius:9px;background:var(--sc-paper,#fffaf2);color:var(--sc-ink,#55615a);font:11px/1.5 'DM Sans',Arial,sans-serif;text-align:left;overflow-wrap:anywhere}#main-content .sc-bag-sidebar h5{margin:0 0 12px;font:600 9px 'DM Sans',Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:inherit}#main-content .sc-bag-row{margin:0 0 13px;--status-color:var(--sc-accent,#7e9762)}#main-content .sc-bag-sidebar .sc-status-label strong{min-width:0}#main-content .sc-bag-sidebar .sc-status-label output{flex-shrink:0}@media(max-width:760px){#main-content .postbody .user .sc-bag-sidebar{flex-basis:100%;max-width:330px;margin:12px 0 0}}",document.head.append(scBagStyle);function scRegisterSheet(root,s){let uid=scAuthor(root),post=scPostId(root);if(!uid||!post)return;s.forumPost=post;let list=scOfficialSheets.get(uid)||[];list.some(x=>x.post===post)||list.push({post,s}),scOfficialSheets.set(uid,list),queueMicrotask(scMountPostIdentities)}async function scExtractSheets(doc){if(!doc.querySelector('a[href^="/f16-"]'))return;let root=doc.querySelector(".post-entry");root&&/SC_FICHA_V[12]/.test(root.textContent)&&scRegisterSheet(root,await ShinobiV2.readForumSheet(root))}async function scSheetIndex(){await Promise.allSettled([...new Set([...document.querySelectorAll('#main-content .postbody .user')].map(scSidebarUid).filter(Boolean))].map(uid=>scLoadSidebar(uid)));}/* SC_POST_IDENTITY_START */
// Own copy of village glyphs from the supplied Icones-Naruto font.
const scVillageIcons = {"Konohagakure":"M984.32 881.749c-1.877-0.768-4.693-2.219-6.229-3.328-1.536-1.024-24.917-23.211-51.883-49.323-27.051-26.197-49.579-47.701-50.176-47.957s-7.168 2.901-14.677 7.083c-50.688 27.819-105.045 46.592-159.232 54.784-19.2 2.901-33.195 4.267-55.467 5.376-51.2 2.475-97.963-3.669-143.872-18.773-74.155-24.576-138.155-71.339-188.501-137.643-19.456-25.685-45.568-69.973-70.229-119.381-18.261-36.437-25.259-51.797-63.829-139.52-21.675-49.493-26.368-59.477-44.971-96.427-22.272-44.203-29.013-55.723-47.36-80.213-11.435-15.275-23.808-29.952-50.773-60.245-37.205-41.728-37.12-41.643-37.12-54.016 0-7.339 1.536-12.288 5.632-17.835 3.413-4.693 7.083-7.168 24.149-16.384 69.291-37.547 158.805-65.792 256.853-81.067 64.256-9.984 119.040-14.080 189.099-14.080 70.315 0 127.061 4.352 190.72 14.592 94.293 15.104 168.789 45.312 225.536 91.477 12.203 9.899 34.133 31.744 43.093 42.923 32.853 41.045 52.907 85.845 62.037 138.837 10.24 59.819 4.523 117.76-16.981 172.288-6.827 17.408-10.923 26.112-18.517 39.765-38.571 69.205-97.792 117.931-170.923 140.544-14.507 4.437-36.352 9.045-53.845 11.264-18.347 2.304-53.931 2.048-70.4-0.427-38.315-5.888-72.107-18.773-102.315-38.997-14.933-9.984-23.381-16.896-36.864-30.293-34.645-34.475-56.405-74.923-63.573-118.187-1.963-11.691-1.877-43.947 0-61.44 7.68-68.352 38.997-112.896 96.939-137.643 12.971-5.547 30.464-11.179 50.773-16.384l16.64-4.267h15.104c49.579 0 87.808 13.483 116.907 41.301 14.336 13.739 26.88 31.915 35.925 52.309 5.461 12.288 6.997 17.664 8.021 28.331 3.413 37.803-5.888 67.243-26.709 84.224-7.168 5.888-17.323 11.691-24.491 14.080-7.253 2.389-17.493 2.048-23.125-0.853-13.909-7.253-20.224-23.381-14.677-37.803 2.475-6.4 8.363-12.544 15.445-16.043 12.715-6.315 13.824-8.448 14.336-27.051l0.341-12.971-5.12-10.667c-2.816-5.803-6.656-12.885-8.619-15.701-15.787-23.296-36.864-35.157-69.205-39.083-18.005-2.133-23.211-1.707-41.045 2.987-27.392 7.339-43.179 13.739-56.832 22.784-29.184 19.371-42.923 53.333-42.923 105.728 0 14.763 1.621 25.173 5.973 38.229 13.995 41.899 47.531 79.36 90.112 100.693 39.68 19.883 84.736 24.747 134.315 14.592 84.053-17.237 150.528-79.275 178.688-166.656 12.459-38.741 15.275-75.691 9.045-118.699-5.12-35.072-18.603-70.912-37.376-98.987-49.067-73.557-141.568-119.808-268.971-134.4-20.48-2.304-41.813-1.195-67.243 3.499-59.648 10.923-115.883 36.864-161.28 74.325-11.52 9.643-30.549 29.269-37.973 39.424-20.309 27.648-26.197 36.864-34.645 53.675-21.931 43.691-36.011 98.645-40.277 156.757-1.28 17.237-0.512 58.965 1.28 74.667 3.755 32 10.411 60.416 19.883 84.48 5.376 13.568 16.555 35.755 24.661 49.067 3.755 6.144 8.107 13.312 9.728 15.957 4.437 7.509 16.64 24.235 25.173 34.56 9.557 11.605 28.928 31.403 40.107 41.131 48.896 42.325 106.411 68.181 170.24 76.544 14.251 1.877 56.832 2.56 74.325 1.28 71.936-5.461 133.376-25.941 200.021-66.731 12.032-7.339 16.469-8.789 24.747-8.277 11.691 0.768 9.728-0.853 73.643 60.928 31.829 30.635 59.563 57.941 61.781 60.587 5.461 6.571 6.997 11.349 6.485 20.736-0.341 5.717-0.853 8.277-2.645 11.691-2.901 5.632-9.728 11.776-15.616 13.909-5.803 2.219-16.213 2.389-21.248 0.341zM237.653 360.533c7.595-47.701 20.736-91.051 39.253-128.853 11.861-24.32 19.285-36.096 41.557-66.048 24.32-32.853 62.549-65.707 102.656-88.32 4.693-2.645 7.936-4.779 7.168-4.779s-8.277 0.427-16.64 0.853c-125.781 7.083-234.069 31.061-322.389 71.339-6.485 2.987-12.032 5.632-12.288 5.803-0.171 0.256 5.547 7.083 12.8 15.189 38.059 42.752 57.771 68.864 76.203 100.949 14.592 25.429 47.36 92.587 63.232 129.707l3.243 7.68 1.963-17.493c1.024-9.643 2.56-21.333 3.243-26.027z","Kirigakure":"M1229.25 952.3c-4.75-1.1-7.9-2.45-17.5-7.6-73.45-39.2-125.25-80.15-160.25-126.8-14.15-18.85-22.25-32.4-41.6-69.9-15.65-30.3-21.9-40.95-31.85-54.6-26.6-36.6-67.6-68.9-130.8-103.1-10.65-5.8-12.55-7.1-16.6-11.15-15.85-16.1-15.45-42.8 0.95-58.45 5.65-5.45 12.5-9.1 20.15-10.75 4.45-0.95 13.25-0.85 18 0.3 4.4 1.050 13.85 5.6 28.75 14 74.4 41.8 122 82.7 155.3 133.5 9.3 14.25 15.9 25.95 30.7 54.75 17.95 34.9 26.15 48.1 41.45 66.5 6.75 8.2 23.9 25.15 33.3 32.95 23.8 19.85 52.9 39.050 87 57.55 14.4 7.75 16.050 8.85 20.050 12.65 8.6 8.15 12.7 17.75 12.7 29.85s-4.1 21.7-12.7 29.85c-4.5 4.3-9.2 7.15-15.35 9.2-4.25 1.45-5.4 1.65-11.7 1.75-4.7 0.15-8-0.050-10-0.5zM554 948.7c-1.8-0.35-4.25-1.050-5.5-1.5-2.75-1-12.9-6.3-24-12.45-75.85-42.3-125.15-84.2-158.85-135-10.15-15.3-15.5-24.75-31.25-55.25-19.15-37-26.7-49.15-41.9-67.5-6.4-7.7-21.6-22.95-30.2-30.3-24.050-20.45-53.4-39.9-90.2-59.75-5.15-2.8-10.95-6.25-12.95-7.75-6.25-4.8-10.85-11.4-13.75-19.7-1.6-4.6-1.65-5-1.65-12.75s0.050-8.15 1.65-12.75c3.9-11.2 11.1-19.45 21.35-24.3 7.95-3.8 16.25-4.95 24.6-3.5 6.55 1.15 9.65 2.45 22.75 9.6 79.4 43.4 128.8 84.95 163.65 137.7 9.85 14.9 15.8 25.5 31.25 55.5 15.3 29.75 21.4 40.15 32.4 55 12.75 17.25 29.3 34 49.6 50.35 21.5 17.3 54.55 38.4 86.75 55.4 7 3.7 10.75 6.35 14.55 10.35 5.4 5.6 8.8 12 10.45 19.6 1.2 5.45 0.85 15.55-0.75 20.55-5.75 17.95-21.25 29.35-39.85 29.2-2.7 0-6.35-0.35-8.15-0.75zM1087.5 388.55c-5-1.3-6.6-2-17.75-8.050-22.85-12.35-40.5-22.9-59.75-35.75-28.55-19.050-48.3-34.95-68.75-55.45-12.1-12.1-20.6-21.85-29.95-34.3-14.65-19.5-23.3-33.95-41.8-70-14.25-27.7-20.45-38.5-29.55-51.5-27-38.6-68.5-71.7-134.4-107.3-13.35-7.2-18.3-11.75-22.85-20.95-3-6.15-4.2-11.15-4.25-17.85 0-6.2 0.65-10.3 2.35-14.85 4.85-12.8 15.050-22 28.45-25.6 3.1-0.85 5.45-1.1 10.25-1.1 10.45 0 13.85 1.3 35.75 13.45 79.5 44.2 129.45 88.15 163.6 143.95 6.15 10 13.15 22.8 23.15 42.25 11 21.45 14.4 27.7 19.65 36.5 7.25 12.2 14.65 22.7 23.4 33.25 6.15 7.5 25.65 26.7 34.35 33.9 23.25 19.25 52.15 38.35 85.1 56.25 14.3 7.75 17.3 9.55 20.5 12.5 5.7 5.1 10.25 12.55 12.3 20.1 1.25 4.55 1.25 16.4 0.050 21-2.15 7.9-7.6 16.3-13.95 21.5-3.6 2.9-10.75 6.6-15.15 7.8-4.75 1.3-16.050 1.4-20.75 0.25zM416.55 385.25c-1.75-0.4-4.2-1.050-5.5-1.5-2.95-0.95-17.55-8.75-32.050-17-75.5-43.1-123.75-86.1-157.1-140-7.4-12-12.15-20.65-27.65-50.75-14.050-27.15-20.85-38.55-31.8-53.1-26.35-34.9-67.2-66.7-128.15-99.6-12.35-6.7-15.1-8.7-19.65-14.5-11.6-14.85-11.6-36.25 0.050-51.1 9.050-11.65 24.6-17.55 39.25-15 6.050 1.050 9.35 2.4 20.050 8.2 68.050 36.8 115.7 73.75 149.35 115.85 10.8 13.5 21.55 29.65 31 46.5 2.5 4.4 9.65 17.9 15.9 30 15.75 30.4 21.050 39.65 30.65 53.25 26.85 38 71.55 73.55 135.6 107.75 10.7 5.75 13.050 7.25 16.9 10.95 5.3 5.050 9.5 12.15 11.45 19.3 1.25 4.55 1.25 16.4 0 21-2.2 8.050-7.55 16.25-13.95 21.5-3.55 2.9-10.65 6.55-15.15 7.75-4.2 1.15-15.050 1.45-19.2 0.5z","Sunagakure":"M170.069 957.44c-5.973-2.987-11.52-8.619-14.165-14.336l-1.877-4.011v-154.453l2.048-4.523c2.645-5.973 10.411-13.141 16.469-15.275 4.352-1.451 16.043-1.536 339.456-1.536s335.104 0.085 339.456 1.536c6.059 2.133 13.824 9.301 16.469 15.275l2.048 4.523v154.453l-1.877 4.011c-2.645 5.717-8.192 11.349-14.165 14.336l-5.12 2.56h-673.621l-5.12-2.56zM811.52 861.867v-39.253h-599.040v78.507h599.040v-39.253zM174.336 752.299c-8.363-2.645-13.653-7.168-18.005-15.36l-2.304-4.352-0.512-83.285 3.072-11.52c11.52-43.861 33.536-79.957 70.912-116.395 6.059-5.888 17.749-16.981 25.941-24.661 33.963-31.915 47.445-49.493 55.467-72.192 9.557-27.307 9.728-62.379 0.341-89.344-3.669-10.411-6.827-16.896-12.544-25.429-9.984-15.104-19.456-25.259-49.664-53.333-26.197-24.32-36.011-34.475-47.275-48.555-21.931-27.477-35.243-54.272-43.264-87.040l-2.901-12.117 0.171-75.947c0.256-75.691 0.256-75.861 2.133-79.872 2.645-5.717 8.192-11.349 14.165-14.336l5.12-2.56h673.621l5.12 2.56c5.973 2.987 11.52 8.619 14.165 14.336 1.877 4.011 1.877 4.181 2.133 79.872l0.171 75.776-2.987 11.435c-5.547 21.333-14.251 41.899-25.173 60.075-12.288 20.48-23.808 34.304-48.896 58.88-40.107 39.168-54.016 53.333-59.221 60.245-18.859 24.917-26.112 47.445-26.027 80.555 0 34.901 8.704 59.136 30.635 85.504 7.68 9.216 19.712 21.248 43.776 43.947 44.715 42.069 65.877 72.448 80.555 115.371 7.68 22.357 7.424 20.053 7.168 66.731l-0.256 41.301-2.901 5.376c-3.413 6.315-7.168 9.813-13.739 12.885l-4.693 2.219-335.36 0.171c-275.712 0.085-336.043-0.085-338.944-0.939zM811.349 674.389l-0.341-19.456-3.157-9.387c-1.792-5.12-5.717-14.507-8.704-20.736-12.629-26.027-26.027-42.581-63.147-77.824-34.475-32.768-45.568-44.971-57.6-63.317-22.101-33.451-32.171-74.667-29.184-118.357 2.048-28.843 7.424-49.579 18.517-71.765 13.739-27.307 24.149-39.509 78.336-91.563 11.605-11.179 24.235-24.064 27.989-28.587 14.763-17.664 26.368-38.144 33.365-58.88l3.669-10.837 0.256-54.357 0.256-54.443h-599.125v52.992c0 57.856-0.256 54.613 5.291 71.595 5.888 18.261 17.067 37.803 31.232 54.613 7.765 9.216 26.539 27.819 50.005 49.493 32.341 29.952 50.005 52.992 61.696 80.213 18.261 42.581 19.541 99.328 3.243 142.933-11.435 30.72-27.136 52.48-61.184 84.992-27.307 26.112-50.261 49.237-56.149 56.661-13.056 16.555-23.211 34.987-29.781 54.187l-3.925 11.52-0.256 19.883-0.256 19.797h599.211l-0.256-19.371z","Nukenin":"M633.417 765.44c-30.135-6.437-57.929-17.847-85.138-35.109l-16.091-10.24-19.602 6.437c-27.794 9.070-67.584 8.485-94.793-1.463-50.907-18.432-91.282-57.051-115.858-110.592l-6.144-13.751-30.135-1.17c-35.986-1.463-45.056-5.266-76.654-33.061-32.475-28.087-48.567-30.427-86.601-11.995-12.873 6.144-27.209 16.969-44.471 33.353-24.283 23.406-25.454 24.283-28.672 18.139-2.048-3.511-4.096-26.039-4.974-51.2-3.218-86.601 11.41-148.626 47.104-196.608 26.331-35.986 64.073-57.344 115.566-65.829l24.869-4.096 3.511-13.751c4.974-19.602 17.262-39.205 36.864-58.222 24.869-24.576 48.567-35.694 87.479-40.667 32.768-4.096 82.213 4.389 110.592 19.31 12.288 6.144 16.969 5.559 21.943-3.511 6.437-12.288 26.917-32.475 43.886-43.008 25.454-16.384 46.811-22.821 79.287-24.576 55.003-2.633 100.937 16.677 144.823 60.27l24.576 24.869 23.698-3.803c32.768-5.559 72.265-4.974 93.623 1.463 44.178 12.581 81.335 44.471 102.985 87.771 15.506 30.72 21.65 57.344 23.406 100.645 2.926 69.632-11.41 120.832-46.519 168.521-21.358 28.672-60.562 54.711-89.234 59.099-14.921 2.341-17.262 4.681-21.065 20.773-13.166 52.955-55.296 99.182-106.789 117.029-26.331 9.070-80.165 11.41-111.47 4.974zM703.927 720.091c9.362-1.755 22.235-5.266 28.379-7.607 11.118-4.096 35.401-20.773 48.274-33.061 11.995-11.703 21.358-34.523 23.113-56.759 2.633-39.497 7.022-44.763 43.008-52.955 66.414-15.506 110.299-71.387 114.981-146.578 2.048-32.768-5.266-64.658-22.528-100.059-15.214-30.72-34.523-50.615-60.562-63.195-19.017-9.070-21.358-9.362-55.003-9.362-31.013 0.293-37.157 1.17-53.541 7.899-26.917 11.118-37.742 19.602-45.934 35.694-8.192 16.384-8.777 23.991-3.803 45.934 2.633 11.41 6.729 18.725 14.629 26.624 13.166 13.166 26.039 16.091 48.567 11.118 31.013-7.022 37.449-7.022 44.178-0.293 9.362 9.362 10.825 19.895 4.096 28.965-15.506 21.065-63.488 30.135-95.086 18.139-23.406-8.777-46.519-30.427-58.514-55.003-8.777-17.847-9.655-21.65-9.655-47.397 0-24.283 0.878-29.842 7.899-44.178 4.681-9.070 15.506-23.698 24.576-32.475l16.677-16.384-7.022-9.655c-20.773-29.842-50.907-45.349-92.745-48.274-28.087-2.048-49.445 1.463-69.047 11.118-14.336 7.314-38.327 31.89-51.493 52.955-16.091 25.746-18.432 26.039-59.685 5.559-41.838-20.773-58.807-25.161-88.942-23.406-28.379 1.755-47.104 10.825-65.829 31.598-19.017 21.065-26.331 42.13-24.869 70.217 2.048 37.742 20.187 67.291 47.104 77.531 11.703 4.389 16.091 4.681 30.427 1.755 30.72-6.144 42.715-21.65 39.79-52.078-1.463-13.166-0.878-15.214 6.437-20.773 11.703-9.070 25.746-8.485 33.646 1.755 5.851 7.022 6.437 10.533 5.266 32.768-0.878 20.48-2.633 27.502-9.655 40.667-16.969 30.72-44.178 44.763-88.064 45.349-24.576 0.293-27.794-0.585-46.226-9.655-28.379-14.629-43.886-34.231-57.637-73.435-3.511-10.533-7.314-20.187-8.485-21.358-3.218-3.511-38.912 5.559-56.174 14.336-30.427 15.506-57.344 49.737-70.802 90.697-4.974 15.214-13.458 58.807-11.703 60.562 0.585 0.585 10.24-3.511 21.358-8.777 14.629-7.314 26.331-10.533 40.667-11.703 33.938-2.926 38.619-0.878 70.217 28.965 42.13 39.79 54.418 43.593 95.086 29.842 19.895-7.022 23.991-7.607 33.938-4.389 15.799 4.681 21.065 14.043 23.406 42.715 2.048 20.48 3.803 26.917 11.995 39.497 12.873 19.895 35.109 39.205 60.562 51.785 19.895 9.947 22.235 10.24 43.301 9.070 28.965-2.048 32.183-4.681 26.039-24.283-7.607-25.161-10.24-57.051-7.022-80.75 5.851-41.545 26.624-71.387 61.147-88.064 17.847-8.777 21.65-9.362 50.030-9.655 28.379 0 32.183 0.585 49.737 9.070 47.397 22.528 68.462 66.121 57.637 118.784-2.341 12.288-6.729 27.209-9.655 33.061-8.485 18.139-25.746 20.187-40.667 4.389-8.777-9.070-8.777-8.485 0-38.034 13.166-44.471-11.703-80.457-55.589-79.872-44.763 0.293-69.632 38.034-59.977 90.697 13.751 74.021 78.117 114.688 159.744 100.352z","Iwagakure":"M187.8 804.7c-11.1-3.5-17.7-12.5-20.3-27.6-3.8-21.4-12.7-65.1-17-82.8-13.9-57.6-29.5-102-51.4-146.8-20.7-42.2-41-74.5-80.5-128-7.7-10.4-15-20.8-16.3-23-4.1-7.1-3.4-14.1 10.7-120.3 7.1-53.7 13.5-100.6 14-104.1 2-11.9 7.1-18.9 17-23.5l5.5-2.6h393.4l0.5-4.2c0.4-2.4 1.3-10.3 2.1-17.6 2.1-18.4 5.9-25.2 17.5-31.3l4.5-2.4h522l4 2.2c8.3 4.4 14.8 13.2 16 21.8 1.4 10.1 14.5 192.2 14.5 202.2 0 9.2-0.4 12.1-2 15.6-1.1 2.3-9.9 12.7-19.6 23.2-18.8 20.3-30.2 33.3-37.6 43-18.1 23.9-29.7 50.9-43.3 100.5-6.5 23.8-8.1 27.6-14.2 32.9-8.6 7.6-5.5 7.4-89.7 7.5l-75 0.1-29.3 122c-16.1 67.1-30 124-30.9 126.5-1 2.7-3.8 6.6-6.9 9.6-9.4 9.3 16 8.4-249.4 8.3-176.5 0-235.5-0.3-238.3-1.2zM655.6 643l25.1-104.5-101.2-1-5.5-2.6c-6.2-2.9-11.3-7.6-14.1-13.1-1.1-2.1-3.7-10.6-5.9-18.9-14.7-55-27.8-88.1-44.8-113.4-16.8-25-31.3-38.7-68.2-64.7-6.2-4.4-8-6.3-10.7-11.6-2.7-5.1-3.3-7.5-3.3-12.4 0-5.3 8.2-85.3 9.5-93.6l0.6-3.2-353.5 0.5-11.3 84c-6.1 46.2-11.2 84.7-11.2 85.5-0.1 0.8 6.5 10.5 14.5 21.5 34.4 47.2 56.9 83.4 76.9 124 29.7 60 50.4 124.1 66.2 204.2l4.8 24.3 407-0.5 25.1-104.5zM866 472.8c3.3-12.2 13.2-42 17.5-52.3 14.1-34.1 31.9-59.7 69.8-100.2 10.3-11.2 10.4-11.3 10-15.5-0.8-8.4-11.3-151-11.3-153.9v-2.9l-448.4 0.5-7.3 67c-4 36.9-7.2 67.7-7.3 68.6 0 0.9 3.5 4.3 7.8 7.5 35.5 26.6 61.8 57.7 80.1 94.8 10.9 22.1 18.2 41.5 27.7 73.5 3 10.2 5.7 18.7 6 19 0.5 0.5 76.8 1.2 215.5 1.9l37.7 0.2 2.2-8.2z","Kumogakure":"M139.776 701.44c-67.413-9.557-116.736-34.987-133.291-68.779-5.291-10.581-5.632-12.459-5.632-29.355 0-15.872 0.512-18.944 4.608-27.819 20.651-43.861 94.037-72.875 184.832-72.875 119.467 0 202.581 49.152 190.293 112.64-7.68 39.936-54.101 71.339-124.416 83.968-25.6 4.608-91.136 5.803-116.395 2.219zM248.832 639.488c30.72-6.656 52.907-15.872 65.195-26.965 3.755-3.413 6.827-7.509 6.827-9.045 0-7.339-20.651-20.821-43.52-28.331-23.040-7.68-43.861-11.093-75.093-12.288-31.744-1.024-53.248 0.683-78.507 6.656-30.379 6.997-55.979 19.797-62.293 30.72-2.389 4.437-2.219 4.949 3.243 10.581 12.117 12.459 46.592 25.771 80.384 30.891 23.893 3.584 82.432 2.219 103.765-2.219zM500.907 699.563c-24.235-5.973-50.859-23.381-66.56-44.032-32.597-42.496-33.451-107.691-1.877-151.893 19.285-26.965 52.053-45.227 81.579-45.397 8.363 0 12.288-2.389 14.165-8.704 1.536-4.608-0.341-14.336-3.072-16.555-1.365-1.024-42.667-1.024-120.661 0.171-135.168 2.048-132.437 2.219-160.256-11.605-31.061-15.701-53.76-44.544-63.488-81.067-3.243-11.776-2.731-44.885 0.683-58.027 4.267-16.384 16.725-40.448 26.795-51.712 10.752-11.947 26.624-23.381 41.643-30.208 23.381-10.581 13.312-10.24 236.885-10.24 139.776 0 207.189 0.512 213.333 1.877 46.251 9.387 83.797 45.739 94.549 91.136 3.925 16.896 3.413 45.739-0.853 62.805-8.363 32.085-29.013 58.709-56.491 72.533-15.019 7.509-32.597 12.288-46.421 12.288-9.387 0-13.312 3.925-13.312 13.653 0 13.141-10.069 12.117 127.147 13.483 121.344 1.365 123.051 1.365 133.973 5.12 40.789 14.165 69.803 44.885 80.555 85.333 4.949 18.603 4.779 45.909-0.171 64.171-11.776 42.667-44.715 75.605-86.528 86.187-12.8 3.243-19.456 3.413-217.259 3.243-172.032-0.171-205.653-0.512-214.357-2.56zM907.264 639.317c23.723-2.731 44.885-17.408 54.101-37.205 5.632-12.629 5.291-32.427-1.024-45.056-5.803-11.947-18.603-24.235-31.573-30.208l-9.728-4.608-252.587-3.413-8.533-4.608c-17.237-9.045-31.232-28.843-36.011-50.688-2.901-14.336-2.901-23.723 0-38.059 3.413-15.36 10.411-29.355 20.139-39.253 11.093-11.435 22.699-16.384 42.667-18.261 19.627-1.877 30.72-6.315 40.277-16.043 10.752-11.093 14.677-21.333 14.677-38.741 0-12.629-0.683-15.872-4.949-24.405-5.973-12.117-18.261-23.893-31.232-29.867l-9.728-4.608h-411.307l-10.581 4.949c-14.165 6.485-27.648 20.651-32.768 34.304-10.24 27.136 2.56 56.32 31.403 71.339l10.24 5.461h54.613c30.037 0 87.723-0.341 128-0.853l73.387-0.853 9.557 4.779c10.581 5.12 24.917 19.115 30.208 29.525 7.168 13.995 9.387 25.6 8.533 45.909-0.683 17.579-1.195 19.968-6.827 32.085-11.435 24.064-26.453 35.669-50.176 38.741-35.157 4.779-46.080 11.776-57.173 36.693-2.901 6.315-3.925 11.947-3.925 22.187-0.171 12.117 0.512 15.019 5.291 24.917 9.728 19.797 27.989 32.597 50.347 35.499 14.165 1.877 368.981 2.219 384.683 0.341z"};
// Runs inside the forum runtime, sharing its published-sheet index.
function scCharacterIdentity(sheet) {
  const villages = {konoha:'Konohagakure',kiri:'Kirigakure',suna:'Sunagakure'};
  const grades = {crystal:'Estudante da Academia',z:'Genin',alpha:'Chūnin',exile:'Sem graduação ativa'};
  const exile = sheet.cycle === 'exile';
  return {
    grade: sheet.grade?.trim() || grades[sheet.cycle] || 'Shinobi',
    village: exile ? 'Exilado · Sem vínculo com vila' : villages[sheet.village] || 'Sem vínculo com vila',
    icon: exile ? 'Nukenin' : villages[sheet.village] || null
  };
}
function scIdentityIcon(mark, name) {
  if (!mark) return;
  mark.replaceChildren();
  const path = scVillageIcons[name];
  if (!path) { mark.textContent = '✦'; return; }
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  // Kiri's original font glyph has a wider advance than the other village symbols.
  svg.setAttribute('viewBox',name === 'Kirigakure' ? '0 0 1280 1024' : '0 0 1024 1024');
  svg.setAttribute('width','22'); svg.setAttribute('height','22');
  svg.setAttribute('aria-hidden','true');
  const glyph = document.createElementNS(svg.namespaceURI,'path');
  glyph.setAttribute('d',path);
  glyph.setAttribute('transform','translate(0 960) scale(1 -1)');
  glyph.setAttribute('fill','currentColor');
  svg.append(glyph); mark.append(svg);
}
function scPaintPostIdentity(banner, item) {
  if (!item) return;
  const identity = scCharacterIdentity(item.s);
  banner.querySelector('.sc-rank-text').textContent = identity.grade;
  banner.querySelector('.sc-post-village').textContent = identity.village;
  scIdentityIcon(banner.querySelector('.sc-rank-mark'), identity.icon);
  banner.dataset.characterPost = String(item.post);
  banner.querySelector('.sc-post-person').title = 'Ficha de ' + item.s.name;
}
function scPostProfileFields(post, banner) {
  for (const field of post.querySelectorAll('.sc-author-plaque-item')) {
    const label = field.querySelector('.label');
    const name = label?.textContent.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase() || '';
    if (!/frase|caminho ninja|chakra/.test(name)) continue;
    const value = field.cloneNode(true);
    value.querySelector('.label')?.remove();
    value.querySelectorAll('script,style,.ajax-profil_edit,.ajax-profil_valid').forEach(n=>n.remove());
    if (/frase|caminho ninja/.test(name)) {
      banner.querySelector('.sc-post-quote p').textContent = value.textContent.trim() || 'Cada shinobi escreve a própria história.';
    } else {
      const src = value.querySelector('img')?.getAttribute('src');
      if (src) {
        try {
          const url = new URL(src,location.origin);
          if (url.protocol === 'https:' && !url.username && !url.password) banner.querySelector('.sc-chakra-orbit img').src = url.href;
        } catch {}
      }
    }
    field.hidden = true;
    field.style.setProperty('display','none','important');
  }
}
function scMountPostIdentities() {
  const banners = document.querySelectorAll('.post .sc-post-identity');
  if (!banners.length) return;
  if (!document.getElementById('sc-post-identity-style')) {
    const style = document.createElement('style'); style.id='sc-post-identity-style';
    style.textContent = '.sc-post-identity .sc-identity-edit{display:inline-block;margin-left:12px;font:500 10px Arial,sans-serif;letter-spacing:0;color:var(--sc-accent);text-decoration:underline}.sc-post-identity .sc-post-character{display:block;width:100%;max-width:230px;margin-top:10px;padding:6px;border:1px solid var(--sc-line);border-radius:5px;background:var(--sc-paper,#fffaf1);color:inherit;font:11px Arial,sans-serif}.sc-post-identity .sc-post-quote p{overflow-wrap:anywhere}.sc-post-identity .sc-post-village{display:block;overflow-wrap:anywhere}.sc-post-identity .sc-rank-mark svg{display:block}.sc-post-identity .sc-post-rank{min-width:0}.sc-post-identity .sc-rank-text{overflow-wrap:anywhere}';
    document.head.append(style);
  }
  for (const banner of banners) {
    const post = banner.closest('.post');
    const uid = Number(banner.querySelector('.sc-post-name a[href^="/u"]')?.getAttribute('href').match(/^\/u(\d+)/)?.[1]);
    if (!uid) continue;
    scPostProfileFields(post,banner);
    if (Number(window._userdata?.user_id) === uid && !banner.querySelector('.sc-quote-edit')) {
      const edit = document.createElement('a'); edit.className='sc-identity-edit sc-quote-edit';
      edit.href='/profile?mode=editprofile&page_profil=informations#profile_field_13_1'; edit.textContent='Editar frase';
      edit.title='Editar Frase / Caminho Ninja no seu perfil';
      banner.querySelector('.sc-post-quote').append(edit);
    }
    if (scStaff() && !banner.querySelector('.sc-chakra-edit')) {
      const edit=document.createElement('a'); edit.className='sc-identity-edit sc-chakra-edit';
      edit.href='/u'+uid+'#field_id2'; edit.textContent='Editar chakra'; edit.title='Alterar Imagem do Chakra no perfil do membro';
      edit.style.marginLeft='0'; banner.querySelector('.sc-post-chakra').append(edit);
    }
    const list = scOfficialSheets.get(uid) || [];
    if (!list.length) continue;
    // Each account has one active character. Ignore obsolete duplicate records.
    scPaintPostIdentity(banner,list.reduce((latest,item)=>!latest||item.post>latest.post?item:latest,null));
    banner.querySelector('.sc-post-character')?.remove();
  }
}
(function(){
  if(location.hostname!=='nsc-rpg.forumeiros.com')return;
  const names={konohagakure:'Konohagakure',kirigakure:'Kirigakure',sunagakure:'Sunagakure'},masks=new Map();
  function mask(name){
    if(!masks.has(name)){const holder=document.createElement('span');scIdentityIcon(holder,name);const svg=holder.querySelector('svg');svg.querySelector('path').setAttribute('fill','black');svg.setAttribute('xmlns','http://www.w3.org/2000/svg');masks.set(name,'url("data:image/svg+xml,'+encodeURIComponent(svg.outerHTML)+'")');}
    return masks.get(name);
  }
  function sync(){
    for(const heading of document.querySelectorAll('#sc-root h2')){
      if(!/vilas do\s*rpg/i.test(heading.textContent))continue;
      const mark=heading.querySelector('span');if(!mark||mark.dataset.scSectionSymbol==='location'&&mark.querySelector('svg'))continue;
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      for(const [key,value]of Object.entries({viewBox:'0 0 24 24',width:'32',height:'32',fill:'none',stroke:'currentColor','stroke-width':'1.7','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))svg.setAttribute(key,value);
      const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d','M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z');
      const circle=document.createElementNS(svg.namespaceURI,'circle');circle.setAttribute('cx','12');circle.setAttribute('cy','10');circle.setAttribute('r','2.5');svg.append(path,circle);svg.style.display='block';
      mark.replaceChildren(svg);mark.dataset.scSectionSymbol='location';mark.style.display='inline-flex';mark.style.verticalAlign='middle';
    }
    for(const button of document.querySelectorAll('#sc-root .village-tabs button')){
      const name=names[button.querySelector('strong')?.textContent.trim().toLowerCase()],mark=button.querySelector('i');
      if(!name||!mark||mark.dataset.scVillageSymbol===name&&mark.querySelector('svg'))continue;
      scIdentityIcon(mark,name);mark.dataset.scVillageSymbol=name;const svg=mark.querySelector('svg');svg.setAttribute('width','30');svg.setAttribute('height','30');
    }
    for(const group of document.querySelectorAll('#sc-community .sc-groups a[href]')){
      const key=new URL(group.href,location.origin).pathname.match(/^\/g\d+-(konohagakure|kirigakure|sunagakure)$/)?.[1],name=names[key];
      if(!name||group.dataset.scVillageSymbol===name)continue;
      group.dataset.scVillageSymbol=name;group.style.setProperty('--sc-village-mask',mask(name));
    }
    const selector=document.querySelector('#sc-skin-cycle'),symbol=selector?.querySelector('span');
    if(selector?.querySelector('small')?.textContent.trim()==='KONOHA'&&symbol&&symbol.textContent!=='火')symbol.textContent='火';
  }
  function ready(){
    if(!document.getElementById('sc-home-village-icons')){const style=document.createElement('style');style.id='sc-home-village-icons';style.textContent='#sc-root .village-tabs i[data-sc-village-symbol] svg{display:block;width:30px;height:30px;flex-shrink:0}html:root body #sc-community .sc-groups a[data-sc-village-symbol][href]::before{-webkit-mask-image:var(--sc-village-mask)!important;mask-image:var(--sc-village-mask)!important;-webkit-mask-size:contain!important;mask-size:contain!important;-webkit-mask-repeat:no-repeat!important;mask-repeat:no-repeat!important;-webkit-mask-position:center!important;mask-position:center!important}';document.head.append(style);}
    sync();let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})}).observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();

(function(){
  if(location.hostname!=='nsc-rpg.forumeiros.com')return;
  function logoutURL(){
    const native=document.querySelector('a#logout[href]');if(!native)return null;
    try{const url=new URL(native.getAttribute('href'),location.origin);return url.origin===location.origin&&url.pathname==='/login'&&url.searchParams.get('logout')==='1'&&!url.username&&!url.password?url.href:null}catch{return null}
  }
  function sync(){
    const href=logoutURL();if(!href)return;
    for(const switcher of document.querySelectorAll('.sc-switch-account')){
      const parent=switcher.parentElement;if(!parent)continue;
      let link=parent.querySelector(':scope>a.sc-logout');
      if(!link){link=document.createElement('a');link.className='sc-account-link sc-logout';link.textContent='Sair da conta';link.title='Encerrar a sessão atual do fórum';switcher.after(link);}
      if(link.href!==href)link.href=href;
    }
  }
  function ready(){
    sync();let queued=false;
    new MutationObserver(records=>{const relevant=records.some(r=>r.type==='attributes'?r.target.matches('a#logout'):[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('.sc-switch-account,a#logout')||n.querySelector('.sc-switch-account,a#logout'))));if(!relevant||queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
(function(){
  if(location.hostname!=='nsc-rpg.forumeiros.com')return;
  const scroll='M10 10h18v18H12a4 4 0 0 1-4-4V13a3 3 0 0 1 6 0v15M14 12h14M17 17h7M17 21h7';
  const lock='<path d="M10 8h16v6M10 8a3 3 0 0 0-3 3v15a3 3 0 0 0 3 3h5M10 8a3 3 0 0 1 3 3v15H10a3 3 0 0 0 0 6M17 13h5M17 17h2"/><rect x="19" y="23" width="12" height="10" rx="2"/><path d="M22 23v-3a3 3 0 0 1 6 0v3M25 27v2"/>';
  const star='<path d="m28 3 1.2 3.8L33 8l-3.8 1.2L28 13l-1.2-3.8L23 8l3.8-1.2Z" fill="currentColor" stroke="none"/>';
  const badges={popular:'<path d="M29 2c1 4 5 5 4 9-1 5-9 5-10 0-1-3 2-5 3-7 0 3 1 4 2 4 1-1 2-3 1-6Z" fill="var(--sc-state-bg)"/>',sticky:'<path d="M25 2h8v12l-4-3-4 3Z" fill="var(--sc-state-bg)"/>',announcement:'<path d="m23 5 10-3v10l-10-3Zm2 5 1 4h3l-1-3" fill="var(--sc-state-bg)"/>',global:'<circle cx="28" cy="8" r="6" fill="var(--sc-state-bg)"/><path d="M22 8h12M28 2c-4 4-4 8 0 12 4-4 4-8 0-12Z"/>'};
  const typeLabels={popular:'Popular',sticky:'A ler',announcement:'Anúncio',global:'Anúncio global'};
  function classify(img){
    const label=img.alt||img.title||'',text=label.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),src=(img.getAttribute('src')||'').toLowerCase();
    const unread=/unread|(?:[_/-])new(?:[_.-]|$)/.test(src)||/novas mensagens|new posts/.test(text)&&!/nao|sem novas|no new/.test(text);
    const locked=/locked|bloquead|fechado/.test(src+' '+text);
    const kind=/global/.test(src+' '+text)?'global':/announce|anuncio/.test(src+' '+text)?'announcement':/sticky|a ler|fixo/.test(src+' '+text)?'sticky':/[_-]hot|popular/.test(src+' '+text)?'popular':'normal';
    let description=label|| (unread?'Novas mensagens':'Não há novas mensagens');
    if(kind!=='normal'&&!text.includes(typeLabels[kind].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()))description+=' · '+typeLabels[kind];
    if(locked&&!/bloquead|fechado|locked/.test(text))description+=' · Bloqueado';
    return {unread,locked,kind,label:description};
  }
  function icon(state){
    const holder=document.createElement('span');holder.className='sc-state-icon';holder.dataset.unread=String(state.unread);holder.dataset.locked=String(state.locked);holder.dataset.kind=state.kind;holder.setAttribute('aria-hidden','true');
    holder.innerHTML='<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(state.locked?lock:'<path d="'+scroll+'"/>')+(badges[state.kind]||'')+(state.unread?(state.kind==='normal'?star:'<g transform="translate(-21 0)">'+star+'</g>'):'')+'</svg>';
    return holder;
  }
  function sync(){
    for(const img of document.querySelectorAll('.status>img,.pun-legend>li>img,#pun-legend>li>img')){
      if(img.closest('.entry-content,.signature'))continue;
      const parent=img.parentElement,state=classify(img),signature=JSON.stringify(state)+'|'+img.getAttribute('src');
      if(img.dataset.scState===signature&&parent.querySelector('.sc-state-icon'))continue;
      parent.querySelector('.sc-state-icon')?.remove();img.dataset.scState=signature;img.style.setProperty('display','none','important');img.setAttribute('aria-hidden','true');parent.insertBefore(icon(state),img);
      if(parent.classList.contains('status')){parent.classList.add('sc-skinned-status');parent.setAttribute('role','img');parent.setAttribute('aria-label',state.label);parent.title=state.label;}
      else parent.closest('ul')?.classList.add('sc-topic-legend');
    }
    const forums=new Map();
    for(const link of document.querySelectorAll('table a.forumtitle[href]')){const img=link.closest('tr')?.querySelector('.status>img');if(img)forums.set(new URL(link.href,location.origin).pathname.match(/^\/f\d+/)?.[0],classify(img));}
    for(const card of document.querySelectorAll('#sc-root .info-card[href]')){
      const state=forums.get(new URL(card.href,location.origin).pathname.match(/^\/f\d+/)?.[0]);if(!state)continue;
      const signature=JSON.stringify(state);if(card.dataset.scForumState===signature&&card.querySelector('.sc-forum-state'))continue;
      card.querySelector('.sc-forum-state')?.remove();const badge=icon(state);badge.classList.add('sc-forum-state');badge.removeAttribute('aria-hidden');badge.setAttribute('role','img');badge.setAttribute('aria-label',state.label);badge.title=state.label;card.append(badge);card.dataset.scForumState=signature;
    }
  }
  function ready(){
    if(!document.getElementById('sc-state-icons-style')){const style=document.createElement('style');style.id='sc-state-icons-style';style.textContent=".sc-state-icon{--sc-state-bg:var(--sc-paper,#fffdf8);display:inline-grid;place-items:center;box-sizing:border-box;width:36px;height:36px;flex:0 0 36px;vertical-align:middle;border:1px solid var(--sc-line,#cddcc1);border-radius:11px;background:var(--sc-state-bg);color:var(--sc-ink,#6f8175);line-height:1}\r\n.sc-state-icon svg{display:block;width:30px;height:30px;flex-shrink:0}\r\n.sc-state-icon[data-unread=true]{color:var(--sc-accent,#4f7145);border-color:currentColor}\r\n.sc-state-icon[data-locked=true]{border-style:dashed}\r\nhtml[data-sc-mode=dark] .sc-state-icon{--sc-state-bg:var(--sc-dark-raised);color:var(--sc-dark-muted);border-color:var(--sc-dark-line)}\r\nhtml[data-sc-mode=dark] .sc-state-icon[data-unread=true]{color:var(--sc-dark-accent);border-color:var(--sc-dark-accent)}\r\nhtml:root body .status.sc-skinned-status{display:block!important;width:32px!important;height:32px!important;background:none!important}\r\nhtml:root body .status.sc-skinned-status>img{display:none!important}\r\n.status.sc-skinned-status>.sc-state-icon{width:32px;height:32px;min-width:32px}\r\n.status.sc-skinned-status>.sc-state-icon svg{width:28px;height:28px}\r\nhtml:root body #main-content table.sc-topic-cards .tdtopics>.status.sc-skinned-status{display:block!important;position:absolute!important;top:12px!important;right:12px!important;left:auto!important;bottom:auto!important;margin:0!important;float:none!important;z-index:3}\r\nhtml:root body ul.sc-topic-legend{display:flex;align-items:center;justify-content:center;gap:16px 24px;flex-wrap:wrap;padding:8px 0;margin:0;list-style:none}\r\nhtml:root body ul.sc-topic-legend>li{display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.4;margin:0}\r\nhtml:root body ul.sc-topic-legend>li>img{display:none!important}\r\n#sc-root .info-card[data-sc-forum-state]{position:relative}\r\n#sc-root .info-card[data-sc-forum-state]::before{content:none!important}\r\n#sc-root .info-card[data-sc-forum-state]>h3{padding-right:36px}\r\n#sc-root .info-card>.sc-forum-state{position:absolute;right:18px;top:20px;width:32px;height:32px;min-width:32px;pointer-events:none}\r\n#sc-root .info-card>.sc-forum-state svg{width:28px;height:28px}\r\n@media(max-width:600px){html:root body ul.sc-topic-legend{gap:12px;justify-content:flex-start}html:root body ul.sc-topic-legend>li{font-size:10px;flex:1 1 160px}}\r\n";document.head.append(style);}
    sync();let queued=false;
    new MutationObserver(records=>{const relevant=records.some(record=>record.type==='attributes'?record.target.matches('img,.sc-topic-cards'):[...record.addedNodes].some(n=>n.nodeType===1&&!n.matches('.sc-state-icon')&&(n.matches('img,.status,.pun-legend,.info-card')||n.querySelector('img,.status,.pun-legend,.info-card'))));if(!relevant||queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src','alt','title','class']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
(function(){
  if(location.hostname!=='nsc-rpg.forumeiros.com')return;
  const villages=new Map();let loading=false,loaded=false;
  const forumKey=href=>{try{const url=new URL(href,location.origin);return url.origin===location.origin?url.pathname.match(/^\/f\d+/)?.[0]:null}catch{return null}};
  function safeURL(href,kind){try{const url=new URL(href,location.origin);return url.origin===location.origin&&new RegExp('^/'+kind+'\\d+(?:-|$)').test(url.pathname)?url.pathname+url.search+url.hash:null}catch{return null}}
  function readLast(row){
    const cell=row.querySelector('td.tcr');if(!cell)return null;
    const links=[...cell.querySelectorAll('a[href]')],topic=links.find(a=>safeURL(a.getAttribute('href'),'t'));
    if(!topic)return {empty:true};
    const last=links.find(a=>a.classList.contains('last-post-icon')&&safeURL(a.getAttribute('href'),'t'))||links.find(a=>a.hash&&safeURL(a.getAttribute('href'),'t'))||topic;
    const author=links.find(a=>safeURL(a.getAttribute('href'),'u'));
    const clone=cell.cloneNode(true);clone.querySelectorAll('br').forEach(n=>n.replaceWith('\n'));clone.querySelectorAll('a,strong,img,.lastpost-avatar,script,style').forEach(n=>n.remove());
    return {empty:false,title:topic.getAttribute('title')||topic.textContent.trim(),url:safeURL(last.getAttribute('href'),'t'),author:author?.textContent.trim()||'',authorURL:author?safeURL(author.getAttribute('href'),'u'):null,date:clone.textContent.replace(/\s+/g,' ').trim()};
  }
  function readForums(doc,target){for(const link of doc.querySelectorAll('table a.forumtitle[href]')){const key=forumKey(link.getAttribute('href')),row=link.closest('tr');if(key&&row){const last=readLast(row);if(last)target.set(key,last);}}}
  function paint(card,last){
    if(!last)return;const signature=forumKey(card.getAttribute('href'))+'|'+JSON.stringify(last);let wrapper=card.parentElement;
    if(!wrapper.classList.contains('sc-forum-card')){wrapper=document.createElement('article');wrapper.className='sc-forum-card'+(card.classList.contains('village-last')?' sc-village-forum':'');card.before(wrapper);wrapper.append(card);}
    if(wrapper.dataset.scLatest===signature&&wrapper.querySelector('.sc-forum-latest'))return;
    wrapper.querySelector('.sc-forum-latest')?.remove();const panel=document.createElement('div');panel.className='sc-forum-latest';
    const label=document.createElement('small');label.className='sc-latest-label';label.textContent='ÚLTIMA MENSAGEM';panel.append(label);
    if(last.empty){const empty=document.createElement('span');empty.className='sc-latest-empty';empty.textContent='Ainda não há mensagens.';panel.append(empty);}
    else{
      const topic=document.createElement('a');topic.className='sc-latest-topic';topic.href=last.url;topic.textContent=last.title;topic.title='Ir à última mensagem: '+last.title;panel.append(topic);
      const meta=document.createElement('span');meta.className='sc-latest-meta';
      if(last.author){meta.append('por ');if(last.authorURL){const author=document.createElement('a');author.href=last.authorURL;author.textContent=last.author;meta.append(author);}else meta.append(last.author);}
      if(last.date)meta.append((last.author?' · ':'')+last.date);panel.append(meta);
    }
    wrapper.append(panel);wrapper.dataset.scLatest=signature;wrapper.dataset.scLatestForum=forumKey(card.getAttribute('href'));
  }
  function sync(){
    const forums=new Map();readForums(document,forums);
    for(const card of document.querySelectorAll('#sc-root .info-card[href]'))paint(card,forums.get(forumKey(card.getAttribute('href'))));
    for(const card of document.querySelectorAll('#sc-root .village-last[href]'))paint(card,forums.get(forumKey(card.getAttribute('href')))||villages.get(forumKey(card.getAttribute('href'))));
    if(!loading&&!loaded&&document.querySelector('#sc-root .village-last')){
      const index=[...document.querySelectorAll('table a.forumtitle[href]')].find(a=>a.textContent.trim().toLowerCase()==='vilas');
      if(index&&forumKey(index.getAttribute('href'))){loading=true;fetch(index.href,{credentials:'same-origin',signal:AbortSignal.timeout(8000)}).then(r=>{if(!r.ok)throw Error('Vilas indisponíveis');return r.text()}).then(html=>{readForums(new DOMParser().parseFromString(html,'text/html'),villages);loaded=true;sync()}).catch(()=>{loaded=true}).finally(()=>{loading=false});}
    }
  }
  function ready(){
    if(!document.getElementById('sc-forum-latest-style')){const style=document.createElement('style');style.id='sc-forum-latest-style';style.textContent="#sc-root .sc-forum-card{display:flex;flex-direction:column;min-width:0;border:1px solid var(--sc-line,#cddcc1);border-radius:14px;overflow:hidden;background:var(--sc-paper,#fffdf8)}\r\n#sc-root .sc-forum-card>.info-card{flex:1;border:0;border-radius:0;box-shadow:none;box-sizing:border-box}\r\n#sc-root .sc-forum-latest{position:relative;display:flex;flex-direction:column;gap:5px;min-width:0;padding:13px 20px 15px;border-top:1px solid var(--sc-line,#cddcc1);background:var(--sc-paper,#fffdf8);color:var(--sc-ink,#314437);line-height:1.45}\r\n#sc-root .sc-latest-label{font:600 8px/1.4 Arial,sans-serif;letter-spacing:1.1px;color:var(--sc-accent,#4f7145)}\r\n#sc-root a.sc-latest-topic{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:600 11px/1.5 Arial,sans-serif;color:var(--sc-accent,#4f7145);text-decoration:none}\r\n#sc-root .sc-latest-meta,#sc-root .sc-latest-empty{font:10px/1.5 Arial,sans-serif;overflow-wrap:anywhere;color:var(--sc-ink,#314437)}\r\n#sc-root .sc-latest-meta a{color:inherit;text-decoration:none;font-weight:600}\r\n#sc-root .sc-forum-latest a:hover{text-decoration:underline}\r\n#sc-root .sc-forum-latest a:focus-visible{outline:2px solid var(--sc-accent);outline-offset:3px}\r\n#sc-root .sc-village-forum{margin-top:12px}\r\n#sc-root .sc-village-forum>.village-last{margin:0;border:0;border-radius:0;box-sizing:border-box}\r\nhtml:root[data-sc-mode=dark] #sc-root :is(.sc-forum-card,.sc-forum-latest){background:var(--sc-dark-surface)!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #sc-root :is(.sc-latest-label,a.sc-latest-topic){color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] #sc-root :is(.sc-latest-meta,.sc-latest-meta a,.sc-latest-empty){color:var(--sc-dark-muted)!important}\r\n";document.head.append(style);}
    sync();let queued=false;new MutationObserver(records=>{const relevant=records.some(r=>r.type==='attributes'?r.target.matches('.info-card,.village-last'):[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('.info-card,.village-last,table')||n.querySelector('.info-card,.village-last,table'))));if(!relevant||queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
(function(){
  if(location.hostname!=='nsc-rpg.forumeiros.com')return;
  // Keep the original artwork inside the larger reference, scaling both axes equally.
  const origin='https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site/assets/start/';
  const sources={
    konoha:{url:origin+'konoha-team7-generated.png',label:'Naruto, Sasuke e Sakura descansando nas escadarias de Konoha',width:1024,height:1536,crop:{x:0,y:0,width:1024,height:1536}},
    kiri:{url:origin+'kiri-original.jpg',label:'Zabuza e Haku em Kirigakure',width:1024,height:1536,crop:{x:0,y:0,width:1024,height:1536}},
    suna:{url:origin+'suna-original.jpg',label:'Gaara, Temari e Kankuro em Sunagakure',width:1024,height:1536,crop:{x:0,y:0,width:1024,height:1536}}
  };
  const observed=new WeakSet();
  function fit(element){
    const source=sources[element.dataset.scStartArt];if(!source)return;
    const {width,height}=element.getBoundingClientRect();if(!width||!height)return;
    const crop=source.crop,scale=Math.max(width/crop.width,height/crop.height);
    const x=crop.x*scale+(crop.width*scale-width)/2,y=crop.y*scale+(crop.height*scale-height)*.25;
    element.style.setProperty('--sc-start-size',source.width*scale+'px '+source.height*scale+'px');element.style.setProperty('--sc-start-position',-x+'px '+-y+'px');
  }
  const observer=new ResizeObserver(entries=>entries.forEach(({target})=>fit(target)));
  function sync(){
    const theme=sources[document.documentElement.dataset.scTheme]?document.documentElement.dataset.scTheme:'konoha',source=sources[theme];
    for(const element of document.querySelectorAll('#sc-root .start-grid>.start-image')){
      if(!observed.has(element)){
        element.querySelector('.sc-start-credit')?.remove();observed.add(element);observer.observe(element);
      }
      if(element.dataset.scStartArt!==theme){element.style.setProperty('--sc-start-art','url("'+source.url+'")');element.setAttribute('role','img');element.setAttribute('aria-label',source.label);element.dataset.scStartArt=theme;}
      fit(element);
    }
  }
  function ready(){
    if(!document.getElementById('sc-start-art-style')){const style=document.createElement('style');style.id='sc-start-art-style';style.textContent="html:root[data-sc-theme] #sc-root .start-grid>.start-image{position:relative;align-self:stretch;grid-row:span 2;min-width:0!important;min-height:0!important;width:auto!important;height:auto!important;aspect-ratio:auto!important;padding:0!important;background-image:var(--sc-start-art)!important;background-size:var(--sc-start-size)!important;background-position:var(--sc-start-position)!important;background-repeat:no-repeat!important;background-origin:border-box!important;background-clip:border-box!important;background-blend-mode:normal!important;overflow:hidden}\r\n@media(max-width:900px){html:root[data-sc-theme] #sc-root .start-grid>.start-image{grid-row:auto!important;grid-column:1/-1!important;min-height:260px!important;height:320px!important}}\r\n";document.head.append(style);}
    sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-sc-theme']});
    let queued=false;new MutationObserver(records=>{if(queued||!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('.start-image,.start-grid')||n.querySelector('.start-image')))))return;queued=true;requestAnimationFrame(()=>{queued=false;sync()})}).observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();
(function(){
 'use strict';
 if(location.hostname!=='nsc-rpg.forumeiros.com'||!['/','/forum'].includes(location.pathname))return;
 const ENDPOINT='https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site/api/ranking';
 const style=document.createElement('style');style.id='sc-game-ranking-loading';
 style.textContent='#sc-weekly-rank .sc-rank-list,#sc-monthly-rank .sc-rank-list{visibility:hidden}';document.head.appendChild(style);
 function boot(){
  if(window.SCGameRanking)return;
  const panels=[['sc-weekly-rank','sc-game-weekly-rank','weekly'],['sc-monthly-rank','sc-game-monthly-rank','monthly']].map(([oldID,id,field])=>{
   const node=document.getElementById(oldID);if(!node)return null;
   // The former native widget renderer skips these IDs, including its timer.
   node.id=id;node.dataset.ranking='game-v2';
   return {node,field,list:node.querySelector('.sc-rank-list'),footer:node.querySelector('.sc-rank-foot,p')};
  }).filter(Boolean);
  if(!panels.length){style.remove();return}
  let lastData=null,running=false;
  const rule='Somente posts nas áreas de jogo. Staff e rolagens avulsas não contam.';
  function day(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
  function valid(data){
   if(!data||data.version!==2||data.timezone!=='America/Sao_Paulo'||!Array.isArray(data.excludedStaff))return false;
   const today=day(),midnight=Date.parse(today+'T00:00:00-03:00'),weekday=new Date(midnight-10800000).getUTCDay();
   if(Date.parse(data.monthStart)!==Date.parse(today.slice(0,7)+'-01T00:00:00-03:00')||Date.parse(data.weekStart)!==midnight-((weekday+6)%7)*86400000)return false;
   return ['weekly','monthly'].every(key=>Array.isArray(data[key])&&data[key].length<=10&&data[key].every(e=>/^\/u\d+$/.test(e.path)&&typeof e.name==='string'&&Number.isInteger(e.count)&&e.count>0&&!data.excludedStaff.includes(e.path)));
  }
  function message(value){panels.forEach(p=>{p.list.replaceChildren();const li=document.createElement('li');li.className='sc-rank-empty';li.textContent=value;p.list.append(li)})}
  function footer(data,failed=false){panels.forEach(p=>{
   p.node.setAttribute('aria-busy','false');
   if(p.footer){p.footer.textContent=rule;p.footer.title='Semana a partir de segunda-feira; mês a partir do dia 1. Horário de Brasília.'+(data?' Atualizado em '+new Date(data.generatedAt).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})+'.':'')+(failed||data?.stale?' A atualização está temporariamente indisponível.':'')}
  })}
  function render(data){
   panels.forEach(p=>{
    const fragment=document.createDocumentFragment();
    data[p.field].forEach((entry,i)=>{
     const li=document.createElement('li'),row=document.createElement('a'),position=document.createElement('span'),picture=document.createElement('span'),name=document.createElement('span'),count=document.createElement('span'),label=document.createElement('small');
     row.className='sc-rank-row';row.href=entry.path;row.dataset.place=String(i+1);row.setAttribute('aria-label',(i+1)+'º — '+entry.name+', '+entry.count+' '+(entry.count===1?'post':'posts'));
     position.className='sc-rank-pos';position.textContent=(i+1)+'º';picture.className='sc-rank-avatar';picture.setAttribute('aria-hidden','true');picture.textContent=entry.name.charAt(0).toUpperCase();
     if(typeof entry.avatar==='string'&&/^https:\/\//.test(entry.avatar)){const img=document.createElement('img');img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';img.addEventListener('error',()=>img.remove());img.src=entry.avatar;picture.append(img)}
     name.className='sc-rank-name';name.textContent=entry.name;name.title=entry.name;
     if(/^#[a-f\d]{3,8}$/i.test(entry.color)||/^rgb\([\d\s,]+\)$/.test(entry.color))name.style.color=entry.color;
     count.className='sc-rank-count';count.textContent=entry.count.toLocaleString('pt-BR');label.textContent=entry.count===1?'POST':'POSTS';count.append(label);row.append(position,picture,name,count);li.append(row);fragment.append(li);
    });
    p.list.replaceChildren(fragment);
    if(!data[p.field].length){const li=document.createElement('li');li.className='sc-rank-empty';li.textContent='Ainda não há postagens de jogo neste período.';p.list.append(li)}
   });
   footer(data);lastData=data;window.SCGameRanking.data=data;
  }
  async function refresh(){
   if(running||document.hidden)return;
   running=true;
   if(lastData&&!valid(lastData)){lastData=null;message('Calculando os posts de jogo…')}
   panels.forEach(p=>p.node.setAttribute('aria-busy','true'));
   try{
    const response=await fetch(ENDPOINT,{credentials:'omit',signal:AbortSignal.timeout(60000)});
    if(!response.ok)throw Error('Ranking indisponível');
    const data=await response.json();if(!valid(data))throw Error('Ranking inválido');
    render(data);try{sessionStorage.setItem('sc-game-ranking-v2',JSON.stringify(data))}catch{}
   }catch{
    if(!lastData)message('O ranking está temporariamente indisponível.');
    footer(lastData,true);
   }finally{running=false}
  }
  window.SCGameRanking={refresh,data:null};
  message('Calculando os posts de jogo…');footer(null);
  try{const cached=JSON.parse(sessionStorage.getItem('sc-game-ranking-v2')||'null');if(valid(cached))render(cached)}catch{}
  refresh();setInterval(refresh,300000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
  style.remove();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* SC_POST_IDENTITY_END */
function scBagLink(label,href){let a=document.createElement("a");return a.className="sc-status-edit",a.textContent=label,a.href=href,a}function scPaintBag(panel,list){panel.replaceChildren();let title=document.createElement("h5");if(title.textContent="Bolsa Ninja",panel.append(title),!list?.length){let empty=document.createElement("p");empty.className="sc-status-note",empty.textContent="Nenhuma ficha publicada localizada para esta conta.",panel.append(empty);return}if(list.length>1){let note2=document.createElement("p");note2.className="sc-status-note",note2.textContent="Escolha a ficha do personagem:",panel.append(note2);for(let item of list){let choice=document.createElement("button");choice.type="button",choice.className="sc-status-edit",choice.textContent=item.s.name,choice.onclick=()=>{scPaintBag(panel,[item]);let back=document.createElement("button");back.type="button",back.className="sc-status-edit",back.textContent="\u2190 Escolher outro personagem",back.onclick=()=>scPaintBag(panel,list),panel.append(back)},panel.append(choice)}return}let{s,post}=list[0];function row(label,value){let r=document.createElement("div");r.className="sc-bag-row";let line=document.createElement("div");line.className="sc-status-label";let name=document.createElement("strong");name.textContent=label;let output=document.createElement("output");return output.textContent=value,line.append(name,output),r.append(line),panel.append(r),r}row("Ryous",Number(s.ryous||0).toLocaleString("pt-BR"));let used=bagUsage(s),capacity=row("Espa\xE7os da bolsa",used+" / 40"),track=document.createElement("div");track.className="sc-status-track",track.setAttribute("role","progressbar"),track.setAttribute("aria-label","Espa\xE7os da Bolsa Ninja"),track.setAttribute("aria-valuemin","0"),track.setAttribute("aria-valuemax","40"),track.setAttribute("aria-valuenow",String(used));let fill=document.createElement("span");fill.className="sc-status-fill",fill.style.width=Math.min(100,used/40*100)+"%",track.append(fill),capacity.append(track);let carried=s.inventory.filter(x=>x.carried>0);for(let item of carried)row(item.name,"\xD7"+item.carried);let note=document.createElement("p");note.className="sc-status-note",note.textContent=carried.length?"Itens transportados \xB7 ficha publicada":"Nenhum item transportado registrado.",panel.append(note,scBagLink("Ver minha ficha","/viewtopic?p="+post+"#"+post))}// Shared, read-only source for the character sidebar. No inventory/status writes.
const scSidebarTasks=new Map();
function scSidebarUid(user){return Number(user.querySelector('a[href^="/u"]')?.getAttribute('href')?.match(/^\/u(\d+)/)?.[1]||0)}
function scSidebarSelection(uid,list){let selected=0;try{selected=Number(localStorage.getItem('sc-sidebar-sheet:'+uid))}catch{}return list.find(x=>x.post===selected)||(list.length===1?list[0]:null)}
function scSidebarStatus(user,item){
 const panel=user.querySelector('.sc-status-panel');if(!panel||!item)return;
 ['HP','CK','EN','MP'].forEach((key,i)=>{
  const row=panel.querySelector('[data-resource="'+key+'"]');if(!row)return;
  const total=statusMax(item.s,i),output=row.querySelector('output'),track=row.querySelector('[role="progressbar"]'),fill=row.querySelector('.sc-status-fill');
  // Current combat resources remain account-managed; the maximum is authoritative.
  if(!row.dataset.scPrevious)row.dataset.scPrevious=output?.textContent||'';
  const parts=row.dataset.scPrevious.split('/'),oldMax=Number(parts[1]?.trim()),oldCurrent=Number(parts[0]?.trim());
  const current=Number.isFinite(oldCurrent)&&oldMax>0&&oldCurrent<oldMax?Math.min(total,Math.max(0,oldCurrent)):total;
  if(output)output.textContent=current+' / '+total;
  if(track){track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax',String(total));track.setAttribute('aria-valuenow',String(current))}
  if(fill)fill.style.width=(total?Math.min(100,current/total*100):0)+'%';
 });
 const note=panel.querySelector('.sc-status-note');if(note)note.textContent='Totais da ficha · '+item.s.name;
}
function scSidebarPaint(uid){
 const list=scOfficialSheets.get(uid)||[],chosen=scSidebarSelection(uid,list);
 for(const user of document.querySelectorAll('#main-content .postbody .user')){
  if(scSidebarUid(user)!==uid)continue;
  const panel=user.querySelector('.sc-bag-sidebar');if(!panel)continue;
  if(chosen){scPaintBag(panel,[chosen]);scSidebarStatus(user,chosen)}else{panel.replaceChildren();let h=document.createElement('h5');h.textContent='Bolsa Ninja';panel.append(h)}
  let details=document.createElement('details');details.className='sc-sheet-binding';
  let summary=document.createElement('summary');summary.textContent=chosen?'Ficha vinculada · trocar':'Vincular ficha';details.append(summary);
  if(!chosen)details.open=true;
  let hint=document.createElement('p');hint.className='sc-status-note';hint.textContent=list.length?'Escolha o personagem para mostrar os status e o arsenal.':'Nenhuma ficha interativa localizada para esta conta.';details.append(hint);
  for(const item of list){let button=document.createElement('button');button.type='button';button.className='sc-status-edit';button.textContent=item.s.name+(chosen?.post===item.post?' ✓':'');button.onclick=()=>{try{localStorage.setItem('sc-sidebar-sheet:'+uid,String(item.post))}catch{}scSidebarPaint(uid)};details.append(button)}
  let refresh=document.createElement('button');refresh.type='button';refresh.className='sc-status-edit';refresh.textContent='Atualizar dados da ficha';refresh.onclick=()=>{scSidebarTasks.delete(uid);scReadCache.clear();scLoadSidebar(uid,true)};details.append(refresh);panel.append(details);
 }
}
async function scLoadSidebar(uid,refresh=false){
 if(scSidebarTasks.has(uid))return scSidebarTasks.get(uid);
 const task=(async()=>{
  const key='sc-sidebar-data-v1:'+uid;let cached;
  try{cached=JSON.parse(sessionStorage.getItem(key)||'null')}catch{}
  if(!refresh&&cached&&Date.now()-cached.time<120000&&Array.isArray(cached.list)){scOfficialSheets.set(uid,cached.list);scSidebarPaint(uid);return}
  const index=await scSidebarDirectory();
  const urls=index.filter(x=>x.uid===uid).map(x=>x.url);
  scOfficialSheets.delete(uid);
  for(const url of [...new Set(urls)]){await scSidebarDeadline(scExtractSheets(await scFetchDocument(url)))}
  const list=scOfficialSheets.get(uid)||[];
  try{sessionStorage.setItem(key,JSON.stringify({time:Date.now(),list}))}catch{}
  scSidebarPaint(uid);
 })().catch(error=>{
  for(const user of document.querySelectorAll('#main-content .postbody .user'))if(scSidebarUid(user)===uid){const panel=user.querySelector('.sc-bag-sidebar');if(!panel)continue;panel.replaceChildren();let note=document.createElement('p');note.className='sc-status-note';note.textContent='Não foi possível carregar a ficha. '+error.message;let retry=document.createElement('button');retry.type='button';retry.className='sc-status-edit';retry.textContent='Tentar novamente';retry.onclick=()=>{scSidebarTasks.delete(uid);scSidebarDirectoryTask=null;scLoadSidebar(uid,true)};panel.append(note,retry)}
 });scSidebarTasks.set(uid,task);return task;
}
let scSidebarDirectoryTask=null;
function scSidebarDeadline(promise){let timer;return Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('A consulta demorou demais. Tente novamente.')),18000)})]).finally(()=>clearTimeout(timer))}
function scSidebarDirectory(){return scSidebarDirectoryTask||(scSidebarDirectoryTask=(async()=>{
 const key='sc-sidebar-directory-v1';let cached;try{cached=JSON.parse(sessionStorage.getItem(key)||'null')}catch{}
 if(cached&&Date.now()-cached.time<300000&&Array.isArray(cached.rows))return cached.rows;
 const rows=[],queue=['/f16-fichas'],seen=new Set();
 while(queue.length&&seen.size<5){const url=queue.shift();if(seen.has(url))continue;seen.add(url);const doc=await scFetchDocument(url);
  for(const cell of doc.querySelectorAll('td.tcl')){const link=cell.querySelector('h2 a[href^="/t"]'),author=cell.querySelector('a[href^="/u"]');if(!link||!author||!link.textContent.includes('[FICHA]'))continue;rows.push({uid:Number(author.getAttribute('href').slice(2)),url:link.getAttribute('href').split('#')[0].split('?')[0]})}
  for(const link of doc.querySelectorAll('.paging a[href^="/f16"]')){const next=link.getAttribute('href');if(!seen.has(next))queue.push(next)}
 }
 try{sessionStorage.setItem(key,JSON.stringify({time:Date.now(),rows}))}catch{}return rows;
})())}
function scMountSidebarBag(){
 for(const user of document.querySelectorAll('#main-content .postbody .user')){
  const uid=scSidebarUid(user);if(!uid)continue;
  let panel=user.querySelector('.sc-bag-sidebar');if(!panel){panel=document.createElement('section');panel.className='sc-bag-sidebar';panel.setAttribute('aria-label','Bolsa Ninja do personagem');panel.textContent='Consultando ficha do personagem…';const status=user.querySelector('.sc-status-panel');status?status.after(panel):user.append(panel)}
  scLoadSidebar(uid);
 }
}
ready(()=>{scMountSidebarBag();scMountPostIdentities();scSheetIndex().then(scMountPostIdentities).catch(()=>{});let tries=0,timer=setInterval(()=>{scMountSidebarBag(),scMountPostIdentities(),++tries>=5&&clearInterval(timer)},1e3)})})();

/* SC_DARK_MODE_START */
(function(){
  if(window.scColorMode)return;
  const root=document.documentElement,key='sc-color-mode-v1',forum=location.hostname==='nsc-rpg.forumeiros.com',siteOrigin='https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site';
  const css=/* SC_DARK_CSS */ "#sc-mode-toggle{position:fixed;right:34px;bottom:114px;z-index:9999;width:56px;height:56px;display:flex;align-items:center;justify-content:center;padding:0;border:2px solid #fffdf8;border-radius:50%;background:var(--sc-accent,#4f7044);color:#fff;box-shadow:0 5px 20px #24342b35;cursor:pointer!important}\r\n#sc-mode-toggle svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\r\n#sc-mode-toggle:hover{filter:brightness(1.12)}\r\n#sc-mode-toggle:focus-visible{outline:3px solid var(--sc-ink);outline-offset:5px}\r\n#sc-discord-link{bottom:182px!important}\r\n#sc-home-top{bottom:250px!important}\r\n#sc-skin-picker{right:112px!important;bottom:24px!important;max-width:calc(100vw - 130px)!important}\r\nhtml.sc-entry-open #sc-mode-toggle{visibility:hidden!important}\r\nhtml[data-sc-mode=dark]{color-scheme:dark;--sc-dark-bg:#101716;--sc-dark-surface:#192321;--sc-dark-raised:#22302c;--sc-dark-soft:#2a3b32;--sc-dark-text:#e2e9df;--sc-dark-muted:#b3c1b4;--sc-dark-line:#3e5143;--sc-dark-accent:#add38e;--sc-dark-button:#425f35;--sc-dark-on-button:#f4f8ef}\r\nhtml[data-sc-mode=dark][data-sc-theme=kiri]{--sc-dark-bg:#10191e;--sc-dark-surface:#19272e;--sc-dark-raised:#22353d;--sc-dark-soft:#29434a;--sc-dark-line:#3d5a64;--sc-dark-accent:#8acdd6;--sc-dark-button:#315f6b;--sc-dark-text:#e0edf0;--sc-dark-muted:#aec4cb}\r\nhtml[data-sc-mode=dark][data-sc-theme=suna]{--sc-dark-bg:#1b1512;--sc-dark-surface:#28201b;--sc-dark-raised:#352a23;--sc-dark-soft:#473429;--sc-dark-line:#624b3b;--sc-dark-accent:#e8af82;--sc-dark-button:#87503b;--sc-dark-text:#f2e6d8;--sc-dark-muted:#cebaaa}\r\nhtml[data-sc-mode=dark]{--sc-accent:var(--sc-dark-accent)!important;--sc-soft:var(--sc-dark-soft)!important;--sc-paper:var(--sc-dark-surface)!important;--sc-ink:var(--sc-dark-text)!important;--sc-line:var(--sc-dark-line)!important;--paper:var(--sc-dark-surface)!important;--line:var(--sc-dark-line)!important;--ink:var(--sc-dark-text)!important;--muted:var(--sc-dark-muted)!important;--red:var(--sc-dark-accent)!important;--orange:var(--sc-dark-accent)!important;--t_body_bck_color:var(--sc-dark-bg)!important;--t_body_text:var(--sc-dark-text)!important;--t_body_link:var(--sc-dark-accent)!important;--t_td_color1:var(--sc-dark-surface)!important;--t_td_color2:var(--sc-dark-raised)!important}\r\nhtml[data-sc-mode=dark] body{background:var(--sc-dark-bg)!important;color:var(--sc-dark-text)!important}\r\nhtml[data-sc-mode=dark] :is(#sc-root,#sc-global-header,.sc-sheet-view,.app-shell){--paper:var(--sc-dark-surface)!important;--line:var(--sc-dark-line)!important;--ink:var(--sc-dark-text)!important;--muted:var(--sc-dark-muted)!important;--red:var(--sc-dark-accent)!important;--orange:var(--sc-dark-accent)!important}\r\nhtml[data-sc-mode=dark] :is(#sc-mode-toggle,#sc-skin-cycle,.sc-floating-link){background:var(--sc-dark-button)!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-on-button)!important}\r\nhtml[data-sc-mode=dark] :is(#sc-root,#sc-community,#sc-global-header,#main-content,#sc-entry,#sc-help-panel,#sc-skin-picker){color:var(--sc-dark-text)!important}\r\nhtml[data-sc-mode=dark] :is(.sc-post-identity,.posthead,.main-head,.sc-profile-banner){background:linear-gradient(110deg,var(--sc-dark-surface),var(--sc-dark-soft))!important;border-color:var(--sc-dark-line)!important}\r\nhtml[data-sc-mode=dark] :is(.sc-post-quote,.postbody,.postbody .user,.postfoot,.main-foot,#pun-visit,#sc-root .header .profile){background:var(--sc-dark-surface)!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-text)!important}\r\nhtml[data-sc-mode=dark] :is(.sc-post-quote p,.sc-rank-text,.sc-post-village){color:var(--sc-dark-text)!important}\r\nhtml[data-sc-mode=dark] :is(.sc-post-quote small,.sc-post-chakra>small){color:var(--sc-dark-muted)!important}\r\nhtml[data-sc-mode=dark] .sc-rank-mark{background:var(--sc-dark-button)!important;color:var(--sc-dark-on-button)!important}\r\nhtml[data-sc-mode=dark] :is(input,textarea,select,[contenteditable=true]){background-color:var(--sc-dark-bg)!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-text)!important;caret-color:var(--sc-dark-accent)!important}\r\nhtml[data-sc-mode=dark] :is(input,textarea)::placeholder{color:var(--sc-dark-muted)!important;opacity:1}\r\nhtml[data-sc-mode=dark] :is(button,input[type=submit],input[type=button],input[type=reset],.posting a,.sc-status-edit,.sc-rank-mark,.primary){background-color:var(--sc-dark-button)!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-on-button)!important}\r\nhtml[data-sc-mode=dark] :is(button,input[type=submit],input[type=button],input[type=reset]):disabled{opacity:.55}\r\nhtml[data-sc-mode=dark] :is(#sc-root .village-tabs button.selected,#sc-root .topics h2){background:var(--sc-dark-button)!important;color:var(--sc-dark-on-button)!important}\r\nhtml[data-sc-mode=dark] :is(#sc-community img.sc-stat-character.full,.sc-community-art img){mix-blend-mode:normal!important}\r\nhtml[data-sc-mode=dark] :is(#sc-skin-picker button,.sc-quote-edit,.sc-chakra-edit){color:var(--sc-dark-accent)!important}\r\nhtml[data-sc-mode=dark] #sc-root .info-card::before{color:var(--sc-dark-accent)!important;text-shadow:0 25px var(--sc-dark-line),0 50px var(--sc-dark-soft)!important}\r\nhtml[data-sc-mode=dark] :is(#sc-root .info-card::after,.sc-post-identity::after){color:var(--sc-dark-soft)!important}\r\nhtml[data-sc-mode=dark] :is(.sceditor-container,.sceditor-toolbar,.sceditor-group){background:var(--sc-dark-raised)!important;border-color:var(--sc-dark-line)!important}\r\nhtml[data-sc-mode=dark] .sceditor-button{filter:brightness(1.7)}\r\n@media(max-width:540px){#sc-mode-toggle{right:21px;bottom:91px;width:50px;height:50px}#sc-discord-link{bottom:151px!important}#sc-home-top{bottom:211px!important}#sc-skin-picker{right:85px!important;bottom:14px!important;max-width:calc(100vw - 102px)!important}}\r\nhtml:root[data-sc-mode=dark] body{background:var(--sc-dark-bg)!important;--ink:var(--sc-dark-text)!important;--muted:var(--sc-dark-muted)!important;--paper:var(--sc-dark-surface)!important;--bg:var(--sc-dark-bg)!important;--line:var(--sc-dark-line)!important;--soft:var(--sc-dark-soft)!important;--accent:var(--sc-dark-accent)!important;--deep:var(--sc-dark-button)!important}\r\nhtml:root[data-sc-mode=dark] body.custom-palette{--accent-text:var(--sc-dark-on-button)!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .hero{background-color:var(--sc-dark-raised)!important;background-image:radial-gradient(ellipse at 65% -80%,transparent 45%,#ffffff18 46%,transparent 47%),linear-gradient(115deg,var(--sc-dark-soft),var(--sc-dark-raised))!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .cover-wordmark{color:var(--sc-dark-text)!important;opacity:1!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .overview-bag{background:var(--sc-dark-raised)!important;color:var(--sc-dark-text)!important;border-color:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .overview-bag :is(span,b,strong){color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .mini-heading{background:linear-gradient(90deg,var(--sc-dark-soft),var(--sc-dark-surface))!important;color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .mini-heading b{color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .mini-heading button{background:transparent!important;color:var(--sc-dark-text)!important;box-shadow:none!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] #overview button.quiet[data-jump=recursos]{background:transparent!important;color:var(--sc-dark-text)!important;box-shadow:none!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .overview-talents>div{background:linear-gradient(150deg,var(--sc-dark-soft),var(--sc-dark-surface))!important;color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .overview-talents span{color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .info-tile i{background:var(--sc-dark-accent)!important;color:var(--sc-dark-bg)!important}\r\n/* Shared sheet cards follow the Arts palette, including custom character colors. */\r\nhtml:root[data-sc-mode=dark] body[data-theme] :is(.overview-talents>div,.talent,.status-card,.coin,.coin-totals,.bag-wallet,.bag-slot,.bag-record,.fame-card){background:linear-gradient(150deg,var(--sc-dark-soft),var(--sc-dark-surface))!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] :is(.talent .sigil,.talent .rank-name,.bag-slot strong,.bag-wallet strong){color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .fame-card :is(.eyebrow,label,h3){color:var(--sc-dark-text)!important;opacity:1!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .fame-card .hint{color:var(--sc-dark-muted)!important}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .fame-card input{color:var(--sc-dark-text)!important;text-align:center;appearance:textfield}\r\nhtml:root[data-sc-mode=dark] body[data-theme] .fame-card input::-webkit-inner-spin-button,html:root[data-sc-mode=dark] body[data-theme] .fame-card input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}\r\nhtml:root[data-sc-mode=dark] #creationWizard{background:var(--sc-dark-surface)!important;color:var(--sc-dark-text)!important;border-color:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark] #creationWizard :is(.wizard-cycles>button,.wizard-package,.wizard-auto,.wizard-budget,.w-stat,.trait-card){background:linear-gradient(150deg,var(--sc-dark-soft),var(--sc-dark-surface))!important;color:var(--sc-dark-text)!important;border-color:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark] #creationWizard .wizard-cycles>button.selected{border-color:var(--sc-dark-accent)!important;box-shadow:0 0 0 1px var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] #creationWizard :is(h2,h3,b,label){color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #creationWizard :is(.wizard-top>span,.wizard-package h4,.wizard-budget>strong,.wizard-auto>b){color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] #creationWizard :is(.hint,small,.eyebrow,.wizard-cycles span,.wizard-cycles button>div){color:var(--sc-dark-muted)!important}\r\nhtml:root[data-sc-mode=dark] #wizardError{color:#ffb4a5!important}\r\nhtml:root[data-sc-mode=dark] #creationWizard #wizardClose{background:transparent!important;color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #creationWizard .wizard-track i{background:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark] #creationWizard .wizard-track i.done{background:var(--sc-dark-accent)!important}\r\n/* Koharu / Shinseiju: HELVEGEN by CiaranSoul (2025).\r\n   Palette reference: https://codepen.io/CiaranSoul/pen/VYZGbXM\r\n   Original template credit links remain in the post, unchanged. */\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-koharu-template]{--IPY-clr1:Darkseagreen!important;--IPY-clr2:#bbb!important;--IPY-bl-w:#151515!important;color-scheme:dark!important;color:var(--IPY-clr2)!important;background:linear-gradient(130deg,transparent 0%,var(--IPY-bl-w) 70%)!important;border-image:linear-gradient(0deg,var(--IPY-clr1),var(--IPY-bl-w)) 1!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-koharu-template] .IPY-ctn-01{color-scheme:dark!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-koharu-template] :is(section,header qu){color:var(--IPY-clr2)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-koharu-template] section :is(b,d){color:var(--IPY-clr1)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-koharu-template] footer dt{background:var(--IPY-clr1)!important;color:var(--IPY-bl-w)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-koharu-template] blockquote{background:#202020!important;color:var(--IPY-clr2)!important;border-color:var(--IPY-clr1)!important}\r\nhtml:root[data-sc-mode=dark] #main-content :is(input[type=submit],input[type=button],input[type=reset],button.button2,.posting a[href],#ucp input[type=submit]){background:var(--sc-dark-button)!important;color:var(--sc-dark-on-button)!important;border-color:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark] #main-content .post .sc-post-identity::after{color:var(--sc-dark-soft)!important}\r\nhtml:root[data-sc-mode=dark] #sc-root .section-banner{background:linear-gradient(110deg,var(--sc-dark-surface),var(--sc-dark-soft))!important}\r\nhtml:root[data-sc-mode=dark] :is(#sc-root,#main-content,#sc-community,#sc-global-header) :is(h1,h2,h3,h4,p,a,span,small,strong){text-shadow:none!important}\r\nhtml[data-sc-mode=dark] .usr_grp_clr[style]{color:color-mix(in srgb,var(--sc-user-color,var(--sc-dark-accent)),white 38%)!important}\r\nhtml:root[data-sc-mode=dark] #sc-root .village-tabs button.selected{background:var(--sc-dark-button)!important;color:var(--sc-dark-on-button)!important}\r\n/* Preserve group identities instead of repainting all links with the skin accent. */\r\nhtml:root[data-sc-mode=dark][data-sc-theme] #sc-community .sc-groups a.usr_grp_clr[href]{color:color-mix(in srgb,var(--sc-group-color,var(--sc-user-color)),white 44%)!important;background:var(--sc-dark-raised)!important;border-color:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark][data-sc-theme] #sc-community .sc-groups a.usr_grp_clr[href] :is(i,svg),html:root[data-sc-mode=dark][data-sc-theme] #sc-community .sc-groups a.usr_grp_clr[href]::before{color:inherit!important}\r\nhtml:root[data-sc-mode=dark] #sc-create-character{background:var(--sc-dark-raised)!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-text)!important;box-shadow:0 5px 18px #0004!important}\r\nhtml:root[data-sc-mode=dark] #sc-create-character .sc-create-icon{background:var(--sc-dark-button)!important;color:var(--sc-dark-on-button)!important}\r\nhtml:root[data-sc-mode=dark] #sc-create-character small{color:var(--sc-dark-muted)!important;opacity:1!important}\r\n/* Darken only skin artwork; avatars and images posted by members are untouched. */\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .hero{isolation:isolate;background:var(--sc-dark-surface)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .hero>img,html:root[data-sc-mode=dark] #main-content #sc-root .hero .sc-village-hero>img{filter:brightness(.76) saturate(.88) contrast(1.04)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .hero::after{content:\"\";position:absolute;inset:0;z-index:5;pointer-events:none;background:linear-gradient(180deg,#060c101c 0%,transparent 45%,transparent 64%,var(--sc-dark-surface) 100%)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root :is(.start-image,.village-image){filter:brightness(.78) saturate(.86) contrast(1.03)!important}\r\nhtml:root[data-sc-mode=dark][data-sc-theme] section#sc-community .sc-community-art img.sc-stat-character.full{filter:brightness(.88) saturate(.9) drop-shadow(0 6px 10px #0005)!important}\r\n/* Keep the light skin's geometry; only its colors change in dark mode. */\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .info-card{background:var(--sc-dark-raised)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root :is(.info-card .last-link,.village-last){background:var(--sc-dark-soft)!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .village-last>i{background:var(--sc-dark-button)!important;color:var(--sc-dark-on-button)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .village-last :is(b,small){color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .info-card:hover .last-link,html:root[data-sc-mode=dark] #main-content #sc-root .info-card:focus-visible .last-link,html:root[data-sc-mode=dark] #main-content #sc-root .village-last:is(:hover,:focus-visible){background:var(--sc-dark-soft)!important;border-color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root :is(.info-card,.village-last):focus-visible,html:root[data-sc-mode=dark] :is(#sc-create-character,#sc-community .sc-groups a):focus-visible{outline:2px solid var(--sc-dark-accent)!important;outline-offset:4px!important}\r\n#main-content #sc-root :is(.info-card .last-link,.village-last){transition:background-color .16s,box-shadow .16s}\r\n#main-content #sc-root .info-card:hover .last-link,#main-content #sc-root .info-card:focus-visible .last-link,#main-content #sc-root .village-last:is(:hover,:focus-visible){background:var(--sc-soft)!important;box-shadow:0 0 0 1px var(--sc-accent)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .info-card:hover .last-link,html:root[data-sc-mode=dark] #main-content #sc-root .village-last:is(:hover,:focus-visible){background:var(--sc-dark-raised)!important}\r\nhtml:root[data-sc-mode=dark] #sc-help-launch{background:var(--sc-dark-raised)!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-text)!important;box-shadow:0 5px 18px #0004!important}\r\nhtml:root[data-sc-mode=dark] #sc-help-launch .sc-help-mark{background:var(--sc-dark-button)!important;color:var(--sc-dark-on-button)!important}\r\nhtml:root[data-sc-mode=dark] #sc-help-launch small{color:var(--sc-dark-muted)!important;opacity:1!important}\r\nhtml:root[data-sc-mode=dark] #main-content .sc-status-row .sc-status-fill{background:var(--status-color)!important}\r\nhtml:root[data-sc-mode=dark] #main-content .entry-content .sc-dice-card{background:var(--sc-dark-raised)!important;border-color:var(--sc-dark-line)!important;border-left-color:var(--sc-dark-accent)!important;color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #main-content .entry-content .sc-dice-card :is(h3,.sc-dice-results){color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #main-content .entry-content .sc-dice-card .sc-dice-ref{color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] #main-content .entry-content blockquote[data-sc-native-quote]{background:var(--sc-dark-raised)!important;border-color:var(--sc-dark-line)!important;border-left-color:var(--sc-dark-accent)!important;color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #main-content .paged-foot{background:var(--sc-dark-raised)!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark]{--sc-dark-decoration:color-mix(in srgb,var(--sc-dark-soft) 48%,var(--sc-dark-muted))}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .section-banner{isolation:isolate}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .section-banner::after{left:120px!important;z-index:0!important;color:var(--sc-dark-decoration)!important;pointer-events:none}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .section-banner>.banner-icon,html:root[data-sc-mode=dark] #main-content #sc-root .section-banner>div{position:relative;z-index:1}\r\nhtml:root[data-sc-mode=dark] #main-content #sc-root .section-banner h2>span,html:root[data-sc-mode=dark] #main-content #sc-root .info-card::after{color:var(--sc-dark-decoration)!important}\r\nhtml:root[data-sc-mode=dark] #main-content table.sc-topic-cards>tbody>tr{background:linear-gradient(135deg,var(--sc-dark-raised),var(--sc-dark-soft))!important;border-color:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark] #main-content table.sc-topic-cards :is(td.tdtopics,td.tc2,td.tc3,a.topictitle){color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #main-content table.sc-topic-cards td.tcr{background:var(--sc-dark-soft)!important;border-left-color:var(--sc-dark-surface)!important}\r\nhtml:root[data-sc-mode=dark] #main-content table.sc-topic-cards .lastpost-avatar img{filter:grayscale(.35) brightness(.8)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #pun-info :is(.main-content,#stats,#onlinelist){background:var(--sc-dark-raised)!important;color:var(--sc-dark-text)!important;border-color:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #pun-info :is(p,.right){color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #main-content #pun-info a:not(.usr_grp_clr){color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] #main-content .main-content.topic>.post>.postmain{background:var(--sc-dark-surface)!important;border-color:var(--sc-dark-line)!important;color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark][data-sc-theme=konoha] #sc-root .topic-list{scrollbar-color:var(--sc-dark-muted) var(--sc-dark-bg)!important;scrollbar-width:thin}\r\nhtml:root[data-sc-mode=dark][data-sc-theme=konoha] #sc-root .topic-list::-webkit-scrollbar{width:6px;height:6px;background:var(--sc-dark-bg)!important}\r\nhtml:root[data-sc-mode=dark][data-sc-theme=konoha] #sc-root .topic-list::-webkit-scrollbar-track{background:var(--sc-dark-bg)!important}\r\nhtml:root[data-sc-mode=dark][data-sc-theme=konoha] #sc-root .topic-list::-webkit-scrollbar-thumb{background:var(--sc-dark-muted)!important;border-radius:6px}\r\n/* Official legacy rule sheets are owned by the forum, rather than player templates. */\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template]{color-scheme:dark;color:var(--sc-dark-text)!important;background:var(--sc-dark-surface)!important;--sc-paper:var(--sc-dark-raised)!important;--sc-ink:var(--sc-dark-text)!important;--sc-line:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template] :is(div,p,li,td,dd){color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template] :is(h1,h2,h3,h4,h5,h6,dt,summary){color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template] :is(a,a:visited){color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template] :is(blockquote,.codebox,.spoiler,.spoiler_content,pre,code){background:var(--sc-dark-raised)!important;color:var(--sc-dark-text)!important;border-color:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template] blockquote{border-left-color:var(--sc-dark-accent)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template] :is(blockquote,.spoiler_content) :is(div,p,span,font,strong,b,i,u){color:var(--sc-dark-text)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template] th{background:var(--sc-dark-soft)!important;color:var(--sc-dark-text)!important;border-color:var(--sc-dark-line)!important}\r\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template] td{background:var(--sc-dark-raised)!important;border-color:var(--sc-dark-line)!important}\r\n/* Official lore uses the legacy rule template, including inline section headings. */\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template][data-sc-lore-template] [data-sc-lore-heading]{color:var(--sc-dark-accent)!important}\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template][data-sc-lore-template] [data-sc-lore-heading]>div[style]{background:var(--sc-dark-accent)!important}\nhtml:root[data-sc-mode=dark] #main-content [data-sc-rule-template][data-sc-lore-template] img[style]{border-color:var(--sc-dark-line)!important}\r\n";
  let mode='light',queued=false;
  const templateTokens=new WeakMap();
  try{if(localStorage.getItem(key)==='dark')mode='dark'}catch{}
  if(!forum){const incoming=new URLSearchParams(location.search).get('sc-mode');if(['light','dark'].includes(incoming)){mode=incoming;try{localStorage.setItem(key,mode)}catch{}}}
  root.dataset.scMode=mode;
  function splitSelectors(value){let depth=0,start=0,result=[];for(let i=0;i<value.length;i++){if('(['.includes(value[i]))depth++;if(')]'.includes(value[i]))depth--;if(value[i]===','&&!depth){result.push(value.slice(start,i).trim());start=i+1}}result.push(value.slice(start).trim());return result}
  function color(value,background){
    const match=value.match(/^rgba?\(\s*([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$|^#([a-f\d]{3,8})$/i);
    let rgb,alpha=1;
    if(match?.[5]){let h=match[5];if(h.length<5)h=[...h].map(x=>x+x).join('');rgb=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));if(h.length===8)alpha=parseInt(h.slice(6),16)/255}
    else if(match){rgb=match.slice(1,4).map(Number);alpha=match[4]===undefined?1:Number(match[4])}
    else if(/^(white|black)$/i.test(value))rgb=/white/i.test(value)?[255,255,255]:[0,0,0];
    else return value;
    if(alpha<.12)return value;
    const opacity=next=>alpha<1?'color-mix(in srgb,'+next+' '+Math.round(alpha*100)+'%,transparent)':next;
    const high=Math.max(...rgb),low=Math.min(...rgb),light=(high+low)/510,saturation=high===low?0:(high-low)/(255-Math.abs(high+low-255));
    if(background){
      if(light<.14)return value;
      if(saturation>.48&&light<.72)return opacity('var(--sc-dark-button)');
      return opacity(light>.84?'var(--sc-dark-surface)':light>.58?'var(--sc-dark-raised)':'var(--sc-dark-soft)');
    }
    if(saturation>.28&&light<.85)return opacity('var(--sc-dark-accent)');
    return opacity(light>.86?'var(--sc-dark-text)':light>.42?'var(--sc-dark-muted)':'var(--sc-dark-text)');
  }
  function transform(value,kind){
    // Keep every image URL and custom property reference intact.
    const saved=[];value=value.replace(/url\((?:[^)(]|\([^)]*\))*\)|var\([^)]*\)/g,x=>'__SC_KEEP_'+(saved.push(x)-1)+'__');
    value=value.replace(/#[\da-f]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b/gi,c=>kind==='shadow'?'rgba(0,0,0,.2)':kind==='line'?'var(--sc-dark-line)':color(c,kind==='background'));
    return value.replace(/__SC_KEEP_(\d+)__/g,(_,i)=>saved[i]);
  }
  function scopeSelector(selector,scope){
    const prefix='html[data-sc-mode="dark"]';
    if(selector.startsWith('html'))return protectSelector(selector.replace(/^html/,prefix));
    if(selector.startsWith(':root'))return protectSelector(selector.replace(/^:root/,prefix));
    if(scope)return protectSelector(prefix+' '+scope+' '+selector.replace(/:scope/g,scope));
    return protectSelector(prefix+' '+selector);
  }
  function protectSelector(selector){
    if(/sc-dice-card|data-sc-native-quote|data-sc-rule-template|data-sc-koharu-template/.test(selector))return selector;
    const guard=':not(:where(.entry-content *,.signature *))';
    const pseudo=selector.match(/::[\w-]+(?:\([^)]*\))?$/);
    return pseudo?selector.slice(0,-pseudo[0].length)+guard+pseudo[0]:selector+guard;
  }
  function protectBase(text){
    const sheet=new CSSStyleSheet();sheet.replaceSync(text);
    function walk(rules){for(const rule of rules){if(rule.type===1)rule.selectorText=splitSelectors(rule.selectorText).map(protectSelector).join(',');else if(rule.cssRules)walk(rule.cssRules)}}
    walk(sheet.cssRules);return [...sheet.cssRules].map(rule=>rule.cssText).join('\n');
  }
  function protectPostTemplates(){
    const officialRules=/\[\s*(?:REGRA|VERTENTE|TALENTO)\s*\]/i.test(document.title);
    const officialLore=/\[\s*LORE\s*\]/i.test(document.title)&&!!document.querySelector('a[href^="/f7-"]');
    for(const entry of document.querySelectorAll('.entry-content')){
      // Identify Koharu's HELVEGEN by the author, so changing the heading keeps the palette.
      const author=entry.closest('.post')?.querySelector('.sc-post-name a[href^="/u"],.user .username a[href^="/u"]')?.getAttribute('href')?.match(/^\/u(\d+)(?:[?#]|$)/)?.[1];
      for(const template of entry.querySelectorAll('main[id="IPY-bg-00"],main[id="IPY-bg-00v2"]')){
        const heading=template.querySelector('.IPY-ctn-01 header tt')?.textContent.trim().toLowerCase();
        if(author==='12'&&template.querySelector('.IPY-ctn-01')||!author&&/^(shinseiju|shinjuku)$/.test(heading||''))template.setAttribute('data-sc-koharu-template','');
      }
      if(officialRules||officialLore){
        const standards=[...entry.querySelectorAll('div[style]')].filter(node=>node.style.width==='550px'&&/verdana/i.test(node.style.fontFamily));
        for(const standard of standards){
          standard.setAttribute('data-sc-rule-template','');
          if(officialLore){
            standard.setAttribute('data-sc-lore-template','');
            for(const heading of standard.querySelectorAll('div[style]'))if(parseFloat(heading.style.fontSize)>=18&&(/bold/i.test(heading.style.fontWeight)||Number(heading.style.fontWeight)>=600))heading.setAttribute('data-sc-lore-heading','');
          }
          for(const template of [standard,...standard.querySelectorAll('[data-sc-player-template]')]){
            for(const [name,value,priority]of templateTokens.get(template)||[])value?template.style.setProperty(name,value,priority):template.style.removeProperty(name);
            templateTokens.delete(template);template.removeAttribute('data-sc-player-template');
          }
        }
      }
      for(const node of entry.querySelectorAll('[class],[style]')){
        if(node.closest('.sc-dice-card,[data-sc-player-template],[data-sc-rule-template]'))continue;
        const custom=[...node.classList].some(name=>!['clear','clearfix','codebox','spoiler','spoiler_content','spoiler_closed','spoiler_open','quote','quotetitle','quotecontent','hidecode'].includes(name));
        if(custom||node.matches('div[style],table[style]'))node.setAttribute('data-sc-player-template','');
      }
      for(const quote of entry.querySelectorAll('blockquote'))if(!quote.closest('[data-sc-player-template]'))quote.setAttribute('data-sc-native-quote','');
    }
  }
  function isolateTemplateColors(){
    if(!forum)return;
    const templates=[...document.querySelectorAll('[data-sc-player-template]')];
    const names=['color-scheme','--sc-accent','--sc-soft','--sc-paper','--sc-ink','--sc-line','--sc-bg','--sc-border','--paper','--ink','--line','--muted','--red','--orange'];
    for(const template of templates){
      if(!templateTokens.has(template))templateTokens.set(template,names.map(name=>[name,template.style.getPropertyValue(name),template.style.getPropertyPriority(name)]));
      for(const [name,value,priority] of templateTokens.get(template))value?template.style.setProperty(name,value,priority):template.style.removeProperty(name);
    }
    if(mode!=='dark')return;
    const previous=root.dataset.scMode;root.dataset.scMode='light';
    const palettes=templates.map(template=>{const computed=getComputedStyle(template);return names.map(name=>[name,name==='color-scheme'?'light':computed.getPropertyValue(name)])});
    root.dataset.scMode=previous;
    templates.forEach((template,index)=>{for(const [name,value]of palettes[index])if(value)template.style.setProperty(name,value)});
  }
  function convert(rules,scope=''){
    let result='';
    for(const rule of rules){
      if(rule.type===1){
        if(/sc-(?:secret|idle|anbu|kiri-rabbit|suna-scorpion|falling-leaves)|usr_grp_clr|\.group-\d/.test(rule.selectorText))continue;
        let declarations='';
        for(const prop of rule.style){
          let kind=prop==='color'||prop==='fill'||prop==='stroke'?'text':/^background/.test(prop)?'background':/shadow/.test(prop)?'shadow':/^(?:border|outline)|scrollbar-color/.test(prop)?'line':null;
          if(!kind||prop==='background-image'&&/url\(/.test(rule.style.getPropertyValue(prop)))continue;
          const value=rule.style.getPropertyValue(prop),next=transform(value,kind);
          if(value!==next)declarations+=prop+':'+next+'!important;';
        }
        if(declarations)result+=splitSelectors(rule.selectorText).map(s=>scopeSelector(s,scope)).join(',')+'{'+declarations+'}\n';
      }else if(rule.cssRules&&!/Keyframes/.test(rule.constructor.name)){
        if(/^@scope/.test(rule.cssText)){const scoped=rule.cssText.match(/^@scope\s*\(([^)]*)\)/)?.[1];if(scoped)result+=convert(rule.cssRules,scoped)}
        else if(/^@(media|supports|layer)\b/.test(rule.cssText))result+=rule.cssText.slice(0,rule.cssText.indexOf('{')+1)+convert(rule.cssRules,scope)+'}\n';
      }
    }
    return result;
  }
  function syncEditors(){
    for(const frame of document.querySelectorAll('.sceditor-container iframe')){
      try{const doc=frame.contentDocument;if(!doc?.head)continue;let style=doc.getElementById('sc-dark-editor');
        if(!style){style=doc.createElement('style');style.id='sc-dark-editor';doc.head.append(style)}
        const palette=getComputedStyle(root);
        style.textContent=mode==='dark'?'html,body{background:'+palette.getPropertyValue('--sc-dark-bg')+'!important;color:'+palette.getPropertyValue('--sc-dark-text')+'!important}a{color:'+palette.getPropertyValue('--sc-dark-accent')+'!important}':'';
        frame.style.colorScheme=mode;
      }catch{}
    }
  }
  function rebuild(){
    queued=false;if(mode!=='dark')return;
    protectPostTemplates();
    isolateTemplateColors();
    let rules='';for(const sheet of document.styleSheets){if(/^sc-dark-/.test(sheet.ownerNode?.id||'')||sheet.ownerNode?.closest('.post-entry,.entry-content,.signature'))continue;try{rules+=convert(sheet.cssRules)}catch{}}
    let adapted=document.getElementById('sc-dark-adapted');if(!adapted){adapted=document.createElement('style');adapted.id='sc-dark-adapted';document.head.append(adapted)}
    // Base palettes and deliberate component overrides win over legacy literals.
    adapted.textContent=rules;
    document.head.append(document.getElementById('sc-dark-base'));
    rememberGroupColors();
    syncEditors();
  }
  function schedule(){if(!queued&&mode==='dark'){queued=true;requestAnimationFrame(rebuild)}}
  function send(frame){if(frame.src?.startsWith(siteOrigin+'/'))frame.contentWindow?.postMessage({type:'SC_COLOR_MODE',mode},siteOrigin)}
  function syncCreatorLinks(){
    if(!forum)return;
    for(const a of document.querySelectorAll('a[href]')){try{const url=new URL(a.href,location.origin);if(url.origin!==siteOrigin||url.pathname!=='/'||url.hash.startsWith('#sc-view='))continue;url.searchParams.set('sc-mode',mode);if(a.href!==url.href)a.href=url.href;}catch{}}
  }
  function apply(next,persist=true){
    mode=next==='dark'?'dark':'light';root.dataset.scMode=mode;syncCreatorLinks();
    protectPostTemplates();isolateTemplateColors();
    if(persist)try{localStorage.setItem(key,mode)}catch{}
    const button=document.getElementById('sc-mode-toggle');if(button){button.setAttribute('aria-pressed',String(mode==='dark'));button.setAttribute('aria-label',mode==='dark'?'Ativar modo claro':'Ativar modo escuro');button.title=mode==='dark'?'Ativar modo claro':'Ativar modo escuro';button.innerHTML=mode==='dark'?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 13.2A8.5 8.5 0 0 1 10.8 3.3 8.5 8.5 0 1 0 20.7 13.2Z"/></svg>'}
    const adapted=document.getElementById('sc-dark-adapted');if(adapted)adapted.disabled=mode!=='dark';
    schedule();syncEditors();for(const frame of document.querySelectorAll('iframe'))send(frame);
  }
  function mount(){
    protectPostTemplates();syncCreatorLinks();
    if(!forum&&parent===window&&!document.getElementById('sc-mode-toggle')){const button=document.createElement('button');button.id='sc-mode-toggle';button.type='button';button.addEventListener('click',()=>apply(mode==='dark'?'light':'dark'));document.body.append(button);apply(mode,false);}
    for(const user of document.querySelectorAll('.usr_grp_clr[style]'))if(user.style.color)user.style.setProperty('--sc-user-color',user.style.color);
    if(forum&&!document.getElementById('sc-mode-toggle')&&document.getElementById('sc-skin-cycle')){
      const button=document.createElement('button');button.id='sc-mode-toggle';button.type='button';button.addEventListener('click',()=>apply(mode==='dark'?'light':'dark'));
      document.getElementById('sc-skin-cycle').after(button);apply(mode,false);
    }
    for(const frame of document.querySelectorAll('iframe'))if(!frame.dataset.scColorMode){frame.dataset.scColorMode='1';frame.addEventListener('load',()=>{send(frame);syncEditors()});send(frame)}
    rememberGroupColors();
  }
  function rememberGroupColors(){
    if(!forum)return;
    const groups=[...document.querySelectorAll('#sc-community .sc-groups a')];
    if(!groups.length)return;
    // Sample the skin's original group colors, including CSS overrides for staff.
    // Both attribute changes happen synchronously, before the browser can paint.
    const previous=root.dataset.scMode;root.dataset.scMode='light';
    const colors=groups.map(group=>getComputedStyle(group).color);
    root.dataset.scMode=previous;
    groups.forEach((group,index)=>group.style.setProperty('--sc-group-color',colors[index]));
  }
  const style=document.createElement('style');style.id='sc-dark-base';style.textContent=protectBase(css);document.head.append(style);
  window.scColorMode={get mode(){return mode},set:apply};
  window.addEventListener('storage',event=>{if(event.key===key)apply(event.newValue,false)});
  window.addEventListener('message',event=>{
    if(forum&&event.origin===siteOrigin&&event.data?.type==='SC_COLOR_MODE_READY')for(const frame of document.querySelectorAll('iframe'))if(frame.contentWindow===event.source)send(frame);
    if(!forum&&event.origin==='https://nsc-rpg.forumeiros.com'&&event.source===parent&&event.data?.type==='SC_COLOR_MODE')apply(event.data.mode);
  });
  function ready(){mount();apply(mode,false);
    if(!forum){const syncTheme=()=>{if(['konoha','kiri','suna'].includes(document.body.dataset.theme))root.dataset.scTheme=document.body.dataset.theme};syncTheme();new MutationObserver(syncTheme).observe(document.body,{attributes:true,attributeFilter:['data-theme']})}
    new MutationObserver(records=>{
        let changed=false,frames=false;
      for(const record of records){if(record.target.closest?.('style[id^="sc-dark-"]'))continue;for(const node of record.addedNodes){if(node.nodeType!==1||/^sc-dark-/.test(node.id))continue;if(node.matches('style,link[rel=stylesheet]'))changed=true;if(node.matches('iframe,#sc-skin-cycle,.usr_grp_clr,a[href]')||node.querySelector('iframe,#sc-skin-cycle,.usr_grp_clr,a[href]'))frames=true}}
      if(changed)schedule();if(frames)mount();
    }).observe(document.documentElement,{childList:true,subtree:true});
    window.addEventListener('load',()=>{mount();schedule()},{once:true});
    if(parent!==window&&!forum)parent.postMessage({type:'SC_COLOR_MODE_READY'},'https://nsc-rpg.forumeiros.com');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
})();

/* SC_DARK_MODE_END */

(function(){if(location.hostname!=="nsc-rpg.forumeiros.com"||document.getElementById("sc-account-code"))return;var s=document.createElement("script");s.id="sc-account-code";s.src="https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site/account-switcher.js";document.head.appendChild(s)})();

/* SC_DRAFT_EDIT_START */
"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // draft-edit-model.js
  var draft_edit_model_exports = {};
  __export(draft_edit_model_exports, {
    CREATOR_ORIGIN: () => CREATOR_ORIGIN,
    FORUM_ORIGIN: () => FORUM_ORIGIN,
    canonicalTopicURL: () => canonicalTopicURL,
    draftReturnURL: () => draftReturnURL,
    draftRevision: () => draftRevision,
    draftTopicInfo: () => draftTopicInfo,
    hasApprovalReply: () => hasApprovalReply,
    isDraftTitle: () => isDraftTitle,
    loadDraftContext: () => loadDraftContext,
    parseDraftContext: () => parseDraftContext,
    postNumber: () => postNumber
  });
  function isDraftTitle(title) {
    const text = normalized(title);
    return /\[ficha\]/.test(text) && !/\baprovad[oa]\b/.test(text) && /\b(?:em (?:criacao|construcao|andamento|avaliacao)|fazendo ainda|rascunho|incomplet[ao]|pendente)\b/.test(text);
  }
  function hasApprovalReply(doc) {
    return [...doc.querySelectorAll(".post-entry")].slice(1).some((root) => /(?:^|\n)\s*(?:ficha\s+)?aprovad[oa]\b|\bficha\s+(?:foi\s+)?aprovad[oa]\b/.test(normalized(root.textContent)));
  }
  function postNumber(root) {
    return Number(root?.closest(".post")?.className.match(/\bpost--(\d+)/)?.[1] || 0);
  }
  function canonicalTopicURL(value2) {
    try {
      const url = new URL(value2);
      if (url.origin !== FORUM_ORIGIN || url.username || url.password || !/^\/t\d+-/.test(url.pathname) || url.search) return null;
      url.hash = "";
      return url.href;
    } catch {
      return null;
    }
  }
  function draftTopicInfo(doc, post) {
    const first = doc.querySelector(".post-entry"), title = (doc.querySelector("h1")?.textContent || doc.title || "").trim();
    if (!doc.querySelector('a[href^="/f16-"]') || postNumber(first) !== post || !isDraftTitle(title) || hasApprovalReply(doc)) return null;
    return { title, first };
  }
  function parseDraftContext(raw) {
    let data;
    try {
      data = typeof raw === "string" ? JSON.parse(raw) : raw;
    } catch {
      throw Error("V\xEDnculo de edi\xE7\xE3o inv\xE1lido. Abra a ficha pelo bot\xE3o Editar no f\xF3rum.");
    }
    if (!data || data.version !== 1 || !Number.isSafeInteger(data.post) || data.post < 1 || !/^[a-f0-9]{64}$/.test(data.revision) || typeof data.subject !== "string" || !isDraftTitle(data.subject)) throw Error("V\xEDnculo de edi\xE7\xE3o inv\xE1lido. Abra a ficha pelo bot\xE3o Editar no f\xF3rum.");
    let url;
    try {
      url = new URL(data.topicUrl);
    } catch {
      throw Error("T\xF3pico de edi\xE7\xE3o inv\xE1lido.");
    }
    if (url.origin !== FORUM_ORIGIN || url.username || url.password || !/^\/t\d+-/.test(url.pathname) || url.search) throw Error("T\xF3pico de edi\xE7\xE3o inv\xE1lido.");
    url.hash = "";
    return { version: 1, post: data.post, revision: data.revision, subject: data.subject.slice(0, 110), topicUrl: url.href };
  }
  async function draftRevision(sheet, post) {
    const state = { ...sheet, forumPost: post };
    const digest2 = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(state)));
    return [...new Uint8Array(digest2)].map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  function draftReturnURL(sheet, rawContext, encodeSheet2) {
    const context = parseDraftContext(rawContext);
    if (sheet.forumPost !== context.post) throw Error("Esta ficha n\xE3o corresponde \xE0 postagem em edi\xE7\xE3o.");
    const url = new URL("/post", FORUM_ORIGIN);
    url.searchParams.set("p", context.post);
    url.searchParams.set("mode", "editpost");
    url.hash = new URLSearchParams({ "sc-draft-return": encodeSheet2(sheet), "sc-draft-context": JSON.stringify(context) }).toString();
    return url.href;
  }
  function loadDraftContext(hash, search, storage) {
    const incoming = hash.get("sc-draft-context"), post = Number(search.get("draft") || 0);
    if (incoming) {
      const context = parseDraftContext(incoming);
      storage.setItem("sc-draft-context:" + context.post, JSON.stringify(context));
      return context;
    }
    if (post > 0) {
      const saved = storage.getItem("sc-draft-context:" + post);
      if (!saved) throw Error("Reabra a ficha pelo bot\xE3o Editar no f\xF3rum para recuperar o v\xEDnculo da postagem.");
      const context = parseDraftContext(saved);
      if (context.post !== post) throw Error("V\xEDnculo de edi\xE7\xE3o incompat\xEDvel.");
      return context;
    }
    return null;
  }
  var FORUM_ORIGIN, CREATOR_ORIGIN, normalized;
  var init_draft_edit_model = __esm({
    "draft-edit-model.js"() {
      "use strict";
      FORUM_ORIGIN = "https://nsc-rpg.forumeiros.com";
      CREATOR_ORIGIN = "https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site";
      normalized = (text) => String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    }
  });

  // bonds-model.js
  function cleanBonds(raw) {
    if (raw === void 0 || raw === null) return [];
    if (!Array.isArray(raw) || raw.length > 200) throw Error("La\xE7os: use uma lista com at\xE9 200 personagens.");
    const list = raw.map((row) => {
      if (!row || typeof row !== "object") throw Error("Registro de la\xE7o inv\xE1lido.");
      const result = {};
      for (const [key, max] of [["portrait", 2048], ["name", 120], ["bond", 120]]) {
        const text = row[key] ?? "";
        if (typeof text !== "string" || text.length > max) throw Error("La\xE7os: campo inv\xE1lido \u2014 " + key);
        result[key] = text;
      }
      result.portrait = result.portrait.replace(/^https:\/\/2img\.net\/i\.imgur\.com\//, "https://i.imgur.com/");
      const score = row.score ?? 0;
      if (typeof score !== "number" || !Number.isInteger(score) || score < -20 || score > 20) throw Error("A pontua\xE7\xE3o de cada la\xE7o deve ser um inteiro entre \u221220 e +20.");
      if (row.compatible !== void 0 && typeof row.compatible !== "boolean") throw Error("Compatibilidade: use sim ou n\xE3o.");
      result.score = score;
      result.compatible = row.compatible === true;
      if (result.portrait) {
        let url;
        try {
          url = new URL(result.portrait);
        } catch {
          throw Error("Informe uma URL HTTPS v\xE1lida para o retrato do la\xE7o.");
        }
        if (url.protocol !== "https:" || url.username || url.password) throw Error("Informe uma URL HTTPS v\xE1lida para o retrato do la\xE7o.");
      }
      if (!result.name.trim() && !result.portrait && !result.bond && score === 0 && !result.compatible) return null;
      if (!result.name.trim()) throw Error("Informe o nome do personagem em cada la\xE7o.");
      return result;
    }).filter(Boolean);
    if (list.filter((x) => x.compatible).length > 3) throw Error("Cada personagem pode registrar no m\xE1ximo 3 la\xE7os compat\xEDveis.");
    return list;
  }

  // bag-model.js
  var BASIC_TOOLS = ["Kunai", "Shuriken", "Senbon", "Makibishi", "Kibaku Fuda", "Kemuridama", "Hikaridama", "K\u014Dsen (1 metro)"];
  var bagInt = (n) => Math.min(1e6, Math.max(0, Math.floor(Number(n) || 0)));
  function cleanInventory(raw) {
    return (Array.isArray(raw) ? raw : []).filter((x) => x && typeof x === "object").slice(0, 200).map((x, i) => {
      let name = String(x.name || "").slice(0, 120), kind = ["basic", "consumable", "equipment", "other"].includes(x.kind) ? x.kind : "other", quantity = bagInt(x.quantity);
      if (kind === "basic" && !BASIC_TOOLS.includes(name)) kind = "other";
      return { id: String(x.id || "item-" + i).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80) || "item-" + i, name, kind, quantity, carried: Math.min(quantity, bagInt(x.carried)), description: String(x.description || "").slice(0, 5e3), source: String(x.source || "").slice(0, 1e3) };
    }).filter((x) => x.name);
  }

  // basic-jutsus.js
  var BASIC_JUTSUS = [
    {
      "name": "Bunshin no Jutsu",
      "rank": "E",
      "art": "Ninjutsu",
      "type": "Suplementar",
      "range": "",
      "seals": "",
      "cost": "Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",
      "cd": "",
      "requirements": "T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",
      "source": "Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",
      "description": "Limite de Uso: Livre, respeitando o custo de manuten\xE7\xE3o.\nDescri\xE7\xE3o: O usu\xE1rio produz c\xF3pias ilus\xF3rias de sua pr\xF3pria apar\xEAncia. As duplicatas n\xE3o possuem subst\xE2ncia f\xEDsica e servem para confundir a observa\xE7\xE3o do advers\xE1rio, sem executar ataques nem interagir materialmente com o cen\xE1rio.\n\n\u2014 Pode criar at\xE9 3 c\xF3pias simult\xE2neas.\n\u2014 A ativa\xE7\xE3o \xE9 suplementar e n\xE3o consome uma a\xE7\xE3o de combate. A manuten\xE7\xE3o consome 20 CK por round em que as c\xF3pias permanecerem ativas.\n\u2014 As c\xF3pias podem reproduzir movimentos distintos dos realizados pelo usu\xE1rio, mas n\xE3o possuem autonomia real nem podem causar danos.\n\u2014 Enquanto as c\xF3pias permanecerem ativas e forem relevantes para confundir o advers\xE1rio, o usu\xE1rio recebe +1 nos testes de acerto. Esse b\xF4nus n\xE3o se multiplica pela quantidade de c\xF3pias.\n\u2014 O usu\xE1rio pode se deslocar fisicamente entre as imagens para dificultar sua identifica\xE7\xE3o, mas n\xE3o pode trocar instantaneamente de posi\xE7\xE3o com uma c\xF3pia.\n\u2014 Um advers\xE1rio que disponha de meios de distinguir imagens incorp\xF3reas poder\xE1 reduzir ou neutralizar a vantagem, conforme as regras de detec\xE7\xE3o e a narrativa.\n"
    },
    {
      "name": "Kawarimi no Jutsu",
      "rank": "E",
      "art": "Ninjutsu",
      "type": "Defensiva",
      "range": "Objeto preparado a at\xE9 10 metros.",
      "seals": "",
      "cost": "Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",
      "cd": "",
      "requirements": "T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",
      "source": "Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",
      "description": "Limite de Uso: 1 por ponto de Inteligencia, por combate.\nAlcance: Objeto preparado a at\xE9 10 metros.\nDescri\xE7\xE3o: T\xE9cnica de substitui\xE7\xE3o preparada antecipadamente, pela qual o usu\xE1rio aproveita um objeto pr\xF3ximo para simular que recebeu um ataque e se reposicionar. N\xE3o se trata de teletransporte, nem cria imunidade autom\xE1tica a qualquer amea\xE7a.\n\n\u2014 O uso deve ser preparado em um round anterior ao da substitui\xE7\xE3o. Durante a prepara\xE7\xE3o, o jogador identifica o objeto que ser\xE1 utilizado, localizado a at\xE9 10 metros.\n\u2014 Quando o personagem seria atingido por um ataque v\xE1lido, poder\xE1 ativar a substitui\xE7\xE3o gastando uma a\xE7\xE3o defensiva do round. A ativa\xE7\xE3o dispensa uma nova a\xE7\xE3o de prepara\xE7\xE3o.\n\u2014 Pode responder a ataques f\xEDsicos e t\xE9cnicas de at\xE9 Rank B, desde que haja condi\xE7\xE3o narrativa de substitui\xE7\xE3o e que o personagem ainda possa agir. N\xE3o protege contra efeitos de \xE1rea que tamb\xE9m alcancem sua nova posi\xE7\xE3o.\n\u2014 Cada personagem disp\xF5e de 1 uso por ponto de Intelig\xEAncia a cada combate, respeitado o m\xE1ximo decorrente de seus atributos.\n\u2014 Depois de se reposicionar, poder\xE1 realizar um teste de Furtividade, quando possuir condi\xE7\xF5es para se ocultar; caso n\xE3o obtenha sucesso, o advers\xE1rio identifica sua nova posi\xE7\xE3o.\n\u2014 A t\xE9cnica n\xE3o pode ser preparada retrospectivamente ap\xF3s o ataque advers\xE1rio ser anunciado.\n"
    },
    {
      "name": "Kinobori Sh\u016Bgy\u014D",
      "rank": "E",
      "art": "Ninjutsu",
      "type": "Suplementar",
      "range": "",
      "seals": "",
      "cost": "Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",
      "cd": "",
      "requirements": "T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",
      "source": "Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",
      "description": "Limite de Uso: Ilimitado, enquanto houver condi\xE7\xF5es para sustent\xE1-la.\nDescri\xE7\xE3o: Exerc\xEDcio fundamental de Controle de Chakra que concentra energia nos p\xE9s para manter ader\xEAncia a \xE1rvores, paredes e outras superf\xEDcies inclinadas ou verticais.\n\n\u2014 Em condi\xE7\xF5es normais, permite caminhar ou permanecer sobre superf\xEDcies s\xF3lidas adequadas sem testes adicionais.\n\u2014 Ap\xF3s consumir mais de 50% do CK m\xE1ximo do personagem, a manuten\xE7\xE3o passa a custar 30 CK por uso/round de manuten\xE7\xE3o.\n\u2014 Quando o personagem tiver consumido 80% ou mais do CK m\xE1ximo, n\xE3o poder\xE1 iniciar nem manter a t\xE9cnica.\n\u2014 Superf\xEDcies especiais, ataques e interrup\xE7\xF5es de concentra\xE7\xE3o continuam sujeitos \xE0s regras gerais do confronto.\n"
    },
    {
      "name": "Suimen Hok\u014D no Gy\u014D",
      "rank": "E",
      "art": "Ninjutsu",
      "type": "Suplementar",
      "range": "",
      "seals": "",
      "cost": "Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",
      "cd": "",
      "requirements": "T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",
      "source": "Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",
      "description": "Limite de Uso: Ilimitado, enquanto houver condi\xE7\xF5es para sustent\xE1-la.\nDescri\xE7\xE3o: T\xE9cnica de Controle de Chakra que mant\xE9m um fluxo equilibrado de energia sob os p\xE9s, permitindo ao usu\xE1rio sustentar-se e deslocar-se pela superf\xEDcie da \xE1gua e de outros l\xEDquidos compat\xEDveis.\n\n\u2014 Em condi\xE7\xF5es normais, permite caminhar ou permanecer sobre superf\xEDcies l\xEDquidas sem teste adicional para evitar afundar.\n\u2014 Ap\xF3s consumir mais de 50% do CK m\xE1ximo, a manuten\xE7\xE3o passa a custar 30 CK por uso/round de manuten\xE7\xE3o.\n\u2014 Quando o personagem tiver consumido 80% ou mais do CK m\xE1ximo, n\xE3o poder\xE1 iniciar nem manter a t\xE9cnica.\n\u2014 A t\xE9cnica n\xE3o torna o l\xEDquido s\xF3lido, n\xE3o protege contra perigos presentes nele e n\xE3o impede que impactos ou interrup\xE7\xF5es comprometam a sustenta\xE7\xE3o.\n"
    },
    {
      "name": "Henge no Jutsu",
      "rank": "E",
      "art": "Ninjutsu",
      "type": "Suplementar",
      "range": "",
      "seals": "",
      "cost": "Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",
      "cd": "",
      "requirements": "T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",
      "source": "Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",
      "description": "Limite de Uso: Ilimitado.\nDescri\xE7\xE3o: T\xE9cnica de transforma\xE7\xE3o que altera a apar\xEAncia externa do usu\xE1rio para reproduzir a forma de outra pessoa, animal ou objeto dentro das propor\xE7\xF5es permitidas. A mudan\xE7a n\xE3o concede as propriedades, capacidades ou resist\xEAncia f\xEDsica daquilo que foi imitado.\n\n\u2014 As formas assumidas devem possuir entre 1 e 2 metros de dimens\xE3o predominante, n\xE3o sendo poss\xEDvel transformar-se em objetos min\xFAsculos ou criaturas gigantescas.\n\u2014 A transforma\xE7\xE3o n\xE3o concede acesso a Kekkei Genkai, atributos, t\xE9cnicas, armas naturais nem outras habilidades do modelo copiado.\n\u2014 A t\xE9cnica \xE9 desfeita quando o usu\xE1rio sofre dano ou perde a concentra\xE7\xE3o necess\xE1ria \xE0 sua sustenta\xE7\xE3o.\n\u2014 O Henge n\xE3o substitui automaticamente testes de infiltra\xE7\xE3o ou disfarce quando outros personagens tiverem motivos e meios para investigar a apar\xEAncia.\n"
    },
    {
      "name": "Sakki no Jutsu",
      "rank": "E",
      "art": "Ninjutsu",
      "type": "Suplementar / Controle",
      "range": "",
      "seals": "",
      "cost": "Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",
      "cd": "",
      "requirements": "T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",
      "source": "Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",
      "description": "Limite de Uso: 2 vezes por combate.\nDescri\xE7\xE3o: O personagem exterioriza uma inten\xE7\xE3o assassina intensa e amea\xE7adora, buscando provocar medo e hesita\xE7\xE3o em advers\xE1rios menos preparados para suportar sua presen\xE7a.\n\n\u2014 O aplicador realiza um teste com um atributo social apropriado ou outro atributo que represente de forma convincente a amea\xE7a narrada. O alvo resiste com For\xE7a de Vontade + 1D10.\n\u2014 Somente poder\xE1 afetar personagens de N\xEDvel inferior ao do usu\xE1rio ou que possuam For\xE7a de Vontade pelo menos 2 pontos abaixo da do aplicador.\n\u2014 Em caso de sucesso, aplica Paralisia, respeitando os limites do efeito.\n\u2014 O alvo pode tentar superar o medo atrav\xE9s de For\xE7a de Vontade + 1D10 contra dificuldade 10, em uma oportunidade de rea\xE7\xE3o permitida pelo combate.\n\u2014 Tamb\xE9m poder\xE1 romper a paralisia ao sofrer mais de 60 pontos de dano f\xEDsico real; essa op\xE7\xE3o somente pode ser explorada a partir do round seguinte \xE0 aplica\xE7\xE3o, de modo que exista pelo menos um round sob o efeito.\n\u2014 O emprego da t\xE9cnica exige uma inten\xE7\xE3o de amea\xE7a genu\xEDna e coerente com a personalidade e as circunst\xE2ncias da cena. A restri\xE7\xE3o antiga por alinhamento moral fica pendente de confirma\xE7\xE3o, pois a classifica\xE7\xE3o \u201Cca\xF3tico neutro ou superior\u201D n\xE3o define uma progress\xE3o inequ\xEDvoca de alinhamentos.\n"
    },
    {
      "name": "Nawanuke no Jutsu",
      "rank": "E",
      "art": "Ninjutsu",
      "type": "Suplementar",
      "range": "",
      "seals": "",
      "cost": "Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",
      "cd": "",
      "requirements": "T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",
      "source": "Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",
      "description": "Limite de Uso: Ilimitado.\nDescri\xE7\xE3o: T\xE9cnica de fuga ensinada na Academia Ninja, baseada em movimentos corporais e controle preciso de chakra para afrouxar e escapar de cordas ou amarras convencionais.\n\n\u2014 Para se libertar, o usu\xE1rio realiza Controle de Chakra + 1D10 e precisa atingir a dificuldade 6.\n\u2014 Funciona apenas contra cordas e amarras convencionais. N\xE3o rompe correntes, aprisionamentos especiais ou t\xE9cnicas de conten\xE7\xE3o baseadas em chakra.\n\u2014 Exige que o personagem ainda possua alguma liberdade f\xEDsica e condi\xE7\xF5es narrativas de executar a manobra; n\xE3o significa escapar automaticamente de qualquer restri\xE7\xE3o.\n"
    },
    {
      "name": "Shunshin no Jutsu",
      "rank": "D",
      "art": "Ninjutsu",
      "type": "Suplementar / Movimenta\xE7\xE3o",
      "range": "At\xE9 15 metros.",
      "seals": "",
      "cost": "Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",
      "cd": "",
      "requirements": "T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",
      "source": "Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",
      "description": "Limite de Uso: 2 vezes por combate.\nAlcance: At\xE9 15 metros.\nDescri\xE7\xE3o: O usu\xE1rio concentra chakra para realizar um deslocamento veloz e repentino. Embora possa parecer um teletransporte aos observadores, o personagem percorre fisicamente a dist\xE2ncia.\n\n\u2014 O deslocamento m\xE1ximo \xE9 de 15 metros por utiliza\xE7\xE3o.\n\u2014 O uso substitui a locomo\xE7\xE3o convencional do personagem no momento da execu\xE7\xE3o e consome 1 a\xE7\xE3o.\n\u2014 Quando empregado defensivamente para evitar um ataque, exige sucesso no teste de Percep\xE7\xE3o pertinente \xE0 defesa, al\xE9m do gasto da a\xE7\xE3o correspondente.\n\u2014 N\xE3o atravessa barreiras s\xF3lidas, n\xE3o permite passar por espa\xE7os fisicamente imposs\xEDveis e n\xE3o supera automaticamente t\xE9cnicas que atinjam toda a \xE1rea de destino.\n"
    },
    {
      "name": "Kanashibari no Jutsu",
      "rank": "D",
      "art": "Ninjutsu",
      "type": "Suplementar / Controle",
      "range": "8 metros.",
      "seals": "Tigre, com uma m\xE3o.",
      "cost": "Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",
      "cd": "",
      "requirements": "T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",
      "source": "Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",
      "description": "Limite de Uso: 2 vezes por combate.\nSelos: Tigre, com uma m\xE3o.\nAlcance: 8 metros.\nDescri\xE7\xE3o: Por meio de press\xE3o de chakra e inten\xE7\xE3o intimidat\xF3ria, o usu\xE1rio busca imobilizar o corpo de um ou mais advers\xE1rios, comprometendo temporariamente suas a\xE7\xF5es de movimento.\n\n\u2014 Pode afetar at\xE9 3 alvos simultaneamente, desde que cada um esteja dentro do alcance.\n\u2014 Aplica Paralisia durante 1 round sobre os alvos que n\xE3o resistirem \xE0 t\xE9cnica.\n\u2014 Somente poder\xE1 afetar personagens com Controle de Chakra inferior ao do aplicador ou com reserva m\xE1xima de CK inferior a 300.\n\u2014 Para cada 100 pontos completos de vantagem de CK m\xE1ximo que o aplicador possuir sobre um alvo, recebe +1 no modificador de aprisionamento contra aquele alvo. Vantagem parcial n\xE3o gera b\xF4nus.\n\u2014 Os testes de aplica\xE7\xE3o e resist\xEAncia seguem a regra geral de confronto entre t\xE9cnicas, com resultados resolvidos individualmente para cada alvo. A t\xE9cnica n\xE3o estabelece vit\xF3ria autom\xE1tica apenas pelo requisito de CK.\n"
    },
    {
      "name": "Genjutsu Kai",
      "rank": "\u2014",
      "art": "Ninjutsu",
      "type": "Suplementar",
      "range": "",
      "seals": "",
      "cost": "Aquisi\xE7\xE3o inicial gratuita. Uso: conforme a descri\xE7\xE3o e as regras gerais.",
      "cd": "",
      "requirements": "T\xE9cnica b\xE1sica inicial; respeitar as condi\xE7\xF5es individuais de uso.",
      "source": "Forma\xE7\xE3o inicial \u2014 https://nsc-rpg.forumeiros.com/t8-regra-aquisicao-de-jutsus",
      "description": "Limite de Uso: Ilimitado, respeitando custos, a\xE7\xF5es e demais condi\xE7\xF5es.\nDescri\xE7\xE3o: Procedimento de libera\xE7\xE3o de Genjutsu por interrup\xE7\xE3o ou reajuste do fluxo de chakra. Pode ser realizado pelo pr\xF3prio alvo, quando identifica que est\xE1 sob uma ilus\xE3o, ou por um aliado em condi\xE7\xF5es de prestar aux\xEDlio.\n\n\u2014 Segue integralmente as regras de Aplica\xE7\xE3o, Identifica\xE7\xE3o e Dissipa\xE7\xE3o estabelecidas no Sistema de Genjutsu.\n\u2014 A utiliza\xE7\xE3o consciente pelo pr\xF3prio alvo exige identifica\xE7\xE3o pr\xE9via da ilus\xE3o, salvo exce\xE7\xE3o expressa de uma habilidade espec\xEDfica.\n\u2014 O teste individual de dissipa\xE7\xE3o \xE9 realizado com Controle de Chakra + modificadores + 1D10 contra a dificuldade da ilus\xE3o.\n\u2014 O custo b\xE1sico em CK toma como refer\xEAncia o custo da t\xE9cnica a ser desfeita, aplicando os descontos de Controle de Chakra previstos no Sistema de Genjutsu.\n\u2014 O aux\xEDlio externo depende de contato ou alcance apropriado, da disponibilidade de uma a\xE7\xE3o e das condi\xE7\xF5es espec\xEDficas da ilus\xE3o; n\xE3o oferece liberta\xE7\xE3o autom\xE1tica de toda e qualquer t\xE9cnica.\n\u2014 Jinch\u016Brikis ou outras habilidades capazes de interromper o fluxo de chakra de maneira especial devem seguir suas regras pr\xF3prias.\n"
    }
  ];
  function startingJutsus() {
    return BASIC_JUTSUS.map((j) => ({ ...j }));
  }

  // rules.js
  var ATTRS = ["For\xE7a", "Destreza", "Constitui\xE7\xE3o", "Velocidade", "Percep\xE7\xE3o", "Intelig\xEAncia", "For\xE7a de Vontade", "Controle de Chakra", "Convic\xE7\xE3o", "Carisma"];
  var TALENTS = ["Ninjutsu", "Taijutsu", "Genjutsu"];
  var LEVELS = ["Ruim", "Normal", "Mediano", "Bom", "\xD3timo", "Excelente"];
  var CYCLES = { crystal: { name: "Gera\xE7\xE3o Crystal", age: [7, 9], level: 0, grade: "Estudante da Academia", attr: 6, talent: 1, status: 50, pv: 20, coins: 30, defects: 0, drops: 6 }, z: { name: "Gera\xE7\xE3o Z", age: [10, 14], level: 0, grade: "Genin", attr: 10, talent: 2, status: 200, pv: 40, coins: 50, defects: 2, drops: 4 }, alpha: { name: "Gera\xE7\xE3o Alpha", age: [17, 27], level: 2, grade: "Ch\u016Bnin", attr: 16, talent: 5, status: 300, pv: 100, coins: 0, defects: 8, drops: 0 }, exile: { name: "Exilados", age: [20, 120], level: 2, grade: "Sem gradua\xE7\xE3o ativa", attr: 16, talent: 5, status: 300, pv: 100, coins: 100, defects: 8, drops: 0 } };
  var VILLAGES = { konoha: { name: "Konohagakure", short: "Folha", symbol: "\u8449", image: "https://i.imgur.com/wuolCYG.jpeg", clans: ["Uchiha", "Uzumaki", "Senju", "Aburame", "Akimichi", "Yamanaka", "Hyuuga", "Nara", "Inuzuka", "Sarutobi"] }, kiri: { name: "Kirigakure", short: "N\xE9voa", symbol: "\u6C34", image: "https://i.imgur.com/hOfQ4do.jpeg", clans: ["Hoshigaki", "Chinoike", "Hozuki", "Momochi", "Yuki", "Kaguya"] }, suna: { name: "Sunagakure", short: "Areia", symbol: "\u98A8", image: "https://i.imgur.com/wJ3RfkF.jpeg", clans: ["Kogane", "Tetsumori", "Sunahara", "Dokugiri"] } };
  var VERTENTES = { "Estilo de Luta": 60, "Kenjutsu": 40, "Iaido": 80, "Rankanken": 40, "B\u014Djutsu": 40, "G\u014Dken": 40, "Shurikenjutsu": 80, "Kayakujutsu": 60, "Ky\u016Bjutsu": 40, "Tessenjutsu \u2014 Leque": 40, "Tessenjutsu \u2014 Gunbai": 40, "Kong\u014Dken": 80, "F\u016Binjutsu": 40, "Kuchiyose": 80, "Kekkaijutsu": 40, "Ch\u014Dj\u016B Giga": 30, "Kowarenai": 40, "Ky\u016Binjutsu": 40, "Tansakujutsu": 40, "Iry\u014Dninjutsu": 40, "Elemental": 40, "Dobra Elemental": 80, "Chakra Nagashi": 40, "Chakra Modo": 40, "Jik\u016Bkan": 80, "Armadilhas": 40, "Kuroi Kaminari": 40, "Ilusionista": 80, "Mateki": 40, "Marionetes": 80 };
  var COINS = [["Rato", 1, "nP5dKNp"], ["Coelho", 5, "uLnITIt"], ["Porco", 10, "mng2bnS"], ["Cobra", 20, "7FB9WoV"], ["Galo", 30, "LTORAnM"], ["Macaco", 40, "yJDf6ZD"], ["Drag\xE3o", 50, "yDk1QXr"]];
  function fresh() {
    return { version: 1, bonds: [], audit: [], autoBenefits: 0, willpowerAuto: 1, forumPost: 0, ryous: 0, inventory: [], name: "", age: 10, village: "konoha", theme: "konoha", customColor: "", cycle: "z", clan: "", path: "", affinities: "", archetype: "", prophecy: "", hidden: "", portrait: "", portraitIcon: "", heritage: "", heirVertente: "", quote: "", grade: "", attrs: Array(10).fill(0), talents: [0, 0, 0], status: [0, 0, 0, 0], alphaStatus: [0, 0, 0, 0], spent: [0, 0, 0, 0], fame: 0, internal: 50, external: 50, profession: "", skills: "", disciplines: "", defects: "", innates: [], purchased: [], flaws: [], vertentes: [], jutsus: startingJutsus(), history: "", notes: "", earned: 0, usedCoins: 0, coins: Array(7).fill(0), extraAttr: 0, extraTalent: 0, extraStatus: 0, extraPV: 0, bonus: [0, 0, 0, 0], approvedLevel: 0, rps: [0, 0, 0, 0, 0, 0], approvalNotes: "", dual: false };
  }
  var PURCHASED_STATUS = Object.freeze({ "Duro de Matar": [20, 0, 0, 0], "Sobrevivente": [20, 0, 0, 20], "Transcend\xEAncia": [0, 0, 0, 30] });

  // bbcode-v2.js
  var scalar = { name: "Nome", age: "Idade", village: "Vila (konoha / kiri / suna)", theme: "Tema (konoha / kiri / suna)", customColor: "Cor personalizada", cycle: "Ciclo (z / alpha / crystal / exile)", clan: "Cl\xE3", path: "Caminho", affinities: "Afinidades elementais", archetype: "Arqu\xE9tipo principal", prophecy: "Profecia", hidden: "Poder oculto", portrait: "URL do retrato", portraitIcon: "URL do \xEDcone do cabe\xE7alho", heritage: "Origem sem cl\xE3 (heir / vazio)", heirVertente: "Vertente gratuita de Herdeiro", quote: "Frase", grade: "Gradua\xE7\xE3o", fame: "Fama", internal: "Term\xF4metro interno", external: "Term\xF4metro externo", profession: "Profiss\xE3o", skills: "Per\xEDcias", disciplines: "Disciplinas \u2014 anota\xE7\xF5es", defects: "Defeitos \u2014 anota\xE7\xF5es", history: "Hist\xF3ria", notes: "Anota\xE7\xF5es", earned: "Talism\xE3s recebidos", usedCoins: "Talism\xE3s gastos", extraAttr: "Pontos extras de atributos", extraTalent: "Pontos extras de talentos", extraStatus: "Pontos extras de status", extraPV: "Pontos extras de vertentes", approvedLevel: "N\xEDvel aprovado (0 a 5)", approvalNotes: "Registros de aprova\xE7\xE3o", dual: "Conta dupla (sim / n\xE3o)", ryous: "Ryous", autoBenefits: "Benef\xEDcios iniciais aplicados", willpowerAuto: "MP autom\xE1tico por vontade (0 / 1)", forumPost: "Postagem vinculada" };
  var arrays = { alphaStatus: ["Status \u2014 benef\xEDcio Alpha", ["HP", "CK", "EN", "MP"]], attrs: ["Atributos", ATTRS], talents: ["Talentos", TALENTS], status: ["Status \u2014 distribui\xE7\xE3o base", ["HP", "CK", "EN", "MP"]], bonus: ["Status \u2014 b\xF4nus manuais", ["HP", "CK", "EN", "MP"]], spent: ["Status \u2014 gastos atuais", ["HP", "CK", "EN", "MP"]], coins: ["Invent\xE1rio de talism\xE3s", COINS.map((x) => x[0])], rps: ["RPs por n\xEDvel", LEVELS] };
  var records = { bonds: ["La\xE7o", { portrait: "Imagem / retrato", name: "Nome", bond: "La\xE7o", score: "Pontua\xE7\xE3o", compatible: "Compat\xEDvel (sim / n\xE3o)" }], inventory: ["Item", { id: "Identificador", name: "Nome", kind: "Categoria (basic / consumable / equipment / other)", quantity: "Quantidade total", carried: "Quantidade transportada", description: "Descri\xE7\xE3o", source: "Origem" }], innates: ["Disciplina inata", { name: "Nome", level: "N\xEDvel", origin: "Origem", notes: "Anota\xE7\xF5es", extra: "Extra (sim / n\xE3o)" }], purchased: ["Disciplina compr\xE1vel", { name: "Nome", level: "N\xEDvel", origin: "Origem", notes: "Anota\xE7\xF5es", extra: "Extra (sim / n\xE3o)" }], flaws: ["Defeito", { name: "Nome", level: "N\xEDvel", origin: "Origem", notes: "Anota\xE7\xF5es", extra: "Extra (sim / n\xE3o)" }], vertentes: ["Vertente", { name: "Nome", free: "Gratuita (sim / n\xE3o)", origin: "Origem da concess\xE3o" }], jutsus: ["Jutsu", { name: "Nome", rank: "Rank", art: "Arte", type: "Classe", range: "Alcance", seals: "Selos", cost: "Custo", cd: "CD", requirements: "Requisitos", source: "Origem", description: "Descri\xE7\xE3o" }], audit: ["Decis\xE3o da equipe", { id: "Identificador", request: "Solicita\xE7\xE3o", decision: "Decis\xE3o", reviewer: "Avaliador", time: "Data", note: "Parecer", proofs: "Comprovantes (lista JSON)", changes: "Altera\xE7\xF5es (lista JSON)" }] };
  var numeric = /* @__PURE__ */ new Set(["age", "fame", "internal", "external", "earned", "usedCoins", "extraAttr", "extraTalent", "extraStatus", "extraPV", "approvedLevel", "ryous", "autoBenefits", "willpowerAuto", "forumPost", "level", "quantity", "carried"]);
  var boolean = /* @__PURE__ */ new Set(["dual", "extra", "free", "compatible"]);
  var escape = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/\[/g, "&#91;").replace(/\]/g, "&#93;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r\n?/g, "\n");
  var unescape = (s) => s.replace(/&#91;/g, "[").replace(/&#93;/g, "]").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
  function value(key, v) {
    return boolean.has(key) ? v ? "sim" : "n\xE3o" : Array.isArray(v) ? JSON.stringify(v) : String(v ?? "");
  }
  function table(title, rows) {
    return "[b]" + title + "[/b]\n[table]\n[tr][td]Registro[/td][td]" + title + "[/td][/tr]\n" + rows.map(([k, v]) => "[tr][td]" + k + "[/td][td]" + escape(v) + "[/td][/tr]").join("\n") + "\n[/table]";
  }
  function writeBBCodeV2(s) {
    const out = ["[b]SC_FICHA_V2[/b]", "[i]Edite os valores da segunda coluna. Preserve os r\xF3tulos e os blocos de tabela. Para adicionar um item, disciplina, vertente ou jutsu, copie uma tabela inteira do mesmo tipo. Campos vazios s\xE3o permitidos; use sim/n\xE3o nas op\xE7\xF5es.[/i]", table("Ficha", Object.entries(scalar).map(([k, label]) => [label, value(k, s[k])]))];
    for (const [k, [title, labels]] of Object.entries(arrays)) out.push(table(title, labels.map((label, i) => [label, (s[k] || [0, 0, 0, 0])[i]])));
    out.push("[b]LA\xC7OS E AFINIDADES[/b]");
    for (const [k, [title, fields]] of Object.entries(records)) for (const row of k === "bonds" && !(s[k] || []).length ? [{ portrait: "", name: "", bond: "", score: 0, compatible: false }] : s[k] || []) out.push(table(title, Object.entries(fields).map(([f, label]) => [label, value(f, row[f])])));
    out.push("[b]FIM_SC_FICHA_V2[/b]");
    return out.join("\n\n");
  }
  function parseValue(key, text) {
    if (key === "score") {
      if (!/^[+−-]?\d+$/.test(text.trim())) throw Error("Pontua\xE7\xE3o de la\xE7o inv\xE1lida.");
      const score = Number(text.trim().replace("\u2212", "-"));
      if (!Number.isInteger(score) || score < -20 || score > 20) throw Error("A pontua\xE7\xE3o de cada la\xE7o deve ficar entre \u221220 e +20.");
      return score;
    }
    if (numeric.has(key)) {
      if (!/^\d+$/.test(text.trim()) || !Number.isSafeInteger(Number(text))) throw Error("Valor num\xE9rico inv\xE1lido: " + key);
      return Number(text);
    }
    if (boolean.has(key)) {
      if (!/^(sim|não|nao)$/i.test(text.trim())) throw Error("Use sim ou n\xE3o em " + key);
      return /^sim$/i.test(text.trim());
    }
    if (key === "proofs" || key === "changes") {
      let v;
      try {
        v = JSON.parse(text);
      } catch {
        throw Error("Lista JSON inv\xE1lida: " + key);
      }
      if (!Array.isArray(v) || v.some((x) => typeof x !== "string")) throw Error("Lista inv\xE1lida: " + key);
      return v;
    }
    return text;
  }
  function readBBCodeV2(input) {
    let tables;
    if (typeof input === "string") {
      if (input.length > 18e5) throw Error("Ficha muito grande.");
      const start = input.indexOf("[b]SC_FICHA_V2[/b]"), end = input.indexOf("[b]FIM_SC_FICHA_V2[/b]");
      if (start < 0 || end < start) throw Error("Marcadores V2 ausentes ou incompletos.");
      tables = [...input.slice(start, end).matchAll(/\[table(?:=[^\]]*)?\]([\s\S]*?)\[\/table\]/gi)].map((m) => [...m[1].matchAll(/\[tr\]\s*\[td(?:=[^\]]*)?\]([\s\S]*?)\[\/td\]\s*\[td(?:=[^\]]*)?\]([\s\S]*?)\[\/td\]\s*\[\/tr\]/gi)].map((r) => [unescape(r[1]), unescape(r[2])]));
    } else {
      if (!input?.textContent?.includes("SC_FICHA_V2") || !input.textContent.includes("FIM_SC_FICHA_V2")) throw Error("Marcadores V2 ausentes ou incompletos.");
      const text = (cell) => {
        const clone = cell.cloneNode(true);
        clone.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
        return clone.textContent.replace(/\r\n?/g, "\n");
      };
      tables = Array.from(input.querySelectorAll("table")).map((t) => Array.from(t.rows).filter((r) => r.closest("table") === t).map((r) => Array.from(r.cells).map(text)));
    }
    const s = { version: 1 };
    for (const key of Object.keys(records)) s[key] = [];
    const seen = /* @__PURE__ */ new Set();
    for (const rows of tables) {
      if (rows[0]?.[0]?.trim() !== "Registro") continue;
      const title = rows[0][1].trim(), map = /* @__PURE__ */ new Map();
      for (const row of rows.slice(1)) {
        if (row.length !== 2) throw Error("Tabela inv\xE1lida: " + title);
        const label = row[0].trim();
        if (map.has(label)) throw Error("Campo repetido: " + label);
        map.set(label, row[1]);
      }
      let fields, target;
      if (title === "Ficha") {
        fields = scalar;
        target = s;
      } else {
        const arr = Object.entries(arrays).find(([, v]) => v[0] === title);
        if (arr) {
          if (seen.has(title)) throw Error("Se\xE7\xE3o repetida: " + title);
          seen.add(title);
          s[arr[0]] = arr[1][1].map((label) => {
            if (!map.has(label)) throw Error("Campo ausente: " + label);
            return parseValue("quantity", map.get(label));
          });
          if (map.size !== arr[1][1].length) throw Error("Campo desconhecido em " + title);
          continue;
        }
        const record = Object.entries(records).find(([, v]) => v[0] === title);
        if (!record) throw Error("Registro desconhecido: " + title);
        fields = record[1][1];
        target = {};
        s[record[0]].push(target);
      }
      if (title === "Ficha") {
        if (seen.has(title)) throw Error("Ficha repetida.");
        seen.add(title);
      }
      for (const [key, label] of Object.entries(fields)) {
        if (!map.has(label)) {
          if (title === "Ficha" && ["portraitIcon", "heritage", "heirVertente"].includes(key) || title === "Vertente" && key === "origin") {
            target[key] = "";
            continue;
          }
          throw Error("Campo ausente: " + label);
        }
        target[key] = parseValue(key, map.get(label));
      }
      if ([...map.keys()].some((label) => !Object.values(fields).includes(label))) throw Error("Campo desconhecido em " + title);
    }
    for (const title of ["Ficha", ...Object.values(arrays).map((x) => x[0])]) if (title !== arrays.alphaStatus[0] && !seen.has(title)) throw Error("Se\xE7\xE3o ausente: " + title);
    return s;
  }

  // forum-records.js
  var RECORD_ORIGIN = "https://shinobi-chronicles-ficha-v2.diligentelf.chatgpt.site";
  var FORUM_SAFE_BYTES = 6e4;
  var forumBytes = (text) => new TextEncoder().encode(text.replace(/\r\n?|\n/g, "\r\n")).length;
  function forumStorageBytes(text) {
    const parsed = text.replace(/\[code(?:=[^\]]*)?\][\s\S]*?\[\/code\]/gi, "[code][/code]");
    const tags = parsed.match(/\[\/?[a-z][a-z0-9]*(?:[^\]\r\n]*)\]/gi) || [];
    const escaped = parsed.match(/[&<>"']/g) || [];
    return forumBytes(text) + tags.length * 16 + escaped.length * 5;
  }
  var digest = async (text) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))), (b) => b.toString(16).padStart(2, "0")).join("");
  async function storeForumRecord(kind, packed) {
    const hash = await digest(packed), url = RECORD_ORIGIN + "/api/forum-records/" + kind + "/" + hash;
    const response = await fetch(url, { method: "PUT", headers: { "Content-Type": "text/plain" }, body: packed, credentials: "omit" });
    if (!response.ok) throw Error("N\xE3o foi poss\xEDvel guardar os dados completos. Seu rascunho foi preservado; tente novamente antes de publicar.");
    const reference = "R2" + hash;
    if (await loadForumRecord(kind, reference) !== packed) throw Error("A confer\xEAncia dos dados guardados falhou. Nada foi preparado para envio.");
    return reference;
  }
  async function loadForumRecord(kind, reference) {
    if (!/^R2[a-f0-9]{64}$/.test(reference)) throw Error("Refer\xEAncia do registro inv\xE1lida ou incompleta.");
    const response = await fetch(RECORD_ORIGIN + "/api/forum-records/" + kind + "/" + reference.slice(2), { credentials: "omit" });
    if (!response.ok) throw Error("N\xE3o foi poss\xEDvel carregar os dados completos. Tente novamente; n\xE3o envie uma edi\xE7\xE3o incompleta.");
    const packed = await response.text();
    if (packed.length > 25e5 || await digest(packed) !== reference.slice(2)) throw Error("O registro est\xE1 incompleto ou sua integridade n\xE3o confere.");
    return packed;
  }
  async function compressRecord(value2) {
    const bytes = new Uint8Array(await new Response(new Blob([JSON.stringify(value2)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
    return btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(""));
  }

  // transport.js
  function cleanSheet(raw) {
    if (!raw || raw.version !== 1) throw Error("Ficha incompat\xEDvel");
    let s = fresh();
    for (let k of Object.keys(s)) {
      if (typeof s[k] === "string" && typeof raw[k] === "string") s[k] = raw[k].slice(0, 8e4);
      if (typeof s[k] === "number" && Number.isFinite(raw[k])) s[k] = Math.max(0, Math.floor(raw[k]));
    }
    s.heritage = s.heritage === "heir" ? "heir" : "";
    s.portraitIcon = s.portraitIcon.trim().replace(/^https:\/\/2img\.net\/i\.imgur\.com\//, "https://i.imgur.com/");
    if (s.portraitIcon) {
      let u;
      try {
        u = new URL(s.portraitIcon);
      } catch {
        throw Error("Informe uma URL HTTPS v\xE1lida para o \xEDcone do cabe\xE7alho.");
      }
      if (u.protocol !== "https:" || u.username || u.password) throw Error("Informe uma URL HTTPS v\xE1lida para o \xEDcone do cabe\xE7alho.");
      s.portraitIcon = u.href;
    }
    s.portrait = s.portrait.replace(/^https:\/\/2img\.net\/i\.imgur\.com\//, "https://i.imgur.com/");
    s.willpowerAuto = raw.willpowerAuto === 1 ? 1 : 0;
    if (!CYCLES[s.cycle] || !VILLAGES[s.village]) throw Error("Origem inv\xE1lida");
    if (!VILLAGES[s.theme]) s.theme = "konoha";
    s.customColor = /^#[0-9a-f]{6}$/i.test(s.customColor) ? s.customColor.toUpperCase() : "";
    s.approvedLevel = Math.min(5, s.approvedLevel);
    s.fame = Math.min(50, s.fame);
    s.internal = Math.min(100, s.internal);
    s.external = Math.min(100, s.external);
    s.dual = raw.dual === true;
    s.ryous = Math.min(999999999999, s.ryous);
    s.inventory = cleanInventory(raw.inventory);
    s.bonds = cleanBonds(raw.bonds);
    s.audit = (Array.isArray(raw.audit) ? raw.audit : []).filter((x) => x && typeof x === "object" && ["approved", "rejected", "correction"].includes(x.decision)).slice(-500).map((x) => ({ id: String(x.id || "").slice(0, 80), request: String(x.request || "").slice(0, 500), decision: x.decision, reviewer: String(x.reviewer || "").slice(0, 120), time: String(x.time || "").slice(0, 40), note: String(x.note || "").slice(0, 6e3), proofs: (Array.isArray(x.proofs) ? x.proofs : []).map(String).slice(0, 20), changes: (Array.isArray(x.changes) ? x.changes : []).map(String).slice(0, 60) }));
    for (let [k, len, max] of [["attrs", 10, Number.MAX_SAFE_INTEGER], ["talents", 3, 5], ["alphaStatus", 4, 1e6], ["status", 4, 1e6], ["spent", 4, 1e6], ["bonus", 4, 1e6], ["coins", 7, 1e6], ["rps", 6, 1e4]]) if (Array.isArray(raw[k]) && raw[k].length === len) s[k] = raw[k].map((x) => Math.min(max, Math.max(0, Math.floor(Number(x) || 0))));
    s.vertentes = (Array.isArray(raw.vertentes) ? raw.vertentes : []).filter((v) => v && Object.hasOwn(VERTENTES, v.name)).slice(0, 60).map((v) => ({ name: v.name, free: v.free === true, ...v.origin === "Cl\xE3 Sarutobi" ? { origin: v.origin } : {} }));
    s.jutsus = (Array.isArray(raw.jutsus) ? raw.jutsus : []).filter((x) => x && typeof x === "object").slice(0, 300).map((x) => {
      let j = {};
      for (let k of ["name", "art", "type", "range", "seals", "cost", "cd", "requirements", "source", "description"]) j[k] = String(x[k] || "").slice(0, 5e4);
      j.rank = ["E", "D", "C", "B", "A", "S", "\u2014"].includes(x.rank) ? x.rank : "E";
      return j;
    });
    for (let k of ["innates", "purchased", "flaws"]) s[k] = (Array.isArray(raw[k]) ? raw[k] : []).filter((x) => x && typeof x === "object").slice(0, 50).map((x) => ({ name: String(x.name || "").slice(0, 120), level: Math.max(1, Math.min(2, Number(x.level) || 1)), origin: String(x.origin || "").slice(0, 300), notes: String(x.notes || "").slice(0, 5e3), extra: x.extra === true }));
    return s;
  }
  function encodeSheet(s) {
    let bytes = new TextEncoder().encode(JSON.stringify(cleanSheet(s)));
    return btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(""));
  }
  function decodeSheet(s) {
    if (typeof s !== "string" || s.length > 18e5) throw Error("Ficha muito grande");
    return cleanSheet(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)))));
  }
  function forumCode(s) {
    return writeBBCodeV2(cleanSheet(s));
  }
  async function prepareForumSheet(raw) {
 const s=cleanSheet(raw),packed=await compressRecord(s),reference=await storeForumRecord('sheet',packed);
 return '[b]Ficha de '+s.name.replace(/[\[\]]/g,'').slice(0,200)+'[/b]\nFicha completa disponível no painel interativo. Alterações dependem da equipe.\n\n[code]SC_FICHA_V1:'+reference+'[/code]';
}
  async function readForumSheet(input) {
    const text = typeof input === "string" ? input : input?.textContent || "";
    if (text.includes("SC_FICHA_V2")) return cleanSheet(readBBCodeV2(input));
    const match = text.match(/SC_FICHA_V1:([A-Za-z0-9+/=]+)/);
    if (!match) throw Error("Ficha V1 ou V2 n\xE3o encontrada.");
    if (match[1].startsWith("R2")) return readForumSheet("SC_FICHA_V1:" + await loadForumRecord("sheet", match[1]));
    if (!match[1].startsWith("H4sI")) return decodeSheet(match[1]);
    const bytes = Uint8Array.from(atob(match[1]), (c) => c.charCodeAt(0));
    const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")).getReader();
    let length = 0, parts = [], decoder = new TextDecoder();
    for (; ; ) {
      const { value: value2, done } = await reader.read();
      if (done) break;
      length += value2.length;
      if (length > 135e4) {
        await reader.cancel();
        throw Error("Ficha muito grande.");
      }
      parts.push(decoder.decode(value2, { stream: true }));
    }
    return cleanSheet(JSON.parse(parts.join("") + decoder.decode()));
  }

  // forum-draft-edit.js
  init_draft_edit_model();
  if (location.origin === FORUM_ORIGIN) {
    let editorForm2 = function(doc, post) {
      const editor = doc.querySelector('textarea[name="message"]'), form = editor?.closest("form");
      if (!form || Number(form.querySelector('[name="p"]')?.value) !== post || form.querySelector('[name="mode"]')?.value !== "editpost") throw Error("A edi\xE7\xE3o desta postagem n\xE3o est\xE1 dispon\xEDvel para esta conta.");
      return { editor, form, subject: form.querySelector('[name="subject"]') };
    }, notice2 = function(message) {
      let el = document.getElementById("sc-draft-edit-notice");
      if (!el) {
        el = document.createElement("p");
        el.id = "sc-draft-edit-notice";
        el.setAttribute("role", "status");
        el.style.cssText = "padding:16px;margin:12px 0;border:1px solid #98ac88;border-radius:10px;background:var(--sc-paper,#f5f8ef);color:var(--sc-ink,#334433);font:13px/1.6 Arial";
        (document.querySelector('textarea[name="message"]')?.closest("form") || document.querySelector("#main-content") || document.body).prepend(el);
      }
      el.textContent = message;
      return el;
    }, mountTopic2 = function() {
      const root = document.querySelector(".post-entry"), post = postNumber(root);
      if (!post || !draftTopicInfo(document, post)) return;
      const container = root.closest(".post");
      for (const request of container.querySelectorAll('a[href*="sc-propose="]')) {
        request.textContent = "Continuar cria\xE7\xE3o \u2197";
        request.href = "/post?p=" + post + "&mode=editpost";
        request.removeAttribute("target");
      }
      for (const a of container.querySelectorAll('a[href*="mode=editpost"]')) {
        const url = new URL(a.getAttribute("href"), FORUM_ORIGIN);
        if (Number(url.searchParams.get("p")) !== post || a.dataset.scDraftEdit) continue;
        a.dataset.scDraftEdit = "1";
        a.title = "Editar ficha em cria\xE7\xE3o no criador";
        a.addEventListener("click", async (ev) => {
          if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || ev.button) return;
          ev.preventDefault();
          if (a.dataset.scDraftBusy) return;
          a.dataset.scDraftBusy = "1";
          try {
            await openCreator(a.href);
          } catch (err) {
            alert(err.message);
          } finally {
            delete a.dataset.scDraftBusy;
          }
        });
      }
    };
    editorForm = editorForm2, notice = notice2, mountTopic = mountTopic2;
    const readDocument = async (url) => {
      const response = await fetch(url, { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) throw Error("N\xE3o foi poss\xEDvel conferir a ficha no f\xF3rum. Tente novamente.");
      return new DOMParser().parseFromString(await response.text(), "text/html");
    };
    async function resolvePostTopic(post) {
      const response = await fetch("/viewtopic?p=" + post, { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) throw Error("N\xE3o foi poss\xEDvel localizar o t\xF3pico desta postagem. Tente novamente.");
      const doc = new DOMParser().parseFromString(await response.text(), "text/html"), url = canonicalTopicURL(response.url) || canonicalTopicURL(doc.querySelector('link[rel="canonical"]')?.getAttribute("href"));
      if (!url) throw Error("O f\xF3rum n\xE3o retornou o t\xF3pico desta postagem. Tente abrir a edi\xE7\xE3o novamente pelo t\xF3pico.");
      return { url, doc };
    }
    async function verifyTopic(url, post, documentSource = null) {
      const doc = documentSource || await readDocument(url), info = draftTopicInfo(doc, post);
      if (!info) throw Error("Esta ficha j\xE1 foi aprovada ou n\xE3o est\xE1 identificada como em cria\xE7\xE3o. Use Solicitar atualiza\xE7\xE3o para fichas oficiais.");
      const id = new URL(url).pathname.match(/^\/t(\d+)/)[1], pages = [...new Set([...doc.querySelectorAll("a[href]")].map((a) => new URL(a.getAttribute("href"), FORUM_ORIGIN)).filter((u) => u.origin === FORUM_ORIGIN && new RegExp("^/t" + id + "p\\d+-").test(u.pathname)).map((u) => u.origin + u.pathname))];
      if (pages.length > 10) throw Error("N\xE3o foi poss\xEDvel conferir todas as p\xE1ginas de avalia\xE7\xE3o. Abra a edi\xE7\xE3o nativa para continuar.");
      const { hasApprovalReply: hasApprovalReply2 } = await Promise.resolve().then(() => (init_draft_edit_model(), draft_edit_model_exports));
      for (const next of pages) {
        const page = await readDocument(next);
        if (hasApprovalReply2(page) || [...page.querySelectorAll(".post-entry")].some((x) => /^\s*(?:ficha\s+)?aprovad[oa]\b/i.test(x.textContent))) throw Error("A ficha possui aprova\xE7\xE3o da equipe. Use Solicitar atualiza\xE7\xE3o.");
      }
      return { doc, info };
    }
    async function openCreator(editHref) {
      const url = new URL(editHref, FORUM_ORIGIN), post = Number(url.searchParams.get("p"));
      if (url.origin !== FORUM_ORIGIN || url.pathname !== "/post" || url.searchParams.get("mode") !== "editpost" || !Number.isSafeInteger(post) || post < 1) throw Error("Postagem inv\xE1lida.");
      const doc = await readDocument(url.href), { editor, subject } = editorForm2(doc, post);
      if (!isDraftTitle(subject?.value)) throw Error("O t\xEDtulo da ficha n\xE3o indica cria\xE7\xE3o ou avalia\xE7\xE3o. Use a edi\xE7\xE3o nativa ou Solicitar atualiza\xE7\xE3o.");
      const resolved = await resolvePostTopic(post), topic = resolved.url;
      await verifyTopic(topic, post, resolved.doc);
      const sheet = cleanSheet(await readForumSheet(editor.value));
      if (sheet.audit.some((x) => x.decision === "approved")) throw Error("A ficha j\xE1 tem altera\xE7\xF5es oficiais aprovadas. Use Solicitar atualiza\xE7\xE3o.");
      sheet.forumPost = post;
      const context = { version: 1, post, topicUrl: topic, subject: subject.value, revision: await draftRevision(sheet, post) }, creator = new URL("/", CREATOR_ORIGIN);
      creator.hash = new URLSearchParams({ "sc-draft-edit": encodeSheet(sheet), "sc-draft-context": JSON.stringify(context) }).toString();
      location.assign(creator.href);
    }
    async function receive() {
      const hash = new URLSearchParams(location.hash.slice(1));
      if (!hash.has("sc-draft-return")) return false;
      const message = notice2("Conferindo a postagem original antes de preparar as altera\xE7\xF5es\u2026");
      try {
        const context = parseDraftContext(hash.get("sc-draft-context")), params = new URLSearchParams(location.search);
        if (location.pathname !== "/post" || params.get("mode") !== "editpost" || Number(params.get("p")) !== context.post) throw Error("O destino n\xE3o corresponde \xE0 postagem original.");
        const { editor, subject } = editorForm2(document, context.post);
        if (!isDraftTitle(subject?.value)) throw Error("O estado da ficha mudou. Reabra a edi\xE7\xE3o pelo t\xF3pico.");
        await verifyTopic(context.topicUrl, context.post);
        const current = cleanSheet(await readForumSheet(editor.value));
        if (current.audit.some((x) => x.decision === "approved") || await draftRevision(current, context.post) !== context.revision) throw Error("A ficha foi alterada desde que voc\xEA abriu o criador. Reabra a edi\xE7\xE3o pelo t\xF3pico para preservar a vers\xE3o mais recente. Seu rascunho permanece salvo no criador.");
        const state = decodeSheet(hash.get("sc-draft-return"));
        if (state.forumPost !== context.post) throw Error("A ficha recebida pertence a outra postagem.");
        state.audit = current.audit;
        const code = await prepareForumSheet(state);
        const instance = window.jQuery?.fn?.sceditor ? window.jQuery(editor).sceditor("instance") : null;
        if (instance) {
          if (!instance.sourceMode()) instance.sourceMode(true);
          instance.val(code, false);
        }
        editor.value = code;
        editor.dispatchEvent(new Event("input", { bubbles: true }));
        editor.dispatchEvent(new Event("change", { bubbles: true }));
        message.textContent = "Altera\xE7\xF5es preparadas na postagem original. O t\xEDtulo e o t\xF3pico foram mantidos. Revise, use Pr\xE9-visualizar e clique em Enviar para salvar.";
        history.replaceState(null, "", location.pathname + location.search);
      } catch (err) {
        message.textContent = err.message;
      }
      return true;
    }
    async function boot() {
      if (await receive()) return;
      mountTopic2();
      if (location.pathname === "/post") {
        const params = new URLSearchParams(location.search), subject = document.querySelector('[name="subject"]');
        if (params.get("mode") === "editpost" && isDraftTitle(subject?.value) && !document.getElementById("sc-draft-open-creator")) {
          const button = document.createElement("button");
          button.id = "sc-draft-open-creator";
          button.type = "button";
          button.textContent = "Editar esta ficha no criador \u2197";
          button.addEventListener("click", async () => {
            button.disabled = true;
            try {
              await openCreator(location.href);
            } catch (err) {
              notice2(err.message);
              button.disabled = false;
            }
          });
          notice2("Esta ficha ainda est\xE1 em cria\xE7\xE3o. Voc\xEA pode continuar pelo criador ou editar o BBCode abaixo.").append(document.createElement("br"), button);
        }
      }
    }
    const ready = () => {
      boot().catch((err) => notice2(err.message));
      let count = 0;
      const timer = setInterval(() => {
        mountTopic2();
        if (++count >= 20) clearInterval(timer);
      }, 700);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
    else ready();
  }
  var editorForm;
  var notice;
  var mountTopic;
})();

/* SC_DRAFT_EDIT_END */

/* Preparar a ficha antes das validações de tamanho do editor nativo. */
(function(){
 'use strict';
 if(location.hostname!=='nsc-rpg.forumeiros.com'||location.pathname!=='/post'||window.scPostTransportV3)return;
 window.scPostTransportV3=true;
 function setup(){
  const editor=document.querySelector('textarea[name="message"]'),form=editor?.closest('form');
  if(!editor||!form)return;
  let busy=false,pass=false;
  const isSheet=text=>text.includes('[b]SC_FICHA_V2[/b]')&&text.includes('[b]FIM_SC_FICHA_V2[/b]');
  const instance=()=>window.jQuery?.fn?.sceditor?window.jQuery(editor).sceditor('instance'):null;
  function read(){
   // updateOriginal() já aciona validações do editor. Ler primeiro a fonte visível.
   const source=form.querySelector('.sceditor-container > textarea');
   if(source?.getClientRects().length)return source.value;
   const sc=instance();return sc?sc.val():editor.value;
  }
  function write(text){
   const sc=instance();if(sc){if(!sc.sourceMode())sc.sourceMode(true);sc.val(text);sc.updateOriginal()}
   editor.value=text;
   const source=form.querySelector('.sceditor-container > textarea');if(source)source.value=text;
   editor.dispatchEvent(new Event('input',{bubbles:true}));editor.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function notice(text,error=false){
   let node=document.getElementById('sc-sheet-length-notice');
   if(!node){node=document.createElement('p');node.id='sc-sheet-length-notice';node.style.cssText='padding:14px 18px;border:1px solid currentColor;border-radius:10px;line-height:1.6';form.prepend(node)}
   node.textContent=text;node.setAttribute('role',error?'alert':'status');
  }
  async function prepare(raw,submitter){
   if(busy)return;busy=true;notice('Guardando e conferindo sua ficha completa antes da pré-visualização ou envio…');
   try{
    let api=window.ShinobiV2;
    for(let attempts=0;!api?.prepareForumSheet&&attempts<80;attempts++){await new Promise(resolve=>setTimeout(resolve,250));api=window.ShinobiV2}
    if(!api?.prepareForumSheet)throw Error('O painel da ficha ainda não carregou. Seu texto permanece no editor; tente novamente.');
    const start=raw.indexOf('[b]SC_FICHA_V2[/b]'),end=raw.indexOf('[b]FIM_SC_FICHA_V2[/b]')+'[b]FIM_SC_FICHA_V2[/b]'.length;
    const state=await api.readForumSheet(raw.slice(start,end)),packed=await api.prepareForumSheet(state);
    const restored=await api.readForumSheet(packed);
    if(JSON.stringify(restored)!==JSON.stringify(state))throw Error('A conferência da ficha falhou. O texto original foi preservado.');
    const result=raw.slice(0,start)+packed+raw.slice(end);
    if(new TextEncoder().encode(result).length>12000)throw Error('Há muito texto fora dos campos da ficha. Coloque a narrativa no campo História; seu texto foi preservado.');
    if(read()!==raw)throw Error('O texto mudou durante a preparação. Clique novamente para usar a versão atual.');
    write(result);notice('Ficha completa guardada e conferida. Preparando o editor do fórum…');
    pass=true;form.requestSubmit(submitter||undefined);
   }catch(error){pass=false;notice(error.message,true)}finally{busy=false}
  }
  // A captura na janela ocorre antes dos validadores ligados ao formulário/botão.
  window.addEventListener('click',event=>{
   const button=event.target.closest?.('input[type="submit"],button[type="submit"]');
   if(!button||button.form!==form||pass)return;
   const raw=read();if(!isSheet(raw))return;
   event.preventDefault();event.stopImmediatePropagation();void prepare(raw,button);
  },true);
  window.addEventListener('submit',event=>{
   if(event.target!==form)return;
   if(pass){pass=false;return}
   const raw=read();if(!isSheet(raw))return;
   event.preventDefault();event.stopImmediatePropagation();void prepare(raw,event.submitter);
  },true);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
