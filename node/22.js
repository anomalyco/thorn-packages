const version = !thorn.version || thorn.version === "22" ? "22.24.0" : thorn.version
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
