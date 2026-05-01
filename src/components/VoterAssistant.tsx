import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserCheck, MapPin, FileText, CheckSquare, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface Step {
  id: number;
  label: string;
  status: 'pending' | 'completed' | 'active';
  description: string;
}

export default function VoterAssistant() {
  const [age, setAge] = useState('');
  const [location, setLocation] = useState('');
  const [citizen, setCitizen] = useState(false);
  const [showPlan, setShowPlan] = useState(false);

  const steps: Step[] = [
    { id: 1, label: 'Eligibility', status: 'active', description: 'Confirm legal age and citizenship requirements.' },
    { id: 2, label: 'Documentation', status: 'pending', description: 'Prepare ID proofs and address verification docs.' },
    { id: 3, label: 'Registration', status: 'pending', description: 'Apply via the National Voter Service Portal.' },
    { id: 4, label: 'Booth Check', status: 'pending', description: 'Locate your designated polling station.' },
  ];

  return (
    <div className="min-h-screen pt-28 pb-32 px-6 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="flex-1">
          <h2 className="font-serif italic text-5xl mb-6 text-brand-primary">Journey Assistant</h2>
          <p className="text-brand-primary/60 mb-10">
            Tell us about yourself, and we'll build a personalized step-by-step roadmap for your voting day readiness.
          </p>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setShowPlan(true); }}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-50">Age</label>
                <input 
                  type="number" 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 24"
                  className="w-full bg-white border-2 border-brand-primary/5 p-4 rounded-xl focus:border-accent outline-none" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-50">Zip Code</label>
                <input 
                  type="text" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. 10001"
                  className="w-full bg-white border-2 border-brand-primary/5 p-4 rounded-xl focus:border-accent outline-none" 
                />
              </div>
            </div>

            <label className="flex items-center gap-3 p-4 bg-white rounded-xl border-2 border-brand-primary/5 cursor-pointer hover:border-brand-primary/20 transition-all">
              <input 
                type="checkbox" 
                checked={citizen}
                onChange={(e) => setCitizen(e.target.checked)}
                className="w-5 h-5 accent-accent" 
              />
              <span className="text-sm font-medium">I am a registered citizen of this jurisdiction</span>
            </label>

            <button className="w-full bg-brand-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 neo-shadow group">
              Generate My Voter Plan
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

        <div className="md:w-[400px]">
          {showPlan ? (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 rounded-[40px] border border-brand-primary/5 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-8">
                <CheckSquare className="w-5 h-5 text-accent" />
                <h3 className="font-bold uppercase tracking-widest text-sm">Action Checklist</h3>
              </div>
              
              <div className="space-y-8 relative">
                <div className="absolute left-4 top-2 bottom-2 w-px bg-zinc-100" />
                {steps.map((step) => (
                  <div key={step.id} className="relative flex gap-6 items-start">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 border-2 transition-all",
                      step.status === 'active' ? "bg-accent border-accent text-white" : 
                      step.status === 'completed' ? "bg-green-500 border-green-500 text-white" : "bg-white border-zinc-200 text-zinc-300"
                    )}>
                      {step.id}
                    </div>
                    <div>
                      <h4 className="font-bold tracking-tight text-brand-primary">{step.label}</h4>
                      <p className="text-xs text-brand-primary/50 mt-1">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-4 h-4 text-accent" />
                  <span className="text-xs font-bold uppercase tracking-wider">Booth Finder</span>
                </div>
                <div className="aspect-video bg-zinc-200 rounded-lg overflow-hidden relative">
                   <div className="absolute inset-0 flex items-center justify-center opacity-30 italic text-[10px]">
                     [ Interactive Map for {location || 'Target Zone'} ]
                   </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center opacity-10 border-2 border-dashed border-brand-primary/20 rounded-[40px] p-10 text-center">
              <FileText className="w-20 h-20 mb-4" />
              <p className="text-lg font-serif">Plan Generation Pending</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
