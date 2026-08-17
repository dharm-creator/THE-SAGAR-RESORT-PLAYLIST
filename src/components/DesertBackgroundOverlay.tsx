import React from 'react';
import { ThemeMood } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface DesertBackgroundOverlayProps {
  mood: ThemeMood;
}

// Generate static positions for a rich twinkling desert sky starfield
const STAR_FIELD_DATA = [
  { id: 1, cx: '8%', cy: '10%', r: 1.5, color: '#fef3c7', dur: 2.8, delay: 0.1 },
  { id: 2, cx: '18%', cy: '16%', r: 2.2, color: '#ffffff', dur: 4.2, delay: 0.5 },
  { id: 3, cx: '28%', cy: '8%', r: 1.2, color: '#e0e7ff', dur: 3.1, delay: 0.9 },
  { id: 4, cx: '37%', cy: '22%', r: 2.8, color: '#fef3c7', dur: 5.0, delay: 0.3 },
  { id: 5, cx: '48%', cy: '12%', r: 1.8, color: '#ffffff', dur: 3.6, delay: 0.7 },
  { id: 6, cx: '58%', cy: '25%', r: 2.0, color: '#e0e7ff', dur: 4.5, delay: 1.2 },
  { id: 7, cx: '68%', cy: '7%', r: 1.4, color: '#fef3c7', dur: 2.5, delay: 0.2 },
  { id: 8, cx: '78%', cy: '18%', r: 2.6, color: '#ffffff', dur: 3.9, delay: 1.0 },
  { id: 9, cx: '88%', cy: '11%', r: 1.6, color: '#e0e7ff', dur: 4.8, delay: 0.4 },
  { id: 10, cx: '94%', cy: '28%', r: 2.1, color: '#fef3c7', dur: 3.3, delay: 0.8 },
  { id: 11, cx: '12%', cy: '35%', r: 1.3, color: '#ffffff', dur: 4.0, delay: 1.4 },
  { id: 12, cx: '24%', cy: '42%', r: 2.4, color: '#e0e7ff', dur: 2.9, delay: 0.6 },
  { id: 13, cx: '34%', cy: '32%', r: 1.7, color: '#fef3c7', dur: 3.7, delay: 1.1 },
  { id: 14, cx: '45%', cy: '48%', r: 2.0, color: '#ffffff', dur: 4.6, delay: 0.2 },
  { id: 15, cx: '54%', cy: '38%', r: 1.5, color: '#e0e7ff', dur: 3.0, delay: 1.5 },
  { id: 16, cx: '64%', cy: '45%', r: 2.5, color: '#fef3c7', dur: 5.2, delay: 0.3 },
  { id: 17, cx: '75%', cy: '36%', r: 1.8, color: '#ffffff', dur: 3.4, delay: 0.9 },
  { id: 18, cx: '84%', cy: '44%', r: 2.2, color: '#e0e7ff', dur: 4.1, delay: 1.3 },
  { id: 19, cx: '5%', cy: '55%', r: 1.4, color: '#fef3c7', dur: 2.7, delay: 0.7 },
  { id: 20, cx: '20%', cy: '62%', r: 2.0, color: '#ffffff', dur: 3.8, delay: 0.1 },
  { id: 21, cx: '31%', cy: '58%', r: 1.2, color: '#e0e7ff', dur: 4.4, delay: 1.0 },
  { id: 22, cx: '42%', cy: '65%', r: 1.9, color: '#fef3c7', dur: 3.2, delay: 0.5 },
  { id: 23, cx: '52%', cy: '56%', r: 2.3, color: '#ffffff', dur: 4.9, delay: 1.2 },
  { id: 24, cx: '62%', cy: '64%', r: 1.6, color: '#e0e7ff', dur: 3.5, delay: 0.4 },
  { id: 25, cx: '72%', cy: '58%', r: 2.1, color: '#fef3c7', dur: 4.3, delay: 0.8 },
  { id: 26, cx: '82%', cy: '66%', r: 1.5, color: '#ffffff', dur: 2.6, delay: 1.1 },
  { id: 27, cx: '92%', cy: '52%', r: 2.4, color: '#e0e7ff', dur: 3.9, delay: 0.3 },
  { id: 28, cx: '15%', cy: '24%', r: 1.8, color: '#fef3c7', dur: 4.7, delay: 1.3 },
  { id: 29, cx: '80%', cy: '22%', r: 1.3, color: '#ffffff', dur: 3.1, delay: 0.6 },
  { id: 30, cx: '50%', cy: '18%', r: 2.7, color: '#fef3c7', dur: 4.1, delay: 0.2 },
];

