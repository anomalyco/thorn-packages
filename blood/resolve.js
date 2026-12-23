import seeds from "../blood-bin/resolve.js"

// Every public Blood release can build from source seeded by its release binary.
export default async function resolve() {
  return seeds()
}
