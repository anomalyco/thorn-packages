if (thorn.platform !== "linux-amd64") throw new Error(`watchexec is only available for linux-amd64, not ${thorn.platform}`)
const version = thorn.version

export default thorn.build({
  name: "watchexec",
  version,
  source: {
    url: `https://github.com/watchexec/watchexec/releases/download/v${version}/watchexec-${version}-x86_64-unknown-linux-musl.tar.xz`,
  },
  script: `
    mkdir -p "$out/bin"
    cp watchexec "$out/bin/watchexec"
    chmod 755 "$out/bin/watchexec"
    mkdir -p "$out/share/licenses/watchexec"
    cp LICENSE "$out/share/licenses/watchexec/"
  `,
})
