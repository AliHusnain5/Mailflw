import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { KeyRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { resetPassword } from '../../api/auth';
import PasswordField from './components/PasswordField';
import PasswordStrengthMeter from './components/PasswordStrengthMeter';
import Button from './components/Button';
import AlertBanner from './components/AlertBanner';
import { evaluatePassword } from '../../utils/passwordStrength';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { setSessionUser } = useAuth();

  const [form, setForm] = useState({ password: '', confirmPassword: '' });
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
    if (!form.password) {
      errors.password = 'Password is required.';
    } else {
      const { isValid, requirements, weakReason } = evaluatePassword(form.password);
      if (!isValid) {
        const firstUnmet = requirements.find((r) => !r.met);
        errors.password = weakReason || `Password needs: ${firstUnmet?.label.toLowerCase()}.`;
      }
    }
    if (!form.confirmPassword) errors.confirmPassword = 'Please confirm your password.';
    else if (form.confirmPassword !== form.password) errors.confirmPassword = 'Passwords do not match.';

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiMessage(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const user = await resetPassword(token, form.password);
      setSessionUser?.(user);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setApiMessage({ text: err.message, variant: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-50 via-[#eef2fb] to-brand-100 p-6 font-sans">
      <div className="w-full max-w-[420px] rounded-[28px] bg-white p-8 shadow-[0_20px_40px_-10px_rgba(0,20,30,0.15)]">
        <KeyRound className="mb-1 h-6 w-6 text-brand-500" aria-hidden="true" />
        <h1 className="mb-0.5 text-2xl font-bold tracking-tight text-brand-900">Set a new password</h1>
        <p className="mb-5 text-sm text-brand-400">Choose a strong password you haven&apos;t used before.</p>

        <hr className="mb-5 border-t-[1.5px] border-brand-100" />

        <AlertBanner message={apiMessage?.text} variant={apiMessage?.variant} />

        <form onSubmit={handleSubmit} noValidate>
          <PasswordField
            id="newPasswordInput"
            label="New password"
            placeholder="••••••••"
            required
            autoComplete="new-password"
            value={form.password}
            onChange={updateField('password')}
            error={fieldErrors.password}
          />
          <PasswordStrengthMeter password={form.password} />
          <PasswordField
            id="confirmNewPasswordInput"
            label="Confirm new password"
            placeholder="••••••••"
            required
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={updateField('confirmPassword')}
            error={fieldErrors.confirmPassword}
          />

          <Button type="submit" isLoading={isSubmitting} loadingText="Updating password…" className="mt-2">
            Update password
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