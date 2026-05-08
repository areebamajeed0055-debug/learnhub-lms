import React from 'react';

const About = () => {
  const s = {
    page: { minHeight: '100vh', background: '#0f0f13', color: '#e2e8f0', fontFamily: "'Inter', sans-serif", padding: '60px 80px' },
    hero: { textAlign: 'center', marginBottom: '64px' },
    tag: { display: 'inline-block', background: 'rgba(168,85,247,0.15)', color: '#a855f7', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', border: '1px solid rgba(168,85,247,0.3)', marginBottom: '20px' },
    title: { fontSize: '42px', fontWeight: '800', color: '#ffffff', marginBottom: '16px' },
    subtitle: { fontSize: '16px', color: '#64748b', maxWidth: '560px', margin: '0 auto', lineHeight: '1.7' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '60px' },
    card: { background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '16px', padding: '32px' },
    iconBox: { width: '48px', height: '48px', background: 'rgba(168,85,247,0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' },
    cardTitle: { fontSize: '18px', fontWeight: '600', color: '#ffffff', marginBottom: '10px' },
    cardText: { fontSize: '14px', color: '#64748b', lineHeight: '1.7' },
    teamSection: { marginTop: '20px' },
    sectionTitle: { fontSize: '28px', fontWeight: '700', color: '#ffffff', textAlign: 'center', marginBottom: '12px' },
    sectionSub: { fontSize: '14px', color: '#64748b', textAlign: 'center', marginBottom: '40px' },
    techGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' },
    techCard: (color) => ({ background: '#1a1a24', border: `1px solid ${color}22`, borderRadius: '12px', padding: '20px', textAlign: 'center' }),
    techName: { fontSize: '15px', fontWeight: '600', color: '#ffffff', marginBottom: '4px' },
    techRole: (color) => ({ fontSize: '12px', color: color }),
    divider: { height: '1px', background: '#ffffff0a', margin: '60px 0' },
  };

  const SVGIcon = ({ d }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );

  const cards = [
    { icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', title: 'Our Mission', text: 'To empower learners worldwide with accessible, high-quality education through cutting-edge technology and expert instruction.' },
    { icon: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', title: 'Our Vision', text: 'A world where anyone, anywhere can access the education they need to succeed in their career and life goals.' },
    { icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75', title: 'Our Community', text: 'Join thousands of students and instructors building skills, sharing knowledge, and growing together on LearnHub.' },
  ];

  const techs = [
    { name: 'React JS', role: 'Frontend', color: '#3b82f6' },
    { name: 'Node.js', role: 'Backend', color: '#10b981' },
    { name: 'Express', role: 'API Layer', color: '#f59e0b' },
    { name: 'MongoDB', role: 'Database', color: '#10b981' },
    { name: 'JWT', role: 'Auth', color: '#a855f7' },
    { name: 'Bcrypt', role: 'Security', color: '#ef4444' },
  ];

  return (
    <div style={s.page}>
      {/* Hero */}
      <div style={s.hero}>
        <span style={s.tag}>About LearnHub</span>
        <h1 style={s.title}>Built for Learners,<br />by Developers</h1>
        <p style={s.subtitle}>
          LearnHub is a full-stack MERN Learning Management System designed to connect
          students with expert instructors in a secure, role-based environment.
        </p>
      </div>

      {/* Cards */}
      <div style={s.grid}>
        {cards.map((card, i) => (
          <div key={i} style={s.card}>
            <div style={s.iconBox}>
              <SVGIcon d={card.icon} />
            </div>
            <div style={s.cardTitle}>{card.title}</div>
            <div style={s.cardText}>{card.text}</div>
          </div>
        ))}
      </div>

      <div style={s.divider} />

      {/* Tech Stack */}
      <div style={s.teamSection}>
        <div style={s.sectionTitle}>Technology Stack</div>
        <div style={s.sectionSub}>Built with modern, industry-standard technologies</div>
        <div style={s.techGrid}>
          {techs.map((tech, i) => (
            <div key={i} style={s.techCard(tech.color)}>
              <div style={s.techName}>{tech.name}</div>
              <div style={s.techRole(tech.color)}>{tech.role}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={s.divider} />

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
        {[
          { value: '500+', label: 'Students', color: '#a855f7' },
          { value: '50+', label: 'Courses', color: '#3b82f6' },
          { value: '20+', label: 'Instructors', color: '#10b981' },
          { value: '98%', label: 'Satisfaction Rate', color: '#f59e0b' },
        ].map((stat, i) => (
          <div key={i} style={{ background: '#1a1a24', border: `1px solid ${stat.color}22`, borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: '800', color: stat.color, marginBottom: '8px' }}>{stat.value}</div>
            <div style={{ fontSize: '13px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;