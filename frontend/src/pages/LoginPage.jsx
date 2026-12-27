import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../redux/slices/authSlice';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import AuthSplitLayout from '../components/layout/AuthSplitLayout';
import { Mail, Lock } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { userInfo, loading, error } = useSelector((state) => state.auth);

  const params = new URLSearchParams(location.search);
  const redirect = params.get('redirect');
  const expired = params.get('expired');

  useEffect(() => {
    if (userInfo) {
      const role = userInfo.role?.toLowerCase();
      if (redirect) navigate(redirect);
      else if (role === 'admin') navigate('/dashboard');
      else if (role === 'rider') navigate('/rider');
      else navigate('/');
    }
  }, [userInfo, navigate, redirect]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <AuthSplitLayout
      title="Sign In"
      subtitle="Welcome back! Please enter your account details."
    >
      {expired && !error && (
        <div className="bg-surface-2 border border-line text-muted px-4 py-2.5 rounded-xl mb-4 text-sm text-center">
          Your session expired. Please sign in again.
        </div>
      )}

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
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          icon={Lock}
        />

        <div className="flex justify-end -mt-1">
          <Link to="/forgot-password" className="text-[12px] text-muted hover:text-primary transition-colors font-medium">
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          className="w-full !mt-6 py-3.5 h-auto text-sm font-semibold rounded-xl"
          disabled={loading}
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-line text-center text-[13px] text-muted">
        New Customer?{' '}
        <Link to={redirect ? `/register?redirect=${encodeURIComponent(redirect)}` : '/register'} className="text-fg font-bold hover:text-primary transition-colors">
          Register Here
        </Link>
      </div>
    </AuthSplitLayout>
  );
};

export default LoginPage;
