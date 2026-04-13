import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Mail, Lock, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADMIN_USER } from '../data/dummy';
import toast from 'react-hot-toast';

export default function AdminAuth() {
  const { user, login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@rentify.com');
  const [password, setPassword] = useState('admin123');

  if (user) {
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === ADMIN_USER.email && password === 'admin123') {
      login(ADMIN_USER);
      toast.success('Welcome back, System Admin!');
      navigate('/admin/dashboard');
    } else {
      toast.error('Invalid admin credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-red-500/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-brand-500/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
      
      <div className="w-full max-w-md bg-stone-900 border border-stone-800 rounded-3xl p-8 shadow-card-dark text-stone-100 relative z-10">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mb-5 border border-red-500/20 rotate-3 transition-transform hover:rotate-12">
            <ShieldAlert size={32} className="text-red-500" />
          </div>
          <h1 className="text-2xl font-bold font-display text-white tracking-tight">Admin Secure Portal</h1>
          <p className="text-stone-400 text-sm mt-2">Sign in to manage global orders & platform settings.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-stone-400 mb-2">Admin Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" size={18} />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                className="w-full pl-11 pr-4 py-3 bg-stone-950 border border-stone-800 rounded-2xl focus:ring-2 focus:ring-brand-500 focus:border-transparent text-white outline-none transition-all placeholder-stone-600" placeholder="admin@rentify.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-400 mb-2">Passkey</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" size={18} />
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
                className="w-full pl-11 pr-4 py-3 bg-stone-950 border border-stone-800 rounded-2xl focus:ring-2 focus:ring-brand-500 focus:border-transparent text-white outline-none transition-all placeholder-stone-600" placeholder="••••••••" />
            </div>
          </div>
          <button type="submit" className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-2xl transition-all shadow-md hover:shadow-brand-500/20 mt-8 active:scale-[0.98]">
            Authorize Access
          </button>
        </form>
      </div>
    </div>
  );
}
