if (thorn.platform !== "linux-amd64") throw new Error(`mongodb is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "mongodb",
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
