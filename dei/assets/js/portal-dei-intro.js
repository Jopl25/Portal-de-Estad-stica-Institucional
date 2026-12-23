/* =====================================================================
   BIENVENIDA "DESCOMPOSICIÓN" — Departamento de Estadística Institucional
   Se carga en <head> (sin defer) para activar la pantalla antes del
   primer pintado. Se muestra en cada carga (ver ONCE_PER_SESSION).
   ?intro=1 la fuerza, ?intro=0 la omite.

   Técnica FLIP: al salir se mide la posición actual de cada elemento de
   la intro (logotipo y tarjeta) y la de su destino real en el portal;
   después se anima con transform hasta coincidir y se intercambian.
   ===================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'dei-intro-seen';
  var ONCE_PER_SESSION = false; // true = solo la primera visita de la sesión
  var HOLD = 5470;          // ms visibles antes de descomponerse (5470 + 1350 + 180 = 7000 ms)
  var FLY = 1350;           // ms del vuelo hacia su sitio
  var FLY_EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
  var root = document.documentElement;

  function alreadySeen() {
    try {
      if (/[?&]intro=1\b/.test(window.location.search)) return false;
      if (/[?&]intro=0\b/.test(window.location.search)) return true;
      if (!ONCE_PER_SESSION) return false;
      return window.sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function markSeen() {
    try { window.sessionStorage.setItem(STORAGE_KEY, '1'); } catch (e) { /* sin almacenamiento */ }
  }

  if (alreadySeen()) return;
  root.classList.add('dei-intro-on');

  function greetingByHour() {
    var h = new Date().getHours();
    if (h >= 5 && h < 12) return 'Buenos días';
    if (h >= 12 && h < 19) return 'Buenas tardes';
    return 'Buenas noches';
  }

  function isUsable(rect) {
    return rect && rect.width > 0 && rect.height > 0 &&
      rect.bottom > 0 && rect.top < window.innerHeight &&
      rect.right > 0 && rect.left < window.innerWidth;
  }

  function init() {
    var intro = document.getElementById('deiIntro');
    if (!intro) { root.classList.remove('dei-intro-on'); return; }

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var logo = intro.querySelector('.dei-intro__logo');
    var welcome = intro.querySelector('.dei-intro__welcome');
    var card = intro.querySelector('.dei-intro__card');
    var num = intro.querySelector('[data-intro-num]');
    var greeting = intro.querySelector('[data-intro-greeting]');

    var realLogo = document.querySelector('.app-shell .brand-logo-img');
    var realVisual = document.querySelector('.app-shell .home-dynamic .dynamic-hero-visual');
    var realNum = realVisual && realVisual.querySelector('.hero-metric-num');
    var total = realNum ? parseInt(realNum.getAttribute('data-target') || '0', 10) : 0;

    if (greeting) greeting.textContent = greetingByHour() + ', te damos la bienvenida';

    // La tarjeta toma el tamaño de su destino solo cuando es visible en pantalla
    // (en móvil suele quedar debajo del pliegue y conserva su tamaño CSS de intro).
    function syncCardSize() {
      if (!card || !realVisual) return;
      var r = realVisual.getBoundingClientRect();
      if (isUsable(r)) {
        card.style.width = r.width + 'px';
        card.style.height = r.height + 'px';
      } else {
        card.style.width = '';
        card.style.height = '';
      }
    }
    if (card && !total) card.hidden = true;
    syncCardSize();
    window.addEventListener('resize', syncCardSize);

    // Contador sincronizado con la aparición de las barras
    var counterRaf = null;
    function setNum(v) { if (num) num.textContent = v.toLocaleString('es-MX'); }
    function startCounter() {
      if (!num || !total) return;
      var t0 = performance.now(), dur = 1300;
      (function tick(now) {
        var p = Math.min((now - t0) / dur, 1);
        setNum(Math.floor((1 - Math.pow(1 - p, 3)) * total));
        if (p < 1) counterRaf = requestAnimationFrame(tick);
      })(t0);
    }
    var counterTimer = window.setTimeout(startCounter, reduced ? 0 : 1450);

    var finished = false;
    var holdTimer = window.setTimeout(leave, reduced ? 1400 : HOLD);

    function fly(el, target, isCard, preMeasuredFirst) {
      if (!el || el.hidden) return Promise.resolve();
      var first = preMeasuredFirst || el.getBoundingClientRect();
      var last = target ? target.getBoundingClientRect() : null;

      if (!isUsable(last) || !el.animate) {
        // Sin destino visible: desvanecer con suavidad
        return animateDone(el, [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'scale(0.97)' }
        ], { duration: 600, easing: 'ease', fill: 'forwards' });
      }

      // Fijar coordenadas iniciales fuera del flujo flex para que ningún elemento
      // desplace al otro al despegar.
      el.style.position = 'fixed';
      el.style.left = first.left + 'px';
      el.style.top = first.top + 'px';
      el.style.margin = '0';

      var dx = last.left - first.left;
      var dy = last.top - first.top;

      if (isCard) {
        var hero = target.closest('.dynamic-hero');
        var h = hero ? hero.getBoundingClientRect() : last;
        var R = 22, tol = 3;
        var tl = (Math.abs(last.left - h.left) < tol && Math.abs(last.top - h.top) < tol) ? R : 0;
        var tr = (Math.abs(last.right - h.right) < tol && Math.abs(last.top - h.top) < tol) ? R : 0;
        var br = (Math.abs(last.right - h.right) < tol && Math.abs(last.bottom - h.bottom) < tol) ? R : 0;
        var bl = (Math.abs(last.left - h.left) < tol && Math.abs(last.bottom - h.bottom) < tol) ? R : 0;

        var cardFrom = {
          transformOrigin: '0 0',
          transform: 'translate(0px, 0px)',
          width: first.width + 'px',
          height: first.height + 'px',
          borderRadius: '22px',
          boxShadow: '0 24px 55px rgba(13, 33, 79, 0.18)',
          borderLeftColor: 'rgba(255, 255, 255, 0)'
        };
        var cardTo = {
          transformOrigin: '0 0',
          transform: 'translate(' + dx + 'px, ' + dy + 'px)',
          width: last.width + 'px',
          height: last.height + 'px',
          borderRadius: tl + 'px ' + tr + 'px ' + br + 'px ' + bl + 'px',
          boxShadow: '0 0 0 rgba(13, 33, 79, 0)',
          borderLeftColor: 'rgba(255, 255, 255, 0.12)'
        };
        return animateDone(el, [cardFrom, cardTo], { duration: FLY, easing: FLY_EASE, fill: 'forwards' });
      }

      var sx = last.width / first.width;
      var sy = last.height / first.height;
      var from = { transformOrigin: '0 0', transform: 'translate(0px, 0px) scale(1, 1)' };
      var to = {
        transformOrigin: '0 0',
        transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(' + sx + ', ' + sy + ')'
      };
      return animateDone(el, [from, to], { duration: FLY, easing: FLY_EASE, fill: 'forwards' });
    }

    function animateDone(el, frames, opts) {
      try {
        var a = el.animate(frames, opts);
        return a.finished ? a.finished.catch(function () {}) : wait(opts.duration);
      } catch (e) {
        return wait(opts.duration);
      }
    }

    function wait(ms) {
      return new Promise(function (resolve) { window.setTimeout(resolve, ms); });
    }

    function leave() {
      if (finished) return;
      finished = true;
      window.clearTimeout(holdTimer);
      window.clearTimeout(counterTimer);
      if (counterRaf) cancelAnimationFrame(counterRaf);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', syncCardSize);
      markSeen();
      setNum(total);

      if (reduced) {
        intro.classList.add('is-leaving');
        root.classList.add('dei-intro-reveal');
        wait(420).then(cleanup);
        return;
      }

      // 1) Congelar estado de la intro y mostrar el portal modular sin reajustar
      // el tamaño de la tarjeta antes de despegar (fly() interpola escala y posición).
      intro.classList.add('is-leaving');
      root.classList.add('dei-intro-reveal');

      // 2) Medir todos los elementos antes de fijar su posición para que ninguno se desplace
      requestAnimationFrame(function () {
        var logoFirst = logo ? logo.getBoundingClientRect() : null;
        var welcomeFirst = welcome ? welcome.getBoundingClientRect() : null;
        var cardFirst = card && !card.hidden ? card.getBoundingClientRect() : null;
        if (welcome && welcomeFirst) {
          welcome.style.position = 'fixed';
          welcome.style.left = welcomeFirst.left + 'px';
          welcome.style.top = welcomeFirst.top + 'px';
          welcome.style.width = welcomeFirst.width + 'px';
          welcome.style.margin = '0';
        }
        Promise.all([
          fly(logo, realLogo, false, logoFirst),
          fly(card, realVisual, true, cardFirst)
        ]).then(function () {
          // Mostrar los destinos reales debajo y disolver el overlay de la intro
          // sin volver a mostrar elementos que ya se desvanecieron (p. ej. tarjeta en móvil).
          if (realLogo) realLogo.style.visibility = 'visible';
          if (realVisual) realVisual.style.visibility = 'visible';
          animateDone(intro, [
            { opacity: 1 },
            { opacity: 0 }
          ], { duration: 180, easing: 'ease-out', fill: 'forwards' }).then(cleanup);
        });
      });
    }

    function cleanup() {
      // Intercambio: los destinos reales ya están visibles y el overlay está en opacity: 0
      root.classList.remove('dei-intro-on');
      if (realLogo) realLogo.style.visibility = '';
      if (realVisual) realVisual.style.visibility = '';
      if (intro.parentNode) intro.parentNode.removeChild(intro);
      window.setTimeout(function () { root.classList.remove('dei-intro-reveal'); }, 1800);
    }

    function onKey(e) {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        leave();
      }
    }

    var skip = intro.querySelector('[data-intro-skip]');
    if (skip) {
      skip.addEventListener('click', function (e) { e.stopPropagation(); leave(); });
      try { skip.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }
    intro.addEventListener('click', leave);
    document.addEventListener('keydown', onKey);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
