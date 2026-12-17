if (thorn.platform !== "linux-amd64") throw new Error(`litestream is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "litestream",
  version,
  source: {
    url: `https://github.com/benbjohnson/litestream/releases/download/v${version}/litestream-${version}-linux-x86_64.tar.gz`,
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
