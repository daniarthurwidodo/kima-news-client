import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import type { ReactNode } from "react";
import { View } from "react-native";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Text } from "@/shared/components/ui/text";

const ICON_SIZE = 24;

export function StackHeader({ title, action }: { title: string; action?: ReactNode }) {
  const router = useRouter();
  const goBack = () => (router.canGoBack() ? router.back() : router.replace("/"));

  return (
    <View className="flex-row items-center gap-2">
      <Button variant="ghost" size="icon" className="h-11 w-11" accessibilityLabel="Kembali" onPress={goBack}>
        <Icon as={ChevronLeft} size={ICON_SIZE} />
      </Button>
      <Text role="heading" numberOfLines={1} className="flex-1 text-center font-nunito-bold text-lg">
        {title}
      </Text>
      <View className="min-w-11 items-end">{action}</View>
    </View>
  );
}
