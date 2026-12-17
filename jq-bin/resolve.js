const releases = "https://github.com/jqlang/jq/releases.atom"

export default async function resolve() {
  const response = await fetch(releases)
  if (!response.ok) throw new Error(`jq releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = [...new Set(Array.from(html.matchAll(/releases\/tag\/jq-(\d+(?:\.\d+)+)"/g), m => m[1]))]
  return { versions: versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
