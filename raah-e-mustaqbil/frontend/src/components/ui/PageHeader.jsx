import React from 'react';
import Breadcrumb from './Breadcrumb';

export default function PageHeader({ kicker, title, subtitle, breadcrumb, actions, className = '' }) {
  return (
    <div className={`mb-8 ${className}`}>
      {breadcrumb && breadcrumb.length > 0 && (
        <div className="mb-3">
          <Breadcrumb items={breadcrumb} />
        </div>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          {kicker && <p className="kicker mb-2">{kicker}</p>}
          <h1 className="font-manrope font-extrabold text-2xl sm:text-3xl text-forest text-balance">{title}</h1>
          {subtitle && <p className="mt-2 text-muted leading-relaxed text-[0.9375rem]">{subtitle}</p>}
        </div>
        {actions && <div className="flex gap-3">{actions}</div>}
      </div>
    </div>
  );
}