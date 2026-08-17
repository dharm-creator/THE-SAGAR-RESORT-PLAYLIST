import React, { useState } from 'react';
import { Track, PlaylistCategory } from '../types';
import {
  X,
  Play,
  Search,
  Disc3,
  Plus,
  Youtube,
  Lock,
  ShieldCheck,
  Key,
  AlertCircle,
  Trash2,
  Music,
  Loader2,
  FolderPlus,
  Tag,
  Flame,
  Sparkles,
  Utensils,
  PartyPopper,
  Filter,
  Radio,
  Headphones
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ResortLogo } from './ResortLogo';

interface PlaylistDrawerModalProps {
  isOpen: boolean;
  onClose: () => void;
  tracks: Track[];
  playlists: PlaylistCategory[];
  selectedPlaylistId: string;
  onSelectPlaylist: (playlistId: string) => void;
  currentTrackId?: string;
  onSelectTrack: (track: Track) => void;
  onAddTrack?: (newTrackData: { url: string; title?: string; artist?: string; playlistId: string }) => Promise<boolean>;
  onDeleteTrack?: (trackId: string) => Promise<boolean>;
  onAddPlaylist?: (playlistData: { name: string; description?: string }) => Promise<boolean>;
  onDeletePlaylist?: (playlistId: string) => Promise<boolean>;
  isPlaying: boolean;
  isAdminUnlocked: boolean;
  setIsAdminUnlocked: (unlocked: boolean) => void;
  adminPassword: string;
  setAdminPassword: (pw: string) => void;
}

