// Prebuilt Biome CLI for platforms and versions where the source build is not available.
if (thorn.platform !== "linux-amd64") throw new Error(`biome-bin is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const patchelf = thorn.import("patchelf")
const cxxruntime = thorn.import("cxxruntime")
const version = thorn.version

export default thorn.build({
  name: "biome-bin",
  version,
  source: {
    url: `https://registry.npmjs.org/@biomejs/cli-linux-x64/-/cli-linux-x64-${version}.tgz`,
  },
  tools: [coreutils, patchelf, cxxruntime],
  script: `
    install -Dm755 biome "$out/bin/biome"
    mkdir -p "$out/lib"
    cp -L /usr/lib/x86_64-linux-gnu/libgcc_s.so.1 "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/biome"
  `,
})
