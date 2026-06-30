import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Card, Input, Button, Badge } from '../components/Primitives';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { Mail, Lock, ShieldCheck, ArrowRight, Key, ArrowLeft, RefreshCw } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { signIn, forgotPassword, resetPassword, user, role } = useAuth();
  const { organizations } = useDatabase();
  const org = organizations?.[0];

  // "signin" | "forgot" | "reset" | "verify"
  const [mode, setMode] = useState<'signin' | 'forgot' | 'reset' | 'verify'>('signin');
  
  // Form inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Check if reset token/type is in query params to show reset password screen
  useEffect(() => {
    const type = searchParams.get('type');
    if (type === 'recovery' || window.location.hash.includes('recovery') || window.location.hash.includes('reset-password')) {
      setMode('reset');
    }
  }, [searchParams]);

  // Handle automatic redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const { error } = await signIn(email, password);
      if (error) {
        setErrorMsg(error.message || 'Invalid email or password. Please try again.');
      } else {
        setSuccessMsg('Authentication approved! Preparing workspace...');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1200);
      }
    } catch (e: any) {
      setErrorMsg(e.message || 'An unexpected authentication error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const { error, success } = await forgotPassword(email);
      if (error) {
        setErrorMsg(error.message || 'Failed to send recovery email.');
      } else if (success) {
        setSuccessMsg('Recovery email dispatched successfully! Please check your inbox.');
        setEmail('');
      }
    } catch (e: any) {
      setErrorMsg(e.message || 'An error occurred during password recovery.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) return;

    if (newPassword !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const { error, success } = await resetPassword(newPassword);
      if (error) {
        setErrorMsg(error.message || 'Failed to update password.');
      } else if (success) {
        setSuccessMsg('Password successfully updated! Redirecting to login...');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => {
          setMode('signin');
        }, 1500);
      }
    } catch (e: any) {
      setErrorMsg(e.message || 'An error occurred while resetting your password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Brand logo link */}
      <Link to="/" className="flex items-center gap-2 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-gray-100 overflow-hidden shadow-sm">
          <img src="/input_file_0.png" alt="Logo" className="h-9 w-9 object-contain" />
        </div>
        <div className="flex flex-col text-left">
          <span className="font-display text-sm font-bold tracking-tight text-gray-950 dark:text-neutral-50 leading-none">
            {org?.name || 'Initiative Dashboard'}
          </span>
          <span className="text-[9px] font-mono tracking-widest text-brand-green uppercase font-semibold mt-0.5">
            Support Initiative
          </span>
        </div>
      </Link>

      <Card className="w-full max-w-md p-6 sm:p-8 border-gray-100/50">
        
        {/* MODE: SIGN IN */}
        {mode === 'signin' && (
          <>
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold font-display text-gray-950 dark:text-neutral-50 mb-1">
                Welcome Back
              </h2>
              <p className="text-xs text-gray-400 dark:text-neutral-500">
                Sign in to access your registered supporter workspace.
              </p>
            </div>



            {errorMsg && (
              <div className="mb-4 p-3 rounded-lg bg-brand-red/5 border border-brand-red/10 text-xs text-brand-red font-semibold text-left">
                {errorMsg}
              </div>
            )}

            {successMsg ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-6 text-center flex flex-col items-center gap-2"
              >
                <ShieldCheck className="w-10 h-10 text-brand-green animate-bounce" />
                <h4 className="text-sm font-bold text-gray-950 dark:text-neutral-50">
                  {successMsg}
                </h4>
              </motion.div>
            ) : (
              <form onSubmit={handleSignIn} className="flex flex-col gap-4 text-left">
                <Input
                  id="login-email"
                  label="Email Address"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leftIcon={<Mail className="w-4 h-4 text-gray-400" />}
                />

                <div className="flex flex-col gap-1.5">
                  <Input
                    id="login-password"
                    label="Password"
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    leftIcon={<Lock className="w-4 h-4 text-gray-400" />}
                  />
                  <div className="text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg('');
                        setMode('forgot');
                      }}
                      className="text-[11px] font-sans font-semibold text-brand-green hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  </div>
                </div>

                <Button
                  id="btn-login-submit"
                  type="submit"
                  variant="primary"
                  className="w-full mt-2"
                  isLoading={isLoading}
                >
                  Sign In
                </Button>
              </form>
            )}

            {!successMsg && (
              <p className="text-xs text-gray-400 dark:text-neutral-500 text-center mt-6">
                New to the movement?{' '}
                <Link to="/register" className="font-bold text-brand-green hover:underline">
                  Join here
                </Link>
              </p>
            )}
          </>
        )}

        {/* MODE: FORGOT PASSWORD */}
        {mode === 'forgot' && (
          <>
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold font-display text-gray-950 dark:text-neutral-50 mb-1">
                Reset Password
              </h2>
              <p className="text-xs text-gray-400 dark:text-neutral-500">
                Provide your email address to receive a secure recovery code.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-lg bg-brand-red/5 border border-brand-red/10 text-xs text-brand-red font-semibold text-left">
                {errorMsg}
              </div>
            )}

            {successMsg ? (
              <div className="text-center py-4 flex flex-col items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                  <Mail className="w-6 h-6 animate-pulse" />
                </div>
                <h4 className="text-sm font-bold text-gray-950 dark:text-neutral-50">
                  Recovery Dispatch Complete
                </h4>
                <p className="text-xs text-gray-500 dark:text-neutral-400 leading-normal max-w-sm">
                  {successMsg}
                </p>
                <Button
                  id="back-to-login"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSuccessMsg('');
                    setMode('signin');
                  }}
                  className="mt-2"
                >
                  Back to Sign In
                </Button>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="flex flex-col gap-4 text-left">
                <Input
                  id="forgot-email"
                  label="Registered Email Address"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leftIcon={<Mail className="w-4 h-4 text-gray-400" />}
                />

                <Button
                  id="btn-forgot-submit"
                  type="submit"
                  variant="primary"
                  className="w-full mt-2"
                  isLoading={isLoading}
                >
                  Send Recovery Link
                </Button>

                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setMode('signin');
                  }}
                  className="text-xs text-gray-500 hover:text-gray-800 flex items-center gap-1.5 justify-center mt-2 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
                </button>
              </form>
            )}
          </>
        )}

        {/* MODE: RESET PASSWORD */}
        {mode === 'reset' && (
          <>
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold font-display text-gray-950 dark:text-neutral-50 mb-1">
                Establish New Password
              </h2>
              <p className="text-xs text-gray-400 dark:text-neutral-500">
                Create a strong, unique passcode to secure your profile.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-lg bg-brand-red/5 border border-brand-red/10 text-xs text-brand-red font-semibold text-left">
                {errorMsg}
              </div>
            )}

            {successMsg ? (
              <div className="text-center py-4 flex flex-col items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                  <ShieldCheck className="w-6 h-6 animate-pulse" />
                </div>
                <h4 className="text-sm font-bold text-gray-950 dark:text-neutral-50">
                  Password Updated Successfully
                </h4>
                <p className="text-xs text-gray-500 dark:text-neutral-400 leading-normal">
                  {successMsg}
                </p>
              </div>
            ) : (
              <form onSubmit={handleResetPassword} className="flex flex-col gap-4 text-left">
                <Input
                  id="reset-new-password"
                  label="New Password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  leftIcon={<Lock className="w-4 h-4 text-gray-400" />}
                />

                <Input
                  id="reset-confirm-password"
                  label="Confirm New Password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  leftIcon={<Lock className="w-4 h-4 text-gray-400" />}
                />

                <Button
                  id="btn-reset-submit"
                  type="submit"
                  variant="primary"
                  className="w-full mt-2"
                  isLoading={isLoading}
                >
                  Update Password
                </Button>
              </form>
            )}
          </>
        )}
      </Card>
    </div>
  );
}
