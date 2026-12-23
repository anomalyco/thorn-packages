export default async function resolve() {
  // A pinned Debian bootstrap seed: the recipe fixes the bookworm libxcrypt
  // packages from one snapshot, so there is a single installable version.
  return { versions: ["4.4.33"], aliases: { latest: "4.4.33" } }
}
