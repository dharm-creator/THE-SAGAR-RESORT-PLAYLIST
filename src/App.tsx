import { useState, useEffect, useRef, useCallback } from 'react';
import { Track, ThemeMood, PlaylistCategory } from './types';
import { INITIAL_TRACKS, DEFAULT_PLAYLISTS } from './data/resortData';
import { HeaderNavbar } from './components/HeaderNavbar';
import { PlaylistCategoryBar } from './components/PlaylistCategoryBar';
import { CentralGramophoneVisual } from './components/CentralGramophoneVisual';
import { RotatingQuotes } from './components/RotatingQuotes';
import { InteractiveResortObjects } from './components/InteractiveResortObjects';
import { GlassmorphicMusicPlayer } from './components/GlassmorphicMusicPlayer';
import { PlaylistDrawerModal } from './components/PlaylistDrawerModal';
import { YouTubeVideoModal } from './components/YouTubeVideoModal';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { BookingModal } from './components/BookingModal';
import { ResortLogo } from './components/ResortLogo';
import { DesertWeatherWidget } from './components/DesertWeatherWidget';
import { DesertBackgroundOverlay } from './components/DesertBackgroundOverlay';
import { CandlelightOverlay } from './components/CandlelightOverlay';
import {
  playSitarPluck,
  playDholakBeat,
  playKulhadClink,
  playBrassBell,
  playPeacockChime,
  toggleVinylCrackle
} from './utils/audioSynth';
import { Sparkles, MapPin, Compass, Phone, MessageCircle, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

const LOCAL_STORAGE_TRACKS_KEY = 'sagar_resort_custom_tracks_v2';
const LOCAL_STORAGE_PLAYLISTS_KEY = 'sagar_resort_custom_playlists_v2';

const EMPTY_FALLBACK_TRACK: Track = {
  id: 'empty-placeholder',
  youtubeId: '',
  title: 'The Sagar Resort Courtyard',
  artist: 'Click Queue / Add Song to add music',
  duration: '04:00',
  durationSeconds: 240,
  thumbnailUrl: '/src/assets/images/vintage_gramophone_dholak_1786635930604.jpg',
  category: 'Resort Ambience',
  mood: 'Courtyard Peace'
};

export default function App() {
  const [playlists, setPlaylists] = useState<PlaylistCategory[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_PLAYLISTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read playlists from localStorage');
    }
    return DEFAULT_PLAYLISTS;
  });

  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string>('all');

  const [tracks, setTracks] = useState<Track[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_TRACKS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read tracks from localStorage');
    }
    return INITIAL_TRACKS;
  });

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(240);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [currentMood, setCurrentMood] = useState<ThemeMood>('sunset');
  const [vinylActive, setVinylActive] = useState(false);

  // Candlelight Flicker Overlay State
  const [candlelightFlicker, setCandlelightFlicker] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('sagar_resort_candlelight_flicker_v1');
      return saved === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleCandlelightFlicker = useCallback(() => {
    setCandlelightFlicker((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('sagar_resort_candlelight_flicker_v1', String(next));
      } catch (e) {
        console.warn('Could not save candlelight state');
      }
      playKulhadClink();
      showToast(next ? '🕯️ Candlelight Desert Evening Atmosphere Enabled' : 'Candlelight Flicker Overlay Disabled');
      return next;
    });
  }, []);

  // Admin lock state (No password hints in UI)
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [adminPassword, setAdminPassword] = useState('thesagar12341234');

  // Modals state
  const [isKeyboardModalOpen, setIsKeyboardModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isPlaylistDrawerOpen, setIsPlaylistDrawerOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filtered tracks according to selected playlist category
  const activePlaylistTracks = tracks.filter((t) => {
    if (selectedPlaylistId === 'all') return true;
    return t.playlistId === selectedPlaylistId || (!t.playlistId && (selectedPlaylistId === 'rajasthani' || selectedPlaylistId === '90s'));
  });

  const currentTrack = tracks[currentTrackIndex] || (tracks.length > 0 ? tracks[0] : EMPTY_FALLBACK_TRACK);
  const ytPlayerRef = useRef<any>(null);
  const progressTimerRef = useRef<any>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // 1. Fetch persistent Playlists & Tracks from Server API on mount
  useEffect(() => {
    const fetchData = async () => {
      // Fetch Playlists
      try {
        const pRes = await fetch('/api/playlists');
        if (pRes.ok) {
          const pData = await pRes.json();
          if (pData && pData.success && Array.isArray(pData.playlists)) {
            setPlaylists(pData.playlists);
            localStorage.setItem(LOCAL_STORAGE_PLAYLISTS_KEY, JSON.stringify(pData.playlists));
          }
        }
      } catch (e) {
        console.warn('Playlists API offline, using local storage.');
      }

      // Fetch Tracks
      try {
        const tRes = await fetch('/api/tracks');
        if (tRes.ok) {
          const tData = await tRes.json();
          if (tData && tData.success && Array.isArray(tData.tracks)) {
            if (tData.tracks.length > 0) {
              setTracks(tData.tracks);
              localStorage.setItem(LOCAL_STORAGE_TRACKS_KEY, JSON.stringify(tData.tracks));
            }
          }
        }
      } catch (err) {
        console.warn('Tracks API offline, using local storage.');
      }
    };

    fetchData();
  }, []);

  // 2. Initialize YouTube Player API
  useEffect(() => {
    const initYT = () => {
      if (window.YT && window.YT.Player) {
        if (!ytPlayerRef.current) {
          const initialVidId = currentTrack?.youtubeId || '3rI-x6mXh-A';
          ytPlayerRef.current = new window.YT.Player('yt-hidden-player', {
            height: '100%',
            width: '100%',
            videoId: initialVidId,
            playerVars: {
              autoplay: 0,
              controls: 1,
              rel: 0,
              playsinline: 1,
              enablejsapi: 1
            },
            events: {
              onReady: (event: any) => {
                event.target.setVolume(volume);
              },
              onError: () => {
                setTimeout(() => handleNextTrack(), 1500);
              },
              onStateChange: (event: any) => {
                // YT.PlayerState.PLAYING = 1, PAUSED = 2, ENDED = 0
                if (event.data === 1) {
                  setIsPlaying(true);
                  if (event.target.getDuration) {
                    const dur = event.target.getDuration();
                    if (dur > 0) setDuration(dur);
                  }
                } else if (event.data === 2) {
                  setIsPlaying(false);
                } else if (event.data === 0) {
                  handleNextTrack();
                }
              },
            },
          });
        }
      }
    };

    if (window.YT && window.YT.Player) {
      initYT();
    } else {
      window.onYouTubeIframeAPIReady = () => initYT();
    }
  }, []);

  // Update YouTube player when active track changes
  useEffect(() => {
    if (ytPlayerRef.current && currentTrack && currentTrack.youtubeId) {
      if (ytPlayerRef.current.loadVideoById) {
        ytPlayerRef.current.loadVideoById(currentTrack.youtubeId);
      }
      if (isPlaying && ytPlayerRef.current.playVideo) {
        ytPlayerRef.current.playVideo();
      }
    }
    setDuration(currentTrack?.durationSeconds || 240);
    setCurrentTime(0);
  }, [currentTrackIndex, tracks]);

  // Track Progress timer
  useEffect(() => {
    if (isPlaying) {
      progressTimerRef.current = setInterval(() => {
        if (ytPlayerRef.current && ytPlayerRef.current.getCurrentTime) {
          const ct = ytPlayerRef.current.getCurrentTime();
          if (typeof ct === 'number' && !isNaN(ct)) {
            setCurrentTime(ct);
          } else {
            setCurrentTime((prev) => (prev + 1) % duration);
          }
        } else {
          setCurrentTime((prev) => (prev >= duration ? 0 : prev + 1));
        }
      }, 1000);
    } else {
      clearInterval(progressTimerRef.current);
    }
    return () => clearInterval(progressTimerRef.current);
  }, [isPlaying, duration]);

  // Handle Vinyl Crackle Ambient sound
  useEffect(() => {
    toggleVinylCrackle(vinylActive);
  }, [vinylActive]);

  // Play / Pause Toggle
  const handleTogglePlay = useCallback(() => {
    if (tracks.length === 0) {
      setIsPlaylistDrawerOpen(true);
      showToast('Please add a song to the playlist first');
      return;
    }

    if (isPlaying) {
      if (ytPlayerRef.current && ytPlayerRef.current.pauseVideo) {
        ytPlayerRef.current.pauseVideo();
      }
      setIsPlaying(false);
      showToast('Music Paused');
    } else {
      if (ytPlayerRef.current && ytPlayerRef.current.playVideo) {
        ytPlayerRef.current.playVideo();
      }
      setIsPlaying(true);
      showToast(`Playing: ${currentTrack.title}`);
    }
  }, [isPlaying, tracks.length, currentTrack?.title]);

  // Next Track
  const handleNextTrack = useCallback(() => {
    if (tracks.length === 0) return;

    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * tracks.length);
      setCurrentTrackIndex(randomIndex);
    } else {
      setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    }
    setIsPlaying(true);
  }, [tracks.length, isShuffle]);

  // Prev Track
  const handlePrevTrack = useCallback(() => {
    if (tracks.length === 0) return;
    setCurrentTrackIndex((prev) => (prev === 0 ? tracks.length - 1 : prev - 1));
    setIsPlaying(true);
  }, [tracks.length]);

  // Seek Progress
  const handleSeek = (newTime: number) => {
    setCurrentTime(newTime);
    if (ytPlayerRef.current && ytPlayerRef.current.seekTo) {
      ytPlayerRef.current.seekTo(newTime, true);
    }
  };

  // Add Track with Playlist Category
  const handleAddTrack = async (newTrackData: {
    url: string;
    title?: string;
    artist?: string;
    playlistId: string;
  }): Promise<boolean> => {
    try {
      const matchedPl = playlists.find((p) => p.id === newTrackData.playlistId);
      const categoryName = matchedPl ? matchedPl.name : 'Resort Ambience';

      const res = await fetch('/api/tracks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: adminPassword,
          url: newTrackData.url,
          title: newTrackData.title,
          artist: newTrackData.artist,
          playlistId: newTrackData.playlistId,
          category: categoryName
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.tracks) {
          setTracks(data.tracks);
          localStorage.setItem(LOCAL_STORAGE_TRACKS_KEY, JSON.stringify(data.tracks));
          setCurrentTrackIndex(0);
          setIsPlaying(true);
          showToast(`Song Saved to "${categoryName}": ${data.track?.title || 'New Track'}`);
          return true;
        }
      } else {
        // Fallback for static environment
        const extractId = (url: string) => {
          const match = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/);
          return match && match[2] && match[2].length === 11 ? match[2] : url;
        };
        const vId = extractId(newTrackData.url);
        if (vId) {
          const fallbackTrack: Track = {
            id: `track-${Date.now()}`,
            youtubeId: vId,
            title: newTrackData.title || `Sagar Song (${vId})`,
            artist: newTrackData.artist || 'The Sagar Resort Collection',
            duration: '04:00',
            durationSeconds: 240,
            thumbnailUrl: `https://img.youtube.com/vi/${vId}/hqdefault.jpg`,
            playlistId: newTrackData.playlistId,
            category: categoryName,
            mood: 'Courtyard Melody'
          };
          const updated = [fallbackTrack, ...tracks];
          setTracks(updated);
          localStorage.setItem(LOCAL_STORAGE_TRACKS_KEY, JSON.stringify(updated));
          setCurrentTrackIndex(0);
          setIsPlaying(true);
          showToast(`Song Added to ${categoryName}: ${fallbackTrack.title}`);
          return true;
        }
      }
    } catch (err) {
      console.error('Error adding track:', err);
    }
    return false;
  };

  // Delete Track
  const handleDeleteTrack = async (trackId: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/tracks/${trackId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.tracks) {
          setTracks(data.tracks);
          localStorage.setItem(LOCAL_STORAGE_TRACKS_KEY, JSON.stringify(data.tracks));
          if (currentTrackIndex >= data.tracks.length) {
            setCurrentTrackIndex(Math.max(0, data.tracks.length - 1));
          }
          showToast('Song removed from playlist');
          return true;
        }
      } else {
        const updated = tracks.filter((t) => t.id !== trackId && t.youtubeId !== trackId);
        setTracks(updated);
        localStorage.setItem(LOCAL_STORAGE_TRACKS_KEY, JSON.stringify(updated));
        if (currentTrackIndex >= updated.length) {
          setCurrentTrackIndex(Math.max(0, updated.length - 1));
        }
        showToast('Song removed from playlist');
        return true;
      }
    } catch (err) {
      console.error('Error deleting track:', err);
    }
    return false;
  };

  // Add New Playlist Category
  const handleAddPlaylist = async (playlistData: { name: string; description?: string }): Promise<boolean> => {
    try {
      const res = await fetch('/api/playlists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: adminPassword,
          name: playlistData.name,
          description: playlistData.description
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.playlists) {
          setPlaylists(data.playlists);
          localStorage.setItem(LOCAL_STORAGE_PLAYLISTS_KEY, JSON.stringify(data.playlists));
          if (data.playlist?.id) {
            setSelectedPlaylistId(data.playlist.id);
          }
          showToast(`New Playlist Created: "${playlistData.name}"`);
          return true;
        }
      } else {
        const cleanId = playlistData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || `pl-${Date.now()}`;
        const newPl: PlaylistCategory = {
          id: cleanId,
          name: playlistData.name,
          description: playlistData.description || 'Custom Resort Playlist',
          icon: 'Music',
          isDefault: false
        };
        const updated = [...playlists, newPl];
        setPlaylists(updated);
        localStorage.setItem(LOCAL_STORAGE_PLAYLISTS_KEY, JSON.stringify(updated));
        setSelectedPlaylistId(cleanId);
        showToast(`New Playlist Created: "${playlistData.name}"`);
        return true;
      }
    } catch (err) {
      console.error('Error adding playlist:', err);
    }
    return false;
  };

  // Delete Playlist Category
  const handleDeletePlaylist = async (playlistId: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/playlists/${playlistId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.playlists) {
          setPlaylists(data.playlists);
          localStorage.setItem(LOCAL_STORAGE_PLAYLISTS_KEY, JSON.stringify(data.playlists));
          if (data.tracks) {
            setTracks(data.tracks);
            localStorage.setItem(LOCAL_STORAGE_TRACKS_KEY, JSON.stringify(data.tracks));
          }
          setSelectedPlaylistId('all');
          showToast('Playlist category removed');
          return true;
        }
      } else {
        const updated = playlists.filter((p) => p.id !== playlistId);
        setPlaylists(updated);
        localStorage.setItem(LOCAL_STORAGE_PLAYLISTS_KEY, JSON.stringify(updated));
        setSelectedPlaylistId('all');
        showToast('Playlist category removed');
        return true;
      }
    } catch (err) {
      console.error('Error deleting playlist:', err);
    }
    return false;
  };

  // Switch Playlist
  const handleSelectPlaylist = (playlistId: string) => {
    setSelectedPlaylistId(playlistId);
    const plObj = playlists.find((p) => p.id === playlistId);
    showToast(`Category: ${plObj?.name || 'All Songs'}`);

    // If songs exist in this playlist, optionally cue up the first one
    const matchingTracks = tracks.filter(
      (t) => playlistId === 'all' || t.playlistId === playlistId || (!t.playlistId && (playlistId === 'rajasthani' || playlistId === '90s'))
    );
    if (matchingTracks.length > 0) {
      const firstIdx = tracks.findIndex((t) => t.id === matchingTracks[0].id);
      if (firstIdx !== -1) {
        setCurrentTrackIndex(firstIdx);
      }
    }
  };

  // Volume & Mute
  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    setIsMuted(newVol === 0);
    if (ytPlayerRef.current && ytPlayerRef.current.setVolume) {
      ytPlayerRef.current.setVolume(newVol);
    }
  };

  const handleToggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      if (ytPlayerRef.current && ytPlayerRef.current.unMute) {
        ytPlayerRef.current.unMute();
      }
    } else {
      setIsMuted(true);
      if (ytPlayerRef.current && ytPlayerRef.current.mute) {
        ytPlayerRef.current.mute();
      }
    }
  };

  // Keyboard Shortcuts Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) return;

      const key = e.key.toUpperCase();

      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextTrack();
        showToast('Next Track →');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevTrack();
        showToast('← Previous Track');
      } else if (key === 'F') {
        handleToggleCandlelightFlicker();
      } else if (key === 'S') {
        playSitarPluck();
        showToast('🪕 Ravanahatha Sitar String Plucked!');
      } else if (key === 'D') {
        playDholakBeat();
        showToast('🥁 Heritage Dholak Beat Echoed!');
      } else if (key === 'C') {
        playKulhadClink();
        showToast('☕ Clay Chai Kulhad Clinked!');
      } else if (key === 'B') {
        playBrassBell();
        showToast('🔔 Brass Courtyard Bell Ringing!');
      } else if (key === 'P') {
        playPeacockChime();
        showToast('🦚 Peacock Dawn Melody Charmed!');
      } else if (key === 'M') {
        handleToggleMute();
      } else if (key === 'V') {
        setIsVideoModalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleTogglePlay, handleNextTrack, handlePrevTrack]);

  // Background Mood Gradients
  const getMoodBackground = () => {
    switch (currentMood) {
      case 'sunset':
        return 'bg-gradient-to-b from-amber-950 via-stone-900 to-stone-950';
      case 'dusk':
        return 'bg-gradient-to-b from-slate-950 via-stone-900 to-stone-950';
      case 'candlelight':
        return 'bg-gradient-to-b from-stone-950 via-orange-950/40 to-stone-950';
      default:
        return 'bg-stone-950';
    }
  };

  return (
    <div className={`min-h-screen ${getMoodBackground()} text-amber-50 font-sans-body relative pb-32 transition-colors duration-700 overflow-x-hidden selection:bg-amber-500/30`}>
      {/* Floating Active YouTube Player Sync Card */}
      <div className="fixed bottom-24 right-4 z-40 bg-stone-900/90 border border-amber-500/40 rounded-2xl shadow-2xl p-2 w-52 sm:w-60 backdrop-blur-md">
        <div className="flex items-center justify-between px-1.5 py-1 text-[11px] text-amber-200 border-b border-amber-500/20 mb-1.5 font-serif">
          <span className="truncate max-w-[130px] sm:max-w-[160px] font-semibold">
            {currentTrack.title}
          </span>
          <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-400 animate-ping' : 'bg-amber-500/60'}`} />
        </div>
        <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-amber-500/20">
          <div id="yt-hidden-player" className="w-full h-full" />
        </div>
      </div>

      {/* Hero Background Courtyard Imagery Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-35 mix-blend-luminosity">
        <img
          src="/src/assets/images/sagar_resort_courtyard_1786635918953.jpg"
          alt="The Sagar Resort Courtyard"
          className="w-full h-full object-cover scale-105 filter blur-[2px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/80 to-stone-950" />
      </div>

      {/* Dynamic Animated Desert & Sky SVG Overlay */}
      <DesertBackgroundOverlay mood={currentMood} />

      {/* Candlelight Warm Dim Desert Evening Flicker Overlay */}
      <CandlelightOverlay enabled={candlelightFlicker} />

      {/* Top Header Navigation */}
      <HeaderNavbar
        currentMood={currentMood}
        setMood={setCurrentMood}
        vinylActive={vinylActive}
        setVinylActive={setVinylActive}
        candlelightFlicker={candlelightFlicker}
        toggleCandlelightFlicker={handleToggleCandlelightFlicker}
        openKeyboardModal={() => setIsKeyboardModalOpen(true)}
        openVideoModal={() => setIsVideoModalOpen(true)}
        openPlaylistDrawer={() => setIsPlaylistDrawerOpen(true)}
        isPlaying={isPlaying}
      />

      {/* Main Content Area */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Main Title Banner */}
        <div className="text-center space-y-4 pt-2 flex flex-col items-center">
          <div className="mb-1 cursor-pointer hover:scale-105 transition-transform" onClick={() => setIsPlaylistDrawerOpen(true)}>
            <ResortLogo size="lg" />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono">
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>THE SAGAR RESORT</span>
          </div>

          <div className="space-y-1">
            <h1 className="font-serif-marcellus text-3xl sm:text-5xl md:text-6xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-200 drop-shadow-lg">
              The Sagar Resort
            </h1>
            <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-amber-400">
              Taste | Music | Desert Vibes
            </p>
          </div>

          <p className="text-sm sm:text-base text-stone-200 max-w-xl mx-auto leading-relaxed italic font-serif-marcellus">
            "Enjoy delicious food, relaxing evenings and the timeless sounds of Rajasthan."
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-amber-300/90 pt-1">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Near Bypass Circle, Jaipur Ganganagar Road, Bikaner
            </span>
          </div>

          {/* Hero Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button
              onClick={() => setIsBookingModalOpen(true)}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-amber-900/50 hover:scale-105 active:scale-95 transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Now</span>
            </button>

            <a
              href="tel:9376032325"
              className="px-5 py-2.5 rounded-full bg-stone-900/90 hover:bg-stone-800 text-amber-300 border border-amber-500/30 hover:border-amber-400 font-semibold text-xs flex items-center gap-2 shadow-md transition-all hover:scale-105 active:scale-95"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>Call: 9376032325</span>
            </a>

            <a
              href="https://wa.me/919376032325?text=Hello!%20I%20would%20like%20to%20book%20a%20table%20/%20stay%20at%20The%20Sagar%20Resort,%20Bikaner."
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-full bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-2 shadow-md transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle className="w-3.5 h-3.5 text-white" />
              <span>WhatsApp: 9376032325</span>
            </a>
          </div>
        </div>

        {/* Real-time Bikaner Desert Weather Widget */}
        <DesertWeatherWidget />

        {/* New Interactive Playlist Category Selector Buttons */}
        <PlaylistCategoryBar
          playlists={playlists}
          selectedPlaylistId={selectedPlaylistId}
          onSelectPlaylist={handleSelectPlaylist}
          tracks={tracks}
          openPlaylistDrawer={() => setIsPlaylistDrawerOpen(true)}
        />

        {/* Central Gramophone Object Visualizer */}
        <CentralGramophoneVisual
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          onTogglePlay={handleTogglePlay}
          bgImageUrl="/src/assets/images/sagar_resort_courtyard_1786635918953.jpg"
        />

        {/* Rotating Quotes & Memories Ticker */}
        <RotatingQuotes />

        {/* Interactive Relics Soundscape Row */}
        <InteractiveResortObjects
          onTriggerSound={(name) => showToast(`Playing ${name} Echo`)}
        />
      </main>

      {/* Fixed Bottom Glassmorphism Music Player */}
      <GlassmorphicMusicPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onNextTrack={handleNextTrack}
        onPrevTrack={handlePrevTrack}
        currentTime={currentTime}
        duration={duration}
        onSeek={handleSeek}
        volume={volume}
        onVolumeChange={handleVolumeChange}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isRepeat={isRepeat}
        onToggleRepeat={() => setIsRepeat(!isRepeat)}
        isShuffle={isShuffle}
        onToggleShuffle={() => setIsShuffle(!isShuffle)}
        openPlaylistDrawer={() => setIsPlaylistDrawerOpen(true)}
        openVideoModal={() => setIsVideoModalOpen(true)}
      />

      {/* Playlist Drawer Modal */}
      <PlaylistDrawerModal
        isOpen={isPlaylistDrawerOpen}
        onClose={() => setIsPlaylistDrawerOpen(false)}
        tracks={tracks}
        playlists={playlists}
        selectedPlaylistId={selectedPlaylistId}
        onSelectPlaylist={handleSelectPlaylist}
        currentTrackId={currentTrack.id}
        onSelectTrack={(track) => {
          const idx = tracks.findIndex((t) => t.id === track.id);
          if (idx !== -1) {
            setCurrentTrackIndex(idx);
            setIsPlaying(true);
            if (ytPlayerRef.current && ytPlayerRef.current.loadVideoById && track.youtubeId) {
              ytPlayerRef.current.loadVideoById(track.youtubeId);
              ytPlayerRef.current.playVideo();
            }
          }
        }}
        onAddTrack={handleAddTrack}
        onDeleteTrack={handleDeleteTrack}
        onAddPlaylist={handleAddPlaylist}
        onDeletePlaylist={handleDeletePlaylist}
        isPlaying={isPlaying}
        isAdminUnlocked={isAdminUnlocked}
        setIsAdminUnlocked={setIsAdminUnlocked}
        adminPassword={adminPassword}
        setAdminPassword={setAdminPassword}
      />

      {/* YouTube Video Modal */}
      <YouTubeVideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        currentTrack={currentTrack}
      />

      {/* Keyboard Shortcuts Modal */}
      <KeyboardShortcutsModal
        isOpen={isKeyboardModalOpen}
        onClose={() => setIsKeyboardModalOpen(false)}
      />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />

      {/* Live Toast Feedback Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full glass-panel-amber text-amber-200 border border-amber-400/50 shadow-2xl text-xs font-semibold flex items-center gap-2 pointer-events-none"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
