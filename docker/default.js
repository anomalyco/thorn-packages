const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`docker builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)

export default thorn.build({
  name: "docker",
  version,
  source: {
    url: `https://codeload.github.com/docker/cli/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/docker"
    go build -trimpath -buildvcs=false -tags "osusergo netgo" -ldflags="-X github.com/docker/cli/cli/version.Version=${version}" -o "$out/bin/docker" ./cmd/docker
    cp LICENSE NOTICE "$out/share/licenses/docker/"
  `,
})
