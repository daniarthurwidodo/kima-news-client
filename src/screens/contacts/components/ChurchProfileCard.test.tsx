import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking } from "react-native";
import { ChurchProfileCard } from "./ChurchProfileCard";

const NAME_ONLY = {
  name: "Kima", logoUrl: null, address: null, mapsUrl: null, youtubeUrl: null, instagramUrl: null,
  facebookUrl: null, websiteUrl: null, whatsappNumber: null,
};
const FULL = {
  name: "Kima", logoUrl: "https://x.public.blob.vercel-storage.com/logo.png", address: "Jl. Damai 1",
  mapsUrl: "https://maps.app.goo.gl/abc", youtubeUrl: "https://youtube.com/@kima",
  instagramUrl: "https://instagram.com/kima", facebookUrl: "https://facebook.com/kima",
  websiteUrl: "https://kima.or.id", whatsappNumber: "+6281234567890",
};
const LINK_BUTTONS = [
  ["Buka YouTube", "https://youtube.com/@kima"],
  ["Buka Instagram", "https://instagram.com/kima"],
  ["Buka Facebook", "https://facebook.com/kima"],
  ["Buka website", "https://kima.or.id"],
  ["WhatsApp gereja", "https://wa.me/6281234567890"],
];
const MIN_TAP_TARGET_CLASSES = ["h-11", "w-11"];
const SHRINKING_CLASS = /^sm:[hw]-/;

describe("ChurchProfileCard", () => {
  afterEach(() => jest.restoreAllMocks());

  it("shows only the name when nothing else is set (AC-7)", async () => {
    await render(<ChurchProfileCard profile={NAME_ONLY} />);

    expect(screen.getByText("Kima")).toBeOnTheScreen();
    expect(screen.queryByTestId("church-logo")).toBeNull();
    expect(screen.queryByTestId("church-links")).toBeNull();
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it("shows the logo, name and address", async () => {
    await render(<ChurchProfileCard profile={FULL} />);

    expect(screen.getByTestId("church-logo").props.source).toEqual({ uri: FULL.logoUrl });
    expect(screen.getByText("Jl. Damai 1")).toBeOnTheScreen();
  });

  it("opens the map from the address when a map link is set", async () => {
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<ChurchProfileCard profile={FULL} />);

    await fireEvent.press(screen.getByRole("button", { name: "Buka alamat di Google Maps" }));

    expect(open).toHaveBeenCalledWith("https://maps.app.goo.gl/abc");
  });

  it("shows an address without a map link as plain text", async () => {
    await render(<ChurchProfileCard profile={{ ...NAME_ONLY, address: "Jl. Damai 1" }} />);

    expect(screen.getByText("Jl. Damai 1")).toBeOnTheScreen();
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it.each(LINK_BUTTONS)("%s opens %s (AC-5)", async (name, url) => {
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<ChurchProfileCard profile={FULL} />);

    await fireEvent.press(screen.getByRole("button", { name }));

    expect(open).toHaveBeenCalledWith(url);
  });

  it("hides the buttons of links that are not set (AC-3)", async () => {
    await render(<ChurchProfileCard profile={{ ...FULL, facebookUrl: null }} />);

    expect(screen.queryByRole("button", { name: "Buka Facebook" })).toBeNull();
    expect(screen.getByRole("button", { name: "Buka Instagram" })).toBeOnTheScreen();
  });

  it("labels every link button and gives it a 44×44 target on phones and tablets (AC-10)", async () => {
    await render(<ChurchProfileCard profile={FULL} />);

    for (const [name] of LINK_BUTTONS) {
      const classNames = String(screen.getByRole("button", { name }).props.className ?? "").split(" ");
      expect(classNames).toEqual(expect.arrayContaining(MIN_TAP_TARGET_CLASSES));
      expect(classNames.filter((className) => SHRINKING_CLASS.test(className))).toEqual([]);
    }
  });
});
