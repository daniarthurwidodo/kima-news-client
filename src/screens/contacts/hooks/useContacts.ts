import { fetchContacts } from "@/screens/contacts/data/contactsApi";
import { useRemoteData } from "@/shared/hooks/useRemoteData";

const CONTACTS_KEY = "contacts";

export function useContacts() {
  return useRemoteData(CONTACTS_KEY, fetchContacts);
}
