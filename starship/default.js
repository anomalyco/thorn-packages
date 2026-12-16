export default thorn.build({
  name: "starship",
  version: "1.28.0",
  source: {
    url: "https://github.com/starship/starship/releases/download/v1.28.0/starship-x86_64-unknown-linux-musl.tar.gz",
    sha256: "fbb1a6b10f148b0cc7a174601430d0f29b80df2a115f2ab2cfc3b1c744df0e04",
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp starship "$out/bin/starship"
    chmod 755 "$out/bin/starship"
  `,
})
