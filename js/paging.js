/* 列表分頁：每頁 20 筆，支援 ?cat= 分類與 ?q= 關鍵字（標籤／搜尋共用） */
(function () {
  var PER = 20;
  var grids = [];

  function readParams() {
    var p = new URLSearchParams(location.search);
    return { cat: p.get('cat') || '全部', q: (p.get('q') || '').trim() };
  }

  function initGrid(grid) {
    if (!grid) return;
    var state = { cat: '全部', q: '', page: 1 };
    var all = Array.prototype.filter.call(grid.children, function (el) {
      return el.tagName === 'A' && el.getAttribute('href');
    });
    if (!all.length) return;

    var nav = document.createElement('nav');
    nav.className = 'pg-nav';
    nav.setAttribute('aria-label', '文章分頁');
    grid.parentNode.insertBefore(nav, grid.nextSibling);

    function match(el) {
      var okCat = state.cat === '全部' || (el.getAttribute('data-category') || '') === state.cat;
      if (!okCat) return false;
      if (!state.q) return true;
      var q = state.q;
      var text = el.textContent || '';
      var tags = el.getAttribute('data-tags') || '';
      return text.indexOf(q) >= 0 || tags.indexOf(q) >= 0;
    }

    function go() {
      var y = grid.getBoundingClientRect().top + window.pageYOffset - 140;
      window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'smooth' });
    }

    function render(scroll) {
      var hits = all.filter(match);
      all.forEach(function (c) { if (hits.indexOf(c) < 0) c.style.display = 'none'; });

      var pages = Math.max(1, Math.ceil(hits.length / PER));
      if (state.page > pages) state.page = pages;

      hits.forEach(function (c, i) {
        c.style.display = (Math.floor(i / PER) + 1 === state.page) ? '' : 'none';
      });

      if (!hits.length) {
        nav.innerHTML = '<span class="pg-info">查無符合的文章，換個關鍵字或分類試試</span>';
        if (scroll) go();
        return;
      }

      var start = Math.max(1, state.page - 2);
      var end = Math.min(pages, start + 4);
      start = Math.max(1, end - 4);

      var h = '<button type="button" class="pg-btn pg-step pg-prev"' + (state.page === 1 ? ' disabled' : '') + '>← 上一頁</button>';
      for (var i = start; i <= end; i++) {
        h += '<button type="button" class="pg-num' + (i === state.page ? ' is-active' : '') + '" data-p="' + i + '">' + i + '</button>';
      }
      h += '<span class="pg-info">共 ' + hits.length + ' 篇 · 第 ' + state.page + ' / ' + pages + ' 頁</span>';
      h += '<button type="button" class="pg-btn pg-step pg-next"' + (state.page === pages ? ' disabled' : '') + '>下一頁 →</button>';
      nav.innerHTML = h;

      Array.prototype.forEach.call(nav.querySelectorAll('[data-p]'), function (b) {
        b.addEventListener('click', function () {
          state.page = parseInt(b.getAttribute('data-p'), 10);
          render(true);
        });
      });
      var prev = nav.querySelector('.pg-prev');
      var next = nav.querySelector('.pg-next');
      if (prev) prev.addEventListener('click', function () { if (state.page > 1) { state.page--; render(true); } });
      if (next) next.addEventListener('click', function () { if (state.page < pages) { state.page++; render(true); } });

      if (scroll) go();
    }

    grids.push({ grid: grid, state: state, render: render });
    render(false);
  }

  /* 供外部（blog.html 的分類按鈕／搜尋框）呼叫 */
  window.zooFilter = function (cat, q) {
    grids.forEach(function (g) {
      g.state.cat = cat || '全部';
      g.state.q = (q || '').trim();
      g.state.page = 1;
      g.render(true);
    });
  };

  function boot() {
    var p = readParams();
    Array.prototype.forEach.call(
      document.querySelectorAll('#articleGrid, #all-posts, .cat-grid'),
      function (grid) {
        if (grid.getAttribute('data-paged') === '1') return;
        grid.setAttribute('data-paged', '1');
        initGrid(grid);
      }
    );
    if (p.cat !== '全部' || p.q) window.zooFilter(p.cat, p.q);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
