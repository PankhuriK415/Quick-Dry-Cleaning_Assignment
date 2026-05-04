'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Register() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, name })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        router.push('/dashboard');
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      padding: '1.5rem'
    }}>
      <form onSubmit={handleSubmit} className="glass-panel animate-fade-in" style={{ 
        padding: '3rem', 
        width: '100%', 
        maxWidth: '440px', 
        textAlign: 'center' 
      }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--primary)' }}>Join Us</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Start managing your laundry with ease</p>
        
        <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
          <label className="label">Full Name</label>
          <input 
            type="text" 
            required 
            className="input" 
            value={name} 
            onChange={e => setName(e.target.value)} 
            placeholder="John Doe"
            style={{ marginBottom: '1.25rem' }}
          />
          <label className="label">Username</label>
          <input 
            type="text" 
            required 
            className="input" 
            value={username} 
            onChange={e => setUsername(e.target.value)} 
            placeholder="johndoe"
            style={{ marginBottom: '1.25rem' }}
          />
          <label className="label">Password</label>
          <input 
            type="password" 
            required 
            className="input" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            placeholder="••••••••"
          />
        </div>
        
        {error && (
          <div style={{ 
            backgroundColor: '#fef2f2', 
            color: '#dc2626', 
            padding: '0.75rem', 
            borderRadius: '8px', 
            marginBottom: '1.5rem',
            fontSize: '0.875rem',
            border: '1px solid #fee2e2'
          }}>
            {error}
          </div>
        )}
        
        <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: '0.875rem' }}>
          {loading ? 'Creating Account...' : 'Register'}
        </button>
        
        <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Already have an account? <Link href="/login" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>Login here</Link>
        </p>
      </form>
    </div>
  );
}
