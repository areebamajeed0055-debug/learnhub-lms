import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById, enrollInCourse } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const { data } = await getCourseById(id);
        setCourse(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const handleEnroll = async () => {
    if (!user) return navigate('/login');
    setEnrolling(true);
    try {
      await enrollInCourse(id);
      setMessage({ text: 'Successfully enrolled! Go to your dashboard.', type: 'success' });
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'Enrollment failed', type: 'error' });
    } finally {
      setEnrolling(false);
    }
  };

  const s = {
    page: { minHeight: '100vh', background: '#0f0f13', color: '#e2e8f0', fontFamily: "'Inter', sans-serif", padding: isMobile ? '20px 16px' : '40px' },
    spinner: { width: '40px', height: '40px', border: '3px solid #1a1a24', borderTop: '3px solid #a855f7', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '100px auto' },
    grid: { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 340px', gap: '20px', maxWidth: '1100px', margin: '0 auto' },
    leftCard: { background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '16px', padding: isMobile ? '20px' : '32px', marginBottom: '16px' },
    catBadge: { background: '#a855f711', color: '#a855f7', border: '1px solid #a855f733', padding: '4px 14px', borderRadius: '20px', fontSize: '13px', display: 'inline-block', marginBottom: '14px' },
    title: { fontSize: isMobile ? '22px' : '28px', fontWeight: '700', color: '#ffffff', marginBottom: '10px', lineHeight: '1.3' },
    instructor: { fontSize: '14px', color: '#64748b', marginBottom: '20px' },
    instrName: { color: '#a855f7', fontWeight: '600' },
    divider: { height: '1px', background: '#ffffff0a', margin: '20px 0' },
    sectionTitle: { fontSize: '16px', fontWeight: '600', color: '#ffffff', marginBottom: '14px' },
    desc: { fontSize: '15px', color: '#94a3b8', lineHeight: '1.8' },
    lessonList: { display: 'flex', flexDirection: 'column', gap: '10px' },
    lessonItem: { display: 'flex', alignItems: 'center', gap: '12px', background: '#0f0f13', border: '1px solid #ffffff06', borderRadius: '10px', padding: '12px 14px' },
    lessonIcon: { width: '30px', height: '30px', borderRadius: '8px', background: 'rgba(168,85,247,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    lessonTitle: { fontSize: '14px', color: '#e2e8f0', fontWeight: '500', flex: 1 },
    lessonDur: { fontSize: '12px', color: '#64748b', background: '#1a1a24', padding: '3px 10px', borderRadius: '20px', whiteSpace: 'nowrap' },
    noLessons: { fontSize: '14px', color: '#64748b', textAlign: 'center', padding: '24px' },
    stickyCard: { background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '16px', padding: isMobile ? '20px' : '28px', position: isMobile ? 'static' : 'sticky', top: '80px' },
    topBar: { height: '3px', background: 'linear-gradient(90deg, #a855f7, #7c3aed)', borderRadius: '2px', marginBottom: '20px' },
    price: { fontSize: isMobile ? '28px' : '36px', fontWeight: '800', color: '#10b981', marginBottom: '4px' },
    priceLabel: { fontSize: '13px', color: '#64748b', marginBottom: '20px' },
    enrollBtn: { width: '100%', background: 'linear-gradient(135deg, #a855f7, #7c3aed)', color: '#fff', border: 'none', borderRadius: '10px', padding: '14px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginBottom: '14px', fontFamily: 'inherit' },
    disabledBtn: { width: '100%', background: '#0f0f13', color: '#64748b', border: '1px solid #ffffff0a', borderRadius: '10px', padding: '14px', fontSize: '14px', marginBottom: '14px', textAlign: 'center' },
    alert: (type) => ({ background: type === 'success' ? '#10b98111' : '#ef444411', border: `1px solid ${type === 'success' ? '#10b98133' : '#ef444433'}`, color: type === 'success' ? '#10b981' : '#ef4444', padding: '12px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '14px', lineHeight: '1.5' }),
    featureList: { display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '14px' },
    featureItem: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#94a3b8' },
    featureDot: { width: '6px', height: '6px', borderRadius: '50%', background: '#a855f7', flexShrink: 0 },
    statsRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '16px' },
    statBox: { background: '#0f0f13', borderRadius: '10px', padding: '14px', textAlign: 'center' },
    statNum: { fontSize: isMobile ? '16px' : '20px', fontWeight: '700', color: '#a855f7', wordBreak: 'break-word' },
    statLab: { fontSize: '11px', color: '#64748b', marginTop: '4px' },
  };

  if (loading) return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={s.spinner} />
    </div>
  );

  if (!course) return (
    <div style={{ ...s.page, textAlign: 'center', paddingTop: '100px' }}>
      <h2 style={{ color: '#ffffff' }}>Course not found.</h2>
    </div>
  );

  return (
    <div style={s.page}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      <div style={s.grid}>
        {/* LEFT */}
        <div>
          <div style={s.leftCard}>
            <span style={s.catBadge}>{course.category}</span>
            <h1 style={s.title}>{course.title}</h1>
            <div style={s.instructor}>
              Instructor: <span style={s.instrName}>{course.instructor?.name}</span>
            </div>
            <div style={s.statsRow}>
              {[
                { label: 'Lessons', value: course.lessons?.length || 0 },
                { label: 'Category', value: course.category },
                { label: 'Price', value: course.price === 0 ? 'Free' : `$${course.price}` },
                { label: 'Level', value: 'Beginner' },
              ].map((st, i) => (
                <div key={i} style={s.statBox}>
                  <div style={s.statNum}>{st.value}</div>
                  <div style={s.statLab}>{st.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Enroll Card - shown first on mobile */}
          {isMobile && (
            <div style={{ ...s.stickyCard, marginBottom: '16px' }}>
              <div style={s.topBar} />
              <div style={s.price}>{course.price === 0 ? 'Free' : `$${course.price}`}</div>
              <div style={s.priceLabel}>Full course access</div>
              {message.text && <div style={s.alert(message.type)}>{message.text}</div>}
              {user?.role === 'student' ? (
                <button style={s.enrollBtn} onClick={handleEnroll} disabled={enrolling}>
                  {enrolling ? 'Enrolling...' : 'Enroll Now'}
                </button>
              ) : !user ? (
                <button style={s.enrollBtn} onClick={() => navigate('/login')}>Login to Enroll</button>
              ) : (
                <div style={s.disabledBtn}>Instructors cannot enroll</div>
              )}
              <div style={s.divider} />
              <div style={{ fontSize: '13px', fontWeight: '600', color: '#ffffff', marginBottom: '10px' }}>This course includes:</div>
              <div style={s.featureList}>
                {[`${course.lessons?.length || 0} lessons`, 'Full lifetime access', 'Progress tracking', 'Certificate of completion', 'Mobile & desktop access'].map((f, i) => (
                  <div key={i} style={s.featureItem}><div style={s.featureDot} />{f}</div>
                ))}
              </div>
            </div>
          )}

          <div style={s.leftCard}>
            <div style={s.sectionTitle}>About This Course</div>
            <p style={s.desc}>{course.description}</p>
          </div>

          <div style={s.leftCard}>
            <div style={s.sectionTitle}>
              Course Lessons
              <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '400', marginLeft: '10px' }}>
                {course.lessons?.length || 0} lessons
              </span>
            </div>
            {course.lessons?.length > 0 ? (
              <div style={s.lessonList}>
                {course.lessons.map((lesson, i) => (
                  <div key={i} style={s.lessonItem}>
                    <div style={s.lessonIcon}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                    <span style={s.lessonTitle}>
                      <span style={{ color: '#64748b', marginRight: '8px', fontSize: '12px' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {lesson.title}
                    </span>
                    {lesson.duration && <span style={s.lessonDur}>{lesson.duration}</span>}
                  </div>
                ))}
              </div>
            ) : (
              <div style={s.noLessons}>No lessons added yet.</div>
            )}
          </div>
        </div>

        {/* RIGHT — Desktop only */}
        {!isMobile && (
          <div style={s.stickyCard}>
            <div style={s.topBar} />
            <div style={s.price}>{course.price === 0 ? 'Free' : `$${course.price}`}</div>
            <div style={s.priceLabel}>Full course access</div>
            {message.text && <div style={s.alert(message.type)}>{message.text}</div>}
            {user?.role === 'student' ? (
              <button style={s.enrollBtn} onClick={handleEnroll} disabled={enrolling}>
                {enrolling ? 'Enrolling...' : 'Enroll Now'}
              </button>
            ) : !user ? (
              <button style={s.enrollBtn} onClick={() => navigate('/login')}>Login to Enroll</button>
            ) : (
              <div style={s.disabledBtn}>Instructors cannot enroll</div>
            )}
            <div style={s.divider} />
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#ffffff', marginBottom: '12px' }}>This course includes:</div>
            <div style={s.featureList}>
              {[`${course.lessons?.length || 0} lessons`, 'Full lifetime access', 'Progress tracking', 'Certificate of completion', 'Mobile & desktop access'].map((f, i) => (
                <div key={i} style={s.featureItem}><div style={s.featureDot} />{f}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetail;