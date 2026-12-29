// script-roadmap-rt.js
// Planificador interactivo para Relaciones del Trabajo

let rtBoardState = {};
let maxCuatrisRt = 4;
let rtApprovedIds = new Set();
let selectedMateriaForMoveRt = null;

// Inicializa datos al abrir
function initRoadmapRt() {
  rtApprovedIds = new Set();
  try {
    let raw = UrbanaState.getItem('rtCalcState');
    if (raw) {
      let obj = JSON.parse(raw);
      for (let k in obj) {
        if (obj[k]) rtApprovedIds.add(String(k));
      }
    }
  } catch(e) {}

  try {
    let saved = UrbanaState.getItem('hdr_rt_roadmap_board');
    if (saved) {
      rtBoardState = JSON.parse(saved);
      let maxCols = 0;
      for (let key in rtBoardState) {
        if (key.startsWith('cuatri-')) {
          let num = parseInt(key.replace('cuatri-', ''));
          if (num > maxCols) maxCols = num;
        }
      }
      if (maxCols > maxCuatrisRt) maxCuatrisRt = maxCols;
    } else {
      rtBoardState = {};
    }
  } catch (e) {
    rtBoardState = {};
  }
}

function saveRtBoard() {
  UrbanaState.setItem('hdr_rt_roadmap_board', JSON.stringify(rtBoardState));
}

function canTakeRt(m,past){const valid=UrbanaRoadmap.canTakeRt(m,past,RT_MATERIAS);return {valid,missing:valid?[]:(m.req||[]).filter(req=>req==='6 materias aprobadas'?!UrbanaRoadmap.canTakeRt({req:[req]},past,RT_MATERIAS):!past.has(String(req))).map(req=>RT_MATERIAS.find(x=>String(x.id)===String(req))?.nombre||req)};}

window.renderRoadmapRt = function() {
  for (let i = 1; i <= maxCuatrisRt; i++) {
    let colId = 'cuatri-' + i;
    if (!rtBoardState[colId]) rtBoardState[colId] = [];
  }

  let boardPanel = document.getElementById('roadmap-board-rt');
  let pendingList = document.getElementById('roadmap-pending-list-rt');
  if (!boardPanel || !pendingList) return;

  boardPanel.innerHTML = '';
  pendingList.innerHTML = '';

  let allPlacedSoFar = new Set(rtApprovedIds);
  let inBoard = new Set();

  for (let i = 1; i <= maxCuatrisRt; i++) {
    let colId = 'cuatri-' + i;
    rtBoardState[colId].forEach(id => inBoard.add(String(id)));
  }

  for (let i = 1; i <= maxCuatrisRt; i++) {
    let colId = 'cuatri-' + i;
    let cuatriIds = rtBoardState[colId];

    let colDiv = document.createElement('div');
    colDiv.className = 'roadmap-col';
    colDiv.innerHTML = `
      <div class="roadmap-col-header">
        <h3 class="roadmap-col-title">Cuatri ${i}</h3>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="roadmap-hours">0hs</span>
          <button class="add-materia-btn" onclick="event.stopPropagation(); window.openAddMateriaModalRt('${colId}')">+</button>
        </div>
      </div>
    `;

    colDiv.onclick = function() { window.handleColClickRt(colId); };
    colDiv.ondragover = window.roadmapAllowDropRt;
    colDiv.ondrop = function(e) { window.roadmapDropRt(e, colId); };

    let totalHours = 0;
    cuatriIds.forEach(id => {
      let m = RT_MATERIAS.find(x => String(x.id) === String(id));
      if (!m) return;
      totalHours += 4;
      
      let simulatedPast = new Set(rtApprovedIds);
      for (let prev = 1; prev < i; prev++) {
        rtBoardState['cuatri-' + prev].forEach(prevId => simulatedPast.add(String(prevId)));
      }
      
      colDiv.appendChild(createRtCard(m, canTakeRt(m, simulatedPast), false));
    });

    // Añadir todos los de este cuatri como "aprobados" para el cuatri SIGUIENTE (y para los pendientes)
    cuatriIds.forEach(id => allPlacedSoFar.add(String(id)));

    let hoursBadge = colDiv.querySelector('.roadmap-hours');
    if (hoursBadge) {
      hoursBadge.textContent = totalHours + 'hs';
      if (totalHours > 16) hoursBadge.classList.add('warning');
      else hoursBadge.classList.remove('warning');
    }

    boardPanel.appendChild(colDiv);
  }

  // Ahora renderizamos los pendientes al FINAL para que allPlacedSoFar tenga todas las del tablero
  let pendingSubjects = RT_MATERIAS.filter(m => {
    let mId = String(m.id);
    return !rtApprovedIds.has(mId) && !inBoard.has(mId) && m.tipo !== 'optativa';
  });

  if (pendingSubjects.length === 0) {
    pendingList.innerHTML = '<p style="text-align:center; color:#888;">No hay materias pendientes.</p>';
  } else {
    pendingSubjects.forEach(m => {
      pendingList.appendChild(createRtCard(m, canTakeRt(m, allPlacedSoFar), true));
    });
  }

  UrbanaRoadmapUI.decorate('modal-roadmap-rt');
  saveRtBoard();
};

