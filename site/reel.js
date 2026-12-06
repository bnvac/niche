// DOM side of the reel: load images, place cards, schedule flashes, pause on space.
(function () {
  "use strict";
  const core = window.ReelCore;
  const cfg = window.REEL_CONFIG;
  const stage = document.getElementById("stage");
  const status = document.getElementById("status");

  const errors = core.validateConfig(cfg);
  if (errors.length) {
    status.textContent = "config error: " + errors.join("; ");
    status.classList.add("error");
    console.error("REEL_CONFIG invalid:\n  " + errors.join("\n  "));
    return;
  }

  document.getElementById("name").textContent = cfg.name || "";
  document.getElementById("tagline").textContent = cfg.tagline || "";
  document.title = cfg.name || document.title;
  document.body.classList.toggle("fullscreen", !!cfg.stack.fullscreen);

  // Screen readers get the list once instead of a stream of changing alts.
  const list = document.getElementById("alt-list");
  cfg.images.forEach((img) => {
    if (!img.alt) return;
    const li = document.createElement("li");
    li.textContent = img.alt;
    list.appendChild(li);
  });

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const rng = Math.random;

  // Load every image in the background. The reel starts once startAfter of them
  // are decoded; later ones join the rotation as they arrive, in config order.
  const loaded = [];
  const picker = core.createPicker(rng);
  let started = false;
  let failed = 0;
  const startAfter = Math.min(cfg.timing.startAfter ?? 4, cfg.images.length);

  // Load in a random order each visit so the opening frames differ too.
  core.shuffle(cfg.images, rng).forEach(({ src, alt, focus }) => {
    const el = new Image();
    el.src = src;
    el.decode().then(
      () => {
        loaded.push({ src, alt, focus, aspect: el.naturalWidth / el.naturalHeight });
        picker.add(loaded.length - 1);
        if (!started && loaded.length >= startAfter) start();
      },
      () => {
        console.warn("reel: could not load " + src + ", skipping it");
        failed += 1;
        if (failed === cfg.images.length) {
          status.textContent = "no images could be loaded";
          status.classList.add("error");
        } else if (!started && loaded.length + failed === cfg.images.length && loaded.length) {
          start();
        }
      }
    );
  });

  function start() {
    started = true;
    status.textContent = "";
    document.body.classList.add("ready");

    const cards = [];
    let step = 0;
    let timer = null;
    let paused = false;

    function show() {
      const item = loaded[picker.next()];
      const rect = stage.getBoundingClientRect();
      const p = core.placeCard({
        stageW: rect.width,
        stageH: rect.height,
        aspect: item.aspect,
        stack: cfg.stack,
        rng,
      });
      const card = document.createElement("img");
      card.className = "card";
      card.src = item.src;
      card.alt = "";
      card.decoding = "sync";
      const [fx, fy] = core.focusPosition({ stageW: p.w, stageH: p.h, aspect: item.aspect, focus: item.focus });
      card.style.objectPosition = `${fx}% ${fy}%`;
      card.style.width = p.w + "px";
      card.style.height = p.h + "px";
      card.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg)`;
      stage.appendChild(card);
      cards.push(card);

      const limit = reduced.matches || cfg.stack.fullscreen ? 2 : cfg.stack.maxCards;
      while (cards.length > limit) cards.shift().remove();
    }

    function tick() {
      show();
      step += 1;
      const delay = reduced.matches
        ? cfg.timing.reducedMotionMs
        : core.nextDelay(cfg.timing, step, rng);
      timer = setTimeout(tick, delay);
    }

    function setPaused(value) {
      paused = value;
      document.body.classList.toggle("paused", paused);
      clearTimeout(timer);
      timer = null;
      if (!paused && !document.hidden) tick();
    }

    document.addEventListener("keydown", (e) => {
      if (e.code === "Space" || e.key === "k") {
        e.preventDefault();
        setPaused(!paused);
      }
    });
    document.addEventListener("visibilitychange", () => {
      clearTimeout(timer);
      timer = null;
      if (!document.hidden && !paused) tick();
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        while (cards.length) cards.shift().remove();
        if (!paused) {
          clearTimeout(timer);
          tick();
        }
      }, 150);
    });

    tick();
  }
})();
