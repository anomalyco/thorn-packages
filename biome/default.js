if (thorn.platform !== "linux-amd64") throw new Error(`biome is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const patchelf = thorn.import("patchelf")
const cxxruntime = thorn.import("cxxruntime")

export default thorn.build({
  name: "biome",
  version: "2.3.8",
  source: {
    url: "https://registry.npmjs.org/@biomejs/cli-linux-x64/-/cli-linux-x64-2.3.8.tgz",
    sha256: "503a7fbe3faae8e97f0192ea06c756ef409bc6bb24d38e80c2a4484ea7f3d177",
  },
  tools: [coreutils, patchelf, cxxruntime],
  script: `
    install -Dm755 biome "$out/bin/biome"
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/libgcc_s.so.1 "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/biome"
  `,
})
