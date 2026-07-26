import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { createMapPageContainer } from '../../containers/createMapPageContainer.ts';

vi.mock('../../containers/mapPageContainer.css.ts', () => ({
  page: 'page',
}));

describe('MapPageContainer', () => {
  it('renders the map container inside the map page layout', () => {
    const MapContainer = vi.fn(() => <div>Map container</div>);

    const MapPageContainer = createMapPageContainer({
      MapContainer,
    });

    render(<MapPageContainer />);

    const mapPage = screen.getByRole('main');

    const mapContainer = screen.getByText('Map container');

    const mapPageContainsMapContainer = mapPage.contains(mapContainer);

    expect(MapContainer).toHaveBeenCalledOnce();
    expect(mapPageContainsMapContainer).toBe(true);
  });
});
