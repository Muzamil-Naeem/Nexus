import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { AuthLayout } from '../../components/layout/AuthLayout';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { forgotPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await forgotPassword(email);
      setIsSubmitted(true);
    } catch {
      // Error is handled by the AuthContext
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle={`We've sent password reset instructions to ${email}`}
        maxWidth="md"
        icon={<Mail className="h-12 w-12 text-primary-600" aria-hidden />}
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-500">
            Didn&apos;t receive the email? Check your spam folder or try again.
          </p>
          <Button variant="outline" fullWidth onClick={() => setIsSubmitted(false)}>
            Try again
          </Button>
          <Link to="/login">
            <Button variant="ghost" fullWidth leftIcon={<ArrowLeft size={18} />}>
              Back to login
            </Button>
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email address and we'll send you instructions to reset your password."
      maxWidth="md"
      icon={<Mail className="h-12 w-12 text-primary-600" aria-hidden />}
    >
      <form className="space-y-6" onSubmit={handleSubmit}>
        <Input
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          fullWidth
          startAdornment={<Mail size={18} />}
        />

        <Button type="submit" fullWidth isLoading={isLoading}>
          Send reset instructions
        </Button>

        <Link to="/login">
          <Button variant="ghost" fullWidth leftIcon={<ArrowLeft size={18} />}>
            Back to login
          </Button>
        </Link>
      </form>
    </AuthLayout>
  );
};
