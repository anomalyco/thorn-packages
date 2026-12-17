const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`docker-compose builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)

export default thorn.build({
  name: "docker-compose",
  version,
  source: {
    url: `https://codeload.github.com/docker/compose/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/docker-compose"
    module=$(go list -m)
    go build -trimpath -buildvcs=false -ldflags="-w -X \${module}/internal.Version=v${version}" -o "$out/bin/docker-compose" ./cmd
    cp LICENSE NOTICE "$out/share/licenses/docker-compose/"
  `,
})
