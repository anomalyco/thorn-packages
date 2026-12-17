if (thorn.platform !== "linux-amd64") throw new Error(`duckdb is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "duckdb",
  version,
  source: {
    url: `https://github.com/duckdb/duckdb/releases/download/v${version}/duckdb-cli-linux-amd64.tar.gz`,
    strip: 0,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 duckdb "$out/bin/"
  `,
})
