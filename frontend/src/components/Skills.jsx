import React from 'react';
import { Code, Terminal, Cpu, Database, Layers, CheckCircle2 } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Programming Languages',
      icon: <Terminal size={22} color="#00d4ff" />,
      accentBg: 'rgba(0, 212, 255, 0.14)',
      accentBorder: 'rgba(0, 212, 255, 0.3)',
      skills: [
        { name: 'Java', level: 90, desc: 'OOP, Core Java, Data Structures' },
        { name: 'Python', level: 85, desc: 'Scripting, Automation, Algorithms' },
        { name: 'C', level: 80, desc: 'Memory Management, Procedural Logic' },
      ],
    },
    {
      category: 'Web Technologies',
      icon: <Code size={22} color="#ff2a4b" />,
      accentBg: 'rgba(255, 26, 60, 0.14)',
      accentBorder: 'rgba(255, 26, 60, 0.3)',
      skills: [
        { name: 'HTML', level: 95, desc: 'Semantic Markup, Accessibility, SEO' },
        { name: 'CSS', level: 90, desc: 'Flexbox, Grid, Glassmorphism, Animations' },
        { name: 'JavaScript', level: 88, desc: 'ES6+, Async/Await, DOM, APIs' },
      ],
    },
    {
      category: 'Frameworks & Backend',
      icon: <Layers size={22} color="#00d4ff" />,
      accentBg: 'rgba(0, 212, 255, 0.14)',
      accentBorder: 'rgba(0, 212, 255, 0.3)',
      skills: [
        { name: 'React.js', level: 88, desc: 'Hooks, Component State, Modern UI' },
        { name: 'Node.js', level: 82, desc: 'REST APIs, Express, Backend Services' },
      ],
    },
    {
      category: 'Database',
      icon: <Database size={22} color="#ff2a4b" />,
      accentBg: 'rgba(255, 26, 60, 0.14)',
      accentBorder: 'rgba(255, 26, 60, 0.3)',
      skills: [
        { name: 'MongoDB', level: 85, desc: 'NoSQL Schemas, Aggregation, Atlas' },
        { name: 'SQL', level: 82, desc: 'Relational Design, Queries, Joins' },
      ],
    },
  ];

  return (
    <section id="skills" style={{ position: 'relative' }}>
      <div className="section-container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Cpu size={16} />
            <span>Technical Expertise</span>
          </div>
          <h2 className="section-title">
            My Tech <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            Languages, frameworks, and database technologies I utilize to build modern software solutions.
          </p>
        </div>

        {/* Skill Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '24px',
          }}
        >
          {skillCategories.map((cat, index) => (
            <div
              key={index}
              className="glass-card"
              style={{
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              {/* Category Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid rgba(0, 212, 255, 0.14)',
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: cat.accentBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: `1px solid ${cat.accentBorder}`,
                  }}
                >
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff' }}>{cat.category}</h3>
              </div>

              {/* Skill Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.95rem', color: '#f8fafc', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <CheckCircle2 size={15} color="#00d4ff" />
                        {skill.name}
                      </span>
                      <span style={{ fontSize: '0.8125rem', color: '#7ee8ff', fontWeight: 600 }}>
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div
                      style={{
                        width: '100%',
                        height: '6px',
                        borderRadius: '9999px',
                        background: 'rgba(255, 255, 255, 0.08)',
                        overflow: 'hidden',
                        marginBottom: '5px',
                      }}
                    >
                      <div
                        style={{
                          width: `${skill.level}%`,
                          height: '100%',
                          background: 'linear-gradient(90deg, #00d4ff 0%, #ff1a3c 100%)',
                          boxShadow: '0 0 10px rgba(0, 212, 255, 0.45)',
                          borderRadius: '9999px',
                          transition: 'width 1s ease-in-out',
                        }}
                      />
                    </div>

                    <div style={{ fontSize: '0.78125rem', color: 'var(--text-muted)' }}>
                      {skill.desc}
                    </div>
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

export default Skills;
