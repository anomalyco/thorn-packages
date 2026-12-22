import { mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises"

// Fixed releases carry the pin in the recipe. Read it as data, without loading
// a build script or keeping a second inventory of versions by hand.
async function fixed(name, files, pkg) {
  const recipes = files.filter(file => file.endsWith(".js"))
  const versions = []
  for (const recipe of recipes) {
    const code = await readFile(`${name}/${recipe}`, "utf8")
    const exported = code.slice(code.lastIndexOf("export default"))
    const match = exported.match(/^\s*version:\s*["']([^"']+)["']/m) ??
      code.match(/^const version = ["']([^"']+)["']/m)
    if (!match) throw new Error(`expected a literal version or resolve.js for ${name}/${recipe}`)
    versions.push(match[1])
  }
  if (!versions.length && pkg.delegate !== undefined) {
    if (!pkg.delegate || typeof pkg.delegate !== "object" || Array.isArray(pkg.delegate)) {
      throw new Error(`invalid delegation in ${name}/package.json`)
    }
    // Exact release delegations already contain the entire version inventory.
    // Leave patterns and floating refs to the normal delegation selector.
    const selectors = Object.keys(pkg.delegate)
    if (!selectors.every(s => /^\d+\.\d+\.\d+$/.test(s))) return
    versions.push(...selectors)
  }
  return { versions, fixed: true }
}

const valid = s => typeof s === "string" && /^[A-Za-z0-9][A-Za-z0-9._+-]*$/.test(s) && !s.includes("..")
function validate(name, result) {
  const seen = new Set()
  for (const item of result.versions) {
    const version = typeof item === "string" ? item : item.version
    if (!valid(version) || seen.has(version)) throw new Error(`invalid or duplicate ${name}@${version}`)
    seen.add(version)
  }
  if (!seen.size) throw new Error(`empty index for ${name}`)
  for (const [alias, version] of Object.entries(result.aliases ?? {})) {
    if (!valid(alias) || seen.has(alias) || !seen.has(version)) throw new Error(`invalid ${name} alias ${alias}`)
  }
}

// A literal URL pins a checksum. A URL built from the requested version may
// rely on upstream's checksum file or on the digest Thorn records in the
// consumer's thorn.lock, so any version can be installed. Supported platforms
// are declared in package.json, so recipes don't throw their own guards.
async function lint(name, files) {
  for (const recipe of files.filter(file => file.endsWith(".js") && file !== "resolve.js")) {
    const code = await readFile(`${name}/${recipe}`, "utf8")
    const literal = [...code.matchAll(/\b(?:url|source):\s*(["'`])(https:[^"'`]*)\1/g)].filter(m => !m[2].includes("${"))
    const pins = code.match(/\b(sha256|checksums):/g)?.length ?? 0
    if (literal.length > pins) throw new Error(`${name}/${recipe} has a literal URL source without a pinned checksum`)
  }
}

const builds = ["source", "binary", "bootstrap", "source on Linux, binary on Apple Silicon"]
const knownPlatforms = ["linux-amd64", "linux-arm64", "darwin-arm64", "windows-amd64"]
function metadata(name, pkg) {
  if (!builds.includes(pkg.build)) throw new Error(`missing or invalid build method for ${name}`)
  for (const key of ["description", "homepage", "license"]) {
    if (typeof pkg[key] !== "string" || !pkg[key]) throw new Error(`missing ${key} in ${name}/package.json`)
  }
  if (!pkg.homepage.startsWith("https://")) throw new Error(`invalid homepage for ${name}`)
  if (pkg.platforms !== undefined) {
    if (!Array.isArray(pkg.platforms) || pkg.platforms.length === 0) throw new Error(`platforms in ${name}/package.json must be a non-empty array`)
    const seen = new Set()
    for (const platform of pkg.platforms) {
      if (typeof platform !== "string" || !knownPlatforms.includes(platform)) throw new Error(`invalid platform ${platform} in ${name}/package.json`)
      if (seen.has(platform)) throw new Error(`duplicate platform ${platform} in ${name}/package.json`)
      seen.add(platform)
    }
  }
}

const [mode] = process.argv.slice(2)
if (mode && !["--offline", "--check"].includes(mode)) throw new Error("usage: ./registry index [--offline | --check]")
const dir = `.index.tmp-${process.pid}`
await mkdir(dir)
try {
  let count = 0
  for (const folder of await readdir(".", { withFileTypes: true })) {
    if (!folder.isDirectory() || folder.name.startsWith(".")) continue
    const name = folder.name
    const files = await readdir(name)
    const pkg = JSON.parse(await readFile(`${name}/package.json`, "utf8"))
    metadata(name, pkg)
    await lint(name, files)
    const path = `.index/${name}.json`
    let result
    if (files.includes("resolve.js")) {
      // Resolvers may contact upstream, so --offline and --check only re-validate their snapshots.
      if (mode) result = JSON.parse(await readFile(path, "utf8"))
      else {
        const { default: resolve } = await import(`./${name}/resolve.js`)
        result = await resolve()
      }
    } else result = await fixed(name, files, pkg)
    if (!result) continue
    validate(name, result)
    const data = JSON.stringify(result) + "\n"
    if (mode === "--check" && data !== await readFile(path, "utf8")) throw new Error(`stale index for ${name}`)
    await writeFile(`${dir}/${name}.json`, data)
    count++
  }
  const current = await readdir(dir)
  await mkdir(".index", { recursive: true })
  for (const file of await readdir(".index")) {
    if (!file.endsWith(".json") || current.includes(file)) continue
    if (mode === "--check") throw new Error(`stale index: ${file}`)
    await rm(`.index/${file}`)
  }
  if (mode !== "--check") {
    for (const file of current) await rename(`${dir}/${file}`, `.index/${file}`)
  }
  console.log(`${count} package indexes ${mode === "--check" ? "verified" : "generated"}`)
} finally {
  await rm(dir, { recursive: true, force: true })
}
