import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Shield, Search, ArrowRight, Star, ChevronRight, TrendingUp, MapPin, Calendar, CheckSquare } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ITEMS } from '../data/dummy';
import { ItemCard } from '../components';
import { useApp } from '../context/AppContext';
import { cn } from '../utils/cn';

/* ── Animation Variants ── */
const containerVars = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVars = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 15 } }
};

/* ── Bento Grid Feature Card ── */
function BentoCard({ icon: Icon, title, desc, className, delay = 0 }) {
  return (
    <motion.div
      variants={itemVars}
      className={cn(
        "group relative overflow-hidden rounded-3xl glass-card p-8 transition-colors hover:bg-white/90 dark:hover:bg-stone-800/80",
        className
      )}
    >
      <div className="absolute -inset-px bg-gradient-to-br from-brand-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[inherit]" />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-6">
          <Icon size={24} />
        </div>
        <h3 className="font-display font-bold text-2xl text-stone-900 dark:text-white mb-3">{title}</h3>
        <p className="text-stone-600 dark:text-stone-400 leading-relaxed max-w-sm">{desc}</p>
      </div>
    </motion.div>
  );
}

/* ── Step ── */
function Step({ n, title, desc }) {
  return (
    <motion.div variants={itemVars} className="flex gap-5 group">
      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-white font-bold
        flex items-center justify-center text-lg group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
        {n}
      </div>
      <div>
        <h4 className="font-semibold text-lg text-stone-900 dark:text-white mb-1">{title}</h4>
        <p className="text-stone-500 leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

export default function Landing() {
  const [query, setQuery] = useState('');
  const { demoLogin, user } = useApp();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://unpkg.com/@splinetool/viewer@1.0.51/build/spline-viewer.js';
    document.head.appendChild(script);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/listings?q=${encodeURIComponent(query)}`);
  };

  const featured = ITEMS.filter(i => i.aiRecommended).slice(0, 3);

  return (
    <div className="min-h-screen bg-surface-light dark:bg-surface-dark overflow-hidden">

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-24 px-6 min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated glowing orbs background */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], x: [0, 50, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-brand-400/20 dark:bg-brand-600/20 rounded-full blur-[120px]" 
          />
          <motion.div 
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2], x: [0, -50, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: 2 }}
            className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-orange-400/20 dark:bg-orange-800/20 rounded-full blur-[100px]" 
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div 
            style={{ opacity }} 
            initial="hidden" 
            animate="visible" 
            variants={containerVars}
            className="flex flex-col items-start text-left lg:pr-10"
          >
            {/* Pill badge */}
            <motion.div variants={itemVars} className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border-brand-500/20 text-brand-600 dark:text-brand-400 text-sm font-semibold mb-6 backdrop-blur-md">
              <Zap size={16} className="fill-brand-500" />
              Next-Gen AI Rental Platform
            </motion.div>

            <motion.h1 variants={itemVars} className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-stone-900 dark:text-white leading-[1.1] mb-6">
              Electronic Equipment<br />
              <span className="text-gradient-brand">On Rent.</span>
            </motion.h1>

            <motion.p variants={itemVars} className="text-lg md:text-xl text-stone-600 dark:text-stone-400 max-w-lg leading-relaxed mb-10 font-light">
              The intelligent marketplace to lease tools, gadgets, vehicles, and more — from verified peers near you!
            </motion.p>

            {/* Search bar */}
            <motion.form variants={itemVars} onSubmit={handleSearch}
              className="flex items-center gap-2 w-full max-w-md glass-card rounded-2xl p-2.5 focus-within:ring-4 focus-within:ring-brand-500/20 transition-all duration-300 shadow-xl shadow-brand-500/5">
              <div className="pl-3 text-stone-400">
                <Search size={22} />
              </div>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search cameras, drones, bikes..."
                className="flex-1 bg-transparent border-none outline-none text-stone-900 dark:text-white placeholder-stone-400 text-base py-2 px-2 w-full font-medium"
              />
              <button type="submit" className="btn-primary py-3 px-6 text-sm font-semibold shadow-lg shadow-brand-500/30">
                Discover
              </button>
            </motion.form>

            {/* CTA sub-links */}
            <motion.div variants={itemVars} className="flex flex-wrap items-center gap-6 mt-10">
              {!user && (
                <button onClick={demoLogin}
                  className="btn-secondary rounded-full px-5 py-2 text-sm font-semibold">
                  Explore Demo Account
                </button>
              )}
              <Link to="/listings" className="group flex items-center gap-2 text-sm text-stone-600 dark:text-stone-400 hover:text-brand-600 dark:hover:text-brand-400 font-medium transition-colors">
                Browse all categories <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: 3D Object Area (Spline) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 50 }}
            className="w-full h-[500px] lg:h-[650px] relative glass-card rounded-[3rem] overflow-hidden shadow-2xl border border-stone-200/50 dark:border-stone-800/50 flex flex-col items-center justify-center p-2 bg-stone-100/50 dark:bg-stone-900/50"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-orange-500/5 pointer-events-none" />
             <div className="w-full h-full relative z-10 flex items-center justify-center">
               <spline-viewer url="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"></spline-viewer>
             </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-12 border-y border-stone-200/50 dark:border-stone-800/50 glass relative z-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-stone-200/50 dark:divide-stone-800/50">
          {[
            { n: '50K+', l: 'Active Listings' },
            { n: '12K+', l: 'Verified Renters' },
            { n: '4.9/5', l: 'Trust Score Avg' },
            { n: '₹2Cr+', l: 'Owner Earnings' },
          ].map(({ n, l }) => (
            <div key={l} className="flex flex-col items-center">
              <p className="font-display text-4xl md:text-5xl font-bold text-stone-900 dark:text-white">{n}</p>
              <p className="text-sm font-medium text-stone-500 uppercase tracking-widest mt-2">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bento Grid Features ── */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-brand-600 dark:text-brand-400 text-sm font-bold uppercase tracking-widest mb-4">The Engine</p>
            <h2 className="section-title text-5xl font-extrabold max-w-2xl mx-auto">Built with intelligence at its core.</h2>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVars}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]"
          >
            {/* Large Card spanning 2 columns */}
            <BentoCard 
              className="md:col-span-2"
              icon={Zap} 
              title="AI Recommendation Engine" 
              desc="Our proprietary AI analyzes your past rentals, searches, and preferences to suggest the perfect items tailored just for you. Never spend hours searching again." 
            />
            {/* Standard Card */}
            <BentoCard 
              icon={TrendingUp} 
              title="Dynamic Smart Pricing" 
              desc="Real-time algorithm adjusts prices based on local demand, seasonality, and condition ensuring fair market rates." 
            />
            {/* Standard Card */}
            <BentoCard 
              icon={Shield} 
              title="Verified Trust System" 
              desc="Every user undergoes strict ID verification and maintains a dynamic Trust Score built on community feedback." 
            />
            {/* Standard Card */}
            <BentoCard 
              icon={MapPin} 
              title="Geo-Aware Routing" 
              desc="Instantly find the highest-rated listings closest to your exact location." 
            />
            {/* Standard Card */}
            <BentoCard 
              icon={Calendar} 
              title="Frictionless Booking" 
              desc="Real-time calendar syncing prevents double bookings and guarantees item availability instantly." 
            />
          </motion.div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-32 px-6 bg-stone-50 dark:bg-stone-900/50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVars}
          >
            <p className="text-brand-600 dark:text-brand-400 text-sm font-bold uppercase tracking-widest mb-4">Workflow</p>
            <h2 className="section-title text-5xl mb-12 loading-tight">Three simple steps<br/>to your perfect rental</h2>

            <div className="space-y-10 pl-2">
              <Step n="01" title="Discover & Filter"
                desc="Use AI-powered search to find exactly what you need. Apply deep filters by category, price, and exact radius." />
              <Step n="02" title="Verify & Book"
                desc="Review the owner's Trust Score, check real-time availability, and securely confirm your booking with one click." />
              <Step n="03" title="Experience & Earn"
                desc="Pick up your item seamlessly. Renters get what they need; owners earn passive income effortlessly." />
            </div>

            <motion.div variants={itemVars} className="mt-12">
              <Link to="/listings" className="btn-primary rounded-full px-8 py-4 text-base font-semibold shadow-lg shadow-brand-500/30">
                Start Exploring Now <ArrowRight size={20} className="ml-2" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Interactive Card stack display */}
          <div className="relative h-[600px] hidden lg:flex items-center justify-center">
            {ITEMS.slice(0,3).map((item, i) => (
              <motion.div key={item.id}
                initial={{ opacity: 0, scale: 0.8, x: 100 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, type: 'spring', damping: 20 }}
                whileHover={{ scale: 1.05, zIndex: 50, rotate: 0 }}
                className="absolute glass-card overflow-hidden w-[320px] shadow-2xl cursor-pointer"
                style={{
                  top: `calc(50% - 150px + ${i * 40}px)`,
                  left: `calc(50% - 160px + ${i * 40}px)`,
                  zIndex: 10 - i,
                  transform: `rotate(${[-6, 0, 6][i]}deg)`,
                }}>
                <img src={item.image} alt={item.title} className="w-full h-[220px] object-cover" />
                <div className="p-5 bg-white/50 dark:bg-stone-900/50 backdrop-blur-md">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-lg text-stone-900 dark:text-white truncate pr-4">{item.title}</p>
                    {item.aiRecommended && <Zap size={18} className="text-brand-500 shrink-0 mt-1" />}
                  </div>
                  <p className="text-xl text-brand-600 dark:text-brand-400 font-extrabold">₹{item.price}<span className="text-sm font-medium text-stone-500">/{item.priceUnit}</span></p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI Featured Items ── */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-brand-600 dark:text-brand-400 text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                <Zap size={16} className="fill-brand-500" /> AI Curated
              </p>
              <h2 className="section-title text-4xl m-0">Trending in your area</h2>
            </div>
            <Link to="/listings" className="btn-secondary rounded-full hidden sm:flex font-semibold shadow-sm">
              View all inventory <ArrowRight size={18} />
            </Link>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVars}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featured.map(item => (
              <motion.div key={item.id} variants={itemVars}>
                <ItemCard item={item} />
              </motion.div>
            ))}
          </motion.div>
          
          <div className="mt-10 sm:hidden flex justify-center">
            <Link to="/listings" className="btn-secondary rounded-full w-full justify-center">
              View all inventory
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-32 px-6 bg-stone-900 text-white dark:bg-stone-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 text-stone-100">
            <h2 className="font-display text-5xl font-bold mb-4">Trusted by creators & builders</h2>
            <p className="text-stone-400 text-lg">Join thousands of verified users on the platform.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Ananya G.', role: 'Professional Photographer', text: 'Rented a Sony A7 III for a destination wedding. The AI matched me with an owner just 2 miles away. Flawless experience.', rating: 5 },
              { name: 'Rohit M.',  role: 'Startup Founder', text: 'Furnished our temporary popup office completely through RentifyAI. Saved over ₹2L in upfront costs.', rating: 5 },
              { name: 'Priya K.', role: 'Travel Filmmaker', text: 'The Trust Score system gave me complete peace of mind when renting out my expensive drone. Earned ₹40k last month passively.', rating: 5 },
            ].map(({ name, role, text, rating }, i) => (
              <motion.div 
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-stone-800/50 border border-stone-700/50 hover:bg-stone-800 transition-colors"
              >
                <div className="flex mb-6">
                  {Array.from({ length: rating }).map((_, j) => (
                    <Star key={j} size={18} className="text-brand-400 fill-brand-400" />
                  ))}
                </div>
                <p className="text-stone-300 text-lg leading-relaxed mb-8 font-light">"{text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand-400 to-orange-600 rounded-full flex items-center justify-center font-bold text-white text-lg">
                    {name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{name}</p>
                    <p className="text-sm text-stone-400">{role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600 to-orange-600" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h2 className="font-display text-5xl md:text-7xl font-bold mb-6 tracking-tight">Ready to join the network?</h2>
          <p className="text-brand-100 text-xl font-light mb-12 max-w-2xl mx-auto">
            Experience the future of peer-to-peer rentals. Secure, instant, and intelligent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="px-10 py-5 rounded-full bg-white text-brand-700 font-bold text-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 transition-all duration-300">
              Create Free Account
            </Link>
            <Link to="/listings" className="px-10 py-5 rounded-full glass border-white/30 text-white font-bold text-lg hover:bg-white/20 transition-all duration-300">
              Explore Inventory
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-stone-950 text-stone-400 py-20 px-6 border-t border-stone-900">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 pr-8">
            <div className="flex items-center gap-2 font-display font-bold text-white text-2xl mb-6">
              <span className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
                <Zap size={20} className="text-white fill-white" />
              </span>
              Rentify<span className="text-brand-500">AI</span>
            </div>
            <p className="text-stone-400 leading-relaxed max-w-sm text-lg font-light">
              The smartest peer-to-peer rental marketplace powered by artificial intelligence and community trust.
            </p>
          </div>

          {[
            { title: 'Platform',  links: ['Browse All','How It Works','Pricing','AI Engine'] },
            { title: 'Company',  links: ['About','Blog','Careers','Press Kit'] },
            { title: 'Support',  links: ['Help Center','Safety Guidelines','Trust Score System','Contact'] },
          ].map(({ title, links }) => (
            <div key={title}>
              <h5 className="text-white font-bold mb-6 tracking-wide">{title}</h5>
              <ul className="space-y-4 text-stone-400 font-medium h-full">
                {links.map(l => (
                  <li key={l}><a href="#" className="hover:text-brand-400 transition-colors inline-block">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-medium">
          <p>© {new Date().getFullYear()} RentifyAI Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
