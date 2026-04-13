// ─── Item Detail Page ─────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, Shield, Zap, ChevronLeft, CalendarDays, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { ITEMS, REVIEWS } from '../data/dummy';
import { Loader, TrustRing, Modal } from '../components';
import { useApp } from '../context/AppContext';

/* ── Tiny calendar ── */
function MiniCalendar({ bookedDates }) {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year,  setYear]  = useState(today.getFullYear());
  const [selected, setSelected] = useState(null);

  const firstDay = new Date(year, month, 1).getDay();
  const daysIn   = new Date(year, month + 1, 0).getDate();
  const cells    = Array.from({ length: firstDay + daysIn });

  const fmtDate  = (d) => `${year}-${String(month + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  const isBooked = (d) => bookedDates.includes(fmtDate(d));
  const isPast   = (d) => new Date(fmtDate(d)) < today;
  const isToday  = (d) => fmtDate(d) === today.toISOString().split('T')[0];

  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const DAYS   = ['Su','Mo','Tu','We','Th','Fr','Sa'];

  return (
    <div>
      {/* Month nav */}
      <div className="flex items-center justify-between mb-3">
        <button onClick={() => { if (month === 0) { setMonth(11); setYear(y=>y-1); } else setMonth(m=>m-1); }}
          className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-500">‹</button>
        <span className="font-semibold text-sm text-stone-800 dark:text-stone-200">{MONTHS[month]} {year}</span>
        <button onClick={() => { if (month === 11) { setMonth(0); setYear(y=>y+1); } else setMonth(m=>m+1); }}
          className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-500">›</button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAYS.map(d => <div key={d} className="text-center text-xs text-stone-400 font-medium py-1">{d}</div>)}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((_, i) => {
          const day = i - firstDay + 1;
          if (day < 1) return <div key={i} />;
          const booked = isBooked(day);
          const past   = isPast(day);
          return (
            <button key={i} disabled={booked || past}
              onClick={() => setSelected(fmtDate(day))}
              className={`cal-day
                ${selected === fmtDate(day) ? 'selected' : ''}
                ${booked || past ? 'booked' : ''}
                ${isToday(day) && selected !== fmtDate(day) ? 'today' : ''}`}>
              {day}
            </button>
          );
        })}
      </div>

      {selected && (
        <p className="text-xs text-brand-600 dark:text-brand-400 mt-2 text-center font-medium">
          Selected: {new Date(selected).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' })}
        </p>
      )}
    </div>
  );
}

/* ── Review card ── */
function ReviewCard({ review }) {
  return (
    <div className="border-b border-stone-100 dark:border-stone-800 pb-5">
      <div className="flex items-center gap-3 mb-2">
        <img src={review.avatar} alt={review.author} className="w-9 h-9 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-sm text-stone-900 dark:text-white">{review.author}</p>
          <div className="flex items-center gap-1">
            {Array.from({ length: review.rating }).map((_,i) => (
              <Star key={i} size={11} className="text-amber-400 fill-amber-400" />
            ))}
            <span className="text-xs text-stone-400 ml-1">{review.date}</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">{review.comment}</p>
    </div>
  );
}

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useApp();
  const [item, setItem]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookModal, setBookModal] = useState(false);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    // Simulate API fetch
    const t = setTimeout(() => {
      const found = ITEMS.find(i => i.id === id);
      setItem(found || null);
      setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, [id]);

  const handleBook = async () => {
    if (!user) { toast.error('Please login to book'); navigate('/login'); return; }
    setBooking(true);
    await new Promise(r => setTimeout(r, 1200));
    setBooking(false);
    setBookModal(false);
    toast.success('Booking request sent! 🎉');
  };

  if (loading) return <div className="pt-24"><Loader /></div>;
  if (!item)   return (
    <div className="pt-24 text-center">
      <p className="text-5xl mb-4">😕</p>
      <h2 className="font-display text-2xl font-bold mb-2">Item not found</h2>
      <button onClick={() => navigate('/listings')} className="btn-primary mt-4 text-sm">Back to listings</button>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-16">

      {/* Back */}
      <button onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-sm text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 mb-6 transition-colors">
        <ChevronLeft size={16} /> Back
      </button>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Left: image + details */}
        <div className="lg:col-span-2 space-y-6">

          {/* Main image */}
          <div className="relative rounded-3xl overflow-hidden h-80 md:h-96">
            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            {item.aiRecommended && (
              <span className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1.5 rounded-full
                bg-brand-500 text-white text-sm font-semibold">
                <Zap size={13} /> AI Recommended
              </span>
            )}
            <span className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-sm font-semibold
              ${item.available ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>
              {item.available ? '● Available' : '✕ Booked'}
            </span>
          </div>

          {/* Title + meta */}
          <div>
            <span className="badge-gray capitalize mb-2">{item.category}</span>
            <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-white mt-2">{item.title}</h1>

            <div className="flex flex-wrap items-center gap-4 mt-3">
              <div className="flex items-center gap-1">
                <Star size={16} className="text-amber-400 fill-amber-400" />
                <span className="font-semibold text-stone-900 dark:text-white">{item.rating}</span>
                <span className="text-stone-400 text-sm">({item.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-stone-500 text-sm">
                <MapPin size={14} /> {item.location}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="card p-5">
            <h3 className="font-semibold text-stone-900 dark:text-white mb-3">About this item</h3>
            <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-sm">{item.description}</p>
          </div>

          {/* Owner */}
          <div className="card p-5">
            <h3 className="font-semibold text-stone-900 dark:text-white mb-4">Listed by</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={item.owner.avatar} alt={item.owner.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-stone-900 dark:text-white">{item.owner.name}</p>
                  <div className="flex items-center gap-1 text-xs text-stone-500 mt-0.5">
                    <Shield size={12} className="text-emerald-500" /> Verified Owner
                  </div>
                </div>
              </div>
              <TrustRing score={item.owner.trustScore} />
            </div>
          </div>

          {/* Reviews */}
          <div className="card p-5">
            <h3 className="font-semibold text-stone-900 dark:text-white mb-4">Reviews</h3>
            <div className="space-y-5">
              {REVIEWS.map(r => <ReviewCard key={r.id} review={r} />)}
            </div>
          </div>
        </div>

        {/* Right: sticky booking panel */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <p className="font-display text-3xl font-bold text-stone-900 dark:text-white">
              ₹{item.price.toLocaleString()}
              <span className="text-base font-normal text-stone-400">/{item.priceUnit}</span>
            </p>

            <div className="mt-4 mb-5">
              <h4 className="text-sm font-semibold text-stone-700 dark:text-stone-300 mb-3 flex items-center gap-1.5">
                <CalendarDays size={15} /> Availability
              </h4>
              <MiniCalendar bookedDates={item.bookedDates} />
            </div>

            {item.available ? (
              <button onClick={() => setBookModal(true)}
                className="btn-primary w-full justify-center py-3.5 text-base">
                Book Now
              </button>
            ) : (
              <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-red-50 dark:bg-red-900/20 text-red-600 text-sm">
                <AlertCircle size={16} /> Currently unavailable
              </div>
            )}

            <p className="text-xs text-stone-400 text-center mt-3">You won't be charged until the owner confirms</p>
          </div>
        </div>
      </div>

      {/* Book confirmation modal */}
      <Modal open={bookModal} onClose={() => setBookModal(false)} title="Confirm Booking">
        <div className="space-y-4">
          <div className="flex gap-3 p-4 rounded-2xl bg-stone-50 dark:bg-stone-800">
            <img src={item.image} alt={item.title} className="w-16 h-16 rounded-xl object-cover" />
            <div>
              <p className="font-semibold text-stone-900 dark:text-white">{item.title}</p>
              <p className="text-sm text-stone-500">{item.location}</p>
              <p className="text-brand-500 font-bold mt-1">₹{item.price}/{item.priceUnit}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Start date</label>
              <input type="date" className="input" />
            </div>
            <div>
              <label className="label">End date</label>
              <input type="date" className="input" />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 text-xs flex items-start gap-2">
            <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
            The owner will review your request. Booking is confirmed only after owner approval.
          </div>

          <button onClick={handleBook} disabled={booking}
            className="btn-primary w-full justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed">
            {booking ? 'Sending request…' : 'Confirm Booking Request'}
          </button>
        </div>
      </Modal>
    </div>
  );
}
