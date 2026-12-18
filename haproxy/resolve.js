export default async function resolve() {
  const index = await fetch("https://www.haproxy.org/download/")
  if (!index.ok) throw new Error(`HAProxy releases: HTTP ${index.status}`)
  const html = await index.text()
  const series = [...new Set(Array.from(html.matchAll(/href="(\d+\.\d+)\/"/g), m => m[1]))]
  const pages = await Promise.all(series.map(async branch => {
    const response = await fetch(`https://www.haproxy.org/download/${branch}/src/`)
    if (!response.ok) throw new Error(`HAProxy ${branch} releases: HTTP ${response.status}`)
    return await response.text()
  }))
  const found = pages.flatMap(text => Array.from(text.matchAll(/href="haproxy-(\d+\.\d+\.\d+)\.tar\.gz"/g), m => m[1]))
  const versions = [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
