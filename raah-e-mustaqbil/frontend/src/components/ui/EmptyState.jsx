import React from 'react';
import Button from './Button';

/**
 * EmptyState — used across features when there is nothing to show.
 */
export default function EmptyState({ icon, title, description, actionLabel, onAction, actionTo, children }) {
  return (
    <div className="flex flex-col items-center text-center py-14 px-6">
      {icon && (
        <div className="w-14 h-14 rounded-full bg-sage-pale text-sage flex items-center justify-center mb-4">
          {icon}
        </div>
      )}
      <h3 className="font-manrope font-bold text-lg text-forest mb-1.5">{title}</h3>
      {description && <p className="text-sm text-muted max-w-md leading-relaxed mb-5">{description}</p>}
      {actionLabel && (
        <Button variant="primary" to={actionTo} onClick={onAction}>
          {actionLabel}
        </Button>
      )}
      {children}
    </div>
  );
}