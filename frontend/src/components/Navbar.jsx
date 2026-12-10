import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Send } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['home', 'about', 'education', 'experience', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: isScrolled ? '12px 0' : '20px 0',
        background: isScrolled ? 'rgba(2, 4, 12, 0.88)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(18px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(18px)' : 'none',
        borderBottom: isScrolled
          ? '1px solid rgba(0, 212, 255, 0.16)'
          : '1px solid transparent',
        boxShadow: isScrolled ? '0 8px 30px rgba(0, 0, 0, 0.55)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Brand Logo */}
        <a
          href="#home"
          style={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '1.25rem',
            fontFamily: "'Orbitron', 'Outfit', sans-serif",
            letterSpacing: '0.03em',
          }}
        >
          <span>
            Ahamed{' '}
            <span
              style={{
                color: '#ff2a4b',
                textShadow: '0 0 12px rgba(255, 26, 60, 0.55)',
              }}
            >
              Aashiq
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '30px',
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                style={{
                  textDecoration: 'none',
                  color: isActive ? '#00d4ff' : 'var(--text-muted)',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '0.9375rem',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                  padding: '4px 0',
                  textShadow: isActive ? '0 0 10px rgba(0, 212, 255, 0.45)' : 'none',
                }}
              >
                {link.name}
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-4px',
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: 'linear-gradient(90deg, #00d4ff, #ff1a3c)',
                      borderRadius: '2px',
                      boxShadow: '0 0 8px rgba(0, 212, 255, 0.6)',
                    }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="desktop-actions">
          <a
            href="/resume.pdf"
            download="S_Ahamed_Aashiq_Resume.pdf"
            className="btn btn-secondary"
            style={{ padding: '8px 18px', fontSize: '0.875rem' }}
          >
            <Download size={16} />
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            onClick={() => window.dispatchEvent(new CustomEvent('portfolio:inquiry-mode', { detail: 'hire' }))}
            className="btn btn-primary"
            style={{ padding: '8px 18px', fontSize: '0.875rem' }}
          >
            <Send size={16} />
            <span>Hire Me</span>
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            background: 'rgba(15, 23, 42, 0.75)',
            border: '1px solid rgba(0, 212, 255, 0.3)',
            color: '#ffffff',
            padding: '8px',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
          className="mobile-toggle"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '74px',
            left: '16px',
            right: '16px',
            background: 'rgba(4, 8, 20, 0.96)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(0, 212, 255, 0.28)',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 24px 48px rgba(0, 0, 0, 0.75), 0 0 24px rgba(0, 212, 255, 0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            zIndex: 999,
          }}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  textDecoration: 'none',
                  color: isActive ? '#00d4ff' : '#f1f5f9',
                  fontWeight: 600,
                  fontSize: '1.05rem',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: isActive ? 'rgba(0, 212, 255, 0.12)' : 'transparent',
                  border: isActive ? '1px solid rgba(0, 212, 255, 0.25)' : '1px solid transparent',
                }}
              >
                {link.name}
              </a>
            );
          })}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
            <a href="/resume.pdf" download="S_Ahamed_Aashiq_Resume.pdf" className="btn btn-secondary" style={{ width: '100%' }}>
              <Download size={18} />
              <span>Download Resume</span>
            </a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="btn btn-primary" style={{ width: '100%' }}>
              <Send size={18} />
              <span>Contact Me</span>
            </a>
          </div>
        </div>
      )}

      {/* Responsive Styles Injection */}
      <style>{`
        @media (max-width: 900px) {
          .desktop-nav, .desktop-actions {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
