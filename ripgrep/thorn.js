const rust = thorn.import("../lib/rust.js")

export default rust({
  name: "ripgrep",
  bin: "rg",
  source: {
    url: "https://codeload.github.com/BurntSushi/ripgrep/tar.gz/669cb4c755db20b26c3af3d923c042ae224c7496",
    sha256: "21002cba547651acf2ffb2f1e90010ee9533df3ce8819b171378d55a4f5953fd",
  },
})
