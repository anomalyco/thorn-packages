export default async function resolve() {
  const response = await fetch("https://gnu.mirror.constant.com/ncurses/")
  if (!response.ok) throw new Error(`ncurses releases: HTTP ${response.status}`)
  const html = await response.text()
  const found = Array.from(html.matchAll(/ncurses-(\d+\.\d+(?:\.\d+)?)\.tar\.gz/g), m => m[1])
  return { versions: [...new Set(found)].sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
