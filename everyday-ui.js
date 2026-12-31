(function(){
  'use strict';
  let notice, timer;
  function notify(text, action){
    if(!notice){
      notice=document.createElement('aside');notice.className='everyday-notice';
      notice.innerHTML='<span role="status" aria-live="polite"></span><button type="button" data-undo>Deshacer</button><button type="button" data-close aria-label="Cerrar aviso">×</button>';
      notice.querySelector('[data-close]').onclick=()=>notice.hidden=true;
    }
    (document.querySelector('dialog[open]')||document.body).append(notice);
    notice.querySelector('span').textContent=text;
    const button=notice.querySelector('[data-undo]');button.hidden=!action;button.onclick=action||null;
    notice.hidden=false;clearTimeout(timer);
    if(!action)timer=setTimeout(()=>notice.hidden=true,4500);
  }
  // Restore only the last edit, within the same account, without overwriting later edits.
  function undo(key,before,after,refresh){
    const owner=window.UrbanaState.scope;
    return ()=>{
      if(owner!==window.UrbanaState.scope||window.UrbanaState.getItem(key)!==after){notify('Hay cambios posteriores. Conservamos tu versión actual.');return;}
      try{before===null?UrbanaState.removeItem(key):UrbanaState.setItem(key,before);refresh?.();notify('Cambio deshecho.');}
      catch(_){notify('No pudimos recuperar el cambio. Volvé a intentarlo.');}
    };
  }
  window.UrbanaEveryday={notify,undo};

  // ── 60fps progressive micro-interactions (sliding indicators + view entrance) ──
  function initDesignMotion(){
    // Enable :active tactile feedback reliably on iOS Safari
    document.addEventListener('touchstart',function(){},{passive:true});

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function getCareerFromBtn(btn){
      if(!btn) return 'cp';
      const dc = btn.getAttribute('data-guia-career');
      if(dc) return dc;
      if(btn.classList.contains('active-comu') || btn.id==='btn-comu') return 'comu';
      if(btn.classList.contains('active-rt') || btn.id==='btn-rt') return 'rt';
      return 'cp';
    }

    // 1. Career switcher sliding indicator
    function mountCareerIndicator(switcher){
      if(!switcher || switcher.dataset.dpIndicatorMounted) return;
      switcher.dataset.dpIndicatorMounted='1';
      switcher.classList.add('dp-has-indicator');
      const bar=document.createElement('span');
      bar.className='dp-career-indicator';
      bar.setAttribute('aria-hidden','true');
      bar.dataset.ready='0';
      switcher.appendChild(bar);

      let ready=false;
      function sync(){
        const active=switcher.querySelector('.career-option.active-cp, .career-option.active-comu, .career-option.active-rt, .career-option.active, .career-option[aria-selected="true"]');
        if(!active || !active.offsetWidth) return;
        bar.setAttribute('data-career', getCareerFromBtn(active));
        bar.style.width=active.offsetWidth+'px';
        bar.style.transform='translate3d('+active.offsetLeft+'px, 0, 0)';
        if(!ready){
          ready=true;
          if(reducedMotion){
            bar.dataset.ready='1';
          } else {
            requestAnimationFrame(()=>requestAnimationFrame(()=>{ bar.dataset.ready='1'; }));
          }
        }
      }

      const mo=new MutationObserver(sync);
      switcher.querySelectorAll('.career-option').forEach(btn=>{
        mo.observe(btn,{attributes:true,attributeFilter:['class','aria-selected']});
      });
      if(window.ResizeObserver){
        const ro=new ResizeObserver(sync);
        ro.observe(switcher);
      }
      window.addEventListener('resize',sync,{passive:true});
      if(document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
      sync();
      setTimeout(sync,120);
    }

    // 2. Multi-row capable sliding pill background for filter groups
    function mountPillSlider(container, chipSelector){
      if(!container || container.dataset.dpSliderMounted) return;
      container.dataset.dpSliderMounted='1';
      container.classList.add('dp-has-slider');
      const slider=document.createElement('span');
      slider.className='dp-pill-slider';
      slider.setAttribute('aria-hidden','true');
      slider.dataset.ready='0';
      container.insertBefore(slider, container.firstChild);

      let ready=false;
      function sync(){
        const active=container.querySelector(chipSelector+'.active');
        if(!active || !active.offsetWidth || !active.offsetHeight){
          slider.style.opacity='0';
          return;
        }
        slider.style.opacity='';
        slider.style.width=active.offsetWidth+'px';
        slider.style.height=active.offsetHeight+'px';
        slider.style.transform='translate3d('+active.offsetLeft+'px, '+active.offsetTop+'px, 0)';
        if(!ready){
          ready=true;
          if(reducedMotion){
            slider.dataset.ready='1';
          } else {
            requestAnimationFrame(()=>requestAnimationFrame(()=>{ slider.dataset.ready='1'; }));
          }
        }
      }

      const mo=new MutationObserver(sync);
      mo.observe(container,{subtree:true,attributes:true,attributeFilter:['class'],childList:true});
      if(window.ResizeObserver){
        const ro=new ResizeObserver(sync);
        ro.observe(container);
      }
      window.addEventListener('resize',sync,{passive:true});
      if(document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
      sync();
      setTimeout(sync,120);
    }

    function scanInteractiveGroups(){
      document.querySelectorAll('.career-switcher').forEach(mountCareerIndicator);
      document.querySelectorAll('.guia-kind-pills').forEach(el=>mountPillSlider(el,'.faq-chip'));
      document.querySelectorAll('.faq-hub-topic-chips').forEach(el=>mountPillSlider(el,'.faq-topic-chip'));
      document.querySelectorAll('.ori-chips').forEach(el=>mountPillSlider(el,'.ori-chip'));
    }

    scanInteractiveGroups();
    // Catch FAQ hubs & CP Orientaciones chips mounted dynamically after DOMContentLoaded
    const bodyObserver=new MutationObserver(()=>{
      document.querySelectorAll('.faq-hub-topic-chips:not([data-dp-slider-mounted])').forEach(el=>mountPillSlider(el,'.faq-topic-chip'));
      document.querySelectorAll('.ori-chips:not([data-dp-slider-mounted])').forEach(el=>mountPillSlider(el,'.ori-chip'));
    });
    bodyObserver.observe(document.body,{childList:true,subtree:true});

    // 3. Smooth view entrance on Home <-> Materia navigation
    if(!reducedMotion){
      function playViewEnter(el){
        if(!el) return;
        clearTimeout(el._dpEnterTimer);
        el.classList.remove('dp-view-enter');
        void el.offsetWidth;
        el.classList.add('dp-view-enter');
        const cleanup=()=>{ el.classList.remove('dp-view-enter'); };
        el.addEventListener('animationend',cleanup,{once:true});
        el._dpEnterTimer=setTimeout(cleanup,380);
      }

      function watchMateriaView(id, isVisibleFn){
        const el=document.getElementById(id);
        if(!el) return;
        let lastKey='';
        function check(){
          if(!isVisibleFn(el)){ lastKey=''; return; }
          const titleEl=el.querySelector('.mh-title');
          const title=titleEl ? titleEl.textContent.trim() : '';
          if(!title) return;
          if(title!==lastKey){
            lastKey=title;
            playViewEnter(el);
          }
        }
        const mo=new MutationObserver(check);
        mo.observe(el,{attributes:true,attributeFilter:['class','style'],childList:true,subtree:true});
        // Check initial state (e.g. direct materia URL load)
        if(isVisibleFn(el)){
          const titleEl=el.querySelector('.mh-title');
          if(titleEl) lastKey=titleEl.textContent.trim();
        }
      }

      watchMateriaView('view-materia', el=>el.classList.contains('active'));
      watchMateriaView('comu-materia-view', el=>el.style.display!=='none' && el.childElementCount>0);
      watchMateriaView('rt-materia-view', el=>el.style.display!=='none' && el.childElementCount>0);

      // Gentle entrance when returning from a materia back to Home
      const viewHome=document.getElementById('view-home');
      if(viewHome){
        let wasActive=viewHome.classList.contains('active');
        new MutationObserver(()=>{
          const nowActive=viewHome.classList.contains('active');
          if(nowActive && !wasActive) playViewEnter(viewHome);
          wasActive=nowActive;
        }).observe(viewHome,{attributes:true,attributeFilter:['class']});
      }
    }

    // 4. Compact quick-access buttons + "Listado de materias" divider (Option A, no count)
    document.querySelectorAll('.tools-hub').forEach(hub=>{
      if(hub.dataset.dpCompactReady) return;
      hub.dataset.dpCompactReady='1';
      hub.querySelectorAll('.tool-button').forEach(btn=>{
        if(btn.querySelector('.dp-qbtn-arr')) return;
        const txt = btn.textContent.trim();
        const isPdf = /pdf/i.test(txt);
        const label = document.createElement('span');
        label.textContent = txt;
        const arr = document.createElement('span');
        arr.className = 'dp-qbtn-arr';
        arr.setAttribute('aria-hidden','true');
        arr.textContent = isPdf ? '↗' : '→';
        btn.replaceChildren(label, arr);
      });
      if(!hub.nextElementSibling || !hub.nextElementSibling.classList.contains('dp-materias-list-head')){
        const head = document.createElement('div');
        head.className = 'dp-materias-list-head';
        head.innerHTML = '<strong>Listado de materias</strong><span>Tocá una para ver cátedras</span>';
        hub.insertAdjacentElement('afterend', head);
      }
    });

    // 5. 2A · Compact numbered Cuenta card (replaces 3 giant emoji cards)
    document.querySelectorAll('.beneficios-registro').forEach(sec=>{
      if(sec.dataset.dpCuentaReady) return;
      sec.dataset.dpCuentaReady='1';
      const inner = sec.querySelector('.beneficios-inner');
      const title = sec.querySelector('.beneficios-titulo');
      if(inner && title && !inner.querySelector('.dp-cuenta-kicker')){
        const kicker = document.createElement('div');
        kicker.className = 'dp-cuenta-kicker';
        kicker.textContent = 'Cuenta gratuita';
        title.before(kicker);
      }
      sec.querySelectorAll('.beneficio-card').forEach((card, idx)=>{
        const icon = card.querySelector('.beneficio-icon');
        if(icon) icon.textContent = String(idx + 1).padStart(2, '0');
      });
      const cta = sec.querySelector('.beneficios-cta');
      if(cta && !cta.closest('.dp-cuenta-actions')){
        const wrap = document.createElement('div');
        wrap.className = 'dp-cuenta-actions';
        cta.before(wrap);
        wrap.appendChild(cta);
        const login = document.createElement('a');
        login.className = 'dp-cuenta-login';
        login.href = '/login.html';
        login.textContent = 'Ya tengo cuenta · Iniciar sesión';
        wrap.appendChild(login);
      }
    });

    // 6. 3B · Group Links utiles categories into clean white cards (CP, Comu, RT)
    function groupLinksContainer(container, catSel, gridSel){
      if(!container || container.dataset.dpLinksGrouped) return;
      const cats = [...container.querySelectorAll(':scope > ' + catSel)];
      if(!cats.length) return;
      container.dataset.dpLinksGrouped = '1';
      const wrap = document.createElement('div');
      wrap.className = 'dp-links-groups-wrap';
      cats[0].before(wrap);
      cats.forEach(cat=>{
        const nextGrid = cat.nextElementSibling;
        // Clean stray leading emojis from category headers (e.g. RT_LINKS)
        if(!cat.querySelector('svg')){
          cat.textContent = cat.textContent.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, '').trim();
        }
        const card = document.createElement('div');
        card.className = 'dp-links-group-card';
        card.appendChild(cat);
        if(nextGrid && nextGrid.matches(gridSel)) card.appendChild(nextGrid);
        wrap.appendChild(card);
      });
    }

    groupLinksContainer(document.querySelector('#links .links-inner'), '.links-categoria', '.links-grid');
    groupLinksContainer(document.querySelector('#comu-links .comu-sec, #comu-links .comu-links-inner'), '.comu-links-categoria', '.comu-links-grid');
    const rtLinksContent = document.getElementById('rt-links-content');
    if(rtLinksContent){
      const tryRtLinks = ()=>groupLinksContainer(rtLinksContent, '.rt-links-categoria', '.rt-links-grid');
      tryRtLinks();
      new MutationObserver(tryRtLinks).observe(rtLinksContent, {childList:true});
    }

    // 7. Hero Option 3 · Clean career labels (no "FSOC UBA"), absolute logo path & emoji-free tools
    const cpBadge = document.querySelector('#career-cp .hero .badge');
    if(cpBadge) cpBadge.textContent = 'Ciencia Política';
    const comuBadge = document.querySelector('#career-comu .comu-hero .comu-badge');
    if(comuBadge) comuBadge.textContent = 'Comunicación';
    const rtBadge = document.querySelector('#career-rt .rt-hero .rt-badge');
    if(rtBadge) rtBadge.textContent = 'Relaciones del Trabajo';

    document.querySelectorAll('.hero-logo-img, .rt-hero-logo-img').forEach(img=>{
      const s = img.getAttribute('src') || '';
      if(s && !s.startsWith('/') && !s.startsWith('http')) img.setAttribute('src', '/' + s);
    });

    document.querySelectorAll('#career-cp .hero .hero-cta, #career-comu .comu-hero .hero-cta, #career-rt .rt-hero .rt-hero-cta').forEach(btn=>{
      if(btn.dataset.dpHeroCtaReady) return;
      btn.dataset.dpHeroCtaReady = '1';
      const txt = btn.textContent.replace(/[→↗]+/g, '').trim() || 'Explorar materias';
      const label = document.createElement('span');
      label.className = 'dp-cta-label';
      label.textContent = txt;
      const badge = document.createElement('span');
      badge.className = 'dp-cta-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = '→';
      btn.replaceChildren(label, badge);
    });

    document.querySelectorAll('.hero-tools-row .hero-tool-pill').forEach(el=>{
      if(el.dataset.dpHeroToolReady) return;
      el.dataset.dpHeroToolReady = '1';
      const clean = el.textContent.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, '').trim();
      const shortMap = {
        'Ver mi progreso': 'Mi progreso',
        'Preguntas frecuentes': 'Preguntas frecuentes'
      };
      const label = document.createElement('span');
      label.textContent = shortMap[clean] || clean;
      const arr = document.createElement('span');
      arr.className = 'dp-hero-tool-arr';
      arr.setAttribute('aria-hidden', 'true');
      arr.textContent = '↗';
      el.replaceChildren(label, arr);
    });
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',initDesignMotion);
  } else {
    initDesignMotion();
  }
})();

