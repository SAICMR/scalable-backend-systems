import React, { useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
  const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      setMessage('Login successful!');
      window.location.href = '/dashboard';
    } catch (err) {
      setMessage(err.response?.data?.error || 'Error logging in');
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" value={form.username} onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} />
        <button type="submit">Login</button>
      </form>
      <div>{message}</div>
      <div style={{ marginTop: '1em' }}>
        Don't have an account? <Link to="/register">Create Account</Link>
      </div>
    </div>
  );
}

export default Login;
