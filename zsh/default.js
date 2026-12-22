const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

const version = thorn.version
const parts = version.split(".").map(Number)
const current = parts[0] > 5 || (parts[0] === 5 && (parts[1] > 9 || (parts[1] === 9 && (parts[2] ?? 0) >= 2)))
const folder = current ? "https://www.zsh.org/pub" : "https://www.zsh.org/pub/old"

export default thorn.build({
  name: "zsh",
  version,
  source: { url: `${folder}/zsh-${version}.tar.xz` },
  requires: mac ? [] : [thorn.import("libc")],
  tools: mac ? [make, coreutils] : [thorn.import("gcc"), make, coreutils, thorn.import("readline")],
  script: mac ? `
    ./configure --prefix=/usr/local --sysconfdir=/etc --disable-gdbm --disable-nls --without-tcsetpgrp --with-term-lib="ncurses"
    make
    stage_install /usr/local make DESTDIR="$out" install
    mkdir -p "$out/share/licenses/zsh"
    cp LICENCE "$out/share/licenses/zsh/"
  ` : `
    export LIBS=/usr/lib/x86_64-linux-gnu/libtinfo.a
    export ac_cv_search_tigetstr="none required"
    export ac_cv_search_tigetflag="none required"
    export ac_cv_search_tgetent="none required"
    ./configure --prefix="$out" --sysconfdir=/etc --disable-gdbm --disable-nls --without-tcsetpgrp --with-term-lib="tinfo"
    make
    make install
    mkdir -p "$out/share/licenses/zsh"
    cp LICENCE "$out/share/licenses/zsh/"
  `,
})
