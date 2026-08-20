import { Check, X } from 'lucide-react';
import { evaluatePassword, strengthLabel } from '../../../utils/passwordStrength';

export default function PasswordStrengthMeter({ password, email, name }) {
  if (!password) return null;

  const { requirements, score, isWeak, weakReason } = evaluatePassword(password, { email, name });
  const { text, color } = strengthLabel(score, isWeak);
  const filledBars = isWeak ? 1 : score;

  return (
    <div className="mb-3.5 -mt-2" aria-live="polite">
      <div className="mb-2 flex items-center gap-2">
        <div className="flex flex-1 gap-1" role="presentation">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${i < filledBars ? color : 'bg-brand-100'}`}
            />
          ))}
        </div>
        <span className="text-xs font-medium text-brand-500">{text}</span>
      </div>

      <ul className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
        {requirements.map((req) => (
          <li key={req.key} className="flex items-center gap-1.5 text-xs">
            {req.met ? (
              <Check className="h-3.5 w-3.5 flex-shrink-0 text-success-600" aria-hidden="true" />
            ) : (
              <X className="h-3.5 w-3.5 flex-shrink-0 text-brand-300" aria-hidden="true" />
            )}
            <span className={req.met ? 'text-brand-600' : 'text-brand-400'}>{req.label}</span>
          </li>
        ))}
      </ul>

      {isWeak && weakReason && <p className="mt-1.5 text-xs text-danger-700">{weakReason}</p>}
    </div>
  );
}