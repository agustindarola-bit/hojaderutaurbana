/**
 * URBANA! SOCIALES UBA - MOTOR DE COMISIONES Y HORARIOS 2026
 * v3 - Rebuilt with robust event delegation (no inline onclick)
 */

(function () {
  'use strict';

  // â”€â”€â”€ ESTADO GLOBAL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  let DB_READY = false;
  let COMISIONES_DB = [];
  let VERANO_DB = [];
  let SELECTED_COMISIONES = [];
  let ACTIVE_OPTATIVA_SEARCH = '';
  let ACTIVE_SELECTED_OPTATIVA = null;
  let ACTIVE_AGENDA_PERIOD = null;

  function getBlockPeriod(com) {
    return com && com.periodo === 'verano-2027' ? 'verano-2027' : '2c-2026';
  }

  window.getUrbanaSelectedComisiones = function() {
    return SELECTED_COMISIONES.slice();
  };

  function commitSchedule(next, message, canUndo) {
    const before=UrbanaState.getItem('selectedComisiones'),after=JSON.stringify(next);
    try { UrbanaState.setItem('selectedComisiones',after); }
    catch (_) { window.UrbanaEveryday?.notify('No pudimos guardar el horario. Tu selección anterior se conserva.'); return false; }
    SELECTED_COMISIONES=next;
    function refresh(){
      SELECTED_COMISIONES=JSON.parse(UrbanaState.getItem('selectedComisiones')||'[]');
      updateNavBadge();renderAllAgendaWidgets();document.dispatchEvent(new CustomEvent('comisionesChanged'));
    }
    refresh();
    window.UrbanaEveryday?.notify(message,canUndo?window.UrbanaEveryday.undo('selectedComisiones',before,after,refresh):null);
    return true;
  }

  // Cargar seleccionados desde localStorage
  try {
    const saved = UrbanaState.getItem('selectedComisiones');
    if (saved) {
      SELECTED_COMISIONES = JSON.parse(saved) || [];
      var seenKeys = {};
      SELECTED_COMISIONES = SELECTED_COMISIONES.filter(function(com) {
        var key = getComKey(com);
        if (seenKeys[key]) return false;
        seenKeys[key] = true;
        return true;
      });
    }
  } catch (e) { SELECTED_COMISIONES = []; }

  // â”€â”€â”€ UTILIDADES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  function normalize(str) {
    if (!str) return '';
    return str.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getNormalizedAlias(normName) {
    const mapping = {
      // CP mappings
      "tecnicas de investigacion en opinion publica": "tecnicas de la investigacion en opinion publica",
      "intervencion accion socio comunitaria": "investigacion accion socio comunitaria",
      "metodologia i": "metodologia de investigacion en ciencia politica i",
      "metodologia ii": "metodologia de la investigacion en ciencia politica ii",
      "metodologia de la investigacion i": "metodologia de investigacion en ciencia politica i",
      "metodologia de la investigacion ii": "metodologia de la investigacion en ciencia politica ii",
      // RT mappings
      "administracion de personal i introduccion y empleo": "administracion de personal i",
      "administracion de personal ii politicas y administracion de remuneraciones": "administracion de personal ii",
      "administracion de personal iii capacitacion y planeamiento": "administracion de personal iii",
      "condiciones y medio ambiente del trabajo i": "condiciones y ma del trabajo i",
      "derecho administrativo y procesal del trabajo": "derecho adm y procesal del trabajo",
      "derecho del trabajo i individual": "derecho del trabajo i",
      "derecho del trabajo ii colectivo": "derecho del trabajo ii",
      "historia del movimiento obrero nacional e internacional": "historia del mov obrero nac e intl",
      "idioma ingles nivel i": "ingles i",
      "idioma ingles nivel ii": "ingles ii",
      "idioma ingles nivel iii": "ingles iii",
      "debates actuales de las rt en sus distintos ambitos actores y actoras": "debates actuales de las relaciones del trabajo en sus distintos ambitos actores y actoras",
      "las relaciones de trabajo en las formas asociativas": "las relaciones del trabajo en las formas asociativas un abordaje desde la perspectiva de los actores",
      "organizaciones sindicales empresariales y sociales en coyunturas criticas": "organizaciones sindicales empresariales y sociales en las coyunturas criticas de la democracia 1983 2015",
      "analisis de las politicas laborales y de la seguridad social": "analisis de las politicas laborales y de la seguridad social perspectivas teoricas y debates actuales",
      "relaciones de trabajo disciplinamiento laboral y nuevas subjetividades": "relaciones de trabajo disciplinamiento laboral y nuevas subjetividades en el trabajo",
      "politicas publicas del trabajo en argentina": "politicas publicas del trabajo en argentina la nueva configuracion de disputa pos pandemia",
      "sistema de riesgos de trabajo prevencion y obligaciones": "sistema de riesgos de trabajo prevencion y obligaciones de seguridad",
      "sistemas educativos y trabajo": "sistemas educativos y trabajo modelos de crecimiento en las ultimas dos decadas en argentina",
      "relaciones del trabajo comparadas argentina brasil y uruguay": "relaciones del trabajo comparadas argentina brasil y uruguay en el contexto latinoamericano"
    };
    return mapping[normName] || normName;
  }


  function getComKey(com) {
    return [com.materia, com.carrera, getBlockPeriod(com), com.catedra, com.comision, com.dia, com.inicio].join('||');
  }

  function getComIdentifier(com) {
    return getComKey(com);
  }

  function isTeorico(comisionCode) {
    if (!comisionCode) return false;
    const code = comisionCode.toString().trim().toUpperCase();
    // TeÃ³rico: single letter A-Z, or ends in 'T', or starts with 'T' followed by number
    return /^[A-Z]$/.test(code) || /T$/.test(code) || /^T(?:EO)?\s*\d/.test(code);
  }

  function getActiveCareer() {
    var cpBtn = document.getElementById('btn-cp');
    var comuBtn = document.getElementById('btn-comu');
    var rtBtn = document.getElementById('btn-rt');

    if (comuBtn && comuBtn.classList.contains('active-comu')) return 'comu';
    if (rtBtn && rtBtn.classList.contains('active-rt')) return 'rt';

    var path = window.location.pathname.toLowerCase();
    if (path.indexOf('/comunicacion/') !== -1 || path.indexOf('/comu') !== -1) return 'comu';
    if (path.indexOf('/relaciones-del-trabajo/') !== -1 || path.indexOf('/relaciones-del-trabajo') !== -1 || path.indexOf('/rt/') !== -1 || path.indexOf('/rt') !== -1) return 'rt';

    if (typeof window.INITIAL_CAREER === 'string' && window.INITIAL_CAREER) {
      return window.INITIAL_CAREER;
    }

    var hash = window.location.hash.toLowerCase();
    if (hash.indexOf('comu') !== -1) return 'comu';
    if (hash.indexOf('rt') !== -1) return 'rt';

    return 'cp'; // default
  }

  function getNormalizedMateriaNameForRT(normName) {
    return getNormalizedAlias(normName);
  }

  function getCompulsorySet(carrera) {
    var set = new Set();
    
    // 1. Cargar desde las colecciones JavaScript globales (sÃºper robusto e independiente del DOM)
    if (carrera === 'cp' && typeof window.MATERIAS !== 'undefined') {
      window.MATERIAS.forEach(function(m) {
        set.add(normalize(m.nombre));
      });
    } else if (carrera === 'comu') {
      if (typeof window.COMU_MATERIAS !== 'undefined') {
        window.COMU_MATERIAS.forEach(function(m) {
          set.add(normalize(m.nombre));
        });
      }
      if (typeof window.COMU_ORIENTADOS !== 'undefined') {
        var orientados = window.COMU_ORIENTADOS;
        for (var oKey in orientados) {
          if (orientados.hasOwnProperty(oKey)) {
            var o = orientados[oKey];
            ['intro', 'aplicado', 'especificas'].forEach(function(groupKey) {
              if (o[groupKey]) {
                o[groupKey].forEach(function(mName) {
                  var clean = mName.replace(/<[^>]*>/g, '').replace(/\[[^\]]*\]/g, '').trim();
                  set.add(normalize(clean));
                });
              }
            });
          }
        }
      }
    } else if (carrera === 'rt' && typeof window.RT_MATERIAS !== 'undefined') {
      window.RT_MATERIAS.forEach(function(m) {
        set.add(normalize(m.nombre));
      });
    }

    // 2. Fallback de respaldo a los selectores DOM si el JS aÃºn no ha cargado
    if (set.size === 0) {
      var careerContainer = document.getElementById('career-' + carrera);
      if (careerContainer) {
        careerContainer.querySelectorAll('.materia-nombre, .mc-nombre, .rt-card-nombre').forEach(function(el) {
          set.add(normalize(el.textContent));
        });
      }
    }

    return set;
  }

  function isCompulsoryInOtherCareer(subjectName, currentCareer) {
    var normName = normalize(subjectName);

    // ExclusiÃ³n de Seminarios TIF en CP y RT (El TIF es 100% exclusivo de ComunicaciÃ³n)
    if (currentCareer !== 'comu') {
      var normLower = subjectName.toLowerCase();
      if (normLower.indexOf('tif') !== -1 || normLower.indexOf('trabajo integrador final') !== -1) {
        return true;
      }
    }

    // Verificar en Ciencia PolÃ­tica (CP)
    if (currentCareer !== 'cp' && typeof window.MATERIAS !== 'undefined') {
      var isCp = window.MATERIAS.some(function(m) {
        return normalize(m.nombre) === normName;
      });
      if (isCp) return true;
    }

    // Verificar en ComunicaciÃ³n (COMU)
    if (currentCareer !== 'comu') {
      if (typeof window.COMU_MATERIAS !== 'undefined') {
        var isComuCompulsory = window.COMU_MATERIAS.some(function(m) {
          return normalize(m.nombre) === normName;
        });
        if (isComuCompulsory) return true;
      }
      if (typeof window.COMU_ORIENTADOS !== 'undefined') {
        var isComuOriented = false;
        var orientados = window.COMU_ORIENTADOS;
        for (var oKey in orientados) {
          if (orientados.hasOwnProperty(oKey)) {
            var o = orientados[oKey];
            ['intro', 'aplicado', 'especificas'].forEach(function(groupKey) {
              if (o[groupKey]) {
                o[groupKey].forEach(function(mName) {
                  var clean = mName.replace(/<[^>]*>/g, '').replace(/\[[^\]]*\]/g, '').trim();
                  if (normalize(clean) === normName) {
                    isComuOriented = true;
                  }
                });
              }
            });
          }
        }
        if (isComuOriented) return true;
      }
    }

    // Verificar en Relaciones del Trabajo (RT)
    if (currentCareer !== 'rt' && typeof window.RT_MATERIAS !== 'undefined') {
      var isRtCompulsory = window.RT_MATERIAS.some(function(m) {
        return normalize(m.nombre) === normName;
      });
      if (isRtCompulsory) return true;
    }

    return false;
  }

  function getMateriaComisiones(materiaNombre, carrera) {
    var normTarget = getNormalizedAlias(normalize(materiaNombre));
    var coms = COMISIONES_DB.filter(function(c) {
      if (carrera && c.carrera && c.carrera.toLowerCase() !== carrera.toLowerCase()) {
        return false;
      }
      // Descartar registros con datos incompletos (evita mostrar "undefined" en pantalla)
      if (!c.catedra || !c.comision || !c.dia || !c.inicio || !c.fin) {
        return false;
      }
      var cNorm = getNormalizedAlias(normalize(c.materia));
      return cNorm === normTarget;
    });
    coms.sort(function(a, b) {
      return (a.comision || '').toString().localeCompare((b.comision || '').toString(), undefined, { numeric: true, sensitivity: 'base' });
    });
    return coms;
  }

  window.getUrbanaMateriaComisiones = function(nombre, carrera) {
    return DB_READY ? getMateriaComisiones(nombre, carrera) : null;
  };


  function timeToMin(timeStr) {
    if (!timeStr) return 0;
    var parts = timeStr.split(':');
    return parseInt(parts[0], 10) * 60 + (parseInt(parts[1], 10) || 0);
  }

  function checkOverlap(comA, comB) { return UrbanaSchedule.overlap(comA, comB); }

  function findConflict(newBlocks) {
    for (var i = 0; i < newBlocks.length; i++) {
      var nb = newBlocks[i];


      for (var j = 0; j < SELECTED_COMISIONES.length; j++) {
        var sc = SELECTED_COMISIONES[j];
        // Solo comparar contra comisiones de la misma carrera y mismo período
        if (sc.carrera !== nb.carrera || getBlockPeriod(sc) !== getBlockPeriod(nb)) continue;
        if (sc.materia === nb.materia && sc.carrera === nb.carrera && sc.catedra === nb.catedra && sc.comision === nb.comision) {
          continue;
        }


        if (checkOverlap(nb, sc)) {
          return {
            newBlock: nb,
            existingBlock: sc
          };
        }
      }
    }
    return null;
  }

  function showConflictModal(newBlock, existingBlock, onConfirm) {
    document.getElementById('urbana-conflict-modal-overlay')?.remove();
    var opener = document.activeElement;
    var dialog = document.createElement('dialog');
    dialog.id = 'urbana-conflict-modal-overlay';
    dialog.className = 'ux-confirm planner-confirm';
    dialog.setAttribute('aria-labelledby','planner-conflict-title');
    dialog.innerHTML = '<h2 id="planner-conflict-title">Estas clases se superponen</h2><p>Revisá el cruce antes de agregar la comisión. Podés conservar ambas para comparar opciones.</p><div class="planner-conflict-details"></div><div><button type="button" data-cancel>Elegir otra comisión</button><button type="button" data-confirm>Agregar igual</button></div>';
    [newBlock,existingBlock].forEach(function(c){
      var card=document.createElement('p');
      card.textContent=c.materia+' · Com. '+c.comision+' · '+c.dia+' '+c.inicio+'–'+c.fin;
      dialog.querySelector('.planner-conflict-details').append(card);
    });
    function close(){dialog.close();dialog.remove();if(opener?.isConnected)opener.focus({preventScroll:true});}
    dialog.querySelector('[data-cancel]').onclick=close;
    dialog.querySelector('[data-confirm]').onclick=function(){close();onConfirm();};
    dialog.addEventListener('cancel',function(e){e.preventDefault();close();});
    document.body.append(dialog);dialog.showModal();dialog.querySelector('[data-cancel]').focus();
  }

  let _fetchingComisionesDB = false;
  window.loadUrbanaComisionesData = function() {
    if (DB_READY || _fetchingComisionesDB) return;
    _fetchingComisionesDB = true;
    
    if (window.URBANA_COMISIONES) {
      COMISIONES_DB = window.URBANA_COMISIONES;
      DB_READY = true;
      document.dispatchEvent(new CustomEvent('urbanaSchedulerReady'));
      updateNavBadge();
      renderAllAgendaWidgets();
      return;
    }

    var s = document.createElement('script');
    s.src = '/comisiones.js?v=999999';
    s.onload = function() {
      if (window.URBANA_COMISIONES) {
        COMISIONES_DB = window.URBANA_COMISIONES;
        DB_READY = true;
        document.dispatchEvent(new CustomEvent('urbanaSchedulerReady'));
        updateNavBadge();
        renderAllAgendaWidgets();
      } else {
        console.warn('[Urbana] comisiones.js cargado pero URBANA_COMISIONES no existe.');
        _fetchingComisionesDB = false;
      }
    };
    s.onerror = function(err) {
      console.warn('[Urbana] Error cargando comisiones.js:', err);
      _fetchingComisionesDB = false;
    };
    document.head.appendChild(s);
  };

  // En lugar de cargar la DB gigante al inicio, solo actualizamos el numerito del badge (que usa localStorage)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateNavBadge);
  } else {
    updateNavBadge();
  }

  // â”€â”€â”€ BADGE DEL NAV â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  function updateNavBadge() {
    var badge = document.getElementById('nav-schedule-badge');
    if (!badge) return;
    var activeCareer = getActiveCareer();
    var activeComs = SELECTED_COMISIONES.filter(function(c) { return c.carrera === activeCareer; });
    var count = activeComs.length;
    badge.textContent = count;
    if (count > 0) {
      badge.classList.remove('badge-zero');
    } else {
      badge.classList.add('badge-zero');
    }
  }

  // â”€â”€â”€ RENDER COMISIONES EN FICHA DE MATERIA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  window.renderMateriaComisiones = function (materiaNombre, containerId, carrera) {
    var container = document.getElementById(containerId);
    if (!container) return;

    if (!DB_READY) {
      window.loadUrbanaComisionesData();
      document.addEventListener('urbanaSchedulerReady', function () {
        window.renderMateriaComisiones(materiaNombre, containerId, carrera);
      }, { once: true });
      return;
    }

    var coms = getMateriaComisiones(materiaNombre, carrera);

    var headingHTML = container.querySelector('h2,h4')
      ? container.querySelector('h2,h4').outerHTML
      : '';

    if (coms.length === 0) {
      container.innerHTML = headingHTML + '<p style="color:#888;font-size:0.82rem;padding:4px 0">Sin comisiones registradas para esta materia en 2C 2026.</p>';
      return;
    }

    var prevHeader = container.querySelector('.comisiones-accordion-header');
    var wasExpanded = prevHeader ? prevHeader.classList.contains('expanded') : false;

    var grouped = [];
    var groupMap = {};
    coms.forEach(function(com, originalIdx) {
      var groupKey = com.catedra + '||' + com.comision;
      if (!groupMap[groupKey]) {
        var newGroup = Object.assign({}, com);
        newGroup.horarios = [ { dia: com.dia, inicio: com.inicio, fin: com.fin, aula: com.aula } ];
        newGroup.originalIdx = originalIdx;
        groupMap[groupKey] = newGroup;
        grouped.push(newGroup);
      } else {
        groupMap[groupKey].horarios.push({ dia: com.dia, inicio: com.inicio, fin: com.fin, aula: com.aula });
      }
    });

    var tableRows = grouped.map(function(group) {
      var key = getComKey(group);
      var isAdded = SELECTED_COMISIONES.some(function(s) { 
        return s.materia === group.materia && s.carrera === group.carrera && 
               s.catedra === group.catedra && s.comision === group.comision; 
      });
      var tipo = isTeorico(group.comision) ? 'Teo' : 'T/P';
      var tipoClass = tipo === 'Teo' ? 'teo' : 'tp';
      var addedClass = isAdded ? ' added' : '';
      var btnClass = isAdded ? 'remove' : 'add';
      var btnTitle = isAdded ? 'Quitar de mi horario' : 'Agregar a mi horario';
      var btnLabel = isAdded ? '-' : '+';
      
      var horariosText = group.horarios.map(function(h) {
        return h.dia + ' · <strong>' + h.inicio + ' - ' + h.fin + '</strong>';
      }).join('<br>');
      
      var aulasText = group.horarios.map(function(h) {
        return h.aula ? 'Aula ' + h.aula : '--';
      }).join('<br>');

      return '<tr class="com-detail-row' + addedClass + '" data-com-key="' + key + '">'
        + '<td><span class="com-badge-tipo ' + tipoClass + '">' + tipo + '</span></td>'
        + '<td class="com-detail-comision">' + group.comision + '</td>'
        + '<td class="com-detail-catedra">' + group.catedra + '</td>'
        + '<td class="com-detail-horario">' + horariosText + '</td>'
        + '<td class="com-detail-aula">' + aulasText + '</td>'
        + '<td><button type="button" class="com-btn-action ' + btnClass + '" title="' + btnTitle + '" data-comindex="' + group.originalIdx + '">' + btnLabel + '</button></td>'
        + '</tr>';
    }).join('');

    var theadHTML = '<thead><tr><th>Tipo</th><th>Comisión</th><th>Cátedra</th><th>Horario</th><th>Aula</th><th>Mi Horario</th></tr></thead>';
    var mobileHint = '<div class="com-mobile-hint"><span class="com-hint-swipe">← deslizá para ver todo →</span><span class="com-hint-add">Tocá <strong>+</strong> para agregar a 🗓️ Mi Horario</span></div>';
    var tableHTML = mobileHint + '<table class="com-detail-table">' + theadHTML + '<tbody>' + tableRows + '</tbody></table>';

    var renderDirectly = containerId === 'rt-m-modal-comisiones' || containerId === 'rt-comisiones-section' || containerId === 'comu-schedule-modal-body';

    if (renderDirectly) {
      container.innerHTML = headingHTML
        + '<div class="mp-comisiones theme-' + carrera + '">'
        + '<div class="com-detail-table-wrap" style="padding:0;">' + tableHTML + '</div>'
        + '</div>';
    } else {
      var maxH = wasExpanded ? 'none' : '0px';
      container.innerHTML = headingHTML
        + '<div class="mp-comisiones theme-' + carrera + '">'
        + '<div class="comisiones-accordion-header ' + (wasExpanded ? 'expanded' : 'collapsed') + '" id="accordion-header-' + containerId + '">'
        + '<span class="acc-clock">🗓️</span>'
        + '<span class="acc-text">Ver Horarios y Comisiones</span>'
        + '<span class="acc-count-badge">' + coms.length + '</span>'
        + '<span class="acc-arrow">▾</span>'
        + '</div>'
        + '<div class="comisiones-accordion-content" id="accordion-content-' + containerId + '" style="max-height:' + maxH + ';overflow:hidden;transition:max-height 0.3s cubic-bezier(0.4,0,0.2,1);">'
        + '<div class="com-detail-table-wrap" style="padding:10px;">' + tableHTML + '</div>'
        + '</div>'
        + '</div>';

      var hdr = document.getElementById('accordion-header-' + containerId);
      if (hdr) {
        hdr.addEventListener('click', function(e) {
          e.stopPropagation();
          window.toggleComisionesAccordion(containerId);
        });
      }
    }

    // Event delegation: handle +/âˆ’ button clicks via index into coms[]
    if (container._urbanaComBtnHandler) {
      container.removeEventListener('click', container._urbanaComBtnHandler);
      container._urbanaComBtnHandler = null;
    }
    function handleComBtn(e) {
      var btn = e.target.closest('.com-btn-action');
      if (!btn) return;
      e.stopPropagation();
      e.preventDefault();
      var idx = parseInt(btn.getAttribute('data-comindex'), 10);
      if (isNaN(idx) || !coms[idx]) return;
      window.toggleComision(coms[idx]);
      window.renderMateriaComisiones(materiaNombre, containerId, carrera);
    }
    container._urbanaComBtnHandler = handleComBtn;
    container.addEventListener('click', handleComBtn);
  };

  // Toggle Accordion with transition support
  window.toggleComisionesAccordion = function (containerId) {
    var header = document.getElementById('accordion-header-' + containerId);
    var content = document.getElementById('accordion-content-' + containerId);
    if (!header || !content) return;
    var isCollapsed = header.classList.contains('collapsed');
    if (isCollapsed) {
      header.classList.remove('collapsed');
      header.classList.add('expanded');
      content.style.maxHeight = content.scrollHeight + 100 + 'px';
      setTimeout(function() {
        if (header.classList.contains('expanded')) {
          content.style.maxHeight = 'none';
        }
      }, 300);
    } else {
      header.classList.remove('expanded');
      header.classList.add('collapsed');
      content.style.maxHeight = content.scrollHeight + 'px';
      void content.offsetHeight;
      content.style.maxHeight = '0px';
    }
  };

  // Allow re-render after toggle from inside the detail page
  window.rerenderMateriaComisiones = function (containerId, materiaNombre, carrera) {
    window.renderMateriaComisiones(materiaNombre, containerId, carrera);
  };

  // â”€â”€â”€ TOGGLE COMISIÃ“N â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  window.toggleComision = function (com) {
    var period = getBlockPeriod(com);
    var sourceDB = period === 'verano-2027'
      ? (window.URBANA_COMISIONES_VERANO || VERANO_DB || [])
      : COMISIONES_DB;

    var blocks = sourceDB.filter(function(c) {
      return c.materia === com.materia &&
             c.carrera === com.carrera &&
             c.catedra === com.catedra &&
             c.comision === com.comision &&
             getBlockPeriod(c) === period;
    });
    if (blocks.length === 0) {
      blocks = [com];
    }

    var alreadySelected = SELECTED_COMISIONES.some(function(s) {
      return s.materia === com.materia &&
             s.carrera === com.carrera &&
             getBlockPeriod(s) === period &&
             s.catedra === com.catedra &&
             s.comision === com.comision;
    });

    if (alreadySelected) {
      var remaining = SELECTED_COMISIONES.filter(function(s) {
        return !(s.materia === com.materia &&
                 s.carrera === com.carrera &&
                 getBlockPeriod(s) === period &&
                 s.catedra === com.catedra &&
                 s.comision === com.comision);
      });
      commitSchedule(remaining,'Comisión quitada del horario.',true);
    } else {
      var conflict = findConflict(blocks);
      if (conflict) {
        showConflictModal(conflict.newBlock, conflict.existingBlock, function() {
          addBlocks(blocks);
        });
      } else {
        addBlocks(blocks);
      }
    }

    function addBlocks(blks) {
      var next = SELECTED_COMISIONES.slice();
      blks.forEach(function(b) {
        var cleanBlock = {
          materia: b.materia,
          carrera: b.carrera,
          catedra: b.catedra,
          comision: b.comision,
          dia: b.dia,
          inicio: b.inicio,
          fin: b.fin,
          aula: b.aula || ''
        };
        if (period === 'verano-2027') {
          cleanBlock.periodo = 'verano-2027';
        }
        var exists = SELECTED_COMISIONES.some(function(s) {
          return getComKey(s) === getComKey(cleanBlock);
        });
        if (!exists) {
          next.push(cleanBlock);
        }
      });
      commitSchedule(next,'Comisión agregada · horario guardado en este dispositivo.',false);
    }

  };

  // â”€â”€â”€ HOOK PÃšBLICO Y RENDER ALL WIDGETS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  window.refreshUrbanaScheduler = function() {
    updateNavBadge();
    renderAllAgendaWidgets();
  };

  function renderAllAgendaWidgets() {
    var overlay = document.getElementById('agenda-modal-overlay');
    if (overlay && overlay.classList.contains('active')) {
      var activeCareer = getActiveCareer();
      window.currentAgendaCareer = activeCareer;
      renderAgendaModalContent(activeCareer);
    }
  }

  // â”€â”€â”€ RENDER MODAL CONTENT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  function renderAgendaModalContent(carrera) {
    var widget = document.getElementById('agenda-modal-body');
    if (!widget) return;

    var allCareerSelected = SELECTED_COMISIONES.filter(function(c) { return c.carrera === carrera; });
    var hasVerano = allCareerSelected.some(function(c) { return getBlockPeriod(c) === 'verano-2027'; });
    var hasRegular = allCareerSelected.some(function(c) { return getBlockPeriod(c) === '2c-2026'; });
    if (!hasVerano) {
      ACTIVE_AGENDA_PERIOD = '2c-2026';
    } else if (!ACTIVE_AGENDA_PERIOD || (ACTIVE_AGENDA_PERIOD === '2c-2026' && !hasRegular)) {
      ACTIVE_AGENDA_PERIOD = hasRegular ? '2c-2026' : 'verano-2027';
    }
    var activePeriod = ACTIVE_AGENDA_PERIOD || '2c-2026';
    window.currentAgendaPeriod = activePeriod;

    var selected = allCareerSelected.filter(function(c) { return getBlockPeriod(c) === activePeriod; });

    var compulsorySet = getCompulsorySet(carrera);

    var html = '';

    if (hasVerano) {
      html += '<div class="verano-period-switch" role="tablist" aria-label="Período del horario">'
        + '<button type="button" role="tab" aria-selected="' + String(activePeriod === 'verano-2027') + '" data-agenda-period="verano-2027">☀️ Verano 2027</button>'
        + '<button type="button" role="tab" aria-selected="' + String(activePeriod === '2c-2026') + '" data-agenda-period="2c-2026">2C 2026</button>'
        + '</div>';
    }

    if (selected.length === 0) {
      html += '<div class="agenda-empty" style="text-align:center;padding:30px 20px;color:#888;background:#fafafa;border:1px dashed #ddd;border-radius:12px;margin-bottom:20px;box-sizing:border-box;">'
        + '<span style="font-size:2.5rem;display:block;margin-bottom:10px;opacity:0.3">...</span>'
        + '<p style="font-size:0.95rem;margin:0 0 4px 0;color:#555;font-weight:600;font-family:\'Outfit\',sans-serif;">' + (activePeriod === 'verano-2027' ? 'Tu horario de verano está vacío' : 'Tu horario del cuatri esta vacio') + '</p>'
        + '<p style="margin:0;font-size:0.8rem;color:#888;">' + (activePeriod === 'verano-2027' ? 'Sumá materias desde la oferta de Verano 2027.' : 'Busca materias obligatorias en el mapa, o suma materias optativas aqui abajo.') + '</p>'
        + '</div>';
    } else {
      var days = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];
      var dayLabels = {
        'Lunes': 'Lunes',
        'Martes': 'Martes',
        'Miercoles': 'Miercoles',
        'Jueves': 'Jueves',
        'Viernes': 'Viernes',
        'Sabado': 'Sabado'
      };
      
      var byDay = {};
      days.forEach(function(d) { byDay[d] = []; });

      selected.forEach(function(com) {
        var dayKey = com.dia;
        if (dayKey === 'MiÃ©rcoles' || dayKey === 'Miércoles') dayKey = 'Miercoles';
        if (dayKey === 'Miércoles' || dayKey === 'Miércoles') dayKey = 'Miercoles';
        if (dayKey === 'Sábado' || dayKey === 'Sábado') dayKey = 'Sabado';
        if (!byDay[dayKey]) byDay[dayKey] = [];
        byDay[dayKey].push(com);
      });

      html += '<div class="agenda-modal-grid" style="display:flex;flex-direction:column;gap:15px;margin-bottom:20px;min-width:450px;">';
      days.forEach(function(day) {
        var items = byDay[day];
        if (!items || items.length === 0) return;

        html += '<div class="agenda-modal-day" style="background:#fff;border:1px solid #eaeaea;border-radius:10px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.03);">';
        html += '<div class="agenda-modal-day-header" style="background:#f5f5f5;padding:10px 15px;font-weight:700;color:#444;border-bottom:1px solid #eaeaea;font-family:\'Outfit\', sans-serif">' + dayLabels[day] + '</div>';
        
        html += '<div class="agenda-modal-day-items" style="display:flex;flex-direction:column;">';
        items.sort(function(a, b) { return (a.inicio || '').localeCompare(b.inicio || ''); });
        
        items.forEach(function(com, idx) {
          var normMat = normalize(com.materia);

          if (carrera === 'rt') {
            normMat = getNormalizedMateriaNameForRT(normMat);
          }
          var isOptativa = !compulsorySet.has(normMat);
          
          var tipo = isTeorico(com.comision) ? 'Teo' : 'T/P';

          var tipoBg = isOptativa ? '#efebe9' : (tipo === 'Teo' ? '#e3f2fd' : '#f3e5f5');
          var tipoColor = isOptativa ? '#5d4037' : (tipo === 'Teo' ? '#1565c0' : '#7b1fa2');
          var tipoLabel = isOptativa ? 'Opt' : tipo;
          
          var itemStyle = isOptativa 
            ? 'background:rgba(123,31,162,0.03);border-left:4px solid #7b1fa2;'
            : '';
          
          var borderBottom = (idx < items.length - 1) ? 'border-bottom:1px solid #f0f0f0;' : '';
          
          html += '<div class="agenda-modal-item" style="display:grid;grid-template-columns:55px minmax(240px, 1fr) 100px 30px;align-items:center;padding:12px 15px;gap:12px;' + borderBottom + itemStyle + '">'
            + '<div style="background:' + tipoBg + ';color:' + tipoColor + ';font-size:0.75rem;font-weight:700;text-align:center;padding:4px;border-radius:4px;" title="' + (isOptativa ? 'Materia Optativa' : '') + '">' + tipoLabel + '</div>'
            + '<div style="display:flex;flex-direction:column;">'
              + '<strong style="font-size:0.95rem;color:#222;margin-bottom:2px;font-family:\'Outfit\',sans-serif;white-space:normal;line-height:1.2;" title="' + com.materia + '">' + com.materia + '</strong>'
              + '<span style="font-size:0.8rem;color:#777;">' + com.catedra + (com.aula ? ' · Aula ' + com.aula : '') + '</span>'
            + '</div>'
            + '<div style="font-weight:600;color:#444;font-size:0.9rem;text-align:right;">' + com.inicio + ' - ' + com.fin + '</div>'
            + '<button class="agenda-remove-btn" data-key="' + getComKey(com) + '" title="Quitar" style="background:transparent;border:none;color:#999;font-size:1.2rem;cursor:pointer;padding:0;display:flex;justify-content:center;align-items:center;border-radius:50%;width:24px;height:24px;transition:all 0.15s ease;">&times;</button>'
            + '</div>';
        });
        html += '</div></div>';
      });
      html += '</div>';
    }

    if (activePeriod === 'verano-2027') {
      html += '<div class="verano-agenda-cta">'
        + '<p>¿Querés sumar o revisar más materias de <strong>Verano 2027</strong>?</p>'
        + '<button type="button" data-open-verano-catalog>Explorar oferta de verano →</button>'
        + '</div>';
    } else {
    var allElectiveNames = [];
    var seen = new Set();
    COMISIONES_DB.forEach(function(c) {
      if (c.carrera === carrera) {
        var norm = normalize(c.materia);
        if (carrera === 'rt') {
          norm = getNormalizedMateriaNameForRT(norm);
        }
        if (!compulsorySet.has(norm) && !seen.has(norm)) {
          // Filtrado sÃºper robusto para excluir materias que pertenecen estrictamente a otras carreras
          if (!isCompulsoryInOtherCareer(c.materia, carrera)) {
            seen.add(norm);
            allElectiveNames.push(c.materia);
          }
        }
      }
    });

    allElectiveNames.sort();

    html += '<div class="agenda-modal-optativas-section" style="margin-top:24px;padding-top:20px;border-top:1px solid #eaeaea;box-sizing:border-box;">';
    html += '<h3 style="margin:0 0 4px 0;font-size:1.1rem;color:#333;font-family:\'Outfit\',sans-serif;font-weight:700;">Materias Optativas / Seminarios</h3>';
    html += '<p style="margin:0 0 16px 0;font-size:0.8rem;color:#777;font-family:\'Outfit\',sans-serif;">Busca y suma materias optativas o seminarios complementarios de tu carrera.</p>';

    html += '<div class="opt-search-container" style="position:relative;margin-bottom:15px;box-sizing:border-box;">';
    html += '<input type="text" id="opt-search-input" value="' + ACTIVE_OPTATIVA_SEARCH + '" placeholder="Buscar materia optativa o seminario..." style="width:100%;padding:10px 14px;border:1px solid #ccc;border-radius:8px;font-size:0.9rem;outline:none;box-sizing:border-box;font-family:\'Outfit\',sans-serif;transition:border-color 0.15s;">';
    if (ACTIVE_OPTATIVA_SEARCH) {
      html += '<button id="opt-search-clear" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:transparent;border:none;color:#999;font-size:1.2rem;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;">&times;</button>';
    }
    html += '</div>';

    var filteredElectives = [];
    if (ACTIVE_OPTATIVA_SEARCH.trim().length > 0) {
      var searchNorm = normalize(ACTIVE_OPTATIVA_SEARCH);
      filteredElectives = allElectiveNames.filter(function(name) {
        return normalize(name).indexOf(searchNorm) !== -1;
      });
    }

    if (ACTIVE_OPTATIVA_SEARCH.trim().length > 0) {
      html += '<div class="opt-search-results" style="background:#fff;border:1px solid #ddd;border-radius:8px;max-height:180px;overflow-y:auto;box-shadow:0 4px 12px rgba(0,0,0,0.08);margin-bottom:15px;display:flex;flex-direction:column;box-sizing:border-box;">';
      if (filteredElectives.length === 0) {
        html += '<div style="padding:12px;color:#888;font-size:0.85rem;text-align:center;">No se encontraron optativas coincidentes.</div>';
      } else {
        filteredElectives.forEach(function(name) {
          var isSelected = ACTIVE_SELECTED_OPTATIVA === name;
          var bg = isSelected ? '#f3e5f5' : '#fff';
          var color = isSelected ? '#7b1fa2' : '#333';
          html += '<button class="opt-result-item" data-name="' + name + '" style="background:' + bg + ';color:' + color + ';border:none;border-bottom:1px solid #f0f0f0;padding:10px 14px;text-align:left;font-size:0.85rem;cursor:pointer;font-weight:600;font-family:\'Outfit\',sans-serif;transition:background 0.15s;display:block;width:100%;box-sizing:border-box;">' + name + '</button>';
        });
      }
      html += '</div>';
    }

    if (ACTIVE_SELECTED_OPTATIVA) {
      var optComs = COMISIONES_DB.filter(function(c) {
        return c.carrera === carrera && c.materia === ACTIVE_SELECTED_OPTATIVA;
      });

      optComs.sort(function(a, b) {
        return (a.comision || '').toString().localeCompare((b.comision || '').toString(), undefined, { numeric: true, sensitivity: 'base' });
      });

      html += '<div class="opt-comisiones-box" style="background:#fafafa;border:1px solid #eaeaea;border-radius:10px;padding:15px;margin-bottom:15px;box-sizing:border-box;">';
      html += '<div style="display:flex;justify-content:between;align-items:center;margin-bottom:12px;border-bottom:1px solid #eee;padding-bottom:8px;gap:10px;box-sizing:border-box;">';
      html += '<strong style="font-size:0.88rem;color:#333;font-family:\'Outfit\',sans-serif;display:block;white-space:normal;line-height:1.2;max-width:80%;" title="' + ACTIVE_SELECTED_OPTATIVA + '">' + ACTIVE_SELECTED_OPTATIVA + '</strong>';
      html += '<button id="opt-close-detail" style="background:transparent;border:none;color:#888;font-size:0.8rem;cursor:pointer;padding:0;margin-left:auto;font-weight:600;font-family:\'Outfit\',sans-serif;">&times; Cerrar</button>';
      html += '</div>';

      if (optComs.length === 0) {
        html += '<p style="color:#888;font-size:0.82rem;margin:0;">Sin comisiones registradas en 2C 2026.</p>';
      } else {
        html += '<div style="display:flex;flex-direction:column;gap:8px;max-height:180px;overflow-y:auto;padding-right:4px;box-sizing:border-box;">';
        
        optComs.forEach(function(com, idx) {
          var targetId = getComIdentifier(com);
          var isAdded = SELECTED_COMISIONES.some(function(s) { return getComIdentifier(s) === targetId; });
          var btnText = isAdded ? 'Quitar' : 'Agregar';
          var btnBg = isAdded ? '#ffebee' : '#f3e5f5';
          var btnColor = isAdded ? '#c62828' : '#7b1fa2';
          var btnBorder = isAdded ? '1px solid #ffcdd2' : '1px solid #e1bee7';
          
          html += '<div style="background:#fff;border:1px solid #eee;border-radius:6px;padding:10px;display:grid;grid-template-columns:1fr 80px;align-items:center;gap:10px;box-sizing:border-box;">';
          html += '<div style="display:flex;flex-direction:column;">';
          html += '<span style="font-size:0.85rem;font-weight:700;color:#333;font-family:\'Outfit\',sans-serif;">Comision ' + com.comision + ' · ' + com.catedra + '</span>';
          html += '<span style="font-size:0.78rem;color:#666;margin-top:2px;font-family:\'Outfit\',sans-serif;">' + com.dia + ' · ' + com.inicio + ' - ' + com.fin + (com.aula ? ' · Aula ' + com.aula : '') + '</span>';
          html += '</div>';
          html += '<button class="opt-toggle-btn" data-idx="' + idx + '" style="background:' + btnBg + ';color:' + btnColor + ';border:' + btnBorder + ';padding:5px 10px;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;transition:all 0.15s;outline:none;text-align:center;">' + btnText + '</button>';
          html += '</div>';
        });
        
        html += '</div>';
      }
      html += '</div>';
    }

    html += '</div>';
    }

    widget.innerHTML = html;

    widget.querySelector('[data-open-verano-catalog]')?.addEventListener('click', function() {
      window.toggleScheduleSidebar?.();
      window.UrbanaVerano?.openCatalog(carrera);
    });

    widget.querySelectorAll('[data-agenda-period]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        ACTIVE_AGENDA_PERIOD = btn.getAttribute('data-agenda-period');
        renderAgendaModalContent(carrera);
      });
    });

    widget.querySelectorAll('.agenda-remove-btn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var key = btn.getAttribute('data-key');
        var com = SELECTED_COMISIONES.find(function(s) { return getComKey(s) === key; });
        if (com) {
          window.toggleComision(com);
        }
      });
    });

    // Event listeners setup for newly-rendered optativas controls
    var searchInput = document.getElementById('opt-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function(e) {
        ACTIVE_OPTATIVA_SEARCH = e.target.value;
        renderAgendaModalContent(carrera);
        var input = document.getElementById('opt-search-input');
        if (input) {
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        }
      });
    }

    var searchClear = document.getElementById('opt-search-clear');
    if (searchClear) {
      searchClear.addEventListener('click', function() {
        ACTIVE_OPTATIVA_SEARCH = '';
        renderAgendaModalContent(carrera);
      });
    }

    widget.querySelectorAll('.opt-result-item').forEach(function(item) {
      item.addEventListener('click', function() {
        ACTIVE_SELECTED_OPTATIVA = item.getAttribute('data-name');
        ACTIVE_OPTATIVA_SEARCH = '';
        renderAgendaModalContent(carrera);
      });
    });

    var closeDetail = document.getElementById('opt-close-detail');
    if (closeDetail) {
      closeDetail.addEventListener('click', function() {
        ACTIVE_SELECTED_OPTATIVA = null;
        renderAgendaModalContent(carrera);
      });
    }

    widget.querySelectorAll('.opt-toggle-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var idx = parseInt(btn.getAttribute('data-idx'), 10);
        if (ACTIVE_SELECTED_OPTATIVA) {
          var optComs = COMISIONES_DB.filter(function(c) {
            return c.carrera === carrera && c.materia === ACTIVE_SELECTED_OPTATIVA;
          });
          optComs.sort(function(a, b) {
            return (a.comision || '').toString().localeCompare((b.comision || '').toString(), undefined, { numeric: true, sensitivity: 'base' });
          });
          if (optComs[idx]) {
            window.toggleComision(optComs[idx]);
          }
        }
      });
    });
  }

  // â”€â”€â”€ LIMPIAR HORARIO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  window.clearCarreraSchedule = function(carrera, period) {
    if (!carrera) return;
    if (!period && document.getElementById('agenda-modal-overlay')?.classList.contains('active') && window.currentAgendaPeriod) {
      period = window.currentAgendaPeriod;
    }
    var targetFilter = period
      ? function(c) { return c.carrera === carrera && getBlockPeriod(c) === period; }
      : function(c) { return c.carrera === carrera; };
    if(!SELECTED_COMISIONES.some(targetFilter)){window.UrbanaEveryday?.notify('Tu horario ya está vacío.');return;}
    commitSchedule(SELECTED_COMISIONES.filter(function(c) { return !targetFilter(c); }), period === 'verano-2027' ? 'Horario de verano vaciado.' : 'Horario de esta carrera vaciado.', true);
  };

  // â”€â”€â”€ RENDER HORARIO GLOBAL (grilla semanal) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  window.renderGlobalSchedule = function(containerId, carrera, period) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var allCareer = SELECTED_COMISIONES.filter(function(c) { return c.carrera === carrera; });
    var activePeriod = period || (allCareer.some(function(c) { return getBlockPeriod(c) === 'verano-2027'; }) && !allCareer.some(function(c) { return getBlockPeriod(c) === '2c-2026'; }) ? 'verano-2027' : '2c-2026');
    var selected = allCareer.filter(function(c) { return getBlockPeriod(c) === activePeriod; });

    if (selected.length === 0) {
      container.innerHTML = '<p style="color:#888;text-align:center;padding:20px;">No hay comisiones seleccionadas todavia.</p>';
      return;
    }

    var days = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];

    var allTimes = selected.map(function(c) { return c.inicio; }).filter(Boolean);
    allTimes.sort();
    var minTime = allTimes[0] || '07:00';
    var maxTimeArr = selected.map(function(c) { return c.fin; }).filter(Boolean);
    maxTimeArr.sort();
    var maxTime = maxTimeArr[maxTimeArr.length - 1] || '22:00';

    function timeToMinutes(t) {
      if (!t) return 0;
      var parts = t.split(':');
      return parseInt(parts[0]) * 60 + (parseInt(parts[1]) || 0);
    }

    var minMin = timeToMinutes(minTime);
    var maxMin = timeToMinutes(maxTime);
    var totalMin = maxMin - minMin;
    if (totalMin <= 0) totalMin = 60;

    var html = '<div class="schedule-grid-wrap">';
    html += '<div class="schedule-grid" style="display:grid;grid-template-columns:60px ' + days.map(function() { return '1fr'; }).join(' ') + ';gap:2px;">';

    html += '<div class="sg-corner"></div>';
    days.forEach(function(d) {
      html += '<div class="sg-day-header">' + d + '</div>';
    });

    for (var t = minMin; t <= maxMin; t += 30) {
      var h = Math.floor(t / 60).toString().padStart(2, '0');
      var m = (t % 60).toString().padStart(2, '0');
      html += '<div class="sg-time">' + h + ':' + m + '</div>';
      days.forEach(function(day) {
        var items = selected.filter(function(c) {
          return c.dia === day && timeToMinutes(c.inicio) <= t && timeToMinutes(c.fin) > t;
        });
        if (items.length > 0) {
          var com = items[0];
          html += '<div class="sg-cell filled">'
            + '<span class="sg-materia">' + com.materia + '</span>'
            + '<span class="sg-horario">' + com.inicio + ' - ' + com.fin + '</span>'
            + '</div>';
        } else {
          html += '<div class="sg-cell"></div>';
        }
      });
    }

    html += '</div></div>';
    container.innerHTML = html;
  };

  // â”€â”€â”€ DESCARGA PDF â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  window.downloadSchedulePDF = function(carrera, period) {
    if (!period && document.getElementById('agenda-modal-overlay')?.classList.contains('active') && window.currentAgendaPeriod) {
      period = window.currentAgendaPeriod;
    }
    var allCareer = SELECTED_COMISIONES.filter(function(c) { return c.carrera === carrera; });
    var activePeriod = period || (allCareer.some(function(c) { return getBlockPeriod(c) === 'verano-2027'; }) && !allCareer.some(function(c) { return getBlockPeriod(c) === '2c-2026'; }) ? 'verano-2027' : '2c-2026');
    var selected = allCareer.filter(function(c) { return getBlockPeriod(c) === activePeriod; });
    if(!selected.length)return;
    var opener=document.activeElement;
    var dialog=document.createElement('dialog');dialog.className='planner-export-preview';
    dialog.setAttribute('aria-label','Vista de impresión del horario');
    dialog.innerHTML='<header><strong>Tu horario para compartir</strong><div><button type="button" data-print disabled>Imprimir / guardar PDF</button><button type="button" data-close aria-label="Cerrar vista de impresión">×</button></div></header><iframe title="Horario listo para imprimir"></iframe>';
    var frame=dialog.querySelector('iframe');
    frame.onload=function(){dialog.querySelector('[data-print]').disabled=false;};
    frame.srcdoc=UrbanaSchedule.exportHTML(selected,carrera,activePeriod).replace('<div class="actions">','<div class="actions" style="display:none">');
    dialog.querySelector('[data-print]').onclick=function(){frame.contentWindow.focus();frame.contentWindow.print();};
    function close(){dialog.close();dialog.remove();if(opener?.isConnected)opener.focus({preventScroll:true});}
    dialog.querySelector('[data-close]').onclick=close;
    dialog.addEventListener('cancel',function(e){e.preventDefault();close();});
    document.body.append(dialog);dialog.showModal();dialog.querySelector('[data-close]').focus();
  };

  window.replaceCareerSchedule = function(carrera, blocks) {
    if (!['cp','comu','rt'].includes(carrera) || !window.UrbanaAccountTools) return;
    const next = window.UrbanaAccountTools.replaceCareer(SELECTED_COMISIONES, blocks, carrera);
    UrbanaState.setItem('selectedComisiones', JSON.stringify(next));
    SELECTED_COMISIONES = next;
    updateNavBadge();
    renderAllAgendaWidgets();
    document.dispatchEvent(new CustomEvent('comisionesChanged'));
  };

  function populatePlaceholder(ph) {
    if (ph.dataset.populated === '1') return;
    ph.dataset.populated = '1';
    var materia = ph.dataset.materia;
    var carrera = ph.dataset.carrera;
    var containerId = ph.id || ('ph-' + Date.now());
    if (!ph.id) ph.id = containerId;
    window.renderMateriaComisiones(materia, containerId, carrera);
  }

  function scanPlaceholders() {
    document.querySelectorAll('.card-comisiones-placeholder').forEach(function(ph) {
      if (ph.dataset.populated !== '1') {
        if (DB_READY) {
          populatePlaceholder(ph);
        } else {
          document.addEventListener('urbanaSchedulerReady', function() {
            populatePlaceholder(ph);
          }, { once: true });
        }
      }
    });
  }

  var observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(m) {
      m.addedNodes.forEach(function(node) {
        if (node.nodeType !== 1) return;
        if (node.classList && node.classList.contains('card-comisiones-placeholder')) {
          if (DB_READY) populatePlaceholder(node);
        }
        node.querySelectorAll && node.querySelectorAll('.card-comisiones-placeholder').forEach(function(ph) {
          if (DB_READY) populatePlaceholder(ph);
        });
      });
    });
  });

  function initComisionesObserver() {
    observer.observe(document.body, { childList: true, subtree: true });
    scanPlaceholders();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initComisionesObserver);
  } else {
    initComisionesObserver();
  }

  // â”€â”€â”€ MOSTRAR MODAL MI HORARIO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  window.toggleScheduleSidebar = function() {
    var overlay = document.getElementById('agenda-modal-overlay');
    if (!overlay) return;

    var carrera = getActiveCareer();
    window.currentAgendaCareer = carrera;
    
    if (typeof window.loadUrbanaComisionesData === 'function') {
      window.loadUrbanaComisionesData();
    }

    if (overlay.classList.contains('active')) {
      overlay.classList.remove('active');
    } else {
      overlay.classList.add('active');
      var subtitle = document.getElementById('agenda-modal-subtitle');
      if (subtitle) {
         subtitle.textContent = carrera === 'cp' ? 'Ciencia Politica' : (carrera === 'comu' ? 'Comunicacion' : 'Relaciones del Trabajo');
      }
      renderAgendaModalContent(carrera);
    }
  };

})();



