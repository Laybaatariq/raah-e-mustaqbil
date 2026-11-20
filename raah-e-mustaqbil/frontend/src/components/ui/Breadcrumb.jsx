import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from './icons';

export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted flex-wrap">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            {i > 0 && <ChevronRight size={14} className="text-muted-soft" />}
            {item.to && !last ? (
              <Link to={item.to} className="hover:text-sage transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className={last ? 'text-forest font-medium' : ''}>{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}