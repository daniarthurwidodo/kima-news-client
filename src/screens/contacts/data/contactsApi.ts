import { contactSchema, type Contact } from "@/screens/contacts/models/contact";
import { getJson } from "@/shared/data/httpClient";
import { listSchema } from "@/shared/models/http";

const CONTACTS_PATH = "/contacts";

// The server sorts by sort order, then name (AC-1); the client keeps that order.
export async function fetchContacts(): Promise<Contact[]> {
  return (await getJson(CONTACTS_PATH, listSchema(contactSchema))).data;
}
