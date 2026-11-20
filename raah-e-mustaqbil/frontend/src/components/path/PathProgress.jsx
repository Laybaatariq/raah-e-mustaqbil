import React from 'react';
import { motion } from 'framer-motion';
import { Check } from '../ui/icons';

/**
 * PathProgress — the signature "Raah" (path) motif.
 * A thin line of nodes showing progress through a journey.
 */
export default function PathProgress({ steps, currentIndex = 0, size = 'md', className = '' }) {
  const nodeSize = size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const labelSize = size === 'lg' ? 'text-sm' : 'text-xs';

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-start">
        {steps.map((step, i) => {
          const state = i < currentIndex ? 'done' : i === currentIndex ? 'active' : 'upcoming';
          return (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center w-16 sm:w-24">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.08, duration: 0.25 }}
                  className={`path-node ${nodeSize} border-2 text-xs font-bold`}
                  style={
                    state === 'done'
                      ? { background: 'var(--primary-green)', borderColor: 'var(--primary-green)', color: 'var(--bg-main)' }
                      : state === 'active'
                      ? { background: 'var(--bg-surface)', borderColor: 'var(--primary-green)', color: 'var(--primary-green)', boxShadow: '0 0 0 4px color-mix(in srgb, var(--primary-green) 15%, transparent)' }
                      : { background: 'var(--bg-surface)', borderColor: 'var(--border-line)', color: 'var(--text-muted)' }
                  }
                  aria-current={state === 'active' ? 'step' : undefined}
                >
                  {state === 'done' ? <Check size={14} /> : i + 1}
                </motion.div>
                <span
                  className={`mt-2 font-medium text-center leading-tight ${labelSize}`}
                  style={{ color: state === 'upcoming' ? 'var(--text-muted)' : 'var(--text-main)' }}
                >
                  {step}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="flex-1 pt-[15px] px-1">
                  <div className="h-0.5 rounded-full bg-line relative overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-sage"
                      initial={{ width: 0 }}
                      animate={{ width: state === 'done' ? '100%' : state === 'active' ? '50%' : '0%' }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
