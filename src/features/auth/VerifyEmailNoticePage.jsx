import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { resendVerification } from '../../api/auth';
import TextField from './components/TextField';
import Button from './components/Button';
import AlertBanner from './components/AlertBanner';

const RESEND_COOLDOWN_SECONDS = 60;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function VerifyEmailNoticePage() {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [emailError, setEmailError] = useState('');
  const [apiMessage, setApiMessage] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setInterval(() => setCooldown((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  async function handleResend(e) {
    e.preventDefault();
    setApiMessage(null);

    if (!email.trim() || !EMAIL_RE.test(email.trim())) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setEmailError('');

    setIsSending(true);
    try {
      const message = await resendVerification(email.trim());
      setApiMessage({ text: message, variant: 'success' });
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      setApiMessage({ text: err.message, variant: 'error' });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-[#eef2fb] to-brand-100 p-6 font-sans">
      <div className="w-full max-w-[420px] rounded-[28px] bg-white p-8 text-center shadow-[0_20px_40px_-10px_rgba(0,20,30,0.15)]">
        <MailCheck className="mx-auto mb-3 h-10 w-10 text-brand-500" aria-hidden="true" />
        <h1 className="mb-1 text-xl font-bold text-brand-900">Check your inbox</h1>
        <p className="mb-6 text-sm text-brand-400">
          We&apos;ve sent a verification link{email ? ` to ${email}` : ''}. Click it to activate your account.
        </p>

        <AlertBanner message={apiMessage?.text} variant={apiMessage?.variant} />

        <form onSubmit={handleResend} noValidate className="text-left">
          {!location.state?.email && (
            <TextField
              id="resendEmailInput"
              label="Email"
              type="email"
              placeholder="you@example.com"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError('');
              }}
              error={emailError}
            />
          )}

          <Button type="submit" isLoading={isSending} loadingText="Sending…" disabled={cooldown > 0}>
            {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Resend verification email'}
          </Button>
        </form>

        <div className="mt-4 text-center text-sm text-brand-600">
          <Link to="/signin" className="font-semibold text-brand-700 hover:underline">
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
}