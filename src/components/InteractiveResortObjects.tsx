import React from 'react';
import { InteractiveObject } from '../types';
import { INTERACTIVE_OBJECTS } from '../data/resortData';
import { Music, Drum, Coffee, Bell, Sparkles, Volume2 } from 'lucide-react';
import {
  playSitarPluck,
  playDholakBeat,
  playKulhadClink,
  playBrassBell,
  playPeacockChime
} from '../utils/audioSynth';

interface InteractiveResortObjectsProps {
  onTriggerSound: (name: string) => void;
}

export const InteractiveResortObjects: React.FC<InteractiveResortObjectsProps> = ({ onTriggerSound }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Music': return <Music className="w-6 h-6 text-amber-400" />;
      case 'Drum': return <Drum className="w-6 h-6 text-amber-400" />;
      case 'Coffee': return <Coffee className="w-6 h-6 text-amber-400" />;
      case 'Bell': return <Bell className="w-6 h-6 text-amber-400" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-400" />;
      default: return <Volume2 className="w-6 h-6 text-amber-400" />;
    }
  };

  const handleObjectClick = (obj: InteractiveObject) => {
    switch (obj.soundType) {
      case 'sitar': playSitarPluck(); break;
      case 'dholak': playDholakBeat(); break;
      case 'kulhad': playKulhadClink(); break;
      case 'bell': playBrassBell(); break;
      case 'peacock': playPeacockChime(); break;
    }
    onTriggerSound(obj.name);
  };

  return (
    <div className="w-full max-w-5xl mx-auto my-6 px-4">
      <div className="text-center mb-4 space-y-1">
        <h3 className="font-serif-marcellus text-xl md:text-2xl font-bold text-amber-200">
          Courtyard Memory Soundscape
        </h3>
        <p className="text-xs text-stone-300 max-w-md mx-auto">
          Tap relics or press keyboard keys <span className="font-mono text-amber-300 bg-stone-900 px-1.5 py-0.5 rounded border border-amber-500/20">S, D, C, B, P</span> to layer traditional soundscapes over the playlist.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
        {INTERACTIVE_OBJECTS.map((obj) => (
          <div
            key={obj.id}
            onClick={() => handleObjectClick(obj)}
            className="group relative glass-panel rounded-2xl p-4 border border-amber-500/20 hover:border-amber-400/60 hover:bg-stone-900/90 transition-all duration-300 cursor-pointer flex flex-col items-center text-center space-y-2 active:scale-95 shadow-lg hover:shadow-amber-900/30"
          >
            {/* Key Trigger Badge */}
            <span className="absolute top-2 right-2 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 group-hover:bg-amber-500 group-hover:text-stone-950 transition-colors">
              [{obj.keyTrigger}]
            </span>

            <div className="p-3 rounded-full bg-stone-900 border border-amber-500/30 group-hover:scale-110 group-hover:border-amber-400 transition-transform shadow-inner">
              {getIcon(obj.iconName)}
            </div>

            <div className="space-y-0.5">
              <h4 className="font-serif-marcellus text-sm font-bold text-amber-100 group-hover:text-amber-300 transition-colors">
                {obj.name}
              </h4>
              <p className="text-[11px] text-stone-300 leading-tight">
                {obj.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
