const releases = "https://github.com/libexpat/libexpat/releases.atom"

export default async function resolve() {
  const response = await fetch(releases)
  if (!response.ok) throw new Error(`expat releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = [...new Set(Array.from(html.matchAll(/releases\/tag\/R_([0-9]+(?:_[0-9]+){1,2})"/g), m => m[1].split("_").join(".")))]
  return { versions: versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
