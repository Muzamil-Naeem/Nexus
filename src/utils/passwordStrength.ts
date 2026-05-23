export type PasswordStrength = 'weak' | 'fair' | 'good' | 'strong';

export interface PasswordStrengthResult {
  score: number;
  strength: PasswordStrength;
  label: string;
  checks: {
    length: boolean;
    uppercase: boolean;
    lowercase: boolean;
    number: boolean;
    special: boolean;
  };
}

export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;

  let strength: PasswordStrength = 'weak';
  let label = 'Weak';

  if (score >= 5) {
    strength = 'strong';
    label = 'Strong';
  } else if (score >= 4) {
    strength = 'good';
    label = 'Good';
  } else if (score >= 3) {
    strength = 'fair';
    label = 'Fair';
  }

  return { score, strength, label, checks };
}

export const strengthBarColor: Record<PasswordStrength, string> = {
  weak: 'bg-error-500',
  fair: 'bg-warning-500',
  good: 'bg-primary-500',
  strong: 'bg-success-500',
};
