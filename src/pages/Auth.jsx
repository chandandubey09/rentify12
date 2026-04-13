// ─── Auth Pages ───────────────────────────────────────────────
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Zap, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useApp } from '../context/AppContext';
import { CURRENT_USER } from '../data/dummy';
// import { authAPI } from '../utils/api'; // ← uncomment when backend is ready

/* ── Shared field wrapper ── */
function Field({ label, type = 'text', value, onChange, placeholder, required }) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        <input
          type={isPassword && show ? 'text' : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="input pr-10"
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────── Login ── */
export function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // ── Production call ──
      // const { data } = await authAPI.login(form);
      // localStorage.setItem('rentify_token', data.token);
      // login(data.user);

      // ── Demo (dummy data) ──
      await new Promise(r => setTimeout(r, 900));
      login({ ...CURRENT_USER, email: form.email });
      toast.success('Welcome back! 👋');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Try demo credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your RentifyAI account"
      alt={{ text: "Don't have an account?", link: '/signup', label: 'Sign up' }}>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Email address" type="email"    value={form.email}    onChange={set('email')}    placeholder="you@example.com" required />
        <Field label="Password"      type="password" value={form.password} onChange={set('password')} placeholder="••••••••"        required />

        <div className="flex justify-end">
          <a href="#" className="text-sm text-brand-600 dark:text-brand-400 hover:underline">Forgot password?</a>
        </div>

        <button type="submit" disabled={loading}
          className="btn-primary w-full justify-center py-3 mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
          {loading ? 'Signing in…' : <><span>Sign in</span><ArrowRight size={16} /></>}
        </button>

        <p className="text-center text-xs text-stone-400">
          Demo credentials: any email + any password
        </p>
      </form>
    </AuthShell>
  );
}

/* ─────────────────────────────────────── Signup ── */
export function Signup() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [form, setForm]     = useState({ name: '', email: '', password: '', role: '' });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  const ROLES = [
    { value: 'renter', emoji: '🛒', label: 'Renter',    desc: 'I want to rent items' },
    { value: 'owner',  emoji: '📦', label: 'Owner',     desc: 'I want to list items' },
    { value: 'both',   emoji: '⚡', label: 'Both',      desc: 'I\'ll rent & list'    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.role) { toast.error('Please select your role'); return; }
    setLoading(true);
    try {
      // ── Production call ──
      // const { data } = await authAPI.signup(form);
      // localStorage.setItem('rentify_token', data.token);
      // login(data.user);

      // ── Demo ──
      await new Promise(r => setTimeout(r, 1000));
      login({ ...CURRENT_USER, name: form.name, email: form.email, role: form.role });
      toast.success('Account created! Welcome to RentifyAI 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create account"
      subtitle="Join 12,000+ users on RentifyAI"
      alt={{ text: 'Already have an account?', link: '/login', label: 'Sign in' }}>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Full name"    value={form.name}     onChange={set('name')}     placeholder="Rahul Verma"        required />
        <Field label="Email"        type="email" value={form.email}    onChange={set('email')}    placeholder="you@example.com"    required />
        <Field label="Password"     type="password" value={form.password} onChange={set('password')} placeholder="min. 8 characters"  required />

        {/* Role selection */}
        <div>
          <label className="label">I am a…</label>
          <div className="grid grid-cols-3 gap-2">
            {ROLES.map(r => (
              <button key={r.value} type="button"
                onClick={() => setForm(prev => ({ ...prev, role: r.value }))}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 text-center transition-all duration-200
                  ${form.role === r.value
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30'
                    : 'border-stone-200 dark:border-stone-700 hover:border-stone-300'}`}>
                <span className="text-2xl">{r.emoji}</span>
                <span className="text-xs font-semibold text-stone-800 dark:text-stone-200">{r.label}</span>
                <span className="text-[10px] text-stone-400 leading-tight">{r.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading}
          className="btn-primary w-full justify-center py-3 mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
          {loading ? 'Creating account…' : <><span>Create account</span><ArrowRight size={16} /></>}
        </button>

        <p className="text-center text-xs text-stone-400">
          By signing up you agree to our Terms & Privacy Policy.
        </p>
      </form>
    </AuthShell>
  );
}

/* ── Shared Auth Shell ── */
function AuthShell({ title, subtitle, alt, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 dark:bg-stone-950 px-4 pt-16">
      <div className="w-full max-w-md animate-slide-up">
        {/* Brand */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 font-display font-bold text-xl text-stone-900 dark:text-white mb-4">
            <span className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </span>
            Rentify<span className="text-brand-500">AI</span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-white mt-2">{title}</h1>
          <p className="text-stone-500 text-sm mt-1">{subtitle}</p>
        </div>

        {/* Card */}
        <div className="card p-8">
          {children}
        </div>

        {/* Alt link */}
        <p className="text-center text-sm text-stone-500 mt-6">
          {alt.text}{' '}
          <Link to={alt.link} className="text-brand-600 dark:text-brand-400 font-medium hover:underline">
            {alt.label}
          </Link>
        </p>
      </div>
    </div>
  );
}
