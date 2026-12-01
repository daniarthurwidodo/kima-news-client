import { renderHook, waitFor } from "@testing-library/react-native";
import { fetchRenungan, fetchRenunganDates, fetchTodayRenungan } from "@/shared/data/renunganApi";
import { useRenungan, useRenunganDates } from "./useRenungan";

jest.mock("@/shared/data/renunganApi", () => ({
  fetchRenungan: jest.fn(async () => null),
  fetchRenunganDates: jest.fn(async () => ["2026-12-01"]),
  fetchTodayRenungan: jest.fn(async () => null),
}));

describe("useRenungan", () => {
  beforeEach(() => jest.clearAllMocks());

  it("asks for today", async () => {
    const { result } = await renderHook(() => useRenungan("today"));
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(fetchTodayRenungan).toHaveBeenCalledTimes(1);
    expect(fetchRenungan).not.toHaveBeenCalled();
    expect(result.current.data).toBeNull();
  });

  it("asks for a date", async () => {
    await renderHook(() => useRenungan("2026-11-30"));
    await waitFor(() => expect(fetchRenungan).toHaveBeenCalledWith("2026-11-30"));
  });

  it("loads the marked dates of a month", async () => {
    const { result } = await renderHook(() => useRenunganDates("2026-12"));
    await waitFor(() => expect(result.current.data).toEqual(["2026-12-01"]));
    expect(fetchRenunganDates).toHaveBeenCalledWith("2026-12");
  });
});
