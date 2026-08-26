import React, { useState } from 'react';
import { Phone, Mail, FileText, Send, Copy, Check, User, MessageSquare, MapPin } from 'lucide-react';

const Contact = () => {
  const [copiedField, setCopiedField] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const contactDetails = {
    name: 'S. Ahamed Aashiq',
    phone: '6381038456',
    email: 'ahamedaashiq10376@mountzion.ac.in',
    location: 'Mount Zion College of Engineering and Technology, Tamil Nadu, India',
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedField(type);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" style={{ position: 'relative' }}>
      <div className="section-container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Mail size={16} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind, software opportunity, or academic query? Feel free to reach out directly!
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: '40px',
            alignItems: 'start',
          }}
          className="contact-grid"
        >
          {/* Left Column: Direct Info & Resume Callout */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Direct Details Card */}
            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '24px', color: '#0f172a' }}>
                Contact Information
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* Name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: 'rgba(15, 23, 42, 0.08)',
                      border: '1px solid rgba(15, 23, 42, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <User size={22} color="#0f172a" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-dim)', fontWeight: 600 }}>Full Name</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>{contactDetails.name}</div>
                  </div>
                </div>

                {/* Phone */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        background: 'rgba(6, 182, 212, 0.12)',
                        border: '1px solid rgba(6, 182, 212, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Phone size={22} color="var(--accent-cyan)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--text-dim)', fontWeight: 600 }}>Phone Number</div>
                      <a
                        href={`tel:${contactDetails.phone}`}
                        style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-cyan)', textDecoration: 'none' }}
                      >
                        📱 {contactDetails.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(contactDetails.phone, 'phone')}
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--text-muted)',
                      padding: '8px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                    }}
                    title="Copy Phone Number"
                  >
                    {copiedField === 'phone' ? <Check size={18} color="var(--accent-emerald)" /> : <Copy size={18} />}
                  </button>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        background: 'rgba(168, 85, 247, 0.12)',
                        border: '1px solid rgba(168, 85, 247, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Mail size={22} color="var(--accent-purple)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--text-dim)', fontWeight: 600 }}>Email Address</div>
                      <a
                        href={`mailto:${contactDetails.email}`}
                        style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent-purple)', textDecoration: 'none', wordBreak: 'break-all' }}
                      >
                        📧 {contactDetails.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(contactDetails.email, 'email')}
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--glass-border)',
                      color: 'var(--text-muted)',
                      padding: '8px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                    }}
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? <Check size={18} color="var(--accent-emerald)" /> : <Copy size={18} />}
                  </button>
                </div>

                {/* Institution Location */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: 'rgba(16, 185, 129, 0.12)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <MapPin size={22} color="var(--accent-emerald)" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-dim)', fontWeight: 600 }}>Institution</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                      Mount Zion College of Engineering and Technology
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Download Box */}
            <div
              className="glass-card"
              style={{
                padding: '28px',
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(6, 182, 212, 0.1) 100%)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <FileText size={20} color="var(--accent-cyan)" />
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a' }}>📄 Resume</h4>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Want to know more about my academic & practical background?
                </p>
              </div>

              <a
                href="/resume.pdf"
                download="S_Ahamed_Aashiq_Resume.pdf"
                className="btn btn-primary"
                style={{ padding: '10px 22px', fontSize: '0.9rem' }}
              >
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Send Message Form */}
          <div className="glass-card" style={{ padding: '36px' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              Send Me a Message
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '24px' }}>
              Fill out the form below to drop a quick message directly to my inbox.
            </p>

            {formSubmitted ? (
              <div
                style={{
                  padding: '24px',
                  borderRadius: '14px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: 'var(--accent-emerald)',
                  textAlign: 'center',
                }}
              >
                <Check size={40} style={{ margin: '0 auto 12px auto' }} />
                <h4 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Message Sent Successfully!</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginTop: '6px' }}>
                  Thank you, S. Ahamed Aashiq will respond to your query shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-main)' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--glass-border)',
                      color: '#ffffff',
                      fontSize: '0.95rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-main)' }}>
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--glass-border)',
                      color: '#ffffff',
                      fontSize: '0.95rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-main)' }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Software Project Inquiry"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--glass-border)',
                      color: '#ffffff',
                      fontSize: '0.95rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: 'var(--text-main)' }}>
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Ahamed, I would like to discuss..."
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid var(--glass-border)',
                      color: '#ffffff',
                      fontSize: '0.95rem',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '6px' }}>
                  <Send size={18} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
