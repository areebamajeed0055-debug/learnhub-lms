import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyCourses } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await getMyCourses();
        setEnrollments(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const p = isMobile ? '20px 16px' : '40px';

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f13', color: '#e2e8f0', fontFamily: "'Inter', sans-serif", padding: p }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', flexDirection: isMobile ? 'column' : 'row', gap: '16px', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: isMobile ? '20px' : '26px', fontWeight: '700', color: '#ffffff', margin: 0 }}>Welcome back, {user?.name}</h2>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>Continue your learning journey</p>
        </div>
        <Link to="/courses" style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed)', color: '#fff', padding: '11px 22px', borderRadius: '10px', textDecoration: 'none', fontSize: '14px', fontWeight: '600', whiteSpace: 'nowrap' }}>
          + Enroll in Course
        </Link>
        <Link to="/student/profile" style={{ background: '#1a1a24', color: '#a855f7', padding: '11px 22px', borderRadius: '10px', textDecoration: 'none', fontSize: '14px', fontWeight: '600', border: '1px solid #a855f733', marginLeft: '10px' }}>
          My Profile
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '14px', marginBottom: '32px' }}>
        {[
          { label: 'Enrolled Courses', value: enrollments.length, color: '#a855f7' },
          { label: 'Completed', value: enrollments.filter(e => e.progress === 100).length, color: '#10b981' },
          { label: 'In Progress', value: enrollments.filter(e => e.progress > 0 && e.progress < 100).length, color: '#f59e0b' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#1a1a24', border: `1px solid ${s.color}22`, borderRadius: '16px', padding: '22px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: s.color }} />
            <div style={{ fontSize: '34px', fontWeight: '700', color: '#ffffff', margin: '8px 0 4px' }}>{s.value}</div>
            <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Courses */}
      <div style={{ fontSize: '17px', fontWeight: '600', color: '#ffffff', marginBottom: '18px' }}>My Courses</div>

      {loading ? (
        <div style={{ width: '40px', height: '40px', border: '3px solid #1a1a24', borderTop: '3px solid #a855f7', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '60px auto' }} />
      ) : enrollments.length === 0 ? (
        <div style={{ background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '16px', padding: '60px 20px', textAlign: 'center' }}>
          <div style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff', marginBottom: '8px' }}>No courses yet</div>
          <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '24px' }}>Browse and enroll in courses to get started</p>
          <Link to="/courses" style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed)', color: '#fff', padding: '12px 28px', borderRadius: '10px', textDecoration: 'none', fontSize: '14px', fontWeight: '600' }}>
            Browse Courses
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(280px, 1fr))', gap: '18px' }}>
          {enrollments.map((e) => (
            <div key={e._id} style={{ background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '16px', padding: '22px' }}>
              <span style={{ background: '#a855f711', color: '#a855f7', border: '1px solid #a855f733', padding: '3px 12px', borderRadius: '20px', fontSize: '12px', display: 'inline-block', marginBottom: '12px' }}>
                {e.course?.category}
              </span>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', marginBottom: '6px' }}>{e.course?.title}</div>
              <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>Instructor: {e.course?.instructor?.name}</div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#64748b', marginBottom: '6px' }}>
                  <span>Progress</span>
                  <span style={{ color: e.progress === 100 ? '#10b981' : '#a855f7', fontWeight: '600' }}>{e.progress}%</span>
                </div>
                <div style={{ height: '6px', background: '#0f0f13', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${e.progress}%`, height: '100%', background: e.progress === 100 ? '#10b981' : 'linear-gradient(90deg, #a855f7, #7c3aed)', borderRadius: '3px', transition: 'width 0.4s ease' }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;