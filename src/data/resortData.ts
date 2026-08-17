import { Track, ResortMemory, InteractiveObject, PlaylistCategory } from '../types';

export const PLAYLIST_ID = 'PLxS10Q6YmENIjQIgRVGa26GYTTzCwAB0E';

export const DEFAULT_PLAYLISTS: PlaylistCategory[] = [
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

export const INITIAL_TRACKS: Track[] = [];

export const RESORT_MEMORIES: ResortMemory[] = [
  {
    id: 1,
    quote: "As the dholak echoes softly across the red sandstone courtyard, time slows down and memories turn to gold.",
    author: "Evening Courtyard Journal",
    location: "The Sagar Resort, Bikaner",
    tags: ["Courtyard", "Nostalgia", "Sunset"]
  },
  {
    id: 2,
    quote: "Steaming cardamom & saffron tea in a fresh clay kulhad as cool desert breeze drifts through the carved jharokhas.",
    author: "Heritage Tea Time",
    location: "Royal Lawn & Garden",
    tags: ["Kulhad Chai", "Desert Breeze"]
  },
  {
    id: 3,
    quote: "Strings of Ravanahatha weaving timeless legends of kings, bravery, and everlasting love under Bikaner's starry canopy.",
    author: "Folk Legend Circle",
    location: "Bonfire Hearth",
    tags: ["Ravanahatha", "Starry Sky"]
  },
  {
    id: 4,
    quote: "Khamma Ghani! The gentle fountain ripples carry the rhythmic cadence of Manganiyar songs well into midnight.",
    author: "Guestbook Memory",
    location: "Haveli Fountain",
    tags: ["Khamma Ghani", "Manganiyar"]
  },
  {
    id: 5,
    quote: "Glowing brass lanterns illuminate ancient archways as the courtyard fireflies dance to the gentle rhythm of folk strings.",
    author: "Lantern Walk Memories",
    location: "Sagar Haveli Corridor",
    tags: ["Lanterns", "Haveli Glow"]
  }
];

export const INTERACTIVE_OBJECTS: InteractiveObject[] = [
  {
    id: 'sitar',
    name: 'Sitar Strings',
    shortLabel: 'Sitar',
    keyTrigger: 'S',
    iconName: 'Music',
    soundType: 'sitar',
    description: 'Resonant sitar pluck echo'
  },
  {
    id: 'dholak',
    name: 'Dholak Beat',
    shortLabel: 'Dholak',
    keyTrigger: 'D',
    iconName: 'Drum',
    soundType: 'dholak',
    description: 'Traditional courtyard drum'
  },
  {
    id: 'kulhad',
    name: 'Kulhad Chai Clink',
    shortLabel: 'Kulhad',
    keyTrigger: 'C',
    iconName: 'Coffee',
    soundType: 'kulhad',
    description: 'Clay cup gentle clink'
  },
  {
    id: 'bell',
    name: 'Temple Brass Bell',
    shortLabel: 'Bell',
    keyTrigger: 'B',
    iconName: 'Bell',
    soundType: 'bell',
    description: 'Courtyard brass bell chime'
  },
  {
    id: 'peacock',
    name: 'Peacock Chime',
    shortLabel: 'Peacock',
    keyTrigger: 'P',
    iconName: 'Sparkles',
    soundType: 'peacock',
    description: 'Golden courtyard peacock chime'
  }
];
