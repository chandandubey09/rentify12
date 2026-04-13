import React, { useState } from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { Menu, LayoutDashboard, ShoppingCart, LogOut, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Loader } from '../components';
import { cn } from '../utils/cn';

export default function AdminLayout() {
  const { user, authLoading, logout } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  if (authLoading) return <Loader text="Checking admin session…" />;
  // Protect route
  if (!user || user.role !== 'admin') return <Navigate to="/admin/login" replace />;

  const navLinks = [
    { label: 'Platform Orders', path: '/admin/dashboard', icon: <ShoppingCart size={20} /> },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full w-64 bg-stone-900 border-r border-stone-800 text-stone-300">
      <div className="p-6">
        <Link to="/admin/dashboard" className="flex items-center gap-2 font-display font-extrabold text-2xl text-white">
          <Zap size={24} className="text-brand-500 fill-brand-500" />
          Rentify<span className="text-brand-500">Admin</span>
        </Link>
      </div>
      <div className="px-4 flex-1 space-y-2">
        {navLinks.map((link) => {
          const active = location.pathname.startsWith(link.path);
          return (
            <Link key={link.path} to={link.path} 
              className={cn("flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                active ? "bg-brand-500/10 border border-brand-500/20 text-brand-400 font-bold" : "hover:bg-stone-800 hover:text-white"
              )}>
              {link.icon} {link.label}
            </Link>
          )
        })}
      </div>
      <div className="p-4 border-t border-stone-800 mt-auto">
        <button onClick={logout} className="flex items-center gap-3 px-4 py-3 w-full text-red-500 hover:bg-red-500/10 rounded-xl transition-all font-semibold">
          <LogOut size={20} /> Log out Admin
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-stone-950 overflow-hidden font-body text-stone-200">
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-shrink-0">
        <SidebarContent />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 animate-slide-in">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Mobile topbar */}
        <div className="md:hidden flex items-center justify-between px-4 py-3 bg-stone-900 border-b border-stone-800 relative z-20">
          <span className="font-display font-bold text-white flex items-center gap-1.5">
            <Zap size={18} className="text-brand-500 fill-brand-500"/> Rentify Admin
          </span>
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-xl hover:bg-stone-800 text-stone-400 hover:text-white">
            <Menu size={20} />
          </button>
        </div>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative z-10">
          <Outlet />
        </main>
        
        {/* Subtle background glow effect */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/10 blur-[120px] pointer-events-none rounded-full z-0" />
      </div>
    </div>
  );
}
