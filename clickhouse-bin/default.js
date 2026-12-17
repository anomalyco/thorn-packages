// Prebuilt ClickHouse binary. ClickHouse source builds need a large CMake/C++ toolchain and download many third-party submodules/dependencies during the build, which Thorn's offline sandbox cannot do yet.
if (thorn.platform !== "linux-amd64") throw new Error(`clickhouse-bin is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "clickhouse-bin",
  version,
  source: {
    url: `https://github.com/ClickHouse/ClickHouse/releases/download/v${version}-stable/clickhouse-common-static-${version}-amd64.tgz`,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 usr/bin/clickhouse "$out/bin/"
  `,
})
