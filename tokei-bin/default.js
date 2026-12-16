if (thorn.platform !== "linux-amd64") throw new Error(`tokei-bin is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "tokei-bin",
  version: "12.1.2",
  source: {
    url: "https://github.com/XAMPPRocky/tokei/releases/download/v12.1.2/tokei-x86_64-unknown-linux-musl.tar.gz",
    sha256: "331e77046935d655dce8d97ebb943fcc7e9684586dadf3d197f3df5e760cd31b",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp tokei "$out/bin/tokei"
    chmod 755 "$out/bin/tokei"
  `,
})
