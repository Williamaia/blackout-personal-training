const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string) {
  return UUID_RE.test(value);
}

export function ensureUuid(id: string, map: Map<string, string>) {
  if (isUuid(id)) return id;
  const existing = map.get(id);
  if (existing) return existing;
  const next = crypto.randomUUID();
  map.set(id, next);
  return next;
}
