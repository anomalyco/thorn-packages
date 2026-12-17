export default async function resolve() {
  const versions = []
  const headers = { "user-agent": "thorn-registry" }
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  for (let page = 1; ; page++) {
    const response = await fetch(`https://api.github.com/repos/dandavison/delta/releases?per_page=100&page=${page}`, { headers })
    if (!response.ok) throw new Error(`dandavison/delta releases: HTTP ${response.status}`)
    const releases = await response.json()
    for (const release of releases) {
      if (release.draft || release.prerelease) continue
      const match = release.tag_name.match(/^(\d+\.\d+\.\d+)$/)
      if (!match) continue
      const version = match[1]
      const names = new Set(release.assets.map(asset => asset.name))
      if (!["delta-${version}-x86_64-unknown-linux-musl.tar.gz","delta-${version}-aarch64-apple-darwin.tar.gz"].every(pattern => names.has(pattern.replace("${version}", version)))) continue
      if (!versions.includes(version)) versions.push(version)
    }
    if (releases.length < 100) break
  }
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
