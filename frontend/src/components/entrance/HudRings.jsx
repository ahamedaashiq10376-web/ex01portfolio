import React from 'react';
import { motion } from 'framer-motion';

/**
 * Large concentric circular cyberpunk HUD rings sized and positioned
 * to frame the center composition and kiss the reflective horizon line at the bottom.
 */
const HudRings = ({ parallaxX, parallaxY, isExiting }) => {
  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 3,
        x: parallaxX,
        y: parallaxY,
        paddingBottom: '9vh',
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={
        isExiting
          ? { opacity: 0, scale: 1.75, transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] } }
          : { opacity: 1, scale: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } }
      }
    >
      <div
        style={{
          position: 'relative',
          width: 'min(92vh, 96vw)',
          height: 'min(92vh, 96vw)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Ambient Left-Blue / Right-Red Ring Halo */}
        <div
          style={{
            position: 'absolute',
            inset: '12%',
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 22% 45%, rgba(0, 200, 255, 0.16) 0%, transparent 48%), radial-gradient(circle at 78% 45%, rgba(255, 22, 56, 0.18) 0%, transparent 48%)',
            filter: 'blur(34px)',
          }}
        />

        <svg
          viewBox="0 0 800 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: '100%', overflow: 'visible' }}
        >
          <defs>
            {/* Primary split neon gradient: intense blue left, intense red right */}
            <linearGradient id="hudMainSplit" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#00d4ff" />
              <stop offset="32%" stopColor="#8ceeff" />
              <stop offset="48%" stopColor="#3b82f6" stopOpacity="0.6" />
              <stop offset="52%" stopColor="#ef4444" stopOpacity="0.6" />
              <stop offset="68%" stopColor="#ff4d6d" />
              <stop offset="100%" stopColor="#ff1438" />
            </linearGradient>

            {/* Secondary subtle outer ring gradient (red on upper-left & right, blue on lower-left) */}
            <linearGradient id="hudOuterAccent" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff2244" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#00c8ff" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#ff1438" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ff1438" stopOpacity="0.25" />
            </linearGradient>

            <linearGradient id="hudThinTech" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#00c8ff" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#ff1e42" stopOpacity="0.45" />
            </linearGradient>

            <mask id="rotatingArcsMask">
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '400px', originY: '400px' }}
              >
                <path
                  d="M 128 326 A 282 282 0 0 1 404 118"
                  stroke="#ffffff"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <path
                  d="M 466 126 A 282 282 0 0 1 672 476"
                  stroke="#ffffff"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
              </motion.g>
            </mask>

            <filter id="hudStrongGlow" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="6.5" result="blur1" />
              <feGaussianBlur stdDeviation="2.2" result="blur2" />
              <feMerge>
                <feMergeNode in="blur1" />
                <feMergeNode in="blur2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="hudSoftGlow" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer Faint Technical Circular Lines */}
          <circle
            cx="400"
            cy="400"
            r="392"
            stroke="url(#hudThinTech)"
            strokeWidth="0.9"
            opacity="0.52"
          />
          <motion.circle
            cx="400"
            cy="400"
            r="376"
            stroke="url(#hudThinTech)"
            strokeWidth="0.9"
            strokeDasharray="6 14"
            opacity="0.48"
            animate={{ strokeDashoffset: [0, -200] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />

          {/* Outer Secondary Dual-Color Technical Ring */}
          <motion.circle
            cx="400"
            cy="400"
            r="348"
            stroke="url(#hudOuterAccent)"
            strokeWidth="1.35"
            strokeDasharray="165 40 70 45"
            filter="url(#hudSoftGlow)"
            opacity="0.76"
            animate={{ strokeDashoffset: [0, 320] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          />
          <circle
            cx="400"
            cy="400"
            r="332"
            stroke="url(#hudThinTech)"
            strokeWidth="1"
            opacity="0.52"
          />

          {/* Secondary Tight Outer Ring (Crimson-tinted left arc + Red right arc matching reference) */}
          <circle
            cx="400"
            cy="400"
            r="308"
            stroke="url(#hudOuterAccent)"
            strokeWidth="1.5"
            filter="url(#hudSoftGlow)"
            opacity="0.72"
          />

          {/* Primary Bright Luminous Split Ring */}
          <circle
            cx="400"
            cy="400"
            r="282"
            stroke="url(#hudMainSplit)"
            strokeWidth="3.2"
            filter="url(#hudStrongGlow)"
            opacity="0.96"
          />

          {/* Hot Rotating Arc Highlights Masked to Left-Blue / Right-Red Illumination */}
          <circle
            cx="400"
            cy="400"
            r="282"
            stroke="url(#hudMainSplit)"
            strokeWidth="6.5"
            filter="url(#hudStrongGlow)"
            mask="url(#rotatingArcsMask)"
          />

          {/* Inner Thin Technical Circles & Dashed Ticks */}
          <circle
            cx="400"
            cy="400"
            r="254"
            stroke="url(#hudThinTech)"
            strokeWidth="1.1"
            opacity="0.62"
          />
          <motion.circle
            cx="400"
            cy="400"
            r="238"
            stroke="url(#hudThinTech)"
            strokeWidth="1"
            strokeDasharray="18 14 4 14"
            opacity="0.56"
            animate={{ strokeDashoffset: [0, 250] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          />
          <motion.circle
            cx="400"
            cy="400"
            r="214"
            stroke="rgba(226, 232, 240, 0.18)"
            strokeWidth="3"
            strokeDasharray="1 18"
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '400px', originY: '400px' }}
          />
        </svg>
      </div>
    </motion.div>
  );
};

export default HudRings;
