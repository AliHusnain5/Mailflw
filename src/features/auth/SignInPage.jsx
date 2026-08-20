import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, ArrowRight, Lock, Zap, Check, Users, Star, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import TextField from './components/TextField';
import PasswordField from './components/PasswordField';
import Button from './components/Button';
import AlertBanner from './components/AlertBanner';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignInPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const [form, setForm] = useState({ email: '', password: '' });
  const [rememberMe, setRememberMe] = useState(true);
  const [fieldErrors, setFieldErrors] = useState({});
  const [apiMessage, setApiMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field) {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (fieldErrors[field]) setFieldErrors((prev) => ({ ...prev, [field]: null }));
      if (apiMessage?.variant === 'error') setApiMessage(null);
    };
  }

  function validate() {
    const errors = {};
    if (!form.email.trim()) errors.email = 'Email is required.';
    else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Enter a valid email address.';

    if (!form.password) errors.password = 'Password is required.';
    else if (form.password.length < 6) errors.password = 'Password must be at least 6 characters.';

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiMessage(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await signIn({ email: form.email.trim(), password: form.password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setApiMessage({ text: err.message, variant: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 p-4 font-sans sm:p-6">
      {/* Modern blurred orbs with soft blue tones */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-blue-300 opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-cyan-300 opacity-25 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-1/3 h-64 w-64 rounded-full bg-sky-300 opacity-20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 left-1/4 h-48 w-48 rounded-full bg-blue-200 opacity-20 blur-2xl" />

      {/* Card: glassmorphism with refined border and shadow */}
      <div className="relative flex h-full max-h-[780px] w-full max-w-[1100px] overflow-hidden rounded-[32px] border border-white/40 bg-white/40 shadow-2xl shadow-blue-200/40 backdrop-blur-2xl backdrop-saturate-150">
        
        {/* LEFT: sign-in form */}
        <div className="flex min-h-0 min-w-[300px] flex-1 basis-[55%] flex-col overflow-y-auto bg-white/30 p-6 pt-6 backdrop-blur-sm sm:p-8">
          <div className="flex items-center gap-2">
            <Mail className="h-6 w-6 text-blue-600" aria-hidden="true" />
            <span className="text-sm font-semibold text-blue-600">MailFlow</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-800">Welcome back</h1>
          <p className="mb-5 text-sm text-slate-500">Sign in to your account to continue</p>

          <hr className="mb-5 border-t border-slate-200/60" />

          <AlertBanner message={apiMessage?.text} variant={apiMessage?.variant} />

          <form onSubmit={handleSubmit} noValidate>
            <TextField
              id="emailInput"
              label="Email"
              type="email"
              placeholder="you@example.com"
              required
              autoComplete="email"
              value={form.email}
              onChange={updateField('email')}
              error={fieldErrors.email}
            />

            <PasswordField
              id="passwordInput"
              label="Password"
              placeholder="••••••••"
              required
              autoComplete="current-password"
              minLength={6}
              value={form.password}
              onChange={updateField('password')}
              error={fieldErrors.password}
            />

            <div className="mb-5 mt-1 flex flex-wrap items-center justify-between gap-1">
              <label className="flex cursor-pointer items-center gap-1.5 text-[0.78rem] text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                Remember me
              </label>
              <Link
                to="/forgot-password"
                className="rounded text-[0.78rem] font-medium text-blue-600 hover:text-blue-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              isLoading={isSubmitting}
              loadingText="Signing in…"
              className="!bg-blue-600 hover:!bg-blue-700 active:!bg-blue-800 w-full justify-center gap-2"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" /> Sign In
            </Button>

            <div className="mt-4 text-center text-sm text-slate-600">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="font-semibold text-blue-700 hover:underline">
                Register your company
              </Link>
            </div>
          </form>

          <div className="mt-6 flex flex-wrap justify-between border-t border-slate-200/60 pt-3.5 text-[0.65rem] text-slate-500">
            <span className="flex items-center gap-1">
              <Mail className="h-3 w-3" aria-hidden="true" /> Secure
            </span>
            <span className="flex items-center gap-1">
              <Lock className="h-3 w-3" aria-hidden="true" /> Encrypted
            </span>
          </div>
        </div>

        {/* RIGHT: promo panel — smooth blue gradient with glass effect */}
        <div className="relative hidden min-w-[200px] flex-1 basis-[35%] flex-col justify-center bg-gradient-to-br from-blue-600 via-sky-600 to-cyan-600 p-8 text-white md:flex">
          <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
          
          <div className="relative z-10">
            <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
              <Sparkles className="h-3 w-3" aria-hidden="true" /> pro
            </span>
            <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Zap className="h-6 w-6 text-yellow-300" aria-hidden="true" /> MailFlow Pro
            </h2>
            <p className="mb-4 text-sm text-white/80">Streamline your team&apos;s inbox with powerful tools.</p>

            <ul className="mb-6 mt-4 list-none space-y-1">
              {[
                'Shared inbox & labels',
                'Smart scheduling & reminders',
                'Analytics & team insights',
                'Enterprise-grade security',
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 border-b border-white/10 py-1.5 text-sm text-white/90 last:border-none">
                  <Check className="h-4 w-4 flex-shrink-0 text-yellow-300" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5 text-[0.65rem] text-white/70">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Trusted by 200+ teams</span>
              <span className="ml-auto flex gap-0.5 text-yellow-300" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-current" aria-hidden="true" />
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}