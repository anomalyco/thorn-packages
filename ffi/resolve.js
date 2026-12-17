const releases = "https://github.com/libffi/libffi/releases.atom"

export default async function resolve() {
  const response = await fetch(releases)
  if (!response.ok) throw new Error(`libffi releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = [...new Set(Array.from(html.matchAll(/releases\/tag\/v(\d+(?:\.\d+)+)"/g), m => m[1]))]
  return { versions: versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
