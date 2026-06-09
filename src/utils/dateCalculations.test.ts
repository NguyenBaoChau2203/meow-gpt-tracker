import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import { getProgressPercent, getRemainingSeconds, stableHash } from './dateCalculations';

describe('stableHash', () => {
  it('returns a consistent positive integer for the same string', () => {
    const hash1 = stableHash('meow@gmail.com');
    const hash2 = stableHash('meow@gmail.com');
    expect(hash1).toBe(hash2);
    expect(hash1).toBeGreaterThanOrEqual(0);
  });

  it('returns different hashes for different strings', () => {
    const hash1 = stableHash('user1@test.com');
    const hash2 = stableHash('user2@test.com');
    expect(hash1).not.toBe(hash2);
  });

  it('handles empty strings', () => {
    expect(stableHash('')).toBe(0);
  });
});

describe('Date Calculations', () => {
  // Mock Date.now to have predictable tests
  const MOCK_NOW = new Date('2026-06-10T12:00:00Z').getTime();

  beforeAll(() => {
    vi.useFakeTimers();
    vi.setSystemTime(MOCK_NOW);
  });

  afterAll(() => {
    vi.useRealTimers();
  });

  describe('getProgressPercent', () => {
    it('returns 0 when current time is before or equal to added time', () => {
      const addedAt = new Date('2026-06-10T12:00:00Z').toISOString();
      const resetTime = new Date('2026-06-10T15:00:00Z').toISOString();
      expect(getProgressPercent(addedAt, resetTime)).toBe(0);

      const addedAtFuture = new Date('2026-06-10T13:00:00Z').toISOString();
      expect(getProgressPercent(addedAtFuture, resetTime)).toBe(0);
    });

    it('returns 100 when current time is past reset time', () => {
      const addedAt = new Date('2026-06-10T08:00:00Z').toISOString();
      const resetTime = new Date('2026-06-10T11:00:00Z').toISOString();
      expect(getProgressPercent(addedAt, resetTime)).toBe(100);
    });

    it('calculates the correct percentage during the active window', () => {
      // 1 hour elapsed out of 4 hours total = 25%
      const addedAt = new Date('2026-06-10T11:00:00Z').toISOString();
      const resetTime = new Date('2026-06-10T15:00:00Z').toISOString();
      expect(getProgressPercent(addedAt, resetTime)).toBe(25);

      // 2 hours elapsed out of 4 hours total = 50%
      const addedAt2 = new Date('2026-06-10T10:00:00Z').toISOString();
      const resetTime2 = new Date('2026-06-10T14:00:00Z').toISOString();
      expect(getProgressPercent(addedAt2, resetTime2)).toBe(50);
    });
  });

  describe('getRemainingSeconds', () => {
    it('calculates exact seconds remaining in the future', () => {
      // 1 hour in the future = 3600 seconds
      const resetTime = new Date('2026-06-10T13:00:00Z').toISOString();
      expect(getRemainingSeconds(resetTime)).toBe(3600);
    });

    it('returns 0 if the reset time has already passed', () => {
      const resetTime = new Date('2026-06-10T11:00:00Z').toISOString();
      expect(getRemainingSeconds(resetTime)).toBe(0);
    });
  });
});
