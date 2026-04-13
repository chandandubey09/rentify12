import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, PackageOpen, CheckCircle, Clock, Truck, ShieldCheck, XCircle } from 'lucide-react';
import { BOOKINGS } from '../data/dummy';
import { cn } from '../utils/cn';

export default function TrackOrder() {
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setLoading(true);
    setOrder(null);
    setError('');

    // Simulate API delay
    setTimeout(() => {
      const found = BOOKINGS.find(b => b.id.toLowerCase() === orderId.trim().toLowerCase());
      if (found) {
        setOrder(found);
      } else {
        setError('No order found with the provided tracking ID.');
      }
      setLoading(false);
    }, 1200);
  };

  // Timeline definition
  const TIMELINE = [
    { key: 'pending',   label: 'Order Placed',  icon: Clock, desc: 'Awaiting confirmation from the owner.' },
    { key: 'confirmed', label: 'Confirmed',     icon: ShieldCheck, desc: 'The owner has verified availability.' },
    { key: 'active',    label: 'In Transit',    icon: Truck, desc: 'Item is actively being used or in transit.' },
    { key: 'completed', label: 'Completed',     icon: CheckCircle, desc: 'The rental period ended successfully.' },
  ];

  const getActiveStep = (status) => {
    if (status === 'cancelled') return -1;
    if (status === 'pending') return 0;
    if (status === 'confirmed') return 1;
    if (status === 'active') return 2;
    if (status === 'completed') return 3;
    return 0;
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 max-w-5xl mx-auto flex flex-col items-center">
      
      <div className="text-center mb-10 w-full animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-stone-900 dark:text-white mb-4 tracking-tight">
          Track Your Rental <span className="text-brand-500 relative">
            Status
            <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-400/30" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0,5 Q50,-5 100,5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="text-stone-500 dark:text-stone-400 max-w-2xl mx-auto">
          Enter your unique Tracking ID to monitor the real-time status of your premium rentals.
        </p>
      </div>

      <div className="w-full max-w-2xl relative z-20 animate-slide-up">
        <form onSubmit={handleSearch} className="relative group">
          <div className="absolute inset-0 bg-brand-500/5 blur-xl group-focus-within:bg-brand-500/10 transition-colors rounded-[2.5rem]" />
          <div className="relative flex items-center glass-card bg-white dark:bg-stone-900 rounded-[2.5rem] p-2 pr-3 shadow-lg hover:shadow-xl transition-all border border-stone-200/60 dark:border-stone-800/60 group-focus-within:border-brand-500/50">
            <div className="pl-6 text-stone-400">
              <Search size={22} className={cn("transition-colors", orderId ? "text-brand-500" : "")} />
            </div>
            <input 
              type="text" 
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g. b1, b2, b3..."
              className="flex-1 bg-transparent border-none outline-none text-stone-900 dark:text-white px-5 py-4 text-lg font-mono placeholder-stone-400 w-full"
            />
            <button 
              type="submit" 
              disabled={loading || !orderId.trim()}
              className="bg-brand-500 hover:bg-brand-600 disabled:bg-stone-300 dark:disabled:bg-stone-800 text-white font-bold py-3 px-8 rounded-[2rem] transition-all transform active:scale-[0.98] disabled:cursor-not-allowed shadow-md disabled:shadow-none"
            >
              {loading ? <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Fetching</span> : 'Trace'}
            </button>
          </div>
        </form>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="mt-8 bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 px-6 py-4 rounded-2xl flex items-center gap-3 font-medium"
          >
            <XCircle size={20} />
            {error}
          </motion.div>
        )}

        {order && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.98 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="mt-12 w-full max-w-4xl"
          >
            <div className="glass-card bg-white/70 dark:bg-stone-900/40 border border-stone-200/50 dark:border-stone-800/50 rounded-[2.5rem] p-6 pt-0 sm:p-10 shadow-xl overflow-hidden relative">
              {/* Decorative backgrounds */}
              <div className="absolute -top-32 -left-32 w-64 h-64 bg-brand-500/10 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
              
              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start mb-12 mt-6">
                <img src={order.item.image} alt={order.item.title} className="w-full md:w-48 h-48 rounded-3xl object-cover shadow-lg border border-stone-200/50 dark:border-stone-800/50" />
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 text-xs font-bold font-mono text-stone-500 dark:text-stone-400 mb-4 border border-stone-200 dark:border-stone-700">
                    <PackageOpen size={14} className="text-brand-500" />
                    ID: #{order.id.toUpperCase()}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mb-2">{order.item.title}</h2>
                  <p className="text-stone-500 dark:text-stone-400 flex items-center gap-1.5"><MapPin size={16} /> {order.item.location}</p>
                  
                  <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-stone-200/50 dark:border-stone-800/50">
                    <div>
                      <p className="text-xs text-stone-400 font-medium uppercase tracking-wider mb-1">Rental Period</p>
                      <p className="font-bold text-stone-900 dark:text-stone-200">{order.startDate} <span className="text-stone-400 font-normal mx-1">to</span> {order.endDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-stone-400 font-medium uppercase tracking-wider mb-1">Total Bill</p>
                      <p className="font-bold text-brand-600 dark:text-brand-400">₹{order.totalPrice.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* TIMELINE */}
              <div className="mt-8 bg-stone-50/50 dark:bg-stone-950/50 rounded-3xl p-6 sm:p-10 border border-stone-200/50 dark:border-stone-800/50 relative z-10">
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-200 mb-8 border-b border-stone-200 dark:border-stone-800 pb-4">Live Journey</h3>
                
                {order.status === 'cancelled' ? (
                   <div className="flex flex-col items-center justify-center py-6 text-center">
                     <div className="w-16 h-16 bg-red-100 dark:bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mb-4">
                       <XCircle size={32} />
                     </div>
                     <h4 className="font-bold text-xl text-stone-900 dark:text-white mb-1">Order Cancelled</h4>
                     <p className="text-stone-500">This rental booking was cancelled.</p>
                   </div>
                ) : (
                  <div className="relative">
                    {/* Connecting line */}
                    <div className="absolute top-6 bottom-6 left-[1.15rem] md:left-6 md:top-6 md:-bottom-2 md:w-auto md:right-6 md:h-1 w-1 bg-stone-200 dark:bg-stone-800 rounded-full" />
                    
                    <div className="flex flex-col md:flex-row justify-between gap-8 w-full relative z-10">
                      {TIMELINE.map((step, idx) => {
                        const activeStepIndex = getActiveStep(order.status);
                        const isCompleted = idx < activeStepIndex;
                        const isCurrent = idx === activeStepIndex;
                        const Icon = step.icon;

                        return (
                          <div key={step.key} className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-3 flex-1">
                            {/* Step Indicator */}
                            <motion.div 
                              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1 * idx }}
                              className={cn(
                                "w-10 h-10 md:w-12 md:h-12 rounded-full border-4 flex items-center justify-center shadow-sm shrink-0 bg-white dark:bg-stone-900 transition-colors z-10",
                                isCompleted ? "border-brand-500 text-brand-500" : 
                                isCurrent ? "border-blue-500 text-blue-500" : "border-stone-200 dark:border-stone-800 text-stone-400"
                              )}
                            >
                              <Icon size={isCurrent || isCompleted ? 20 : 18} />
                            </motion.div>

                            <div className="md:text-center pt-1 md:pt-0">
                              <p className={cn("font-bold text-sm md:text-base mb-1 transition-colors", 
                                isCurrent || isCompleted ? "text-stone-900 dark:text-white" : "text-stone-500"
                              )}>
                                {step.label}
                              </p>
                              <p className="text-xs text-stone-500 dark:text-stone-400 max-w-[12rem] mx-auto hidden md:block">{step.desc}</p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
