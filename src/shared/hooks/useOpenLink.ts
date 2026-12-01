import { useCallback } from "react";
import { Linking } from "react-native";
import { logger } from "@/shared/lib/logger";
import { useToast } from "./useToast";

const OPEN_FAILED_MESSAGE = "Tidak bisa membuka tautan";

// For YouTube, tel:, WhatsApp and map links.
export function useOpenLink() {
  const showToast = useToast();

  return useCallback(
    async (url: string) => {
      try {
        await Linking.openURL(url);
      } catch (error) {
        logger.warn("Could not open link", { error: String(error) });
        showToast(OPEN_FAILED_MESSAGE);
      }
    },
    [showToast],
  );
}
