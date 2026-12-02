import { Tabs, useSegments } from "expo-router";
import { BookUser, HandHeart, House, Library, Users, type LucideIcon } from "lucide-react-native";
import { Icon } from "@/shared/components/ui/icon";
import { Text } from "@/shared/components/ui/text";
import { useFeatureFlags } from "@/shared/hooks/useFeatureFlag";
import { useLeaveHiddenTab } from "@/shared/hooks/useLeaveHiddenTab";
import { cn } from "@/shared/lib/utils";
import { THEME_COLORS } from "@/shared/lib/themeColors";
import { DEFAULT_FLAGS, FeatureFlagKey, isAnyEnabled, TAB_FEATURES } from "@/shared/models/featureFlag";

type Tab = { name: string; title: string; icon: LucideIcon; features?: FeatureFlagKey[] };

const HOME_TAB = "index";
const TABS: Tab[] = [
  { name: HOME_TAB, title: "Home", icon: House },
  { name: "community", title: "Community", icon: Users, features: TAB_FEATURES.community },
  { name: "giving", title: "Giving", icon: HandHeart, features: TAB_FEATURES.giving },
  { name: "resources", title: "Resources", icon: Library, features: TAB_FEATURES.resources },
  { name: "contacts", title: "Contacts", icon: BookUser, features: TAB_FEATURES.contacts },
];
const TAB_ICON_SIZE = 24;
const HIDDEN_TAB_OPTIONS = { tabBarItemStyle: { display: "none" as const } };

function tabColor(isFocused: boolean) {
  return isFocused ? "text-foreground" : "text-text-secondary";
}

function tabOptions({ title, icon }: Tab) {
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
  const flags = useFeatureFlags();
  const segments: string[] = useSegments();
  const activeTab = segments[1] ?? HOME_TAB;
  const hiddenTabs = TABS.filter((tab) => !isAnyEnabled(flags, tab.features)).map((tab) => tab.name);
  useLeaveHiddenTab({
    name: activeTab,
    isHidden: hiddenTabs.includes(activeTab),
    isGuessed: flags === DEFAULT_FLAGS,
  });

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: THEME_COLORS.background, borderTopColor: THEME_COLORS.border },
      }}
    >
      {TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          // Only the button is hidden: `href: null` would redirect links away from the "unavailable" screen.
          options={{ ...tabOptions(tab), ...(hiddenTabs.includes(tab.name) && HIDDEN_TAB_OPTIONS) }}
        />
      ))}
    </Tabs>
  );
}
