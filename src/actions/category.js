import useSWR from 'swr';
import { useMemo } from 'react';

import { fetcher, endpoints } from 'src/utils/axios';

const swrOptions = {
  revalidateIfStale: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
};
const url = endpoints.categories;
export function useGetCategories() {
  const { data, isLoading, error, isValidating } = useSWR(url, fetcher, swrOptions);

  const categories = useMemo(
    () => ({
      categories: data?.data || [],
      categoriesLoading: isLoading,
      categoriesError: error,
      categoriesValidating: isValidating,
      categoriesEmpty: !isLoading && !data?.data.length,
    }),

    [data?.data, error, isLoading, isValidating]
  );
  return categories;
}

export function useGetCategory(categoryId) {
  const { data, isLoading, error, isValidating } = useSWR(
    `${url}/${categoryId}`,
    fetcher,
    swrOptions
  );

  const memoizedValue = useMemo(
    () => ({
      category: data?.data,
      categoryLoading: isLoading,
      categoryError: error,
      categoryValidating: isValidating,
    }),
    [data?.data, error, isLoading, isValidating]
  );

  return memoizedValue;
}
