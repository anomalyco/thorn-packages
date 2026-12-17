export default async function resolve() {
  const response = await fetch("https://download.redis.io/releases/")
  if (!response.ok) throw new Error(`Redis releases: HTTP ${response.status}`)
  const html = await response.text()
  const found = Array.from(html.matchAll(/href="redis-(\d+\.\d+\.\d+)\.tar\.gz"/g), m => m[1])
  const versions = [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
