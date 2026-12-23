const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu');

if (header && menu) {
  const setMenuOpen = (open) => {
    header.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  };

  menu.addEventListener('click', () => setMenuOpen(!header.classList.contains('open')));
  header.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('open')) {
      setMenuOpen(false);
      menu.focus();
    }
  });
  window.matchMedia('(max-width: 1040px)').addEventListener('change', () => setMenuOpen(false));
}

// Keep home links usable when previewing an extracted copy locally.
if (window.location.protocol === "file:") {
  document.querySelectorAll('a[href="./"]').forEach(link => link.setAttribute("href", "index.html"));
}
