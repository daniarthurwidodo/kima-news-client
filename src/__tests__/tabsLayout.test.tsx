import { renderRouter, screen } from "expo-router/testing-library";
import TabsLayout from "../app/(tabs)/_layout";

const TAB_LABELS = /^(Home|Community|Giving|Resources|Contacts)$/;
const EmptyScreen = () => null;

describe("tabs layout", () => {
  it("shows the five tabs in order", async () => {
    await renderRouter({
      "(tabs)/_layout": TabsLayout,
      "(tabs)/index": EmptyScreen,
      "(tabs)/community": EmptyScreen,
      "(tabs)/giving": EmptyScreen,
      "(tabs)/resources": EmptyScreen,
      "(tabs)/contacts": EmptyScreen,
    });

    const labels = screen.getAllByText(TAB_LABELS).map((label) => label.props.children);
    expect(labels).toEqual(["Home", "Community", "Giving", "Resources", "Contacts"]);
  });
});
