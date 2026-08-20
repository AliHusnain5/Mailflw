const COMMON_PASSWORDS = new Set([
  'password', 'password1', 'password123', '12345678', '123456789',
  'qwerty123', 'letmein', 'letmein123', 'welcome123', 'admin123',
  'iloveyou', 'monkey123', 'dragon123', 'football', 'baseball',
  'sunshine', 'princess', 'trustno1', 'passw0rd', 'p@ssw0rd',
  'starwars', 'superman', 'master123', 'changeme1', 'test1234',
]);

export const PASSWORD_MIN_LENGTH = 10;

export const PASSWORD_REQUIREMENTS = [
  { key: 'length', label: `At least ${PASSWORD_MIN_LENGTH} characters`, test: (pw) => pw.length >= PASSWORD_MIN_LENGTH },
  { key: 'lowercase', label: 'A lowercase letter', test: (pw) => /[a-z]/.test(pw) },
  { key: 'uppercase', label: 'An uppercase letter', test: (pw) => /[A-Z]/.test(pw) },
  { key: 'digit', label: 'A number', test: (pw) => /\d/.test(pw) },
  { key: 'symbol', label: 'A symbol (e.g. ! @ # $)', test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

function hasTrivialPattern(password) {
  if (/^(.)\1{5,}$/.test(password)) return true;
  const lower = password.toLowerCase();
  const sequences = ['0123456789', 'abcdefghijklmnopqrstuvwxyz', 'qwertyuiop'];
  return sequences.some((seq) => {
    for (let i = 0; i <= seq.length - 6; i += 1) {
      const forward = seq.slice(i, i + 6);
      if (lower.includes(forward)) return true;
    }
    return false;
  });
}

export function evaluatePassword(password, { email, name } = {}) {
  const requirements = PASSWORD_REQUIREMENTS.map((rule) => ({
    ...rule,
    met: rule.test(password),
  }));

  const metCount = requirements.filter((r) => r.met).length;
  const allMet = metCount === requirements.length;

  let weakReason = null;
  if (password && COMMON_PASSWORDS.has(password.toLowerCase())) {
    weakReason = 'This password is too common.';
  } else if (password && hasTrivialPattern(password)) {
    weakReason = 'This password is too predictable.';
  } else if (email) {
    const localPart = email.split('@')[0]?.toLowerCase();
    if (localPart && localPart.length >= 4 && password.toLowerCase().includes(localPart)) {
      weakReason = "Your password shouldn't contain your email address.";
    }
  } else if (name) {
    const firstName = name.trim().split(/\s+/)[0]?.toLowerCase();
    if (firstName && firstName.length >= 4 && password.toLowerCase().includes(firstName)) {
      weakReason = "Your password shouldn't contain your name.";
    }
  }

  return {
    requirements,
    score: metCount,
    isWeak: !!weakReason,
    weakReason,
    isValid: allMet && !weakReason,
  };
}

export function strengthLabel(score, isWeak) {
  if (isWeak) return { text: 'Weak', color: 'bg-danger-600' };
  if (score <= 2) return { text: 'Weak', color: 'bg-danger-600' };
  if (score <= 4) return { text: 'Okay', color: 'bg-amber-500' };
  return { text: 'Strong', color: 'bg-success-600' };
}