import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ErrorStatusCard } from '../ErrorStatusCard.tsx';

vi.mock('../errorStatusCard.css.ts', () => ({
  card: 'card',
  description: 'description',
  heading: 'heading',
  message: 'message',
}));

describe('ErrorStatusCard', () => {
  it('renders an accessible error alert and recovery guidance', () => {
    render(
      <ErrorStatusCard
        className="nearbyParks"
        heading="Nearby park information is unavailable"
        description="We couldn't load the latest park conditions. Please try again shortly."
      >
        <span data-testid="error-icon">!</span>
      </ErrorStatusCard>,
    );

    const errorCard = screen.getByRole('alert', {
      name: 'Nearby park information is unavailable',
    });

    expect(errorCard).toBeDefined();
    expect(screen.getByTestId('error-icon')).toBeDefined();
    expect(
      screen.getByRole('heading', {
        name: 'Nearby park information is unavailable',
      }),
    ).toBeDefined();
    expect(
      screen.getByText(
        "We couldn't load the latest park conditions. Please try again shortly.",
      ),
    ).toBeDefined();
  });
});
