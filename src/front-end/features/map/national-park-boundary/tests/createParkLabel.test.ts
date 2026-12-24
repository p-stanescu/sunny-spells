import { describe, expect, it } from 'vitest';
import { createParkLabel } from '../createParkLabel.ts';

describe('createParkLabel', () => {
  it('uses the park name as the default map label', () => {
    const point = createParkLabel('broads', [1.614296, 52.602946], 9);

    expect(point.properties.label).toBe('The Broads');
  });

  it('keeps the park name when the label spans two lines', () => {
    const point = createParkLabel(
      'northYorkMoors',
      [-0.863521, 54.405614],
      6.75,
      'North York\nMoors',
    );

    expect(point.properties.name).toBe('North York Moors');
    expect(point.properties.label).toBe('North York\nMoors');
  });
});
