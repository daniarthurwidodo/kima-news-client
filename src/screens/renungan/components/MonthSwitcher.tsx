import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react-native";
import { View } from "react-native";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Text } from "@/shared/components/ui/text";
import { formatMonth, shiftMonth } from "@/shared/lib/date";

const ICON_SIZE = 24;

type StepButtonProps = { icon: LucideIcon; label: string; isDisabled?: boolean; onPress: () => void };

function StepButton({ icon, label, isDisabled = false, onPress }: StepButtonProps) {
  return (
    <Button variant="ghost" size="icon" className="h-11 w-11" accessibilityLabel={label} disabled={isDisabled}
      onPress={onPress}>
      <Icon as={icon} size={ICON_SIZE} />
    </Button>
  );
}

type MonthSwitcherProps = { month: string; latestMonth: string; onChange: (month: string) => void };

export function MonthSwitcher({ month, latestMonth, onChange }: MonthSwitcherProps) {
  return (
    <View className="flex-row items-center justify-between">
      <StepButton icon={ChevronLeft} label="Bulan sebelumnya" onPress={() => onChange(shiftMonth(month, -1))} />
      <Text className="font-nunito-bold text-base">{formatMonth(month)}</Text>
      <StepButton icon={ChevronRight} label="Bulan berikutnya" isDisabled={month >= latestMonth}
        onPress={() => onChange(shiftMonth(month, 1))} />
    </View>
  );
}
