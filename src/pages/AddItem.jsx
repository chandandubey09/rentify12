// ─── Add Item Page ────────────────────────────────────────────
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { CATEGORIES } from '../data/dummy';
// import { itemsAPI } from '../utils/api'; // ← uncomment for production

export default function AddItem() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [form, setForm] = useState({
    title: '', category: '', price: '', priceUnit: 'day',
    location: '', description: '', available: true,
  });

  const set = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be < 5MB'); return; }
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.category || !form.price || !form.location) {
      toast.error('Please fill all required fields');
      return;
    }
    setLoading(true);
    try {
      // ── Production ──
      // const fd = new FormData();
      // Object.entries(form).forEach(([k,v]) => fd.append(k, v));
      // if (imageFile) fd.append('image', imageFile);
      // await itemsAPI.create(fd);

      // ── Demo ──
      await new Promise(r => setTimeout(r, 1200));
      toast.success('Item listed successfully! 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error('Failed to create listing. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const CATS = CATEGORIES.filter(c => c.id !== 'all');

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-white">Add New Item</h1>
        <p className="text-stone-500 mt-1 text-sm">List your item and start earning today.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Image upload */}
        <div>
          <label className="label">Item Photo</label>
          {preview ? (
            <div className="relative rounded-3xl overflow-hidden h-52">
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              <button type="button" onClick={() => setPreview(null)}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all">
                <X size={16} />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center h-52 rounded-3xl border-2 border-dashed
              border-stone-300 dark:border-stone-600 hover:border-brand-400 transition-colors cursor-pointer
              bg-stone-50 dark:bg-stone-800/50">
              <Upload size={28} className="text-stone-400 mb-3" />
              <p className="text-sm text-stone-500 font-medium">Click to upload photo</p>
              <p className="text-xs text-stone-400 mt-1">PNG, JPG up to 5MB</p>
              <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
            </label>
          )}
        </div>

        {/* Title */}
        <div>
          <label className="label">Item Title *</label>
          <input value={form.title} onChange={set('title')} required
            placeholder="e.g. Sony A7 III Mirrorless Camera"
            className="input" />
        </div>

        {/* Category */}
        <div>
          <label className="label">Category *</label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {CATS.map(c => (
              <button key={c.id} type="button"
                onClick={() => setForm(p => ({ ...p, category: c.id }))}
                className={`flex flex-col items-center gap-1 py-3 px-2 rounded-2xl border-2 transition-all text-center
                  ${form.category === c.id
                    ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30'
                    : 'border-stone-200 dark:border-stone-700 hover:border-stone-300'}`}>
                <span className="text-xl">{c.icon}</span>
                <span className="text-xs font-medium text-stone-700 dark:text-stone-300">{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Rental Price (₹) *</label>
            <input type="number" value={form.price} onChange={set('price')} required min="1"
              placeholder="e.g. 1200" className="input" />
          </div>
          <div>
            <label className="label">Per</label>
            <select value={form.priceUnit} onChange={set('priceUnit')} className="input">
              <option value="hour">Hour</option>
              <option value="day">Day</option>
              <option value="week">Week</option>
              <option value="month">Month</option>
            </select>
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="label">Location *</label>
          <input value={form.location} onChange={set('location')} required
            placeholder="e.g. Bengaluru, Karnataka"
            className="input" />
        </div>

        {/* Description */}
        <div>
          <label className="label">Description</label>
          <textarea value={form.description} onChange={set('description')} rows={4}
            placeholder="Describe your item — condition, what's included, any notes for renters…"
            className="input resize-none" />
        </div>

        {/* Availability toggle */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 dark:bg-stone-800">
          <div>
            <p className="font-medium text-stone-800 dark:text-stone-200">Available now</p>
            <p className="text-xs text-stone-500 mt-0.5">Toggle off if you're not ready to receive bookings yet</p>
          </div>
          <button type="button"
            onClick={() => setForm(p => ({ ...p, available: !p.available }))}
            className={`relative w-12 h-6 rounded-full transition-colors duration-200
              ${form.available ? 'bg-brand-500' : 'bg-stone-300 dark:bg-stone-600'}`}>
            <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200
              ${form.available ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        {/* Submit */}
        <button type="submit" disabled={loading}
          className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed">
          {loading ? 'Listing item…' : <><CheckCircle size={18} /> Publish Listing</>}
        </button>
      </form>
    </div>
  );
}
