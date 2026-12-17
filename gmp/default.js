const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`gmp is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutilsSource = thorn.import("coreutils")
const coreutilsBinary = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const coreutils = mac ? coreutilsSource : coreutilsBinary
const make = thorn.import("make")
const m4 = thorn.import("m4", { platform: "linux-amd64" })

const version = thorn.version

export default thorn.build({
  name: "gmp",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/gmp/gmp-${version}.tar.xz`,
  },
  tools: mac ? [coreutils, make] : [gcc, coreutils, make, m4],
  sysroot: !mac,
  script: mac ? `
    ./configure --prefix="$out" --disable-assembly
    make -j6
    make install
    mkdir -p "$out/share/licenses/gmp"
    cp COPYING COPYING.LESSERv3 "$out/share/licenses/gmp/"
  ` : `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --build=x86_64-linux-gnu --disable-assembly
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/gmp"
    cp COPYING COPYING.LESSERv3 "$out/share/licenses/gmp/"
  `,
})
