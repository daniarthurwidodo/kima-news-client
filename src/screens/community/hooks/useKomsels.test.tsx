import { act, renderHook, waitFor } from "@testing-library/react-native";
import { ApiError } from "@/shared/data/httpClient";
import { fetchKomsels } from "@/screens/community/data/komselApi";
import { filterKomsels, useKomsels } from "./useKomsels";

jest.mock("@/screens/community/data/komselApi", () => ({ fetchKomsels: jest.fn() }));
jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

const BARAT = { id: "1", code: "KS-01", name: "Barat Raya", pic: { name: "Budi", mobileNumber: "+6281234567890" }, location: "Jakarta Barat" };
const SELATAN = { id: "2", code: "KS-02", name: "Kasih", pic: null, location: "Selatan" };

describe("useKomsels", () => {
  beforeEach(() => jest.clearAllMocks());

  it("loads the list", async () => {
    jest.mocked(fetchKomsels).mockResolvedValue([BARAT]);

    const { result } = await renderHook(() => useKomsels());

    await waitFor(() => expect(result.current.data).toEqual([BARAT]));
    expect(result.current.errorMessage).toBeNull();
  });

  it("loads an empty list as data, not an error", async () => {
    jest.mocked(fetchKomsels).mockResolvedValue([]);

    const { result } = await renderHook(() => useKomsels());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.data).toEqual([]);
    expect(result.current.errorMessage).toBeNull();
  });

  it("shows the failure and retries", async () => {
    jest.mocked(fetchKomsels).mockRejectedValue(new ApiError({ status: 500, code: "INTERNAL_ERROR", message: "Gagal" }));
    const { result } = await renderHook(() => useKomsels());
    await waitFor(() => expect(result.current.errorMessage).toBe("Gagal"));

    jest.mocked(fetchKomsels).mockResolvedValue([BARAT]);
    await act(async () => result.current.reload());

    await waitFor(() => expect(result.current.data).toEqual([BARAT]));
  });

  it("does not load while disabled", async () => {
    await renderHook(() => useKomsels(false));

    expect(fetchKomsels).not.toHaveBeenCalled();
  });
});

describe("filterKomsels", () => {
  const komsels = [BARAT, SELATAN];

  it.each([
    ["", [BARAT, SELATAN]],
    ["   ", [BARAT, SELATAN]],
    ["sel", [SELATAN]],
    ["BARAT", [BARAT]],
    [" kasih ", [SELATAN]],
    ["budi", []],
    ["KS-01", []],
  ])("matches %j on name or location", (search, expected) => {
    expect(filterKomsels(komsels, search)).toEqual(expected);
  });

  it("handles an empty list", () => {
    expect(filterKomsels([], "sel")).toEqual([]);
  });
});
