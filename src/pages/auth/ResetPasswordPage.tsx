import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { AuthLayout } from '../../components/layout/AuthLayout';

export const ResetPasswordPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const { resetPassword } = useAuth();
  const token = searchParams.get('token');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token || password !== confirmPassword) {
      return;
    }

    setIsLoading(true);

    try {
      await resetPassword(token, password);
      navigate('/login');
    } catch {
      // Error is handled by the AuthContext
    } finally {
      setIsLoading(false);
    }
  };

  if (!token) {
    return (
      <AuthLayout
        title="Invalid reset link"
        subtitle="This password reset link is invalid or has expired."
        maxWidth="md"
      >
        <Button fullWidth onClick={() => navigate('/forgot-password')}>
          Request new reset link
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your new password below"
      maxWidth="md"
      icon={<Lock className="h-12 w-12 text-primary-600" aria-hidden />}
    >
      <form className="space-y-6" onSubmit={handleSubmit}>
        <Input
          label="New password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          fullWidth
          startAdornment={<Lock size={18} />}
        />

        <Input
          label="Confirm new password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          fullWidth
          startAdornment={<Lock size={18} />}
          error={password !== confirmPassword ? 'Passwords do not match' : undefined}
        />

        <Button type="submit" fullWidth isLoading={isLoading}>
          Reset password
        </Button>
      </form>
    </AuthLayout>
  );
};
