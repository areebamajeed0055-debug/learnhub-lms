import React, { useState, useEffect } from 'react';
import { getInstructorCourses, createCourse, deleteCourse, addLesson } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const InstructorDashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [courseForm, setCourseForm] = useState({ title: '', description: '', category: '', price: 0, isPublished: false });
  const [lessonForm, setLessonForm] = useState({ title: '', content: '', duration: '' });
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const categories = ['Web Development', 'Data Science', 'Design', 'Business', 'Marketing'];

  const fetchCourses = async () => {
    try {
      const { data } = await getInstructorCourses();
      setCourses(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCourses(); }, []);

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      await createCourse(courseForm);
      setMessage({ text: 'Course created successfully!', type: 'success' });
      setShowCourseModal(false);
      setCourseForm({ title: '', description: '', category: '', price: 0, isPublished: false });
      fetchCourses();
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'Error creating course', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this course?')) {
      await deleteCourse(id);
      fetchCourses();
    }
  };

  const handleAddLesson = async (e) => {
    e.preventDefault();
    try {
      await addLesson(selectedCourseId, lessonForm);
      setMessage({ text: 'Lesson added successfully!', type: 'success' });
      setShowLessonModal(false);
      setLessonForm({ title: '', content: '', duration: '' });
      fetchCourses();
    } catch (err) {
      setMessage({ text: 'Error adding lesson', type: 'error' });
    }
  };

  const inp = { width: '100%', background: '#0f0f13', border: '1px solid #ffffff0f', borderRadius: '10px', padding: '11px 14px', color: '#e2e8f0', fontSize: '14px', outline: 'none', boxSizing: 'border-box', marginBottom: '14px', fontFamily: 'inherit', transition: 'border-color 0.2s' };
  const lbl = { display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '7px' };
  const onF = (e) => e.target.style.borderColor = '#a855f7';
  const onB = (e) => e.target.style.borderColor = '#ffffff0f';

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f13', color: '#e2e8f0', fontFamily: "'Inter', sans-serif", padding: isMobile ? '20px 16px' : '40px' }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', flexDirection: isMobile ? 'column' : 'row', gap: '16px', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontSize: isMobile ? '20px' : '26px', fontWeight: '700', color: '#ffffff', margin: 0 }}>Instructor Dashboard</h2>
          <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>Welcome back, {user?.name}</p>
        </div>
        <button onClick={() => setShowCourseModal(true)} style={{ background: 'linear-gradient(135deg,#a855f7,#7c3aed)', color: '#fff', padding: '11px 22px', borderRadius: '10px', border: 'none', fontSize: '14px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap' }}>
          + Create Course
        </button>
      </div>

      {/* Alert */}
      {message.text && (
        <div style={{ background: message.type === 'success' ? '#10b98111' : '#ef444411', border: `1px solid ${message.type === 'success' ? '#10b98133' : '#ef444433'}`, color: message.type === 'success' ? '#10b981' : '#ef4444', padding: '12px 16px', borderRadius: '10px', fontSize: '14px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>{message.text}</span>
          <button onClick={() => setMessage({ text: '', type: '' })} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '18px' }}>×</button>
        </div>
      )}

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '14px', marginBottom: '28px' }}>
        {[
          { label: 'Total Courses', value: courses.length, color: '#a855f7' },
          { label: 'Published', value: courses.filter(c => c.isPublished).length, color: '#10b981' },
          { label: 'Total Lessons', value: courses.reduce((acc, c) => acc + (c.lessons?.length || 0), 0), color: '#3b82f6' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#1a1a24', border: `1px solid ${s.color}22`, borderRadius: '16px', padding: '22px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: s.color }} />
            <div style={{ fontSize: '34px', fontWeight: '700', color: '#ffffff', margin: '8px 0 4px' }}>{s.value}</div>
            <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Courses Table / Cards */}
      <div style={{ background: '#1a1a24', borderRadius: '16px', overflow: 'hidden', border: '1px solid #ffffff0a' }}>
        <div style={{ padding: '18px 22px', borderBottom: '1px solid #ffffff0a', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff' }}>My Courses</span>
          <span style={{ fontSize: '13px', color: '#64748b', background: '#0f0f13', padding: '4px 12px', borderRadius: '20px' }}>{courses.length} total</span>
        </div>

        {loading ? (
          <div style={{ width: '40px', height: '40px', border: '3px solid #0f0f13', borderTop: '3px solid #a855f7', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '50px auto' }} />
        ) : isMobile ? (
          // Mobile: Card view
          <div style={{ padding: '12px' }}>
            {courses.map(c => (
              <div key={c._id} style={{ background: '#0f0f13', borderRadius: '12px', padding: '16px', marginBottom: '10px', border: '1px solid #ffffff06' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                  <div style={{ fontSize: '15px', fontWeight: '600', color: '#ffffff', flex: 1, marginRight: '10px' }}>{c.title}</div>
                  <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '500', background: c.isPublished ? '#10b98122' : '#64748b22', color: c.isPublished ? '#10b981' : '#64748b', border: `1px solid ${c.isPublished ? '#10b98144' : '#64748b44'}`, whiteSpace: 'nowrap' }}>
                    {c.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>
                <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px' }}>
                  {c.category} • {c.price === 0 ? 'Free' : `$${c.price}`} • {c.lessons?.length || 0} lessons
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => { setSelectedCourseId(c._id); setShowLessonModal(true); }} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid #a855f733', background: '#a855f711', color: '#a855f7', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>+ Lesson</button>
                  <button onClick={() => handleDelete(c._id)} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid #ef444433', background: '#ef444411', color: '#ef4444', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Desktop: Table view
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>{['Title', 'Category', 'Price', 'Lessons', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 20px', fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', background: '#13131a', textAlign: 'left' }}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {courses.map(c => (
                  <tr key={c._id} style={{ borderBottom: '1px solid #ffffff06' }}>
                    <td style={{ padding: '16px 20px', fontSize: '14px', color: '#cbd5e1' }}>{c.title}</td>
                    <td style={{ padding: '16px 20px', fontSize: '14px', color: '#64748b' }}>{c.category}</td>
                    <td style={{ padding: '16px 20px', fontSize: '14px', color: '#10b981', fontWeight: '600' }}>{c.price === 0 ? 'Free' : `$${c.price}`}</td>
                    <td style={{ padding: '16px 20px', fontSize: '14px', color: '#cbd5e1' }}>{c.lessons?.length || 0}</td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ padding: '3px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '500', background: c.isPublished ? '#10b98122' : '#64748b22', color: c.isPublished ? '#10b981' : '#64748b', border: `1px solid ${c.isPublished ? '#10b98144' : '#64748b44'}` }}>
                        {c.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <button onClick={() => { setSelectedCourseId(c._id); setShowLessonModal(true); }} style={{ padding: '6px 14px', borderRadius: '8px', border: '1px solid #a855f733', background: '#a855f711', color: '#a855f7', fontSize: '13px', cursor: 'pointer', marginRight: '8px', fontFamily: 'inherit' }}>+ Lesson</button>
                      <button onClick={() => handleDelete(c._id)} style={{ padding: '6px 14px', borderRadius: '8px', border: '1px solid #ef444433', background: '#ef444411', color: '#ef4444', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      {(showCourseModal || showLessonModal) && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
          <div style={{ background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '20px', padding: isMobile ? '24px 20px' : '36px', width: '100%', maxWidth: '480px', maxHeight: '90vh', overflowY: 'auto' }}>
            {showCourseModal && (
              <>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#ffffff', marginBottom: '24px' }}>Create New Course</div>
                <form onSubmit={handleCreateCourse}>
                  <label style={lbl}>Course Title</label>
                  <input style={inp} placeholder="e.g. Complete React Course" value={courseForm.title} onChange={e => setCourseForm({ ...courseForm, title: e.target.value })} required onFocus={onF} onBlur={onB} />
                  <label style={lbl}>Description</label>
                  <textarea style={{ ...inp, resize: 'vertical', minHeight: '80px' }} placeholder="Course description..." value={courseForm.description} onChange={e => setCourseForm({ ...courseForm, description: e.target.value })} required onFocus={onF} onBlur={onB} />
                  <label style={lbl}>Category</label>
                  <select style={{ ...inp, cursor: 'pointer' }} value={courseForm.category} onChange={e => setCourseForm({ ...courseForm, category: e.target.value })} required>
                    <option value="">Select category...</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <label style={lbl}>Price ($)</label>
                  <input style={inp} type="number" min="0" placeholder="0 for free" value={courseForm.price} onChange={e => setCourseForm({ ...courseForm, price: e.target.value })} onFocus={onF} onBlur={onB} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <input type="checkbox" id="pub" checked={courseForm.isPublished} onChange={e => setCourseForm({ ...courseForm, isPublished: e.target.checked })} style={{ accentColor: '#a855f7', width: '16px', height: '16px' }} />
                    <label htmlFor="pub" style={{ ...lbl, margin: 0, cursor: 'pointer' }}>Publish immediately</label>
                  </div>
                  <button type="submit" style={{ width: '100%', background: 'linear-gradient(135deg,#a855f7,#7c3aed)', color: '#fff', border: 'none', borderRadius: '10px', padding: '13px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' }}>Create Course</button>
                  <button type="button" onClick={() => setShowCourseModal(false)} style={{ width: '100%', background: 'transparent', color: '#64748b', border: '1px solid #ffffff0f', borderRadius: '10px', padding: '13px', fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit', marginTop: '10px' }}>Cancel</button>
                </form>
              </>
            )}
            {showLessonModal && (
              <>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#ffffff', marginBottom: '24px' }}>Add Lesson</div>
                <form onSubmit={handleAddLesson}>
                  <label style={lbl}>Lesson Title</label>
                  <input style={inp} placeholder="e.g. Introduction to React" value={lessonForm.title} onChange={e => setLessonForm({ ...lessonForm, title: e.target.value })} required onFocus={onF} onBlur={onB} />
                  <label style={lbl}>Content</label>
                  <textarea style={{ ...inp, resize: 'vertical', minHeight: '80px' }} placeholder="Lesson content..." value={lessonForm.content} onChange={e => setLessonForm({ ...lessonForm, content: e.target.value })} onFocus={onF} onBlur={onB} />
                  <label style={lbl}>Duration</label>
                  <input style={inp} placeholder="e.g. 30 min" value={lessonForm.duration} onChange={e => setLessonForm({ ...lessonForm, duration: e.target.value })} onFocus={onF} onBlur={onB} />
                  <button type="submit" style={{ width: '100%', background: 'linear-gradient(135deg,#a855f7,#7c3aed)', color: '#fff', border: 'none', borderRadius: '10px', padding: '13px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit' }}>Add Lesson</button>
                  <button type="button" onClick={() => setShowLessonModal(false)} style={{ width: '100%', background: 'transparent', color: '#64748b', border: '1px solid #ffffff0f', borderRadius: '10px', padding: '13px', fontSize: '14px', cursor: 'pointer', fontFamily: 'inherit', marginTop: '10px' }}>Cancel</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorDashboard;