import '@testing-library/jest-dom/vitest';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import locationServicesDisabledIcon from '../../../../assets/icons/location-services-disabled.svg';
import { StatusCard } from '../StatusCard.tsx';

describe('StatusCard', () => {
  const className = 'nearbyParks';

  const loadingHeading = 'Loading nearby parks';

  const loadingDescription = 'Fetching the latest park conditions.';

  it('presents loading as a live status with a decorative spinner', () => {
    render(
      <StatusCard
        statusType="loading"
        className={className}
        heading={loadingHeading}
        description={loadingDescription}
      />,
    );

    const actualLoadingStatus = screen.getByRole('status', {
      name: loadingHeading,
    });

    expect(actualLoadingStatus).not.toHaveAttribute('aria-busy', 'true');
    expect(
      within(actualLoadingStatus).getByRole('heading', {
        name: loadingHeading,
      }),
    ).toBeInTheDocument();
    expect(actualLoadingStatus).toHaveTextContent(loadingDescription);
    expect(
      actualLoadingStatus.querySelector('[aria-hidden="true"]'),
    ).toBeInTheDocument();
  });

  it('replaces loading with an error alert and the supplied recovery guidance', () => {
    const errorHeading = 'Nearby parks are unavailable';

    const errorDescription = 'Please try again shortly.';

    const { rerender } = render(
      <StatusCard
        statusType="loading"
        className={className}
        heading={loadingHeading}
        description={loadingDescription}
      />,
    );

    rerender(
      <StatusCard
        statusType="error"
        className={className}
        heading={errorHeading}
        description={errorDescription}
      />,
    );

    const actualErrorAlert = screen.getByRole('alert', { name: errorHeading });

    expect(actualErrorAlert).not.toHaveAttribute('aria-busy');
    expect(actualErrorAlert).not.toHaveAttribute('aria-live', 'polite');
    expect(
      within(actualErrorAlert).getByRole('heading', { name: errorHeading }),
    ).toBeInTheDocument();
    expect(actualErrorAlert).toHaveTextContent(errorDescription);
    expect(within(actualErrorAlert).getByText('!')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.queryByText(loadingDescription)).not.toBeInTheDocument();
  });

  it('presents a location error alert with the location-services-disabled icon', () => {
    render(
      <StatusCard
        statusType="location-error"
        className={className}
        heading="Location is unavailable"
        description="Your device could not provide its current location."
      />,
    );

    const actualErrorAlert = screen.getByRole('alert', {
      name: 'Location is unavailable',
    });

    expect(within(actualErrorAlert).getByAltText('')).toHaveAttribute(
      'src',
      locationServicesDisabledIcon,
    );
    expect(within(actualErrorAlert).queryByText('!')).not.toBeInTheDocument();
  });
});
