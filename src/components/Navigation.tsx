import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Vote, ShieldCheck, Cpu, UserCheck, LayoutDashboard, BrainCircuit } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const navItems = [
  { name: 'Tutor', icon: BrainCircuit, path: '/tutor' },
  { name: 'Simulation', icon: Cpu, path: '/simulation' },
  { name: 'Fact-Check', icon: ShieldCheck, path: '/misinfo' },
  { name: 'Voter Guide', icon: UserCheck, path: '/guide' },
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
];

export default function Navigation() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 px-4 py-3 bg-brand-primary text-brand-secondary rounded-full border border-white/10 shadow-2xl">
        <Link to="/" className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Vote className="w-6 h-6 text-accent" />
        </Link>
        <div className="w-px h-6 bg-white/20 mx-2" />
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-xl transition-all hover:bg-white/10",
              location.pathname === item.path ? "text-accent bg-white/5" : "text-white/60"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium uppercase tracking-wider hidden sm:block">
              {item.name}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
