import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, CircleDollarSign, Building2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { PasswordStrengthMeter } from '../../components/auth/PasswordStrengthMeter';
import { evaluatePasswordStrength } from '../../utils/passwordStrength';
import { UserRole } from '../../types';

export const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('entrepreneur');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (evaluatePasswordStrength(password).score < 3) {
      setError('Please choose a stronger password');
      return;
    }

    setIsLoading(true);

    try {
      await register(name, email, password, role);
      navigate(role === 'entrepreneur' ? '/dashboard/entrepreneur' : '/dashboard/investor');
    } catch (err) {
      setError((err as Error).message);
      setIsLoading(false);
    }
  };

  const roleToggleClass = (selected: boolean) =>
    selected ? 'role-toggle role-toggle-active' : 'role-toggle role-toggle-inactive';

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join Business Nexus to connect with partners"
      maxWidth="md"
    >
      {error && (
        <div className="mb-4 flex items-start rounded-lg border border-error-500 bg-error-50 px-4 py-3 text-error-700">
          <AlertCircle size={18} className="mr-2 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label className="label-base">I am registering as a</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className={roleToggleClass(role === 'entrepreneur')}
              onClick={() => setRole('entrepreneur')}
            >
              <Building2 size={18} className="mr-2" />
              Entrepreneur
            </button>
            <button
              type="button"
              className={roleToggleClass(role === 'investor')}
              onClick={() => setRole('investor')}
            >
              <CircleDollarSign size={18} className="mr-2" />
              Investor
            </button>
          </div>
        </div>

        <Input
          label="Full name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          fullWidth
          startAdornment={<User size={18} />}
        />

        <Input
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          fullWidth
          startAdornment={<Mail size={18} />}
        />

        <div>
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
            startAdornment={<Lock size={18} />}
          />
          <PasswordStrengthMeter password={password} />
        </div>

        <Input
          label="Confirm password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          fullWidth
          startAdornment={<Lock size={18} />}
        />

        <div className="flex items-center">
          <input
            id="terms"
            name="terms"
            type="checkbox"
            required
            className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <label htmlFor="terms" className="ml-2 block text-sm text-slate-900">
            I agree to the{' '}
            <a href="#" className="font-medium text-primary-600 hover:text-primary-700">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="font-medium text-primary-600 hover:text-primary-700">
              Privacy Policy
            </a>
          </label>
        </div>

        <Button type="submit" fullWidth isLoading={isLoading}>
          Create account
        </Button>
      </form>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-slate-500">Or</span>
          </div>
        </div>
        <div className="mt-2 text-center">
          <p className="text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-primary-600 hover:text-primary-700">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};
