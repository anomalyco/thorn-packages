const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")

export default thorn.build({
  name: "luajit",
  version,
  source: {
    url: `https://codeload.github.com/LuaJIT/LuaJIT/tar.gz/${version}`,
  },
  tools: mac ? [make] : [thorn.import("gcc"), make, thorn.import("coreutils")],
  script: `
    make -j8 PREFIX="$out"
    make install PREFIX="$out"
    mkdir -p "$out/share/licenses/luajit"
    cp COPYRIGHT "$out/share/licenses/luajit/"
  `,
})
