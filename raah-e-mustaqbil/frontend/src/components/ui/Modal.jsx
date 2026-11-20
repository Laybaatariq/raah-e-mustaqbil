import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from './icons';

export function Modal({ open, onClose, title, children, footer, size = 'md', labelledBy }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {/* Dark-mode aware backdrop */}
          <div
            className="absolute inset-0"
            style={{ background: 'rgba(0,0,0,0.60)' }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={`relative w-full ${widths[size]} rounded-lg shadow-panel max-h-[90vh] flex flex-col`}
            style={{
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-line)',
              transition: 'background-color 300ms ease, border-color 300ms ease',
            }}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: '1px solid var(--border-line)' }}
            >
              <h3
                id={labelledBy}
                className="font-manrope font-bold text-lg"
                style={{ color: 'var(--text-main)' }}
              >
                {title}
              </h3>
              <button
                onClick={onClose}
                className="p-1.5 rounded-md transition-colors"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--soft-green)';
                  e.currentTarget.style.color = 'var(--text-main)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-muted)';
                }}
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>
            </div>
            <div className="px-6 py-5 overflow-y-auto" style={{ color: 'var(--text-main)' }}>
              {children}
            </div>
            {footer && (
              <div
                className="px-6 py-4 flex justify-end gap-3"
                style={{ borderTop: '1px solid var(--border-line)' }}
              >
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = 'Confirm', danger }) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm">
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
        {message}
      </p>
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm rounded-xl border transition-colors"
          style={{
            background: 'var(--bg-surface)',
            color: 'var(--text-main)',
            borderColor: 'var(--border-line)',
          }}
        >
          Cancel
        </button>
        <button
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className={`px-4 py-2 text-sm rounded-xl text-white transition-colors ${danger ? 'bg-[var(--danger)] hover:opacity-90' : 'bg-[var(--sage)] hover:opacity-90'}`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}