if (thorn.platform !== "linux-amd64") throw new Error(`miller is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "miller",
  version,
  source: {
    url: `https://github.com/johnkerl/miller/releases/download/v${version}/miller-${version}-linux-amd64.tar.gz`,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 mlr "$out/bin/"
    mkdir -p "$out/share/licenses/miller"
    cp LICENSE.txt "$out/share/licenses/miller/"
  `,
})
