import React, { useState, useEffect } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-2xl' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-2xl flex items-center justify-center font-bold text-2xl shadow-lg">
              ₿
            </div>
            <div>
              <h1 className="text-2xl font-bold">BitTracker</h1>
              <p className="text-xs text-gray-400">Live Crypto Data</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#dashboard" className="hover:text-orange-400 transition-colors font-medium">Dashboard</a>
            <a href="#markets" className="hover:text-orange-400 transition-colors font-medium">Markets</a>
            <a href="#portfolio" className="hover:text-orange-400 transition-colors font-medium">Portfolio</a>
            <a href="#news" className="hover:text-orange-400 transition-colors font-medium">News</a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="hidden md:block px-6 py-2 border border-gray-600 rounded-lg hover:border-orange-400 transition-colors">
              Sign In
            </button>
            <button className="bg-gradient-to-r from-orange-500 to-yellow-500 px-6 py-2 rounded-lg font-semibold text-gray-900 hover:scale-105 transition-transform shadow-lg">
              Get Started
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;