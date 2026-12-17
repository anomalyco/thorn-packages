// Deno's source build needs V8: the v8/deno_core crates download a prebuilt
// librusty_v8.a from denoland/rusty_v8's GitHub releases (or build V8 from
// source with depot_tools/gn/ninja and network). Thorn's cargo vendor only
// vendors crates.io crates and sandbox builds have no network or prebuilt V8
// toolchain, so Deno is distributed as a prebuilt binary.
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported deno-bin platform")
const version = thorn.version

export default thorn.build({
  name: "deno-bin",
  version,
  source: mac ? {
    url: `https://github.com/denoland/deno/releases/download/v${version}/deno-aarch64-apple-darwin.zip`,
    strip: 0,
  } : {
    url: `https://github.com/denoland/deno/releases/download/v${version}/deno-x86_64-unknown-linux-gnu.zip`,
    strip: 0,
  },
  script: `
    mkdir -p "$out/bin"
    cp deno "$out/bin/"
    chmod +x "$out/bin/deno"
  `,
})
