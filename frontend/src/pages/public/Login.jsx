import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await loginUser(formData);
      login(data);
      if (data.role === 'admin') navigate('/admin/dashboard');
      else if (data.role === 'instructor') navigate('/instructor/dashboard');
      else navigate('/student/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inp = { width: '100%', background: '#0f0f13', border: '1px solid #ffffff0f', borderRadius: '10px', padding: '12px 16px', color: '#e2e8f0', fontSize: '14px', outline: 'none', boxSizing: 'border-box', marginBottom: '18px', fontFamily: 'inherit', transition: 'border-color 0.2s' };

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f13', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif", padding: '20px' }}>
      <div style={{ background: '#1a1a24', border: '1px solid #ffffff0a', borderRadius: '20px', padding: '40px 36px', width: '100%', maxWidth: '420px' }}>
        <div style={{ width: '40px', height: '4px', background: 'linear-gradient(135deg, #a855f7, #7c3aed)', borderRadius: '2px', marginBottom: '28px' }} />
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#ffffff', marginBottom: '6px' }}>Welcome back</h2>
        <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '28px' }}>Sign in to your LearnHub account</p>

        {error && (
          <div style={{ background: '#ef444411', border: '1px solid #ef444433', color: '#ef4444', padding: '12px 16px', borderRadius: '10px', fontSize: '14px', marginBottom: '20px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>Email Address</label>
          <input style={inp} type="email" name="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required
            onFocus={e => e.target.style.borderColor = '#a855f7'} onBlur={e => e.target.style.borderColor = '#ffffff0f'} />

          <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', color: '#94a3b8', marginBottom: '8px' }}>Password</label>
          <input style={inp} type="password" name="password" placeholder="Enter your password" value={formData.password} onChange={handleChange} required
            onFocus={e => e.target.style.borderColor = '#a855f7'} onBlur={e => e.target.style.borderColor = '#ffffff0f'} />

          <button type="submit" disabled={loading} style={{ width: '100%', background: loading ? '#7c3aed88' : 'linear-gradient(135deg, #a855f7, #7c3aed)', color: '#ffffff', border: 'none', borderRadius: '10px', padding: '14px', fontSize: '15px', fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit', marginTop: '4px' }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#64748b' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#a855f7', textDecoration: 'none', fontWeight: '500' }}>Create one free</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;