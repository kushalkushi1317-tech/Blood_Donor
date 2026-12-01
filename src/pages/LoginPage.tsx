import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { LifeDropLogo } from '../components/LifeDropLogo.tsx';
import { Mail, Lock, AlertCircle, ArrowRight, ShieldCheck, User, Users } from 'lucide-react';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const { login, demoLogin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const res = await login(email, password);
    setIsSubmitting(false);

    if (res.success) {
      onNavigate('home');
    } else {
      setError(res.error || 'Invalid credentials');
    }
  };

  const handleDemo = async (role: 'admin' | 'donor' | 'requester') => {
    setIsSubmitting(true);
    setError(null);
    const res = await demoLogin(role);
    setIsSubmitting(false);

    if (res.success) {
      if (role === 'admin') onNavigate('admin-dashboard');
      else if (role === 'donor') onNavigate('donor-dashboard');
      else onNavigate('requester-dashboard');
    } else {
      setError(res.error || 'Demo login failed');
    }
  };

  return (
    <div className="min-h-screen py-16 flex items-center justify-center bg-neutral-50 dark:bg-neutral-950 px-4 transition-colors">
      <div className="w-full max-w-md space-y-6">
        
        {/* Logo header */}
        <div className="text-center space-y-2">
          <div className="inline-block">
            <LifeDropLogo size="lg" />
          </div>
          <h1 className="text-2xl font-extrabold text-neutral-900 dark:text-white">
            Sign In to LifeDrop
          </h1>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Access your donor dashboard, manage availability, or track emergency blood requests.
          </p>
        </div>

        {/* 1-Click Demo Logins for Evaluator */}
        <div className="p-4 rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-red-600" />
            <span>Instant Evaluator Demo Access</span>
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleDemo('admin')}
              disabled={isSubmitting}
              className="py-2 px-2 text-xs font-bold rounded-xl bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900 transition-colors cursor-pointer"
            >
              👑 Admin
            </button>
            <button
              onClick={() => handleDemo('donor')}
              disabled={isSubmitting}
              className="py-2 px-2 text-xs font-bold rounded-xl bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
            >
              🩸 Donor
            </button>
            <button
              onClick={() => handleDemo('requester')}
              disabled={isSubmitting}
              className="py-2 px-2 text-xs font-bold rounded-xl bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors cursor-pointer"
            >
              🏥 Requester
            </button>
          </div>
        </div>

        {/* Standard Email Login */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-5">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. donor@lifedrop.org"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => onNavigate('forgot-password')}
                  className="text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-sm shadow-red-600/30 transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>{isSubmitting ? 'Signing In...' : 'Sign In'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>

          <div className="text-center pt-2 text-xs text-neutral-500">
            Don't have an account yet?{' '}
            <button
              onClick={() => onNavigate('register')}
              className="font-bold text-red-600 hover:underline cursor-pointer"
            >
              Create Account
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
