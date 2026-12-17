export default async function resolve() {
  const versions = []
  for (let page = 1; page <= 5; page++) {
    const response = await fetch("https://api.github.com/repos/fish-shell/fish-shell/releases?per_page=100&page=" + page, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "thorn-packages", ...(process.env.GITHUB_TOKEN ? { Authorization: "Bearer " + process.env.GITHUB_TOKEN } : {}) },
    })
    if (!response.ok) throw new Error("fish-shell/fish-shell releases: HTTP " + response.status)
    const releases = await response.json()
    for (const release of releases) {
      if (release.draft || release.prerelease) continue
      // fish 4 is the Rust and CMake build; fish 3 needs different instructions.
      const match = release.tag_name.match(/^(4\.\d+\.\d+)$/)
      if (match) versions.push(match[1])
    }
    if (releases.length < 100) break
  }
  return { versions: [...new Set(versions)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
