import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { verifyEmail } from '../../api/auth';

export default function VerifyEmailPage() {
  const { token } = useParams();
  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        const result = await verifyEmail(token);
        if (!cancelled) {
          setStatus('success');
          setMessage(result);
        }
      } catch (err) {
        if (!cancelled) {
          setStatus('error');
          setMessage(err.message);
        }
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [token]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-[#eef2fb] to-brand-100 p-6 font-sans">
      <div className="w-full max-w-[420px] rounded-[28px] bg-white p-8 text-center shadow-[0_20px_40px_-10px_rgba(0,20,30,0.15)]">
        {status === 'verifying' && (
          <>
            <Loader2 className="mx-auto mb-3 h-10 w-10 animate-spin text-brand-400" aria-hidden="true" />
            <h1 className="mb-1 text-xl font-bold text-brand-900">Verifying your email…</h1>
            <p className="text-sm text-brand-400">This will just take a moment.</p>
          </>
        )}

        {status === 'success' && (
          <>
            <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-success-600" aria-hidden="true" />
            <h1 className="mb-1 text-xl font-bold text-brand-900">Email verified</h1>
            <p className="mb-6 text-sm text-brand-400">{message || 'Your email address has been confirmed.'}</p>
            <Link
              to="/signin"
              className="inline-block rounded-full bg-brand-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Sign in
            </Link>
          </>
        )}

        {status === 'error' && (
          <>
            <XCircle className="mx-auto mb-3 h-10 w-10 text-danger-600" aria-hidden="true" />
            <h1 className="mb-1 text-xl font-bold text-brand-900">Verification failed</h1>
            <p className="mb-6 text-sm text-brand-400">{message}</p>
            <Link
              to="/verify-email"
              className="inline-block rounded-full bg-brand-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Request a new link
            </Link>
          </>
        )}
      </div>
    </div>
  );
}