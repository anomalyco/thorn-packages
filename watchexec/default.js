if (thorn.platform !== "linux-amd64") throw new Error(`watchexec is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "watchexec",
  version: "2.9.1",
  source: {
    url: "https://github.com/watchexec/watchexec/releases/download/v2.9.1/watchexec-2.9.1-x86_64-unknown-linux-musl.tar.xz",
    sha256: "6f453d071770f175eae3114a43003b7d339831a72c14cfc35c05a149f07655c3",
  },
  script: `
    mkdir -p "$out/bin"
    cp watchexec "$out/bin/watchexec"
    chmod 755 "$out/bin/watchexec"
    mkdir -p "$out/share/licenses/watchexec"
    cp LICENSE "$out/share/licenses/watchexec/"
  `,
})
