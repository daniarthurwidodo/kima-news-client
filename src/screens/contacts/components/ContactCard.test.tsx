import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking } from "react-native";
import { CMS_URL } from "@/shared/config";
import { ContactCard } from "./ContactCard";

const CONTACT = { id: "1", name: "Budi Santoso", role: "Gembala", mobileNumber: "+6281234567890", photoUrl: null };
const WITH_PHOTO = { ...CONTACT, photoUrl: "/uploads/budi.png" };
// The avatar is hidden from screen readers, so these queries must ask for hidden elements.
const HIDDEN = { includeHiddenElements: true };
const MIN_TAP_TARGET_CLASSES = ["h-11", "w-11"];

describe("ContactCard", () => {
  afterEach(() => jest.restoreAllMocks());

  it("shows the name, role and formatted number", async () => {
    await render(<ContactCard contact={CONTACT} />);

    expect(screen.getByText("Budi Santoso")).toBeOnTheScreen();
    expect(screen.getByText("Gembala")).toBeOnTheScreen();
    expect(screen.getByText("0812-3456-7890")).toBeOnTheScreen();
  });

  it("shows initials without the title when there is no photo (AC-11)", async () => {
    await render(<ContactCard contact={{ ...CONTACT, name: "Pdt. Daniel Situmorang" }} />);

    expect(screen.getByText("DS", HIDDEN)).toBeOnTheScreen();
    expect(screen.queryByTestId("contact-photo", HIDDEN)).toBeNull();
  });

  it("shows the photo in place of the initials (AC-13)", async () => {
    await render(<ContactCard contact={WITH_PHOTO} />);

    const photo = screen.getByTestId("contact-photo", HIDDEN);
    expect(photo.props.source).toEqual({ uri: `${CMS_URL}/uploads/budi.png` });
    expect(screen.queryByText("BS", HIDDEN)).toBeNull();
  });

  it("falls back to the initials when the photo cannot load", async () => {
    await render(<ContactCard contact={WITH_PHOTO} />);

    await fireEvent(screen.getByTestId("contact-photo", HIDDEN), "error");

    expect(screen.getByText("BS", HIDDEN)).toBeOnTheScreen();
    expect(screen.queryByTestId("contact-photo", HIDDEN)).toBeNull();
  });

  it("hides the avatar from screen readers", async () => {
    await render(<ContactCard contact={CONTACT} />);

    const avatar = screen.getByTestId("contact-avatar", HIDDEN);
    expect(avatar.props.accessibilityElementsHidden).toBe(true);
    expect(avatar.props.importantForAccessibility).toBe("no-hide-descendants");
    expect(screen.queryByText("BS", { includeHiddenElements: false })).toBeNull();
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
