export default async function resolve() {
  const response = await fetch("https://download.samba.org/pub/rsync/src/")
  if (!response.ok) throw new Error(`rsync releases: HTTP ${response.status}`)
  const html = await response.text()
  const found = Array.from(html.matchAll(/rsync-(\d+\.\d+\.\d+)\.tar\.gz/g), m => m[1])
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
