# 📊 Crypto Dashboard

A modern, real-time cryptocurrency dashboard built with Next.js 16, featuring comprehensive market data, interactive charts, and a sleek dark/light theme interface.

## ✨ Features

### 📈 Real-Time Data

- **Live Price Tracking**: Monitor real-time prices for Bitcoin, Ethereum, and Tether
- **Market Statistics**: View total market cap, trading volume, and market dominance
- **24-Hour Changes**: Track price movements and percentage changes
- **Global Market Overview**: Active cryptocurrencies count and market cap fluctuations

### 📊 Data Visualization

- **Interactive Charts**: Beautiful Recharts-powered visualizations
- **Market Table**: Sortable and filterable cryptocurrency listings
- **Market Highlights**: Top trending coins and market categories
- **Exchange Information**: Browse and filter cryptocurrency exchanges

### 🎨 User Interface

- **Dark/Light Theme**: Seamless theme switching with next-themes
- **Responsive Design**: Fully optimized for desktop and mobile devices
- **Modern UI Components**: Built with Radix UI and shadcn/ui
- **Search & Filter**: Advanced search functionality with combobox
- **Pagination**: Navigate through large datasets efficiently
- **CSV Export**: Download crypto data for offline analysis

## 📦 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd crypto_dashboard
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   NEXT_PUBLIC_COINGECKO_API_KEY=your_api_key_here
   ```

   > **Note:** Get your free API key from [CoinGecko](https://www.coingecko.com/en/api)

4. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 API Configuration

This project uses the [CoinGecko API](https://www.coingecko.com/en/api) to fetch cryptocurrency data.

### Endpoints Used:

- `/api/v3/coins/markets` - Market data for cryptocurrencies
- `/api/v3/global` - Global cryptocurrency market data
- `/api/v3/coins/categories` - Market categories
- `/api/v3/exchanges` - Exchange listings
- `/api/v3/coins/{id}/market_chart` - Historical price data

Built with ❤️ using Next.js and the CoinGecko API
