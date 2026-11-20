import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import Button from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/ui/Toast';
import { Eye, EyeOff, Info } from '../../components/ui/icons';

export default function RegisterPage() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Tell us your name.';
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters.';
    if (form.confirm !== form.password) e.confirm = 'Passwords do not match.';
    return e;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    setErrors(e2);
    if (Object.keys(e2).length) return;
    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      toast.success('Account created', 'Now let\u2019s set up your journey.');
      navigate('/onboarding');
    } catch (err) {
      setErrors({ form: err.message || 'Unable to create your account.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create your student profile" statement="Bring your own path into focus.">
      <div
        className="mt-6 rounded-lg p-6 sm:p-8"
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-line)',
          boxShadow: 'var(--shadow-card)',
          transition: 'background-color 300ms ease, border-color 300ms ease',
        }}
      >
        <form onSubmit={onSubmit} noValidate>
          <Input id="name" label="Name" placeholder="Your full name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
          <Input id="email" type="email" label="Email" placeholder="you@example.com" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />

          <div className="relative">
            <Input id="password" type={show ? 'text' : 'password'} label="Password" placeholder="At least 6 characters" autoComplete="new-password" value={form.password} onChange={set('password')} className="pr-11" error={errors.password} />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-[38px] text-muted hover:text-forest" aria-label={show ? 'Hide password' : 'Show password'}>
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          <Input id="confirm" type={show ? 'text' : 'password'} label="Confirm password" placeholder="Re-enter your password" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} />

          {errors.form && <p className="error-text mb-3" role="alert">{errors.form}</p>}

          <Button type="submit" variant="primary" size="lg" className="w-full mt-1" loading={loading}>
            Continue
          </Button>
        </form>

        <p className="mt-5 text-xs text-muted flex items-start gap-2">
          <Info size={14} className="shrink-0 mt-0.5 text-muted-soft" />
          By continuing you agree to our terms. We use your details only to personalize your guidance.
        </p>

        <p className="mt-4 text-sm text-muted text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-sage font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}