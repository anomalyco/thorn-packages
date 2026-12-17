export default async function resolve() {
  const response = await fetch("https://snapshot.debian.org/archive/debian/?year=2026&month=12")
  if (!response.ok) throw new Error(`gxx-bootstrap releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = Array.from(new Set(Array.from(html.matchAll(/(\d{8}T\d{6}Z)/g), match => match[1])))
  versions.sort((a, b) => b.localeCompare(a))
  const aliases = {}
  if (versions.length) aliases.latest = versions[0]
  return { versions, aliases }
}
