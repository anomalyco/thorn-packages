if (thorn.platform !== "linux-amd64") throw new Error(`clickhouse is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "clickhouse",
  version: "26.9.57.25",
  source: {
    url: "https://github.com/ClickHouse/ClickHouse/releases/download/v26.9.57.25-stable/clickhouse-common-static-26.9.57.25-amd64.tgz",
    sha256: "cb949cddeb2cc6809b426871587f01d178286cdcaf06cb99412ada7062d2c9cd",
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 usr/bin/clickhouse "$out/bin/"
  `,
})
