const version = "1.27.5"
const mac = thorn.platform === "darwin-arm64"
if (!mac && thorn.platform !== "linux-amd64") throw new Error("unsupported Go platform")

const archive = mac ? {
  url: "https://dl.google.com/go/go1.27.5.darwin-arm64.tar.gz",
  sha256: "fc3e42ad253316ca380b8c79650e5949a2070035240bcba14020400eef19d2b0",
} : {
  url: "https://dl.google.com/go/go1.27.5.linux-amd64.tar.gz",
  sha256: "174b28eaedab04ef98bf14ee72d24122d14f66fcde618c76028b61d9f88fff91",
}

export default thorn.unpack({ name: "go-bin", version, archives: [archive], platform: thorn.platform })
