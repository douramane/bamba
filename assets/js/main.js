/* BAMBA CLT — interactions */
(function () {
  "use strict";

  /* Photos: prefer local file (assets/img/photos), fall back to CDN if not localized yet */
  var CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_30l04nmCFPVxWFiigwWOAtRGAtC/";
  var PHOTOS = {
    hero: "hf_20260914_111307_7e07cc12-54d3-4e02-a6df-abff505d7205.png",
    construction: "hf_20260914_111307_567fb899-2f92-40a9-840f-721a2737169d.png",
    logistique: "hf_20260914_111306_46f2ee02-3461-4b48-bc27-80a9d1785088.png",
    frigo: "hf_20260914_111307_f0f43e96-3b76-47b7-9a60-c78d41f03d4d.png",
    entrepot: "hf_20260914_111306_fa7984ac-1a23-4e1d-b04a-bda2f7a30f24.png",
    "projet-immeuble": "hf_20260914_111307_76f597a1-5c42-4328-8568-09ff38e2bee3.png",
    "projet-terrassement": "hf_20260914_111307_bedcdac3-7086-46c0-a75e-4b75546eeecf.png",
    "projet-materiaux": "hf_20260914_111307_4e8f4840-adca-4cb1-b230-7978cc58dbd0.png",
    equipe: "hf_20260914_111306_a11ab6ff-2472-4eaa-a999-bc07e6fe52a6.png",
  };
  document.querySelectorAll("[data-photo]").forEach(function (el) {
    var key = el.getAttribute("data-photo");
    if (!PHOTOS[key]) return;
    var local = "assets/img/photos/" + key + ".png";
    var cdn = CDN + PHOTOS[key];
    var probe = new Image();
    probe.onload = function () { apply(local); };
    probe.onerror = function () { apply(cdn); };
    probe.src = local;
    function apply(url) {
      if (el.tagName === "IMG") { el.src = url; }
      else { el.style.backgroundImage = "url('" + url + "')"; el.classList.add("has-photo"); }
    }
  });

  /* Sticky header state — stays transparent over the immersive walk-in hero */
  const header = document.querySelector(".site-header");
  const walkinSpacer = document.getElementById("walkin");
  const onScroll = () => {
    if (!header) return;
    let solid;
    if (walkinSpacer && walkinSpacer.offsetParent !== null) {
      // Turn solid exactly when the walk-in ride hands off to the page content.
      solid = window.scrollY > walkinSpacer.offsetTop + walkinSpacer.offsetHeight - window.innerHeight - 40;
    } else {
      solid = window.scrollY > 40;
    }
    header.classList.toggle("scrolled", solid);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile nav */
  const toggle = document.querySelector(".nav-toggle");
  const panel = document.querySelector(".mobile-panel");
  if (toggle && panel) {
    const close = panel.querySelector(".close");
    toggle.addEventListener("click", () => panel.classList.add("open"));
    close && close.addEventListener("click", () => panel.classList.remove("open"));
    panel.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => panel.classList.remove("open"))
    );
  }

  /* Reveal on scroll */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* Animated counters */
  const counters = document.querySelectorAll("[data-count]");
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = (el.dataset.count.split(".")[1] || "").length;
    const suffix = el.dataset.suffix || "";
    const prefix = el.dataset.prefix || "";
    const dur = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = (target * eased).toFixed(decimals);
      el.textContent = prefix + v + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window && counters.length) {
    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animateCount(e.target);
            co.unobserve(e.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => co.observe(c));
  }

  /* Growth bars */
  const bars = document.querySelectorAll(".bar[data-h]");
  if ("IntersectionObserver" in window && bars.length) {
    const bo = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.height = e.target.dataset.h + "%";
            bo.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach((b) => bo.observe(b));
  }

  /* Skill bars (why choose us) */
  const fills = document.querySelectorAll(".fill[data-w]");
  if ("IntersectionObserver" in window && fills.length) {
    const fo = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.width = e.target.dataset.w + "%";
            fo.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    fills.forEach((f) => fo.observe(f));
  }

  /* Contact form (front-end demo) */
  const form = document.getElementById("devis-form");
  if (form) {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const ok = form.querySelector(".form-success");
      if (ok) ok.classList.add("show");
      form.querySelectorAll("input, select, textarea").forEach((f) => {
        if (f.type !== "submit") f.value = "";
      });
      if (ok) ok.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---- Walk-in cinematic hero (scroll-scrubbed film, frame sequence) ---- */
  (function () {
    const stage = document.getElementById("wiStage");
    const walk = document.getElementById("walkin");
    const canvas = document.getElementById("wiCanvas");
    if (!stage || !walk || !canvas) return;

    const copies = Array.prototype.slice.call(stage.querySelectorAll(".wi-copy"));
    const dots = Array.prototype.slice.call(stage.querySelectorAll(".wi-dot"));
    const numEl = stage.querySelector(".wi-num");
    const nameEl = stage.querySelector(".wi-name");
    const progEl = stage.querySelector(".wi-prog i");
    const cueEl = stage.querySelector(".wi-cue");
    const names = ["Le terrain", "Le gros œuvre", "Les finitions", "Livré clé en main"];
    const stops = [0.12, 0.40, 0.66, 0.92]; // scroll progress where each stage reads clearest
    const N = stops.length;
    const WIN = 0.17;                        // copy fade half-window
    const FRAMES = 80;                       // decoded film frames in assets/video/frames/
    const frameUrl = (i) => "assets/video/frames/f_" + ("00" + i).slice(-3) + ".jpg";
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lastBest = -1;
    function renderCopies(p) {
      let best = 0, bd = 9;
      for (let k = 0; k < N; k++) { const d = Math.abs(p - stops[k]); if (d < bd) { bd = d; best = k; } }
      for (let k = 0; k < N; k++) {
        const op = clamp(1 - Math.abs(p - stops[k]) / WIN, 0, 1);
        const C = copies[k];
        if (C) {
          C.style.opacity = op.toFixed(3);
          C.style.transform = "translateY(" + ((1 - op) * 16).toFixed(1) + "px)";
          C.classList.toggle("on", op > 0.6);
          C.style.visibility = op <= 0.002 ? "hidden" : "visible";
        }
        if (dots[k]) dots[k].classList.toggle("on", k === best);
      }
      if (best !== lastBest) {
        lastBest = best;
        if (numEl) numEl.textContent = ("0" + (best + 1)).slice(-2);
        if (nameEl) nameEl.textContent = names[best];
      }
      if (progEl) progEl.style.width = (p * 100).toFixed(2) + "%";
      if (cueEl) cueEl.classList.toggle("hide", p > 0.03);
    }

    if (reduce) {
      stage.classList.add("wi-reduced");
      walk.style.display = "none";
      renderCopies(0);
      window.dispatchEvent(new Event("scroll")); // recompute header for the new layout
      return;
    }

    let target = 0, cur = 0, raf = null;

    /* Canvas + frame decoding */
    const ctx = canvas.getContext("2d");
    const imgs = new Array(FRAMES);
    let cw = 0, ch = 0, drawnKey = -1, firstReady = false;

    function sizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = stage.clientWidth; ch = stage.clientHeight;
      canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
      canvas.style.width = cw + "px"; canvas.style.height = ch + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawnKey = -1;
    }
    function drawCover(img, alpha) {
      const iw = img.naturalWidth, ih = img.naturalHeight; if (!iw || !ih) return;
      const s = Math.max(cw / iw, ch / ih), w = iw * s, h = ih * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    }
    function drawFrame(p) {
      const f = clamp(p, 0, 1) * (FRAMES - 1);
      const i0 = Math.floor(f), i1 = Math.min(i0 + 1, FRAMES - 1), frac = f - i0;
      const key = i0 * 100 + Math.round(frac * 20);
      if (key === drawnKey) return;
      const a = imgs[i0]; if (!a || !a.complete || !a.naturalWidth) return;
      drawnKey = key;
      ctx.globalAlpha = 1; ctx.clearRect(0, 0, cw, ch);
      drawCover(a, 1);
      const b = imgs[i1];
      if (b && b.complete && b.naturalWidth && frac > 0.001) drawCover(b, frac);
      ctx.globalAlpha = 1;
    }
    function markReady() { if (!firstReady) { firstReady = true; canvas.classList.add("ready"); } }
    function loadFrame(i) {
      const im = new Image(); im.decoding = "async";
      im.onload = function () { if (i === 0) { sizeCanvas(); drawFrame(cur); markReady(); } };
      im.src = frameUrl(i + 1);
      imgs[i] = im;
    }
    for (let i = 0; i < FRAMES; i++) loadFrame(i);

    function measure() {
      const dist = walk.offsetHeight - window.innerHeight;
      return { start: walk.offsetTop, dist: dist > 0 ? dist : 1 };
    }
    let M = measure();

    function loop() { if (!raf) raf = requestAnimationFrame(step); }
    function step() {
      raf = null;
      cur += (target - cur) * 0.10;
      if (Math.abs(target - cur) < 0.0005) cur = target; else loop();
      drawFrame(cur);
      renderCopies(cur);
    }
    function onWiScroll() {
      const sc = window.scrollY - M.start;
      target = clamp(sc / M.dist, 0, 1);
      stage.classList.toggle("wi-done", window.scrollY > M.start + M.dist + 4);
      loop();
    }

    window.addEventListener("scroll", onWiScroll, { passive: true });
    window.addEventListener("resize", function () { M = measure(); sizeCanvas(); drawFrame(cur); onWiScroll(); });
    sizeCanvas();
    renderCopies(0);
    onWiScroll();
  })();

  /* Footer year */
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
