import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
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

  // Helper to fetch profile data
  const fetchProfile = async (userId) => {
    if (!userId) return;
    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
    if (data) setProfile(data);
  };

  useEffect(() => {
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      }
      setLoading(false);
    });

    // Listen for auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
      }
    });

    // Cleanup subscription on unmount
    return () => {
      if (authListener?.subscription) {
        authListener.subscription.unsubscribe();
      }
    };
  }, []);

  // If still loading, show a spinner or simple text
  if (loading) return <div className="flex items-center justify-center h-screen bg-black text-white">Loading CryptoWealthPro...</div>;

  return (
    <Router>
      <div className="min-h-screen bg-black text-gray-100 font-sans">
        <Navbar user={user} profile={profile} />
        
        <Routes>
          {/* Home Route */}
          <Route path="/" element={<Home />} />
          
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route 
            path="/dashboard" 
            element={user ? <Dashboard user={user} profile={profile} /> : <Navigate to="/login" />} 
          />
          
          {/* Admin Route */}
          <Route path="/admin" element={<AdminPanel />} />
          
          {/* Legal Pages */}
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route path="/privacy" element={<Legal type="privacy" />} />
        </Routes>
      </div>
    </Router>
  );
}

// The main landing page content
const Home = () => (
  <>
    <Hero />
    <div className="container mx-auto px-4 py-12">
      <Plans />
      <LiveActivity />
    </div>
    
    <footer className="bg-gray-900 border-t border-gray-800 py-8 mt-12 text-center text-gray-400">
      <p>&copy; 2026 CryptoWealthPro. All rights reserved.</p>
      <div className="mt-4 space-x-4 flex justify-center">
        <Link to="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link>
        <Link to="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link>
        <a href="https://t.me/cryptowealthpro_support" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">Telegram Support</a>
      </div>
    </footer>
  </>
);

export default App;
