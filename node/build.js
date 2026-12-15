// Upstream binary distributions. A source-tree build needs different instructions.
export default function node(version) {
  if (thorn.platform !== "linux-amd64") throw new Error("Node is currently packaged for Linux x64")
  return thorn.build({
    name: "node",
    source: `https://nodejs.org/dist/v${version}/node-v${version}-linux-x64.tar.xz`,
    script: 'cp -R bin lib include share "$out/"',
  })
}
