import { getDurationTicks, reduceTicks } from './ticks';

describe('reduceTicks', () => {
  it('should return at most maxTicks ticks', () => {
    const ticks = Array.from({ length: 15 }, (_, i) => i);
    const result = reduceTicks(ticks, 8);
    expect(result.length).toBeLessThanOrEqual(8);
    expect(result).toEqual([0, 2, 4, 6, 8, 10, 12, 14]);
  });

  it('should return all ticks when length is at most maxTicks', () => {
    expect(reduceTicks([1, 2, 3], 5)).toEqual([1, 2, 3]);
  });
});

describe('getDurationTicks', () => {
  it('should return second ticks', () => {
    const result = getDurationTicks([0, 60], 7);
    expect(result).toEqual([0, 10, 20, 30, 40, 50, 60]);
  });

  it('should return hour ticks', () => {
    const result = getDurationTicks([0, 10000], 4);
    expect(result).toEqual([0, 3600, 7200]);
  });

  it('should return multi-day ticks', () => {
    const ONE_DAY = 60 * 60 * 24;
    const result = getDurationTicks([0, ONE_DAY * 10], 6);
    expect(result).toEqual([
      0,
      ONE_DAY * 2,
      ONE_DAY * 4,
      ONE_DAY * 6,
      ONE_DAY * 8,
      ONE_DAY * 10
    ]);
  });
});
