import { useRouter } from "expo-router";
import { ScrollView } from "react-native";
import { FeatureGate } from "@/shared/components/FeatureGate";
import { FeatureUnavailableView } from "@/shared/components/FeatureUnavailableView";
import { ScreenContainer } from "@/shared/components/ScreenContainer";
import { StackHeader } from "@/shared/components/StackHeader";
import { Button } from "@/shared/components/ui/button";
import { Text } from "@/shared/components/ui/text";
import { useToast } from "@/shared/hooks/useToast";
import { FEATURE_FLAG } from "@/shared/models/featureFlag";
import { PrayerRequestFields } from "./components/PrayerRequestFields";
import { usePrayerRequestForm } from "./hooks/usePrayerRequestForm";

const THANKS_MESSAGE = "Terima kasih, permohonan doa sudah kami terima";
const SEND_LABEL = "Kirim";
const SENDING_LABEL = "Mengirim...";

function PrayerRequestForm() {
  const router = useRouter();
  const showToast = useToast();
  const state = usePrayerRequestForm();
  if (state.isUnavailable) return <FeatureUnavailableView />;

  const goBack = () => (router.canGoBack() ? router.back() : router.replace("/"));
  const send = async () => {
    const didSend = await state.submit();
    if (!didSend) return;
    showToast(THANKS_MESSAGE);
    goBack();
  };

  return (
    <ScreenContainer>
      <StackHeader title="Kirim Prayer Request" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="gap-4">
        <PrayerRequestFields form={state.form} fieldErrors={state.fieldErrors} onChange={state.updateField} />
        {state.submitErrorMessage && (
          <Text role="alert" className="text-sm text-destructive">{state.submitErrorMessage}</Text>
        )}
        <Button className="h-12 w-full" disabled={state.isSending} onPress={send}>
          <Text>{state.isSending ? SENDING_LABEL : SEND_LABEL}</Text>
        </Button>
      </ScrollView>
    </ScreenContainer>
  );
}

export function PrayerRequestScreen() {
  return (
    <FeatureGate anyOf={[FEATURE_FLAG.PRAYER_REQUEST]}>
      <PrayerRequestForm />
    </FeatureGate>
  );
}
