import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MarketStats from './components/MarketStats';
import TopCryptos from './components/TopCryptos';
import PriceChart from './components/PriceChart';
import BitcoinDetails from './components/BitcoinDetails';
import PortfolioSection from './components/PortfolioSection';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer';
import { mockBitcoinData, mockCryptoList, mockNews } from './data/mockData';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      <Header />
      <HeroSection bitcoinData={mockBitcoinData} />
      <MarketStats bitcoinData={mockBitcoinData} />
      <TopCryptos cryptoList={mockCryptoList} />
      <PriceChart />
      <BitcoinDetails bitcoinData={mockBitcoinData} />
      <PortfolioSection />
      <NewsSection news={mockNews} />
      <Footer />
    </div>
  );
}

export default App;