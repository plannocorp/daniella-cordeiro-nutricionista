(() => {
  document.documentElement.classList.remove('no-js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // Entrada ao rolar
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
        el.style.transitionDelay = Math.min(sibs.indexOf(el), 4) * 90 + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  // Manifesto: divide em palavras
  const words = document.querySelector('[data-words]');
  let spans = [];
  if (words) {
    const accent = new Set(['vida', 'toda.']);
    words.innerHTML = words.textContent.trim().split(/\s+/)
      .map((w) => `<span class="w${accent.has(w) ? ' em' : ''}">${w}</span>`).join(' ');
    spans = [...words.querySelectorAll('.w')];
  }

  const stage = document.querySelector('[data-stage]');
  const frame = document.querySelector('[data-frame]');
  const wordsSec = document.querySelector('[data-words-section]');
  const award = document.querySelector('[data-parallax]');

  const progress = (el) => {
    const r = el.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    return total > 0 ? clamp(-r.top / total) : (r.top < 0 ? 1 : 0);
  };

  let ticking = false;
  const update = () => {
    ticking = false;
    if (reduce) return;
    if (stage && frame && window.innerWidth >= 734) {
      const p = progress(stage);
      const e = 1 - Math.pow(1 - clamp(p / 0.75), 3);
      frame.style.setProperty('--p', e.toFixed(4));
      frame.style.setProperty('--cap', clamp((p - 0.55) / 0.3).toFixed(3));
    }
    if (wordsSec && spans.length) {
      const p = progress(wordsSec);
      const lit = Math.round(clamp((p - 0.08) / 0.75) * spans.length);
      spans.forEach((s, i) => s.classList.toggle('on', i < lit));
    }
    if (award) {
      const r = award.getBoundingClientRect();
      const c = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      award.style.setProperty('--py', (clamp(c, -1, 1) * -28).toFixed(1) + 'px');
    }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
  if (reduce) spans.forEach((s) => s.classList.add('on'));

  // Mapa só carrega quando pedido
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
