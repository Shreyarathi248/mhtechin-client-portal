import { useRef, useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, RefreshCw, Mail } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import { RedirectIfAuthed } from '@/components/auth/RouteGuards';
import Button from '@/components/ui/Button';
import { AuthShell, ErrorBanner } from '@/pages/Signup';

export default function EmailVerification() {
  const { verify, resendOtp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';
  const hintOtp = location.state?.otp || '';
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const inputs = useRef([]);

  useEffect(() => {
    if (hintOtp) setInfo(`Demo code: ${hintOtp} (in production this is emailed)`);
  }, [hintOtp]);

  const setDigit = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    if (val && i < 5) inputs.current[i + 1]?.focus();
  };

  const onKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) inputs.current[i - 1]?.focus();
  };

  const onPaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (text.length) {
      const next = text.split('');
      while (next.length < 6) next.push('');
      setDigits(next);
      inputs.current[Math.min(text.length, 5)]?.focus();
    }
  };

  const submit = (ev) => {
    ev.preventDefault();
    setError('');
    const otp = digits.join('');
    if (otp.length !== 6) {
      setError('Please enter the 6-digit code.');
      return;
    }
    const res = verify({ email, otp });
    if (res.error) {
      setError(res.error);
      return;
    }
    navigate('/login', { state: { verifiedEmail: email } });
  };

  const resend = () => {
    setError('');
    setInfo('');
    const res = resendOtp({ email });
    if (res.error) setError(res.error);
    else setInfo(`New demo code: ${res.otp}`);
  };

  return (
    <RedirectIfAuthed>
      <AuthShell title="Verify your email" subtitle={`Enter the 6-digit code sent to ${email || 'your email'}.`}>
        <form onSubmit={submit} className="space-y-5">
          {error && <ErrorBanner text={error} />}
          {info && (
            <div className="rounded-lg bg-primary-50 border border-primary-100 px-4 py-3 text-sm text-primary-700 flex items-center gap-2">
              <Mail size={16} /> {info}
            </div>
          )}
          <div className="flex gap-2 justify-between" onPaste={onPaste}>
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => (inputs.current[i] = el)}
                value={d}
                onChange={(e) => setDigit(i, e.target.value)}
                onKeyDown={(e) => onKeyDown(i, e)}
                inputMode="numeric"
                maxLength={1}
                className="h-14 w-12 rounded-lg border border-line bg-white text-center text-xl font-semibold text-ink focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              />
            ))}
          </div>
          <Button type="submit" className="w-full" size="lg" rightIcon={<ArrowRight size={18} />}>Verify</Button>
        </form>
        <div className="mt-6 flex items-center justify-between text-sm">
          <Link to="/signup" className="text-sub hover:text-ink">Back to signup</Link>
          <button onClick={resend} className="text-primary-600 hover:underline flex items-center gap-1.5 font-medium">
            <RefreshCw size={14} /> Resend code
          </button>
        </div>
      </AuthShell>
    </RedirectIfAuthed>
  );
}
