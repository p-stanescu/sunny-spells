import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SectionIntro } from '../SectionIntro.tsx';

describe('SectionIntro', () => {
  it('renders its heading without optional content or an overlay', () => {
    const { container } = render(
      <SectionIntro heading="Forecast" headingClassName="heading" />,
    );

    expect(screen.getByRole('heading', { name: 'Forecast' })).toBeTruthy();
    expect(container.querySelector('header')?.getAttribute('class')).toBeNull();
    expect(container.querySelector('div')).toBeNull();
    expect(container.querySelector('img')).toBeNull();
  });

  it('renders optional content, overlay, and class names', () => {
    const { container } = render(
      <SectionIntro
        heading="Weather"
        overlaySrc="/cloud.svg"
        overlayAlt="Cloud"
        className="section"
        headingClassName="heading"
        contentClassName="content"
        overlayClassName="overlay"
      >
        <p>Today&apos;s forecast</p>
      </SectionIntro>,
    );

    expect(container.querySelector('header')?.className).toBe('section');
    expect(screen.getByRole('heading', { name: 'Weather' }).className).toBe(
      'heading',
    );
    expect(screen.getByText("Today's forecast").parentElement?.className).toBe(
      'content',
    );
    expect(screen.getByRole('img', { name: 'Cloud' }).className).toBe(
      'overlay',
    );
  });
});
