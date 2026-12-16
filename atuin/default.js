if (thorn.platform !== "linux-amd64") throw new Error(`atuin is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "atuin",
  version: "18.28.0",
  source: {
    url: "https://github.com/atuinsh/atuin/releases/download/v18.28.0/atuin-x86_64-unknown-linux-musl.tar.gz",
    sha256: "f497f5c9af88c45f2015683330d292939ede572283f86b11bf97102d221e0119",
  },
  script: `
    mkdir -p "$out/bin"
    cp atuin "$out/bin/atuin"
    chmod 755 "$out/bin/atuin"
    mkdir -p "$out/share/licenses/atuin"
    cp LICENSE "$out/share/licenses/atuin/"
  `,
})
