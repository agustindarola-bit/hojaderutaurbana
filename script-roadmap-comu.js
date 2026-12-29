
window.maxCuatrisComu = 4;
function addCuatriComu() {
  window.maxCuatrisComu++;
  renderRoadmapComu();
}
// script-roadmap-comu.js
let comuBoardState = {};

  window.selectedMateriaForMoveComu = null;
  window.handleColClickComu = function(colId) {
      if (window.selectedMateriaForMoveComu) {
          let mId = window.selectedMateriaForMoveComu;
          for (let col in comuBoardState) {
              comuBoardState[col] = comuBoardState[col].filter(x => x !== mId);
          }
          if (!comuBoardState[colId]) comuBoardState[colId] = [];
          comuBoardState[colId].push(mId);
          window.selectedMateriaForMoveComu = null;
          renderRoadmapComu();
      }
  };

  window.openAddMateriaModalComu = function(colId) {
      document.getElementById('add-materia-title').textContent = colId.replace('cuatri-', 'Cuatri ');
      let listContainer = document.getElementById('add-materia-list');
      listContainer.innerHTML = '';
      
      let inBoard = new Set();
      Object.values(comuBoardState).forEach(arr => arr.forEach(id => inBoard.add(id)));
      
      let comuApproved = [];
      try {
        let raw = UrbanaState.getItem('hdr_comu_approved');
        if (raw) comuApproved = JSON.parse(raw);
      } catch(e) {}
      
      let pendingSubjects = COMU_ROADMAP_DATA.filter(m => !comuApproved.includes(m.id) && !inBoard.has(m.id));
      
      if (pendingSubjects.length === 0) {
          listContainer.innerHTML = '<p style="text-align:center; color:#888;">No hay materias pendientes.</p>';
      } else {
          pendingSubjects.forEach(m => {
              let item = document.createElement('div');
              item.className = 'modal-add-item';
              item.innerHTML = `<span>${m.alias || m.nombre}</span> <span style="color:#888; font-size:0.8rem;">${m.horas}</span>`;
              item.onclick = function(e) {
                  e.stopPropagation();
                  if (!comuBoardState[colId]) comuBoardState[colId] = [];
                  comuBoardState[colId].push(m.id);
                  item.remove();
                  renderRoadmapComu();
              };
              listContainer.appendChild(item);
          });
      }
      document.getElementById('modal-add-materia').classList.add('open');
  };

let comuDraggingId = null;
let COMU_ROADMAP_DATA = [];

document.addEventListener('DOMContentLoaded', () => {
  // Inicialización diferida hasta que el usuario abra el modal
});

function initComuData() {

  COMU_ROADMAP_DATA = typeof COMU_CORR_DATA !== 'undefined' ? JSON.parse(JSON.stringify(COMU_CORR_DATA)) : [];

  // Cargar estado
  try {
    let saved = UrbanaState.getItem('hdr_comu_roadmap_board');
    comuBoardState = saved ? JSON.parse(saved) : {};
  } catch (e) {
    comuBoardState = {};
  }
}

window.openRoadmapComu = function() {
  initComuData();
  let modal = document.getElementById('modal-roadmap-comu');
  if (modal) modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderRoadmapComu();
};

window.closeRoadmapComu = function() {
  let modal = document.getElementById('modal-roadmap-comu');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
};

