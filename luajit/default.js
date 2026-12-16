const gcc = thorn.import("gcc")
const make = thorn.import("make")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "luajit",
  version: "2.1.1795877850",
  source: {
    url: "https://codeload.github.com/LuaJIT/LuaJIT/tar.gz/b82d612fe6d4d9901e63cb9fb9d7ddd201b03180",
    sha256: "f3d3ac2702e8fac5e7db30d8ac8092e5180113f769d6f5ae0ac88d1f79c2ae9e",
  },
  tools: [gcc, make, coreutils],
  script: `
    make -j8 PREFIX="$out"
    make install PREFIX="$out"
    mkdir -p "$out/share/licenses/luajit"
    cp COPYRIGHT "$out/share/licenses/luajit/"
  `,
})
