const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const blood = thorn.import("blood-bin@0.0.26")
const bloodVer = "0.0.26"

// Vendor Blood's first-party packages from the matching upstream release tarball
// so the build runs completely offline inside Thorn's sandbox.
const bloodPkgs = thorn.build({
  name: "marrow-blood-pkgs",
  version: bloodVer,
  source: {
    url: `https://github.com/anomalyco/blood/archive/refs/tags/v${bloodVer}.tar.gz`,
  },
  script: `
    mkdir -p "$out/pkg"
    for p in ansi bsqlite fuzzy html http md schedule sql tls; do
      cp -a "pkg/$p" "$out/pkg/$p"
    done
    chmod -R u+w "$out"
  `,
})

export default thorn.build({
  name: "marrow",
  version,
  source: {
    url: `https://github.com/ChargingTrex/marrow/archive/refs/tags/v${version}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [blood] : [blood, thorn.import("clang-bootstrap"), thorn.import("coreutils")],
  env: { BLOOD_PKGS: bloodPkgs.path() },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/marrow" vendor
    work=$(mktemp -d)
    cp -a "$BLOOD_PKGS/pkg/"* vendor/
    chmod -R u+w vendor
    for mf in pkg/mdx/package.blood pkg/collab/package.blood pkg/tps/package.blood apps/marrow/package.blood; do
      sed -i 's/, source: \\.Blood//g' "$mf"
    done
    cat > workspace.blood <<'EOF'
Workspace {
    members: [
        "vendor/ansi"
        "vendor/bsqlite"
        "vendor/fuzzy"
        "vendor/html"
        "vendor/http"
        "vendor/md"
        "vendor/schedule"
        "vendor/sql"
        "vendor/sql/sqlite"
        "vendor/tls"
        "vendor/tls/io"
        "pkg/mdx"
        "pkg/collab"
        "pkg/tps"
        "apps/marrow"
    ]
    grants: [
        Grant { via: ["http", "schedule"], caps: [.Clock] }
        Grant { via: ["http", "tls"], caps: [.Fs] }
        Grant { via: ["http", "tls.io"], caps: [.Fs, .Net] }
        Grant { via: ["sql.sqlite", "bsqlite"], caps: [.Clock, .Fs, .Stdio] }
    ]
}
EOF
    rm -f package.lock
    (cd apps/marrow && blood --db "$work/db" build -o "$out/bin/marrow")
    chmod 755 "$out/bin/marrow"
    "$out/bin/marrow" --help > /dev/null
    cp LICENSE README.md "$out/share/licenses/marrow/"
  `,
})
