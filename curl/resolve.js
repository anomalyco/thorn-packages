export default async function resolve() {
  const response = await fetch("https://curl.se/download/")
  if (!response.ok) throw new Error(`curl releases: HTTP ${response.status}`)
  const html = await response.text()
  const found = Array.from(html.matchAll(/curl-(\d+\.\d+\.\d+)\.tar\.xz/g), m => m[1])
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
