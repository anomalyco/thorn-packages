if (thorn.platform !== "linux-amd64") throw new Error(`zellij is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "zellij",
  version,
  source: {
    url: `https://github.com/zellij-org/zellij/releases/download/v${version}/zellij-x86_64-unknown-linux-musl.tar.gz`,
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 zellij "$out/bin/zellij"
  `,
})
