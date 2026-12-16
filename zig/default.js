if (thorn.platform !== "linux-amd64") throw new Error(`zig is only available for linux-amd64, not ${thorn.platform}`)

export default thorn.build({
  name: "zig",
  version: "0.16.0",
  source: {
    url: "https://ziglang.org/download/0.16.0/zig-x86_64-linux-0.16.0.tar.xz",
    sha256: "70e49664a74374b48b51e6f3fdfbf437f6395d42509050588bd49abe52ba3d00",
  },
  script: `
    mkdir -p "$out/bin"
    cp zig "$out/bin/"
    chmod +x "$out/bin/zig"
    cp -R lib doc LICENSE "$out/"
  `,
})
