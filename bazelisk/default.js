const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`bazelisk builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)

export default thorn.build({
  name: "bazelisk",
  version,
  source: {
    url: `https://codeload.github.com/bazelbuild/bazelisk/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/bazelisk"
    go build -trimpath -buildvcs=false -ldflags="-X github.com/bazelbuild/bazelisk/core.BazeliskVersion=v${version}" -o "$out/bin/bazelisk" .
    cp LICENSE "$out/share/licenses/bazelisk/"
  `,
})
