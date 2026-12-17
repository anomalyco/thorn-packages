export default async function resolve() {
  const response = await fetch("https://astron.com/pub/file/")
  if (!response.ok) throw new Error(`file releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = Array.from(new Set(Array.from(html.matchAll(/file-(\d+(?:\.\d+)+)\.tar\.gz/g), m => m[1])))
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
