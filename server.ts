import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

interface PlaylistCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  isDefault?: boolean;
}

interface Track {
  id: string;
  youtubeId: string;
  title: string;
  artist: string;
  duration: string;
  durationSeconds: number;
  thumbnailUrl: string;
  playlistId?: string;
  category?: string;
  mood?: string;
}

const ADMIN_PASSWORDS = ['thesagar12341234', 'thesagar123', 'sagar1234', 'sagar123'];
const TRACKS_FILE = path.join(process.cwd(), 'tracks.json');
const PLAYLISTS_FILE = path.join(process.cwd(), 'playlists.json');

const DEFAULT_PLAYLISTS: PlaylistCategory[] = [
  {
    id: 'all',
    name: 'All Songs',
    description: 'Complete resort courtyard music collection',
    icon: 'Disc3',
    isDefault: true
  },
  {
    id: '90s',
    name: '90s',
    description: 'Evergreen 90s Golden Era Classics & Melodies',
    icon: 'Radio',
    isDefault: true
  },
  {
    id: 'lofi-vibes',
    name: 'Lofi Vibes',
    description: 'Chill, slow & relaxing lofi courtyard aesthetic vibes',
    icon: 'Headphones',
    isDefault: true
  },
  {
    id: 'party',
    name: 'Party',
    description: 'High-energy beats, celebration & dance party tracks',
    icon: 'PartyPopper',
    isDefault: true
  },
  {
    id: 'rajasthani',
    name: 'Rajasthani',
    description: 'Traditional Rajasthani Folk & Heritage Marwari music',
    icon: 'Flame',
    isDefault: true
  }
];

