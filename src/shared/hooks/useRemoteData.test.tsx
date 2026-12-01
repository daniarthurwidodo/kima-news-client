import { act, renderHook, waitFor } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { ApiError, FeatureDisabledError } from "@/shared/data/httpClient";
import { RefreshFeatureFlagsContext } from "./featureFlagsContext";
import { useRemoteData } from "./useRemoteData";

jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

const refreshFlags = jest.fn();
const wrapper = ({ children }: { children: ReactNode }) => (
  <RefreshFeatureFlagsContext.Provider value={refreshFlags}>{children}</RefreshFeatureFlagsContext.Provider>
);
const failure = (error: Error) => async () => {
  throw error;
};

async function renderRemote(load: () => Promise<string>, key = "a") {
  return renderHook((props: { requestKey: string }) => useRemoteData(props.requestKey, load), {
    wrapper,
    initialProps: { requestKey: key },
  });
}

describe("useRemoteData", () => {
  beforeEach(() => refreshFlags.mockClear());

  it("loads once, even with an inline loader", async () => {
    const load = jest.fn(async () => "isi");
    const { result } = await renderRemote(() => load());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current).toMatchObject({ data: "isi", errorMessage: null, isUnavailable: false });
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("shows the server message", async () => {
    const error = new ApiError({ status: 500, code: "INTERNAL_ERROR", message: "Terjadi kesalahan pada server" });
    const { result } = await renderRemote(failure(error));

    await waitFor(() => expect(result.current.errorMessage).toBe("Terjadi kesalahan pada server"));
  });

  it("explains a network failure in plain words", async () => {
    const { result } = await renderRemote(failure(new TypeError("Network request failed")));

    await waitFor(() => expect(result.current.errorMessage).toBe("Tidak bisa terhubung ke server"));
  });

  it("marks a disabled feature unavailable and refetches the flags", async () => {
    const error = new FeatureDisabledError({ status: 403, code: "FEATURE_DISABLED", message: "x" });
    const { result } = await renderRemote(failure(error));

    await waitFor(() => expect(result.current.isUnavailable).toBe(true));
    expect(result.current.errorMessage).toBeNull();
    expect(refreshFlags).toHaveBeenCalledTimes(1);
  });

  it("reloads on demand and keeps the data on screen meanwhile", async () => {
    let value = "lama";
    const { result } = await renderRemote(async () => value);
    await waitFor(() => expect(result.current.data).toBe("lama"));

    value = "baru";
    await act(async () => result.current.reload());
    await waitFor(() => expect(result.current.data).toBe("baru"));
  });

  it("does not load while disabled, then loads once it is enabled", async () => {
    const load = jest.fn(async () => "isi");
    const { rerender } = await renderHook(
      (props: { enabled: boolean }) => useRemoteData("a", load, props.enabled),
      { wrapper, initialProps: { enabled: false } },
    );

    expect(load).not.toHaveBeenCalled();
    await rerender({ enabled: true });

    await waitFor(() => expect(load).toHaveBeenCalledTimes(1));
  });

  it("drops the old data when the key changes", async () => {
    let finish: (value: string) => void = () => {};
    const values = [Promise.resolve("a"), new Promise<string>((resolve) => (finish = resolve))];
    const { result, rerender } = await renderRemote(() => values.shift() as Promise<string>);
    await waitFor(() => expect(result.current.data).toBe("a"));

    await rerender({ requestKey: "b" });
    expect(result.current).toMatchObject({ data: undefined, isLoading: true });

    await act(async () => finish("b"));
    expect(result.current.data).toBe("b");
  });
});
