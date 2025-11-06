'use client';

import { useQuery } from '@tanstack/react-query';

import { Exchange, fetchExchanges } from '../data/exchanges';

export function useExchanges() {
  return useQuery<Exchange[], Error>({
    queryKey: ['exchanges'],
    queryFn: async () => {
      const data = await fetchExchanges();
      return data;
    },

    staleTime: 1000000,
  });
}
