import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";

const HOME_ROUTE = "/";

type OpenTab = { name: string; isHidden: boolean; isGuessed: boolean };

// Sends the user Home only when the open tab was known to be available and then
// disappears. A link to a disabled screen stays there and explains itself, even
// on a first launch where the defaults had guessed the feature was on.
export function useLeaveHiddenTab({ name, isHidden, isGuessed }: OpenTab) {
  const router = useRouter();
  const previous = useRef({ name, isHidden, isGuessed });

  useEffect(() => {
    const last = previous.current;
    previous.current = { name, isHidden, isGuessed };
    const wasKnownVisible = last.name === name && !last.isHidden && !last.isGuessed;
    if (wasKnownVisible && isHidden) router.replace(HOME_ROUTE);
  }, [name, isHidden, isGuessed, router]);
}
