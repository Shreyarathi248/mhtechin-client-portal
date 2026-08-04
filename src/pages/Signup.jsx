import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowRight, Check } from 'lucide-react';
import { RedirectIfAuthed } from '@/components/auth/RouteGuards';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Logo } from '@/components/layout/AppLayout';
import api from '@/services/api';

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const set = (k) => (e) =>
    setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};

    if (!form.name.trim()) e.name = 'Full name is required';

    if (!form.email.trim()) {
      e.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Enter a valid email';
    }

    if (!form.password) {
      e.password = 'Password is required';
    } else if (form.password.length < 6) {
      e.password = 'Password must be at least 6 characters';
    }

    if (form.confirm !== form.password) {
      e.confirm = 'Passwords do not match';
    }

    setErrors(e);

    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();

    setServerError('');

    if (!validate()) return;

    const email = form.email.trim().toLowerCase();

    try {
      const res = await api.post('/signup', {
        name: form.name.trim(),
        email,
        password: form.password,
      });

      localStorage.setItem('email', email);

      navigate('/verify', {
        state: {
          email,
        },
      });
    } catch (err) {
      setServerError(
        err.response?.data?.message ||
          'Signup failed.'
      );
    }
  };

  return (
    <RedirectIfAuthed>
      <AuthShell
        title="Create your account"
        subtitle="Start your onboarding journey with MHTECHIN."
      >
        <form onSubmit={submit} className="space-y-4">
          {serverError && <ErrorBanner text={serverError} />}

          <Input
            label="Full Name"
            name="name"
            placeholder="Jane Doe"
            value={form.name}
            onChange={set('name')}
            error={errors.name}
            icon={<UserIcon size={16} />}
          />

          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="jane@company.com"
            value={form.email}
            onChange={set('email')}
            error={errors.email}
            icon={<Mail size={16} />}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="At least 6 characters"
            value={form.password}
            onChange={set('password')}
            error={errors.password}
            icon={<Lock size={16} />}
          />

          <Input
            label="Confirm Password"
            name="confirm"
            type="password"
            placeholder="Re-enter password"
            value={form.confirm}
            onChange={set('confirm')}
            error={errors.confirm}
            icon={<Lock size={16} />}
          />

          <Button
            type="submit"
            className="w-full"
            size="lg"
            rightIcon={<ArrowRight size={18} />}
          >
            Register
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-sub">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-primary-600 hover:underline"
          >
            Login
          </Link>
        </p>
      </AuthShell>
    </RedirectIfAuthed>
  );
}

export function ErrorBanner({ text }) {
  return (
    <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
      {text}
    </div>
  );
}

export function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 bg-primary-500 text-white flex-col justify-between p-12 relative overflow-hidden">
        <Link to="/" className="flex items-center gap-2.5 relative z-10">
          <div className="h-8 w-8 rounded-lg bg-white/15 flex items-center justify-center font-bold text-sm">
            M
          </div>
          <span className="font-semibold text-[15px]">
            MHTECHIN
          </span>
        </Link>

        <div className="relative z-10">
          <h2 className="text-3xl font-bold leading-tight">
            The client portal that keeps your project on track.
          </h2>

          <ul className="mt-8 space-y-4">
            {[
              'Guided onboarding in minutes',
              'Sign your agreement digitally',
              'Track project progress in real time',
              'Earn rewards through referrals',
            ].map((f) => (
              <li
                key={f}
                className="flex items-center gap-3 text-white/90"
              >
                <span className="h-6 w-6 rounded-full bg-white/15 flex items-center justify-center">
                  <Check size={14} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-white/70 relative z-10">
          © {new Date().getFullYear()} MHTECHIN Technologies
        </p>

        <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-white/10" />
      </div>

      {/* Right form */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 bg-surface">
        <div className="w-full max-w-sm mx-auto">
          <Link
            to="/"
            className="lg:hidden flex items-center gap-2.5 mb-8"
          >
            <Logo />
            <span className="font-semibold text-ink text-[15px]">
              MHTECHIN
            </span>
          </Link>

          <h1 className="text-2xl font-bold text-ink tracking-tight">
            {title}
          </h1>

          <p className="mt-2 text-sm text-sub">
            {subtitle}
          </p>

          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}