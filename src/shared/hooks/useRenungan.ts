import { fetchRenungan, fetchRenunganDates, fetchTodayRenungan } from "@/shared/data/renunganApi";
import { useRemoteData } from "./useRemoteData";

export const TODAY = "today";

// `date` is "today" (decided by the server) or "YYYY-MM-DD". Data is null when that day has none.
export function useRenungan(date: string, enabled = true) {
  return useRemoteData(`renungan:${date}`, () => (date === TODAY ? fetchTodayRenungan() : fetchRenungan(date)), enabled);
}

export function useRenunganDates(month: string) {
  return useRemoteData(`renungan-dates:${month}`, () => fetchRenunganDates(month));
}
