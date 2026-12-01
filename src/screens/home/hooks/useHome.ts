import { TODAY, useRenungan } from "@/shared/hooks/useRenungan";

export function useHome() {
  const renungan = useRenungan(TODAY);
  return {
    renungan,
    // The spinner is for pull-to-refresh only, not the first load.
    isRefreshing: renungan.isLoading && renungan.data !== undefined,
    refresh: renungan.reload,
  };
}
