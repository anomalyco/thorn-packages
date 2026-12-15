const rust = thorn.import("../lib/rust.js")
const release = thorn.import("../lib/version.js")

const version = release(thorn.version, "16.0.0")

export default rust({
  name: "ripgrep",
  version,
  bin: "rg",
  source: `https://codeload.github.com/BurntSushi/ripgrep/tar.gz/refs/tags/${version}`,
})
