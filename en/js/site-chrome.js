/* ===== ZooTecture shared by the entire site Header / MegaMenu / Breadcrumb / Sidebar / Footer ===== */
(function () {
  "use strict";

  var CATS = [
    { n: "Cute Pet Daily", h: "pet-daily.html", d: "Cute and Healing Pet Daily Stories" },
    { n: "Cat Story", h: "cat-story.html", d: "Cat Care, Behavior and Breed Guide" },
    { n: "Dog Diary", h: "dog-diary.html", d: "Dog Training, Health and Breed Introduction" },
    { n: "Exotic Pet World", h: "pet-daily.html", d: "Reptiles, small mammals and other alternative pets" },
    { n: "Pet Health", h: "pet-health.html", d: "Disease Prevention, Daily Care and Nutrition" },
    { n: "Pet Education", h: "pet-education.html", d: "Training methods, behavior modification and feeding knowledge" },
    { n: "Pet space planning", h: "pet-space.html", d: "Home space design, storage and pet-friendly decoration" },
    { n: "Home Design", h: "home-design.html", d: "Pet-Friendly Home Decoration and Storage" },
    { n: "Outdoor Adventure", h: "outdoor-adventure.html", d: "Traveling, camping and outdoor activities with pets" },
    { n: "Holiday Pets", h: "outdoor-adventure.html", d: "Holiday Celebrations and Pet Safety Instructions" },
    { n: "Pet Art", h: "pet-art.html", d: "Pet Portrait, Photography and Creation" }
  ];

  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var currentTitle = document.title.replace(/[｜|].*$/, "").trim(); var homeOverride = document.body.dataset.breadcrumb || "";

  function rootBase() {
    var script = document.currentScript;
    if (!script) return "";
    return script.src.replace(/js\/site-chrome\.js.*$/, "");
  }
  var ROOT = rootBase();

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function catColumns(limit) {
    var cols = [
      { title: "Daily Life", items: [0, 1, 2, 3] },
      { title: "Health Education", items: [4, 5] },
      { title: "Space Design", items: [6, 7] },
      { title: "Outdoor Creation", items: [8, 9, 10] }
    ];
    return cols.map(function (col) {
      var links = col.items.map(function (idx) {
        var c = CATS[idx];
        return '<a href="' + ROOT + c.h + '">' + esc(c.n) + "<small>" + esc(c.d) + "</small></a>";
      }).join("");
      return '<div class="zt-mega-col"><h4>' + esc(col.title) + "</h4>" + links + "</div>";
    }).join("");
  }

  function headerHTML() {
    var nav = [
      '<a class="zt-nav-link" href="' + ROOT + 'index.html">Home</a>',
      '<a class="zt-nav-link" href="' + ROOT + 'blog.html">Article overview</a>',
      '<a class="zt-nav-link" href="' + ROOT + 'shop.html">Enter Ticheng</a>',
      '<div class="zt-dropdown" data-dropdown>',
      '<button class="zt-nav-btn" type="button">Ladder map <span>▼</span></button>',
      '<div class="zt-dropdown-panel"><div class="zt-mega-grid">' + catColumns() + '</div>',
      '<a class="zt-mega-all" href="' + ROOT + 'blog.html#categories">View all articles →</a>',
      "</div></div>"
    ].join("");

    return (
      '<header class="zt-header">' +
      '<div class="zt-header-inner">' +
      '<a class="zt-brand" href="' + ROOT + 'index.html" aria-label="ZooTecture Ladder Space Home">' +
      '<img class="zt-brand-img" src="' + ROOT + 'images/logo.webp" alt="ZooTecture Ladder Space Logo">' +
      '<span class="zt-brand-text"><span class="zt-brand-title">ZooTecture Entering the Ladder Space | Furry Encyclopedia</span>' +
      '<span class="zt-brand-sub">PetLogic Knowledge · Guide to living with pets</span></span></a>' +
      '<button class="zt-hamburger" type="button" aria-label="Open menu" data-mobile-toggle>☰</button>' +
      '<nav class="zt-nav" data-mobile-nav>' + nav + "</nav>" +
      "</div></header>"
    );
  }

  function breadcrumbHTML() {
    /* The category page is displayed with the Chinese category name, and the rest uses the page title; avoid English names such as pet-health */
    var label = "";
    for (var i = 0; i < CATS.length; i++) {
      if (CATS[i].h === here) { label = CATS[i].n; break; }
    }
    if (!label) {
      var map = { "blog.html": "Article Overview", "shop.html": "Mall", "search.html": "Site Search", "index.html": "Home Page" };
      label = map[here] || "";
    }
    if (!label && /\/posts\//.test(location.pathname)) label = "Post details";
    if (!label) {
      var h1 = document.querySelector("main h1, .container h1, h1");
      if (h1) label = h1.textContent.trim().replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, "");
    }
    if (!label) label = homeOverride || currentTitle || "Home";
    var current = label;
    return (
      '<div class="zt-breadcrumb-wrap" aria-label="Breadcrumb Navigation">' +
      '<nav class="zt-breadcrumb">' +
      '<a href="' + ROOT + 'index.html">Home</a>' +
      '<span class="sep">/</span>' +
      '<span class="current">' + esc(current) + "</span>" +
      "</nav></div>"
    );
  }

  function asideHTML() {
    var links = CATS.map(function (c) {
      return '<a href="' + ROOT + c.h + '">' + esc(c.n) + "</a>";
    }).join("");
    return (
      '<aside class="zt-aside" aria-label="Site categories and latest articles sidebar">' +
      '<section class="zt-card zt-card-pad"><h3>Theme classification</h3><div class="zt-list-links">' + links + "</div></section>" +
      '<section class="zt-card zt-card-pad"><h3>PetLogic Maoxing Knowledge</h3>' +
      '<p style="margin:0;color:#66707a;font-size:.88rem;">Using scientific evidence to interpret the behavior of cats and dogs, from separation anxiety, biting and peeing to social class, to help owners understand the thoughts of furry children. </p>' +
      '<div class="zt-list-links" style="margin-top:12px;">' +
      '<a href="' + ROOT + 'pet-education.html">Pet Education</a>' +
      '<a href="' + ROOT + 'pet-health.html">Pet Health</a>' +
      '<a href="' + ROOT + 'dog-diary.html">Dog Diary</a>' +
      '<a href="' + ROOT + 'cat-story.html">Cat Story</a>' +
      "</div></section></aside>"
    );
  }

  function footerHTML() {
    return (
      '<footer class="zt-footer">' +
      '<div class="zt-footer-inner">' +
      '<section><h3>ZooTecture Stairway Space | Furbaby Encyclopedia</h3><p> Combining pet space design and behavioral science, it provides cat and dog feeding and care, behavior correction, healthy nutrition, home space planning and positive training teaching to create a comfortable environment for people and pets to live together. </p></section>' +
      '<section><h3>Quick Links</h3><div class="zt-footer-links">' +
      '<a href="' + ROOT + 'index.html">Home</a>' +
      '<a href="' + ROOT + 'blog.html">All articles</a>' +
      '<a href="' + ROOT + 'shop.html">Online store</a>' +
      '<a href="' + ROOT + 'search.html">Site search</a>' +
      "</div></section>" +
      '<section><h3>Theme classification</h3><div class="zt-footer-links">' +
      '<a href="' + ROOT + 'pet-health.html">Pet Health</a>' +
      '<a href="' + ROOT + 'pet-education.html">Pet Education</a>' +
      '<a href="' + ROOT + 'pet-space.html">Pet space planning</a>' +
      '<a href="' + ROOT + 'cat-story.html">Cat Story</a>' +
      "</div></section>" +
      '<section><h3>Contact us</h3><div class="zt-footer-links">' +
      '<a href="tel:+886968222201">Tel 0968-222201</a>' +
      '<a href="https://line.me/R/ti/p/~331.today" target="_blank" rel="noopener">LINE：331.today</a>' +
      '<a href=\"' + ROOT + 'shop.html\">Online store/order inquiry</a>' +
      "</div></section>" +
      "</div><div class=\"zt-copy\">© 2026 ZooTecture Entering the Ladder Space | Furbaby Encyclopedia · Pet Knowledge Blog</div></footer>"
    );
  }

  function injectChrome() {
    if (document.body.dataset.ztChrome) return;
    document.body.dataset.ztChrome = "1";

    var oldHeader = document.querySelector("header.site-header, nav.cat-nav, header.cat-header");
    var oldFooter = document.querySelector("footer.cat-footer, footer.site-foot, footer, div[style*='1a1a2e']");

    var wrap = document.createElement("div");
    wrap.innerHTML = headerHTML();
    var anchor = document.body.firstChild;
    while (wrap.firstChild) document.body.insertBefore(wrap.firstChild, anchor);

    /* Breadcrumbs: uniformly placed above the content area (under Hero), no longer close to the top of the page */
    var bcBox = document.createElement("div");
    bcBox.innerHTML = breadcrumbHTML();
    var bcEl = bcBox.firstElementChild;

    /* The header that comes with the old version of the page: keep the shopping cart button first and then remove it to avoid overlapping of the two headers */
    if (oldHeader) {
      var cart = oldHeader.querySelector(".cart-btn");
      var host = document.querySelector(".zt-header-inner");
      if (cart && host && !document.querySelector(".zt-header-inner .cart-btn")) {
        cart.style.marginLeft = "6px";
        host.appendChild(cart);
      }
      oldHeader.remove();
    }

    var aside = document.createElement("div");
    aside.innerHTML = asideHTML();
    var main = document.querySelector("main") || document.querySelector(".container") || document.querySelector(".cat-container");
    if (main) {
      var parent = main.parentElement;
      var heroSel = ".hp-hero, .cat-header, .zt-hero, .page-hero, .shop-hero, .hero";
      /* First look for whether there is a Hero block (most internal pages) before main, which should be determined before moving main */
      var heroBefore = null;
      var prev = main.previousElementSibling;
      while (prev) {
        if (prev.matches(heroSel)) { heroBefore = prev; break; }
        prev = prev.previousElementSibling;
      }
      var page = document.createElement("div");
      page.className = "zt-page";
      parent.insertBefore(page, main);
      page.appendChild(main);
      page.appendChild(aside.firstElementChild);
      /* Breadcrumbs: Hero precedes main and follows Hero; Hero within main (or hidden) is placed at the top of the page hierarchy, all of which are full */
      if (heroBefore) {
        heroBefore.parentElement.insertBefore(bcEl, heroBefore.nextElementSibling);
      } else {
        parent.insertBefore(bcEl, page);
      }
    } else {
      document.body.appendChild(aside.firstElementChild);
      document.body.appendChild(bcEl);
    }

    var footer = document.createElement("div");
    footer.innerHTML = footerHTML();
    document.body.appendChild(footer.firstElementChild);

    if (oldFooter) oldFooter.remove();

    bindChrome();
  }

  function bindChrome() {
    var burger = document.querySelector("[data-mobile-toggle]");
    var nav = document.querySelector("[data-mobile-nav]");
    if (burger && nav) {
      burger.addEventListener("click", function () {
        nav.classList.toggle("is-open");
      });
    }

    document.querySelectorAll("[data-dropdown]").forEach(function (dd) {
      var btn = dd.querySelector(".zt-nav-btn");
      if (!btn) return;
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        dd.classList.toggle("is-open");
      });
    });
    document.addEventListener("click", function (e) {
      document.querySelectorAll("[data-dropdown].is-open").forEach(function (dd) {
        if (!dd.contains(e.target)) dd.classList.remove("is-open");
      });
    });
  }

  function loadLatestArticles(containerId, limit) {
    var box = document.getElementById(containerId);
    if (!box) return;
    if (box.querySelector(".zt-post-card")) return; /* There is already a static card (for SEO), not overwritten */
    var api = location.hostname === "zootecture-site.pages.dev" ? "https://zootecture-api.10return-com.workers.dev" : "";
    fetch(api + "/api/articles?limit=" + (limit || 6) + "&dir=desc")
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.ok || !d.data || !d.data.items || !d.data.items.length) {
          box.innerHTML = '<p style=\"color:#888;margin:0;\">No latest articles</p>';
          return;
        }
        Promise.all(d.data.items.map(function (a) {
          var link = a.url ? a.url : "article.html?id=" + a.id;
          return articleFirstImage(a.url).then(function (src) {
            var f = firstImg(a.images);
            var imgSrc = src || (f ? ROOT + "images/" + f : "");
            var img = imgSrc ? '<img src=\"' + esc(imgSrc) + '\" alt=\"' + esc(a.title) + '\" loading=\"lazy\">' : "";
            var excerpt = a.meta_desc ? esc(a.meta_desc) : "";
            return '<a class=\"zt-post-card\" href=\"' + esc(link) + '\">' + img +
              '<div class=\"zt-post-body\"><span class=\"zt-post-cat\">' + esc(a.category || "Uncategorized") + "</span>" +
              '<h3 class=\"zt-post-title\">' + esc(a.title) + "</h3>" +
              '<p class=\"zt-post-excerpt\">' + excerpt + "</p></div></a>";
          });
        })).then(function (cards) { box.innerHTML = cards.join(""); });
      })
      .catch(function () {
        box.innerHTML = '<p style=\"color:#888;margin:0;\">Failed to load the latest article</p>';
      });
  }

  /* The card image should always be "the first image in the article" to avoid inconsistency between the API’s images field and the article content */
  function articleFirstImage(url) {
    if (!url) return Promise.resolve("");
    return fetch(ROOT + url, { credentials: "same-origin" })
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var re = /<img[^>]+src="([^"]+)"[^>]*>/gi;
        var m;
        while ((m = re.exec(html))) {
          var src = m[1];
          if (/logo\.(webp|png|jpe?g)$/i.test(src)) continue;
          if (/^https?:/i.test(src)) continue;
          src = src.replace(/^\.\.\//, "").replace(/^\/+/, "").replace(/^images\//, "");
          if (!src) continue;
          return "images/" + src;
        }
        return "";
      })
      .catch(function () { return ""; });
  }

  function firstImg(images) {
    try {
      var arr = JSON.parse(images || "[]");
      if (arr.length) return String(arr[0]).replace(/^images\//, "").replace(/\.(jpg|jpeg|png)$/i, ".webp");
    } catch (e) {}
    return "";
  }

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    injectChrome();
    loadLatestArticles("ztLatestArticles", 6);
  });

  window.ZTLoadLatest = loadLatestArticles;
})();

