import { fetchKomsels } from "@/screens/community/data/komselApi";
import type { Komsel } from "@/screens/community/models/komsel";
import { useRemoteData } from "@/shared/hooks/useRemoteData";

const KOMSELS_KEY = "komsels";

export function useKomsels(enabled = true) {
  return useRemoteData(KOMSELS_KEY, fetchKomsels, enabled);
}

// The list is small, so search runs on the device instead of the API.
export function filterKomsels(komsels: Komsel[], search: string): Komsel[] {
  const needle = search.trim().toLocaleLowerCase();
  if (!needle) return komsels;
  return komsels.filter((komsel) =>
    [komsel.name, komsel.location].some((text) => text.toLocaleLowerCase().includes(needle)),
  );
}
