import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../supabase';
import { User, ArrowRight, Mail, Lock, Eye, EyeOff, ShieldCheck, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const countryCodes = [
  { code: '+1', label: 'US/CA' },
  { code: '+44', label: 'UK' },
  { code: '+91', label: 'IN' },
  { code: '+61', label: 'AU' },
  { code: '+81', label: 'JP' },
  { code: '+49', label: 'DE' },
  { code: '+33', label: 'FR' },
  { code: '+86', label: 'CN' },
  { code: '+55', label: 'BR' },
  { code: '+7', label: 'RU' },
  { code: '+27', label: 'ZA' },
  { code: '+971', label: 'AE' },
];

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [phone, setPhone] = useState('');
  const [emailOtp, setEmailOtp] = useState('');
  const [phoneOtp, setPhoneOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleResendOtp = async () => {
    setLoading(true);
    setError('');
    try {
      const fullPhone = `${countryCode}${phone}`;
      const { error: emailErr } = await supabase.auth.signInWithOtp({
        email,
        options: {
          data: {
            full_name: name,
          },
        },
      });
      if (emailErr) throw emailErr;

      const { error: phoneErr } = await supabase.auth.signInWithOtp({
        phone: fullPhone,
      });
      if (phoneErr) throw phoneErr;

      setCountdown(60);
    } catch (err: any) {
      setError(err.message || 'Failed to resend codes');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const fullPhone = `${countryCode}${phone}`;

      if (!otpSent) {
        const { error: emailErr } = await supabase.auth.signInWithOtp({
          email,
          options: {
            data: {
              full_name: name,
            },
          },
        });
        if (emailErr) throw emailErr;

        const { error: phoneErr } = await supabase.auth.signInWithOtp({
          phone: fullPhone,
        });
        if (phoneErr) throw phoneErr;
        
        setOtpSent(true);
        setCountdown(60);
        setError('');
      } else {
        // Verify Phone OTP first
        const { error: phoneErr } = await supabase.auth.verifyOtp({
          phone: fullPhone,
          token: phoneOtp,
          type: 'sms',
        });
        if (phoneErr) throw new Error('Invalid Phone Verification Code');

        // Verify Email OTP second (this will overwrite the session with the email user)
        const { error: emailErr } = await supabase.auth.verifyOtp({
          email,
          token: emailOtp,
          type: 'email',
        });
        if (emailErr) throw new Error('Invalid Email Verification Code');
        
        if (password) {
          const { error: metaError } = await supabase.auth.updateUser({
            password: password,
            data: { 
              full_name: name,
              verified_phone: fullPhone
            }
          });

          if (metaError) {
            console.error('Failed to set password/metadata:', metaError);
          }
        }
        
        navigate('/');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during signup');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden bg-transparent">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-md w-full space-y-8 glass-card p-8 sm:p-10 rounded-3xl relative z-10"
      >
        <div className="text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="mx-auto h-12 w-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30"
          >
            <User className="h-6 w-6 text-white" />
          </motion.div>
          <h2 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-300">Create an account</h2>
          <p className="mt-2 text-sm text-zinc-400">Sign up with your email and phone</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSignup}>
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                className="p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100/50 flex items-start"
              >
                <span className="block sm:inline">{error}</span>
              </motion.div>
            )}
          </AnimatePresence>
          
          <div className="space-y-5">
            <AnimatePresence mode="wait">
              {!otpSent ? (
                <motion.div 
                  key="form-fields"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <div className="space-y-1">
                    <label htmlFor="name" className="block text-sm font-medium text-zinc-200 ml-1">Full Name</label>
                    <div className="relative rounded-xl shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-zinc-500" />
                      </div>
                      <input
                        id="name"
                        type="text"
                        required
                        className="block w-full pl-11 pr-4 py-3 border border-white/10 bg-zinc-800/50 rounded-xl text-white placeholder-zinc-500 focus:bg-zinc-800 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 sm:text-sm"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="email" className="block text-sm font-medium text-zinc-200 ml-1">Email Address</label>
                    <div className="relative rounded-xl shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-zinc-500" />
                      </div>
                      <input
                        id="email"
                        type="email"
                        required
                        className="block w-full pl-11 pr-4 py-3 border border-white/10 bg-zinc-800/50 rounded-xl text-white placeholder-zinc-500 focus:bg-zinc-800 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 sm:text-sm"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="phone" className="block text-sm font-medium text-zinc-200 ml-1">Phone Number</label>
                    <div className="flex gap-2">
                      <div className="relative w-32">
                        <select
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="block w-full py-3 pl-3 pr-8 border border-white/10 bg-zinc-800/50 rounded-xl text-white focus:bg-zinc-800 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 sm:text-sm appearance-none"
                        >
                          {countryCodes.map((c) => (
                            <option key={c.code} value={c.code} className="bg-zinc-800 text-white">
                              {c.code} {c.label}
                            </option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-zinc-500">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                      </div>
                      <div className="relative flex-1 rounded-xl shadow-sm">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                          <Phone className="h-5 w-5 text-zinc-500" />
                        </div>
                        <input
                          id="phone"
                          type="tel"
                          required
                          className="block w-full pl-11 pr-4 py-3 border border-white/10 bg-zinc-800/50 rounded-xl text-white placeholder-zinc-500 focus:bg-zinc-800 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 sm:text-sm"
                          placeholder="1234567890"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="password" className="block text-sm font-medium text-zinc-200 ml-1">Password</label>
                    <div className="relative rounded-xl shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-zinc-500" />
                      </div>
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        className="block w-full pl-11 pr-11 py-3 border border-white/10 bg-zinc-800/50 rounded-xl text-white placeholder-zinc-500 focus:bg-zinc-800 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 sm:text-sm"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5 text-zinc-500 hover:text-zinc-300 transition-colors" />
                        ) : (
                          <Eye className="h-5 w-5 text-zinc-500 hover:text-zinc-300 transition-colors" />
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="otp-verification"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-5"
                >
                  <div className="space-y-1">
                    <label htmlFor="emailOtp" className="block text-sm font-medium text-zinc-200 ml-1">Email Verification Code</label>
                    <div className="relative rounded-xl shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <ShieldCheck className="h-5 w-5 text-zinc-500" />
                      </div>
                      <input
                        id="emailOtp"
                        type="text"
                        required
                        maxLength={8}
                        className="block w-full pl-11 pr-4 py-3 border border-white/10 bg-zinc-800/50 rounded-xl focus:bg-zinc-800 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 sm:text-sm tracking-widest font-mono text-lg text-white"
                        placeholder="12345678"
                        value={emailOtp}
                        onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, ''))}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="phoneOtp" className="block text-sm font-medium text-zinc-200 ml-1">Phone Verification Code</label>
                    <div className="relative rounded-xl shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <ShieldCheck className="h-5 w-5 text-zinc-500" />
                      </div>
                      <input
                        id="phoneOtp"
                        type="text"
                        required
                        maxLength={8}
                        className="block w-full pl-11 pr-4 py-3 border border-white/10 bg-zinc-800/50 rounded-xl focus:bg-zinc-800 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 sm:text-sm tracking-widest font-mono text-lg text-white"
                        placeholder="12345678"
                        value={phoneOtp}
                        onChange={(e) => setPhoneOtp(e.target.value.replace(/\D/g, ''))}
                      />
                    </div>
                    <div className="flex justify-between items-center mt-3 px-1">
                      <button 
                        type="button" 
                        onClick={() => { setOtpSent(false); setEmailOtp(''); setPhoneOtp(''); setError(''); setCountdown(0); }} 
                        className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                      >
                        Change details
                      </button>
                      <button
                        type="button"
                        onClick={handleResendOtp}
                        disabled={countdown > 0 || loading}
                        className="text-xs font-medium text-indigo-400 hover:text-indigo-300 disabled:text-zinc-500 disabled:cursor-not-allowed transition-colors"
                      >
                        {countdown > 0 ? `Resend codes in ${countdown}s` : 'Resend codes'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center py-3 px-4 rounded-xl shadow-md shadow-indigo-500/25 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? (
              <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {otpSent ? 'Verify & Sign Up' : 'Send OTPs'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </motion.button>
        </form>

        <div className="text-center text-sm mt-6">
          <span className="text-zinc-400">Already have an account? </span>
          <Link to="/login" className="font-medium text-white hover:text-zinc-300 underline decoration-zinc-500 underline-offset-4 transition-colors">
            Log in
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
