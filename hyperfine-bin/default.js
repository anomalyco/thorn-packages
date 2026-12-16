export default thorn.build({
  name: "hyperfine-bin",
  version: "2.0.0",
  source: {
    url: "https://github.com/sharkdp/hyperfine/releases/download/v2.0.0/hyperfine-v2.0.0-x86_64-unknown-linux-musl.tar.gz",
    sha256: "38e59087bd65520930a13cf513d8a493b7043741e8ad62349a8a9929eb61bc5c",
  },
  script: `
    mkdir -p "$out/bin"
    cp hyperfine "$out/bin/hyperfine"
    chmod 755 "$out/bin/hyperfine"
  `,
})
