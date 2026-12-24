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
