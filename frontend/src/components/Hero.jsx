import React from 'react';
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
      {/* Background Decorative Lighting */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '5%',
          width: '350px',
          height: '350px',
          background: 'rgba(99, 102, 241, 0.15)',
          borderRadius: '50%',
          filter: 'blur(90px)',
          zIndex: -1,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          background: 'rgba(6, 182, 212, 0.12)',
          borderRadius: '50%',
          filter: 'blur(100px)',
          zIndex: -1,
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
        <div>
          {/* Welcome Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              borderRadius: '9999px',
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              color: 'var(--accent-cyan)',
              fontSize: '0.875rem',
              fontWeight: 600,
              marginBottom: '24px',
            }}
          >
            <Sparkles size={16} />
            <span>Welcome to my Portfolio</span>
          </div>

          {/* Main Heading */}
          <h1
            style={{
              fontSize: '3.5rem',
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: '16px',
            }}
            className="hero-heading"
          >
            Hi, I'm <br />
            <span className="gradient-text">S. Ahamed Aashiq</span>
          </h1>

          {/* Role Subtitle */}
          <h2
            style={{
              fontSize: '1.5rem',
              fontWeight: 600,
              color: 'var(--accent-cyan)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <Terminal size={24} />
            <span>B.Tech Information Technology Student</span>
          </h2>

          {/* Tagline Bio */}
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '1.125rem',
              lineHeight: 1.7,
              marginBottom: '36px',
              maxWidth: '580px',
            }}
          >
            Passionate about Software Development & Full-Stack Technologies. Dedicated to building efficient, high-performance web applications and IoT solutions that solve real-world problems.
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-dim)', fontSize: '0.875rem', fontWeight: 600 }}>Core Focus:</span>
            <div className="tech-tag"><Code size={14} color="#0f172a" /> React & Full-Stack</div>
            <div className="tech-tag"><Terminal size={14} color="#0f172a" /> Java, Python & C</div>
            <div className="tech-tag"><Database size={14} color="#0f172a" /> Node.js, MongoDB & SQL</div>
            <div className="tech-tag"><Cpu size={14} color="#0f172a" /> IoT Solutions</div>
          </div>
        </div>

        {/* Right Column Profile Showcase */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Animated Glow Halo */}
          <div
            style={{
              position: 'absolute',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              background: 'rgba(15, 23, 42, 0.06)',
              filter: 'blur(35px)',
              opacity: 0.8,
              animation: 'pulseGlow 4s ease-in-out infinite alternate',
            }}
          />

          {/* Card Frame */}
          <div
            className="glass-card"
            style={{
              padding: '14px',
              borderRadius: '26px',
              background: '#ffffff',
              border: '1px solid rgba(15, 23, 42, 0.12)',
              boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.12)',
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
            </div>
          </div>

          {/* Explicit Name Card Below Profile Picture */}
          <div
            style={{
              marginTop: '16px',
              textAlign: 'center',
              padding: '14px 24px',
              background: '#ffffff',
              borderRadius: '16px',
              border: '1px solid rgba(15, 23, 42, 0.12)',
              boxShadow: '0 10px 25px -10px rgba(15, 23, 42, 0.1)',
              zIndex: 3,
              maxWidth: '350px',
              width: '100%',
            }}
          >
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
              S. Ahamed Aashiq
            </h3>
            <p style={{ fontSize: '0.875rem', color: '#475569', marginTop: '4px', fontWeight: 600 }}>
              B.Tech Information Technology Student
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulseGlow {
          0% { transform: scale(0.95); opacity: 0.4; }
          100% { transform: scale(1.08); opacity: 0.75; }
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
        }
      `}</style>
    </section>
  );
};

export default Hero;
