/**
 * PREMIUM INTERACTIONS
 * Animaciones por scroll, Mouse Tracking optimizado y reserva de cabecera
 */
(function(){
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion) {
    // 1. SCROLL REVEAL (Efecto de aparición al bajar)
    const observerOptions = { threshold: 0.04, rootMargin: "0px 0px -20px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.dataset.revealed = '1';
        el.classList.add('is-visible');
        observer.unobserve(el);
        window.setTimeout(() => {
          el.classList.remove('reveal-on-scroll', 'is-visible');
        }, 460);
      });
    }, observerOptions);

    const selector = '.materia-card, .rt-materia-card, .consejo-card, .rt-consejo-card, .tl-item, .rt-tl-item, .sec-title, .rt-sec-title, .comu-sec-title, .stat, .comu-stat, .rt-stat';

    function observeElements(node) {
      if (!node || node.nodeType !== 1) return;
      if (node.matches && node.matches(selector) && node.dataset.revealed !== '1') {
        node.classList.add('reveal-on-scroll');
        observer.observe(node);
      }
      if (node.children && node.children.length) {
        node.querySelectorAll(selector).forEach(child => {
          if (child.dataset.revealed !== '1' && !child.classList.contains('reveal-on-scroll')) {
            child.classList.add('reveal-on-scroll');
            observer.observe(child);
          }
        });
      }
    }

    document.addEventListener("DOMContentLoaded", () => {
      observeElements(document.body);
      const mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
          mutation.addedNodes.forEach(node => observeElements(node));
        });
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    });

    // 2. MOUSE TRACKING PARA LOS BLOBS (solo dispositivos con puntero fino, limitado a 1 update/frame)
    if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let rafId = 0;
      let nextX = 0;
      let nextY = 0;
      document.addEventListener('mousemove', (e) => {
        nextX = (e.clientX / window.innerWidth - 0.5) * 80;
        nextY = (e.clientY / window.innerHeight - 0.5) * 80;
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          document.documentElement.style.setProperty('--mouse-x', `${nextX.toFixed(1)}px`);
          document.documentElement.style.setProperty('--mouse-y', `${nextY.toFixed(1)}px`);
        });
      }, { passive: true });
    }
  }
})();

// Reserva el espacio real de las barras fijas, incluso si el banner cambia de altura.
document.addEventListener('DOMContentLoaded', function () {
  var bars = [
    document.querySelector('.career-switcher'),
    document.getElementById('main-nav'),
    document.getElementById('registro-banner')
  ].filter(Boolean);
  function updateHeaderClearance() {
    var height = bars.reduce(function (total, bar) {
      return total + bar.getBoundingClientRect().height;
    }, 0);
    document.documentElement.style.setProperty('--header-clearance', (height + 20) + 'px');
  }
  var resizeObserver = new ResizeObserver(updateHeaderClearance);
  bars.forEach(function (bar) { resizeObserver.observe(bar); });
  updateHeaderClearance();
});
