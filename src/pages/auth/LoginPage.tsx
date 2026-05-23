import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  CircleDollarSign,
  Building2,
  LogIn,
  AlertCircle,
  Shield,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { OtpInput } from '../../components/auth/OtpInput';
import { UserRole } from '../../types';

const DEMO_OTP = '123456';

type LoginStep = 'credentials' | 'otp';

export const LoginPage: React.FC = () => {
  const [step, setStep] = useState<LoginStep>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('entrepreneur');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { login, validateCredentials } = useAuth();
  const navigate = useNavigate();

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await validateCredentials(email, password, role);
      setStep('otp');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (otp !== DEMO_OTP) {
      setError('Invalid verification code. Demo code is 123456.');
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password, role);
      navigate(role === 'entrepreneur' ? '/dashboard/entrepreneur' : '/dashboard/investor');
    } catch (err) {
      setError((err as Error).message);
      setIsLoading(false);
    }
  };

  const fillDemoCredentials = (userRole: UserRole) => {
    if (userRole === 'entrepreneur') {
      setEmail('sarah@techwave.io');
      setPassword('password123');
    } else {
      setEmail('michael@vcinnovate.com');
      setPassword('password123');
    }
    setRole(userRole);
  };

  const roleToggleClass = (selected: boolean) =>
    selected ? 'role-toggle role-toggle-active' : 'role-toggle role-toggle-inactive';

  if (step === 'otp') {
    return (
      <AuthLayout
        title="Two-factor authentication"
        subtitle={`Enter the 6-digit code sent to ${email}`}
        maxWidth="md"
        icon={<Shield className="h-12 w-12 text-primary-600" aria-hidden />}
      >
        {error && (
          <div className="mb-4 flex items-start rounded-lg border border-error-500 bg-error-50 px-4 py-3 text-error-700">
            <AlertCircle size={18} className="mr-2 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="mb-4 rounded-lg bg-primary-50 border border-primary-200 px-4 py-3 text-sm text-primary-800">
          <strong>Demo:</strong> use code <code className="font-mono font-bold">123456</code>
        </div>

        <form className="space-y-6" onSubmit={handleOtpSubmit}>
          <OtpInput value={otp} onChange={setOtp} disabled={isLoading} />

          <Button type="submit" fullWidth isLoading={isLoading} leftIcon={<Shield size={18} />}>
            Verify & sign in
          </Button>

          <Button
            type="button"
            variant="ghost"
            fullWidth
            leftIcon={<ArrowLeft size={18} />}
            onClick={() => {
              setStep('credentials');
              setOtp('');
              setError(null);
            }}
          >
            Back to login
          </Button>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Sign in to Business Nexus"
      subtitle="Connect with investors and entrepreneurs"
      maxWidth="md"
    >
      {error && (
        <div className="mb-4 flex items-start rounded-lg border border-error-500 bg-error-50 px-4 py-3 text-error-700">
          <AlertCircle size={18} className="mr-2 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form className="space-y-6" onSubmit={handleCredentialsSubmit}>
        <div>
          <label className="label-base">I am a</label>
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
          label="Email address"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          fullWidth
          startAdornment={<User size={18} />}
        />

        <Input
          label="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          fullWidth
        />

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">
              Remember me
            </label>
          </div>
          <div className="text-sm">
            <Link to="/forgot-password" className="font-medium text-primary-600 hover:text-primary-700">
              Forgot password?
            </Link>
          </div>
        </div>

        <Button type="submit" fullWidth isLoading={isLoading} leftIcon={<LogIn size={18} />}>
          Continue to 2FA
        </Button>
      </form>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-slate-500">Demo Accounts</span>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={() => fillDemoCredentials('entrepreneur')}
            leftIcon={<Building2 size={16} />}
          >
            Entrepreneur Demo
          </Button>
          <Button
            variant="outline"
            onClick={() => fillDemoCredentials('investor')}
            leftIcon={<CircleDollarSign size={16} />}
          >
            Investor Demo
          </Button>
        </div>
      </div>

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
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-medium text-primary-600 hover:text-primary-700">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};
