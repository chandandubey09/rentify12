// ─── Shared Components ────────────────────────────────────────

import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Zap, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

/* ── Stars helper ── */
function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(n => (
        <Star key={n} size={14}
          className={cn(
            "transition-colors",
            n <= Math.round(rating) ? 'text-brand-400 fill-brand-400' : 'text-stone-300 dark:text-stone-600'
          )} />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────── ItemCard ── */
export function ItemCard({ item }) {
  const { id, title, image, price, priceUnit, location, rating, reviewCount, available, aiRecommended } = item;

  return (
    <Link to={`/item/${id}`} className="group block focus:outline-none">
      <motion.div 
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="glass-card overflow-hidden bg-white/60 dark:bg-stone-900/40 rounded-[2rem] border border-stone-200/50 dark:border-stone-700/50 group-hover:border-brand-500/30 dark:group-hover:border-brand-500/30 transition-colors"
      >
        {/* Image Container with advanced zoom & sheen */}
        <div className="relative overflow-hidden h-56 rounded-t-[2rem]">
          <div className="absolute inset-0 bg-stone-900/10 dark:bg-black/20 group-hover:bg-transparent transition-colors z-10" />
          
          <img src={image} alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          
          {/* Top Badges */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
            {aiRecommended ? (
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 dark:bg-stone-900/90 backdrop-blur-md text-brand-600 dark:text-brand-400 text-xs font-bold shadow-sm border border-brand-500/20">
                <Zap size={13} className="fill-brand-500" /> AI Curated
              </span>
            ) : <span />}

            <span className={cn(
              "w-3 h-3 rounded-full border-2 border-white dark:border-stone-800 shadow-sm transition-transform group-hover:scale-125 pulse-soft",
              available ? 'bg-emerald-500 ' : 'bg-red-500'
            )} />
          </div>

          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-stone-900/60 to-transparent z-10" />
        </div>

        {/* Details container */}
        <div className="p-6">
          <div className="flex justify-between items-start gap-4 mb-2">
            <h3 className="font-bold text-lg text-stone-900 dark:text-white truncate" title={title}>{title}</h3>
            <p className="font-extrabold text-lg text-stone-900 dark:text-white shrink-0">
              ₹{price.toLocaleString()}
              <span className="font-medium text-xs text-stone-500 ml-0.5">/{priceUnit}</span>
            </p>
          </div>

          <div className="flex justify-between items-end mt-4">
            <div className="flex items-center gap-1.5 text-stone-500 dark:text-stone-400 text-sm font-medium">
              <MapPin size={14} className="text-brand-500 shrink-0" />
              <span className="truncate max-w-[120px]">{location}</span>
            </div>
            {/* Rating */}
            <div className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-800/50 px-2 py-1 rounded-lg">
              <Stars rating={rating} />
              <span className="text-xs font-bold text-stone-700 dark:text-stone-300 ml-1">{rating.toFixed(1)}</span>
              <span className="text-[10px] text-stone-400">({reviewCount})</span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

/* ─────────────────────────────────────── BookingCard ── */
const STATUS_META = {
  pending:   { icon: Clock,          color: 'bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400', label: 'Pending'   },
  confirmed: { icon: CheckCircle2,   color: 'bg-brand-100 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400',   label: 'Confirmed' },
  completed: { icon: CheckCircle2,   color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',  label: 'Completed' },
  cancelled: { icon: XCircle,        color: 'bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-400',   label: 'Cancelled' },
};

export function BookingCard({ booking, onCancel }) {
  const { id, item, startDate, endDate, totalPrice, status, bookedOn } = booking;
  const meta = STATUS_META[status] || STATUS_META.pending;
  const Icon = meta.icon;

  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="glass-card p-5 flex flex-col sm:flex-row gap-5 rounded-3xl"
    >
      <div className="relative">
        <img src={item.image} alt={item.title}
          className="w-full sm:w-24 h-24 rounded-2xl object-cover flex-shrink-0" />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="font-bold text-stone-900 dark:text-white truncate text-lg">{item.title}</h4>
            <span className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold shrink-0", meta.color)}>
              <Icon size={12} className={cn("shrink-0", status === 'pending' && "animate-spin-slow")} />{meta.label}
            </span>
          </div>
          <p className="text-sm font-medium text-stone-500 flex items-center gap-1.5"><MapPin size={13}/> {item.location}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-stone-100 dark:border-stone-800">
          <div className="text-sm font-medium text-stone-700 dark:text-stone-300">
            <span className="text-stone-400 mr-2">Dates:</span> {fmt(startDate)} <span className="mx-1 text-stone-300 dark:text-stone-600">→</span> {fmt(endDate)}
          </div>
          
          <div className="flex items-center gap-4">
            <span className="font-bold text-lg text-stone-900 dark:text-white bg-stone-50 dark:bg-stone-800/50 px-3 py-1 rounded-lg">₹{totalPrice.toLocaleString()}</span>
            {status === 'pending' && onCancel && (
              <button onClick={() => onCancel(id)}
                className="text-xs font-bold text-red-500 hover:text-red-700 dark:hover:text-red-400 hover:underline">Cancel Request</button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────── Loader / Skeleton ── */
export function Loader({ text = 'Preparing AI Engine…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-6">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-[3px] border-stone-200 dark:border-stone-800" />
        <div className="absolute inset-0 rounded-full border-[3px] border-brand-500 border-t-transparent animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Zap size={14} className="text-brand-500 animate-pulse" />
        </div>
      </div>
      <p className="text-sm font-medium text-stone-500 tracking-wide uppercase">{text}</p>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="glass-card overflow-hidden rounded-[2rem]">
      <div className="bg-stone-200 dark:bg-stone-800 animate-pulse h-48 rounded-t-[2rem] rounded-b-none" />
      <div className="p-6 space-y-4">
        <div className="flex justify-between">
          <div className="h-5 bg-stone-200 dark:bg-stone-800 animate-pulse rounded-md w-2/3" />
          <div className="h-5 bg-stone-200 dark:bg-stone-800 animate-pulse rounded-md w-1/4" />
        </div>
        <div className="h-4 bg-stone-200 dark:bg-stone-800 animate-pulse rounded-md w-1/2" />
        <div className="pt-2 flex justify-between">
          <div className="h-6 bg-stone-200 dark:bg-stone-800 animate-pulse rounded-md w-1/3" />
          <div className="h-6 bg-stone-200 dark:bg-stone-800 animate-pulse rounded-md w-1/4" />
        </div>
      </div>
    </div>
  );
}

export function StatSkeleton() {
  return <div className="bg-stone-200 dark:bg-stone-800 animate-pulse h-32 w-full rounded-3xl" />;
}

/* ─────────────────────────────────────── Modal ── */
export function Modal({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
            onClick={onClose} 
          />

          {/* Panel */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative glass-card bg-white/90 dark:bg-stone-900/90 w-full max-w-lg p-6 sm:p-8 rounded-[2rem] max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-white tracking-tight">{title}</h2>
              <button onClick={onClose}
                className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 transition-colors">
                <XCircle size={24} />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ─────────────────────────────────────── Toast helper (re-export) ── */
export { default as toast } from 'react-hot-toast';

/* ─────────────────────────────────────── Trust Score Ring ── */
export function TrustRing({ score }) {
  const r = 34, c = 2 * Math.PI * r;
  const filled = (score / 100) * c;
  
  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      <svg className="absolute inset-0 w-24 h-24 -rotate-90 pointer-events-none" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={r} strokeWidth="6" stroke="currentColor"
          className="text-stone-100 dark:text-stone-800" fill="none" />
        <motion.circle 
          initial={{ strokeDasharray: `0 ${c}` }}
          whileInView={{ strokeDasharray: `${filled} ${c}` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          cx="40" cy="40" r={r} strokeWidth="6" stroke="currentColor"
          className="text-brand-500" fill="none"
          strokeLinecap="round" />
      </svg>
      <div className="relative z-10 flex flex-col items-center justify-center bg-white dark:bg-stone-900 shadow-sm rounded-full w-[60px] h-[60px]">
        <span className="font-extrabold text-xl text-stone-900 dark:text-white leading-none">{score}</span>
        <span className="text-[9px] font-bold text-stone-400 uppercase tracking-wider mt-0.5">Trust</span>
      </div>
      
      {/* Decorative pulse around it */}
      <div className="absolute inset-0 rounded-full border border-brand-500/20 animate-ping opacity-20" />
    </div>
  );
}
