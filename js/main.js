(() => {
  const doc = document.documentElement;
  doc.classList.remove('no-js');

  // Topbar sólida e botão flutuante depois do hero
  const bar = document.querySelector('[data-topbar]');
  const fab = document.querySelector('.fab');
  const onScroll = () => {
    const y = window.scrollY;
    bar && bar.classList.toggle('is-solid', y > 24);
    fab && fab.classList.toggle('is-on', y > window.innerHeight * 0.55);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Entrada suave ao rolar (com pequeno atraso entre irmãos)
  // Hero entra direto no carregamento, sem esperar a rolagem
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    el.style.transitionDelay = i * 90 + 'ms';
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
  });
  const items = document.querySelectorAll('.reveal:not(.hero .reveal)');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
        el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 80 + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  // Laboratório da balança: mesmo peso, volume diferente
  const lab = document.querySelector('[data-lab]');
  if (lab) {
    const KG = 70, D_FAT = 0.9, D_LEAN = 1.1, START = 25;
    const $ = (s) => lab.querySelector(s);
    const range = $('[data-range]');
    const body = $('[data-body]');
    const shadow = lab.querySelector('.lab__shadow');
    const fmt = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const vol = (pct) => (KG * pct / 100) / D_FAT + (KG * (1 - pct / 100)) / D_LEAN;
    const vMin = vol(12), vMax = vol(40), vRef = vol(START);

    const draw = () => {
      const pct = Number(range.value);
      const fat = KG * pct / 100, lean = KG - fat, v = vol(pct), diff = v - vRef;
      $('[data-kg]').textContent = fmt(KG);
      $('[data-fat]').textContent = fmt(fat) + ' kg';
      $('[data-lean]').textContent = fmt(lean) + ' kg';
      $('[data-vol]').textContent = fmt(v) + ' L';
      $('[data-pct]').textContent = pct + '%';
      $('[data-diff]').textContent = (diff > 0 ? '+' : diff < 0 ? '−' : '') + fmt(Math.abs(diff)) + ' L';
      $('[data-fatbar]').style.width = (fat / KG * 100) + '%';
      $('[data-leanbar]').style.width = (lean / KG * 100) + '%';
      $('[data-volbar]').style.width = (35 + (v - vMin) / (vMax - vMin) * 65) + '%';
      const s = 1 + (v - vRef) / vRef * 6; // exagerado para ficar visível
      body.style.transform = `scaleX(${s.toFixed(3)})`;
      body.style.fill = pct > 30 ? '#E8A47C' : pct < 20 ? '#C9C79F' : '#A7A57C';
      shadow.setAttribute('rx', (62 * s).toFixed(1));
    };
    range.addEventListener('input', draw);
    draw();
  }

  // Mapa do Google só carrega quando a pessoa pede
  const mapBtn = document.querySelector('[data-map-load]');
  if (mapBtn) {
    mapBtn.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = 'https://www.google.com/maps?q=Dra.+Daniella+Cordeiro+-+Nutricionista,+Av.+C-182,+375+-+Nova+Su%C3%AD%C3%A7a,+Goi%C3%A2nia+-+GO&output=embed';
      f.title = 'Mapa: Av. C-182, 375, Nova Suíça, Goiânia';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      mapBtn.replaceWith(f);
    });
  }

  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
