import { fireEvent, render, screen } from "@testing-library/react-native";
import { CalendarMonthGrid } from "./CalendarMonthGrid";

const onSelect = jest.fn();

async function renderGrid() {
  await render(
    <CalendarMonthGrid month="2026-12" today="2026-12-15" selected="2026-12-15"
      markedDates={["2026-12-10", "2026-12-15", "2026-12-20"]} onSelect={onSelect} />,
  );
}
const day = (label: RegExp) => screen.getByRole("button", { name: label });

describe("CalendarMonthGrid", () => {
  beforeEach(() => onSelect.mockClear());

  it("picks a day that has a renungan", async () => {
    await renderGrid();
    await fireEvent.press(day(/^10 Desember 2026, ada renungan/));
    expect(onSelect).toHaveBeenCalledWith("2026-12-10");
  });

  it.each([
    ["an empty day", /^11 Desember 2026/],
    ["a future day, even with a renungan", /^20 Desember 2026/],
  ])("ignores %s", async (_name, label) => {
    await renderGrid();
    expect(day(label)).toBeDisabled();
    await fireEvent.press(day(label));
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("marks the selected day", async () => {
    await renderGrid();
    expect(day(/^15 Desember 2026/)).toBeSelected();
    expect(day(/^10 Desember 2026/)).not.toBeSelected();
  });

  it("starts the week on Monday", async () => {
    await renderGrid();
    const names = screen.getAllByText(/^(Sen|Sel|Rab|Kam|Jum|Sab|Min)$/).map((node) => node.props.children);
    expect(names).toEqual(["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]);
  });
});
