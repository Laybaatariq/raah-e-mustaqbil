import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthLayout from '../../components/layout/AuthLayout';
import Button from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/ui/Toast';
import { Eye, EyeOff, Info } from '../../components/ui/icons';

export default function LoginPage() {
  const { login, isDemo } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/dashboard';

  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back', 'Your guidance path is ready.');
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in to your account"
      statement="Your next step starts here."
    >
      <div
        className="mt-6 rounded-lg p-6 sm:p-8"
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-line)',
          boxShadow: 'var(--shadow-card)',
          transition: 'background-color 300ms ease, border-color 300ms ease',
        }}
      >
        {isDemo && (
          <div className="flex items-start gap-2.5 bg-warning-soft border border-warning/20 rounded-md p-3 mb-5 text-xs text-warning">
            <Info size={15} className="shrink-0 mt-0.5" />
            <span>Backend offline — using a demonstration account. Enter any email and password to explore.</span>
          </div>
        )}

        <form onSubmit={onSubmit} noValidate>
          <Input
            id="email"
            type="email"
            label="Email"
            placeholder="you@example.com"
            autoComplete="email"
            value={form.email}
            onChange={set('email')}
            error={error && !form.email ? error : ''}
          />
          <div className="relative">
            <Input
              id="password"
              type={show ? 'text' : 'password'}
              label="Password"
              placeholder="Your password"
              autoComplete="current-password"
              value={form.password}
              onChange={set('password')}
              className="pr-11"
              error={error && !form.password ? error : ''}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-[38px] text-muted hover:text-forest"
              aria-label={show ? 'Hide password' : 'Show password'}
            >
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          <div className="flex items-center justify-between mt-2 mb-5">
            <label className="flex items-center gap-2 text-sm text-muted">
              <input type="checkbox" checked={form.remember} onChange={set('remember')} className="accent-sage w-4 h-4 rounded" />
              Remember me
            </label>
            <Link to="/forgot-password" className="text-sm text-sage hover:underline">
              Forgot password?
            </Link>
          </div>

          {error && <p className="error-text mb-3" role="alert">{error}</p>}

          <Button type="submit" variant="primary" size="lg" className="w-full" loading={loading}>
            Sign In
          </Button>
        </form>

        <p className="mt-5 text-sm text-muted text-center">
          New student?{' '}
          <Link to="/register" className="text-sage font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}