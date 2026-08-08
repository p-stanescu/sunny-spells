import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { BannerContainer } from '../BannerContainer.tsx';

vi.mock('../bannerContainer.css.ts', () => ({
  bannerContainer: 'banner-container',
}));

describe('BannerContainer', () => {
  it('renders banner content inside its presentation container', () => {
    render(
      <BannerContainer>
        <img src="banner.webp" alt="Banner content" />
      </BannerContainer>,
    );

    const bannerContent = screen.getByRole('img', { name: 'Banner content' });

    expect(bannerContent.parentElement?.className).toBe('banner-container');
  });
});
