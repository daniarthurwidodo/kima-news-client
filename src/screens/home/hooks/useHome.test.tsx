import { act, renderHook, waitFor } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { ApiError } from "@/shared/data/httpClient";
import { fetchTodayRenungan } from "@/shared/data/renunganApi";
import { fetchResources } from "@/shared/data/resourcesApi";
import { FeatureFlagsContext } from "@/shared/hooks/featureFlagsContext";
import { DEFAULT_FLAGS, FeatureFlagMap } from "@/shared/models/featureFlag";
import type { Resource } from "@/shared/models/resource";
import { useHome } from "./useHome";

jest.mock("@/shared/data/renunganApi", () => ({ fetchTodayRenungan: jest.fn() }));
jest.mock("@/shared/data/resourcesApi", () => ({ fetchResources: jest.fn() }));

const RENUNGAN = {
  id: "1", date: "2026-12-01", judul: "Kasih Setia", ayat: "Yohanes 3:16", isiAyat: "Karena begitu besar kasih Allah",
  deskripsi: "Isi renungan hari ini", imageUrl: null,
};
const WARTA: Resource = {
  id: "1", type: "warta", judul: "Warta Desember", tanggal: "2026-12-01",
  youtubeUrl: "https://youtu.be/abc123XYZ_-", thumbnailUrl: "https://i.ytimg.com/vi/abc123XYZ_-/hqdefault.jpg",
};
const KOTBAH: Resource = { ...WARTA, id: "2", type: "kotbah", judul: "Kotbah Natal" };

let flags: FeatureFlagMap = DEFAULT_FLAGS;
const wrapper = ({ children }: { children: ReactNode }) => (
  <FeatureFlagsContext.Provider value={flags}>{children}</FeatureFlagsContext.Provider>
);

describe("useHome", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    flags = DEFAULT_FLAGS;
    jest.mocked(fetchTodayRenungan).mockResolvedValue(RENUNGAN);
    jest.mocked(fetchResources).mockImplementation(async ({ type }) => ({
      items: type === "warta" ? [WARTA] : [KOTBAH],
      total: 1,
    }));
  });

  it("loads today's renungan and the two rails", async () => {
    const { result } = await renderHook(() => useHome(), { wrapper });

    await waitFor(() => expect(result.current.renungan.data).toEqual(RENUNGAN));
    expect(fetchResources).toHaveBeenCalledWith({ type: "warta", query: "", page: 1, pageSize: 5 });
    expect(fetchResources).toHaveBeenCalledWith({ type: "kotbah", query: "", page: 1, pageSize: 5 });
    await waitFor(() => expect(result.current.warta.data).toEqual([WARTA]));
  });

  it("keeps the other sections when the kotbah rail fails", async () => {
    jest.mocked(fetchResources).mockImplementation(async ({ type }) => {
      if (type === "kotbah") throw new ApiError({ status: 500, code: "INTERNAL_ERROR", message: "Gagal memuat" });
      return { items: [WARTA], total: 1 };
    });
    const { result } = await renderHook(() => useHome(), { wrapper });

    await waitFor(() => expect(result.current.kotbah.errorMessage).toBe("Gagal memuat"));
    expect(result.current.renungan.data).toEqual(RENUNGAN);
    expect(result.current.warta.data).toEqual([WARTA]);
  });

  it("is not refreshing during the first load", async () => {
    const { result } = await renderHook(() => useHome(), { wrapper });

    expect(result.current.isRefreshing).toBe(false);
    await waitFor(() => expect(result.current.renungan.data).toEqual(RENUNGAN));
  });

  it("refetches all three sections on refresh and stops when they are done", async () => {
    const { result } = await renderHook(() => useHome(), { wrapper });
    await waitFor(() => expect(result.current.warta.data).toEqual([WARTA]));

    let finishWarta: () => void = () => {};
    jest.mocked(fetchResources).mockImplementation(({ type }) => {
      if (type !== "warta") return Promise.resolve({ items: [KOTBAH], total: 1 });
      return new Promise((resolve) => {
        finishWarta = () => resolve({ items: [WARTA], total: 1 });
      });
    });
    await act(async () => result.current.refresh());

    expect(result.current.isRefreshing).toBe(true);
    expect(fetchTodayRenungan).toHaveBeenCalledTimes(2);
    expect(fetchResources).toHaveBeenCalledTimes(4);

    await act(async () => finishWarta());
    await waitFor(() => expect(result.current.isRefreshing).toBe(false));
  });

  it("does not fetch the renungan while its flag is off", async () => {
    flags = { ...DEFAULT_FLAGS, renungan: false };
    const { result } = await renderHook(() => useHome(), { wrapper });

    await waitFor(() => expect(result.current.warta.data).toEqual([WARTA]));
    expect(fetchTodayRenungan).not.toHaveBeenCalled();
    expect(result.current.isRenunganEnabled).toBe(false);
  });

  it("does not fetch the rails while the resources flag is off", async () => {
    flags = { ...DEFAULT_FLAGS, resources: false };
    const { result } = await renderHook(() => useHome(), { wrapper });

    await waitFor(() => expect(result.current.renungan.data).toEqual(RENUNGAN));
    expect(fetchResources).not.toHaveBeenCalled();
    expect(result.current.isResourcesEnabled).toBe(false);
  });
});
