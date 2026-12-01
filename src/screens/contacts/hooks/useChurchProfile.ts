import { fetchChurchProfile } from "@/screens/contacts/data/churchProfileApi";
import { useRemoteData } from "@/shared/hooks/useRemoteData";

const CHURCH_PROFILE_KEY = "church-profile";

export function useChurchProfile() {
  return useRemoteData(CHURCH_PROFILE_KEY, fetchChurchProfile);
}
