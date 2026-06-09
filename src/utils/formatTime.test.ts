import { describe, it, expect } from 'vitest';
import { formatTime } from './formatTime';

describe('formatTime', () => {
  it('formats exactly zero seconds to 00:00:00', () => {
    expect(formatTime(0)).toBe('00:00:00');
  });

  it('formats negative seconds to 00:00:00', () => {
    expect(formatTime(-10)).toBe('00:00:00');
    expect(formatTime(-3600)).toBe('00:00:00');
  });

  it('formats seconds less than a minute correctly', () => {
    expect(formatTime(45)).toBe('00:00:45');
    expect(formatTime(9)).toBe('00:00:09');
  });

  it('formats minutes correctly', () => {
    expect(formatTime(60)).toBe('00:01:00');
    expect(formatTime(65)).toBe('00:01:05');
    expect(formatTime(3599)).toBe('00:59:59');
  });

  it('formats hours correctly', () => {
    expect(formatTime(3600)).toBe('01:00:00');
    expect(formatTime(3665)).toBe('01:01:05');
    expect(formatTime(7200)).toBe('02:00:00');
  });

  it('formats very large values with zero padding', () => {
    // 10 hours, 10 minutes, 10 seconds = 36000 + 600 + 10 = 36610
    expect(formatTime(36610)).toBe('10:10:10');
  });
});
