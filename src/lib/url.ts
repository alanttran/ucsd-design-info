const BASE = import.meta.env.BASE_URL;

/**
 * Build an internal link that survives the GitHub Pages `base` path.
 * Never write a bare "/tracks/..." in a template — it 404s in production.
 */
export function href(path: string): string {
  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
  const p = path.startsWith('/') ? path : `/${path}`;
  return p === '/' ? base || '/' : `${base}${p}`;
}

/** Content is considered stale this many months after its last review. */
export const STALE_AFTER_MONTHS = 6;

export function monthsSince(date: Date, now: Date = new Date()): number {
  return (
    (now.getFullYear() - date.getFullYear()) * 12 +
    (now.getMonth() - date.getMonth())
  );
}

export function isStale(lastReviewed: Date, now: Date = new Date()): boolean {
  return monthsSince(lastReviewed, now) >= STALE_AFTER_MONTHS;
}

export function formatReviewed(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
