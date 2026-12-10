import React from 'react';
import { Briefcase, Calendar, CheckCircle2, Rocket } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Full-Stack & IoT Project Developer',
      organization: 'Academic & Personal Projects',
      period: '2025 - 2026',
      type: 'Hands-on Engineering',
      description: 'Actively designing and building full-stack web applications and hardware IoT solutions to solve real-world problems.',
      achievements: [
        'Built 6 end-to-end applications utilizing React.js, Node.js, MongoDB, Java, and Python.',
        'Engineered multi-factor authentication systems integrating Face Recognition, GPS Geofencing, and OTP verification.',
        'Developed IoT alert mechanisms for automated water leakage detection and monitoring.',
        'Crafted responsive user interfaces prioritizing smooth UX, accessibility, and modern aesthetics.',
      ],
    },
    {
      role: 'Student Software Engineer',
      organization: 'Mount Zion College of Engineering and Technology',
      period: '2025 - 2026',
      type: 'Academic Training',
      description: 'Continuous hands-on learning, collaborating on software assignments, code reviews, and technical practicals.',
      achievements: [
        'Mastered core fundamentals in Java, C, Data Structures, and SQL database design.',
        'Participated in tech workshops and peer code debugging sessions.',
        'Applied modern version control and modular programming practices across project repositories.',
      ],
    },
  ];

  return (
    <section id="experience" style={{ background: 'rgba(4, 8, 20, 0.6)', position: 'relative' }}>
      <div className="section-container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Briefcase size={16} />
            <span>Practical Background</span>
          </div>
          <h2 className="section-title">
            Development <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Practical application of software development concepts through real-world projects and academic rigor.
          </p>
        </div>

        {/* Experience Timeline */}
        <div style={{ maxWidth: '850px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="glass-card"
              style={{
                padding: '32px',
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '20px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <div
                      style={{
                        padding: '8px',
                        borderRadius: '10px',
                        background: index === 0 ? 'rgba(0, 212, 255, 0.14)' : 'rgba(255, 26, 60, 0.14)',
                        border: index === 0 ? '1px solid rgba(0, 212, 255, 0.3)' : '1px solid rgba(255, 26, 60, 0.3)',
                        color: index === 0 ? '#00d4ff' : '#ff2a4b',
                      }}
                    >
                      <Rocket size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#ffffff' }}>{exp.role}</h3>
                  </div>
                  <h4 style={{ color: '#00d4ff', fontSize: '1.05rem', fontWeight: 600 }}>
                    {exp.organization}
                  </h4>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 14px',
                      borderRadius: '9999px',
                      background: 'rgba(255, 26, 60, 0.1)',
                      border: '1px solid rgba(255, 26, 60, 0.28)',
                      fontSize: '0.8125rem',
                      color: '#fda4af',
                      fontWeight: 600,
                    }}
                  >
                    <Calendar size={14} />
                    {exp.period}
                  </span>
                </div>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.65 }}>
                {exp.description}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {exp.achievements.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#e2e8f0', fontSize: '0.9375rem' }}>
                    <CheckCircle2 size={18} color="#00d4ff" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
