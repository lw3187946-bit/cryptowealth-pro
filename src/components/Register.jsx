import React, { useState } from 'react';
import { supabase } from '../utils/supabaseClient';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    // 1. Create Auth User
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) {
      alert(authError.message);
      setLoading(false);
      return;
    }

    // 2. Save Profile Data
    if (authData.user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert([{ 
          id: authData.user.id, 
          full_name: name, 
          email: email 
        }]);

      if (profileError) console.error("Profile error:", profileError);
    }

    setLoading(false);
    navigate('/login');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black p-4">
      <div className="glass p-8 w-full max-w-md border border-gray-700 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Create Account
        </h2>
        
        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 bg-black/50 border border-gray-700 rounded text-white focus:border-blue-500 outline-none transition"
          />
          
          <input
            type="email"
            placeholder="Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-black/50 border border-gray-700 rounded text-white focus:border-blue-500 outline-none transition"
          />
          
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 bg-black/50 border border-gray-700 rounded text-white focus:border-blue-500 outline-none transition"
          />
          
          <button 
            type="submit" 
            disabled={loading} 
            className="w-full btn-primary py-3 rounded font-bold mt-4"
          >
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-400">
          Already registered? <Link to="/login" className="text-blue-400 hover:underline">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
