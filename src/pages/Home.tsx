import React from 'react';
import { useAuth } from '../AuthContext';
import { LogOut, User as UserIcon, ShieldCheck, Mail, Key, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen relative overflow-hidden bg-transparent">
      <nav className="glass-card border-b border-zinc-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center"
            >
              <div className="h-10 w-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-500/30">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-300">SecureApp</span>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center"
            >
              <button
                onClick={signOut}
                className="inline-flex items-center px-4 py-2 border border-white/10 rounded-xl shadow-sm text-sm font-medium text-zinc-200 bg-zinc-800/50 hover:bg-zinc-700 hover:text-white focus:outline-none focus:ring-4 focus:ring-zinc-500/10 transition-all duration-200 active:scale-95"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign out
              </button>
            </motion.div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card overflow-hidden rounded-3xl p-8 sm:p-10"
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-300">Welcome to your dashboard</h1>
            <p className="mt-2 text-zinc-400">Manage your account settings and preferences.</p>
          </div>
          
          <div className="bg-zinc-900/40 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 shadow-sm">
            <div className="flex items-center mb-8">
              <div className="h-16 w-16 bg-zinc-800/60 backdrop-blur-md border border-white/10 shadow-sm rounded-2xl flex items-center justify-center">
                <UserIcon className="h-8 w-8 text-white" />
              </div>
              <div className="ml-5">
                <h2 className="text-2xl font-semibold text-white tracking-tight">
                  {user?.user_metadata?.full_name || 'User Account'}
                </h2>
                <div className="flex items-center mt-1 text-sm text-emerald-400 font-medium bg-emerald-900/30 px-2.5 py-1 rounded-full w-fit border border-emerald-800/50">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2 animate-pulse" />
                  Authenticated
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <motion.div 
                whileHover={{ y: -2 }}
                className="bg-zinc-800/50 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-sm transition-all duration-200"
              >
                <div className="flex items-center text-sm font-medium text-zinc-400 mb-3">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Address
                </div>
                <div className="text-white font-mono text-sm break-all">
                  {user?.email || 'N/A'}
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -2 }}
                className="bg-zinc-800/50 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-sm transition-all duration-200"
              >
                <div className="flex items-center text-sm font-medium text-zinc-400 mb-3">
                  <Key className="h-4 w-4 mr-2" />
                  User ID
                </div>
                <div className="text-white font-mono text-sm truncate">
                  {user?.id}
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -2 }}
                className="bg-zinc-800/50 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-sm transition-all duration-200 sm:col-span-2"
              >
                <div className="flex items-center text-sm font-medium text-zinc-400 mb-3">
                  <Clock className="h-4 w-4 mr-2" />
                  Last Sign In
                </div>
                <div className="text-white text-sm">
                  {user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString(undefined, {
                    dateStyle: 'full',
                    timeStyle: 'medium'
                  }) : 'N/A'}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
