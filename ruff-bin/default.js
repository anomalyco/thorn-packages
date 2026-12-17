if (thorn.platform !== "linux-amd64") throw new Error(`ruff-bin is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version

export default thorn.build({
  name: "ruff-bin",
  version,
  source: {
    url: `https://github.com/astral-sh/ruff/releases/download/${version}/ruff-x86_64-unknown-linux-musl.tar.gz`,
  },
  script: `
    mkdir -p "$out/bin"
    cp ruff "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})
