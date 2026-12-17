const go = thorn.import("go")
const version = thorn.version
if (thorn.platform !== "linux-amd64" && thorn.platform !== "darwin-arm64") throw new Error(`fzf builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)

export default thorn.build({
  name: "fzf",
  version,
  source: {
    url: `https://codeload.github.com/junegunn/fzf/tar.gz/refs/tags/v${version}`,
  },
  tools: [go],
  vendor: "go",
  env: { CGO_ENABLED: "0", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin" "$out/share/licenses/fzf"
    go build -trimpath -buildvcs=false -ldflags="-s -w -X main.version=${version}" -o "$out/bin/fzf" .
    cp LICENSE "$out/share/licenses/fzf/"
  `,
})
