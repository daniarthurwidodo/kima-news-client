import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { PortalHost } from "@rn-primitives/portal";
import { fetchRenunganDates } from "@/shared/data/renunganApi";
import { RenunganCalendarSheet } from "./RenunganCalendarSheet";

jest.mock("@/shared/data/renunganApi", () => ({ fetchRenunganDates: jest.fn() }));
jest.mock("@/shared/lib/date", () => ({ ...jest.requireActual("@/shared/lib/date"), todayInAppZone: () => "2026-12-15" }));

// The kit dialog needs native animations; its content is what matters here.
jest.mock("@/shared/components/ui/dialog", () => {
  const Passthrough = ({ children }: { children: React.ReactNode }) => children;
  const { Text } = jest.requireActual("react-native");
  return { Dialog: Passthrough, DialogContent: Passthrough, DialogHeader: Passthrough, DialogTitle: Text };
});

const onSelect = jest.fn();

async function renderSheet() {
  jest.mocked(fetchRenunganDates).mockImplementation(async (month) => [`${month}-10`]);
  await render(
    <>
      <RenunganCalendarSheet selected="2026-12-15" onSelect={onSelect} onClose={jest.fn()} />
      <PortalHost />
    </>,
  );
}
const day = (label: RegExp) => screen.getByRole("button", { name: label });

describe("RenunganCalendarSheet", () => {
  beforeEach(() => jest.clearAllMocks());

  it("opens on the selected month and picks a marked day", async () => {
    await renderSheet();
    expect(await screen.findByText("Desember 2026")).toBeOnTheScreen();
    await waitFor(() => expect(day(/^10 Desember 2026/)).toBeEnabled());

    await fireEvent.press(day(/^10 Desember 2026/));
    expect(onSelect).toHaveBeenCalledWith("2026-12-10");
  });

  it("goes back a month but not past the current one", async () => {
    await renderSheet();
    expect(await screen.findByRole("button", { name: "Bulan berikutnya" })).toBeDisabled();
    await fireEvent.press(screen.getByRole("button", { name: "Bulan sebelumnya" }));

    expect(await screen.findByText("November 2026")).toBeOnTheScreen();
    await waitFor(() => expect(fetchRenunganDates).toHaveBeenCalledWith("2026-11"));
    expect(screen.getByRole("button", { name: "Bulan berikutnya" })).toBeEnabled();
  });
});
