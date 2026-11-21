/* Abas da "Visita virtual": sobrevoo, maquete 3D e caminhada 360° */
(function () {
  const tabs = [...document.querySelectorAll('.vtabs button')];
  const panels = { sobrevoo: 'vp-sobrevoo', planta: 'vp-planta', tour: 'vp-tour' };
  const section = document.getElementById('visita');

  function show(name, scroll) {
    if (!panels[name]) return;
    tabs.forEach(b => { const on = b.dataset.tab === name; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    Object.entries(panels).forEach(([k, id]) => { document.getElementById(id).hidden = k !== name; });
    // os canvases 3D medem o espaço de novo agora que o painel está visível
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    if (scroll) section.scrollIntoView({ behavior: 'smooth' });
  }
  tabs.forEach(b => b.addEventListener('click', () => show(b.dataset.tab)));
  document.addEventListener('show-tab', e => show(e.detail, true));

  // links antigos (#sobrevoo, #planta, #tour) abrem a aba certa
  const fromHash = () => { const k = location.hash.slice(1); if (panels[k]) { show(k, true); } };
  addEventListener('hashchange', fromHash); fromHash();
})();
