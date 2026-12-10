import React from 'react';
import { ArrowUp, Code2, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(0, 212, 255, 0.2)',
        background: 'rgba(2, 4, 10, 0.96)',
        padding: '40px 0',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #00d4ff 35%, #ff1a3c 65%, transparent)',
          opacity: 0.8,
        }}
      />
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #00d4ff 0%, #0f172a 50%, #ff1a3c 100%)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Code2 size={18} color="#ffffff" />
          </div>
          <span style={{ fontFamily: "'Orbitron', 'Outfit', sans-serif", fontWeight: 700, fontSize: '1.05rem', color: '#ffffff' }}>
            S. Ahamed <span style={{ color: '#ff2a4b' }}>Aashiq</span>
          </span>
        </div>

        {/* Copyright */}
        <div
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.875rem',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span>© {new Date().getFullYear()} S. Ahamed Aashiq. Engineered with React &amp; Passion</span>
          <Heart size={14} color="#ff1a3c" fill="#ff1a3c" />
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(15, 23, 42, 0.72)',
            border: '1px solid rgba(0, 212, 255, 0.3)',
            color: '#f8fafc',
            padding: '8px 16px',
            borderRadius: '9999px',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: 600,
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#ff1a3c';
            e.currentTarget.style.color = '#00d4ff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.3)';
            e.currentTarget.style.color = '#f8fafc';
          }}
        >
          <span>Back to Top</span>
          <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
