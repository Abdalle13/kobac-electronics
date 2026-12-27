import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Mail, ArrowLeft, MailCheck } from 'lucide-react';
import { forgotPassword, clearAuthStatus } from '../redux/slices/authSlice';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import AuthSplitLayout from '../components/layout/AuthSplitLayout';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearAuthStatus());
  }, [dispatch]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(forgotPassword({ email }));
  };

  return (
    <AuthSplitLayout
      title="Reset Password"
      subtitle="Enter your email and we will send you a reset link."
    >
      {message ? (
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-success/15 text-success mb-4">
            <MailCheck className="w-7 h-7" />
          </div>
          <p className="text-muted text-sm mb-3">{message}</p>
          <p className="text-muted text-xs mb-8">
            Can&apos;t find it? Check your <span className="text-fg font-medium">spam</span> or
            <span className="text-fg font-medium"> promotions</span> folder. The link expires in 30 minutes.
          </p>
          <Link to="/login">
            <Button variant="secondary" className="w-full">Back to Sign In</Button>
          </Link>
        </div>
      ) : (
        <>
          {error && (
            <div className="bg-danger/10 border border-danger/30 text-danger px-4 py-2.5 rounded-xl mb-4 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={submitHandler} className="space-y-2">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              icon={Mail}
            />

            <Button
              type="submit"
              className="w-full !mt-6 py-3.5 h-auto text-sm font-semibold rounded-xl"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-line text-center">
            <Link to="/login" className="inline-flex items-center gap-2 text-[13px] text-muted hover:text-fg transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
            </Link>
          </div>
        </>
      )}
    </AuthSplitLayout>
  );
};

export default ForgotPasswordPage;
