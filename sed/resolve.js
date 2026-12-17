async function listing(name) {
  const response = await fetch(`https://gnu.mirror.constant.com/${name}/`)
  if (!response.ok) throw new Error(`${name} releases: HTTP ${response.status}`)
  const html = await response.text()
  return html
}
export default async function resolve() {
  const html = await listing("sed")
  const found = Array.from(html.matchAll(/sed-(\d+(?:\.\d+)*)\.tar\.xz/g), m => m[1])
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
