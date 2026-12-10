import React from 'react';
import { motion, useMotionTemplate } from 'framer-motion';

const BLUE_STREAKS = [
  { top: '26%', width: '24vw', delay: 0.4, duration: 5.2, rotate: -16 },
  { top: '62%', width: '22vw', delay: 2.6, duration: 4.8, rotate: 14 },
];

const RED_STREAKS = [
  { top: '28%', width: '24vw', delay: 1.1, duration: 5.0, rotate: 16 },
  { top: '64%', width: '22vw', delay: 3.3, duration: 4.9, rotate: -14 },
];

/**
 * Renders the pure-black background, intense bottom-left blue & bottom-right red smoke,
 * subtle glowing streaks, mouse-responsive illumination, and wet reflective floor.
 */
const EntranceBackground = ({ mousePercentX, mousePercentY, parallaxX, parallaxY }) => {
  const interactiveSpotlight = useMotionTemplate`radial-gradient(
    440px circle at ${mousePercentX}% ${mousePercentY}%,
    rgba(0, 212, 255, 0.075) 0%,
    rgba(255, 22, 54, 0.055) 38%,
    transparent 74%
  )`;

  return (
    <>
      {/* Subtle mouse-responsive lighting field */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 2,
          background: interactiveSpotlight,
        }}
      />

      {/* Intense Left Electric Blue & Right Neon Red Smoke Plumes */}
      <motion.div
        aria-hidden="true"
        className="entrance-smoke-layer"
        style={{ x: parallaxX, y: parallaxY }}
      >
        <div className="entrance-smoke-left-core" />
        <div className="entrance-smoke-left-plume" />
        <div className="entrance-smoke-right-core" />
        <div className="entrance-smoke-right-plume" />
      </motion.div>

      {/* Subtle Glowing Light Streaks */}
      {BLUE_STREAKS.map((streak, idx) => (
        <motion.div
          key={`blue-streak-${idx}`}
          aria-hidden="true"
          className="entrance-streak entrance-streak-blue"
          style={{
            top: streak.top,
            left: '-10vw',
            width: streak.width,
            rotate: streak.rotate,
          }}
          initial={{ x: '-22vw', opacity: 0 }}
          animate={{
            x: ['-22vw', '44vw'],
            opacity: [0, 0.72, 0],
          }}
          transition={{
            duration: streak.duration,
            delay: streak.delay,
            repeat: Infinity,
            repeatDelay: 2.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}

      {RED_STREAKS.map((streak, idx) => (
        <motion.div
          key={`red-streak-${idx}`}
          aria-hidden="true"
          className="entrance-streak entrance-streak-red"
          style={{
            top: streak.top,
            right: '-10vw',
            width: streak.width,
            rotate: streak.rotate,
          }}
          initial={{ x: '22vw', opacity: 0 }}
          animate={{
            x: ['22vw', '-44vw'],
            opacity: [0, 0.75, 0],
          }}
          transition={{
            duration: streak.duration,
            delay: streak.delay,
            repeat: Infinity,
            repeatDelay: 2.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}

      {/* Blue-to-Red Horizontal Horizon Line & Wet Reflective Dark Floor */}
      <div className="entrance-horizon-bloom" aria-hidden="true" />
      <div className="entrance-horizon-line" aria-hidden="true" />
      <div className="entrance-floor-area" aria-hidden="true">
        <div className="entrance-floor-reflections" />
        <div className="entrance-floor-ripples" />
      </div>

      {/* Outer Vignette */}
      <div className="entrance-vignette" aria-hidden="true" />
    </>
  );
};

export default EntranceBackground;
