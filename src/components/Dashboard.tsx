import React from 'react';
import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Label, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Download, Share2, Globe, Users, Vote as VoteIcon, Info } from 'lucide-react';

const turnoutData = [
  { year: '2012', rate: 58 },
  { year: '2014', rate: 64 },
  { year: '2016', rate: 61 },
  { year: '2018', rate: 67 },
  { year: '2020', rate: 66 },
  { year: '2022', rate: 72 },
  { year: '2024', rate: 75 },
];

const demographicData = [
  { name: '18-25', value: 25 },
  { name: '26-40', value: 35 },
  { name: '41-60', value: 30 },
  { name: '60+', value: 10 },
];

const COLORS = ['#FF6321', '#141414', '#5A5A40', '#d1d5db'];

export default function Dashboard() {
  return (
    <div className="min-h-screen pt-28 pb-32 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="font-serif italic text-6xl text-brand-primary">Civic Pulse</h2>
          <p className="text-brand-primary/60">Live metrics from current election cycles and historical benchmarks.</p>
        </div>
        <div className="flex gap-2">
          <button className="p-3 bg-white border border-brand-primary/10 rounded-xl hover:bg-zinc-50 transition-all">
            <Share2 className="w-5 h-5 text-zinc-400" />
          </button>
          <button className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl font-bold neo-shadow">
            <Download className="w-5 h-5" /> Export Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { icon: VoteIcon, label: "Total Votes Cast", val: "142.4M", trend: "+4.2%" },
          { icon: Users, label: "Registered Voters", val: "220.8M", trend: "+1.8%" },
          { icon: Globe, label: "Polling Stations", val: "1.02M", trend: "Active" },
          { icon: Info, label: "Misinfo Reports", val: "1,240", trend: "-12%", danger: true }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-brand-primary/5 shadow-sm">
            <stat.icon className="w-5 h-5 text-accent mb-4" />
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-primary/40 mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <p className="text-3xl font-bold tracking-tight">{stat.val}</p>
              <span className={`text-xs font-mono font-bold ${stat.danger ? 'text-red-500' : 'text-green-500'}`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[40px] border border-brand-primary/5 shadow-sm">
          <h3 className="text-xl font-bold mb-8 tracking-tight uppercase tracking-widest text-[11px] opacity-40">Voting Turnout Velocity</h3>
          <div className="h-[300px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={turnoutData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6321" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF6321" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip 
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="rate" stroke="#FF6321" strokeWidth={3} fillOpacity={1} fill="url(#colorRate)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-brand-primary p-10 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-20">
            <Users className="w-32 h-32" />
          </div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-10 opacity-60">Verified Demographic Allocation</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={demographicData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {demographicData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                  <Label 
                    value="User Base" 
                    position="center" 
                    fill="white" 
                    style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }} 
                  />
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#141414', border: 'none', borderRadius: '12px', color: 'white' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-3">
             {demographicData.map((d, i) => (
               <div key={i} className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                   <span className="text-xs font-medium opacity-80">{d.name}</span>
                 </div>
                 <span className="font-mono text-sm font-bold">{d.value}%</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
