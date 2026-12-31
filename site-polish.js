/* Shared presentation and interaction helpers; academic rules stay in each career. */
(function () {
  'use strict';
  const careers = [
    {id:'cp', modal:'modal-calc', input:'search-input', grid:'materias-grid', empty:'no-results', filter:'filterMaterias', reset:'calcReset', update:'calcUpdate', load:'calcLoadState', keys:['hdr_cp_approved','hdr_cp_cbc'], open:'goMateria', home:'goHome'},
    {id:'comu', modal:'modal-calc-comu', input:'comu-search-input', grid:'comu-grid-container', empty:'comu-no-results', filter:'filterComuMaterias', reset:'comuCalcReset', update:'comuCalcUpdate', load:'comuCalcLoadState', keys:['hdr_comu_approved','hdr_comu_cbc'], open:'goComuMateria', home:'goComuHome'},
    {id:'rt', modal:'modal-calc-rt', input:'rt-search-input', grid:'rt-materias-grid', empty:'rt-no-results', filter:'renderRtGrid', reset:'rtCalcReset', update:'rtCalcUpdate', load:'rtCalcLoadState', keys:['rtCalcState']}
  ];
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  window.UrbanaUX = {normalize, resetConfirmed:false, requestReset, requestCourseLoad};
  let undo = null;
  let previousDialog = null;
  let dialogOpener = null;
  let toast;
  let undoButton;
  let resetDialog;
  let noticeTimer;

  function requestCourseLoad(replaceBoard) {
    return new Promise(resolve => {
      const opener=document.activeElement;
      const dialog=document.createElement('dialog');
      dialog.className='ux-confirm ux-course-load';
      dialog.setAttribute('aria-labelledby','ux-course-load-title');
      dialog.innerHTML='<form><h2 id="ux-course-load-title">Autocompletar mi carrera</h2><p>Elegí cuántas materias querés cursar por cuatrimestre.</p><label for="ux-course-load-input">Materias por cuatrimestre</label><input id="ux-course-load-input" type="number" min="1" max="10" step="1" value="3" required><small>Una carga de 3 o 4 materias suele ser un buen punto de partida.</small><p class="ux-course-load-note"></p><div><button type="button" data-cancel>Cancelar</button><button type="submit" data-generate>Generar plan</button></div></form>';
      dialog.querySelector('.ux-course-load-note').textContent=replaceBoard?'Se reemplazará el tablero actual. Las materias aprobadas se conservarán.':'Se conservarán las materias que ya agregaste al tablero.';
      function finish(value){dialog.close();dialog.remove();if(opener?.isConnected)opener.focus({preventScroll:true});resolve(value);}
      dialog.querySelector('[data-cancel]').onclick=()=>finish(null);
      dialog.addEventListener('cancel',e=>{e.preventDefault();finish(null);});
      dialog.querySelector('form').onsubmit=e=>{e.preventDefault();const input=dialog.querySelector('input');if(input.reportValidity())finish(input.valueAsNumber);};
      document.body.append(dialog);dialog.showModal();dialog.querySelector('input').focus();dialog.querySelector('input').select();
    });
  }

  function notify(message, action) {
    const current = activeDialog();
    (current?.querySelector('.calc-modal-box') || document.body).append(toast);
    toast.querySelector('span').textContent = message;
    undoButton.hidden = !action;
    undoButton.onclick = action || null;
    toast.hidden = false;
    clearTimeout(noticeTimer);
    if (!action) noticeTimer = setTimeout(() => { toast.hidden = true; }, 3500);
  }

  function requestReset(id, callback) {
    const c = careers.find(item => item.id === id);
    const snapshot = c.keys.map(key => [key, UrbanaState.getItem(key)]);
    const owner = UrbanaState.scope;
    resetDialog.querySelector('p').textContent = 'Se desmarcarán las materias de esta carrera. Podés recuperar este reinicio con Deshacer.';
    resetDialog.querySelector('[data-confirm]').onclick = () => {
      resetDialog.close();
      if (UrbanaState.scope !== owner) { notify('La cuenta cambió; volvé a abrir la calculadora.'); return; }
      window.UrbanaUX.resetConfirmed = true;
      try { callback(); } finally { window.UrbanaUX.resetConfirmed = false; }
      undo = () => {
        if (UrbanaState.scope !== owner) { undo = null; notify('La cuenta cambió; este reinicio pertenece a la cuenta anterior.'); return; }
        snapshot.forEach(([key,value]) => value === null ? UrbanaState.removeItem(key) : UrbanaState.setItem(key,value));
        window[c.load]();
        window[c.update]();
        undo = null;
        notify('Progreso recuperado.');
      };
      notify('Progreso reiniciado.', () => undo && undo());
    };
    resetDialog.showModal();
    resetDialog.querySelector('[data-cancel]').focus();
  }

  function enhanceCalc(c) {
    const modal = document.getElementById(c.modal);
    if (!modal) return;
    document.body.append(modal);
    const box = modal.querySelector('.calc-modal-box');
    const body = box.querySelector('.calc-modal-body');
    const checks = body.querySelector('.calc-checks-panel');
    const results = body.querySelector('.calc-results-panel');
    modal.dataset.career = c.id;
    box.setAttribute('role','dialog');
    box.setAttribute('aria-modal','true');
    const heading = box.querySelector('h2');
    heading.id = c.id + '-progress-heading';
    box.setAttribute('aria-labelledby', heading.id);
    box.querySelector('.modal-close').setAttribute('aria-label','Cerrar calculadora');
    const summary = document.createElement('div');
    summary.className = 'ux-calc-summary';
    summary.append(results.querySelector('.calc-progress-card'),results.querySelector('.calc-stats-row'));
    body.before(summary);
    const tabs = document.createElement('div');
    tabs.className = 'ux-calc-tabs';
    tabs.setAttribute('role','tablist');
    tabs.setAttribute('aria-label','Vista de la calculadora');
    checks.id = c.id + '-progress-checks';
    results.id = c.id + '-progress-results';
    for (const [key,label,panel] of [['checks','Marcar materias',checks],['results','Ver próximos pasos',results]]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.setAttribute('role','tab');
      button.id = c.id + '-tab-' + key;
      button.setAttribute('aria-controls',panel.id);
      button.setAttribute('aria-selected',String(key === 'checks'));
      button.tabIndex = key === 'checks' ? 0 : -1;
      button.onclick = () => {
        modal.dataset.panel = key;
        tabs.querySelectorAll('button').forEach(b => {
          const selected = b === button;
          b.setAttribute('aria-selected',String(selected));
          b.tabIndex = selected ? 0 : -1;
        });
        body.scrollTop = 0;
      };
      button.onkeydown = e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const other = [...tabs.children].find(b => b !== button);
          other.click(); other.focus();
        }
      };
      tabs.append(button);
    }
    modal.dataset.panel = 'checks';
    summary.after(tabs);
    const hint = document.createElement('p');
    hint.className = 'ux-calc-hint';
    hint.textContent = 'Marcá solo las materias aprobadas. El avance se actualiza automáticamente.';
    checks.prepend(hint);
    modal.addEventListener('change', () => {
      undo = null;
      notify('Progreso actualizado.');
    });
    const groups = checks.querySelector('[id$="groups-container"]');
    if (groups) {
      const updateGroups = () => {
        groups.querySelectorAll('.calc-group').forEach(group => {
          const title = group.querySelector('.calc-group-title');
          if (!title) return;
          let badge = title.querySelector('.ux-group-count');
          if (!badge) { badge = document.createElement('span'); badge.className = 'ux-group-count'; title.append(badge); }
          const inputs = group.querySelectorAll('input[type="checkbox"]');
          badge.textContent = [...inputs].filter(input => input.checked).length + '/' + inputs.length + ' marcadas';
        });
      };
      new MutationObserver(updateGroups).observe(groups,{childList:true});
      // Update badges only after user changes; avoid observing our own text changes.
      modal.addEventListener('change',updateGroups);
      const update = window[c.update];
      const badgeEl = summary.querySelector('.calc-percent-badge');
      let lastPct = badgeEl ? badgeEl.textContent : '';
      let badgeInitialized = false;
      window[c.update] = function () {
        const result = update.apply(this,arguments);
        updateGroups();
        if (badgeEl) {
          const nextPct = badgeEl.textContent;
          if (badgeInitialized && nextPct !== lastPct) {
            badgeEl.classList.remove('ux-badge-pop');
            void badgeEl.offsetWidth;
            badgeEl.classList.add('ux-badge-pop');
          }
          lastPct = nextPct;
          badgeInitialized = true;
        }
        return result;
      };
    }
  }

  function enhanceSearch(c) {
    const input = document.getElementById(c.input);
    const grid = document.getElementById(c.grid);
    const empty = document.getElementById(c.empty);
    if (!input || !grid || !empty) return;
    const tools = document.createElement('div');
    tools.className = 'ux-search-tools';
    const count = document.createElement('p');
    count.className = 'ux-search-count';
    count.setAttribute('role','status');
    count.setAttribute('aria-live','polite');
    tools.append(count);
    grid.before(tools);
    empty.replaceChildren();
    const title=document.createElement('strong'); title.textContent='No encontramos coincidencias';
    const help=document.createElement('p'); help.textContent=c.id === 'rt' ? 'Probá con una palabra del nombre o quitá los filtros.' : 'Probá con una palabra del nombre o borrá la búsqueda.';
    const clear=document.createElement('button'); clear.type='button'; clear.textContent='Ver todas las materias';
    clear.onclick = () => {
      input.value='';
      if (c.id === 'rt' && document.getElementById('rt-btn-analista-filter')?.getAttribute('aria-pressed') === 'true') window.toggleRtAnalistaFilter();
      window[c.filter](''); input.focus();
    };
    empty.append(title,help,clear);
    input.setAttribute('autocomplete','off');
    input.setAttribute('spellcheck','false');
    input.setAttribute('aria-controls',grid.id);
    const original=window[c.filter];
    function refresh() {
      const cards=[...grid.querySelectorAll('.materia-card, .rt-materia-card')];
      for (const card of cards) {
        if (!card.hasAttribute('tabindex')) card.tabIndex=0;
        if (!card.hasAttribute('role')) card.setAttribute('role','button');
        if (!card.hasAttribute('aria-label')) card.setAttribute('aria-label','Ver detalles de '+ (card.querySelector('.mc-nombre,.mc-title,h3,.rt-card-nombre')?.textContent || card.textContent.split('→')[0]).trim());
      }
      const found=cards.filter(card => card.style.display!=='none').length;
      const hasQuery = Boolean(input.value && input.value.trim());
      const rtFilterOn = c.id === 'rt' && document.getElementById('rt-btn-analista-filter')?.getAttribute('aria-pressed') === 'true';
      if (hasQuery || rtFilterOn) {
        tools.hidden = false;
        count.textContent=found+' '+(found===1?'resultado':'resultados')+(hasQuery ? ' para tu búsqueda':' en título intermedio');
      } else {
        tools.hidden = true;
        count.textContent='';
      }
      empty.style.display=found ? 'none':'block';
    }
    window[c.filter]=function(query) { const value=original.apply(this,arguments); refresh(); return value; };
    grid.addEventListener('click',e => { if (e.target.closest('a')) e.stopPropagation(); },true);
    grid.addEventListener('keydown',e => {
      if (!e.defaultPrevented && (e.key==='Enter' || e.key===' ') && e.target.matches('.materia-card,.rt-materia-card')) { e.preventDefault(); e.target.click(); }
    });
    new MutationObserver(refresh).observe(grid,{childList:true});
    window[c.filter](input.value);
  }

  function preserveListing(c) {
    if (!c.open) return;
    const open=window[c.open], home=window[c.home];
    let position=null;
    window[c.open]=function () {
      const listing=document.getElementById(c.id==='cp'?'view-home':'comu-home');
      if (listing && getComputedStyle(listing).display!=='none' && (c.id!=='cp' || listing.classList.contains('active'))) {
        position={y:window.scrollY, element:document.activeElement};
      }
      return open.apply(this,arguments);
    };
    window[c.home]=function () {
      const result=home.apply(this,arguments);
      if (position) {
        const saved=position; position=null;
        requestAnimationFrame(() => { window.scrollTo({top:saved.y,behavior:'instant'}); if (saved.element?.isConnected) saved.element.focus({preventScroll:true}); });
      }
      return result;
    };
  }

  function activeDialog() {
    return [...document.querySelectorAll('.modal-overlay.open,.rt-modal-overlay.open,.comu-modal-overlay.open,#rt-materia-modal')].reverse().find(el => getComputedStyle(el).display!=='none');
  }
  function focusable(dialog) {
    return [...dialog.querySelectorAll('button,a[href],input,select,textarea,[tabindex="0"]')].filter(el => !el.disabled && el.getClientRects().length);
  }
  function loadSummerModule() {
    if (!document.getElementById('main-nav') || !document.getElementById('career-cp')) return;
    const injectScript = () => {
      if (!window.UrbanaVerano && !document.querySelector('script[src^="/verano-popup.js"]')) {
        const script = document.createElement('script');
        script.src = '/verano-popup.js?v=15';
        document.body.append(script);
      }
    };
    let link = document.querySelector('link[href^="/verano.css"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '/verano.css?v=14';
      link.onload = injectScript;
      link.onerror = injectScript;
      document.head.append(link);
    } else {
      injectScript();
    }
  }
  function init() {
    loadSummerModule();
    toast=document.createElement('div'); toast.className='ux-toast'; toast.hidden=true;
    toast.innerHTML='<span role="status" aria-live="polite"></span><button type="button" hidden>Deshacer</button><button type="button" aria-label="Cerrar aviso">×</button>';
    undoButton=toast.querySelector('button');
    toast.lastElementChild.onclick=() => { toast.hidden=true; };
    document.body.append(toast);
    resetDialog=document.createElement('dialog'); resetDialog.className='ux-confirm';
    resetDialog.setAttribute('aria-labelledby','ux-confirm-title');
    resetDialog.innerHTML='<h2 id="ux-confirm-title">¿Reiniciar este progreso?</h2><p></p><div><button type="button" data-cancel>Conservar progreso</button><button type="button" data-confirm>Reiniciar</button></div>';
    resetDialog.querySelector('[data-cancel]').onclick=() => resetDialog.close();
    document.body.append(resetDialog);
    careers.forEach(c => { enhanceCalc(c); enhanceSearch(c); preserveListing(c); });
    const initialQuery = new URLSearchParams(window.location.search).get('q');
    if (initialQuery && initialQuery.trim()) {
      const applySearchQuery = careerId => {
        const c = careers.find(item => item.id === (careerId || document.documentElement.getAttribute('data-career') || 'cp'));
        const input = c && document.getElementById(c.input);
        if (input && typeof window[c.filter] === 'function') {
          input.value = initialQuery.trim();
          window[c.filter](input.value);
        }
      };
      applySearchQuery();
      window.addEventListener('urbanaCareerReady', event => applySearchQuery(event.detail?.career), { once: true });
    }
    let lastCareer = document.documentElement.getAttribute('data-career') || 'cp';
    let careerAnimTimer = 0;
    window.addEventListener('urbanaCareerReady',event => {
      const nextCareer = event.detail?.career;
      careers.forEach(c => { if (c.id !== nextCareer) document.getElementById(c.modal)?.classList.remove('open'); });
      if (!activeDialog()) document.body.style.overflow = '';
      if (nextCareer && nextCareer !== lastCareer) {
        lastCareer = nextCareer;
        document.querySelectorAll('#career-cp, #career-comu, #career-rt').forEach(el => el.classList.remove('ux-career-enter'));
        const target = document.getElementById('career-' + nextCareer);
        if (target) {
          void target.offsetWidth;
          target.classList.add('ux-career-enter');
          clearTimeout(careerAnimTimer);
          careerAnimTimer = setTimeout(() => target.classList.remove('ux-career-enter'), 260);
        }
      }
    });
    new MutationObserver(() => {
      const dialog=activeDialog();
      if (dialog===previousDialog) return;
      if (dialog) {
        dialogOpener=document.activeElement;
        previousDialog=dialog;
        const close=dialog.querySelector('.modal-close,.rt-modal-close,.rt-materia-modal-close,button[aria-label*="Cerrar"]');
        (close || focusable(dialog)[0])?.focus({preventScroll:true});
      } else {
        previousDialog=null;
        if (dialogOpener?.isConnected) dialogOpener.focus({preventScroll:true});
        dialogOpener=null;
      }
    }).observe(document.body,{attributes:true,attributeFilter:['class','style'],subtree:true});
    document.addEventListener('keydown',e => {
      const dialog=activeDialog();
      if (!dialog || document.querySelector('dialog[open]')) return;
      if (e.key==='Escape') {
        const close=dialog.querySelector('.modal-close,.rt-modal-close,.rt-materia-modal-close,button[aria-label*="Cerrar"]');
        close?.click();
      }
      if (e.key==='Tab') {
        const items=focusable(dialog);
        const first=items[0],last=items[items.length-1];
        if (e.shiftKey && (document.activeElement===first || !dialog.contains(document.activeElement))) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && (document.activeElement===last || !dialog.contains(document.activeElement))) { e.preventDefault(); first?.focus(); }
      }
    });
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();
