const gcc = thorn.import("gcc-bootstrap@20261215T082954Z")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const libc = thorn.import("libc")

const version = thorn.version

export default thorn.build({
  name: "patchelf",
  version,
  source: {
    url: `https://github.com/NixOS/patchelf/releases/download/${version}/patchelf-${version}.tar.gz`,
  },
  requires: [libc],
  tools: [gcc, make, coreutils],
  script: `
    export LDFLAGS="-Wl,--disable-new-dtags,-rpath,$out/lib"
    ./configure --prefix="$out"
    make -j6
    make install
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/lib{stdc++,gcc_s}.so.* "$out/lib/"
    mkdir -p "$out/share/licenses/patchelf"
    cp COPYING "$out/share/licenses/patchelf/"
  `,
})
