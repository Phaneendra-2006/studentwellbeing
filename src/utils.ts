export function createComplaintReference(date = new Date()): string {
  const stamp = `${String(date.getFullYear()).slice(-2)}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
  const token = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SW-${stamp}-${token}`;
}
export function loadState<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(`studentwell:${key}`); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; }
}
export function saveState<T>(key: string, value: T) { localStorage.setItem(`studentwell:${key}`, JSON.stringify(value)); }
export function uid(prefix: string) { return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`; }
