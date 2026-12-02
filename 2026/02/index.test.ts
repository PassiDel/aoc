import { describe, expect, it } from 'bun:test';
import { solveFirst, solveSecond } from './index.ts';

describe('2026-02', () => {
  it('first', () => {
    expect(solveFirst(`obbvb`)).toBe(16);
    expect(solveFirst(`roygbv`)).toBe(11);
    expect(solveFirst(`vbgyor`)).toBe(30);
    expect(solveFirst(`vvvvvv`)).toBe(35);
  });
  it('second', () => {
    expect(solveSecond(`rybryb`)).toBe(32);
    expect(solveSecond(`vrvbvg`)).toBe(33);
    expect(solveSecond(`groovyyoyo`)).toBe(55);
    expect(solveSecond(`roygbvroygbvroygbv`)).toBe(103);
  });
});
