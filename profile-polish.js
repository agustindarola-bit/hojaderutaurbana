(function(){
  'use strict';
  function init(){
    const host=document.querySelector('.perfil-container');if(!host)return;
    const header=host.querySelector('.perfil-encabezado');
    const intro=document.createElement('section');intro.className='profile-overview';intro.setAttribute('aria-label','Resumen de tu carrera');
    intro.innerHTML='<p class="profile-eyebrow">TU RECORRIDO EN SOCIALES</p><h2>Todo listo para tu próxima cursada</h2><p>Tu avance, tus horarios y los próximos pasos, en un solo lugar.</p><div class="profile-stats"></div><nav class="profile-shortcuts" aria-label="Herramientas de tu carrera"></nav>';
    header.after(intro);
    document.getElementById('donde-curso').querySelector('h2').textContent='Tu semana de cursada';
    // Personal data remains available after the study tools.
    host.append(document.getElementById('datos-personales'));
    const status=document.createElement('p');status.className='profile-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');header.after(status);
    window.UrbanaProfileNotice=text=>{status.textContent=text;};
    let current=UrbanaState.getItem('hdr_last_career')||'cp';
    function render(){
      const keys=Object.fromEntries(UrbanaState.keys.map(k=>[k,UrbanaState.getItem(k)]));
      const c=UrbanaAcademic.careers[current]?current:'cp',progress=UrbanaAcademic.fromStored(c,keys);
      const blocks=UrbanaAccountTools.blocks(keys.selectedComisiones).filter(b=>b.carrera===c);
      const totals=UrbanaSchedule.totals(blocks);
      const board=UrbanaAccountTools.parse(keys[c==='cp'?'hdr_roadmap_board':c==='rt'?'hdr_rt_roadmap_board':'hdr_comu_roadmap_board'],{});
      const count=Object.values(board).filter(x=>Array.isArray(x)&&x.length).length;
      const stats=[['Materias aprobadas',progress.aprobadasCount+' / '+progress.total],['Esta semana',totals.hours.toLocaleString('es-AR')+' h'],['Cuatrimestres planificados',String(count)]];
      const statsHost=intro.querySelector('.profile-stats');statsHost.replaceChildren();
      stats.forEach(([label,value])=>{const card=document.createElement('div'),strong=document.createElement('strong'),small=document.createElement('span');strong.textContent=value;small.textContent=label;card.append(strong,small);statsHost.append(card);});
      const nav=intro.querySelector('nav');nav.replaceChildren();
      [['progreso','Actualizar aprobadas'],['planificador','Editar mi horario'],['roadmap','Organizar mi carrera']].forEach(([tool,text])=>{const a=document.createElement('a');a.href=UrbanaNavigation.toolURL(c,tool);a.textContent=text+' →';nav.append(a);});
      host.querySelectorAll('.profile-tool-link').forEach(a=>a.href=UrbanaNavigation.toolURL(c,a.dataset.tool));
    }
    const progressLink=document.createElement('a');progressLink.className='perfil-acceso-rapido profile-tool-link';progressLink.dataset.tool='progreso';progressLink.textContent='Actualizar materias aprobadas →';document.getElementById('progreso').append(progressLink);
    window.addEventListener('urbanaProfileReady',e=>{if(UrbanaAcademic.careers[e.detail?.career])current=e.detail.career;render();});
    window.addEventListener('urbanaStateChanged',render);render();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
