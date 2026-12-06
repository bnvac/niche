const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const core = require(path.join(__dirname, "..", "site", "reel-core.js"));

const stack = { maxCards: 6, minSize: 0.42, maxSize: 0.62, spread: 0.16, maxTiltDeg: 0 };
const timing = { flashMs: 130, flashJitter: 0.35, burstLength: 9, holdMs: 1400, reducedMotionMs: 2600 };

test("picker never repeats within the recent window and reaches every image", () => {
  const rng = core.mulberry32(1);
  const p = core.createPicker(rng);
  for (let i = 0; i < 40; i++) p.add(i);
  const window = Math.floor(40 * 0.6);
  const seen = [];
  const counts = new Array(40).fill(0);
  for (let k = 0; k < 4000; k++) {
    const v = p.next();
    assert.ok(!seen.slice(-window).includes(v), `repeat of ${v} within ${window}`);
    seen.push(v);
    counts[v]++;
  }
  assert.ok(Math.min(...counts) > 50, "every image shows regularly");
});

test("picker order is not a fixed cycle", () => {
  const p = core.createPicker(core.mulberry32(2));
  for (let i = 0; i < 20; i++) p.add(i);
  const a = Array.from({ length: 20 }, () => p.next()).join();
  const b = Array.from({ length: 20 }, () => p.next()).join();
  assert.notEqual(a, b);
});

test("picker handles a pool that grows mid-run and a pool of one", () => {
  const p = core.createPicker(core.mulberry32(3));
  p.add(0);
  assert.deepEqual([p.next(), p.next()], [0, 0]);
  for (let i = 1; i < 10; i++) p.add(i);
  const got = new Set(Array.from({ length: 200 }, () => p.next()));
  assert.equal(got.size, 10);
});

test("delay holds at the end of each burst and stays within jitter otherwise", () => {
  const rng = core.mulberry32(3);
  for (let step = 1; step <= 90; step++) {
    const d = core.nextDelay(timing, step, rng);
    if (step % 9 === 0) assert.equal(d, 1400);
    else assert.ok(d >= 130 * 0.65 - 1 && d <= 130 * 1.35 + 1, `step ${step}: ${d}`);
  }
});

test("steady timing never holds and never drifts", () => {
  const rng = core.mulberry32(6);
  const steady = { ...timing, flashJitter: 0, burstLength: 0 };
  for (let step = 1; step <= 500; step++) assert.equal(core.nextDelay(steady, step, rng), 130);
});

test("cards always fit inside the stage, for any aspect and stage shape", () => {
  const rng = core.mulberry32(4);
  for (const [stageW, stageH] of [[1440, 900], [390, 844], [800, 800]]) {
    for (const aspect of [0.4, 0.75, 1, 1.78, 2.4]) {
      for (let i = 0; i < 200; i++) {
        const p = core.placeCard({ stageW, stageH, aspect, stack, rng });
        assert.ok(p.x >= 0 && p.y >= 0, "inside top-left");
        assert.ok(p.x + p.w <= stageW && p.y + p.h <= stageH, "inside bottom-right");
        assert.ok(Math.abs(p.w / p.h - aspect) < 0.05, "keeps aspect ratio");
      }
    }
  }
});

test("fullscreen mode fills the whole stage regardless of aspect", () => {
  const rng = core.mulberry32(5);
  for (const aspect of [0.5, 1, 2]) {
    assert.deepEqual(
      core.placeCard({ stageW: 1440, stageH: 900, aspect, stack: { ...stack, fullscreen: true }, rng }),
      { x: 0, y: 0, w: 1440, h: 900, rot: 0 }
    );
  }
});

test("focus point lands at stage center when the image has room to move", () => {
  // Portrait 3:4 image on a 16:10 stage: rendered 1440x1920, 1020px of vertical overflow.
  const [x, y] = core.focusPosition({ stageW: 1440, stageH: 900, aspect: 0.75, focus: [47, 40] });
  assert.equal(x, 50, "no horizontal overflow, so x is irrelevant");
  const rendered = 1920, overflow = rendered - 900;
  const shift = -(y / 100) * overflow;
  assert.ok(Math.abs(0.4 * rendered + shift - 450) < 2, "focus row sits at screen middle");
});

test("focus near an edge clamps instead of showing past the image", () => {
  assert.deepEqual(core.focusPosition({ stageW: 1440, stageH: 900, aspect: 0.75, focus: [50, 2] }), [50, 0]);
  assert.deepEqual(core.focusPosition({ stageW: 1440, stageH: 900, aspect: 0.75, focus: [50, 99] }), [50, 100]);
  assert.deepEqual(core.focusPosition({ stageW: 390, stageH: 844, aspect: 1.6, focus: [10, 50] })[0], 0);
});

test("no focus means centered", () => {
  assert.deepEqual(core.focusPosition({ stageW: 1440, stageH: 900, aspect: 2 }), [50, 50]);
});

test("shipped config is valid", () => {
  global.window = {};
  require(path.join(__dirname, "..", "site", "config.js"));
  assert.deepEqual(core.validateConfig(global.window.REEL_CONFIG), []);
});

test("validation reports bad values instead of accepting them", () => {
  const errs = core.validateConfig({
    timing: { ...timing, flashMs: -5 },
    stack: { ...stack, minSize: 0.9, maxSize: 0.5 },
    images: [{ alt: "no src" }, { src: "a.webp", alt: "", focus: [120, 5] }],
  });
  assert.ok(errs.some((e) => e.startsWith("timing.flashMs")));
  assert.ok(errs.some((e) => e.includes("minSize must not exceed")));
  assert.ok(errs.some((e) => e.startsWith("images[0].src")));
  assert.ok(errs.some((e) => e.startsWith("images[1].focus")));
});
