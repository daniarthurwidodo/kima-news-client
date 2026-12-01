import { act, renderHook, waitFor } from "@testing-library/react-native";
import { ApiError } from "@/shared/data/httpClient";
import { fetchResources } from "@/shared/data/resourcesApi";
import type { Resource } from "@/shared/models/resource";
import { useResources } from "./useResources";

jest.mock("@/shared/data/resourcesApi", () => ({ fetchResources: jest.fn() }));
jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

const make = (id: number): Resource => ({
  id: String(id), type: "warta", judul: `Warta ${id}`, tanggal: "2026-12-01",
  youtubeUrl: `https://youtu.be/video${id}`, thumbnailUrl: `https://i.ytimg.com/vi/video${id}/hqdefault.jpg`,
});

describe("useResources", () => {
  beforeEach(() => jest.clearAllMocks());

  it("loads the first page and knows there is more", async () => {
    jest.mocked(fetchResources).mockResolvedValue({ items: [make(1), make(2)], total: 3 });

    const { result } = await renderHook(() => useResources("warta", { pageSize: 2 }));

    await waitFor(() => expect(result.current.data).toHaveLength(2));
    expect(fetchResources).toHaveBeenCalledWith({ type: "warta", query: "", page: 1, pageSize: 2 });
    expect(result.current.hasMore).toBe(true);
  });

  it("appends the next page and stops at the total", async () => {
    jest.mocked(fetchResources).mockImplementation(async ({ page }) =>
      page === 1 ? { items: [make(1), make(2)], total: 3 } : { items: [make(3)], total: 3 },
    );
    const { result } = await renderHook(() => useResources("warta", { pageSize: 2 }));
    await waitFor(() => expect(result.current.data).toHaveLength(2));

    await act(async () => result.current.loadMore());

    expect(fetchResources).toHaveBeenLastCalledWith({ type: "warta", query: "", page: 2, pageSize: 2 });
    expect(result.current.data).toHaveLength(3);
    expect(result.current.hasMore).toBe(false);

    await act(async () => result.current.loadMore());
    expect(fetchResources).toHaveBeenCalledTimes(2);
  });

  it("starts again at page 1 when the query changes", async () => {
    jest.mocked(fetchResources).mockImplementation(async ({ query }) =>
      query ? { items: [make(9)], total: 1 } : { items: [make(1), make(2)], total: 3 },
    );
    const { result, rerender } = await renderHook(
      ({ query }: { query: string }) => useResources("warta", { query, pageSize: 2 }),
      { initialProps: { query: "" } },
    );
    await waitFor(() => expect(result.current.data).toHaveLength(2));

    await rerender({ query: "natal" });

    await waitFor(() => expect(result.current.data).toEqual([make(9)]));
    expect(fetchResources).toHaveBeenLastCalledWith({ type: "warta", query: "natal", page: 1, pageSize: 2 });
  });

  it("does not load while disabled", async () => {
    await renderHook(() => useResources("warta", { enabled: false }));

    expect(fetchResources).not.toHaveBeenCalled();
  });

  it("shows the failure and no data, and offers a retry", async () => {
    jest
      .mocked(fetchResources)
      .mockRejectedValue(new ApiError({ status: 500, code: "INTERNAL_ERROR", message: "Gagal memuat" }));

    const { result } = await renderHook(() => useResources("warta"));

    await waitFor(() => expect(result.current.errorMessage).toBe("Gagal memuat"));
    expect(result.current.data).toBeUndefined();

    jest.mocked(fetchResources).mockResolvedValue({ items: [make(1)], total: 1 });
    await act(async () => result.current.reload());
    await waitFor(() => expect(result.current.data).toEqual([make(1)]));
    expect(result.current.errorMessage).toBeNull();
  });

  it("keeps the pages it has when loading more fails", async () => {
    jest.mocked(fetchResources).mockResolvedValueOnce({ items: [make(1), make(2)], total: 3 });
    const { result } = await renderHook(() => useResources("warta", { pageSize: 2 }));
    await waitFor(() => expect(result.current.data).toHaveLength(2));

    jest.mocked(fetchResources).mockRejectedValue(new Error("offline"));
    await act(async () => result.current.loadMore());

    expect(result.current.data).toHaveLength(2);
    expect(result.current.isLoadingMore).toBe(false);
  });
});
