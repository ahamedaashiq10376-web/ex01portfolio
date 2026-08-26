import React from 'react';
import { Briefcase, Calendar, CheckCircle2, Code2, Rocket } from 'lucide-react';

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
    <section id="experience" style={{ background: 'rgba(14, 19, 34, 0.4)', position: 'relative' }}>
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
                        padding: '6px',
                        borderRadius: '8px',
                        background: 'rgba(99, 102, 241, 0.15)',
                        color: 'var(--accent-indigo)',
                      }}
                    >
                      <Rocket size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{exp.role}</h3>
                  </div>
                  <h4 style={{ color: 'var(--accent-cyan)', fontSize: '1.05rem', fontWeight: 600 }}>
                    {exp.organization}
                  </h4>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 12px',
                      borderRadius: '9999px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--glass-border)',
                      fontSize: '0.8125rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Calendar size={14} />
                    {exp.period}
                  </span>
                </div>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6 }}>
                {exp.description}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {exp.achievements.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--text-main)', fontSize: '0.9375rem' }}>
                    <CheckCircle2 size={18} color="var(--accent-emerald)" style={{ marginTop: '2px', flexShrink: 0 }} />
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
