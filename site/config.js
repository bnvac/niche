// Site configuration. Everything you would tweak lives here, not in reel.js.
// Loaded as a plain script so the page also works when opened from disk.
window.REEL_CONFIG = {
  name: "Ben Vaccaro",
  tagline: "things worth looking at",

  timing: {
    flashMs: 220,        // time each image stays up
    flashJitter: 0,      // +/- fraction of flashMs; 0 keeps a steady beat
    burstLength: 0,      // images per burst before a hold; 0 means never hold
    holdMs: 1400,        // hold length when burstLength > 0
    startAfter: 4,       // start once this many images have loaded; the rest join as they arrive
    reducedMotionMs: 2600 // interval used when the visitor prefers reduced motion
  },

  stack: {
    fullscreen: true,    // true: every image fills the screen. false: overlapping collage
    maxCards: 6,         // how many images stay visible at once (oldest drop off)
    minSize: 0.42,       // card size as a fraction of the stage's shorter side
    maxSize: 0.62,
    spread: 0.16,        // how far cards wander from center, fraction of stage
    maxTiltDeg: 0        // set to e.g. 2 for a slight scattered-photo tilt
  },

  // src is relative to index.html. alt is read by screen readers.
  // focus: [x, y] percent of the image (e.g. a face) kept nearest screen
  // center when the image is cropped to fill the screen. Omit for center.
  images: [
    { src: "img/pompeii-courtyard.webp", focus: [55, 68], alt: "Painted Roman courtyard with blue lion fountains" },
    { src: "img/diogenes.webp", focus: [68, 55], alt: "Diogenes in his jar, watched by women on the steps" },
    { src: "img/nyse.webp", focus: [50, 48], alt: "American flag across the New York Stock Exchange facade" },
    { src: "img/washington-crossing.webp", focus: [32, 45], alt: "Washington crossing the Delaware" },
    { src: "img/alexander-mosaic.webp", focus: [40, 33], alt: "Alexander the Great, detail of the Pompeii mosaic" },
    { src: "img/moon-landing.webp", focus: [50, 35], alt: "Astronaut standing on the Moon" },
    { src: "img/meadow.webp", focus: [50, 45], alt: "Woman spinning in an alpine meadow" },
    { src: "img/minuteman.webp", focus: [45, 25], alt: "Continental soldier holding a pine tree flag" },
    { src: "img/euv-cleanroom.webp", focus: [40, 60], alt: "Lithography machine in a semiconductor cleanroom" },
    { src: "img/david.webp", focus: [52, 28], alt: "Michelangelo's David" },
    { src: "img/horse-soldiers-group.webp", focus: [50, 40], alt: "Special forces team with Afghan allies" },
    { src: "img/reaper.webp", focus: [52, 52], alt: "Reaper drone in flight" },
    { src: "img/horse-soldiers-ride.webp", focus: [55, 45], alt: "Riders on horseback crossing a dry hillside" },
    { src: "img/halo-jump.webp", focus: [35, 32], alt: "Two parachutists in freefall over desert terrain" },
    { src: "img/trenton.webp", focus: [50, 45], alt: "Battle of Trenton in the snow" },
    { src: "img/declaration.webp", focus: [55, 55], alt: "Presentation of the Declaration of Independence" },
    { src: "img/omaha.webp", focus: [50, 55], alt: "Soldiers in a landing craft approaching Omaha Beach" },
    { src: "img/nagasaki.webp", focus: [45, 22], alt: "Mushroom cloud over Nagasaki" },
    { src: "img/dune-tower.webp", focus: [50, 48], alt: "Tower on a Cape Cod dune at golden hour" },
    { src: "img/outer-cape.webp", focus: [50, 50], alt: "Outer Cape bluffs and beach" },
    { src: "img/f35-formation.webp", focus: [45, 50], alt: "Four stealth fighters flying in formation over desert" },
    { src: "img/sisyphus.webp", focus: [52, 32], alt: "Titian's Sisyphus carrying the boulder" },
    { src: "img/iss-crew.webp", focus: [50, 40], alt: "Space station crew gathered together inside a module" },
    { src: "img/iss-spacewalk.webp", focus: [60, 55], alt: "Spacewalker on the robotic arm beside golden solar arrays" },
    { src: "img/collision-event.webp", focus: [50, 45], alt: "Particle collision event display with radiating tracks" },
    { src: "img/se-cathedral.webp", focus: [50, 40], alt: "Twin-spired cathedral framed by palm trees" },
    { src: "img/hangar-drone.webp", focus: [50, 58], alt: "Uncrewed jet in a dark hangar under an American flag" },
    { src: "img/boxer.webp", focus: [45, 38], alt: "Bruised boxer, grainy newsprint portrait" },
    { src: "img/falcon-boosters.webp", focus: [35, 50], alt: "Two rocket boosters landing side by side" },
    { src: "img/night-crowd.webp", focus: [52, 45], alt: "Man surrounded by reporters and phones in a crowd at night" },
    { src: "img/bolivar.webp", focus: [47, 17], alt: "Portrait of Simon Bolivar in uniform with sword" },
    { src: "img/caracas-rally.webp", focus: [40, 45], alt: "Huge rally crowd with Venezuelan flags" },
    { src: "img/caribbean-beach.webp", focus: [50, 50], alt: "Palm-lined Caribbean beach under a green hill" },
    { src: "img/libya-2015.webp", focus: [40, 55], alt: "Masked militants marching captives in orange along a Libyan beach, 2015" },
    { src: "img/dc-protest.webp", focus: [45, 65], alt: "Protest march with hand-painted banners in Washington" },
    { src: "img/cecot.webp", focus: [45, 60], alt: "Officials walking through a new prison cellblock lined with riot police" },
    { src: "img/wired-girl.webp", focus: [50, 30], alt: "Anime girl tangled in cables under blue light" },
    { src: "img/little-nellie.webp", focus: [55, 55], alt: "Elderly pilot seated in a yellow autogyro marked 007" },
    { src: "img/rooftop-1992.webp", focus: [50, 40], alt: "Two men with rifles guarding a rooftop, Los Angeles 1992" },
    { src: "img/mavericks.webp", focus: [52, 60], alt: "Surfer dropping down a huge wave" },
    { src: "img/wikipedia.webp", focus: [50, 40], alt: "The Wikipedia portal page" },
    { src: "img/korea-1951.webp", focus: [62, 30], alt: "Girl carrying her brother past a tank, Korea 1951" },
    { src: "img/korea-night.webp", focus: [55, 60], alt: "Korean peninsula at night from orbit, the North dark" },
    { src: "img/korea-ridge.webp", focus: [55, 45], alt: "Soldiers filing along a steep ridge in Korea" },
    { src: "img/desert-host.webp", focus: [52, 55], alt: "Lone figure raising a fist before a vast desert crowd" },
    { src: "img/eng-f1-vonbraun.webp", focus: [50, 65], alt: "Wernher von Braun beneath the Saturn V first-stage F-1 engines" },
    { src: "img/eng-webb-mirror.webp", focus: [50, 50], alt: "Webb telescope's gold mirror inside a test chamber" },
    { src: "img/eng-sr71.webp", focus: [55, 50], alt: "SR-71 Blackbird over snowy mountains" },
    { src: "img/eng-cms.webp", focus: [50, 50], alt: "The CMS particle detector opened up in its cavern at CERN" },
    { src: "img/eng-saturn-v.webp", focus: [50, 33], alt: "Saturn V lifting off with Apollo 11, seen from the tower" },
    { src: "img/eng-crawler.webp", focus: [55, 50], alt: "NASA crawler-transporter beside a pickup truck for scale" }
  ]
};
