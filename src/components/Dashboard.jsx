import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';
import { TrendingUp, Wallet, Activity, Clock, CheckCircle, AlertCircle, RefreshCw, Users, Copy, Share2, LogOut, ArrowDownToLine, Lock, Unlock, DollarSign, Bitcoin, Eth, Coins } from 'lucide-react';

const Dashboard = ({ user }) => {
  const [investments, setInvestments] = useState([]);
  const [totalBalance, setTotalBalance] = useState(0);
  
  // Form States
  const [selectedPlan, setSelectedPlan] = useState('');
  const [coin, setCoin] = useState('BTC');
  const [amountUSD, setAmountUSD] = useState('');
  const [cryptoAmount, setCryptoAmount] = useState(0);
  const [walletAddress, setWalletAddress] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingPrice, setLoadingPrice] = useState(false);

  // Referral States
  const [myRefId, setMyRefId] = useState(null);
  const [referralCount, setReferralCount] = useState(0);
  const [referralEarnings, setReferralEarnings] = useState(0);
  const [userName, setUserName] = useState('User');

  // User Wallets - Single address per coin
  const wallets = {
    BTC: 'bc1qzqk2a5gny5q9hr3w2c9z5wjukr0w9rdp0fcdkh',
    ETH: '0xE7E8ad39E20Ee39565B5a31baf61Fa8f77729690',
    SOL: '4dUpgoSzq7wDHbRLsYyE4uN4SMiqZwzRcT9nuh3jsLzq'
  };

  // Fetch Prices & User Data on Load
  useEffect(() => {
    fetchPrices();
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (userData?.user) {
        // Generate a clean display name
        const displayName = `User_${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
        setUserName(displayName);

        // Load Profile
        const { data: profile } = await supabase
          .from('profiles')
          .select('ref_id, referral_earnings, referral_count')
          .eq('id', userData.user.id)
          .single();
          
        if (profile) {
          setMyRefId(profile.ref_id);
          setReferralCount(profile.referral_count || 0);
          setReferralEarnings(profile.referral_earnings || 0);
        } else {
          const newRefId = `user-${Math.random().toString(36).substr(2, 9)}`;
          await supabase.from('profiles').insert([{ id: userData.user.id, ref_id: newRefId }]);
          setMyRefId(newRefId);
        }

        // Load Investments
        const { data: invData } = await supabase
          .from('investments')
          .select('*')
          .eq('user_id', userData.user.id)
          .order('created_at', { ascending: false });
        
        if (invData) {
          setInvestments(invData);
          calculateTotals(invData);
        }
      }
    } catch (error) {
      console.error("Error loading user data:", error);
    }
  };

  const fetchPrices = async () => {
    if (!amountUSD || amountUSD < 0) return;
    setLoadingPrice(true);
    try {
      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd');
      const data = await response.json();
      
      let rate = 0;
      if (coin === 'BTC') rate = data.bitcoin.usd;
      else if (coin === 'ETH') rate = data.ethereum.usd;
      else if (coin === 'SOL') rate = data.solana.usd;

      if (rate > 0) {
        setCryptoAmount((parseFloat(amountUSD) / rate).toFixed(8)); // High precision
      }
    } catch (error) {
      console.error("Error fetching prices:", error);
    } finally {
      setLoadingPrice(false);
    }
  };

  // Trigger price fetch when inputs change
  useEffect(() => {
    fetchPrices();
  }, [amountUSD, coin]);

  const calculateTotals = (data) => {
    const total = data.reduce((acc, curr) => acc + (curr.current_value || 0), 0);
    setTotalBalance(total);
  };

  // Simulate Daily Growth & Maturity Check
  useEffect(() => {
    const interval = setInterval(() => {
      setInvestments(prevInv => {
        let changed = false;
        const updated = prevInv.map(inv => {
          if (inv.status === 'Active') {
            // Calculate Interest
            const dailyRate = inv.plan === 'Elite' ? 0.05 : (inv.plan === 'Growth' ? 0.03 : 0.02);
            const newBalance = inv.current_value + (inv.current_value * dailyRate / 365); 
            
            // Check Maturity
            const now = new Date();
            const created = new Date(inv.created_at);
            const diffDays = Math.floor((now - created) / (1000 * 60 * 60 * 24));
            
            let newStatus = inv.status;
            if (diffDays >= 4 && inv.plan === 'Elite') {
              newStatus = 'Matured';
            }

            if (newBalance !== inv.current_value || newStatus !== inv.status) {
              changed = true;
              return { ...inv, current_value: newBalance, status: newStatus };
            }
          }
          return inv;
        });

        if (changed) {
          updated.forEach(inv => {
             // In a real app, batch update here
          });
        }
        return updated;
      });
    }, 10000); 
    return () => clearInterval(interval);
  }, [investments]);

  // --- Functions ---

  const handleRefresh = () => {
    loadUserData();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  const handleDeposit = async () => {
    if (!selectedPlan || !amountUSD) return alert("Please select a plan and enter an amount.");
    
    setIsGenerating(true);
    // Use the SINGLE global wallet address for this coin
    const depositWallet = wallets[coin]; 
    
    setWalletAddress(depositWallet);
    
    // Create investment record
    const newInvestment = {
      id: Date.now(),
      user_id: user.id,
      plan: selectedPlan,
      coin: coin,
      initial_value: parseFloat(amountUSD),
      current_value: parseFloat(amountUSD),
      status: 'Pending',
      wallet_address: depositWallet,
      created_at: new Date().toISOString()
    };

    setInvestments(prev => [newInvestment, ...prev]);
    
    await supabase.from('investments').insert([{
      user_id: user.id,
      plan: selectedPlan,
      coin: coin,
      amount_usd: parseFloat(amountUSD),
      amount_crypto: cryptoAmount,
      status: 'pending',
      wallet_address: depositWallet
    }]);
    setIsGenerating(false);
  };

  const handleWithdrawRequest = async (investment) => {
    if(!confirm(`Request withdrawal of $${investment.current_value.toFixed(2)}?`)) return;

    const { error } = await supabase.from('withdrawals').insert([{
      user_id: user.id,
      investment_id: investment.id,
      amount_usd: investment.current_value,
      status: 'pending',
      requested_at: new Date().toISOString()
    }]);

    if(error) {
      alert("Error requesting withdrawal");
    } else {
      alert("Withdrawal request sent! Waiting for admin approval.");
      setInvestments(prev => prev.map(i => i.id === investment.id ? {...i, status: 'Processing Withdrawal'} : i));
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  const getLimits = (planName) => {
    switch(planName) {
      case 'Starter': return { min: 100, max: 1000 };
      case 'Growth': return { min: 2000, max: 5000 };
      case 'Elite': return { min: 5000, max: Infinity };
      default: return { min: 0, max: Infinity };
    }
  };

  const limits = getLimits(selectedPlan);
  const isValidAmount = amountUSD && parseFloat(amountUSD) >= limits.min && parseFloat(amountUSD) <= limits.max;

  const referralLink = `${window.location.origin}/register?ref=${myRefId}`;

  // Helper to get icon based on coin
  const getCoinIcon = (c) => {
    if(c === 'BTC') return <Bitcoin className="text-orange-500 w-6 h-6" />;
    if(c === 'ETH') return <Eth className="text-blue-500 w-6 h-6" />;
    if(c === 'SOL') return <Coins className="text-purple-500 w-6 h-6" />;
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Welcome, {userName}</h1>
        <div className="space-x-4">
          <button onClick={handleRefresh} className="btn-primary flex items-center gap-2">
            <RefreshCw size={18} /> Refresh
          </button>
          <button onClick={handleLogout} className="glass px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg flex items-center gap-2 border border-red-500/30">
            <LogOut size={18} /> Log Out
          </button>
        </div>
      </div>

      {/* Money Growing Glass Card */}
      <div className="glass p-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="text-gray-400 text-lg mb-2">Total Portfolio Value</h2>
            <div className="text-5xl font-bold text-gradient flex items-center gap-3">
              ${totalBalance.toFixed(2)}
              <TrendingUp className="text-green-400 w-8 h-8 animate-pulse" />
            </div>
            <p className="text-green-400 mt-2 flex items-center gap-2">
              <Activity size={16} /> Live Growth Active
            </p>
          </div>
          <div className="w-full md:w-1/2">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Daily Yield Progress</span>
              <span>+{((totalBalance * 0.05) / totalBalance * 100).toFixed(2)}%</span>
            </div>
            <div className="h-4 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-green-400 w-[65%] animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Referral Section */}
      <div className="glass p-6 border-l-4 border-purple-500">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-purple-500/20 p-3 rounded-full">
              <Users className="text-purple-400 w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Referral Program</h3>
              <p className="text-gray-400 text-sm">Earn 2% on every deposit made by your friends.</p>
            </div>
          </div>
          
          <div className="flex-1 w-full md:w-auto">
            <div className="flex items-center bg-black border border-gray-700 rounded p-2">
              <input 
                type="text" 
                value={referralLink} 
                readOnly 
                className="bg-transparent border-none outline-none text-sm w-full text-gray-300"
              />
              <button onClick={() => copyToClipboard(referralLink)} className="ml-2 text-blue-400 hover:text-white"><Copy size={16} /></button>
              <button className="ml-2 text-green-400 hover:text-white"><Share2 size={16} /></button>
            </div>
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold text-purple-400">{referralCount}</p>
            <p className="text-xs text-gray-500 uppercase">Friends Invited</p>
          </div>
        </div>
      </div>

      {/* Investment Creation Section */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 glass p-6">
          <h3 className="text-xl font-bold mb-4">New Investment</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Select Plan</label>
              <select 
                className="w-full bg-black border border-gray-700 p-3 rounded text-white focus:border-blue-500 outline-none"
                onChange={(e) => { setSelectedPlan(e.target.value); setAmountUSD(''); }}
              >
                <option value="">Choose Plan</option>
                <option value="Starter">Starter ($100-$1000)</option>
                <option value="Growth">Growth ($2000-$5000)</option>
                <option value="Elite">Elite ($5000+)</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-1">Currency</label>
              <select 
                className="w-full bg-black border border-gray-700 p-3 rounded text-white focus:border-blue-500 outline-none"
                onChange={(e) => setCoin(e.target.value)}
              >
                <option value="BTC">Bitcoin (BTC)</option>
                <option value="ETH">Ethereum (ETH)</option>
                <option value="SOL">Solana (SOL)</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-1">Amount (USD)</label>
              <input 
                type="number" 
                placeholder={`Min: $${limits.min} | Max: $${limits.max === Infinity ? '∞' : limits.max}`}
                className={`w-full bg-black border ${isValidAmount ? 'border-green-500' : 'border-gray-700'} p-3 rounded text-white focus:border-blue-500 outline-none`}
                value={amountUSD}
                onChange={(e) => setAmountUSD(e.target.value)}
              />
              {!isValidAmount && selectedPlan && (
                <p className="text-red-400 text-xs mt-1">Must be between ${limits.min} and ${limits.max === Infinity ? 'Unlimited' : limits.max}</p>
              )}
            </div>

            <button 
              onClick={handleDeposit}
              disabled={!selectedPlan || !isValidAmount || isGenerating}
              className={`w-full btn-primary py-3 rounded flex justify-center items-center gap-2 ${!isValidAmount ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isGenerating ? <Clock className="animate-spin" /> : <Wallet />}
              {isGenerating ? 'Processing...' : 'Generate Address'}
            </button>
          </div>

          {/* Generated Address Display */}
          {walletAddress && (
            <div className="mt-6 p-4 bg-gray-900/50 rounded border border-blue-500/30">
              <div className="flex justify-between items-start mb-2">
                <p className="text-xs text-blue-400 uppercase tracking-wider font-bold">Send Exact Amount To:</p>
                <button onClick={() => copyToClipboard(walletAddress)} className="text-gray-400 hover:text-white"><Copy size={14} /></button>
              </div>
              
              <div className="font-mono text-sm break-all text-white mb-3 bg-black/50 p-2 rounded border border-gray-800">
                {walletAddress}
              </div>

              <div className="pt-2 border-t border-gray-700 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">You Send:</span>
                  <span className="font-bold text-green-400 flex items-center gap-2">
                    {loadingPrice ? 'Calculating...' : `${cryptoAmount} ${coin}`}
                    {getCoinIcon(coin)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">Value:</span>
                  <span className="text-xs text-gray-300">${amountUSD} USD</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Investments List */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-xl font-bold">Your Investments</h3>
          {investments.length === 0 ? (
            <div className="glass p-8 text-center text-gray-500">No active investments yet.</div>
          ) : (
            investments.map((inv) => (
              <div key={inv.id} className="glass p-5 hover:bg-white/5 transition-colors relative overflow-hidden">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      inv.coin === 'BTC' ? 'bg-orange-500/20 text-orange-500' : 
                      inv.coin === 'ETH' ? 'bg-blue-500/20 text-blue-500' : 'bg-purple-500/20 text-purple-500'
                    }`}>
                      {getCoinIcon(inv.coin)}
                    </div>
                    <div>
                      <p className="font-bold">{inv.plan} Plan</p>
                      <p className="text-xs text-gray-400">${inv.initial_value} • Created {new Date(inv.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-xl font-bold">${inv.current_value.toFixed(2)}</p>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      inv.status === 'Active' ? 'bg-green-500/20 text-green-400' : 
                      inv.status === 'Matured' ? 'bg-yellow-500/20 text-yellow-400' : 
                      inv.status === 'Processing Withdrawal' ? 'bg-blue-500/20 text-blue-400' :
                      inv.status === 'Completed' ? 'bg-gray-500/20 text-gray-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {inv.status}
                    </span>
                  </div>
                </div>

                {/* Withdrawal Logic */}
                {inv.status === 'Matured' && (
                   <div className="mb-4 p-3 bg-yellow-900/20 border border-yellow-500/30 rounded flex justify-between items-center">
                     <div className="flex items-center gap-2 text-yellow-400">
                       <Unlock size={16} />
                       <span className="text-sm font-bold">Ready for Withdrawal</span>
                     </div>
                     <button 
                        onClick={() => handleWithdrawRequest(inv)}
                        className="bg-yellow-500 text-black px-4 py-1 rounded font-bold text-sm hover:bg-yellow-400"
                     >
                       Withdraw Funds
                     </button>
                   </div>
                )}

                {inv.status === 'Processing Withdrawal' && (
                   <div className="mb-4 p-3 bg-blue-900/20 border border-blue-500/30 rounded flex justify-between items-center">
                     <div className="flex items-center gap-2 text-blue-400">
                       <Lock size={16} />
                       <span className="text-sm font-bold">Awaiting Admin Approval</span>
                     </div>
                   </div>
                )}

                <div className="bg-black/30 p-3 rounded text-xs font-mono break-all text-gray-400 border border-gray-800">
                  Deposit Address Used: {inv.wallet_address}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
