# Notes

<!-- MEMORY_UPDATE_START -->
### Update: 2026-12-06
* **Decisions/Changes**: Static site, no framework or build step. `site/config.js` holds all tunables and the image list (plain script, not JSON, so file:// works). Pure logic in `site/reel-core.js` (UMD, unit tested with `node --test`); DOM in `site/reel.js`. Default layout is full-bleed (`stack.fullscreen: true`, user asked for it); the offset-collage layout stays available by setting it false. Images preloaded and decoded before the reel starts so flashes never show blanks. Flake ships package, `nix run` local server, devShell, and the tests as a check. No NixOS module: nothing long-running.
* **Focus points**: each image has `focus: [x, y]` (percent of image) in config; `focusPosition` in reel-core.js turns it into object-position so that point sits nearest screen center, clamped at the image edges. Picked by eye from gridded contact sheets.
* **Known Bugs/Gaps**: Flashing at ~8/s exceeds the WCAG 3-flashes-per-second guideline; only reduced-motion users get the slow path. Several images (film stills incl. the boxer, NYSE photo, cleanroom press photo, Trenton painting) may not be public domain; check before publishing. Flake verified on x86_64-linux only.
<!-- MEMORY_UPDATE_END -->
