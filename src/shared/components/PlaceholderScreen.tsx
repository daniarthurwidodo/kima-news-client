import { ScreenContainer } from "./ScreenContainer";
import { Text } from "@/shared/components/ui/text";

export function PlaceholderScreen({ title }: { title: string }) {
  return (
    <ScreenContainer>
      <Text role="heading" className="font-nunito-extrabold text-2xl">
        {title}
      </Text>
      <Text className="text-sm text-muted-foreground">Segera hadir.</Text>
    </ScreenContainer>
  );
}
