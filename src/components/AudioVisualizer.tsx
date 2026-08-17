import React, { useEffect, useRef, useState } from 'react';
import { Activity, Flame, Waves, Disc, Sparkles, Sliders, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export type VisualizerMode = 'flame' | 'spectrum' | 'waves' | 'radial' | 'stars';

interface AudioVisualizerProps {
  isPlaying: boolean;
  intensity?: number;
  mood?: string;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isPlaying,
  intensity = 1.0,
}) => {
  const [activeMode, setActiveMode] = useState<VisualizerMode>('flame');
  const [isVisible, setIsVisible] = useState(true);
  const [sensitivity, setSensitivity] = useState<number>(1.2);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const phaseRef = useRef<number>(0);
  const barHeightsRef = useRef<number[]>(new Array(48).fill(4));
  const targetHeightsRef = useRef<number[]>(new Array(48).fill(4));

  // Visualizer Modes configuration
  const visualizerModes = [
    { id: 'flame', label: 'Desert Flame', icon: Flame, desc: 'Fiery amber courtyard fire equalizer' },
    { id: 'spectrum', label: 'Palace Spectrum', icon: Activity, desc: 'Royal 48-band stereo equalizer bars' },
    { id: 'waves', label: 'Sound Waves', icon: Waves, desc: 'Flowing desert melodic acoustic waveforms' },
    { id: 'radial', label: 'Radial Aura', icon: Disc, desc: 'Pulsing circular gramophone acoustic aura' },
    { id: 'stars', label: 'Desert Stars', icon: Sparkles, desc: 'Twinkling starlight rhythmic particles' },
  ];

  // Canvas drawing loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    let height = (canvas.height = 140);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = 140;
      }
    };

    window.addEventListener('resize', handleResize);

    const numBars = 40;
    if (barHeightsRef.current.length !== numBars) {
      barHeightsRef.current = new Array(numBars).fill(4);
      targetHeightsRef.current = new Array(numBars).fill(4);
    }

    // Particle pool for stars & embers
    const particles: { x: number; y: number; size: number; speedY: number; opacity: number; hue: number }[] = [];
    for (let p = 0; p < 35; p++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.5 + 1,
        speedY: (Math.random() * 0.8 + 0.3) * (Math.random() > 0.5 ? 1 : -1),
        opacity: Math.random() * 0.8 + 0.2,
        hue: Math.random() > 0.3 ? 38 : 18, // Amber or Gold/Flame
      });
    }

    const render = () => {
      phaseRef.current += isPlaying ? 0.06 : 0.015;
      const phase = phaseRef.current;

      ctx.clearRect(0, 0, width, height);

      // Smooth step target heights
      for (let i = 0; i < numBars; i++) {
        if (isPlaying) {
          // Dynamic procedural rhythmic pulses
          const beatA = Math.sin(phase * 3.5 + i * 0.35);
          const beatB = Math.cos(phase * 2.1 - i * 0.2);
          const beatC = Math.sin(phase * 6.0 + i * 0.8) * 0.4;
          const noise = Math.random() * 0.3;
          const rawEnergy = Math.max(0.08, (beatA + beatB + beatC + noise + 1.8) / 3.8);
          targetHeightsRef.current[i] = rawEnergy * (height * 0.82) * sensitivity * intensity;
        } else {
          // Gentle resting pulse
          targetHeightsRef.current[i] = 4 + Math.sin(phase * 1.5 + i * 0.2) * 2;
        }

        // Linear interpolation for silky smooth transition
        barHeightsRef.current[i] += (targetHeightsRef.current[i] - barHeightsRef.current[i]) * 0.22;
      }

      // MODE 1: DESERT FLAME
      if (activeMode === 'flame') {
        const barWidth = (width / numBars) * 0.72;
        const barGap = (width / numBars) * 0.28;

        for (let i = 0; i < numBars; i++) {
          const h = barHeightsRef.current[i];
          const x = i * (barWidth + barGap) + barGap / 2;
          const y = height - h;

          // Flame Gradient (Deep Amber to Radiant Fire Gold to Yellow)
          const grad = ctx.createLinearGradient(0, height, 0, y);
          grad.addColorStop(0, 'rgba(180, 83, 9, 0.95)'); // Amber-700
          grad.addColorStop(0.4, 'rgba(245, 158, 11, 0.9)'); // Amber-500
          grad.addColorStop(0.8, 'rgba(251, 191, 36, 0.95)'); // Amber-400
          grad.addColorStop(1, 'rgba(254, 240, 138, 1)'); // Radiant Flame Tip

          // Flame Base glow
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.roundRect(x, y, barWidth, h, [barWidth / 2, barWidth / 2, 2, 2]);
          ctx.fill();

          // Dancing flame ember tip
          if (isPlaying && h > 25) {
            const emberSize = barWidth * 0.75;
            const flickerOffset = Math.sin(phase * 8 + i * 2) * 3;
            ctx.fillStyle = 'rgba(253, 230, 138, 0.9)';
            ctx.beginPath();
            ctx.arc(x + barWidth / 2 + flickerOffset, Math.max(8, y - 5), emberSize / 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // MODE 2: PALACE SPECTRUM BARS
      else if (activeMode === 'spectrum') {
        const barWidth = (width / numBars) * 0.65;
        const barGap = (width / numBars) * 0.35;

        for (let i = 0; i < numBars; i++) {
          const h = barHeightsRef.current[i];
          const x = i * (barWidth + barGap) + barGap / 2;
          const y = height - h;

          // Segmented Studio Equalizer blocks
          const segmentHeight = 5;
          const segmentGap = 2;
          const totalSegments = Math.floor(h / (segmentHeight + segmentGap));

          for (let s = 0; s < totalSegments; s++) {
            const segY = height - (s + 1) * (segmentHeight + segmentGap);
            const ratio = s / (height / (segmentHeight + segmentGap));

            if (ratio > 0.75) {
              ctx.fillStyle = '#ef4444'; // Red peak
            } else if (ratio > 0.45) {
              ctx.fillStyle = '#f59e0b'; // Amber mid
            } else {
              ctx.fillStyle = '#10b981'; // Emerald low
            }

            ctx.fillRect(x, segY, barWidth, segmentHeight);
          }

          // Top Floating Peak Meter
          const peakY = Math.max(4, y - 4);
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(x, peakY, barWidth, 2);
        }
      }

      // MODE 3: SOUND WAVES (Harmonic Sine waves)
      else if (activeMode === 'waves') {
        const waveCount = 4;
        const waveColors = [
          'rgba(245, 158, 11, 0.75)', // Amber
          'rgba(251, 191, 36, 0.55)', // Gold
          'rgba(217, 119, 6, 0.4)',   // Warm Bronze
          'rgba(254, 243, 199, 0.85)' // Radiant Crest
        ];

        for (let w = 0; w < waveCount; w++) {
          ctx.beginPath();
          const wavePhase = phase * (1.2 + w * 0.3) + w * 1.5;
          const amp = (isPlaying ? 35 : 10) * sensitivity * (1 - w * 0.18);

          ctx.moveTo(0, height / 2);
          for (let x = 0; x <= width; x += 6) {
            const normalizedX = x / width;
            const yOffset =
              Math.sin(normalizedX * Math.PI * 4 + wavePhase) * amp +
              Math.sin(normalizedX * Math.PI * 8 - wavePhase * 0.8) * (amp * 0.35);

            const dynamicY = height / 2 + yOffset;
            ctx.lineTo(x, dynamicY);
          }

          ctx.strokeStyle = waveColors[w];
          ctx.lineWidth = w === waveCount - 1 ? 3 : 2;
          ctx.stroke();
        }

        // Fill Bottom Ambient Glow
        const grad = ctx.createLinearGradient(0, height / 2, 0, height);
        grad.addColorStop(0, 'rgba(245, 158, 11, 0.15)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fill();
      }

      // MODE 4: RADIAL AURA (Pulsing Circles)
      else if (activeMode === 'radial') {
        const centerX = width / 2;
        const centerY = height / 2;
        const maxRadius = Math.min(centerX, centerY) * 1.35;

        // Expanding Acoustic Pulse Rings
        for (let r = 0; r < 6; r++) {
          const ringProgress = (phase * 0.5 + r * 0.18) % 1;
          const currentRadius = ringProgress * maxRadius + 10;
          const ringAlpha = isPlaying ? (1 - ringProgress) * 0.85 : (1 - ringProgress) * 0.25;

          ctx.beginPath();
          ctx.arc(centerX, centerY, currentRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(245, 158, 11, ${ringAlpha})`;
          ctx.lineWidth = Math.max(1, (1 - ringProgress) * 3);
          ctx.stroke();
        }

        // Radiating Frequency Spokes
        const spokes = 36;
        for (let s = 0; s < spokes; s++) {
          const angle = (s / spokes) * Math.PI * 2 + phase * 0.2;
          const energy = barHeightsRef.current[s % numBars] || 10;
          const innerR = 25;
          const outerR = innerR + energy * 0.65;

          const x1 = centerX + Math.cos(angle) * innerR;
          const y1 = centerY + Math.sin(angle) * innerR;
          const x2 = centerX + Math.cos(angle) * outerR;
          const y2 = centerY + Math.sin(angle) * outerR;

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = s % 2 === 0 ? 'rgba(251, 191, 36, 0.8)' : 'rgba(217, 119, 6, 0.6)';
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }

        // Glowing Center Disc Core
        ctx.beginPath();
        ctx.arc(centerX, centerY, 18, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b';
        ctx.shadowColor = '#fbbf24';
        ctx.shadowBlur = 15;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // MODE 5: DESERT STARS (Particle Constellation)
      else if (activeMode === 'stars') {
        const beatPower = isPlaying ? (barHeightsRef.current[10] / height) * 2 + 1 : 0.6;

        particles.forEach((p) => {
          p.y += p.speedY * (isPlaying ? 1.5 : 0.5);
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          const dynamicSize = p.size * (0.8 + Math.sin(phase * 3 + p.x) * 0.4) * beatPower;
          const dynamicAlpha = Math.min(1, p.opacity * (isPlaying ? 1.2 : 0.6));

          ctx.beginPath();
          ctx.arc(p.x, p.y, dynamicSize, 0, Math.PI * 2);
          ctx.fillStyle = p.hue === 38 ? `rgba(251, 191, 36, ${dynamicAlpha})` : `rgba(245, 158, 11, ${dynamicAlpha})`;
          ctx.shadowColor = '#fbbf24';
          ctx.shadowBlur = dynamicSize * 3;
          ctx.fill();
          ctx.shadowBlur = 0;
        });

        // Connecting lines between nearby stars
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 65) {
              const lineAlpha = (1 - dist / 65) * (isPlaying ? 0.35 : 0.12);
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(245, 158, 11, ${lineAlpha})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [isPlaying, activeMode, sensitivity, intensity]);

  return (
    <div className="w-full space-y-2.5 my-2">
      {/* Visualizer Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-serif-marcellus font-bold text-amber-200 tracking-wide">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Audio Visualizer & Equalizer</span>
          </div>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold ${
            isPlaying ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-stone-800 text-stone-400'
          }`}>
            {isPlaying ? 'LIVE BEATS' : 'PAUSED'}
          </span>
        </div>

        {/* Mode Selector Buttons */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          {visualizerModes.map((m) => {
            const Icon = m.icon;
            const isSelected = activeMode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => {
                  setActiveMode(m.id as VisualizerMode);
                  if (!isVisible) setIsVisible(true);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium flex items-center gap-1.5 transition-all whitespace-nowrap border ${
                  isSelected
                    ? 'bg-amber-500 text-stone-950 font-bold border-amber-300 shadow-md shadow-amber-950/40'
                    : 'bg-stone-900/80 hover:bg-stone-800 text-stone-300 hover:text-amber-200 border-amber-500/20'
                }`}
                title={m.desc}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-stone-950' : 'text-amber-400'}`} />
                <span>{m.label}</span>
              </button>
            );
          })}

          {/* Visibility Toggle */}
          <button
            onClick={() => setIsVisible(!isVisible)}
            className="p-1.5 rounded-lg bg-stone-900/80 hover:bg-stone-800 text-stone-400 hover:text-amber-200 border border-amber-500/20 transition-colors"
            title={isVisible ? 'Hide Visualizer' : 'Show Visualizer'}
          >
            {isVisible ? <Eye className="w-3.5 h-3.5 text-amber-400" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Visualizer Canvas Area */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="relative w-full rounded-2xl overflow-hidden glass-panel-amber border border-amber-500/30 p-2 sm:p-3 shadow-inner group"
          >
            {/* Ambient Background Aura */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-950/20 via-stone-950/80 to-amber-950/20 pointer-events-none" />

            {/* Live Canvas */}
            <div className="relative w-full h-[120px] sm:h-[135px] flex items-center justify-center">
              <canvas ref={canvasRef} className="w-full h-full block" />
            </div>

            {/* Quick Sensitivity Equalizer Slider on Hover */}
            <div className="absolute bottom-2 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 bg-stone-950/90 border border-amber-500/30 px-2.5 py-1 rounded-xl text-[10px] text-amber-300">
              <Sliders className="w-3 h-3 text-amber-400" />
              <span>Sensitivity:</span>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={sensitivity}
                onChange={(e) => setSensitivity(parseFloat(e.target.value))}
                className="w-16 h-1 accent-amber-500 bg-stone-800 rounded-lg cursor-pointer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
