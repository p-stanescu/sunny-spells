import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { LoadingStatusCard } from '../LoadingStatusCard.tsx';

vi.mock('../loadingStatusCard.css.ts', () => ({
  card: 'card',
  description: 'description',
  heading: 'heading',
  message: 'message',
}));

vi.mock('../../../atoms/loading-spinner/loadingSpinner.css.ts', () => ({
  spinner: 'spinner',
}));

describe('LoadingStatusCard', () => {
  it('presents the loading operation as an accessible live status', () => {
    const { container } = render(
      <LoadingStatusCard
        className="nearbyParks"
        heading="Loading nearby parks"
        description="Fetching the latest conditions from the park service."
      />,
    );

    const loadingStatus = screen.getByRole('status', {
      name: 'Loading nearby parks',
    });

    expect(loadingStatus.getAttribute('aria-live')).toBe('polite');
    expect(loadingStatus.getAttribute('aria-busy')).toBe('true');
    expect(
      screen.getByRole('heading', { name: 'Loading nearby parks' }),
    ).toBeDefined();
    expect(
      screen.getByText('Fetching the latest conditions from the park service.'),
    ).toBeDefined();
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });
});
