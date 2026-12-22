const mac = thorn.platform === "darwin-arm64"
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")
const perl = thorn.import("perl")
const m4 = thorn.import("m4")

const version = thorn.version

export default thorn.build({
  name: "autoconf",
  version,
  source: {
    url: `https://mirrors.ocf.berkeley.edu/gnu/autoconf/autoconf-${version}.tar.xz`,
  },
  requires: [perl, m4],
  tools: mac ? [make, coreutils, perl, m4] : [thorn.import("gcc"), make, coreutils, perl, m4],
  script: `
    ./configure --prefix="$out"
    make -j4
    make install
    mkdir -p "$out/share/licenses/autoconf"
    cp COPYING "$out/share/licenses/autoconf/"
  `,
})
