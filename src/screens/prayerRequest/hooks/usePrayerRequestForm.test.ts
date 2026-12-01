import { act, renderHook } from "@testing-library/react-native";
import { ApiError, FeatureDisabledError } from "@/shared/data/httpClient";
import { submitPrayerRequest } from "../data/prayerRequestApi";
import { MAX_DESKRIPSI_LENGTH } from "../models/prayerRequest";
import { usePrayerRequestForm } from "./usePrayerRequestForm";

const mockRefreshFlags = jest.fn();
jest.mock("@/shared/hooks/useFeatureFlag", () => ({
  useRefreshFeatureFlags: () => mockRefreshFlags,
}));
jest.mock("../data/prayerRequestApi", () => ({ submitPrayerRequest: jest.fn() }));

const FILLED = { judul: "  Untuk kesehatan Ibu  ", deskripsi: "  Mohon doa  ", website: "" };

async function fillForm(result: { current: ReturnType<typeof usePrayerRequestForm> }) {
  await act(async () => {
    result.current.updateField("judul", FILLED.judul);
    result.current.updateField("deskripsi", FILLED.deskripsi);
  });
}

describe("usePrayerRequestForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(submitPrayerRequest).mockResolvedValue({ id: "12" });
  });

  it("blocks an empty judul and deskripsi with inline errors and sends nothing", async () => {
    const { result } = await renderHook(() => usePrayerRequestForm());

    let didSend = true;
    await act(async () => {
      didSend = await result.current.submit();
    });

    expect(didSend).toBe(false);
    expect(result.current.fieldErrors).toEqual({ judul: "Judul wajib diisi", deskripsi: "Deskripsi wajib diisi" });
    expect(submitPrayerRequest).not.toHaveBeenCalled();
  });

  it("blocks a deskripsi over the limit", async () => {
    const { result } = await renderHook(() => usePrayerRequestForm());
    await act(async () => {
      result.current.updateField("judul", "Tes");
      result.current.updateField("deskripsi", "a".repeat(MAX_DESKRIPSI_LENGTH + 1));
    });

    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.fieldErrors.deskripsi).toBe("Deskripsi maksimal 1000 karakter");
    expect(submitPrayerRequest).not.toHaveBeenCalled();
  });

  it("sends the trimmed payload and clears the form on success", async () => {
    const { result } = await renderHook(() => usePrayerRequestForm());
    await fillForm(result);

    let didSend = false;
    await act(async () => {
      didSend = await result.current.submit();
    });

    expect(didSend).toBe(true);
    expect(submitPrayerRequest).toHaveBeenCalledWith({ judul: "Untuk kesehatan Ibu", deskripsi: "Mohon doa", website: "" });
    expect(result.current.form).toEqual({ judul: "", deskripsi: "", website: "" });
  });

  it("keeps the form and shows the 429 message", async () => {
    jest.mocked(submitPrayerRequest).mockRejectedValue(
      new ApiError({ status: 429, code: "RATE_LIMITED", message: "Terlalu banyak permohonan. Coba lagi nanti." }),
    );
    const { result } = await renderHook(() => usePrayerRequestForm());
    await fillForm(result);

    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.submitErrorMessage).toBe("Terlalu banyak permohonan. Coba lagi nanti.");
    expect(result.current.form.judul).toBe(FILLED.judul);
  });

  it("maps server field errors under the inputs", async () => {
    jest.mocked(submitPrayerRequest).mockRejectedValue(
      new ApiError({ status: 400, code: "VALIDATION_ERROR", message: "Data tidak valid", fields: { judul: "Judul wajib diisi" } }),
    );
    const { result } = await renderHook(() => usePrayerRequestForm());
    await fillForm(result);

    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.fieldErrors).toEqual({ judul: "Judul wajib diisi" });
  });

  it("shows unavailable and refreshes flags when the feature is off", async () => {
    jest.mocked(submitPrayerRequest).mockRejectedValue(new FeatureDisabledError({ status: 403, code: "FEATURE_DISABLED", message: "x" }));
    const { result } = await renderHook(() => usePrayerRequestForm());
    await fillForm(result);

    await act(async () => {
      await result.current.submit();
    });

    expect(result.current.isUnavailable).toBe(true);
    expect(mockRefreshFlags).toHaveBeenCalledTimes(1);
  });

  it("sends once when submitted twice while a request is in flight", async () => {
    let finish: (value: { id: string }) => void = () => {};
    jest.mocked(submitPrayerRequest).mockReturnValue(new Promise((resolve) => (finish = resolve)));
    const { result } = await renderHook(() => usePrayerRequestForm());
    await fillForm(result);

    let first: Promise<boolean> = Promise.resolve(false);
    let second: Promise<boolean> = Promise.resolve(false);
    await act(async () => {
      first = result.current.submit();
      second = result.current.submit();
    });
    await act(async () => {
      finish({ id: "12" });
      await first;
      await second;
    });

    expect(submitPrayerRequest).toHaveBeenCalledTimes(1);
  });
});
