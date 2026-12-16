if (thorn.platform !== "linux-amd64") throw new Error(`lazygit builds from source only on linux-amd64; use lazygit-bin on ${thorn.platform}`)
const go = thorn.import("go")

export default thorn.build({
  name: "lazygit",
  version: "0.68.0",
  source: {
    url: "https://codeload.github.com/jesseduffield/lazygit/tar.gz/refs/tags/v0.68.0",
    sha256: "aca5ce2875c11c9933b50c3858299893848cbdb140100d26481303a6cda8822f",
  },
  tools: [go],
  env: { CGO_ENABLED: "0", GOPROXY: "off", GOTOOLCHAIN: "local", GOMAXPROCS: "6" },
  script: `
    mkdir -p "$out/bin"
    go build -mod=vendor -trimpath -buildvcs=false -ldflags="-X main.version=0.68.0 -X main.buildSource=thorn" -o "$out/bin/lazygit" .
    mkdir -p "$out/share/licenses/lazygit"
    cp LICENSE "$out/share/licenses/lazygit/"
  `,
})
