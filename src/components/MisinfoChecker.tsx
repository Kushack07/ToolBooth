import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, AlertTriangle, Search, FileText, CheckCircle2 } from 'lucide-react';
import { detectMisinformation } from '../lib/gemini';
import { cn } from '../lib/utils';

interface AnalysisResult {
  isMisinformation: boolean;
  confidence: number;
  analysis: string;
  verifiedFacts: string[];
  sources: string[];
}

export default function MisinfoChecker() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    try {
      const data = await detectMisinformation(text);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-32 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-serif italic text-5xl mb-4 text-brand-primary">Election Integrity Guard</h2>
        <p className="text-brand-primary/60 max-w-xl mx-auto">
          Paste election-related news, social media posts, or statements below for instant AI verification against certified datasets.
        </p>
      </div>

      <div className="space-y-8">
        <div className="relative group">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste the claim here... (e.g., 'Election dates have been pushed to next month due to local issues')"
            className="w-full h-48 p-6 bg-white border-2 border-brand-primary/10 rounded-3xl outline-none focus:border-accent transition-all resize-none shadow-sm group-hover:shadow-md"
          />
          <button
            onClick={handleAnalyze}
            disabled={loading || !text.trim()}
            className="absolute bottom-4 right-4 flex items-center gap-2 bg-brand-primary text-brand-secondary px-6 py-3 rounded-full font-semibold hover:bg-zinc-800 disabled:opacity-50 transition-all neo-shadow"
          >
            {loading ? <Activity className="animate-spin w-5 h-5" /> : <Search className="w-5 h-5" />}
            Analyze claim
          </button>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "p-8 rounded-3xl border-2 shadow-sm",
                result.isMisinformation 
                  ? "bg-red-50 border-red-200" 
                  : "bg-green-50 border-green-200"
              )}
            >
              <div className="flex items-start gap-6">
                <div className={cn(
                  "p-4 rounded-2xl",
                  result.isMisinformation ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                )}>
                  {result.isMisinformation ? <AlertTriangle className="w-8 h-8" /> : <ShieldCheck className="w-8 h-8" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={cn(
                      "text-xl font-bold uppercase tracking-tight",
                      result.isMisinformation ? "text-red-800" : "text-green-800"
                    )}>
                      {result.isMisinformation ? "Likely Misinformation" : "Likely Verified"}
                    </h3>
                    <span className="text-xs font-mono font-bold opacity-60">
                      CONFIDENCE: {(result.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <p className="text-sm font-medium mb-6 text-zinc-700 leading-relaxed">
                    {result.analysis}
                  </p>

                  {result.verifiedFacts && result.verifiedFacts.length > 0 && (
                    <div className="space-y-4 pt-6 border-t border-black/5">
                      <h4 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" /> Verified Facts
                      </h4>
                      <ul className="space-y-2">
                        {result.verifiedFacts.map((fact, i) => (
                          <li key={i} className="text-sm flex gap-2 items-start">
                            <span className="text-accent">•</span> {fact}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.sources && result.sources.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {result.sources.map((source, i) => (
                        <span key={i} className="px-3 py-1 bg-white/50 border border-black/5 rounded-full text-[10px] font-mono text-zinc-500 uppercase">
                          Source: {source}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Activity(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  )
}
