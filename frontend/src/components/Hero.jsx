import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Send, Sparkles, Terminal, Code, Database, Cpu } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        paddingTop: '130px',
        paddingBottom: '80px',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Cyberpunk Dual Lighting */}
      <div
        style={{
          position: 'absolute',
          top: '18%',
          left: '4%',
          width: '380px',
          height: '380px',
          background: 'rgba(0, 212, 255, 0.14)',
          borderRadius: '50%',
          filter: 'blur(110px)',
          zIndex: -1,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '8%',
          right: '4%',
          width: '420px',
          height: '420px',
          background: 'rgba(255, 26, 60, 0.14)',
          borderRadius: '50%',
          filter: 'blur(115px)',
          zIndex: -1,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '60px',
          alignItems: 'center',
        }}
        className="hero-grid"
      >
        {/* Left Column Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Welcome Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              borderRadius: '9999px',
              background: 'rgba(0, 212, 255, 0.08)',
              border: '1px solid rgba(0, 212, 255, 0.32)',
              color: '#7ee8ff',
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: '0.875rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '24px',
              boxShadow: '0 0 18px rgba(0, 212, 255, 0.14)',
            }}
          >
            <Sparkles size={16} color="#00d4ff" />
            <span>Welcome to my Portfolio</span>
          </div>

          {/* Main Heading */}
          <h1
            style={{
              fontSize: '3.5rem',
              fontWeight: 800,
              lineHeight: 1.12,
              marginBottom: '16px',
              color: '#ffffff',
            }}
            className="hero-heading"
          >
            Hi, I&apos;m <br />
            <span
              style={{
                background: 'linear-gradient(180deg, #ffffff 0%, #a5e8ff 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 14px rgba(0, 212, 255, 0.45))',
              }}
            >
              S. Ahamed{' '}
            </span>
            <span
              style={{
                background: 'linear-gradient(180deg, #ff9eb0 0%, #ff1a3c 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 14px rgba(255, 26, 60, 0.5))',
              }}
            >
              Aashiq
            </span>
          </h1>

          {/* Role Subtitle */}
          <h2
            style={{
              fontSize: '1.45rem',
              fontWeight: 600,
              color: 'var(--accent-cyan)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              textShadow: '0 0 14px rgba(0, 212, 255, 0.32)',
            }}
          >
            <Terminal size={24} color="#00d4ff" />
            <span>B.Tech Information Technology Student</span>
          </h2>

          {/* Tagline Bio */}
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '1.1rem',
              lineHeight: 1.72,
              marginBottom: '36px',
              maxWidth: '580px',
            }}
          >
            Passionate about Software Development &amp; Full-Stack Technologies. Dedicated to building efficient, high-performance web applications and IoT solutions that solve real-world problems.
          </p>

          {/* Action Buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '40px',
            }}
          >
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={18} />
            </a>

            <a href="/resume.pdf" download="S_Ahamed_Aashiq_Resume.pdf" className="btn btn-secondary">
              <Download size={18} />
              <span>Download Resume</span>
            </a>

            <a href="#contact" className="btn btn-outline">
              <Send size={18} />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Tech Badges Row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-dim)', fontSize: '0.875rem', fontWeight: 600 }}>Core Focus:</span>
            <div className="tech-tag"><Code size={14} color="#00d4ff" /> React &amp; Full-Stack</div>
            <div className="tech-tag"><Terminal size={14} color="#ff4d6d" /> Java, Python &amp; C</div>
            <div className="tech-tag"><Database size={14} color="#00d4ff" /> Node.js, MongoDB &amp; SQL</div>
            <div className="tech-tag"><Cpu size={14} color="#ff4d6d" /> IoT Solutions</div>
          </div>
        </motion.div>

        {/* Right Column Profile Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Rotating Cyberpunk Dual-Color Halo Ring */}
          <div
            className="hero-hud-ring"
            style={{
              position: 'absolute',
              top: '-22px',
              width: '390px',
              height: '390px',
              borderRadius: '50%',
              background:
                'conic-gradient(from 0deg, rgba(0, 212, 255, 0.55), transparent 35%, rgba(255, 26, 60, 0.55), transparent 85%, rgba(0, 212, 255, 0.55))',
              filter: 'blur(26px)',
              opacity: 0.65,
              animation: 'heroHudSpin 14s linear infinite',
              pointerEvents: 'none',
            }}
          />

          {/* Card Frame */}
          <div
            className="glass-card"
            style={{
              padding: '12px',
              borderRadius: '26px',
              background: 'rgba(6, 10, 24, 0.88)',
              border: '1px solid rgba(0, 212, 255, 0.32)',
              boxShadow:
                '-10px 0 36px -10px rgba(0, 212, 255, 0.35), 10px 0 36px -10px rgba(255, 26, 60, 0.35), 0 24px 50px rgba(0, 0, 0, 0.75)',
              position: 'relative',
              zIndex: 2,
              maxWidth: '350px',
              width: '100%',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '380px',
                borderRadius: '18px',
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <img
                src={profileImg}
                alt="S. Ahamed Aashiq Profile"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, transparent 65%, rgba(2, 4, 12, 0.65) 100%)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>

          {/* Explicit Name Card Below Profile Picture */}
          <div
            className="glass-card"
            style={{
              marginTop: '16px',
              textAlign: 'center',
              padding: '14px 24px',
              background: 'rgba(6, 10, 24, 0.88)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 26, 60, 0.32)',
              boxShadow:
                '-6px 0 24px -8px rgba(0, 212, 255, 0.28), 6px 0 24px -8px rgba(255, 26, 60, 0.28)',
              zIndex: 3,
              maxWidth: '350px',
              width: '100%',
            }}
          >
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
              S. Ahamed Aashiq
            </h3>
            <p style={{ fontSize: '0.875rem', color: '#00d4ff', marginTop: '4px', fontWeight: 600 }}>
              B.Tech Information Technology Student
            </p>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes heroHudSpin {
          0% { transform: rotate(0deg) scale(0.96); }
          50% { transform: rotate(180deg) scale(1.04); }
          100% { transform: rotate(360deg) scale(0.96); }
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            text-align: center;
          }
          .hero-grid > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-heading {
            font-size: 2.5rem !important;
          }
          .hero-hud-ring {
            width: 300px !important;
            height: 300px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
