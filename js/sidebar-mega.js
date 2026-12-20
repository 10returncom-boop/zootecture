/* ZooTecture 側邊分類 MegaMenu 行為腳本 */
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

  /* 記住展開狀態：同一分類／子分類在換頁後仍保持展開 */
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

  /* 目前頁面對應的文章自動高亮並展開上層 */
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
