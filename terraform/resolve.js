export default async function resolve() {
  const response = await fetch("https://releases.hashicorp.com/terraform/index.json")
  if (!response.ok) throw new Error(`terraform releases: HTTP ${response.status}`)
  const { versions: releases } = await response.json()
  const versions = Object.keys(releases).filter(version =>
    /^\d+\.\d+\.\d+$/.test(version) &&
    releases[version].builds.some(build => build.os === "linux" && build.arch === "amd64"))
  return { versions: versions.sort((a, b) => b.localeCompare(a, "en", { numeric: true })) }
}
