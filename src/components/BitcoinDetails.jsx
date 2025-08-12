import React from 'react';

const BitcoinDetails = ({ bitcoinData }) => {
  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-8">
              Bitcoin Deep Dive
            </h2>
            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
              Comprehensive analysis and key metrics for the world's leading cryptocurrency
            </p>

            <div className="space-y-6">
              <div className="flex justify-between items-center py-4 border-b border-gray-700">
                <span className="text-gray-400">All-Time High</span>
                <span className="font-bold text-lg">${bitcoinData.ath.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-gray-700">
                <span className="text-gray-400">All-Time Low</span>
                <span className="font-bold text-lg">${bitcoinData.atl.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-gray-700">
                <span className="text-gray-400">Circulating Supply</span>
                <span className="font-bold text-lg">{bitcoinData.circulating_supply.toLocaleString()} BTC</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-gray-700">
                <span className="text-gray-400">Max Supply</span>
                <span className="font-bold text-lg">{bitcoinData.max_supply.toLocaleString()} BTC</span>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-8 glow">
            <h3 className="text-2xl font-bold mb-8 text-center">Supply Progress</h3>
            <div className="relative">
              <div className="w-full bg-gray-700 rounded-full h-6 mb-6">
                <div 
                  className="bg-gradient-to-r from-orange-400 to-yellow-500 h-6 rounded-full transition-all duration-1000"
                  style={{width: `${(bitcoinData.circulating_supply / bitcoinData.max_supply) * 100}%`}}
                ></div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">
                  {((bitcoinData.circulating_supply / bitcoinData.max_supply) * 100).toFixed(2)}%
                </div>
                <div className="text-gray-400">
                  {(bitcoinData.max_supply - bitcoinData.circulating_supply).toLocaleString()} BTC remaining
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/20">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400">93.5%</div>
                  <div className="text-gray-400 text-sm">Mined</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">6.5%</div>
                  <div className="text-gray-400 text-sm">Remaining</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BitcoinDetails;