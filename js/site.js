(() => {
  const nav = document.querySelector('.nav');
  const toggle = nav?.querySelector('.menu-toggle');

  if (!nav || !toggle) {
    return;
  }

  nav.dataset.enhanced = 'true';

  const closeNav = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  nav.querySelectorAll('nav a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeNav();
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target)) {
      closeNav();
    }
  });

  window.matchMedia('(max-width: 960px)').addEventListener('change', closeNav);
})();
