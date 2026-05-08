import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [toast, setToast] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    // Welcome toast
    setTimeout(() => {
      setToast({ msg: 'Welcome to LearnHub LMS!', type: 'info' });
      setTimeout(() => setToast(null), 3500);
    }, 1200);
  }, []);

  const features = [
    { icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', title: 'Expert Instructors', text: 'Learn from industry professionals with years of real-world experience.' },
    { icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', title: 'Secure Platform', text: 'JWT authentication with role-based access control keeps your data safe.' },
    { icon: 'M18 20V10M12 20V4M6 20v-6', title: 'Track Progress', text: 'Monitor your learning journey with detailed progress tracking.' },
    { icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75', title: 'Community', text: 'Join a growing community of learners and instructors building skills together.' },
  ];

  const stats = [
    { value: '500+', label: 'Students', color: '#a855f7' },
    { value: '50+', label: 'Courses', color: '#3b82f6' },
    { value: '20+', label: 'Instructors', color: '#10b981' },
    { value: '98%', label: 'Satisfaction', color: '#f59e0b' },
  ];

  return (
    <div style={{ background: '#0f0f13', minHeight: '100vh', color: '#e2e8f0', fontFamily: "'Inter', sans-serif", overflowX: 'hidden' }}>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes slideIn { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }
        @keyframes toastIn { from { opacity:0; transform:translateY(-20px); } to { opacity:1; transform:translateY(0); } }
        .feat-card { background:#1a1a24; border:1px solid #ffffff0a; border-radius:16px; padding:28px; transition:all 0.3s ease; cursor:default; }
        .feat-card:hover { transform:translateY(-8px); border-color:rgba(168,85,247,0.5); box-shadow:0 20px 50px rgba(168,85,247,0.2); }
        .stat-card { background:#1a1a24; border-radius:16px; padding:28px; text-align:center; transition:all 0.3s; }
        .stat-card:hover { transform:scale(1.05); }
        .primary-btn { background:linear-gradient(135deg,#a855f7,#7c3aed); color:#fff; padding:14px 32px; border-radius:10px; text-decoration:none; font-size:15px; font-weight:600; display:inline-block; transition:all 0.3s; }
        .primary-btn:hover { transform:translateY(-2px); box-shadow:0 10px 30px rgba(168,85,247,0.4); }
        .secondary-btn { background:transparent; color:#e2e8f0; padding:14px 32px; border-radius:10px; text-decoration:none; font-size:15px; font-weight:600; border:1px solid #ffffff1a; display:inline-block; transition:all 0.3s; }
        .secondary-btn:hover { border-color:#a855f7; color:#a855f7; }
        @media (max-width:768px) {
          .hero-grid { flex-direction:column !important; padding:50px 20px !important; }
          .hero-right { display:none !important; }
          .hero-h1 { font-size:36px !important; }
          .hero-sub { font-size:15px !important; }
          .features-section { padding:50px 20px !important; }
          .feat-grid { grid-template-columns:1fr !important; }
          .stats-grid { grid-template-columns:1fr 1fr !important; }
          .cta-section { padding:50px 20px !important; }
          .cta-title { font-size:26px !important; }
          .btn-row { flex-direction:column !important; align-items:flex-start !important; }
        }
      `}</style>

      {/* Toast */}
      {toast && (
        <div style={{ position:'fixed', top:'80px', right:'20px', background:'#1a1a24', border:'1px solid #a855f733', borderRadius:'12px', padding:'14px 20px', zIndex:9999, boxShadow:'0 10px 40px rgba(0,0,0,0.4)', animation:'toastIn 0.4s ease', display:'flex', alignItems:'center', gap:'12px', maxWidth:'320px' }}>
          <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#a855f7', flexShrink:0 }} />
          <span style={{ fontSize:'14px', color:'#e2e8f0' }}>{toast.msg}</span>
          <button onClick={() => setToast(null)} style={{ background:'none', border:'none', color:'#64748b', cursor:'pointer', fontSize:'18px', marginLeft:'auto', lineHeight:1 }}>×</button>
        </div>
      )}

      {/* Hero */}
      <div style={{ borderBottom:'1px solid #ffffff0a' }}>
        <div className="hero-grid" style={{ maxWidth:'1200px', margin:'0 auto', padding:'80px 40px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'60px', animation: visible ? 'fadeUp 0.7s ease forwards' : 'none' }}>
          <div style={{ flex:1 }}>
            <span style={{ display:'inline-block', background:'rgba(168,85,247,0.15)', color:'#a855f7', padding:'6px 16px', borderRadius:'20px', fontSize:'13px', fontWeight:'500', border:'1px solid rgba(168,85,247,0.3)', marginBottom:'24px' }}>
              Full Stack MERN Platform
            </span>
            <h1 className="hero-h1" style={{ fontSize:'54px', fontWeight:'800', lineHeight:'1.1', color:'#ffffff', margin:'0 0 20px' }}>
              Learn Without<br />
              <span style={{ color:'#a855f7' }}>Limits</span>
            </h1>
            <p className="hero-sub" style={{ fontSize:'17px', color:'#64748b', lineHeight:'1.8', marginBottom:'40px', maxWidth:'480px' }}>
              Access high-quality courses taught by expert instructors. Build real skills for the real world.
            </p>
            <div className="btn-row" style={{ display:'flex', gap:'16px', flexWrap:'wrap' }}>
              <Link to="/courses" className="primary-btn">Browse Courses</Link>
              <Link to="/register" className="secondary-btn">Get Started Free</Link>
            </div>
          </div>

          <div className="hero-right" style={{ flex:1, display:'flex', justifyContent:'center', animation: visible ? 'slideIn 0.8s ease forwards' : 'none' }}>
            <div style={{ background:'#1a1a24', border:'1px solid #ffffff0a', borderRadius:'24px', padding:'28px', width:'320px' }}>
              <div style={{ fontSize:'13px', color:'#64748b', marginBottom:'16px', fontWeight:'500' }}>Platform Statistics</div>
              {[
                { label:'Active Courses', value:'50+', color:'#a855f7' },
                { label:'Expert Instructors', value:'20+', color:'#3b82f6' },
                { label:'Students Enrolled', value:'500+', color:'#10b981' },
              ].map((item, i) => (
                <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', background:'#0f0f13', padding:'12px 16px', borderRadius:'10px', marginBottom:'8px' }}>
                  <span style={{ fontSize:'14px', color:'#94a3b8' }}>{item.label}</span>
                  <span style={{ fontSize:'18px', fontWeight:'700', color:item.color }}>{item.value}</span>
                </div>
              ))}
              <div style={{ display:'flex', gap:'12px', marginTop:'16px' }}>
                {[{ num:'98%', lab:'Satisfaction' }, { num:'24/7', lab:'Access' }].map((s, i) => (
                  <div key={i} style={{ flex:1, background:'#0f0f13', borderRadius:'10px', padding:'14px', textAlign:'center' }}>
                    <div style={{ fontSize:'22px', fontWeight:'700', color:'#a855f7' }}>{s.num}</div>
                    <div style={{ fontSize:'11px', color:'#64748b', marginTop:'4px' }}>{s.lab}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="features-section" style={{ maxWidth:'1200px', margin:'0 auto', padding:'70px 40px' }}>
        <h2 style={{ fontSize:'34px', fontWeight:'700', color:'#ffffff', textAlign:'center', marginBottom:'12px' }}>Why Choose LearnHub?</h2>
        <p style={{ color:'#64748b', textAlign:'center', marginBottom:'48px', fontSize:'16px' }}>Everything you need to learn, teach, and grow</p>
        <div className="feat-grid" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))', gap:'20px' }}>
          {features.map((f, i) => (
            <div key={i} className="feat-card">
              <div style={{ width:'48px', height:'48px', background:'rgba(168,85,247,0.15)', borderRadius:'12px', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'16px' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={f.icon} />
                </svg>
              </div>
              <div style={{ fontSize:'17px', fontWeight:'600', color:'#ffffff', marginBottom:'8px' }}>{f.title}</div>
              <div style={{ fontSize:'14px', color:'#64748b', lineHeight:'1.7' }}>{f.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ background:'#1a1a24', borderTop:'1px solid #ffffff0a', borderBottom:'1px solid #ffffff0a', padding:'50px 40px' }}>
        <div className="stats-grid" style={{ maxWidth:'900px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'16px' }}>
          {stats.map((s, i) => (
            <div key={i} className="stat-card" style={{ border:`1px solid ${s.color}22` }}>
              <div style={{ fontSize:'36px', fontWeight:'800', color:s.color, marginBottom:'8px' }}>{s.value}</div>
              <div style={{ fontSize:'13px', color:'#64748b', textTransform:'uppercase', letterSpacing:'0.5px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section" style={{ padding:'80px 40px', textAlign:'center' }}>
        <h2 className="cta-title" style={{ fontSize:'36px', fontWeight:'700', color:'#ffffff', marginBottom:'16px' }}>Ready to Start Learning?</h2>
        <p style={{ color:'#64748b', marginBottom:'36px', fontSize:'16px' }}>Join thousands of students already on LearnHub</p>
        <Link to="/register" className="primary-btn">Create Free Account</Link>
      </div>
    </div>
  );
};

export default Home;