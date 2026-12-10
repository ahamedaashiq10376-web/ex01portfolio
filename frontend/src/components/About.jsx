import React from 'react';
import { User, Code2, Cpu, Target, Sparkles } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code2 size={24} color="#00d4ff" />,
      accent: 'rgba(0, 212, 255, 0.14)',
      border: 'rgba(0, 212, 255, 0.3)',
      title: 'Full-Stack Development',
      description: 'Building responsive React web apps backed by scalable Node.js & MongoDB services.',
    },
    {
      icon: <Cpu size={24} color="#ff2a4b" />,
      accent: 'rgba(255, 26, 60, 0.14)',
      border: 'rgba(255, 26, 60, 0.3)',
      title: 'IoT & System Solutions',
      description: 'Designing smart IoT hardware & software integrations for real-world monitoring.',
    },
    {
      icon: <Target size={24} color="#00d4ff" />,
      accent: 'rgba(0, 212, 255, 0.14)',
      border: 'rgba(0, 212, 255, 0.3)',
      title: 'Problem Solver',
      description: 'Translating complex user needs into streamlined, intuitive digital applications.',
    },
  ];

  return (
    <section id="about" style={{ background: 'rgba(4, 8, 20, 0.6)', position: 'relative' }}>
      <div className="section-container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <User size={16} />
            <span>About Me</span>
          </div>
          <h2 className="section-title">
            Passionate Developer &amp; <span className="gradient-text">Problem Solver</span>
          </h2>
          <p className="section-subtitle">
            Get to know my journey, tech stack philosophy, and software engineering mindset.
          </p>
        </div>

        {/* Content Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '40px',
            alignItems: 'stretch',
          }}
          className="about-grid"
        >
          {/* Main Bio Card */}
          <div className="glass-card" style={{ padding: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '20px',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'rgba(0, 212, 255, 0.14)',
                  border: '1px solid rgba(0, 212, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Sparkles size={20} color="#00d4ff" />
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ffffff' }}>Personal Bio</h3>
            </div>

            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.8,
                marginBottom: '20px',
              }}
            >
              I’m <strong style={{ color: '#ffffff' }}>S. Ahamed Aashiq</strong>, a B.Tech Information Technology student with a strong interest in software development and full-stack technologies.
            </p>

            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.8,
                marginBottom: '20px',
              }}
            >
              I enjoy transforming ideas into practical, user-focused applications using technologies such as{' '}
              <span style={{ color: '#7ee8ff', fontWeight: 700 }}>Java</span>,{' '}
              <span style={{ color: '#ff6b81', fontWeight: 700 }}>Python</span>,{' '}
              <span style={{ color: '#7ee8ff', fontWeight: 700 }}>C</span>,{' '}
              <span style={{ color: '#ff6b81', fontWeight: 700 }}>JavaScript</span>,{' '}
              <span style={{ color: '#7ee8ff', fontWeight: 700 }}>React</span>,{' '}
              <span style={{ color: '#ff6b81', fontWeight: 700 }}>Node.js</span>,{' '}
              <span style={{ color: '#7ee8ff', fontWeight: 700 }}>MongoDB</span>, and{' '}
              <span style={{ color: '#ff6b81', fontWeight: 700 }}>SQL</span>.
            </p>

            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.8,
              }}
            >
              Through academic and personal projects, I focus on solving real-world problems while continuously strengthening my development and problem-solving skills.
            </p>
          </div>

          {/* Highlights Stack */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '24px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '20px',
                }}
              >
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '14px',
                    background: item.accent,
                    border: `1px solid ${item.border}`,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '6px', color: '#ffffff' }}>{item.title}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem', lineHeight: 1.55 }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
