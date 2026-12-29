(function () {
  'use strict';

  var DISMISS_KEY = 'urbana:verano2027:dismissed';
  var SEEN_KEY = 'urbana:verano2027:seen';
  var CAREERS = [
    { id: 'cp', label: 'Ciencia Política', short: 'CP' },
    { id: 'comu', label: 'Comunicación', short: 'Comu' },
    { id: 'rt', label: 'Relaciones del Trabajo', short: 'RT' }
  ];

  var heroSceneSVG = '<div class="verano-hero-art" aria-hidden="true">'
    + '<svg class="verano-sun-svg" viewBox="0 0 96 96" fill="none">'
      + '<circle class="verano-sun-glow" cx="48" cy="48" r="38" fill="#F5A623" fill-opacity="0.26"/>'
      + '<g class="verano-sun-rays" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.55">'
        + '<line x1="48" y1="6" x2="48" y2="14"/><line x1="48" y1="82" x2="48" y2="90"/>'
        + '<line x1="6" y1="48" x2="14" y2="48"/><line x1="82" y1="48" x2="90" y2="48"/>'
        + '<line x1="18.3" y1="18.3" x2="24" y2="24"/><line x1="72" y1="72" x2="77.7" y2="77.7"/>'
        + '<line x1="77.7" y1="18.3" x2="72" y2="24"/><line x1="24" y1="72" x2="18.3" y2="77.7"/>'
      + '</g>'
      + '<circle class="verano-sun-core" cx="48" cy="48" r="24" fill="#F5A623"/>'
    + '</svg>'
    + '<svg class="verano-wave-svg verano-wave-svg--back" viewBox="0 0 600 64" preserveAspectRatio="none" fill="none">'
      + '<path d="M0 24 C75 4, 150 44, 225 24 C300 4, 375 44, 450 24 C525 4, 565 36, 600 24 L600 64 L0 64 Z" fill="#BCEAD0"/>'
    + '</svg>'
    + '<svg class="verano-wave-svg verano-wave-svg--front" viewBox="0 0 600 64" preserveAspectRatio="none" fill="none">'
      + '<path d="M0 30 C75 12, 150 48, 225 30 C300 12, 375 48, 450 30 C525 12, 565 42, 600 30 L600 64 L0 64 Z" fill="#6ED09C"/>'
    + '</svg>'
    + '<svg class="verano-sand-svg" viewBox="0 0 210 28" preserveAspectRatio="none" fill="none">'
      + '<path d="M0 28 C48 24, 92 6, 152 8 C182 9, 198 14, 210 18 L210 28 Z" fill="#F5D79A"/>'
    + '</svg>'
    + '<svg class="verano-parasol-svg" viewBox="0 0 60 60" fill="none">'
      + '<path d="M26 56 L32 18" stroke="#8C5B38" stroke-width="2.8" stroke-linecap="round"/>'
      + '<path d="M8 22 C16 6, 46 5, 55 20 Z" fill="#E85C1A"/>'
      + '<path d="M20 21 C25 8, 39 8, 44 20 Z" fill="#FFF3DF"/>'
    + '</svg>'
    + '<svg class="verano-wave-cap" viewBox="0 0 480 28" preserveAspectRatio="none" fill="none">'
      + '<path d="M0 14 C130 2, 260 24, 480 10 L480 28 L0 28 Z" fill="#FFFFFF"/>'
    + '</svg>'
    + '</div>';

  var sunIconSVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">'
    + '<circle cx="12" cy="12" r="5" fill="#E89E28"/>'
    + '<g stroke="#D9831A" stroke-width="2" stroke-linecap="round">'
    + '<line x1="12" y1="2" x2="12" y2="4.5"/><line x1="12" y1="19.5" x2="12" y2="22"/>'
    + '<line x1="2" y1="12" x2="4.5" y2="12"/><line x1="19.5" y1="12" x2="22" y2="12"/>'
    + '<line x1="4.9" y1="4.9" x2="6.7" y2="6.7"/><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"/>'
    + '<line x1="19.1" y1="4.9" x2="17.3" y2="6.7"/><line x1="6.7" y1="17.3" x2="4.9" y2="19.1"/>'
    + '</g></svg>';

  var state = {
    career: 'cp',
    filter: 'all',
    search: '',
    loading: false,
    opener: null,
    expanded: new Set()
  };

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function norm(val) {
    return String(val || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function getActiveCareer() {
    var comuBtn = document.getElementById('btn-comu');
    var rtBtn = document.getElementById('btn-rt');
    if (comuBtn && comuBtn.classList.contains('active-comu')) return 'comu';
    if (rtBtn && rtBtn.classList.contains('active-rt')) return 'rt';
    if (typeof window.INITIAL_CAREER === 'string' && ['cp', 'comu', 'rt'].indexOf(window.INITIAL_CAREER) !== -1) {
      return window.INITIAL_CAREER;
    }
    var path = window.location.pathname.toLowerCase();
    if (path.indexOf('/comunicacion/') !== -1) return 'comu';
    if (path.indexOf('/relaciones-del-trabajo/') !== -1) return 'rt';
    return 'cp';
  }

  function loadVeranoData() {
    if (window.URBANA_COMISIONES_VERANO) {
      return Promise.resolve(window.URBANA_COMISIONES_VERANO);
    }
    if (state._loadPromise) return state._loadPromise;
    state.loading = true;
    state._loadPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = '/comisiones-verano.js?v=2';
      s.dataset.veranoDb = '1';
      s.onload = function () {
        state.loading = false;
        resolve(window.URBANA_COMISIONES_VERANO || []);
      };
      s.onerror = function () {
        state.loading = false;
        state._loadPromise = null;
        reject(new Error('No se pudo cargar la oferta de verano.'));
      };
      document.head.appendChild(s);
    });
    return state._loadPromise;
  }

  function getSelectedVerano(career) {
    var all = [];
    if (typeof window.getUrbanaSelectedComisiones === 'function') {
      all = window.getUrbanaSelectedComisiones();
    } else if (window.UrbanaState) {
      try {
        all = JSON.parse(window.UrbanaState.getItem('selectedComisiones') || '[]');
      } catch (_) {
        all = [];
      }
    }
    return all.filter(function (c) {
      return c && c.periodo === 'verano-2027' && (!career || c.carrera === career);
    });
  }

  function isComisionSelected(com) {
    var selected = getSelectedVerano(com.carrera);
    return selected.some(function (s) {
      return s.materia === com.materia &&
             s.carrera === com.carrera &&
             s.catedra === com.catedra &&
             s.comision === com.comision;
    });
  }

  function shortDate(iso) {
    return new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short', timeZone: 'UTC' })
      .format(new Date(iso + 'T12:00:00Z')).replace('.', '');
  }

  function shortRange(ev, fallback) {
    if (!ev) return fallback || '';
    if (ev.start === ev.end) return shortDate(ev.start);
    var s = new Date(ev.start + 'T12:00:00Z');
    var e = new Date(ev.end + 'T12:00:00Z');
    if (s.getUTCFullYear() === e.getUTCFullYear() && s.getUTCMonth() === e.getUTCMonth()) {
      var monthName = new Intl.DateTimeFormat('es-AR', { month: 'long', timeZone: 'UTC' }).format(s);
      return s.getUTCDate() + ' y ' + e.getUTCDate() + ' de ' + monthName;
    }
    return shortDate(ev.start) + ' – ' + shortDate(ev.end);
  }

  function getDatesSummary() {
    var fallback = {
      urgentLabel: 'Inscripción · Primer llamado',
      urgentDate: '3 y 4 de diciembre',
      urgentTag: 'Próxima fecha',
      sec1Label: 'Cursada intensiva',
      sec1Date: '25 ene – 13 mar',
      sec2Label: 'Mesas de finales',
      sec2Date: '5 – 10 abr'
    };
    var cal = window.UrbanaCalendar;
    if (!cal || !Array.isArray(cal.events) || typeof cal.today !== 'function') return fallback;

    var byId = {};
    cal.events.forEach(function (ev) { byId[ev.id] = ev; });
    var today = cal.today();
    var milestones = [
      { id: 'verano-inscripcion', label: 'Inscripción · Primer llamado' },
      { id: 'verano-resultados', label: 'Resultados de inscripción' },
      { id: 'verano-remanente', label: 'Inscripción · Remanente' },
      { id: 'verano-27', label: 'Cursada intensiva' },
      { id: 'verano-finales', label: 'Mesas de finales' }
    ];
    var current = null;
    for (var i = 0; i < milestones.length; i++) {
      var ev = byId[milestones[i].id];
      if (ev && ev.end >= today) {
        current = { meta: milestones[i], ev: ev };
        break;
      }
    }

    var evInsc = byId['verano-inscripcion'];
    var evRem = byId['verano-remanente'];
    var evCursada = byId['verano-27'];
    var evFinales = byId['verano-finales'];

    var urgentLabel = current ? current.meta.label : 'Cursada intensiva';
    var urgentDate = current ? shortRange(current.ev) : shortRange(evCursada, fallback.sec1Date);
    var urgentTag = !current
      ? 'Ciclo finalizado'
      : (current.ev.start <= today && today <= current.ev.end ? 'En curso' : 'Próxima fecha');

    var sec1Label = 'Cursada intensiva';
    var sec1Date = shortRange(evCursada, fallback.sec1Date);
    var sec2Label = 'Mesas de finales';
    var sec2Date = shortRange(evFinales, fallback.sec2Date);

    if (current && current.meta.id === 'verano-27') {
      sec1Label = 'Inscripción · Remanente';
      sec1Date = shortRange(evRem, '11 dic');
    } else if (current && current.meta.id === 'verano-finales') {
      sec2Label = 'Primer llamado';
      sec2Date = shortRange(evInsc, '3 y 4 de diciembre');
    }

    return {
      urgentLabel: urgentLabel,
      urgentDate: urgentDate,
      urgentTag: urgentTag,
      sec1Label: sec1Label,
      sec1Date: sec1Date,
      sec2Label: sec2Label,
      sec2Date: sec2Date
    };
  }

  function createOverlays() {
    if (!document.getElementById('verano-teaser-overlay')) {
      var dates = getDatesSummary();
      var teaser = document.createElement('div');
      teaser.id = 'verano-teaser-overlay';
      teaser.className = 'verano-overlay';
      teaser.innerHTML =
        '<div class="verano-teaser-box" role="dialog" aria-modal="true" aria-labelledby="verano-teaser-title" tabindex="-1">' +
          '<div class="verano-hero">' +
            '<div class="verano-hero-topbar">' +
              '<span class="verano-pill">Verano 2027</span>' +
              '<button type="button" class="verano-close-btn" data-verano-close="teaser" aria-label="Cerrar aviso de verano">✕</button>' +
            '</div>' +
            '<div class="verano-hero-content">' +
              '<h2 id="verano-teaser-title" class="verano-hero-title">¡Ya llegó el curso de verano!</h2>' +
              '<p class="verano-hero-kicker">Mirá la oferta de materias y planificá tu cursada</p>' +
            '</div>' +
            heroSceneSVG +
          '</div>' +
          '<div class="verano-teaser-body">' +
            '<div class="verano-urgent-card">' +
              '<div>' +
                '<span class="verano-urgent-label">' + esc(dates.urgentLabel) + '</span>' +
                '<strong class="verano-urgent-date">' + esc(dates.urgentDate) + '</strong>' +
              '</div>' +
              '<span class="verano-urgent-tag">' + esc(dates.urgentTag) + '</span>' +
            '</div>' +
            '<div class="verano-secondary-dates">' +
              '<div class="verano-sec-item"><span>' + esc(dates.sec1Label) + '</span><strong>' + esc(dates.sec1Date) + '</strong></div>' +
              '<div class="verano-sec-item"><span>' + esc(dates.sec2Label) + '</span><strong>' + esc(dates.sec2Date) + '</strong></div>' +
            '</div>' +
            '<div class="verano-teaser-actions">' +
              '<button type="button" class="verano-dismiss-link" data-verano-dismiss>No volver a mostrar</button>' +
              '<button type="button" class="verano-primary-btn" data-verano-explore>Explorar materias y horarios →</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      var heroEl = teaser.querySelector('.verano-hero');
      var highlightTimer = null;
      if (heroEl) {
        var triggerHighlight = function () {
          heroEl.classList.add('is-highlighted');
          clearTimeout(highlightTimer);
          highlightTimer = setTimeout(function () {
            heroEl.classList.remove('is-highlighted');
          }, 950);
        };
        heroEl.addEventListener('pointerdown', triggerHighlight);
        heroEl.addEventListener('touchstart', triggerHighlight, { passive: true });
      }

      teaser.addEventListener('click', function (e) {
        if (e.target === teaser || e.target.closest('[data-verano-close="teaser"]')) {
          closeTeaser(false);
        } else if (e.target.closest('[data-verano-dismiss]')) {
          closeTeaser(true);
        } else if (e.target.closest('[data-verano-explore]')) {
          closeTeaser(false);
          openCatalog(getActiveCareer());
        }
      });
      document.body.appendChild(teaser);
    }

    if (!document.getElementById('verano-catalog-overlay')) {
      var catalog = document.createElement('div');
      catalog.id = 'verano-catalog-overlay';
      catalog.className = 'verano-overlay';
      catalog.innerHTML =
        '<div class="verano-catalog-box" role="dialog" aria-modal="true" aria-labelledby="verano-catalog-title" tabindex="-1">' +
          '<div class="verano-catalog-header">' +
            '<h2 id="verano-catalog-title">Planificá tu cursada de verano</h2>' +
            '<button type="button" class="verano-close-btn" data-verano-close="catalog" aria-label="Cerrar oferta de verano">✕</button>' +
          '</div>' +
          '<div class="verano-catalog-controls">' +
            '<div class="verano-career-tabs" role="tablist" aria-label="Carrera"></div>' +
            '<div class="verano-filter-bar">' +
              '<div class="verano-search-wrap">' +
                '<input type="text" id="verano-search-input" class="verano-search-input" placeholder="Buscar materia o cátedra..." aria-label="Buscar materia de verano" autocomplete="off">' +
                '<button type="button" id="verano-search-clear" class="verano-search-clear" aria-label="Limpiar búsqueda" hidden>✕</button>' +
              '</div>' +
              '<div class="verano-filter-chips" id="verano-filter-chips"></div>' +
            '</div>' +
          '</div>' +
          '<div class="verano-catalog-list" id="verano-catalog-list"></div>' +
          '<div class="verano-catalog-footer">' +
            '<span class="verano-footer-status" id="verano-footer-status"></span>' +
            '<button type="button" class="verano-primary-btn" id="verano-go-planner">Ver en Planificador (Verano) →</button>' +
          '</div>' +
        '</div>';

      catalog.addEventListener('click', function (e) {
        if (e.target === catalog || e.target.closest('[data-verano-close="catalog"]')) {
          closeCatalog();
        }
      });

      var searchInput = catalog.querySelector('#verano-search-input');
      var searchClear = catalog.querySelector('#verano-search-clear');
      searchInput.addEventListener('input', function () {
        state.search = searchInput.value;
        searchClear.hidden = !state.search;
        renderCatalogList();
      });
      searchClear.addEventListener('click', function () {
        state.search = '';
        searchInput.value = '';
        searchClear.hidden = true;
        renderCatalogList();
        searchInput.focus();
      });

      catalog.querySelector('#verano-go-planner').addEventListener('click', async function () {
        var targetCareer = state.career;
        closeCatalog();
        try {
          if (typeof window.switchCareer === 'function' && getActiveCareer() !== targetCareer) {
            window.switchCareer(targetCareer, true);
          }
          if (typeof window.ensureUrbanaTools === 'function') {
            await window.ensureUrbanaTools();
          }
          if (typeof window.openPlanificador === 'function') {
            window.openPlanificador({ period: 'verano-2027' });
          }
        } catch (_) {
          window.UrbanaEveryday?.notify('No pudimos abrir el planificador. Volvé a intentarlo.');
        }
      });

      document.body.appendChild(catalog);
    }
  }

  function groupSubjects(rows) {
    var bySubject = [];
    var subjectMap = {};
    rows.forEach(function (r) {
      var key = r.materia;
      if (!subjectMap[key]) {
        subjectMap[key] = {
          materia: r.materia,
          codigo: r.codigo || '',
          tipoMateria: r.tipoMateria || '',
          hasVirtual: false,
          hasFinalObligatorio: false,
          nota: r.nota || '',
          catedras: new Set(),
          commissions: [],
          comMap: {}
        };
        bySubject.push(subjectMap[key]);
      }
      var sub = subjectMap[key];
      if (r.edificio === 'Campus Virtual') sub.hasVirtual = true;
      if (r.finalObligatorio) sub.hasFinalObligatorio = true;
      if (!sub.nota && r.nota) sub.nota = r.nota;
      if (r.catedra) sub.catedras.add(r.catedra);

      var comKey = r.catedra + '||' + r.comision;
      if (!sub.comMap[comKey]) {
        sub.comMap[comKey] = {
          sample: r,
          catedra: r.catedra,
          tipoClase: r.tipoClase || '',
          comision: r.comision,
          finalObligatorio: !!r.finalObligatorio,
          blocks: []
        };
        sub.commissions.push(sub.comMap[comKey]);
      }
      sub.comMap[comKey].blocks.push(r);
      if (r.finalObligatorio) sub.comMap[comKey].finalObligatorio = true;
    });
    return bySubject;
  }

  function renderCatalogControls() {
    var data = window.URBANA_COMISIONES_VERANO || [];
    var tabsHost = document.querySelector('#verano-catalog-overlay .verano-career-tabs');
    if (tabsHost) {
      tabsHost.innerHTML = CAREERS.map(function (c) {
        var count = new Set(data.filter(function (r) { return r.carrera === c.id; }).map(function (r) { return r.materia; })).size;
        var selected = state.career === c.id;
        return '<button type="button" role="tab" class="verano-career-tab" aria-selected="' + String(selected) + '" data-verano-career="' + c.id + '">'
          + esc(c.label) + (count ? ' <span>' + count + '</span>' : '') + '</button>';
      }).join('');
      tabsHost.querySelectorAll('[data-verano-career]').forEach(function (btn) {
        btn.onclick = function () {
          state.career = btn.dataset.veranoCareer;
          state.filter = 'all';
          renderCatalogControls();
          renderCatalogList();
        };
      });
    }

    var careerRows = data.filter(function (r) { return r.carrera === state.career; });
    var types = new Set(careerRows.map(function (r) { return r.tipoMateria; }).filter(Boolean));
    var hasVirtual = careerRows.some(function (r) { return r.edificio === 'Campus Virtual'; });

    var chips = [{ id: 'all', label: 'Todas' }];
    ['Obligatoria', 'Electiva', 'Orientación', 'Seminario', 'Idioma', 'Tecnicatura'].forEach(function (t) {
      if (types.has(t)) {
        var plural = t === 'Obligatoria' ? 'Obligatorias'
          : t === 'Electiva' ? 'Electivas'
          : t === 'Seminario' ? 'Seminarios'
          : t === 'Idioma' ? 'Idiomas'
          : t;
        chips.push({ id: t, label: plural });
      }
    });
    if (hasVirtual) chips.push({ id: 'virtual', label: '💻 Virtual' });

    var chipsHost = document.getElementById('verano-filter-chips');
    if (chipsHost) {
      chipsHost.innerHTML = chips.map(function (ch) {
        return '<button type="button" class="verano-filter-chip" aria-pressed="' + String(state.filter === ch.id) + '" data-verano-filter="' + esc(ch.id) + '">' + esc(ch.label) + '</button>';
      }).join('');
      chipsHost.querySelectorAll('[data-verano-filter]').forEach(function (btn) {
        btn.onclick = function () {
          state.filter = btn.dataset.veranoFilter;
          renderCatalogControls();
          renderCatalogList();
        };
      });
    }
  }

  function renderCatalogList() {
    var listHost = document.getElementById('verano-catalog-list');
    var footerStatus = document.getElementById('verano-footer-status');
    if (!listHost) return;
    var prevScroll = listHost.scrollTop;

    var selectedCount = new Set(getSelectedVerano(state.career).map(function (c) { return c.materia; })).size;
    if (footerStatus) {
      footerStatus.innerHTML = selectedCount
        ? '<strong>' + selectedCount + '</strong> ' + (selectedCount === 1 ? 'materia sumada' : 'materias sumadas') + ' a Verano 2027'
        : 'Sumá las materias que quieras cursar este verano.';
    }

    if (state.loading && !window.URBANA_COMISIONES_VERANO) {
      listHost.innerHTML = '<div class="verano-empty-state">Cargando oferta de Verano 2027…</div>';
      return;
    }

    var data = (window.URBANA_COMISIONES_VERANO || []).filter(function (r) {
      return r.carrera === state.career;
    });
    var subjects = groupSubjects(data);
    var q = norm(state.search);

    var visible = subjects.filter(function (s) {
      if (state.filter === 'virtual' && !s.hasVirtual) return false;
      if (state.filter !== 'all' && state.filter !== 'virtual' && s.tipoMateria !== state.filter) return false;
      if (q) {
        var hay = norm(s.materia + ' ' + s.codigo + ' ' + Array.from(s.catedras).join(' '));
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (!visible.length) {
      listHost.innerHTML = '<div class="verano-empty-state">No encontramos materias con ese filtro. Probá limpiando la búsqueda.</div>';
      return;
    }

    listHost.innerHTML = visible.map(function (sub) {
      var expandKey = state.career + '||' + sub.materia;
      var isExpanded = state.expanded.has(expandKey);
      var hasSelected = sub.commissions.some(function (c) { return isComisionSelected(c.sample); });
      var catedraList = Array.from(sub.catedras);
      var catedraLabel = catedraList.length === 1
        ? 'Cátedra ' + catedraList[0]
        : 'Cátedras ' + catedraList.join(' · ');
      var comCountLabel = sub.commissions.length + (sub.commissions.length === 1 ? ' horario' : ' comisiones');

      var comsHTML = sub.commissions.map(function (com, idx) {
        var isAdded = isComisionSelected(com.sample);
        var isTeo = com.tipoClase === 'TEO' || /^teo/i.test(com.comision);
        var daysHTML = com.blocks.map(function (b) {
          var isVirt = b.edificio === 'Campus Virtual';
          var placeText = isVirt
            ? (b.aula || 'Campus Virtual')
            : (b.edificio === 'A Confirmar' ? 'Sede a confirmar' : b.edificio + (b.aula ? ' · Aula ' + b.aula : ''));
          return '<div class="verano-com-day">'
            + '<strong>' + esc(b.dia) + '</strong> ' + esc(b.inicio) + '–' + esc(b.fin)
            + ' · <span class="verano-com-place' + (isVirt ? ' verano-com-place--virtual' : '') + '">' + esc(placeText) + '</span>'
            + '</div>';
        }).join('');

        return '<div class="verano-com-row' + (isAdded ? ' is-added' : '') + '">'
          + '<div class="verano-com-info">'
            + '<div class="verano-com-meta">'
              + '<span class="verano-com-type' + (isTeo ? ' is-teo' : '') + '">' + esc(com.tipoClase || (isTeo ? 'TEO' : 'T/P')) + '</span>'
              + '<strong>Com. ' + esc(com.comision) + '</strong> · ' + esc(com.catedra)
              + (com.finalObligatorio && !sub.hasFinalObligatorio ? '<span class="verano-badge verano-badge--final">Final obligatorio</span>' : '')
            + '</div>'
            + '<div class="verano-com-days">' + daysHTML + '</div>'
          + '</div>'
          + '<button type="button" class="verano-toggle-btn' + (isAdded ? ' is-added' : '') + '" data-verano-sub="' + esc(sub.materia) + '" data-verano-com="' + idx + '">'
            + (isAdded ? '✓ Sumada' : '+ Sumar')
          + '</button>'
          + '</div>';
      }).join('');

      return '<article class="verano-subject-card' + (isExpanded ? ' is-expanded' : '') + (hasSelected ? ' has-selected' : '') + '">'
        + '<button type="button" class="verano-card-toggle" aria-expanded="' + String(isExpanded) + '" data-verano-expand="' + esc(sub.materia) + '">'
          + '<div class="verano-subject-head">'
            + (sub.tipoMateria ? '<span class="verano-subject-eyebrow">' + esc(sub.tipoMateria) + ' · ' + esc(comCountLabel) + '</span>' : '')
            + '<h3 class="verano-subject-title">' + esc(sub.materia) + '</h3>'
            + '<div class="verano-subject-catedra">' + esc(catedraLabel) + '</div>'
            + ((hasSelected || sub.hasVirtual || sub.hasFinalObligatorio) ? '<div class="verano-subject-badges">'
              + (hasSelected ? '<span class="verano-badge verano-badge--selected">✓ En tu horario</span>' : '')
              + (sub.hasVirtual ? '<span class="verano-badge verano-badge--virtual">💻 Campus Virtual</span>' : '')
              + (sub.hasFinalObligatorio ? '<span class="verano-badge verano-badge--final" title="Esta materia no tiene promoción directa; rinde final obligatorio (5 al 10 de abril)">Final obligatorio</span>' : '')
            + '</div>' : '')
          + '</div>'
          + '<span class="verano-card-chevron" aria-hidden="true">'
            + '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>'
          + '</span>'
        + '</button>'
        + '<div class="verano-com-panel"' + (isExpanded ? '' : ' hidden') + '>'
          + (sub.nota ? '<p class="verano-com-note">' + esc(sub.nota) + '</p>' : '')
          + '<div class="verano-com-list">' + comsHTML + '</div>'
        + '</div>'
        + '</article>';
    }).join('');
    listHost.scrollTop = prevScroll;

    var subjectByName = {};
    visible.forEach(function (s) { subjectByName[s.materia] = s; });

    listHost.querySelectorAll('[data-verano-expand]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = state.career + '||' + btn.dataset.veranoExpand;
        if (state.expanded.has(key)) state.expanded.delete(key);
        else state.expanded.add(key);
        renderCatalogList();
      });
    });

    listHost.querySelectorAll('[data-verano-sub]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        var sub = subjectByName[btn.dataset.veranoSub];
        var com = sub && sub.commissions[parseInt(btn.dataset.veranoCom, 10)];
        if (!com) return;
        btn.disabled = true;
        try {
          if (typeof window.toggleComision !== 'function' && typeof window.ensureUrbanaTools === 'function') {
            await window.ensureUrbanaTools();
          }
          if (typeof window.toggleComision === 'function') {
            window.toggleComision(com.sample);
          }
        } catch (_) {
          window.UrbanaEveryday?.notify('No pudimos guardar esta comisión. Volvé a intentarlo.');
        } finally {
          btn.disabled = false;
          renderCatalogList();
        }
      });
    });
  }

  function openTeaser() {
    createOverlays();
    state.opener = document.activeElement;
    loadVeranoData().catch(function () {});
    var teaser = document.getElementById('verano-teaser-overlay');
    teaser.classList.add('open');
    document.body.style.overflow = 'hidden';
    teaser.querySelector('.verano-teaser-box')?.focus({ preventScroll: true });
  }

  function closeTeaser(permanently) {
    var teaser = document.getElementById('verano-teaser-overlay');
    if (teaser) teaser.classList.remove('open');
    if (!document.getElementById('verano-catalog-overlay')?.classList.contains('open')) {
      document.body.style.overflow = '';
    }
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
      if (permanently) localStorage.setItem(DISMISS_KEY, '1');
    } catch (_) {}
    if (state.opener && state.opener.isConnected) state.opener.focus({ preventScroll: true });
  }

  function openCatalog(career) {
    createOverlays();
    state.opener = document.activeElement;
    state.career = ['cp', 'comu', 'rt'].indexOf(career) !== -1 ? career : getActiveCareer();
    state.filter = 'all';
    state.search = '';
    var input = document.getElementById('verano-search-input');
    var clear = document.getElementById('verano-search-clear');
    if (input) input.value = '';
    if (clear) clear.hidden = true;

    var catalog = document.getElementById('verano-catalog-overlay');
    catalog.classList.add('open');
    document.body.style.overflow = 'hidden';

    renderCatalogControls();
    renderCatalogList();

    loadVeranoData().then(function () {
      renderCatalogControls();
      renderCatalogList();
    }).catch(function () {
      var listHost = document.getElementById('verano-catalog-list');
      if (listHost) {
        listHost.innerHTML = '<div class="verano-empty-state">No pudimos cargar los horarios de verano. Revisá tu conexión y volvé a intentar.</div>';
      }
    });

    catalog.querySelector('.verano-catalog-box')?.focus({ preventScroll: true });
  }

  function closeCatalog() {
    var catalog = document.getElementById('verano-catalog-overlay');
    if (catalog) catalog.classList.remove('open');
    document.body.style.overflow = '';
    if (state.opener && state.opener.isConnected) state.opener.focus({ preventScroll: true });
  }

  function injectNavTriggers() {
    var nav = document.getElementById('main-nav');
    if (!nav) return;

    if (!document.getElementById('nav-verano-btn-desktop')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'nav-verano-btn-desktop';
      btn.className = 'nav-verano-btn';
      btn.innerHTML = sunIconSVG + '<span>Verano 2027</span>';
      btn.title = 'Ver oferta de cursada de verano 2027';
      btn.onclick = function () { openCatalog(getActiveCareer()); };
      var authActions = nav.querySelector('.nav-auth-actions') || nav.querySelector('.hamburger');
      if (authActions) nav.insertBefore(btn, authActions);
      else nav.appendChild(btn);
    }

    var navLinks = document.getElementById('nav-links-cp');
    if (navLinks && !navLinks.querySelector('.nav-verano-mobile')) {
      var li = document.createElement('li');
      li.className = 'nav-verano-mobile';
      var mBtn = document.createElement('button');
      mBtn.type = 'button';
      mBtn.className = 'nav-verano-btn nav-verano-btn--mobile';
      mBtn.innerHTML = sunIconSVG + '<span>Oferta Verano 2027</span>';
      mBtn.onclick = function () {
        if (typeof window.closeMobileMenu === 'function') window.closeMobileMenu();
        openCatalog(getActiveCareer());
      };
      li.appendChild(mBtn);
      var scheduleLi = navLinks.querySelector('#nav-schedule-link')?.closest('li');
      if (scheduleLi) scheduleLi.after(li);
      else navLinks.appendChild(li);
    }
  }

  function shouldAutoOpen() {
    if (!document.getElementById('main-nav') || !document.getElementById('career-cp')) return false;
    try {
      if (localStorage.getItem(DISMISS_KEY) === '1') return false;
      if (sessionStorage.getItem(SEEN_KEY) === '1') return false;
    } catch (_) {}
    var params = new URLSearchParams(window.location.search);
    if (params.get('tool')) return false;
    if (document.querySelector('.modal-overlay.open, .modal-overlay.active, dialog[open]')) return false;
    var cal = window.UrbanaCalendar;
    if (cal && Array.isArray(cal.events) && typeof cal.today === 'function') {
      var finals = cal.events.find(function (ev) { return ev.id === 'verano-finales'; });
      if (finals && cal.today() > finals.end) return false;
    }
    return true;
  }

  function getModalFocusable(dialogBox) {
    if (!dialogBox) return [];
    return Array.prototype.slice.call(
      dialogBox.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) {
      return !el.disabled && !el.hidden && el.getClientRects().length > 0;
    });
  }

  function init() {
    injectNavTriggers();

    document.addEventListener('keydown', function (e) {
      if (document.querySelector('dialog[open]')) return;
      var catalogOverlay = document.getElementById('verano-catalog-overlay');
      var teaserOverlay = document.getElementById('verano-teaser-overlay');
      var activeBox = catalogOverlay?.classList.contains('open')
        ? catalogOverlay.querySelector('.verano-catalog-box')
        : (teaserOverlay?.classList.contains('open') ? teaserOverlay.querySelector('.verano-teaser-box') : null);
      if (!activeBox) return;

      if (e.key === 'Escape') {
        if (catalogOverlay?.classList.contains('open')) closeCatalog();
        else closeTeaser(false);
        return;
      }
      if (e.key === 'Tab') {
        var items = getModalFocusable(activeBox);
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || !activeBox.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !activeBox.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    document.addEventListener('comisionesChanged', function () {
      if (document.getElementById('verano-catalog-overlay')?.classList.contains('open')) {
        renderCatalogList();
      }
    });

    if (shouldAutoOpen()) {
      window.setTimeout(function () {
        if (shouldAutoOpen()) openTeaser();
      }, 650);
    }
  }

  window.UrbanaVerano = {
    openTeaser: openTeaser,
    openCatalog: openCatalog,
    close: function () { closeCatalog(); closeTeaser(false); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
