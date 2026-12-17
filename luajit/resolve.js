// LuaJIT publishes no release tarballs: rolling releases are branch commits,
// versioned upstream by <branch>.<commit timestamp>. We expose commits as
// versions (the codeload archive is addressed by commit) and alias the
// upstream rolling version strings to their commit.
const feed = "https://github.com/LuaJIT/LuaJIT/commits/v2.1.atom"

export default async function resolve() {
  const response = await fetch(feed)
  if (!response.ok) throw new Error(`LuaJIT commits: HTTP ${response.status}`)
  const html = await response.text()
  const branch = html.match(/<title>Recent Commits to LuaJIT:v(\d+\.\d+)<\/title>/)?.[1] ?? "2.1"
  const versions = []
  const aliases = {}
  for (const entry of html.split("<entry>").slice(1)) {
    const commit = entry.match(/commit\/([0-9a-f]{40})/)?.[1]
    const updated = entry.match(/<updated>([^<]+)<\/updated>/)?.[1]
    if (!commit || !updated) continue
    versions.push(commit)
    const epoch = Math.floor(Date.parse(updated) / 1000)
    if (Number.isFinite(epoch)) aliases[`${branch}.${epoch}`] = commit
  }
  if (!versions.length) throw new Error("LuaJIT commits: no commits found")
  aliases.latest = versions[0]
  aliases[branch] = versions[0]
  return { versions, aliases }
}
