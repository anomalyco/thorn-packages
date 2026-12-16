export default thorn.build({
  name: "dust-bin",
  version: "1.2.8",
  source: {
    url: "https://github.com/bootandy/dust/releases/download/v1.2.8/dust-v1.2.8-x86_64-unknown-linux-musl.tar.gz",
    sha256: "4480bb9a3936f23cd9a1d5681618821f7f431ae47af0794be99f2baa5a88a60f",
  },
  script: `
    mkdir -p "$out/bin"
    cp dust "$out/bin/dust"
    chmod 755 "$out/bin/dust"
  `,
})
