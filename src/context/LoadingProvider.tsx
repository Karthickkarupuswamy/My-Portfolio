import {
  PropsWithChildren,
  useCallback,
  useMemo,
  useState,
} from "react";
import Loading from "../components/Loading";
import { LoadingContext } from "./loadingContext";

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoadingState] = useState(0);
  const [assetReady, setAssetReady] = useState(false);

  const setLoading = useCallback((percent: number) => {
    setLoadingState((prev) => Math.max(prev, Math.min(100, percent)));
  }, []);

  const markAssetReady = useCallback(() => {
    setAssetReady(true);
    setLoadingState(100);
  }, []);

  const value = useMemo(
    () => ({
      isLoading,
      setIsLoading,
      setLoading,
      markAssetReady,
      assetReady,
    }),
    [isLoading, setLoading, markAssetReady, assetReady]
  );

  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loading percent={loading} assetReady={assetReady} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};
