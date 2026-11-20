import React from 'react';
import PublicNavbar from './PublicNavbar';
import Footer from './Footer';

/** Wraps marketing/public pages with the public navbar and footer. */
export default function PublicLayout({ children, hideFooter = false }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-main)', transition: 'background-color 300ms ease' }}>
      <PublicNavbar />
      <main className="flex-1 pt-0">{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}