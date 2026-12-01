import { act, renderHook, waitFor } from "@testing-library/react-native";
import { fetchTodayRenungan } from "@/shared/data/renunganApi";
import { useHome } from "./useHome";

jest.mock("@/shared/data/renunganApi", () => ({ fetchTodayRenungan: jest.fn() }));

const RENUNGAN = {
  id: "1", date: "2026-12-01", judul: "Kasih Setia", ayat: "Yohanes 3:16", isiAyat: "Karena begitu besar kasih Allah",
  deskripsi: "Isi renungan hari ini", imageUrl: null,
};

describe("useHome", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(fetchTodayRenungan).mockResolvedValue(RENUNGAN);
  });

  it("loads today's renungan", async () => {
    const { result } = await renderHook(() => useHome());

    await waitFor(() => expect(result.current.renungan.data).toEqual(RENUNGAN));
  });

  it("is not refreshing during the first load", async () => {
    const { result } = await renderHook(() => useHome());

    expect(result.current.isRefreshing).toBe(false);
    await waitFor(() => expect(result.current.renungan.data).toEqual(RENUNGAN));
  });

  it("refetches today's renungan on refresh and reports refreshing until it ends", async () => {
    const { result } = await renderHook(() => useHome());
    await waitFor(() => expect(result.current.renungan.data).toEqual(RENUNGAN));
    let finishRefetch: () => void = () => {};
    jest.mocked(fetchTodayRenungan).mockReturnValueOnce(
      new Promise((resolve) => {
        finishRefetch = () => resolve(RENUNGAN);
      }),
    );

    await act(async () => result.current.refresh());

    expect(result.current.isRefreshing).toBe(true);
    expect(fetchTodayRenungan).toHaveBeenCalledTimes(2);
    await act(async () => finishRefetch());
    await waitFor(() => expect(result.current.isRefreshing).toBe(false));
  });
});
