import {derive,sum,LEVELS} from './rules.js';
export function progressionBudgets(base,draft){
 const official=derive(base),requested=derive(draft,{previewLevel:true}),previous=derive({...draft,approvedLevel:official.level},{previewLevel:true});
 return {officialLevel:official.level,requestedLevel:requested.level,attr:{gain:requested.attr-previous.attr,total:requested.attr,remaining:requested.attr-sum(draft.attrs)},talent:{gain:requested.talent-previous.talent,total:requested.talent,remaining:requested.talent-sum(draft.talents)},pv:{gain:requested.pv-previous.pv,total:requested.pv,remaining:requested.pv-requested.pvSpent}};
}
export function setupProgressionAllocations({after,read,base}){
 const root=document.createElement('div');root.id='updateLevelAllocations';root.className='level-allocation-preview';after.after(root);
 return ()=>{const info=progressionBudgets(base,read());root.hidden=info.requestedLevel<=info.officialLevel;if(root.hidden){root.replaceChildren();return;}
  root.innerHTML='<h4>Distribua os pontos da evolução</h4><p>Prévia de '+LEVELS[info.officialLevel]+' para '+LEVELS[info.requestedLevel]+'. A distribuição faz parte deste mesmo pedido.</p><div class="grid three">'+[['attr','atributos','Atributos','Distribuir atributos'],['talent','desenvolvimento','Talentos','Distribuir talentos'],['pv','arsenal','Pontos de vertente','Escolher vertentes']].map(([key,section,label,action])=>{const item=info[key];return '<div class="level-allocation-card" data-level-budget="'+key+'"><strong>+'+item.gain+' '+label+'</strong><p>'+item.remaining+' disponíveis de '+item.total+' no total</p><button type="button" class="quiet" data-update-section="'+section+'">'+action+' →</button></div>';}).join('')+'</div>';
 };
}
