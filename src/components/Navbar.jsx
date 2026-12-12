import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user }) => {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-800">
      {/* Top Bar: Live Ticker */}
      <div className="bg-black/80 border-b border-gray-800 py-1 overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-marquee text-xs text-gray-400 px-4">
          <span className="mx-4">BTC: $68,420 <span className="text-green-500">▲ 2.4%</span></span>
          <span className="mx-4">ETH: $3,890 <span className="text-green-500">▲ 1.8%</span></span>
          <span className="mx-4">SOL: $145 <span className="text-red-500">▼ 0.5%</span></span>
          <span className="mx-4">XRP: $0.62 <span className="text-green-500">▲ 0.1%</span></span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="h-8 w-8 rounded-full object-cover" />
            <span className="text-xl font-bold tracking-wider">CRYPTO<span className="text-blue-500">WEALTH</span></span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-300 hover:text-white hover:text-blue-400 transition">Home</Link>
            <Link to="/#plans" className="text-gray-300 hover:text-white hover:text-blue-400 transition">Plans</Link>
            <Link to="/#activity" className="text-gray-300 hover:text-white hover:text-blue-400 transition">Activity</Link>
          </div>

          <div className="flex items-center gap-4">
            {!user ? (
              <>
                <Link to="/login" className="text-gray-300 hover:text-white px-3 py-2">Log In</Link>
                <Link to="/register" className="btn-primary">Register</Link>
              </>
            ) : (
              <Link to="/dashboard" className="btn-primary">Dashboard</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
