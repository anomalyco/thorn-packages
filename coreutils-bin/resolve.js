// Versions available in the pinned Debian snapshot. Default and aliases track
// the bookworm build matching this package's pinned runtime dependencies.
const pkg = "coreutils"
const snapshot = "https://snapshot.debian.org/archive/debian/20261215T000000Z/pool/main"
const pool = `${snapshot}/${pkg[0]}/${pkg}/`

export default async function resolve() {
  const [listingResponse, sourcesResponse] = await Promise.all([
    fetch(pool),
    fetch(`https://sources.debian.org/api/src/${pkg}/`),
  ])
  if (!listingResponse.ok) throw new Error(`${pkg} snapshot listing: HTTP ${listingResponse.status}`)
  if (!sourcesResponse.ok) throw new Error(`${pkg} Debian sources: HTTP ${sourcesResponse.status}`)
  const html = await listingResponse.text()
  const available = [...new Set(Array.from(
    html.matchAll(new RegExp(`href="${pkg}_([^"]+)_amd64\\.deb"`, "g")),
    m => decodeURIComponent(m[1]),
  ))]
  const sources = await sourcesResponse.json()
  const bookworm = (sources.versions ?? [])
    .filter(v => (v.suites ?? []).includes("bookworm"))
    .map(v => v.version)
  const versions = [...available].sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  if (!versions.length) throw new Error(`${pkg}: no binaries in snapshot`)
  const bookwormVersions = versions.filter(v => bookworm.some(b => v === b || v.startsWith(b + "+b")))
  if (!bookwormVersions.length) throw new Error(`${pkg}: no bookworm binaries in snapshot`)
  const aliases = { latest: bookwormVersions[0] }
  for (const v of [...bookwormVersions, ...versions]) {
    const upstream = v.match(/^(\d+(?:\.\d+)+)/)?.[1]
    if (!upstream) continue
    const parts = upstream.split(".")
    for (const key of [upstream, parts.slice(0, 2).join("."), parts[0]]) {
      if (!(key in aliases)) aliases[key] = v
    }
  }
  return { versions, aliases }
}
