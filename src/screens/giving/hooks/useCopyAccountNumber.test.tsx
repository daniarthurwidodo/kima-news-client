import { act, renderHook } from "@testing-library/react-native";
import * as Clipboard from "expo-clipboard";
import type { ReactNode } from "react";
import { ToastContext } from "@/shared/hooks/toastContext";
import { useCopyAccountNumber } from "./useCopyAccountNumber";

jest.mock("expo-clipboard", () => ({ setStringAsync: jest.fn() }));
jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

const showToast = jest.fn();
const wrapper = ({ children }: { children: ReactNode }) => (
  <ToastContext.Provider value={showToast}>{children}</ToastContext.Provider>
);

describe("useCopyAccountNumber", () => {
  beforeEach(() => jest.clearAllMocks());

  it("copies the digits and says so (AC-5)", async () => {
    jest.mocked(Clipboard.setStringAsync).mockResolvedValue(true);
    const { result } = await renderHook(() => useCopyAccountNumber(), { wrapper });

    await act(() => result.current("1234567890"));

    expect(Clipboard.setStringAsync).toHaveBeenCalledWith("1234567890");
    expect(showToast).toHaveBeenCalledWith("Nomor rekening disalin");
  });

  it.each([
    ["rejects", () => jest.mocked(Clipboard.setStringAsync).mockRejectedValue(new Error("denied"))],
    ["answers false", () => jest.mocked(Clipboard.setStringAsync).mockResolvedValue(false)],
  ])("tells the member when the clipboard %s", async (_case, arrange) => {
    arrange();
    const { result } = await renderHook(() => useCopyAccountNumber(), { wrapper });

    await act(() => result.current("1234567890"));

    expect(showToast).toHaveBeenCalledWith("Gagal menyalin nomor rekening");
  });
});
