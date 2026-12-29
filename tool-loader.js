(function(){
  let loading;
  function load(src){
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script'); script.src=src;
      script.onload=resolve;
      script.onerror=()=>{script.remove();reject(new Error('No se pudo cargar '+src));};
      document.body.append(script);
    });
  }
  async function ensure(){
    if(!loading) loading=(async()=>{
      if(!window.loadUrbanaComisionesData) await load('/script-comisiones.js?v=verano3');
      await load('/script-planificador.js?v=verano3');
    })().catch(error=>{loading=null;throw error;});
    return loading;
  }
  ['openPlanificador','toggleScheduleSidebar'].forEach(name=>{
    const stub=async function(...args){
      try{
        await ensure();
        if(window[name]===stub) throw new Error('Herramienta no disponible');
        return window[name](...args);
      }catch(_){
        alert('No pudimos abrir esta herramienta. Revisá tu conexión y volvé a intentarlo.');
      }
    };
    window[name]=stub;
  });
  window.ensureUrbanaTools=ensure;
  setTimeout(()=>ensure().catch(()=>{}),4000);
})();
