import { PartyPopper } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function DashboardPage() {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-[#eef2fb] to-brand-100 p-8 font-sans">
      <div className="mx-auto max-w-2xl rounded-[28px] bg-white p-8 shadow-[0_20px_40px_-10px_rgba(0,20,30,0.15)]">
        <h1 className="mb-1 flex items-center gap-2 text-2xl font-bold tracking-tight text-brand-900">
          Welcome back, {user?.name?.split(' ')[0] || 'there'}
          <PartyPopper className="h-6 w-6 text-amber-400" aria-hidden="true" />
        </h1>
        <p className="mb-6 text-sm text-brand-400">You&apos;re signed in as {user?.email}.</p>
        <button
          onClick={signOut}
          className="rounded-full bg-brand-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}