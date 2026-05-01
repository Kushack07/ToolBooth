import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Trash2, BrainCircuit } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { civicTutor } from '../lib/gemini';
import { cn } from '../lib/utils';

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export default function CivicTutor() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', parts: [{ text: input }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await civicTutor(input, messages);
      const botMessage: Message = { role: 'model', parts: [{ text: response || 'I apologize, I could not generate a response.' }] };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      const botMessage: Message = { role: 'model', parts: [{ text: 'Error connecting to AI. Please try again.' }] };
      setMessages(prev => [...prev, botMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen pt-20 pb-32 px-4 md:px-10 max-w-5xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-serif italic text-brand-primary">Civic Intelligence Tutor</h2>
          <p className="text-sm text-brand-primary/60">AI trained on election laws and constitutional procedures.</p>
        </div>
        <button 
          onClick={() => setMessages([])}
          className="p-2 hover:bg-zinc-200 rounded-full transition-colors"
        >
          <Trash2 className="w-5 h-5 opacity-50" />
        </button>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-6 pr-4 custom-scrollbar"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center opacity-20">
            <BrainCircuit className="w-20 h-20 mb-4" />
            <p className="text-xl font-medium tracking-tight">How can I help you understand voting today?</p>
          </div>
        )}
        
        <AnimatePresence>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex items-start gap-4 p-4 rounded-3xl max-w-[85%]",
                m.role === 'user' 
                  ? "ml-auto bg-brand-primary text-white" 
                  : "mr-auto glass-card"
              )}
            >
              <div className={cn("p-2 rounded-xl", m.role === 'user' ? "bg-white/10" : "bg-accent/10")}>
                {m.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5 text-accent" />}
              </div>
              <div className="prose prose-sm prose-invert overflow-hidden">
                <ReactMarkdown>{m.parts[0].text}</ReactMarkdown>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {loading && (
          <div className="flex items-center gap-2 text-accent p-4 italic text-sm">
            <span className="animate-pulse">Thinking...</span>
          </div>
        )}
      </div>

      <div className="mt-6 relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask about voter registration, EVMs, or counting process..."
          className="w-full bg-white border-2 border-brand-primary/10 rounded-full py-4 pl-6 pr-16 focus:border-accent outline-none transition-all shadow-sm"
        />
        <button 
          onClick={handleSend}
          disabled={loading}
          className="absolute right-2 top-2 p-3 bg-brand-primary text-white rounded-full hover:bg-zinc-800 disabled:opacity-50 transition-all"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
