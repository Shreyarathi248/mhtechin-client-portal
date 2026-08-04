import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import { RedirectIfAuthed } from '@/components/auth/RouteGuards';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Form';
import { AuthShell, ErrorBanner } from '@/pages/Signup';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    email: location.state?.verifiedEmail || '',
    password: '',
    remember: true,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (ev) => {
    ev.preventDefault();
    setServerError('');
    const e = {};
    if (!form.email.trim()) e.email = 'Email is required';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    if (Object.keys(e).length) return;
    const res = login({ email: form.email.trim().toLowerCase(), password: form.password });
    if (res.error) {
      if (res.unverified) {
        navigate('/verify', { state: { email: form.email.trim().toLowerCase() } });
        return;
      }
      setServerError(res.error);
      return;
    }
    navigate('/dashboard');
  };

  return (
    <RedirectIfAuthed>
      <AuthShell title="Welcome back" subtitle="Log in to access your MHTECHIN client portal.">
        <form onSubmit={submit} className="space-y-4">
          {serverError && <ErrorBanner text={serverError} />}
          <Input label="Email" name="email" type="email" placeholder="jane@company.com" value={form.email} onChange={set('email')} error={errors.email} icon={<Mail size={16} />} />
          <Input label="Password" name="password" type="password" placeholder="Your password" value={form.password} onChange={set('password')} error={errors.password} icon={<Lock size={16} />} />
          <div className="flex items-center justify-between">
            <Checkbox id="remember" label="Remember me" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} />
            <button type="button" className="text-sm text-primary-600 hover:underline font-medium">Forgot password?</button>
          </div>
          <Button type="submit" className="w-full" size="lg" rightIcon={<ArrowRight size={18} />}>Login</Button>
        </form>
        <p className="mt-6 text-center text-sm text-sub">
          Don't have an account?{' '}
          <Link to="/signup" className="font-medium text-primary-600 hover:underline">Sign up</Link>
        </p>
      </AuthShell>
    </RedirectIfAuthed>
  );
}
