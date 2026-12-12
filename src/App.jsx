import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Plans from './components/Plans';
import LiveActivity from './components/LiveActivity';
import Dashboard from './components/Dashboard';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import Register from './components/Register';
import Legal from './components/Legal'; // Ensure this file exists (see below)
import { supabase } from './utils/supabaseClient';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  if (loading) return <div className="flex items-center justify-center h-screen bg-black text-blue-400">Loading CryptoWealthPro...</div>;

  return (
    <Router>
      <div className="min-h-screen bg-black text-white font-sans">
        <Navbar user={user} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/" />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/terms" element={<Legal type="terms" />} />
          <Route path="/privacy" element={<Legal type="privacy" />} />
        </Routes>
      </div>
    </Router>
  );
}

// Home Wrapper containing Hero, Plans, Activity
const Home = () => (
  <>
    <Hero />
    <div className="container mx-auto px-4 py-12">
      <Plans />
      <LiveActivity />
    </div>
    <footer className="bg-gray-900/50 border-t border-gray-800 py-8 mt-12 text-center text-gray-400">
      <p>&copy; 2026 CryptoWealthPro. All rights reserved.</p>
      <div className="mt-4 flex justify-center gap-6 text-sm">
        <a href="/terms" className="hover:text-blue-400 transition-colors">Terms & Conditions</a>
        <a href="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
        <a href="https://t.me/cryptowealthpro_support" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">Telegram Support</a>
      </div>
    </footer>
  </>
);

export default App;
