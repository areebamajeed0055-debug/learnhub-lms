import React, { useState, useEffect } from 'react';
import { getAllUsers, deleteUser, getAnalytics, getAllCourses, deleteCourse } from '../../services/api';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('analytics');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, coursesRes, analyticsRes] = await Promise.all([getAllUsers(), getAllCourses(), getAnalytics()]);
      setUsers(usersRes.data);
      setCourses(coursesRes.data);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleDeleteUser = async (id) => {
    if (window.confirm('Delete this user?')) {
      try {
        await deleteUser(id);
        setMessage({ text: 'User deleted successfully', type: 'success' });
        fetchData();
      } catch (err) {
        setMessage({ text: err.response?.data?.message || 'Error', type: 'error' });
      }
    }
  };

  const handleDeleteCourse = async (id) => {
    if (window.confirm('Delete this course?')) {
      await deleteCourse(id);
      fetchData();
    }
  };

  const roleColor = { admin: '#ef4444', instructor: '#a855f7', student: '#3b82f6' };
  const p = isMobile ? '20px 16px' : '40px';

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f13', color: '#e2e8f0', fontFamily: "'Inter', sans-serif", padding: p }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } `}</style>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: isMobile ? '20px' : '26px', fontWeight: '700', color: '#ffffff', margin: 0 }}>Admin Dashboard</h2>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>Manage your LMS platform</p>
        </div>
        <span style={{ background: 'rgba(168,85,247,0.15)', color: '#a855f7', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', border: '1px solid rgba(168,85,247,0.3)' }}>Administrator</span>
      </div>

      {/* Alert */}
      {message.text && (
        <div style={{ background: message.type === 'success' ? '#10b98111' : '#ef444411', border: `1px solid ${message.type === 'success' ? '#10b98133' : '#ef444433'}`, color: message.type === 'success' ? '#10b981' : '#ef4444', padding: '12px 16px', borderRadius: '10px', fontSize: '14px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
          <span>{message.text}</span>
          <button onClick={() => setMessage({ text: '', type: '' })} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '18px' }}>×</button>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '24px', background: '#1a1a24', padding: '6px', borderRadius: '12px', width: 'fit-content', flexWrap: 'wrap' }}>
        {['analytics', 'users', 'courses'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            style={{ padding: isMobile ? '8px 14px' : '10px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: isMobile ? '13px' : '14px', fontWeight: '500', background: activeTab === tab ? '#a855f7' : 'transparent', color: activeTab === tab ? '#ffffff' : '#64748b', fontFamily: 'inherit', textTransform: 'capitalize' }}>
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ width: '40px', height: '40px', border: '3px solid #1a1a24', borderTop: '3px solid #a855f7', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '80px auto' }} />
      ) : (
        <>
          {/* Analytics */}
          {activeTab === 'analytics' && analytics && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(auto-fit, minmax(160px, 1fr))', gap: '14px', marginBottom: '24px' }}>
                {[
                  { label: 'Total Users', value: analytics.totalUsers, color: '#a855f7' },
                  { label: 'Students', value: analytics.totalStudents, color: '#3b82f6' },
                  { label: 'Instructors', value: analytics.totalInstructors, color: '#10b981' },
                  { label: 'Courses', value: analytics.totalCourses, color: '#f59e0b' },
                  { label: 'Enrollments', value: analytics.totalEnrollments, color: '#ef4444' },
                ].map((s, i) => (
                  <div key={i} style={{ background: '#1a1a24', border: `1px solid ${s.color}22`, borderRadius: '16px', padding: '20px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: s.color }} />
                    <div style={{ fontSize: '30px', fontWeight: '700', color: '#ffffff', margin: '8px 0 4px' }}>{s.value}</div>
                    <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: '#1a1a24', borderRadius: '16px', padding: '24px', border: '1px solid #ffffff0a' }}>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', marginBottom: '16px' }}>Platform Overview</div>
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '12px' }}>
                  {[
                    { label: 'Enrollment Rate', value: analytics.totalUsers > 0 ? `${Math.round((analytics.totalEnrollments / analytics.totalUsers) * 100)}%` : '0%' },
                    { label: 'Avg Courses per Instructor', value: analytics.totalInstructors > 0 ? (analytics.totalCourses / analytics.totalInstructors).toFixed(1) : '0' },
                    { label: 'Active Students', value: analytics.totalStudents },
                    { label: 'Total Courses', value: analytics.totalCourses },
                  ].map((item, i) => (
                    <div key={i} style={{ background: '#0f0f13', borderRadius: '10px', padding: '16px' }}>
                      <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '6px' }}>{item.label}</div>
                      <div style={{ fontSize: '22px', fontWeight: '700', color: '#a855f7' }}>{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Users */}
          {activeTab === 'users' && (
            <div style={{ background: '#1a1a24', borderRadius: '16px', overflow: 'hidden', border: '1px solid #ffffff0a' }}>
              <div style={{ padding: '18px 22px', borderBottom: '1px solid #ffffff0a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff' }}>All Users</span>
                <span style={{ fontSize: '13px', color: '#64748b', background: '#0f0f13', padding: '4px 12px', borderRadius: '20px' }}>{users.length} total</span>
              </div>
              {isMobile ? (
                <div style={{ padding: '12px' }}>
                  {users.map(u => (
                    <div key={u._id} style={{ background: '#0f0f13', borderRadius: '12px', padding: '16px', marginBottom: '10px', border: '1px solid #ffffff06' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#a855f722', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a855f7', fontWeight: '700', fontSize: '14px', flexShrink: 0 }}>
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>{u.name}</div>
                          <div style={{ fontSize: '12px', color: '#64748b' }}>{u.email}</div>
                        </div>
                        <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '500', background: `${roleColor[u.role]}22`, color: roleColor[u.role], border: `1px solid ${roleColor[u.role]}44` }}>{u.role}</span>
                      </div>
                      {u.role !== 'admin' && (
                        <button onClick={() => handleDeleteUser(u._id)} style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #ef444433', background: '#ef444411', color: '#ef4444', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Delete User</button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr>{['Name', 'Email', 'Role', 'Joined', 'Action'].map(h => (
                        <th key={h} style={{ padding: '12px 22px', fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', background: '#13131a', textAlign: 'left' }}>{h}</th>
                      ))}</tr>
                    </thead>
                    <tbody>
                      {users.map(u => (
                        <tr key={u._id} style={{ borderBottom: '1px solid #ffffff06' }}>
                          <td style={{ padding: '16px 22px', fontSize: '14px', color: '#cbd5e1' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#a855f722', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a855f7', fontWeight: '600', fontSize: '13px' }}>
                                {u.name.charAt(0).toUpperCase()}
                              </div>
                              {u.name}
                            </div>
                          </td>
                          <td style={{ padding: '16px 22px', fontSize: '14px', color: '#64748b' }}>{u.email}</td>
                          <td style={{ padding: '16px 22px' }}>
                            <span style={{ padding: '3px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '500', background: `${roleColor[u.role]}22`, color: roleColor[u.role], border: `1px solid ${roleColor[u.role]}44` }}>{u.role}</span>
                          </td>
                          <td style={{ padding: '16px 22px', fontSize: '14px', color: '#64748b' }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                          <td style={{ padding: '16px 22px' }}>
                            {u.role !== 'admin' && (
                              <button onClick={() => handleDeleteUser(u._id)} style={{ padding: '6px 14px', borderRadius: '8px', border: '1px solid #ef444433', background: '#ef444411', color: '#ef4444', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Delete</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Courses */}
          {activeTab === 'courses' && (
            <div style={{ background: '#1a1a24', borderRadius: '16px', overflow: 'hidden', border: '1px solid #ffffff0a' }}>
              <div style={{ padding: '18px 22px', borderBottom: '1px solid #ffffff0a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff' }}>All Courses</span>
                <span style={{ fontSize: '13px', color: '#64748b', background: '#0f0f13', padding: '4px 12px', borderRadius: '20px' }}>{courses.length} total</span>
              </div>
              {isMobile ? (
                <div style={{ padding: '12px' }}>
                  {courses.map(c => (
                    <div key={c._id} style={{ background: '#0f0f13', borderRadius: '12px', padding: '16px', marginBottom: '10px', border: '1px solid #ffffff06' }}>
                      <div style={{ fontSize: '15px', fontWeight: '600', color: '#ffffff', marginBottom: '6px' }}>{c.title}</div>
                      <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px' }}>{c.instructor?.name} • {c.category} • {c.price === 0 ? 'Free' : `$${c.price}`}</div>
                      <button onClick={() => handleDeleteCourse(c._id)} style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #ef444433', background: '#ef444411', color: '#ef4444', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Delete</button>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr>{['Title', 'Instructor', 'Category', 'Price', 'Action'].map(h => (
                        <th key={h} style={{ padding: '12px 22px', fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', background: '#13131a', textAlign: 'left' }}>{h}</th>
                      ))}</tr>
                    </thead>
                    <tbody>
                      {courses.map(c => (
                        <tr key={c._id} style={{ borderBottom: '1px solid #ffffff06' }}>
                          <td style={{ padding: '16px 22px', fontSize: '14px', color: '#cbd5e1' }}>{c.title}</td>
                          <td style={{ padding: '16px 22px', fontSize: '14px', color: '#64748b' }}>{c.instructor?.name}</td>
                          <td style={{ padding: '16px 22px' }}>
                            <span style={{ background: '#3b82f611', color: '#3b82f6', padding: '3px 10px', borderRadius: '20px', fontSize: '12px', border: '1px solid #3b82f633' }}>{c.category}</span>
                          </td>
                          <td style={{ padding: '16px 22px', fontSize: '14px', color: '#10b981', fontWeight: '600' }}>{c.price === 0 ? 'Free' : `$${c.price}`}</td>
                          <td style={{ padding: '16px 22px' }}>
                            <button onClick={() => handleDeleteCourse(c._id)} style={{ padding: '6px 14px', borderRadius: '8px', border: '1px solid #ef444433', background: '#ef444411', color: '#ef4444', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdminDashboard;