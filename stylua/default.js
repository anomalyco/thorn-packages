if (thorn.platform !== "linux-amd64") throw new Error(`stylua is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "stylua",
  version,
  source: {
    url: `https://github.com/JohnnyMorganz/StyLua/releases/download/v${version}/stylua-linux-x86_64-musl.zip`,
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 stylua "$out/bin/stylua"
  `,
})
