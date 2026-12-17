if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`micro is not available for ${thorn.platform}`)
const go = thorn.import("go")
const version = thorn.version

export default thorn.build({
  name: "micro",
  version,
  source: {
    url: `https://codeload.github.com/micro-editor/micro/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOWORK: "off", GOMAXPROCS: "6" },
  script: `

    mkdir -p "$out/bin" "$out/share/licenses/micro"
    go build -mod=mod -trimpath -buildvcs=false -ldflags "-X github.com/zyedidia/micro/v2/internal/util.Version=${version}" -o "$out/bin/micro" ./cmd/micro
    cp LICENSE LICENSE-THIRD-PARTY "$out/share/licenses/micro/"
  `,
})
