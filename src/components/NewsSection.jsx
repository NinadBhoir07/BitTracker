import React from 'react';

const NewsSection = ({ news }) => {
  return (
    <section id="news" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Latest Crypto News</h2>
          <p className="text-xl text-gray-400">
            Stay updated with the latest cryptocurrency market news and trends
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {news.map((article) => (
            <div key={article.id} className="glass rounded-2xl p-8 hover:scale-105 transition-all duration-300 cursor-pointer glow">
              <div className="flex items-start justify-between mb-4">
                <span className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-sm font-semibold">
                  {article.category}
                </span>
                <span className="text-gray-400 text-sm">{article.time}</span>
              </div>
              <h3 className="text-xl font-bold mb-4 hover:text-orange-400 transition-colors">
                {article.title}
              </h3>
              <div className="flex items-center text-gray-400 text-sm">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                Breaking News
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;