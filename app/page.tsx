'use client';

import { CryptoChart } from '@/components/crypto-chart';
import { CryptoOverview } from '@/components/crypto-overview';
import { Header } from '@/components/Header';
import { MarketHighlights } from '@/components/market-highlights';
import { MarketTable } from '@/components/market-table';
import { PriceCards } from '@/components/price-cards';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTheme } from 'next-themes';

const queryClient = new QueryClient();

export default function Home() {
  const { theme } = useTheme();
  const bgColor = theme === 'dark' ? 'bg-slate-900' : 'bg-slate-100';

  return (
    <div className={`poppins ${bgColor} p-2 min-h-screen`}>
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
