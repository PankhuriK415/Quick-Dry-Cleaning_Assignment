'use client';

import { useEffect, useState } from 'react';
import { CURRENCY } from '@/lib/constants';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const fetchOrders = () => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (statusFilter) params.append('status', statusFilter);

    fetch(`/api/orders?${params.toString()}`)
      .then(res => res.json())
      .then(data => setOrders(data))
      .catch(console.error);
  };

  useEffect(() => {
    fetchOrders();
  }, [search, statusFilter]);

  const updateStatus = async (id: string, newStatus: string) => {
    await fetch(`/api/orders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    fetchOrders();
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Order Management</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input 
            className="input" 
            placeholder="Search name, phone or item..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '300px' }}
          />
          <select 
            className="input" 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ width: '180px' }}
          >
            <option value="">All Statuses</option>
            <option value="RECEIVED">Received</option>
            <option value="PROCESSING">Processing</option>
            <option value="READY">Ready</option>
            <option value="DELIVERED">Delivered</option>
          </select>
        </div>
      </div>

      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid var(--border-color)' }}>
              <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-muted)' }}>ORDER INFO</th>
              <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-muted)' }}>CUSTOMER</th>
              <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-muted)' }}>TOTAL AMOUNT</th>
              <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-muted)' }}>STATUS</th>
              <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-muted)' }}>EST. DELIVERY</th>
              <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-muted)' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }} className="table-row-hover">
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>#{order.id.slice(0, 8).toUpperCase()}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    By {order.user?.name || 'Unknown'}
                  </div>
                </td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ fontWeight: 600 }}>{order.customerName}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.customerPhone}</div>
                </td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary)' }}>
                    {CURRENCY}{order.totalAmount.toLocaleString('en-IN')}
                  </span>
                </td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <span style={{ 
                    padding: '0.4rem 0.8rem', 
                    borderRadius: '8px', 
                    fontSize: '0.75rem', 
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    backgroundColor: getStatusColor(order.status).bg,
                    color: getStatusColor(order.status).text
                  }}>
                    {order.status}
                  </span>
                </td>
                <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  {new Date(order.estimatedDeliveryDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <select 
                    className="input"
                    style={{ padding: '0.5rem', width: 'auto', fontSize: '0.85rem' }}
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                  >
                    <option value="RECEIVED">Received</option>
                    <option value="PROCESSING">Processing</option>
                    <option value="READY">Ready</option>
                    <option value="DELIVERED">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔍</div>
                  No orders found matches your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <style jsx>{`
        .table-row-hover:hover {
          background-color: rgba(248, 250, 252, 0.5);
        }
      `}</style>
    </div>
  );
}

function getStatusColor(status: string) {
  switch (status) {
    case 'RECEIVED': return { bg: '#e0f2fe', text: '#0369a1' };
    case 'PROCESSING': return { bg: '#fef3c7', text: '#b45309' };
    case 'READY': return { bg: '#dcfce7', text: '#15803d' };
    case 'DELIVERED': return { bg: '#f1f5f9', text: '#475569' };
    default: return { bg: '#f1f5f9', text: '#475569' };
  }
}
