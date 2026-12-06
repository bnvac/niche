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
  images: [
    { src: "img/pompeii-courtyard.webp", alt: "Painted Roman courtyard with blue lion fountains" },
    { src: "img/diogenes.webp", alt: "Diogenes in his jar, watched by women on the steps" },
    { src: "img/nyse.webp", alt: "American flag across the New York Stock Exchange facade" },
    { src: "img/washington-crossing.webp", alt: "Washington crossing the Delaware" },
    { src: "img/alexander-mosaic.webp", alt: "Alexander the Great, detail of the Pompeii mosaic" },
    { src: "img/moon-landing.webp", alt: "Astronaut standing on the Moon" },
    { src: "img/meadow.webp", alt: "Woman spinning in an alpine meadow" },
    { src: "img/minuteman.webp", alt: "Continental soldier holding a pine tree flag" },
    { src: "img/euv-cleanroom.webp", alt: "Lithography machine in a semiconductor cleanroom" },
    { src: "img/david.webp", alt: "Michelangelo's David" },
    { src: "img/horse-soldiers-group.webp", alt: "Special forces team with Afghan allies" },
    { src: "img/reaper.webp", alt: "Reaper drone in flight" },
    { src: "img/horse-soldiers-ride.webp", alt: "Riders on horseback crossing a dry hillside" },
    { src: "img/halo-jump.webp", alt: "Two parachutists in freefall over desert terrain" },
    { src: "img/trenton.webp", alt: "Battle of Trenton in the snow" },
    { src: "img/declaration.webp", alt: "Presentation of the Declaration of Independence" },
    { src: "img/omaha.webp", alt: "Soldiers in a landing craft approaching Omaha Beach" },
    { src: "img/nagasaki.webp", alt: "Mushroom cloud over Nagasaki" },
    { src: "img/dune-tower.webp", alt: "Tower on a Cape Cod dune at golden hour" },
    { src: "img/outer-cape.webp", alt: "Outer Cape bluffs and beach" },
    { src: "img/f35-formation.webp", alt: "Four stealth fighters flying in formation over desert" },
    { src: "img/sisyphus.webp", alt: "Titian's Sisyphus carrying the boulder" },
    { src: "img/iss-crew.webp", alt: "Space station crew gathered together inside a module" },
    { src: "img/iss-spacewalk.webp", alt: "Spacewalker on the robotic arm beside golden solar arrays" },
    { src: "img/collision-event.webp", alt: "Particle collision event display with radiating tracks" },
    { src: "img/se-cathedral.webp", alt: "Twin-spired cathedral framed by palm trees" },
    { src: "img/hangar-drone.webp", alt: "Uncrewed jet in a dark hangar under an American flag" },
    { src: "img/boxer.webp", alt: "Bruised boxer, grainy newsprint portrait" },
    { src: "img/falcon-boosters.webp", alt: "Two rocket boosters landing side by side" },
    { src: "img/night-crowd.webp", alt: "Man surrounded by reporters and phones in a crowd at night" },
    { src: "img/bolivar.webp", alt: "Portrait of Simon Bolivar in uniform with sword" },
    { src: "img/caracas-rally.webp", alt: "Huge rally crowd with Venezuelan flags" },
    { src: "img/caribbean-beach.webp", alt: "Palm-lined Caribbean beach under a green hill" },
    { src: "img/libya-2015.webp", alt: "Masked militants marching captives in orange along a Libyan beach, 2015" },
    { src: "img/dc-protest.webp", alt: "Protest march with hand-painted banners in Washington" },
    { src: "img/cecot.webp", alt: "Officials walking through a new prison cellblock lined with riot police" },
    { src: "img/wired-girl.webp", alt: "Anime girl tangled in cables under blue light" },
    { src: "img/little-nellie.webp", alt: "Elderly pilot seated in a yellow autogyro marked 007" },
    { src: "img/rooftop-1992.webp", alt: "Two men with rifles guarding a rooftop, Los Angeles 1992" },
    { src: "img/mavericks.webp", alt: "Surfer dropping down a huge wave" },
    { src: "img/wikipedia.webp", alt: "The Wikipedia portal page" },
    { src: "img/korea-1951.webp", alt: "Girl carrying her brother past a tank, Korea 1951" },
    { src: "img/korea-night.webp", alt: "Korean peninsula at night from orbit, the North dark" },
    { src: "img/korea-ridge.webp", alt: "Soldiers filing along a steep ridge in Korea" },
    { src: "img/desert-host.webp", alt: "Lone figure raising a fist before a vast desert crowd" },
    { src: "img/eng-f1-vonbraun.webp", alt: "Wernher von Braun beneath the Saturn V first-stage F-1 engines" },
    { src: "img/eng-webb-mirror.webp", alt: "Webb telescope's gold mirror inside a test chamber" },
    { src: "img/eng-sr71.webp", alt: "SR-71 Blackbird over snowy mountains" },
    { src: "img/eng-cms.webp", alt: "The CMS particle detector opened up in its cavern at CERN" },
    { src: "img/eng-saturn-v.webp", alt: "Saturn V lifting off with Apollo 11, seen from the tower" },
    { src: "img/eng-crawler.webp", alt: "NASA crawler-transporter beside a pickup truck for scale" }
  ]
};
