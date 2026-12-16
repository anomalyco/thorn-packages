const gcc = thorn.import("gcc-bootstrap")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const m4 = thorn.import("m4")

export default thorn.build({
  name: "gmp",
  version: "6.2.1",
  source: {
    url: "https://ftp.gnu.org/gnu/gmp/gmp-6.2.1.tar.xz",
    sha256: "fd4829912cddd12f84181c3451cc752be224643e87fac497b69edddadc49b4f2",
  },
  tools: [gcc, coreutils, make, m4],
  sysroot: true,
  script: `
    ./configure --prefix=/usr --libdir=/usr/lib/x86_64-linux-gnu --build=x86_64-linux-gnu --disable-assembly
    make -j6
    make DESTDIR="$out" install
    mv "$out/usr"/* "$out/"
    rmdir "$out/usr"
    mkdir -p "$out/share/licenses/gmp"
    cp COPYING COPYING.LESSERv3 "$out/share/licenses/gmp/"
  `,
})
