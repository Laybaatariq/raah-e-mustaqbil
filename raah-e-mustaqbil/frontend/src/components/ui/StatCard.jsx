import React from 'react';
import { motion } from 'framer-motion';

/**
 * StatCard — summary metric used on the dashboard.
 */
export default function StatCard({ label, value, icon, trend, trendUp = true, onClick, to }) {
  const Wrapper = onClick ? 'button' : 'div';
  return (
    <Wrapper
      onClick={onClick}
      className={`card p-5 ${onClick ? 'card-hover card-interactive text-left w-full' : ''}`}
    >
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted mb-1">{label}</p>
          <p className="font-manrope font-extrabold text-2xl text-forest">{value}</p>
          {trend && (
            <p className={`text-xs font-medium mt-1.5 ${trendUp ? 'text-success' : 'text-warning'}`}>
              {trend}
            </p>
          )}
        </div>
        {icon && (
          <span className="w-10 h-10 rounded-md bg-sage-pale text-sage flex items-center justify-center shrink-0">
            {icon}
          </span>
        )}
      </div>
    </Wrapper>
  );
}