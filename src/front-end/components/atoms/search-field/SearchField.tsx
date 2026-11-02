import { useId, type ChangeEvent, type ReactNode } from 'react';

import * as styles from './searchField.css.ts';

type SearchFieldProps = Readonly<{
  label: string;
  placeholder: string;
  value: string;
  onSearchQueryChange: (query: string) => void;
}>;

export function SearchField({
  label,
  placeholder,
  value,
  onSearchQueryChange,
}: SearchFieldProps): ReactNode {
  const inputId = useId();

  function handleSearchQueryChange(event: ChangeEvent<HTMLInputElement>): void {
    onSearchQueryChange(event.target.value);
  }

  return (
    <search aria-label={label}>
      <label className={styles.label} htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        className={styles.input}
        type="search"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={handleSearchQueryChange}
      />
    </search>
  );
}
