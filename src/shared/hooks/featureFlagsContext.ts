import { createContext } from "react";
import { DEFAULT_FLAGS } from "@/shared/models/featureFlag";

export const FeatureFlagsContext = createContext(DEFAULT_FLAGS);

export const RefreshFeatureFlagsContext = createContext<() => void>(() => {});
