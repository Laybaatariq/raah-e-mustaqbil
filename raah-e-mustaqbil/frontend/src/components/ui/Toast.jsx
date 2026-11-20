import React, { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from './icons';

const ToastContext = createContext(null);

let toastId = 0;

const tones = {
  success: { icon: CheckCircle, cls: 'text-[var(--success)]', bar: 'bg-[var(--success)]' },
  error: { icon: AlertCircle, cls: 'text-[var(--danger)]', bar: 'bg-[var(--danger)]' },
  warning: { icon: AlertCircle, cls: 'text-[var(--warning)]', bar: 'bg-[var(--warning)]' },
  info: { icon: Info, cls: 'text-[var(--primary-green)]', bar: 'bg-[var(--primary-green)]' },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const push = useCallback((tone, title, message, duration = 4500) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, tone, title, message }]);
    if (duration) {
      setTimeout(() => dismiss(id), duration);
    }
    return id;
  }, [dismiss]);

  const toast = useCallback({
    success: (title, message) => push('success', title, message),
    error: (title, message) => push('error', title, message),
    warning: (title, message) => push('warning', title, message),
    info: (title, message) => push('info', title, message),
  }, [push]);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="fixed top-4 right-4 z-[120] flex flex-col gap-2.5 w-full max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => {
            const T = tones[t.tone] || tones.info;
            const Icon = T.icon;
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto rounded-md overflow-hidden flex items-start gap-3 p-4"
                style={{
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-line)',
                  boxShadow: 'var(--shadow-panel)',
                  transition: 'background-color 300ms ease, border-color 300ms ease',
                }}
                role="status"
              >
                <Icon size={18} className={`mt-0.5 shrink-0 ${T.cls}`} />
                <div className="min-w-0 flex-1">
                  <p
                    className="text-sm font-semibold"
                    style={{ color: 'var(--text-main)' }}
                  >
                    {t.title}
                  </p>
                  {t.message && (
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {t.message}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => dismiss(t.id)}
                  className="p-0.5 rounded transition-colors"
                  style={{ color: 'var(--text-muted)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-main)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; }}
                  aria-label="Dismiss notification"
                >
                  <X size={14} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
