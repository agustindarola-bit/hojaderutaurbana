
window.maxCuatrisCP = 4;
function addCuatri() {
  window.maxCuatrisCP++;
  renderRoadmap();
}
/* ══════════════════════════════════════════════════════════════════
   PLANIFICADOR DE CARRERA (ROADMAP) – script-roadmap.js
   ══════════════════════════════════════════════════════════════════ */

(function() {
  'use strict';

  // Combinar materias obligatorias con optativas e idiomas
  let ROADMAP_DATA = [];
  let boardState = {};

  window.selectedMateriaForMove = null;
  window.handleColClickCP = function(colId) {
      if (window.selectedMateriaForMove) {
          let mId = window.selectedMateriaForMove;
          for (let col in boardState) {
              boardState[col] = boardState[col].filter(x => x !== mId);
          }
          if (!boardState[colId]) boardState[colId] = [];
          boardState[colId].push(mId);
          window.selectedMateriaForMove = null;
          renderRoadmap();
      }
  };

  window.openAddMateriaModalCP = function(colId) {
      document.getElementById('add-materia-title').textContent = colId.replace('cuatri-', 'Cuatri ');
      let listContainer = document.getElementById('add-materia-list');
      listContainer.innerHTML = '';
      
      let inBoard = new Set();
      Object.values(boardState).forEach(arr => arr.forEach(id => inBoard.add(id)));
      
      let approved = [];
      try {
        let raw = UrbanaState.getItem('hdr_cp_approved');
        if (raw) approved = JSON.parse(raw);
      } catch(e) {}
      
      let pendingSubjects = ROADMAP_DATA.filter(m => !approved.includes(m.id) && !inBoard.has(m.id));
      
      if (pendingSubjects.length === 0) {
          listContainer.innerHTML = '<p style="text-align:center; color:#888;">No hay materias pendientes.</p>';
      } else {
          pendingSubjects.forEach(m => {
              let item = document.createElement('div');
              item.className = 'modal-add-item';
              item.innerHTML = `<span>${m.alias || m.nombre}</span> <span style="color:#888; font-size:0.8rem;">${m.horas}</span>`;
              item.onclick = function(e) {
                  e.stopPropagation();
                  if (!boardState[colId]) boardState[colId] = [];
                  boardState[colId].push(m.id);
                  item.remove();
                  renderRoadmap();
              };
              listContainer.appendChild(item);
          });
      }
      document.getElementById('modal-add-materia').classList.add('open');
  };

  let draggingId = null;

  function initData() {
    // 1. Clonar CORR_DATA (se asume que script.js ya definió const CORR_DATA)
    ROADMAP_DATA = JSON.parse(JSON.stringify(typeof CORR_DATA !== 'undefined' ? CORR_DATA : []));

    // 2. Agregar Optativas e Idiomas
    ROADMAP_DATA.push({ id: 'seminario1', nombre: 'Seminario 1', alias: 'Seminario 1', requiere: ['CBC'], horas: '4hs', color: 'gray' });
    ROADMAP_DATA.push({ id: 'seminario2', nombre: 'Seminario 2', alias: 'Seminario 2', requiere: ['CBC'], horas: '4hs', color: 'gray' });
    ROADMAP_DATA.push({ id: 'electiva1', nombre: 'Electiva 1', alias: 'Electiva 1', requiere: ['CBC'], horas: '4hs', color: 'gray' });
    ROADMAP_DATA.push({ id: 'electiva2', nombre: 'Electiva 2', alias: 'Electiva 2', requiere: ['CBC'], horas: '4hs', color: 'gray' });
    ROADMAP_DATA.push({ id: 'taller', nombre: 'Taller de Orientación', alias: 'Taller de Orientación', requiere: ['CBC'], horas: '4hs', color: 'gray' });
    for (let i = 1; i <= 3; i++) {
      ROADMAP_DATA.push({ id: 'idioma' + i, nombre: 'Nivel de Idioma ' + i, alias: 'Idioma ' + i, requiere: ['CBC'], horas: '4hs', color: 'gray' });
    }

    // 3. Cargar estado guardado
    try {
      let saved = UrbanaState.getItem('hdr_roadmap_board');
      if (saved) {
        boardState = JSON.parse(saved);
      } else {
        boardState = {};
      }
    } catch (e) {
      boardState = {};
    }
  }

  window.openRoadmap = function() {
    initData();
    let modal = document.getElementById('modal-roadmap');
    if (modal) modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderRoadmap();
  };

  window.closeRoadmap = function() {
    let modal = document.getElementById('modal-roadmap');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  function renderRoadmap() {
  for (let key in boardState) {
    if (key.startsWith('cuatri-')) {
       let num = parseInt(key.replace('cuatri-', ''));
       if (num > window.maxCuatrisCP) window.maxCuatrisCP = num;
    }
  }
    window.maxCuatrisCP=Math.max(window.maxCuatrisCP,...Object.keys(boardState).filter(k=>/^cuatri-\d+$/.test(k)).map(k=>Number(k.slice(7))));
    // 1. Obtener aprobadas de la Calculadora para no mostrarlas
    let approved = [];
    try {
      let raw = UrbanaState.getItem('hdr_cp_approved');
      if (raw) approved = JSON.parse(raw);
    } catch(e) {}

    // Limpiar boardState de materias ya aprobadas
    for (let col in boardState) {
      boardState[col] = boardState[col].filter(id => !approved.includes(id));
    }

    // 2. Renderizar Columnas (Fijo 12 cuatrimestres para CP)
    let boardHTML = '';
    for (let i = 1; i <= window.maxCuatrisCP; i++) {
      let colId = 'cuatri-' + i;
      if (!boardState[colId]) boardState[colId] = [];
      boardHTML += `
        <div class="roadmap-col" id="${colId}" onclick="window.handleColClickCP('${colId}')" ondragover="roadmapAllowDrop(event)" ondrop="roadmapDrop(event, '${colId}')" ondragenter="this.classList.add('drag-over')" ondragleave="this.classList.remove('drag-over')">
            <div class="roadmap-col-header">
              <h4>Cuatrimestre ${i}</h4>
              <div style="display:flex; align-items:center;">
                 <span class="roadmap-hours" id="${colId}-hours">0hs</span>
                 <button class="add-materia-btn" onclick="event.stopPropagation(); window.openAddMateriaModalCP('${colId}')">+</button>
              </div>
            </div>
          <div class="roadmap-list" id="${colId}-list"></div>
        </div>
      `;
    }
    document.getElementById('roadmap-board').innerHTML = boardHTML;

    // 3. Clasificar materias
    let pendingList = document.getElementById('roadmap-pending-list');
    pendingList.innerHTML = '';
    
    // Todos los IDs que ya están en el board
    let inBoard = new Set();
    Object.values(boardState).forEach(arr => arr.forEach(id => inBoard.add(id)));

    // Variables para validación de correlativas en tiempo real
    let allPlacedSoFar = new Set(approved);

    // Llenar columnas
    for (let i = 1; i <= window.maxCuatrisCP; i++) {
      let colId = 'cuatri-' + i;
      let colDiv = document.getElementById(colId + '-list');
      let currentCuatriIds = new Set(boardState[colId]);
      
      let totalHours = 0;

      boardState[colId].forEach(id => {
        let m = ROADMAP_DATA.find(x => x.id === id);
        if (!m) return;
        
        let hs = parseInt(m.horas) || 0;
        totalHours += hs;

        // Validar si cumple correlativas (debe tener aprobadas las previas en cuatrimestres ANTERIORES)
        let isValid = true;
        let missing = [];
        if (m.requiere) {
          m.requiere.forEach(req => {
            if (req !== 'CBC' && !allPlacedSoFar.has(req)) {
              isValid = false;
              let reqMat = ROADMAP_DATA.find(x => x.id === req);
              missing.push(reqMat ? (reqMat.alias || reqMat.nombre) : req);
            }
          });
        }

        colDiv.appendChild(createCard(m, isValid, missing));
      });

      // Actualizar total de horas
      let hoursBadge = document.getElementById(colId + '-hours');
      hoursBadge.textContent = totalHours + 'hs';
      if (totalHours > 16) {
        hoursBadge.classList.add('warning');
        hoursBadge.title = "Carga horaria muy pesada";
      } else {
        hoursBadge.classList.remove('warning');
        hoursBadge.title = "";
      }

      // Las materias de este cuatri se consideran aprobadas para el SIGUIENTE
      currentCuatriIds.forEach(id => allPlacedSoFar.add(id));
    }

    // Llenar pendientes (Bolsa)
    pendingList.parentElement.ondragover = roadmapAllowDrop;
    pendingList.parentElement.ondrop = function(e) { roadmapDrop(e, 'pending'); };

    ROADMAP_DATA.forEach(m => {
      if (!approved.includes(m.id) && !inBoard.has(m.id)) {
        pendingList.appendChild(createCard(m, true, []));
      }
    });

    UrbanaRoadmapUI.decorate('modal-roadmap');
    saveBoard();
  }

  function createCard(m, isValid, missing) {
    let div = document.createElement('div');
    div.className = 'roadmap-card';
    if (!isValid) div.classList.add('error');
    if (m.color === 'verde') div.style.borderLeftColor = '#28a745';
    if (m.color === 'magenta') div.style.borderLeftColor = '#d63384';
    if (m.color === 'cyan') div.style.borderLeftColor = '#0dcaf0';
    if (m.color === 'naranja') div.style.borderLeftColor = '#fd7e14';

    div.draggable = true;
    div.id = 'roadmap-card-' + m.id;
    
    div.ondragstart = function(e) {
      draggingId = m.id;
      e.dataTransfer.setData('text/plain', m.id);
      setTimeout(() => div.classList.add('dragging'), 0);
    };
    div.ondragend = function() {
      div.classList.remove('dragging');
      draggingId = null;
      let cols = document.querySelectorAll('.roadmap-col');
      cols.forEach(c => c.classList.remove('drag-over'));
    };
    
    // Soporte para móviles (click to move)
        div.onclick = function(e) { e.stopPropagation(); };
    
    if (window.selectedMateriaForMove === m.id) {
       div.classList.add('selected-for-move');
    };

    let errorMsg = !isValid ? '<div class="roadmap-card-error">Falta: ' + missing.join(', ') + '</div>' : '';

    div.innerHTML = `
      <div class="roadmap-card-title">${m.alias || m.nombre}</div>
      <div class="roadmap-card-meta">
        <span>⏱ ${m.horas}</span>
      </div>
      ${errorMsg}
    `;
UrbanaRoadmapUI.card(div,m,boardState,window.maxCuatrisCP,function(id,target){
 Object.keys(boardState).forEach(k=>boardState[k]=boardState[k].filter(x=>String(x)!==id));
 if(target!=='pending'){if(!boardState[target])boardState[target]=[];boardState[target].push(id);}
 window.selectedMateriaForMove=null;renderRoadmap();
});
return div;
  }

  window.roadmapAllowDrop = function(e) {
    e.preventDefault(); // Necesario para permitir el drop
  };

  window.roadmapDrop = function(e, targetCol) {
    e.preventDefault();
    if (e.currentTarget && e.currentTarget.classList) {
      e.currentTarget.classList.remove('drag-over');
    }
    
    let id = e.dataTransfer.getData('text/plain') || draggingId;
    if (!id) return;

    // Remover de la columna anterior
    for (let col in boardState) {
      boardState[col] = boardState[col].filter(x => x !== id);
    }

    // Agregar a la nueva columna
    if (targetCol !== 'pending') {
      if (!boardState[targetCol]) boardState[targetCol] = [];
      boardState[targetCol].push(id);
    }

    renderRoadmap();
  };

  window.clearRoadmap = function() {
    if (confirm('¿Seguro que querés limpiar todo el tablero y mandar las materias a pendientes?')) {
      boardState = {};
      renderRoadmap();
    }
  };

  function saveBoard() {
    UrbanaState.setItem('hdr_roadmap_board', JSON.stringify(boardState));
  }

  // ── Generador Automático (Opción C) ──
  window.autoCompleteRoadmap = async function(){
 const scope=UrbanaState.scope,approved=UrbanaRoadmap.approved(UrbanaState.getItem('hdr_cp_approved'));
 const config=await UrbanaRoadmapUI.settings({career:'cp',data:ROADMAP_DATA,approved,board:boardState});
 if(!config||scope!==UrbanaState.scope)return;
 approved.add('CBC');
 const result=UrbanaRoadmap.generate(ROADMAP_DATA,approved,config.mode==='new'?{}:boardState,config.load,(m,past)=>(m.requiere||[]).every(req=>past.has(String(req))));
 boardState=result.board;window.maxCuatrisCP=Math.max(4,...Object.keys(boardState).map(k=>Number(k.slice(7))));
 renderRoadmap();UrbanaRoadmapUI.feedback('modal-roadmap',result);
  };

  function countDependents(id, allPending) {
    let count = 0;
    allPending.forEach(m => {
      if (m.requiere && m.requiere.includes(id)) {
        count++;
        // Recursividad simple (solo 1 nivel para no colgar)
        count += countDependents(m.id, allPending) * 0.5; 
      }
    });
    return count;
  }


window.openAddMateriaModalCP=function(target){UrbanaRoadmapUI.add('modal-roadmap',target);};
})();