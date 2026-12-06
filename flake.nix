{
  description = "niche: personal site with a flashing image reel";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forAll = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      # The built site: a directory of static files. Point nginx/caddy root at it.
      packages = forAll (pkgs: {
        default = pkgs.stdenvNoCC.mkDerivation {
          pname = "niche-site";
          version = "0.1.0";
          src = ./site;
          installPhase = ''
            mkdir -p $out
            cp -r . $out/
          '';
        };
      });

      # `nix run` serves the site on localhost for a quick look.
      apps = forAll (pkgs: {
        default = {
          type = "app";
          program = toString (pkgs.writeShellScript "niche-serve" ''
            port="''${PORT:-8080}"
            echo "serving on http://127.0.0.1:$port"
            exec ${pkgs.python3}/bin/python3 -m http.server "$port" --bind 127.0.0.1 \
              --directory ${self.packages.${pkgs.system}.default}
          '');
        };
      });

      devShells = forAll (pkgs: {
        default = pkgs.mkShell { packages = [ pkgs.nodejs pkgs.python3 pkgs.imagemagick ]; };
      });

      checks = forAll (pkgs: {
        unit = pkgs.runCommand "niche-unit-tests" { nativeBuildInputs = [ pkgs.nodejs ]; } ''
          cp -r ${./site} site
          cp -r ${./test} test
          node --test
          touch $out
        '';
      });
    };
}
