import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import CivicTutor from './components/CivicTutor';
import MisinfoChecker from './components/MisinfoChecker';
import SimulationEngine from './components/SimulationEngine';
import VoterAssistant from './components/VoterAssistant';
import Dashboard from './components/Dashboard';
import { cn } from './lib/utils';

export default function App() {
  const [accessible, setAccessible] = React.useState(false);

  return (
    <Router>
      <div className={cn(
        "min-h-screen transition-colors duration-300",
        accessible ? "bg-white text-black" : "bg-brand-secondary text-brand-primary"
      )}>
        <Navigation />
        
        {/* Accessibility Toggle */}
        <button 
          onClick={() => setAccessible(!accessible)}
          className="fixed top-6 right-6 z-50 p-3 bg-white border border-brand-primary/10 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all text-xs font-bold uppercase"
          title="Toggle High Contrast Mode"
        >
          {accessible ? "High Contrast" : "Normal Mode"}
        </button>

        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/tutor" element={<CivicTutor />} />
          <Route path="/misinfo" element={<MisinfoChecker />} />
          <Route path="/simulation" element={<SimulationEngine />} />
          <Route path="/guide" element={<VoterAssistant />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        
        {/* Footer info */}
        <footer className="fixed bottom-0 left-0 w-full p-4 pointer-events-none z-40">
           <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] font-mono font-bold uppercase opacity-30 tracking-widest">
             <span>TruthBallot // AI Civic Intelligence</span>
             <span>Ref: TB-2026-X1</span>
           </div>
        </footer>
      </div>
    </Router>
  );
}
