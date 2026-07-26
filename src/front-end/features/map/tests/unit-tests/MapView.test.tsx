import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { MapView } from '../../map-runtime/presentation/MapView.tsx';

vi.mock('../../map-runtime/presentation/mapView.css.ts', () => ({
  map: 'map',
}));

describe('MapView', () => {
  it('renders the accessible map element and attaches the supplied ref', () => {
    const mapContainerRef = createRef<HTMLDivElement>();

    render(
      <MapView
        mapAriaLabel="Interactive map of UK national parks"
        mapContainerRef={mapContainerRef}
      />,
    );

    const mapElement = screen.getByLabelText(
      'Interactive map of UK national parks',
    );

    expect(mapElement).toBe(mapContainerRef.current);
    expect(mapElement.className).not.toBe('');
  });
});
