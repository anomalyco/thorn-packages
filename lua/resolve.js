export default async function resolve() {
  const response = await fetch("https://www.lua.org/ftp/")
  if (!response.ok) throw new Error(`Lua releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = [...new Set(Array.from(html.matchAll(/lua-(\d+(?:\.\d+)+)\.tar\.gz"/g), m => m[1]))]
  return { versions: versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
