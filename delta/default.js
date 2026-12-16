if (thorn.platform !== "linux-amd64") throw new Error(`delta builds from source only on linux-amd64; use delta-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "delta",
  version: "0.23.0",
  source: {
    url: "https://codeload.github.com/dandavison/delta/tar.gz/refs/tags/0.23.0",
    sha256: "ee7923901d85343cd44133da35de30ec050fd5c67318c416f8173990535c54fb",
  },
  tools: [rust, gcc, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 --bin delta
    install -Dm755 target/release/delta "$out/bin/delta"
    mkdir -p "$out/share/licenses/delta"
    cp LICENSE "$out/share/licenses/delta/"
  `,
})
