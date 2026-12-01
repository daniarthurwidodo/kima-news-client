import { FlatList } from "react-native";
import { EmptyView } from "@/shared/components/EmptyView";
import { FeatureGate } from "@/shared/components/FeatureGate";
import { RemoteContent } from "@/shared/components/RemoteContent";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Text } from "@/shared/components/ui/text";
import { TAB_FEATURES } from "@/shared/models/featureFlag";
import { ContactCard } from "./components/ContactCard";
import { useContacts } from "./hooks/useContacts";

function ContactList() {
  const contacts = useContacts();

  return (
    <RemoteContent remote={contacts}>
      {(items) =>
        items.length === 0 ? (
          <EmptyView message="Belum ada kontak" />
        ) : (
          <FlatList
            testID="contacts-list"
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ContactCard contact={item} />}
            contentContainerClassName="gap-3"
          />
        )
      }
    </RemoteContent>
  );
}

export function ContactsScreen() {
  return (
    <FeatureGate anyOf={TAB_FEATURES.contacts}>
      <ScreenContainer>
        <Text role="heading" className="font-nunito-extrabold text-2xl">
          Contacts
        </Text>
        <ContactList />
      </ScreenContainer>
    </FeatureGate>
  );
}
