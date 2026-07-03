import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm mb-6">
          <ShieldCheck className="w-4 h-4" /> Task 2 Complete
        </div>
        <h1 className="text-6xl font-semibold tracking-tighter mb-4">NodeStack Frontend</h1>
        <p className="text-xl text-slate-400 mb-10">Register → Login → Protected Dashboard with JWT stored in localStorage</p>

        <div className="flex gap-4 justify-center">
          <Link to="/register" className="px-8 py-3.5 rounded-xl bg-white text-black font-medium">Register</Link>
          <Link to="/login" className="px-8 py-3.5 rounded-xl border border-slate-700 hover:bg-slate-900 font-medium">Login</Link>
        </div>
      </div>
    </div>
  );
}
