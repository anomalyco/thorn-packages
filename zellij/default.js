if (thorn.platform !== "linux-amd64") throw new Error(`zellij is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "zellij",
  version: "0.46.1",
  source: {
    url: "https://github.com/zellij-org/zellij/releases/download/v0.46.1/zellij-x86_64-unknown-linux-musl.tar.gz",
    sha256: "1633211357c236053b51d1ae6415c23f7ff71aaae8e087315e499ceca1b17fa4",
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 zellij "$out/bin/zellij"
  `,
})
