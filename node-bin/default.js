const patchelf = thorn.import("patchelf", { platform: "linux-amd64" })
const cxxruntime = thorn.import("cxxruntime", { platform: "linux-amd64" })
const version = thorn.version
const folder = `https://nodejs.org/dist/v${version}`
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported Node platform")
if (mac && Number(version.split(".")[0]) < 16) throw new Error(`Node ${version} has no Apple Silicon release; use 16 or newer`)

const archive = mac ? "darwin-arm64.tar.gz" : "linux-x64.tar.xz"
export default thorn.build({
  name: "node-bin",
  version,
  source: {
    url: `${folder}/node-v${version}-${archive}`,
    checksums: `${folder}/SHASUMS256.txt`,
  },
  tools: mac ? [] : [patchelf, cxxruntime],
  script: mac ? 'cp -R bin lib include share "$out/"' : `
    cp -R bin lib include share "$out/"
    cp -L /usr/lib/x86_64-linux-gnu/{libatomic.so.1,libgcc_s.so.1,libstdc++.so.6} "$out/lib/"
    patchelf --set-rpath '$ORIGIN/../lib' "$out/bin/node"
  `,
})
