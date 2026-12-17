export default async function resolve() {
  const response = await fetch("https://gnu.mirror.constant.com/tar/")
  if (!response.ok) throw new Error(`tar releases: HTTP ${response.status}`)
  const html = await response.text()
  const found = Array.from(html.matchAll(/tar-(\d+(?:\.\d+)*)\.tar\.(?:xz|gz)/g), m => m[1])
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
