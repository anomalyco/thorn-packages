if (thorn.platform !== "linux-amd64") throw new Error(`duckdb is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "duckdb",
  version: "2.0.1",
  source: {
    url: "https://github.com/duckdb/duckdb/releases/download/v2.0.1/duckdb-cli-linux-amd64.tar.gz",
    sha256: "b676268be4d39e4e41a904442c9796c9914e645cc085c7505f048f2c992b5eca",
    strip: 0,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 duckdb "$out/bin/"
  `,
})
