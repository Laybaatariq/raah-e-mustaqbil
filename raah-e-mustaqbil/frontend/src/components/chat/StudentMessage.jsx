import React from 'react';
import { User } from '../ui/icons';

export default function StudentMessage({ children }) {
  return (
    <div className="flex justify-end">
      <div className="flex gap-3 items-start max-w-2xl">
        <div className="bg-sage-pale border border-sage-soft/50 text-forest rounded-md rounded-tr-none px-4 py-3 text-sm shadow-card">
          {children}
        </div>
        <span className="w-8 h-8 rounded-full bg-forest text-white flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
          <User size={15} />
        </span>
      </div>
    </div>
  );
}
