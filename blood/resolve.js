import seeds from "../blood-bin/resolve.js"

// A release builds from source with the previous patch release as its seed,
// so list only releases whose seed archive exists.
export default async function resolve() {
  const { versions } = await seeds()
  const available = new Set(versions)
  const previous = v => {
    const [major, minor, patch] = v.split(".").map(Number)
    return `${major}.${minor}.${patch - 1}`
  }
  return { versions: versions.filter(v => available.has(previous(v))) }
}