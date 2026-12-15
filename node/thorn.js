const version = thorn.version || "26.15.0"
const folder = `https://nodejs.org/dist/v${version}`

if (thorn.platform !== "linux-amd64") throw new Error("Node currently targets Linux x64")

export default thorn.build({
  name: "node",
  version,
  source: {
    url: `${folder}/node-v${version}-linux-x64.tar.xz`,
    checksums: `${folder}/SHASUMS256.txt`,
  },
  script: 'cp -R bin lib include share "$out/"',
})
