if (thorn.platform !== "linux-amd64") throw new Error(`atuin-bin is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version

export default thorn.build({
  name: "atuin-bin",
  version,
  source: {
    url: `https://github.com/atuinsh/atuin/releases/download/v${version}/atuin-x86_64-unknown-linux-musl.tar.gz`,
  },
  script: `
    mkdir -p "$out/bin"
    cp atuin "$out/bin/atuin"
    chmod 755 "$out/bin/atuin"
    mkdir -p "$out/share/licenses/atuin-bin"
    cp LICENSE "$out/share/licenses/atuin-bin/"
  `,
})
