// ─── Dashboard ────────────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ArrowRight, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { STATS, ITEMS, BOOKINGS } from '../data/dummy';
import { ItemCard, BookingCard, StatSkeleton, CardSkeleton } from '../components';

export default function Dashboard() {
  const { user } = useApp();
  const [loading, setLoading] = useState(true);

  // Simulate API fetch delay
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const myItems    = ITEMS.slice(0, 3);
  const recentBk   = BOOKINGS.slice(0, 2);

  return (
    <div className="space-y-8 max-w-6xl">

      {/* Greeting */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-white">
            Good morning, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-stone-500 mt-1 text-sm">Here's what's happening with your rentals.</p>
        </div>
        <Link to="/add-item" className="btn-primary text-sm hidden sm:flex">
          <Plus size={16} /> Add Item
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <StatSkeleton key={i} />)
          : STATS.map(({ label, value, icon, color }) => (
              <div key={label} className="card p-5 animate-slide-up">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{icon}</span>
                  <TrendingUp size={14} className="text-emerald-500" />
                </div>
                <p className={`font-display text-3xl font-bold ${color}`}>{value}</p>
                <p className="text-stone-500 text-xs mt-1">{label}</p>
              </div>
            ))
        }
      </div>

      {/* My Listings */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">My Listings</h2>
          <Link to="/listings" className="text-sm text-brand-600 dark:text-brand-400 flex items-center gap-1 hover:underline">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
            : myItems.map(item => <ItemCard key={item.id} item={item} />)
          }
        </div>
      </section>

      {/* Recent Bookings */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold text-stone-900 dark:text-white">Recent Bookings</h2>
          <Link to="/bookings" className="text-sm text-brand-600 dark:text-brand-400 flex items-center gap-1 hover:underline">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="space-y-3">
          {loading
            ? Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="skeleton h-28 w-full rounded-3xl" />
              ))
            : recentBk.map(b => <BookingCard key={b.id} booking={b} />)
          }
        </div>
      </section>
    </div>
  );
}
