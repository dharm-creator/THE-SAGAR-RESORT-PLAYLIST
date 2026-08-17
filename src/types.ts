export interface PlaylistCategory {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  isDefault?: boolean;
}

export interface Track {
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

export interface ResortMemory {
  id: number;
  quote: string;
  author: string;
  location: string;
  tags: string[];
}

export interface InteractiveObject {
  id: string;
  name: string;
  shortLabel: string;
  keyTrigger: string;
  iconName: string;
  soundType: 'sitar' | 'dholak' | 'kulhad' | 'bell' | 'peacock' | 'crackle';
  description: string;
}

export type ThemeMood = 'sunset' | 'dusk' | 'candlelight';
