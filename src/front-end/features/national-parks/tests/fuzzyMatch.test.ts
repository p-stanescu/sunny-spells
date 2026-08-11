import { describe, expect, it } from 'vitest';

import { fuzzyMatch } from '../fuzzyMatch.ts';

describe('fuzzyMatch', () => {
  it('matches an empty or whitespace-only search', () => {
    expect(fuzzyMatch('', 'Lake District')).toBe(true);
    expect(fuzzyMatch('   ', 'Lake District')).toBe(true);
  });

  it('matches case-insensitive phrases, punctuation and partial words', () => {
    expect(fuzzyMatch('LAKE district', 'The Lake District')).toBe(true);
    expect(fuzzyMatch('north-york', 'North York Moors')).toBe(true);
    expect(fuzzyMatch('moor', 'Open moorland and wooded valleys')).toBe(true);
    expect(fuzzyMatch('yor moor', 'North York Moors')).toBe(true);
  });

  it('matches multi-word searches with a single typing error per word', () => {
    expect(fuzzyMatch('peek distrct', 'Peak District')).toBe(true);
    expect(fuzzyMatch('lakes', 'Lake')).toBe(true);
    expect(fuzzyMatch('lake', 'Lakes')).toBe(true);
  });

  it('normalises accented characters', () => {
    expect(fuzzyMatch('englands', 'England’s highest summits')).toBe(true);
  });

  it('does not use typo tolerance for short unrelated terms', () => {
    expect(fuzzyMatch('pak', 'Park')).toBe(false);
  });

  it('rejects words separated by more than one edit', () => {
    expect(fuzzyMatch('zzzz', 'Peak')).toBe(false);
    expect(fuzzyMatch('zzzzz', 'Peak')).toBe(false);
    expect(fuzzyMatch('zzzz', 'Peaks')).toBe(false);
    expect(fuzzyMatch('considerablylonger', 'Peak')).toBe(false);
  });
});
