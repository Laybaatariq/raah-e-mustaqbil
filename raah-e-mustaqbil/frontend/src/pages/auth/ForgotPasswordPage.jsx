import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import Button from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { authService } from '../../services/authService';
import { useToast } from '../../components/ui/Toast';
import { CheckCircle } from '../../components/ui/icons';

export default function ForgotPasswordPage() {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) return toast.error('Enter a valid email');
    setLoading(true);
    try {
      await authService.forgotPassword(email);
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Reset your password" statement="We\u2019ll help you get back in.">
      <div
        className="mt-6 rounded-lg p-6 sm:p-8"
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-line)',
          boxShadow: 'var(--shadow-card)',
          transition: 'background-color 300ms ease, border-color 300ms ease',
        }}
      >
        {sent ? (
          <div className="text-center py-4">
            <span className="w-14 h-14 rounded-full bg-success-soft text-success flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={26} />
            </span>
            <h3 className="font-manrope font-bold text-lg text-forest">Check your email</h3>
            <p className="text-sm text-muted mt-2">
              If an account exists for <span className="font-medium text-forest">{email}</span>, we\u2019ve sent reset instructions.
            </p>
            <Link to="/login" className="inline-block mt-5 text-sm text-sage font-semibold hover:underline">
              Back to sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <p className="text-sm text-muted mb-5">
              Enter the email linked to your account and we\u2019ll send you a link to reset your password.
            </p>
            <Input id="email" type="email" label="Email" placeholder="you@example.com" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Button type="submit" variant="primary" size="lg" className="w-full mt-1" loading={loading}>
              Send reset link
            </Button>
            <p className="mt-5 text-sm text-muted text-center">
              <Link to="/login" className="text-sage font-semibold hover:underline">Back to sign in</Link>
            </p>
          </form>
        )}
      </div>
    </AuthLayout>
  );
}