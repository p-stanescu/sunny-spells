import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ConstructionStatusCard } from '../ConstructionStatusCard.tsx';

vi.mock('../constructionStatusCard.css.ts', () => ({
  card: 'card',
  description: 'description',
  heading: 'heading',
  message: 'message',
}));

describe('ConstructionStatusCard', () => {
  it('renders an accessible under-construction status and message', () => {
    render(
      <ConstructionStatusCard
        heading="Under construction"
        description="We're still working on some great content for you, please check again later."
        icon={<span data-testid="under-construction-icon">!</span>}
      />,
    );

    const constructionStatus = screen.getByRole('status', {
      name: 'Under construction',
    });

    expect(constructionStatus).toBeDefined();
    expect(screen.getByTestId('under-construction-icon')).toBeDefined();
    expect(
      screen.getByRole('heading', { name: 'Under construction' }),
    ).toBeDefined();
    expect(
      screen.getByText(
        "We're still working on some great content for you, please check again later.",
      ),
    ).toBeDefined();
  });
});
