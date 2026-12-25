(() => {
  const $ = selector => document.querySelector(selector);
  // Theme is stored only on this device; storage being unavailable is harmless.
  const themeButton = $('#theme-toggle');
  function syncThemeLabel() {
    const dark = document.documentElement.dataset.theme === 'dark';
    $('#theme-label').textContent = dark ? '☾ Dark' : '☀ Light';
    themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    document.querySelector('meta[name="theme-color"]').content = dark ? '#101217' : '#fafafa';
  }
  themeButton.hidden = false;
  syncThemeLabel();
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
    syncThemeLabel();
  });

  const menuButton = $('#menu-toggle');
  const nav = $('#main-nav');
  menuButton.hidden = false;
  function closeMenu() { nav.classList.remove('nav-open'); menuButton.setAttribute('aria-expanded', 'false'); }
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('nav-open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('nav-open')) { closeMenu(); menuButton.focus(); }
  });
  matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

})();
