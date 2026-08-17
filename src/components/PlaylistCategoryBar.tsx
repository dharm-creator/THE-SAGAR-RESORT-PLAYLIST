import React from 'react';
import { PlaylistCategory, Track } from '../types';
import {
  Music,
  Disc3,
  Flame,
  Sparkles,
  Utensils,
  PartyPopper,
  Plus,
  FolderPlus,
  Radio,
  Headphones
} from 'lucide-react';

interface PlaylistCategoryBarProps {
  playlists: PlaylistCategory[];
  selectedPlaylistId: string;
  onSelectPlaylist: (playlistId: string) => void;
  tracks: Track[];
  openPlaylistDrawer: () => void;
}

export const PlaylistCategoryBar: React.FC<PlaylistCategoryBarProps> = ({
  playlists,
  selectedPlaylistId,
  onSelectPlaylist,
  tracks,
  openPlaylistDrawer
}) => {
  const getCategoryIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Radio':
        return <Radio className="w-4 h-4" />;
      case 'Headphones':
        return <Headphones className="w-4 h-4" />;
      case 'PartyPopper':
        return <PartyPopper className="w-4 h-4" />;
      case 'Flame':
        return <Flame className="w-4 h-4" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4" />;
      case 'Utensils':
        return <Utensils className="w-4 h-4" />;
      case 'Disc3':
        return <Disc3 className="w-4 h-4" />;
      default:
        return <Music className="w-4 h-4" />;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-2">
      <div className="glass-panel-amber p-2.5 sm:p-3 rounded-2xl border border-amber-500/30 shadow-xl space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
          <div className="flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="font-serif-marcellus font-bold text-amber-200 tracking-wide">
              Resort Music Playlists & Categories
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={openPlaylistDrawer}
              className="text-[11px] font-semibold text-amber-300 hover:text-amber-200 flex items-center gap-1 bg-stone-900/90 hover:bg-stone-800 px-2.5 py-1 rounded-lg border border-amber-500/30 hover:border-amber-400 transition-all shadow-sm"
            >
              <Plus className="w-3 h-3 text-amber-400" />
              <span>+ Add Song / Playlist</span>
            </button>
          </div>
        </div>

        {/* Horizontal Button Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {playlists.map((pl) => {
            const isSelected = selectedPlaylistId === pl.id;
            const count = tracks.filter(
              (t) =>
                pl.id === 'all' ||
                t.playlistId === pl.id ||
                (!t.playlistId && pl.id === 'rajasthani-folk')
            ).length;

            return (
              <button
                key={pl.id}
                onClick={() => onSelectPlaylist(pl.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all whitespace-nowrap border shrink-0 ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold border-amber-300 shadow-lg shadow-amber-950/50 scale-[1.02]'
                    : 'bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-amber-200 border-amber-500/20 hover:border-amber-500/40'
                }`}
              >
                <span className={isSelected ? 'text-stone-950' : 'text-amber-400'}>
                  {getCategoryIcon(pl.icon)}
                </span>
                <span>{pl.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                    isSelected
                      ? 'bg-stone-950/30 text-stone-950 font-bold'
                      : 'bg-stone-800/90 text-stone-400 border border-stone-700/60'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          <button
            onClick={openPlaylistDrawer}
            className="px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all whitespace-nowrap border border-dashed border-amber-500/30 bg-stone-950/40 hover:bg-amber-500/10 text-amber-300/80 hover:text-amber-200 shrink-0"
            title="Create a new custom playlist category"
          >
            <FolderPlus className="w-3.5 h-3.5 text-amber-400" />
            <span>+ New Playlist</span>
          </button>
        </div>
      </div>
    </div>
  );
};
