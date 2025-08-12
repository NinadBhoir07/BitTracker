import { MdEmail } from "react-icons/md";
import { FaTwitter } from "react-icons/fa";
import { IoCallSharp } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-2xl flex items-center justify-center font-bold text-2xl">
                ₿
              </div>
              <div>
                <h3 className="text-2xl font-bold">BitTracker</h3>
                <p className="text-gray-400 text-sm">Live Crypto Data</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Your trusted source for real-time cryptocurrency data, market analysis, and portfolio tracking.
            </p>
            <div className="flex space-x-4">
              <div className="w-20 h-20 bg-gray-700 hover:bg-orange-500 rounded-lg flex items-center justify-center cursor-pointer transition-colors">
                <span className="text-3xl"><MdEmail /></span>
              </div>
              <div className="w-20 h-20 bg-gray-700 hover:bg-orange-500 rounded-lg flex items-center justify-center cursor-pointer transition-colors">
                <span className="text-3xl"><FaTwitter />
</span>
              </div>
              <div className="w-20 h-20 bg-gray-700 hover:bg-orange-500 rounded-lg flex items-center justify-center cursor-pointer transition-colors">
                <span className="text-3xl"><IoCallSharp /></span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Products</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Live Prices</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Portfolio Tracker</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Market Analysis</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Price Alerts</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-orange-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-12 text-center text-gray-400">
          <p>&copy; 2025 BitTracker. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;