function renderRoadmapComu() {
  for (let key in comuBoardState) {
    if (key.startsWith('cuatri-')) {
       let num = parseInt(key.replace('cuatri-', ''));
       if (num > window.maxCuatrisComu) window.maxCuatrisComu = num;
    }
  }
  // Aprobadas desde el historial
  let approved = [];
  try {
    let raw = UrbanaState.getItem('hdr_comu_approved');
    if (raw) approved = JSON.parse(raw);
  } catch(e) {}

  let boardPanel = document.getElementById('roadmap-board-comu');
  let pendingList = document.getElementById('roadmap-pending-list-comu');
  if (!boardPanel || !pendingList) return;
  
  boardPanel.innerHTML = '';
  pendingList.innerHTML = '';

  let allPlacedSoFar = new Set(approved);
  let inBoard = new Set();

  for (let i = 1; i <= window.maxCuatrisComu; i++) {
    let colId = 'cuatri-' + i;
    if (!comuBoardState[colId]) comuBoardState[colId] = [];
    
    let colDiv = document.createElement('div');
    colDiv.className = 'roadmap-col';
    colDiv.id = colId;
    colDiv.innerHTML = `
      <div class="roadmap-col-header">
        <h4>Cuatri ${i}</h4>
        <div style="display:flex; align-items:center;">
           <span class="roadmap-hours" id="${colId}-hours-comu">0hs</span>
           <button class="add-materia-btn" onclick="event.stopPropagation(); window.openAddMateriaModalComu('${colId}')">+</button>
        </div>
      </div>
    `;
    colDiv.onclick = function() { window.handleColClickComu(colId); };

    colDiv.ondragover = window.roadmapAllowDropComu;
    colDiv.ondrop = window.roadmapDropComu;

    let currentCuatriIds = comuBoardState[colId];
    let totalHours = 0;



    currentCuatriIds.forEach(id => {
      inBoard.add(id);
      let m = COMU_ROADMAP_DATA.find(x => x.id === id);
      if (!m) return;
      
      let hs = parseInt(m.horas) || 0;
      totalHours += hs;

      // Validación
      let isValid = canTakeComu(m, allPlacedSoFar);
      
      colDiv.appendChild(createComuCard(m, isValid, allPlacedSoFar));
    });

    let hoursBadge = colDiv.querySelector('.roadmap-hours');
    if (hoursBadge) hoursBadge.textContent = totalHours + 'hs';
    
    if (totalHours > 16) hoursBadge.classList.add('warning');
    else hoursBadge.classList.remove('warning');

    currentCuatriIds.forEach(id => allPlacedSoFar.add(id));
    boardPanel.appendChild(colDiv);
  }

  // Pendientes
  pendingList.parentElement.ondragover = window.roadmapAllowDropComu;
  pendingList.parentElement.ondrop = function(e) { window.roadmapDropComu(e); };

  // Exclusividad: Cs Sociales (5 materias, se eligen 3)
  let csSociales = ['c-metodo', 'c-economia', 'c-antropo', 'c-hist-gral', 'c-hist-arg'];
  let countCsSociales = 0;
  csSociales.forEach(id => {
    if (allPlacedSoFar.has(id)) countCsSociales++;
  });

  const problematicas=['c-cultura-pop','c-tecnica','c-cuerpo'];
  const problemCount=problematicas.filter(id=>allPlacedSoFar.has(id)).length;
  // Exclusividad: Idioma (igual que CP)
  let hasNiveles = allPlacedSoFar.has('c-idioma_1') || allPlacedSoFar.has('c-idioma_2') || allPlacedSoFar.has('c-idioma_3');
  let hasLibre = allPlacedSoFar.has('c-idioma_libre');

  COMU_ROADMAP_DATA.forEach(m => {
    if (!approved.includes(m.id) && !inBoard.has(m.id)) {
      if(problematicas.includes(m.id)&&problemCount>=2)return;
      // Regla Cs Sociales
      if (csSociales.includes(m.id) && countCsSociales >= 3) return; // Ocultar si ya eligió 3
      // Regla Idiomas
      if (m.id.startsWith('c-idioma_') && m.id !== 'c-idioma_libre' && hasLibre) return;
      if (m.id === 'c-idioma_libre' && hasNiveles) return;

      pendingList.appendChild(createComuCard(m, true));
    }
  });

  UrbanaRoadmapUI.decorate('modal-roadmap-comu');
  saveComuBoard();
}

function getComuStats(approvedSet) {
  let mats = 0; // Materias teóricas del CI
  let talleres = 0; // Talleres del CI
  let comu = 0; // Materias del área comunicacional

  approvedSet.forEach(id => {
    let m = COMU_ROADMAP_DATA.find(x => x.id === id);
    if (!m) return;
    if (m.area === 'practica') talleres++;
    else if (['comunicacional', 'cs-sociales', 'problematicas'].includes(m.area)) {
      mats++;
      if (m.area === 'comunicacional') comu++;
    }
  });
  return { mats, talleres, comu };
}

function canTakeComu(m,approvedSet){const past=new Set(approvedSet);past.add('CBC');return UrbanaRoadmap.canTakeComu(m,past,COMU_ROADMAP_DATA);}

