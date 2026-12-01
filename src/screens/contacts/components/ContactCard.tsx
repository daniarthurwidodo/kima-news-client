import { MessageCircle, Phone, type LucideIcon } from "lucide-react-native";
import { View } from "react-native";
import type { Contact } from "@/screens/contacts/models/contact";
import { ListCard } from "@/shared/components/ListCard";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Text } from "@/shared/components/ui/text";
import { useOpenLink } from "@/shared/hooks/useOpenLink";
import { formatPhone, telUrl, whatsAppUrl } from "@/shared/lib/phone";

const ACTION_ICON_SIZE = 22;

type ContactActionProps = { icon: LucideIcon; label: string; onPress: () => void };

// h-11 w-11 keeps the tap target at 44×44 (style guide: icon-only buttons).
function ContactAction({ icon, label, onPress }: ContactActionProps) {
  return (
    <Button variant="ghost" size="icon" className="h-11 w-11" accessibilityLabel={label} onPress={onPress}>
      <Icon as={icon} size={ACTION_ICON_SIZE} className="text-brand-strong" />
    </Button>
  );
}

export function ContactCard({ contact }: { contact: Contact }) {
  const openLink = useOpenLink();

  return (
    <ListCard title={contact.name}>
      <View className="flex-row items-center gap-2">
        <View className="flex-1 gap-1">
          <Text className="text-sm text-text-secondary">{contact.role}</Text>
          <Text className="text-sm">{formatPhone(contact.mobileNumber)}</Text>
        </View>
        <ContactAction icon={Phone} label={`Telepon ${contact.name}`} onPress={() => openLink(telUrl(contact.mobileNumber))} />
        <ContactAction icon={MessageCircle} label={`WhatsApp ${contact.name}`}
          onPress={() => openLink(whatsAppUrl(contact.mobileNumber))} />
      </View>
    </ListCard>
  );
}
