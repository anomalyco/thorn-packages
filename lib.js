// Used by the registry's indexer, never in a Thorn build.
export async function githubReleases(repo) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error(`Invalid GitHub repository: ${repo}`)

  const versions = new Set()
  for (let page = 1; ; page++) {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`)
    if (!response.ok) throw new Error(`GitHub releases for ${repo}: HTTP ${response.status} on page ${page}`)

    for (const release of await response.json()) {
      if (release.draft || release.prerelease) continue
      const version = release.tag_name.replace(/^v(?=\d)/, "")
      if (/^\d+(?:\.\d+)+$/.test(version)) versions.add(version)
    }

    if (!response.headers.get("link")?.includes('rel="next"')) break
  }
  return [...versions].sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
}
