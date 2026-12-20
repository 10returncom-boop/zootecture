/* ZooTecture 入梯空間 — Header 主題分類列
   在 header 正下方長出一條 11 個主題分類的可見導覽列。
   不改動任何既有檔案結構與網址，只新增一條 nav。 */
(function () {
  "use strict";
  if (window.__ztCatbar) return;
  window.__ztCatbar = true;

  /* 路徑基準：以本 script 的 src 推算站根 */
  var self = document.currentScript;
  if (!self) {
    var all = document.getElementsByTagName("script");
    for (var i = 0; i < all.length; i++) {
      if (all[i].src && all[i].src.indexOf("header-cats.js") > -1) { self = all[i]; break; }
    }
  }
  var ROOT = self ? self.src.replace(/js\/header-cats\.js.*$/, "") : "";

  /* 11 個主題分類（與側欄分類完全對應，避免產生 404） */
  var CATS = [
    { n: "萌寵日常", h: "pet-daily.html" },
    { n: "貓咪物語", h: "cat-story.html" },
    { n: "狗狗日記", h: "dog-diary.html" },
    { n: "異寵世界", h: "pet-daily.html" },
    { n: "節日寵物", h: "outdoor-adventure.html" },
    { n: "寵物健康", h: "pet-health.html" },
    { n: "寵物教育", h: "pet-education.html" },
    { n: "寵物空間規劃", h: "pet-space.html" },
    { n: "居家設計", h: "home-design.html" },
    { n: "戶外探險", h: "outdoor-adventure.html" },
    { n: "寵物藝術", h: "pet-art.html" }
  ];

  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  function injectCSS() {
    if (document.getElementById("zt-catbar-css")) return;
    var st = document.createElement("style");
    st.id = "zt-catbar-css";
    st.textContent = [
      ".site-header.has-catbar{padding-bottom:0}",
      ".zt-catbar{background:rgba(0,0,0,.16);border-top:1px solid rgba(255,255,255,.28);position:relative;z-index:40;margin:12px 0 0}",
      ".zt-catbar-in{max-width:var(--max-width,1200px);margin:0 auto;padding:0 14px;display:flex;align-items:stretch;gap:2px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}",
      ".zt-catbar-in::-webkit-scrollbar{display:none}",
      ".zt-catbar-lead{flex:0 0 auto;display:flex;align-items:center;gap:6px;font-size:.72rem;font-weight:700;letter-spacing:.14em;color:#FFE6BD;padding:0 14px 0 2px;border-right:1px solid rgba(255,255,255,.3);margin-right:8px;white-space:nowrap}",
      ".zt-catbar a{flex:0 0 auto;display:inline-flex;align-items:center;padding:10px 12px;font-size:.9rem;font-weight:700;color:#fff !important;text-decoration:none !important;border-bottom:3px solid transparent;white-space:nowrap;transition:color .18s,border-color .18s,background .18s}",
      ".zt-catbar a::after{content:none !important}",
      ".zt-catbar a:hover{color:#FFE6BD !important;border-bottom-color:#FFE6BD;background:rgba(255,255,255,.14)}",
      ".zt-catbar a.is-on{color:#FFE6BD !important;border-bottom-color:#FFE6BD;background:rgba(255,255,255,.16)}",
      "@media (max-width:640px){.zt-catbar{margin:10px -16px 0}.zt-catbar-in{padding:0 8px}.zt-catbar-lead{display:none}.zt-catbar a{font-size:.9rem;padding:10px 10px}}",
      "@media print{.zt-catbar{display:none}}"
    ].join("");
    document.head.appendChild(st);
  }

  function build() {
    var header = document.querySelector("header.site-header") || document.querySelector("header");
    if (!header || document.getElementById("ztCatbar")) return;
    injectCSS();

    var bar = document.createElement("nav");
    bar.id = "ztCatbar";
    bar.className = "zt-catbar";
    bar.setAttribute("aria-label", "主題分類");

    var inner = document.createElement("div");
    inner.className = "zt-catbar-in";

    var lead = document.createElement("span");
    lead.className = "zt-catbar-lead";
    lead.textContent = "主題分類";
    inner.appendChild(lead);

    CATS.forEach(function (c) {
      var a = document.createElement("a");
      a.href = ROOT + c.h;
      a.textContent = c.n;
      if (here === c.h.toLowerCase()) a.className = "is-on";
      inner.appendChild(a);
    });

    bar.appendChild(inner);
    header.appendChild(bar);
    header.classList.add("has-catbar");

    /* 讓分類列與 header 左右切齊（抵掉 header 自身的左右內距），避免水平溢出 */
    try {
      var cs = getComputedStyle(header);
      var padL = parseFloat(cs.paddingLeft) || 0;
      var padR = parseFloat(cs.paddingRight) || 0;
      bar.style.marginLeft = (-padL) + "px";
      bar.style.marginRight = (-padR) + "px";
      header.style.paddingBottom = "0px";
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
