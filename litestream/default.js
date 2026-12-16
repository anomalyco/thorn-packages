if (thorn.platform !== "linux-amd64") throw new Error(`litestream is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "litestream",
  version: "0.5.21",
  source: {
    url: "https://github.com/benbjohnson/litestream/releases/download/v0.5.21/litestream-0.5.21-linux-x86_64.tar.gz",
    sha256: "c6bf22d41d4d33a1b7bdcab72babba74f412d20b3404ac4079dd32902c914cb6",
    strip: 0,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 litestream "$out/bin/"
    mkdir -p "$out/share/licenses/litestream"
    cp LICENSE "$out/share/licenses/litestream/"
  `,
})
