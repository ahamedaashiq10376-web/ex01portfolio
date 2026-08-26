import React, { useState } from 'react';
import { Rocket, ShieldCheck, Droplets, HeartHandshake, Globe, ShoppingBag, ExternalLink, CheckCircle2, X } from 'lucide-react';

const Projects = () => {
  const [activeModal, setActiveModal] = useState(null);

  const projectsData = [
    {
      id: '01',
      title: 'Staff Salary Management System',
      category: 'Web Application',
      icon: <Rocket size={24} color="var(--accent-indigo)" />,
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
      icon: <ShieldCheck size={24} color="var(--accent-cyan)" />,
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
      icon: <Droplets size={24} color="var(--accent-emerald)" />,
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
      icon: <HeartHandshake size={24} color="var(--accent-pink)" />,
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
      icon: <Globe size={24} color="var(--accent-purple)" />,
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
      title: 'Food Delivery Website 🍔',
      category: 'E-Commerce App',
      icon: <ShoppingBag size={24} color="#f59e0b" />,
      shortDesc: 'Users restaurants browse panni food items select, cart-la add, order place panna mudiyura food delivery web application.',
      fullDesc: 'Interactive full-stack food delivery application where users can discover top local restaurants, browse menu categories, add customized food items to cart, and place instant food orders seamlessly.',
      features: [
        'Restaurant discovery & dish filter',
        'Interactive real-time Shopping Cart',
        'Order placement & summary breakdown',
        'Responsive mobile-first user experience',
      ],
      tags: ['React.js', 'Node.js', 'MongoDB', 'Express'],
    },
  ];

  return (
    <section id="projects" style={{ background: 'rgba(14, 19, 34, 0.4)', position: 'relative' }}>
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
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '28px',
          }}
        >
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="glass-card"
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
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--glass-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {project.icon}
                    </div>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--accent-cyan)', fontWeight: 700, uppercase: 'true' }}>
                      {project.category}
                    </span>
                  </div>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.5rem', fontWeight: 800, color: 'rgba(255,255,255,0.15)' }}>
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
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
                    {project.features.slice(0, 3).map((feat, fIdx) => (
                      <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                        <CheckCircle2 size={14} color="var(--accent-cyan)" />
                        <span>{feat}</span>
                      </div>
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
            </div>
          ))}
        </div>

        {/* Detail Modal */}
        {activeModal && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              background: 'rgba(15, 23, 42, 0.4)',
              backdropFilter: 'blur(10px)',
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
                background: '#ffffff',
                border: '1px solid var(--glass-border-hover)',
                boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.25)',
                maxHeight: '90vh',
                overflowY: 'auto',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>
                    PROJECT {activeModal.id} — {activeModal.category}
                  </span>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '4px', color: '#0f172a' }}>
                    {activeModal.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  style={{
                    background: '#f1f5f9',
                    border: '1px solid var(--glass-border)',
                    color: '#0f172a',
                    padding: '8px',
                    borderRadius: '50%',
                    cursor: 'pointer',
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '24px' }}>
                {activeModal.fullDesc}
              </p>

              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px', color: '#0f172a' }}>
                Key System Features:
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                {activeModal.features.map((feat, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                    <CheckCircle2 size={18} color="var(--accent-emerald)" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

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
