const version = thorn.version
const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "lua",
  version,
  source: {
    url: `https://www.lua.org/ftp/lua-${version}.tar.gz`,
  },
  tools: [gcc, make, coreutils],
  script: `
    sed -i "s|/usr/local/|$out/|g" src/luaconf.h
    make -j8 linux
    make install INSTALL_TOP="$out"
  `,
})
