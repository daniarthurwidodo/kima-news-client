import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking } from "react-native";
import type { Komsel } from "@/screens/community/models/komsel";
import { KomselCard } from "./KomselCard";

jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

const KOMSEL: Komsel = {
  id: "1", code: "KS-01", name: "Komsel Barat", location: "Jl. Merdeka 1",
  pic: { name: "Budi Santoso", mobileNumber: "+6281234567890" },
};
const MIN_TAP_TARGET_CLASSES = ["h-11", "w-11"];

function spyOpenUrl() {
  return jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
}

describe("KomselCard", () => {
  afterEach(() => jest.restoreAllMocks());

  it("shows the code, PIC name and location", async () => {
    await render(<KomselCard komsel={KOMSEL} />);

    for (const value of ["KS-01", "Budi Santoso", "Jl. Merdeka 1"]) expect(screen.getByText(value)).toBeOnTheScreen();
  });

  it("opens the dialer with the PIC's +62 number (AC-14)", async () => {
    const open = spyOpenUrl();
    await render(<KomselCard komsel={KOMSEL} />);

    await fireEvent.press(screen.getByRole("button", { name: "Telepon Budi Santoso" }));

    expect(open).toHaveBeenCalledWith("tel:+6281234567890");
  });

  it("opens WhatsApp with the PIC's number without the + (AC-14)", async () => {
    const open = spyOpenUrl();
    await render(<KomselCard komsel={KOMSEL} />);

    await fireEvent.press(screen.getByRole("button", { name: "WhatsApp Budi Santoso" }));

    expect(open).toHaveBeenCalledWith("https://wa.me/6281234567890");
  });

  it("gives the call and WhatsApp buttons the shared 44×44 target", async () => {
    await render(<KomselCard komsel={KOMSEL} />);

    for (const name of ["Telepon Budi Santoso", "WhatsApp Budi Santoso"]) {
      const classNames = String(screen.getByRole("button", { name }).props.className ?? "").split(" ");
      expect(classNames).toEqual(expect.arrayContaining(MIN_TAP_TARGET_CLASSES));
    }
  });

  it("hides the PIC row when the contact is gone, and keeps the card (AC-11)", async () => {
    await render(<KomselCard komsel={{ ...KOMSEL, pic: null }} />);

    expect(screen.getByText("Komsel Barat")).toBeOnTheScreen();
    expect(screen.queryByRole("button", { name: /^Telepon/ })).toBeNull();
    expect(screen.queryByRole("button", { name: /^WhatsApp/ })).toBeNull();
  });

  it("opens Google Maps searching for the location (AC-13)", async () => {
    const open = spyOpenUrl();
    await render(<KomselCard komsel={KOMSEL} />);

    await fireEvent.press(screen.getByRole("button", { name: "Buka Jl. Merdeka 1 di Google Maps" }));

    expect(open).toHaveBeenCalledWith("https://www.google.com/maps/search/?api=1&query=Jl.%20Merdeka%201");
  });

  it("encodes characters that would break the maps query", async () => {
    const open = spyOpenUrl();
    await render(<KomselCard komsel={{ ...KOMSEL, location: "Ruko A&B #3" }} />);

    await fireEvent.press(screen.getByRole("button", { name: "Buka Ruko A&B #3 di Google Maps" }));

    expect(open).toHaveBeenCalledWith("https://www.google.com/maps/search/?api=1&query=Ruko%20A%26B%20%233");
  });

  it("shows no contact photo (07 AC-16)", async () => {
    await render(<KomselCard komsel={KOMSEL} />);

    expect(screen.queryByTestId("contact-photo", { includeHiddenElements: true })).toBeNull();
    expect(screen.queryByTestId("contact-avatar", { includeHiddenElements: true })).toBeNull();
  });
});
