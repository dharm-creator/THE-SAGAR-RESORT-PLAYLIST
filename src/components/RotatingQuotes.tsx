import React, { useState, useEffect } from 'react';
import { ResortMemory } from '../types';
import { RESORT_MEMORIES } from '../data/resortData';
import { Quote, ChevronLeft, ChevronRight, Sparkles, Check, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const RotatingQuotes: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % RESORT_MEMORIES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentMemory: ResortMemory = RESORT_MEMORIES[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? RESORT_MEMORIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % RESORT_MEMORIES.length);
  };

  const handleCopyQuote = () => {
    navigator.clipboard.writeText(`"${currentMemory.quote}" — ${currentMemory.author}, ${currentMemory.location}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6 px-4">
      <div className="relative glass-panel-amber rounded-2xl p-6 md:p-8 shadow-2xl border border-amber-500/30 overflow-hidden group">
        {/* Decorative Rajasthani Arch Pattern Background */}
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-amber-600/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-4 flex-1">
            <div className="p-3 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 shrink-0 mt-1">
              <Quote className="w-6 h-6" />
            </div>

            <div className="space-y-2 flex-1 min-h-[90px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMemory.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="space-y-2"
                >
                  <p className="font-serif-marcellus text-lg md:text-xl text-amber-100 italic leading-relaxed">
                    "{currentMemory.quote}"
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-amber-300/80">
                    <span className="font-semibold text-amber-400">— {currentMemory.author}</span>
                    <span>•</span>
                    <span className="text-stone-300 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-400" /> {currentMemory.location}
                    </span>
                    <div className="flex items-center gap-1.5 ml-auto">
                      {currentMemory.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-full bg-stone-900/60 text-[10px] text-amber-300/70 border border-amber-500/20">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-amber-500/20 w-full md:w-auto justify-end">
            <button
              onClick={handleCopyQuote}
              className="p-2 rounded-lg bg-stone-900/80 hover:bg-amber-500/20 text-stone-300 hover:text-amber-300 border border-amber-500/20 transition-all text-xs flex items-center gap-1"
              title="Copy quote memory"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={handlePrev}
              className="p-2 rounded-lg bg-stone-900/80 hover:bg-amber-500/20 text-stone-300 hover:text-amber-300 border border-amber-500/20 transition-all"
              title="Previous Quote"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="text-xs font-mono text-amber-400 px-1">
              {currentIndex + 1}/{RESORT_MEMORIES.length}
            </div>
            <button
              onClick={handleNext}
              className="p-2 rounded-lg bg-stone-900/80 hover:bg-amber-500/20 text-stone-300 hover:text-amber-300 border border-amber-500/20 transition-all"
              title="Next Quote"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
