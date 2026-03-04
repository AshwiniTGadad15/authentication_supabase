import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';
import { isSupabaseConfigured } from './supabase';
import { AlertCircle } from 'lucide-react';
import InteractiveBackground from './components/InteractiveBackground';

import Login from './pages/Login';
import Signup from './pages/Signup';
import OTPVerification from './pages/OTPVerification';
import Home from './pages/Home';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

function ConfigWarning() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 px-4">
      <div className="max-w-md w-full space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-red-100">
        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mx-auto">
          <AlertCircle className="h-6 w-6 text-red-600" />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-semibold text-zinc-900">Supabase Not Configured</h2>
          <div className="mt-4 text-sm text-zinc-600 space-y-4 text-left">
            <p>To use this application, you need to add your Supabase credentials to the AI Studio Secrets panel.</p>
            
            <ol className="list-decimal pl-5 space-y-2">
              <li>Look for the <strong>Secrets</strong> panel (usually on the left side or in the settings menu of AI Studio).</li>
              <li>Add a new secret named <code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-800 text-xs">VITE_SUPABASE_URL</code> and paste your Supabase Project URL.</li>
              <li>Add another secret named <code className="bg-zinc-100 px-1 py-0.5 rounded text-zinc-800 text-xs">VITE_SUPABASE_ANON_KEY</code> and paste your Supabase anon public key.</li>
            </ol>
            
            <p className="text-xs text-zinc-500 mt-4">
              You can find these values in your Supabase Dashboard under <strong>Project Settings &gt; API</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  if (!isSupabaseConfigured) {
    return <ConfigWarning />;
  }

  return (
    <AuthProvider>
      <InteractiveBackground />
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          <Route 
            path="/signup" 
            element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            } 
          />
          <Route 
            path="/verify" 
            element={
              <PublicRoute>
                <OTPVerification />
              </PublicRoute>
            } 
          />
          <Route 
            path="/forgot-password" 
            element={
              <PublicRoute>
                <ForgotPassword />
              </PublicRoute>
            } 
          />
          <Route 
            path="/reset-password" 
            element={<ResetPassword />} 
          />
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
