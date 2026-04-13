// ─── Listings Page ────────────────────────────────────────────
import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ITEMS, CATEGORIES } from '../data/dummy';
import { ItemCard, CardSkeleton } from '../components';

export default function Listings() {
  const [params]   = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [cat, setCat]     = useState('all');
  const [maxPrice, setMaxPrice] = useState(10000);
  const [onlyAvail, setOnlyAvail] = useState(false);
  const [sortBy, setSortBy] = useState('rating');
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // Simulate loading
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, [cat, query]);

  // Filtered + sorted items
  const filtered = useMemo(() => {
    let list = ITEMS
      .filter(i => cat === 'all' || i.category === cat)
      .filter(i => i.price <= maxPrice)
      .filter(i => !onlyAvail || i.available)
      .filter(i => !query || i.title.toLowerCase().includes(query.toLowerCase())
                          || i.location.toLowerCase().includes(query.toLowerCase()));

    if (sortBy === 'rating') list = [...list].sort((a,b) => b.rating - a.rating);
    if (sortBy === 'price_asc')  list = [...list].sort((a,b) => a.price - b.price);
    if (sortBy === 'price_desc') list = [...list].sort((a,b) => b.price - a.price);

    return list;
  }, [cat, query, maxPrice, onlyAvail, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 pt-24 pb-16">

      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-stone-900 dark:text-white mb-2">
          Browse Items
        </h1>
        <p className="text-stone-500">{filtered.length} items available near you</p>
      </div>

      {/* Search + filter bar */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="flex-1 min-w-60 relative">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search items or location…"
            className="input pl-11"
          />
          {query && (
            <button onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
              <X size={15} />
            </button>
          )}
        </div>

        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="input w-auto">
          <option value="rating">Top Rated</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
        </select>

        <button onClick={() => setShowFilters(!showFilters)}
          className={`btn-secondary gap-2 ${showFilters ? 'border-brand-500 text-brand-600' : ''}`}>
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      {/* Expandable filter panel */}
      {showFilters && (
        <div className="card p-5 mb-6 animate-slide-up">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="label">Max price per day: ₹{maxPrice.toLocaleString()}</label>
              <input type="range" min={100} max={10000} step={100}
                value={maxPrice} onChange={e => setMaxPrice(+e.target.value)}
                className="w-full accent-brand-500 mt-2" />
              <div className="flex justify-between text-xs text-stone-400 mt-1">
                <span>₹100</span><span>₹10,000</span>
              </div>
            </div>
            <div>
              <label className="label">Availability</label>
              <label className="flex items-center gap-2 cursor-pointer mt-3">
                <input type="checkbox" checked={onlyAvail} onChange={e => setOnlyAvail(e.target.checked)}
                  className="w-4 h-4 rounded accent-brand-500" />
                <span className="text-sm text-stone-700 dark:text-stone-300">Show available only</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-none">
        {CATEGORIES.map(c => (
          <button key={c.id} onClick={() => setCat(c.id)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-200
              ${cat === c.id
                ? 'bg-brand-500 text-white shadow-sm'
                : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-400 border border-stone-200 dark:border-stone-700 hover:border-brand-300'}`}>
            <span>{c.icon}</span> {c.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🔍</p>
          <h3 className="font-display text-xl font-bold text-stone-900 dark:text-white mb-2">No items found</h3>
          <p className="text-stone-500 text-sm">Try adjusting your filters or search query.</p>
          <button onClick={() => { setQuery(''); setCat('all'); setMaxPrice(10000); setOnlyAvail(false); }}
            className="btn-primary mt-6 text-sm">Clear filters</button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(item => <ItemCard key={item.id} item={item} />)}
        </div>
      )}
    </div>
  );
}
