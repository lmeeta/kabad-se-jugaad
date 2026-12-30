export type QueuedLogEntry<T> = {
  queueId: string;
  queuedAt: string;
  payload: T;
};

/** Reads all pending offline log entries for a given localStorage key. */
export function readOfflineQueue<T>(storageKey: string): QueuedLogEntry<T>[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as QueuedLogEntry<T>[]) : [];
  } catch {
    return [];
  }
}

/** Appends a failed/offline log payload into localStorage and returns the updated queue. */
export function pushOfflineQueue<T>(storageKey: string, payload: T): QueuedLogEntry<T>[] {
  const existing = readOfflineQueue<T>(storageKey);
  const queueId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const next: QueuedLogEntry<T>[] = [
    ...existing,
    { queueId, queuedAt: new Date().toISOString(), payload },
  ];
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors cleanly on restricted devices
  }
  return next;
}

/** Removes one queued offline entry by queueId from localStorage and returns remaining items. */
export function removeOfflineQueueItem<T>(
  storageKey: string,
  queueId: string,
): QueuedLogEntry<T>[] {
  const next = readOfflineQueue<T>(storageKey).filter((entry) => entry.queueId !== queueId);
  try {
    if (next.length === 0) {
      window.localStorage.removeItem(storageKey);
    } else {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    }
  } catch {
    // Ignore storage access errors cleanly
  }
  return next;
}
