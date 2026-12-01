import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/components/ui/dialog";
import { Text } from "@/shared/components/ui/text";
import { useRenunganDates } from "@/shared/hooks/useRenungan";
import { monthOf, todayInAppZone } from "@/shared/lib/date";
import { CalendarMonthGrid } from "./CalendarMonthGrid";
import { MonthSwitcher } from "./MonthSwitcher";

type RenunganCalendarSheetProps = {
  selected: string;
  onSelect: (date: string) => void;
  onClose: () => void;
};

export function RenunganCalendarSheet({ selected, onSelect, onClose }: RenunganCalendarSheetProps) {
  const today = todayInAppZone();
  const [month, setMonth] = useState(() => monthOf(selected));
  const dates = useRenunganDates(month);

  return (
    <Dialog open onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="gap-2 p-3">
        <DialogHeader>
          <DialogTitle>Pilih tanggal</DialogTitle>
        </DialogHeader>
        <MonthSwitcher month={month} latestMonth={monthOf(today)} onChange={setMonth} />
        <CalendarMonthGrid month={month} today={today} selected={selected} markedDates={dates.data ?? []}
          onSelect={onSelect} />
        {dates.errorMessage && (
          <Button variant="ghost" className="h-11" onPress={dates.reload}>
            <Text className="text-sm text-destructive">{dates.errorMessage}. Coba lagi</Text>
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
