import React, { useState } from 'react';
import { Play, Copy, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { User, AuthResponse } from '../types';

interface TestResult {
  endpoint: string;
  method: string;
  status: number;
  response: any;
  timestamp: string;
}

export default function APITester() {
  const [email, setEmail] = useState('demo@nodestack.dev');
  const [password, setPassword] = useState('SecurePass123!');
  const [name, setName] = useState('Alex Rivera');
  const [userId, setUserId] = useState(1);
  const [token, setToken] = useState('');
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const addResult = (endpoint: string, method: string, status: number, response: any) => {
    const newResult: TestResult = {
      endpoint,
      method,
      status,
      response,
      timestamp: new Date().toLocaleTimeString(),
    };
    setResults(prev => [newResult, ...prev].slice(0, 8));
  };

  const simulateRegister = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({ email, password });
      const res: AuthResponse = error
        ? { success: false, message: error.message }
        : { success: true, message: 'User registered successfully (simulated)', token: 'sim-jwt-token-' + Date.now() };
      
      addResult('/api/register', 'POST', error ? 400 : 201, res);
    } catch (err: any) {
      addResult('/api/register', 'POST', 500, { success: false, message: err.message });
    }
    setLoading(false);
  };

  const simulateLogin = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      const fakeToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' + btoa(JSON.stringify({ email, id: 1 }));
      setToken(fakeToken);

      const res: AuthResponse = { success: true, message: 'Login successful', token: fakeToken, user: { id: 1, name, email, created_at: new Date().toISOString() } };
      addResult('/api/login', 'POST', 200, res);
    } catch (err: any) {
      addResult('/api/login', 'POST', 401, { success: false, message: err.message });
    }
    setLoading(false);
  };

  const simulateGetUser = async () => {
    setLoading(true);
    try {
      if (!token) {
        addResult(`/api/users/${userId}`, 'GET', 401, { success: false, message: 'Unauthorized - JWT token required' });
        setLoading(false);
        return;
      }

      // Simulate protected endpoint using Supabase user fetch
      const { data: { user } } = await supabase.auth.getUser();
      const res = user 
        ? { success: true, user: { id: userId, name, email: user.email || email, created_at: user.created_at } }
        : { success: false, message: 'User not found' };
      
      addResult(`/api/users/${userId}`, 'GET', 200, res);
    } catch (err: any) {
      addResult(`/api/users/${userId}`, 'GET', 500, { success: false, message: err.message });
    }
    setLoading(false);
  };

  const copyToken = () => {
    navigator.clipboard.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-8 border border-slate-700">
      <div className="flex items-center gap-3 mb-6">
        <Play className="w-6 h-6 text-emerald-400" />
        <h3 className="text-xl font-semibold text-white">Interactive API Tester</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1.5">Full Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1.5">Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1.5">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1.5">User ID (Protected)</label>
          <input type="number" value={userId} onChange={e => setUserId(parseInt(e.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" />
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <button onClick={simulateRegister} disabled={loading} className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition">POST /api/register</button>
        <button onClick={simulateLogin} disabled={loading} className="flex-1 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-900 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition">POST /api/login</button>
        <button onClick={simulateGetUser} disabled={loading} className="flex-1 px-6 py-3 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-900 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition">GET /api/users/:id</button>
      </div>

      {token && (
        <div className="mb-6 bg-slate-950 p-4 rounded-xl border border-emerald-900 flex items-center justify-between">
          <div>
            <div className="text-emerald-400 text-sm mb-1 font-medium">JWT TOKEN GENERATED</div>
            <div className="font-mono text-xs text-emerald-300 break-all pr-4">{token}</div>
          </div>
          <button onClick={copyToken} className="p-2 hover:bg-slate-800 rounded-lg">
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      )}

      <div>
        <div className="font-medium text-white mb-3">API Response Log</div>
        {results.length === 0 ? (
          <div className="text-center py-8 text-slate-500 text-sm border border-slate-800 rounded-xl">Run API calls above to see live responses</div>
        ) : (
          <div className="space-y-3 max-h-[360px] overflow-auto pr-1">
            {results.map((r, idx) => (
              <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm">
                <div className="flex justify-between items-center mb-2 font-mono text-xs">
                  <span className="text-blue-400">{r.method} {r.endpoint}</span>
                  <span className={r.status < 300 ? 'text-emerald-400' : 'text-red-400'}>HTTP {r.status} • {r.timestamp}</span>
                </div>
                <pre className="text-slate-300 text-xs overflow-x-auto whitespace-pre-wrap">{JSON.stringify(r.response, null, 2)}</pre>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
