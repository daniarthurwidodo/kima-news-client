import { useRemoteData } from "@/shared/hooks/useRemoteData";
import { fetchPersembahans } from "../data/persembahanApi";

const PERSEMBAHANS_KEY = "persembahans";

export function usePersembahans() {
  return useRemoteData(PERSEMBAHANS_KEY, fetchPersembahans);
}
