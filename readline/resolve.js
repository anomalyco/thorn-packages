export default async function resolve() {
  const response = await fetch("https://gnu.mirror.constant.com/readline/")
  if (!response.ok) throw new Error(`readline releases: HTTP ${response.status}`)
  const html = await response.text()
  const found = Array.from(html.matchAll(/readline-(\d+\.\d+(?:\.\d+)?)\.tar\.gz/g), m => m[1])
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
