export const ALPHA_STATUS_TOTAL=400;
export const ALPHA_STATUS_CAP=200;
export function alphaStatusPoints(s,index){return s.cycle==='alpha'?Number(s.alphaStatus?.[index]||0):0;}
export function alphaStatusProblems(s){
 const points=s.alphaStatus||[0,0,0,0],total=points.reduce((n,v)=>n+v,0),out=[];
 if(points.some(v=>!Number.isInteger(v)||v<0||v>ALPHA_STATUS_CAP))out.push('Geração Alpha: máximo de 200 pontos adicionais em cada Status.');
 if(total>ALPHA_STATUS_TOTAL)out.push('Geração Alpha: máximo de 400 pontos adicionais de Status no total.');
 if(s.cycle!=='alpha'&&total)out.push('Os 400 pontos adicionais de Status são exclusivos da Geração Alpha.');
 return out;
}
export function allocateAlphaStatus(s,index,value){
 if(!Number.isInteger(index)||index<0||index>3)throw Error('Status inválido.');
 s.alphaStatus||=[0,0,0,0];
 const other=s.alphaStatus.reduce((n,v,i)=>n+(i===index?0:v),0);
 s.alphaStatus[index]=s.cycle==='alpha'?Math.max(0,Math.min(ALPHA_STATUS_CAP,ALPHA_STATUS_TOTAL-other,Math.floor(Number(value)||0))):0;
 return s.alphaStatus[index];
}
