import { formatLongDate, formatMonth, formatShortDate, monthCells, shiftMonth, todayInAppZone } from "./date";

describe("date helpers", () => {
  it("takes today from Jakarta, not UTC", () => {
    expect(todayInAppZone(new Date("2026-12-01T20:00:00Z"))).toBe("2026-12-02");
    expect(todayInAppZone(new Date("2026-12-01T16:59:00Z"))).toBe("2026-12-01");
  });

  it("formats in Indonesian", () => {
    expect(formatLongDate("2026-12-01")).toBe("Selasa, 1 Desember 2026");
    expect(formatMonth("2027-01")).toBe("Januari 2027");
  });

  it("formats a short date for cards", () => {
    expect(formatShortDate("2026-12-01")).toBe("1 Des 2026");
    expect(formatShortDate("2026-08-09")).toBe("9 Agu 2026");
  });

  it("moves between months and years", () => {
    expect(shiftMonth("2026-12", 1)).toBe("2027-01");
    expect(shiftMonth("2026-01", -1)).toBe("2025-12");
  });

  it("lays a month out in Monday-first weeks", () => {
    const cells = monthCells("2026-12");
    expect(cells.slice(0, 3)).toEqual([null, "2026-12-01", "2026-12-02"]);
    expect(cells).toHaveLength(35);
    expect(cells.filter(Boolean)).toHaveLength(31);
    expect(monthCells("2027-02").filter(Boolean)).toHaveLength(28);
  });
});
