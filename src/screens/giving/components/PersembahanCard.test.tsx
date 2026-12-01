import { fireEvent, render, screen } from "@testing-library/react-native";
import * as Clipboard from "expo-clipboard";
import { Linking } from "react-native";
import { PersembahanCard } from "./PersembahanCard";

jest.mock("expo-clipboard", () => ({ setStringAsync: jest.fn() }));

const ITEM = {
  id: "1", jenis: "Persepuluhan", pic: "Budi", picPhone: "+6281234567890", accountNumber: "1234567890",
  bankName: "BCA", accountHolder: "GKI Kima", sortOrder: 1,
};
// NativeWind classes don't resolve to styles under jest: h-11 / w-11 are 44px, at every breakpoint.
const classesOf = (element: { props: { className?: string } }) => element.props.className?.split(" ") ?? [];
const SHRINKING_CLASSES = ["sm:h-9", "sm:w-9", "sm:h-10", "sm:w-10"];

describe("PersembahanCard", () => {
  afterEach(() => jest.restoreAllMocks());
  beforeEach(() => jest.mocked(Clipboard.setStringAsync).mockResolvedValue(true));

  it("shows the jenis, bank, account, holder and PIC with the local phone format (AC-3)", async () => {
    await render(<PersembahanCard persembahan={ITEM} />);

    expect(screen.getByText("Persepuluhan")).toBeOnTheScreen();
    expect(screen.getByText("BCA")).toBeOnTheScreen();
    expect(screen.getByText("1234567890")).toBeOnTheScreen();
    expect(screen.getByText("a.n. GKI Kima")).toBeOnTheScreen();
    expect(screen.getByText("Budi")).toBeOnTheScreen();
    expect(screen.getByText("0812-3456-7890")).toBeOnTheScreen();
  });

  it("copies the account digits when the copy icon is tapped (AC-5)", async () => {
    await render(<PersembahanCard persembahan={ITEM} />);

    await fireEvent.press(screen.getByRole("button", { name: "Salin nomor rekening" }));

    expect(Clipboard.setStringAsync).toHaveBeenCalledWith("1234567890");
  });

  it("dials the PIC when the phone is tapped (AC-6)", async () => {
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<PersembahanCard persembahan={ITEM} />);

    await fireEvent.press(screen.getByRole("button", { name: "Telepon Budi 0812-3456-7890" }));

    expect(open).toHaveBeenCalledWith("tel:+6281234567890");
  });

  it("gives the copy and call controls a 44×44 tap target (AC-8)", async () => {
    await render(<PersembahanCard persembahan={ITEM} />);

    const copyClasses = classesOf(screen.getByRole("button", { name: "Salin nomor rekening" }));
    const callClasses = classesOf(screen.getByRole("button", { name: "Telepon Budi 0812-3456-7890" }));

    expect(copyClasses).toEqual(expect.arrayContaining(["h-11", "w-11"]));
    expect(copyClasses.filter((name) => SHRINKING_CLASSES.includes(name))).toEqual([]);
    expect(callClasses).toContain("h-11");
  });
});
