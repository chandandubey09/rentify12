import React from 'react';
import { BOOKINGS } from '../data/dummy';
import { Calendar, Tag, CheckCircle, Clock } from 'lucide-react';
import { cn } from '../utils/cn';

export default function AdminDashboard() {
  const getStatusBadge = (status) => {
    switch(status) {
      case 'confirmed': return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case 'pending':   return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
      case 'completed': return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
      default:          return "bg-stone-500/10 text-stone-400 border border-stone-500/20";
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Global Orders Dashboard</h1>
          <p className="text-stone-400 mt-2">Monitor all platform bookings and rental statuses across RentifyAI.</p>
        </div>
        <div className="px-5 py-3 bg-stone-900 border border-stone-800 rounded-2xl text-stone-300 font-medium shadow-card-dark flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
          <span>Active Orders: <strong className="text-white text-xl ml-1">{BOOKINGS.length}</strong></span>
        </div>
      </div>

      <div className="bg-stone-900 border border-stone-800 rounded-[2rem] overflow-hidden shadow-card-dark">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-stone-950/40 text-stone-400 text-xs uppercase tracking-wider border-b border-stone-800">
                <th className="font-semibold px-6 py-5">Order ID</th>
                <th className="font-semibold px-6 py-5">Item Details</th>
                <th className="font-semibold px-6 py-5">Rental Duration</th>
                <th className="font-semibold px-6 py-5">Revenue</th>
                <th className="font-semibold px-6 py-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800/60">
              {BOOKINGS.map((order) => (
                <tr key={order.id} className="hover:bg-stone-800/40 transition-colors group">
                  <td className="px-6 py-5 font-mono text-xs text-stone-500 group-hover:text-stone-300 transition-colors">
                    #{order.id.toUpperCase()}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <img src={order.item.image} alt={order.item.title} className="w-12 h-12 rounded-xl object-cover ring-1 ring-white/10" />
                      <div>
                        <p className="text-sm font-bold text-stone-200 mb-1">{order.item.title}</p>
                        <p className="text-xs text-stone-500 flex items-center gap-1.5"><Tag size={12} className="text-brand-500"/> <span className="capitalize">{order.item.category}</span></p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-1.5 text-xs text-stone-400">
                      <span className="flex items-center gap-2"><Calendar size={12} className="text-stone-500"/> {order.startDate}</span>
                      <span className="text-stone-600 pl-5">to</span>
                      <span className="flex items-center gap-2"><Calendar size={12} className="text-stone-500"/> {order.endDate}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 font-bold text-stone-200">
                    ₹{order.totalPrice.toLocaleString()}
                  </td>
                  <td className="px-6 py-5">
                    <span className={cn("px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-2 shadow-sm", getStatusBadge(order.status))}>
                      {order.status === 'confirmed' && <CheckCircle size={12} />}
                      {order.status === 'pending' && <Clock size={12} />}
                      {order.status === 'completed' && <CheckCircle size={12} />}
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {BOOKINGS.length === 0 && (
            <div className="p-16 text-center text-stone-500 flex flex-col items-center gap-4">
              <Clock size={48} className="text-stone-800" />
              <p className="text-lg">No orders found in the system.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
