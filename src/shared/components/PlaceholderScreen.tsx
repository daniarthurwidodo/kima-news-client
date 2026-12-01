import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { Text } from "@/shared/components/ui/text";

export function PlaceholderScreen({ title, message = "Segera hadir." }: { title: string; message?: string }) {
  return (
    <ScreenContainer>
      <Text role="heading" className="font-nunito-extrabold text-2xl">
        {title}
      </Text>
      <Text className="text-sm text-muted-foreground">{message}</Text>
    </ScreenContainer>
  );
}
