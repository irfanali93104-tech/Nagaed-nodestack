import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Email and password are required');
      return;
    }
    setLoading(true);
    try {
      const res = await authService.login(form);
      const userWithId = { ...res.user, id: res.user.id || 1 };
      login(userWithId, res.token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl border border-slate-700">
        <h2 className="text-3xl font-semibold mb-2">Welcome Back</h2>
        <p className="text-slate-400 mb-8">Sign in to your account</p>

        {error && <div className="mb-4 p-3 bg-red-500/10 text-red-400 rounded-lg text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full bg-slate-950 border-2 border-slate-600 px-4 py-3 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400" />
          <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="w-full bg-slate-950 border-2 border-slate-600 px-4 py-3 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400" />

          <button type="submit" disabled={loading} className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-medium disabled:opacity-60">
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">Don't have an account? <Link to="/register" className="text-blue-400 hover:underline">Register</Link></p>
      </div>
    </div>
  );
}
