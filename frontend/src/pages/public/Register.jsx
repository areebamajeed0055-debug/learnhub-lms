import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'student' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (formData.password !== formData.confirmPassword) return setError('Passwords do not match');
    setLoading(true);
    try {
      const { data } = await registerUser(formData);
      login(data);
      if (data.role === 'instructor') navigate('/instructor/dashboard');
      else navigate('/student/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const inp = { width: '100%', background: '#0f0f13', border: '1px solid #ffffff0f', borderRadius: '10px', padding: '12px 16px', color: '#e2e8f0', fontSize: '14px', outline: 'none', boxSizing: 'border-box', marginBottom: '16px', fontFamily: 'inherit', transition: 'border-color 0.2s' };
  const lbl = { display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' };
  const onF = (e) => e.target.style.borderColor = '#a855f7';
  const onB = (e) => e.target.style.borderColor = '#ffffff0f';

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f13', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif", padding: '20px' }}>
      <div style={{ background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '20px', padding: '40px 36px', width: '100%', maxWidth: '460px' }}>
        <div style={{ width: '40px', height: '4px', background: 'linear-gradient(135deg, #a855f7, #7c3aed)', borderRadius: '2px', marginBottom: '28px' }} />
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#ffffff', marginBottom: '6px' }}>Create Account</h2>
        <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '28px' }}>Join LearnHub and start your learning journey</p>

        {error && (
          <div style={{ background: '#ef444411', border: '1px solid #ef444433', color: '#ef4444', padding: '12px 16px', borderRadius: '10px', fontSize: '14px', marginBottom: '20px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label style={lbl}>Full Name</label>
          <input style={inp} type="text" name="name" placeholder="Your full name" value={formData.name} onChange={handleChange} required onFocus={onF} onBlur={onB} />

          <label style={lbl}>Email Address</label>
          <input style={inp} type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required onFocus={onF} onBlur={onB} />

          <label style={lbl}>Register As</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
            {['student', 'instructor'].map(role => (
              <button key={role} type="button"
                onClick={() => setFormData({ ...formData, role })}
                style={{ padding: '12px', borderRadius: '10px', border: formData.role === role ? '1px solid #a855f7' : '1px solid #ffffff0f', background: formData.role === role ? 'rgba(168,85,247,0.15)' : '#0f0f13', color: formData.role === role ? '#a855f7' : '#64748b', cursor: 'pointer', fontSize: '14px', fontWeight: '500', fontFamily: 'inherit', transition: 'all 0.2s' }}>
                {role === 'student' ? 'Student' : 'Instructor'}
              </button>
            ))}
          </div>

          <label style={lbl}>Password</label>
          <input style={inp} type="password" name="password" placeholder="Min. 6 characters" value={formData.password} onChange={handleChange} required onFocus={onF} onBlur={onB} />

          <label style={lbl}>Confirm Password</label>
          <input style={inp} type="password" name="confirmPassword" placeholder="Repeat your password" value={formData.confirmPassword} onChange={handleChange} required onFocus={onF} onBlur={onB} />

          <button type="submit" disabled={loading} style={{ width: '100%', background: loading ? '#7c3aed88' : 'linear-gradient(135deg, #a855f7, #7c3aed)', color: '#fff', border: 'none', borderRadius: '10px', padding: '14px', fontSize: '15px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit', marginTop: '4px' }}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#64748b' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#a855f7', textDecoration: 'none', fontWeight: '500' }}>Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;