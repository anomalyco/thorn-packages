const repo = "New1Direction/marrow"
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
    const response = await fetch(`https://api.github.com/repos/${repo}/tags?per_page=100&page=${page}`, { headers })
    if (!response.ok) throw new Error(`${repo} tags: HTTP ${response.status}`)
    const tags = await response.json()
    for (const tag of tags) {
      const match = tag.name.match(/^v(\d+\.\d+\.\d+)$/)
      if (!match) continue
      const version = match[1]
      versions.push(version)
    }
    if (tags.length < 100) break
  }
  return { versions: [...new Set(versions)].sort((a, b) => cmp(b, a)) }
}
