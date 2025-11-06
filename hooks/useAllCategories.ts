'use client';

import { useQuery } from '@tanstack/react-query';

import { fetchAllCategories } from '../data/categories';

export function useAllCategories() {
  return useQuery<unknown[], Error>({
    queryKey: ['allCategories'],
    queryFn: async () => {
      const data = await fetchAllCategories();
      return data;
    },
    staleTime: 1000000,
  });
}
