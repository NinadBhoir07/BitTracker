export const mockBitcoinData = {
  current_price: 43750.25,
  price_change_24h: 1450.75,
  price_change_percentage_24h: 3.42,
  market_cap: 854789234567,
  total_volume: 28934567890,
  high_24h: 44250.80,
  low_24h: 41890.30,
  circulating_supply: 19625000,
  max_supply: 21000000,
  ath: 69045.22,
  atl: 67.81,
  fear_greed_index: 72,
  dominance: 51.2
};

export const mockCryptoList = [
  { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 43750.25, change: 3.42, marketCap: 854.7, volume: 28.9, icon: '₿' },
  { id: 2, name: 'Ethereum', symbol: 'ETH', price: 2547.82, change: -1.23, marketCap: 306.2, volume: 15.4, icon: 'Ξ' },
  { id: 3, name: 'Binance Coin', symbol: 'BNB', price: 315.67, change: 2.87, marketCap: 47.3, volume: 2.1, icon: 'B' },
  { id: 4, name: 'Solana', symbol: 'SOL', price: 98.45, change: 5.23, marketCap: 42.1, volume: 3.2, icon: 'S' },
  { id: 5, name: 'Cardano', symbol: 'ADA', price: 0.4567, change: -2.11, marketCap: 16.1, volume: 1.8, icon: 'A' },
  { id: 6, name: 'Dogecoin', symbol: 'DOGE', price: 0.08234, change: 8.45, marketCap: 11.8, volume: 2.4, icon: 'D' },
];

export const mockNews = [
  { id: 1, title: 'Bitcoin Reaches New Monthly High', time: '2 hours ago', category: 'Price' },
  { id: 2, title: 'Major Institution Adopts Bitcoin Treasury Strategy', time: '4 hours ago', category: 'Adoption' },
  { id: 3, title: 'New Bitcoin ETF Approval Expected', time: '6 hours ago', category: 'Regulation' },
  { id: 4, title: 'Mining Difficulty Reaches All-Time High', time: '8 hours ago', category: 'Mining' },
];

export const mockPortfolio = [
  { symbol: 'BTC', amount: 0.5, value: 21875, change: 3.42 },
  { symbol: 'ETH', amount: 8.2, value: 20892, change: -1.23 },
  { symbol: 'BNB', amount: 45, value: 14207, change: 2.87 },
];

export const mockChartData = [
  { time: '00:00', price: 42000 },
  { time: '04:00', price: 42500 },
  { time: '08:00', price: 41800 },
  { time: '12:00', price: 43000 },
  { time: '16:00', price: 43500 },
  { time: '20:00', price: 43750 }
];