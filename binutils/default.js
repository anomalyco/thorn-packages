const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`binutils is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutilsSource = thorn.import("coreutils")
const coreutilsBinary = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const coreutils = mac ? coreutilsSource : coreutilsBinary
const libc = thorn.import("libc", { platform: "linux-amd64" })

const version = thorn.version

export default thorn.build({
  name: "binutils",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/binutils/binutils-${version}.tar.xz`,
  },
  requires: mac ? [] : [libc],
  tools: mac ? [make, coreutils] : [gcc, make, coreutils],
  script: mac ? `
    ./configure --prefix="$out" --disable-nls --disable-werror --disable-gprofng --disable-gold --disable-shared --enable-static --with-debuginfod=no
    make -j8
    make install
    mkdir -p "$out/share/licenses/binutils"
    cp COPYING COPYING.LIB COPYING3 COPYING3.LIB "$out/share/licenses/binutils/"
  ` : `
    ./configure --prefix="$out" --disable-nls --disable-werror --disable-gprofng --disable-gold --disable-shared --enable-static --with-debuginfod=no
    make -j8
    make install
    mkdir -p "$out/share/licenses/binutils"
    cp COPYING COPYING.LIB COPYING3 COPYING3.LIB "$out/share/licenses/binutils/"
  `,
})
