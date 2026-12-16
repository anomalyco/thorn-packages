if (thorn.platform !== "linux-amd64") throw new Error(`unzip is only available for linux-amd64, not ${thorn.platform}`)
const patchelf = thorn.import("patchelf")
const pkg = thorn.unpack({
  name: "unzip-debian",
  version: "6.0",
  archives: [
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/u/unzip/unzip_6.0-28_amd64.deb", sha256: "b3d9529c34382cc8d2e6cc8299a18536504edbc284b9133ffbe522704865068e", prefix: "deb" },
    { url: "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main/b/bzip2/libbz2-1.0_1.0.8-5+b1_amd64.deb", sha256: "54149da3f44b22d523b26b692033b84503d822cc5122fed606ea69cc83ca5aeb", prefix: "deb" },
  ],
})

export default thorn.build({
  name: "unzip",
  version: "6.0",
  tools: [patchelf],
  env: { pkg: pkg.path() },
  script: `
    mkdir -p "$out/bin"
    cp -R "$pkg/lib" "$pkg/share" "$out/"
    for command in unzip funzip unzipsfx; do
      cp "$pkg/bin/$command" "$out/bin/"
      chmod 755 "$out/bin/$command"
      patchelf --force-rpath --set-rpath '$ORIGIN/../lib/x86_64-linux-gnu' "$out/bin/$command"
    done
    ln -s unzip "$out/bin/zipinfo"
  `,
})
