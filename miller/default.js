if (thorn.platform !== "linux-amd64") throw new Error(`miller is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "miller",
  version: "6.24.0",
  source: {
    url: "https://github.com/johnkerl/miller/releases/download/v6.24.0/miller-6.24.0-linux-amd64.tar.gz",
    sha256: "2077af0043ad9e65e9037a86d137779c6b48ee4e199810c7d58ddcf2068cb0d9",
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 mlr "$out/bin/"
    mkdir -p "$out/share/licenses/miller"
    cp LICENSE.txt "$out/share/licenses/miller/"
  `,
})
