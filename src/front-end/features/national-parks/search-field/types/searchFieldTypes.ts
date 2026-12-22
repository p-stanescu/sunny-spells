export type SearchFieldProps = Readonly<{
  label: string;
  placeholder: string;
  value: string;
  onSearchQueryChange: (query: string) => void;
}>;
