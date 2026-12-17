export default async function resolve() {
  const response = await fetch("https://sourceware.org/pub/bzip2/")
  if (!response.ok) throw new Error(`compression releases: HTTP ${response.status}`)
  const html = await response.text()
  const found = Array.from(html.matchAll(/bzip2-(\d+\.\d+\.\d+)\.tar\.gz/g), m => m[1])
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
