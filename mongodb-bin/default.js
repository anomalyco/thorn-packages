// Prebuilt MongoDB server release. MongoDB source builds need SCons, a large C++20 toolchain and many downloaded third-party libraries, which Thorn's offline sandbox cannot do yet.
if (thorn.platform !== "linux-amd64") throw new Error(`mongodb-bin is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "mongodb-bin",
  version,
  source: {
    url: `https://fastdl.mongodb.org/linux/mongodb-linux-x86_64-ubuntu2204-${version}.tgz`,
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 bin/mongod bin/mongos "$out/bin/"
    mkdir -p "$out/share/licenses/mongodb"
    cp LICENSE-Community.txt "$out/share/licenses/mongodb/"
  `,
})