export const PlaylistDrawerModal: React.FC<PlaylistDrawerModalProps> = ({
  isOpen,
  onClose,
  tracks,
  playlists,
  selectedPlaylistId,
  onSelectPlaylist,
  currentTrackId,
  onSelectTrack,
  onAddTrack,
  onDeleteTrack,
  onAddPlaylist,
  onDeletePlaylist,
  isPlaying,
  isAdminUnlocked,
  setIsAdminUnlocked,
  adminPassword,
  setAdminPassword,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Modal / Form States
  const [showAdminPinModal, setShowAdminPinModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<'add_song' | 'add_playlist' | 'delete_song' | 'delete_playlist' | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [showAddSongForm, setShowAddSongForm] = useState(false);
  const [showAddPlaylistForm, setShowAddPlaylistForm] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Add Custom Track Form state
  const [ytUrlInput, setYtUrlInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [artistInput, setArtistInput] = useState('');
  const [targetPlaylistId, setTargetPlaylistId] = useState(selectedPlaylistId === 'all' ? '90s' : selectedPlaylistId);
  const [songFormError, setSongFormError] = useState<string | null>(null);

  // Add New Playlist Form state
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [newPlaylistDesc, setNewPlaylistDesc] = useState('');
  const [playlistFormError, setPlaylistFormError] = useState<string | null>(null);

  // Filter tracks by selected playlist & search query
  const filteredTracks = tracks.filter((t) => {
    const matchesPlaylist =
      selectedPlaylistId === 'all' ||
      t.playlistId === selectedPlaylistId ||
      (!t.playlistId && (selectedPlaylistId === 'rajasthani' || selectedPlaylistId === '90s'));

    const matchesSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.category && t.category.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesPlaylist && matchesSearch;
  });

  const getPlaylistIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Radio':
        return <Radio className="w-3.5 h-3.5" />;
      case 'Headphones':
        return <Headphones className="w-3.5 h-3.5" />;
      case 'PartyPopper':
        return <PartyPopper className="w-3.5 h-3.5" />;
      case 'Flame':
        return <Flame className="w-3.5 h-3.5" />;
      case 'Sparkles':
        return <Sparkles className="w-3.5 h-3.5" />;
      case 'Utensils':
        return <Utensils className="w-3.5 h-3.5" />;
      case 'Disc3':
        return <Disc3 className="w-3.5 h-3.5" />;
      default:
        return <Music className="w-3.5 h-3.5" />;
    }
  };

  const handleOpenAddSongForm = () => {
    if (isAdminUnlocked) {
      setShowAddSongForm(!showAddSongForm);
      setShowAddPlaylistForm(false);
      setSongFormError(null);
      setTargetPlaylistId(selectedPlaylistId === 'all' ? (playlists[1]?.id || 'all') : selectedPlaylistId);
    } else {
      setPendingAction('add_song');
      setShowAdminPinModal(true);
      setPinError(null);
      setPinInput('');
    }
  };

  const handleOpenAddPlaylistForm = () => {
    if (isAdminUnlocked) {
      setShowAddPlaylistForm(!showAddPlaylistForm);
      setShowAddSongForm(false);
      setPlaylistFormError(null);
    } else {
      setPendingAction('add_playlist');
      setShowAdminPinModal(true);
      setPinError(null);
      setPinInput('');
    }
  };

  const handleAdminPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pinInput.trim();
    const validPins = ['thesagar12341234', 'thesagar123', 'sagar1234', 'sagar123'];

    if (validPins.includes(cleanPin)) {
      setIsAdminUnlocked(true);
      setAdminPassword(cleanPin);
      setShowAdminPinModal(false);
      setPinError(null);

      if (pendingAction === 'add_song') {
        setShowAddSongForm(true);
        setShowAddPlaylistForm(false);
        setTargetPlaylistId(selectedPlaylistId === 'all' ? (playlists[1]?.id || 'all') : selectedPlaylistId);
      } else if (pendingAction === 'add_playlist') {
        setShowAddPlaylistForm(true);
        setShowAddSongForm(false);
      } else if (pendingAction === 'delete_song' && pendingDeleteId && onDeleteTrack) {
        confirmDeleteTrack(pendingDeleteId);
      } else if (pendingAction === 'delete_playlist' && pendingDeleteId && onDeletePlaylist) {
        confirmDeletePlaylist(pendingDeleteId);
      }
      setPendingAction(null);
      setPendingDeleteId(null);
    } else {
      setPinError('Incorrect password. Access denied.');
    }
  };

  const handleLockAdmin = () => {
    setIsAdminUnlocked(false);
    setShowAddSongForm(false);
    setShowAddPlaylistForm(false);
  };

  const handleAddSongSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ytUrlInput.trim()) {
      setSongFormError('Please enter a YouTube video link or ID');
      return;
    }

    setIsSubmitting(true);
    setSongFormError(null);

    try {
      if (onAddTrack) {
        const success = await onAddTrack({
          url: ytUrlInput.trim(),
          title: titleInput.trim(),
          artist: artistInput.trim(),
          playlistId: targetPlaylistId || 'all'
        });

        if (success) {
          setYtUrlInput('');
          setTitleInput('');
          setArtistInput('');
          setShowAddSongForm(false);
        } else {
          setSongFormError('Failed to add track. Please check YouTube link or ID.');
        }
      }
    } catch (err: any) {
      setSongFormError(err?.message || 'Error adding track');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddPlaylistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) {
      setPlaylistFormError('Please enter a playlist name');
      return;
    }

    setIsSubmitting(true);
    setPlaylistFormError(null);

    try {
      if (onAddPlaylist) {
        const success = await onAddPlaylist({
          name: newPlaylistName.trim(),
          description: newPlaylistDesc.trim()
        });

        if (success) {
          setNewPlaylistName('');
          setNewPlaylistDesc('');
          setShowAddPlaylistForm(false);
        } else {
          setPlaylistFormError('Failed to create playlist category.');
        }
      }
    } catch (err: any) {
      setPlaylistFormError(err?.message || 'Error creating playlist');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteSongClick = (trackId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAdminUnlocked) {
      confirmDeleteTrack(trackId);
    } else {
      setPendingDeleteId(trackId);
      setPendingAction('delete_song');
      setShowAdminPinModal(true);
      setPinError(null);
      setPinInput('');
    }
  };

  const confirmDeleteTrack = async (trackId: string) => {
    if (!onDeleteTrack) return;
    setDeletingId(trackId);
    try {
      await onDeleteTrack(trackId);
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeletePlaylistClick = (playlistId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAdminUnlocked) {
      confirmDeletePlaylist(playlistId);
    } else {
      setPendingDeleteId(playlistId);
      setPendingAction('delete_playlist');
      setShowAdminPinModal(true);
      setPinError(null);
      setPinInput('');
    }
  };

  const confirmDeletePlaylist = async (playlistId: string) => {
    if (!onDeletePlaylist) return;
    try {
      await onDeletePlaylist(playlistId);
    } catch (e) {
      console.error(e);
    }
  };

  const activePlaylistObj = playlists.find(p => p.id === selectedPlaylistId) || playlists[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-950/80 backdrop-blur-md"
          />

          {/* Drawer Content */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-lg h-full glass-panel-amber border-l border-amber-500/30 p-4 sm:p-5 flex flex-col justify-between shadow-2xl z-10 overflow-hidden"
          >
            {/* Header Area */}
            <div className="space-y-3 shrink-0">
              <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
                <div className="flex items-center gap-2.5">
                  <ResortLogo size="sm" />
                  <div>
                    <h3 className="font-serif-marcellus text-lg font-bold text-amber-100">
                      Playlists & Song Categories
                    </h3>
                    <p className="text-[11px] text-stone-300">
                      The Sagar Resort, Bikaner
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-amber-500/20 text-stone-400 hover:text-amber-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Admin Status Header Badge */}
              <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-stone-900/90 border border-amber-500/30 text-xs">
                <div className="flex items-center gap-2">
                  {isAdminUnlocked ? (
                    <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      Owner Admin Active
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-stone-400">
                      <Lock className="w-3.5 h-3.5 text-amber-400" />
                      Visitor Mode (Password Required to Modify)
                    </span>
                  )}
                </div>

                {isAdminUnlocked ? (
                  <button
                    onClick={handleLockAdmin}
                    className="px-2.5 py-0.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white text-[11px] font-medium transition-colors"
                  >
                    Lock Admin
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setShowAdminPinModal(true);
                      setPinError(null);
                      setPinInput('');
                    }}
                    className="text-amber-400 hover:text-amber-300 text-[11px] font-semibold underline underline-offset-2"
                  >
                    Unlock Admin
                  </button>
                )}
              </div>

              {/* Playlist Categories Button Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase text-amber-400/90">
                  <span className="flex items-center gap-1">
                    <Filter className="w-3 h-3 text-amber-400" /> Select Playlist Category:
                  </span>
                  <button
                    onClick={handleOpenAddPlaylistForm}
                    className="text-[11px] text-amber-300 hover:text-amber-200 flex items-center gap-1 bg-stone-900/80 px-2 py-0.5 rounded-md border border-amber-500/20 hover:border-amber-400/50 transition-colors"
                    title="Create a new custom playlist category"
                  >
                    <FolderPlus className="w-3 h-3 text-amber-400" />
                    <span>+ New Playlist</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                  {playlists.map((pl) => {
                    const isPlSelected = selectedPlaylistId === pl.id;
                    const songCount = tracks.filter(
                      t => pl.id === 'all' || t.playlistId === pl.id || (!t.playlistId && pl.id === 'rajasthani-folk')
                    ).length;

                    return (
                      <div key={pl.id} className="relative group shrink-0">
                        <button
                          onClick={() => onSelectPlaylist(pl.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all whitespace-nowrap border ${
                            isPlSelected
                              ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold border-amber-300 shadow-md shadow-amber-950/40'
                              : 'bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-amber-200 border-amber-500/20'
                          }`}
                        >
                          {getPlaylistIcon(pl.icon)}
                          <span>{pl.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                            isPlSelected ? 'bg-stone-950/30 text-stone-950 font-bold' : 'bg-stone-800 text-stone-400'
                          }`}>
                            {songCount}
                          </span>
                        </button>

                        {/* Delete Custom Playlist (Only for non-default and when unlocked) */}
                        {!pl.isDefault && isAdminUnlocked && (
                          <button
                            onClick={(e) => handleDeletePlaylistClick(pl.id, e)}
                            className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow transition-transform group-hover:scale-110 text-[9px]"
                            title={`Delete ${pl.name} playlist`}
                          >
                            ×
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Toolbar: Search + Add Song Button */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder={`Search in ${activePlaylistObj?.name || 'playlist'}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-stone-900/90 border border-amber-500/20 rounded-xl pl-8 pr-3 py-1.5 text-xs text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Add Song Button */}
                <button
                  onClick={handleOpenAddSongForm}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-all ${
                    isAdminUnlocked
                      ? 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-500/40 text-amber-200 shadow-md'
                      : 'bg-stone-900/80 hover:bg-amber-500/10 border-stone-700 text-stone-400 hover:text-amber-300'
                  }`}
                  title="Add YouTube Song to Category"
                >
                  <Plus className="w-3.5 h-3.5 text-amber-400" />
                  <span>{showAddSongForm ? 'Cancel' : '+ Add Song'}</span>
                </button>
              </div>

              {/* Admin Passcode Gate Modal (ZERO HINTS) */}
              <AnimatePresence>
                {showAdminPinModal && (
                  <motion.form
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleAdminPinSubmit}
                    className="p-3 bg-stone-950/95 border border-amber-500/40 rounded-xl space-y-2 shadow-2xl"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-amber-200">
                      <span className="flex items-center gap-1.5">
                        <Key className="w-4 h-4 text-amber-400" /> Resort Owner Security Lock
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setShowAdminPinModal(false);
                          setPendingAction(null);
                          setPendingDeleteId(null);
                        }}
                        className="text-stone-400 hover:text-amber-200"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[11px] text-stone-400">
                      Please enter the Resort Owner Password to proceed.
                    </p>
                    <div className="flex items-center gap-2">
                      <input
                        type="password"
                        placeholder="Enter Admin Password"
                        value={pinInput}
                        onChange={(e) => setPinInput(e.target.value)}
                        required
                        autoFocus
                        className="flex-1 bg-stone-900 border border-amber-500/30 rounded-lg px-3 py-1.5 text-xs text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-lg transition-colors shadow-md"
                      >
                        Unlock
                      </button>
                    </div>
                    {pinError && (
                      <p className="text-[10px] text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {pinError}
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Add New Playlist Form (When Unlocked) */}
              <AnimatePresence>
                {showAddPlaylistForm && isAdminUnlocked && (
                  <motion.form
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    onSubmit={handleAddPlaylistSubmit}
                    className="p-3 bg-stone-950/95 border border-amber-500/30 rounded-xl space-y-2 overflow-hidden shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-semibold text-amber-300 flex items-center gap-1.5">
                        <FolderPlus className="w-3.5 h-3.5 text-amber-400" /> Create New Playlist Category
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowAddPlaylistForm(false)}
                        className="text-stone-400 hover:text-stone-200 text-xs"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Playlist Name (e.g. Evening Raga)"
                        value={newPlaylistName}
                        onChange={(e) => setNewPlaylistName(e.target.value)}
                        required
                        className="bg-stone-900 border border-amber-500/20 rounded-lg px-2.5 py-1.5 text-xs text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                      />
                      <input
                        type="text"
                        placeholder="Description (Optional)"
                        value={newPlaylistDesc}
                        onChange={(e) => setNewPlaylistDesc(e.target.value)}
                        className="bg-stone-900 border border-amber-500/20 rounded-lg px-2.5 py-1.5 text-xs text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    {playlistFormError && (
                      <p className="text-[10px] text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {playlistFormError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-1.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 disabled:opacity-50 text-stone-950 font-bold text-xs rounded-lg shadow-md transition-all flex items-center justify-center gap-1.5"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Creating Playlist...</span>
                        </>
                      ) : (
                        <>
                          <FolderPlus className="w-3.5 h-3.5" />
                          <span>Save New Playlist Category</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Add Song Form with Category Selector (When Unlocked) */}
              <AnimatePresence>
                {showAddSongForm && isAdminUnlocked && (
                  <motion.form
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    onSubmit={handleAddSongSubmit}
                    className="p-3 bg-stone-950/95 border border-amber-500/30 rounded-xl space-y-2 overflow-hidden shadow-xl"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-semibold text-amber-300 flex items-center gap-1.5">
                        <Youtube className="w-3.5 h-3.5 text-red-500" /> Add YouTube Song to Server
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowAddSongForm(false)}
                        className="text-stone-400 hover:text-stone-200 text-xs"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Playlist Category Dropdown */}
                    <div>
                      <label className="block text-[10px] font-mono text-amber-400/90 mb-1 flex items-center gap-1">
                        <Tag className="w-3 h-3 text-amber-400" /> Add to Playlist / Category:
                      </label>
                      <select
                        value={targetPlaylistId}
                        onChange={(e) => setTargetPlaylistId(e.target.value)}
                        className="w-full bg-stone-900 border border-amber-500/20 rounded-lg px-2.5 py-1.5 text-xs text-amber-100 focus:outline-none focus:border-amber-400"
                      >
                        {playlists
                          .filter((p) => p.id !== 'all')
                          .map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                      </select>
                    </div>

                    <div>
                      <input
                        type="text"
                        placeholder="YouTube Link (e.g. https://youtu.be/... or watch?v=...)"
                        value={ytUrlInput}
                        onChange={(e) => setYtUrlInput(e.target.value)}
                        required
                        className="w-full bg-stone-900 border border-amber-500/20 rounded-lg px-3 py-1.5 text-xs text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Song Title (Optional)"
                        value={titleInput}
                        onChange={(e) => setTitleInput(e.target.value)}
                        className="bg-stone-900 border border-amber-500/20 rounded-lg px-2.5 py-1.5 text-xs text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                      />
                      <input
                        type="text"
                        placeholder="Artist / Singer (Optional)"
                        value={artistInput}
                        onChange={(e) => setArtistInput(e.target.value)}
                        className="bg-stone-900 border border-amber-500/20 rounded-lg px-2.5 py-1.5 text-xs text-amber-100 placeholder-stone-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    {songFormError && (
                      <p className="text-[10px] text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {songFormError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-1.5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 disabled:opacity-50 text-stone-950 font-bold text-xs rounded-lg shadow-md transition-all flex items-center justify-center gap-1.5"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving to Playlist...</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Save & Play Song in {playlists.find(p => p.id === targetPlaylistId)?.name || 'Playlist'}</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Track List Area */}
            <div className="flex-1 my-3 overflow-y-auto space-y-2 pr-1 min-h-[160px]">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase text-amber-400/80 mb-1">
                <span className="flex items-center gap-1">
                  <Music className="w-3 h-3 text-amber-400" />
                  <span>{activePlaylistObj?.name || 'Playlist'}</span>
                  <span className="text-stone-400 font-normal">({filteredTracks.length} Songs)</span>
                </span>
                {isAdminUnlocked && (
                  <span className="text-[10px] text-emerald-400 font-sans">
                    Owner Edit Active
                  </span>
                )}
              </div>

              {filteredTracks.length === 0 ? (
                <div className="py-8 px-4 text-center rounded-2xl bg-stone-900/40 border border-dashed border-amber-500/30 flex flex-col items-center justify-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                    <Music className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif-marcellus text-sm font-semibold text-amber-200">
                      {searchTerm
                        ? 'No songs match your search'
                        : `No Songs in "${activePlaylistObj?.name || 'this category'}" yet`}
                    </h4>
                    <p className="text-xs text-stone-400 max-w-xs">
                      {searchTerm
                        ? 'Try searching with different song name or singer.'
                        : `Click "+ Add Song" above to add songs to ${activePlaylistObj?.name || 'this playlist'}.`}
                    </p>
                  </div>
                  {!searchTerm && (
                    <button
                      onClick={handleOpenAddSongForm}
                      className="px-4 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Song to {activePlaylistObj?.name}</span>
                    </button>
                  )}
                </div>
              ) : (
                filteredTracks.map((track, idx) => {
                  const isSelected = track.id === currentTrackId;
                  const isBeingDeleted = deletingId === track.id;

                  return (
                    <div
                      key={track.id}
                      onClick={() => {
                        onSelectTrack(track);
                        onClose();
                      }}
                      className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 group ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-400 text-amber-100 shadow-md shadow-amber-900/30'
                          : 'bg-stone-900/60 border-amber-500/10 hover:border-amber-500/30 text-stone-300 hover:text-amber-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <span className="font-mono text-xs text-amber-400/80 shrink-0 w-4">
                          {idx + 1}
                        </span>
                        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-amber-500/20 bg-stone-950">
                          <img
                            src={track.thumbnailUrl}
                            alt={track.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-serif-marcellus text-xs font-semibold truncate group-hover:text-amber-300">
                            {track.title}
                          </h4>
                          <div className="flex items-center gap-2 text-[11px] text-stone-400">
                            <span className="truncate">{track.artist}</span>
                            {track.category && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 truncate">
                                {track.category}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons: Play/Spin & Remove Song */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        {/* Remove / Delete Song Button */}
                        <button
                          onClick={(e) => handleDeleteSongClick(track.id, e)}
                          disabled={isBeingDeleted}
                          className="p-1.5 rounded-lg bg-stone-800/80 hover:bg-red-500/20 hover:text-red-400 text-stone-400 border border-stone-700/50 hover:border-red-500/40 transition-all text-xs"
                          title="Remove this song from playlist"
                        >
                          {isBeingDeleted ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-red-400" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {/* Play Indicator / Button */}
                        {isSelected && isPlaying ? (
                          <div className="w-7 h-7 rounded-full bg-amber-500/20 flex items-center justify-center">
                            <Disc3 className="w-4 h-4 text-amber-400 animate-spin" />
                          </div>
                        ) : (
                          <div className="w-7 h-7 rounded-full bg-stone-800 group-hover:bg-amber-500 group-hover:text-stone-950 text-amber-300 flex items-center justify-center transition-colors">
                            <Play className="w-3.5 h-3.5 ml-0.5" />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Footer Actions */}
            <div className="pt-2 border-t border-amber-500/20 flex items-center justify-between gap-2 shrink-0">
              <div className="text-xs text-stone-400">
                <span>Total: <strong className="text-amber-300">{tracks.length}</strong> Songs Loaded</span>
              </div>
              <button
                onClick={onClose}
                className="py-1.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors"
              >
                Close Drawer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
