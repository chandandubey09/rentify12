// ─── Sidebar ──────────────────────────────────────────────────
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, CalendarCheck, Plus,
  User, Star, LogOut, Zap, ChevronRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV = [
  { to: '/dashboard',  label: 'Overview',   icon: LayoutDashboard },
  { to: '/listings',   label: 'Browse',     icon: Package          },
  { to: '/bookings',   label: 'Bookings',   icon: CalendarCheck    },
  { to: '/add-item',   label: 'Add Item',   icon: Plus             },
  { to: '/profile',    label: 'Profile',    icon: User             },
];

export default function Sidebar({ mobile = false, onClose }) {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <aside className={`flex flex-col h-full bg-white dark:bg-stone-900 border-r border-stone-100
      dark:border-stone-800 ${mobile ? 'w-72' : 'w-64'}`}>

      {/* Logo */}
      <div className="px-6 py-5 flex items-center justify-between border-b border-stone-100 dark:border-stone-800">
        <div className="flex items-center gap-2 font-display font-bold text-lg text-stone-900 dark:text-white">
          <span className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </span>
          Rentify<span className="text-brand-500">AI</span>
        </div>
        {mobile && (
          <button onClick={onClose} className="btn-ghost p-1.5">
            <ChevronRight size={18} />
          </button>
        )}
      </div>

      {/* User mini-card */}
      {user && (
        <div className="px-4 py-4 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-stone-50 dark:bg-stone-800">
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
            <div className="min-w-0">
              <p className="font-semibold text-sm text-stone-900 dark:text-white truncate">{user.name}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <Star size={11} className="text-amber-400 fill-amber-400" />
                <span className="text-xs text-stone-500">Trust Score: {user.trustScore}%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Nav links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} onClick={onClose}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'active' : ''}`}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-stone-100 dark:border-stone-800">
        <button onClick={handleLogout}
          className="nav-item w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
