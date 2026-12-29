/* ══════════════════════════════════════════════════════
   PLANIFICÁ TU CUATRIMESTRE – script-planificador.js
   Depende de: script-comisiones.js (toggleComision,
   urbanaSchedulerReady, SELECTED_COMISIONES en window)
   ══════════════════════════════════════════════════════ */

(function() {
  'use strict';

  // ─── Base de datos de comisiones (se llena cuando el scheduler está listo) ───
  var _db = null;

  function getDB() {
    // Intentar obtener la DB de todas las formas posibles
    if (_db && _db.length > 0) return _db;
    if (window.URBANA_COMISIONES && window.URBANA_COMISIONES.length > 0) {
      _db = window.URBANA_COMISIONES;
      return _db;
    }
    if (window.COMISIONES_DB && window.COMISIONES_DB.length > 0) {
      _db = window.COMISIONES_DB;
      return _db;
    }
    return null;
  }

  // Escuchar cuando el scheduler cargue los datos
  document.addEventListener('urbanaSchedulerReady', function() {
    // Intentar capturar la DB expuesta por script-comisiones.js
    if (window.URBANA_COMISIONES) _db = window.URBANA_COMISIONES;
    else if (window.COMISIONES_DB) _db = window.COMISIONES_DB;
    // Si el modal está abierto, re-renderizar
    var modal = document.getElementById('modal-planificador');
    if (modal && modal.classList.contains('open')) renderPlanificador();
  });

  // Escuchar cambios en las comisiones seleccionadas
  document.addEventListener('comisionesChanged', function() {
    var modal = document.getElementById('modal-planificador');
    if (modal && modal.classList.contains('open')) renderPlanificador();
  });

  // ─── Paleta de colores por materia ───────────────────────────────────────────
  var BLOCK_COLORS = [
    { bg: '#1a7a2e', text: '#fff' },
    { bg: '#0077a8', text: '#fff' },
    { bg: '#c2185b', text: '#fff' },
    { bg: '#e85c1a', text: '#fff' },
    { bg: '#5c6bc0', text: '#fff' },
    { bg: '#00838f', text: '#fff' },
    { bg: '#6d4c41', text: '#fff' },
    { bg: '#558b2f', text: '#fff' },
    { bg: '#7b1fa2', text: '#fff' },
    { bg: '#d84315', text: '#fff' },
    { bg: '#1565c0', text: '#fff' },
    { bg: '#4a148c', text: '#fff' },
  ];

  var DIAS = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];
  var DIA_LABELS = {
    'Lunes': 'LUN', 'Martes': 'MAR', 'Miercoles': 'MIÉ',
    'Jueves': 'JUE', 'Viernes': 'VIE', 'Sabado': 'SÁB'
  };

  var planifBusqueda   = '';
  var planifMateriaSel = null;
  var activePlannerPeriod = '2c-2026';
  var plannerSummerRequested = false;
  var prevGrillaScope = '';
  var prevGrillaKeys = null;

  function blockPeriod(c) {
    return c && c.periodo === 'verano-2027' ? 'verano-2027' : '2c-2026';
  }

  function loadVeranoDB(callback) {
    if (window.URBANA_COMISIONES_VERANO && window.URBANA_COMISIONES_VERANO.length > 0) {
      callback && callback(window.URBANA_COMISIONES_VERANO);
      return;
    }
    if (document.querySelector('script[data-verano-db]')) return;
    var s = document.createElement('script');
    s.src = '/comisiones-verano.js?v=2';
    s.dataset.veranoDb = '1';
    s.onload = function() {
      var modal = document.getElementById('modal-planificador');
      if (modal && modal.classList.contains('open')) renderPlanificador();
      callback && callback(window.URBANA_COMISIONES_VERANO || []);
    };
    document.head.appendChild(s);
  }

  function getActiveDB() {
    if (activePlannerPeriod === 'verano-2027') {
      if (window.URBANA_COMISIONES_VERANO && window.URBANA_COMISIONES_VERANO.length > 0) {
        return window.URBANA_COMISIONES_VERANO;
      }
      loadVeranoDB();
      return null;
    }
    return getDB();
  }

  /* ─── Helpers ───────────────────────────────────────────────────────────────── */
  function getActiveCareer() {
    if (document.getElementById('btn-comu') && document.getElementById('btn-comu').classList.contains('active-comu')) return 'comu';
    if (document.getElementById('btn-rt')   && document.getElementById('btn-rt').classList.contains('active-rt'))   return 'rt';
    return 'cp';
  }

  function normDay(dia) {
    if (!dia) return '';
    var d = dia.trim();
    if (d === 'Miércoles' || d === 'Mi\u00e9rcoles' || d === 'MiÃ©rcoles') return 'Miercoles';
    if (d === 'Sábado'    || d === 'S\u00e1bado'    || d === 'SÃ¡bado')    return 'Sabado';
    return d;
  }

  function timeToMin(t) {
    if (!t) return 0;
    var p = t.split(':');
    return parseInt(p[0], 10) * 60 + (parseInt(p[1], 10) || 0);
  }

  function getAllSelectedForCareer(career) {
    career = career || getActiveCareer();
    var all = [];
    if (typeof window.getUrbanaSelectedComisiones === 'function') {
      all = window.getUrbanaSelectedComisiones();
    } else if (window.SELECTED_COMISIONES && window.SELECTED_COMISIONES.length > 0) {
      all = window.SELECTED_COMISIONES;
    } else {
      try {
        all = JSON.parse(UrbanaState.getItem('selectedComisiones') || '[]');
      } catch(e) { all = []; }
    }
    return all.filter(function(c) { return c.carrera === career; });
  }

  function getSelectedForCareer(career, period) {
    var targetPeriod = period || activePlannerPeriod;
    return getAllSelectedForCareer(career).filter(function(c) {
      return blockPeriod(c) === targetPeriod;
    });
  }

  function getSelected() {
    return getSelectedForCareer(getActiveCareer(), activePlannerPeriod);
  }

  function getComKey(c) {
    return [c.materia, c.carrera, blockPeriod(c), c.catedra, c.comision, c.dia, c.inicio].join('||');
  }

  function materiaColorMap(selected) {
    var map = {}, idx = 0;
    selected.forEach(function(c) {
      if (!map[c.materia]) { map[c.materia] = BLOCK_COLORS[idx % BLOCK_COLORS.length]; idx++; }
    });
    return map;
  }

  function shortName(n) { return n.length > 24 ? n.substring(0, 22) + '…' : n; }

  function isTeorico(code) {
    if (!code) return false;
    var c = code.toString().trim().toUpperCase();
    return /^[A-Z]$/.test(c) || /T$/.test(c) || /^T(?:EO)?\s*\d/.test(c);
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function esc(s) {
    return (s || '').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  // Serializa un objeto com a JSON seguro para usar en onclick="..."
  function comAttr(c) {
    return esc(JSON.stringify(c));
  }

  /* ─── Abrir / Cerrar ─────────────────────────────────────────────────────────── */
  window.openPlanificador = function(options) {
    var modal = document.getElementById('modal-planificador');
    if (!modal) return;
    setupPlanner();

    var career = getActiveCareer();
    var allCareer = getAllSelectedForCareer(career);
    var hasVerano = allCareer.some(function(c) { return blockPeriod(c) === 'verano-2027'; });
    var hasRegular = allCareer.some(function(c) { return blockPeriod(c) === '2c-2026'; });

    if (options && options.period === 'verano-2027') {
      activePlannerPeriod = 'verano-2027';
      plannerSummerRequested = true;
    } else if (options && options.period === '2c-2026') {
      activePlannerPeriod = '2c-2026';
      plannerSummerRequested = false;
    } else {
      plannerSummerRequested = false;
      activePlannerPeriod = (hasVerano && !hasRegular) ? 'verano-2027' : '2c-2026';
    }
    planifBusqueda = '';
    planifMateriaSel = null;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    
    if (typeof window.loadUrbanaComisionesData === 'function') {
      window.loadUrbanaComisionesData();
    }
    if (activePlannerPeriod === 'verano-2027') {
      loadVeranoDB();
    }
    
    renderPlanificador();

    // Botón exportar PDF
    var pdfBtn = document.getElementById('planif-export-pdf-btn');
    if (pdfBtn) {
      // Remover listener anterior para evitar duplicados
      pdfBtn.replaceWith(pdfBtn.cloneNode(true));
      var pdfBtn2 = document.getElementById('planif-export-pdf-btn');
      pdfBtn2.addEventListener('click', function() {
        if (typeof window.downloadSchedulePDF === 'function') {
          window.downloadSchedulePDF(getActiveCareer(), activePlannerPeriod);
        }
      });
    }
  };

  window.closePlanificador = function() {
    var modal = document.getElementById('modal-planificador');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    planifBusqueda   = '';
    planifMateriaSel = null;
    plannerSummerRequested = false;
    prevGrillaScope = '';
    prevGrillaKeys = null;
  };

  /* ─── Render principal ───────────────────────────────────────────────────────── */
  function setupPlanner() {
    var modal=document.getElementById('modal-planificador');
    if (modal.dataset.polished) return;
    modal.dataset.polished='1'; modal.dataset.view='select';
    var box=modal.querySelector('.planif-modal-box');
    box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Planificá tu cuatrimestre');
    var periodBar=document.createElement('div');periodBar.id='planner-period-bar';periodBar.className='planner-period-bar';periodBar.hidden=true;
    var summary=document.createElement('div');summary.id='planner-summary';summary.className='planner-summary';
    var preview=document.createElement('div');preview.id='planner-mini';preview.className='planner-mini';preview.setAttribute('aria-label','Vista rápida de tus clases');
    var tabs=document.createElement('div');tabs.className='planner-tabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Vista del planificador');
    [['select','Elegir comisiones','planif-lista-panel'],['calendar','Ver horario','planif-grilla-panel']].forEach(function(entry){
      var button=document.createElement('button');button.type='button';button.textContent=entry[1];button.setAttribute('role','tab');button.setAttribute('aria-controls',entry[2]);button.setAttribute('aria-selected',String(entry[0]==='select'));button.tabIndex=entry[0]==='select'?0:-1;
      button.onclick=function(){modal.dataset.view=entry[0];tabs.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-selected',String(b===button));b.tabIndex=b===button?0:-1;});};
      button.onkeydown=function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();var other=[...tabs.children].find(b=>b!==button);other.click();other.focus();}};
      tabs.append(button);
    });
    var body=box.querySelector('.planif-modal-body');body.before(periodBar,summary,preview,tabs);
  }

  function renderPeriodChrome() {
    var modal = document.getElementById('modal-planificador');
    if (!modal) return;
    var career = getActiveCareer();
    var allCareer = getAllSelectedForCareer(career);
    var hasVerano = allCareer.some(function(c) { return blockPeriod(c) === 'verano-2027'; });
    if (!hasVerano && !plannerSummerRequested && activePlannerPeriod === 'verano-2027') {
      activePlannerPeriod = '2c-2026';
    }
    var showSwitch = hasVerano || plannerSummerRequested;
    var isVerano = activePlannerPeriod === 'verano-2027';
    modal.classList.toggle('planner-summer-mode', isVerano);

    var h2 = modal.querySelector('.planif-modal-header h2');
    var sub = modal.querySelector('.planif-modal-sub');
    if (h2) {
      h2.innerHTML = isVerano
        ? '☀️ Planificá tu <span>verano 2027</span>'
        : '📅 Planificá tu <span>cuatrimestre</span>';
    }
    if (sub) {
      sub.textContent = isVerano
        ? 'Cursada 25 ene al 13 mar · Finales 5 al 10 abr'
        : 'Armá tu horario semanal · 2C 2026';
    }

    var bar = document.getElementById('planner-period-bar');
    if (!bar) return;
    bar.hidden = !showSwitch;
    if (!showSwitch) {
      bar.innerHTML = '';
      return;
    }
    bar.innerHTML =
      '<div class="verano-period-switch" role="tablist" aria-label="Período de cursada">' +
        '<button type="button" role="tab" aria-selected="' + String(isVerano) + '" data-planner-period="verano-2027">☀️ Verano 2027</button>' +
        '<button type="button" role="tab" aria-selected="' + String(!isVerano) + '" data-planner-period="2c-2026">2C 2026</button>' +
      '</div>' +
      (isVerano && window.UrbanaVerano ? '<button type="button" class="planner-verano-catalog-btn" data-open-verano-catalog>Explorar oferta completa →</button>' : '');

    bar.querySelectorAll('[data-planner-period]').forEach(function(btn) {
      btn.onclick = function() {
        var next = btn.dataset.plannerPeriod;
        if (next === activePlannerPeriod) return;
        activePlannerPeriod = next;
        if (next === 'verano-2027') plannerSummerRequested = true;
        planifBusqueda = '';
        planifMateriaSel = null;
        renderPlanificador();
      };
    });
    var catBtn = bar.querySelector('[data-open-verano-catalog]');
    if (catBtn) {
      catBtn.onclick = function() {
        window.closePlanificador();
        window.UrbanaVerano?.openCatalog(getActiveCareer());
      };
    }
  }

  function renderSummary() {
    var selected=getSelected();var totals=UrbanaSchedule.totals(selected);
    var summary=document.getElementById('planner-summary');
    if(!summary)return;
    summary.innerHTML='<span><strong>'+totals.subjects+'</strong> '+(totals.subjects===1?'materia':'materias')+' · <strong>'+totals.hours.toLocaleString('es-AR')+'</strong> h semanales</span><span class="'+(totals.conflicts.length?'planner-has-conflict':'planner-no-conflict')+'">'+(totals.conflicts.length?totals.conflicts.length+(totals.conflicts.length===1?' cruce de horario':' cruces de horario'):'Sin cruces de horario')+'</span>';
    document.getElementById('planner-mini').innerHTML=selected.length?selected.map(function(c){return '<div><strong>'+esc(shortName(c.materia))+'</strong><span>'+esc(normDay(c.dia))+' '+esc(c.inicio)+'–'+esc(c.fin)+'</span></div>';}).join(''):'<p>Buscá una materia para empezar a armar tu horario.</p>';
    var exportButton=document.getElementById('planif-export-pdf-btn');
    exportButton.disabled=!selected.length;exportButton.textContent='Imprimir / guardar PDF';
  }

  function renderPlanificador() {
    renderPeriodChrome();
    renderPlanifLista();
    renderPlanifGrilla();
    renderSummary();
  }

  /* ─── Panel izquierdo ────────────────────────────────────────────────────────── */
  function renderPlanifLista() {
    var panel = document.getElementById('planif-lista-panel');
    if (!panel) return;

    var previousScroll=panel.scrollTop;
    var previousFocus=document.activeElement;
    var focusClass=previousFocus?.className;
    var focusIndex=previousFocus?.dataset.optidx;
    var selected = getSelected();
    var colorMap = materiaColorMap(selected);
    var career   = getActiveCareer();
    var db       = getActiveDB();

    // Agrupar por materia
    var byMateria = {};
    selected.forEach(function(c) {
      if (!byMateria[c.materia]) byMateria[c.materia] = [];
      byMateria[c.materia].push(c);
    });

    var html = '';

    /* ── Materias ya agregadas ── */
    html += '<div class="planif-lista-titulo">📌 Tu selección actual</div>';
    if (selected.length === 0) {
      html += '<div class="planif-lista-empty">Todavía no agregaste comisiones.<br>Buscá una materia abajo y elegí <strong>Agregar</strong>.</div>';
    } else {
      Object.keys(byMateria).forEach(function(mat) {
        var color = colorMap[mat] || BLOCK_COLORS[0];
        var coms  = byMateria[mat];
        html += '<div class="planif-materia-item">';
        html += '<div class="planif-materia-dot" style="background:' + color.bg + '"></div>';
        html += '<div class="planif-materia-info">';
        html += '<div class="planif-materia-nombre">' + esc(mat) + '</div>';
        coms.forEach(function(c) {
          var dia = normDay(c.dia);
          html += '<div class="planif-com-fila">';
          html += '<span class="planif-com-tipo">' + (isTeorico(c.comision) ? 'Teo' : 'T/P') + '</span>';
          html += '<span class="planif-com-horario">' + (DIA_LABELS[dia] || dia) + ' ' + esc(c.inicio) + '–' + esc(c.fin) + '</span>';
          html += '<button class="planif-com-remove" data-com="' + esc(JSON.stringify(c)) + '" aria-label="Quitar comisión" title="Quitar">×</button>';
          html += '</div>';
        });
        html += '</div></div>';
      });
      html += '<button class="planif-vaciar-btn" id="planif-vaciar-btn">🗑 Vaciar todo</button>';
    }

    var selectionHTML = html;
    html = '';
    /* ── Buscador ── */
    html += '<div class="planif-buscador-sec">';
    html += '<div class="planif-lista-titulo" style="margin-top:0">➕ Agregar materia</div>';
    html += '<div class="planif-search-wrap">';
    html += '<input type="text" aria-label="Buscar materia para el horario" autocomplete="off" id="planif-search-input" class="planif-search-input" placeholder="Buscá por nombre..." value="' + esc(planifBusqueda) + '">';
    if (planifBusqueda) html += '<button class="planif-search-clear" aria-label="Borrar búsqueda" id="planif-search-clear">✕</button>';
    html += '</div>';

    /* Resultados */
    if (!db || db.length === 0) {
      if (planifBusqueda.trim().length > 0 || activePlannerPeriod === 'verano-2027') {
        html += '<div class="planif-search-results"><div class="planif-search-empty">Cargando datos de comisiones…</div></div>';
      }
    } else if (planifBusqueda.trim().length > 0 || (activePlannerPeriod === 'verano-2027' && !planifMateriaSel)) {
      var q = planifBusqueda.trim().toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      var seen = {}, resultados = [];
      db.forEach(function(c) {
        if (c.carrera !== career) return;
        if (seen[c.materia]) return;
        var norm = c.materia.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (!q || norm.indexOf(q) !== -1) {
          seen[c.materia] = true;
          resultados.push(c.materia);
        }
      });
      resultados.sort();

      html += '<div class="planif-search-results">';
      if (resultados.length === 0) {
        html += '<div class="planif-search-empty">Sin resultados para "' + esc(planifBusqueda) + '".</div>';
      } else {
        var limit = activePlannerPeriod === 'verano-2027' ? resultados.length : 10;
        resultados.slice(0, limit).forEach(function(nombre) {
          var activa = planifMateriaSel === nombre;
          html += '<button class="planif-result-item' + (activa ? ' active' : '') + '" data-nombre="' + esc(nombre) + '">' + esc(nombre) + '</button>';
        });
      }
      html += '</div>';
    }

    /* Detalle de comisiones de la materia elegida */
    if (planifMateriaSel && db) {
      var optComs = db.filter(function(c) {
        return c.carrera === career && c.materia === planifMateriaSel;
      });
      optComs.sort(function(a, b) {
        return (a.comision || '').toString().localeCompare((b.comision || '').toString(), undefined, { numeric: true, sensitivity: 'base' });
      });

      var groups={};
      optComs.forEach(function(c){var key=UrbanaSchedule.identity(c);if(!groups[key])groups[key]=[];groups[key].push(c);});
      var slots=Object.values(groups);
      optComs=slots.map(function(group){return group[0];});
      html += '<div class="planif-detail-box">';
      html += '<div class="planif-detail-nombre"><span>' + esc(planifMateriaSel) + '</span><button class="planif-detail-close" aria-label="Cerrar opciones de la materia" id="planif-detail-close">✕</button></div>';
      if (optComs.length === 0) {
        html += '<div class="planif-search-empty">Sin comisiones registradas.</div>';
      } else {
        optComs.forEach(function(c, i) {
          var key      = getComKey(c);
          var yaAgr    = getSelectedForCareer(career).some(function(s) { return getComKey(s) === key; });
          var tipo     = isTeorico(c.comision) ? 'Teo' : 'T/P';
          var dia      = normDay(c.dia);
          var crossing=slots[i].some(function(block){return selected.some(function(s){return UrbanaSchedule.identity(s)!==UrbanaSchedule.identity(block)&&UrbanaSchedule.overlap(block,s);});});
          html += '<div class="planif-opt-row'+(crossing?' planner-crossing':'')+'">';
          html += '<div class="planif-opt-info">';
          html += '<span class="planif-com-tipo">' + tipo + '</span> ';
          html += '<strong>Com. ' + esc(c.comision) + '</strong> · ' + esc(c.catedra || '') + '<br>';
          html += slots[i].map(function(block){return '<small>'+esc(normDay(block.dia))+' '+esc(block.inicio)+'–'+esc(block.fin)+(block.aula?' · Aula '+esc(block.aula):'')+'</small>';}).join('<br>');
          if(crossing)html += '<span class="planner-cross-label">Cruza con tu selección</span>';
          html += '</div>';
          html += '<button class="planif-opt-btn ' + (yaAgr ? 'remove' : 'add') + '" data-optidx="' + i + '">' + (yaAgr ? 'Quitar' : 'Agregar') + '</button>';
          html += '</div>';
        });
        // Guardar las comisiones actuales en el DOM para el handler
        panel.dataset.optComs = JSON.stringify(optComs);
      }
      html += '</div>';
    }

    html += '</div>'; // planif-buscador-sec
    html += selectionHTML;
    panel.innerHTML = html;
    panel.scrollTop=previousScroll;
    if(focusClass?.includes('planif-opt-btn')) panel.querySelector('[data-optidx="'+focusIndex+'"]')?.focus({preventScroll:true});

    /* ── Event listeners (delegados desde el panel) ── */

    // Input de búsqueda
    var inp = panel.querySelector('#planif-search-input');
    if (inp) {
      inp.addEventListener('input', function() {
        planifBusqueda   = this.value;
        planifMateriaSel = null;
        renderPlanifLista();
        // Re-enfocar
        var ni = document.getElementById('planif-search-input');
        if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
      });
    }

    // Limpiar búsqueda
    var clrBtn = panel.querySelector('#planif-search-clear');
    if (clrBtn) clrBtn.addEventListener('click', function() {
      planifBusqueda   = '';
      planifMateriaSel = null;
      renderPlanifLista();
    });

    // Seleccionar resultado
    panel.querySelectorAll('.planif-result-item').forEach(function(btn) {
      btn.addEventListener('click', function() {
        planifMateriaSel = this.dataset.nombre;
        renderPlanifLista();
      });
    });

    // Cerrar detalle
    var closeDetail = panel.querySelector('#planif-detail-close');
    if (closeDetail) closeDetail.addEventListener('click', function() {
      planifMateriaSel = null;
      renderPlanifLista();
    });

    // Botones +/− en el detalle
    panel.querySelectorAll('.planif-opt-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var idx  = parseInt(this.dataset.optidx, 10);
        var coms = [];
        try { coms = JSON.parse(panel.dataset.optComs || '[]'); } catch(e) {}
        var com = coms[idx];
        if (!com) return;
        if (typeof window.toggleComision === 'function') {
          window.toggleComision(com);

        }
      });
    });

    // Botones × para quitar una comisión de la lista
    panel.querySelectorAll('.planif-com-remove').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var com = null;
        try { com = JSON.parse(this.dataset.com); } catch(e) {}
        if (com && typeof window.toggleComision === 'function') {
          window.toggleComision(com);

        }
      });
    });

    // Vaciar todo
    var vaciarBtn = panel.querySelector('#planif-vaciar-btn');
    if (vaciarBtn) vaciarBtn.addEventListener('click', function() {
      var career2=getActiveCareer(),period2=activePlannerPeriod,owner=UrbanaState.scope;
      var dialog=document.createElement('dialog');dialog.className='ux-confirm planner-confirm';dialog.setAttribute('aria-label','Vaciar horario');
      dialog.innerHTML='<h2>¿Vaciar este horario?</h2><p>'+(period2==='verano-2027'?'Se quitarán las comisiones de Verano 2027 de esta carrera.':'Se quitarán las comisiones de esta carrera.')+'</p><div><button type="button" data-cancel>Conservar horario</button><button type="button" data-confirm>Vaciar horario</button></div>';
      dialog.querySelector('[data-cancel]').onclick=()=>{dialog.close();dialog.remove();};
      dialog.querySelector('[data-confirm]').onclick=()=>{dialog.close();dialog.remove();if(UrbanaState.scope===owner)window.clearCarreraSchedule(career2,period2);};
      dialog.addEventListener('cancel',()=>dialog.remove());
      document.body.append(dialog);dialog.showModal();dialog.querySelector('[data-cancel]').focus();
    });
  }

  window.getPlanifGrillaHTML = function(carrera, withRemoveBtns, newKeySet) {
    var selected = getSelectedForCareer(carrera);
    var colorMap = materiaColorMap(selected);

    if (selected.length === 0) {
      return '';
    }

    // Rango horario dinámico
    var minMin = 9999, maxMin = 0;
    selected.forEach(function(c) {
      var s = timeToMin(c.inicio), e = timeToMin(c.fin);
      if (s > 0 && s < minMin) minMin = s;
      if (e > maxMin) maxMin = e;
    });
    if (minMin === 9999) minMin = 480;
    if (maxMin === 0)    maxMin = 1320;
    minMin = Math.floor(minMin / 60) * 60;
    maxMin = Math.ceil(maxMin  / 60) * 60;
    var totalMin = maxMin - minMin;
    if (totalMin <= 0) totalMin = 840; // fallback

    // Mostrar siempre todos los días de lunes a sábado
    var diasConCosas = DIAS.slice();
    if (diasConCosas.length === 0) diasConCosas = DIAS.slice(0, 6);

    // Columna de horas
    var horasHTML = '<div class="planif-horas-col"><div class="planif-horas-header"></div>';
    for (var h = minMin; h <= maxMin; h += 60) {
      var pct = ((h - minMin) / totalMin) * 100;
      horasHTML += '<div class="planif-hora-label" style="top:' + pct.toFixed(2) + '%">' + pad(Math.floor(h/60)) + ':00</div>';
    }
    horasHTML += '</div>';

    // Columnas por día
    var colsHTML = '';
    diasConCosas.forEach(function(dia) {
      var comsDelDia = selected.filter(function(c) { return normDay(c.dia) === dia; });
      colsHTML += '<div class="planif-dia-col">';
      colsHTML += '<div class="planif-dia-header">' + (DIA_LABELS[dia] || dia) + '</div>';
      colsHTML += '<div class="planif-dia-bloques">';

      // Líneas de hora de fondo
      for (var hh = minMin; hh <= maxMin; hh += 60) {
        var pp = ((hh - minMin) / totalMin) * 100;
        colsHTML += '<div class="planif-hora-line" style="top:' + pp.toFixed(2) + '%"></div>';
      }

            // Algoritmo de solapamiento
      comsDelDia.sort(function(a, b) { return timeToMin(a.inicio) - timeToMin(b.inicio); });
      var clusters = [];
      comsDelDia.forEach(function(c) {
        var s = timeToMin(c.inicio), e = timeToMin(c.fin);
        var added = false;
        if (clusters.length > 0) {
          var lastCluster = clusters[clusters.length - 1];
          if (s < lastCluster.maxEnd) {
             lastCluster.blocks.push(c);
             if (e > lastCluster.maxEnd) lastCluster.maxEnd = e;
             added = true;
          }
        }
        if (!added) {
          clusters.push({ maxEnd: e, blocks: [c] });
        }
      });
      
      var enrichedComs = [];
      clusters.forEach(function(cluster) {
        var cols = [];
        cluster.blocks.forEach(function(c) {
          var s = timeToMin(c.inicio);
          var placed = false;
          for (var i = 0; i < cols.length; i++) {
             var col = cols[i];
             var lastInCol = col[col.length - 1];
             if (timeToMin(lastInCol.fin) <= s) {
                col.push(c);
                c._colIndex = i;
                placed = true;
                break;
             }
          }
          if (!placed) {
             c._colIndex = cols.length;
             cols.push([c]);
          }
        });
        var numCols = cols.length;
        cluster.blocks.forEach(function(c) {
           c._widthPct = 100 / numCols;
           c._leftPct = c._colIndex * (100 / numCols);
           enrichedComs.push(c);
        });
      });

      enrichedComs.forEach(function(c) {
        var s = timeToMin(c.inicio), e = timeToMin(c.fin);
        var top    = ((s - minMin) / totalMin) * 100;
        var height = ((e - s)      / totalMin) * 100;
        if (height < 1) height = 4; // minimo visible
        var color = colorMap[c.materia] || BLOCK_COLORS[0];
        var tipo  = isTeorico(c.comision) ? 'Teo' : 'T/P';

        var styleStr = 'top:' + top.toFixed(2) + '%;height:' + height.toFixed(2) + '%;left:calc(' + c._leftPct.toFixed(2) + '% + 2px);width:calc(' + c._widthPct.toFixed(2) + '% - 4px);background:' + color.bg + ';color:' + color.text;
        var crossing=selected.some(function(other){return UrbanaSchedule.identity(other)!==UrbanaSchedule.identity(c)&&UrbanaSchedule.overlap(c,other);});
        var isNewBlock = newKeySet && newKeySet.has(getComKey(c));
        colsHTML += '<div class="planif-bloque'+(crossing?' planner-block-cross':'')+(isNewBlock?' is-new':'')+'" title="'+esc(c.materia+' · '+c.dia+' '+c.inicio+'–'+c.fin+(crossing?' · Cruce de horario':''))+'" style="' + styleStr + '">';
        colsHTML += '<span class="planif-bloque-tipo">' + tipo + '</span>';
        colsHTML += '<span class="planif-bloque-nombre">' + esc(shortName(c.materia)) + '</span>';
        colsHTML += '<span class="planif-bloque-hora">' + esc(c.inicio) + ' - ' + esc(c.fin) + '</span>';
        
        if (withRemoveBtns) {
          colsHTML += '<button class="planif-bloque-remove" aria-label="Quitar comisión del calendario" data-com="' + esc(JSON.stringify(c)) + '" title="Quitar">×</button>';
        }
        
        colsHTML += '</div>';
      });

      colsHTML += '</div></div>';
    });

    return '<div class="planif-grilla">' + horasHTML + colsHTML + '</div>';
  };

  /* ─── Panel derecho: grilla semanal ─────────────────────────────────────────── */
  function renderPlanifGrilla() {
    var panel = document.getElementById('planif-grilla-panel');
    if (!panel) return;

    var career = getActiveCareer();
    var scopeKey = career + '|' + activePlannerPeriod;
    var selected = getSelected();
    var currentKeys = new Set(selected.map(getComKey));
    var newKeySet = null;
    if (prevGrillaScope === scopeKey && prevGrillaKeys !== null) {
      newKeySet = new Set();
      currentKeys.forEach(function(k) {
        if (!prevGrillaKeys.has(k)) newKeySet.add(k);
      });
    }
    prevGrillaScope = scopeKey;
    prevGrillaKeys = currentKeys;

    if (selected.length === 0) {
      panel.innerHTML = '<div class="planif-grilla-empty"><span>📅</span><p>Tu grilla semanal aparecerá acá cuando agregues comisiones.</p></div>';
      return;
    }

    var crossing = new Set(UrbanaSchedule.conflicts(selected).flatMap(pair=>[pair.a,pair.b]));
    panel.innerHTML =
      '<div class="planner-calendar-mode" role="group" aria-label="Cómo ver tu horario"><button type="button" data-mode="list" aria-pressed="true">Por día</button><button type="button" data-mode="grid" aria-pressed="false">Grilla semanal</button></div><div class="planner-day-list">'+
      DIAS.map(function(day){var rows=selected.filter(c=>normDay(c.dia)===day).sort((a,b)=>a.inicio.localeCompare(b.inicio));if(!rows.length)return '';return '<section><h3>'+esc(DIA_LABELS[day]||day)+'</h3>'+rows.map(c=>{var cls=[crossing.has(c)?'planner-crossing':'',newKeySet&&newKeySet.has(getComKey(c))?'is-new':''].filter(Boolean).join(' ');return '<article'+(cls?' class="'+cls+'"':'')+'><div><strong>'+esc(c.materia)+'</strong><p>'+esc(c.inicio)+'–'+esc(c.fin)+' · '+esc(c.catedra)+'</p><small>'+esc(c.aula?'Aula '+c.aula:'Aula por confirmar')+'</small>'+(crossing.has(c)?'<span class="planner-cross-label">Se superpone con otra clase</span>':'')+'</div><button type="button" class="planif-bloque-remove" aria-label="Quitar '+esc(c.materia)+' del horario" data-com="'+esc(JSON.stringify(c))+'">×</button></article>';}).join('')+'</section>';}).join('')+'</div>'+
      '<div class="planif-grilla-scroll">' +
        window.getPlanifGrillaHTML(career, true, newKeySet) +
      '</div>';

    panel.dataset.mode=panel.dataset.mode||'list';
    function updateMode(){panel.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===panel.dataset.mode)));}
    panel.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{panel.dataset.mode=b.dataset.mode;updateMode();});updateMode();

    // Botones × en los bloques de la grilla
    panel.querySelectorAll('.planif-bloque-remove').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var com = null;
        try { com = JSON.parse(this.dataset.com); } catch(e) {}
        if (com && typeof window.toggleComision === 'function') {
          window.toggleComision(com);

        }
      });
    });
  }

  /* ─── Acciones globales (para onclick en HTML por si acaso) ─────────────────── */
  window.planifOnSearch = function(val) { planifBusqueda = val; planifMateriaSel = null; renderPlanifLista(); };
  window.planifSelMateria = function(n) { planifMateriaSel = n; renderPlanifLista(); };

  /* ─── Cerrar con Escape ──────────────────────────────────────────────────────── */
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && !document.querySelector('dialog[open]')) {
      var modal = document.getElementById('modal-planificador');
      if (modal && modal.classList.contains('open')) window.closePlanificador();
    }
  });

  /* ─── Re-renderizar si se agrega desde fuera del modal (botones + en materias) ─ */
  document.addEventListener('click', function(e) {
    var modal = document.getElementById('modal-planificador');
    if (!modal || !modal.classList.contains('open')) return;
    if (e.target.closest && e.target.closest('.com-btn-action')) {
      setTimeout(renderPlanificador, 80);
    }
  }, true);

})();



