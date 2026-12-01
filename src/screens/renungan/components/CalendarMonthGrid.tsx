import { View } from "react-native";
import { Text } from "@/shared/components/ui/text";
import { monthCells } from "@/shared/lib/date";
import { CalendarDay } from "./CalendarDay";

const WEEKDAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
// One seventh of the row.
const CELL_CLASS = "w-[14.28%] items-center py-0.5";

type CalendarMonthGridProps = {
  month: string;
  today: string;
  selected: string;
  markedDates: string[];
  onSelect: (date: string) => void;
};

export function CalendarMonthGrid({ month, today, selected, markedDates, onSelect }: CalendarMonthGridProps) {
  return (
    <View className="flex-row flex-wrap">
      {WEEKDAYS.map((name) => (
        <View key={name} className={CELL_CLASS}>
          <Text className="font-nunito-semibold text-xs text-muted-foreground">{name}</Text>
        </View>
      ))}
      {monthCells(month).map((date, index) => (
        <View key={date ?? `blank-${index}`} className={CELL_CLASS}>
          {date && (
            <CalendarDay date={date} isMarked={markedDates.includes(date)} isSelected={date === selected}
              isToday={date === today} isFuture={date > today} onSelect={onSelect} />
          )}
        </View>
      ))}
    </View>
  );
}
