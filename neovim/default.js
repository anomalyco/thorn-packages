if (thorn.platform !== "linux-amd64") throw new Error(`neovim is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const patchelf = thorn.import("patchelf")
const cxxruntime = thorn.import("cxxruntime")

export default thorn.build({
  name: "neovim",
  version: "0.13.0",
  source: {
    url: "https://github.com/neovim/neovim/releases/download/v0.13.0/nvim-linux-x86_64.tar.gz",
    sha256: "c5729f72f4e1928b5a986237f6b9e0751471724734389c3d6110dab857a805a0",
  },
  tools: [coreutils, patchelf, cxxruntime],
  script: `
    cp -R bin lib share "$out/"
    cp -L /usr/lib/x86_64-linux-gnu/libgcc_s.so.1 "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/nvim"
  `,
})