function createRtCard(m, validation, isPending = false) {
  let isValid = validation.valid;
  let missingStr = validation.missing.join(', ');
  let div = document.createElement('div');
  div.className = 'roadmap-card' + (isValid ? '' : ' error');
  div.draggable = true;
  
  if (selectedMateriaForMoveRt === String(m.id)) {
    div.classList.add('selected-for-move');
  }

  let codeColor = m.color === 'rojo' ? '#e53935' : (m.color === 'azul' ? '#1e88e5' : (m.color === 'verde' ? '#43a047' : '#fb8c00'));
  
  let removeHtml = !isPending ? '<div class="roadmap-card-actions"><button class="roadmap-card-remove" title="Devolver a pendientes">\u00D7</button></div>' : '';

  div.innerHTML = `
    <div class="roadmap-card-header">
      <span class="roadmap-card-code" style="background:${codeColor}">${m.id}</span>
    </div>
    <div class="roadmap-card-title">${m.nombre}</div>
    <div class="roadmap-card-meta">Carga estimada: 4 h semanales</div>
    ${!isValid ? '<div class="roadmap-card-error">Falta: ' + missingStr + '</div>' : ''}
    ${removeHtml}
  `;

  div.ondragstart = function(e) {
    e.dataTransfer.setData('text/plain', String(m.id));
    selectedMateriaForMoveRt = null;
  };

  div.onclick = function(e){e.stopPropagation();};

  if (!isPending) {
    let removeBtn = div.querySelector('.roadmap-card-remove');
    if (removeBtn) {
      removeBtn.onclick = function(e) {
        e.stopPropagation();
        e.preventDefault();
        for (let key in rtBoardState) {
          if (Array.isArray(rtBoardState[key])) {
            rtBoardState[key] = rtBoardState[key].filter(x => String(x) !== String(m.id));
          }
        }
        if (selectedMateriaForMoveRt === String(m.id)) selectedMateriaForMoveRt = null;
        window.renderRoadmapRt();
      };
    }
  }

UrbanaRoadmapUI.card(div,m,rtBoardState,maxCuatrisRt,function(id,target){
 Object.keys(rtBoardState).forEach(k=>rtBoardState[k]=rtBoardState[k].filter(x=>String(x)!==id));
 if(target!=='pending'){if(!rtBoardState[target])rtBoardState[target]=[];rtBoardState[target].push(id);}
 selectedMateriaForMoveRt=null;window.renderRoadmapRt();
});
return div;
}

window.roadmapAllowDropRt = function(e) { e.preventDefault(); };

window.roadmapDropRt = function(e, forcedTargetCol) {
  if(e) e.preventDefault();
  let mId = e?.dataTransfer ? e.dataTransfer.getData('text/plain') : selectedMateriaForMoveRt;
  if (!mId) return;

  for (let key in rtBoardState) {
    if (Array.isArray(rtBoardState[key])) {
      rtBoardState[key] = rtBoardState[key].filter(x => String(x) !== String(mId));
    }
  }

  if (forcedTargetCol) {
    if (!rtBoardState[forcedTargetCol]) rtBoardState[forcedTargetCol] = [];
    rtBoardState[forcedTargetCol].push(mId);
  }

  selectedMateriaForMoveRt = null;
  window.renderRoadmapRt();
};

window.handleColClickRt = function(colId) {
  if (selectedMateriaForMoveRt) {
    window.roadmapDropRt(null, colId);
  }
};

window.openRoadmapRt = function() {
  initRoadmapRt();
  let modal = document.getElementById('modal-roadmap-rt');
  if (modal) modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  
  let pendingList = document.getElementById('roadmap-pending-list-rt');
  if (pendingList && pendingList.parentElement) {
    pendingList.parentElement.ondragover = window.roadmapAllowDropRt;
    pendingList.parentElement.ondrop = function(e) { window.roadmapDropRt(e, null); };
  }
  
  window.renderRoadmapRt();
};

window.closeRoadmapRt = function() {
  let modal = document.getElementById('modal-roadmap-rt');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
};

window.addCuatriRt = function() {
  maxCuatrisRt++;
  window.renderRoadmapRt();
};

window.clearRoadmapRt = function() {
  if (confirm('¿Vaciar todo tu planificador de Relaciones del Trabajo? (Tus materias aprobadas no se borrarán)')) {
    rtBoardState = {};
    for (let i = 1; i <= maxCuatrisRt; i++) {
      rtBoardState['cuatri-' + i] = [];
    }
    saveRtBoard();
    window.renderRoadmapRt();
  }
};

window.filterRoadmapPendingRt = function() {
  let q = document.getElementById('roadmap-search-rt').value.toLowerCase().trim();
  let cards = document.getElementById('roadmap-pending-list-rt').querySelectorAll('.roadmap-card');
  cards.forEach(c => {
    let text = c.textContent.toLowerCase();
    c.style.display = text.includes(q) ? '' : 'none';
  });
};

window.autoCompleteRoadmapRt = async function(){
 const scope=UrbanaState.scope;const config=await UrbanaRoadmapUI.settings({career:'rt',data:RT_MATERIAS,approved:rtApprovedIds,board:rtBoardState});
 if(!config||scope!==UrbanaState.scope)return;
 const data=RT_MATERIAS.filter(m=>m.tipo!=='optativa');
 const result=UrbanaRoadmap.generate(data,rtApprovedIds,config.mode==='new'?{}:rtBoardState,config.load,(m,past)=>UrbanaRoadmap.canTakeRt(m,past,RT_MATERIAS));
 rtBoardState=result.board;maxCuatrisRt=Math.max(4,...Object.keys(rtBoardState).map(k=>Number(k.slice(7))));
 window.renderRoadmapRt();UrbanaRoadmapUI.feedback('modal-roadmap-rt',result);
};

window.openAddMateriaModalRt = function(colId) {
  alert('Hacé click en la materia pendiente, y luego click en la columna para agregarla.');
};




window.openAddMateriaModalRt=function(target){UrbanaRoadmapUI.add('modal-roadmap-rt',target);};
