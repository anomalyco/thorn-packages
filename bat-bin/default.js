export default thorn.build({
  name: "bat-bin",
  version: "0.27.0",
  source: {
    url: "https://github.com/sharkdp/bat/releases/download/v0.27.0/bat-v0.27.0-x86_64-unknown-linux-musl.tar.gz",
    sha256: "350b244087c555d316f82c3c2ee45e3273b4dac2530890be892452eb8aa3d22c",
  },
  script: `
    mkdir -p "$out/bin"
    cp bat "$out/bin/bat"
    chmod 755 "$out/bin/bat"
  `,
})
