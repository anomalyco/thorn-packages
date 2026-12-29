const repo = "ChargingTrex/bffmpeg"
const cmp = (a, b) => {
  const x = a.split(".").map(Number)
  const y = b.split(".").map(Number)
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]
}

export default async function resolve() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "thorn-packages",
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  }
  const versions = []
  for (let page = 1; page <= 10; page++) {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`, { headers })
    if (!response.ok) throw new Error(`${repo} releases: HTTP ${response.status}`)
    const releases = await response.json()
    for (const release of releases) {
      if (release.draft || release.prerelease) continue
      const match = release.tag_name.match(/^v(\d+\.\d+\.\d+)$/)
      if (match) versions.push(match[1])
    }
    if (releases.length < 100) break
  }
  return { versions: [...new Set(versions)].sort((a, b) => cmp(b, a)) }
}
