(function(){
  'use strict';
  let notice, timer;
  function notify(text, action){
    if(!notice){
      notice=document.createElement('aside');notice.className='everyday-notice';
      notice.innerHTML='<span role="status" aria-live="polite"></span><button type="button" data-undo>Deshacer</button><button type="button" data-close aria-label="Cerrar aviso">×</button>';
      notice.querySelector('[data-close]').onclick=()=>notice.hidden=true;
    }
    (document.querySelector('dialog[open]')||document.body).append(notice);
    notice.querySelector('span').textContent=text;
    const button=notice.querySelector('[data-undo]');button.hidden=!action;button.onclick=action||null;
    notice.hidden=false;clearTimeout(timer);
    if(!action)timer=setTimeout(()=>notice.hidden=true,4500);
  }
  // Restore only the last edit, within the same account, without overwriting later edits.
  function undo(key,before,after,refresh){
    const owner=window.UrbanaState.scope;
    return ()=>{
      if(owner!==window.UrbanaState.scope||window.UrbanaState.getItem(key)!==after){notify('Hay cambios posteriores. Conservamos tu versión actual.');return;}
      try{before===null?UrbanaState.removeItem(key):UrbanaState.setItem(key,before);refresh?.();notify('Cambio deshecho.');}
      catch(_){notify('No pudimos recuperar el cambio. Volvé a intentarlo.');}
    };
  }
  window.UrbanaEveryday={notify,undo};
})();
