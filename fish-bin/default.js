// Fish 4 builds with CMake and Cargo. Its Cargo.lock pins git dependencies
// (the fish-shell/rust-pcre2 fork plus fluent-rs and fluent-ftl-tools forks on
// codeberg/github). Thorn's cargo vendor rejects non-crates.io sources, and
// sandbox builds have no network, so Fish is distributed as the upstream
// prebuilt static binary until Thorn can vendor git dependencies or fetch
// Fish's vendored crate tarball (fish-<version>-vendor.tar.xz is not published
// as a release asset either).
if (thorn.platform !== "linux-amd64") throw new Error(`fish-bin is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version
const asset = version.startsWith("4.0.")
  ? `fish-static-amd64-${version}.tar.xz`
  : `fish-${version}-linux-x86_64.tar.xz`

export default thorn.build({
  name: "fish-bin",
  version,
  source: {
    url: `https://github.com/fish-shell/fish-shell/releases/download/${version}/${asset}`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp fish "$out/bin/fish"
    chmod 755 "$out/bin/fish"
    ln -s fish "$out/bin/fish_indent"
    ln -s fish "$out/bin/fish_key_reader"
  `,
})
