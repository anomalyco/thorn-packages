export default async function resolve() {
  const response = await fetch("https://www.python.org/ftp/python/")
  if (!response.ok) throw new Error(`Python releases: HTTP ${response.status}`)
  const html = await response.text()
  return { versions: Array.from(html.matchAll(/href="(3\.13\.\d+)\/"/g), m => m[1]) }
}
