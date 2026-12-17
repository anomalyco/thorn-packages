if (thorn.platform !== "linux-amd64") throw new Error(`neovim-bin is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const patchelf = thorn.import("patchelf")
const cxxruntime = thorn.import("cxxruntime")
const version = thorn.version
const parts = version.split(".").map(Number)
const modern = parts[0] > 0 || parts[1] > 10 || (parts[1] === 10 && (parts[2] ?? 0) >= 4)
const asset = modern ? "nvim-linux-x86_64.tar.gz" : "nvim-linux64.tar.gz"

// Prebuilt because a source build needs CMake FetchContent to download libuv,
// LuaJIT/luajit, msgpack, tree-sitter, unibilium, utf8proc, libvterm and luv;
// Thorn's sandbox has no network and no vendoring layer for those downloads.
export default thorn.build({
  name: "neovim-bin",
  version,
  source: {
    url: `https://github.com/neovim/neovim/releases/download/v${version}/${asset}`,
  },
  tools: [coreutils, patchelf, cxxruntime],
  script: `
    cp -R bin lib share "$out/"
    cp -L /usr/lib/x86_64-linux-gnu/libgcc_s.so.1 "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/nvim"
  `,
})
