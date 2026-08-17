import React, { useState } from 'react';
import { Track } from '../types';
import { playDholakBeat, playSitarPluck, playKulhadClink, playBrassBell } from '../utils/audioSynth';
import { Disc, Play, Pause, Disc3, Sparkles, Coffee, Flame, Radio } from 'lucide-react';
import { motion } from 'motion/react';
import { AudioVisualizer } from './AudioVisualizer';

interface CentralGramophoneVisualProps {
  currentTrack: Track;
  isPlaying: boolean;
  onTogglePlay: () => void;
  bgImageUrl: string;
}

export const CentralGramophoneVisual: React.FC<CentralGramophoneVisualProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlay,
}) => {
  const [activeParticleEffect, setActiveParticleEffect] = useState<string | null>(null);
  const [pulseScale, setPulseScale] = useState(false);

  const handleGramophoneClick = () => {
    playSitarPluck();
    setPulseScale(true);
    setTimeout(() => setPulseScale(false), 300);
    onTogglePlay();
  };

  const handleDholakClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playDholakBeat();
    setActiveParticleEffect('dholak');
    setTimeout(() => setActiveParticleEffect(null), 1000);
  };

  const handleKulhadClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playKulhadClink();
    setActiveParticleEffect('kulhad');
    setTimeout(() => setActiveParticleEffect(null), 1000);
  };

  const handleBellClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playBrassBell();
    setActiveParticleEffect('bell');
    setTimeout(() => setActiveParticleEffect(null), 1000);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto my-4 px-4 flex flex-col items-center">
      {/* Background Glow Container */}
      <div className="relative w-full rounded-3xl overflow-hidden glass-panel border border-amber-500/30 p-6 md:p-10 shadow-2xl flex flex-col items-center justify-center">
        {/* Atmosphere Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/80 to-amber-950/40 pointer-events-none" />

        {/* Floating Embers / Fireflies */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 bg-amber-400 rounded-full blur-[1px] opacity-70"
              style={{
                left: `${(i * 8.5 + 5) % 90}%`,
                bottom: `${(i * 12) % 60}%`,
                animation: `floatEmber ${3 + (i % 4)}s ease-in-out infinite`,
                animationDelay: `${(i * 0.4) % 3}s`,
              }}
            />
          ))}
        </div>

        {/* Top Heritage Badge */}
        <div className="relative z-10 flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-stone-900/90 border border-amber-500/30 shadow-inner text-xs text-amber-300">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
          <span className="font-serif-marcellus tracking-widest uppercase">The Sagar Resort • Heritage Gramophone</span>
          <span className="text-stone-500">|</span>
          <span className="font-mono text-[10px] text-amber-400/80">33⅓ RPM</span>
        </div>

        {/* Central Spinning Vinyl Gramophone Assembly */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 w-full my-2">
          {/* Main Spinning Vinyl Record Disc */}
          <div className="relative group cursor-pointer" onClick={handleGramophoneClick}>
            {/* Outer Brass Flare Glow */}
            <div
              className={`absolute -inset-6 rounded-full bg-amber-500/20 blur-2xl transition-all duration-700 ${
                isPlaying ? 'opacity-100 scale-110' : 'opacity-30 scale-100'
              }`}
            />

            {/* Vinyl Record Base */}
            <div
              className={`relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full bg-stone-950 border-8 border-stone-800 shadow-2xl flex items-center justify-center transition-transform duration-300 ${
                isPlaying ? 'animate-spin-slow' : 'animate-spin-slow-paused'
              } ${pulseScale ? 'scale-95' : 'scale-100'}`}
            >
              {/* Concentric Vinyl Grooves */}
              <div className="absolute inset-2 rounded-full border border-stone-800/80" />
              <div className="absolute inset-6 rounded-full border border-stone-800/60" />
              <div className="absolute inset-10 rounded-full border border-stone-800/40" />
              <div className="absolute inset-14 rounded-full border border-stone-800/30" />

              {/* Central Album Artwork Sticker */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-amber-500/50 overflow-hidden shadow-lg flex items-center justify-center bg-stone-900">
                <img
                  src={currentTrack.thumbnailUrl || '/src/assets/images/vintage_gramophone_dholak_1786635930604.jpg'}
                  alt={currentTrack.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-amber-900/20 mix-blend-overlay" />
                <div className="w-4 h-4 rounded-full bg-stone-900 border-2 border-amber-400 absolute z-10" />
              </div>
            </div>

            {/* Gramophone Tonearm / Needle */}
            <div
              className={`absolute top-0 -right-4 w-28 h-32 pointer-events-none transition-transform duration-700 origin-top-right z-20 ${
                isPlaying ? 'rotate-12' : '-rotate-12'
              }`}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                <path d="M 80 10 Q 50 30 35 65" fill="none" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
                <circle cx="80" cy="10" r="7" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
                <rect x="28" y="60" width="12" height="18" rx="2" fill="#fbbf24" transform="rotate(25 34 69)" />
              </svg>
            </div>

            {/* Play/Pause Overlay Icon on Hover */}
            <div className="absolute inset-0 rounded-full flex items-center justify-center bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity z-30">
              <div className="w-14 h-14 rounded-full bg-amber-500/90 text-stone-950 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                {isPlaying ? <Pause className="w-7 h-7 fill-stone-950" /> : <Play className="w-7 h-7 fill-stone-950 ml-1" />}
              </div>
            </div>
          </div>

          {/* Side Info & Interactive Clickable Items */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4 max-w-sm">
            <div className="space-y-1">
              <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono text-amber-400">
                <Disc3 className={`w-4 h-4 ${isPlaying ? 'animate-spin text-amber-400' : 'text-stone-500'}`} />
                <span>NOW RESONATING IN THE COURTYARD</span>
              </div>
              <h2 className="font-serif-marcellus text-2xl md:text-3xl font-bold text-amber-100 line-clamp-2 leading-tight">
                {currentTrack.title}
              </h2>
              <p className="text-sm text-stone-300 font-medium">
                {currentTrack.artist}
              </p>
            </div>

            {/* Interactive Clickable Resort Relics Bar */}
            <div className="p-3 rounded-2xl bg-stone-900/90 border border-amber-500/20 w-full space-y-2">
              <div className="text-[11px] font-mono text-amber-300/80 uppercase tracking-wider flex items-center gap-1">
                <Flame className="w-3 h-3 text-amber-400" /> Click relics for nostalgic sounds:
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={handleDholakClick}
                  className="p-2 rounded-xl bg-stone-800/80 hover:bg-amber-600/30 border border-amber-500/20 hover:border-amber-400 text-amber-200 text-xs flex flex-col items-center gap-1 transition-all active:scale-95 group/btn"
                  title="Click to play Dholak Drum Beat"
                >
                  <Disc className="w-4 h-4 text-amber-400 group-hover/btn:rotate-45 transition-transform" />
                  <span className="font-semibold text-[11px]">Dholak Beat</span>
                </button>

                <button
                  onClick={handleKulhadClick}
                  className="p-2 rounded-xl bg-stone-800/80 hover:bg-amber-600/30 border border-amber-500/20 hover:border-amber-400 text-amber-200 text-xs flex flex-col items-center gap-1 transition-all active:scale-95 group/btn"
                  title="Click to clink Clay Chai Kulhad"
                >
                  <Coffee className="w-4 h-4 text-amber-400 group-hover/btn:-translate-y-0.5 transition-transform" />
                  <span className="font-semibold text-[11px]">Kulhad Chai</span>
                </button>

                <button
                  onClick={handleBellClick}
                  className="p-2 rounded-xl bg-stone-800/80 hover:bg-amber-600/30 border border-amber-500/20 hover:border-amber-400 text-amber-200 text-xs flex flex-col items-center gap-1 transition-all active:scale-95 group/btn"
                  title="Click to ring Brass Courtyard Bell"
                >
                  <Radio className="w-4 h-4 text-amber-400 group-hover/btn:animate-bounce transition-transform" />
                  <span className="font-semibold text-[11px]">Brass Chime</span>
                </button>
              </div>
            </div>

            {/* Sound Feedback Toast Ripple */}
            {activeParticleEffect && (
              <motion.div
                initial={{ opacity: 0, y: 5, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5 }}
                className="px-3 py-1 rounded-full bg-amber-500 text-stone-950 font-bold text-xs shadow-lg flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" /> Echoing through the courtyard!
              </motion.div>
            )}
          </div>
        </div>

        {/* Live Dynamic Audio Equalizer & Sound Wave Visualizer */}
        <div className="relative z-10 w-full mt-4 pt-4 border-t border-amber-500/20">
          <AudioVisualizer isPlaying={isPlaying} />
        </div>
      </div>
    </div>
  );
};
