export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function displayKey(item: Record<string, unknown>) {
  return item.metricValue ?? item.key ?? item.orderKey ?? item.value;
}

function restoreItems(defaults: Record<string, unknown>[], saved: unknown[]) {
  const byKey = new Map(saved.filter(isRecord).map((item) => [displayKey(item), item]));
  return defaults.map((item) => {
    const previous = byKey.get(displayKey(item));
    if (!previous) return item;
    const restored = { ...item };
    for (const field of ['enabled', 'hidden', 'color']) {
      if (field in item && typeof previous[field] === typeof item[field]) restored[field] = previous[field];
    }
    return restored;
  });
}

// The current definitions own membership, labels and order. Storage owns the user's display choices.
export function restoreDisplaySettings(defaults: unknown, saved: unknown): unknown {
  if (Array.isArray(defaults) && Array.isArray(saved)) return restoreItems(defaults, saved);
  if (!isRecord(defaults) || !isRecord(saved)) return defaults;
  return Object.fromEntries(
    Object.entries(defaults).map(([key, value]) => [key, restoreDisplaySettings(value, saved[key])])
  );
}
