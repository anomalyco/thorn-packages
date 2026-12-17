const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`luajit is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })

export default thorn.build({
  name: "luajit",
  version,
  source: {
    url: `https://codeload.github.com/LuaJIT/LuaJIT/tar.gz/${version}`,
  },
  tools: mac ? [make] : [gcc, make, coreutils],
  script: `
    make -j8 PREFIX="$out"
    make install PREFIX="$out"
    mkdir -p "$out/share/licenses/luajit"
    cp COPYRIGHT "$out/share/licenses/luajit/"
  `,
})
