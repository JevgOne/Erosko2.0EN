'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ZapomenuteHesloPage() {
  const router = useRouter();
  const [step, setStep] = useState<'phone' | 'code' | 'password'>('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Phone step
  const [phone, setPhone] = useState('');

  // Code step
  const [verificationCode, setVerificationCode] = useState('');
  const [devCode, setDevCode] = useState<string>(''); // Pro dev mode

  // Password step
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('/api/sms/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone,
          type: 'PASSWORD_RESET',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error sending SMS');
      }

      // V dev mode zobraz kód
      if (data.code) {
        setDevCode(data.code);
        setSuccess(`SMS code sent! (DEV MODE: ${data.code})`);
      } else {
        setSuccess('SMS code has been sent to your phone number');
      }

      setStep('code');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/sms/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone,
          code: verificationCode,
          type: 'PASSWORD_RESET',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Invalid verification code');
      }

      setSuccess('Code verified! You can now set a new password.');
      setStep('password');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone,
          verificationCode,
          newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error changing password');
      }

      setSuccess('Password successfully changed! Redirecting to login...');
      setTimeout(() => {
        router.push('/prihlaseni?reset=success');
      }, 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="gradient-text">Forgot Password</span>
              </h1>
              <p className="text-gray-400">
                {step === 'phone' && 'Enter phone number to reset password'}
                {step === 'code' && 'Enter verification code from SMS'}
                {step === 'password' && 'Set new password'}
              </p>
            </div>

            <div className="glass rounded-3xl p-8">
              {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-500/10 border border-green-500 text-green-500 px-4 py-3 rounded-lg mb-6">
                  {success}
                </div>
              )}

              {/* Krok 1: Zadání telefonu */}
              {step === 'phone' && (
                <form onSubmit={handleSendCode} className="space-y-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-dark-800 border border-white/10 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="+420 123 456 789"
                      required
                    />
                    <p className="text-xs text-gray-400 mt-2">
                      We will send verification SMS code to this number
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !phone}
                    className="w-full gradient-primary py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {loading ? 'Sending SMS...' : 'Send Verification Code'}
                  </button>

                  <div className="text-center text-sm text-gray-400">
                    Remembered your password?{' '}
                    <Link href="/prihlaseni" className="text-primary-400 hover:text-primary-300">
                      Login here
                    </Link>
                  </div>
                </form>
              )}

              {/* Krok 2: Ověření kódu */}
              {step === 'code' && (
                <form onSubmit={handleVerifyCode} className="space-y-6">
                  <div>
                    <label htmlFor="code" className="block text-sm font-medium mb-2">
                      Verification Code *
                    </label>
                    <input
                      type="text"
                      id="code"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-dark-800 border border-white/10 focus:border-primary-500 focus:outline-none transition-colors text-center text-2xl tracking-widest"
                      placeholder="123456"
                      maxLength={6}
                      pattern="[0-9]{6}"
                      required
                    />
                    <p className="text-xs text-gray-400 mt-2">
                      Enter 6-digit code from SMS
                    </p>
                    {devCode && (
                      <p className="text-xs text-green-400 mt-2">
                        DEV MODE: Your code is {devCode}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading || verificationCode.length !== 6}
                    className="w-full gradient-primary py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {loading ? 'Verifying...' : 'Verify Code'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setStep('phone');
                      setVerificationCode('');
                      setError('');
                      setSuccess('');
                    }}
                    className="w-full glass py-3 rounded-lg font-semibold hover:bg-white/5 transition-colors"
                  >
                    ← Back to phone entry
                  </button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={handleSendCode}
                      disabled={loading}
                      className="text-sm text-primary-400 hover:text-primary-300 disabled:opacity-50"
                    >
                      Didn't receive SMS? Send again
                    </button>
                  </div>
                </form>
              )}

              {/* Krok 3: Nové heslo */}
              {step === 'password' && (
                <form onSubmit={handleResetPassword} className="space-y-6">
                  <div>
                    <label htmlFor="newPassword" className="block text-sm font-medium mb-2">
                      New Password *
                    </label>
                    <input
                      type="password"
                      id="newPassword"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-dark-800 border border-white/10 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="At least 6 characters"
                      minLength={6}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
                      Confirm Password *
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-dark-800 border border-white/10 focus:border-primary-500 focus:outline-none transition-colors"
                      placeholder="Enter password again"
                      minLength={6}
                      required
                    />
                  </div>

                  {newPassword && confirmPassword && newPassword !== confirmPassword && (
                    <p className="text-xs text-red-400">
                      Passwords do not match
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading || !newPassword || !confirmPassword || newPassword !== confirmPassword}
                    className="w-full gradient-primary py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {loading ? 'Changing password...' : 'Change Password'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
