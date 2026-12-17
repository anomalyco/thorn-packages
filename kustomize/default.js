// Blocker: upstream's Go module lives in the kustomize/ subdirectory of the
// kubernetes-sigs/kustomize mono-repo, while Thorn's Go vendoring expects
// go.mod and go.sum at the archive root. Keep the versioned prebuilt download
// until the engine can select a nested module.
if (thorn.platform !== "linux-amd64") throw new Error(`kustomize is only available for linux-amd64, not ${thorn.platform}`)
const coreutils = thorn.import("coreutils-bin")
const version = thorn.version

export default thorn.build({
  name: "kustomize",
  version,
  source: {
    url: `https://github.com/kubernetes-sigs/kustomize/releases/download/kustomize%2Fv${version}/kustomize_v${version}_linux_amd64.tar.gz`,
    strip: 0,
  },
  tools: [coreutils],
  script: `
    install -Dm755 kustomize "$out/bin/kustomize"
  `,
})
