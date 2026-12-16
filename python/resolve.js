import checksums from "./checksums.js"

export default async function resolve() {
  return { versions: Object.keys(checksums) }
}
