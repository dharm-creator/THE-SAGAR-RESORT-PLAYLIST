/**
 * Mock Lyrics Service for Track Melodies & Songs
 */

export interface TrackLyrics {
  title: string;
  artist?: string;
  language?: string;
  lines: { time?: string; text: string; translation?: string }[];
}

export const MOCK_LYRICS_DATABASE: Record<string, TrackLyrics> = {
  default: {
    title: 'Desert Courtyard Harmony',
    artist: 'The Sagar Resort Ensemble',
    language: 'Instrumental / Folk Fusion',
    lines: [
      { text: '♪ (Ravanahatha sitar notes echo through the sandstone arches) ♪' },
      { text: 'Kesar baalam aao ni, padhaaro mhaare desh re...', translation: 'Welcome to our golden homeland, beloved traveler...' },
      { text: '♪ (Rhythmic Dholak beats resonate under starlit courtyard) ♪' },
      { text: 'Suraj dhaleyo, sanjh suhaani aayi...', translation: 'The golden sun descends as beautiful twilight blossoms...' },
      { text: 'Mhaare aangan chandan chaandni, khamma ghani khamma...', translation: 'In our courtyard shines moonlight fragrant like sandalwood, greetings & blessings...' },
      { text: '♪ (Soft acoustic flute and acoustic chime cadence) ♪' },
      { text: 'Desert winds carry timeless whispers of folklore and love...' },
      { text: 'Padhaaro mhaare des, The Sagar Resort re dwar...' }
    ]
  },
  'kesariya-baalam': {
    title: 'Kesariya Baalam',
    artist: 'Rajasthani Heritage Folk',
    language: 'Marwari / Rajasthani',
    lines: [
      { text: 'Kesariya baalam aao ji, padhaaro mhaare desh re' },
      { text: 'Kesariya baalam aao ji, padhaaro mhaare desh...' },
      { text: 'Padhaaro mhaare desh re, aao mhaare desh re...' },
      { text: 'Dukh metan haar, saajan aao re...', translation: 'O beloved who dissolves all sorrows, come to us...' },
      { text: 'Neer bahaun nain se, palchin raah nihaar...' },
      { text: 'Kesariya baalam aao ji, padhaaro mhaare desh...' }
    ]
  },
  'chaudhary': {
    title: 'Chaudhary',
    artist: 'Mame Khan / Desert Folk',
    language: 'Rajasthani Folk',
    lines: [
      { text: 'Banna re baagaan me jhula ghaaliya...' },
      { text: 'Kain baithi jhoole mhaari banni sa...' },
      { text: 'Chaudhary re dharte pagla dharte baaje payaliya...' },
      { text: 'O re banna thodi meethi meethi baatan karo...' },
      { text: 'Dhol nagada baje re sajan ghar aao re...' }
    ]
  },
  'nimbooda': {
    title: 'Nimbooda Nimbooda',
    artist: 'Folk Classic',
    language: 'Rajasthani / Hindi',
    lines: [
      { text: 'Nimbooda nimbooda nimbooda, arey laado kachaa kachaa chhota chhota...' },
      { text: 'Nimbooda laado...' },
      { text: 'Jaadu tona na laage mhaare banna ne...' },
      { text: 'Nazar utaaran laado re kachaa nimbooda...' }
    ]
  },
  'peengh': {
    title: 'Ghoomar',
    artist: 'Traditional Royal Courtyard',
    language: 'Rajasthani Folk',
    lines: [
      { text: 'Aavo ji aavo ghoomardi ghaalo...' },
      { text: 'Ghoomar ramwa re mhe jyasyaan...' },
      { text: 'O raj re ghoomar ramwa re mhe jyasyaan...' },
      { text: 'Mhaari ghoomar chhe nakhraali aye maa...' },
      { text: 'Laxmi ji jaisi roop shobhaani, padhaaro rani sa...' }
    ]
  },
  'lofi': {
    title: 'Desert Midnight Lo-Fi Chill',
    artist: 'Courtyard Acoustic Mix',
    language: 'Ambient / Lo-Fi Vibes',
    lines: [
      { text: '♪ (Warm vinyl crackle & soft jazz piano chords) ♪' },
      { text: 'Gentle desert breeze rustles through the courtyard palms...' },
      { text: 'Sipping hot saffron tea in clay kulhad...' },
      { text: 'Echoes of nostalgic melodies fade into the starlight...' },
      { text: 'Time stands still in the heritage corridors of Bikaner...' },
      { text: '♪ (Soft acoustic tape decay and smooth bass groove) ♪' }
    ]
  }
};

/**
 * Fetch lyrics mock service: matching by track title or keywords, with smooth async behavior
 */
export async function getMockTrackLyrics(trackTitle: string): Promise<TrackLyrics> {
  // Simulate rapid realistic response
  await new Promise((resolve) => setTimeout(resolve, 300));

  const lowerTitle = (trackTitle || '').toLowerCase();

  if (lowerTitle.includes('kesariya') || lowerTitle.includes('balam')) {
    return MOCK_LYRICS_DATABASE['kesariya-baalam'];
  }
  if (lowerTitle.includes('chaudhary') || lowerTitle.includes('mame')) {
    return MOCK_LYRICS_DATABASE['chaudhary'];
  }
  if (lowerTitle.includes('nimboo') || lowerTitle.includes('lemon')) {
    return MOCK_LYRICS_DATABASE['nimbooda'];
  }
  if (lowerTitle.includes('ghoomar') || lowerTitle.includes('dance') || lowerTitle.includes('folk')) {
    return MOCK_LYRICS_DATABASE['peengh'];
  }
  if (lowerTitle.includes('lofi') || lowerTitle.includes('chill') || lowerTitle.includes('relax') || lowerTitle.includes('ambient')) {
    return MOCK_LYRICS_DATABASE['lofi'];
  }

  // Dynamic customized fallback using track title
  return {
    title: trackTitle || 'Courtyard Desert Melody',
    artist: 'The Sagar Resort Melodies',
    language: 'Hindi / Folk / Acoustic',
    lines: [
      { text: `♪ Now Playing: ${trackTitle || 'Desert Harmony'} ♪` },
      { text: 'Koyaliya bole re aangan me, ritu aayi mastani...' },
      { text: 'Mhaare man me gunje geet puraane, yaadon ki dhun suhaani...' },
      { text: '♪ (Harmonious acoustic chords and gentle beats) ♪' },
      { text: 'Resort courtyards glowing under the golden desert night...' },
      { text: 'Goonj rahi hai meethi dhun har ek kone me...' },
      { text: '♪ (Soft instrumental cadence) ♪' }
    ]
  };
}
