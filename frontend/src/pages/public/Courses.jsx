import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllCourses } from '../../services/api';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const categories = ['Web Development', 'Data Science', 'Design', 'Business', 'Marketing'];

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const { data } = await getAllCourses({ search, category });
        setCourses(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [search, category]);

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f13', color: '#e2e8f0', fontFamily: "'Inter', sans-serif", padding: isMobile ? '24px 16px' : '40px' }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .course-card { background:#1a1a24; border:1px solid #ffffff0a; border-radius:16px; padding:24px; display:flex; flex-direction:column; transition:all 0.3s; }
        .course-card:hover { border-color:rgba(168,85,247,0.4); transform:translateY(-4px); box-shadow:0 16px 40px rgba(168,85,247,0.15); }
        .view-btn { background:linear-gradient(135deg,#a855f7,#7c3aed); color:#fff; padding:9px 18px; border-radius:8px; text-decoration:none; font-size:13px; font-weight:600; display:inline-block; transition:opacity 0.2s; }
        .view-btn:hover { opacity:0.85; }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h2 style={{ fontSize: isMobile ? '22px' : '26px', fontWeight: '700', color: '#ffffff', margin: '0 0 6px' }}>All Courses</h2>
        <p style={{ fontSize: '14px', color: '#64748b' }}>Explore our library of expert-led courses</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '28px', flexDirection: isMobile ? 'column' : 'row' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <svg style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            style={{ width: '100%', background: '#1a1a24', border: '1px solid #ffffff0f', borderRadius: '10px', padding: '12px 16px 12px 40px', color: '#e2e8f0', fontSize: '14px', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit', transition: 'border-color 0.2s' }}
            type="text" placeholder="Search courses..." value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={e => e.target.style.borderColor = '#a855f7'}
            onBlur={e => e.target.style.borderColor = '#ffffff0f'}
          />
        </div>
        <select
          style={{ background: '#1a1a24', border: '1px solid #ffffff0f', borderRadius: '10px', padding: '12px 16px', color: '#e2e8f0', fontSize: '14px', outline: 'none', cursor: 'pointer', minWidth: isMobile ? '100%' : '180px', fontFamily: 'inherit' }}
          value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {!loading && (
        <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '20px' }}>
          {courses.length} course{courses.length !== 1 ? 's' : ''} found
        </div>
      )}

      {/* Courses Grid */}
      {loading ? (
        <div style={{ width: '40px', height: '40px', border: '3px solid #1a1a24', borderTop: '3px solid #a855f7', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '80px auto' }} />
      ) : courses.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff', marginBottom: '8px' }}>No courses found</div>
          <p style={{ fontSize: '14px', color: '#64748b' }}>Try adjusting your search or filter</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {courses.map(course => (
            <div key={course._id} className="course-card">
              <span style={{ background: '#a855f711', color: '#a855f7', border: '1px solid #a855f733', padding: '3px 12px', borderRadius: '20px', fontSize: '12px', display: 'inline-block', marginBottom: '14px', width: 'fit-content' }}>
                {course.category}
              </span>
              <div style={{ fontSize: '17px', fontWeight: '600', color: '#ffffff', marginBottom: '8px', lineHeight: '1.4' }}>{course.title}</div>
              <div style={{ fontSize: '14px', color: '#64748b', lineHeight: '1.6', marginBottom: '16px', flex: 1 }}>
                {course.description?.substring(0, 100)}...
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #ffffff0a' }}>
                <div>
                  <div style={{ fontSize: '18px', fontWeight: '700', color: '#10b981' }}>{course.price === 0 ? 'Free' : `$${course.price}`}</div>
                  <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>{course.instructor?.name}</div>
                </div>
                <Link to={`/courses/${course._id}`} className="view-btn">View Details</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Courses;