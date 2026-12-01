import type { ReactNode } from "react";
import { ErrorView } from "@/shared/components/ErrorView";
import { FeatureUnavailableMessage } from "@/shared/components/FeatureUnavailableView";
import { LoadingView } from "@/shared/components/LoadingView";
import type { RemoteData } from "@/shared/hooks/useRemoteData";

const FALLBACK_ERROR_MESSAGE = "Gagal memuat data";

type RemoteContentProps<Data> = { remote: RemoteData<Data>; children: (data: Data) => ReactNode };

// The loading, error and "feature off" states of one `useRemoteData` result. Empty lists are the caller's job.
export function RemoteContent<Data>({ remote, children }: RemoteContentProps<Data>) {
  const { data, isLoading, errorMessage, isUnavailable, reload } = remote;
  if (isUnavailable) return <FeatureUnavailableMessage />;
  if (data !== undefined) return children(data);
  if (isLoading) return <LoadingView />;
  return <ErrorView message={errorMessage ?? FALLBACK_ERROR_MESSAGE} onRetry={reload} />;
}
