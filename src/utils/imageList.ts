export function normalizeImageList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => String(item).trim())
      .filter(Boolean)
  }

  if (typeof value !== "string") return []

  const trimmed = value.trim()
  if (!trimmed) return []

  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed)
      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => String(item).trim())
          .filter(Boolean)
      }
    } catch {
      // Fall through to newline-separated values.
    }
  }

  return trimmed
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean)
}
