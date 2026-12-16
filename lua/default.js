const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "lua",
  version: "5.4.8",
  source: {
    url: "https://www.lua.org/ftp/lua-5.4.8.tar.gz",
    sha256: "4f18ddae154e793e46eeab727c59ef1c0c0c2b744e7b94219710d76f530629ae",
  },
  tools: [gcc, make, coreutils],
  script: `
    sed -i "s|/usr/local/|$out/|g" src/luaconf.h
    make -j8 linux
    make install INSTALL_TOP="$out"
  `,
})
