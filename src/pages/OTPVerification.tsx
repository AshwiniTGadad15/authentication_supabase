import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { supabase } from '../supabase';
import { KeyRound, ArrowRight, RefreshCw } from 'lucide-react';

export default function OTPVerification() {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  
  const location = useLocation();
  const navigate = useNavigate();
  
  const phone = location.state?.phone;
  const type = location.state?.type;

  // Redirect if accessed directly without phone state
  if (!phone) {
    return <Navigate to="/login" replace />;
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: 'email',
      });

      if (error) throw error;
      
      // If this is a signup and they provided a password, set it now
      if (type === 'signup' && password) {
        const { error: metaError } = await supabase.auth.updateUser({
          password: password,
          data: { 
            full_name: name
          }
        });

        if (metaError) {
          console.error('Failed to set password/metadata:', metaError);
        }
      }
      
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setError('');
    setMessage('');
    
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone,
      });
      
      if (error) throw error;
      setMessage('A new code has been sent to your phone.');
    } catch (err: any) {
      setError(err.message || 'Failed to resend code');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden bg-transparent">
      <div className="max-w-md w-full space-y-8 glass-card p-8 sm:p-10 rounded-3xl relative z-10">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30">
            <KeyRound className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-300">Verify your phone</h2>
          <p className="mt-2 text-sm text-zinc-400">
            We've sent a 6-digit code to <span className="font-medium text-white">{phone}</span>
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleVerify}>
          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
              {error}
            </div>
          )}
          
          {message && (
            <div className="p-3 bg-emerald-50 text-emerald-700 text-sm rounded-lg border border-emerald-100">
              {message}
            </div>
          )}
          
          <div className="space-y-4">
            <div>
              <label htmlFor="otp" className="sr-only">Verification Code</label>
              <input
                id="otp"
                type="text"
                required
                maxLength={6}
                className="block w-full text-center text-2xl tracking-widest py-3 border border-white/10 bg-zinc-800/50 rounded-xl text-white placeholder-zinc-500 focus:bg-zinc-800 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200"
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || otp.length < 6}
            className="w-full flex justify-center items-center py-3 px-4 rounded-xl shadow-md shadow-indigo-500/25 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? 'Verifying...' : 'Verify Code'}
            {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
          </button>
        </form>

        <div className="text-center mt-6">
          <button
            onClick={handleResend}
            disabled={resending}
            className="inline-flex items-center text-sm font-medium text-zinc-400 hover:text-white disabled:opacity-50 transition-colors"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${resending ? 'animate-spin' : ''}`} />
            {resending ? 'Resending...' : "Didn't receive a code? Resend"}
          </button>
        </div>
        
        <div className="text-center mt-4">
          <button
            onClick={() => navigate(type === 'signup' ? '/signup' : '/login')}
            className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Change phone number
          </button>
        </div>
      </div>
    </div>
  );
}
