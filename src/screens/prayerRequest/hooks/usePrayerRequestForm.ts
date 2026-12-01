import { useRef, useState } from "react";
import { ApiError, FeatureDisabledError } from "@/shared/data/httpClient";
import { useRefreshFeatureFlags } from "@/shared/hooks/useFeatureFlag";
import { NETWORK_ERROR_MESSAGE } from "@/shared/hooks/useRemoteData";
import { logger } from "@/shared/lib/logger";
import { submitPrayerRequest } from "../data/prayerRequestApi";
import {
  EMPTY_PRAYER_REQUEST_FORM,
  PrayerRequestField,
  PrayerRequestFieldErrors,
  PrayerRequestForm,
  buildPrayerRequestPayload,
  validatePrayerRequestForm,
} from "../models/prayerRequest";

export function usePrayerRequestForm() {
  const [form, setForm] = useState<PrayerRequestForm>(EMPTY_PRAYER_REQUEST_FORM);
  const [fieldErrors, setFieldErrors] = useState<PrayerRequestFieldErrors>({});
  const [submitErrorMessage, setSubmitErrorMessage] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const isSendingRef = useRef(false);
  const refreshFlags = useRefreshFeatureFlags();

  function updateField(field: PrayerRequestField, value: string) {
    setForm((previous) => ({ ...previous, [field]: value }));
  }

  function handleSubmitError(error: unknown) {
    if (error instanceof FeatureDisabledError) {
      setIsUnavailable(true);
      refreshFlags();
      return;
    }
    logger.warn("Prayer request was not sent", { error: String(error) });
    if (error instanceof ApiError) {
      setFieldErrors(error.fields ?? {});
      setSubmitErrorMessage(error.message);
      return;
    }
    setSubmitErrorMessage(NETWORK_ERROR_MESSAGE);
  }

  async function sendForm(): Promise<boolean> {
    try {
      await submitPrayerRequest(buildPrayerRequestPayload(form));
      setForm(EMPTY_PRAYER_REQUEST_FORM);
      return true;
    } catch (error) {
      handleSubmitError(error);
      return false;
    }
  }

  // Returns true only when the server stored the request.
  async function submit(): Promise<boolean> {
    if (isSendingRef.current) return false;
    const errors = validatePrayerRequestForm(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return false;

    isSendingRef.current = true;
    setIsSending(true);
    setSubmitErrorMessage(null);
    try {
      return await sendForm();
    } finally {
      isSendingRef.current = false;
      setIsSending(false);
    }
  }

  return { form, fieldErrors, submitErrorMessage, isSending, isUnavailable, updateField, submit };
}
