const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error(`zellij builds from source on linux-amd64 and darwin-arm64, not ${thorn.platform}`)
const gcc = thorn.import("gcc", { platform: "linux-amd64" })
const rust = thorn.import("rust")
const make = thorn.import("make")
const perl = thorn.import("perl", { platform: "linux-amd64" })
const coreutils = thorn.import("coreutils", { platform: "linux-amd64" })
const version = thorn.version

export default thorn.build({
  name: "zellij",
  version,
  source: {
    url: `https://codeload.github.com/zellij-org/zellij/tar.gz/refs/tags/v${version}`,
  },
  tools: mac ? [rust, make] : [rust, gcc, make, perl, coreutils],
  vendor: "cargo",
  script: `
    cargo build --frozen --release -j4 --bin zellij
    mkdir -p "$out/bin" "$out/share/licenses/zellij"
    cp target/release/zellij "$out/bin/zellij"
    chmod 755 "$out/bin/zellij"
    cp LICENSE.md "$out/share/licenses/zellij/"
  `,
})
