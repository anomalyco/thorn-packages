export default thorn.build({
  name: "delta-bin",
  version: "0.23.0",
  source: {
    url: "https://github.com/dandavison/delta/releases/download/0.23.0/delta-0.23.0-x86_64-unknown-linux-musl.tar.gz",
    sha256: "1472cad04c27ef25e986a04bdec77f8eb0c2ba3b1a8c9c0a5ac5440e2a10c17a",
  },
  script: `
    mkdir -p "$out/bin"
    cp delta "$out/bin/delta"
    chmod 755 "$out/bin/delta"
  `,
})
