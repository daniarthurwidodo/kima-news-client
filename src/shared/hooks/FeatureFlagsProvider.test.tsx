import { act, fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { AppState, Text } from "react-native";
import { fetchFeatureFlags } from "@/shared/data/featureFlagsApi";
import { readCachedFlags, writeCachedFlags } from "@/shared/data/featureFlagsCache";
import { DEFAULT_FLAGS } from "@/shared/models/featureFlag";
import { FeatureFlagsProvider } from "./FeatureFlagsProvider";
import { useFeatureFlag, useRefreshFeatureFlags } from "./useFeatureFlag";

jest.mock("@/shared/data/featureFlagsApi", () => ({ fetchFeatureFlags: jest.fn() }));
jest.mock("@/shared/data/featureFlagsCache", () => ({ readCachedFlags: jest.fn(), writeCachedFlags: jest.fn() }));
jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

let changeAppState: (state: string) => void = () => {};

function Probe() {
  const refresh = useRefreshFeatureFlags();
  return <Text onPress={refresh}>{useFeatureFlag("persembahan") ? "giving on" : "giving off"}</Text>;
}

async function renderProvider() {
  await render(
    <FeatureFlagsProvider>
      <Probe />
    </FeatureFlagsProvider>,
  );
}

const offline = () => jest.mocked(fetchFeatureFlags).mockRejectedValue(new Error("offline"));

describe("FeatureFlagsProvider", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(readCachedFlags).mockResolvedValue(null);
    jest.spyOn(AppState, "addEventListener").mockImplementation((_type, listener) => {
      changeAppState = listener as (state: string) => void;
      return { remove: jest.fn() } as unknown as ReturnType<typeof AppState.addEventListener>;
    });
  });

  it("shows every feature when offline with no cache", async () => {
    offline();
    await renderProvider();
    expect(await screen.findByText("giving on")).toBeOnTheScreen();
  });

  it("applies the cached flags before the network answers", async () => {
    jest.mocked(readCachedFlags).mockResolvedValue({ ...DEFAULT_FLAGS, persembahan: false });
    jest.mocked(fetchFeatureFlags).mockReturnValue(new Promise(() => {}));
    await renderProvider();
    expect(await screen.findByText("giving off")).toBeOnTheScreen();
  });

  it("applies and caches the server flags", async () => {
    jest.mocked(fetchFeatureFlags).mockResolvedValue({ persembahan: false });
    await renderProvider();

    expect(await screen.findByText("giving off")).toBeOnTheScreen();
    expect(writeCachedFlags).toHaveBeenCalledWith({ ...DEFAULT_FLAGS, persembahan: false });
  });

  it("refetches when the app returns to the foreground", async () => {
    jest.mocked(fetchFeatureFlags).mockResolvedValue({ persembahan: true });
    await renderProvider();
    await waitFor(() => expect(fetchFeatureFlags).toHaveBeenCalledTimes(1));

    jest.mocked(fetchFeatureFlags).mockResolvedValue({ persembahan: false });
    await act(async () => changeAppState("background"));
    expect(fetchFeatureFlags).toHaveBeenCalledTimes(1);
    await act(async () => changeAppState("active"));

    expect(await screen.findByText("giving off")).toBeOnTheScreen();
  });

  it("lets a screen ask for a refresh", async () => {
    jest.mocked(fetchFeatureFlags).mockResolvedValue({ persembahan: true });
    await renderProvider();
    await waitFor(() => expect(fetchFeatureFlags).toHaveBeenCalledTimes(1));

    jest.mocked(fetchFeatureFlags).mockResolvedValue({ persembahan: false });
    await fireEvent.press(screen.getByText("giving on"));

    expect(await screen.findByText("giving off")).toBeOnTheScreen();
  });

  it("keeps the last good value when a refresh fails", async () => {
    jest.mocked(fetchFeatureFlags).mockResolvedValue({ persembahan: false });
    await renderProvider();
    expect(await screen.findByText("giving off")).toBeOnTheScreen();

    offline();
    await act(async () => changeAppState("active"));

    expect(fetchFeatureFlags).toHaveBeenCalledTimes(2);
    expect(screen.getByText("giving off")).toBeOnTheScreen();
  });
});
