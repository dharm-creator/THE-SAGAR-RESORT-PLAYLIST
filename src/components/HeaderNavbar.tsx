import React from 'react';
import { ThemeMood } from '../types';
import { Volume2, VolumeX, Keyboard, Radio, MapPin, Youtube, Sun, Moon, Flame, Sparkles } from 'lucide-react';
import { ResortLogo } from './ResortLogo';

interface HeaderNavbarProps {
  currentMood: ThemeMood;
  setMood: (mood: ThemeMood) => void;
  vinylActive: boolean;
  setVinylActive: (active: boolean) => void;
  candlelightFlicker: boolean;
  toggleCandlelightFlicker: () => void;
  openKeyboardModal: () => void;
  openVideoModal: () => void;
  openPlaylistDrawer: () => void;
  isPlaying: boolean;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  currentMood,
  setMood,
  vinylActive,
  setVinylActive,
  candlelightFlicker,
  toggleCandlelightFlicker,
  openKeyboardModal,
  openVideoModal,
  openPlaylistDrawer,
  isPlaying,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-amber-500/20 px-4 md:px-8 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer" onClick={openPlaylistDrawer} title="The Sagar Resort">
            <ResortLogo size="sm" />
            {isPlaying && (
              <span className="absolute -bottom-1 -right-1 flex h-3 w-3 z-10">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2 flex-nowrap">
              <h1 className="font-serif-marcellus text-lg sm:text-xl md:text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 whitespace-nowrap">
                THE SAGAR RESORT
              </h1>
              <span className="whitespace-nowrap shrink-0 px-2 py-0.5 text-[9px] sm:text-[10px] uppercase tracking-widest font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-full">
                RESTAURANT | RESORT
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-stone-400">
              <span className="flex items-center gap-1 text-amber-400/90 font-medium whitespace-nowrap">
                <MapPin className="w-3 h-3 text-amber-500" /> Location : Bikaner, Rajasthan
              </span>
            </div>
          </div>
        </div>

        {/* Center Live Ticker Status */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900/80 border border-amber-500/20 text-xs text-amber-200/90">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-mono text-[11px] text-amber-300/80">COURTYARD MEHFIL:</span>
          <span className="text-stone-300">Desert Rhythms & Folk Echoes</span>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {/* Theme Mood Selector */}
          <div className="flex items-center bg-stone-900/90 p-1 rounded-lg border border-amber-500/20">
            <button
              onClick={() => setMood('sunset')}
              title="Sunset Amber Mood"
              className={`p-1.5 rounded text-xs flex items-center gap-1 transition-all ${
                currentMood === 'sunset' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-stone-400 hover:text-amber-200'
              }`}
            >
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Sunset</span>
            </button>
            <button
              onClick={() => setMood('dusk')}
              title="Starry Desert Dusk"
              className={`p-1.5 rounded text-xs flex items-center gap-1 transition-all ${
                currentMood === 'dusk' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-stone-400 hover:text-amber-200'
              }`}
            >
              <Moon className="w-3.5 h-3.5 text-indigo-300" />
              <span className="hidden sm:inline">Dusk</span>
            </button>
            <button
              onClick={() => setMood('candlelight')}
              title="Bonfire Courtyard"
              className={`p-1.5 rounded text-xs flex items-center gap-1 transition-all ${
                currentMood === 'candlelight' ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40' : 'text-stone-400 hover:text-amber-200'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              <span className="hidden sm:inline">Bonfire</span>
            </button>
          </div>

          {/* Candlelight Flicker Animation Overlay Toggle */}
          <button
            onClick={toggleCandlelightFlicker}
            title={candlelightFlicker ? 'Disable Candlelight Flicker Overlay' : 'Enable Candlelight Flicker Animation (Warm Dim Desert Evening)'}
            className={`p-2 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-all ${
              candlelightFlicker
                ? 'bg-gradient-to-r from-amber-600/40 to-orange-600/40 text-amber-200 border-amber-400/60 shadow-md shadow-amber-950/50'
                : 'bg-stone-900/80 text-stone-400 border-stone-800 hover:text-amber-200 hover:border-amber-500/30'
            }`}
          >
            <Flame className={`w-4 h-4 ${candlelightFlicker ? 'text-amber-400 animate-pulse' : 'text-stone-500'}`} />
            <span className="hidden sm:inline font-semibold">Candlelight</span>
            {candlelightFlicker && (
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping hidden md:inline-block" />
            )}
          </button>

          {/* Lo-Fi Vinyl Crackle Ambient Audio */}
          <button
            onClick={() => setVinylActive(!vinylActive)}
            title={vinylActive ? 'Disable Lo-Fi Vinyl Crackle' : 'Enable Lo-Fi Vinyl Crackle'}
            className={`p-2 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-all ${
              vinylActive
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm shadow-amber-500/20'
                : 'bg-stone-900/80 text-stone-400 border-stone-800 hover:text-amber-200 hover:border-amber-500/30'
            }`}
          >
            {vinylActive ? <Volume2 className="w-4 h-4 text-amber-400 animate-pulse" /> : <VolumeX className="w-4 h-4 text-stone-500" />}
            <span className="hidden sm:inline">Lo-Fi Vinyl</span>
          </button>

          {/* Watch YouTube Video Drawer */}
          <button
            onClick={openVideoModal}
            className="p-2 rounded-lg bg-stone-900/80 border border-amber-500/20 hover:border-amber-500/40 text-stone-300 hover:text-amber-300 text-xs flex items-center gap-1.5 transition-all"
            title="Watch YouTube Video"
          >
            <Youtube className="w-4 h-4 text-red-500" />
            <span className="hidden sm:inline">Video View</span>
          </button>

          {/* Playlist Drawer Toggle */}
          <button
            onClick={openPlaylistDrawer}
            className="p-2 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 hover:bg-amber-500/30 text-xs flex items-center gap-1.5 transition-all"
            title="Open Playlist Tracks"
          >
            <Radio className="w-4 h-4 text-amber-400" />
            <span>Playlist</span>
          </button>

          {/* Keyboard Shortcuts button */}
          <button
            onClick={openKeyboardModal}
            className="p-2 rounded-lg bg-stone-900/80 border border-stone-800 hover:border-amber-500/30 text-stone-400 hover:text-amber-300 text-xs transition-all"
            title="Keyboard Shortcuts"
          >
            <Keyboard className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

