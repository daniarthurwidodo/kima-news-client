import * as Clipboard from "expo-clipboard";
import { useCallback } from "react";
import { useToast } from "@/shared/hooks/useToast";
import { logger } from "@/shared/lib/logger";

const COPIED_MESSAGE = "Nomor rekening disalin";
const COPY_FAILED_MESSAGE = "Gagal menyalin nomor rekening";

export function useCopyAccountNumber() {
  const showToast = useToast();

  return useCallback(
    async (accountNumber: string) => {
      try {
        const isCopied = await Clipboard.setStringAsync(accountNumber);
        showToast(isCopied ? COPIED_MESSAGE : COPY_FAILED_MESSAGE);
      } catch (error) {
        logger.warn("Could not copy the account number", { error: String(error) });
        showToast(COPY_FAILED_MESSAGE);
      }
    },
    [showToast],
  );
}
