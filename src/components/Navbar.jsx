import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../utils/supabaseClient';

const Navbar = ({ user }) => {
  const [displayName, setDisplayName] = useState('');

  useEffect(() => {
    if (user?.id) {
      // Fetch the profile to get the full_name
      supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .single()
        .then(({ data }) => {
          if (data && data.full_name) {
            setDisplayName(data.full_name);
          } else {
            setDisplayName(user.email.split('@')[0]); 
          }
        });
    } else {
      setDisplayName(''); // Clear name if logged out
    }
  }, [user]);

  return (
    <nav className="flex justify-between items-center p-4 md:p-6 glass sticky top-0 z-50 border-b border-gray-800 bg-black/90 backdrop-blur-md">
      
      {/* --- LOGO SECTION --- */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.location.href = '/'}>
        <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.5)] transform hover:scale-105 transition-transform duration-200">
          <span className="text-white font-bold text-xl leading-none tracking-tighter">C</span>
        </div>
        <span className="text-xl font-bold tracking-wider hidden sm:block">
          CRYPTO<span className="text-sky-400">WEALTH</span>
        </span>
      </div>
      {/* ------------------- */}

      <div className="space-x-6 flex items-center">
        {/* Conditionally render "Hi User" ONLY if user exists */}
        {user && (
          <span className="hidden md:inline text-gray-300 font-medium mr-2 text-sm">
            Hi, {displayName}
          </span>
        )}

        {!user ? (
          <>
            <Link to="/" className="hover:text-sky-400 transition hidden sm:inline">Home</Link>
            <Link to="/register" className="btn-primary px-4 py-2 rounded-lg shadow-lg shadow-blue-500/20">
              Register
            </Link>
          </>
        ) : (
          <Link to="/dashboard" className="btn-primary px-4 py-2 rounded-lg shadow-lg shadow-blue-500/20">Dashboard</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
