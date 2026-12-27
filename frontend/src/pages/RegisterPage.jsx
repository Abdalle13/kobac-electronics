import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../redux/slices/authSlice';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import AuthSplitLayout from '../components/layout/AuthSplitLayout';
import { User, Mail, Lock } from 'lucide-react';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { userInfo, loading, error } = useSelector((state) => state.auth);

  const redirect = new URLSearchParams(location.search).get('redirect');

  useEffect(() => {
    if (userInfo) {
      navigate(redirect || (userInfo.role?.toLowerCase() === 'admin' ? '/dashboard' : '/'));
    }
  }, [userInfo, navigate, redirect]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
    } else {
      setMessage(null);
      dispatch(registerUser({ name, email, password }));
    }
  };

  return (
    <AuthSplitLayout
      title="Create Account"
      subtitle="Join Kobac Electronics to shop, track orders, and save favorites."
    >
      {message && (
        <div className="bg-danger/10 border border-danger/30 text-danger px-4 py-2.5 rounded-xl mb-4 text-sm text-center">
          {message}
        </div>
      )}

      {error && (
        <div className="bg-danger/10 border border-danger/30 text-danger px-4 py-2.5 rounded-xl mb-4 text-sm text-center">
          {error}
        </div>
      )}

      <form onSubmit={submitHandler} className="space-y-1">
        <Input
          label="Full Name"
          type="text"
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          icon={User}
        />
        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          icon={Mail}
        />
        <div className="grid sm:grid-cols-2 gap-3">
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            icon={Lock}
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            icon={Lock}
          />
        </div>

        <Button
          type="submit"
          className="w-full !mt-5 py-3.5 h-auto text-sm font-semibold rounded-xl"
          disabled={loading}
        >
          {loading ? 'Creating...' : 'Register'}
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-line text-center text-[13px] text-muted">
        Already have an account?{' '}
        <Link to={redirect ? `/login?redirect=${encodeURIComponent(redirect)}` : '/login'} className="text-fg font-bold hover:text-primary transition-colors">
          Sign In Here
        </Link>
      </div>
    </AuthSplitLayout>
  );
};

export default RegisterPage;
