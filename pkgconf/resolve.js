export default async function resolve() {
  const response = await fetch("https://distfiles.ariadne.space/pkgconf/")
  if (!response.ok) throw new Error(`pkgconf releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = [...new Set(Array.from(html.matchAll(/pkgconf-(\d+(?:\.\d+)+)\.tar\.xz"/g), m => m[1]))]
  return { versions: versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
