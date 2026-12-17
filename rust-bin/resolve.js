const cmp = (a, b) => {
  const x = a.split(".").map(Number)
  const y = b.split(".").map(Number)
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]
}

export default async function resolve() {
  const response = await fetch("https://github.com/rust-lang/rust.git/info/refs?service=git-upload-pack", {
    headers: { "User-Agent": "thorn-packages registry" },
  })
  if (!response.ok) throw new Error(`rust-bin releases: HTTP ${response.status}`)
  const refs = await response.text()
  const versions = new Set()
  for (const match of refs.matchAll(/refs\/tags\/(\d+\.\d+\.\d+)(?:\^\{\})?/g)) {
    if (match[1].split(".")[0] !== "0") versions.add(match[1])
  }
  return { versions: [...versions].sort((a, b) => cmp(b, a)) }
}
