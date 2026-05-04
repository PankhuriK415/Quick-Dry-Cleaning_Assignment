'use client';

import { usePathname } from 'next/navigation';
import Navigation from './Navigation';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPublicPage = pathname === '/' || pathname === '/login' || pathname === '/register';

  if (isPublicPage) {
    return <main>{children}</main>;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      <Navigation />
      <main style={{ 
        flex: 1, 
        padding: '3rem', 
        overflowY: 'auto',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {children}
      </main>
    </div>
  );
}
