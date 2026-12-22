import type { ReactNode } from 'react';

import type { SearchFieldProps } from './types/searchFieldTypes.ts';

import * as styles from './searchField.css.ts';

export function SearchField({
  label,
  placeholder,
  value,
  onSearchQueryChange,
}: SearchFieldProps): ReactNode {
  return (
    <search aria-label={label}>
      <input
        aria-label={label}
        className={styles.input}
        type="search"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(event) => onSearchQueryChange(event.target.value)}
      />
    </search>
  );
}
