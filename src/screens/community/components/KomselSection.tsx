import { useState } from "react";
import { View } from "react-native";
import { filterKomsels, useKomsels } from "@/screens/community/hooks/useKomsels";
import type { Komsel } from "@/screens/community/models/komsel";
import { RemoteContent } from "@/shared/components/RemoteContent";
import { SearchBar } from "@/shared/components/SearchBar";
import { Text } from "@/shared/components/ui/text";
import { KomselCard } from "./KomselCard";

const EMPTY_MESSAGE = "Belum ada komsel";
const NO_MATCH_MESSAGE = "Komsel tidak ditemukan";

function Notice({ message }: { message: string }) {
  return <Text className="text-center text-sm text-muted-foreground">{message}</Text>;
}

function KomselList({ komsels, search }: { komsels: Komsel[]; search: string }) {
  if (komsels.length === 0) return <Notice message={EMPTY_MESSAGE} />;
  const matches = filterKomsels(komsels, search);
  if (matches.length === 0) return <Notice message={NO_MATCH_MESSAGE} />;
  return matches.map((komsel) => <KomselCard key={komsel.id} komsel={komsel} />);
}

export function KomselSection() {
  const komsels = useKomsels();
  const [search, setSearch] = useState("");

  return (
    <View testID="komsel-section" className="gap-3">
      <Text role="heading" className="font-nunito-bold text-lg">Komsel</Text>
      <SearchBar value={search} onChangeText={setSearch} placeholder="Cari komsel" />
      <RemoteContent remote={komsels}>{(items) => <KomselList komsels={items} search={search} />}</RemoteContent>
    </View>
  );
}
