import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Plans from './components/Plans';
import LiveActivity from './components/LiveActivity';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Register from './components/Register';
import Legal from './components/Legal'; 
import AdminPanel from './components/AdminPanel';
import { supabase } from './utils/supabaseClient';

function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null); 
  const [loading, setLoading] = useState(true);
  const Home = ({ user }) => ( // <--- Accept user prop  

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
      setLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const fetchProfile = async (userId) => {
    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
    if (data) setProfile(data);
  };

  if (loading) return <div className="p-10 text-center">Loading CryptoWealthPro...</div>;

  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Navbar user={user} profile={profile} />
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/privacy" element={<Legal type="privacy" />} />
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} profile={profile} /> : <Navigate to="/login" />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  );
}
                                            
// Home Component containing Hero, Plans, Activity, Footer
const Home = () => (
  <>
    <Hero />
    <div className="container mx-auto px-4 py-12">
      <Plans user={user} /> {/* <--- Pass user here */}
      <LiveActivity />
    </div>
    <footer className="bg-gray-900 py-8 mt-12 text-center text-gray-400">
      <p>&copy; 2026 CryptoWealthPro. All rights reserved.</p>
      <div className="mt-4 space-x-4">
        <Link to="/terms" className="hover:text-blue-400">Terms</Link>
        <Link to="/privacy" className="hover:text-blue-400">Privacy</Link>
        <a href="https://t.me/cryptowealthpro_support" className="hover:text-blue-400">Telegram Support</a>
      </div>
    </footer>
  </>
);

export default App;
            
