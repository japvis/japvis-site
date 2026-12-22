/* JAPVIS motion layer 2026-12-22 — progressive enhancement only.
   If this file fails to load/run, nothing is hidden: the pre-hidden
   reveal state exists only under html.js-motion, added here first. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* 3D drag hint: stop the idle nudge after the first real drag.
     Runs even under reduced motion (hint is hidden there anyway). */
  var hint = document.querySelector(".drag-hint");
  var stage = document.getElementById("stage") || document.getElementById("gl");
  if (hint && stage) {
    stage.addEventListener("pointerdown", function () {
      hint.classList.add("m-dragged");
    }, { passive: true, once: true });
  }

  /* Reduced motion: add nothing, hide nothing. */
  if (reduced.matches) return;

  var root = document.documentElement;
  root.classList.add("js-motion");

  /* ---- Scroll reveals: once, transform/opacity only ---- */
  var SELECTOR = [
    "main h2", "main .sub", ".card", ".demo", ".step", ".member",
    ".rowitem", ".pkg", ".quote", ".video-box", "details",
    ".tile", ".svc", ".doc", ".ins-card", ".feat > div",
    ".story-points li", ".glass-card", ".reveal", ".camp"
  ].join(",");
  var EXCLUDE = ".hero,.hero3d,.viewbar,.phone-frame,.app-shell,.drawer,.modal," +
    "[data-view-panel='mobile'],[data-view-panel='app'],header,footer,.salesbar";

  var items = [];
  try {
    items = Array.prototype.slice.call(document.querySelectorAll(SELECTOR))
      .filter(function (el) { return !el.closest(EXCLUDE); });
  } catch (e) { items = []; }

  /* Stagger by position among tagged siblings (50ms steps, capped). */
  var seen = new Map();
  items.forEach(function (el) {
    var parent = el.parentElement;
    var idx = seen.get(parent) || 0;
    seen.set(parent, idx + 1);
    el.style.setProperty("--m-d", Math.min(idx, 6) * 50 + "ms");
    el.classList.add("m-reveal");
  });

  function finish(el) {
    /* Drop reveal classes so hover transitions own transform again. */
    el.classList.remove("m-reveal", "m-in");
    el.style.removeProperty("--m-d");
  }

  if (!("IntersectionObserver" in window) || !items.length) {
    items.forEach(finish);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        el.classList.add("m-in");
        var delay = parseInt(el.style.getPropertyValue("--m-d"), 10) || 0;
        window.setTimeout(function () { finish(el); }, 560 + delay + 60);
      });
    }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });

    /* Safety net: nothing may stay hidden (e.g. layout edge cases). */
    window.setTimeout(function () {
      document.querySelectorAll(".m-reveal:not(.m-in)").forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          io.unobserve(el);
          el.classList.add("m-in");
          window.setTimeout(function () { finish(el); }, 700);
        }
      });
    }, 4000);
  }

  /* ---- Demo switcher: gentle panel entrance on view change ---- */
  var panels = document.querySelectorAll("[data-view-panel]");
  if (panels.length && "MutationObserver" in window) {
    var mo = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        var panel = m.target;
        if (panel.hidden) { panel.classList.remove("m-panel-in"); return; }
        panel.classList.remove("m-panel-in");
        void panel.offsetWidth; /* restart animation */
        panel.classList.add("m-panel-in");
        window.setTimeout(function () {
          panel.classList.remove("m-panel-in");
        }, 360);
      });
    });
    panels.forEach(function (p) {
      mo.observe(p, { attributes: true, attributeFilter: ["hidden"] });
    });
  }
})();
