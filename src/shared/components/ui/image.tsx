import { Image as NativeImage } from "react-native";
import { cssInterop } from "nativewind";

cssInterop(NativeImage, {
  className: { target: "style" },
});

export { NativeImage as Image };
