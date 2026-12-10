// Theme choice, mobile menu and gentle section reveals. The site reads fine without it.
(() => {
  const root = document.documentElement;
  const buttons = document.querySelectorAll('[data-theme-choice]');
  const meta = document.querySelector('meta[name="theme-color"]');
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => {
    try { return localStorage.getItem('reset-theme'); } catch { return null; }
  };

  function apply(choice) {
    if (choice === 'light' || choice === 'dark') root.setAttribute('data-theme', choice);
    else root.removeAttribute('data-theme');
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeChoice === choice)));
    const isDark = choice === 'dark' || (choice === 'system' && dark.matches);
    meta?.setAttribute('content', isDark ? '#141414' : '#FFFEFA');
  }

  let current = ['light', 'dark'].includes(saved()) ? saved() : 'system';
  apply(current);

  buttons.forEach((b) => b.addEventListener('click', () => {
    current = b.dataset.themeChoice;
    try {
      if (current === 'system') localStorage.removeItem('reset-theme');
      else localStorage.setItem('reset-theme', current);
    } catch { /* private mode: the choice lasts for this page only */ }
    root.classList.add('theme-fade');
    apply(current);
    setTimeout(() => root.classList.remove('theme-fade'), 300);
  }));
  dark.addEventListener('change', () => apply(current));
  addEventListener('storage', (e) => {
    if (e.key === 'reset-theme') apply((current = e.newValue ?? 'system'));
  });

  const menu = document.querySelector('.menu');
  if (menu) {
    const summary = menu.querySelector('summary');
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.open) { menu.open = false; summary.focus(); }
    });
    addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
    menu.addEventListener('focusout', (e) => {
      if (menu.open && e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
    });
  }

  // Only elements still below the fold are hidden, so nothing on screen blinks.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) { entry.target.classList.remove('will-reveal'); observer.unobserve(entry.target); }
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('will-reveal'); observer.observe(el); }
    });
  }
})();
