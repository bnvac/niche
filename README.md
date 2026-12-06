# niche

Personal site: a reel that flashes images fast, each one landing slightly
offset on top of the last so they overlap into a loose collage, then pauses
for a beat and goes again.

## Edit

Everything you would change lives in `site/config.js`:

- `name`, `tagline`: text in the corner.
- `timing`: flash speed, jitter, burst length, pause length.
- `stack`: `fullscreen` (default true: every image fills the screen; false: overlapping collage), plus card count, size, scatter and tilt for collage mode.
- `images`: the list. Drop a file in `site/img/` and add `{ src, alt, focus }`. `focus: [x, y]` is the percent spot (e.g. a face) kept nearest screen center when the image is cropped to fill; leave it out to center.

Resize new images before adding them (keeps the first load fast):

```bash
convert in.jpg -resize '1600x1600>' -strip -quality 80 site/img/name.webp
```

Click or press space to pause. Visitors with "reduce motion" turned on get a
slow crossfade instead of flashing.

## Run

```bash
nix run
```

Serves on http://127.0.0.1:8080 (`PORT` to change). Opening
`site/index.html` straight from disk also works.

```bash
nix flake check
```

Runs the unit tests (`node --test` inside `nix develop` does the same).

## Deploy

`nix build` produces a plain directory of static files. Point a web server
root at it, e.g. on NixOS:

```nix
services.caddy.virtualHosts."example.com".extraConfig = ''
  root * ${inputs.niche.packages.${pkgs.system}.default}
  file_server
'';
```
