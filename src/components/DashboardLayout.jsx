// ─── DashboardLayout ──────────────────────────────────────────
// Wraps all authenticated pages with a sidebar + topbar.

import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useApp } from '../context/AppContext';
import { Loader } from '../components';

export default function DashboardLayout() {
  const { user, authLoading } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (authLoading) return <Loader text="Checking session…" />;
  if (!user)       return <Navigate to="/login" replace />;

  return (
    <div className="flex h-screen bg-stone-50 dark:bg-stone-950 overflow-hidden">

      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 animate-slide-in">
            <Sidebar mobile onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile topbar */}
        <div className="md:hidden flex items-center gap-3 px-4 py-3
          bg-white dark:bg-stone-900 border-b border-stone-100 dark:border-stone-800">
          <button onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 transition-all">
            <Menu size={20} />
          </button>
          <span className="font-display font-bold text-stone-900 dark:text-white">RentifyAI</span>
        </div>

        {/* Page scroll area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
