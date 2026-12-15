// A short request can use this line's default. Never substitute a different patch.
export default function release(request, fallback) {
  if (!request || fallback.startsWith(request + ".")) return fallback
  if (!/^\d+(\.\d+)+$/.test(request) || request.split(".").length !== fallback.split(".").length) {
    throw new Error("specify a full version for " + request)
  }
  return request
}
