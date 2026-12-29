/* ZooTecture entry space — Header theme classification column
   A visible navigation bar with 11 topic categories grows directly below the header.
   Do not change any existing file structure or URL, only add a new nav. */
(function () {
  "use strict";
  if (window.__ztCatbar) return;
  window.__ztCatbar = true;

  /* Path reference: Use the src of this script to calculate the site root */
  var self = document.currentScript;
  if (!self) {
    var all = document.getElementsByTagName("script");
    for (var i = 0; i < all.length; i++) {
      if (all[i].src && all[i].src.indexOf("header-cats.js") > -1) { self = all[i]; break; }
    }
  }
  var ROOT = self ? self.src.replace(/js\/header-cats\.js.*$/, "") : "";

  /* 11 topic categories (completely corresponding to the sidebar categories to avoid generating 404) */
  var CATS = [
    { n: "pet-daily.html", h: "pet-daily.html" },
    { n: "Cat Story", h: "cat-story.html" },
    { n: "dog diary", h: "dog-diary.html" },
    { n: "Exotic Pet World", h: "pet-daily.html" },
    { n: "Festival Pets", h: "outdoor-adventure.html" },
    { n: "pet health", h: "pet-health.html" },
    { n: "pet education", h: "pet-education.html" },
    { n: "Pet Space Planning", h: "pet-space.html" },
    { n: "home design", h: "home-design.html" },
    { n: "Outdoor Adventure", h: "outdoor-adventure.html" },
    { n: "pet art", h: "pet-art.html" }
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
    bar.setAttribute("aria-label", "Topic Classification");

    var inner = document.createElement("div");
    inner.className = "zt-catbar-in";

    var lead = document.createElement("span");
    lead.className = "zt-catbar-lead";
    lead.textContent = "Topic Classification";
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

    /* Make the category column align with the left and right sides of the header (offsetting the left and right inner spacing of the header itself) to avoid horizontal overflow */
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
