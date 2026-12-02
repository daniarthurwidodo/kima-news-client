import { Pressable, View } from "react-native";
import { Text } from "@/shared/components/ui/text";
import { formatDate } from "@/shared/lib/date";
import { cn } from "@/shared/lib/utils";

type CalendarDayProps = {
  date: string;
  isMarked: boolean;
  isSelected: boolean;
  isToday: boolean;
  isFuture: boolean;
  onSelect: (date: string) => void;
};

export function CalendarDay({ date, isMarked, isSelected, isToday, isFuture, onSelect }: CalendarDayProps) {
  const isEnabled = isMarked && !isFuture;
  const label = isEnabled ? `${formatDate(date)}, ada renungan` : formatDate(date);

  return (
    <Pressable
      role="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !isEnabled, selected: isSelected }}
      disabled={!isEnabled}
      onPress={() => onSelect(date)}
      className={cn(
        "h-11 w-11 items-center justify-center rounded-full",
        isToday && "border-2 border-brand-strong",
        isSelected && "bg-brand",
      )}
    >
      <Text className={cn("text-sm", !isEnabled && "text-muted-foreground", isSelected && "text-primary-foreground")}>
        {Number(date.slice(-2))}
      </Text>
      <View className={cn("h-1.5 w-1.5 rounded-full", isEnabled && "bg-brand-strong")} />
    </Pressable>
  );
}
