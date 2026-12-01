import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { AccessibilityInfo, View } from "react-native";
import { Text } from "@/shared/components/ui/text";
import { ToastContext } from "@/shared/hooks/toastContext";

const TOAST_DURATION_MS = 3000;

// ponytail: one message at a time at a fixed position; use a toast library if queues or actions are needed
export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showToast = useCallback((text: string) => {
    clearTimeout(timer.current);
    setMessage(text);
    AccessibilityInfo.announceForAccessibility(text);
    timer.current = setTimeout(() => setMessage(null), TOAST_DURATION_MS);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {message && (
        <View pointerEvents="none" className="absolute inset-x-4 bottom-24 items-center">
          <View className="rounded-md bg-foreground px-4 py-3">
            <Text className="text-sm text-background">{message}</Text>
          </View>
        </View>
      )}
    </ToastContext.Provider>
  );
}
