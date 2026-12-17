export default async function resolve() {
  const response = await fetch("https://gnu.mirror.constant.com/bison/")
  if (!response.ok) throw new Error(`bison releases: HTTP ${response.status}`)
  const html = await response.text()
  const found = Array.from(html.matchAll(/bison-(\d+(?:\.\d+)*)\.tar\.xz/g), m => m[1])
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
