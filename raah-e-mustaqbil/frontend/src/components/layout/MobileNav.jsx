import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Bookmark, History, User } from '../ui/icons';

const items = [
  { to: '/dashboard', label: 'Home', icon: Home, end: true },
  { to: '/journey',   label: 'Journey', icon: History },
  { to: '/career',    label: 'Explore', icon: Compass },
  { to: '/saved',     label: 'Saved', icon: Bookmark },
  { to: '/profile',   label: 'Profile', icon: User },
];

/** Bottom navigation shown on mobile only. */
export default function MobileNav() {
  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-[var(--bg-surface)] border-t border-[var(--border-line)] px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
      aria-label="Bottom navigation"
    >
      <div className="grid grid-cols-5 py-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-1.5 text-[10px] font-semibold transition-colors ${
                isActive
                  ? 'text-[var(--primary-green,#536B5B)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`
            }
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}