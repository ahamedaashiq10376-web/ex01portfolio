import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket, ShieldCheck, Droplets, HeartHandshake, Globe, BrainCircuit, Eye, ExternalLink, CheckCircle2, X } from 'lucide-react';

const Projects = () => {
  const [activeModal, setActiveModal] = useState(null);

  const projectsData = [
    {
      id: '01',
      title: 'Staff Salary Management System',
      category: 'Web Application',
      icon: <Rocket size={24} color="#00d4ff" />,
      shortDesc: 'A web-based system designed to manage staff salary information efficiently, helping simplify salary records and management processes.',
      fullDesc: 'The Staff Salary Management System is designed to automate payroll calculations, track staff attendance records, generate monthly salary slips, and streamline administrator workflows with robust security.',
      features: [
        'Automated monthly salary calculation',
        'Staff directory & attendance integration',
        'Downloadable digital payslips',
        'Role-based admin access control',
      ],
      tags: ['React.js', 'Node.js', 'MongoDB', 'CSS3'],
    },
    {
      id: '02',
      title: 'Smart Student Attendance System',
      category: 'Full-Stack & Biometric',
      icon: <ShieldCheck size={24} color="#ff2a4b" />,
      shortDesc: 'A secure attendance system designed to reduce proxy attendance by combining multiple verification methods.',
      fullDesc: 'An innovative multi-factor authentication platform that eliminates proxy attendance in classrooms and institutions using facial recognition, geofenced GPS coordinates, and OTP verification.',
      features: [
        'OTP Verification',
        'Face Verification & Biometric Scan',
        'GPS Verification & Location Geofencing',
        'Secure Attendance Tracking & Reports',
      ],
      tags: ['Python', 'React.js', 'Face Recognition API', 'GPS Geofencing'],
    },
    {
      id: '03',
      title: 'Smart Water Leakage Detection System',
      category: 'IoT & Hardware',
      icon: <Droplets size={24} color="#00d4ff" />,
      shortDesc: 'An IoT-based solution designed to detect water leakage and provide timely alerts, helping reduce water wastage and prevent damage.',
      fullDesc: 'An IoT smart sensor network that monitors flow rates and moisture levels across water pipelines, automatically alerting property managers via instant notification to prevent structural damage and water loss.',
      features: [
        'Real-time flow sensor monitoring',
        'Instant SMS / Email water leak alerts',
        'Automated main valve shut-off trigger',
        'Historical usage analytics dashboard',
      ],
      tags: ['IoT', 'Python / C', 'Sensors', 'Web Dashboard'],
    },
    {
      id: '04',
      title: 'Public Toilet Safety & Maintenance Application',
      category: 'Social Impact App',
      icon: <HeartHandshake size={24} color="#ff2a4b" />,
      shortDesc: 'An application designed to help users identify properly maintained and safer public toilets, with a focus on providing useful information for women.',
      fullDesc: 'A community-oriented web application dedicated to public hygiene and women safety, providing live cleanliness status, safety ratings, emergency assistance contacts, and interactive mapping.',
      features: [
        'Toilet location information & mapping',
        'Real-time maintenance status & ratings',
        'Safety-related information & emergency alerts',
        'User-friendly responsive interface for mobile users',
      ],
      tags: ['JavaScript', 'HTML5/CSS3', 'Maps API', 'Node.js'],
    },
    {
      id: '05',
      title: 'Personal Portfolio Website',
      category: 'Web Portfolio',
      icon: <Globe size={24} color="#00d4ff" />,
      shortDesc: 'A personal portfolio website showcasing my skills, projects, education, and professional profile.',
      fullDesc: 'A high-aesthetic React web application featuring modern dark glassmorphism, responsive navigation, smooth scrolling, interactive project cards, and quick download links for resume and contact access.',
      features: [
        'Modern glassmorphism UI & responsive design',
        'Interactive skill progress bars & project modals',
        'Direct resume PDF download integration',
        'Instant contact form with validation',
      ],
      tags: ['React.js', 'Vite', 'Vanilla CSS', 'Lucide Icons'],
    },
    {
      id: '06',
      title: 'MastiGuard – AI-Based Bovine Mastitis Prediction',
      category: 'AI & Machine Learning',
      icon: <BrainCircuit size={24} color="#ff2a4b" />,
      shortDesc: 'An AI-based predictive modelling system for early forecasting of bovine mastitis in dairy cattle.',
      fullDesc: 'An AI-based predictive modelling system built with Python, Machine Learning, FastAPI, and MongoDB for early forecasting of bovine mastitis in dairy cattle.',
      features: [
        'Early forecasting of bovine mastitis in dairy cattle',
        'Machine Learning predictive modelling pipeline',
        'FastAPI backend service integration',
        'MongoDB data storage and retrieval',
      ],
      tags: ['Python', 'Machine Learning', 'FastAPI', 'MongoDB'],
    },
    {
      id: '07',
      title: 'VMAS Optical – Optical E-commerce Web Application',
      category: 'E-Commerce App',
      icon: <Eye size={24} color="#00d4ff" />,
      shortDesc: 'An optical e-commerce application for browsing eyewear products and managing shopping carts and orders.',
      fullDesc: 'An optical e-commerce web application built with React.js, JavaScript, and MySQL for browsing eyewear products and managing shopping carts and orders.',
      features: [
        'Eyewear product browsing and catalog views',
        'Interactive shopping cart management',
        'Order placement and order management',
        'MySQL database integration',
      ],
      tags: ['React.js', 'JavaScript', 'MySQL'],
    },
  ];

  return (
    <section id="projects" style={{ background: 'rgba(4, 8, 20, 0.6)', position: 'relative' }}>
      <div className="section-container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Rocket size={16} />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="section-title">
            My Creative <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of web applications, IoT solutions, and software platforms I have engineered.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '28px',
          }}
        >
          {projectsData.map((project, idx) => {
            const isBlue = idx % 2 === 0;
            return (
              <motion.div
                key={project.id}
                className="glass-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.36), ease: [0.22, 1, 0.36, 1] }}
                style={{
                  padding: '30px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '20px',
                }}
              >
                <div>
                  {/* Top Badge & Number */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '10px',
                          background: isBlue ? 'rgba(0, 212, 255, 0.12)' : 'rgba(255, 26, 60, 0.12)',
                          border: isBlue ? '1px solid rgba(0, 212, 255, 0.3)' : '1px solid rgba(255, 26, 60, 0.3)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {project.icon}
                      </div>
                      <span
                        style={{
                          fontSize: '0.8125rem',
                          color: isBlue ? '#00d4ff' : '#ff4d6d',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em',
                        }}
                      >
                        {project.category}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: "'Orbitron', 'Outfit', sans-serif",
                        fontSize: '1.35rem',
                        fontWeight: 800,
                        color: 'rgba(255, 255, 255, 0.12)',
                      }}
                    >
                      {project.id}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '12px', color: '#ffffff' }}>
                    {project.title}
                  </h3>

                  {/* Short Desc */}
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem', lineHeight: 1.6, marginBottom: '20px' }}>
                    {project.shortDesc}
                  </p>

                  {/* Features Highlights */}
                  {project.features && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '18px' }}>
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#e2e8f0' }}>
                          <CheckCircle2 size={14} color={isBlue ? '#00d4ff' : '#ff4d6d'} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Technology Tags */}
                  {project.tags && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {project.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="tech-tag" style={{ fontSize: '0.75rem', padding: '4px 10px' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  {/* Details Trigger */}
                  <button
                    onClick={() => setActiveModal(project)}
                    className="btn btn-secondary"
                    style={{ width: '100%', fontSize: '0.875rem', padding: '10px' }}
                  >
                    <span>View Project Details</span>
                    <ExternalLink size={16} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detail Modal */}
        {activeModal && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              background: 'rgba(2, 4, 12, 0.78)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
            onClick={() => setActiveModal(null)}
          >
            <div
              className="glass-card"
              style={{
                maxWidth: '600px',
                width: '100%',
                padding: '36px',
                background: 'rgba(6, 10, 24, 0.96)',
                border: '1px solid rgba(0, 212, 255, 0.35)',
                boxShadow:
                  '-10px 0 40px -10px rgba(0, 212, 255, 0.3), 10px 0 40px -10px rgba(255, 26, 60, 0.3), 0 25px 50px rgba(0, 0, 0, 0.8)',
                maxHeight: '90vh',
                overflowY: 'auto',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                  <span style={{ fontSize: '0.85rem', color: '#00d4ff', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    PROJECT {activeModal.id} — {activeModal.category}
                  </span>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '4px', color: '#ffffff' }}>
                    {activeModal.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  style={{
                    background: 'rgba(255, 26, 60, 0.14)',
                    border: '1px solid rgba(255, 26, 60, 0.35)',
                    color: '#ffffff',
                    padding: '8px',
                    borderRadius: '50%',
                    cursor: 'pointer',
                  }}
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '24px' }}>
                {activeModal.fullDesc}
              </p>

              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px', color: '#ffffff' }}>
                Key System Features:
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                {activeModal.features.map((feat, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#e2e8f0', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={18} color="#00d4ff" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {activeModal.tags && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                  {activeModal.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tech-tag">{tag}</span>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={() => setActiveModal(null)} className="btn btn-primary" style={{ flex: 1 }}>
                  Close Window
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
