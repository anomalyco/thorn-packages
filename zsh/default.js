const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")
const readline = thorn.import("readline")
const patchelf = thorn.import("patchelf")
const libc = thorn.import("libc")

const version = thorn.version
const parts = version.split(".").map(Number)
const current = parts[0] > 5 || (parts[0] === 5 && (parts[1] > 9 || (parts[1] === 9 && (parts[2] ?? 0) >= 2)))
const folder = current ? "https://www.zsh.org/pub" : "https://www.zsh.org/pub/old"

export default thorn.build({
  name: "zsh",
  version,
  source: { url: `${folder}/zsh-${version}.tar.xz` },
  requires: [libc, readline],
  tools: [gcc, make, coreutils, readline, patchelf],
  script: `
    ./configure --prefix="$out" --sysconfdir=/etc --disable-gdbm --disable-nls --without-tcsetpgrp --with-term-lib="tinfo"
    make -j6
    make install
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/libtinfo.so.6 "$out/lib/"
    for binary in zsh zsh-5.*; do
      [ -f "$out/bin/$binary" ] && patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/$binary"
    done
    mkdir -p "$out/share/licenses/zsh"
    cp LICENCE "$out/share/licenses/zsh/"
  `,
})
