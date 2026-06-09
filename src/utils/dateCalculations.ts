/**
 * Computes progress percentage between added time and reset time.
 * Returns a value between 0 and 100.
 */
export function getProgressPercent(addedAtStr: string, resetTimeStr: string): number {
  const added = new Date(addedAtStr).getTime();
  const reset = new Date(resetTimeStr).getTime();
  const now = Date.now();

  if (now >= reset) return 100;
  if (now <= added) return 0;

  // Use milliseconds for higher precision
  return Math.min(100, Math.max(0, ((now - added) / (reset - added)) * 100));
}

/**
 * Computes remaining seconds from now to the reset time.
 */
export function getRemainingSeconds(resetTimeStr: string): number {
  const reset = new Date(resetTimeStr).getTime();
  const now = Date.now();
  return Math.max(0, Math.floor((reset - now) / 1000));
}

/**
 * Generates a stable integer hash for a given string.
 * Useful for deterministic UI assignments (colors, avatars, etc.)
 */
export function stableHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i); // hash * 31 + char
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
}
