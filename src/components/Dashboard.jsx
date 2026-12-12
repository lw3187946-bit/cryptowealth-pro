import React, { useState } from 'react';
import { supabase } from '../utils/supabaseClient';

const Dashboard = ({ user }) => {
  const [balance, setBalance] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [coin, setCoin] = useState('BTC');
  const [walletAddress, setWalletAddress] = useState('');
  const [status, setStatus] = useState('Pending');

  // User Wallet Addresses provided by you
  const wallets = {
    BTC: 'bc1qzqk2a5gny5q9hr3w2c9z5wjukr0w9rdp0fcdkh',
    ETH: '0xE7E8ad39E20Ee39565B5a31baf61Fa8f77729690',
    SOL: '4dUpgoSzq7wDHbRLsYyE4uN4SMiqZwzRcT9nuh3jsLzq'
  };

  const handleDeposit = async () => {
    if (!selectedPlan) return alert("Please select a plan first.");
    
    // Generate unique wallet for this transaction (Simulated)
    const uniqueId = Math.random().toString(36).substring(7);
    const depositWallet = `${wallets[coin]}-${uniqueId}`;
    
    setWalletAddress(depositWallet);
    setStatus('Pending');
    
    // Save to Supabase
    await supabase.from('deposits').insert([{
      user_id: user.id,
      plan: selectedPlan,
      coin: coin,
      amount: 0, // Pending confirmation
      status: 'pending',
      wallet_address: depositWallet
    }]);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Welcome, {user.email}</h1>
      
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="glass p-6">
          <h3 className="text-gray-400">Total Balance</h3>
          <p className="text-4xl font-bold text-green-400">${balance.toFixed(2)}</p>
        </div>
        <div className="glass p-6">
          <h3 className="text-gray-400">Daily Interest</h3>
          <p className="text-2xl font-bold text-blue-400">+2.5%</p>
        </div>
        <div className="glass p-6">
          <h3 className="text-gray-400">Active Plan</h3>
          <p className="text-2xl font-bold">{selectedPlan || 'None'}</p>
        </div>
      </div>

      <div className="glass p-8">
        <h2 className="text-2xl font-bold mb-6">New Investment</h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-gray-400 mb-2">Select Plan</label>
            <select 
              onChange={(e) => setSelectedPlan(e.target.value)}
            >
              <option value="">Choose Plan</option>
              <option value="Starter ($100-$1000)">Starter ($100-$1000)</option>
              <option value="Growth ($2000-$5000)">Growth ($2000-$5000)</option>
              <option value="Elite ($5000+)">Elite ($5000+)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-gray-400 mb-2">Select Coin</label>
            <select 
              onChange={(e) => setCoin(e.target.value)}
            >
              <option value="BTC">Bitcoin (BTC)</option>
              <option value="ETH">Ethereum (ETH)</option>
              <option value="SOL">Solana (SOL)</option>
            </select>
          </div>
        </div>

        <button onClick={handleDeposit} className="btn-primary w-full py-4">
          Generate Deposit Address
        </button>

        {walletAddress && (
          <div className="mt-6 p-4 bg-gray-900 rounded border border-gray-700">
            <p className="text-sm text-gray-400 mb-2">Send exact amount to this address:</p>
            <p className="font-mono text-lg break-all">{walletAddress}</p>
            <p className="mt-2 text-yellow-400 text-sm">Status: {status}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
