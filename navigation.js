(function(root,factory){
  if(typeof module === 'object' && module.exports) module.exports=factory();
  else root.UrbanaNavigation=factory();
})(typeof window === 'undefined' ? globalThis : window,function(){
  const paths={cp:'ciencia-politica',comu:'comunicacion',rt:'relaciones-del-trabajo'};
  const tools=['progreso','roadmap','planificador','horario','correlatividades'];
  function toolURL(career,tool){
    return '/'+(paths[career] || paths.cp)+'#'+(tools.includes(tool)?tool:'progreso');
  }
  function resolve(location,saved,initialCareer,initialId,catalogs){
    const clean=value=>value.replace(/^\/?#?\/?/,'').replace(/(?:^|\/)index\.html$/,'').replace(/\/+$/,'');
    const hash=clean(location.hash || '');
    const tool=tools.includes(hash)?hash:null;
    const route=tool?clean(location.pathname):hash || clean(location.pathname);
    const parts=route.split('/');
    let career=Object.keys(paths).find(key=>paths[key]===parts[0]);
    if(parts[0]==='rt') career='rt';
    let id=career?(parts[1] || initialId):route || initialId;
    if(!career && id) career=Object.keys(paths).find(key=>(catalogs[key] || []).some(item=>item.id===id));
    if(!career) career=!route?(paths[initialCareer]?initialCareer:paths[saved]?saved:'cp'):'cp';
    if(!(catalogs[career] || []).some(item=>item.id===id)) id=null;
    return {career,id,tool};
  }
  return {toolURL,resolve};
});
