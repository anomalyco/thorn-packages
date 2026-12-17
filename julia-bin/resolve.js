export default async function resolve() {
  const response = await fetch("https://julialang-s3.julialang.org/bin/versions.json")
  if (!response.ok) throw new Error(`julia releases: HTTP ${response.status}`)
  const index = await response.json()
  const versions = Object.entries(index)
    .filter(([, release]) => release.stable && release.files?.some(file => file.os === "linux" && file.arch === "x86_64" && file.extension === "tar.gz"))
    .map(([version]) => version)
  versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
  return { versions }
}
