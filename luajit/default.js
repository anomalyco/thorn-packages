const version = thorn.version
const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "luajit",
  version,
  source: {
    url: `https://codeload.github.com/LuaJIT/LuaJIT/tar.gz/${version}`,
  },
  tools: [gcc, make, coreutils],
  script: `
    make -j8 PREFIX="$out"
    make install PREFIX="$out"
    mkdir -p "$out/share/licenses/luajit"
    cp COPYRIGHT "$out/share/licenses/luajit/"
  `,
})
