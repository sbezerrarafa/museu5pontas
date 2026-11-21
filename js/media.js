/* Vídeo de drone: player completo com capítulos */
(function () {
  // ---- player completo, com capítulos (segundos do vídeo; ajuste aqui) ----
  const CHAPTERS = [
    [4, 'O pátio interno'], [30, 'A bandeira de Pernambuco'], [44, 'O forte e o bairro de São José'],
    [57, 'O adarve de pedra'], [83, 'Os baluartes'], [118, 'A fachada de entrada'],
    [136, 'O pátio de palmeiras'], [149, 'Escadas e muralhas'],
  ];
  const v = document.getElementById('drone'), box = document.getElementById('chapters');
  if (!v || !box) return;
  const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  const items = CHAPTERS.map(([t, name]) => {
    const b = document.createElement('button');
    b.innerHTML = `<i>${fmt(t)}</i><span>${name}</span>`;
    b.onclick = () => { v.currentTime = t; v.play().catch(() => {}); };
    box.appendChild(b); return b;
  });
  v.addEventListener('timeupdate', () => {
    let cur = -1; CHAPTERS.forEach(([t], i) => { if (v.currentTime >= t - 0.3) cur = i; });
    items.forEach((b, i) => b.classList.toggle('on', i === cur));
  });
  // pausa quando sai da tela (economiza dados e bateria)
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); }, { threshold: 0.2 }).observe(v);
})();
