'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    // Get user info from cookies
    const name = document.cookie
      .split('; ')
      .find(row => row.startsWith('user-name='))
      ?.split('=')[1];
    const id = document.cookie
      .split('; ')
      .find(row => row.startsWith('auth-token='))
      ?.split('=')[1];
      
    if (name) setUserName(decodeURIComponent(name));
    if (id) setUserId(id.slice(0, 8).toUpperCase());
  }, []);

  const [userId, setUserId] = useState('');

  const handleLogout = () => {
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT";
    document.cookie = "user-name=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT";
    router.push('/');
  };

  const links = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Order List', href: '/orders' },
    { name: 'New Order', href: '/orders/create' },
  ];

  return (
    <nav style={{
      width: '280px',
      padding: '2.5rem 1.5rem',
      display: 'flex',
      flexDirection: 'column',
      borderRight: '1px solid var(--border-color)',
      backgroundColor: 'white',
      height: '100vh',
      position: 'sticky',
      top: 0
    }}>
      <div style={{ marginBottom: '3rem', paddingLeft: '0.5rem' }}>
        <h2 style={{ 
          fontSize: '1.5rem', 
          fontWeight: 800, 
          color: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span style={{ fontSize: '1.75rem' }}>💧</span> Quick Landry
        </h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link key={link.name} href={link.href} style={{
              padding: '0.875rem 1rem',
              borderRadius: '12px',
              backgroundColor: isActive ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
              color: isActive ? 'var(--primary)' : 'var(--text-main)',
              fontWeight: isActive ? 700 : 500,
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              {link.name}
            </Link>
          );
        })}
      </div>

      <div style={{ 
        paddingTop: '2rem', 
        borderTop: '1px solid var(--border-color)',
        marginTop: '2rem'
      }}>
        <div style={{ 
          marginBottom: '1.5rem', 
          padding: '1rem', 
          backgroundColor: '#f8fafc', 
          borderRadius: '12px' 
        }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Logged in as</div>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.25rem' }}>
            {userName || 'User'}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem', fontFamily: 'monospace' }}>
            ID: {userId || '...'}
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="btn btn-outline" 
          style={{ 
            width: '100%', 
            justifyContent: 'flex-start', 
            gap: '0.75rem', 
            color: '#ef4444', 
            borderColor: 'transparent',
            padding: '0.75rem 1rem'
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
