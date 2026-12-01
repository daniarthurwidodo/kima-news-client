import { CalendarDays } from "lucide-react-native";
import { useState } from "react";
import { FeatureGate } from "@/shared/components/FeatureGate";
import { RemoteContent } from "@/shared/components/RemoteContent";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { StackHeader } from "@/shared/components/StackHeader";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { TODAY, useRenungan } from "@/shared/hooks/useRenungan";
import { todayInAppZone } from "@/shared/lib/date";
import { FEATURE_FLAG } from "@/shared/models/featureFlag";
import { NoRenungan } from "./components/NoRenungan";
import { RenunganCalendarSheet } from "./components/RenunganCalendarSheet";
import { RenunganContent } from "./components/RenunganContent";

const ICON_SIZE = 24;
const NONE_TODAY_MESSAGE = "Renungan hari ini belum tersedia";
const NONE_THAT_DAY_MESSAGE = "Renungan belum tersedia";

function RenunganReader() {
  const [date, setDate] = useState<string>(TODAY);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const renungan = useRenungan(date);
  const openCalendar = () => setIsCalendarOpen(true);
  const pick = (picked: string) => {
    setDate(picked);
    setIsCalendarOpen(false);
  };

  return (
    <ScreenContainer>
      <StackHeader title="Renungan" action={
        <Button variant="ghost" size="icon" className="h-11 w-11" accessibilityLabel="Pilih tanggal renungan"
          onPress={openCalendar}>
          <Icon as={CalendarDays} size={ICON_SIZE} />
        </Button>
      } />
      <RemoteContent remote={renungan}>
        {(found) => found ? <RenunganContent renungan={found} /> : (
          <NoRenungan message={date === TODAY ? NONE_TODAY_MESSAGE : NONE_THAT_DAY_MESSAGE} onOpenCalendar={openCalendar} />
        )}
      </RemoteContent>
      {isCalendarOpen && (
        <RenunganCalendarSheet selected={renungan.data?.date ?? todayInAppZone()} onSelect={pick}
          onClose={() => setIsCalendarOpen(false)} />
      )}
    </ScreenContainer>
  );
}

export function RenunganScreen() {
  return (
    <FeatureGate anyOf={[FEATURE_FLAG.RENUNGAN]}>
      <RenunganReader />
    </FeatureGate>
  );
}
