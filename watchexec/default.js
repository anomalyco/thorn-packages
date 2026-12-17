if (thorn.platform !== "linux-amd64") throw new Error(`watchexec builds from source only on linux-amd64; use watchexec-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "watchexec",
  version,
  source: {
    url: `https://codeload.github.com/watchexec/watchexec/tar.gz/refs/tags/v${version}`,
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j4 --bin watchexec
    install -Dm755 target/release/watchexec "$out/bin/watchexec"
    install -Dm644 LICENSE "$out/share/licenses/watchexec/LICENSE"
  `,
})
