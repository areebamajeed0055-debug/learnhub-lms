import React, { useState, useEffect } from 'react';
import { getProfile } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await getProfile();
        setProfile(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const s = {
    page: { minHeight: '100vh', background: '#0f0f13', color: '#e2e8f0', fontFamily: "'Inter', sans-serif", padding: '40px' },
    header: { marginBottom: '36px' },
    title: { fontSize: '26px', fontWeight: '700', color: '#ffffff', margin: '0 0 6px' },
    subtitle: { fontSize: '14px', color: '#64748b' },
    grid: { display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px', alignItems: 'start' },
    card: { background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '16px', padding: '32px' },
    avatarWrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '28px' },
    avatar: {
      width: '90px', height: '90px', borderRadius: '50%',
      background: 'linear-gradient(135deg, #a855f7, #7c3aed)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '36px', fontWeight: '700', color: '#fff', marginBottom: '16px',
    },
    name: { fontSize: '20px', fontWeight: '700', color: '#ffffff', marginBottom: '6px', textAlign: 'center' },
    email: { fontSize: '14px', color: '#64748b', textAlign: 'center', marginBottom: '12px' },
    roleBadge: { background: 'rgba(168,85,247,0.15)', color: '#a855f7', border: '1px solid rgba(168,85,247,0.3)', padding: '4px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: '500' },
    divider: { height: '1px', background: '#ffffff0a', margin: '24px 0' },
    infoRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #ffffff06' },
    infoLabel: { fontSize: '13px', color: '#64748b' },
    infoValue: { fontSize: '14px', color: '#e2e8f0', fontWeight: '500' },
    sectionTitle: { fontSize: '16px', fontWeight: '600', color: '#ffffff', marginBottom: '20px' },
    statGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' },
    statCard: (color) => ({
      background: '#0f0f13', border: `1px solid ${color}22`,
      borderRadius: '12px', padding: '20px', textAlign: 'center',
    }),
    statVal: (color) => ({ fontSize: '28px', fontWeight: '700', color: color, marginBottom: '4px' }),
    statLab: { fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' },
    topBar: (color) => ({ height: '3px', background: color, borderRadius: '2px', marginBottom: '12px' }),
    infoCard: { background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '16px', padding: '28px', marginBottom: '20px' },
    spinner: { width: '40px', height: '40px', border: '3px solid #1a1a24', borderTop: '3px solid #a855f7', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '100px auto' },
  };

  if (loading) return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={s.spinner} />
    </div>
  );

  const joinDate = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'N/A';

  return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      <div style={s.header}>
        <h2 style={s.title}>My Profile</h2>
        <p style={s.subtitle}>Manage your account information</p>
      </div>

      <div style={s.grid}>
        {/* Left — Avatar Card */}
        <div style={s.card}>
          <div style={s.avatarWrap}>
            <div style={s.avatar}>
              {profile?.name?.charAt(0).toUpperCase()}
            </div>
            <div style={s.name}>{profile?.name}</div>
            <div style={s.email}>{profile?.email}</div>
            <span style={s.roleBadge}>{profile?.role}</span>
          </div>

          <div style={s.divider} />

          <div style={s.sectionTitle}>Account Details</div>
          {[
            { label: 'Full Name', value: profile?.name },
            { label: 'Email', value: profile?.email },
            { label: 'Role', value: profile?.role?.charAt(0).toUpperCase() + profile?.role?.slice(1) },
            { label: 'Member Since', value: joinDate },
            { label: 'Account Status', value: 'Active' },
          ].map((item, i) => (
            <div key={i} style={s.infoRow}>
              <span style={s.infoLabel}>{item.label}</span>
              <span style={{ ...s.infoValue, color: item.label === 'Account Status' ? '#10b981' : '#e2e8f0' }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Right — Stats + Info */}
        <div>
          {/* Stats */}
          <div style={s.infoCard}>
            <div style={s.sectionTitle}>Learning Overview</div>
            <div style={s.statGrid}>
              {[
                { label: 'Enrolled', value: '—', color: '#a855f7' },
                { label: 'Completed', value: '—', color: '#10b981' },
                { label: 'In Progress', value: '—', color: '#f59e0b' },
                { label: 'Certificates', value: '0', color: '#3b82f6' },
              ].map((st, i) => (
                <div key={i} style={s.statCard(st.color)}>
                  <div style={s.topBar(st.color)} />
                  <div style={s.statVal(st.color)}>{st.value}</div>
                  <div style={s.statLab}>{st.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Security Info */}
          <div style={s.infoCard}>
            <div style={s.sectionTitle}>Security & Access</div>
            {[
              { label: 'Password', value: '••••••••••', icon: '🔐' },
              { label: 'Authentication', value: 'JWT Token Based', icon: '🛡️' },
              { label: 'Encryption', value: 'Bcrypt Hashed', icon: '🔒' },
              { label: 'Access Level', value: profile?.role === 'student' ? 'Standard' : 'Elevated', icon: '⚡' },
            ].map((item, i) => (
              <div key={i} style={{ ...s.infoRow, borderBottom: i < 3 ? '1px solid #ffffff06' : 'none' }}>
                <span style={s.infoLabel}>{item.label}</span>
                <span style={s.infoValue}>{item.value}</span>
              </div>
            ))}
          </div>

          {/* Platform Info */}
          <div style={{ ...s.infoCard, marginBottom: 0 }}>
            <div style={s.sectionTitle}>Platform Information</div>
            {[
              { label: 'Platform', value: 'LearnHub LMS' },
              { label: 'Stack', value: 'MERN (MongoDB, Express, React, Node)' },
              { label: 'Version', value: '1.0.0' },
            ].map((item, i) => (
              <div key={i} style={{ ...s.infoRow, borderBottom: i < 2 ? '1px solid #ffffff06' : 'none' }}>
                <span style={s.infoLabel}>{item.label}</span>
                <span style={{ ...s.infoValue, color: '#a855f7' }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;