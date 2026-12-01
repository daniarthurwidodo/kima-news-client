import { FlatList, View } from "react-native";
import { EmptyView } from "@/shared/components/EmptyView";
import { FeatureGate } from "@/shared/components/FeatureGate";
import { RemoteContent } from "@/shared/components/RemoteContent";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Text } from "@/shared/components/ui/text";
import type { RemoteData } from "@/shared/hooks/useRemoteData";
import { TAB_FEATURES } from "@/shared/models/featureFlag";
import { ChurchProfileCard } from "./components/ChurchProfileCard";
import { ContactCard } from "./components/ContactCard";
import { useChurchProfile } from "./hooks/useChurchProfile";
import { useContacts } from "./hooks/useContacts";
import type { Contact } from "./models/contact";

// Loads on its own: a failure shows its own retry and leaves the contact list alone.
function ChurchProfileSection() {
  const profile = useChurchProfile();
  return <RemoteContent remote={profile}>{(found) => <ChurchProfileCard profile={found} />}</RemoteContent>;
}

// In the list header so it scrolls with the contacts instead of competing with them for height.
function ContactsHeader() {
  return (
    <View className="gap-3">
      <Text role="heading" className="font-nunito-extrabold text-2xl">
        Contacts
      </Text>
      <ChurchProfileSection />
    </View>
  );
}

// Shown while the list has no rows: loading, error with retry, feature off, or truly empty.
function ContactListState({ contacts }: { contacts: RemoteData<Contact[]> }) {
  return <RemoteContent remote={contacts}>{() => <EmptyView message="Belum ada kontak" />}</RemoteContent>;
}

function ContactList() {
  const contacts = useContacts();

  return (
    <FlatList
      testID="contacts-list"
      data={contacts.data ?? []}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ContactCard contact={item} />}
      ListHeaderComponent={ContactsHeader}
      ListEmptyComponent={<ContactListState contacts={contacts} />}
      contentContainerClassName="grow gap-3"
    />
  );
}

export function ContactsScreen() {
  return (
    <FeatureGate anyOf={TAB_FEATURES.contacts}>
      <ScreenContainer>
        <ContactList />
      </ScreenContainer>
    </FeatureGate>
  );
}
