'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GARMENTS, CURRENCY } from '@/lib/constants';

export default function CreateOrder() {
  const router = useRouter();
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [items, setItems] = useState([{ garmentType: '', quantity: 1, pricePerItem: 0 }]);
  const [loading, setLoading] = useState(false);

  const addItem = () => setItems([...items, { garmentType: '', quantity: 1, pricePerItem: 0 }]);
  
  const updateItem = (index: number, field: string, value: string | number) => {
    const newItems = [...items];
    let updatedItem = { ...newItems[index], [field]: value };
    
    // Auto-update price if type is changed
    if (field === 'garmentType') {
      const selectedGarment = GARMENTS.find(g => g.type === value);
      if (selectedGarment) {
        updatedItem.pricePerItem = selectedGarment.price;
      }
    }
    
    newItems[index] = updatedItem as any;
    setItems(newItems);
  };
  
  const removeItem = (index: number) => setItems(items.filter((_, i) => i !== index));

  const total = items.reduce((sum, item) => sum + (Number(item.quantity) * Number(item.pricePerItem)), 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerName, customerPhone, items })
      });
      if (res.ok) {
        router.push('/orders');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '700px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem' }}>Create New Order</h1>

      <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div>
            <label className="label">Customer Name</label>
            <input required className="input" placeholder="Full name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
          </div>
          <div>
            <label className="label">Phone Number</label>
            <input required type="tel" className="input" placeholder="+91 ..." value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} />
          </div>
        </div>

        <h3 style={{ 
          fontSize: '1.1rem', 
          fontWeight: 700, 
          marginBottom: '1.5rem', 
          paddingBottom: '0.75rem', 
          borderBottom: '2px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          Items Detail
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>Prices in {CURRENCY}</span>
        </h3>
        
        {items.map((item, index) => (
          <div key={index} style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', alignItems: 'flex-end' }}>
            <div style={{ flex: 3 }}>
              <label className="label">Garment Type</label>
              <select 
                required 
                className="input" 
                value={item.garmentType} 
                onChange={e => updateItem(index, 'garmentType', e.target.value)}
              >
                <option value="">Select an item...</option>
                {GARMENTS.map(g => (
                  <option key={g.type} value={g.type}>{g.type} ({CURRENCY}{g.price})</option>
                ))}
                <option value="Other">Other (Custom Price)</option>
              </select>
            </div>
            
            <div style={{ flex: 1 }}>
              <label className="label">Quantity</label>
              <input 
                required 
                type="number" 
                min="1" 
                className="input" 
                value={item.quantity} 
                onChange={e => updateItem(index, 'quantity', e.target.value)} 
              />
            </div>
            
            <div style={{ flex: 1.5 }}>
              <label className="label">Price ({CURRENCY})</label>
              <input 
                required 
                type="number" 
                min="0" 
                step="1" 
                className="input" 
                value={item.pricePerItem} 
                onChange={e => updateItem(index, 'pricePerItem', e.target.value)} 
              />
            </div>
            
            {items.length > 1 && (
              <button 
                type="button" 
                className="btn btn-outline" 
                style={{ padding: '0.75rem', color: '#ef4444', borderColor: '#fee2e2' }} 
                onClick={() => removeItem(index)}
              >
                ✕
              </button>
            )}
          </div>
        ))}

        <button 
          type="button" 
          onClick={addItem} 
          className="btn btn-outline" 
          style={{ width: '100%', marginBottom: '2.5rem', borderStyle: 'dashed', color: 'var(--primary)' }}
        >
          + Add Another Garment
        </button>

        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          paddingTop: '2rem', 
          borderTop: '2px solid var(--border-color)' 
        }}>
          <div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Bill Amount</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>
              {CURRENCY}{total.toLocaleString('en-IN')}
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
            {loading ? 'Processing...' : 'Complete Order'}
          </button>
        </div>
      </form>
    </div>
  );
}