export const DesertBackgroundOverlay: React.FC<DesertBackgroundOverlayProps> = ({ mood }) => {
  const isNightSky = mood === 'dusk' || mood === 'candlelight';

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      {/* SHARED NIGHT SKY: Twinkling Star Field (Fades in during Dusk & Candlelight) */}
      <AnimatePresence>
        {isNightSky && (
          <motion.div
            key="star-field-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: mood === 'dusk' ? 0.55 : 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <svg className="absolute inset-0 w-full h-full">
              {/* Twinkling Circular Stars */}
              {STAR_FIELD_DATA.map(star => (
                <motion.circle
                  key={star.id}
                  cx={star.cx}
                  cy={star.cy}
                  r={star.r}
                  fill={star.color}
                  animate={{
                    opacity: [0.15, 1, 0.15],
                    scale: [0.7, 1.4, 0.7],
                  }}
                  transition={{
                    duration: star.dur,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: star.delay,
                  }}
                />
              ))}

              {/* Four-pointed Sparkle Stars for Extra Shimmer */}
              {[
                { id: 'sp-1', x: 220, y: 70, scale: 0.8, dur: 4 },
                { id: 'sp-2', x: 650, y: 90, scale: 1.2, dur: 3.2 },
                { id: 'sp-3', x: 1050, y: 60, scale: 0.9, dur: 5 },
                { id: 'sp-4', x: 420, y: 150, scale: 1.1, dur: 3.8 },
                { id: 'sp-5', x: 880, y: 140, scale: 0.7, dur: 4.5 },
              ].map(sparkle => (
                <motion.g
                  key={sparkle.id}
                  transform={`translate(${sparkle.x}, ${sparkle.y}) scale(${sparkle.scale})`}
                  animate={{
                    opacity: [0.2, 1, 0.2],
                    rotate: [0, 90, 180],
                  }}
                  transition={{
                    duration: sparkle.dur,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <path
                    d="M 0 -8 Q 0 0 8 0 Q 0 0 0 8 Q 0 0 -8 0 Q 0 0 0 -8 Z"
                    fill="#fef08a"
                  />
                </motion.g>
              ))}

              {/* Dynamic Shooting Star */}
              <motion.line
                x1="70%"
                y1="8%"
                x2="45%"
                y2="28%"
                stroke="url(#shootingStarGradient)"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{
                  x2: ['70%', '35%'],
                  y2: ['8%', '38%'],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 7,
                  ease: 'easeOut',
                }}
              />

              <defs>
                <linearGradient id="shootingStarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="50%" stopColor="#fef08a" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. SUNSET MOOD: Rolling Desert Dunes & Golden Breeze Lines */}
      {mood === 'sunset' && (
        <div className="absolute inset-0 opacity-25 transition-opacity duration-1000">
          {/* Warm Sun Rays Glow */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-b from-amber-500/30 via-amber-600/10 to-transparent rounded-full blur-3xl"
          />

          {/* Shifting Dune Layer 1 */}
          <motion.svg
            className="absolute bottom-0 left-0 w-[200%] h-48 text-amber-900/40"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            animate={{ x: [0, -100, 0] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              fill="currentColor"
              d="M0,192L60,181.3C120,171,240,149,360,154.7C480,160,600,192,720,186.7C840,181,960,139,1080,128C1200,117,1320,139,1380,149.3L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
            />
          </motion.svg>

          {/* Shifting Dune Layer 2 */}
          <motion.svg
            className="absolute bottom-0 left-0 w-[200%] h-36 text-amber-600/20"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            animate={{ x: [-100, 0, -100] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              fill="currentColor"
              d="M0,224L80,213.3C160,203,320,181,480,192C640,203,800,245,960,240C1120,235,1280,181,1360,154.7L1440,128L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
            />
          </motion.svg>

          {/* Floating Desert Wind Gust Lines */}
          <svg className="absolute inset-0 w-full h-full stroke-amber-400/20 stroke-[1] fill-none">
            <motion.path
              d="M -100 120 Q 300 80, 700 130 T 1500 100"
              animate={{ strokeDashoffset: [0, -400] }}
              style={{ strokeDasharray: '20, 30' }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            />
            <motion.path
              d="M -100 240 Q 400 280, 900 220 T 1700 260"
              animate={{ strokeDashoffset: [0, 400] }}
              style={{ strokeDasharray: '15, 25' }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            />
          </svg>
        </div>
      )}

      {/* 2. DUSK MOOD: Deep Indigo Sky & Floating Nocturnal Sand Waves */}
      {mood === 'dusk' && (
        <div className="absolute inset-0 opacity-30 transition-opacity duration-1000">
          {/* Deep Indigo Sky Gradient Radial */}
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />

          {/* Shifting Night Dune Silhouette */}
          <motion.svg
            className="absolute bottom-0 left-0 w-[200%] h-40 text-slate-900/60"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            animate={{ x: [0, -80, 0] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              fill="currentColor"
              d="M0,160L80,181.3C160,203,320,245,480,240C640,235,800,181,960,176C1120,171,1280,213,1360,234.7L1440,256L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
            />
          </motion.svg>
        </div>
      )}

      {/* 3. CANDLELIGHT MOOD: Warm Hearth Flickers & Floating Ember Sparks */}
      {mood === 'candlelight' && (
        <div className="absolute inset-0 opacity-30 transition-opacity duration-1000">
          {/* Ambient Courtyard Candle Flicker Glow */}
          <motion.div
            animate={{
              opacity: [0.25, 0.5, 0.3, 0.55, 0.25],
              scale: [1, 1.08, 0.96, 1.05, 1],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-t from-orange-600/30 via-amber-700/10 to-transparent rounded-full blur-3xl"
          />

          {/* Floating Warm Ember Sparks */}
          <svg className="absolute inset-0 w-full h-full">
            {[
              { id: 1, x: '20%', startY: '90%', dur: 6 },
              { id: 2, x: '38%', startY: '85%', dur: 7.5 },
              { id: 3, x: '52%', startY: '95%', dur: 5.2 },
              { id: 4, x: '68%', startY: '88%', dur: 8 },
              { id: 5, x: '82%', startY: '92%', dur: 6.8 },
            ].map(ember => (
              <motion.circle
                key={ember.id}
                cx={ember.x}
                cy={ember.startY}
                r="2"
                fill="#f97316"
                animate={{
                  cy: ['85%', '20%'],
                  cx: [ember.x, `calc(${ember.x} + 40px)`],
                  opacity: [0, 0.9, 0],
                  scale: [0.5, 1.3, 0.2],
                }}
                transition={{
                  duration: ember.dur,
                  repeat: Infinity,
                  ease: 'easeOut',
                  delay: ember.id * 0.8,
                }}
              />
            ))}
          </svg>

          {/* Courtyard Hearth Warm Contour Waves */}
          <motion.svg
            className="absolute bottom-0 left-0 w-[200%] h-32 text-orange-950/40"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            animate={{ x: [-50, 0, -50] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              fill="currentColor"
              d="M0,256L60,240C120,224,240,192,360,197.3C480,203,600,245,720,250.7C840,256,960,224,1080,213.3C1200,203,1320,213,1380,218.7L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C240,320,120,320,60,320L0,320Z"
            />
          </motion.svg>
        </div>
      )}
    </div>
  );
};
