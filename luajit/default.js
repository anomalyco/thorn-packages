const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")

const prefix = mac ? "/usr/local" : "$out"
const install = mac ? 'stage_install /usr/local make DESTDIR="$out" install PREFIX=/usr/local' : 'make install PREFIX="$out"'

export default thorn.build({
  name: "luajit",
  version,
  source: {
    url: `https://codeload.github.com/LuaJIT/LuaJIT/tar.gz/${version}`,
  },
  requires: mac ? [] : [thorn.import("libc"), thorn.import("cxxruntime")],
  tools: mac ? [make] : [thorn.import("gcc"), make, thorn.import("coreutils")],
  script: `
    make PREFIX=${prefix}
    ${install}
    mkdir -p "$out/share/licenses/luajit"
    cp COPYRIGHT "$out/share/licenses/luajit/"
  `,
})
