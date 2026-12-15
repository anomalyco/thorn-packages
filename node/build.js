const release = thorn.import("../lib/version.js")

// Exact requests use the upstream archive directly, including previously unseen patches.
export default function node(request, fallback) {
  if (thorn.platform !== "linux-amd64") throw new Error("Node currently targets Linux x64")
  const version = release(request, fallback)
  const folder = `https://nodejs.org/dist/v${version}`
  return thorn.build({
    name: "node",
    version,
    source: {
      url: `${folder}/node-v${version}-linux-x64.tar.xz`,
      checksums: `${folder}/SHASUMS256.txt`,
    },
    script: 'cp -R bin lib include share "$out/"',
  })
}
