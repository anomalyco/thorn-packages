const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`zsh is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutilsSource = thorn.import("coreutils")
const coreutilsBinary = thorn.import("coreutils-bin", { platform: "linux-amd64" })
const coreutils = mac ? coreutilsSource : coreutilsBinary
const readline = thorn.import("readline", { platform: "linux-amd64" })
const libc = thorn.import("libc", { platform: "linux-amd64" })

const version = thorn.version
const parts = version.split(".").map(Number)
const current = parts[0] > 5 || (parts[0] === 5 && (parts[1] > 9 || (parts[1] === 9 && (parts[2] ?? 0) >= 2)))
const folder = current ? "https://www.zsh.org/pub" : "https://www.zsh.org/pub/old"

export default thorn.build({
  name: "zsh",
  version,
  source: { url: `${folder}/zsh-${version}.tar.xz` },
  requires: mac ? [] : [libc],
  tools: mac ? [make, coreutils] : [gcc, make, coreutils, readline],
  script: mac ? `
    ./configure --prefix="$out" --sysconfdir=/etc --disable-gdbm --disable-nls --without-tcsetpgrp --with-term-lib="ncurses"
    make -j6
    make install
    mkdir -p "$out/share/licenses/zsh"
    cp LICENCE "$out/share/licenses/zsh/"
  ` : `
    export LIBS=/usr/lib/x86_64-linux-gnu/libtinfo.a
    export ac_cv_search_tigetstr="none required"
    export ac_cv_search_tigetflag="none required"
    export ac_cv_search_tgetent="none required"
    ./configure --prefix="$out" --sysconfdir=/etc --disable-gdbm --disable-nls --without-tcsetpgrp --with-term-lib="tinfo"
    make -j6
    make install
    mkdir -p "$out/share/licenses/zsh"
    cp LICENCE "$out/share/licenses/zsh/"
  `,
})
