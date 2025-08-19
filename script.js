(function () {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('#nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Smooth scroll for on-page anchors
  document.addEventListener('click', (ev) => {
    const target = ev.target;
    if (!(target instanceof Element)) return;
    if (target.matches('a[href^="#"]')) {
      const href = target.getAttribute('href');
      if (!href || href === '#' || href === '#!') return;
      const dest = document.querySelector(href);
      if (dest) {
        ev.preventDefault();
        dest.scrollIntoView({ behavior: 'smooth', block: 'start' });
        menu?.classList.remove('open');
        toggle?.setAttribute('aria-expanded', 'false');
      }
    }
  });
})();

