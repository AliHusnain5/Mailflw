import { useState } from 'react';
import { Link } from 'react-router-dom';
import { forgotPassword } from '../../api/auth';
import TextField from './components/TextField';
import Button from './components/Button';
import AlertBanner from './components/AlertBanner';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [apiMessage, setApiMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setApiMessage(null);

    if (!email.trim() || !EMAIL_RE.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');

    setIsSubmitting(true);
    try {
      const message = await forgotPassword(email.trim());
      setApiMessage({ text: message, variant: 'success' });
    } catch (err) {
      setApiMessage({ text: err.message, variant: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-[#eef2fb] to-brand-100 p-6 font-sans">
      <div className="w-full max-w-[420px] rounded-[28px] bg-white p-8 shadow-[0_20px_40px_-10px_rgba(0,20,30,0.15)]">
        <h1 className="mb-0.5 text-2xl font-bold tracking-tight text-brand-900">Reset your password</h1>
        <p className="mb-5 text-sm text-brand-400">We&apos;ll email you a link to set a new one.</p>

        <hr className="mb-5 border-t-[1.5px] border-brand-100" />

        <AlertBanner message={apiMessage?.text} variant={apiMessage?.variant} />

        <form onSubmit={handleSubmit} noValidate>
          <TextField
            id="forgotEmailInput"
            label="Email"
            type="email"
            placeholder="you@example.com"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            error={error}
          />

          <Button type="submit" isLoading={isSubmitting} loadingText="Sending link…">
            Send reset link
          </Button>

          <div className="mt-4 text-center text-sm text-brand-600">
            <Link to="/signin" className="font-semibold text-brand-700 hover:underline">
              Back to sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}