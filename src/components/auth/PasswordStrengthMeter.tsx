import React, { useMemo } from 'react';
import { evaluatePasswordStrength, strengthBarColor } from '../../utils/passwordStrength';

interface PasswordStrengthMeterProps {
  password: string;
}

export const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({ password }) => {
  const result = useMemo(() => evaluatePasswordStrength(password), [password]);

  if (!password) return null;

  const widthPercent = (result.score / 5) * 100;

  return (
    <div className="mt-2 space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-600">Password strength</span>
        <span className="font-semibold text-slate-800">{result.label}</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${strengthBarColor[result.strength]}`}
          style={{ width: `${widthPercent}%` }}
        />
      </div>
      <ul className="grid grid-cols-2 gap-1 text-xs text-slate-500">
        <li className={result.checks.length ? 'text-success-600' : ''}>8+ characters</li>
        <li className={result.checks.uppercase ? 'text-success-600' : ''}>Uppercase letter</li>
        <li className={result.checks.lowercase ? 'text-success-600' : ''}>Lowercase letter</li>
        <li className={result.checks.number ? 'text-success-600' : ''}>Number</li>
        <li className={result.checks.special ? 'text-success-600' : ''}>Special character</li>
      </ul>
    </div>
  );
};
