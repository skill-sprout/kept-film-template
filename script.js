/* KEPT — plain JS. Scroll drives the film: scrub scene, parallax,
   reveals, chapter playback, counters, progress. No libraries. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.classList.add("loaded");

  /* ---- reading progress ---- */
  var bar = document.getElementById("progressBar");
  function progress() {
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }

  /* ---- reveal on scroll ---- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.18 });
  document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });

  /* ---- chapter / shot videos: play only while on screen ---- */
  var vio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting && !reduced) {
        v.preload = "auto";
        var p = v.play(); if (p) p.catch(function () {});
      } else { v.pause(); }
    });
  }, { threshold: 0.35 });
  document.querySelectorAll("video[data-play]").forEach(function (v) { vio.observe(v); });

  /* ---- scroll-scrubbed scene ---- */
  var scrub = document.getElementById("scrub");
  var sv = document.getElementById("scrubVideo");
  var fill = document.getElementById("scrubFill");
  var tc = document.getElementById("tc");
  var beats = Array.prototype.slice.call(document.querySelectorAll(".beat"));
  var scrubReady = false, targetTime = 0;
  sv.addEventListener("loadedmetadata", function () { scrubReady = true; });
  sv.load();

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function scrubUpdate() {
    var r = scrub.getBoundingClientRect();
    var total = scrub.offsetHeight - innerHeight;
    var p = Math.min(1, Math.max(0, -r.top / total));
    fill.style.width = p * 100 + "%";
    if (scrubReady && sv.duration) {
      targetTime = p * (sv.duration - 0.05);
      /* ease toward the scroll position so the reel feels hand-cranked */
      if (Math.abs(sv.currentTime - targetTime) > 0.02) {
        try { sv.currentTime += (targetTime - sv.currentTime) * 0.35; } catch (e) {}
      }
      var t = sv.currentTime;
      tc.textContent = "00:" + pad(Math.floor(t / 60)) + ":" + pad(Math.floor(t % 60));
    }
    var idx = Math.min(beats.length - 1, Math.floor(p * beats.length));
    beats.forEach(function (b, i) { b.classList.toggle("is-on", i === idx); });
  }

  /* ---- parallax stills ---- */
  var px = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  function parallax() {
    if (reduced) return;
    px.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0.15;
      var off = (r.top + r.height / 2 - innerHeight / 2) * -speed;
      el.style.transform = "translateY(" + off.toFixed(1) + "px)";
    });
  }

  /* ---- counters ---- */
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      var end = parseInt(e.target.getAttribute("data-count"), 10) || 0;
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var k = Math.min(1, (ts - start) / 1100);
        e.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      }
      if (reduced) e.target.textContent = end; else requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(function (el) { cio.observe(el); });

  /* ---- one rAF loop for scroll work ---- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      progress(); scrubUpdate(); parallax();
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
  /* keep the scrub easing settling even between scroll events */
  setInterval(function () {
    var r = scrub.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) scrubUpdate();
  }, 90);

  /* ---- screening form (demo handler — wire to your endpoint) ---- */
  var form = document.getElementById("screenForm");
  var note = document.getElementById("formNote");
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      note.textContent = "Add your name and a valid email, and the pack is yours.";
      return;
    }
    note.textContent = "Thank you, " + name.split(" ")[0] +
      " — the screening pack is on its way to " + email + ".";
    form.reset();
  });
})();
