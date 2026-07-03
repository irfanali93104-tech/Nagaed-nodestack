import React from 'react';
import { Database, Server, Shield, Zap, Container, Globe } from 'lucide-react';

const layers = [
  { name: 'React Frontend', icon: <Globe className="w-5 h-5" />, color: 'bg-blue-500', desc: 'Vite + TS + Tailwind (5173)' },
  { name: 'Node.js + Express API', icon: <Server className="w-5 h-5" />, color: 'bg-indigo-500', desc: 'MVC + JWT (3000)' },
  { name: 'MySQL Database', icon: <Database className="w-5 h-5" />, color: 'bg-orange-500', desc: 'Persistent Storage (3306)' },
  { name: 'FastAPI AI Service', icon: <Zap className="w-5 h-5" />, color: 'bg-rose-500', desc: 'Groq AI (8000)' },
  { name: 'Docker Compose', icon: <Container className="w-5 h-5" />, color: 'bg-cyan-500', desc: 'Full Orchestration' },
];

export default function ArchitectureDiagram() {
  return (
    <div className="bg-slate-900 rounded-2xl p-8 border border-slate-700">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
        <Container className="w-6 h-6" /> Full-Stack Docker Architecture
      </h3>
      <div className="space-y-3">
        {layers.map((layer, index) => (
          <div key={index} className="flex items-center gap-4 group">
            <div className={`${layer.color} p-3 rounded-xl text-white flex-shrink-0`}>
              {layer.icon}
            </div>
            <div className="flex-1">
              <div className="font-medium text-white">{layer.name}</div>
              <div className="text-sm text-slate-400">{layer.desc}</div>
            </div>
            <div className="text-xs px-3 py-1 bg-slate-800 rounded-full text-slate-400 font-mono">
              {index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
