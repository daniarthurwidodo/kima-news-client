import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { Image } from "./image";

describe("Image", () => {
  it("turns className into a native style", () => {
    render(<Image accessibilityLabel="foto" source={{ uri: "https://x/a.png" }} className="aspect-video w-full" />);

    const style = StyleSheet.flatten(screen.getByLabelText("foto").props.style);
    expect(style).toEqual(expect.objectContaining({ aspectRatio: 16 / 9, width: "100%" }));
  });
});
