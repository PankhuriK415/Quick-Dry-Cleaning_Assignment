'use client';

import { useEffect, useState } from 'react';
import { CURRENCY } from '@/lib/constants';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(console.error);
  }, []);

  if (!stats) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
      <div style={{ color: 'var(--text-muted)' }}>Loading metrics...</div>
    </div>
  );

  const metrics = [
    { label: 'Total Orders', value: stats.totalOrders, color: 'var(--primary)', icon: '📦' },
    { label: 'Total Revenue', value: `${CURRENCY}${stats.totalRevenue.toLocaleString('en-IN')}`, color: '#10b981', icon: '💰' },
    { label: 'Pending', value: stats.ordersPerStatus?.RECEIVED || 0, color: '#f59e0b', icon: '⏳' },
    { label: 'Completed', value: stats.ordersPerStatus?.DELIVERED || 0, color: '#6366f1', icon: '✅' },
  ];

  return (
    <div className="animate-fade-in">
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2.5rem' }}>Business Overview</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '1.5rem', 
        marginBottom: '3rem' 
      }}>
        {metrics.map((metric, i) => (
          <div key={i} className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{metric.icon}</div>
            <h3 className="label" style={{ marginBottom: '0.25rem' }}>{metric.label}</h3>
            <p style={{ fontSize: '1.75rem', fontWeight: 800, color: metric.color }}>{metric.value}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Status Breakdown</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {Object.entries(stats.ordersPerStatus || {}).map(([status, count]) => (
              <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  width: '10px', 
                  height: '10px', 
                  borderRadius: '50%', 
                  backgroundColor: getStatusColor(status) 
                }}></div>
                <div style={{ flex: 1, fontWeight: 600 }}>{status}</div>
                <div style={{ fontWeight: 700 }}>{count as number}</div>
              </div>
            ))}
            {Object.keys(stats.ordersPerStatus || {}).length === 0 && <p style={{ color: 'var(--text-muted)' }}>No data available.</p>}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '2rem', background: 'linear-gradient(135deg, #2563eb, #1e40af)', color: 'white' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Quick Tip</h2>
          <p style={{ lineHeight: 1.6, opacity: 0.9 }}>
            Keep track of "RECEIVED" orders to ensure fast processing. 
            Customers love receiving their garments ahead of the estimated date!
          </p>
          <div style={{ marginTop: '2rem', fontSize: '3rem', opacity: 0.2 }}>✨</div>
        </div>
      </div>
    </div>
  );
}

function getStatusColor(status: string) {
  switch (status) {
    case 'RECEIVED': return '#3b82f6';
    case 'PROCESSING': return '#f59e0b';
    case 'READY': return '#10b981';
    case 'DELIVERED': return '#64748b';
    default: return '#cbd5e1';
  }
}
