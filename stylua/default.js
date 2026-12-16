if (thorn.platform !== "linux-amd64") throw new Error(`stylua is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "stylua",
  version: "2.7.0",
  source: {
    url: "https://github.com/JohnnyMorganz/StyLua/releases/download/v2.7.0/stylua-linux-x86_64-musl.zip",
    sha256: "aabe53d02e8f13a8a105a4d440f0352cb6eb4f22989f337c79bc5ef659277856",
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 stylua "$out/bin/stylua"
  `,
})
