// Web Audio API Synthesizer for nostalgic Sagar Resort interactions

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// 1. Heritage Dholak Beat (Deep bass thud + crisp slap)
export function playDholakBeat() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Bass drum oscillator
    const bassOsc = ctx.createOscillator();
    const bassGain = ctx.createGain();
    bassOsc.type = 'sine';
    bassOsc.frequency.setValueAtTime(130, now);
    bassOsc.frequency.exponentialRampToValueAtTime(45, now + 0.25);

    bassGain.gain.setValueAtTime(0.8, now);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    bassOsc.connect(bassGain);
    bassGain.connect(ctx.destination);

    bassOsc.start(now);
    bassOsc.stop(now + 0.3);

    // High slap ring (dholak rim)
    const rimOsc = ctx.createOscillator();
    const rimGain = ctx.createGain();
    rimOsc.type = 'triangle';
    rimOsc.frequency.setValueAtTime(420, now);
    rimOsc.frequency.exponentialRampToValueAtTime(220, now + 0.12);

    rimGain.gain.setValueAtTime(0.4, now);
    rimGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    rimOsc.connect(rimGain);
    rimGain.connect(ctx.destination);

    rimOsc.start(now);
    rimOsc.stop(now + 0.15);
  } catch (e) {
    console.warn('Audio play error:', e);
  }
}

// 2. Ravanahatha / Sitar String Pluck
export function playSitarPluck() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Fundamental note + harmonic overtones
    const freqs = [293.66, 587.33, 880.0, 1174.66]; // D4, D5, A5, D6
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Pitch bend for sitar meend effect
      osc.frequency.linearRampToValueAtTime(freq * 1.03, now + 0.08);
      osc.frequency.linearRampToValueAtTime(freq, now + 0.3);

      const vol = 0.35 / (idx + 1);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2 - idx * 0.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.03);
      osc.stop(now + 1.2);
    });
  } catch (e) {
    console.warn('Audio play error:', e);
  }
}

// 3. Clay Kulhad Clink (Ceramic tap)
export function playKulhadClink() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1850, now);
    osc.frequency.exponentialRampToValueAtTime(1400, now + 0.08);

    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.18);
  } catch (e) {
    console.warn('Audio play error:', e);
  }
}

// 4. Brass Courtyard Bell Chime
export function playBrassBell() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Rich metallic bell overtones
    const partials = [523.25, 1046.5, 1568.0, 2093.0];
    partials.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      const initialVol = 0.4 / (i + 1);
      gain.gain.setValueAtTime(initialVol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5 - i * 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 2.5);
    });
  } catch (e) {
    console.warn('Audio play error:', e);
  }
}

// 5. Peacock Feather / Ethereal Folk Resonance
export function playPeacockChime() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const chord = [349.23, 440.0, 523.25, 659.25]; // F, A, C, E
    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);

      gain.gain.setValueAtTime(0.001, now + idx * 0.06);
      gain.gain.linearRampToValueAtTime(0.25, now + idx * 0.06 + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.06);
      osc.stop(now + 1.8);
    });
  } catch (e) {
    console.warn('Audio play error:', e);
  }
}

// Vinyl Crackle Lo-Fi Ambient Sound Generator
let crackleNode: AudioBufferSourceNode | null = null;
let crackleGain: GainNode | null = null;

export function toggleVinylCrackle(enable: boolean) {
  try {
    const ctx = getAudioContext();
    if (enable) {
      if (crackleNode) return; // already playing
      const bufferSize = ctx.sampleRate * 2; // 2 sec buffer
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        // Soft white noise with occasional pops/crackles
        const isPop = Math.random() < 0.002;
        data[i] = isPop ? (Math.random() * 2 - 1) * 0.4 : (Math.random() * 2 - 1) * 0.012;
      }

      crackleNode = ctx.createBufferSource();
      crackleNode.buffer = buffer;
      crackleNode.loop = true;

      crackleGain = ctx.createGain();
      crackleGain.gain.setValueAtTime(0.12, ctx.currentTime);

      crackleNode.connect(crackleGain);
      crackleGain.connect(ctx.destination);
      crackleNode.start();
    } else {
      if (crackleNode) {
        crackleNode.stop();
        crackleNode.disconnect();
        crackleNode = null;
      }
    }
  } catch (e) {
    console.warn('Crackle audio error:', e);
  }
}