// Helper to load playlists
function loadPlaylists(): PlaylistCategory[] {
  try {
    if (fs.existsSync(PLAYLISTS_FILE)) {
      const data = fs.readFileSync(PLAYLISTS_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error reading playlists.json:', err);
  }
  // Initialize file with defaults if not found
  savePlaylists(DEFAULT_PLAYLISTS);
  return DEFAULT_PLAYLISTS;
}

// Helper to save playlists
function savePlaylists(playlists: PlaylistCategory[]): void {
  try {
    fs.writeFileSync(PLAYLISTS_FILE, JSON.stringify(playlists, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving playlists.json:', err);
  }
}

// Helper to load tracks
function loadTracks(): Track[] {
  try {
    if (fs.existsSync(TRACKS_FILE)) {
      const data = fs.readFileSync(TRACKS_FILE, 'utf-8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error reading tracks.json:', err);
  }
  return [];
}

// Helper to save tracks
function saveTracks(tracks: Track[]): void {
  try {
    fs.writeFileSync(TRACKS_FILE, JSON.stringify(tracks, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving tracks.json:', err);
  }
}

// Helper to extract YouTube Video ID
function extractYouTubeId(urlOrId: string): string {
  if (!urlOrId) return '';
  const trimmed = urlOrId.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = trimmed.match(regExp);
  if (match && match[2] && match[2].length === 11) {
    return match[2];
  }
  return trimmed;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // 1. Get all Playlists / Categories
  app.get('/api/playlists', (_req, res) => {
    const playlists = loadPlaylists();
    res.json({ success: true, playlists });
  });

  // 2. Add New Playlist Category (Password protected)
  app.post('/api/playlists', (req, res) => {
    const { password, name, description, icon } = req.body;

    if (!password || !ADMIN_PASSWORDS.includes(String(password).trim())) {
      return res.status(401).json({ success: false, message: 'Unauthorized: Incorrect Password' });
    }

    const playlistName = (name || '').trim();
    if (!playlistName) {
      return res.status(400).json({ success: false, message: 'Playlist name is required' });
    }

    const cleanId = playlistName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `playlist-${Date.now()}`;

    const currentPlaylists = loadPlaylists();
    const existing = currentPlaylists.find(p => p.id === cleanId || p.name.toLowerCase() === playlistName.toLowerCase());
    if (existing) {
      return res.status(400).json({ success: false, message: 'Playlist category already exists' });
    }

    const newPlaylist: PlaylistCategory = {
      id: cleanId,
      name: playlistName,
      description: (description || '').trim() || 'Custom Resort Playlist',
      icon: icon || 'Music',
      isDefault: false
    };

    const updatedPlaylists = [...currentPlaylists, newPlaylist];
    savePlaylists(updatedPlaylists);
    return res.json({ success: true, playlist: newPlaylist, playlists: updatedPlaylists });
  });

  // 3. Delete Custom Playlist Category (Password protected)
  app.delete('/api/playlists/:id', (req, res) => {
    const { id } = req.params;
    const { password } = req.body;

    if (!password || !ADMIN_PASSWORDS.includes(String(password).trim())) {
      return res.status(401).json({ success: false, message: 'Unauthorized: Incorrect Password' });
    }

    if (id === 'all') {
      return res.status(400).json({ success: false, message: 'Cannot delete default "All Songs" playlist' });
    }

    const currentPlaylists = loadPlaylists();
    const filteredPlaylists = currentPlaylists.filter(p => p.id !== id);

    if (filteredPlaylists.length === currentPlaylists.length) {
      return res.status(404).json({ success: false, message: 'Playlist not found' });
    }

    savePlaylists(filteredPlaylists);

    // Also update any tracks that had this playlistId to 'all'
    const currentTracks = loadTracks();
    const updatedTracks = currentTracks.map(t => (t.playlistId === id ? { ...t, playlistId: 'all' } : t));
    saveTracks(updatedTracks);

    return res.json({ success: true, message: 'Playlist deleted', playlists: filteredPlaylists, tracks: updatedTracks });
  });

  // 4. Get all tracks
  app.get('/api/tracks', (_req, res) => {
    const tracks = loadTracks();
    res.json({ success: true, tracks });
  });

  // 5. Verify Admin Password (Zero hints)
  app.post('/api/admin/verify', (req, res) => {
    const { password } = req.body;
    if (password && ADMIN_PASSWORDS.includes(String(password).trim())) {
      return res.json({ success: true, verified: true });
    }
    return res.status(401).json({ success: false, message: 'Invalid Admin Password' });
  });

  // 6. Add a new track (Password protected with Playlist / Category selection)
  app.post('/api/tracks', async (req, res) => {
    const { password, url, videoId, title, artist, playlistId, category, mood } = req.body;

    if (!password || !ADMIN_PASSWORDS.includes(String(password).trim())) {
      return res.status(401).json({ success: false, message: 'Unauthorized: Incorrect Password' });
    }

    const rawId = videoId || url;
    if (!rawId) {
      return res.status(400).json({ success: false, message: 'YouTube URL or Video ID is required' });
    }

    const extractedId = extractYouTubeId(rawId);
    if (!extractedId || extractedId.length !== 11) {
      return res.status(400).json({ success: false, message: 'Invalid YouTube link or Video ID' });
    }

    let trackTitle = (title || '').trim();
    const trackArtist = (artist || '').trim() || 'The Sagar Resort Collection';
    const targetPlaylistId = (playlistId || 'all').trim();

    // Look up playlist name
    const playlists = loadPlaylists();
    const matchedPl = playlists.find(p => p.id === targetPlaylistId);
    const categoryName = category || (matchedPl ? matchedPl.name : 'Resort Ambience');

    // If title is missing, try fetching oEmbed title from YouTube
    if (!trackTitle) {
      try {
        const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${extractedId}&format=json`;
        const fetchRes = await fetch(oembedUrl);
        if (fetchRes.ok) {
          const oembedData: any = await fetchRes.json();
          if (oembedData && oembedData.title) {
            trackTitle = oembedData.title;
          }
        }
      } catch (err) {
        console.warn('Could not fetch oEmbed title for YouTube ID:', extractedId);
      }
    }

    if (!trackTitle) {
      trackTitle = `Sagar Courtyard Song (${extractedId})`;
    }

    const newTrack: Track = {
      id: `sagar-track-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      youtubeId: extractedId,
      title: trackTitle,
      artist: trackArtist,
      duration: '04:00',
      durationSeconds: 240,
      thumbnailUrl: `https://img.youtube.com/vi/${extractedId}/hqdefault.jpg`,
      playlistId: targetPlaylistId,
      category: categoryName,
      mood: mood || 'Courtyard Melody'
    };

    const currentTracks = loadTracks();
    const existingIndex = currentTracks.findIndex(t => t.youtubeId === extractedId);
    let updatedTracks: Track[];
    if (existingIndex !== -1) {
      currentTracks[existingIndex] = newTrack;
      updatedTracks = currentTracks;
    } else {
      updatedTracks = [newTrack, ...currentTracks];
    }

    saveTracks(updatedTracks);
    return res.json({ success: true, track: newTrack, tracks: updatedTracks });
  });

  // 7. Delete track (Password protected)
  app.delete('/api/tracks/:id', (req, res) => {
    const { id } = req.params;
    const { password } = req.body;

    if (!password || !ADMIN_PASSWORDS.includes(String(password).trim())) {
      return res.status(401).json({ success: false, message: 'Unauthorized: Incorrect Password' });
    }

    const currentTracks = loadTracks();
    const filteredTracks = currentTracks.filter(t => t.id !== id && t.youtubeId !== id);

    if (filteredTracks.length === currentTracks.length) {
      return res.status(404).json({ success: false, message: 'Track not found' });
    }

    saveTracks(filteredTracks);
    return res.json({ success: true, message: 'Track deleted successfully', tracks: filteredTracks });
  });

  // Vite middleware in dev, Static in prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`The Sagar Resort Server running on http://localhost:${PORT}`);
  });
}

startServer();
