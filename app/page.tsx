'use client';

import { CryptoChart } from '@/components/crypto-chart';
import { CryptoOverview } from '@/components/crypto-overview';
import { Header } from '@/components/Header';
import { MarketHighlights } from '@/components/market-highlights';
import { MarketTable } from '@/components/market-table';
import { PriceCards } from '@/components/price-cards';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function Home() {
  return (
    <div className='poppins bg-slate-100 dark:bg-slate-900 p-2 min-h-screen'>
      <QueryClientProvider client={queryClient}>
        <Header />
        <div className=' grid grid-cols-[2fr_1.1fr] mt-4 max-md:grid-cols-1'>
          <div>
            <PriceCards />
            <CryptoChart />
            <MarketTable />
          </div>
          <div className='m-5 ml-0'>
            <CryptoOverview />
            <MarketHighlights />
          </div>
        </div>
      </QueryClientProvider>
    </div>
  );
}
