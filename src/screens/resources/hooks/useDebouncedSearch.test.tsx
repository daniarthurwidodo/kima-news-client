import { act, renderHook } from "@testing-library/react-native";
import { SEARCH_DEBOUNCE_MS, useDebouncedSearch } from "./useDebouncedSearch";

describe("useDebouncedSearch", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("returns the trimmed text once typing pauses", async () => {
    const { result, rerender } = await renderHook((props: { search: string }) => useDebouncedSearch(props.search), {
      initialProps: { search: "" },
    });

    await act(async () => rerender({ search: "  natal " }));
    expect(result.current).toBe("");

    await act(async () => jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS));
    expect(result.current).toBe("natal");
  });

  it("waits again while typing continues", async () => {
    const { result, rerender } = await renderHook((props: { search: string }) => useDebouncedSearch(props.search), {
      initialProps: { search: "" },
    });

    await act(async () => rerender({ search: "natal" }));
    await act(async () => jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS / 2));
    await act(async () => rerender({ search: "natal k" }));
    await act(async () => jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS / 2));

    expect(result.current).toBe("");

    await act(async () => jest.advanceTimersByTime(SEARCH_DEBOUNCE_MS));
    expect(result.current).toBe("natal k");
  });
});
