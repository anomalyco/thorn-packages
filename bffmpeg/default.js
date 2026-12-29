const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
const blood = thorn.import("blood-bin@0.0.26")
const bloodVer = "0.0.26"

// Vendor Blood's first-party pkg/image from the matching upstream release tarball
// so the build runs completely offline.
const bloodImage = thorn.build({
  name: "bffmpeg-blood-image",
  version: bloodVer,
  source: {
    url: `https://github.com/anomalyco/blood/archive/refs/tags/v${bloodVer}.tar.gz`,
  },
  script: `
    mkdir -p "$out/pkg"
    cp -a pkg/image "$out/pkg/image"
    chmod -R u+w "$out"
  `,
})

export default thorn.build({
  name: "bffmpeg",
  version,
  source: {
    url: `https://github.com/ChargingTrex/bffmpeg/archive/refs/tags/v${version}.tar.gz`,
  },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [blood] : [blood, thorn.import("clang-bootstrap"), thorn.import("coreutils")],
  env: { BLOOD_IMAGE: bloodImage.path() },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/bffmpeg" vendor
    work=$(mktemp -d)
    cp -a "$BLOOD_IMAGE/pkg/image" vendor/image
    chmod -R u+w vendor/image
    cat > workspace.blood <<'EOF'
Workspace {
    members: ["vendor/image", "pkg/media", "apps/bffmpeg"]
}
EOF
    cat > pkg/media/package.blood <<'EOF'
Package {
    name: "media"
    version: "0.1.0"
    caps: []
    deps: [Dep { name: "image" }]
}
EOF
    rm -f package.lock
    (cd apps/bffmpeg && blood --db "$work/db" build -o "$out/bin/bffmpeg")
    chmod 755 "$out/bin/bffmpeg"
    "$out/bin/bffmpeg" --help > /dev/null
    cp LICENSE "$out/share/licenses/bffmpeg/"
  `,
})
