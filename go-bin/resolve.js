function newer(a, b) {
  const x = a.split(".").map(Number)
  const y = b.split(".").map(Number)
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0)
  }
  return 0
}

export default async function resolve() {
  const response = await fetch("https://go.dev/dl/?mode=json&include=all")
  if (!response.ok) throw new Error(`Go releases: HTTP ${response.status}`)
  const releases = await response.json()
  const versions = releases
    .filter(r => r.stable &&
      /^go1\.\d+(\.\d+)?$/.test(r.version) &&
      r.files.some(f => f.filename === `${r.version}.src.tar.gz`) &&
      r.files.some(f => f.filename === `${r.version}.linux-amd64.tar.gz`))
    .map(r => r.version.slice(2))
  versions.sort((a, b) => newer(b, a))
  return { versions }
}
