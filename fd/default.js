if (thorn.platform !== "linux-amd64") throw new Error(`fd builds from source only on linux-amd64; use fd-bin on ${thorn.platform}`)
const make = thorn.import("make")
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "fd",
  version: "10.5.2",
  source: {
    url: "https://codeload.github.com/sharkdp/fd/tar.gz/refs/tags/v10.5.2",
    sha256: "8991b6504cac33c00528050622dfe3f2a0db1be1a6faf99f69b46d1a8f737dc5",
  },
  tools: [rust, gcc, coreutils, make],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin fd
    install -Dm755 target/release/fd "$out/bin/fd"
    mkdir -p "$out/share/licenses/fd"
    cp LICENSE-APACHE LICENSE-MIT "$out/share/licenses/fd/"
  `,
})
