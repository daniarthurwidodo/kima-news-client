import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking } from "react-native";
import { ContactCard } from "./ContactCard";

const CONTACT = { id: "1", name: "Budi Santoso", role: "Gembala", mobileNumber: "+6281234567890" };
const MIN_TAP_TARGET_CLASSES = ["h-11", "w-11"];

describe("ContactCard", () => {
  afterEach(() => jest.restoreAllMocks());

  it("shows the name, role and formatted number", async () => {
    await render(<ContactCard contact={CONTACT} />);

    expect(screen.getByText("Budi Santoso")).toBeOnTheScreen();
    expect(screen.getByText("Gembala")).toBeOnTheScreen();
    expect(screen.getByText("0812-3456-7890")).toBeOnTheScreen();
  });

  it("opens the dialer with the +62 number (AC-4)", async () => {
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<ContactCard contact={CONTACT} />);

    await fireEvent.press(screen.getByRole("button", { name: "Telepon Budi Santoso" }));

    expect(open).toHaveBeenCalledWith("tel:+6281234567890");
  });

  it("opens WhatsApp without the + (AC-5)", async () => {
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<ContactCard contact={CONTACT} />);

    await fireEvent.press(screen.getByRole("button", { name: "WhatsApp Budi Santoso" }));

    expect(open).toHaveBeenCalledWith("https://wa.me/6281234567890");
  });

  it("labels both buttons with the name and gives them a 44×44 target (AC-7)", async () => {
    await render(<ContactCard contact={CONTACT} />);

    for (const name of ["Telepon Budi Santoso", "WhatsApp Budi Santoso"]) {
      const classNames = String(screen.getByRole("button", { name }).props.className ?? "").split(" ");
      expect(classNames).toEqual(expect.arrayContaining(MIN_TAP_TARGET_CLASSES));
    }
  });
});
