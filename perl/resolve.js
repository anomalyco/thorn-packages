export default async function resolve() {
  const response = await fetch("https://www.cpan.org/src/5.0/")
  if (!response.ok) throw new Error(`perl releases: HTTP ${response.status}`)
  const html = await response.text()
  const found = Array.from(html.matchAll(/perl-(5\.\d*[02468]\.\d+)\.tar\.xz/g), m => m[1])
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
