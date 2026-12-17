export default async function resolve() {
  const response = await fetch("https://www.python.org/ftp/python/")
  if (!response.ok) throw new Error(`Python releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = Array.from(html.matchAll(/href="(3\.13\.\d+)\/"/g), m => m[1])
    .filter((v, i, all) => all.indexOf(v) === i)
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
