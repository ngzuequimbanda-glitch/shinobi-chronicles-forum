(function(){
 'use strict';
 const root=document.querySelector('#sc-modern-app')||document.body;
 const header=root.querySelector('.site-header');if(!header||header.querySelector('.appearance-picker'))return;
 const themes={tobirama:{label:'Tobirama · Azul',image:'https://ngzuequimbanda-glitch.github.io/shinobi-chronicles-forum/skin/images/personagem-regras.png'},kimimaro:{label:'Kimimaro · Violeta',image:'https://i.imgur.com/2vcMhvy.png'},sasori:{label:'Sasori · Carmesim',image:'https://i.imgur.com/AaBlKla.png'}};
 const key='sc-modern-character-theme-v1';
 const label=document.createElement('label');label.className='appearance-picker';
 const caption=document.createElement('span');caption.textContent='Aparência';
 const select=document.createElement('select');select.setAttribute('aria-label','Escolher skin');
 for(const [value,theme] of Object.entries(themes)){const option=document.createElement('option');option.value=value;option.textContent=theme.label;select.append(option)}
 label.append(caption,select);header.insertBefore(label,header.querySelector('.account'));
 function apply(value){const theme=themes[value]||themes.kimimaro;value=themes[value]?value:'kimimaro';document.documentElement.dataset.scModernTheme=value;select.value=value;
  root.querySelectorAll('.stage-character').forEach(image=>{image.src=theme.image;image.alt=value==='tobirama'?'Tobirama e os lobos':value==='kimimaro'?'Kimimaro':'Sasori e suas marionetes';image.removeAttribute('width');image.removeAttribute('height')});
  try{localStorage.setItem(key,value)}catch(_){}
 }
 select.addEventListener('change',()=>apply(select.value));let saved='tobirama';try{saved=localStorage.getItem(key)||saved}catch(_){}apply(saved);
})();
