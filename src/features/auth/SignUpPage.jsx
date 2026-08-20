import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  UserPlus,
  Mail,
  Zap,
  Check,
  Users,
  Star,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import TextField from './components/TextField';
import PasswordField from './components/PasswordField';
import PasswordStrengthMeter from './components/PasswordStrengthMeter';
import Button from './components/Button';
import AlertBanner from './components/AlertBanner';
import { evaluatePassword } from '../../utils/passwordStrength';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function PasswordMatchHint({ password, confirmPassword }) {
  if (!confirmPassword) return null;

  const matches = password.length > 0 && password === confirmPassword;

  return (
    <p
      className={`mb-3.5 -mt-2.5 flex items-center gap-1.5 pl-0.5 text-xs ${matches ? 'text-emerald-700' : 'text-rose-700'}`}
      aria-live="polite"
    >
      {matches ? (
        <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
      ) : (
        <AlertTriangle className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
      )}
      {matches ? 'Passwords match' : 'Passwords do not match'}
    </p>
  );
}

export default function SignUpPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    companyName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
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
    if (!form.name.trim()) errors.name = 'Your name is required.';
    if (!form.companyName.trim()) errors.companyName = 'Company name is required.';

    if (!form.email.trim()) errors.email = 'Work email is required.';
    else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Enter a valid email address.';

    if (!form.password) {
      errors.password = 'Password is required.';
    } else {
      const { isValid, requirements, weakReason } = evaluatePassword(form.password, {
        email: form.email,
        name: form.name,
      });
      if (!isValid) {
        const firstUnmet = requirements.find((r) => !r.met);
        errors.password = weakReason || `Password needs: ${firstUnmet?.label.toLowerCase()}.`;
      }
    }

    if (!form.confirmPassword) errors.confirmPassword = 'Please confirm your password.';
    else if (form.confirmPassword !== form.password) errors.confirmPassword = 'Passwords do not match.';

    if (!termsAccepted) errors.terms = 'Please agree to the Terms of Service and Privacy Policy.';

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiMessage(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const result = await signUp({
        name: form.name.trim(),
        companyName: form.companyName.trim(),
        email: form.email.trim(),
        password: form.password,
        termsAccepted: true,
      });
      if (result?.requiresEmailVerification) {
        navigate('/verify-email', { state: { email: form.email.trim() }, replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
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
        
        {/* LEFT: registration form */}
        <div className="flex min-h-0 min-w-[300px] flex-1 basis-[55%] flex-col overflow-y-auto bg-white/30 p-6 pt-6 backdrop-blur-sm sm:p-8">
          <div className="flex items-center gap-2">
            <UserPlus className="h-6 w-6 text-blue-600" aria-hidden="true" />
            <span className="text-sm font-semibold text-blue-600">MailFlow</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-800">Create your account</h1>
          <p className="mb-5 text-sm text-slate-500">Get your team set up on MailFlow in under a minute</p>

          <hr className="mb-5 border-t border-slate-200/60" />

          <AlertBanner message={apiMessage?.text} variant={apiMessage?.variant} />

          <form onSubmit={handleSubmit} noValidate>
            <TextField
              id="signupName"
              label="Your name"
              placeholder="Jordan Smith"
              required
              autoComplete="name"
              value={form.name}
              onChange={updateField('name')}
              error={fieldErrors.name}
            />

            <TextField
              id="signupCompany"
              label="Company name"
              placeholder="Acme Corp"
              required
              autoComplete="organization"
              value={form.companyName}
              onChange={updateField('companyName')}
              error={fieldErrors.companyName}
              hint="You can add more company details after signing up"
            />

            <TextField
              id="signupEmail"
              label="Work email"
              type="email"
              placeholder="you@company.com"
              required
              autoComplete="email"
              value={form.email}
              onChange={updateField('email')}
              error={fieldErrors.email}
            />

            <PasswordField
              id="signupPassword"
              label="Password"
              placeholder="Create a password"
              required
              autoComplete="new-password"
              value={form.password}
              onChange={updateField('password')}
              error={fieldErrors.password}
            />
            <PasswordStrengthMeter password={form.password} email={form.email} name={form.name} />

            <PasswordField
              id="signupConfirmPassword"
              label="Confirm password"
              placeholder="Re-enter password"
              required
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={updateField('confirmPassword')}
              error={fieldErrors.confirmPassword}
            />
            {!fieldErrors.confirmPassword && (
              <PasswordMatchHint password={form.password} confirmPassword={form.confirmPassword} />
            )}

            <div className="mb-1 mt-1 flex items-start gap-2.5 text-sm">
              <input
                type="checkbox"
                id="signupTerms"
                checked={termsAccepted}
                onChange={(e) => {
                  setTermsAccepted(e.target.checked);
                  if (fieldErrors.terms) setFieldErrors((prev) => ({ ...prev, terms: null }));
                }}
                aria-describedby={fieldErrors.terms ? 'signup-terms-error' : undefined}
                className="mt-0.5 h-[17px] w-[17px] flex-shrink-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="signupTerms" className="cursor-pointer leading-snug text-slate-600">
                I agree to the{' '}
                <a href="#terms" className="font-semibold text-blue-700 hover:underline">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#privacy" className="font-semibold text-blue-700 hover:underline">
                  Privacy Policy
                </a>
                <span aria-hidden="true" className="ml-0.5 font-bold text-rose-600">
                  *
                </span>
              </label>
            </div>
            {fieldErrors.terms && (
              <p id="signup-terms-error" className="mb-3 text-xs text-rose-600">
                {fieldErrors.terms}
              </p>
            )}

            <Button
              type="submit"
              isLoading={isSubmitting}
              loadingText="Creating account…"
              className="mt-4 !bg-blue-600 hover:!bg-blue-700 active:!bg-blue-800 w-full justify-center gap-2"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" /> Create account
            </Button>

            <div className="mt-4 text-center text-sm text-slate-600">
              Already have an account?{' '}
              <Link to="/signin" className="font-semibold text-blue-700 hover:underline">
                Sign in
              </Link>
            </div>
          </form>
        </div>

        {/* RIGHT: promo panel — smooth blue gradient with glass effect */}
        <div className="relative hidden min-w-[200px] flex-1 basis-[35%] flex-col justify-center bg-gradient-to-br from-blue-600 via-sky-600 to-cyan-600 p-8 text-white md:flex">
          <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
          
          <div className="relative z-10">
            <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
              <Sparkles className="h-3 w-3" aria-hidden="true" /> new workspace
            </span>
            <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold tracking-tight">
              <Mail className="h-6 w-6 text-yellow-300" aria-hidden="true" /> MailFlow
            </h2>
            <p className="mb-4 text-sm text-white/80">
              Everything your team needs to manage a shared inbox, in one place.
            </p>

            <ul className="mb-6 mt-4 list-none space-y-1">
              {[
                'Shared inbox & labels',
                'Smart scheduling & reminders',
                'Analytics & team insights',
                'Enterprise-grade security',
              ].map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2.5 border-b border-white/10 py-1.5 text-sm text-white/90 last:border-none"
                >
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