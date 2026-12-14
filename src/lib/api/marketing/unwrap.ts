/** Unwrap list GET bodies per contract `list_unwrap_key` (with `items` fallback). */
export function unwrapList<T>(
  payload: object | null | undefined,
  listUnwrapKey: string,
): T[] {
  if (!payload) return []
  const record = payload as Record<string, unknown>
  const primary = record[listUnwrapKey]
  if (Array.isArray(primary)) return primary as T[]
  const items = record.items
  if (Array.isArray(items)) return items as T[]
  return []
}