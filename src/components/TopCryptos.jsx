import React from 'react';

const TopCryptos = ({ cryptoList }) => {
  return (
    <section id="markets" className="py-20 bg-gray-800 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Top Cryptocurrencies</h2>
          <p className="text-xl text-gray-400">
            Track the most popular cryptocurrencies by market cap
          </p>
        </div>

        <div className="glass rounded-3xl overflow-hidden glow">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400 uppercase tracking-wider">24h %</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400 uppercase tracking-wider">Market Cap</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400 uppercase tracking-wider">Volume</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {cryptoList.map((crypto, index) => (
                  <tr key={crypto.id} className="hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="px-6 py-6 text-gray-400 font-medium">{index + 1}</td>
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-xl flex items-center justify-center font-bold text-lg text-gray-900">
                          {crypto.icon}
                        </div>
                        <div>
                          <div className="font-semibold text-lg">{crypto.name}</div>
                          <div className="text-gray-400 text-sm">{crypto.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-right font-bold text-lg">
                      ${crypto.price.toLocaleString(undefined, {maximumFractionDigits: crypto.price < 1 ? 4 : 2})}
                    </td>
                    <td className={`px-6 py-6 text-right font-bold ${
                      crypto.change > 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {crypto.change > 0 ? '+' : ''}{crypto.change.toFixed(2)}%
                    </td>
                    <td className="px-6 py-6 text-right font-semibold text-gray-300">
                      ${crypto.marketCap}B
                    </td>
                    <td className="px-6 py-6 text-right font-semibold text-gray-300">
                      ${crypto.volume}B
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopCryptos;