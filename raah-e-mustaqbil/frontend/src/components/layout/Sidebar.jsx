import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import NavIcon from './NavIcon';
import { navGroups } from './navConfig';

const STORAGE_KEY = 'raah-nav-collapsed';

function readCollapsed() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function BrandMark() {
  return (
    <span
      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
      style={{ background: 'var(--primary-green)' }}
      aria-hidden="true"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 5c3 0 5 2 7 8 2-6 4-8 7-8" />
        <path d="M12 13v6" />
      </svg>
    </span>
  );
}

export default function Sidebar({ open, onClose }) {
  const [collapsed, setCollapsed] = useState(readCollapsed);

  const toggleGroup = (id) => {
    setCollapsed((c) => {
      const next = { ...c, [id]: !c[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable: ignore */
      }
      return next;
    });
  };

  return (
    <>
      {/* Backdrop (mobile drawer only) */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[280px] lg:w-[264px] flex flex-col border-r transition-transform duration-200 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
        aria-label="Main navigation"
      >
        {/* Brand header */}
        <div
          className="h-14 px-3 flex items-center justify-between border-b shrink-0"
          style={{ borderColor: 'var(--border-line)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandMark />
            <div className="min-w-0 leading-tight">
              <p className="text-[13px] font-bold text-[var(--text-main)] truncate">Raah-e-Mustaqbil</p>
              <p className="text-[9px] tracking-[0.14em] uppercase text-[var(--text-muted)] truncate">
                Academic Intelligence
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden w-8 h-8 rounded-md flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-surface-elevated)]"
            aria-label="Close menu"
          >
            <NavIcon name="x" size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-2 py-2">
          {navGroups.map((group) => {
            const isCollapsed = group.title ? !!collapsed[group.id] : false;
            return (
              <div key={group.id} className={group.title ? 'mt-3' : ''}>
                {group.title && (
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    className="w-full flex items-center justify-between px-2 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                    aria-expanded={!isCollapsed}
                  >
                    <span>{group.title}</span>
                    <NavIcon
                      name="chevronDown"
                      size={12}
                      className={`transition-transform ${isCollapsed ? '-rotate-90' : ''}`}
                    />
                  </button>
                )}

                {!isCollapsed && (
                  <ul className="mt-0.5 space-y-0.5">
                    {group.items.map((item) => (
                      <li key={item.to}>
                        <NavLink
                          to={item.to}
                          end={item.to === '/dashboard'}
                          className={({ isActive }) =>
                            `relative flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] transition-colors ${
                              isActive
                                ? 'bg-[var(--soft-green)] text-[var(--text-main)] font-semibold'
                                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-main)]'
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              {isActive && (
                                <span
                                  className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r"
                                  style={{ background: 'var(--primary-green)' }}
                                  aria-hidden="true"
                                />
                              )}
                              <NavIcon name={item.icon} size={15} className="shrink-0" />
                              <span className="flex-1 truncate">{item.label}</span>
                              {item.isNew && (
                                <span
                                  className="text-[9px] font-semibold px-1.5 py-0.5 rounded border"
                                  style={{
                                    color: 'var(--primary-green)',
                                    background: 'var(--soft-green)',
                                    borderColor: 'var(--border-line)',
                                  }}
                                >
                                  New
                                </span>
                              )}
                            </>
                          )}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}