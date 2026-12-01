import { render, screen } from "@testing-library/react-native";
import { CommunityScreen } from "./community/CommunityScreen";
import { ContactsScreen } from "./contacts/ContactsScreen";
import { GivingScreen } from "./giving/GivingScreen";
import { HomeScreen } from "./home/HomeScreen";
import { ResourcesScreen } from "./resources/ResourcesScreen";

describe("tab screens", () => {
  it.each([
    ["Home", HomeScreen],
    ["Community", CommunityScreen],
    ["Giving", GivingScreen],
    ["Resources", ResourcesScreen],
    ["Contacts", ContactsScreen],
  ])("%s shows its title", async (title, Screen) => {
    await render(<Screen />);
    expect(screen.getByRole("heading", { name: title })).toBeOnTheScreen();
  });
});
