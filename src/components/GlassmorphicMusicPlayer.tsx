import React from 'react';
import { Track } from '../types';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ListMusic,
  Repeat,
  Shuffle,
  Youtube,
  Radio,
  Sparkles
} from 'lucide-react';

interface GlassmorphicMusicPlayerProps {
  currentTrack: Track;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  volume: number;
  onVolumeChange: (vol: number) => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isRepeat: boolean;
  onToggleRepeat: () => void;
  isShuffle: boolean;
  onToggleShuffle: () => void;
  openPlaylistDrawer: () => void;
  openVideoModal: () => void;
}

export const GlassmorphicMusicPlayer: React.FC<GlassmorphicMusicPlayerProps> = ({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onNextTrack,
  onPrevTrack,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange,
  isMuted,
  onToggleMute,
  isRepeat,
  onToggleRepeat,
  isShuffle,
  onToggleShuffle,
  openPlaylistDrawer,
  openVideoModal,
}) => {
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = (parseFloat(e.target.value) / 100) * duration;
    onSeek(newTime);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-2 sm:p-4 pointer-events-none">
      <div className="max-w-6xl mx-auto glass-panel-amber rounded-2xl md:rounded-3xl p-3 sm:p-4 shadow-2xl border border-amber-500/30 pointer-events-auto transition-all duration-300">
        {/* Top Seek Progress Bar */}
        <div className="relative group w-full mb-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-amber-300/80 mb-1 px-1">
            <span>{formatTime(currentTime)}</span>
            <div className="flex items-center gap-1.5 text-stone-400">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span className="hidden sm:inline font-sans text-stone-300">Sagar Resort YouTube Feed</span>
            </div>
            <span>{formatTime(duration || currentTrack.durationSeconds)}</span>
          </div>

          <div className="relative w-full h-2 rounded-full bg-stone-900/80 overflow-hidden cursor-pointer">
            <div
              className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-300 rounded-full transition-all duration-150"
              style={{ width: `${progressPercentage}%` }}
            />
            <input
              type="range"
              min="0"
              max="100"
              value={progressPercentage || 0}
              onChange={handleSeekChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
          </div>
        </div>

        {/* Player Controls & Track Info Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Track Info */}
          <div className="flex items-center gap-3 w-full sm:w-1/3 min-w-0">
            <div
              className="relative w-12 h-12 rounded-xl border border-amber-500/30 overflow-hidden shrink-0 group cursor-pointer"
              onClick={openVideoModal}
            >
              <img
                src={currentTrack.thumbnailUrl}
                alt={currentTrack.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Youtube className="w-5 h-5 text-red-500" />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-serif-marcellus text-sm font-bold text-amber-100 truncate hover:text-amber-300 cursor-pointer" onClick={openPlaylistDrawer}>
                {currentTrack.title}
              </h3>
              <p className="text-xs text-stone-300 truncate">
                {currentTrack.artist}
              </p>
            </div>
          </div>

          {/* Main Playback Buttons */}
          <div className="flex items-center gap-3 justify-center">
            <button
              onClick={onToggleShuffle}
              className={`p-2 rounded-lg text-xs transition-colors ${
                isShuffle ? 'text-amber-400 bg-amber-500/20' : 'text-stone-400 hover:text-amber-200'
              }`}
              title="Shuffle Mode"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              onClick={onPrevTrack}
              className="p-2.5 rounded-full bg-stone-900/80 hover:bg-amber-500/20 text-stone-200 hover:text-amber-300 border border-amber-500/20 transition-all active:scale-95"
              title="Previous Track (←)"
            >
              <SkipBack className="w-5 h-5" />
            </button>

            <button
              onClick={onTogglePlay}
              className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold flex items-center justify-center shadow-lg shadow-amber-900/50 hover:scale-105 active:scale-95 transition-all"
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-stone-950" /> : <Play className="w-6 h-6 fill-stone-950 ml-0.5" />}
            </button>

            <button
              onClick={onNextTrack}
              className="p-2.5 rounded-full bg-stone-900/80 hover:bg-amber-500/20 text-stone-200 hover:text-amber-300 border border-amber-500/20 transition-all active:scale-95"
              title="Next Track (→)"
            >
              <SkipForward className="w-5 h-5" />
            </button>

            <button
              onClick={onToggleRepeat}
              className={`p-2 rounded-lg text-xs transition-colors ${
                isRepeat ? 'text-amber-400 bg-amber-500/20' : 'text-stone-400 hover:text-amber-200'
              }`}
              title="Repeat Mode"
            >
              <Repeat className="w-4 h-4" />
            </button>
          </div>

          {/* Volume & Drawer Action Controls */}
          <div className="flex items-center gap-3 justify-end w-full sm:w-1/3">
            <div className="hidden sm:flex items-center gap-2">
              <button onClick={onToggleMute} className="text-stone-400 hover:text-amber-300 transition-colors">
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="w-20 accent-amber-500 h-1.5 rounded-lg bg-stone-800 cursor-pointer"
              />
            </div>

            <button
              onClick={openVideoModal}
              className="p-2 rounded-lg bg-stone-900/80 hover:bg-red-500/20 text-stone-300 hover:text-red-400 border border-stone-800 transition-all text-xs flex items-center gap-1"
              title="Toggle YouTube Video Modal"
            >
              <Youtube className="w-4 h-4 text-red-500" />
            </button>

            <button
              onClick={openPlaylistDrawer}
              className="p-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 transition-all text-xs flex items-center gap-1.5 font-medium"
              title="Open Track Playlist"
            >
              <ListMusic className="w-4 h-4 text-amber-400" />
              <span className="hidden lg:inline">Queue</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
