import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import EntranceBackground from './EntranceBackground';
import HudRings from './HudRings';
import CyberParticles from './CyberParticles';
import './entrance.css';

/**
 * Full-screen cinematic cyberpunk entrance screen recreated directly from the
 * RED + ELECTRIC BLUE reference image, with warp-zoom + light-flash transition.
 */
const EntranceScreen = ({ onEnter }) => {
  const [isExiting, setIsExiting] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const exitTimerRef = useRef(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawPctX = useMotionValue(50);
  const rawPctY = useMotionValue(48);

  const smoothX = useSpring(rawX, { stiffness: 75, damping: 20, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 75, damping: 20, mass: 0.6 });
  const mousePercentX = useSpring(rawPctX, { stiffness: 90, damping: 24 });
  const mousePercentY = useSpring(rawPctY, { stiffness: 90, damping: 24 });

  const bgParallaxX = useTransform(smoothX, [-1, 1], [12, -12]);
  const bgParallaxY = useTransform(smoothY, [-1, 1], [8, -8]);
  const ringParallaxX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const ringParallaxY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const stageParallaxX = useTransform(smoothX, [-1, 1], [-7, 7]);
  const stageParallaxY = useTransform(smoothY, [-1, 1], [-5, 5]);

  const triggerEnter = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);

    exitTimerRef.current = window.setTimeout(() => {
      onEnter();
    }, 760);
  }, [isExiting, onEnter]);

  // Ensure pure black 100vw x 100vh lock with zero white margins or scrollbars
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlBg = html.style.backgroundColor;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyBg = body.style.backgroundColor;
    const prevBodyOverflow = body.style.overflow;

    html.style.backgroundColor = '#000000';
    html.style.overflow = 'hidden';
    body.style.backgroundColor = '#000000';
    body.style.overflow = 'hidden';

    return () => {
      html.style.backgroundColor = prevHtmlBg;
      html.style.overflow = prevHtmlOverflow;
      body.style.backgroundColor = prevBodyBg;
      body.style.overflow = prevBodyOverflow;
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        triggerEnter();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerEnter]);

  const handlePointerMove = (e) => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    const normX = (e.clientX / w) * 2 - 1;
    const normY = (e.clientY / h) * 2 - 1;

    mouseRef.current = { x: normX, y: normY };
    rawX.set(normX);
    rawY.set(normY);
    rawPctX.set((e.clientX / w) * 100);
    rawPctY.set((e.clientY / h) * 100);
  };

  const handlePointerLeave = () => {
    mouseRef.current = { x: 0, y: 0 };
    rawX.set(0);
    rawY.set(0);
    rawPctX.set(50);
    rawPctY.set(48);
  };

  return (
    <motion.div
      className="entrance-root"
      role="dialog"
      aria-modal="true"
      aria-label="S. Ahamed Aashiq Portfolio Entrance"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onWheel={(e) => {
        if (e.deltaY > 28) triggerEnter();
      }}
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      {/* Pure Black Backdrop, Smoke Plumes, Light Streaks, Reflective Floor */}
      <EntranceBackground
        mousePercentX={mousePercentX}
        mousePercentY={mousePercentY}
        parallaxX={bgParallaxX}
        parallaxY={bgParallaxY}
      />

      {/* Large Concentric Rotating Circular HUD Rings */}
      <HudRings
        parallaxX={ringParallaxX}
        parallaxY={ringParallaxY}
        isExiting={isExiting}
      />

      {/* Floating Neon Geometric Triangle Shards & Micro Particles */}
      <CyberParticles mouseRef={mouseRef} isExiting={isExiting} />

      {/* Center Stage Composition */}
      <motion.div
        className="entrance-stage"
        style={{ x: stageParallaxX, y: stageParallaxY }}
        animate={
          isExiting
            ? {
                scale: 1.24,
                opacity: 0,
                filter: 'blur(8px)',
                transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              }
            : { scale: 1, opacity: 1, filter: 'blur(0px)' }
        }
      >
        {/* Top Tagline */}
        <motion.div
          className="entrance-welcome-row"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="entrance-welcome-line" />
          <span className="entrance-welcome-text">WELCOME TO MY PORTFOLIO</span>
          <span className="entrance-welcome-line" />
        </motion.div>

        {/* Main Title + Horizontal Laser Beam */}
        <div className="entrance-title-wrapper">
          <motion.div
            className="entrance-laser-beam"
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.92 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="entrance-laser-flare" aria-hidden="true" />
          <motion.div
            className="entrance-title-flare-left"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 0.85], scale: [0.6, 1.15, 1] }}
            transition={{ duration: 1.0, delay: 0.32 }}
          />
          <motion.div
            className="entrance-title-flare-right"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 0.85], scale: [0.6, 1.15, 1] }}
            transition={{ duration: 1.0, delay: 0.44 }}
          />

          <h1 className="entrance-main-title">
            <motion.span
              className="entrance-title-blue"
              initial={{ opacity: 0, x: -24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              S. AHAMED
            </motion.span>
            <motion.span
              className="entrance-title-red"
              initial={{ opacity: 0, x: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              AASHIQ
            </motion.span>
          </h1>
        </div>

        {/* Subtitle: PORTFOLIO with Blue & Red Neon Lines */}
        <motion.div
          className="entrance-portfolio-label"
          initial={{ opacity: 0, letterSpacing: '0.9em' }}
          animate={{ opacity: 1, letterSpacing: '0.65em' }}
          transition={{ duration: 0.85, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="entrance-divider-blue" />
          <span>PORTFOLIO</span>
          <span className="entrance-divider-red" />
        </motion.div>

        {/* Role Description */}
        <motion.p
          className="entrance-roles"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
        >
          Full Stack Developer
          <span className="entrance-roles-sep" aria-hidden="true">•</span>
          Web Developer
          <span className="entrance-roles-sep" aria-hidden="true">•</span>
          IT Student
        </motion.p>

        {/* Hexagonal Dual-Neon Enter Portfolio Button */}
        <motion.div
          className="entrance-cta-wrap"
          initial={{ opacity: 0, y: 16, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="entrance-cta-glow-left" aria-hidden="true" />
          <span className="entrance-cta-glow-right" aria-hidden="true" />
          <button
            type="button"
            className="entrance-cta-btn"
            onClick={triggerEnter}
            disabled={isExiting}
          >
            {/* Precision SVG Hexagon Frame with Split Blue/Red Neon Glow */}
            <svg
              className="entrance-cta-svg"
              viewBox="0 0 318 58"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ctaHexStroke" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#6beeff" />
                  <stop offset="38%" stopColor="#00bfff" />
                  <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.85" />
                  <stop offset="62%" stopColor="#ff2244" />
                  <stop offset="100%" stopColor="#ff5e78" />
                </linearGradient>
                <filter id="ctaHexGlow" x="-15%" y="-40%" width="130%" height="180%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <polygon
                points="23,2 295,2 316,29 295,56 23,56 2,29"
                fill="rgba(4, 7, 16, 0.78)"
                stroke="url(#ctaHexStroke)"
                strokeWidth="2.2"
                filter="url(#ctaHexGlow)"
              />
              <polygon
                points="26,6 292,6 310,29 292,52 26,52 8,29"
                fill="none"
                stroke="url(#ctaHexStroke)"
                strokeWidth="0.7"
                opacity="0.45"
              />
            </svg>

            <span className="entrance-cta-content">
              <span>ENTER PORTFOLIO</span>
              <span className="entrance-cta-arrow" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Down Indicator & Animated Mouse Icon */}
      <motion.button
        type="button"
        className="entrance-scroll-cue"
        onClick={triggerEnter}
        aria-label="Scroll down or click to enter portfolio"
        initial={{ opacity: 0, y: 10 }}
        animate={
          isExiting
            ? { opacity: 0, y: 20, transition: { duration: 0.25 } }
            : { opacity: 0.92, y: 0, transition: { duration: 0.8, delay: 1.15 } }
        }
      >
        <span className="entrance-scroll-label">SCROLL DOWN</span>
        <span className="entrance-mouse-icon" aria-hidden="true">
          <span className="entrance-mouse-wheel" />
        </span>
        <ChevronDown size={15} className="entrance-scroll-chevron" aria-hidden="true" />
      </motion.button>

      {/* Warp Light-Flash Overlay on Exit */}
      {isExiting && (
        <motion.div
          className="entrance-flash-overlay"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.65 }}
          animate={{ opacity: [0, 0.95, 0.15], scale: [0.65, 1.3, 1.65] }}
          transition={{ duration: 0.76, times: [0, 0.48, 1], ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </motion.div>
  );
};

export default EntranceScreen;
