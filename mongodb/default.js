if (thorn.platform !== "linux-amd64") throw new Error(`mongodb is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")

export default thorn.build({
  name: "mongodb",
  version: "8.0.40",
  source: {
    url: "https://fastdl.mongodb.org/linux/mongodb-linux-x86_64-ubuntu2204-8.0.40.tgz",
    sha256: "c2ae5e16cecb334833ba4bd476fbad3e1b12c5bf2015fe0ce1328aed3364910d",
  },
  tools: [coreutils],
  script: `
    mkdir -p "$out/bin"
    install -m755 bin/mongod bin/mongos "$out/bin/"
    mkdir -p "$out/share/licenses/mongodb"
    cp LICENSE-Community.txt "$out/share/licenses/mongodb/"
  `,
})
