import Link from 'next/link';

export default function LandingPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'radial-gradient(circle at top right, #e0e7ff, #f8fafc)',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div className="animate-fade-in" style={{ maxWidth: '800px' }}>
        <h1 style={{ 
          fontSize: '4rem', 
          fontWeight: 800, 
          letterSpacing: '-0.05em',
          marginBottom: '1.5rem',
          background: 'linear-gradient(to right, #2563eb, #7c3aed)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Freshness, Delivered.
        </h1>
        <p style={{ 
          fontSize: '1.25rem', 
          color: 'var(--text-muted)', 
          marginBottom: '2.5rem',
          lineHeight: 1.6
        }}>
          Quick Landry is your premium partner for expert dry cleaning and laundry services. 
          We combine state-of-the-art technology with delicate care to ensure your garments 
          always look and feel like new. From silk sarees to executive suits, we handle it all.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link href="/login" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            Get Started
          </Link>
          <Link href="/register" className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            Join Us
          </Link>
        </div>
      </div>

      <div style={{ 
        marginTop: '5rem', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '2rem',
        width: '100%',
        maxWidth: '1000px'
      }}>
        {[
          { title: 'Fast Turnaround', desc: 'Ready in as little as 24 hours.' },
          { title: 'Expert Handling', desc: 'Specially trained for luxury fabrics.' },
          { title: 'Eco-Friendly', desc: 'Using sustainable cleaning methods.' }
        ].map((feature, i) => (
          <div key={i} className="glass-panel" style={{ padding: '2rem', textAlign: 'left' }}>
            <h3 style={{ marginBottom: '0.75rem', fontWeight: 700 }}>{feature.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
