import { Tabs } from "expo-router";
import { BookUser, HandHeart, House, Library, Users, type LucideIcon } from "lucide-react-native";
import { Icon } from "@/shared/components/ui/icon";
import { Text } from "@/shared/components/ui/text";
import { cn } from "@/shared/lib/utils";

const TABS: { name: string; title: string; icon: LucideIcon }[] = [
  { name: "index", title: "Home", icon: House },
  { name: "community", title: "Community", icon: Users },
  { name: "giving", title: "Giving", icon: HandHeart },
  { name: "resources", title: "Resources", icon: Library },
  { name: "contacts", title: "Contacts", icon: BookUser },
];
const TAB_ICON_SIZE = 24;

function tabColor(isFocused: boolean) {
  return isFocused ? "text-brand-strong" : "text-text-secondary";
}

function tabOptions({ title, icon }: (typeof TABS)[number]) {
  return {
    title,
    tabBarIcon: ({ focused }: { focused: boolean }) => (
      <Icon as={icon} size={TAB_ICON_SIZE} className={tabColor(focused)} />
    ),
    tabBarLabel: ({ focused }: { focused: boolean }) => (
      <Text numberOfLines={1} className={cn("font-nunito-semibold text-xs", tabColor(focused))}>
        {title}
      </Text>
    ),
  };
}

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      {TABS.map((tab) => (
        <Tabs.Screen key={tab.name} name={tab.name} options={tabOptions(tab)} />
      ))}
    </Tabs>
  );
}
