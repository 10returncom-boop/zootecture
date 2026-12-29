/* List pagination: 20 items per page, supports ?cat= classification and ?q= keywords (shared with tags/searches) */
(function () {
  var PER = 20;
  var grids = [];

  function readParams() {
    var p = new URLSearchParams(location.search);
    return { cat: p.get('cat') || 'all', q: (p.get('q') || '').trim() };
  }

  function initGrid(grid) {
    if (!grid) return;
    var state = { cat: 'all', q: '', page: 1 };
    var all = Array.prototype.filter.call(grid.children, function (el) {
      return el.tagName === 'A' && el.getAttribute('href');
    });
    if (!all.length) return;

    var nav = document.createElement('nav');
    nav.className = 'pg-nav';
    nav.setAttribute('aria-label', 'Article pagination');
    grid.parentNode.insertBefore(nav, grid.nextSibling);

    function match(el) {
      var okCat = state.cat === 'all' || (el.getAttribute('data-category') || '') === state.cat;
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
        nav.innerHTML = '<span class=\"pg-info\">No matching articles found, try changing keywords or categories</span>';
        if (scroll) go();
        return;
      }

      var start = Math.max(1, state.page - 2);
      var end = Math.min(pages, start + 4);
      start = Math.max(1, end - 4);

      var h = '<button type=\"button\" class=\"pg-btn pg-step pg-prev\"' + (state.page === 1 ? ' disabled' : '') + '>← Previous page</button>';
      for (var i = start; i <= end; i++) {
        h += '<button type=\"button\" class=\"pg-num' + (i === state.page ? ' is-active' : '') + '\" data-p=\"' + i + '\">' + i + '</button>';
      }
      h += '<span class=\"pg-info\">Total ' + hits.length + ' articles · No. ' + state.page + ' / ' + pages + ' pages</span>';
      h += '<button type=\"button\" class=\"pg-btn pg-step pg-next\"' + (state.page === pages ? ' disabled' : '') + '>Next page →</button>';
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

  /* For external calls (category button/search box of blog.html) */
  window.zooFilter = function (cat, q) {
    grids.forEach(function (g) {
      g.state.cat = cat || 'all';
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
    if (p.cat !== 'All' || p.q) window.zooFilter(p.cat, p.q);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
