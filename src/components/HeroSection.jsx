import React, { useState, useEffect } from 'react';

const HeroSection = ({ bitcoinData }) => {
  const [currentPrice, setCurrentPrice] = useState(bitcoinData.current_price);
  const isPositive = bitcoinData.price_change_percentage_24h > 0;

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate live price updates
      const variation = (Math.random() - 0.5) * 100;
      setCurrentPrice(prev => Math.max(0, prev + variation));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen gradient-bg flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gray-900/30"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-32 h-32 bg-orange-500/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-yellow-500/20 rounded-full animate-float" style={{animationDelay: '4s'}}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-md rounded-full px-6 py-2 mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></span>
              <span className="text-sm font-medium">Live Market Data</span>
            </div>

            <h1 className="text-6xl lg:text-8xl font-black mb-6 leading-tight">
              Track <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-500">Bitcoin</span>
            </h1>
            <h2 className="text-2xl lg:text-3xl font-bold mb-8 text-gray-200">
              & Cryptocurrency Markets
            </h2>
            
            <p className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              Real-time prices, advanced analytics, portfolio tracking, and market insights. 
              Stay ahead of the crypto market with professional-grade tools.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button className="bg-white text-gray-900 px-10 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-2xl glow">
                Start Trading
              </button>
              <button className="border-2 border-white/50 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-gray-900 transition-all backdrop-blur-sm">
                View Markets
              </button>
            </div>
          </div>

          <div className="animate-float">
            <div className="glass rounded-3xl p-8 glow">
              <div className="text-center mb-6">
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-2xl flex items-center justify-center text-3xl font-bold text-gray-900">
                    ₿
                  </div>
                  <div className="text-left">
                    <h3 className="text-2xl font-bold">Bitcoin</h3>
                    <p className="text-gray-400">BTC/USD</p>
                  </div>
                </div>
                
                <div className="text-5xl font-black text-white mb-4 animate-pulse-slow">
                  ${currentPrice.toLocaleString(undefined, {maximumFractionDigits: 2})}
                </div>
                
                <div className={`text-2xl font-bold flex items-center justify-center space-x-2 ${
                  isPositive ? 'text-green-400' : 'text-red-400'
                }`}>
                  <span className="text-3xl">
                    {isPositive ? '↗' : '↘'}
                  </span>
                  <span>{isPositive ? '+' : ''}{bitcoinData.price_change_percentage_24h.toFixed(2)}%</span>
                </div>
                
                <div className="text-gray-300 mt-3 text-lg">
                  {isPositive ? '+' : ''}${bitcoinData.price_change_24h.toLocaleString()} (24h)
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/20">
                <div className="text-center">
                  <p className="text-gray-400 text-sm">24h High</p>
                  <p className="text-lg font-bold">${bitcoinData.high_24h.toLocaleString()}</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-400 text-sm">24h Low</p>
                  <p className="text-lg font-bold">${bitcoinData.low_24h.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;