import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '', address: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.username || !form.email || !form.password || !form.address) {
      setError('All fields are required');
      return;
    }
    setLoading(true);
    try {
      const res = await authService.register(form);
      // Attach user id if backend returns it
      const userWithId = { ...res.user, id: res.user.id || 1 };
      login(userWithId, res.token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl border border-slate-700">
        <h2 className="text-3xl font-semibold mb-2">Create Account</h2>
        <p className="text-slate-400 mb-8">Join NodeStack today</p>

        {error && <div className="mb-4 p-3 bg-red-500/10 text-red-400 rounded-lg text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input type="text" placeholder="Username" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} className="w-full bg-slate-950 border-2 border-slate-600 px-4 py-3 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400" />
          <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full bg-slate-950 border-2 border-slate-600 px-4 py-3 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400" />
          <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="w-full bg-slate-950 border-2 border-slate-600 px-4 py-3 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400" />
          <input type="text" placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="w-full bg-slate-950 border-2 border-slate-600 px-4 py-3 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400" />

          <button type="submit" disabled={loading} className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-medium disabled:opacity-60">
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">Already have an account? <Link to="/login" className="text-blue-400 hover:underline">Login</Link></p>
      </div>
    </div>
  );
}
