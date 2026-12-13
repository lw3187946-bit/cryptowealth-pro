import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabaseClient';
import { 
  LayoutDashboard, Wallet, Users, Settings, CheckCircle, XCircle, 
  TrendingUp, Search, Filter, ArrowRightLeft, AlertTriangle, Lock, Unlock 
} from 'lucide-react';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({ totalUsers: 0, totalDeposits: 0, pendingWithdrawals: 0 });
  const [deposits, setDeposits] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [users, setUsers] = useState([]);

  // Load Data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    // Fetch Stats & Data in parallel
    const [userRes, depRes, withRes] = await Promise.all([
      supabase.from('profiles').select('*'),
      supabase.from('investments').select('*').eq('status', 'Pending'),
      supabase.from('withdrawals').select('*').eq('status', 'Pending')
    ]);

    // Get All Deposits (for management)
    const allDeposits = await supabase.from('investments').select('*');
    
    setStats({
      totalUsers: userRes.data?.length || 0,
      totalDeposits: allDeposits.data?.reduce((acc, curr) => acc + (curr.amount_usd || 0), 0) || 0,
      pendingWithdrawals: withRes.data?.length || 0
    });

    setDeposits(allDeposits.data || []);
    setWithdrawals(withRes.data || []);
    
    // Fetch active users
    const { data: userData } = await supabase.from('profiles').select('*');
    if(userData) setUsers(userData);
  };

  // --- Actions ---

  const approveDeposit = async (id) => {
    const { error } = await supabase
      .from('investments')
      .update({ status: 'Active' })
      .eq('id', id);
      
    if (!error) {
      alert('Deposit Approved! Interest tracking started.');
      loadData();
    }
  };

  const rejectDeposit = async (id) => {
    const { error } = await supabase
      .from('investments')
      .update({ status: 'Rejected' })
      .eq('id', id);
      
    if (!error) {
      alert('Deposit Rejected.');
      loadData();
    }
  };

  const processWithdrawal = async (id, status) => {
    const { error } = await supabase
      .from('withdrawals')
      .update({ status })
      .eq('id', id);
      
    if (!error) {
      alert(`Withdrawal ${status}`);
      loadData();
    }
  };

  const toggleUserStatus = async (userId, currentStatus) => {
    const newStatus = currentStatus === 'suspended' ? 'active' : 'suspended';
    await supabase.from('profiles').update({ status: newStatus }).eq('id', userId);
    loadData();
  };

  // Render Helpers
  const renderDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <StatCard title="Total Users" value={stats.totalUsers} icon={<Users />} color="blue" />
      <StatCard title="Total Deposited" value={`$${stats.totalDeposits.toLocaleString()}`} icon={<Wallet />} color="green" />
      <StatCard title="Pending Withdrawals" value={stats.pendingWithdrawals} icon={<ArrowRightLeft />} color="yellow" />
      <StatCard title="System Status" value="Operational" icon={<LayoutDashboard />} color="purple" />
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-black border-r border-gray-800 p-6 hidden md:block">
        <h2 className="text-2xl font-bold mb-8 text-blue-400">ADMIN<span className="text-white">PRO</span></h2>
        <nav className="space-y-2">
          <NavItem icon={<LayoutDashboard size={20}/>} label="Overview" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<Wallet size={20}/>} label="Deposits" active={activeTab === 'deposits'} onClick={() => setActiveTab('deposits')} />
          <NavItem icon={<ArrowRightLeft size={20}/>} label="Withdrawals" active={activeTab === 'withdrawals'} onClick={() => setActiveTab('withdrawals')} />
          <NavItem icon={<Users size={20}/>} label="Users" active={activeTab === 'users'} onClick={() => setActiveTab('users')} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold capitalize">{activeTab}</h1>
          <button onClick={loadData} className="btn-primary flex items-center gap-2">
            <TrendingUp size={18} /> Refresh Data
          </button>
        </header>

        {activeTab === 'dashboard' && renderDashboard()}
        
        {activeTab === 'deposits' && (
          <div className="glass p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Manage Investments</h3>
            <table className="w-full text-left">
              <thead className="border-b border-gray-700 text-gray-400">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">User</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {deposits.map(dep => (
                  <tr key={dep.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                    <td className="p-3 font-mono text-sm">#{dep.id}</td>
                    <td className="p-3">{dep.user_id.substring(0, 8)}...</td>
                    <td className="p-3">${dep.amount_usd}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        dep.status === 'Active' ? 'bg-green-500/20 text-green-400' : 
                        dep.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                      }`}>{dep.status}</span>
                    </td>
                    <td className="p-3 space-x-2">
                      {dep.status === 'Pending' && (
                        <>
                          <button onClick={() => approveDeposit(dep.id)} className="text-green-400 hover:text-green-300"><CheckCircle size={18}/></button>
                          <button onClick={() => rejectDeposit(dep.id)} className="text-red-400 hover:text-red-300"><XCircle size={18}/></button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'withdrawals' && (
          <div className="glass p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Pending Requests</h3>
            <div className="space-y-4">
              {withdrawals.length === 0 ? <p className="text-gray-500">No pending withdrawals.</p> : withdrawals.map(w => (
                <div key={w.id} className="flex justify-between items-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                  <div>
                    <p className="font-bold">Request #{w.id}</p>
                    <p className="text-sm text-gray-400">User: {w.user_id.substring(0,8)}... | Amount: ${w.amount_usd}</p>
                  </div>
                  <div className="space-x-2">
                    <button onClick={() => processWithdrawal(w.id, 'Approved')} className="bg-green-600 px-3 py-1 rounded text-sm hover:bg-green-500">Approve</button>
                    <button onClick={() => processWithdrawal(w.id, 'Rejected')} className="bg-red-600 px-3 py-1 rounded text-sm hover:bg-red-500">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="glass p-6 rounded-xl">
             <h3 className="text-xl font-bold mb-4">User Management</h3>
             <table className="w-full text-left">
                <thead className="border-b border-gray-700 text-gray-400">
                  <tr><th className="p-3">Email</th><th className="p-3">Referrals</th><th className="p-3">Status</th><th className="p-3">Action</th></tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id} className="border-b border-gray-800">
                      <td className="p-3">{u.email}</td>
                      <td className="p-3">{u.referral_count || 0}</td>
                      <td className="p-3">
                         <span className={u.status === 'suspended' ? 'text-red-400' : 'text-green-400'}>{u.status || 'active'}</span>
                      </td>
                      <td className="p-3">
                        <button onClick={() => toggleUserStatus(u.id, u.status)} className="text-blue-400 hover:text-blue-300">
                          {u.status === 'suspended' ? <Unlock size={18}/> : <Lock size={18}/>}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
          </div>
        )}
      </main>
    </div>
  );
};

// Helper Components
const StatCard = ({ title, value, icon, color }) => {
  const colors = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    green: 'bg-green-500/10 text-green-400 border-green-500/20',
    yellow: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  };
  
  return (
    <div className={`glass p-6 rounded-xl border ${colors[color]} flex items-center justify-between`}>
      <div>
        <p className="text-gray-400 text-sm uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-full bg-current opacity-20`}>
        {icon}
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${active ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export default AdminPanel;
