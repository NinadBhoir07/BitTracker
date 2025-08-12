import React, { useState } from 'react';
import { mockPortfolio } from '../data/mockData';

const PortfolioSection = () => {
  const [portfolio] = useState(mockPortfolio);
  const totalValue = portfolio.reduce((sum, coin) => sum + coin.value, 0);

  return (
    <section id="portfolio" className="py-20 gradient-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Portfolio Tracker</h2>
          <p className="text-xl text-gray-400">
            Track your cryptocurrency investments in real-time
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="glass rounded-3xl p-8 glow">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">Your Holdings</h3>
                <div className="text-right">
                  <div className="text-3xl font-bold">${totalValue.toLocaleString()}</div>
                  <div className="text-green-400 text-sm">+$2,347 (4.2%)</div>
                </div>
              </div>

              <div className="space-y-6">
                {portfolio.map((holding, index) => (
                  <div key={index} className="flex items-center justify-between p-6 bg-white/5 rounded-2xl">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-xl flex items-center justify-center font-bold text-lg text-gray-900">
                        {holding.symbol === 'BTC' ? '₿' : holding.symbol === 'ETH' ? 'Ξ' : 'B'}
                      </div>
                      <div>
                        <div className="font-bold text-lg">{holding.symbol}</div>
                        <div className="text-gray-400">{holding.amount} coins</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">${holding.value.toLocaleString()}</div>
                      <div className={`text-sm ${holding.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {holding.change > 0 ? '+' : ''}{holding.change}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="glass rounded-3xl p-8 glow">
              <h3 className="text-xl font-bold mb-6">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Value</span>
                  <span className="font-bold">${totalValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">24h Change</span>
                  <span className="text-green-400 font-bold">+4.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Best Performer</span>
                  <span className="font-bold">BTC</span>
                </div>
              </div>
            </div>

            <div className="glass rounded-3xl p-8 glow">
              <h3 className="text-xl font-bold mb-6">Price Alerts</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                  <div>
                    <div className="font-semibold">BTC Alert</div>
                    <div className="text-sm text-gray-400">Price target: $45,000</div>
                  </div>
                  <div className="text-orange-400">🔔</div>
                </div>
                <button className="w-full py-3 border-2 border-dashed border-gray-600 rounded-xl text-gray-400 hover:border-orange-400 hover:text-orange-400 transition-colors">
                  + Add Alert
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;