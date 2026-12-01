import { render } from "@testing-library/react-native";
import type { ComponentType } from "react";
import { FeatureFlagsContext } from "@/shared/hooks/featureFlagsContext";
import { DEFAULT_FLAGS, FeatureFlagMap } from "@/shared/models/featureFlag";

export async function renderWithFlags(Screen: ComponentType, overrides: Partial<FeatureFlagMap> = {}) {
  await render(
    <FeatureFlagsContext.Provider value={{ ...DEFAULT_FLAGS, ...overrides }}>
      <Screen />
    </FeatureFlagsContext.Provider>,
  );
}
