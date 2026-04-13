import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X, Zap, Bell, User, LogOut, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { cn } from '../utils/cn';

export default function Navbar() {
  const { dark, setDark, user, logout } = useApp();
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen, setDropOpen]   = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();

  // Add shadow on scroll
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close menus on route change
  useEffect(() => { setMobileOpen(false); setDropOpen(false); }, [location]);

  const handleLogout = () => { logout(); navigate('/'); };

  const navLinks = [
    { label: 'Browse', path: '/listings' },
    ...(user ? [{ label: 'Dashboard', path: '/dashboard' }] : []),
  ];

  return (
    <nav className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out border-b border-transparent",
      scrolled 
        ? "bg-white/70 dark:bg-stone-950/70 backdrop-blur-2xl border-stone-200/50 dark:border-stone-800/50 shadow-sm py-2"
        : "bg-transparent py-4 border-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="group flex items-center gap-2.5 font-display font-extrabold text-2xl text-stone-900 dark:text-white tracking-tight">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
            <Zap size={18} className="text-white fill-white" />
          </div>
          Rentify<span className="text-brand-500">AI</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex flex-1 justify-center px-8">
          <nav className="flex items-center gap-2 bg-stone-100/50 dark:bg-stone-900/50 p-1.5 rounded-full border border-stone-200/50 dark:border-stone-800/30 backdrop-blur-md">
            <AnimatePresence>
              {navLinks.map((link) => {
                const isActive = location.pathname.startsWith(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="relative px-5 py-2 text-sm font-semibold transition-colors"
                  >
                    <span className={cn(
                      "relative z-10", 
                      isActive ? "text-stone-900 dark:text-white" : "text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200"
                    )}>
                      {link.label}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute inset-0 bg-white dark:bg-stone-800 rounded-full shadow-sm"
                        initial={false}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </Link>
                )
              })}
            </AnimatePresence>
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center justify-end gap-3 flex-none">
          {/* Call to action Button */}
          <Link to="/post-property" className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-full bg-brand-500 text-white font-bold text-sm shadow-md shadow-brand-500/20 hover:scale-105 hover:bg-brand-600 transition-all">
            List Property
          </Link>

          {/* Dark mode toggle */}
          <button onClick={() => setDark(!dark)}
            className="p-2.5 rounded-full text-stone-500 dark:text-stone-400 hover:bg-white dark:hover:bg-stone-800 hover:shadow-sm border border-transparent hover:border-stone-200 dark:hover:border-stone-700 transition-all duration-300">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <>
              {/* Notifications */}
              <button className="p-2.5 rounded-full text-stone-500 dark:text-stone-400 hover:bg-white dark:hover:bg-stone-800 hover:shadow-sm border border-transparent hover:border-stone-200 dark:hover:border-stone-700 transition-all duration-300 relative">
                <Bell size={18} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-brand-500 rounded-full border-2 border-white dark:border-stone-900 box-content" />
              </button>

              {/* User dropdown */}
              <div className="relative">
                <button onClick={() => setDropOpen(!dropOpen)}
                  className="flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full border border-stone-200/80
                             dark:border-stone-700/80 bg-white/50 dark:bg-stone-900/50 hover:bg-white dark:hover:bg-stone-800 transition-all duration-300">
                  <img src={user.avatar} alt={user.name}
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-transparent group-hover:ring-brand-500/30 transition-all" />
                  <span className="hidden sm:block text-sm font-bold text-stone-700 dark:text-stone-200">
                    {user.name.split(' ')[0]}
                  </span>
                </button>

                <AnimatePresence>
                  {dropOpen && (
                    <motion.div 
                      key="dropdown"
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-3 w-56 glass-card p-1.5 origin-top-right rounded-2xl"
                    >
                      <div className="px-4 py-3 border-b border-stone-100 dark:border-stone-800/50 mb-1">
                        <p className="text-sm font-bold text-stone-900 dark:text-white truncate">{user.name}</p>
                        <p className="text-xs text-stone-500 truncate">{user.email}</p>
                      </div>
                      
                      <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-stone-700
                        dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/80 rounded-xl transition-colors">
                        <LayoutDashboard size={16} className="text-brand-500" /> Dashboard
                      </Link>
                      <Link to="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-stone-700
                        dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/80 rounded-xl transition-colors">
                        <User size={16} className="text-brand-500" /> Profile
                      </Link>
                      <div className="h-px bg-stone-100 dark:bg-stone-800/50 my-1 mx-2" />
                      <button onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-600
                          hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors">
                        <LogOut size={16} /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <div className="hidden md:flex items-center gap-3">
              <Link to="/login"  className="btn-ghost text-sm font-semibold px-4">Log in</Link>
              <Link to="/signup" className="btn-primary rounded-full text-sm font-bold py-2.5 px-6 shadow-md shadow-brand-500/20 hover:shadow-brand-500/40">Sign up</Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2.5 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition-all text-stone-900 dark:text-white">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-stone-200/50 dark:border-stone-800/50 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-3">
              {navLinks.map(link => (
                <Link key={link.path} to={link.path} className="block py-3 px-4 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 font-bold text-stone-900 dark:text-white">
                  {link.label}
                </Link>
              ))}
              {user
                ? <>
                    <Link to="/profile"   className="block py-3 px-4 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 font-bold text-stone-900 dark:text-white">Profile</Link>
                    <button onClick={handleLogout} className="w-full text-left py-3 px-4 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 font-bold">Log out</button>
                  </>
                : <>
                    <Link to="/login"  className="block py-3 px-4 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 font-bold text-stone-900 dark:text-white">Log in</Link>
                    <Link to="/signup" className="block py-3 px-4 rounded-xl bg-brand-500 text-white font-bold text-center mt-4">Create Account</Link>
                  </>
              }
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
