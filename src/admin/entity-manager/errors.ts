export function getEntityErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (error instanceof Error) return error.message

  if (typeof error !== "object" || error === null) return fallback

  const fields = error as Record<string, unknown>
  const message =
    typeof fields.message === "string" ? fields.message : ""
  const code = typeof fields.code === "string" ? fields.code : ""
  const details = typeof fields.details === "string" ? fields.details : ""
  const hint = typeof fields.hint === "string" ? fields.hint : ""

  const isMissingProjectDate =
    (code === "42703" || code === "PGRST204") &&
    /\bprojects\b/i.test(message) &&
    /\bdate\b/i.test(message)

  if (isMissingProjectDate) {
    return "Kolom projects.date belum ada atau cache Supabase belum diperbarui. Jalankan SQL: ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS date text; NOTIFY pgrst, 'reload schema';"
  }

  if (!message) return fallback

  return [
    message,
    code ? `(kode ${code})` : "",
    details ? `Detail: ${details}` : "",
    hint ? `Petunjuk: ${hint}` : "",
  ]
    .filter(Boolean)
    .join(" ")
}
