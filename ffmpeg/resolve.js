export default async function resolve() {
  const response = await fetch("https://ffmpeg.org/releases/")
  if (!response.ok) throw new Error(`ffmpeg releases: HTTP ${response.status}`)
  const html = await response.text()
  const versions = Array.from(new Set(Array.from(
    html.matchAll(/href="ffmpeg-(\d+(?:\.\d+)+)\.tar\.xz"/g), m => m[1],
  )))
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
