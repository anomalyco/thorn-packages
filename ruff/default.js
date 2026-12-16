if (thorn.platform !== "linux-amd64") throw new Error(`ruff is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "ruff",
  version: "0.17.7",
  source: {
    url: "https://github.com/astral-sh/ruff/releases/download/0.17.7/ruff-x86_64-unknown-linux-musl.tar.gz",
    sha256: "f1be1196d663ca7cb4809fdb9fa1739987e6b4bde5a34b3b699d489199cdc212",
  },
  script: `
    mkdir -p "$out/bin"
    cp ruff "$out/bin/"
    chmod 755 "$out/bin/"*
  `,
})
