/* ZooTecture side classification MegaMenu behavior script */
(function () {
  var sidebar = document.querySelector('.zsb-sidebar');
  var backdrop = document.querySelector('.zsb-backdrop');
  var toggle = document.querySelector('.zsb-toggle');
  if (!sidebar || !toggle) return;

  var closeBtn = sidebar.querySelector('.zsb-close');
  var body = document.body;

  function open() {
    sidebar.classList.add('is-open');
    backdrop.classList.add('is-open');
    body.classList.add('zsb-noscroll');
    sidebar.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
  }
  function close() {
    sidebar.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    body.classList.remove('zsb-noscroll');
    sidebar.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
  }
  function isOpen() { return sidebar.classList.contains('is-open'); }

  toggle.addEventListener('click', function () { isOpen() ? close() : open(); });
  if (closeBtn) closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) close();
  });

  /* Remember the expanded state: the same category/subcategory remains expanded after page change */
  var KEY = 'zsb-open-cats';
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (err) { saved = {}; }

  document.querySelectorAll('.zsb-sidebar details[id]').forEach(function (d) {
    if (saved[d.id]) d.open = true;
    d.addEventListener('toggle', function () {
      if (d.open) { saved[d.id] = 1; } else { delete saved[d.id]; }
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (err) {}
    });
  });

  /* The article corresponding to the current page is automatically highlighted and the upper layer is expanded */
  var here = location.pathname.split('/').pop();
  document.querySelectorAll('.zsb-list a').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    if (href.split('/').pop() === here && here) {
      a.style.background = '#FFF3D0';
      a.style.color = '#2c3e50';
      a.style.fontWeight = '700';
      a.setAttribute('aria-current', 'page');
      var p = a.closest('details');
      while (p) { p.open = true; p = p.parentElement ? p.parentElement.closest('details') : null; }
    }
  });
})();
