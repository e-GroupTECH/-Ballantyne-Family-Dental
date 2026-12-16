(() => {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const form = document.getElementById('quoteForm');
  const note = document.getElementById('formNote');
  const productsField = document.getElementById('productsField');
  let lang = 'pt';

  // Sticky header
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 40 || links.classList.contains('is-open'));
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile nav
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
    onScroll();
  });
  links.addEventListener('click', e => {
    if (e.target.tagName === 'A') { links.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); onScroll(); }
  });

  // Scroll reveal
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 5) * 70}ms`;
    io.observe(el);
  });

  // PT / EN
  const t = {
    pt: { ph: 'Ex.: Carapau congelado, Frango', ok: 'Obrigado! O seu email vai abrir com o pedido pronto a enviar.', err: 'Preencha o nome e um email válido.', subject: 'Pedido de cotação' },
    en: { ph: 'E.g. Frozen scomber, Chicken', ok: 'Thank you! Your email app will open with the request ready to send.', err: 'Please enter your name and a valid email.', subject: 'Quote request' }
  };
  const nodes = [...document.querySelectorAll('[data-en]')];
  nodes.forEach(n => { n.dataset.pt = n.innerHTML; });
  const setLang = l => {
    lang = l;
    document.documentElement.lang = l;
    nodes.forEach(n => { n.innerHTML = n.dataset[l]; });
    productsField.placeholder = t[l].ph;
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    try { localStorage.setItem('newaco-lang', l); } catch (_) {}
  };
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let saved = null;
  try { saved = localStorage.getItem('newaco-lang'); } catch (_) {}
  if (saved === 'en' || (!saved && !navigator.language.toLowerCase().startsWith('pt'))) setLang('en');

  // Product picker -> quote form
  document.querySelectorAll('.prod').forEach(btn => btn.addEventListener('click', () => {
    btn.classList.toggle('is-picked');
    const picked = [...document.querySelectorAll('.prod.is-picked')]
      .map(b => lang === 'en' ? b.dataset.enProduct : b.dataset.product);
    productsField.value = picked.join(', ');
    if (btn.classList.contains('is-picked') && picked.length === 1) {
      document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
    }
  }));

  // Quote form -> pre-filled email (no backend needed)
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.nome.trim() || !form.email.checkValidity() || !d.email.trim()) {
      note.textContent = t[lang].err; note.classList.add('is-error'); return;
    }
    note.classList.remove('is-error');
    const body = Object.entries(d).filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`).join('\n');
    window.location.href = `mailto:info@newacogrupo.com?subject=${encodeURIComponent(`${t[lang].subject} — ${d.empresa || d.nome}`)}&body=${encodeURIComponent(body)}`;
    note.textContent = t[lang].ok;
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
