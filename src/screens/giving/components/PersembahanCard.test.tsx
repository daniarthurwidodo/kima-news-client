import { fireEvent, render, screen } from "@testing-library/react-native";
import * as Clipboard from "expo-clipboard";
import { Linking } from "react-native";
import { PersembahanCard } from "./PersembahanCard";

jest.mock("expo-clipboard", () => ({ setStringAsync: jest.fn() }));

const ITEM = {
  id: "1", jenis: "Persepuluhan", pic: { name: "Sari", mobileNumber: "+6281234567890" }, accountNumber: "1234567890",
  bankName: "BCA", accountHolder: "GKI Kima", sortOrder: 1,
};
const CALL_LABEL = "Telepon Sari 0812-3456-7890";
// NativeWind classes don't resolve to styles under jest: h-11 / w-11 are 44px, at every breakpoint.
const classesOf = (element: { props: { className?: string } }) => element.props.className?.split(" ") ?? [];
const SHRINKING_CLASSES = ["sm:h-9", "sm:w-9", "sm:h-10", "sm:w-10"];

describe("PersembahanCard", () => {
  afterEach(() => jest.restoreAllMocks());
  beforeEach(() => jest.mocked(Clipboard.setStringAsync).mockResolvedValue(true));

  it("shows the jenis, bank, account, holder and the PIC contact with the local phone format (AC-9)", async () => {
    await render(<PersembahanCard persembahan={ITEM} />);

    expect(screen.getByText("Persepuluhan")).toBeOnTheScreen();
    expect(screen.getByText("BCA")).toBeOnTheScreen();
    expect(screen.getByText("1234567890")).toBeOnTheScreen();
    expect(screen.getByText("a.n. GKI Kima")).toBeOnTheScreen();
    expect(screen.getByText("Sari")).toBeOnTheScreen();
    expect(screen.getByText("0812-3456-7890")).toBeOnTheScreen();
  });

  it("copies the account digits when the copy icon is tapped (AC-5)", async () => {
    await render(<PersembahanCard persembahan={ITEM} />);

    await fireEvent.press(screen.getByRole("button", { name: "Salin nomor rekening" }));

    expect(Clipboard.setStringAsync).toHaveBeenCalledWith("1234567890");
  });

  it("dials the PIC contact's number when the phone is tapped (AC-6, AC-9)", async () => {
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<PersembahanCard persembahan={ITEM} />);

    await fireEvent.press(screen.getByRole("button", { name: CALL_LABEL }));

    expect(open).toHaveBeenCalledWith("tel:+6281234567890");
  });

  it("hides the PIC row when the PIC contact is gone, keeping the rest (AC-11)", async () => {
    await render(<PersembahanCard persembahan={{ ...ITEM, pic: null }} />);

    expect(screen.getByText("Persepuluhan")).toBeOnTheScreen();
    expect(screen.getByRole("button", { name: "Salin nomor rekening" })).toBeOnTheScreen();
    expect(screen.queryByRole("button", { name: /^Telepon/ })).toBeNull();
    expect(screen.queryByText("0812-3456-7890")).toBeNull();
  });

  it("gives the copy and call controls a 44×44 tap target (AC-8)", async () => {
    await render(<PersembahanCard persembahan={ITEM} />);

    const copyClasses = classesOf(screen.getByRole("button", { name: "Salin nomor rekening" }));
    const callClasses = classesOf(screen.getByRole("button", { name: CALL_LABEL }));

    expect(copyClasses).toEqual(expect.arrayContaining(["h-11", "w-11"]));
    expect(copyClasses.filter((name) => SHRINKING_CLASSES.includes(name))).toEqual([]);
    expect(callClasses).toContain("h-11");
  });
});
