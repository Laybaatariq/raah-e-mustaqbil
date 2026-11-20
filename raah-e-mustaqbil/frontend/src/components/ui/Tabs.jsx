import React from 'react';

/**
 * Tabs — accessible tab bar. Items: [{ id, label, icon? }]
 */
export default function Tabs({ items, active, onChange, className = '' }) {
  return (
    <div role="tablist" className={`flex gap-1 border-b border-line overflow-x-auto ${className}`}>
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={`relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
              isActive ? 'text-sage-dark' : 'text-muted hover:text-forest'
            }`}
          >
            {item.icon}
            {item.label}
            {isActive && <span className="absolute inset-x-2 -bottom-px h-0.5 bg-sage rounded-full" />}
          </button>
        );
      })}
    </div>
  );
}