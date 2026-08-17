import React, { useState, useEffect } from 'react';
import { Track } from '../types';
import { PLAYLIST_ID } from '../data/resortData';
import { getMockTrackLyrics, TrackLyrics } from '../utils/mockLyricsService';
import { X, Youtube, ExternalLink, Sparkles, FileText, Music2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface YouTubeVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTrack: Track;
}

export const YouTubeVideoModal: React.FC<YouTubeVideoModalProps> = ({
  isOpen,
  onClose,
  currentTrack,
}) => {
  const [showLyrics, setShowLyrics] = useState(false);
  const [lyricsData, setLyricsData] = useState<TrackLyrics | null>(null);
  const [isLoadingLyrics, setIsLoadingLyrics] = useState(false);

  const playlistUrl = `https://youtube.com/playlist?list=${PLAYLIST_ID}`;

  // Fetch lyrics when track changes or modal opens
  useEffect(() => {
    if (isOpen && currentTrack) {
      setIsLoadingLyrics(true);
      getMockTrackLyrics(currentTrack.title)
        .then((data) => {
          setLyricsData(data);
          setIsLoadingLyrics(false);
        })
        .catch(() => {
          setIsLoadingLyrics(false);
        });
    }
  }, [isOpen, currentTrack]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/90 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl glass-panel-amber rounded-3xl border border-amber-500/30 p-5 sm:p-6 shadow-2xl z-10 space-y-4 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
              <div className="flex items-center gap-2.5">
                <Youtube className="w-6 h-6 text-red-500" />
                <div>
                  <h3 className="font-serif-marcellus text-lg sm:text-xl font-bold text-amber-100">
                    The Sagar Resort — Live Video Stream
                  </h3>
                  <p className="text-[11px] text-stone-400">
                    Bikaner Heritage Courtyard Melodies
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* View Lyrics Toggle Button */}
                <button
                  onClick={() => setShowLyrics(!showLyrics)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    showLyrics
                      ? 'bg-amber-500 text-stone-950 border-amber-300 shadow-md shadow-amber-950/50'
                      : 'bg-stone-900/80 hover:bg-stone-800 text-amber-300 hover:text-amber-200 border-amber-500/30'
                  }`}
                  title={showLyrics ? 'Hide Lyrics Panel' : 'View Track Lyrics (Mock Service)'}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{showLyrics ? 'Hide Lyrics' : 'View Lyrics'}</span>
                  {showLyrics ? <EyeOff className="w-3 h-3 ml-0.5 opacity-70" /> : <Eye className="w-3 h-3 ml-0.5 opacity-70" />}
                </button>

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-amber-500/20 text-stone-400 hover:text-amber-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Video & Optional Side-by-Side Lyrics Container */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {/* Video Player */}
              <div
                className={`relative w-full rounded-2xl overflow-hidden bg-black border border-amber-500/20 shadow-inner flex items-center justify-center transition-all ${
                  showLyrics ? 'lg:col-span-7 aspect-video lg:aspect-auto min-h-[260px]' : 'lg:col-span-12 aspect-video'
                }`}
              >
                <iframe
                  src={`https://www.youtube.com/embed/videoseries?list=${PLAYLIST_ID}&autoplay=0&enablejsapi=1`}
                  title={currentTrack?.title || 'The Sagar Resort Melodies'}
                  className="w-full h-full border-0 absolute inset-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Lyrics Panel */}
              <AnimatePresence>
                {showLyrics && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.25 }}
                    className="lg:col-span-5 rounded-2xl bg-stone-950/80 border border-amber-500/30 p-4 flex flex-col justify-between max-h-[380px] overflow-hidden shadow-xl"
                  >
                    {/* Lyrics Header */}
                    <div className="border-b border-amber-500/20 pb-2.5 mb-2.5 flex items-center justify-between shrink-0">
                      <div className="flex items-center gap-2">
                        <Music2 className="w-4 h-4 text-amber-400 animate-pulse" />
                        <div>
                          <h4 className="text-xs font-bold text-amber-200 line-clamp-1">
                            {lyricsData?.title || currentTrack?.title || 'Lyrics & Melodies'}
                          </h4>
                          <span className="text-[10px] text-stone-400">
                            {lyricsData?.artist || 'Resort Ensemble'} • {lyricsData?.language || 'Folk & Hindi'}
                          </span>
                        </div>
                      </div>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                        Mock Lyrics Service
                      </span>
                    </div>

                    {/* Lyrics Scrollable Body */}
                    <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin scrollbar-thumb-amber-500/30">
                      {isLoadingLyrics ? (
                        <div className="h-32 flex flex-col items-center justify-center gap-2 text-stone-400 text-xs">
                          <Loader2 className="w-5 h-5 text-amber-400 animate-spin" />
                          <span>Loading song lyrics...</span>
                        </div>
                      ) : lyricsData && lyricsData.lines.length > 0 ? (
                        <div className="space-y-2.5 text-xs text-stone-300">
                          {lyricsData.lines.map((line, idx) => (
                            <div
                              key={idx}
                              className="p-2 rounded-xl bg-stone-900/60 hover:bg-amber-950/30 border border-amber-500/10 transition-colors"
                            >
                              <p className="font-serif-marcellus text-amber-100 font-medium leading-relaxed">
                                {line.text}
                              </p>
                              {line.translation && (
                                <p className="text-[10px] text-stone-400 italic mt-0.5">
                                  {line.translation}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="h-32 flex items-center justify-center text-stone-400 text-xs text-center p-4">
                          <span>No lyrics found for this track. Enjoy the instrumental melody!</span>
                        </div>
                      )}
                    </div>

                    {/* Subtle Footnote */}
                    <div className="pt-2 mt-2 border-t border-amber-500/10 text-[10px] text-stone-500 text-center shrink-0">
                      <span>Synchronized desert courtyard folklore lyrics</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer details */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-300 pt-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="font-semibold text-amber-200">
                  {currentTrack?.title || 'Selected Melody'}
                </span>
                {currentTrack?.category && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 capitalize">
                    {currentTrack.category}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={playlistUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-medium flex items-center gap-2 transition-all shadow-md"
                >
                  <span>Open Full Playlist on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
