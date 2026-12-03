const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** Returns true when value matches the RFC 4122 UUID format expected by the backend. */
export function isValidUuid(value: string | undefined | null): value is string {
  return typeof value === 'string' && UUID_RE.test(value);
}