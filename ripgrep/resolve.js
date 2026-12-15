import { githubReleases } from "../lib.js"

export default async function resolve() {
  const versions = await githubReleases("BurntSushi/ripgrep")
  return { versions: versions.filter(version => /^(15|16)\./.test(version)) }
}
