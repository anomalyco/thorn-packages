const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`lua is only available for linux-amd64 and darwin-arm64, not ${thorn.platform}`)
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const make = thorn.import("make")
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })

export default thorn.build({
  name: "lua",
  version,
  source: {
    url: `https://www.lua.org/ftp/lua-${version}.tar.gz`,
  },
  tools: mac ? [make] : [gcc, make, coreutils],
  script: mac ? `
    sed -i '' "s|/usr/local/|$out/|g" src/luaconf.h
    make -j8 macosx
    make install INSTALL_TOP="$out"
  ` : `
    sed -i "s|/usr/local/|$out/|g" src/luaconf.h
    make -j8 linux
    make install INSTALL_TOP="$out"
  `,
})
