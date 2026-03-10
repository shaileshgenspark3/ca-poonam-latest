'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiCheck } from 'react-icons/hi';

interface NewsletterSignupProps {
  variant?: 'default' | 'footer';
}

export default function NewsletterSignup({ variant = 'default' }: NewsletterSignupProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus('success');
        setEmail('');
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  if (variant === 'footer') {
    return (
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-heading font-semibold text-lg text-white mb-1">
            Stay Informed
          </h3>
          <p className="text-white/50 text-sm">
            Monthly insights on taxation, compliance & financial planning.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-gold-400/50 transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="px-6 py-3 bg-gold-400 text-navy-500 font-semibold text-sm rounded-lg hover:bg-gold-300 transition-all duration-300 disabled:opacity-50 whitespace-nowrap"
          >
            {status === 'success' ? (
              <span className="flex items-center gap-1"><HiCheck /> Subscribed!</span>
            ) : status === 'loading' ? 'Sending...' : 'Subscribe'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-2xl gradient-navy p-8 md:p-12"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl" />
      <div className="relative z-10 max-w-xl mx-auto text-center">
        <span className="inline-block px-4 py-1.5 bg-white/10 rounded-full text-gold-400 text-xs font-semibold tracking-wider uppercase mb-4">
          Newsletter
        </span>
        <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-3">
          Stay Ahead with Expert Insights
        </h3>
        <p className="text-white/60 mb-8">
          Get monthly updates on NRI taxation, compliance changes, and financial strategies directly from CA Poonam Pathak.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-lg" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/15 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-gold-400/50 transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            disabled={status === 'loading'}
            className="px-8 py-4 bg-gold-400 text-navy-500 font-bold rounded-xl hover:bg-gold-300 transition-all duration-300 disabled:opacity-50 hover:shadow-lg hover:shadow-gold-400/25"
          >
            {status === 'success' ? (
              <span className="flex items-center justify-center gap-2"><HiCheck /> Subscribed!</span>
            ) : status === 'loading' ? 'Subscribing...' : 'Subscribe Now'}
          </button>
        </form>
        {status === 'error' && (
          <p className="text-rose-300 text-sm mt-3">Something went wrong. Please try again.</p>
        )}
      </div>
    </motion.div>
  );
}
