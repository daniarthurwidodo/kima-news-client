import { useEffect, useState } from "react";

export const SEARCH_DEBOUNCE_MS = 300;

// The value the list filters on: the typed text, trimmed, once typing pauses.
export function useDebouncedSearch(search: string): string {
  const [query, setQuery] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => setQuery(search.trim()), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search]);

  return query;
}
