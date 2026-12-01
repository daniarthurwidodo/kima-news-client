import { View } from "react-native";
import { Input } from "@/shared/components/ui/input";
import { Text } from "@/shared/components/ui/text";
import { Textarea } from "@/shared/components/ui/textarea";
import {
  MAX_DESKRIPSI_LENGTH,
  PrayerRequestField,
  PrayerRequestFieldErrors,
  PrayerRequestForm,
} from "../models/prayerRequest";

const HIDDEN_STYLE = { display: "none" } as const;

type PrayerRequestFieldsProps = {
  form: PrayerRequestForm;
  fieldErrors: PrayerRequestFieldErrors;
  onChange: (field: PrayerRequestField, value: string) => void;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <Text role="alert" className="text-sm text-destructive">{message}</Text>;
}

export function PrayerRequestFields({ form, fieldErrors, onChange }: PrayerRequestFieldsProps) {
  const deskripsiLength = form.deskripsi.trim().length;
  const isOverLimit = deskripsiLength > MAX_DESKRIPSI_LENGTH;

  return (
    <View className="gap-3">
      <View className="gap-1">
        <Text className="text-sm font-semibold">Judul</Text>
        <Input accessibilityLabel="Judul" placeholder="Tulis judul permohonan" value={form.judul}
          onChangeText={(value) => onChange("judul", value)} />
        <FieldError message={fieldErrors.judul} />
      </View>
      <View className="gap-1">
        <Text className="text-sm font-semibold">Deskripsi</Text>
        <Textarea accessibilityLabel="Deskripsi" placeholder="Tulis permohonan doa Anda" value={form.deskripsi}
          onChangeText={(value) => onChange("deskripsi", value)} />
        <View className="flex-row justify-between">
          <FieldError message={fieldErrors.deskripsi} />
          <Text className={`ml-auto text-sm ${isOverLimit ? "text-destructive" : "text-muted-foreground"}`}>
            {`${deskripsiLength}/${MAX_DESKRIPSI_LENGTH}`}
          </Text>
        </View>
      </View>
      <Text className="text-sm text-muted-foreground">Permohonan doa dikirim tanpa nama</Text>
      <View testID="prayer-request-honeypot" style={HIDDEN_STYLE} importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden>
        <Input accessibilityLabel="Website" value={form.website} onChangeText={(value) => onChange("website", value)} />
      </View>
    </View>
  );
}
