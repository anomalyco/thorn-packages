if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`gh is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "gh",
  version,
  source: {
    url: `https://codeload.github.com/cli/cli/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/gh"
    go build -mod=mod -trimpath -buildvcs=false -ldflags "-X github.com/cli/cli/v2/internal/build.Version=${version}" -o "$out/bin/gh" ./cmd/gh
    cp LICENSE "$out/share/licenses/gh/"
  `,
})
