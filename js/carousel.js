/* Carrossel de destaques do banner: setas, pontos, autoplay com barra de progresso, swipe */
(function () {
  const root = document.getElementById('topo');
  const slides = [...root.querySelectorAll('.slide')];
  const dotsEl = document.getElementById('car-dots');
  const N = slides.length, DUR = 7000, TICK = 100;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, elapsed = 0, paused = false;
  root.style.setProperty('--dur', DUR + 'ms');

  const dots = slides.map((_, k) => {
    const b = document.createElement('button');
    b.setAttribute('role', 'tab'); b.setAttribute('aria-label', 'Destaque ' + (k + 1));
    b.onclick = () => go(k);
    dotsEl.appendChild(b); return b;
  });

  function go(n) {
    i = (n + N) % N; elapsed = 0;
    slides.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k !== i); });
    dots.forEach((d, k) => { d.classList.remove('on'); d.setAttribute('aria-selected', k === i); });
    void dotsEl.offsetWidth;                 // reinicia a barra de progresso do ponto ativo
    dots[i].classList.add('on');
  }
  document.getElementById('car-prev').onclick = () => go(i - 1);
  document.getElementById('car-next').onclick = () => go(i + 1);

  // autoplay (desligado com "reduzir movimento"); pausa com mouse/foco e quando o banner sai da tela
  let inView = true;
  new IntersectionObserver(([e]) => inView = e.isIntersecting, { threshold: 0.3 }).observe(root);
  const pause = v => { paused = v; root.classList.toggle('paused', v); };
  root.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pause(true); });
  root.addEventListener('pointerleave', () => pause(false));
  root.addEventListener('focusin', () => pause(true));
  root.addEventListener('focusout', () => pause(false));
  if (!reduce) setInterval(() => {
    if (paused || !inView || document.hidden) return;
    elapsed += TICK; if (elapsed >= DUR) go(i + 1);
  }, TICK); else root.classList.add('no-auto');

  // swipe no celular (a rolagem vertical continua livre)
  let x0 = null;
  const area = root.querySelector('.slides');
  area.addEventListener('pointerdown', e => { x0 = e.clientX; });
  area.addEventListener('pointerup', e => {
    if (x0 === null) return; const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
  });
  area.addEventListener('pointercancel', () => x0 = null);

  go(0);
})();
