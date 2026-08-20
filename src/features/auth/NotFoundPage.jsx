import { Link } from 'react-router-dom';
import { MailQuestion } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-[#eef2fb] to-brand-100 p-6 font-sans">
      <div className="w-full max-w-[420px] rounded-[28px] bg-white p-8 text-center shadow-[0_20px_40px_-10px_rgba(0,20,30,0.15)]">
        <MailQuestion className="mx-auto mb-3 h-10 w-10 text-brand-400" aria-hidden="true" />
        <h1 className="mb-1 text-xl font-bold text-brand-900">Page not found</h1>
        <p className="mb-6 text-sm text-brand-400">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link
          to="/signin"
          className="inline-block rounded-full bg-brand-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Back to sign in
        </Link>
      </div>
    </div>
  );
}