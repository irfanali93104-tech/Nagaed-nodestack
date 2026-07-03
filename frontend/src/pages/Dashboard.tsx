import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/api';
import api from '../services/api';
import { LogOut, User, Copy, Check } from 'lucide-react';

export default function Dashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [protectedData, setProtectedData] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // Fetch protected user data from real backend
  useEffect(() => {
    const fetchProtectedUser = async () => {
      if (!token) return;
      try {
        // Call real protected endpoint /api/users (uses JWT to identify user)
        const { data } = await api.get('/users');
        if (data.success) setProtectedData(data.user);
      } catch (err: any) {
        console.log('Protected route error:', err.response?.data?.message);
      }
    };
    fetchProtectedUser();
  }, [token]);

  const handleLogout = async () => {
    await authService.logout();
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <nav className="border-b border-slate-800 bg-slate-950">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-semibold text-xl tracking-tight">NodeStack</div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-400 hover:text-white transition">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 pt-16">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
            <User className="w-7 h-7 text-emerald-400" />
          </div>
          <div>
            <div className="text-sm text-slate-400">Welcome back</div>
            <div className="text-4xl font-semibold tracking-tight">{user?.username}</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8">
            <div className="text-emerald-400 text-sm font-medium mb-1">ACCOUNT STATUS</div>
            <div className="text-2xl font-medium">Active &amp; Verified</div>
            <p className="mt-4 text-slate-400">Your JWT token is stored securely in localStorage and attached to every API request.</p>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8">
            <div className="text-emerald-400 text-sm font-medium mb-1">PROTECTED ROUTE</div>
            <div className="text-2xl font-medium">Dashboard Access Granted</div>
            <p className="mt-4 text-slate-400">This page is only accessible after successful JWT authentication via the Express backend.</p>
            {protectedData && <div className="mt-3 text-xs text-emerald-400">Protected data loaded from /api/users</div>}
          </div>
        </div>

        {/* JWT Token Display */}
        <div className="mt-8 bg-slate-900 border border-slate-700 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-emerald-400 text-sm font-medium">JWT TOKEN (Stored in localStorage)</div>
              <div className="text-xs text-slate-500">This token is sent with every protected API request</div>
            </div>
            <button
              onClick={() => {
                if (token) {
                  navigator.clipboard.writeText(token);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-slate-800 hover:bg-slate-700 rounded-lg transition"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy Token'}
            </button>
          </div>
          <div className="bg-black p-4 rounded-xl font-mono text-xs text-emerald-400 break-all">
            {token || 'No token found'}
          </div>
        </div>

        <div className="mt-8 text-xs text-slate-500">JWT secured • MySQL connected • Express protected routes</div>
      </div>
    </div>
  );
}
