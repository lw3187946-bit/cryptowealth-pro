import React from 'react';

const Hero = () => {
  return (
    <div className="relative overflow-hidden py-16 md:py-24 px-4 text-center">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-black pointer-events-none"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-7xl font-bold mb-6 leading-tight">
          Grow Your Wealth with <br/>
          <span className="text-gradient">AI Precision Trading</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg md:text-xl">
          Join the future of Bitcoin investment. Secure, transparent, and high-yield.
          Start earning up to 5% daily with our Elite Plan.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="btn-primary px-8 py-4 text-lg w-full sm:w-auto">Start Investing Now</button>
          <button className="glass px-8 py-4 text-lg w-full sm:w-auto hover:bg-white/10 transition">View Live Stats</button>
        </div>
      </div>

      {/* Live Ticker Bar */}
      <div className="mt-12 glass max-w-4xl mx-auto py-3 flex justify-around text-sm font-mono border-t border-gray-800">
        <span>BTC: $68,420 <span className="text-green-400">+2.4%</span></span>
        <span>ETH: $3,890 <span className="text-green-400">+1.8%</span></span>
        <span>SOL: $145 <span className="text-red-400">-0.5%</span></span>
        <span>USDT: $1.00 <span className="text-gray-500">0.0%</span></span>
      </div>
    </div>
  );
};

export default Hero;
