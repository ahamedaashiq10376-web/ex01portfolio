import React, { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  FileText,
  Send,
  Copy,
  Check,
  User,
  MapPin,
  Briefcase,
  AlertCircle,
} from 'lucide-react';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const INITIAL_CONTACT_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const INITIAL_HIRE_FORM = {
  recruiterName: '',
  companyName: '',
  email: '',
  jobRole: '',
  message: '',
};

const Contact = () => {
  const [copiedField, setCopiedField] = useState(null);
  const [inquiryMode, setInquiryMode] = useState('contact'); // 'contact' | 'hire'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  const [formData, setFormData] = useState(INITIAL_CONTACT_FORM);
  const [hireData, setHireData] = useState(INITIAL_HIRE_FORM);

  const contactDetails = {
    name: 'S. Ahamed Aashiq',
    phoneHref: '+916381038456',
    phoneDisplay: '+91 63810 38456',
    email: 'ahamedaashiq10376@mountzion.ac.in',
    location: 'Mount Zion College of Engineering and Technology, Tamil Nadu, India',
  };

  useEffect(() => {
    const handleModeEvent = (event) => {
      const nextMode = event?.detail === 'hire' ? 'hire' : 'contact';
      setInquiryMode(nextMode);
      setFormSubmitted(false);
      setSubmitError('');
    };

    window.addEventListener('portfolio:inquiry-mode', handleModeEvent);
    return () => window.removeEventListener('portfolio:inquiry-mode', handleModeEvent);
  }, []);

  const switchMode = (nextMode) => {
    setInquiryMode(nextMode);
    setFormSubmitted(false);
    setSubmitError('');
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedField(type);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError('');
    const isHire = inquiryMode === 'hire';

    if (isHire) {
      if (!hireData.recruiterName || !hireData.companyName || !hireData.email || !hireData.jobRole || !hireData.message) {
        setSubmitError('Please fill in all required hiring enquiry fields.');
        return;
      }
    } else if (!formData.name || !formData.email || !formData.message) {
      setSubmitError('Please fill in your name, email address, and message.');
      return;
    }

    setIsSubmitting(true);

    try {
      const endpoint = isHire ? `${API_BASE_URL}/api/hire` : `${API_BASE_URL}/api/contact`;
      const payload = isHire ? hireData : formData;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to submit your request right now. Please try again.');
      }

      setSubmitMessage(
        result.message ||
          (isHire
            ? 'Thank you! Your hiring enquiry has been submitted successfully.'
            : 'Thank you! Your message has been received and saved successfully.')
      );
      setFormSubmitted(true);

      if (isHire) {
        setHireData(INITIAL_HIRE_FORM);
      } else {
        setFormData(INITIAL_CONTACT_FORM);
      }

      setTimeout(() => {
        setFormSubmitted(false);
        setSubmitMessage('');
      }, 5000);
    } catch (error) {
      setSubmitError(error.message || 'Network error while connecting to the server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isHireMode = inquiryMode === 'hire';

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
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '24px', color: '#ffffff' }}>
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
                      background: 'rgba(0, 212, 255, 0.12)',
                      border: '1px solid rgba(0, 212, 255, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <User size={22} color="#00d4ff" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-dim)', fontWeight: 600 }}>Full Name</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff' }}>{contactDetails.name}</div>
                  </div>
                </div>

                {/* Phone */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <a
                      href={`tel:${contactDetails.phoneHref}`}
                      aria-label={`Call ${contactDetails.phoneDisplay}`}
                      className="contact-icon-link"
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        background: 'rgba(0, 212, 255, 0.12)',
                        border: '1px solid rgba(0, 212, 255, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Phone size={22} color="#00d4ff" />
                    </a>
                    <div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--text-dim)', fontWeight: 600 }}>Phone Number</div>
                      <a
                        href={`tel:${contactDetails.phoneHref}`}
                        className="contact-tel-link"
                        style={{ fontSize: '1.05rem', fontWeight: 700 }}
                        aria-label={`Call ${contactDetails.phoneDisplay}`}
                      >
                        {contactDetails.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(contactDetails.phoneHref, 'phone')}
                    style={{
                      background: 'rgba(15, 23, 42, 0.7)',
                      border: '1px solid rgba(0, 212, 255, 0.25)',
                      color: '#cbd5e1',
                      padding: '8px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                    title="Copy Phone Number"
                    aria-label="Copy Phone Number"
                  >
                    {copiedField === 'phone' ? <Check size={18} color="#00d4ff" /> : <Copy size={18} />}
                  </button>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <a
                      href={`mailto:${contactDetails.email}`}
                      aria-label={`Email ${contactDetails.email}`}
                      className="contact-icon-link contact-icon-link-red"
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        background: 'rgba(255, 26, 60, 0.12)',
                        border: '1px solid rgba(255, 26, 60, 0.32)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Mail size={22} color="#ff2a4b" />
                    </a>
                    <div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--text-dim)', fontWeight: 600 }}>Email Address</div>
                      <a
                        href={`mailto:${contactDetails.email}`}
                        className="contact-mail-link"
                        style={{ fontSize: '0.95rem', fontWeight: 700, wordBreak: 'break-all' }}
                      >
                        {contactDetails.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(contactDetails.email, 'email')}
                    style={{
                      background: 'rgba(15, 23, 42, 0.7)',
                      border: '1px solid rgba(255, 26, 60, 0.28)',
                      color: '#cbd5e1',
                      padding: '8px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                    title="Copy Email"
                    aria-label="Copy Email Address"
                  >
                    {copiedField === 'email' ? <Check size={18} color="#00d4ff" /> : <Copy size={18} />}
                  </button>
                </div>

                {/* Institution Location */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: 'rgba(0, 212, 255, 0.12)',
                      border: '1px solid rgba(0, 212, 255, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={22} color="#00d4ff" />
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
                background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.12) 0%, rgba(7, 11, 24, 0.88) 50%, rgba(255, 26, 60, 0.12) 100%)',
                border: '1px solid rgba(0, 212, 255, 0.28)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <FileText size={20} color="#00d4ff" />
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff' }}>📄 Resume</h4>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Want to know more about my academic &amp; practical background?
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

          {/* Right Column: Send Message / Hire Me Form */}
          <div className="glass-card" style={{ padding: '36px' }}>
            {/* Mode Switcher Tabs */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '10px',
                padding: '6px',
                borderRadius: '12px',
                background: 'rgba(2, 6, 18, 0.85)',
                border: '1px solid rgba(0, 212, 255, 0.2)',
                marginBottom: '22px',
              }}
            >
              <button
                type="button"
                onClick={() => switchMode('contact')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '10px 14px',
                  borderRadius: '9px',
                  border: !isHireMode ? '1px solid rgba(0, 212, 255, 0.5)' : '1px solid transparent',
                  background: !isHireMode ? 'rgba(0, 212, 255, 0.14)' : 'transparent',
                  color: !isHireMode ? '#7ee8ff' : '#94a3b8',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <Mail size={16} />
                <span>General Contact</span>
              </button>

              <button
                type="button"
                onClick={() => switchMode('hire')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '10px 14px',
                  borderRadius: '9px',
                  border: isHireMode ? '1px solid rgba(255, 26, 60, 0.55)' : '1px solid transparent',
                  background: isHireMode ? 'rgba(255, 26, 60, 0.16)' : 'transparent',
                  color: isHireMode ? '#ff8ca0' : '#94a3b8',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <Briefcase size={16} />
                <span>Hire Me Enquiry</span>
              </button>
            </div>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '8px', color: '#ffffff' }}>
              {isHireMode ? 'Hiring & Recruitment Enquiry' : 'Send Me a Message'}
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '24px' }}>
              {isHireMode
                ? 'Looking to hire for a software engineering role or internship? Share your opportunity details below.'
                : 'Fill out the form below to drop a quick message directly to my inbox.'}
            </p>

            {submitError && (
              <div
                role="alert"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  background: 'rgba(255, 26, 60, 0.14)',
                  border: '1px solid rgba(255, 26, 60, 0.42)',
                  color: '#fda4af',
                  fontSize: '0.9rem',
                  marginBottom: '18px',
                }}
              >
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>{submitError}</span>
              </div>
            )}

            {formSubmitted ? (
              <div
                style={{
                  padding: '24px',
                  borderRadius: '14px',
                  background: 'rgba(0, 212, 255, 0.12)',
                  border: '1px solid rgba(0, 212, 255, 0.35)',
                  color: '#7ee8ff',
                  textAlign: 'center',
                }}
              >
                <Check size={40} style={{ margin: '0 auto 12px auto' }} />
                <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff' }}>
                  {isHireMode ? 'Hiring Enquiry Submitted!' : 'Message Sent Successfully!'}
                </h4>
                <p style={{ fontSize: '0.9rem', color: '#e2e8f0', marginTop: '6px' }}>
                  {submitMessage || 'Thank you, S. Ahamed Aashiq will respond to your query shortly.'}
                </p>
              </div>
            ) : isHireMode ? (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: '#e2e8f0' }}>
                    Recruiter Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={hireData.recruiterName}
                    onChange={(e) => setHireData({ ...hireData, recruiterName: e.target.value })}
                    placeholder="Alex Morgan"
                    className="cyber-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: '#e2e8f0' }}>
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={hireData.companyName}
                    onChange={(e) => setHireData({ ...hireData, companyName: e.target.value })}
                    placeholder="TechCorp Solutions"
                    className="cyber-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: '#e2e8f0' }}>
                    Work Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={hireData.email}
                    onChange={(e) => setHireData({ ...hireData, email: e.target.value })}
                    placeholder="recruiter@company.com"
                    className="cyber-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: '#e2e8f0' }}>
                    Job Role *
                  </label>
                  <input
                    type="text"
                    required
                    value={hireData.jobRole}
                    onChange={(e) => setHireData({ ...hireData, jobRole: e.target.value })}
                    placeholder="Full Stack Developer / Software Engineer"
                    className="cyber-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: '#e2e8f0' }}>
                    Enquiry Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={hireData.message}
                    onChange={(e) => setHireData({ ...hireData, message: e.target.value })}
                    placeholder="Share role details, interview timeline, or project scope..."
                    className="cyber-input"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '6px', opacity: isSubmitting ? 0.7 : 1 }}
                >
                  <Briefcase size={18} />
                  <span>{isSubmitting ? 'Submitting Enquiry...' : 'Submit Hiring Enquiry'}</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: '#e2e8f0' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="cyber-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: '#e2e8f0' }}>
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="cyber-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: '#e2e8f0' }}>
                    Subject
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Software Project Inquiry"
                    className="cyber-input"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '6px', color: '#e2e8f0' }}>
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Ahamed, I would like to discuss..."
                    className="cyber-input"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '6px', opacity: isSubmitting ? 0.7 : 1 }}
                >
                  <Send size={18} />
                  <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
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
