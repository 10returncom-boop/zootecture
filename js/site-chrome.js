/* ===== ZooTecture 全站共用 Header / MegaMenu / Breadcrumb / Sidebar / Footer ===== */
(function () {
  "use strict";

  var CATS = [
    { n: "萌寵日常", h: "pet-daily.html", d: "可愛療癒的寵物日常故事" },
    { n: "貓咪物語", h: "cat-story.html", d: "貓咪護理、行為與品種指南" },
    { n: "狗狗日記", h: "dog-diary.html", d: "狗狗訓練、健康與品種介紹" },
    { n: "異寵世界", h: "pet-daily.html", d: "爬蟲、小型哺乳動物等另類寵物" },
    { n: "寵物健康", h: "pet-health.html", d: "疾病預防、日常照護與營養" },
    { n: "寵物教育", h: "pet-education.html", d: "訓練方法、行為矯正與飼養知識" },
    { n: "寵物空間規劃", h: "pet-space.html", d: "居家空間設計、收納與寵物友善裝修" },
    { n: "居家設計", h: "home-design.html", d: "寵物友善居家佈置與收納" },
    { n: "戶外探險", h: "outdoor-adventure.html", d: "帶寵物旅行、露營與戶外活動" },
    { n: "節日寵物", h: "outdoor-adventure.html", d: "節日慶祝與寵物安全須知" },
    { n: "寵物藝術", h: "pet-art.html", d: "寵物肖像、攝影與創作" }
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
      { title: "生活日常", items: [0, 1, 2, 3] },
      { title: "健康教育", items: [4, 5] },
      { title: "空間設計", items: [6, 7] },
      { title: "戶外創作", items: [8, 9, 10] }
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
      '<a class="zt-nav-link" href="' + ROOT + 'index.html">首頁</a>',
      '<a class="zt-nav-link" href="' + ROOT + 'blog.html">文章總覽</a>',
      '<a class="zt-nav-link" href="' + ROOT + 'shop.html">入梯城</a>',
      '<div class="zt-dropdown" data-dropdown>',
      '<button class="zt-nav-btn" type="button">入梯地圖 <span>▼</span></button>',
      '<div class="zt-dropdown-panel"><div class="zt-mega-grid">' + catColumns() + '</div>',
      '<a class="zt-mega-all" href="' + ROOT + 'blog.html#categories">查看全部文章 →</a>',
      "</div></div>"
    ].join("");

    return (
      '<header class="zt-header">' +
      '<div class="zt-header-inner">' +
      '<a class="zt-brand" href="' + ROOT + 'index.html" aria-label="ZooTecture 入梯空間 首頁">' +
      '<img class="zt-brand-img" src="' + ROOT + 'images/logo.webp" alt="ZooTecture 入梯空間 Logo">' +
      '<span class="zt-brand-text"><span class="zt-brand-title">ZooTecture 入梯空間｜毛孩百科</span>' +
      '<span class="zt-brand-sub">PetLogic 毛行知識 · 人寵共居生活指南</span></span></a>' +
      '<button class="zt-hamburger" type="button" aria-label="開啟選單" data-mobile-toggle>☰</button>' +
      '<nav class="zt-nav" data-mobile-nav>' + nav + "</nav>" +
      "</div></header>"
    );
  }

  function breadcrumbHTML() {
    /* 分類頁以中文分類名顯示，其餘用頁面標題；避免出現 pet-health 這類英文檔名 */
    var label = "";
    for (var i = 0; i < CATS.length; i++) {
      if (CATS[i].h === here) { label = CATS[i].n; break; }
    }
    if (!label) {
      var map = { "blog.html": "文章總覽", "shop.html": "商城", "search.html": "站內搜尋", "index.html": "首頁" };
      label = map[here] || "";
    }
    if (!label && /\/posts\//.test(location.pathname)) label = "文章詳情";
    if (!label) {
      var h1 = document.querySelector("main h1, .container h1, h1");
      if (h1) label = h1.textContent.trim().replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, "");
    }
    if (!label) label = homeOverride || currentTitle || "首頁";
    var current = label;
    return (
      '<div class="zt-breadcrumb-wrap" aria-label="麵包屑導覽">' +
      '<nav class="zt-breadcrumb">' +
      '<a href="' + ROOT + 'index.html">首頁</a>' +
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
      '<aside class="zt-aside" aria-label="站內分類與最新文章側欄">' +
      '<section class="zt-card zt-card-pad"><h3>主題分類</h3><div class="zt-list-links">' + links + "</div></section>" +
      '<section class="zt-card zt-card-pad"><h3>PetLogic 毛行知識</h3>' +
      '<p style="margin:0;color:#66707a;font-size:.88rem;">以科學實證解讀貓狗行為，從分離焦慮、亂咬亂尿到社交階級，幫助飼主理解毛孩想法。</p>' +
      '<div class="zt-list-links" style="margin-top:12px;">' +
      '<a href="' + ROOT + 'pet-education.html">寵物教育</a>' +
      '<a href="' + ROOT + 'pet-health.html">寵物健康</a>' +
      '<a href="' + ROOT + 'dog-diary.html">狗狗日記</a>' +
      '<a href="' + ROOT + 'cat-story.html">貓咪物語</a>' +
      "</div></section></aside>"
    );
  }

  function footerHTML() {
    return (
      '<footer class="zt-footer">' +
      '<div class="zt-footer-inner">' +
      '<section><h3>ZooTecture 入梯空間｜毛孩百科</h3><p>結合寵物空間設計與行為科普，提供貓狗飼養照護、行為矯正、健康營養、居家空間規劃與正向訓練教學，打造人寵共居的舒適環境。</p></section>' +
      '<section><h3>快速連結</h3><div class="zt-footer-links">' +
      '<a href="' + ROOT + 'index.html">首頁</a>' +
      '<a href="' + ROOT + 'blog.html">全部文章</a>' +
      '<a href="' + ROOT + 'shop.html">線上商店</a>' +
      '<a href="' + ROOT + 'search.html">站內搜尋</a>' +
      "</div></section>" +
      '<section><h3>主題分類</h3><div class="zt-footer-links">' +
      '<a href="' + ROOT + 'pet-health.html">寵物健康</a>' +
      '<a href="' + ROOT + 'pet-education.html">寵物教育</a>' +
      '<a href="' + ROOT + 'pet-space.html">寵物空間規劃</a>' +
      '<a href="' + ROOT + 'cat-story.html">貓咪物語</a>' +
      "</div></section>" +
      '<section><h3>聯絡我們</h3><div class="zt-footer-links">' +
      '<a href="tel:+886968222201">電話 0968-222201</a>' +
      '<a href="https://line.me/R/ti/p/~331.today" target="_blank" rel="noopener">LINE：331.today</a>' +
      '<a href="' + ROOT + 'shop.html">線上商店／訂單洽詢</a>' +
      "</div></section>" +
      "</div><div class=\"zt-copy\">© 2026 ZooTecture 入梯空間｜毛孩百科 · 寵物知識部落格</div></footer>"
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

    /* 麵包屑：統一放到內容區上方（Hero 之下），不再緊貼頁首 */
    var bcBox = document.createElement("div");
    bcBox.innerHTML = breadcrumbHTML();
    var bcEl = bcBox.firstElementChild;

    /* 舊版頁面自帶的頁首：先保留購物車按鈕再移除，避免兩層頁首堆疊重疊 */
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
      /* 先找 main 之前是否有 Hero 區塊（多數內頁），要在搬動 main 前判斷 */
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
      /* 麵包屑：Hero 在 main 之前就接在 Hero 後；Hero 在 main 內（或已隱藏）就放在頁面層級頂端，皆為滿版 */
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
    if (box.querySelector(".zt-post-card")) return; /* 已有靜態卡片（SEO 用），不覆蓋 */
    var api = location.hostname === "zootecture-site.pages.dev" ? "https://zootecture-api.10return-com.workers.dev" : "";
    fetch(api + "/api/articles?limit=" + (limit || 6) + "&dir=desc")
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.ok || !d.data || !d.data.items || !d.data.items.length) {
          box.innerHTML = '<p style="color:#888;margin:0;">尚無最新文章</p>';
          return;
        }
        Promise.all(d.data.items.map(function (a) {
          var link = a.url ? a.url : "article.html?id=" + a.id;
          return articleFirstImage(a.url).then(function (src) {
            var f = firstImg(a.images);
            var imgSrc = src || (f ? ROOT + "images/" + f : "");
            var img = imgSrc ? '<img src="' + esc(imgSrc) + '" alt="' + esc(a.title) + '" loading="lazy">' : "";
            var excerpt = a.meta_desc ? esc(a.meta_desc) : "";
            return '<a class="zt-post-card" href="' + esc(link) + '">' + img +
              '<div class="zt-post-body"><span class="zt-post-cat">' + esc(a.category || "未分類") + "</span>" +
              '<h3 class="zt-post-title">' + esc(a.title) + "</h3>" +
              '<p class="zt-post-excerpt">' + excerpt + "</p></div></a>";
          });
        })).then(function (cards) { box.innerHTML = cards.join(""); });
      })
      .catch(function () {
        box.innerHTML = '<p style="color:#888;margin:0;">載入最新文章失敗</p>';
      });
  }

  /* 卡片圖一律取「文章內第 1 張圖」，避免 API 的 images 欄位與文章內容不一致 */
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

