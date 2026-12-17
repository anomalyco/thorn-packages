if (thorn.platform !== "linux-amd64") throw new Error(`bottom builds from source only on linux-amd64; use bottom-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

const version = thorn.version

export default thorn.build({
  name: "bottom",
  version,
  source: {
    url: `https://codeload.github.com/ClementTsang/bottom/tar.gz/refs/tags/${version}`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin btm
    install -Dm755 target/release/btm "$out/bin/btm"
    mkdir -p "$out/share/licenses/bottom"
    cp LICENSE "$out/share/licenses/bottom/"
  `,
})