function createComuCard(m, isValid, past = new Set()) {
  let div = document.createElement('div');
  div.className = 'roadmap-card' + (isValid ? '' : ' error');
  div.draggable = true;
  
  div.ondragstart = function(e) {
    comuDraggingId = m.id;
    e.dataTransfer.setData('text/plain', m.id);
    document.body.classList.add('roadmap-is-dragging');
    setTimeout(() => div.classList.add('dragging'), 0);
  };
  div.ondragend = function() {
    div.classList.remove('dragging');
    document.body.classList.remove('roadmap-is-dragging');
    comuDraggingId = null;
    let cols = document.querySelectorAll('#roadmap-board-comu .roadmap-col');
    cols.forEach(c => c.classList.remove('drag-over'));
  };

  div.ondragover = function(e) { e.preventDefault(); };
  div.ondrop = function(e) {
    e.preventDefault();
    e.stopPropagation();
    let col = div.closest('.roadmap-col');
    let targetId = col ? col.id : 'pending';
    window.roadmapDropComu(e, targetId);
  };

      div.onclick = function(e){e.stopPropagation();};
    
    if (window.selectedMateriaForMoveComu === m.id) {
       div.classList.add('selected-for-move');
    };

  const reqNames={'7mat+1taller':'7 materias y 1 taller','2talleres+4mat':'2 talleres y 4 materias (2 comunicacionales)','10mat+2talleres+PP1':'10 materias, 2 talleres y PP1'};
  const missing=(m.requiere||[]).filter(req=>req!=='CBC'&&!past.has(req)).map(req=>reqNames[req]||COMU_ROADMAP_DATA.find(x=>x.id===req)?.nombre||req);
  if(m.id==='c-idioma_2'&&!past.has('c-idioma_1'))missing.push('Idioma Nivel 1');
  if(m.id==='c-idioma_3'&&!past.has('c-idioma_2'))missing.push('Idioma Nivel 2');
  let errorMsg = !isValid ? '<div class="roadmap-card-error">Falta cursar antes: '+missing.join(', ')+'</div>' : ''; 
  div.innerHTML = `
    <div class="roadmap-card-title">${m.alias || m.nombre}</div>
    <div class="roadmap-card-meta">
      <span>⏱ ${m.horas}</span>
    </div>
    ${errorMsg}
  `;
UrbanaRoadmapUI.card(div,m,comuBoardState,window.maxCuatrisComu,function(id,target){
 Object.keys(comuBoardState).forEach(k=>comuBoardState[k]=comuBoardState[k].filter(x=>String(x)!==id));
 if(target!=='pending'){if(!comuBoardState[target])comuBoardState[target]=[];comuBoardState[target].push(id);}
 window.selectedMateriaForMoveComu=null;renderRoadmapComu();
});
return div;
}

window.roadmapAllowDropComu = function(e) {
  e.preventDefault();
};

window.roadmapDropComu = function(e, forcedTarget) {
  if(e) e.preventDefault();
  let targetCol = forcedTarget;
  if (!targetCol && e && e.currentTarget) {
    targetCol = e.currentTarget.id || 'pending';
    e.currentTarget.classList.remove('drag-over');
  }
  
  let id = comuDraggingId;
  if (e && e.dataTransfer) {
    id = e.dataTransfer.getData('text/plain') || id;
  }
  if (!id) return;

  // Remover
  for (let col in comuBoardState) {
    comuBoardState[col] = comuBoardState[col].filter(x => x !== id);
  }

  // Agregar
  if (targetCol !== 'pending') {
    if (!comuBoardState[targetCol]) comuBoardState[targetCol] = [];
    comuBoardState[targetCol].push(id);
  }

  setTimeout(() => renderRoadmapComu(), 0);
};

function saveComuBoard() {
  UrbanaState.setItem('hdr_comu_roadmap_board', JSON.stringify(comuBoardState));
}

window.clearRoadmapComu = function() {
  if (confirm('¿Estás seguro de vaciar todo tu planificador de COMU? (Tu historial de materias aprobadas no se borrará).')) {
    comuBoardState = {};
    saveComuBoard();
    renderRoadmapComu();
  }
};

window.filterRoadmapPendingComu = function() {
  let q = document.getElementById('roadmap-search-comu').value.toLowerCase().trim();
  let cards = document.getElementById('roadmap-pending-list-comu').querySelectorAll('.roadmap-card');
  cards.forEach(c => {
    let text = c.textContent.toLowerCase();
    c.style.display = text.includes(q) ? '' : 'none';
  });
};

window.autoCompleteRoadmapComu = async function(){
 const scope=UrbanaState.scope,approved=UrbanaRoadmap.approved(UrbanaState.getItem('hdr_comu_approved'));
 const config=await UrbanaRoadmapUI.settings({career:'comu',data:COMU_ROADMAP_DATA,approved,board:comuBoardState});
 if(!config||scope!==UrbanaState.scope)return;
 const chosen=new Set(config.selected);
 const data=COMU_ROADMAP_DATA.filter(m=>!['cs-sociales','problematicas'].includes(m.area)||chosen.has(m.id)).filter(m=>!m.id.startsWith('c-idioma_')||(config.language==='free'?m.id==='c-idioma_libre':m.id!=='c-idioma_libre'));
 approved.add('CBC');
 const result=UrbanaRoadmap.generate(data,approved,config.mode==='new'?{}:comuBoardState,config.load,(m,past)=>UrbanaRoadmap.canTakeComu(m,past,COMU_ROADMAP_DATA),UrbanaRoadmap.comuRank(COMU_ROADMAP_DATA),m=>m.id==='c-pp1'?0:1);
 comuBoardState=result.board;window.maxCuatrisComu=Math.max(4,...Object.keys(comuBoardState).map(k=>Number(k.slice(7))));
 renderRoadmapComu();UrbanaRoadmapUI.feedback('modal-roadmap-comu',result);
};

window.openAddMateriaModalComu=function(target){UrbanaRoadmapUI.add('modal-roadmap-comu',target);};
