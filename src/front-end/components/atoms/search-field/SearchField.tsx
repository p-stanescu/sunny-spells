import { useId, type ChangeEvent, type ReactNode } from 'react';

import * as styles from './searchField.css.ts';

type SearchFieldProps = Readonly<{
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}>;

export function SearchField({
  label,
  placeholder,
  value,
  onChange,
}: SearchFieldProps): ReactNode {
  const inputId = useId();

  function handleChange(event: ChangeEvent<HTMLInputElement>): void {
    onChange(event.target.value);
  }

  return (
    <search className={styles.field} aria-label={label}>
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
        onChange={handleChange}
      />
    </search>
  );
}
