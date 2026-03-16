const dropdown = document.querySelector('[data-dropdown]');
if (dropdown) {
  const btn = dropdown.querySelector('.lang-trigger');
  btn.addEventListener('click', () => {
    const open = dropdown.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}

const drawer = document.querySelector('[data-drawer]');
const openBtn = document.querySelector('[data-open-drawer]');
const closeBtn = document.querySelector('[data-close-drawer]');
const focusables = 'a,button,input,[tabindex]:not([tabindex="-1"])';
let lastFocus = null;

function toggleDrawer(show) {
  if (!drawer) return;

  drawer.classList.toggle('open', show);
  drawer.setAttribute('aria-hidden', String(!show));
  document.body.classList.toggle('menu-open', show);
  if (openBtn) openBtn.setAttribute('aria-expanded', String(show));

  if (show) {
    lastFocus = document.activeElement;
    drawer.querySelector(focusables)?.focus();
  } else {
    lastFocus?.focus();
  }
}

openBtn?.addEventListener('click', () => toggleDrawer(true));
closeBtn?.addEventListener('click', () => toggleDrawer(false));

drawer?.addEventListener('click', (e) => {
  if (e.target === drawer) toggleDrawer(false);
});

drawer?.querySelectorAll('a[href^="#"], a[href$="index.html"], .btn').forEach((link) => {
  link.addEventListener('click', () => toggleDrawer(false));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') toggleDrawer(false);

  if (e.key === 'Tab' && drawer?.classList.contains('open')) {
    const list = [...drawer.querySelectorAll(focusables)];
    if (!list.length) return;

    const first = list[0];
    const last = list[list.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

const io = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  }),
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
