// DOM side of the reel: preload, stack cards, schedule flashes, handle pause.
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

  async function preload(images) {
    const results = await Promise.all(
      images.map(async ({ src, alt }) => {
        const el = new Image();
        el.src = src;
        try {
          await el.decode();
          return { src, alt, aspect: el.naturalWidth / el.naturalHeight };
        } catch {
          console.warn("reel: could not load " + src + ", skipping it");
          return null;
        }
      })
    );
    return results.filter(Boolean);
  }

  function start(loaded) {
    if (loaded.length === 0) {
      status.textContent = "no images could be loaded";
      status.classList.add("error");
      return;
    }
    status.textContent = "";
    document.body.classList.add("ready");

    const deck = core.createDeck(loaded.length, rng);
    const cards = [];
    let step = 0;
    let timer = null;
    let paused = false;

    function show() {
      const item = loaded[deck()];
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
      card.style.width = p.w + "px";
      card.style.height = p.h + "px";
      card.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg)`;
      stage.appendChild(card);
      cards.push(card);

      const limit = reduced.matches ? 2 : cfg.stack.maxCards;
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

    stage.addEventListener("click", () => setPaused(!paused));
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

  preload(cfg.images).then(start);
})();
