// ─── Bookings Page ────────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Camera, Save, Edit2, MapPin, Mail, Phone, Calendar } from 'lucide-react';
import { BOOKINGS } from '../data/dummy';
import { BookingCard } from '../components';
import { useApp } from '../context/AppContext';
import { TrustRing } from '../components';

const TABS = [
  { key: 'all',       label: 'All'       },
  { key: 'pending',   label: 'Pending'   },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'completed', label: 'Completed' },
];

export function Bookings() {
  const [tab, setTab]         = useState('all');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setBookings(BOOKINGS);
      setLoading(false);
    }, 800);
    return () => clearTimeout(t);
  }, []);

  const filtered = tab === 'all' ? bookings : bookings.filter(b => b.status === tab);

  const handleCancel = (id) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
    toast.success('Booking cancelled.');
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-white">My Bookings</h1>
        <p className="text-stone-500 mt-1 text-sm">{bookings.length} total bookings</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${tab === t.key
                ? 'bg-brand-500 text-white'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-700'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="skeleton h-28 rounded-3xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">📅</p>
          <h3 className="font-display text-xl font-bold mb-2">No bookings yet</h3>
          <p className="text-stone-500 text-sm">Start browsing items to make your first booking.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(b => (
            <BookingCard key={b.id} booking={b} onCancel={handleCancel} />
          ))}
        </div>
      )}
    </div>
  );
}
// ─── Profile Page ─────────────────────────────────────────────
export function Profile() {
  const { user, login } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm]       = useState({
    name:     user?.name     || '',
    email:    user?.email    || '',
    phone:    user?.phone    || '',
    location: user?.location || '',
  });
  const [saving, setSaving] = useState(false);

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSave = async () => {
    setSaving(true);
    // ── Production: await usersAPI.updateProfile(form); ──
    await new Promise(r => setTimeout(r, 900));
    login({ ...user, ...form });
    setEditing(false);
    setSaving(false);
    toast.success('Profile updated!');
  };

  if (!user) return null;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="mb-2">
        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-white">My Profile</h1>
      </div>

      {/* Profile header card */}
      <div className="card p-6 flex flex-col sm:flex-row items-center gap-6">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img src={user.avatar} alt={user.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-stone-800 shadow-md" />
          <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-brand-500 text-white
            flex items-center justify-center shadow-sm hover:bg-brand-600 transition-colors">
            <Camera size={14} />
          </button>
        </div>

        <div className="flex-1 text-center sm:text-left">
          <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-white">{user.name}</h2>
          <p className="text-stone-500 text-sm mt-1 capitalize">Role: {user.role}</p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-3 text-xs text-stone-500">
            <span>📦 {user.totalListings} listings</span>
            <span>📅 {user.totalBookings} bookings</span>
            <span>💰 ₹{user.totalEarnings?.toLocaleString()} earned</span>
          </div>
        </div>

        <TrustRing score={user.trustScore} />
      </div>

      {/* Edit form */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-stone-900 dark:text-white">Personal Info</h3>
          {!editing ? (
            <button onClick={() => setEditing(true)}
              className="btn-ghost text-sm gap-1.5">
              <Edit2 size={14} /> Edit
            </button>
          ) : (
            <button onClick={() => { setEditing(false); setForm({ name: user.name, email: user.email, phone: user.phone, location: user.location }); }}
              className="btn-ghost text-sm text-red-500">
              Cancel
            </button>
          )}
        </div>

        <div className="space-y-4">
          {[
            { key: 'name',     label: 'Full Name',   icon: null,      type: 'text'  },
            { key: 'email',    label: 'Email',        icon: Mail,      type: 'email' },
            { key: 'phone',    label: 'Phone',        icon: Phone,     type: 'tel'   },
            { key: 'location', label: 'Location',     icon: MapPin,    type: 'text'  },
          ].map(({ key, label, icon: Icon, type }) => (
            <div key={key}>
              <label className="label">{label}</label>
              {editing ? (
                <input type={type} value={form[key]} onChange={set(key)} className="input" />
              ) : (
                <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                  {Icon && <Icon size={15} className="text-stone-400" />}
                  <span className="text-sm">{form[key] || '—'}</span>
                </div>
              )}
            </div>
          ))}

          {/* Joined date (read-only) */}
          <div>
            <label className="label">Member Since</label>
            <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 text-stone-500 text-sm">
              <Calendar size={15} />
              {new Date(user.joinedDate).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </div>
          </div>
        </div>

        {editing && (
          <button onClick={handleSave} disabled={saving}
            className="btn-primary mt-6 w-full justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed">
            {saving ? 'Saving…' : <><Save size={16} /> Save Changes</>}
          </button>
        )}
      </div>

      {/* Trust score explanation */}
      <div className="card p-6">
        <h3 className="font-semibold text-stone-900 dark:text-white mb-4">Trust Score Breakdown</h3>
        <div className="space-y-3">
          {[
            { label: 'Profile complete',   score: 20, earned: 20 },
            { label: 'Identity verified',  score: 25, earned: 25 },
            { label: 'Positive reviews',   score: 30, earned: 24 },
            { label: 'On-time returns',    score: 15, earned: 12 },
            { label: 'Response rate',      score: 10, earned: 6  },
          ].map(({ label, score, earned }) => (
            <div key={label}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-stone-600 dark:text-stone-400">{label}</span>
                <span className="font-medium text-stone-900 dark:text-white">{earned}/{score}</span>
              </div>
              <div className="h-2 rounded-full bg-stone-100 dark:bg-stone-700">
                <div className="h-2 rounded-full bg-brand-500 transition-all duration-700"
                  style={{ width: `${(earned / score) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
