import React from 'react';
import { mockChartData } from '../data/mockData';

const PriceChart = () => {
  return (
    <section className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Price Analysis</h2>
          <p className="text-xl text-gray-400">
            Bitcoin price movement over the last 24 hours
          </p>
        </div>

        <div className="glass rounded-3xl p-8 glow">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold">BTC/USD Chart</h3>
            <div className="flex space-x-4">
              <button className="px-4 py-2 bg-orange-500 rounded-lg font-semibold text-sm">24H</button>
              <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold text-sm transition-colors">7D</button>
              <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold text-sm transition-colors">1M</button>
            </div>
          </div>

          <div className="h-64 flex items-end justify-between space-x-2">
            {mockChartData.map((point, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-gradient-to-t from-orange-500 to-yellow-500 rounded-t-lg transition-all duration-1000 hover:from-yellow-500 hover:to-orange-500 cursor-pointer"
                  style={{height: `${(point.price - 41500) / 50}px`}}
                  title={`${point.time}: $${point.price.toLocaleString()}`}
                ></div>
                <div className="text-xs text-gray-400 mt-2">{point.time}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-8 mt-8 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">↗ 3.42%</div>
              <div className="text-gray-400 text-sm">24h Change</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">$28.9B</div>
              <div className="text-gray-400 text-sm">24h Volume</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">$854.7B</div>
              <div className="text-gray-400 text-sm">Market Cap</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceChart;