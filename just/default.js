if (thorn.platform !== "linux-amd64") throw new Error(`just builds from source only on linux-amd64; use just-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "just",
  version: "1.59.0",
  source: {
    url: "https://codeload.github.com/casey/just/tar.gz/refs/tags/1.59.0",
    sha256: "20f876880851f1cc67fc7eb7589c7f7ccaa7612d827feac75797cf4a6ed729aa",
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin just
    install -Dm755 target/release/just "$out/bin/just"
    mkdir -p "$out/share/licenses/just"
    cp LICENSE "$out/share/licenses/just/"
  `,
})
