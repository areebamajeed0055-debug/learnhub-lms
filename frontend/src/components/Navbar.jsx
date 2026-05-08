import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AppNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin/dashboard';
    if (user.role === 'instructor') return '/instructor/dashboard';
    return '/student/dashboard';
  };

  const navLinks = [['Home', '/'], ['Courses', '/courses'], ['About', '/about']];

  return (
    <>
      <style>{`
        .nl { color:#94a3b8; text-decoration:none; padding:8px 16px; border-radius:8px; font-size:14px; font-weight:500; display:block; transition:all 0.2s; }
        .nl:hover,.nl.act { color:#ffffff; background:#ffffff0a; }
        .nl.act { color:#a855f7; background:#a855f711; }
        .di { display:block; padding:10px 14px; color:#cbd5e1; text-decoration:none; border-radius:8px; font-size:14px; cursor:pointer; border:none; background:none; width:100%; text-align:left; transition:background 0.2s; font-family:inherit; }
        .di:hover { background:#ffffff0a; }
        .rBtn { background:linear-gradient(135deg,#a855f7,#7c3aed); color:#fff; text-decoration:none; padding:9px 20px; border-radius:8px; font-size:14px; font-weight:600; transition:opacity 0.2s; }
        .rBtn:hover { opacity:0.85; }
        .lBtn { color:#94a3b8; text-decoration:none; padding:8px 16px; border-radius:8px; font-size:14px; transition:all 0.2s; }
        .lBtn:hover { color:#fff; background:#ffffff0a; }
      `}</style>

      <nav style={{ background: '#0f0f13', borderBottom: '1px solid #ffffff0a', padding: '0 24px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 1000 }}>

        {/* Logo */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none"
          }}
        >
          <img
            src="/logo.png"
            alt="LearnHub Logo"
            style={{ width: "35px", height: "35px", objectFit: "contain" }}
          />
          <span style={{ fontSize: "20px", fontWeight: "700", color: "#ffffff" }}>
            LearnHub
          </span>
        </Link>

        {/* Desktop Links */}
        {!isMobile && (
          <ul style={{ display: 'flex', alignItems: 'center', gap: '4px', listStyle: 'none', margin: 0, padding: 0 }}>
            {navLinks.map(([label, path]) => (
              <li key={label}>
                <Link to={path} className={`nl${location.pathname === path ? ' act' : ''}`}>{label}</Link>
              </li>
            ))}
          </ul>
        )}

        {/* Desktop Right */}
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {user ? (
              <div style={{ position: 'relative' }}>
                <button onClick={() => setDropdownOpen(!dropdownOpen)}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '10px', padding: '6px 14px', cursor: 'pointer', color: '#e2e8f0', fontSize: '14px', fontFamily: 'inherit' }}>
                  <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'linear-gradient(135deg,#a855f7,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '700', fontSize: '13px' }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span>{user.name}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                {dropdownOpen && (
                  <div style={{ position: 'absolute', top: '52px', right: 0, background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '12px', padding: '8px', minWidth: '190px', zIndex: 999, boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                    <div style={{ padding: '10px 14px 8px', borderBottom: '1px solid #ffffff0a', marginBottom: '4px' }}>
                      <div style={{ fontSize: '13px', fontWeight: '600', color: '#ffffff' }}>{user.name}</div>
                      <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>{user.email}</div>
                    </div>
                    <Link to={getDashboardLink()} className="di" onClick={() => setDropdownOpen(false)}>Dashboard</Link>
                    <div style={{ height: '1px', background: '#ffffff0a', margin: '4px 0' }} />
                    <button className="di" style={{ color: '#ef4444' }} onClick={handleLogout}>Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="lBtn">Login</Link>
                <Link to="/register" className="rBtn">Get Started</Link>
              </>
            )}
          </div>
        )}

        {/* Hamburger */}
        {isMobile && (
          <button onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <div style={{ width: '22px', height: '2px', background: '#fff', borderRadius: '2px', transition: 'all 0.3s', transform: mobileOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
            <div style={{ width: '22px', height: '2px', background: '#fff', borderRadius: '2px', transition: 'all 0.3s', opacity: mobileOpen ? 0 : 1 }} />
            <div style={{ width: '22px', height: '2px', background: '#fff', borderRadius: '2px', transition: 'all 0.3s', transform: mobileOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
          </button>
        )}
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMobile && mobileOpen && (
        <div style={{ background: '#1a1a24', borderBottom: '1px solid #ffffff0a', padding: '12px 16px', position: 'sticky', top: '64px', zIndex: 999 }}>
          {navLinks.map(([label, path]) => (
            <Link key={label} to={path} className={`nl${location.pathname === path ? ' act' : ''}`} style={{ marginBottom: '4px' }}>{label}</Link>
          ))}
          <div style={{ height: '1px', background: '#ffffff0a', margin: '10px 0' }} />
          {user ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 16px', marginBottom: '8px', background: '#0f0f13', borderRadius: '10px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg,#a855f7,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '700', fontSize: '16px', flexShrink: 0 }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ color: '#ffffff', fontWeight: '600', fontSize: '14px' }}>{user.name}</div>
                  <div style={{ color: '#a855f7', fontSize: '12px', textTransform: 'capitalize' }}>{user.role}</div>
                </div>
              </div>
              <Link to={getDashboardLink()} className="nl" style={{ marginBottom: '4px' }}>Dashboard</Link>
              <button onClick={handleLogout} style={{ background: '#ef444411', border: '1px solid #ef444433', cursor: 'pointer', color: '#ef4444', fontSize: '14px', fontWeight: '500', padding: '10px 16px', width: '100%', textAlign: 'left', borderRadius: '8px', fontFamily: 'inherit', marginTop: '4px' }}>
                Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Link to="/login" className="lBtn" style={{ textAlign: 'center', padding: '10px', border: '1px solid #ffffff0a', borderRadius: '8px' }}>Login</Link>
              <Link to="/register" className="rBtn" style={{ textAlign: 'center', padding: '10px' }}>Get Started</Link>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default AppNavbar;