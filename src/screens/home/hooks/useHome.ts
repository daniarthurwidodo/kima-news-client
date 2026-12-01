import { useFeatureFlag } from "@/shared/hooks/useFeatureFlag";
import { useResources } from "@/shared/hooks/useResources";
import { TODAY, useRenungan } from "@/shared/hooks/useRenungan";
import { FEATURE_FLAG } from "@/shared/models/featureFlag";
import { RESOURCE_TYPE } from "@/shared/models/resource";

const RAIL_SIZE = 5;

// Three independent sections: one failure never blocks the others.
export function useHome() {
  const isRenunganEnabled = useFeatureFlag(FEATURE_FLAG.RENUNGAN);
  const isResourcesEnabled = useFeatureFlag(FEATURE_FLAG.RESOURCES);

  const renungan = useRenungan(TODAY, isRenunganEnabled);
  const warta = useResources(RESOURCE_TYPE.WARTA, { pageSize: RAIL_SIZE, enabled: isResourcesEnabled });
  const kotbah = useResources(RESOURCE_TYPE.KOTBAH, { pageSize: RAIL_SIZE, enabled: isResourcesEnabled });

  const refresh = () => {
    renungan.reload();
    warta.reload();
    kotbah.reload();
  };

  // The spinner is for pull-to-refresh only: a section counts once it already showed an answer.
  const isRefreshing = [renungan, warta, kotbah].some(
    (section) => section.isLoading && (section.data !== undefined || section.errorMessage !== null),
  );

  return { renungan, warta, kotbah, isRenunganEnabled, isResourcesEnabled, isRefreshing, refresh };
}
