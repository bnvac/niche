// Pure logic for the image reel: no DOM access, so it can be unit tested in Node.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ReelCore = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Small seeded PRNG so tests are deterministic. Returns floats in [0, 1).
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffle(items, rng) {
    const out = items.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // Random picker over a pool that can grow while running. Each pick is uniform
  // over the items NOT among the most recent ones, so the order has no pattern
  // and nothing comes back soon. recentFraction sets how much of the pool is
  // locked out after showing (0.6 = the last 60% shown can't be picked).
  function createPicker(rng, recentFraction = 0.6) {
    const items = [];
    const recent = [];
    return {
      add(item) { items.push(item); },
      size() { return items.length; },
      next() {
        if (items.length === 0) throw new Error("picker is empty");
        const window = Math.min(items.length - 1, Math.floor(items.length * recentFraction));
        while (recent.length > window) recent.shift();
        const blocked = new Set(recent);
        const open = items.filter((x) => !blocked.has(x));
        const pick = open[Math.floor(rng() * open.length)];
        recent.push(pick);
        return pick;
      },
    };
  }

  // Delay before the next image. step counts images shown so far (1-based).
  function nextDelay(timing, step, rng) {
    if (timing.burstLength > 0 && step % timing.burstLength === 0) return timing.holdMs;
    const jitter = (rng() * 2 - 1) * timing.flashJitter;
    return Math.max(16, Math.round(timing.flashMs * (1 + jitter)));
  }

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  // Where and how big a card goes. aspect = width / height of the image.
  // Cards cluster around the center, offset enough to overlap without hiding.
  function placeCard({ stageW, stageH, aspect, stack, rng }) {
    if (stack.fullscreen) return { x: 0, y: 0, w: Math.round(stageW), h: Math.round(stageH), rot: 0 };
    const shortSide = Math.min(stageW, stageH);
    const size = stack.minSize + rng() * (stack.maxSize - stack.minSize);
    const longest = shortSide * size * 1.35;

    let w = aspect >= 1 ? longest : longest * aspect;
    let h = aspect >= 1 ? longest / aspect : longest;
    const fit = Math.min(1, (stageW * 0.92) / w, (stageH * 0.92) / h);
    w *= fit;
    h *= fit;

    const cx = stageW / 2 + (rng() * 2 - 1) * stack.spread * stageW;
    const cy = stageH / 2 + (rng() * 2 - 1) * stack.spread * stageH;
    const x = clamp(cx - w / 2, 0, stageW - w);
    const y = clamp(cy - h / 2, 0, stageH - h);
    const rot = (rng() * 2 - 1) * (stack.maxTiltDeg || 0);

    return { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h), rot };
  }

  // object-position for a cover-fitted image so that its focus point (percent
  // of the image, [x, y]) lands as close to the center of the stage as the
  // image's edges allow. Returns [x%, y%] for CSS.
  function focusPosition({ stageW, stageH, aspect, focus }) {
    if (!focus) return [50, 50];
    const coverW = aspect > stageW / stageH ? stageH * aspect : stageW;
    const coverH = aspect > stageW / stageH ? stageH : stageW / aspect;
    const axis = (container, rendered, f) => {
      const overflow = rendered - container;
      if (overflow <= 0.5) return 50;
      const shift = clamp(container / 2 - (f / 100) * rendered, -overflow, 0);
      return Math.round((-shift / overflow) * 1000) / 10 + 0;
    };
    return [axis(stageW, coverW, focus[0]), axis(stageH, coverH, focus[1])];
  }

  // Fail fast on a broken config instead of animating garbage.
  function validateConfig(cfg) {
    const errors = [];
    const num = (path, v, min, max) => {
      if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max) {
        errors.push(`${path} must be a number between ${min} and ${max} (got ${JSON.stringify(v)})`);
      }
    };
    if (!cfg || typeof cfg !== "object") return ["REEL_CONFIG is missing"];
    const t = cfg.timing || {};
    num("timing.flashMs", t.flashMs, 16, 10000);
    num("timing.flashJitter", t.flashJitter, 0, 0.9);
    num("timing.burstLength", t.burstLength, 0, 1000);
    num("timing.holdMs", t.holdMs, 0, 60000);
    num("timing.startAfter", t.startAfter ?? 4, 1, 1000);
    num("timing.reducedMotionMs", t.reducedMotionMs, 200, 60000);
    const s = cfg.stack || {};
    num("stack.maxCards", s.maxCards, 1, 50);
    num("stack.minSize", s.minSize, 0.05, 1);
    num("stack.maxSize", s.maxSize, 0.05, 1);
    num("stack.spread", s.spread, 0, 0.5);
    num("stack.maxTiltDeg", s.maxTiltDeg ?? 0, 0, 45);
    if (s.fullscreen !== undefined && typeof s.fullscreen !== "boolean") errors.push("stack.fullscreen must be true or false");
    if (s.minSize > s.maxSize) errors.push("stack.minSize must not exceed stack.maxSize");
    if (!Array.isArray(cfg.images) || cfg.images.length === 0) {
      errors.push("images must be a non-empty list");
    } else {
      cfg.images.forEach((img, i) => {
        if (!img || typeof img.src !== "string" || !img.src) errors.push(`images[${i}].src is required`);
        if (!img || typeof img.alt !== "string") errors.push(`images[${i}].alt is required (use "" for decorative)`);
        if (img && img.focus !== undefined) {
          const f = img.focus;
          if (!Array.isArray(f) || f.length !== 2 || f.some((v) => typeof v !== "number" || v < 0 || v > 100)) {
            errors.push(`images[${i}].focus must be [x, y] percentages between 0 and 100`);
          }
        }
      });
    }
    return errors;
  }

  return { mulberry32, shuffle, createPicker, nextDelay, placeCard, focusPosition, validateConfig };
});
