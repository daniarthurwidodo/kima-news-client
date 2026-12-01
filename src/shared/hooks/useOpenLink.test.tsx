import { act, renderHook } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { Linking } from "react-native";
import { ToastContext } from "./toastContext";
import { useOpenLink } from "./useOpenLink";

jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

const showToast = jest.fn();
const wrapper = ({ children }: { children: ReactNode }) => (
  <ToastContext.Provider value={showToast}>{children}</ToastContext.Provider>
);

describe("useOpenLink", () => {
  beforeEach(() => showToast.mockClear());

  it("opens the link", async () => {
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    const { result } = await renderHook(() => useOpenLink(), { wrapper });

    await act(() => result.current("tel:+6281234567890"));
    expect(open).toHaveBeenCalledWith("tel:+6281234567890");
    expect(showToast).not.toHaveBeenCalled();
  });

  it("tells the member when nothing can open it", async () => {
    jest.spyOn(Linking, "openURL").mockRejectedValue(new Error("No activity found"));
    const { result } = await renderHook(() => useOpenLink(), { wrapper });

    await act(() => result.current("https://example.test"));
    expect(showToast).toHaveBeenCalledWith("Tidak bisa membuka tautan");
  });
});
