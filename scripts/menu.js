(function () {
  const nav = document.getElementById('primary-nav');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');
  if (!nav || !openBtn) return;

  function open() {
    nav.classList.add('nav--open');
    document.body.classList.add('page--locked');
    openBtn.setAttribute('aria-expanded', 'true');
  }

  function close() {
    nav.classList.remove('nav--open');
    document.body.classList.remove('page--locked');
    openBtn.setAttribute('aria-expanded', 'false');
  }

  openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);

  nav.addEventListener('click', function (e) {
    if (e.target.closest('.nav__link')) close();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
