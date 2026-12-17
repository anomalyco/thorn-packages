const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`mpc is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc-bootstrap@20261215T082954Z", { platform: "linux-amd64" })
const coreutilsSource = thorn.import("coreutils")
const coreutilsBinary = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const coreutils = mac ? coreutilsSource : coreutilsBinary
const make = thorn.import("make")
const gmp = thorn.import("gmp")
const mpfr = thorn.import("mpfr")

const version = thorn.version
const extension = version.localeCompare("1.4", "en", { numeric: true }) >= 0 ? "tar.xz" : "tar.gz"

export default thorn.build({
  name: "mpc",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/mpc/mpc-${version}.${extension}`,
  },
  requires: [gmp, mpfr],
  tools: mac ? [coreutils, make] : [gcc, coreutils, make],
  sysroot: !mac,
  env: { gmp: gmp.path(), mpfr: mpfr.path() },
  script: mac ? `
    export CPATH="$gmp/include:$mpfr/include"
    export LDFLAGS="-L$gmp/lib -L$mpfr/lib"
    ./configure --prefix="$out" --with-gmp="$gmp" --with-mpfr="$mpfr"
    make -j6
    make install
    mkdir -p "$out/share/licenses/mpc"
    cp COPYING.LESSER "$out/share/licenses/mpc/"
  ` : `
    deps="$PWD/deps"
    mkdir -p "$deps/include" "$deps/lib"
    for dep in "$gmp" "$mpfr"; do
      cp -a "$dep/include/." "$deps/include/"
      cp -a "$dep/lib/x86_64-linux-gnu/"*.so* "$deps/lib/"
      chmod -R u+w "$deps"
    done
    export CPATH="$deps/include"
    export LDFLAGS="-L$deps/lib -Wl,-rpath,$deps/lib"
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --build=x86_64-linux-gnu --with-gmp="$deps" --with-mpfr="$deps"
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/mpc"
    cp COPYING.LESSER "$out/share/licenses/mpc/"
  `,
})
