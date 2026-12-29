(function(){
'use strict';
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lastMovedId=null;
function settings({career,data,approved,board}){return new Promise(resolve=>{
 const opener=document.activeElement,dialog=document.createElement('dialog');dialog.className='ux-confirm roadmap-settings';dialog.setAttribute('aria-labelledby','roadmap-settings-title');
 dialog.innerHTML='<form><h2 id="roadmap-settings-title">Autocompletar mi carrera</h2><p>Armá una propuesta a partir de tus materias aprobadas. El plan comienza después del CBC.</p><label>Materias por cuatrimestre<input name="load" type="number" min="1" max="10" step="1" value="3" required></label><label>Qué querés hacer<select name="mode"><option value="complete">Completar mi tablero actual</option><option value="new">Generar un plan nuevo</option></select></label><div class="roadmap-choices"></div><p class="roadmap-choice-error" role="alert"></p><p class="roadmap-settings-note"></p><div class="roadmap-settings-actions"><button type="button" data-cancel>Cancelar</button><button type="submit" data-generate>Generar plan</button></div></form>';
 const groups=career==='comu'?[{area:'cs-sociales',cap:3,title:'Ciencias Sociales: elegí 3'},{area:'problematicas',cap:2,title:'Área Problemática: elegí 2'}]:[];
 function choices(){
  const locked=new Set([...approved,...(dialog.querySelector('[name=mode]').value==='complete'?Object.values(board).flat():[])].map(String));
  dialog.querySelector('.roadmap-choices').innerHTML=groups.map(g=>'<fieldset><legend>'+g.title+'</legend>'+data.filter(m=>m.area===g.area).map(m=>'<label class="roadmap-check"><input type="checkbox" name="'+g.area+'" value="'+escape(m.id)+'" '+(locked.has(String(m.id))?'checked disabled':'')+'>'+escape(m.nombre)+'</label>').join('')+'</fieldset>').join('');
  if(career==='comu'){
   const levels=['c-idioma_1','c-idioma_2','c-idioma_3'].some(id=>locked.has(id)),free=locked.has('c-idioma_libre');
   dialog.querySelector('.roadmap-choices').insertAdjacentHTML('beforeend','<label>Idioma<select name="language" '+(levels||free?'disabled':'')+'><option value="levels" '+(!free?'selected':'')+'>Cursar los tres niveles</option><option value="free" '+(free?'selected':'')+'>Examen libre de idioma</option></select></label>');
  }
  dialog.querySelector('.roadmap-settings-note').textContent=career==='rt'?'Las optativas se eligen aparte: su requisito vigente debe confirmarse. Las horas de RT son estimadas.':'La propuesta respeta las correlatividades cargadas. Revisá la oferta del cuatrimestre antes de inscribirte.';
  if(career==='comu')dialog.querySelector('.roadmap-settings-note').textContent='Priorizamos las materias iniciales y los talleres; después combinamos las áreas. PP1 se agrega al cumplir sus requisitos y no ocupa un cupo de materia. Revisá la oferta antes de inscribirte.';
  if(dialog.querySelector('[name=mode]').value==='new')dialog.querySelector('.roadmap-settings-note').textContent='Se reemplazará el tablero actual. Tus materias aprobadas se conservarán. '+dialog.querySelector('.roadmap-settings-note').textContent;
 }
 choices();dialog.querySelector('[name=mode]').onchange=choices;
 function finish(value){dialog.close();dialog.remove();if(opener?.isConnected)opener.focus({preventScroll:true});resolve(value);}
 dialog.querySelector('[data-cancel]').onclick=()=>finish(null);dialog.addEventListener('cancel',e=>{e.preventDefault();finish(null);});
 dialog.querySelector('form').onsubmit=e=>{
  e.preventDefault();if(!e.target.reportValidity())return;let selected=[];
  for(const g of groups){const checked=[...dialog.querySelectorAll('input[name="'+g.area+'"]:checked')];const fixed=checked.filter(x=>x.disabled).length;
   if(checked.length!==Math.max(g.cap,fixed)){dialog.querySelector('.roadmap-choice-error').textContent='Revisá '+g.title.toLowerCase()+'. Las materias ya aprobadas o ubicadas cuentan dentro de la elección.';return;}
   selected.push(...checked.map(x=>x.value));
  }
  finish({load:Number(dialog.querySelector('[name=load]').value),mode:dialog.querySelector('[name=mode]').value,selected,language:dialog.querySelector('[name=language]')?.value});
 };
 document.body.append(dialog);dialog.showModal();dialog.querySelector('input').focus();
});}
function card(div,m,board,max,move){
 div.dataset.subjectId=String(m.id);div.querySelector('.roadmap-card-title').textContent=m.id==='c-pp1'?'Acreditación de Práctica Pre-Profesional I':m.nombre||m.alias;div.title=m.nombre||m.alias;
 const placed=Object.values(board).some(ids=>ids.map(String).includes(String(m.id))),actions=document.createElement('div');actions.className='roadmap-card-actions';
 const select=document.createElement('select');select.setAttribute('aria-label',(placed?'Mover ':'Ubicar ')+(m.nombre||m.alias));
 select.innerHTML='<option value="">'+(placed?'Mover a…':'Ubicar en…')+'</option>'+Array.from({length:max},(_,i)=>'<option value="cuatri-'+(i+1)+'">Cuatrimestre '+(i+1)+'</option>').join('')+(placed?'<option value="pending">Volver a pendientes</option>':'');
 actions.onclick=e=>e.stopPropagation();select.onchange=()=>{if(select.value){const keys=['hdr_roadmap_board','hdr_comu_roadmap_board','hdr_rt_roadmap_board'];const before=keys.map(k=>UrbanaState.getItem(k));const target=select.value;lastMovedId=String(m.id);move(String(m.id),target);if(keys.some((k,i)=>UrbanaState.getItem(k)!==before[i]))window.UrbanaEveryday?.notify(target==='pending'?'Materia devuelta a pendientes.':'Materia ubicada en '+target.replace('cuatri-','el cuatrimestre ')+'.');}};actions.append(select);
 div.querySelector('.roadmap-card-actions')?.remove();div.append(actions);
}
function decorate(modalId){
 const modal=document.getElementById(modalId);if(!modal)return;modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','Planificador de carrera');
 const box=modal.querySelector('.roadmap-modal-box');
 const close=box.querySelector('.modal-close');if(close)close.textContent='×';
 const heading=box.querySelector('h2');if(heading)heading.textContent='Tu plan de carrera';
 const panelTitle=box.querySelector('.roadmap-pending-panel h3');if(panelTitle)panelTitle.textContent='Materias pendientes';
 if(!box.querySelector('.roadmap-view-switch')){
  const views=document.createElement('nav');views.className='roadmap-view-switch';views.setAttribute('aria-label','Vista del planificador');
  const initialView=modal.querySelector('.roadmap-board-panel .roadmap-card')?'board':'pending';
  box.dataset.roadmapView=initialView;
  [['pending','Materias pendientes'],['board','Mi plan']].forEach(([view,label])=>{
   const button=document.createElement('button');button.type='button';button.textContent=label;button.setAttribute('aria-pressed',String(view===initialView));
   button.onclick=()=>{box.dataset.roadmapView=view;views.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));};views.append(button);
  });box.querySelector('.roadmap-modal-body').before(views);
 }
 modal.querySelectorAll('.roadmap-col').forEach((col,i)=>{
  const title=col.querySelector('h3,h4');if(title)title.textContent='Cuatrimestre '+(i+1);
  let summary=col.querySelector('.roadmap-term-summary');if(!summary){summary=document.createElement('p');summary.className='roadmap-term-summary';col.querySelector('.roadmap-col-header').append(summary);}
  const accreditation=modalId==='modal-roadmap-comu'?col.querySelectorAll('[data-subject-id="c-pp1"]').length:0;
  const count=col.querySelectorAll('.roadmap-card').length-accreditation;summary.textContent=count+' '+(count===1?'materia':'materias')+(accreditation?' + acreditación de PP1':'')+(count>4?' · Carga alta':'');summary.classList.toggle('high',count>4);
  const add=col.querySelector('.add-materia-btn');if(add)add.setAttribute('aria-label','Agregar materia al cuatrimestre '+(i+1));
 });
 const subtitle=modal.querySelector('.roadmap-col-subtitle');if(subtitle)subtitle.textContent='Usá “Ubicar en…” o arrastrá una materia al tablero.';
 const input=modal.querySelector('.roadmap-pending-panel input');if(input)input.setAttribute('aria-label','Buscar materias pendientes');
 let count=modal.querySelector('.roadmap-pending-count');if(!count){count=document.createElement('p');count.className='roadmap-pending-count';modal.querySelector('.roadmap-pending-panel h3').after(count);}
 function update(){const pending=modal.querySelectorAll('.roadmap-pending-panel .roadmap-card');const visible=[...pending].filter(c=>c.style.display!=='none').length;count.textContent=pending.length?visible+' disponibles para ubicar':modal.querySelector('.roadmap-board-panel .roadmap-card')?'Tus materias ya están ubicadas. Podés verlas en “Mi plan”.':'No hay materias pendientes para ubicar.';}
 update();if(input)input.oninput=()=>{const query=input.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();modal.querySelectorAll('.roadmap-pending-panel .roadmap-card').forEach(card=>card.style.display=card.querySelector('.roadmap-card-title').textContent.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(query)?'':'none');update();};
 if(lastMovedId){const moved=[...modal.querySelectorAll('.roadmap-card')].find(el=>el.dataset.subjectId===lastMovedId);lastMovedId=null;if(moved){moved.classList.add('is-new');setTimeout(()=>moved.classList.remove('is-new'),260);}}
}
function add(modalId,target){
 const modal=document.getElementById(modalId),cards=[...modal.querySelectorAll('.roadmap-pending-panel .roadmap-card')];
 const dialog=document.createElement('dialog');dialog.className='ux-confirm roadmap-settings';dialog.setAttribute('aria-label','Agregar materia al '+target.replace('cuatri-','cuatrimestre '));
 const heading=document.createElement('h2');heading.textContent='Agregar al '+target.replace('cuatri-','cuatrimestre ');dialog.append(heading);
 if(!cards.length){const empty=document.createElement('p');empty.textContent='No quedan materias pendientes para ubicar.';dialog.append(empty);}
 cards.forEach(card=>{const button=document.createElement('button');button.className='roadmap-add-choice';button.textContent=card.querySelector('.roadmap-card-title').textContent;button.onclick=()=>{const select=card.querySelector('select');select.value=target;select.onchange();dialog.close();dialog.remove();};dialog.append(button);});
 const close=document.createElement('button');close.textContent='Cerrar';close.onclick=()=>{dialog.close();dialog.remove();};dialog.append(close);dialog.addEventListener('cancel',()=>dialog.remove());document.body.append(dialog);dialog.showModal();
}
function feedback(modalId,result){const modal=document.getElementById(modalId);let el=modal.querySelector('.roadmap-feedback');if(!el){el=document.createElement('p');el.className='roadmap-feedback';el.setAttribute('role','status');modal.querySelector('.roadmap-toolbar').after(el);}el.textContent=(result.added?'Agregamos '+(result.added-(result.addedCredits||0))+' materias'+(result.addedCredits?' y la acreditación de PP1':'')+'. Tu plan ocupa '+result.terms+' cuatrimestres.':result.remaining.length?'No se agregaron materias: faltan resolver requisitos de las pendientes.':'Tu tablero ya incluye todas las materias disponibles.')+(result.remaining.length?' Quedan '+result.remaining.length+' materias sin ubicar por requisitos pendientes.':'');}
window.UrbanaRoadmapUI={settings,card,decorate,feedback,add};
})();
