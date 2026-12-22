const version = thorn.version
const mac = thorn.platform === "darwin-arm64"
// On macOS Thorn's runtime provides Apple's toolchain; Linux uses the pinned bootstrap.
const make = thorn.import("make")
const coreutils = thorn.import("coreutils")

export default thorn.build({
  name: "lua",
  version,
  source: {
    url: `https://www.lua.org/ftp/lua-${version}.tar.gz`,
  },
  tools: mac ? [make, coreutils] : [thorn.import("gcc"), make, coreutils],
  script: mac ? `
    make -j8 macosx
    make install INSTALL_TOP="$out"
  ` : `
    sed -i "s|/usr/local/|$out/|g" src/luaconf.h
    make -j8 linux
    make install INSTALL_TOP="$out"
  `,
})
