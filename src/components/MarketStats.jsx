import React from 'react';

const MarketStats = ({ bitcoinData }) => {
  const stats = [
    { 
      label: 'Market Cap', 
      value: `$${(bitcoinData.market_cap / 1e9).toFixed(1)}B`,
      change: '+2.4%',
      positive: true,
      icon: '📊'
    },
    { 
      label: '24h Volume', 
      value: `$${(bitcoinData.total_volume / 1e9).toFixed(1)}B`,
      change: '+15.7%',
      positive: true,
      icon: '💹'
    },
    { 
      label: 'BTC Dominance', 
      value: `${bitcoinData.dominance}%`,
      change: '+0.8%',
      positive: true,
      icon: '👑'
    },
    { 
      label: 'Fear & Greed', 
      value: bitcoinData.fear_greed_index,
      change: 'Greed',
      positive: true,
      icon: '🎯'
    }
  ];

  return (
    <section className="py-20 bg-gray-900 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Market Overview</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real-time cryptocurrency market statistics and key indicators
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="glass rounded-2xl p-8 hover:scale-105 transition-all duration-300 glow">
              <div className="text-center">
                <div className="text-4xl mb-4">{stat.icon}</div>
                <h3 className="text-gray-400 text-sm uppercase tracking-wide mb-2">{stat.label}</h3>
                <div className="text-3xl font-bold mb-3">{stat.value}</div>
                <div className={`text-sm font-semibold ${
                  stat.positive ? 'text-green-400' : 'text-red-400'
                }`}>
                  {stat.change}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketStats;