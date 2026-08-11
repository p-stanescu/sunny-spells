import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../searchField.css.ts', () => ({
  field: 'field',
  input: 'input',
  label: 'label',
}));

import { SearchField } from '../SearchField.tsx';

describe('SearchField', () => {
  it('renders a labelled controlled search input and reports edits', () => {
    const handleChange = vi.fn();

    render(
      <SearchField
        label="Search parks"
        placeholder="Search national parks"
        value="lake"
        onChange={handleChange}
      />,
    );

    const searchInput = screen.getByRole('searchbox', {
      name: 'Search parks',
    });

    expect(searchInput.getAttribute('placeholder')).toBe(
      'Search national parks',
    );
    expect((searchInput as HTMLInputElement).value).toBe('lake');
    expect(searchInput.getAttribute('autocomplete')).toBe('off');

    fireEvent.change(searchInput, { target: { value: 'moor' } });

    expect(handleChange).toHaveBeenCalledExactlyOnceWith('moor');
  });
});
