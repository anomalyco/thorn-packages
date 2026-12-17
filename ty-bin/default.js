if (thorn.platform !== "linux-amd64") throw new Error(`ty-bin is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version

export default thorn.build({
  name: "ty-bin",
  version,
  source: {
    url: `https://github.com/astral-sh/ty/releases/download/${version}/ty-x86_64-unknown-linux-musl.tar.gz`,
  },
  script: `
    mkdir -p "$out/bin"
    cp ty "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})
