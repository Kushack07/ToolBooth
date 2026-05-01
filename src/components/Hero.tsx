import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Shield, Activity, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-5" 
           style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, black 1px, transparent 0)', backgroundSize: '40px 40px' }} 
      />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10 max-w-5xl"
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold uppercase tracking-[0.2em] bg-accent text-white rounded-full">
          CIVIC INTELLIGENCE 2.0
        </span>
        
        <h1 className="font-serif italic text-6xl md:text-9xl leading-[0.85] tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-brand-primary to-brand-primary/60">
          Truth<br />Ballot
        </h1>
        
        <p className="text-xl md:text-2xl font-light text-brand-primary/70 max-w-2xl mx-auto mb-12">
          Empowering citizens through AI-driven election education, simulation intelligence, and high-precision misinformation detection.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/tutor">
            <button className="flex items-center gap-2 bg-brand-primary text-brand-secondary px-8 py-4 rounded-full font-semibold hover:bg-zinc-800 transition-all neo-shadow group">
              Start Tutoring <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link to="/misinfo">
            <button className="flex items-center gap-2 bg-white text-brand-primary px-8 py-4 rounded-full font-semibold border-2 border-brand-primary hover:bg-zinc-50 transition-all">
              Fact Check AI <Shield className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl w-full z-10"
      >
        {[
          { icon: GraduationCap, label: "Civic Tutor", desc: "Adaptive RAG-powered learning paths" },
          { icon: Activity, label: "Simulant", desc: "Live election outcome forecasting" },
          { icon: Shield, label: "Guardian", desc: "Real-time misinfo scanning & alerts" }
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center p-6 glass-card border-brand-primary/10">
            <item.icon className="w-8 h-8 text-accent mb-4" />
            <h3 className="font-bold uppercase tracking-widest text-sm mb-2">{item.label}</h3>
            <p className="text-xs text-brand-primary/60 text-center">{item.desc}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
