if (thorn.platform !== "linux-amd64") throw new Error(`zip is only available for linux-amd64, not ${thorn.platform}`)
const patchelf = thorn.import("patchelf")
const pkg = thorn.unpack({
  name: "zip-debian",
  version: "3.0",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/z/zip/zip_3.0-13_amd64.deb", sha256: "8877a360e455c7b9b6d448503eeaacc6b9a1325b548f3fb7eef69a87ab558b96", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/bzip2/libbz2-1.0_1.0.8-5+b1_amd64.deb", sha256: "54149da3f44b22d523b26b692033b84503d822cc5122fed606ea69cc83ca5aeb", prefix: "deb" },
  ],
})

export default thorn.build({
  name: "zip",
  version: "3.0",
  tools: [patchelf],
  env: { pkg: pkg.path() },
  script: `
    mkdir -p "$out/bin"
    cp -R "$pkg/lib" "$pkg/share" "$out/"
    for command in zip zipcloak zipnote zipsplit; do
      cp "$pkg/bin/$command" "$out/bin/"
      chmod 755 "$out/bin/$command"
      patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/$command"
    done
  `,
})
