import { Copy, Landmark, Phone, UserRound } from "lucide-react-native";
import { Pressable, View } from "react-native";
import { ListCard } from "@/shared/components/ListCard";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { Text } from "@/shared/components/ui/text";
import { useOpenLink } from "@/shared/hooks/useOpenLink";
import { formatPhone, telUrl } from "@/shared/lib/phone";
import { useCopyAccountNumber } from "../hooks/useCopyAccountNumber";
import type { Persembahan, PersembahanPic } from "../models/persembahan";

const META_ICON_SIZE = 16;
const COPY_LABEL = "Salin nomor rekening";

function AccountRow({ bankName, accountNumber }: Pick<Persembahan, "bankName" | "accountNumber">) {
  const copyAccountNumber = useCopyAccountNumber();

  return (
    <View className="flex-row items-center gap-2">
      <Icon as={Landmark} size={META_ICON_SIZE} className="text-text-secondary" />
      <Text className="font-nunito-semibold text-sm">{bankName}</Text>
      <Text selectable className="flex-1 font-nunito-bold text-base">{accountNumber}</Text>
      <Button variant="ghost" size="icon" accessibilityLabel={COPY_LABEL}
        onPress={() => copyAccountNumber(accountNumber)}>
        <Icon as={Copy} size={META_ICON_SIZE} />
      </Button>
    </View>
  );
}

function PicRow({ pic }: { pic: PersembahanPic }) {
  const openLink = useOpenLink();
  const displayPhone = formatPhone(pic.mobileNumber);

  return (
    <View className="flex-row flex-wrap items-center gap-x-4">
      <View className="flex-row items-center gap-2">
        <Icon as={UserRound} size={META_ICON_SIZE} className="text-text-secondary" />
        <Text className="text-xs font-nunito-semibold text-text-secondary">{pic.name}</Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={`Telepon ${pic.name} ${displayPhone}`}
        className="h-11 flex-row items-center gap-2" onPress={() => openLink(telUrl(pic.mobileNumber))}>
        <Icon as={Phone} size={META_ICON_SIZE} className="text-brand-strong" />
        <Text className="text-xs font-nunito-semibold text-brand-strong">{displayPhone}</Text>
      </Pressable>
    </View>
  );
}

export function PersembahanCard({ persembahan }: { persembahan: Persembahan }) {
  return (
    <ListCard title={persembahan.jenis}>
      <AccountRow bankName={persembahan.bankName} accountNumber={persembahan.accountNumber} />
      <Text className="text-xs text-text-secondary">{`a.n. ${persembahan.accountHolder}`}</Text>
      {persembahan.pic && <PicRow pic={persembahan.pic} />}
    </ListCard>
  );
}
