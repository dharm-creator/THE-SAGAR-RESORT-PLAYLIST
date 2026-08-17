import React from 'react';
import { X, Keyboard, Sparkles, Volume2, Music, Drum, Coffee, Bell, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({ isOpen, onClose }) => {
  const shortcuts = [
    { key: 'Space', desc: 'Play / Pause Music', icon: <Volume2 className="w-4 h-4 text-amber-400" /> },
    { key: '← / →', desc: 'Previous / Next Track', icon: <Music className="w-4 h-4 text-amber-400" /> },
    { key: 'F', desc: 'Toggle Candlelight Flicker Overlay', icon: <Flame className="w-4 h-4 text-orange-400" /> },
    { key: 'S', desc: 'Pluck Ravanahatha Folk Sitar', icon: <Music className="w-4 h-4 text-amber-400" /> },
    { key: 'D', desc: 'Play Heritage Dholak Drum Beat', icon: <Drum className="w-4 h-4 text-amber-400" /> },
    { key: 'C', desc: 'Clink Clay Chai Kulhad', icon: <Coffee className="w-4 h-4 text-amber-400" /> },
    { key: 'B', desc: 'Ring Brass Courtyard Bell', icon: <Bell className="w-4 h-4 text-amber-400" /> },
    { key: 'P', desc: 'Ethereal Peacock Melody Chord', icon: <Sparkles className="w-4 h-4 text-amber-400" /> },
    { key: 'M', desc: 'Toggle Mute / Unmute Volume', icon: <Volume2 className="w-4 h-4 text-amber-400" /> },
    { key: 'V', desc: 'Toggle YouTube Video View', icon: <Keyboard className="w-4 h-4 text-amber-400" /> },
  ];


  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg glass-panel-amber rounded-3xl border border-amber-500/30 p-6 shadow-2xl z-10 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
              <div className="flex items-center gap-2">
                <Keyboard className="w-5 h-5 text-amber-400" />
                <h3 className="font-serif-marcellus text-xl font-bold text-amber-100">
                  Keyboard & Sound Controls
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-amber-500/20 text-stone-400 hover:text-amber-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-stone-300">
              Control the courtyard music player and trigger nostalgic sound effects instantly from your keyboard:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto pr-1">
              {shortcuts.map((sc) => (
                <div
                  key={sc.key}
                  className="p-2.5 rounded-xl bg-stone-900/80 border border-amber-500/20 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {sc.icon}
                    <span className="text-xs text-stone-200 truncate">{sc.desc}</span>
                  </div>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                    {sc.key}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 text-center text-[11px] text-stone-400">
              Press any key above to interact live with the resort audio engine!
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
