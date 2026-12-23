const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the source-built gcc.
const coreutils = thorn.import("coreutils")
const make = thorn.import("make")

export default thorn.build({
  name: "zstd",
  version,
  source: {
    url: `https://github.com/facebook/zstd/releases/download/v${version}/zstd-${version}.tar.gz`,
  },
  tools: mac ? [make] : [thorn.import("gcc"), coreutils, make],
  sysroot: !mac,
  script: mac ? `
    make -C lib libzstd.a
    stage_install /usr/local make -C lib DESTDIR="$out" install-pc install-static install-includes PREFIX=/usr/local
    mkdir -p "$out/share/licenses/zstd"
    cp LICENSE COPYING "$out/share/licenses/zstd/"
  ` : `
    make -C lib
    stage_install /usr make -C lib DESTDIR="$out" install PREFIX=/usr LIBDIR=/usr/lib/x86_64-linux-gnu
    mkdir -p "$out/share/licenses/zstd"
    cp LICENSE COPYING "$out/share/licenses/zstd/"
  `,
})
