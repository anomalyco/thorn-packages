const patchelf = thorn.import("patchelf")
const version = thorn.version
const folder = `https://nodejs.org/dist/v${version}`

if (thorn.platform !== "linux-amd64") throw new Error("Node currently targets Linux x64")

export default thorn.build({
  name: "node",
  version,
  source: {
    url: `${folder}/node-v${version}-linux-x64.tar.xz`,
    checksums: `${folder}/SHASUMS256.txt`,
  },
  tools: [patchelf],
  script: `
    cp -R bin lib include share "$out/"
    cp -L /usr/lib/x86_64-linux-gnu/{libatomic.so.1,libgcc_s.so.1,libstdc++.so.6} "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/node"
  `,
})
