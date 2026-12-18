// [ERR-INT-09] Integration Error: Cache writer stores String(obj) ('[object Object]') while reader calls JSON.parse
export function writeBrokenCacheEntry(store: Map<string, string>, key: string, value: Record<string, unknown>) {
  store.set(key, String(value));
}

export function readCacheEntry(store: Map<string, string>, key: string): unknown {
  const raw = store.get(key);
  if (!raw) return null;
  return JSON.parse(raw);
}
