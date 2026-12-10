import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" style={{ position: 'relative' }}>
      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <GraduationCap size={16} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle">
            Academic qualifications and engineering foundation shaping my technical journey.
          </p>
        </div>

        {/* Education Highlight Card */}
        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          <div
            className="glass-card"
            style={{
              padding: '40px',
              borderLeft: '4px solid #00d4ff',
              position: 'relative',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '20px',
                marginBottom: '24px',
              }}
            >
              <div>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: '6px',
                    background: 'rgba(255, 26, 60, 0.14)',
                    border: '1px solid rgba(255, 26, 60, 0.32)',
                    color: '#ff6b81',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    marginBottom: '10px',
                    textTransform: 'uppercase',
                  }}
                >
                  Undergraduate Degree
                </span>
                <h3 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#ffffff' }}>
                  B.Tech Information Technology
                </h3>
                <h4
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 600,
                    color: '#00d4ff',
                    marginTop: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <MapPin size={18} />
                  Mount Zion College of Engineering and Technology
                </h4>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  gap: '8px',
                }}
                className="edu-status"
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(0, 212, 255, 0.12)',
                    border: '1px solid rgba(0, 212, 255, 0.35)',
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    color: '#7ee8ff',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                  }}
                >
                  <Award size={16} />
                  <span>3rd Year Student</span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--text-muted)',
                    fontSize: '0.875rem',
                  }}
                >
                  <Calendar size={16} />
                  <span>Expected Graduation: <strong style={{ color: '#ffffff' }}>2028</strong></span>
                </div>
              </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '24px' }}>
              Pursuing a comprehensive curriculum in Information Technology focusing on core software engineering principles, computer networks, database management systems, data structures, algorithms, and web application architecture.
            </p>

            {/* Core Coursework Badges */}
            <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(0, 212, 255, 0.16)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', color: '#ffffff', fontWeight: 600, fontSize: '0.9375rem' }}>
                <BookOpen size={16} color="#00d4ff" />
                <span>Key Academic Focus Areas:</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <span className="tech-tag">Data Structures &amp; Algorithms</span>
                <span className="tech-tag">Full-Stack Web Development</span>
                <span className="tech-tag">Database Management (SQL &amp; NoSQL)</span>
                <span className="tech-tag">Object-Oriented Programming (Java)</span>
                <span className="tech-tag">IoT Hardware &amp; Software Integration</span>
                <span className="tech-tag">Software Engineering Practices</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .edu-status {
            align-items: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Education;
