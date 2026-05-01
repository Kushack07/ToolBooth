import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BarChart3, Users, Zap, TrendingUp, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type Role = 'voter' | 'candidate' | 'officer';

export default function SimulationEngine() {
  const [role, setRole] = useState<Role>('voter');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const runSimulation = () => {
    setLoading(true);
    // Mocking the strategy impact
    setTimeout(() => {
      setResult({
        turnout: [
          { name: 'Youth', before: 45, after: 58 },
          { name: 'Urban', before: 62, after: 70 },
          { name: 'Rural', before: 78, after: 81 },
          { name: 'Senior', before: 85, after: 86 },
        ],
        impact: {
          totalShift: "+6.8%",
          voterEmpowerment: "+12%",
          efficiency: "+15%"
        }
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-28 pb-32 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="md:w-1/3">
          <h2 className="font-serif italic text-5xl mb-6 text-brand-primary">Election Simulant</h2>
          <p className="text-brand-primary/60 mb-10">
            Model the democratic process. Choose a role and strategy to see how different parameters affect voter turnout and civic participation.
          </p>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-primary/40">Select Perspective</h3>
            {(['voter', 'candidate', 'officer'] as Role[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={cn(
                  "w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all group",
                  role === r 
                    ? "bg-brand-primary text-white border-brand-primary" 
                    : "bg-white border-brand-primary/5 hover:border-brand-primary/20"
                )}
              >
                <span className="capitalize font-medium">{r} POV</span>
                <ChevronRight className={cn("w-5 h-5", role === r ? "text-accent" : "text-brand-primary/20 group-hover:translate-x-1 transition-transform")} />
              </button>
            ))}
          </div>

          <div className="mt-10 p-6 glass-card border-brand-primary/5">
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4">Current Parameters</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-brand-primary/50">Digital Literacy</span>
                <span className="font-mono">High</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brand-primary/50">Social Sentiment</span>
                <span className="font-mono">Stable</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brand-primary/50">Mobile Access</span>
                <span className="font-mono">82%</span>
              </div>
            </div>
            <button 
              onClick={runSimulation}
              disabled={loading}
              className="w-full mt-6 bg-accent text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 neo-shadow hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {loading ? "Calculating Models..." : "Run AI Simulation"}
              <Zap className={cn("w-4 h-4", loading && "animate-pulse")} />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-white p-8 rounded-[40px] border border-brand-primary/5 shadow-sm min-h-[500px] flex flex-col">
          {!result && !loading ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-10">
              <BarChart3 className="w-32 h-32 mb-6" />
              <p className="text-2xl font-serif">Awaiting Simulation Ignition</p>
            </div>
          ) : loading ? (
            <div className="flex-1 flex flex-col items-center justify-center space-y-4">
              <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
              <p className="text-xs font-bold uppercase tracking-[0.3em]">Processing Neural Civic Models</p>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-5">
              <div className="flex items-center gap-3 mb-10">
                <div className="p-3 bg-accent/10 text-accent rounded-2xl">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Strategy Forecast Summary</h3>
                  <p className="text-xs text-brand-primary/40 uppercase font-bold tracking-widest">Model V4.2 Alpha</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-10">
                {Object.entries(result.impact).map(([key, val]: any) => (
                  <div key={key} className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brand-primary/40 mb-1">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <p className="text-2xl font-bold text-accent">{val}</p>
                  </div>
                ))}
              </div>

              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={result.turnout}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip 
                      cursor={{fill: '#f4f4f5'}}
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="before" fill="#d1d5db" radius={[4, 4, 0, 0]} name="Current State (%)" />
                    <Bar dataKey="after" fill="#FF6321" radius={[4, 4, 0, 0]} name="Projected State (%)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-8 p-4 bg-accent/5 rounded-2xl italic text-sm text-center text-accent">
                "Our models suggest that focusing on digital outreach primarily targets the 18-35 demographic, showing a 12% boost in potential participation."
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
