import React, { useEffect, useRef } from 'react';

/**
 * Hardware-accelerated Canvas layer rendering floating 3D-faceted geometric shards
 * (blue on the left, red on the right) and micro cyber dust with mouse parallax.
 */
const CyberParticles = ({ mouseRef, isExiting }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const createShards = (w, h) => {
      const isMobile = w < 768;
      const shardCount = isMobile ? 10 : 18;
      const dustCount = isMobile ? 28 : 54;
      const shards = [];
      const dust = [];

      for (let i = 0; i < shardCount; i++) {
        // Place blue shards on left side, red shards on right side, avoiding center title band
        const isBlue = i < shardCount / 2;
        const xNorm = isBlue
          ? 0.04 + Math.random() * 0.32
          : 0.64 + Math.random() * 0.32;
        const inUpperBand = Math.random() < 0.6;
        const yNorm = inUpperBand
          ? 0.07 + Math.random() * 0.22
          : 0.64 + Math.random() * 0.14;
        const size = (isMobile ? 7 : 10) + Math.random() * (isMobile ? 7 : 12);

        shards.push({
          x: xNorm * w,
          y: yNorm * h,
          baseX: xNorm * w,
          baseY: yNorm * h,
          size,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.012,
          driftPhase: Math.random() * Math.PI * 2,
          driftSpeed: 0.008 + Math.random() * 0.012,
          driftRadius: 8 + Math.random() * 18,
          depth: 0.35 + Math.random() * 0.85,
          isBlue,
          opacity: 0.5 + Math.random() * 0.45,
          trailAngle: Math.random() * Math.PI * 2,
        });
      }

      for (let i = 0; i < dustCount; i++) {
        const x = Math.random() * w;
        const isBlue = x < w * 0.5;
        dust.push({
          x,
          y: Math.random() * h * 0.86,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -0.15 - Math.random() * 0.35,
          radius: 0.8 + Math.random() * 1.8,
          depth: 0.2 + Math.random() * 0.7,
          isBlue,
          alpha: 0.25 + Math.random() * 0.55,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }

      return { shards, dust };
    };

    let state = { shards: [], dust: [] };

    const handleResize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state = createShards(width, height);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const drawFacetedTriangle = (x, y, size, angle, isBlue, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = alpha;

      const p1 = { x: 0, y: -size };
      const p2 = { x: size * 0.88, y: size * 0.68 };
      const p3 = { x: -size * 0.72, y: size * 0.45 };
      const center = { x: 0.06 * size, y: 0.14 * size };

      // Outer neon glow
      ctx.shadowBlur = 16;
      ctx.shadowColor = isBlue ? 'rgba(0, 212, 255, 0.9)' : 'rgba(255, 22, 58, 0.9)';

      // Bright facet
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(center.x, center.y);
      ctx.closePath();
      ctx.fillStyle = isBlue ? '#7ee8ff' : '#ff5e78';
      ctx.fill();

      // Mid facet
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.lineTo(center.x, center.y);
      ctx.closePath();
      ctx.fillStyle = isBlue ? '#009dff' : '#e6002b';
      ctx.fill();

      // Dark underside facet
      ctx.beginPath();
      ctx.moveTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.lineTo(center.x, center.y);
      ctx.closePath();
      ctx.fillStyle = isBlue ? '#003e75' : '#630014';
      ctx.fill();

      // Crisp specular edge
      ctx.shadowBlur = 0;
      ctx.strokeStyle = isBlue ? 'rgba(224, 249, 255, 0.7)' : 'rgba(255, 196, 206, 0.65)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.closePath();
      ctx.stroke();

      ctx.restore();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef?.current || { x: 0, y: 0 };
      const parallaxStrength = isExiting ? 65 : 26;

      // Render micro-dust
      for (const p of state.dust) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.twinklePhase += 0.03;

          if (p.y < -10) {
            p.y = height * 0.85;
            p.x = Math.random() * width;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }

        const px = p.x + mouse.x * parallaxStrength * p.depth * 0.5;
        const py = p.y + mouse.y * parallaxStrength * p.depth * 0.5;
        const alpha = p.alpha * (0.65 + 0.35 * Math.sin(p.twinklePhase));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.isBlue ? '#7ee8ff' : '#ff4d6d';
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.isBlue ? '#00d4ff' : '#ff1a3c';
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Render 3D geometric shards + dotted orbital tail
      for (const s of state.shards) {
        if (!prefersReducedMotion) {
          s.driftPhase += s.driftSpeed;
          s.angle += s.spin;
        }

        const floatX = Math.cos(s.driftPhase) * s.driftRadius;
        const floatY = Math.sin(s.driftPhase * 0.85) * s.driftRadius;
        const sx = s.baseX + floatX + mouse.x * parallaxStrength * s.depth;
        const sy = s.baseY + floatY + mouse.y * parallaxStrength * s.depth;

        // Subtle dotted orbital trail behind shard
        ctx.save();
        ctx.globalAlpha = s.opacity * 0.32;
        ctx.strokeStyle = s.isBlue ? '#00d4ff' : '#ff1a3c';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 6]);
        ctx.beginPath();
        const trailLen = s.size * 3.4;
        const dir = s.isBlue ? -1 : 1;
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(
          sx + dir * trailLen * 0.5,
          sy - trailLen * 0.35,
          sx + dir * trailLen,
          sy - trailLen * 0.7
        );
        ctx.stroke();
        ctx.restore();

        drawFacetedTriangle(sx, sy, s.size, s.angle, s.isBlue, s.opacity);
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationId !== null) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, [mouseRef, isExiting]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 4,
        pointerEvents: 'none',
      }}
    />
  );
};

export default CyberParticles;

