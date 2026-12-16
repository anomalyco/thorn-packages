const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils-bin", { platform: "linux-amd64" })

const version = thorn.version

const mac = thorn.platform === "darwin-arm64"
const checksums = {
  "16.0.0": "5a145656d5067144001bfce6648767fd3254599aa736f1ffdb7fb907760b8ca1",
  "15.2.0": "3750b2e93f37e0c692657da574d7019a101c0084da05a790c83fd335bad973e4",
  "15.1.0": "378e973289176ca0c6054054ee7f631a065874a352bf43f0fa60ef079b6ba715",
  "15.0.0": "98bb2e61e7277ba0ea72d2ae2592497fd8d2940934a16b122448d302a6637e3b",
}
if (mac && !checksums[version]) throw new Error("unsupported ripgrep version for Apple Silicon")

export default mac ? thorn.build({
  name: "ripgrep",
  version,
  source: {
    url: `https://github.com/BurntSushi/ripgrep/releases/download/${version}/ripgrep-${version}-aarch64-apple-darwin.tar.gz`,
    sha256: checksums[version],
  },
  script: `
    mkdir -p "$out/bin"
    cp rg "$out/bin/rg"
    chmod 755 "$out/bin/rg"
  `,
}) : thorn.build({
  name: "ripgrep",
  version,
  source: `https://codeload.github.com/BurntSushi/ripgrep/tar.gz/refs/tags/${version}`,
  tools: [gcc, rust, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release --bin rg
    install -Dm755 target/release/rg "$out/bin/rg"
  `,
})
