'use client';

import { useCallback, useState } from 'react';

interface HookState<T> {
  data: T | null;
  isLoading: boolean;
  isRefreshing: boolean;
  fetchData: () => Promise<void>;
  refreshData: () => Promise<void>;
}

interface HookState<T> {
  data: T | null;
  isLoading: boolean;
  isRefreshing: boolean;
}

export const useDataFetching = <T>(fetch: () => Promise<T>): HookState<T> => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setData(null);
    try {
      const fetchedData = await fetch();
      setData(fetchedData);
    } catch (error) {
      // Handle errors here if necessary
    } finally {
      setIsLoading(false);
    }
  }, [fetch]);

  const refreshData = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const fetchedData = await fetch();
      setData(fetchedData);
    } catch (error) {
      // Handle errors here if necessary
    } finally {
      setIsRefreshing(false);
    }
  }, [fetch]);

  return { data, isLoading, isRefreshing, fetchData, refreshData };
};
