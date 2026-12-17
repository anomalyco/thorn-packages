if (thorn.platform !== "linux-amd64") throw new Error(`ruff builds from source only on linux-amd64; use ruff-bin on ${thorn.platform}`)
const gcc = thorn.import("gcc")
const rust = thorn.import("rust")
const coreutils = thorn.import("coreutils-bin")
const make = thorn.import("make")
const version = thorn.version

export default thorn.build({
  name: "ruff",
  version,
  source: {
    url: `https://codeload.github.com/astral-sh/ruff/tar.gz/refs/tags/${version}`,
  },
  tools: [rust, gcc, coreutils, make],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j6 -p ruff --bin ruff
    install -Dm755 target/release/ruff "$out/bin/ruff"
    mkdir -p "$out/share/licenses/ruff"
    cp LICENSE "$out/share/licenses/ruff/"
  `,
})
