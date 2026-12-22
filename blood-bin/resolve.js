import { execFileSync } from "node:child_process"

const repo = "anomalyco/blood-private"
const cmp = (a, b) => {
  const x = a.split(".").map(Number)
  const y = b.split(".").map(Number)
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]
}

// The repository is private: use GITHUB_TOKEN, or the maintainer's gh login.
function token() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN
  try {
    return execFileSync("gh", ["auth", "token", "--hostname", "github.com"], { encoding: "utf8" }).trim()
  } catch {
    throw new Error(`${repo} releases need GITHUB_TOKEN or gh auth login`)
  }
}

export default async function resolve() {
  const headers = { Accept: "application/vnd.github+json", "User-Agent": "thorn-packages", Authorization: `Bearer ${token()}` }
  const versions = []
  for (let page = 1; page <= 10; page++) {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`, { headers })
    if (!response.ok) throw new Error(`${repo} releases: HTTP ${response.status}`)
    const releases = await response.json()
    for (const release of releases) {
      if (release.draft || release.prerelease) continue
      const match = release.tag_name.match(/^v(\d+\.\d+\.\d+)$/)
      if (!match) continue
      const version = match[1]
      const assets = new Set(release.assets.map(a => a.name))
      if (!assets.has("SHA256SUMS.txt")) continue
      if (!assets.has(`blood-${version}-linux-x86_64.tar.gz`) || !assets.has(`blood-${version}-macos-arm64.tar.gz`)) continue
      versions.push(version)
    }
    if (releases.length < 100) break
  }
  return { versions: [...new Set(versions)].sort((a, b) => cmp(b, a)) }
}