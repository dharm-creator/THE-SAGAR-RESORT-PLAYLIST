import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface CandlelightOverlayProps {
  enabled: boolean;
}

export const CandlelightOverlay: React.FC<CandlelightOverlayProps> = ({ enabled }) => {
  return (
    <AnimatePresence>
      {enabled && (
        <motion.div
          key="candlelight-flicker-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="fixed inset-0 pointer-events-none z-30 overflow-hidden"
          style={{ mixBlendMode: 'screen' }}
        >
          {/* 1. Main Breathing Warm Radial Glow from bottom/center (Simulating Courtyard Fire & Candles) */}
          <motion.div
            animate={{
              opacity: [0.35, 0.65, 0.4, 0.72, 0.45, 0.6, 0.38],
              scale: [1, 1.05, 0.98, 1.07, 1.01, 1.04, 1],
            }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[120vw] h-[85vh] rounded-[100%] bg-gradient-to-t from-orange-600/40 via-amber-500/20 to-transparent blur-3xl"
          />

          {/* 2. Secondary Top-Corner Soft Ambient Candlelight Highlights */}
          <motion.div
            animate={{
              opacity: [0.15, 0.35, 0.2, 0.4, 0.18],
              scale: [0.95, 1.08, 1.0, 1.12, 0.95],
            }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5,
            }}
            className="absolute top-0 left-0 w-[50vw] h-[40vh] bg-gradient-to-br from-amber-600/20 via-orange-500/10 to-transparent blur-2xl"
          />
          <motion.div
            animate={{
              opacity: [0.2, 0.42, 0.25, 0.38, 0.18],
              scale: [1, 1.06, 0.97, 1.1, 1],
            }}
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.1,
            }}
            className="absolute top-0 right-0 w-[50vw] h-[40vh] bg-gradient-to-bl from-amber-500/20 via-orange-600/10 to-transparent blur-2xl"
          />

          {/* 3. Subtle Warm Desert Courtyard Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-stone-950/40" />

          {/* 4. Organic Candle Embers & Sparks Floating Gently Upward */}
          <svg className="absolute inset-0 w-full h-full">
            {[
              { id: 'c-1', x: '12%', startY: '95%', r: 2.2, dur: 5.5, delay: 0.2, color: '#f59e0b' },
              { id: 'c-2', x: '24%', startY: '90%', r: 1.8, dur: 6.8, delay: 1.5, color: '#fbbf24' },
              { id: 'c-3', x: '35%', startY: '98%', r: 2.5, dur: 4.9, delay: 0.8, color: '#f97316' },
              { id: 'c-4', x: '48%', startY: '92%', r: 1.6, dur: 7.2, delay: 2.1, color: '#fef08a' },
              { id: 'c-5', x: '62%', startY: '96%', r: 2.3, dur: 5.8, delay: 1.1, color: '#fbbf24' },
              { id: 'c-6', x: '75%', startY: '88%', r: 1.9, dur: 6.4, delay: 2.6, color: '#f97316' },
              { id: 'c-7', x: '88%', startY: '94%', r: 2.1, dur: 5.2, delay: 0.4, color: '#f59e0b' },
              { id: 'c-8', x: '5%', startY: '91%', r: 1.7, dur: 6.1, delay: 1.8, color: '#fef08a' },
              { id: 'c-9', x: '95%', startY: '89%', r: 2.0, dur: 5.6, delay: 2.9, color: '#fbbf24' },
            ].map((ember) => (
              <motion.circle
                key={ember.id}
                cx={ember.x}
                cy={ember.startY}
                r={ember.r}
                fill={ember.color}
                animate={{
                  cy: ['95%', '15%'],
                  cx: [
                    ember.x,
                    `calc(${ember.x} + 25px)`,
                    `calc(${ember.x} - 20px)`,
                    `calc(${ember.x} + 15px)`
                  ],
                  opacity: [0, 0.9, 0.7, 0.95, 0],
                  scale: [0.6, 1.4, 1.1, 1.5, 0.2],
                }}
                transition={{
                  duration: ember.dur,
                  repeat: Infinity,
                  ease: 'easeOut',
                  delay: ember.delay,
                }}
              />
            ))}
          </svg>

          {/* 5. Bottom Lantern Flame Glow Sources (Left & Right Diya Flames) */}
          <motion.div
            animate={{
              opacity: [0.4, 0.85, 0.5, 0.95, 0.45],
              scale: [0.9, 1.15, 0.95, 1.2, 0.9],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute bottom-6 left-8 w-24 h-24 rounded-full bg-gradient-to-t from-orange-600/50 via-amber-400/30 to-transparent blur-xl"
          />
          <motion.div
            animate={{
              opacity: [0.45, 0.9, 0.4, 0.8, 0.45],
              scale: [0.95, 1.12, 0.9, 1.18, 0.95],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.6,
            }}
            className="absolute bottom-6 right-8 w-24 h-24 rounded-full bg-gradient-to-t from-orange-600/50 via-amber-400/30 to-transparent blur-xl"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
