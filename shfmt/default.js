if (thorn.platform !== "linux-amd64") throw new Error(`shfmt is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version

export default thorn.build({
  name: "shfmt",
  version,
  source: {
    url: `https://github.com/mvdan/sh/releases/download/v${version}/shfmt_v${version}_linux_amd64`,
    file: "shfmt",
  },
  script: `
    mkdir -p "$out/bin"
    cp shfmt "$out/bin/shfmt"
    chmod 755 "$out/bin/shfmt"
  `,
})
